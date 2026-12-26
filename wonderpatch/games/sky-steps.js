/* Sky Steps: a goat climbs floating islands. Levels are grown from a seed and kept inside the jump's reach. */
(function () {
  const WP = window.WP, { C, paper, rr, circ, leaf, clamp } = WP;
  const G = 2300, JUMP = 960, RUN = 330, HALF = 23, TALL = 52;               // a full jump rises 200 and crosses about 275
  const LEVELS = [
    { n: 12, gap: [60, 100], rise: [-30, 60], w: [190, 260], mix: 's' }, { n: 14, gap: [70, 125], rise: [-40, 80], w: [160, 230], mix: 'sssb' },
    { n: 16, gap: [80, 135], rise: [-50, 95], w: [140, 210], mix: 'sssmb' }, { n: 18, gap: [85, 145], rise: [-50, 105], w: [130, 190], mix: 'sssccb' },
    { n: 20, gap: [90, 150], rise: [-60, 110], w: [120, 180], mix: 'ssmmcb' }, { n: 22, gap: [95, 160], rise: [-60, 115], w: [110, 165], mix: 'ssmcvb' },
    { n: 24, gap: [100, 165], rise: [-70, 120], w: [105, 150], mix: 'smmcvb' }, { n: 28, gap: [105, 170], rise: [-70, 125], w: [96, 140], mix: 'smccvbv' },
  ];
  function build(n) {
    const L = LEVELS[n - 1], r = WP.rng(n * 77 + 5), P = [{ k: 's', x: 0, y: 0, w: 320, flag: 1 }]; let last = 's';
    for (let i = 1; i <= L.n; i++) {
      const p = P[P.length - 1], flag = i % 5 === 0; let k = flag || i === L.n ? 's' : L.mix[r.int(L.mix.length)]; if (k !== 's' && k === last) k = 's';
      let gap = r.range(...L.gap), rise = r.range(...L.rise); if (last === 'b') { rise = r.range(170, 250); gap = r.range(60, 110); } if (last === 'm' || k === 'm' || last === 'v' || k === 'v') { gap = Math.min(gap, 105); rise = Math.min(rise, 60); }
      const w = flag ? 220 : i === L.n ? 340 : k === 'b' ? 120 : r.range(...L.w); const q = { k, x: p.x + p.w + gap, y: p.y - rise, w, flag: flag ? 1 : 0, ph: r() * 6 };
      if (k === 'm') { q.span = 70; q.x += 35; } P.push(q); last = k;
    }
    const feathers = P.filter((p, i) => i && i < P.length - 1 && i % 2).map((p) => ({ x: p.x + p.w / 2, y: p.y - 100 })); P[P.length - 1].end = 1; return { P, feathers };
  }
  function goat(g, x, y, s, o) {
    g.save(); g.translate(x, y); g.scale(o.dir || 1, 1); const L = o.air ? 0.7 : Math.sin(o.run * 16) * (o.go ? 0.75 : 0);
    g.strokeStyle = '#C9B796'; g.lineWidth = s * 0.17; g.lineCap = 'round'; g.beginPath(); for (const [a, k] of [[-0.42, 1], [-0.24, -1], [0.28, -1], [0.46, 1]]) { g.moveTo(a * s, -s * 0.5); g.lineTo(a * s + L * k * s * 0.3, -s * 0.06 - (o.air ? s * 0.12 : 0)); } g.stroke();
    paper(g, rr(-s * 0.68, -s * 1.12, s * 1.3, s * 0.76, s * 0.36), '#F1E6D2', 3); paper(g, leaf(-s * 0.62, -s * 0.9, s * 0.42, -2.5, 0.4), '#FFF8E7', 1);
    paper(g, rr(s * 0.3, -s * 1.3, s * 0.42, s * 0.3, 6), C.berry, 1); g.fillStyle = C.berry; g.beginPath(); leaf(s * 0.36, -s * 1.12, s * 0.75, Math.PI - 0.35 + Math.sin(o.t * 8) * 0.16, 0.2)(g); g.fill();
    WP.critter(g, 'goat', s * 0.56, -s * 1.5, s * 0.46, { t: o.t, mood: o.air ? 'wow' : 'happy', look: 1 }); g.restore();
  }
  function island(g, p, x, y, t, shake) {
    const c = { s: '#6DB266', m: '#5B9FC4', v: '#5B9FC4', b: '#E98BA3', c: '#D8A25E' }[p.k]; if (shake) x += Math.sin(t * 60) * 3;
    paper(g, (q) => { q.moveTo(x + 6, y + 12); q.lineTo(x + p.w - 6, y + 12); q.quadraticCurveTo(x + p.w * 0.8, y + 46, x + p.w * 0.58, y + 38 + p.w * 0.17); q.quadraticCurveTo(x + p.w * 0.5, y + 62 + p.w * 0.17, x + p.w * 0.4, y + 40 + p.w * 0.12); q.quadraticCurveTo(x + p.w * 0.16, y + 46, x + 6, y + 12); }, p.k === 'c' ? '#B07C42' : C.earthLight, 5);
    paper(g, rr(x, y, p.w, 24, 12), c, 3);
    if (p.k === 's') { g.fillStyle = C.leafDark; g.beginPath(); for (let i = 14; i < p.w - 10; i += 26) leaf(x + i, y + 6, 15, -1.2 - (i % 3) * 0.3, 0.35)(g); g.fill(); }
    if (p.k === 'm' || p.k === 'v') { g.strokeStyle = C.cream; g.lineWidth = 5; g.lineCap = 'round'; g.lineJoin = 'round'; const m = x + p.w / 2, q = y + 12; g.beginPath(); for (const s of [-1, 1]) { if (p.k === 'm') { g.moveTo(m + s * 11, q - 6); g.lineTo(m + s * 19, q); g.lineTo(m + s * 11, q + 6); } else { g.moveTo(m - 7, q + s * 2); g.lineTo(m, q + s * 8); g.lineTo(m + 7, q + s * 2); } } g.stroke(); }
    if (p.k === 'b') { const q = p.squash || 0; paper(g, (z) => { z.moveTo(x + 14, y + 4); z.quadraticCurveTo(x + p.w / 2, y - 66 + q * 60, x + p.w - 14, y + 4); z.closePath(); }, C.berry, 3); g.fillStyle = C.cream; g.beginPath(); circ(x + p.w * 0.36, y - 12 + q * 12, 8)(g); circ(x + p.w * 0.62, y - 14 + q * 12, 7)(g); g.fill(); }
    if (p.k === 'c') { g.strokeStyle = '#8C5F30'; g.lineWidth = 4; g.beginPath(); for (let i = 1; i < 4; i++) { const a = x + (p.w * i) / 4; g.moveTo(a, y + 2); g.lineTo(a - 7, y + 11); g.lineTo(a + 4, y + 22); } g.stroke(); }
  }
  function flag(g, x, y, on, t) { paper(g, rr(x - 4, y - 96, 8, 96, 4), C.earth, 2); const w = Math.sin(t * 5) * 6; paper(g, (p) => { p.moveTo(x + 4, y - 94); p.quadraticCurveTo(x + 30, y - 100 + w, x + 60, y - 78); p.quadraticCurveTo(x + 30, y - 66 + w, x + 4, y - 52); p.closePath(); }, on ? C.marigold : '#D9D2C0', 3); }
  function kite(g, x, y, t) { const b = Math.sin(t * 2) * 10; g.strokeStyle = C.soil; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x - 30, y - 90, x, y - 160 + b); g.stroke(); g.save(); g.translate(x, y - 210 + b); g.rotate(Math.sin(t * 1.6) * 0.14); paper(g, WP.poly([[0, -66], [46, -8], [0, 56], [-46, -8]]), C.berry, 6); g.fillStyle = C.sun; g.beginPath(); WP.poly([[0, -66], [46, -8], [0, -8]])(g); WP.poly([[0, 56], [-46, -8], [0, -8]])(g); g.fill(); for (let i = 1; i < 4; i++) { g.fillStyle = [C.leaf, C.marigold, '#5B9FC4'][i - 1]; g.beginPath(); WP.poly([[-10, 56 + i * 22], [10, 66 + i * 22], [10, 56 + i * 22], [-10, 66 + i * 22]])(g); g.fill(); } g.restore(); }
  function sky(g, v, cx, cy, t) {
    const W = v.r - v.l; g.fillStyle = C.sky; g.fillRect(v.l, v.t, W, v.b - v.t); paper(g, WP.star(v.l + W * 0.82, v.t + 190, 62, 0.78, 14, t * 0.08), C.sun, 5);
    for (let i = 0; i < 7; i++) { const s = 34 + (i % 3) * 18, x = ((((i * 330 - cx * (0.1 + (i % 3) * 0.08) + t * 6) % (W + 300)) + W + 300) % (W + 300)) - 150; WP.cloud(g, v.l + x, v.t + 150 + ((i * 197) % Math.max(200, v.b - v.t - 200)) - ((cy * 0.05) % 60), s, i % 2 ? '#E7F5FA' : '#FFFDF6'); }
    WP.hills(g, v.l, v.r, v.b - 120, v.b, '#A9D3C0', 24, 170, cx * 0.15); WP.hills(g, v.l, v.r, v.b - 56, v.b, '#8CC5A6', 18, 120, cx * 0.25);
  }

  WP.register({
    id: 'sky-steps', levels: 8, keys: 'left and right to walk, Space or up to jump. Hold it to jump higher.',
    how: ['Walk with the arrows and tap jump.', 'Hold jump to go higher.', 'Pink bouncers fling you up. Cracked islands fall.', 'Reach the kite!'],
    pad: [[['ArrowLeft', 'left', 'Left'], ['ArrowRight', 'right', 'Right']], [['Space', 'up', 'Jump']]],
    view: (w, h) => (w > h ? { w: 1150, h: 640 } : { w: 660, h: 900 }),
    art(g, w, h, t, hint) {
      const k = Math.max(w, h * 1.1) / 640; g.save(); g.scale(k, k); const W = w / k, H = h / k; sky(g, { l: 0, r: W, t: -120, b: H }, t * 40, 0, t); const by = H * 0.76, ox = W / 2 - 300, q = (hint ? t : 0.55) % 1.8, j = clamp(q / 0.8, 0, 1), dy = q < 0.8 ? 1 : 0;
      island(g, { k: 's', w: 230 }, ox + 30, by, t); island(g, { k: 's', w: 210 }, ox + 350, by - 60, t); kite(g, ox + 500, by - 60, t);
      goat(g, ox + 170 + j * 230, by - j * 60 - Math.sin(j * Math.PI) * 130 * dy, 48, { t, run: t, go: false, air: dy && j > 0.02, dir: 1 }); g.restore();
    },
    create(api) {
      const L = build(api.stage), P = L.P.map((p) => ({ ...p, ox: p.x, oy: p.y })), fx = new WP.Scraps(), end = P[P.length - 1];
      let x = 90, y = 0, vx = 0, vy = 0, on = P[0], dir = 1, run = 0, save = P[0], falls = 0, coyote = 0, buffer = 0, cx = 0, cy = 0, got = 0, over = false, wait = 0, hold = false;
      const feathers = L.feathers.map((f) => ({ ...f }));
      const place = (p, t) => { const o = [p.x, p.y]; if (p.k === 'm') p.x = p.ox + Math.sin(t * 1.3 + p.ph) * p.span * 0.5; if (p.k === 'v') p.y = p.oy + Math.sin(t * 1.4 + p.ph) * 36; return [p.x - o[0], p.y - o[1]]; };
      function step(dt) {
        const K = api.keys, l = K.has('ArrowLeft') || K.has('a'), r = K.has('ArrowRight') || K.has('d'), want = over ? 0 : (r ? 1 : 0) - (l ? 1 : 0);
        for (const p of P) { const [dx, dy] = place(p, api.t); if (on === p) { x += dx; y += dy; } p.squash = Math.max(0, (p.squash || 0) - dt * 4); if (p.k === 'c') { if (p.fall !== undefined) { p.fall += dt; if (p.fall > 0.55) p.y += (p.fall - 0.55) * 1100 * dt; if (p.fall > 3) { p.fall = undefined; p.y = p.oy; } } } }
        vx += (want * RUN - vx) * Math.min(1, dt * (on ? 14 : 7)); if (want) { dir = want; run += dt; }
        coyote = on ? 0.1 : coyote - dt; buffer -= dt; if (buffer > 0 && coyote > 0) { vy = -JUMP; on = null; coyote = buffer = 0; api.sfx('jump'); }
        if (!on) { vy += G * dt; if (!hold && vy < -380 && !wait) vy += G * 1.9 * dt; } vy = Math.min(vy, 1100); wait = Math.max(0, wait - dt);
        const oy = y; x += vx * dt; if (!on) y += vy * dt;
        if (on && (x < on.x - HALF * 0.7 || x > on.x + on.w + HALF * 0.7 || (on.fall > 0.55))) on = null;
        if (!on && vy >= 0) for (const p of P) if (x > p.x - HALF * 0.7 && x < p.x + p.w + HALF * 0.7 && oy <= p.y + 8 && y >= p.y && !(p.fall > 0.55)) {
          y = p.y; if (p.k === 'b') { vy = -JUMP * 1.32; wait = 0.6; p.squash = 1; api.sfx('jump'); fx.burst(x, y, ['#E98BA3', C.cream], 8, 220); break; }
          vy = 0; on = p; if (p.k === 'c' && p.fall === undefined) p.fall = 0; if (p.flag && P.indexOf(p) > P.indexOf(save)) { save = p; api.sfx('good'); fx.burst(p.x + 40, p.y - 80, [C.marigold, C.cream, C.leaf], 14); }
          break; }
        for (const f of feathers) if (!f.got && Math.hypot(f.x - x, f.y - (y - TALL / 2)) < 50) { f.got = 1; got++; api.sfx('pop', got); fx.burst(f.x, f.y, [C.sun, '#fff'], 7, 180); }
        const low = Math.max(save.oy, ...P.filter((p) => Math.abs(p.ox - x) < 700).map((p) => p.oy)); if (y > low + 420) { falls++; x = save.ox + 80; y = save.y - 10; vx = vy = 0; on = null; api.sfx('splash'); for (const p of P) if (p.k === 'c') { p.fall = undefined; p.y = p.oy; } }
        if (!over && on === end && x > end.x + end.w * 0.55) { over = true; api.sfx('win'); fx.burst(x, y - 100, [C.berry, C.sun, C.leaf, C.cream], 40, 420, 12); const st = falls <= 1 ? 3 : falls <= 4 ? 2 : 1; api.finish({ stars: st, score: got * 10 + Math.max(0, 50 - falls * 5), passed: true, title: 'You reached the kite!', note: `${got} of ${feathers.length} feathers, ${falls} ${falls === 1 ? 'fall' : 'falls'}.` }); }
      }
      const act = (k, on2) => { if (k === 'Space' || k === 'ArrowUp' || k === 'w') { hold = on2; if (on2) buffer = 0.13; } };
      cx = x - api.W * 0.35; cy = y - api.H * 0.65;
      return {
        key: act, down() { act('Space', true); }, up() { act('Space', false); }, cancel() { hold = false; },
        update(dt) { let q = dt; while (q > 0.0001) { const s = Math.min(q, 1 / 120); step(s); q -= s; } fx.update(dt); const e = Math.min(1, dt * 5); cx += (x + dir * 60 - api.W * 0.4 - cx) * e; cy += (y - api.H * 0.62 - cy) * e; api.hud([['Level', api.stage], ['Feathers', `${got}/${feathers.length}`], ['Falls', falls]]); },
        draw(g) {
          const v = api.view; sky(g, v, cx, cy, api.t); g.save(); g.translate(-cx, -cy);
          for (const p of P) if (p.x + p.w > cx + v.l - 80 && p.x < cx + v.r + 80) { if (p.flag) flag(g, p.x + 34, p.y + 4, P.indexOf(p) <= P.indexOf(save), api.t); if (p.end) kite(g, p.x + p.w * 0.72, p.y, api.t); island(g, p, p.x, p.y, api.t, p.fall < 0.55); }
          for (const f of feathers) if (!f.got) { const y2 = f.y + Math.sin(api.t * 3 + f.x) * 6; paper(g, leaf(f.x - 17, y2 + 17, 48, -0.8, 0.34), C.sun, 3); g.strokeStyle = '#B9761A'; g.lineWidth = 3; g.beginPath(); g.moveTo(f.x - 17, y2 + 17); g.lineTo(f.x + 11, y2 - 12); g.stroke(); }
          goat(g, x, y, 42, { t: api.t, run, go: Math.abs(vx) > 40, air: !on, dir }); fx.draw(g); g.restore();
        },
        debug: { get s() { return { x, y, vx, vy, on, P, over, falls, save }; } },
      };
    },
  });
})();
