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

  /* The 3D picture. One channel is 2.1 metres wide, the water lies a little under the banks, and the game itself runs the same without it. */
  const CH = 2.1, WATER = -0.28, LONG = 36;
  function banks(E, n) {
    const { fr, at, pt, rx, rz, M, ID, tree, shrub, palm } = WP.gl3, R = WP.run3, q = WP.rng(n * 17 + 3);
    for (const s of [-1, 1]) {
      for (let i = 0; i < 46; i++) { const e = 0.12 + q() * q() * 0.6, x = s * (3.75 + q() * 0.95); E.add('L', fr(x, -0.12, q() * LONG, q() * 6), 0, 0, 0, e * 1.2, e * 0.75, e, ['#A9A79C', '#8F918A', '#C4BBA6', '#7E8682'][i % 4], M.stone); }
      for (let i = 0; i < 11; i++) { const z = q() * LONG, x = s * (3.7 + q() * 0.8); for (let j = 0; j < 7; j++) { const a = q() * 6.3, d = q() * 0.35, h = 1.1 + q() * 1.2, X = x + Math.cos(a) * d, Z = z + Math.sin(a) * d, l = (q() - 0.5) * 0.5; E.rod([X, -0.3, Z], [X + l, h, Z + l * 0.4], 0.028, j & 1 ? '#5E9E48' : '#76B254', M.leaf); if (j % 3 === 0) E.add('S', ID, X + l, h + 0.1, Z + l * 0.4, 0.07, 0.22, 0.07, '#7A4B2C', M.cloth); } }
      for (let i = 0; i < 7; i++) { const x = s * (2.95 + q() * 0.55), z = q() * LONG; for (let j = 0; j < 3; j++) { const X = x + (q() - 0.5) * 0.9, Z = z + (q() - 0.5) * 1.4, r = 0.24 + q() * 0.16; E.add('Y', ID, X, WATER + 0.035, Z, r, 0.025, r, ['#4F9E4A', '#66B356', '#3F8C46'][j], M.leaf); if (!j) { const c = i & 1 ? '#FF9CC0' : '#FFF6FA'; for (let k = 0; k < 8; k++) E.add('S', rx(fr(X, WATER + 0.06, Z, k * 0.785), -0.55), 0, 0.02, 0.13, 0.06, 0.03, 0.13, c, M.cloth + 0.3); E.add('L', ID, X, WATER + 0.13, Z, 0.055, 0.06, 0.055, '#FFD24A', M.lantern + 1.2); } } }
      for (let i = 0; i < 6; i++) { const z = i * 6 + q() * 4; if (q() < 0.5) R.flower(E, s * (5.4 + q() * 1.5), z, 1 + q() * 0.9, ['daisy', 'bell', 'tulip'][i % 3], ['#E8506A', '#FFFDF6', '#9A78E0', '#FFB43D'][(q() * 4) | 0], n * 50 + i * 2 + (s > 0)); else shrub(E, s * (6 + q() * 1.5), z, 0.8 + q() * 0.5, ['#4B9A42', '#5BAA4A', '#3F8A48'][i % 3], n * 13 + i + (s > 0) * 7); }
      for (let i = 0; i < 5; i++) { const z = i * 7.2 + q() * 3, x = s * (8.6 + q() * 3.5); if ((i + n) % 3 === 1) palm(E, x - s * 1.6, z, 1.05 + q() * 0.3, n * 9 + i + (s > 0) * 4 + 1, 1); else tree(E, x, z, 0.95 + q() * 0.45, ['#4F9B45', '#5FAE4B', '#3F8F4A'][i % 3], ['#6FBC55', '#F3B24A', '#F0A9B8'][(i + n) % 3], n * 21 + i + (s > 0) * 9); }
      for (let i = 0; i < 4; i++) tree(E, s * (17 + q() * 9), i * 9 + q() * 5, 1.5 + q() * 0.6, '#468F45', '#5FAE50', n * 33 + i + (s > 0) * 5);
    }
    if (n === 0) { const s = -1, F = fr(s * 6.2, 0, 21, 0.25), w = '#B5793F'; for (const a of [-1.3, 1.3]) for (const b of [-1.1, 1.1]) E.rod(pt(F, [a, -0.6, b]), pt(F, [a, 1.1, b]), 0.1, '#7A5438', M.wood); E.add('K', F, 0, 1.1, 0, 3.4, 0.16, 2.9, w, M.wood); E.add('K', F, -0.2, 2.1, 0, 2.3, 1.9, 2.1, '#F6E3BF', M.wall); E.add('R', F, -0.2, 3.55, 0, 3.1, 1.15, 2.8, '#D9573C', M.tile); E.add('K', F, 0.97, 1.95, 0, 0.05, 1.4, 0.7, '#3F8FA8', M.wood); E.add('K', F, -0.2, 2.2, -1.07, 0.8, 0.7, 0.05, '#FFE2A0', M.lantern + 1.1); for (let i = 0; i < 3; i++) E.add('S', F, 1.5, 2.6 - i * 0.02, -1 + i, 0.16, 0.2, 0.16, ['#FF7A5C', '#FFD24A', '#FF9CC0'][i], M.lantern + 1.3); E.rod(pt(F, [1.5, 2.85, -1.2]), pt(F, [1.5, 2.85, 1.2]), 0.02, '#5A4636'); for (const b of [-1.2, 1.2]) E.rod(pt(F, [1.5, 1.1, b]), pt(F, [1.5, 2.9, b]), 0.05, '#7A5438', M.wood); }
    if (n === 1) { let a = null; const y = (u) => 3.5 + Math.sin(u * Math.PI) * 1.5; for (let i = 0; i <= 26; i++) { const u = i / 26, x = -6.6 + u * 13.2, F = rz(fr(x, y(u), 20), Math.cos(u * Math.PI) * 0.34); E.add('K', F, 0, 0, 0, 0.44, 0.12, 2, i & 1 ? '#C8874C' : '#B5763F', M.wood); for (const s of [-1, 1]) { const p = pt(F, [0, 0.95, s * 0.95]); if (a) E.rod([a[0], a[1], 20 + s * 0.95], p, 0.055, '#E4483B', M.wood); if (i % 3 === 0) E.rod(pt(F, [0, 0, s * 0.95]), p, 0.05, '#E4483B', M.wood); if (s > 0) a = p; } if (i % 6 === 3) { E.rod(pt(F, [0, 0, -0.95]), pt(F, [0, -0.45, -0.95]), 0.015, '#5A4636'); E.add('S', F, 0, -0.75, -0.95, 0.24, 0.3, 0.24, ['#FFB347', '#FF7A5C', '#FFE08A'][(i / 6) | 0] || '#FFB347', M.lantern + 1.35); } } for (const s of [-1, 1]) for (const z of [19.1, 20.9]) E.rod([s * 6.4, -0.4, z], [s * 6.2, 3.9, z], 0.2, '#8A5C38', M.wood, 'T'); }
    if (n === 2) for (const [x, z, k] of [[3.3, 9, 1], [3.05, 10.3, 0.55], [3.4, 11.1, 0.55], [-3.2, 27, 1]]) { const F = fr(x, WATER, z, x > 0 ? -0.6 : 0.5), c = k === 1 ? '#FFFDF6' : '#FFD84A'; E.add('S', F, 0, 0.1 * k, 0, 0.24 * k, 0.2 * k, 0.36 * k, c, M.cloth); E.add('S', rx(at(F, 0, 0.2 * k, -0.32 * k), 0.6), 0, 0, 0, 0.1 * k, 0.05 * k, 0.16 * k, c, M.cloth); E.rod(pt(F, [0, 0.14 * k, 0.2 * k]), pt(F, [0, 0.46 * k, 0.3 * k]), 0.085 * k, c, M.cloth); E.add('S', F, 0, 0.52 * k, 0.33 * k, 0.15 * k, 0.15 * k, 0.16 * k, c, M.cloth); E.add('S', F, 0, 0.49 * k, 0.51 * k, 0.07 * k, 0.03 * k, 0.1 * k, '#FF9A2E', 0.5); for (const s of [-1, 1]) E.add('S', F, s * 0.1 * k, 0.57 * k, 0.43 * k, 0.026 * k, 0.03 * k, 0.026 * k, '#2B2118', 0.9); }
  }
  function float(E, o, t, near) {
    const { fr, at, pt, rx, rz, M, ID } = WP.gl3, R = WP.run3, x = o.l * CH, z = o.z, bob = Math.sin(t * 1.7 + z) * 0.04, foam = (r, a) => { E.bit([x, WATER + 0.06, z], r * (1 + Math.sin(t * 3 + z) * 0.05), '#FFFFFF', a, { flat: 1, k: 3 }); }; E.hi = near;
    if (o.k === 'log') { const F = rz(fr(x, WATER + 0.12 + bob, z, 0.08 * ((o.s % 3) - 1)), Math.PI / 2 + bob); E.add('Y', F, 0, 0, 0, 0.3, 1.9, 0.3, '#8A5A36', M.wood); for (const s of [-1, 1]) { E.add('Y', F, 0, s * 0.955, 0, 0.27, 0.02, 0.27, '#E3B983', M.wood); E.add('Y', F, 0, s * 0.965, 0, 0.13, 0.02, 0.13, '#C08C56', M.wood); E.add('Y', F, 0, s * 0.72, 0, 0.312, 0.12, 0.312, '#6E452A', M.wood); } E.rod(pt(F, [0.1, 0.3, -0.05]), pt(F, [0.5, 0.42, -0.15]), 0.07, '#7A4E2E', M.wood); for (let i = 0; i < 5; i++) E.add('S', F, 0.26, -0.5 + i * 0.13, Math.sin(i * 5) * 0.08, 0.06, 0.13, 0.13, '#5FA94A', M.leaf); for (let i = 0; i < 2; i++) E.add('V', rx(fr(pt(F, [0.5, 0.42, -0.15])[0], pt(F, [0.5, 0.42, -0.15])[1], z - 0.15, i * 2), -0.5), 0, 0, 0.1, 0.16, 0.1, 0.24, '#6FBC55', M.leaf); foam(1.05, 0.2); }
    if (o.k === 'rock') { const F = fr(x, WATER, z, o.s); E.add('S', F, 0, 0.22, 0, 0.72, 0.66, 0.66, '#8F9691', M.stone); E.add('S', F, 0.36, 0.12, -0.22, 0.42, 0.42, 0.42, '#A3A9A0', M.stone); E.add('S', F, -0.4, 0.1, 0.12, 0.42, 0.36, 0.46, '#7F8984', M.stone); E.add('S', F, 0.05, 0.66, 0.02, 0.44, 0.22, 0.4, '#62A74A', M.leaf); for (let i = 0; i < 5; i++) E.add('L', F, Math.cos(i * 1.3) * 0.36, 0.66, Math.sin(i * 1.3) * 0.3, 0.12, 0.09, 0.12, '#76BC58', M.leaf); foam(1.05, 0.55); foam(1.3, 0.25); }
    if (o.k === 'branch') { const y = 0.95; for (const s of [-1, 1]) { E.rod([x + s * 0.98, WATER - 0.2, z], [x + s * 0.96, y + 0.12, z], 0.085, '#7A5030', M.wood); E.add('S', ID, x + s * 0.96, y + 0.16, z, 0.14, 0.14, 0.14, '#6B4428', M.wood); } let a = [x - 1, y, z]; for (let i = 1; i <= 5; i++) { const b = [x - 1 + i * 0.4, y + Math.sin(i * 2) * 0.06, z]; E.rod(a, b, 0.11, '#7A5030', M.wood); a = b; } for (let i = 0; i < 13; i++) { const X = x - 0.86 + i * 0.143, w = Math.sin(t * 2 + i) * 0.12; for (let j = 0; j < 3; j++) E.add('V', rx(fr(X + w * j * 0.12, y - 0.1 - j * 0.24, z - 0.06, i * 1.9 + w), 1.25), 0, 0, 0.1, 0.17, 0.1, 0.3, ['#4F9E45', '#6DB852', '#3F8C42'][(i + j) % 3], M.leaf); if (i % 4 === 1) E.add('L', ID, X, y - 0.02, z - 0.13, 0.08, 0.08, 0.06, '#FF9CC0', M.cloth + 0.2); } foam(0.5, 0.12); }
    if (o.k === 'shell') R.shell(E, x, o.up ? 1.15 : 0.22, z, t); if (o.k === 'heart') { const Y = 0.55 + bob * 2, F = fr(x, Y, z, Math.sin(t * 2) * 0.5); R.bubble(E, x, Y, z, '#9FE4FF', t); for (const s of [-1, 1]) E.add('S', rz(at(F, s * 0.12, 0.08, 0), s * 0.6), 0, -0.05, 0, 0.15, 0.24, 0.12, '#F0405E', 0.85); } E.hi = false;
  }
  function stream(api) {
    const V = { land: { r: 120, rise: 180, h: 104, f: 0.0085, sharp: 0.5, far: 0.5, snow: 74, c: ['#5FA552', '#9A9F98'] }, floor: 'lane', bed: 5.1, bank: 3.75, swell: 0.4, mow: 0 }, R = WP.run3, day = R.skies(V, 330, { water: '#1FA3C4', pitch: '#E6CB98', out: '#DDBD8A' }); let tiles = [], last = 0, y = WATER, wasUp = 0; const pops = [];
    const D = R.stage(api, V, (E) => { tiles = [0, 1, 2].map((n) => E.tile(() => banks(E, n))); });
    return {
      on: () => !!D.ready(), pop: (...a) => { if (pops.length < 12) pops.push(a); },
      draw(g, s, t) {
        const E = D.ready(), { fr, rx, rz, pt, M } = WP.gl3, z = s.far + NEAR, x = s.x * CH, dt = clamp(t - last, 0, 0.05), turn = (s.lane - s.x) * 0.5, wet = s.up < 0.02; last = t; day(E, s.far); y += ((s.dive > 0 && wet ? WATER - 0.36 : WATER + 0.02) - y) * Math.min(1, dt * 11); const h = (wet ? y + Math.sin(t * 3) * 0.03 : WATER) + s.up * 2.25;
        for (const o of s.items) { const d = o.z - z; if (d > FAR + 12 || d < -5 || (o.hit && (o.k === 'shell' || o.k === 'heart'))) continue; float(E, o, t, d < 22); }
        if (!(s.hurt > 0 && Math.floor(t * 12) % 2 && !s.over)) R.runner(E, rz(fr(x, h, z - 0.7, turn), -turn * 0.7), { k: 'otter', shirt: '#E8506A', trim: '#FFF6E2', pants: '#2F6FB0', t, ph: t * 9, act: wet ? 'swim' : 'leap', size: 1.12, trail: 1 });
        if (wet && dt > 0 && !WP.reduced) { for (let i = 0; i < 4; i++) { const u = (t * 1.3 + i / 4) % 1; E.bit([x - s.x * 0, WATER + 0.05, z - 0.5 - u * 2.6], 0.5 + u * 1.1, '#FFFFFF', (1 - u) * 0.17, { flat: 1, k: 3 }); } if (Math.random() < dt * 40) { const q = Math.random() < 0.5 ? -1 : 1; E.spark([x + q * 0.42, WATER + 0.1, z + 0.1], [q * (0.6 + Math.random()), 1.4 + Math.random(), -1], t, 0.45, 0.045, '#F2FBFF', 0, 0, 6, 0.5, 1); } if (s.dive > 0) E.spark([x + (Math.random() - 0.5) * 0.5, WATER + 0.02, z + 0.4], [0, 0.35, 0], t, 0.5, 0.13, '#DFF6FF', 0, 0, 0, 1, 1); }
        if (!wet !== wasUp) { wasUp = !wet; R.burst(E, [x, WATER + 0.1, z], t, ['#FFFFFF', '#CDEFFB', '#9FDCF2'], 22, 2.6, 0.13); } for (const [a, b, c, k] of pops.splice(0)) R.burst(E, [a, b, c], t, k === 'shell' ? ['#FFD9B0', '#FFE27A'] : k === 'heart' ? ['#FF8FA6', '#FFFFFF'] : ['#FFFFFF', '#BFE9F7', '#C79A6D'], k === 'shell' ? 6 : 20, k === 'shell' ? 2 : 3.6);
        const v = api.view, as = (v.r - v.l) / (v.b - v.t), wide = as > 1, th = clamp(0.44 / as, 0.52, 0.8), cx = x * 0.62, sets = []; for (let i = Math.floor((z - 12) / LONG); i * LONG < z + 130; i++) sets.push({ set: tiles[((i % 3) + 3) % 3], off: [0, 0, i * LONG] });
        D.show(g, { p: [cx, 2.75 + s.up * 0.5, z - 5.3], l: [cx, wide ? 0.95 : 0.55, z + 4.4], fov: 2 * Math.atan(th), focus: [cx, 0.6, z + 9], box: 15, roll: -turn * 0.05 }, { t, sets, far: 135, org: [0, 0, z] });
      },
    };
  }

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
      const D = stream(api); const dist = () => Math.floor(far); const speed = () => Math.min(vmax, v0 + far * 0.012);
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
          if (up > 0 || vy > 0) { up += vy * dt; vy -= 13.5 * dt; if (up <= 0) { up = 0; vy = 0; api.sfx('splash'); if (!D.on()) fx.burst(px(x, NEAR, 720), 1000, ['#fff', '#D8F1F8'], 8, 200, 8); } }
          while (nextRow < far + FAR) { addRow(nextRow); nextRow += Math.max(9, speed() * 0.92); } if (treeTo < far + FAR + 10) { trees = TREES(r, treeTo, treeTo + 60, trees.filter((o) => o.z > far)); treeTo += 60; }
          for (const o of items) { const z = o.z - far - NEAR; if (o.hit || z > 0.35 || z < -0.75) continue; if (Math.abs(o.l - x) > 0.55) continue;
            const X = px(o.l, NEAR, 720); if (o.k === 'shell') { if (o.up ? up < 0.25 : up > 0.75) continue; o.hit = 1; shells++; api.sfx('pop', shells % 10); if (D.on()) D.pop(o.l * CH, o.up ? 1.1 : 0.2, o.z, 'shell'); else fx.burst(X, 900, ['#FFD9A8', C.sun], 4, 160, 7); continue; }
            if (o.k === 'heart') { o.hit = 1; hearts = Math.min(3, hearts + 1); api.sfx('good'); D.pop(o.l * CH, 0.5, o.z, 'heart'); continue; }
            if ((o.k === 'log' && up > 0.22) || (o.k === 'branch' && dive > 0 && up < 0.2) || hurt > 0) continue;
            o.hit = 1; hearts--; hurt = 1.6; api.sfx('bump'); if (D.on()) D.pop(o.l * CH, 0.3, o.z, o.k); else fx.burst(X, 900, ['#fff', C.stone, C.earthLight], 14, 300, 11);
            if (hearts <= 0) { over = true; const d = dist(), st = d >= goals[1] ? 3 : d >= goals[0] ? 2 : 1; api.finish({ stars: st, score: d, title: 'Splendid swim!', note: `You swam ${d} metres and found ${shells} shells.` }); return; } }
          items = items.filter((o) => o.z > far + 2.4 && !(o.hit && (o.k === 'shell' || o.k === 'heart'))); api.hud([['Metres', dist()], ['Shells', shells], ['Bubbles', '●'.repeat(hearts) + '○'.repeat(3 - hearts)]]);
        },
        draw(g) {
          if (D.on()) { D.draw(g, { far, lane, x, up, dive, hurt, items, over }, api.t); return; }
          const W = 720; river(g, W, api.view, api.t, far, trees); const list = items.map((o) => [o.z - far, o]).filter((q) => q[0] < FAR && q[0] > 2.4).sort((a, b) => b[0] - a[0]); let drawn = false;
          const me = () => { drawn = true; if (hurt > 0 && Math.floor(api.t * 12) % 2 && !over) return; const X = px(x, NEAR, W), Y = py(NEAR); g.fillStyle = 'rgba(20,70,90,.28)'; g.beginPath(); oval(X, Y - 12, 74 - up * 20, 24 - up * 6)(g); g.fill(); g.fillStyle = 'rgba(255,255,255,.55)'; if (up < 0.05) { g.beginPath(); oval(X - 58, Y + 6 + Math.sin(api.t * 12) * 4, 30, 8, -0.3)(g); oval(X + 58, Y + 6 - Math.sin(api.t * 12) * 4, 30, 8, 0.3)(g); g.fill(); } otter(g, X, Y - 62 - up * 230 + (dive > 0 ? 24 : 0), 72, api.t, dive > 0 && up < 0.2, (lane - x) * 0.45); };
          for (const [z, o] of list) { if (!drawn && z < NEAR - 0.1) me(); thing(g, o, px(o.l, z, W), py(z), 205 * (NEAR / z), api.t); } if (!drawn) me(); fx.draw(g);
        },
        debug: { act, get s() { return { far, lane, items, up, speed: speed(), hearts, over }; } },
      };
    },
  });
})();
