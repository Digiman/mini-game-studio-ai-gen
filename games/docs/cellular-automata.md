# 🌊 Cellular Automata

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

Click **✦ Pattern** (or press `P`) to cycle through the classic patterns placed in the center of the grid:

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

```
games/cellular-automata.html
```
