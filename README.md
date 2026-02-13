# 🎵 Beat Maker

Create beats in your browser. Click the grid, hear your rhythm come to life.

Built for high school students who want to make music without learning complex software.

![Demo](https://via.placeholder.com/800x400?text=Beat+Maker+Demo)

## ✨ Features

- **Visual beat grid** - 16 steps, 8 drum sounds
- **Instant playback** - hear your beat loop immediately
- **Preset patterns** - start with Lo-fi, Hype, or Chill vibes
- **Tempo control** - 60-180 BPM slider
- **Export beats** - download as WAV file
- **Runs in browser** - no installation needed
- **Mobile-friendly** - works on phone/tablet

## 🚀 Quick Start

1. **Open `index.html` in your browser**  
   That's it! No installation, no setup.

2. **Click grid cells** to place beats
   - Click again to remove

3. **Press Play ▶** to hear your beat loop

4. **Try a preset** to get started:
   - **Lo-fi Study** - mellow, jazzy vibes
   - **Hype Intro** - energetic, punchy
   - **Chill Vibes** - ambient, spacious

5. **Adjust tempo** with the BPM slider

6. **Export your beat** as a WAV file to share

## 🎛️ Controls

| Control | Action |
|---------|--------|
| **Click grid cell** | Place/remove beat |
| **Play ▶** | Start beat loop |
| **Stop ⏹** | Stop and reset playhead |
| **BPM Slider** | Change tempo (60-180) |
| **Volume Slider** | Adjust overall volume |
| **Preset buttons** | Load starter patterns |
| **Clear** | Remove all beats |
| **Export WAV** | Download your beat |

## 🥁 Drum Sounds

- **Kick** - Bass drum (low thump)
- **Snare** - Sharp crack
- **HH-Closed** - Closed hi-hat (tight tick)
- **HH-Open** - Open hi-hat (sustained)
- **Clap** - Hand clap
- **Tom** - Tom drum
- **Crash** - Crash cymbal
- **Rim** - Rimshot

## 🎨 Presets

### Lo-fi Study Beats
```
Kick:  X . . . . . X .
Snare: . . . X . . . .
HH-C:  X . X . X . X .
HH-O:  . . . . . X . .
```
Mellow, chill, perfect for background music.

### Hype Intro
```
Kick:  X . X . X . X X
Snare: . . X . . . X .
HH-C:  X X X X X X X X
Clap:  . . X . . . X .
```
Fast, energetic, punchy.

### Chill Vibes
```
Kick:  X . . . X . . .
Snare: . . . . X . . .
HH-C:  . X . X . X . X
HH-O:  . . X . . . X .
```
Ambient, spacious, relaxed.

## 💡 Tips

- **Start with a preset** - easier than blank grid
- **Less is more** - simple patterns often sound best
- **Experiment** - try unexpected combinations
- **Layer sounds** - kick + clap at the same step = punch
- **Vary tempo** - slow = lo-fi, fast = energetic

## 🛠️ Tech Stack

- **HTML5 Canvas** - Grid rendering
- **Web Audio API** - Sound playback via Tone.js
- **Vanilla JavaScript** - No frameworks needed
- **WAV export** - Using Tone.js Recorder

## 📱 Mobile Support

Works on phones and tablets! Touch-friendly grid cells make it easy to create beats on the go.

## 🎓 For Teachers

Great for:
- **Music class** - rhythm and composition
- **Computer science** - see how web audio works
- **Creative projects** - student-made soundtracks

## 🔊 How It Works

1. **Grid State** - Each cell tracks on/off state
2. **Sequencer** - Steps through 16 beats repeatedly
3. **Sound Triggers** - Active cells trigger drum samples
4. **Loop** - Sequence repeats based on tempo
5. **Export** - Records loop to WAV file

## 📂 Project Structure

```
beat-maker/
├── index.html       # Main app
├── style.css        # Grid layout, controls
├── app.js           # Beat grid logic
├── audio.js         # Tone.js audio engine
├── presets.js       # Preset beat patterns
├── samples/         # Drum sound files (WAV)
└── README.md        # You are here
```

## 🎯 Future Ideas

- [ ] More preset patterns
- [ ] Save/load custom patterns
- [ ] Share patterns via URL
- [ ] More drum kits (808, trap, acoustic)
- [ ] Effects (reverb, distortion)
- [ ] Record longer sequences (32/64 steps)
- [ ] Multiplayer mode (jam with friends)

## 🙏 Credits

Built by Nix Tanaka  
Product direction by Riley Chase  
For high school students who want to make beats

## 📜 License

MIT - Use it, share it, remix it

---

**Have fun! Make beats. Show your friends. Create something cool.**
