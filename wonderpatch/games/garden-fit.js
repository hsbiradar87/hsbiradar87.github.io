/* Garden Fit: place flower-bed pieces on a 7 by 9 plot. Full rows and columns bloom away. */
(function () {
  const WP = window.WP, { C, paper, rr, circ, flower, leaf, text, ease } = WP, NX = 7, NY = 9, S = 74;
  const COL = [C.berry, C.marigold, '#7C5BA6', '#E98BA3', '#4F9FCB', '#F4E3B0'];
  const row = (n) => Array.from({ length: n }, (_, i) => [i, 0]), col = (n) => row(n).map(([a]) => [0, a]);
  const box = (w, h) => Array.from({ length: w * h }, (_, i) => [i % w, (i / w) | 0]);
  const EASY = [box(1, 1), row(2), col(2), row(3), col(3), box(2, 2), [[0, 0], [1, 0], [0, 1]], [[0, 0], [1, 0], [1, 1]], [[0, 1], [1, 1], [1, 0]], [[0, 0], [0, 1], [1, 1]]];
  const MID = [row(4), col(4), box(3, 2), box(2, 3), [[0, 0], [1, 0], [2, 0], [1, 1]], [[1, 0], [0, 1], [1, 1], [2, 1]], [[0, 0], [0, 1], [0, 2], [1, 2]], [[1, 0], [1, 1], [1, 2], [0, 2]], [[0, 0], [1, 0], [1, 1], [2, 1]], [[1, 0], [2, 0], [0, 1], [1, 1]]];
  const HARD = [row(5), col(5), box(3, 3), [[0, 0], [0, 1], [0, 2], [1, 2], [2, 2]], [[0, 0], [1, 0], [2, 0], [2, 1], [2, 2]], [[1, 0], [0, 1], [1, 1], [2, 1], [1, 2]]];
  function tile(g, x, y, s, k, n = 0) {
    const c = COL[k]; paper(g, rr(x + 2, y + 2, s - 4, s - 5, 13), c, s * 0.055);
    g.fillStyle = WP.light(c, 0.35); const m = x + s / 2, q = y + s / 2 - 1; g.beginPath();
    if (k === 0) { flower(g, m, q, s * 0.3, C.cream, 5, C.sun, n); return; }
    if (k === 1) { for (let i = 0; i < 8; i++) leaf(m, q, s * 0.34, i * 0.785 + n, 0.2)(g); g.fill(); g.fillStyle = C.earth; g.beginPath(); circ(m, q, s * 0.12)(g); }
    if (k === 2) for (const [a, b] of [[-0.17, -0.12], [0.17, -0.12], [0, 0.17]]) circ(m + a * s, q + b * s, s * 0.13)(g);
    if (k === 3) WP.star(m, q, s * 0.32, 0.55, 6, n)(g);
    if (k === 4) { leaf(m - s * 0.28, q, s * 0.56, 0, 0.42)(g); g.fill(); g.fillStyle = C.cream; g.beginPath(); circ(m, q, s * 0.09)(g); }
    if (k === 5) { g.fillStyle = C.leaf; leaf(m, q + s * 0.26, s * 0.5, -2.1, 0.3)(g); leaf(m, q + s * 0.26, s * 0.5, -1.04, 0.3)(g); }
    g.fill();
  }
  function plot(g, x, y, s) { paper(g, rr(x - 13, y - 13, NX * s + 26, NY * s + 26, 26), C.earth, 9); for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { g.fillStyle = (i + j) % 2 ? '#5C3F2B' : '#644630'; g.beginPath(); rr(x + i * s + 2, y + j * s + 2, s - 4, s - 4, 12)(g); g.fill(); } }

  WP.register({
    id: 'garden-fit', keys: '1, 2 or 3 picks a piece, arrows move it, Space plants it.',
    how: ['Drag a flower bed onto the soil.', 'Fill a whole row or column to make it bloom.', 'Keep going until nothing fits.'],
    view: (w, h) => (w > h ? { w: 900, h: 700 } : { w: 580, h: 890 }), repeat: true,
    art(g, w, h, t, hint) {
      g.fillStyle = '#9CCB8D'; g.fillRect(0, 0, w, h); const s = h / 5.2, ox = w / 2 - s * 2.5, q = hint ? (t % 3) / 3 : 0.25, k = ease((q - 0.15) / 0.4), fx = ox + 2 * s, fy = WP.lerp(h * 0.72, h * 0.12 + s * 2, k);
      paper(g, rr(ox - 9, h * 0.12 - 9, 5 * s + 18, 4 * s + 18, 18), C.earth, 7);
      for (let j = 0; j < 4; j++) for (let i = 0; i < 5; i++) { g.fillStyle = '#5C3F2B'; g.beginPath(); rr(ox + i * s + 2, h * 0.12 + j * s + 2, s - 4, s - 4, 9)(g); g.fill(); }
      if (q < 0.62) { [[0, 2, 0], [1, 2, 0], [4, 2, 1], [0, 3, 2], [1, 3, 2], [4, 3, 1], [4, 1, 1], [0, 1, 4]].forEach(([i, j, c]) => tile(g, ox + i * s, h * 0.12 + j * s, s, c)); tile(g, fx, fy, s, 3); tile(g, fx + s, fy, s, 3); }
      else { [[0, 3, 2], [1, 3, 2], [4, 3, 1], [4, 1, 1], [0, 1, 4]].forEach(([i, j, c]) => tile(g, ox + i * s, h * 0.12 + j * s, s, c)); for (let i = 0; i < 5; i++) flower(g, ox + (i + 0.5) * s, h * 0.12 + 2.5 * s - (q - 0.62) * s * 2, s * 0.45 * (1.3 - q), C.cream, 5, C.sun, q * 4); }
      if (hint) WP.hand(g, fx + s * 1.1, fy + s * 0.8, s * 0.5);
    },
    create(api) {
      const fx = new WP.Scraps(), sets = [EASY, [...EASY, ...MID], [...EASY.slice(1), ...MID, ...HARD]];
      let pool = sets[api.level - 1], grid = Array.from({ length: NY }, () => Array(NX).fill(-1)), tray = [], score = 0, combo = 0, drag = null, blooms = [], cur = null, bx, by, ts, slots, over = false;
      const fits = (p, x, y) => p.every(([a, b]) => grid[y + b] && grid[y + b][x + a] === -1);
      const room = (p) => { for (let y = 0; y < NY; y++) for (let x = 0; x < NX; x++) if (fits(p, x, y)) return true; return false; };
      const make = () => ({ p: pool[(Math.random() * pool.length) | 0], c: (Math.random() * 6) | 0 });
      /* Bigger pieces join in as the score grows, so a round always comes to an end. */
      function deal() { pool = sets[Math.min(2, api.level - 1 + (score > 700 ? 2 : score > 300 ? 1 : 0))]; tray = [make(), make(), make()]; if (!tray.some((q) => room(q.p))) { const ok = pool.filter(room); if (ok.length) tray[0].p = ok[(Math.random() * ok.length) | 0]; } }
      const okPiece = (q) => q === null || (q && Array.isArray(q.p) && q.p.length && q.p.length < 10 && q.p.every((a) => Array.isArray(a) && a.every((v) => v >= 0 && v < 5)) && COL[q.c]);
      const r = api.run;
      if (r) { if (!(r.grid.length === NY && r.grid.every((l) => l.length === NX && l.every((v) => v >= -1 && v < 6)) && r.tray.length === 3 && r.tray.every(okPiece) && r.tray.some(Boolean))) throw new Error('bad save'); grid = r.grid.map((l) => [...l]); tray = r.tray.map((q) => q && { ...q }); score = +r.score || 0; combo = +r.combo || 0; } else deal();
      function resize() { if (api.wide) { bx = 60; by = 20; ts = 34; slots = [0, 1, 2].map((i) => [750, 120 + i * 226]); } else { bx = 31; by = 22; ts = 34; slots = [0, 1, 2].map((i) => [100 + i * 190, 795]); } if (drag) drag = null; }
      resize();
      const size = (p) => [Math.max(...p.map((q) => q[0])) + 1, Math.max(...p.map((q) => q[1])) + 1];
      const spot = () => { if (!drag) return null; const [w, h] = size(tray[drag.i].p), x = Math.round((drag.x - (w * S) / 2 - bx) / S), y = Math.round((drag.y - (h * S) / 2 - by) / S); return fits(tray[drag.i].p, x, y) ? [x, y] : null; };
      function lines(g2) { const rs = [], cs = []; for (let y = 0; y < NY; y++) if (g2[y].every((v) => v >= 0)) rs.push(y); for (let x = 0; x < NX; x++) if (g2.every((l) => l[x] >= 0)) cs.push(x); return [rs, cs]; }
      function plant(i, x, y) {
        const q = tray[i]; if (!q || !fits(q.p, x, y)) { api.sfx('no'); return false; }
        for (const [a, b] of q.p) grid[y + b][x + a] = q.c; tray[i] = null; score += q.p.length; api.sfx('place');
        const [rs, cs] = lines(grid), n = rs.length + cs.length;
        if (n) {
          const hit = new Set(); rs.forEach((yy) => { for (let k = 0; k < NX; k++) hit.add(yy * NX + k); }); cs.forEach((xx) => { for (let k = 0; k < NY; k++) hit.add(k * NX + xx); });
          for (const k of hit) { const xx = k % NX, yy = (k / NX) | 0; blooms.push({ x: xx, y: yy, c: grid[yy][xx], t: -(Math.abs(xx - x) + Math.abs(yy - y)) * 0.035 }); grid[yy][xx] = -1; }
          const add = n * 10 + (n - 1) * 5 + combo * 5; combo++; score += add; api.sfx('good', Math.min(5, combo)); fx.float(bx + (x + 0.8) * S, by + (y + 0.4) * S, '+' + add, C.berry, 46);
        } else combo = 0;
        if (tray.every((v) => !v)) deal(); cur = null; api.keep(state());
        if (!tray.some((v) => v && room(v.p))) { over = true; const st = score >= 300 ? 3 : score >= 150 ? 2 : 1; api.finish({ stars: st, score, title: 'What a garden!', note: `You grew ${score} points.` }); }
        return true;
      }
      const state = () => (over ? null : { grid, tray, score, combo });
      return {
        resize, getState: state,
        down(x, y) { slots.forEach(([sx, sy], i) => { if (tray[i] && Math.abs(x - sx) < 95 && Math.abs(y - sy) < 105) { drag = { i, x, y: y - 90 }; cur = null; api.sfx('tap'); } }); },
        move(x, y) { if (drag) { drag.x = x; drag.y = y - 90; } }, up() { if (!drag) return; const p = spot(), i = drag.i; drag = null; if (p) plant(i, ...p); else api.sfx('tap'); }, cancel() { drag = null; },
        key(k, on) {
          if (!on) return; if ('123'.includes(k) && tray[k - 1]) { cur = { i: k - 1, x: 2, y: 3 }; api.sfx('tap'); return; }
          if (!cur) { if (/Arrow|Space|Enter/.test(k)) cur = { i: tray.findIndex(Boolean), x: 2, y: 3 }; return; }
          const [w, h] = size(tray[cur.i].p); if (k === 'ArrowLeft') cur.x--; if (k === 'ArrowRight') cur.x++; if (k === 'ArrowUp') cur.y--; if (k === 'ArrowDown') cur.y++;
          cur.x = WP.clamp(cur.x, 0, NX - w); cur.y = WP.clamp(cur.y, 0, NY - h); if (k === 'Space' || k === 'Enter') plant(cur.i, cur.x, cur.y);
        },
        update(dt) { fx.update(dt); for (const b of blooms) { const was = b.t; b.t += dt; if (was < 0.25 && b.t >= 0.25) fx.burst(bx + (b.x + 0.5) * S, by + (b.y + 0.5) * S, [COL[b.c], C.cream, C.leafLight], 3, 170, 9); } blooms = blooms.filter((b) => b.t < 0.5); api.hud([['Points', score], ['Best', Math.max(api.best, score)]]); },
        draw(g) {
          const v = api.view; g.fillStyle = '#9CCB8D'; g.fillRect(v.l, v.t, v.r - v.l, v.b - v.t); g.fillStyle = '#8FC081'; for (let i = 0; i < 9; i++) if (i % 2) g.fillRect(v.l + ((v.r - v.l) * i) / 9, v.t, (v.r - v.l) / 9, v.b - v.t);
          plot(g, bx, by, S); for (let y = 0; y < NY; y++) for (let x = 0; x < NX; x++) if (grid[y][x] >= 0) tile(g, bx + x * S, by + y * S, S, grid[y][x]);
          const p = drag && spot(), sh = cur && tray[cur.i] ? { q: tray[cur.i], x: cur.x, y: cur.y } : p ? { q: tray[drag.i], x: p[0], y: p[1] } : null;
          if (sh) { const ok = fits(sh.q.p, sh.x, sh.y); if (ok) { const t = grid.map((l) => [...l]); sh.q.p.forEach(([a, b]) => { t[sh.y + b][sh.x + a] = 0; }); const [rs, cs] = lines(t); g.fillStyle = 'rgba(255,210,94,.42)'; rs.forEach((y) => g.fillRect(bx, by + y * S, NX * S, S)); cs.forEach((x) => g.fillRect(bx + x * S, by, S, NY * S)); }
            for (const [a, b] of sh.q.p) { if (cur) { g.globalAlpha = ok ? 0.85 : 0.45; tile(g, bx + (sh.x + a) * S, by + (sh.y + b) * S, S, sh.q.c); g.globalAlpha = 1; } g.strokeStyle = ok ? C.cream : C.blush; g.setLineDash(ok ? [] : [9, 7]); g.lineWidth = 5; g.beginPath(); rr(bx + (sh.x + a) * S + 5, by + (sh.y + b) * S + 5, S - 10, S - 10, 11)(g); g.stroke(); g.setLineDash([]); } }
          for (const b of blooms) if (b.t < 0.32) { const k = b.t < 0 ? 0 : b.t / 0.32; if (b.t < 0) tile(g, bx + b.x * S, by + b.y * S, S, b.c); else flower(g, bx + (b.x + 0.5) * S, by + (b.y + 0.5) * S, S * 0.62 * Math.sin((0.3 + k * 0.7) * Math.PI), COL[b.c], 6, C.cream, k * 3); }
          slots.forEach(([x, y], i) => { paper(g, rr(x - 87, y - 87, 174, 174, 26), '#C9E2B4', 5); const q = tray[i]; if (!q || (drag && drag.i === i)) return; const [w, h] = size(q.p), s = Math.min(46, 158 / Math.max(w, h)), dead = !room(q.p); g.globalAlpha = dead ? 0.38 : 1; q.p.forEach(([a, b]) => tile(g, x + (a - w / 2) * s, y + (b - h / 2) * s, s, q.c)); g.globalAlpha = 1; if (cur && cur.i === i) { g.strokeStyle = C.soil; g.lineWidth = 5; g.beginPath(); rr(x - 87, y - 87, 174, 174, 26)(g); g.stroke(); } });
          if (drag) { const q = tray[drag.i], [w, h] = size(q.p); q.p.forEach(([a, b]) => tile(g, drag.x + (a - w / 2) * S, drag.y + (b - h / 2) * S, S, q.c)); }
          fx.draw(g);
        },
        hint() { let best = null; tray.forEach((q, i) => { if (!q) return; for (let y = 0; y < NY; y++) for (let x = 0; x < NX; x++) if (fits(q.p, x, y)) { const t = grid.map((l) => [...l]); q.p.forEach(([a, b]) => { t[y + b][x + a] = 0; }); const [rs, cs] = lines(t); let v = (rs.length + cs.length) * 40 + y * 0.3; for (const [a, b] of q.p) for (const [c, d] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) { const l = grid[y + b + d]; if (!l || l[x + a + c] === undefined || l[x + a + c] >= 0) v++; } if (!best || v > best.v) best = { i, x, y, v }; } }); if (best) cur = { i: best.i, x: best.x, y: best.y }; return 'Plant the marked piece in the marked spot.'; }, debug: { get grid() { return grid; }, get tray() { return tray; }, plant, fits, room, NX, NY },
      };
    },
  });
})();
