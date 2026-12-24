# ⚫ Connect Four

Drop four discs in a row to win. Play against a Minimax AI opponent or locally with 2 players.

## Features

- **Minimax AI** — Alpha-beta pruned search tree (depth 4) with board evaluation
- **2-Player Mode** — Play against a friend on the same device
- **Win Detection** — Horizontal, vertical, and diagonal 4-in-a-row
- **Draw Detection** — All 42 cells filled with no winner
- **Animated Drops** — Discs fall into the grid
- **AI Difficulty** — Easy / Medium / Hard selector (1 / 2 / 4-ply search)
- **Keyboard Support** — Drop by column number

## Controls

| Action | Result |
|---|---|
| **Click column** | Drop disc |
| **1–7** | Drop in column 1–7 |
| **R** | Restart game |

| Button | Action |
|---|---|
| **🤖 vs AI / 👥 2 Players** | Toggle mode |
| **AI difficulty select** | Choose Easy / Medium / Hard (enables vs AI mode) |
| **🔄 New Game** | Restart |

## AI Details

- **Algorithm**: Minimax with alpha-beta pruning
- **Depth**: Easy = 1-ply, Medium = 2-ply, Hard = 4-ply (default)
- **Evaluation**: Center column preference + 2/3-in-a-row scoring
- **Response**: AI moves ~300ms after player

## File

```
games/connect-four.html
```