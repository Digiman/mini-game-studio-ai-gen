# 🚀 Neon Platformer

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
- **Sound Effects** — Web Audio synth SFX via the inline `sfx()` helper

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
- **Levels**: ASCII tile maps parsed at runtime (`#` solid, `=` one-way, `^` spikes, `C` coin, `E` walker, `V` flyer, `M` mover, `K` checkpoint, `F` flag, `P` start)

## File

```
games/platformer.html
```

## Possible Enhancements

- Jumping / charging enemy AI types
- Water/fall-through tiles and secret areas
- More levels beyond the 5-level campaign
- Level editor / custom map sharing
