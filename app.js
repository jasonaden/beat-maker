// Beat Maker - UI Logic
// Wires the grid, controls, and presets to the AudioEngine

(async function () {
  const gridEl = document.getElementById('grid');
  const trackLabelsEl = document.getElementById('trackLabels');
  const stepNumbersEl = document.getElementById('stepNumbers');
  const playBtn = document.getElementById('playBtn');
  const stopBtn = document.getElementById('stopBtn');
  const tempoSlider = document.getElementById('tempoSlider');
  const tempoValue = document.getElementById('tempoValue');
  const volumeSlider = document.getElementById('volumeSlider');
  const clearBtn = document.getElementById('clearBtn');
  const exportBtn = document.getElementById('exportBtn');
  const playhead = document.getElementById('playhead');

  // Initialize audio engine
  await AudioEngine.init();

  // Build step numbers
  for (let s = 0; s < AudioEngine.NUM_STEPS; s++) {
    const el = document.createElement('span');
    el.className = s % 4 === 0 ? 'beat-marker' : '';
    el.textContent = s + 1;
    stepNumbersEl.appendChild(el);
  }

  // Build grid
  const cells = []; // cells[track][step] = element
  for (let t = 0; t < AudioEngine.NUM_TRACKS; t++) {
    // Track label with volume slider
    const label = document.createElement('div');
    label.className = 'track-label';

    const nameSpan = document.createElement('span');
    nameSpan.className = 'track-name';
    nameSpan.textContent = AudioEngine.TRACKS[t].name;

    const volSlider = document.createElement('input');
    volSlider.type = 'range';
    volSlider.min = '0';
    volSlider.max = '100';
    volSlider.value = '80';
    volSlider.className = 'track-volume';
    volSlider.title = 'Volume';
    volSlider.addEventListener('input', () => {
      AudioEngine.setTrackVolume(t, Number(volSlider.value));
    });

    label.appendChild(nameSpan);
    label.appendChild(volSlider);
    trackLabelsEl.appendChild(label);

    // Set initial track volume
    AudioEngine.setTrackVolume(t, 80);

    // Grid row
    const row = document.createElement('div');
    row.className = 'grid-row';
    cells[t] = [];

    for (let s = 0; s < AudioEngine.NUM_STEPS; s++) {
      const cell = document.createElement('div');
      cell.className = `cell row-${t}`;
      cell.dataset.track = t;
      cell.dataset.step = s;

      cell.addEventListener('click', () => {
        const active = AudioEngine.toggleCell(t, s);
        cell.classList.toggle('active', active);
      });

      row.appendChild(cell);
      cells[t][s] = cell;
    }
    gridEl.appendChild(row);
  }

  // Sync UI grid from engine state
  function syncGridUI() {
    for (let t = 0; t < AudioEngine.NUM_TRACKS; t++) {
      for (let s = 0; s < AudioEngine.NUM_STEPS; s++) {
        cells[t][s].classList.toggle('active', AudioEngine.getCell(t, s));
      }
    }
  }

  // Playhead animation
  AudioEngine.onStep((step) => {
    // Remove current-step class from all cells
    document.querySelectorAll('.cell.current-step').forEach(c => c.classList.remove('current-step'));

    if (step >= 0) {
      // Highlight current column
      for (let t = 0; t < AudioEngine.NUM_TRACKS; t++) {
        cells[t][step].classList.add('current-step');
      }
      // Move playhead
      const cellWidth = cells[0][0].offsetWidth;
      const gap = 4; // match CSS gap
      playhead.style.transform = `translateX(${step * (cellWidth + gap)}px)`;
      playhead.style.width = `${cellWidth}px`;
      playhead.style.opacity = '1';
    } else {
      playhead.style.opacity = '0';
    }
  });

  // Transport controls
  playBtn.addEventListener('click', async () => {
    const playing = AudioEngine.togglePlay();
    playBtn.textContent = playing ? '⏸' : '▶';
    playBtn.classList.toggle('playing', playing);
  });

  stopBtn.addEventListener('click', () => {
    AudioEngine.stop();
    playBtn.textContent = '▶';
    playBtn.classList.remove('playing');
  });

  // Tempo
  tempoSlider.addEventListener('input', () => {
    const bpm = Number(tempoSlider.value);
    AudioEngine.setTempo(bpm);
    tempoValue.textContent = bpm;
  });

  // Master volume
  volumeSlider.addEventListener('input', () => {
    AudioEngine.setMasterVolume(Number(volumeSlider.value));
  });
  AudioEngine.setMasterVolume(80);

  // Clear
  clearBtn.addEventListener('click', () => {
    AudioEngine.clearGrid();
    syncGridUI();
  });

  // Presets
  document.querySelectorAll('.btn-preset').forEach(btn => {
    btn.addEventListener('click', () => {
      const presetKey = btn.dataset.preset;
      const preset = PRESETS[presetKey];
      if (preset) {
        AudioEngine.loadPattern(preset);
        tempoSlider.value = AudioEngine.getTempo();
        tempoValue.textContent = AudioEngine.getTempo();
        syncGridUI();
      }
    });
  });

  // Export
  exportBtn.addEventListener('click', async () => {
    exportBtn.textContent = 'Recording...';
    exportBtn.disabled = true;
    try {
      await AudioEngine.exportWav();
    } catch (e) {
      console.error('Export failed:', e);
    }
    exportBtn.textContent = 'Export WAV';
    exportBtn.disabled = false;
  });
})();
