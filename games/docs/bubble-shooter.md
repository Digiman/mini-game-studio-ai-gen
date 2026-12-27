# 🫧 Neon Bubble Shooter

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
- **Particles & Screen Shake** — burst particles and screen shake on large pops and bomb blasts (reduced when `prefers-reduced-motion` is on)
- **Sound Effects** — Web Audio synth SFX via the inline `sfx()` helper
- **Persistent High Score** — saved to `localStorage` (`mg_bubble_shooter_high`; legacy `neon_bubble_high` is migrated on first load)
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
- **Storage**: `localStorage` (`mg_bubble_shooter_high`; legacy `neon_bubble_high` read once and migrated)

## File

```
games/bubble-shooter.html
```

## Possible Enhancements

- Additional power-ups (color erase, queue swap)
- One-bounce wall indicator refinement
- Daily seeded challenge mode
- Boss bubbles / armored bubbles on higher levels
