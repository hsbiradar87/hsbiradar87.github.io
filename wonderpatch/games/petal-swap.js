/* Petal Swap: swap neighbours to line up three flowers and fill the baskets before the moves run out. */
(function () {
  const WP = window.WP, { C, paper, rr, circ, leaf, flower, clamp } = WP, N = 7, S = 88;
  const COL = ['#C8375D', '#F5A623', '#7C5BA6', '#4F9FCB', '#FFF8E7', '#E9764F'];
  function gem(g, k, x, y, s, sp, t = 0) {
    const r = s * 0.42; if (sp === 3) { for (let i = 0; i < 6; i++) { g.fillStyle = COL[i]; g.beginPath(); leaf(x, y, r * 1.05, (i / 6) * WP.TAU + t, 0.34)(g); g.fill(); } paper(g, circ(x, y, r * 0.36), C.soil, 1); g.fillStyle = C.sun; g.beginPath(); circ(x, y, r * 0.2)(g); g.fill(); return; }
    const c = COL[k]; paper(g, (p) => {
      if (k === 0) for (let i = 0; i < 5; i++) circ(x + Math.cos(i * 1.2566 - 1.57) * r * 0.52, y + Math.sin(i * 1.2566 - 1.57) * r * 0.52, r * 0.46)(p);
      if (k === 1) for (let i = 0; i < 9; i++) leaf(x, y, r * 1.08, i * 0.698, 0.24)(p);
      if (k === 2) { p.moveTo(x - r * 0.8, y - r * 0.6); p.lineTo(x - r * 0.4, y - r * 0.15); p.lineTo(x, y - r * 0.9); p.lineTo(x + r * 0.4, y - r * 0.15); p.lineTo(x + r * 0.8, y - r * 0.6); p.quadraticCurveTo(x + r, y + r * 0.85, x, y + r * 0.85); p.quadraticCurveTo(x - r, y + r * 0.85, x - r * 0.8, y - r * 0.6); }
      if (k === 3) { p.moveTo(x, y - r * 0.95); p.quadraticCurveTo(x + r * 0.7, y - r * 0.8, x + r * 0.62, y + r * 0.1); p.lineTo(x + r * 0.95, y + r * 0.72); p.lineTo(x + r * 0.35, y + r * 0.5); p.lineTo(x, y + r * 0.9); p.lineTo(x - r * 0.35, y + r * 0.5); p.lineTo(x - r * 0.95, y + r * 0.72); p.lineTo(x - r * 0.62, y + r * 0.1); p.quadraticCurveTo(x - r * 0.7, y - r * 0.8, x, y - r * 0.95); }
      if (k === 4) for (let i = 0; i < 4; i++) p.roundRect(x + (i % 2 ? 0 : -r * 0.9), y + (i > 1 ? 0 : -r * 0.9), r * 0.9, r * 0.9, r * 0.38);
      if (k === 5) WP.star(x, y, r * 1.02, 0.56, 6)(p);
    }, c, s * 0.05);
    g.fillStyle = [C.sun, C.earth, '#CDB5EA', '#CFEAF6', C.marigold, C.cream][k]; g.beginPath(); circ(x, y + (k === 2 ? r * 0.35 : k === 3 ? -r * 0.2 : 0), r * 0.27)(g); g.fill();
    if (sp) { g.strokeStyle = C.soil; g.lineWidth = s * 0.055; g.lineCap = 'round'; g.beginPath(); for (const d of [-1, 1]) if (sp === 1) { g.moveTo(x + d * s * 0.3, y - 7); g.lineTo(x + d * s * 0.4, y); g.lineTo(x + d * s * 0.3, y + 7); } else { g.moveTo(x - 7, y + d * s * 0.3); g.lineTo(x, y + d * s * 0.4); g.lineTo(x + 7, y + d * s * 0.3); } g.stroke(); }
  }
  WP.register({
    id: 'petal-swap', levels: 20, keys: 'arrows move the marker, Space picks a flower, then an arrow swaps it.',
    how: ['Swap two neighbours to line up three.', 'Fill every basket before your moves run out.', 'Line up four or five to grow a special flower.'],
    view: (w, h) => (w > h ? { w: 930, h: 650 } : { w: 660, h: 840 }),
    art(g, w, h, t, hint) {
      g.fillStyle = '#CDBBE3'; g.fillRect(0, 0, w, h); const s = h / 3.5, ox = w / 2 - s * 1.5, oy = h / 2 - s * 1.5, q = hint ? clamp(((t % 2.4) - 0.7) * 3, 0, 1) : 0; paper(g, rr(ox - 10, oy - 10, s * 3 + 20, s * 3 + 20, 22), '#5A3F78', 7);
      [[1, 3, 4], [0, 0, 5], [3, 4, 0]].forEach((l, j) => l.forEach((k, i) => { let y = j; if (i === 2 && j === 1) y += q; if (i === 2 && j === 2) y -= q; gem(g, k, ox + (i + 0.5) * s, oy + (y + 0.5) * s, s * (q === 1 && k === 0 && y === 1 ? 1.12 : 1), 0, t); })); if (hint) WP.hand(g, ox + 2.55 * s, oy + (2.7 - q) * s, s * 0.5);
    },
    create(api) {
      const n = api.stage, R = WP.rng(n * 31 + 7), rnd = WP.rng(Date.now() % 1e7), kinds = n < 3 ? 4 : n < 10 ? 5 : 6, fx = new WP.Scraps(); const cols = R.shuffle([...Array(kinds).keys()]).slice(0, n < 4 ? 1 : n < 12 ? 2 : 3);
      const goal = {}; cols.forEach((c) => { goal[c] = Math.round((n < 4 ? 14 + n * 2 : 11 + n * 0.55) * (kinds === 4 ? 1.25 : 1)); }); const total = Object.values(goal).reduce((a, b) => a + b, 0), full = Math.round(total / (kinds === 4 ? 1.3 : kinds === 5 ? 1.25 : 1.15)) + (3 - api.level) * 4 + 3;
      let moves = full, B, busy = null, sel = null, cur = null, chain = 0, score = 0, over = false, idle = 0, tip = null, bx, by, baskets, from = null;
      const cell = (x, y) => (x >= 0 && y >= 0 && x < N && y < N ? B[y * N + x] : null), mk = (k, x, y, dy = 0) => ({ k, sp: 0, x, y, dy, dx: 0 });
      function matches() { const runs = []; for (const v of [0, 1]) for (let a = 0; a < N; a++) for (let b = 0; b < N;) { const at = (i) => (v ? cell(a, i) : cell(i, a)), q = at(b); let e = b + 1; if (q && q.sp !== 3) while (e < N && at(e) && at(e).k === q.k && at(e).sp !== 3) e++; if (q && q.sp !== 3 && e - b >= 3) runs.push({ v, c: Array.from({ length: e - b }, (_, i) => at(b + i)) }); b = e; } return runs; }
      const swap = (a, b) => { B[a.y * N + a.x] = b; B[b.y * N + b.x] = a; [a.x, b.x] = [b.x, a.x]; [a.y, b.y] = [b.y, a.y]; };
      function hint() { for (const c of B) for (const [dx, dy] of [[1, 0], [0, 1]]) { const d = cell(c.x + dx, c.y + dy); if (!d) continue; if (c.sp === 3 || d.sp === 3) return [c, d]; swap(c, d); const ok = matches().length; swap(c, d); if (ok) return [c, d]; } return null; }
      function fill() { do { B = []; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { let k; do k = rnd.int(kinds); while ((x > 1 && B[y * N + x - 1].k === k && B[y * N + x - 2].k === k) || (y > 1 && B[(y - 1) * N + x].k === k && B[(y - 2) * N + x].k === k)); B.push(mk(k, x, y, -N * S - rnd() * 60)); } } while (!hint()); }
      fill();
      const resize = () => { if (api.wide) { bx = 20; by = 17; baskets = cols.map((c, i) => [785, 165 + i * 165, c]); } else { bx = 22; by = 205; baskets = cols.map((c, i) => [330 + (i - (cols.length - 1) / 2) * 205, 95, c]); } }; resize();
      function clear(set, runs, focus) {
        const stack = [...set]; while (stack.length) { const c = stack.pop(); const add = (d) => { if (d && !set.has(d)) { set.add(d); stack.push(d); } }; if (c.sp === 1) for (let i = 0; i < N; i++) add(cell(i, c.y)); if (c.sp === 2) for (let i = 0; i < N; i++) add(cell(c.x, i)); }
        const keep = []; for (const r of runs) if (r.c.length > 3) { const c = r.c.find((q) => focus && focus.includes(q)) || r.c[1]; if (keep.some((z) => z.c === c)) continue; keep.push({ c, sp: r.c.length > 4 ? 3 : r.v ? 1 : 2 }); }
        for (const c of set) { if (goal[c.k] > 0 && c.sp !== 3) goal[c.k]--; score += 10 + chain * 5; fx.burst(bx + (c.x + 0.5) * S, by + (c.y + 0.5) * S, [COL[c.k], WP.light(COL[c.k]), C.leafLight], 4, 190, 10); const z = keep.find((q) => q.c === c); if (z) { c.sp = z.sp; continue; } B[c.y * N + c.x] = null; }
        api.sfx('pop', chain * 2 + 1); chain++; if (chain > 1) fx.float(bx + (N * S) / 2, by + (N * S) / 2, `Chain ×${chain}`, C.berry, 54);
        for (let x = 0; x < N; x++) { let w = N - 1; for (let y = N - 1; y >= 0; y--) { const c = cell(x, y); if (!c) continue; if (w !== y) { B[y * N + x] = null; c.dy -= (w - y) * S; c.y = w; B[w * N + x] = c; } w--; } const miss = w + 1; for (; w >= 0; w--) B[w * N + x] = mk(rnd.int(kinds), x, w, -miss * S - 10); } busy = { k: 'fall' };
      }
      function tryswap(a, b) {
        if (busy || over || !a || !b) return; swap(a, b); a.dx = (b.x - a.x) * S; a.dy = (b.y - a.y) * S; b.dx = -a.dx; b.dy = -a.dy; sel = tip = null; idle = 0; api.sfx('tap'); busy = { k: 'swap', a, b, t: 0 };
      }
      function settled() {
        if (busy.k === 'swap') { const { a, b, back } = busy; busy = null; if (back) return; const rb = a.sp === 3 ? [a, b] : b.sp === 3 ? [b, a] : null; const m = matches(); if (!rb && !m.length) { swap(a, b); a.dx = (b.x - a.x) * S; a.dy = (b.y - a.y) * S; b.dx = -a.dx; b.dy = -a.dy; busy = { k: 'swap', a, b, back: 1 }; api.sfx('no'); return; }
          moves--; chain = 0; if (rb) { const set = new Set(rb); for (const c of B) if (rb[1].sp === 3 || c.k === rb[1].k) set.add(c); clear(set, [], null); return; } clear(new Set(m.flatMap((r) => r.c)), m, [a, b]); return; }
        busy = null; const m = matches(); if (m.length) { clear(new Set(m.flatMap((r) => r.c)), m, null); return; }
        const left = Object.values(goal).reduce((a, b) => a + b, 0);
        if (!left) { over = true; const st = moves >= full * 0.25 ? 3 : moves >= full * 0.08 ? 2 : 1; api.finish({ stars: st, score, passed: true, title: 'Baskets full!', note: `${moves} ${moves === 1 ? 'move' : 'moves'} to spare.` }); } else if (moves <= 0) { over = true; api.finish({ stars: 1, score, title: 'So close!', note: `${left} more ${left === 1 ? 'flower' : 'flowers'} would have done it.` }); } else if (!hint()) { fill(); busy = { k: 'fall' }; api.say('No matches left, so here are fresh flowers.'); }
      }
      const hit = (x, y) => cell(Math.floor((x - bx) / S), Math.floor((y - by) / S)), near = (a, b) => a && b && Math.abs(a.x - b.x) + Math.abs(a.y - b.y) === 1;
      return {
        resize, down(x, y) { if (busy) return; const c = hit(x, y); cur = null; if (near(sel, c)) { tryswap(sel, c); from = null; return; } sel = c; from = c && { c, x, y }; if (c) api.sfx('tap'); },
        move(x, y) { if (!from || busy) return; const dx = x - from.x, dy = y - from.y; if (Math.max(Math.abs(dx), Math.abs(dy)) < S * 0.4) return; const c = from.c, h = Math.abs(dx) > Math.abs(dy); from = null; tryswap(c, cell(c.x + (h ? Math.sign(dx) : 0), c.y + (h ? 0 : Math.sign(dy)))); }, up() { from = null; }, cancel() { from = null; },
        key(k, on) { if (!on || busy) return; const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[k]; if (!cur) { cur = { x: 3, y: 3 }; return; } if (d) { if (sel) { const a = sel, b = cell(a.x + d[0], a.y + d[1]); if (b) { cur = { x: b.x, y: b.y }; tryswap(a, b); } } else { cur.x = clamp(cur.x + d[0], 0, N - 1); cur.y = clamp(cur.y + d[1], 0, N - 1); } } if (k === 'Space' || k === 'Enter') sel = sel ? null : cell(cur.x, cur.y); },
        update(dt) { fx.update(dt); let mv = false; const v = busy && busy.k === 'swap' ? 560 : 900; for (const c of B) { for (const a of ['dx', 'dy']) if (c[a]) { const s = v * dt * (1 + Math.abs(c[a]) / 180); c[a] = Math.abs(c[a]) <= s ? 0 : c[a] - Math.sign(c[a]) * s; mv = true; } } if (busy && !mv) settled(); if (!busy && !over) { idle += dt; if (idle > 7 && !tip) tip = hint(); } api.hud([['Level', n], ['Moves', moves], ['Points', score]]); },
        draw(g) {
          const v = api.view; g.fillStyle = '#CDBBE3'; g.fillRect(v.l, v.t, v.r - v.l, v.b - v.t); WP.hills(g, v.l, v.r, v.b - (v.b - v.t) * 0.35, v.b, '#BBA5D8', 26, 190); WP.hills(g, v.l, v.r, v.b - (v.b - v.t) * 0.16, v.b, '#A98FCB', 20, 130, 90);
          for (const [x, y, c] of baskets) { paper(g, (p) => { p.moveTo(x - 84, y - 12); p.lineTo(x + 84, y - 12); p.lineTo(x + 66, y + 62); p.lineTo(x - 66, y + 62); p.closePath(); }, '#C9935A', 6); g.strokeStyle = '#A87440'; g.lineWidth = 4; g.beginPath(); for (let i = 0; i < 3; i++) { g.moveTo(x - 76 + i * 5, y + 10 + i * 18); g.lineTo(x + 76 - i * 5, y + 10 + i * 18); } g.stroke(); gem(g, c, x - 34, y - 14, 84, 0); paper(g, rr(x + 4, y - 4, 66, 48, 14), C.cream, 3); if (goal[c] > 0) WP.text(g, goal[c], x + 37, y + 20, 34); else { g.strokeStyle = C.leaf; g.lineWidth = 8; g.lineJoin = 'round'; g.beginPath(); g.moveTo(x + 22, y + 20); g.lineTo(x + 33, y + 31); g.lineTo(x + 52, y + 9); g.stroke(); } }
          paper(g, rr(bx - 14, by - 14, N * S + 28, N * S + 28, 30), '#5A3F78', 9); g.save(); g.beginPath(); rr(bx - 4, by - 4, N * S + 8, N * S + 8, 20)(g); g.clip();
          for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { g.fillStyle = (x + y) % 2 ? '#6A4D8B' : '#735596'; g.beginPath(); rr(bx + x * S + 2, by + y * S + 2, S - 4, S - 4, 16)(g); g.fill(); }
          if (sel) { g.fillStyle = 'rgba(255,210,94,.75)'; g.beginPath(); rr(bx + sel.x * S + 2, by + sel.y * S + 2, S - 4, S - 4, 16)(g); g.fill(); }
          for (const c of B) { const wig = tip && tip.includes(c) ? 1 + Math.sin(api.t * 8) * 0.08 : sel === c ? 1.1 : 1; gem(g, c.k, bx + (c.x + 0.5) * S + c.dx, by + (c.y + 0.5) * S + c.dy, S * 0.96 * wig, c.sp, api.t); } g.restore();
          if (cur) { g.strokeStyle = C.sun; g.lineWidth = 6; g.beginPath(); rr(bx + cur.x * S + 3, by + cur.y * S + 3, S - 6, S - 6, 16)(g); g.stroke(); } fx.draw(g);
        },
        hint() { if (!busy) tip = hint(); return 'Swap the two flowers that wiggle.'; }, debug: { hint, tryswap, get s() { return { busy, moves, goal, over, B }; } },
      };
    },
  });
})();
