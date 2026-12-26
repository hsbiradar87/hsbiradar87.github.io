/* Paper Planes: every plane flies the way it points. Launch them in the right order so that no plane blocks another. */
(function () {
  const WP = window.WP, { C, paper, rr, clamp } = WP, HUES = ['#FFF8E7', '#F7C6C0', '#CBE6F2', '#FBE3A2', '#D5EBC8'], WAY = [[0, -1], [1, 0], [0, 1], [-1, 0]];
  function plane(g, x, y, s, d, c) { g.save(); g.translate(x, y); g.rotate((d * Math.PI) / 2); paper(g, WP.poly([[0, -s], [s * 0.78, s * 0.72], [s * 0.16, s * 0.42], [0, s * 0.82], [-s * 0.16, s * 0.42], [-s * 0.78, s * 0.72]]), c, s * 0.09); g.fillStyle = WP.dark(c, 0.16); g.beginPath(); WP.poly([[0, -s], [s * 0.16, s * 0.42], [0, s * 0.82]])(g); g.fill(); g.fillStyle = WP.dark(c, 0.3); g.beginPath(); WP.poly([[0, -s], [-s * 0.16, s * 0.42], [0, s * 0.82]])(g); g.fill(); g.restore(); }
  /* Planes are added in the reverse of the order they can leave, so every puzzle can be cleared. */
  function make(n, seed, full) {
    const r = WP.rng(seed), b = Array(n * n).fill(-1), clear = (x, y, d) => { const [a, c] = WAY[d]; for (let i = x + a, j = y + c; i >= 0 && j >= 0 && i < n && j < n; i += a, j += c) if (b[j * n + i] >= 0) return false; return true; }; let left = Math.round(n * n * full);
    while (left > 0) { const can = []; for (let i = 0; i < n * n; i++) if (b[i] < 0) for (let d = 0; d < 4; d++) if (clear(i % n, (i / n) | 0, d)) can.push([i, d]); if (!can.length) break; const deep = ([i, d]) => { const x = i % n, y = (i / n) | 0; return [y, n - 1 - x, n - 1 - y, x][d]; }; const q = [r.pick(can), r.pick(can), r.pick(can)].sort((a, c) => deep(c) - deep(a))[0]; b[q[0]] = q[1]; left--; } return b;
  }
  function sky(g, v, t) { WP.fill(g, v, C.sky); const w = v.r - v.l; for (let i = 0; i < 4; i++) WP.cloud(g, v.l + ((i * w * 0.31 + t * (6 + i * 3)) % (w + 200)) - 100, v.t + (v.b - v.t) * (0.12 + i * 0.25), 40 + i * 9, '#E6F4F8'); }
  WP.register({
    id: 'paper-planes', levels: 25, keys: 'arrows move the marker, Space launches the plane.',
    how: ['Tap a plane to launch it the way it points.', 'It flies away if nothing is in front.', 'If it is blocked, launch the other plane first.', 'Clear the sky to win.'], view: (w, h) => (w > h ? { w: 900, h: 700 } : { w: 700, h: 860 }),
    art(g, w, h, t, hint) { const v = { l: 0, t: 0, r: w, b: h }; sky(g, v, t); const s = h / 3.4, k = hint ? t % 4 : 0, P = [[-1, -0.55, 0, 1], [0, -0.55, 1, 0], [1, -0.55, 0, 2], [-1, 0.55, 3, 3], [0, 0.55, 0, 4], [1, 0.55, 1, 0]]; P.forEach(([a, b, d, c], i) => { let x = w / 2 + a * s, y = h / 2 + b * s; const go = i === 2 ? Math.max(0, k - 0.8) : i === 1 ? Math.max(0, k - 2) : 0; const f = go * go * 900; x += WAY[d][0] * f; y += WAY[d][1] * f; plane(g, x, y, s * 0.42, d, HUES[c]); }); if (hint) WP.hand(g, w / 2 + (k < 1.4 ? 1 : 0) * s, h / 2 - s * 0.4, s * 0.45); },
    create(api) {
      const n = 4 + Math.min(4, Math.floor((api.stage - 1) / 5)), start = make(n, api.stage * 131 + api.level * 7, [0.5, 0.68, 0.82][api.level - 1] + ((api.stage - 1) % 5) * 0.03), run = api.run, ok = run && Array.isArray(run.b) && run.b.length === n * n && run.b.every((q, i) => q === -1 || q === start[i]);
      let b = ok ? run.b.slice() : start.slice(), miss = ok ? clamp(+run.miss || 0, 0, 999) : 0, fly = [], shy = [], cur = null, over = false, B, help = null, idle = 0; const fx = new WP.Scraps();
      const resize = () => { B = WP.fitBoard(20, 20, api.W - 40, api.H - 40, n, n); }; resize(); const pos = (i) => [B.x + ((i % n) + 0.5) * B.s, B.y + (((i / n) | 0) + 0.5) * B.s];
      const front = (i) => { const [dx, dy] = WAY[b[i]]; for (let x = (i % n) + dx, y = ((i / n) | 0) + dy; x >= 0 && y >= 0 && x < n && y < n; x += dx, y += dy) if (b[y * n + x] >= 0) return y * n + x; return -1; };
      function launch(i) {
        if (over || i < 0 || b[i] < 0 || shy.some((q) => q.i === i)) return; idle = 0; help = null; const f = front(i); if (f < 0) { const [x, y] = pos(i); fly.push({ x, y, d: b[i], c: HUES[i % 5], t: 0 }); b[i] = -1; api.sfx('slice'); if (b.every((q) => q < 0)) { over = true; api.finish({ stars: miss < 2 ? 3 : miss < 6 ? 2 : 1, score: Math.max(1, n * n * 10 - miss * 5), passed: true, title: 'Clear skies!', note: miss ? `${miss} ${miss === 1 ? 'plane was' : 'planes were'} blocked on the way.` : 'Not one bump!' }); } }
        else { miss++; const dx = (f % n) - (i % n), dy = ((f / n) | 0) - ((i / n) | 0); shy.push({ i, f, far: Math.abs(dx + dy), t: 0 }); api.sfx('no'); }
      }
      return {
        resize, down(x, y) { cur = null; const c = Math.floor((x - B.x) / B.s), r = Math.floor((y - B.y) / B.s); if (c >= 0 && r >= 0 && c < n && r < n) launch(r * n + c); },
        key(k, on) { if (!on || over) return; const d = WP.DIRS[k]; if (d) { if (cur === null) cur = Math.max(0, b.findIndex((q) => q >= 0)); else cur = clamp(((cur / n) | 0) + d[1], 0, n - 1) * n + clamp((cur % n) + d[0], 0, n - 1); } if (k === 'Space' || k === 'Enter') { if (cur === null) cur = 0; launch(cur); } },
        update(dt) { fx.update(dt); idle += dt; if (idle > 9 && help === null && !over) help = b.findIndex((q, i) => q >= 0 && front(i) < 0); for (const q of fly) { q.t += dt; const v = 260 + q.t * 1700; q.x += WAY[q.d][0] * v * dt; q.y += WAY[q.d][1] * v * dt; } fly = fly.filter((q) => q.t < 1.4); for (const q of shy) q.t += dt; shy = shy.filter((q) => q.t < 0.45); api.hud([['Level', api.stage], ['Planes', b.filter((q) => q >= 0).length], ['Blocked', miss]]); },
        draw(g) {
          sky(g, api.view, api.t); paper(g, rr(B.x - 12, B.y - 12, B.s * n + 24, B.s * n + 24, 26), '#A9D8EC', 5); for (let i = 0; i < n * n; i++) { const [x, y] = pos(i); g.fillStyle = 'rgba(255,255,255,.4)'; g.beginPath(); rr(x - B.s * 0.46, y - B.s * 0.46, B.s * 0.92, B.s * 0.92, B.s * 0.16)(g); g.fill(); }
          b.forEach((d, i) => { if (d < 0) return; let [x, y] = pos(i); const q = shy.find((s) => s.i === i), z = shy.find((s) => s.f === i); if (q) { const k = Math.sin((q.t / 0.45) * Math.PI) * (q.far - 0.72) * B.s; x += WAY[d][0] * k; y += WAY[d][1] * k; } if (z && z.t > 0.18) x += Math.sin(z.t * 50) * 5; plane(g, x, y + (help === i ? Math.sin(api.t * 6) * 6 : 0), B.s * 0.4, d, HUES[i % 5]); });
          if (cur !== null) { const [x, y] = pos(cur); g.strokeStyle = C.soil; g.lineWidth = 6; g.beginPath(); rr(x - B.s * 0.47, y - B.s * 0.47, B.s * 0.94, B.s * 0.94, B.s * 0.16)(g); g.stroke(); }
          for (const q of fly) { g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 5; g.setLineDash([12, 14]); g.beginPath(); const l = Math.min(200, q.t * 500); g.moveTo(q.x, q.y); g.lineTo(q.x - WAY[q.d][0] * l, q.y - WAY[q.d][1] * l); g.stroke(); g.setLineDash([]); plane(g, q.x, q.y, B.s * 0.4, q.d, q.c); } fx.draw(g);
        },
        hint() { help = b.findIndex((q, i) => q >= 0 && front(i) < 0); return 'The bouncing plane can fly.'; }, getState: () => (over ? null : { b, miss }), debug: { launch, front, make, pos, get s() { return { b, miss, over, n }; } },
      };
    },
  });
})();
