# 🏓 Pong / Breakout

Two classic arcade games in one HTML file. Break bricks or play Pong against an AI opponent.

## Features

- **Dual Mode** — Switch between Breakout and Pong
- **Breakout Levels & Patterns** — 5 rotating brick layouts (Classic, Checker, Fortress, Diamond, Stripes) with a Level HUD; clearing a board advances to the next pattern and awards +50 points
- **Breakout Power-Ups** — destroyed bricks can drop falling capsules caught with the paddle:
  - **W** — wide paddle (160px) for 10 seconds
  - **S** — permanently slows the ball slightly (minimum speed 4)
  - **+** — grants an extra life (up to 5)
- **Pong AI Difficulty** — Easy / Medium / Hard tracking via the AI button, persisted in `mg_pong_breakout_ai`
- **Pong** — AI opponent paddle with configurable ball tracking, score tracking
- **Score & High Score** — Persistent high score via localStorage (`mg_pong_breakout_high`; legacy `pong_high` migrated once)
- **Ball Physics** — Angle reflection based on paddle hit position, speed ramping
- **Lives** — 3 lives in Breakout mode
- **Sound Effects** — inline `sfx()` helper for paddle hits, brick hits, level clear, power-ups, and game over
- **Touch Controls** — on-screen left/launch/right buttons (launch works in both Breakout and Pong)

## Controls

| Key | Action |
|---|---|
| **← →** | Move paddle |
| **Space** | Launch ball |

| Button | Action |
|---|---|
| **🔄 Breakout / Pong** | Switch game mode |
| **🤖 AI: Easy/Medium/Hard** | Cycle Pong AI difficulty |

## File

```
games/pong-breakout.html
```

## Possible Enhancements

- Multi-ball power-up
- More brick layouts and moving bricks
- Pong power-ups / tournament scoring
- Local leaderboard