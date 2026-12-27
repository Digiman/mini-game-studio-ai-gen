# ⚔ Neon Tower Defense

A single-file HTML/JS tower defense game where you build defensive towers along a winding enemy path to survive 20 escalating waves, then continue into optional Endless mode. Includes five tower types, upgrades, selling, splash/slow/poison mechanics, boss variants, and 1×/2×/3× speed controls.

## Features

- **Fixed Path** — enemies follow a winding route from start to end
- **5 Tower Types**
  - 🔫 **Gun** — cheap, fast, single-target
  - ❄ **Frost** — slows enemies it hits
  - 🎯 **Sniper** — long range, high single-hit damage
  - 💥 **Cannon** — splash damage in an area
  - ☠ **Poison** — applies poison damage over time (8 DPS for 4s at level 1, refreshed on hit; scales with upgrade bonus)
- **Upgrades** — each tower upgrades through 3 tiers (damage/range/poison scale)
- **Sell Towers** — recover half of the base cost and upgrade investment
- **Wave System** — 20 hand-crafted escalating waves
- **Speed Controls** — 1× / 2× / 3× speed via button or `F`, persisted in `localStorage` (`mg_tower_defense_speed`)
- **Boss Waves** — a boss appears on every 5th wave starting at wave 5 with escalating variants:
  - **Warlord** (waves 5/15/25…): standard boss, +30 bonus gold
  - **Juggernaut** (waves 10/30…): 2.1× HP, 25% damage reduction (armor 0.75), +80 bonus gold
  - **Overlord** (waves 20/40…): 2.4× HP, 15% damage reduction (armor 0.85), +150 bonus gold and +2 lives
  - Boss defeats show a banner with the reward
- **Enemy Variety** — normal, fast (wave 6+), tank (wave 12+), and boss enemies
- **Endless Mode** — after clearing wave 20, choose **Continue Endless** on the Victory screen; waves keep scaling beyond 20 and wave display switches to `wave/∞`
- **Accurate Targeting** — towers prioritize the enemy furthest along the full path using cumulative path distance
- **Economy** — earn gold from kills, wave completion bonuses, and boss bonuses
- **Lives** — lose lives when enemies reach the end

## Controls

| Control | Action |
|---|---|
| **Click tower button / 1-5** | Select tower type to place (5 = Poison) |
| **Click free cell** | Place selected tower |
| **Click placed tower** | Select it (shows range) |
| **S / Sell button** | Switch to sell mode, then click tower |
| **Space / Start Wave** | Launch the next wave |
| **⏩ Speed / F** | Cycle game speed 1× → 2× → 3× |
| **Endless button** | Continue past wave 20 from the Victory screen |

## Tower Details

| Tower | Cost | Range | Damage | Special |
|---|---|---|---|---|
| Gun | $40 | 120 | 12 | Fast fire rate |
| Frost | $60 | 100 | 5 | Slows targets |
| Sniper | $100 | 220 | 40 | Long range |
| Cannon | $140 | 130 | 30 | Splash damage |
| Poison | $120 | 130 | 6 | 8 DPS poison for 4s (refreshes) |

Upgrade cost: `$80 × current level` (levels 1–3; damage/range scale by +40%/+15% per level; poison DPS scales with the same damage bonus).

## Win / Lose

- **Win** — survive all 20 waves (optionally continue into Endless)
- **Lose** — run out of lives

## Tech Stack

- **Language**: Vanilla JavaScript (ES6)
- **Rendering**: Canvas 2D API
- **Dependencies**: None — single self-contained HTML file
- **Storage**: `localStorage` (`mg_tower_defense_speed`)

## File

```
games/tower-defense.html
```

## Possible Enhancements

- More tower types (multi-shot, missile)
- Buildable path (place your own route)
- Additional maps with different paths
- Daily challenge / wave modifiers
