/* River Dash: an otter swims away from us down a three-channel river. */
(function () {
  const WP = window.WP, { C, paper, rr, circ, oval, leaf, blob, clamp, lerp } = WP;
  const HOR = 250, BASE = 1010, FAR = 46, NEAR = 5;                       // projection: z = NEAR is the otter
  const px = (lane, z, W) => W / 2 + lane * 205 * (NEAR / z), py = (z, up = 0) => HOR + (BASE - HOR) * (NEAR / z) - up * 230 * (NEAR / z);
  function otter(g, x, y, s, t, dive, tilt) {
    g.save(); g.translate(x, y); g.rotate(tilt || 0); g.globalAlpha = dive ? 0.45 : 1; const w = Math.sin(t * 9);
    paper(g, leaf(0, s * 0.9, s * 1.05, Math.PI / 2 + w * 0.22, 0.24), '#6E452C', 3);
    for (const k of [-1, 1]) paper(g, oval(k * s * 0.72, s * (0.15 + w * k * 0.13), s * 0.34, s * 0.17, k * 0.7), '#754A30', 3);
    paper(g, oval(0, s * 0.35, s * 0.62, s * 0.88), '#8A5A3C', 5); g.fillStyle = '#9C6A49'; g.beginPath(); oval(0, s * 0.3, s * 0.3, s * 0.62)(g); g.fill();
    for (const k of [-1, 1]) paper(g, circ(k * s * 0.43, -s * 0.72, s * 0.17), '#6E452C', 2); paper(g, circ(0, -s * 0.45, s * 0.54), '#8A5A3C', 3);
    paper(g, rr(-s * 0.5, -s * 0.12, s, s * 0.24, s * 0.12), C.berry, 2); g.restore();
  }
  function shell(g, x, y, s, t) { const k = 0.55 + Math.abs(Math.cos(t * 3)) * 0.45; g.save(); g.translate(x, y); g.scale(k, 1); paper(g, (p) => { p.moveTo(0, s * 0.6); p.quadraticCurveTo(-s, s * 0.1, -s * 0.72, -s * 0.4); for (let i = 0; i < 4; i++) p.quadraticCurveTo(-s * 0.54 + i * s * 0.36, -s * 0.95, -s * 0.36 + i * s * 0.36, -s * 0.4); p.quadraticCurveTo(s, s * 0.1, 0, s * 0.6); }, '#FFD9A8', 3); g.strokeStyle = '#D98B62'; g.lineWidth = s * 0.09; g.beginPath(); for (const a of [-0.4, 0, 0.4]) { g.moveTo(0, s * 0.45); g.lineTo(a * s, -s * 0.4); } g.stroke(); g.restore(); }
  function thing(g, o, x, y, k, t) {                                         // k = pixels for one channel width
    if (o.k === 'log') { paper(g, rr(x - k * 0.48, y - k * 0.3, k * 0.96, k * 0.3, k * 0.13), C.earth, k * 0.05); g.fillStyle = '#C79A6D'; g.beginPath(); oval(x + k * 0.42, y - k * 0.15, k * 0.07, k * 0.14)(g); g.fill(); g.fillStyle = C.leafLight; g.beginPath(); leaf(x - k * 0.1, y - k * 0.28, k * 0.28, -0.9)(g); g.fill(); }
    if (o.k === 'rock') { paper(g, blob(x, y - k * 0.34, k * 0.46, o.s, 0.14, 8), C.stone, k * 0.05); g.fillStyle = '#B6BDB5'; g.beginPath(); blob(x - k * 0.1, y - k * 0.5, k * 0.2, o.s + 1, 0.2, 7)(g); g.fill(); g.fillStyle = C.leaf; g.beginPath(); oval(x + k * 0.14, y - k * 0.72, k * 0.22, k * 0.07)(g); g.fill(); }
    if (o.k === 'branch') { paper(g, rr(x - k * 0.5, y - k * 0.98, k, k * 0.17, k * 0.08), '#6E4B35', k * 0.05); g.fillStyle = C.leaf; g.beginPath(); for (let i = 0; i < 6; i++) leaf(x - k * 0.42 + i * k * 0.17, y - k * 0.86, k * 0.36, Math.PI / 2 + Math.sin(t * 2 + i) * 0.2, 0.3)(g); g.fill(); g.strokeStyle = '#6E4B35'; g.lineWidth = k * 0.05; g.beginPath(); for (const a of [-0.48, 0.48]) { g.moveTo(x + a * k, y - k * 0.9); g.lineTo(x + a * k, y); } g.stroke(); }
    if (o.k === 'shell') shell(g, x, y - k * (o.up ? 0.98 : 0.3), k * 0.2, t + o.z * 0.3);
    if (o.k === 'heart') { paper(g, circ(x, y - k * 0.34, k * 0.24), '#D8F1F8', 3); WP.text(g, '+1', x, y - k * 0.34, k * 0.24, C.riverDeep); }
  }
  function river(g, W, v, t, far, trees) {
    g.fillStyle = C.sky; g.fillRect(v.l, v.t, v.r - v.l, v.b - v.t); WP.paper(g, WP.star(W * 0.78, 130, 58, 0.78, 14, t * 0.1), C.sun, 4); WP.cloud(g, W * 0.24, 120, 52); WP.cloud(g, W * 0.95, 190, 34);
    WP.hills(g, v.l, v.r, HOR - 32, HOR + 60, '#9DCBA0', 18, 90); g.fillStyle = '#79B874'; g.fillRect(v.l, HOR, v.r - v.l, v.b - HOR);
    for (let i = 16; i > 0; i--) { const a = NEAR * 0.6 * Math.pow(1.22, i) , b = a * 1.22; const n = Math.floor(far / 3 + i); if (n % 2) continue; g.fillStyle = '#6DAE69'; const y1 = Math.max(HOR, py(b)), y2 = py(a); g.fillRect(v.l, y1, v.r - v.l, y2 - y1); }
    const z0 = 2.4; g.fillStyle = '#E9CF9B'; g.beginPath(); WP.poly([[px(-1.85, FAR * 2, W), HOR], [px(1.85, FAR * 2, W), HOR], [px(1.85, z0, W), py(z0)], [px(-1.85, z0, W), py(z0)]])(g); g.fill();
    g.fillStyle = C.river; g.beginPath(); WP.poly([[px(-1.6, FAR * 2, W), HOR], [px(1.6, FAR * 2, W), HOR], [px(1.6, z0, W), py(z0)], [px(-1.6, z0, W), py(z0)]])(g); g.fill();
    g.fillStyle = 'rgba(255,255,255,.3)'; for (let i = 0; i < 26; i++) { const z = 3 + ((((i * 1.77 - far) % FAR) + FAR) % FAR), lane = i % 3 === 0 ? -0.5 : i % 3 === 1 ? 0.5 : Math.sin(i * 7) * 1.3, k = 205 * (NEAR / z); g.beginPath(); rr(px(lane, z, W) - k * 0.14, py(z), k * 0.28, Math.max(1.5, k * 0.045), 6)(g); g.fill(); }
    for (const o of trees) { const z = o.z - far; if (z < 3 || z > FAR) continue; const x = px(o.x, z, W), y = py(z), k = 205 * (NEAR / z); if (o.kind) { paper(g, rr(x - k * 0.07, y - k * 0.7, k * 0.14, k * 0.7, 4), '#7A5438', k * 0.03); paper(g, blob(x, y - k * 1.05, k * 0.55, o.s, 0.12), o.kind === 1 ? C.leaf : '#5BA35B', k * 0.05); } else { g.strokeStyle = C.leafDark; g.lineWidth = k * 0.05; g.beginPath(); for (const a of [-0.12, 0, 0.12]) { g.moveTo(x + a * k, y); g.lineTo(x + a * k * 1.6, y - k * 0.65); } g.stroke(); g.fillStyle = '#7A5438'; g.beginPath(); for (const a of [-0.12, 0, 0.12]) rr(x + a * k * 1.6 - k * 0.04, y - k * 0.85, k * 0.08, k * 0.27, 9)(g); g.fill(); } }
  }
  const TREES = (r, from, to, out = []) => { for (let z = from; z < to; z += 2.6) out.push({ z, x: (r() < 0.5 ? -1 : 1) * (2.15 + r() * 1.5), kind: r.int(3), s: r.int(99) }); return out; };

  WP.register({
    id: 'river-dash', keys: 'left and right change channel, up leaps, down dives.',
    how: ['Swipe left or right to change channel.', 'Swipe up to leap over logs.', 'Swipe down to dive under branches.', 'Go around rocks and grab shells.'],
    view: () => ({ w: 720, h: 1180 }),
    art(g, w, h, t, hint) {
      const k = w > h * 1.6 ? h / 1000 : Math.max(w / 720, h / 1000), W = 720; g.save(); g.translate(w / 2 - 360 * k, h - 1180 * k); g.scale(k, k); const v = { l: 360 - w / 2 / k, r: 360 + w / 2 / k, t: 1180 - h / k, b: 1180 };
      const q = hint ? t % 4 : 0.7, far = t * 6; river(g, W, v, t, far, TREES(WP.rng(3), 0, 400)); const lx = q < 1 ? 0 : q < 3 ? lerp(0, 1, clamp((q - 1) * 4, 0, 1)) : lerp(1, 0, clamp((q - 3) * 4, 0, 1)), z = NEAR + Math.max(0, (2.2 - q)) * 6;
      thing(g, { k: 'shell', z: 1 }, px(1, 12, W), py(12), 205 * (NEAR / 12), t); if (z > 5.1) thing(g, { k: 'rock', s: 4 }, px(0, z, W), py(z), 205 * (NEAR / z), t); thing(g, { k: 'branch' }, px(-1, 9, W), py(9), 205 * (NEAR / 9), t); otter(g, px(lx, NEAR, W), py(NEAR) - 60, 74, t, false, (lx > 0 && lx < 1 ? 0.25 : 0));
      if (hint) WP.hand(g, 360 + lx * 170, 900, 100); g.restore();
    },
    create(api) {
      const r = WP.rng(Date.now() % 1e7), fx = new WP.Scraps(), v0 = [8, 10, 12][api.level - 1], vmax = [14, 18, 23][api.level - 1], goals = [[150, 350], [250, 600], [400, 900]][api.level - 1];
      let far = 0, lane = 0, x = 0, up = 0, vy = 0, dive = 0, hearts = 3, hurt = 0, shells = 0, items = [], trees = TREES(r, 0, 60), nextRow = 26, treeTo = 60, sx = 0, sy = 0, swiped = true, over = false;
      const dist = () => Math.floor(far); const speed = () => Math.min(vmax, v0 + far * 0.012);
      function addRow(z) {
        const free = r.int(3) - 1, easy = far < 60;
        for (const l of [-1, 0, 1]) { if (l === free) { const n = r.int(3); if (n) for (let i = 0; i < 4; i++) items.push({ k: 'shell', l, z: z + (i - 1.5) * 1.5 }); continue; }
          const p = r(); if (p < (easy ? 0.45 : 0.25)) continue; const k = p < 0.55 ? 'log' : p < 0.78 ? 'branch' : 'rock'; items.push({ k, l, z, s: r.int(99) }); if (k === 'log' && r() < 0.5) items.push({ k: 'shell', l, z, up: 1 }); }
        if (hearts < 3 && r() < 0.12) items.push({ k: 'heart', l: free, z: z + 5 });
      }
      const act = (k) => { if (over) return; if (k === 'l' && lane > -1) { lane--; api.sfx('tap'); } if (k === 'r' && lane < 1) { lane++; api.sfx('tap'); } if (k === 'u' && up <= 0.01) { vy = 5.4; dive = 0; api.sfx('jump'); } if (k === 'd') { if (up > 0) vy = -7; dive = 0.75; api.sfx('splash'); } };
      return {
        down(a, b) { sx = a; sy = b; swiped = false; }, move(a, b) { if (swiped) return; const dx = a - sx, dy = b - sy; if (Math.hypot(dx, dy) < 42) return; swiped = true; act(Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'l' : 'r') : dy < 0 ? 'u' : 'd'); sx = a; sy = b; },
        up(a) { if (!swiped) { if (a < 240) act('l'); else if (a > 480) act('r'); else act('u'); } swiped = true; }, cancel() { swiped = true; },
        key(k, on) { if (on) act({ ArrowLeft: 'l', a: 'l', ArrowRight: 'r', d: 'r', ArrowUp: 'u', w: 'u', Space: 'u', ArrowDown: 'd', s: 'd' }[k]); },
        update(dt) {
          fx.update(dt); if (over) return; const v = speed(); far += v * dt; x += (lane - x) * Math.min(1, dt * 14); hurt = Math.max(0, hurt - dt); dive = Math.max(0, dive - dt);
          if (up > 0 || vy > 0) { up += vy * dt; vy -= 13.5 * dt; if (up <= 0) { up = 0; vy = 0; api.sfx('splash'); fx.burst(px(x, NEAR, 720), 1000, ['#fff', '#D8F1F8'], 8, 200, 8); } }
          while (nextRow < far + FAR) { addRow(nextRow); nextRow += Math.max(9, speed() * 0.92); } if (treeTo < far + FAR + 10) { trees = TREES(r, treeTo, treeTo + 60, trees.filter((o) => o.z > far)); treeTo += 60; }
          for (const o of items) { const z = o.z - far - NEAR; if (o.hit || z > 0.35 || z < -0.75) continue; if (Math.abs(o.l - x) > 0.55) continue;
            const X = px(o.l, NEAR, 720); if (o.k === 'shell') { if (o.up ? up < 0.25 : up > 0.75) continue; o.hit = 1; shells++; api.sfx('pop', shells % 10); fx.burst(X, 900, ['#FFD9A8', C.sun], 4, 160, 7); continue; }
            if (o.k === 'heart') { o.hit = 1; hearts = Math.min(3, hearts + 1); api.sfx('good'); continue; }
            if ((o.k === 'log' && up > 0.22) || (o.k === 'branch' && dive > 0 && up < 0.2) || hurt > 0) continue;
            o.hit = 1; hearts--; hurt = 1.6; api.sfx('bump'); fx.burst(X, 900, ['#fff', C.stone, C.earthLight], 14, 300, 11);
            if (hearts <= 0) { over = true; const d = dist(), st = d >= goals[1] ? 3 : d >= goals[0] ? 2 : 1; api.finish({ stars: st, score: d, title: 'Splendid swim!', note: `You swam ${d} metres and found ${shells} shells.` }); return; } }
          items = items.filter((o) => o.z > far + 2.4 && !(o.hit && (o.k === 'shell' || o.k === 'heart'))); api.hud([['Metres', dist()], ['Shells', shells], ['Bubbles', '●'.repeat(hearts) + '○'.repeat(3 - hearts)]]);
        },
        draw(g) {
          const W = 720; river(g, W, api.view, api.t, far, trees); const list = items.map((o) => [o.z - far, o]).filter((q) => q[0] < FAR && q[0] > 2.4).sort((a, b) => b[0] - a[0]); let drawn = false;
          const me = () => { drawn = true; if (hurt > 0 && Math.floor(api.t * 12) % 2 && !over) return; const X = px(x, NEAR, W), Y = py(NEAR); g.fillStyle = 'rgba(20,70,90,.28)'; g.beginPath(); oval(X, Y - 12, 74 - up * 20, 24 - up * 6)(g); g.fill(); g.fillStyle = 'rgba(255,255,255,.55)'; if (up < 0.05) { g.beginPath(); oval(X - 58, Y + 6 + Math.sin(api.t * 12) * 4, 30, 8, -0.3)(g); oval(X + 58, Y + 6 - Math.sin(api.t * 12) * 4, 30, 8, 0.3)(g); g.fill(); } otter(g, X, Y - 62 - up * 230 + (dive > 0 ? 24 : 0), 72, api.t, dive > 0 && up < 0.2, (lane - x) * 0.45); };
          for (const [z, o] of list) { if (!drawn && z < NEAR - 0.1) me(); thing(g, o, px(o.l, z, W), py(z), 205 * (NEAR / z), api.t); } if (!drawn) me(); fx.draw(g);
        },
        debug: { act, get s() { return { far, lane, items, up, speed: speed(), hearts, over }; } },
      };
    },
  });
})();
