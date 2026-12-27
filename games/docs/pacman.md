# 👻 Neon Maze — Synthwave Pac-Man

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
- **Fonts**: Orbitron and Press Start 2P (SIL Open Font License), embedded as base64 `woff2` data URIs so the single file works offline
- **Storage**: `localStorage` — `mg_pacman_high` (best score) and `mg_pacman_muted` (sound preference)
- **Accessibility**: focus-visible outlines, ARIA labels on HUD groups, buttons and dialogs, `prefers-reduced-motion` path that removes non-essential animation

## File

```
games/pacman.html
```

Single self-contained file (~200 KB): inline `<style>`, inline scripts and embedded fonts. The multi-file source project with its Node test suite lives alongside this repository in `PacManGame/`; `games/pacman.html` is generated from it.
