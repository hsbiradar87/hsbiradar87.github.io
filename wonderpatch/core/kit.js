/* Helpers shared by the grid, pixel and board games. */
(function () {
  const WP = window.WP, { C } = WP;
  WP.DIRS = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };

  /* Moves something from square to square. e has x, y (its square), d (direction), p (how far to the next square) and want. */
  WP.walk = (e, dist, pick) => {
    if (e.d && e.want && e.want[0] === -e.d[0] && e.want[1] === -e.d[1]) { e.x += e.d[0]; e.y += e.d[1]; e.d = e.want; e.p = 1 - e.p; }
    for (let guard = 0; dist > 0 && guard < 9; guard++) {
      if (!e.d) { e.d = pick(e); e.p = 0; if (!e.d) return; e.last = e.d; }
      const s = Math.min(dist, 1 - e.p); e.p += s; dist -= s;
      if (e.p > 0.999999) { e.x += e.d[0]; e.y += e.d[1]; e.d = null; e.p = 0; }
    }
  };
  WP.where = (e) => (e.d ? [e.x + e.d[0] * e.p, e.y + e.d[1] * e.p] : [e.x, e.y]);

  /* Steps from every square to (tx, ty). Squares that can't be reached hold 999. */
  WP.steps = (w, h, open, tx, ty) => {
    const out = new Array(w * h).fill(999), q = [[tx, ty]]; out[ty * w + tx] = 0;
    for (let i = 0; i < q.length; i++) { const [x, y] = q[i]; for (const [dx, dy] of Object.values(WP.DIRS)) { const a = x + dx, b = y + dy; if (a < 0 || b < 0 || a >= w || b >= h || out[b * w + a] !== 999 || !open(a, b)) continue; out[b * w + a] = out[y * w + x] + 1; q.push([a, b]); } }
    return out;
  };

  /* Turns rows of letters into a small picture. half: the rows hold the left half, and the right is its mirror image. */
  WP.pixels = (rows, colors, half) => {
    const full = rows.map((r) => (half ? r + [...r].reverse().join('') : r)), c = document.createElement('canvas'); c.width = full[0].length; c.height = full.length; const g = c.getContext('2d');
    full.forEach((r, y) => [...r].forEach((k, x) => { if (colors[k]) { g.fillStyle = colors[k]; g.fillRect(x, y, 1, 1); } })); return c;
  };
  WP.screen = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.imageSmoothingEnabled = false; return g; };
  WP.stamp = (g, pic, x, y, turn = 0) => { x = Math.round(x); y = Math.round(y); if (!turn) { g.drawImage(pic, x, y); return; } g.save(); g.translate(x + pic.width / 2, y + pic.height / 2); g.rotate((turn * Math.PI) / 2); g.drawImage(pic, -pic.width / 2, -pic.height / 2); g.restore(); };
  WP.turnOf = (d) => (d[1] < 0 ? 0 : d[0] > 0 ? 1 : d[1] > 0 ? 2 : 3);

  /* The biggest cols by rows board that fits in the box. */
  WP.fitBoard = (x, y, w, h, cols, rows) => { const s = Math.min(w / cols, h / rows); return { s, x: x + (w - s * cols) / 2, y: y + (h - s * rows) / 2 }; };
  WP.inBox = (x, y, b) => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h;
  WP.button = (g, b, label, o = {}) => {
    g.globalAlpha = o.off ? 0.45 : 1; WP.paper(g, WP.rr(b.x, b.y, b.w, b.h, Math.min(18, b.h * 0.3)), o.on ? C.sun : o.fill || C.cream, 4);
    if (label !== undefined) { let z = o.size || b.h * 0.46; g.font = `800 ${z}px Grandstander, sans-serif`; z = Math.min(z, (z * (b.w - 12)) / g.measureText(label).width); WP.text(g, label, b.x + b.w / 2, b.y + b.h / 2, z, o.color || C.soil); } g.globalAlpha = 1;
  };
  WP.fill = (g, v, c) => { g.fillStyle = c; g.fillRect(v.l, v.t, v.r - v.l, v.b - v.t); };

  /* A round ball against a thick line from (ax, ay) to (bx, by). push(x, y) can give the line its own speed. Returns how hard it hit, or 0. */
  WP.bounce = (b, ax, ay, bx, by, thick, e, push) => {
    const lx = bx - ax, ly = by - ay, k = Math.max(0, Math.min(1, ((b.x - ax) * lx + (b.y - ay) * ly) / (lx * lx + ly * ly || 1))), px = ax + lx * k, py = ay + ly * k; let nx = b.x - px, ny = b.y - py; const d = Math.hypot(nx, ny), gap = b.r + thick;
    if (d >= gap) return 0; if (d < 1e-6) { nx = -ly; ny = lx; const m = Math.hypot(nx, ny) || 1; nx /= m; ny /= m; } else { nx /= d; ny /= d; } b.x = px + nx * gap; b.y = py + ny * gap;
    const s = push ? push(px, py) : [0, 0], v = (b.vx - s[0]) * nx + (b.vy - s[1]) * ny; if (v >= 0) return 0; b.vx -= (1 + e) * v * nx; b.vy -= (1 + e) * v * ny; return -v;
  };

  /* Text broken into lines no wider than w. Returns the lines. */
  WP.wrap = (g, s, w, size) => { g.font = `700 ${size}px Grandstander, sans-serif`; const out = ['']; for (const word of s.split(' ')) { const t = out[out.length - 1], n = t ? t + ' ' + word : word; if (t && g.measureText(n).width > w) out.push(word); else out[out.length - 1] = n; } return out; };

  /* Turns drags into directions. tap() runs for a press that hardly moved. */
  WP.swiper = (turn, tap, far = 26) => { let o = null; return { down(x, y) { o = { x, y, n: 0 }; }, move(x, y) { if (!o) return; const dx = x - o.x, dy = y - o.y; if (Math.max(Math.abs(dx), Math.abs(dy)) < far) return; o = { x, y, n: o.n + 1 }; turn(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'ArrowRight' : 'ArrowLeft') : dy > 0 ? 'ArrowDown' : 'ArrowUp', o.n); }, up(x, y) { if (o && !o.n && tap) tap(x, y); o = null; }, cancel() { o = null; } }; };
})();
