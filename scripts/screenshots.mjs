#!/usr/bin/env node
// Capture in-game screenshots for Mini Game Studio using headless Chrome
// via the Chrome DevTools Protocol (CDP) driven over native WebSocket —
// no Puppeteer/Playwright dependency needed.
//
// Usage: node scripts/screenshots.mjs [game1 game2 ...]
//   (no args = capture all games registered in GAMES below)
import { spawn } from 'node:child_process';
import { writeFileSync, mkdirSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const OUT_DIR = join(ROOT, 'screenshots');
mkdirSync(OUT_DIR, { recursive: true });

const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const $ = (id) => `document.getElementById(${JSON.stringify(id)})`;
const click = (id) => `${$(id)}.click()`;
const kd = (key) => `document.dispatchEvent(new KeyboardEvent('keydown',{key:${JSON.stringify(key)},bubbles:true}))`;
const ku = (key) => `document.dispatchEvent(new KeyboardEvent('keyup',{key:${JSON.stringify(key)},bubbles:true}))`;
const stmts = (...items) => `(() => { ${items.join('; ')}; })()`;
const tap = (key) => stmts(kd(key), ku(key));
const clickCanvas = (fx, fy, type = 'click') => `(() => {
  const c = document.getElementById('canvas') || document.getElementById('board');
  const r = c.getBoundingClientRect();
  c.dispatchEvent(new MouseEvent('${type}', {
    clientX: r.left + r.width * ${fx}, clientY: r.top + r.height * ${fy}, bubbles: true,
  }));
})()`;

// Per-game capture viewport (defaults to 900×900 — a square matches the catalog cards).
// pacman's shipped screenshot is a hand-supplied 1280×720 shot; this viewport
// matches the desktop layout if it is regenerated with `screenshots.mjs pacman`.
const VIEWPORTS = {
  pacman: [1280, 800],
};

// Each entry maps an html source basename to how to bring the game to a
// screenshottable state (dismiss start overlay + run a few steps).
const GAMES = {
  '2048': async (page) => {
    await page.eval(click('startBtn'));
    for (const k of ['ArrowUp', 'ArrowLeft', 'ArrowDown', 'ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowRight']) {
      await page.eval(kd(k));
      await delay(120);
    }
  },
  'asteroids': async (page) => {
    await page.eval(click('startBtn'));
    await page.wait(700);
    await page.eval(kd('ArrowUp'));
    await page.wait(200);
    await page.eval(kd(' '));
    await page.wait(160);
    await page.eval(stmts(ku('ArrowUp'), kd('ArrowLeft'), kd(' ')));
    await page.wait(160);
    await page.eval(stmts(ku('ArrowLeft'), kd(' ')));
    await page.wait(320);
  },
  'bubble-shooter': async (page) => {
    await page.eval(click('startBtn'));
    await page.wait(350);
    for (const fx of [0.32, 0.68, 0.45]) {
      await page.eval(clickCanvas(fx, 0.45));
      await page.wait(450);
    }
  },
  'cellular-automata': async (page) => {
    // Cycle to the R-pentomino pattern, evolve it, then pause on a lively frame.
    await page.eval(stmts(click('patternBtn'), click('patternBtn'), click('patternBtn')));
    await page.eval(click('playBtn'));
    await page.wait(1400);
    await page.eval(click('playBtn'));
  },
  'connect-four': async (page) => {
    for (const key of ['4', '3', '5', '4']) {
      await page.eval(kd(key));
      await page.wait(700);
    }
  },
  'landscape-generator': async (page) => {
    await page.eval(`(() => {
      document.getElementById('seedInput').value = '4242';
      ${click('palettePresetBtn')};
      ${click('regenerateBtn')};
    })()`);
    await page.wait(2650); // let the fade finish and the palette toast clear
  },
  'mandelbrot': async (page) => {
    await page.wait(900); // initial Mandelbrot render
    // Pan the view so the center lands near the famous c = -0.8 + 0.156i Julia seed,
    // then toggle Julia mode to show the feature.
    await page.eval(`(() => {
      const c = document.getElementById('canvas');
      const r = c.getBoundingClientRect();
      const sx = r.width / 600, sy = r.height / 600;
      const x0 = r.left + 300 * sx, y0 = r.top + 300 * sy;
      const x1 = r.left + 308.571 * sx, y1 = r.top + 261 * sy;
      c.dispatchEvent(new MouseEvent('mousedown', { clientX: x0, clientY: y0, bubbles: true }));
      c.dispatchEvent(new MouseEvent('mousemove', { clientX: x1, clientY: y1, bubbles: true }));
      c.dispatchEvent(new MouseEvent('mouseup', { clientX: x1, clientY: y1, bubbles: true }));
    })()`);
    await page.wait(450);
    await page.eval(click('juliaBtn'));
    await page.wait(1200);
  },
  'memory-match': async (page) => {
    await page.eval(`(() => {
      const seen = new Map();
      cards.forEach((c, i) => { if (!seen.has(c)) seen.set(c, []); seen.get(c).push(i); });
      const groups = [...seen.values()];
      flipCard(groups[0][0]); flipCard(groups[0][1]);
    })()`);
    await page.wait(650);
    await page.eval(`(() => {
      const seen = new Map();
      cards.forEach((c, i) => { if (!seen.has(c)) seen.set(c, []); seen.get(c).push(i); });
      const groups = [...seen.values()];
      flipCard(groups[1][0]); flipCard(groups[2][0]);
    })()`);
    await page.wait(220);
  },
  'minesweeper': async (page) => {
    await page.eval(`(() => {
      let zero = null;
      for (let r = 0; r < gridSize && !zero; r++)
        for (let c = 0; c < gridSize; c++) if (grid[r][c] === 0) { zero = [r, c]; break; }
      if (zero) handleClick(zero[0], zero[1]);
      let flagged = 0;
      for (let r = 0; r < gridSize && flagged < 2; r++)
        for (let c = 0; c < gridSize && flagged < 2; c++)
          if (grid[r][c] === -1) { flag(r, c); flagged++; }
    })()`);
    await page.wait(250);
  },
  'pacman': async (page) => {
    const code = (k, c) => `(() => {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: ${JSON.stringify(k)}, code: ${JSON.stringify(c)}, bubbles: true }));
      window.dispatchEvent(new KeyboardEvent('keyup', { key: ${JSON.stringify(k)}, code: ${JSON.stringify(c)}, bubbles: true }));
    })()`;
    await page.eval(click('start-btn'));
    await page.wait(2400);
    await page.eval(code('ArrowLeft', 'ArrowLeft'));
    await page.wait(650);
    await page.eval(code('ArrowUp', 'ArrowUp'));
    await page.wait(450);
  },
  'particle-sandbox': async (page) => {
    await page.eval(stmts(click('spawnBtn'), click('emitBtn'), click('trailToggle')));
    await page.wait(650);
  },
  'piano-sequencer': async (page) => {
    // Cycle Empty → Twinkle → Ode to Joy → Arpeggio, then play for a live shot.
    await page.eval(stmts(click('presetBtn'), click('presetBtn'), click('presetBtn')));
    await page.wait(150);
    await page.eval(click('playBtn'));
    await page.wait(650);
  },
  'pixel-art-editor': async (page) => {
    await page.eval(`(() => {
      ${click('mirrorXBtn')}; ${click('mirrorYBtn')};
      const sw = document.querySelectorAll('.color-swatch');
      const r = canvas.getBoundingClientRect();
      const toClient = (row, col) => {
        const cs = 480 / gridSize;
        return {
          x: r.left + ((col + 0.5) * cs) * r.width / 480,
          y: r.top + ((row + 0.5) * cs) * r.height / 480,
        };
      };
      const stroke = (cells, colorIdx) => {
        sw[colorIdx].click();
        cells.forEach(([row, col], i) => {
          const p = toClient(row, col);
          canvas.dispatchEvent(new MouseEvent(i === 0 ? 'mousedown' : 'mousemove', {
            clientX: p.x, clientY: p.y, bubbles: true,
          }));
        });
        const last = toClient(cells[cells.length - 1][0], cells[cells.length - 1][1]);
        canvas.dispatchEvent(new MouseEvent('mouseup', { clientX: last.x, clientY: last.y, bubbles: true }));
      };
      stroke([[2,3],[2,4],[3,3],[3,4],[4,2],[4,5]], 5);
      stroke([[5,3],[5,4],[6,3],[6,4],[7,2],[7,5],[7,6],[7,7]], 4);
      stroke([[8,3],[8,4],[9,2],[9,5],[10,3],[10,4],[11,4]], 6);
      ${click('saveBtn')};
    })()`);
    await page.wait(250);
  },
  'platformer': async (page) => {
    await page.eval(click('startBtn'));
    await page.wait(500);
    await page.eval(kd('ArrowRight'));
    await page.wait(450);
    await page.eval(kd('ArrowUp'));
    await page.wait(350);
    await page.eval(ku('ArrowUp'));
    await page.wait(250);
    await page.eval(ku('ArrowRight'));
    await page.wait(150);
  },
  'pong-breakout': async (page) => {
    await page.eval(click('startBtn'));
    await page.wait(180);
    await page.eval(tap(' '));
    await page.wait(850);
    await page.eval(kd('ArrowLeft'));
    await page.wait(250);
    await page.eval(ku('ArrowLeft'));
    await page.wait(250);
  },
  'reaction-test': async (page) => {
    await page.eval(click('startOverlay'));
    await page.wait(180);
    await page.eval(`(() => {
      const t = aim.targets[0];
      const c = document.getElementById('canvas');
      const r = c.getBoundingClientRect();
      c.dispatchEvent(new MouseEvent('click', {
        clientX: r.left + t.x / 500 * r.width,
        clientY: r.top + t.y / 500 * r.height,
        bubbles: true,
      }));
    })()`);
    await page.wait(1150); // next target has spawned, avg/best updated
  },
  'snake': async (page) => {
    await page.eval(click('startBtn'));
    await page.wait(120);
    await page.eval(`food = { x: snake[0].x + 1, y: snake[0].y }`);
    await page.wait(420);
    await page.eval(`food = { x: snake[0].x + 1, y: snake[0].y }`);
    await page.wait(420);
    await page.eval(tap('ArrowUp'));
    await page.wait(260);
  },
  'sokoban': async (page) => {
    await page.eval(`document.querySelectorAll('#levelSelect .lvl-btn')[4].click()`);
    await page.wait(120);
    await page.eval(tap('ArrowRight'));
    await page.wait(120);
  },
  'space-invaders': async (page) => {
    await page.eval(click('startBtn'));
    await page.wait(1800); // let the formation animate for a lively shot
  },
  'sudoku': async (page) => {
    await page.eval(click('startBtn'));
    await page.wait(300);
    await page.eval(click('hintBtn'));
    await page.wait(300);
  },
  'tetris': async (page) => {
    await page.eval(click('startBtn'));
    await page.wait(250);
    // Piece 1: shift left, rotate, hard drop.
    await page.eval(kd('ArrowLeft'));
    await page.wait(220);
    await page.eval(stmts(ku('ArrowLeft'), kd('ArrowUp'), kd(' ')));
    await page.wait(260);
    // Piece 2: shift right, rotate twice, hard drop.
    await page.eval(kd('ArrowRight'));
    await page.wait(220);
    await page.eval(stmts(ku('ArrowRight'), kd('ArrowUp'), kd('ArrowUp'), kd(' ')));
    await page.wait(260);
    // Piece 3: hard drop in the middle.
    await page.eval(kd(' '));
    await page.wait(350);
  },
  'tower-defense': async (page) => {
    await page.eval(click('startBtn'));
    await page.wait(200);
    await page.eval(`(() => {
      const place = (col, row, type) => {
        document.getElementById('tb-' + type).click();
        const c = document.getElementById('canvas');
        const r = c.getBoundingClientRect();
        c.dispatchEvent(new MouseEvent('click', {
          clientX: r.left + (col + 0.5) / 18 * r.width,
          clientY: r.top + (row + 0.5) / 12 * r.height,
          bubbles: true,
        }));
      };
      place(4, 4, 'gun');
      place(8, 4, 'frost');
      ${click('skipBtn')};
    })()`);
    await page.wait(1500);
  },
  'wordle': async (page) => {
    await page.eval(`(function(){
      // enter a valid guess so the board shows color feedback
      for (const ch of 'about') typeLetter(ch);
      submitGuess();
    })()`);
    await page.wait(900); // let flip animations complete
  },
};

// ─── Minimal CDP client ─────────────────────────────────────────────────────
class CDP {
  constructor(ws) { this.ws = ws; this.id = 0; this.pending = new Map(); this.onEvent = null; }
  send(method, params = {}) {
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  static async connect(port) {
    // poll for the ws endpoint
    let pages;
    for (let i = 0; i < 50; i++) {
      try {
        const r = await fetch(`http://127.0.0.1:${port}/json/list`);
        pages = await r.json();
        if (pages.length) break;
      } catch { /* page not ready yet */ }
      await delay(100);
    }
    const page = pages.find(p => p.type === 'page');
    const ws = new WebSocket(page.webSocketDebuggerUrl);
    await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
    const cdp = new CDP(ws);
    ws.onmessage = (ev) => {
      const msg = JSON.parse(ev.data.toString());
      if (msg.id && cdp.pending.has(msg.id)) {
        const p = cdp.pending.get(msg.id);
        cdp.pending.delete(msg.id);
        msg.error ? p.reject(new Error(msg.error.message)) : p.resolve(msg.result);
      } else if (msg.method && cdp.onEvent) {
        cdp.onEvent(msg);
      }
    };
    return cdp;
  }
}

// Evaluate JS in the page and await the returned promise.
async function evalJs(cdp, expression) {
  const res = await cdp.send('Runtime.evaluate', {
    expression: `(async()=>{ try{ return await (${expression}); }catch(e){ return 'ERR:'+e.message; } })().then(v=>JSON.stringify(v))`,
    awaitPromise: true,
    returnByValue: true,
  });
  return res.result?.value;
}

class Page {
  constructor(cdp) { this.cdp = cdp; }
  async eval(expr) {
    const out = await evalJs(this.cdp, expr);
    if (typeof out === 'string' && out.startsWith('"ERR:')) {
      throw new Error(`Setup error: ${out} in ${expr.slice(0, 120)}`);
    }
    return out;
  }
  async wait(ms) { await delay(ms); }
}

function delay(ms) { return new Promise(r => setTimeout(r, ms)); }

// ─── Launch & capture ───────────────────────────────────────────────────────
async function captureGame(name) {
  const file = join(ROOT, 'games', name + '.html');
  const port = 9225 + (Math.random() * 1000 | 0);
  const chrome = spawn(CHROME, [
    '--headless=new', '--disable-gpu', '--no-sandbox',
    '--autoplay-policy=no-user-gesture-required',
    `--remote-debugging-port=${port}`,
    '--window-size=1280,900', '--hide-scrollbars',
    'about:blank',
  ], { stdio: 'ignore' });

  try {
    const cdp = await CDP.connect(port);
    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');
    // navigate
    await cdp.send('Page.navigate', { url: 'file://' + file });
    // wait for load
    await new Promise((resolve) => {
      cdp.onEvent = (msg) => { if (msg.method === 'Page.loadEventFired') resolve(); };
      setTimeout(resolve, 3000); // safety fallback
    });
    await delay(600);

    // size the page to a pleasant capture viewport
    const [vw, vh] = VIEWPORTS[name] || [900, 900];
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: vw, height: vh, deviceScaleFactor: 1, mobile: false,
    });
    await delay(300);

    // run the game-specific setup to reveal gameplay
    const setup = GAMES[name] || (async () => {
      await evalJs(cdp, `document.getElementById('startBtn')?.click()`);
    });
    const page = new Page(cdp);
    await setup(page);
    await delay(400);

    const shot = join(OUT_DIR, name + '.png');
    const res = await cdp.send('Page.captureScreenshot', { format: 'png' });
    writeFileSync(shot, Buffer.from(res.data, 'base64'));
    console.log(`Captured ${name}.png (${res.data.length} base64 chars)`);
  } finally {
    chrome.kill();
  }
}

// Warn if the GAMES map drifts from the games directory (missing or stale entries).
const gameFiles = readdirSync(join(ROOT, 'games')).filter(f => f.endsWith('.html')).map(f => f.slice(0, -5));
const missingRegistered = gameFiles.filter(g => !(g in GAMES));
const staleRegistered = Object.keys(GAMES).filter(g => !gameFiles.includes(g));
if (missingRegistered.length) console.warn(`[screenshots] not registered in GAMES: ${missingRegistered.join(', ')}`);
if (staleRegistered.length) console.warn(`[screenshots] registered but no game file: ${staleRegistered.join(', ')}`);

// ─── Main ───────────────────────────────────────────────────────────────────
const args = process.argv.slice(2);
const targets = args.length ? args : Object.keys(GAMES);
for (const t of targets) {
  await captureGame(t);
}
console.log('Screenshots done.');
