# 🎨 Pixel Art Editor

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
- **Save / Load Project** — Store the grid in `localStorage` (`mg_pixel_art_grid`)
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
| **💾 Save / 📂 Load** | Save/load project in `mg_pixel_art_grid` |

## Saved Project Format

The project is stored as JSON under `mg_pixel_art_grid`:

```json
{ "size": 16, "pixels": ["#1a1a2e", "..."] }
```

Load validates the size (8/16/24/32/48/64), pixel count (`size × size`), and hex color strings before applying it.

## File

```
games/pixel-art-editor.html
```
