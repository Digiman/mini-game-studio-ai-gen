# 🎮 Mini Game Studio

[![GitHub Pages](https://img.shields.io/badge/🌐-Live%20Site-ff8800?style=flat-square&logo=github)](https://digiman.github.io/mini-game-studio-ai-gen/)

A collection of **23 single-file HTML/JS games and interactive tools** — no dependencies, no build steps, just open and play. Each project is self-contained in a single `.html` file with full documentation in `games/docs/`.

---

## 🏔️ [Landscape Generator](games/landscape-generator.html)
Procedural pixel-art terrain with layered noise and a seed system for sharing favorites.
📄 [Docs](games/docs/landscape-generator.md)

## 🐍 [Neon Snake](games/snake.html)
Classic snake with neon visuals, 5 power-ups, and progressive speed ramping.
📄 [Docs](games/docs/snake-game.md)

## ☄️ [Asteroid Shooter](games/asteroids.html)
Arcade space shooter where asteroids break apart. Waves, lives, and explosions.
📄 [Docs](games/docs/asteroid-shooter.md)

## ✦ [Particle Sandbox](games/particle-sandbox.html)
Physics playground with gravity, wind, collisions, and bouncing particles.
📄 [Docs](games/docs/particle-sandbox.md)

## 🌀 [Mandelbrot Explorer](games/mandelbrot.html)
Infinite zoom fractal viewer with 5 psychedelic color palettes.
📄 [Docs](games/docs/mandelbrot-explorer.md)

## 🎹 [Mini Piano / Sequencer](games/piano-sequencer.html)
Playable piano with step sequencer, 4 waveforms, visualizer, and WAV export.
📄 [Docs](games/docs/piano-sequencer.md)

## 🃏 [Memory Match](games/memory-match.html)
Flip cards to find matching pairs. Timer, move counter, configurable grid sizes.
📄 [Docs](games/docs/memory-match.md)

## 💣 [Minesweeper](games/minesweeper.html)
Classic minesweeper with flood-fill, flagging, and 3 difficulty levels.
📄 [Docs](games/docs/minesweeper.md)

## 🧩 [Sokoban](games/sokoban.html)
Push-box puzzle with 5 levels, undo support, and keyboard controls.
📄 [Docs](games/docs/sokoban.md)

## 🏓 [Pong / Breakout](games/pong-breakout.html)
Two classics in one. Break bricks or play Pong against an AI opponent.
📄 [Docs](games/docs/pong-breakout.md)

## 🌊 [Cellular Automata](games/cellular-automata.html)
Game of Life, Sand, and Seeds. Paint cells and watch them evolve.
📄 [Docs](games/docs/cellular-automata.md)

## ⚫ [Connect Four](games/connect-four.html)
Drop four in a row. Play against Minimax AI or 2-player local.
📄 [Docs](games/docs/connect-four.md)

## 🎨 [Pixel Art Editor](games/pixel-art-editor.html)
Draw pixel art with undo/redo, flood fill, color palette, and PNG export.
📄 [Docs](games/docs/pixel-art-editor.md)

## 🔮 [Reaction Test](games/reaction-test.html)
3 modes: Aim Trainer, Sequence Recall, and Moving Target.
📄 [Docs](games/docs/reaction-test.md)

## ⧫ [Neon Tetris](games/tetris.html)
Classic block stacking with ghost piece, hold, next queue, and 7-bag shuffle.
📄 [Docs](games/docs/tetris.md)

## ⚔ [Neon Tower Defense](games/tower-defense.html)
Build towers along the enemy path and survive 20 escalating waves.
📄 [Docs](games/docs/tower-defense.md)

## 🚀 [Neon Platformer](games/platformer.html)
2D platformer with double jump, enemies, hazards, and 5 handcrafted levels.
📄 [Docs](games/docs/platformer.md)

## ✚ [Neon 2048](games/2048.html)
Slide and merge matching tiles to reach the 2048 tile. Undo, animations, and best score.
📄 [Docs](games/docs/2048.md)

## 👾 [Neon Space Invaders](games/space-invaders.html)
Retro shooter: defend with shields, shoot UFOs, and clear escalating invader waves.
📄 [Docs](games/docs/space-invaders.md)

## 🟩 [Neon Wordle](games/wordle.html)
Guess the hidden word in 6 tries with color feedback. Daily and random modes with stats.
📄 [Docs](games/docs/wordle.md)

## 🧩 [Neon Sudoku](games/sudoku.html)
Fill the 9×9 grid with notes, hints, undo, and unique puzzles in 4 difficulties.
📄 [Docs](games/docs/sudoku.md)

## 🫧 [Neon Bubble Shooter](games/bubble-shooter.html)
Aim and shoot to match 3+ bubbles, pop clusters, and drop floating groups.
📄 [Docs](games/docs/bubble-shooter.md)

## 👻 [Neon Maze — Pac-Man](games/pacman.html)
Synthwave Pac-Man with 4 smart ghosts, 6 rotating mazes, power pellets, bonus fruit, and 4 original tracks synthesized live with Web Audio.
📄 [Docs](games/docs/pacman.md)

---

## 🗂 Project Structure

```
mini-game-studio-ai-gen/
├── index.html                 # 🏠 Catalog homepage (23 projects)
├── README.md
├── docs/                      # 📚 Repo / tech docs (incl. plans/)
├── scripts/                   # 🔧 Build tools (docs embed, screenshots)
├── games/                     # 23 game HTML files
│   └── docs/                  #   └─ per-game markdown docs (23 files)
├── embedded-docs.js           # ⚙️ Generated docs fallback (never hand-edit)
└── screenshots/               # 23 PNG screenshots
```

## 💻 Tech

All projects are built with **vanilla JavaScript (ES6)** and the **Canvas 2D API**. Zero dependencies, zero build tools — just open the `.html` files in any modern browser.

- **Audio**: Web Audio API (piano/sequencer, Neon Maze 4-track synthwave soundtrack + arcade SFX)
- **AI**: Minimax with alpha-beta pruning (Connect Four)
- **Physics**: Particle collision, ball reflection, gravity simulation
- **Storage**: `localStorage` for high scores and best times
- **Compatibility**: Chrome, Firefox, Safari, Edge — desktop and mobile

## 🚀 Getting Started

1. Clone or download the repository
2. Open **`index.html`** for the visual catalog, or open any `.html` file from the `games/` folder
3. That's it — no server, no install, no build

## 🌐 Live Site (GitHub Pages)

The app is published automatically to **GitHub Pages**:

- **URL:** <https://digiman.github.io/mini-game-studio-ai-gen/>
- Every push to `main` triggers an automatic redeploy (see `.github/workflows/pages.yml`).
- You can also trigger a manual redeploy from the **Actions** tab → _Deploy to GitHub Pages_ → **Run workflow**.

The published site is this same static repo — `index.html` is the catalog, and every game and its docs are served directly from the `games/` folder.

## 🤖 How It Was Built

This project is a showcase of **AI-assisted game development**. Every game, the catalog homepage, the docs viewer, and the documentation were authored by an AI coding agent rather than written by hand.

**The toolchain:**

- **ZCode** — the interactive terminal-based coding agent used to design, write, and iterate on every file in this repo
- **OpenRouter** — the API gateway that routes the agent's requests to the underlying model
- **DeepSeek V4 Flash** — the large language model generating the code, visuals logic, and documentation

The workflow was simple: each game was requested in natural language, ZCode generated the single-file implementation, and the output was reviewed and refined in an interactive loop. All 23 games, the themed catalog (`index.html`), the documentation viewer (`docs-viewer.html`), and the served docs were produced this way.

> **TL;DR** — Human ideas + AI execution. Everything in `games/`, `games/docs/`, and the two top-level HTML files was generated with **ZCode + OpenRouter + DeepSeek V4 Flash**.

## 🧠 AI Model Testing

These games were designed to test different AI model capabilities:

| Capability | Game |
|---|---|
| Algorithm & Logic | Sokoban, Minesweeper, Connect Four, Tetris, 2048, Sudoku |
| Real-Time Physics | Pong/Breakout, Particle Sandbox, Bubble Shooter |
| Simulation | Cellular Automata |
| Procedural Generation | Landscape Generator, Mandelbrot |
| Audio & Sequencing | Piano/Sequencer |
| Game Loop Design | Snake, Asteroid Shooter, Memory Match, Space Invaders |
| Reflex & Timing | Reaction Test |
| Creative Tools | Pixel Art Editor |
| Strategy & Resource Mgmt | Tower Defense |
| Platforming & Level Design | Platformer |
| Word & Logic Puzzles | Wordle |