# Beat Maker - Project Spec

**Build tonight for high school students (Project #2)**

## Core Concept

Browser-based beat sequencer. Click grid to place drum sounds, creates looping beats. Export and share your creations.

## Features (MVP)

### 1. Beat Grid
- 16x8 grid (16 steps, 8 drum sounds)
- Click to place/remove beats
- Visual feedback (active cells highlighted)
- Loop continuously

### 2. Sound Library
- 8 drum sounds:
  - Kick
  - Snare
  - Hi-hat (closed)
  - Hi-hat (open)
  - Clap
  - Tom
  - Crash
  - Rim
- High-quality samples included

### 3. Playback Controls
- Play/Pause button
- Stop button (reset playhead)
- Tempo slider (60-180 BPM)
- Volume controls per track

### 4. Preset Packs (Riley's suggestion)
- **Lo-fi Study Beats** - mellow, slow, jazzy
- **Hype Intro** - energetic, fast, punchy
- **Chill Vibes** - ambient, spacious, relaxed
- Click preset → loads pattern → students tweak it

### 5. Export
- Download as WAV file
- Share button (copies pattern URL)

## Tech Stack

- **Frontend:** Vanilla HTML/CSS/JS (fast, no build step)
- **Audio:** Tone.js (Web Audio API wrapper)
- **Samples:** Royalty-free drum kit (included in repo)
- **Hosting:** Works offline, can deploy to GitHub Pages

## User Flow

```
1. Open beat-maker/index.html in browser
2. Click grid cells to place beats
3. Press Play - hear your beat loop
4. Adjust tempo slider
5. Try a preset ("Lo-fi Study Beats")
6. Tweak the preset pattern
7. Export as beat.wav
8. Share with friends
```

## UI Layout

```
┌─────────────────────────────────────────┐
│           🎵 BEAT MAKER                 │
├─────────────────────────────────────────┤
│  [Play] [Stop]  Tempo: [120 BPM] ▶─────│
├─────────────────────────────────────────┤
│                                         │
│  Kick    [█][·][·][█][·][·][█][█]...   │
│  Snare   [·][·][·][█][·][·][·][█]...   │
│  HH-C    [█][█][█][█][█][█][█][█]...   │
│  HH-O    [·][█][·][█][·][█][·][█]...   │
│  Clap    [·][·][·][·][█][·][·][·]...   │
│  Tom     [·][·][█][·][·][·][█][·]...   │
│  Crash   [█][·][·][·][·][·][·][·]...   │
│  Rim     [·][·][·][·][·][·][·][·]...   │
│           ▲                              │
│        (playhead)                        │
├─────────────────────────────────────────┤
│  Presets: [Lo-fi] [Hype] [Chill]       │
│  [Clear] [Export WAV]                   │
└─────────────────────────────────────────┘
```

## Architecture

```
beat-maker/
├── index.html       # Main app
├── style.css        # Grid layout, controls
├── app.js           # Beat grid logic, UI state
├── audio.js         # Tone.js wrapper, playback
├── presets.js       # Preset beat patterns
├── samples/         # Drum sound files (WAV)
│   ├── kick.wav
│   ├── snare.wav
│   ├── hh-closed.wav
│   └── ...
└── README.md
```

## Build Plan

1. **Phase 1:** HTML/CSS grid layout + UI controls
2. **Phase 2:** Beat grid state management (click to toggle)
3. **Phase 3:** Tone.js integration (load samples, loop playback)
4. **Phase 4:** Presets + export functionality
5. **Phase 5:** Polish (animations, visual feedback, mobile responsive)

## Presets (Seed Patterns)

### Lo-fi Study Beats
```
Kick:  X . . . . . X .
Snare: . . . X . . . .
HH-C:  X . X . X . X .
HH-O:  . . . . . X . .
```

### Hype Intro
```
Kick:  X . X . X . X X
Snare: . . X . . . X .
HH-C:  X X X X X X X X
Clap:  . . X . . . X .
```

### Chill Vibes
```
Kick:  X . . . X . . .
Snare: . . . . X . . .
HH-C:  . X . X . X . X
HH-O:  . . X . . . X .
```

## Success Criteria

- Student can create a beat in < 30 seconds
- Presets provide instant "cool" starting points
- Export works (downloadable WAV file)
- Runs in any modern browser (Chrome, Firefox, Safari)
- No installation required (just open index.html)
- Mobile-friendly (works on phone/tablet)

## Why High Schoolers Will Love It

- **Instant gratification** - hear your beat immediately
- **No musical knowledge required** - just click
- **Presets eliminate blank canvas** - start with something cool
- **Shareable** - export and send to friends
- **Addictive loop** - "let me try one more pattern"
- **Creative expression** - make it yours

---

**Build time estimate:** 3-5 hours  
**Deployment:** GitHub Pages (static site, no backend needed)  
**Totally different from Project #1:** Web vs. terminal, audio vs. text, creative vs. educational, mouse vs. keyboard
