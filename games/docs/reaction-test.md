# 🔮 Reaction Time Test

Test your reflexes across 3 modes: Aim Trainer, Sequence Recall, and Moving Target (Chaser). Tracks your best times per mode in `localStorage`.

## Modes

| Mode | Description | Best time measures |
|---|---|---|
| 🎯 **Aim** | Click targets that appear around the screen (default 10 rounds) | Fastest single-target reaction |
| 🧠 **Sequence** | Remember and repeat an expanding sequence of quadrants | Average time per quadrant tap in a completed round |
| 🏃 **Chaser** | Click a moving target that speeds up as you hit it (default 10 hits) | Average hit time over a full run |

The **Rounds** button cycles 5 / 10 / 15 and applies to Aim (target count) and Chaser (hit count); Sequence continues to grow indefinitely. The selection persists in `localStorage` (`mg_reaction_rounds`).

## Features

- **Best Times** — persisted per mode via `localStorage` (`mg_reaction_best`; legacy `reaction_best` is migrated once)
- **Rounds Selector** — 5 / 10 / 15 rounds for Aim and Chaser, remembered across sessions
- **Average Tracking** — live session average; final average shown in the completion message
- **Hit Counter & Run Timer** — Aim and Chaser show `Hits: x/N`; Chaser shows elapsed run time
- **New Best Flash** — canvas banner when a personal best is beaten
- **Visual Feedback** — pulsing targets, glow effects, and chaser trails
- **Progressive Difficulty** — Chaser speeds up and shrinks as you hit it; Sequence grows by one quadrant each round
- **Chaser Cooldown** — brief 500 ms re-arm between hits; clicks during cooldown are ignored and not counted as hits
- **Sound Effects** — Web Audio synth SFX via the inline `sfx()` helper (hit, miss, round clear, completion, fail)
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

There is no cumulative score; each mode reports reaction/average time in milliseconds and saves the best per mode (`mg_reaction_best`).

## Tech Stack

- **Language**: Vanilla JavaScript (ES6)
- **Rendering**: Canvas 2D API
- **Dependencies**: None — single self-contained HTML file
- **Storage**: `localStorage` (`mg_reaction_best`, `mg_reaction_rounds`; legacy `reaction_best` read once and migrated)

## File

```
games/reaction-test.html
```

## Possible Enhancements

- Per-mode run history / trend chart
- Custom rounds values (e.g. 3 / 20)
- Keyboard-accessible target mode
- More sequence patterns and color-blind palette option
