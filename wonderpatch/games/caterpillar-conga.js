/* Caterpillar Conga: steer a growing caterpillar round the salad bed. Every leaf adds a dancer to the line. */
(function () {
  const WP = window.WP, { C, paper, rr, circ, clamp, lerp } = WP, SEG = ['#6DAE55', '#F5C544', '#E9764F', '#7C5BA6', '#4F9FCB'];
  const SNACK = { leaf: 1, berry: 3, melon: 5 };
  function snack(g, k, x, y, s, t) {
    const b = 1 + Math.sin(t * 4) * 0.05; g.save(); g.translate(x, y); g.scale(b, b);
    if (k === 'leaf') { paper(g, WP.leaf(-s * 0.32, s * 0.28, s * 0.92, -0.75, 0.42), C.leaf, 3); g.strokeStyle = C.leafLight; g.lineWidth = s * 0.06; g.beginPath(); g.moveTo(-s * 0.28, s * 0.24); g.lineTo(s * 0.22, -s * 0.2); g.stroke(); }
    if (k === 'berry') { for (const [a, b2] of [[-0.18, 0.12], [0.18, 0.12], [0, -0.16]]) paper(g, circ(a * s, b2 * s, s * 0.22), C.berry, 2); g.fillStyle = C.leaf; g.beginPath(); WP.leaf(0, -s * 0.3, s * 0.35, -0.5, 0.4)(g); g.fill(); }
    if (k === 'melon') { paper(g, (p) => { p.moveTo(-s * 0.46, -s * 0.16); p.arc(0, -s * 0.16, s * 0.46, Math.PI, 0, true); p.closePath(); }, C.leaf, 3); g.fillStyle = '#EE6352'; g.beginPath(); g.moveTo(-s * 0.36, -s * 0.16); g.arc(0, -s * 0.16, s * 0.36, Math.PI, 0, true); g.closePath(); g.fill(); g.fillStyle = C.soil; for (const [a, b2] of [[-0.15, 0], [0.12, 0.02], [0, 0.12]]) { g.beginPath(); circ(a * s, b2 * s, s * 0.035)(g); g.fill(); } } g.restore();
  }
  function head(g, x, y, r, d, t, mood) {
    g.save(); g.translate(x, y); g.strokeStyle = C.soil; g.lineWidth = r * 0.13; g.lineCap = 'round'; for (const s of [-1, 1]) { const q = Math.sin(t * 6 + s) * r * 0.1; g.beginPath(); g.moveTo(s * r * 0.4, -r * 0.7); g.lineTo(s * r * 0.7 + q, -r * 1.35); g.stroke(); g.fillStyle = C.berry; g.beginPath(); circ(s * r * 0.7 + q, -r * 1.35, r * 0.2)(g); g.fill(); }
    paper(g, circ(0, 0, r), '#4C9A48', r * 0.13); const ex = d[0] * r * 0.16, ey = d[1] * r * 0.16; for (const s of [-1, 1]) { g.fillStyle = '#FFFDF6'; g.beginPath(); circ(s * r * 0.36 + ex, -r * 0.12 + ey, r * 0.28)(g); g.fill(); g.fillStyle = C.soil; g.beginPath(); circ(s * r * 0.36 + ex * 1.8, -r * 0.12 + ey * 1.8, r * 0.14)(g); g.fill(); }
    g.strokeStyle = C.soil; g.lineWidth = r * 0.1; g.beginPath(); if (mood === 'oops') g.arc(ex, r * 0.68 + ey, r * 0.24, Math.PI * 1.1, Math.PI * 1.9); else g.arc(ex, r * 0.24 + ey, r * 0.3, 0.3, Math.PI - 0.3); g.stroke(); g.restore();
  }
  function part(g, x, y, r, i, t) { const c = SEG[i % 5]; g.strokeStyle = C.soil; g.lineWidth = r * 0.16; g.beginPath(); for (const s of [-1, 1]) { g.moveTo(x + s * r * 0.45, y + r * 0.6); g.lineTo(x + s * r * 0.55 + Math.sin(t * 9 + i) * r * 0.14, y + r * 1.12); } g.stroke(); paper(g, circ(x, y + Math.sin(t * 9 + i) * r * 0.07, r), c, r * 0.13); g.fillStyle = WP.light(c, 0.35); g.beginPath(); circ(x - r * 0.25, y - r * 0.3, r * 0.26)(g); g.fill(); }
  WP.register({
    id: 'caterpillar-conga', keys: 'arrows to steer.',
    how: ['Swipe to steer. The line never stops dancing.', 'Every leaf makes you one longer.', "Don't bump into your own tail, a wall or a stone."],
    view: (w, h) => (w > h ? { w: 960, h: 680 } : { w: 700, h: 940 }),
    art(g, w, h, t, hint) { g.fillStyle = '#B9D98C'; g.fillRect(0, 0, w, h); const s = h / 6; g.fillStyle = '#ABCF7B'; for (let y = 0; y < 7; y++) for (let x = 0; x < w / s + 1; x++) if ((x + y) % 2) g.fillRect(x * s, y * s, s, s); const q = hint ? t : 1; for (let i = 6; i >= 0; i--) { const a = q * 1.1 - i * 0.42, x = w / 2 + Math.cos(a) * s * 1.7, y = h / 2 + Math.sin(a * 2) * s * 1.05; if (i) part(g, x, y, s * 0.42, i, t); else head(g, x, y, s * 0.5, [-Math.sin(a), Math.cos(a * 2)], t); } snack(g, 'melon', w / 2 + s * 0.1, h * 0.18, s * 1.1, t); snack(g, 'leaf', w / 2 - s * 1.7, h * 0.82, s, t); snack(g, 'berry', w / 2 + s * 1.9, h * 0.84, s, t); },
    create(api) {
      const lv = api.level, W = api.wide ? 17 : 11, H = api.wide ? 11 : 15, soft = lv === 1, fx = new WP.Scraps(), free = (x, y) => x >= 0 && y >= 0 && x < W && y < H && !stones.some((q) => q[0] === x && q[1] === y);
      let body = [], d = [0, -1], queue = [], p = 0, grow = 2, food = [], eaten = 0, score = 0, over = false, stones = [], B, wait = 1, old = null;
      const cx = W >> 1, cy = H >> 1; body = [[cx, cy], [cx, cy + 1], [cx, cy + 2]]; old = [cx, cy + 3];
      function put() { const spots = []; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (free(x, y) && !body.some((b) => b[0] === x && b[1] === y) && !food.some((f) => f.x === x && f.y === y) && Math.abs(x - body[0][0]) + Math.abs(y - body[0][1]) > 2) spots.push([x, y]); if (!spots.length) return; const [x, y] = spots[(Math.random() * spots.length) | 0], r = Math.random(); food.push({ x, y, k: food.length === 0 || r < 0.72 ? 'leaf' : r < 0.93 ? 'berry' : 'melon' }); }
      function stone() { for (let i = 0; i < 60; i++) { const x = 1 + ((Math.random() * (W - 2)) | 0), y = 1 + ((Math.random() * (H - 2)) | 0); if (!free(x, y) || body.some((b) => b[0] === x && b[1] === y) || food.some((f) => f.x === x && f.y === y) || Math.abs(x - body[0][0]) + Math.abs(y - body[0][1]) < 5 || stones.some((q) => Math.abs(q[0] - x) < 2 && Math.abs(q[1] - y) < 2)) continue; stones.push([x, y, Math.random() * 99]); return; } }
      for (let i = 0; i < [2, 2, 1][lv - 1]; i++) put(); if (api.run && Array.isArray(api.run.body) && api.run.wide === api.wide) { ({ body, d, food, eaten, score, stones, grow } = api.run); old = body[body.length - 1]; if (!body.length || !food.length) throw new Error('bad save'); }
      const resize = () => { B = WP.fitBoard(16, 16, api.W - 32, api.H - 32, W, H); }; resize();
      const turn = (k) => { const n = WP.DIRS[k], from = queue[queue.length - 1] || d; if (queue.length < 2 && n[0] !== -from[0] && n[1] !== -from[1]) queue.push(n); if (wait > 0.15) wait = 0.15; };
      function end() { over = true; api.sfx('bump'); const [x, y] = body[0]; fx.burst(B.x + (x + 0.5) * B.s, B.y + (y + 0.5) * B.s, SEG, 24, 360, 14); const n = body.length, st = n >= [16, 24, 30][lv - 1] ? 3 : n >= [9, 13, 16][lv - 1] ? 2 : 1; api.finish({ stars: st, score, title: 'What a conga!', note: `Your line grew to ${n} dancers.` }); }
      function advance() {
        if (queue.length) d = queue.shift(); let x = body[0][0] + d[0], y = body[0][1] + d[1]; if (soft) { x = (x + W) % W; y = (y + H) % H; } const tail = grow ? body : body.slice(0, -1);
        if (!free(x, y) || tail.some((b) => b[0] === x && b[1] === y)) { end(); return; } body.unshift([x, y]); if (grow) grow--; else old = body.pop();
        const i = food.findIndex((f) => f.x === x && f.y === y); if (i >= 0) { const f = food[i], n = SNACK[f.k]; food.splice(i, 1); eaten++; grow += n > 1 ? 2 : 1; score += n * 10; api.sfx(n > 1 ? 'good' : 'pop', eaten % 8); fx.burst(B.x + (x + 0.5) * B.s, B.y + (y + 0.5) * B.s, [C.leaf, C.leafLight, C.sun], 9, 220, 10); if (n > 1) fx.float(B.x + (x + 0.5) * B.s, B.y + y * B.s, '+' + n * 10, C.berry, 40); put(); if (lv > 1 && eaten % (lv === 3 ? 5 : 8) === 0 && stones.length < 9) stone(); }
      }
      const speed = () => Math.min([5, 7.5, 9.5][lv - 1], [2.9, 4, 5][lv - 1] + eaten * 0.09);
      return {
        resize, ...WP.swiper(turn, null), key(k, on) { if (on && WP.DIRS[k]) turn(k); },
        update(dt) { fx.update(dt); if (over) return; if (wait > 0) wait -= dt; else { p += dt * speed(); while (p >= 1 && !over) { p -= 1; advance(); } } api.hud([['Dancers', body.length], ['Points', score]]); },
        draw(g) {
          const s = B.s, t = api.t; WP.fill(g, api.view, '#7A5438'); paper(g, rr(B.x - 12, B.y - 12, W * s + 24, H * s + 24, 22), soft ? '#D8C08A' : '#A97C55', 8); g.fillStyle = '#B9D98C'; g.fillRect(B.x, B.y, W * s, H * s); g.fillStyle = '#ABCF7B'; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if ((x + y) % 2) g.fillRect(B.x + x * s, B.y + y * s, s, s);
          for (const [x, y, k] of stones) paper(g, WP.blob(B.x + (x + 0.5) * s, B.y + (y + 0.5) * s, s * 0.43, k | 0, 0.12), C.stone, 5); for (const f of food) snack(g, f.k, B.x + (f.x + 0.5) * s, B.y + (f.y + 0.5) * s, s * 0.86, t + f.x);
          g.save(); g.beginPath(); g.rect(B.x, B.y, W * s, H * s); g.clip(); 
          for (let i = body.length - 1; i >= 0; i--) { const to = body[i], from = body[i + 1] || old || to, near = Math.abs(to[0] - from[0]) + Math.abs(to[1] - from[1]) < 2, k = near ? p : 1, X = B.x + (lerp(from[0], to[0], k) + 0.5) * s, Y = B.y + (lerp(from[1], to[1], k) + 0.5) * s; if (i) part(g, X, Y, s * 0.36, i, t); else head(g, X, Y, s * 0.46, d, t, over ? 'oops' : ''); }
          g.restore(); fx.draw(g);
        },
        getState: () => ({ body, d, food, eaten, score, stones, grow, wide: api.wide }),
        debug: { turn, free, W, H, soft, get s() { return { body, food, d, over, score, p }; } },
      };
    },
  });
})();
