// Audio Engine for Beat Maker - Tone.js wrapper
// Handles sample loading, sequencer playback, tempo, volume, and export

const AudioEngine = (() => {
  // Track definitions
  const TRACKS = [
    { name: 'Kick',    file: 'samples/kick.wav' },
    { name: 'Snare',   file: 'samples/snare.wav' },
    { name: 'HH-C',    file: 'samples/hh-closed.wav' },
    { name: 'HH-O',    file: 'samples/hh-open.wav' },
    { name: 'Clap',    file: 'samples/clap.wav' },
    { name: 'Tom',     file: 'samples/tom.wav' },
    { name: 'Crash',   file: 'samples/crash.wav' },
    { name: 'Rim',     file: 'samples/rim.wav' },
  ];

  const NUM_TRACKS = TRACKS.length;
  const NUM_STEPS = 16;

  // State
  let players = [];       // Tone.Player per track
  let volumes = [];       // Tone.Volume per track
  let masterVol = null;
  let sequence = null;    // Tone.Sequence
  let isPlaying = false;
  let isLoaded = false;
  let currentStep = -1;
  let onStepCallback = null;

  // Grid state: grid[track][step] = boolean
  let grid = Array.from({ length: NUM_TRACKS }, () => new Array(NUM_STEPS).fill(false));

  // Initialize audio engine - call once
  async function init() {
    masterVol = new Tone.Volume(0).toDestination();

    // Create per-track volume nodes and players
    for (let i = 0; i < NUM_TRACKS; i++) {
      const vol = new Tone.Volume(0).connect(masterVol);
      volumes.push(vol);

      const player = new Tone.Player({
        url: TRACKS[i].file,
        onload: () => {},
      }).connect(vol);
      players.push(player);
    }

    // Wait for all samples to load
    await Tone.loaded();
    isLoaded = true;

    // Set default tempo
    Tone.getTransport().bpm.value = 120;

    // Create the sequence (16th notes)
    sequence = new Tone.Sequence((time, step) => {
      currentStep = step;

      // Trigger sounds for active cells
      for (let track = 0; track < NUM_TRACKS; track++) {
        if (grid[track][step] && players[track].loaded) {
          // Stop and restart to handle rapid re-triggers
          players[track].stop(time);
          players[track].start(time);
        }
      }

      // Notify UI of step change
      if (onStepCallback) {
        Tone.getDraw().schedule(() => {
          onStepCallback(step);
        }, time);
      }
    }, [...Array(NUM_STEPS).keys()], '16n');

    sequence.loop = true;

    console.log('Audio engine initialized');
  }

  // Playback controls
  async function play() {
    if (!isLoaded) return;
    await Tone.start(); // Resume audio context (required for user gesture)
    if (!isPlaying) {
      Tone.getTransport().start();
      sequence.start(0);
      isPlaying = true;
    }
  }

  function pause() {
    if (isPlaying) {
      Tone.getTransport().pause();
      isPlaying = false;
    }
  }

  function stop() {
    Tone.getTransport().stop();
    sequence.stop();
    isPlaying = false;
    currentStep = -1;
    if (onStepCallback) onStepCallback(-1);
  }

  function togglePlay() {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
    return isPlaying;
  }

  // Tempo control (60-180 BPM)
  function setTempo(bpm) {
    bpm = Math.max(60, Math.min(180, Number(bpm)));
    Tone.getTransport().bpm.value = bpm;
  }

  function getTempo() {
    return Math.round(Tone.getTransport().bpm.value);
  }

  // Master volume (0-100 -> dB)
  function setMasterVolume(val) {
    // val: 0-100
    if (val <= 0) {
      masterVol.mute = true;
    } else {
      masterVol.mute = false;
      masterVol.volume.value = Tone.gainToDb(val / 100);
    }
  }

  // Per-track volume (0-100 -> dB)
  function setTrackVolume(trackIndex, val) {
    if (trackIndex < 0 || trackIndex >= NUM_TRACKS) return;
    if (val <= 0) {
      volumes[trackIndex].mute = true;
    } else {
      volumes[trackIndex].mute = false;
      volumes[trackIndex].volume.value = Tone.gainToDb(val / 100);
    }
  }

  // Grid state management
  function toggleCell(track, step) {
    if (track >= 0 && track < NUM_TRACKS && step >= 0 && step < NUM_STEPS) {
      grid[track][step] = !grid[track][step];
      return grid[track][step];
    }
    return false;
  }

  function setCell(track, step, value) {
    if (track >= 0 && track < NUM_TRACKS && step >= 0 && step < NUM_STEPS) {
      grid[track][step] = !!value;
    }
  }

  function getCell(track, step) {
    return grid[track]?.[step] ?? false;
  }

  function clearGrid() {
    for (let t = 0; t < NUM_TRACKS; t++) {
      for (let s = 0; s < NUM_STEPS; s++) {
        grid[t][s] = false;
      }
    }
  }

  function loadPattern(pattern) {
    // pattern: { bpm, grid: [[0/1,...], ...] }
    if (pattern.bpm) setTempo(pattern.bpm);
    if (pattern.grid) {
      for (let t = 0; t < NUM_TRACKS; t++) {
        for (let s = 0; s < NUM_STEPS; s++) {
          grid[t][s] = !!(pattern.grid[t] && pattern.grid[t][s]);
        }
      }
    }
  }

  // Step callback for UI (playhead)
  function onStep(callback) {
    onStepCallback = callback;
  }

  // Export to WAV - records 4 bars (4 loops of 16 steps)
  async function exportWav() {
    if (!isLoaded) return null;

    const wasPlaying = isPlaying;
    if (wasPlaying) stop();

    // Calculate duration: 4 bars of 16 sixteenth notes
    const bpm = Tone.getTransport().bpm.value;
    const sixteenthDuration = 60 / bpm / 4; // duration of one 16th note
    const totalSteps = NUM_STEPS * 4; // 4 bars
    const duration = sixteenthDuration * totalSteps + 0.5; // extra buffer

    const recorder = new Tone.Recorder();
    masterVol.connect(recorder);
    recorder.start();

    // Start playback
    Tone.getTransport().start();
    sequence.start(0);

    // Wait for 4 bars to play
    await new Promise(resolve => setTimeout(resolve, duration * 1000));

    // Stop and get recording
    Tone.getTransport().stop();
    sequence.stop();
    const blob = await recorder.stop();
    masterVol.disconnect(recorder);
    recorder.dispose();

    // Download
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'beat.wav';
    a.click();
    URL.revokeObjectURL(url);

    // Restore state
    if (wasPlaying) play();

    return blob;
  }

  // Public API
  return {
    TRACKS,
    NUM_TRACKS,
    NUM_STEPS,
    init,
    play,
    pause,
    stop,
    togglePlay,
    setTempo,
    getTempo,
    setMasterVolume,
    setTrackVolume,
    toggleCell,
    setCell,
    getCell,
    clearGrid,
    loadPattern,
    onStep,
    exportWav,
    get isPlaying() { return isPlaying; },
    get isLoaded() { return isLoaded; },
    get currentStep() { return currentStep; },
    get grid() { return grid; },
  };
})();
