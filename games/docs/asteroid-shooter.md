# ☄️ Asteroid Shooter

A single-file HTML/JS arcade game where you pilot a ship through an asteroid field, blasting rocks that break apart into smaller pieces. Inspired by the classic Asteroids (1979).

## Features

- **Ship Controls** — Rotate, thrust with animated flame, and shoot
- **Asteroid Fracturing** — Large → Medium → Small (3 sizes, each splits into 2)
- **Wave System** — Each cleared wave spawns more asteroids (capped at 12)
- **Scoring** — 20 pts (large) → 50 pts (medium) → 100 pts (small)
- **3 Lives** — Invincibility blink on respawn (2 seconds)
- **Explosion Particles** — Burst effects on asteroid hits and ship destruction
- **High Score** — Saved to `localStorage` across sessions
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
- **Sound Effects** — Web Audio synth SFX (inline `sfx()` helper)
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
- **Storage**: `localStorage` (`mg_asteroids_high`; legacy `asteroid_high` read once and migrated)

## File

```
games/asteroids.html
```

## Possible Enhancements

- Additional UFO types / escort ships
- Weapon upgrades (laser, homing missiles)
- Boss asteroid encounters
- Daily seeded challenge / wave modifiers