# scripts/ — Build tooling

Small Node / shell utilities used during development. No `package.json`, no npm deps — plain scripts.

| Script | Purpose |
|---|---|
| `build-embedded-docs.js` | Regenerates `embedded-docs.js` (repo root) from the markdown files in `games/docs/`. This is the docs-viewer's fetch fallback. **Never hand-edit `embedded-docs.js` — always regenerate.** CI fails the deploy if they drift. |
| `screenshots.mjs` | **Preferred.** Captures `screenshots/*.png` for every game (or the ones passed as args) via headless Chrome + CDP with no dependencies. Each game gets a setup routine (dismiss overlays, play a few moves, render features) and an optional per-game viewport; output defaults to 900×900 square shots that match the catalog cards. Warns if `GAMES` drifts from `games/*.html`. Pac-Man's shipped screenshot is hand-supplied (1280×720); its registered setup regenerates a 1280×800 desktop shot if requested. |
| `screenshots.sh` | Simple shell fallback using `chrome --headless --screenshot` for every game (or args). Dismisses the start overlay generically; less expressive than `.mjs`. |

## Usage

```bash
# Docs embed — run after touching any games/docs/*.md
node scripts/build-embedded-docs.js > embedded-docs.js

# Verify the embed is current (same diff CI runs)
node scripts/build-embedded-docs.js > /tmp/emb.js && diff /tmp/emb.js embedded-docs.js

# Screenshots — all games, or specific ones
node scripts/screenshots.mjs            # all games (recommended)
node scripts/screenshots.mjs snake tetris   # just those two
```

## Adding a game

See `AGENTS.md` — adding a game touches `games/<name>.html`, `games/docs/<doc-id>.md`, `docs-viewer.html`'s GAMES array, `index.html`, `README.md`, `scripts/screenshots.mjs` (and `screenshots.sh` if you want the fallback to cover it), and requires regenerating `embedded-docs.js`.