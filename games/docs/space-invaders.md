# 👾 Neon Space Invaders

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
- **Sound Effects** — Web Audio synth SFX via the inline `sfx()` helper
- **Pause Overlay** — visible PAUSED screen; auto-pauses when the tab loses focus
- **Neon Explosion Particles** — every hit bursts into glowing particles
- **3 Lives** — lose a life when shot or when the formation reaches the player
- **Persistent High Score** — saved to `localStorage` (canonical `mg_space_invaders_high`; legacy `space_invaders_high` migrated once)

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
- **Storage**: `localStorage` (`mg_space_invaders_high`; legacy `space_invaders_high` read once and migrated)

## File

```
games/space-invaders.html
```

## Possible Enhancements

- More enemy bullet patterns (aimed shots, lasers)
- Local top-5 high-score table
- Additional boss varieties and weak points
- Repair/refresh shields between waves
