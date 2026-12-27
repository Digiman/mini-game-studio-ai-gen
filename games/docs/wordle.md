# 🟩 Neon Wordle

A single-file HTML/JS implementation of the popular word-guessing game with neon styling, daily and random modes, on-screen and physical keyboards, and persistent stats.

## Features

- **6×5 Grid** — guess the hidden 5-letter word in up to 6 tries
- **Color Feedback** — green (correct position), yellow (in word, wrong position), gray (not in word)
- **Daily & Random Modes** — a date-seeded daily word plus unlimited random games (random avoids repeating the previous answer)
- **On-Screen & Physical Keyboard** — tap keys or type; keyboard color-codes each letter
- **Invalid Word Handling** — shaking row animation for non-dictionary guesses
- **Hard Mode** — optional toggle enforcing revealed hints: green letters must stay in place, yellow letters must be reused and cannot be replayed in a known-wrong position. Can be changed before the first guess of a game (locked while a game is in progress); setting persists in `localStorage` (`mg_wordle_hard`)
- **Share Result** — copy an emoji grid summary of the game to the clipboard from the result overlay
- **Sound Effects** — Web Audio synth SFX via the inline `sfx()` helper
- **Embedded Word List** — 1,100+ common 5-letter words, zero dependencies
- **Stats Tracking** — games played, win %, current & max streak saved to `localStorage` (`mg_wordle_stats`; legacy `wordle_stats` is migrated on first load); hard-mode games share the same stats
- **Guess Distribution** — bar chart of solved-in-N tries
- **Staggered Tile Reveal** — letters flip in sequence with a pop animation

## Controls

| Key | Action |
|---|---|
| **A–Z** | Type a letter |
| **Enter** | Submit guess |
| **Backspace** | Delete last letter |
| Tap keys (touch) | On-screen keyboard |
| **Hard: On/Off** | Toggle Hard Mode (before first guess, or start a new game) |
| **📋 Share Result** | Copy emoji grid after a game ends |

## Scoring

| Outcome | Stat |
|---|---|
| Solve in N tries (1–6) | Win recorded, streak +1, distribution[N]++ |
| Fail all 6 tries | Streak reset to 0 |

## Tech Stack

- **Language**: Vanilla JavaScript (ES6)
- **Rendering**: DOM (grid + keyboard), no canvas required
- **Dependencies**: None — single self-contained HTML file
- **Storage**: `localStorage` (`mg_wordle_stats`, `mg_wordle_hard`, `mg_wordle_last`; legacy `wordle_stats` read once and migrated)

## File

```
games/wordle.html
```

## Possible Enhancements

- Wider word list and full answer-rotation bag to avoid repeats across more than consecutive games
- High-contrast / colorblind-friendly tile palette
- Daily streak calendar and per-day result archive
- Multiplayer / shared challenge links
