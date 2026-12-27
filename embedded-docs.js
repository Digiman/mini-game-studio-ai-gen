// Auto-generated embedded docs
const DOCS = {
  '2048': `# ✚ Neon 2048

A single-file HTML/JS implementation of the classic sliding-tile number puzzle with neon visuals, merge animations, undo, and persistent best score.

## Features

- **Grid Sizes** — choose 4×4, 5×5 or 6×6; tiles scale to fit and the last selected size is remembered (\`mg_2048_size\`)
- **Arrow & WASD Controls** — move with arrow keys, WASD, or touch swipes
- **Merge Animations** — tiles glide and pop when they combine (RAF-based)
- **Spawn 2/4** — a new random tile appears after every successful move
- **Undo** — revert your last move (up to 30 moves of history)
- **Win Detection** — overlay when you reach the 2048 tile (on any grid size), with a "Keep Going" option
- **Game Over Detection** — detected when no moves remain
- **Per-Size Best Scores** — best score saved per grid size in \`localStorage\`:
  - 4×4: \`mg_2048_high\` (legacy \`2048_high\` migrated on first load)
  - 5×5: \`mg_2048_5_high\`
  - 6×6: \`mg_2048_6_high\`
- **Sound Effects** — Web Audio synth SFX via the inline \`sfx()\` helper (move, merge, undo, win, game over)
- **Haptic Feedback** — short \`navigator.vibrate\` pulse on moves where supported, respects silent/no-vibrate devices
- **Neon Tile Colors** — tiles glow brighter as their value increases

## Controls

| Key | Action |
|---|---|
| **← ↑ → ↓** or **W A S D** | Slide tiles in that direction |
| **U** | Undo last move |
| **R** | Restart game |
| Swipe (touch) | Slide tiles in the swiped direction |
| **4×4 / 5×5 / 6×6** buttons | Switch grid size (starts a fresh game at that size) |

## Scoring

| Action | Points |
|---|---|
| Merge two tiles of value *v* | **2 × v** added to score |

Score increases as tiles combine. Higher merges award larger sums.

## Tech Stack

- **Language**: Vanilla JavaScript (ES6)
- **Rendering**: Canvas 2D API
- **Dependencies**: None — single self-contained HTML file
- **Storage**: \`localStorage\` (\`mg_2048_high\`, \`mg_2048_5_high\`, \`mg_2048_6_high\`, \`mg_2048_size\`; legacy \`2048_high\` migrated for 4×4)

## File

\`\`\`
games/2048.html
\`\`\`

## Possible Enhancements

- Slide-whole-board ghost movement preview
- Additional tile animations (gravity, bounce polish)
- Shareable score / best-score leaderboard
- Custom tile palettes / themes
`,
  'asteroid-shooter': `# ☄️ Asteroid Shooter

A single-file HTML/JS arcade game where you pilot a ship through an asteroid field, blasting rocks that break apart into smaller pieces. Inspired by the classic Asteroids (1979).

## Features

- **Ship Controls** — Rotate, thrust with animated flame, and shoot
- **Asteroid Fracturing** — Large → Medium → Small (3 sizes, each splits into 2)
- **Wave System** — Each cleared wave spawns more asteroids (capped at 12)
- **Scoring** — 20 pts (large) → 50 pts (medium) → 100 pts (small)
- **3 Lives** — Invincibility blink on respawn (2 seconds)
- **Explosion Particles** — Burst effects on asteroid hits and ship destruction
- **High Score** — Saved to \`localStorage\` across sessions
- **Pause Support** — Press P or Esc to pause/resume
- **Screen Wrapping** — Everything (ship, bullets, asteroids, power-ups) wraps around edges
- **Power-Up Drops** — asteroids have a chance to drop pickups; UFOs always drop one:
  - 🛡 **Shield** — absorbs one hit from an asteroid, UFO, or enemy bullet
  - ✦ **Spread** — triple-shot fan for 10 seconds
  - ◎ **Hyperspace** — instantly warps the ship to a safe spot with 1.5s invincibility
  - Pickups drift slowly, last 12 seconds, and award 25 points on collection; active effects are shown as HUD badges
- **UFO Enemies** — from wave 2, a saucer crosses the screen, fires aimed shots at the ship, takes 2 hits, awards 200 + 25 × wave points and drops a guaranteed power-up
- **Wave Variety** — asteroid colors/palettes rotate across 5 wave themes; from wave 3 some rocks spawn as medium and from wave 5 as small
- **Parallax Background** — three drifting star layers react to ship movement, plus a wave-tinted nebula glow
- **Touch Controls** — on-screen rotate / thrust / fire buttons for mobile
- **Sound Effects** — Web Audio synth SFX (inline \`sfx()\` helper)
- **Pause Overlay** — visible PAUSED screen; auto-pauses when the tab loses focus (single game loop, no double-speed resume)

## Controls

| Key | Action |
|---|---|
| **← →** or **A / D** | Rotate ship |
| **↑** or **W** | Thrust (hold for continuous thrust) |
| **Space** | Shoot (250ms cooldown) |
| **P** or **Esc** | Pause / Resume |
| Touch buttons | ◀ ▶ rotate · ▲ thrust · 🔫 fire |
| Fly through pickups | Collect shield / spread / hyperspace |

## Gameplay

### Asteroids

| Size | Radius | Points | Splits Into |
|---|---|---|---|
| Large | 40px | 20 | 2 Medium |
| Medium | 22px | 50 | 2 Small |
| Small | 11px | 100 | Nothing (destroyed) |

Each asteroid has a randomized jagged polygon shape with 7–12 vertices, rotates slowly, and glows in the current wave's palette color (5 rotating themes: orange, cyan, magenta, green, gold).

| Target | Points |
|---|---|
| UFO | 200 + 25 × wave |
| Power-up pickup | 25 |

### Ship

- Triangle-shaped hull with cyan glow
- Thruster flame flickers when thrusting (orange/yellow)
- Cockpit dot on the nose
- Wraps around screen edges
- 2-second invincibility after respawn (blinking effect)

### Waves

- Starts with **4 large asteroids**
- Each cleared wave increases count by 1
- Maximum 12 asteroids per wave
- Wave 3+ mixes in some medium asteroids; wave 5+ mixes in small asteroids directly
- Asteroid palette rotates each wave; UFOs can appear from wave 2 onward
- Asteroids spawn from screen edges

### Power-ups & UFOs

- **Shield** — consumed on the next hit; grants 1s invincibility after absorbing
- **Spread** — fires 3 bullets at -0.2 / 0 / +0.2 rad for 10 seconds
- **Hyperspace** — finds a safe warp point away from asteroids/UFO, clears velocity, grants 1.5s invincibility
- **UFO** — crosses horizontally, fires aimed bullets every ~1.4–1.9s; bullets wrap and expire after 3.5s

## Tech Stack

- **Language**: Vanilla JavaScript (ES6)
- **Rendering**: Canvas 2D API
- **Dependencies**: None — single self-contained HTML file
- **Storage**: \`localStorage\` (\`mg_asteroids_high\`; legacy \`asteroid_high\` read once and migrated)

## File

\`\`\`
games/asteroids.html
\`\`\`

## Possible Enhancements

- Additional UFO types / escort ships
- Weapon upgrades (laser, homing missiles)
- Boss asteroid encounters
- Daily seeded challenge / wave modifiers`,
  'bubble-shooter': `# 🫧 Neon Bubble Shooter

A single-file HTML/JS bubble shooter with a hexagonal grid arena, one-bounce trajectory guide, cluster popping, floating-group drops, and escalating waves.

## Features

- **Hex Grid Arena** — bubbles arranged on a staggered hexagonal grid
- **Aim & Shoot** — aim with mouse or touch; a dotted guide (with one-bounce off the wall) shows the trajectory
- **Cluster Popping** — shooting a bubble into a group of 3+ same color pops the whole cluster
- **Floating-Group Drops** — any bubbles disconnected from the ceiling fall away for bonus points
- **Progressive Waves** — score drives level-ups every 80 points; the color pool expands from 4 to 7 colors as you level up
- **Color Queue** — see the current and upcoming bubble colors
- **Combo Multiplier** — consecutive shots or power-up uses that pop or drop bubbles build a combo up to ×5; a missed shot resets it
- **Rainbow Bomb Power-Up** — clearing a cluster of 4+ bubbles charges a rainbow bomb (max 3 charges); firing it removes every bubble matching the current color (and drops anything left floating)
- **Blast Bomb Power-Up** — clearing a cluster of 5+ bubbles charges a blast bomb (max 3 charges); arm it with the button or <kbd>B</kbd>, then shoot to detonate on impact and clear bubbles around the landing point (a blast that hits nothing refunds its charge)
- **Particles & Screen Shake** — burst particles and screen shake on large pops and bomb blasts (reduced when \`prefers-reduced-motion\` is on)
- **Sound Effects** — Web Audio synth SFX via the inline \`sfx()\` helper
- **Persistent High Score** — saved to \`localStorage\` (\`mg_bubble_shooter_high\`; legacy \`neon_bubble_high\` is migrated on first load)
- **Start & Game-Over Overlays** — with new-high-score badge

## Controls

| Action | Input |
|---|---|
| Aim | Move **mouse** or drag **touch** |
| Shoot | **Click** (or **Space** / **↑**) |
| Move shooter | **← →** arrow keys |
| Rainbow Bomb | Click the **⚡ Rainbow Bomb** button |
| Blast Bomb | Click the **💣 Blast Bomb** button (or press **B** to arm/disarm), then shoot |

## Scoring

Base points are multiplied by the current combo multiplier (up to ×5):

| Action | Base points |
|---|---|
| Pop a cluster of 3+ | 10 × bubbles popped |
| Dropped (floating) group | 5 × bubbles dropped |
| Rainbow Bomb fire | 10 × bubbles removed (+ drops) |
| Blast Bomb blast | 15 × bubbles removed (+ drops) |

Your level advances every 80 points, expanding the active color pool.

## Tech Stack

- **Language**: Vanilla JavaScript (ES6)
- **Rendering**: Canvas 2D API
- **Dependencies**: None — single self-contained HTML file
- **Storage**: \`localStorage\` (\`mg_bubble_shooter_high\`; legacy \`neon_bubble_high\` read once and migrated)

## File

\`\`\`
games/bubble-shooter.html
\`\`\`

## Possible Enhancements

- Additional power-ups (color erase, queue swap)
- One-bounce wall indicator refinement
- Daily seeded challenge mode
- Boss bubbles / armored bubbles on higher levels
`,
  'cellular-automata': `# 🌊 Cellular Automata

A simulation sandbox with 4 rule systems: Conway's Game of Life, HighLife, Falling Sand, and Seeds. Paint cells, load classic patterns, and watch them evolve.

## Features

- **4 Modes** — Life, HighLife, Sand, and Seeds
- **Pattern Presets** — Cycle through Glider, Toad, Beacon, and R-pentomino
- **Paint Brush** — Click and drag to draw cells (adjustable brush size)
- **Play/Pause** — Run the simulation at adjustable speed
- **Step** — Advance one generation at a time
- **Random Preset** — Fill the grid with random cells
- **Clear** — Reset the grid
- **Wrap-Around** — Life, HighLife, and Seeds wrap edges for infinite patterns

## Modes

| Mode | Rule |
|---|---|
| 🌱 **Life** | Conway's Game of Life (B3/S23) |
| ✹ **HighLife** | A cell is born with 3 or 6 neighbors, survives with 2 or 3 (B36/S23) |
| 🏖 **Sand** | Particles fall down, slide diagonally |
| 🌱 **Seeds** | B2/S — live cells always die; dead cells with exactly 2 neighbors are born |

## Pattern Presets

Click **✦ Pattern** (or press \`P\`) to cycle through the classic patterns placed in the center of the grid:

| Pattern | Description |
|---|---|
| **Glider** | Small spaceship (3×3) |
| **Toad** | Period-2 oscillator (4×2) |
| **Beacon** | Period-2 oscillator (4×4) |
| **R-pentomino** | 5-cell methuselah with long chaotic evolution |

## Controls

| Key | Action |
|---|---|
| **Click/Drag** | Paint cells |
| **Space** | Play/Pause |
| **1** | Life mode |
| **2** | HighLife mode |
| **3** | Sand mode |
| **4** | Seeds mode |
| **P** | Cycle pattern preset |

## File

\`\`\`
games/cellular-automata.html
\`\`\`
`,
  'connect-four': `# ⚫ Connect Four

Drop four discs in a row to win. Play against a Minimax AI opponent or locally with 2 players.

## Features

- **Minimax AI** — Alpha-beta pruned search tree (depth 4) with board evaluation
- **2-Player Mode** — Play against a friend on the same device
- **Win Detection** — Horizontal, vertical, and diagonal 4-in-a-row
- **Draw Detection** — All 42 cells filled with no winner
- **Animated Drops** — Discs fall into the grid
- **AI Difficulty** — Easy / Medium / Hard selector (1 / 2 / 4-ply search)
- **Keyboard Support** — Drop by column number
- **Sound Effects** — inline \`sfx()\` helper for drops, wins/losses, draws, and undo
- **Last-Move Highlight** — a white ring marks the most recent disc
- **Undo** — revert the last move; in vs-AI mode Undo reverts both the AI reply and your move (cancels a pending AI move too), in 2-player mode it reverts one ply

## Controls

| Action | Result |
|---|---|
| **Click column** | Drop disc |
| **1–7** | Drop in column 1–7 |
| **U** | Undo last move |
| **R** | Restart game |

| Button | Action |
|---|---|
| **🔄 New Game** | Restart |
| **↩ Undo** | Undo last move |
| **🤖 vs AI / 👥 2 Players** | Toggle mode |
| **AI difficulty select** | Choose Easy / Medium / Hard (enables vs AI mode) |

## AI Details

- **Algorithm**: Minimax with alpha-beta pruning
- **Depth**: Easy = 1-ply, Medium = 2-ply, Hard = 4-ply (default)
- **Evaluation**: Center column preference + 2/3-in-a-row scoring
- **Response**: AI moves ~300ms after player

## File

\`\`\`
games/connect-four.html
\`\`\`

## Possible Enhancements

- Winning-line animation and disc drop physics
- Online / local score tracking
- Optional move timer
- Column hover preview for mouse/touch`,
  'landscape-generator': `# 🏔️ Procedural Landscape Generator

A single-file HTML/JS app that generates unique pixel-art landscapes using layered value noise, with a seed-based system for saving and sharing your favorites.

## Features

- **Seeded PRNG** — Mulberry32 algorithm ensures the same seed always produces the same landscape
- **Fractal Brownian Motion** — 1–8 octaves of layered 2D value noise for natural-looking terrain
- **Pixel-Art Rendering** — Adjustable pixel size (1×1 to 8×8) for retro aesthetics
- **7-Biome Color Palette**
  - 🌊 Deep Water → Shallow Water → Sand → Grass → Forest → Mountain → Snow
- **5 Palette Presets** — Classic, Fantasy, Mars, Toxic, and Winter, cycled with one button
- **Customizable Colors** — Click any biome swatch to pick a custom color (button switches to "Custom")
- **URL Sharing** — Seed, octaves, and pixel size encoded in the URL hash (\`#seed=12345&octaves=6&pixel=4\`)
- **PNG Export** — One-click download of the current landscape
- **Subtle Fade-In** — New renders fade in briefly (skipped under reduced-motion)
- **Responsive Layout** — Works on desktop and mobile

## How to Use

| Control | Action |
|---|---|
| **Seed input** | Enter a number and press Enter or click Generate |
| **🎲 Random** | Generate a random seed |
| **🌱 Generate** | Re-generate with current settings |
| **Octaves slider** | More octaves = more detail (1–8) |
| **Pixel Size slider** | Bigger pixels = chunkier look (1–8) |
| **🎨 Palette button** | Cycle through Classic, Fantasy, Mars, Toxic, Winter (and Custom after edits) |
| **Palette swatches** | Click to change individual biome colors |
| **🔗 Copy Link** | Copies a shareable URL to clipboard |
| **⬇ PNG** | Downloads the landscape as a PNG image |

## Sharing

The URL encodes the seed and render settings:
\`\`\`
index.html#seed=724183&octaves=6&pixel=4
\`\`\`

Send the link to anyone — they'll see the exact same landscape and settings. No server required.

## Tech Stack

- **Language**: Vanilla JavaScript (ES6)
- **Rendering**: Canvas 2D API
- **Dependencies**: None — single self-contained HTML file
- **Noise Algorithm**: 2D value noise with bilinear interpolation + smoothstep

## File

\`\`\`
games/landscape-generator.html
\`\`\`

## Possible Enhancements

- Side-view terrain elevation preview
- Shareable palette colors in the URL
- Larger canvas sizes with web workers
`,
  'mandelbrot-explorer': `# 🌀 Mandelbrot Zoom Explorer

A single-file HTML/JS interactive fractal viewer for the Mandelbrot and Julia sets. Pan, zoom, and explore the infinite boundary with psychedelic color palettes and smooth iteration rendering.

## Features

- **Infinite Zoom** — Zoom in 2× on click, or scroll to any depth (limited only by floating-point precision)
- **Pan** — Click and drag to explore freely
- **Click-to-Zoom** — Click anywhere to center and zoom in 2×
- **Scroll Zoom** — Scroll up/down to zoom in/out at the cursor position
- **Pinch-to-Zoom** — Touch gesture support for mobile
- **Julia Set Mode** — Toggle Julia mode (\`J\`) to render the Julia set for the current center point \`c\`; toggle off restores your Mandelbrot view
- **View History** — Back/Forward buttons (50-step history) to retrace and revisit zoom/pan/mode changes
- **5 Psychedelic Palettes** — Cycle through Rainbow, Fire & Ice, Electric, Deep Space, and Neon Dream
- **Smooth Iteration** — Fractional escape count for clean, banding-free gradients
- **Chunked Rendering** — Renders in 30-row chunks so the UI stays responsive
- **Manual Iterations** — Max iteration slider (20–1000)
- **Color Speed Slider** — Adjust how quickly colors cycle across iteration bands
- **HUD** — Shows center coordinates (or Julia \`c\` in Julia mode), zoom level, and max iterations
- **PNG Export** — Download the current view as a PNG
- **Touch Support** — Pan and pinch-to-zoom on mobile

## Controls

### Mouse

| Action | Result |
|---|---|
| **Click** | Zoom in 2× at that point |
| **Drag** | Pan the view |
| **Scroll up** | Zoom in at cursor |
| **Scroll down** | Zoom out at cursor |

### Touch

| Gesture | Result |
|---|---|
| **Tap** | Zoom in 2× at that point |
| **Drag** | Pan the view |
| **Pinch** | Zoom in/out |

### Buttons

| Button | Action |
|---|---|
| **⟲ Reset View** | Return to the full set (Mandelbrot or Julia default view) |
| **🎨 Cycle Palette** | Switch between 5 color palettes |
| **🌀 Julia: Off/On** | Toggle Julia set mode using the current center as fixed \`c\` |
| **◀ Back / Forward ▶** | Navigate through view history |
| **🔍 +** | Zoom in 2× at center |
| **🔍 −** | Zoom out 2× at center |
| **⬇ PNG** | Download current view as PNG |

### Keyboard

| Key | Action |
|---|---|
| \`R\` | Reset view |
| \`P\` | Cycle palette |
| \`J\` | Toggle Julia mode |
| \`B\` / \`←\` | History back |
| \`F\` / \`→\` | History forward |
| \`+\` / \`=\` | Zoom in |
| \`-\` | Zoom out |

### Sliders

| Slider | Range | Default | Effect |
|---|---|---|---|
| **Max Iterations** | 20–1000 | 100 | Higher = more detail at deep zoom (slower) |
| **Color Speed** | 1–20 | 8 | Frequency of color cycling across iteration bands |

## Color Palettes

| # | Name | Vibe |
|---|---|---|
| 1 | **Rainbow** | Classic psychedelic |
| 2 | **Fire & Ice** | Warm reds/yellows → cool blues |
| 3 | **Electric** | Neon brights on black |
| 4 | **Deep Space** | Dark, cosmic purples and teals |
| 5 | **Neon Dream** | Hot pink, cyan, and lime |

## Rendering Details

- **Algorithm**: Escape-time algorithm with smooth (fractional) iteration count for both Mandelbrot (\`z₀ = 0\`, \`c = pixel\`) and Julia (\`z₀ = pixel\`, \`c = fixed\`)
- **Optimizations**: Cardioid/bulb detection for Mandelbrot points known to be in the set
- **Color mapping**: Linearly interpolated between palette entries using smooth iteration value
- **Chunked rendering**: 30 rows per frame to keep the UI responsive during recomputation
- **Debounced slider**: Iteration slider re-renders 200ms after you stop dragging

## Tech Stack

- **Language**: Vanilla JavaScript (ES6)
- **Rendering**: Canvas 2D API with \`ImageData\` pixel buffer
- **Dependencies**: None — single self-contained HTML file
- **Precision**: Standard 64-bit IEEE 754 doubles (zoom depth ~10¹⁴ before pixel artifacts)

## File

\`\`\`
games/mandelbrot.html
\`\`\`

## Possible Enhancements

- Deep zoom with arbitrary precision (BigInt / WASM)
- Bookmark/shareable URLs with coordinates
- HiDPI / retina rendering
- Web Workers for non-blocking computation
`,
  'memory-match': `# 🃏 Memory Match

A single-file HTML/JS card-flip matching game with timer, move counter, and configurable grid sizes.

## Features

- **Flip & Match** — Click cards to reveal emoji, match pairs to clear the board
- **3 Grid Sizes** — 4×4 (8 pairs), 6×6 (18 pairs), 8×8 (32 pairs)
- **Timer** — Tracks your completion time
- **Move Counter** — Counts every flip attempt
- **Best Time per Size** — Fastest completion per grid size saved in \`localStorage\` (\`mg_memory_match_best_4\`, \`mg_memory_match_best_6\`, \`mg_memory_match_best_8\`) and shown in the HUD / win overlay
- **Win Celebration** — Overlay with final stats and new-best indicator when all pairs are matched
- **Sound Effects** — Web Audio synth SFX via the inline \`sfx()\` helper (flip, match, mismatch, win)
- **Animations** — Smooth card flips and matched-pair glow effects

## Controls

| Action | Result |
|---|---|
| **Click card** | Flip it to reveal the emoji |
| **🔄 New Game** | Restart with same grid size |
| **4×4 / 6×6 / 8×8** | Cycle through grid sizes |

## Tech

- **Language**: Vanilla JavaScript (ES6)
- **Rendering**: DOM elements with CSS transitions
- **Dependencies**: None
- **Storage**: \`localStorage\` (\`mg_memory_match_best_4\`, \`mg_memory_match_best_6\`, \`mg_memory_match_best_8\`)

## File

\`\`\`
games/memory-match.html
\`\`\`

## Possible Enhancements

- Additional card back themes / emoji packs
- Daily seeded board
- Best-moves tracking alongside best time`,
  'minesweeper': `# 💣 Minesweeper

Classic minesweeper with flood-fill reveal, flagging, and 3 difficulty levels.

## Features

- **Flood-Fill** — Clicking an empty cell reveals all connected empty cells (flagged cells are never auto-revealed by flood-fill)
- **Flagging** — Right-click to flag suspected mines
- **Chord Clicking** — Click a revealed number whose adjacent flag count matches it to reveal all remaining unflagged neighbors
- **3 Sizes** — 9×9 (10 mines), 12×12 (20 mines), 16×16 (40 mines)
- **Timer** — Tracks your completion time
- **Best Time per Size** — Fastest win per board size in \`localStorage\` (\`mg_minesweeper_best_9\`, \`mg_minesweeper_best_12\`, \`mg_minesweeper_best_16\`) shown in the HUD and win overlay
- **First-Click Safety** — The first click is always safe (mines placed after)
- **Sound Effects** — Web Audio synth SFX via the inline \`sfx()\` helper (reveal, flag, chord, win, lose)
- **Win/Lose Overlays** — Clear visual feedback with new-best indicator

## Controls

| Action | Result |
|---|---|
| **Left-click** | Reveal cell (or chord on a revealed number) |
| **Right-click** | Place/remove flag |
| **🔄 New Game** | Restart |
| **9×9 / 12×12 / 16×16** | Cycle difficulty |

## Tech

- **Language**: Vanilla JavaScript (ES6)
- **Rendering**: DOM grid
- **Dependencies**: None — single self-contained HTML file
- **Storage**: \`localStorage\` (\`mg_minesweeper_best_9\`, \`mg_minesweeper_best_12\`, \`mg_minesweeper_best_16\`)

## File

\`\`\`
games/minesweeper.html
\`\`\`

## Possible Enhancements

- No-guess mode
- Custom board size / mine count
- Best-moves or efficiency stats
- Long-press flagging for touch devices`,
  'pacman': `# 👻 Neon Maze — Synthwave Pac-Man

A single-file HTML/JS take on the arcade classic, wrapped in a hand-built synthwave world: six rotating neon mazes, four personality-driven ghosts, power pellets and bonus fruit, and four original synthwave tracks synthesized live with the Web Audio API.

## Features

- **Six handcrafted mazes** — every level rotates to the next 28 × 31 board, then cycles back to the first. Levels are endless.
  - **Neon Boulevard** (244 pellets) — the canonical board
  - **Coral Heights** (268) — twin top loops and nested coral pockets
  - **Sunset Serpentine** (302) — long horizontal lanes with comb-toothed flanks
  - **Laser Lanes** (274) — mirrored top blocks and laser-bar dividers
  - **Electric Avenue** (276) — zig-zag corridors and a wide lower hall
  - **Hyperion Heights** (270) — stacked horizontal bars and a tall central lane
  - Every maze has the same four energizers, ghost house, side tunnel, Pac-Man start and fruit spot, so the rules never change.
- **Four ghost personalities** — Blinky chases directly, Pinky aims four tiles ahead of Pac-Man, Inky doubles the vector from Blinky through Pac-Man, and Clyde chases only while he is far away. They alternate between scatter and chase phases, reverse on every mode change, speed up as the board empties, and get faster each level.
- **Power pellets** — ghosts turn frightened, reverse, flash before wearing off, and slow down. Eating them scores **200 → 400 → 800 → 1,600** (combo caps at 1,600 per ghost). Eaten ghosts return home as eyes and come back out.
- **Bonus fruit** — appears at 70 and 170 pellets eaten on every maze, stays for 9.5 seconds, and is worth 100 / 300 / 500 / 700 / 1,000 / 2,000 / 3,000 / 5,000 points as the levels climb.
- **Endless progression** — clearing a level awards 1,000 points and leads into the next maze with faster ghosts and a shorter frightened window. One extra life at 10,000 points and every 10,000 after that.
- **Four original synthwave tracks** — a new track takes over each level; **T** or the **Next Track** button switches immediately. All music and SFX are synthesized live (no samples, no copyrighted Pac-Man theme):
  - **Neon Maze** — 108 BPM, A minor — classic outrun, four-on-the-floor
  - **Midnight Drive** — 116 BPM, F♯ minor — night drive, gated clap, kick pickup
  - **Sunset Grid** — 100 BPM, D minor — slow glide, half-time kick, triangle arp
  - **Chrome Runner** — 124 BPM, E minor — high energy, octave-up saw arp, driving bass
- **Arcade SFX** — waka chomp, power-up sweep, ghost-eat jingle, fruit chime, extra-life fanfare, READY jingle, level-clear run, death slide and UI clicks.
- **Responsive board** — the 672 × 744 logical canvas scales to fill the viewport (up to 860 px wide on desktop) and re-renders its backing store at the board's on-screen size × device pixel ratio (up to 2.5×) so it stays crisp on hi-DPI screens.
- **Mobile ready** — compact HUD, on-screen D-pad, swipe gestures on the maze, and dedicated phone-landscape layout.
- **Lives, pause, game over, high score** — 3 lives, pause overlay with resume / restart, game-over summary with a "new high score" badge, and instant Play Again.
- **Sound controls** — mute toggle (**M** and the header button), music ducks on the game-over screen, pauses cleanly with the game.

## Controls

| Action | Keyboard | Touch |
|---|---|---|
| Move | **Arrow keys** or **W A S D** | Swipe on the maze, or tap the on-screen D-pad |
| Start / Play again | **Enter** | Tap the big button |
| Pause / Resume | **P** or **Esc** | Center button on the D-pad, or the button in the maze's top-right corner |
| Mute / Unmute | **M** | Sound button in the header |
| Next track | **T** | Next Track button in the track card (or the ♪ Next button in the header on small screens) |

## Scoring

| Action | Points |
|---|---|
| Pellet | 10 |
| Power pellet | 50 |
| Ghost eaten while frightened | 200 → 400 → 800 → 1,600 (resets each power pellet) |
| Bonus fruit (70 / 170 pellets) | 100 → 300 → 500 → 700 → 1,000 → 2,000 → 3,000 → 5,000 by level |
| Level clear bonus | 1,000 |
| Extra life | At 10,000 points, then every 10,000 |

## Modes & Rules

- **Scatter / chase** — the ghosts follow the classic mode schedule, reversing direction on every switch.
- **Frightened mode** — starts at ~7.2 s on level 1 and shrinks to a 2.1 s floor on later levels; flashing warns that it is about to end.
- **Ghost house** — only ghosts may pass the door; eyes travel home through the house and rejoin the chase.
- **Side tunnel** — the row-14 tunnel wraps left ↔ right in every maze (Pac-Man and ghosts slow down while inside).
- **Speed scaling** — each level adds a little ghost speed (capped), while Pac-Man stays at his classic pace.

## Tech Stack

- **Language**: Vanilla JavaScript (ES6) — no dependencies, no build step at runtime, no network requests
- **Rendering**: Canvas 2D (layered offscreen canvases for backdrop, maze and sprites) + DOM/CSS glass HUD
- **Audio**: Web Audio API — 4-track sequencer (detuned supersaw pads, filtered analog bass, arps, lead, drums, tempo-synced delay) + synthesized SFX
- **Fonts**: Orbitron and Press Start 2P (SIL Open Font License), embedded as base64 \`woff2\` data URIs so the single file works offline
- **Storage**: \`localStorage\` — \`mg_pacman_high\` (best score) and \`mg_pacman_muted\` (sound preference)
- **Accessibility**: focus-visible outlines, ARIA labels on HUD groups, buttons and dialogs, \`prefers-reduced-motion\` path that removes non-essential animation

## File

\`\`\`
games/pacman.html
\`\`\`

Single self-contained file (~200 KB): inline \`<style>\`, inline scripts and embedded fonts. The multi-file source project with its Node test suite lives alongside this repository in \`PacManGame/\`; \`games/pacman.html\` is generated from it.
`,
  'particle-sandbox': `# ✦ Particle Sandbox

A single-file HTML/JS physics playground where you can spawn, fling, and watch particles interact with gravity, wind, collisions, and bouncing. Click and drag to create particles — tweak every parameter in real time.

## Features

- **Click & Drag Spawning** — Click to burst particles, drag to create a continuous stream
- **Real-Time Physics** — Gravity, wind, drag, elastic collisions, and wall bouncing
- **Spatial Grid Collision** — Efficient particle-particle collision detection using a spatial hash grid
- **6 Toggle-able Options**
  - 🌍 **Gravity** — Pulls particles downward (adjustable strength)
  - 🌬 **Wind** — Constant horizontal force (adjustable)
  - ⚡ **Collide** — Particles bounce off each other with elastic collision response
  - ↗ **Bounce** — Particles bounce off screen edges (off: particles die when leaving screen)
  - 🌠 **Trails** — Fade-out trail rendering instead of clearing each frame
  - ▦ **Grid** — Toggle the subtle background dot grid
- **5 Physics Presets** — Default, Volcano, Zero-G, Storm, and Bubbles
- **Live Controls** — Adjust particle size, spawn speed, gravity strength, and wind strength in real time
- **Color Picker** — Choose any color for spawned particles
- **Keyboard Shortcuts** — Quick toggle forces, trails/grid, and switch color presets
- **Touch Support** — Works on mobile devices
- **FPS Counter** — Monitor performance
- **3,000 Particle Cap** — Automatic cleanup to maintain frame rate

## Controls

### Mouse / Touch

| Action | Result |
|---|---|
| **Click** | Spawn 8 particles at cursor |
| **Click & Drag** | Continuous stream of particles |
| **Touch & Drag** | Same on mobile |

### Buttons

| Button | Action |
|---|---|
| **✚ Spawn** | Burst 20 particles at a random location |
| **✦ Burst 50** | Burst 50 particles at a random location |
| **🎛 Preset** | Cycle through Default, Volcano, Zero-G, Storm, and Bubbles presets |
| **✕ Clear** | Remove all particles |

### Toggles

| Toggle | Default | Key | Effect |
|---|---|---|---|
| 🌍 **Gravity** | On | \`G\` | Pulls particles downward |
| 🌬 **Wind** | Off | \`W\` | Constant horizontal push |
| ⚡ **Collide** | On | \`C\` | Particles bounce off each other |
| ↗ **Bounce** | On | \`B\` | Particles bounce off walls (off = particles exit screen) |
| 🌠 **Trails** | Off | \`T\` | Fade-out trails instead of clearing the frame |
| ▦ **Grid** | On | \`D\` | Background dot grid |

### Sliders

| Slider | Range | Default | Controls |
|---|---|---|---|
| **Size** | 2–12 | 5 | Radius of spawned particles |
| **Speed** | 1–20 | 6 | Initial velocity of spawned particles |
| **Gravity** | 0–20 (0.0–2.0) | 0.6 | Downward acceleration |
| **Wind** | 0–10 (0.0–1.0) | 0.3 | Horizontal acceleration |

### Keyboard Shortcuts

| Key | Action |
|---|---|
| \`G\` | Toggle gravity |
| \`W\` | Toggle wind |
| \`C\` | Toggle collisions |
| \`B\` | Toggle bounce |
| \`T\` | Toggle trails |
| \`D\` | Toggle grid |
| \`1\` | Color preset: Orange |
| \`2\` | Color preset: Cyan |
| \`3\` | Color preset: Green |
| \`4\` | Color preset: Pink |

## Physics Engine

- **Sub-stepping** — 3 sub-steps per frame for stable collision resolution
- **Air drag** — Tiny velocity damping (0.999× per sub-step)
- **Elastic collisions** — Mass-based impulse response with restitution (0.7)
- **Spatial grid** — 20px cells for efficient \`O(n)\` broad-phase collision detection
- **Wall bounce** — 70% velocity retention on wall impact

## Tech Stack

- **Language**: Vanilla JavaScript (ES6)
- **Rendering**: Canvas 2D API with shadow blur for glow effects
- **Dependencies**: None — single self-contained HTML file
- **Physics**: Custom particle engine with spatial grid optimization

## File

\`\`\`
games/particle-sandbox.html
\`\`\`

## Possible Enhancements

- Attraction/repulsion points (click to add attractors)
- Brush size control
- Save/load configurations
`,
  'piano-sequencer': `# 🎹 Mini Piano / Sequencer

A single-file HTML/JS music toy combining a playable piano keyboard with a step sequencer, preset patterns, multiple waveforms, and a live audio visualizer.

## Features

- **Playable Piano** — Two full octaves (C3–B4), click or use keyboard keys
- **Step Sequencer** — 8 notes across 8, 16, or 32 steps
- **5 Preset Patterns** — Empty, Twinkle, Ode to Joy, Arpeggio, and Bassline
- **Save / Load Pattern** — Store the current sequencer grid in \`localStorage\` (\`mg_piano_pattern\`)
- **4 Waveforms** — Sine, Square, Sawtooth, Triangle — switch on the fly
- **Live Visualizer** — Waveform, spectrum, or both together
- **BPM Control** — 40–240 BPM, adjusts tempo on the fly
- **Volume Control** — Master volume slider
- **Octave Shift** — Keyboard input respects the selected octave
- **Export WAV** — Download the sequencer pattern as a \`.wav\` file

## Controls

### Mouse

| Action | Result |
|---|---|
| **Click piano key** | Play note (release to stop) |
| **Click sequencer cell** | Toggle note on/off at that step |
| **▶ Play / ⏸ Pause** | Start/stop sequencer playback |
| **⏹ Stop** | Stop and reset to step 1 |
| **✕ Clear Seq** | Clear all sequencer cells |
| **🎛 Preset** | Cycle through preset patterns (loads 16-step grid) |
| **~ Waveform** | Cycle through Sine → Square → Sawtooth → Triangle |
| **💾 Save** | Save current pattern (and step count) to \`mg_piano_pattern\` |
| **📂 Load** | Load saved pattern from \`mg_piano_pattern\` |
| **📊 Visualizer** | Cycle Both → Waveform → Spectrum |
| **⬇ Save WAV** | Export the current pattern as a WAV file |

### Keyboard

| Key | Action |
|---|---|
| **A** | C3 |
| **W** | C#3 |
| **S** | D3 |
| **E** | D#3 |
| **D** | E3 |
| **F** | F3 |
| **T** | F#3 |
| **G** | G3 |
| **Y** | G#3 |
| **H** | A3 |
| **U** | A#3 |
| **J** | B3 |
| **K** | C4 |
| **O** | C#4 |
| **L** | D4 |
| **P** | D#4 |
| **;** | E4 |
| **Space** | Play / Pause |
| **1–4** | Switch waveform |
| **V** | Cycle visualizer mode |

### Controls

| Control | Range | Default | Effect |
|---|---|---|---|
| **BPM** | 40–240 | 120 | Tempo of the sequencer |
| **Volume** | 0–100 | 60 | Master volume |
| **Octave** | 2–5 | 3 | Octave for keyboard input |
| **Steps** | 8, 16, 32 | 16 | Sequencer length |

## Sequencer Notes

The sequencer has 8 rows:
- C3, D3, E3, F3, G3, A3, B3, C4

Each cell toggles on/off with a click. The current step is highlighted in yellow during playback (green when a note is playing). Changing the step count clears the grid.

### Saved Pattern Format

The saved pattern is stored as JSON under \`mg_piano_pattern\`:

\`\`\`json
{ "steps": 16, "rows": ["1000000000000000", "..."] }
\`\`\`

Load validates the step count (8/16/32), row count (8), row length, and \`0\`/\`1\` characters before applying it.

## Visualizer

- **Both** — Live waveform trace plus frequency bars
- **Waveform** — Oscilloscope trace only
- **Spectrum** — Frequency bars only
- Idle state shows a flat center line

## Export

The WAV export renders the full sequencer pattern using the current waveform and BPM settings. It applies a fade-in/fade-out envelope to each note and normalizes the output. The file is named \`sequencer-{bpm}bpm-{waveform}.wav\`.

## Tech Stack

- **Language**: Vanilla JavaScript (ES6)
- **Audio**: Web Audio API (OscillatorNode, GainNode, AnalyserNode)
- **Rendering**: Canvas 2D API for visualizer
- **Dependencies**: None — single self-contained HTML file
- **Export**: WAV file generated from raw PCM data

## File

\`\`\`
games/piano-sequencer.html
\`\`\`

## Possible Enhancements

- MIDI input support
- Reverb, delay, or filter effects
- Chord mode / arpeggiator
- Record live piano into sequencer
`,
  'pixel-art-editor': `# 🎨 Pixel Art Editor

A browser-based pixel art drawing tool with undo/redo, flood fill, mirror symmetry, configurable canvas sizes, project save/load, and PNG export.

## Features

- **Drawing** — Click and drag to paint pixels
- **Eraser** — Toggle eraser mode to remove pixels
- **Flood Fill** — Toggle fill mode and click to fill contiguous areas with color
- **Mirror Symmetry** — Toggle X and/or Y mirroring to draw mirrored pixels in real time
- **Undo/Redo** — Full history stack (up to 50 states)
- **Color Palette** — 14 preset colors + custom color picker
- **Canvas Sizes** — 8×8, 16×16, 24×24, 32×32, 48×48, 64×64 (resizing preserves the top-left square of the artwork)
- **Pen Size** — 1×1 to 4×4 brush
- **Grid Lines** — Subtle guides for precision (shown up to 32×32)
- **Save / Load Project** — Store the grid in \`localStorage\` (\`mg_pixel_art_grid\`)
- **PNG Export** — Download your artwork

## Controls

| Key | Action |
|---|---|
| **Click/Drag** | Paint (or flood-fill when Fill mode is active) |
| **Z** | Undo |
| **Y** | Redo |
| **E** | Toggle eraser |
| **G** | Toggle flood-fill mode |
| **M** | Toggle Mirror X |
| **N** | Toggle Mirror Y |
| **S** | Save project |
| **L** | Load project |

| UI | Action |
|---|---|
| **Size display / 🔲 grid size** | Cycle canvas size (8, 16, 24, 32, 48, 64) |
| **⇔ Mirror X / ⇕ Mirror Y** | Toggle horizontal / vertical symmetry |
| **💾 Save / 📂 Load** | Save/load project in \`mg_pixel_art_grid\` |

## Saved Project Format

The project is stored as JSON under \`mg_pixel_art_grid\`:

\`\`\`json
{ "size": 16, "pixels": ["#1a1a2e", "..."] }
\`\`\`

Load validates the size (8/16/24/32/48/64), pixel count (\`size × size\`), and hex color strings before applying it.

## File

\`\`\`
games/pixel-art-editor.html
\`\`\`
`,
  'platformer': `# 🚀 Neon Platformer

A single-file HTML/JS 2D platformer with gravity physics, double jump, enemies, hazards, coins, and 5 handcrafted levels. Collect coins, stomp enemies, and reach the flag to advance.

## Features

- **Platforming Physics** — acceleration, friction, variable jump, double jump, max fall speed
- **One-Way Platforms** — jump up through, land on top
- **Moving Platforms** — riding horizontal platforms
- **5 Handcrafted Levels** — tutorial, spike alley, moving ground, vertical climb, final sprint
- **Enemies** — walkers stomp to defeat; flying enemies hover and patrol in later levels
- **Hazards** — spike traps
- **Collectibles** — coins scattered through each level, with a per-level counter in the HUD
- **Perfect Clear Bonus** — collect every coin in a level to earn +1 life (max 5 lives)
- **Checkpoints** — touch a checkpoint flag to save your respawn point for the level
- **Lives & Respawn** — lose a life on death, respawn at the last checkpoint (or level start) with brief invulnerability; defeated enemies stay defeated, collected coins stay collected, and the timer keeps running
- **Goal Flag** — touch it to clear the level
- **Camera** — smooth-following camera with level bounds
- **Touch Controls** — on-screen left / right / jump buttons for mobile
- **Pause Button & Overlay** — pause/resume from the controls bar or with P; auto-pauses when the tab loses focus
- **Sound Effects** — Web Audio synth SFX via the inline \`sfx()\` helper

## Controls

| Key | Action |
|---|---|
| **← →** or **A D** | Move |
| **↑ / Space** or **W** | Jump (press mid-air to double jump) |
| **R** | Restart the level from the start |
| **P** | Pause / resume |
| Touch buttons | ◀ ▶ move · ⤒ jump |
| On-screen buttons | Restart Level · Pause/Resume |

## Gameplay Tips

- Wait for moving platforms to align before jumping.
- Stomp enemies from above to defeat them safely; flying enemies can be stomped too.
- Double jump is essential on the vertical climb level.
- Coins carry over between levels; the HUD shows coins collected in the current level.
- Touch the checkpoint flag mid-level so a death sends you back there instead of the start. Respawning keeps your coins and defeated enemies, and the timer keeps running.
- Collect all coins in a level for a +1 life perfect bonus.
- Restarting a level (R / Restart Level) resets its checkpoints, coins, and enemies, and removes coins collected during that attempt from the total.
- Flying enemies patrol a short range around their spawn point and can be stomped from above like walkers.

## Win / Lose

- **Win** — complete all 5 levels
- **Lose** — run out of lives

## Tech Stack

- **Language**: Vanilla JavaScript (ES6)
- **Rendering**: Canvas 2D API
- **Dependencies**: None — single self-contained HTML file
- **Levels**: ASCII tile maps parsed at runtime (\`#\` solid, \`=\` one-way, \`^\` spikes, \`C\` coin, \`E\` walker, \`V\` flyer, \`M\` mover, \`K\` checkpoint, \`F\` flag, \`P\` start)

## File

\`\`\`
games/platformer.html
\`\`\`

## Possible Enhancements

- Jumping / charging enemy AI types
- Water/fall-through tiles and secret areas
- More levels beyond the 5-level campaign
- Level editor / custom map sharing
`,
  'pong-breakout': `# 🏓 Pong / Breakout

Two classic arcade games in one HTML file. Break bricks or play Pong against an AI opponent.

## Features

- **Dual Mode** — Switch between Breakout and Pong
- **Breakout Levels & Patterns** — 5 rotating brick layouts (Classic, Checker, Fortress, Diamond, Stripes) with a Level HUD; clearing a board advances to the next pattern and awards +50 points
- **Breakout Power-Ups** — destroyed bricks can drop falling capsules caught with the paddle:
  - **W** — wide paddle (160px) for 10 seconds
  - **S** — permanently slows the ball slightly (minimum speed 4)
  - **+** — grants an extra life (up to 5)
- **Pong AI Difficulty** — Easy / Medium / Hard tracking via the AI button, persisted in \`mg_pong_breakout_ai\`
- **Pong** — AI opponent paddle with configurable ball tracking, score tracking
- **Score & High Score** — Persistent high score via localStorage (\`mg_pong_breakout_high\`; legacy \`pong_high\` migrated once)
- **Ball Physics** — Angle reflection based on paddle hit position, speed ramping
- **Lives** — 3 lives in Breakout mode
- **Sound Effects** — inline \`sfx()\` helper for paddle hits, brick hits, level clear, power-ups, and game over
- **Touch Controls** — on-screen left/launch/right buttons (launch works in both Breakout and Pong)

## Controls

| Key | Action |
|---|---|
| **← →** | Move paddle |
| **Space** | Launch ball |

| Button | Action |
|---|---|
| **🔄 Breakout / Pong** | Switch game mode |
| **🤖 AI: Easy/Medium/Hard** | Cycle Pong AI difficulty |

## File

\`\`\`
games/pong-breakout.html
\`\`\`

## Possible Enhancements

- Multi-ball power-up
- More brick layouts and moving bricks
- Pong power-ups / tournament scoring
- Local leaderboard`,
  'reaction-test': `# 🔮 Reaction Time Test

Test your reflexes across 3 modes: Aim Trainer, Sequence Recall, and Moving Target (Chaser). Tracks your best times per mode in \`localStorage\`.

## Modes

| Mode | Description | Best time measures |
|---|---|---|
| 🎯 **Aim** | Click targets that appear around the screen (default 10 rounds) | Fastest single-target reaction |
| 🧠 **Sequence** | Remember and repeat an expanding sequence of quadrants | Average time per quadrant tap in a completed round |
| 🏃 **Chaser** | Click a moving target that speeds up as you hit it (default 10 hits) | Average hit time over a full run |

The **Rounds** button cycles 5 / 10 / 15 and applies to Aim (target count) and Chaser (hit count); Sequence continues to grow indefinitely. The selection persists in \`localStorage\` (\`mg_reaction_rounds\`).

## Features

- **Best Times** — persisted per mode via \`localStorage\` (\`mg_reaction_best\`; legacy \`reaction_best\` is migrated once)
- **Rounds Selector** — 5 / 10 / 15 rounds for Aim and Chaser, remembered across sessions
- **Average Tracking** — live session average; final average shown in the completion message
- **Hit Counter & Run Timer** — Aim and Chaser show \`Hits: x/N\`; Chaser shows elapsed run time
- **New Best Flash** — canvas banner when a personal best is beaten
- **Visual Feedback** — pulsing targets, glow effects, and chaser trails
- **Progressive Difficulty** — Chaser speeds up and shrinks as you hit it; Sequence grows by one quadrant each round
- **Chaser Cooldown** — brief 500 ms re-arm between hits; clicks during cooldown are ignored and not counted as hits
- **Sound Effects** — Web Audio synth SFX via the inline \`sfx()\` helper (hit, miss, round clear, completion, fail)
- **Accurate Timing** — pauses while the tab is hidden and compensates timing on resume; Sequence input time starts when the sequence finishes showing; pending cooldown/spawn timers are cleared and rescheduled on resume so hidden time never produces negative times

## Controls

| Action | Result |
|---|---|
| **Click / tap target** | Hit it (score varies by mode) |
| **🔄 Next Mode** | Cycle through 3 modes |
| **Rounds: 5/10/15** | Cycle rounds for Aim and Chaser |
| **🔄 Reset** | Reset the current mode and return to its start overlay |
| **M** | Switch mode (keyboard) |
| **R** | Reset current mode (keyboard) |

## Scoring

There is no cumulative score; each mode reports reaction/average time in milliseconds and saves the best per mode (\`mg_reaction_best\`).

## Tech Stack

- **Language**: Vanilla JavaScript (ES6)
- **Rendering**: Canvas 2D API
- **Dependencies**: None — single self-contained HTML file
- **Storage**: \`localStorage\` (\`mg_reaction_best\`, \`mg_reaction_rounds\`; legacy \`reaction_best\` read once and migrated)

## File

\`\`\`
games/reaction-test.html
\`\`\`

## Possible Enhancements

- Per-mode run history / trend chart
- Custom rounds values (e.g. 3 / 20)
- Keyboard-accessible target mode
- More sequence patterns and color-blind palette option
`,
  'snake-game': `# 🐍 Neon Snake Game

A single-file HTML/JS retro snake game with neon visuals, power-ups, progressive speed ramping, and persistent high scores.

## Features

- **Classic Snake Mechanics** — 20×20 grid with wall wrapping
- **7 Power-Up Types**
  - ⚡ **Speed** — Snake moves 40% faster (5s duration)
  - ❄ **Slow** — Snake moves 50% slower (5s duration)
  - 💎 **Grow** — Instantly grows by 3 segments (+15 pts)
  - ✂ **Shrink** — Cuts snake back to 3 segments
  - 🛡 **Shield** — Absorbs one self-collision (6s duration)
  - 👻 **Ghost** — Pass through your own body for 6s
  - 🧲 **Magnet** — Pulls the food one cell toward the head every 5 ticks for 6s
- **Speed Ramping** — Base speed increases by 8ms per level (level up every 50 points, minimum 50ms)
- **Visual Themes** — Neon / Matrix / Magma canvas palettes via the Theme button, persisted in \`mg_snake_theme\`
- **Neon Visuals** — Theme-colored head/body, glow effects, animated title
- **High Score** — Saved to \`localStorage\` (\`mg_snake_high\`; legacy \`neon_snake_high\` migrated once)
- **Sound Effects** — Web Audio synth SFX via the inline \`sfx()\` helper
- **Pause Support** — Press Space or Esc to pause/resume (single timer loop; auto-pauses on tab hide)

## Controls

| Key | Action |
|---|---|
| **↑ ↓ ← →** or **W A S D** | Steer the snake |
| **Space** or **Esc** | Pause / Resume |
| Touch d-pad | Steer the snake |
| 🎨 Theme button | Cycle Neon → Matrix → Magma |

## Power-Ups

Power-ups appear randomly on the field (2% chance per tick, only when none present). They are color-coded and glow with unique auras:

| Power-Up | Color | Badge | Effect |
|---|---|---|---|
| Speed | 🔴 Orange | \`⚡ Speed\` | Speeds up the snake |
| Slow | 🔵 Blue | \`❄ Slow\` | Slows down the snake |
| Grow | 🟣 Pink | \`💎 Grow\` | Adds 3 segments instantly |
| Shrink | 🟢 Green | \`✂ Shrink\` | Trims to 3 segments |
| Shield | 🟡 Yellow | \`🛡 Shield\` | Blocks one collision |
| Ghost | 🟣 Purple | \`👻 Ghost\` | Pass through own body |
| Magnet | 🌸 Pink | \`🧲 Magnet\` | Pulls food toward the head |

Active power-ups are shown as badges below the HUD with remaining time.

## Scoring

- **Food**: 10 points per apple
- **Power-ups**: 15 points for Grow pickup
- **Level up**: Every 50 points (increases speed)

## Tech Stack

- **Language**: Vanilla JavaScript (ES6)
- **Rendering**: Canvas 2D API
- **Dependencies**: None — single self-contained HTML file
- **Storage**: \`localStorage\` (\`mg_snake_high\`, \`mg_snake_theme\`; legacy \`neon_snake_high\` read once and migrated)

## File

\`\`\`
games/snake.html
\`\`\`

## Possible Enhancements

- Bomb / food-multiplier power-up
- More visual themes
- Obstacles / maze walls
- Multiplayer on same keyboard`,
  'sokoban': `# 🧩 Sokoban

Push-box puzzle game with 5 levels, undo support, move/push counters, best-move records, and keyboard controls.

## Features

- **5 Levels** — Increasing difficulty
- **Move & Push Counters** — Track every step and every box push
- **Best Moves per Level** — Saved in \`localStorage\` (\`mg_sokoban_best_1\` … \`mg_sokoban_best_5\`) and shown as ★ New Best on win
- **Level Select** — Jump directly to any of the 5 levels; completed levels are marked
- **Undo** — Step back through your moves (restores push count too)
- **Reset** — Restart the current level
- **Win Detection** — All boxes on goals = level complete
- **Sound Effects** — Inline Web Audio \`sfx()\` for moves and level completion
- **Keyboard Controls** — Arrow keys or WASD, plus touch d-pad on mobile

## Controls

| Key | Action |
|---|---|
| **↑ ↓ ← →** or **W A S D** | Move player |
| **Z** | Undo last move |
| **R** | Reset level |

| Button | Action |
|---|---|
| **↩ Undo** | Step back |
| **🔄 Reset** | Restart level |
| **◀ Prev / Next ▶** | Change level |
| **1–5** | Jump to a specific level |

## File

\`\`\`
games/sokoban.html
\`\`\`
`,
  'space-invaders': `# 👾 Neon Space Invaders

A single-file HTML/JS implementation of the classic retro fixed-canvas shooter with neon visuals, breakable shields, UFO bonuses, and progressive waves.

## Features

- **Invader Formation** — 11×5 grid of invaders with distinct sprite variants and animated legs
- **Edge Bounce & Step Down** — the formation sweeps side to side and drops when it hits the walls
- **Breakable Shields** — 4 neon shields that erode as bullets hit them (3 damage states)
- **UFO Bonus** — a flying saucer crosses the top for bonus points
- **Progressive Waves** — enemies speed up and fire more aggressively each wave
- **Player Ship** — move with arrows/touch and hold to auto-fire
- **Power-Up Drops** — destroyed invaders can drop falling pickups (UFOs and bosses always drop one):
  - **✦ Spread** — triple-shot fan for 10 seconds
  - **⧫ Double** — twin parallel shots for 10 seconds
  - **🛡 Shield** — absorbs one hit from an enemy bullet or invader
- **Boss Waves** — every 3rd wave spawns a moving boss invader with an HP bar that fires spread shots
- **Wave Clear Bonus** — +100 points and a wave banner when a formation (and boss) is cleared
- **Sound Effects** — Web Audio synth SFX via the inline \`sfx()\` helper
- **Pause Overlay** — visible PAUSED screen; auto-pauses when the tab loses focus
- **Neon Explosion Particles** — every hit bursts into glowing particles
- **3 Lives** — lose a life when shot or when the formation reaches the player
- **Persistent High Score** — saved to \`localStorage\` (canonical \`mg_space_invaders_high\`; legacy \`space_invaders_high\` migrated once)

## Controls

| Key | Action |
|---|---|
| **← →** or **A D** | Move player ship |
| **Space** | Fire (hold for auto-fire) |
| **P** / **Esc** | Pause / resume |
| **R** | Restart |
| Touch drag | Move ship; touch to fire |

## Scoring

| Target | Points |
|---|---|
| Bottom-row invader | 10 |
| Middle-row invader | 20 |
| Top-row invader | 30 |
| UFO | 150 + wave bonus |
| Power-up pickup | 25 |
| Boss invader | 300 + 50 × wave |
| Wave cleared | 100 |

Power-up timers and shield charges reset when you lose a life.

## Tech Stack

- **Language**: Vanilla JavaScript (ES6)
- **Rendering**: Canvas 2D API
- **Dependencies**: None — single self-contained HTML file
- **Storage**: \`localStorage\` (\`mg_space_invaders_high\`; legacy \`space_invaders_high\` read once and migrated)

## File

\`\`\`
games/space-invaders.html
\`\`\`

## Possible Enhancements

- More enemy bullet patterns (aimed shots, lasers)
- Local top-5 high-score table
- Additional boss varieties and weak points
- Repair/refresh shields between waves
`,
  'sudoku': `# 🧩 Neon Sudoku

A single-file HTML/JS Sudoku game with a built-in puzzle generator (solver + symmetry removal), notes/pencil marks, hints, undo, and best-time tracking per difficulty.

## Features

- **4 Difficulties** — Easy / Medium / Hard / Expert, each with more blank cells
- **Built-in Generator** — solves a random grid, then removes cells symmetrically while guaranteeing a unique solution
- **Notes / Pencil Marks** — toggle notes mode to jot down candidate numbers in a cell
- **Auto Notes** — fills every empty cell's notes with valid candidates (history is undoable as one batch; enables notes mode)
- **Copy / Paste Puzzle** — export the current puzzle+solution as an \`NS1:<difficulty>:<81-digit puzzle>:<81-digit solution>\` string to the clipboard, or paste one to load and play it
- **Error Highlighting** — wrong entries are highlighted in red; mistakes are counted
- **Timer** — tracks your solving time
- **Hint** — reveals the correct value for the selected cell
- **Undo** — step back through placements, erasures, hints, and Auto Notes batches
- **Keyboard + Number Pad** — place numbers with keys 1–9 or on-screen buttons
- **Sound Effects** — Web Audio synth SFX via the inline \`sfx()\` helper (select, place, error, erase, hint, win)
- **Persistent Best Times** — saved per difficulty in \`localStorage\`

## Controls

| Key / Action | Result |
|---|---|
| **1–9** | Place number in selected cell |
| **Del / Backspace** | Erase selected cell |
| **↑ ↓ ← →** | Move selection |
| **N** | Toggle notes mode |
| **A** | Auto Notes (fill candidates) |
| **H** | Reveal hint for selected cell |
| **Z** | Undo last action |
| **On-screen** | Number pad + Undo / Notes / Hint / Erase / Auto Notes / Copy / Paste |

## Scoring

Your time is recorded on completion. The best (fastest) time is saved per difficulty under \`mg_sudoku_best_<difficulty>\` and shown in the HUD (legacy \`sudoku_best_<difficulty>\` keys are read once and migrated).

## Tech Stack

- **Language**: Vanilla JavaScript (ES6)
- **Rendering**: DOM (9×9 table grid)
- **Dependencies**: None — single self-contained HTML file
- **Storage**: \`localStorage\` (\`mg_sudoku_best_easy\` / \`mg_sudoku_best_medium\` / \`mg_sudoku_best_hard\` / \`mg_sudoku_best_expert\`)

## File

\`\`\`
games/sudoku.html
\`\`\`

## Possible Enhancements

- "Guess" branching mode with conflict detection
- Shift+number to place a note directly
- Custom color themes for givens/errors
- Mistake limit mode / hardcore scoring
`,
  'tetris': `# ⧫ Neon Tetris

A single-file HTML/JS implementation of the classic block-stacking arcade game with neon visuals, ghost piece, hold mechanic, 7-bag shuffle, and progressive speed ramping.

## Features

- **Classic Tetris** — 10×20 grid with 7 tetrominoes (I, J, L, O, S, T, Z)
- **Rotation with SRS-Style Wall Kicks** — clockwise (↑/W), counter-clockwise (Z), and 180° (X) rotations with kick offset tables for walls/floors
- **Ghost Piece** — highlights where the current piece will land
- **Hold Mechanic** — store a piece for later (one use per lock)
- **Next Queue** — see the upcoming piece
- **7-Bag Shuffle** — guarantees a fair distribution of pieces across the bag
- **DAS / ARR Tuning** — adjustable Delayed Auto Shift (60–300ms) and Auto Repeat Rate (10–120ms) sliders, persisted in \`localStorage\` (\`mg_tetris_das\`, \`mg_tetris_arr\`)
- **Touch Swipes** — drag horizontally to move, drag down to soft drop, tap to rotate CW, quick swipe up to hard drop (in addition to on-screen buttons)
- **Scoring** — standard line-clear scoring (single/ double/ triple/ tetris) multiplied by level
- **Level Progression** — level up every 10 lines, each level increases fall speed
- **Hard & Soft Drop** — instant drop (with bonus points) and tunable soft drop
- **Line-Clear Particles & Screen Shake** — colored particle bursts and board shake on clears (particles reduced and shake disabled under \`prefers-reduced-motion\`; Tetris clears play the win SFX)
- **Pause Overlay** — visible PAUSED screen on the board
- **Persistent High Score** — saved to \`localStorage\` (\`mg_tetris_high\`; legacy \`neon_tetris_high\` migrated once)

## Controls

| Key | Action |
|---|---|
| **← →** or **A / D** | Move left / right (hold for DAS/ARR auto-shift) |
| **↑** or **W** | Rotate clockwise |
| **Z** | Rotate counter-clockwise |
| **X** | Rotate 180° |
| **↓** or **S** | Soft drop (fall faster) |
| **Space** | Hard drop (instant) |
| **C** | Hold / swap piece |
| **P** or **Esc** | Pause / resume |
| Touch buttons | ◀ ▶ move · ⟳ CW · ↺ CCW · ⇄ 180° · ⤓ soft drop · ⤓⤓ hard drop · ⏯ pause |
| Board swipe (touch) | Drag ←/→ move · drag ↓ soft drop · tap rotate CW · quick swipe ↑ hard drop |

## Scoring

| Action | Points |
|---|---|
| Single line | 100 × level |
| Double line | 300 × level |
| Triple line | 500 × level |
| Tetris (4 lines) | 800 × level |
| Hard drop | 2 × distance dropped |

## Tech Stack

- **Language**: Vanilla JavaScript (ES6)
- **Rendering**: Canvas 2D API
- **Dependencies**: None — single self-contained HTML file
- **Storage**: \`localStorage\` (\`mg_tetris_high\`, \`mg_tetris_das\`, \`mg_tetris_arr\`; legacy \`neon_tetris_high\` read once and migrated)

## File

\`\`\`
games/tetris.html
\`\`\`

## Possible Enhancements

- T-spin detection and bonus scoring
- Combo / back-to-back clear multipliers
- Configurable keybinds
- Custom board themes and tile palettes
`,
  'tower-defense': `# ⚔ Neon Tower Defense

A single-file HTML/JS tower defense game where you build defensive towers along a winding enemy path to survive 20 escalating waves, then continue into optional Endless mode. Includes five tower types, upgrades, selling, splash/slow/poison mechanics, boss variants, and 1×/2×/3× speed controls.

## Features

- **Fixed Path** — enemies follow a winding route from start to end
- **5 Tower Types**
  - 🔫 **Gun** — cheap, fast, single-target
  - ❄ **Frost** — slows enemies it hits
  - 🎯 **Sniper** — long range, high single-hit damage
  - 💥 **Cannon** — splash damage in an area
  - ☠ **Poison** — applies poison damage over time (8 DPS for 4s at level 1, refreshed on hit; scales with upgrade bonus)
- **Upgrades** — each tower upgrades through 3 tiers (damage/range/poison scale)
- **Sell Towers** — recover half of the base cost and upgrade investment
- **Wave System** — 20 hand-crafted escalating waves
- **Speed Controls** — 1× / 2× / 3× speed via button or \`F\`, persisted in \`localStorage\` (\`mg_tower_defense_speed\`)
- **Boss Waves** — a boss appears on every 5th wave starting at wave 5 with escalating variants:
  - **Warlord** (waves 5/15/25…): standard boss, +30 bonus gold
  - **Juggernaut** (waves 10/30…): 2.1× HP, 25% damage reduction (armor 0.75), +80 bonus gold
  - **Overlord** (waves 20/40…): 2.4× HP, 15% damage reduction (armor 0.85), +150 bonus gold and +2 lives
  - Boss defeats show a banner with the reward
- **Enemy Variety** — normal, fast (wave 6+), tank (wave 12+), and boss enemies
- **Endless Mode** — after clearing wave 20, choose **Continue Endless** on the Victory screen; waves keep scaling beyond 20 and wave display switches to \`wave/∞\`
- **Accurate Targeting** — towers prioritize the enemy furthest along the full path using cumulative path distance
- **Economy** — earn gold from kills, wave completion bonuses, and boss bonuses
- **Lives** — lose lives when enemies reach the end

## Controls

| Control | Action |
|---|---|
| **Click tower button / 1-5** | Select tower type to place (5 = Poison) |
| **Click free cell** | Place selected tower |
| **Click placed tower** | Select it (shows range) |
| **S / Sell button** | Switch to sell mode, then click tower |
| **Space / Start Wave** | Launch the next wave |
| **⏩ Speed / F** | Cycle game speed 1× → 2× → 3× |
| **Endless button** | Continue past wave 20 from the Victory screen |

## Tower Details

| Tower | Cost | Range | Damage | Special |
|---|---|---|---|---|
| Gun | $40 | 120 | 12 | Fast fire rate |
| Frost | $60 | 100 | 5 | Slows targets |
| Sniper | $100 | 220 | 40 | Long range |
| Cannon | $140 | 130 | 30 | Splash damage |
| Poison | $120 | 130 | 6 | 8 DPS poison for 4s (refreshes) |

Upgrade cost: \`$80 × current level\` (levels 1–3; damage/range scale by +40%/+15% per level; poison DPS scales with the same damage bonus).

## Win / Lose

- **Win** — survive all 20 waves (optionally continue into Endless)
- **Lose** — run out of lives

## Tech Stack

- **Language**: Vanilla JavaScript (ES6)
- **Rendering**: Canvas 2D API
- **Dependencies**: None — single self-contained HTML file
- **Storage**: \`localStorage\` (\`mg_tower_defense_speed\`)

## File

\`\`\`
games/tower-defense.html
\`\`\`

## Possible Enhancements

- More tower types (multi-shot, missile)
- Buildable path (place your own route)
- Additional maps with different paths
- Daily challenge / wave modifiers
`,
  'wordle': `# 🟩 Neon Wordle

A single-file HTML/JS implementation of the popular word-guessing game with neon styling, daily and random modes, on-screen and physical keyboards, and persistent stats.

## Features

- **6×5 Grid** — guess the hidden 5-letter word in up to 6 tries
- **Color Feedback** — green (correct position), yellow (in word, wrong position), gray (not in word)
- **Daily & Random Modes** — a date-seeded daily word plus unlimited random games (random avoids repeating the previous answer)
- **On-Screen & Physical Keyboard** — tap keys or type; keyboard color-codes each letter
- **Invalid Word Handling** — shaking row animation for non-dictionary guesses
- **Hard Mode** — optional toggle enforcing revealed hints: green letters must stay in place, yellow letters must be reused and cannot be replayed in a known-wrong position. Can be changed before the first guess of a game (locked while a game is in progress); setting persists in \`localStorage\` (\`mg_wordle_hard\`)
- **Share Result** — copy an emoji grid summary of the game to the clipboard from the result overlay
- **Sound Effects** — Web Audio synth SFX via the inline \`sfx()\` helper
- **Embedded Word List** — 1,100+ common 5-letter words, zero dependencies
- **Stats Tracking** — games played, win %, current & max streak saved to \`localStorage\` (\`mg_wordle_stats\`; legacy \`wordle_stats\` is migrated on first load); hard-mode games share the same stats
- **Guess Distribution** — bar chart of solved-in-N tries
- **Staggered Tile Reveal** — letters flip in sequence with a pop animation

## Controls

| Key | Action |
|---|---|
| **A–Z** | Type a letter |
| **Enter** | Submit guess |
| **Backspace** | Delete last letter |
| Tap keys (touch) | On-screen keyboard |
| **Hard: On/Off** | Toggle Hard Mode (before first guess, or start a new game) |
| **📋 Share Result** | Copy emoji grid after a game ends |

## Scoring

| Outcome | Stat |
|---|---|
| Solve in N tries (1–6) | Win recorded, streak +1, distribution[N]++ |
| Fail all 6 tries | Streak reset to 0 |

## Tech Stack

- **Language**: Vanilla JavaScript (ES6)
- **Rendering**: DOM (grid + keyboard), no canvas required
- **Dependencies**: None — single self-contained HTML file
- **Storage**: \`localStorage\` (\`mg_wordle_stats\`, \`mg_wordle_hard\`, \`mg_wordle_last\`; legacy \`wordle_stats\` read once and migrated)

## File

\`\`\`
games/wordle.html
\`\`\`

## Possible Enhancements

- Wider word list and full answer-rotation bag to avoid repeats across more than consecutive games
- High-contrast / colorblind-friendly tile palette
- Daily streak calendar and per-day result archive
- Multiplayer / shared challenge links
`,
};

