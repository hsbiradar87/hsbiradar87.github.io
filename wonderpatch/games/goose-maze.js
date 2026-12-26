/* Wild Goose Maze: gather every berry in the hedge maze. Hide in tall grass and drop bread to fool the geese. */
(function () {
  const WP = window.WP, { C, paper, rr, circ, clamp } = WP, DIRS = Object.values(WP.DIRS);
  const LOOK = [['#E2C99A', '#3E8E5A'], ['#D9D3B4', '#4C7F3C'], ['#E8C6A4', '#7E5A86'], ['#CFDDE0', '#3C7C80']];

  function maze(n, wide) {
    const W = wide ? 17 : 13, H = wide ? 13 : 17, R = WP.rng(n * 97 + 5), hedge = new Array(W * H).fill(1), open = (x, y) => x >= 0 && y >= 0 && x < W && y < H && !hedge[y * W + x];
    const todo = [[1, 1]]; hedge[W + 1] = 0;
    while (todo.length) {
      const [x, y] = todo[todo.length - 1], next = DIRS.map(([a, b]) => [x + a * 2, y + b * 2, x + a, y + b]).filter(([a, b]) => a > 0 && b > 0 && a < W - 1 && b < H - 1 && hedge[b * W + a]);
      if (!next.length) { todo.pop(); continue; } const [a, b, c, d] = R.pick(next); hedge[b * W + a] = hedge[d * W + c] = 0; todo.push([a, b]);
    }
    /* Open up the dead ends, so there is always another way out. */
    for (let y = 1; y < H; y += 2) for (let x = 1; x < W; x += 2) {
      const shut = DIRS.filter(([a, b]) => !open(x + a, y + b)); if (shut.length < 3) continue;
      const [a, b] = R.pick(shut.filter(([a, b]) => x + a * 2 > 0 && y + b * 2 > 0 && x + a * 2 < W - 1 && y + b * 2 < H - 1)); hedge[(y + b) * W + x + a] = 0;
    }
    const start = [wide ? 9 : 7, H - 2], far = WP.steps(W, H, open, ...start), cells = []; for (let i = 0; i < W * H; i++) if (!hedge[i]) cells.push(i);
    const grass = R.shuffle(cells.filter((i) => far[i] > 3)).filter((i, k, all) => all.slice(0, k).every((j) => Math.abs((i % W) - (j % W)) + Math.abs(((i / W) | 0) - ((j / W) | 0)) > 4 || all.indexOf(j) > 14)).slice(0, 6);
    return { W, H, hedge, open, start, grass, cells, R };
  }
  function goose(g, x, y, s, flip, t, mood) {
    const w = Math.sin(t * 9) * s * 0.05, F = (p, c) => { g.fillStyle = c; g.beginPath(); p(g); g.fill(); }; g.save(); g.translate(x, y); if (flip) g.scale(-1, 1);
    F(WP.oval(0, s * 0.42, s * 0.38, s * 0.09), 'rgba(51,41,31,.22)'); g.strokeStyle = '#E8812B'; g.lineWidth = s * 0.07; g.beginPath(); g.moveTo(-s * 0.08, s * 0.2); g.lineTo(-s * 0.08 + w, s * 0.42); g.moveTo(s * 0.08, s * 0.2); g.lineTo(s * 0.08 - w, s * 0.42); g.stroke();
    paper(g, WP.oval(-s * 0.04, s * 0.1, s * 0.4, s * 0.25), '#FFFDF6', s * 0.05); F(WP.leaf(-s * 0.34, s * 0.02, s * 0.45, 0.25, 0.4), '#DDD9CC');
    F(rr(s * 0.17, -s * 0.36, s * 0.15, s * 0.5, s * 0.07), '#FFFDF6'); F(circ(s * 0.27, -s * 0.36, s * 0.14), '#FFFDF6'); F(mood === 'mad' ? WP.poly([[s * 0.36, -s * 0.46], [s * 0.6, -s * 0.44], [s * 0.4, -s * 0.36], [s * 0.58, -s * 0.24], [s * 0.35, -s * 0.28]]) : WP.poly([[s * 0.37, -s * 0.44], [s * 0.62, -s * 0.33], [s * 0.36, -s * 0.27]]), '#E8812B');
    F(circ(s * 0.3, -s * 0.38, s * 0.035), C.soil); if (mood === 'mad') { g.strokeStyle = C.soil; g.lineWidth = s * 0.04; g.beginPath(); g.moveTo(s * 0.2, -s * 0.48); g.lineTo(s * 0.35, -s * 0.42); g.stroke(); } g.restore();
  }
  const berry = (g, x, y, r) => { g.fillStyle = C.leafDark; g.beginPath(); WP.leaf(x, y - r * 0.6, r * 1.1, -0.7, 0.4)(g); g.fill(); g.fillStyle = C.berry; g.beginPath(); circ(x, y, r)(g); g.fill(); g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); circ(x - r * 0.3, y - r * 0.3, r * 0.25)(g); g.fill(); };
  function tuft(g, x, y, s, t, front) { for (let i = 0; i < 7; i++) { g.fillStyle = i % 2 ? '#7DB55B' : '#94C76C'; g.beginPath(); WP.leaf(x + (i - 3) * s * 0.13, y + s * (front ? 0.5 : 0.35), s * (0.75 + (i % 3) * 0.12), -Math.PI / 2 + (i - 3) * 0.09 + Math.sin(t * 2 + i) * 0.05, 0.13)(g); g.fill(); } }
  function hedges(g, m, B, look) {
    const s = B.s; paper(g, rr(B.x - s * 0.2, B.y - s * 0.2, m.W * s + s * 0.4, m.H * s + s * 0.4, s * 0.5), WP.dark(look[1], 0.35), 8); g.fillStyle = look[0]; g.beginPath(); rr(B.x + s * 0.4, B.y + s * 0.4, (m.W - 0.8) * s, (m.H - 0.8) * s, s * 0.3)(g); g.fill();
    for (const pass of [0, 1]) for (let y = 0; y < m.H; y++) for (let x = 0; x < m.W; x++) { if (!m.hedge[y * m.W + x]) continue; const a = B.x + x * s, b = B.y + y * s; g.fillStyle = pass ? (x * 7 + y * 5) % 3 ? look[1] : WP.light(look[1], 0.1) : WP.dark(look[1], 0.35); g.beginPath(); rr(a - (pass ? 1 : 0), b - (pass ? s * 0.12 : -s * 0.05), s + 2, s + 1, s * 0.24)(g); g.fill(); if (pass) { g.fillStyle = WP.light(look[1], 0.24); g.beginPath(); WP.leaf(a + s * 0.25, b + s * 0.5, s * 0.34, -1, 0.35)(g); WP.leaf(a + s * 0.6, b + s * 0.42, s * 0.3, -2.1, 0.35)(g); g.fill(); } }
  }
  WP.register({
    id: 'goose-maze', levels: 12, keys: 'arrows to run, Space to drop bread.',
    how: ['Swipe to run. Gather every berry.', 'Geese chase you when they see you.', 'Hide in tall grass, where they lose sight of you.', 'Tap to drop bread. Hungry geese go for it.'],
    view: (w, h) => (w > h ? { w: 1000, h: 740 } : { w: 720, h: 920 }),
    art(g, w, h, t, hint) {
      const s = h / 5, look = LOOK[0]; g.fillStyle = look[0]; g.fillRect(0, 0, w, h); const block = (x, y, a, b) => { paper(g, rr(x, y, a, b, s * 0.3), look[1], 9); g.fillStyle = WP.light(look[1], 0.24); g.beginPath(); for (let i = 0; i < (a * b) / (s * s * 0.22); i++) WP.leaf(x + ((i * 61) % 97) / 97 * (a - s * 0.4) + s * 0.1, y + ((i * 37) % 89) / 89 * (b - s * 0.4) + s * 0.3, s * 0.28, -1 - (i % 2), 0.35)(g); g.fill(); };
      block(-20, -20, w + 40, s * 1.2); block(-20, h - s, w + 40, s * 1.2); block(w * 0.5 - s * 0.9, s * 2.1, s * 1.8, s * 0.75); const q = hint ? (t % 4) / 4 : 0.35, x = w * 0.5 - s * 2.2 + q * s * 4.4;
      for (let i = 0; i < 8; i++) { const bx = w * 0.5 - s * 2.6 + i * s * 0.75; if (bx > x + s * 0.3) berry(g, bx, s * 3.45, s * 0.12); } tuft(g, w * 0.5 + s * 2.1, s * 3.3, s, t); WP.critter(g, 'otter', x, s * 3.35 - Math.abs(Math.sin(t * 7)) * s * 0.06, s * 0.4, { t, mood: 'wow' }); if (x > w * 0.5 + s * 1.7) tuft(g, w * 0.5 + s * 2.1, s * 3.3, s, t, 1);
      goose(g, x - s * 1.55, s * 3.35, s * 1.05, false, t, 'mad'); goose(g, w * 0.5 + s * 0.6, s * 1.6, s * 0.95, true, t);
    },
    create(api) {
      const lv = api.level, n = api.stage, m = maze(n, api.wide), look = LOOK[(n - 1) % 4], fx = new WP.Scraps(), berries = new Set(m.cells.filter((i) => !m.grass.includes(i) && i !== m.start[1] * m.W + m.start[0])), grass = new Set(m.grass);
      const me = { x: m.start[0], y: m.start[1], d: null, p: 0, want: null, flip: false }; let hearts = 3, crumbs = lv === 1 ? 5 : 3, bread = null, over = false, safe = 1.5, B, geese = [], steps = 0;
      const homes = m.R.shuffle([[1, 1], [m.W - 2, 1], [m.W > m.H ? 9 : 7, 1], [1, m.H - 6 + ((m.H - 6) % 2 ? 0 : 1)]]), count = Math.min(4, 1 + Math.floor((n + 1) / 3) + (lv === 3 ? 1 : 0));
      const settle = () => { geese = homes.slice(0, count).map(([x, y], i) => ({ x, y, d: null, p: 0, i, mad: 0, eat: 0, last: null })); }; settle();
      const resize = () => { B = WP.fitBoard(14, 14, api.W - 28, api.H - 28, m.W, m.H); }; resize();
      const hidden = () => me.p < 0.5 ? grass.has(me.y * m.W + me.x) : grass.has((me.y + me.d[1]) * m.W + me.x + me.d[0]);
      const spot = () => (me.p < 0.5 ? [me.x, me.y] : [me.x + me.d[0], me.y + me.d[1]]);
      function sees(q) {
        if (hidden() || safe > 0) return false; const [x, y] = spot(); if (x !== q.x && y !== q.y) return false; const dx = Math.sign(x - q.x), dy = Math.sign(y - q.y), far = Math.abs(x - q.x) + Math.abs(y - q.y); if (far > [4, 6, 8][lv - 1]) return false;
        if (q.last && q.last[0] === -dx && q.last[1] === -dy && far > 1) return false; for (let i = 1; i < far; i++) if (!m.open(q.x + dx * i, q.y + dy * i)) return false; return true;
      }
      function toward(q, tx, ty) { const far = WP.steps(m.W, m.H, m.open, tx, ty), at = far[q.y * m.W + q.x]; return DIRS.find(([a, b]) => m.open(q.x + a, q.y + b) && far[(q.y + b) * m.W + q.x + a] < at) || null; }
      function choose(q) {
        if (sees(q)) { if (!q.mad) { api.sfx('honk'); const [x, y] = WP.where(q); fx.float(B.x + (x + 0.5) * B.s, B.y + y * B.s, '!', C.berry, B.s * 0.9); } q.mad = [2, 3, 4][lv - 1]; q.goal = spot(); }
        if (bread) { const far = WP.steps(m.W, m.H, m.open, bread.x, bread.y)[q.y * m.W + q.x]; if (!far) { q.eat = 2.6; q.mad = 0; bread.t = Math.min(bread.t, 2.6); return null; } if (far < 9) return toward(q, bread.x, bread.y); }
        if (q.mad && q.goal) { const d = toward(q, ...q.goal); if (d) return d; q.mad = 0; if (hidden()) { const [x, y] = WP.where(q); fx.float(B.x + (x + 0.5) * B.s, B.y + y * B.s, '?', C.plum, B.s * 0.9); } }
        const all = DIRS.filter(([a, b]) => m.open(q.x + a, q.y + b)), ahead = all.filter(([a, b]) => !q.last || a !== -q.last[0] || b !== -q.last[1]), list = ahead.length ? ahead : all;
        if (Math.random() < [0.05, 0.2, 0.35][lv - 1]) { const d = toward(q, ...spot()); if (list.includes(d)) return d; } return list[(Math.random() * list.length) | 0];
      }
      function drop() { if (over || bread) return; if (!crumbs) { api.sfx('no'); api.say('No bread left.'); return; } crumbs--; const [x, y] = spot(); bread = { x, y, t: 7 }; api.sfx('place'); }
      const turn = (k) => { me.want = WP.DIRS[k]; }, sw = WP.swiper(turn, drop);
      return {
        resize, ...sw, key(k, on) { if (!on) return; if (WP.DIRS[k]) turn(k); if (k === 'Space' || k === 'Enter') drop(); },
        update(dt) {
          fx.update(dt); if (over) return; safe = Math.max(0, safe - dt); if (bread && (bread.t -= dt) <= 0) bread = null;
          WP.walk(me, dt * 4.3, (e) => { const i = e.y * m.W + e.x; if (berries.delete(i)) { api.sfx('pop', steps++ % 8); fx.burst(B.x + (e.x + 0.5) * B.s, B.y + (e.y + 0.5) * B.s, [C.berry, '#F2A08C'], 4, 130, 7); } if (e.want && m.open(e.x + e.want[0], e.y + e.want[1])) return e.want; return e.last && m.open(e.x + e.last[0], e.y + e.last[1]) ? e.last : null; });
          if (me.d && me.d[0]) me.flip = me.d[0] < 0; const [x, y] = WP.where(me);
          for (const q of geese) {
            if (q.eat > 0) { q.eat -= dt; continue; } q.mad = Math.max(0, q.mad - dt); WP.walk(q, dt * (q.mad ? [2.8, 3.4, 3.8][lv - 1] : [1.7, 2.2, 2.6][lv - 1]), choose); if (q.d && q.d[0]) q.flip = q.d[0] < 0;
            const [a, b] = WP.where(q); if (safe <= 0 && !hidden() && Math.hypot(a - x, b - y) < 0.62) { hearts--; api.sfx('ouch'); fx.burst(B.x + (x + 0.5) * B.s, B.y + (y + 0.5) * B.s, ['#FFFDF6', '#DDD9CC'], 22, 340, 14); if (hearts <= 0) { over = true; api.finish({ stars: 1, score: (m.cells.length - berries.size) * 10, title: 'Honk! Caught!', note: `${berries.size} ${berries.size === 1 ? 'berry was' : 'berries were'} left.` }); return; } Object.assign(me, { x: m.start[0], y: m.start[1], d: null, p: 0, want: null, last: null }); safe = 2; settle(); break; }
          }
          if (!berries.size) { over = true; api.finish({ stars: hearts, passed: true, score: n * 100 + hearts * 50 + crumbs * 10, title: 'Basket full!', note: hearts === 3 ? 'No goose laid a wing on you.' : 'You made it out of the maze.' }); }
          api.hud([['Level', n], ['Berries', berries.size], ['Bread', crumbs], ['Hearts', hearts]]);
        },
        draw(g) {
          const s = B.s, at = (x, y) => [B.x + (x + 0.5) * s, B.y + (y + 0.5) * s], t = api.t; WP.fill(g, api.view, '#A9D3A0'); hedges(g, m, B, look);
          for (const i of berries) berry(g, ...at(i % m.W, (i / m.W) | 0), s * 0.15); if (bread) { const [x, y] = at(bread.x, bread.y); paper(g, rr(x - s * 0.24, y - s * 0.18, s * 0.48, s * 0.38, s * 0.12), '#D9A05B', 3); g.fillStyle = '#F5DDB0'; g.beginPath(); rr(x - s * 0.17, y - s * 0.1, s * 0.34, s * 0.24, s * 0.07)(g); g.fill(); }
          for (const i of grass) tuft(g, ...at(i % m.W, (i / m.W) | 0), s, t); const [x, y] = at(...WP.where(me)), hop = me.d ? Math.abs(Math.sin(t * 11)) * s * 0.08 : 0;
          if (!(safe > 0 && Math.sin(t * 22) > 0.3)) { g.globalAlpha = hidden() ? 0.75 : 1; WP.critter(g, api.avatar, x, y - hop, s * 0.37, { t, flip: me.flip, mood: geese.some((q) => q.mad) ? 'wow' : 'happy' }); g.globalAlpha = 1; } if (hidden()) tuft(g, ...at(...spot()), s, t, 1);
          for (const q of geese) { const [a, b] = at(...WP.where(q)); goose(g, a, b - s * 0.06, s * 1.02, q.flip, q.eat > 0 ? 0 : t + q.i, q.mad ? 'mad' : ''); } fx.draw(g);
        },
        debug: { turn, drop, m, get s() { return { me, geese, berries, hearts, over, bread, crumbs, hidden: hidden() }; } },
      };
    },
  });
})();
