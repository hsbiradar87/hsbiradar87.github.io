/* What the running games share in 3D: a stage that puts the engine's picture on the game canvas, a runner with poses, and things to pick up. */
(function () {
  'use strict';
  const WP = window.WP, G = WP.gl3, { fr, at, pt, rx, ry, rz, M, ID, SOIL } = G, { sin, cos, abs, max, PI } = Math, { clamp, lerp } = WP;

  /* ready() gives the engine, or null when the device cannot draw in 3D and the flat picture should be used. build runs once for each game. */
  function stage(api, V, build) {
    let E = G.engine();
    return {
      ready() { if (!E) return null; if (E.lost) { E = G.engine(); if (!E) return null; } if (E.owner !== api) { E.clear(); E.crowd([]); E.land(V.land); E.bake(() => {}); build(E); E.owner = api; } return E; },
      show(g, cam, o) { const v = api.view, w = v.r - v.l, h = v.b - v.t, m = g.getTransform(); E.pace(); E.frame(cam, w * m.a, h * m.d, V, { few: 1, up: 0, dim: 0, ...o }); g.drawImage(E.cv, v.l, v.t, w, h); },
      /* A place in the world as game canvas units. */
      spot(p) { const q = E && E.vp ? E.spot(p) : null, v = api.view; return q && [lerp(v.l, v.r, q[0]), lerp(v.t, v.b, q[1])]; },
    };
  }
  /* A burst of glowing bits. */
  const burst = (E, p, t, cols, n = 14, pw = 3, z = 0.12) => { for (let i = 0; i < (WP.reduced ? n / 3 : n * (E.q > 1 ? 2 : 1)); i++) { const a = Math.random() * 6.3, k = pw * (0.4 + Math.random() * 0.8); E.spark(p, [cos(a) * k, Math.random() * pw * 1.1, sin(a) * k], t, 0.5 + Math.random() * 0.6, z, cols[i % cols.length], 0, 1, 5, 1.6, 1); } };
  /* Day and night colours blended into one venue object, in place. */
  const blend = (V, a, b, k) => { const mix = (x, y) => (typeof x === 'string' ? WP.mix(x, y, k) : typeof x === 'number' ? lerp(x, y, k) : Array.isArray(x) ? x.map((q, i) => mix(q, y[i])) : x && typeof x === 'object' ? Object.fromEntries(Object.keys(x).map((n) => [n, mix(x[n], y[n])])) : k < 0.5 ? x : y); for (const n in a) V[n] = n === 'look' ? Object.assign(V.look || {}, mix(a[n], b[n])) : mix(a[n], b[n]); };

  /* Four times of day that every garden game walks through. */
  const look = (o) => ({ sun: 3.1, sky: 1.2, env: 1.15, fill: 0.36, fog: 1, low: 0.6, exp: 0.86, bloom: 0.09, lens: 0.08, rays: 0.45, cloudSun: 3.4, mist: 0.012, mistLow: 0, mistY: 6, mistC: '#E3EEDC', band: '#7FB05A', bandI: 0.9, motes: 170, mote: '#FFF6DC', ...o });
  const SKIES = [
    { look: look({}), sky: ['#2F9BE4', '#93D8F4', '#FFF3D4'], disc: '#FFF6D0', sun: [-0.5, 0.78, -0.4], sunAt: [-0.32, 0.5, 0.8], sunC: [0.9, 0.82, 0.66], amb: [0.5, 0.57, 0.62], gnd: [0.4, 0.42, 0.28], fog: '#CFE8D8', fogD: 0.0052, grass: ['#62AF42', '#7FC652'], out: '#C9A878', pitch: '#C6A06E', cloud: 0.5, night: false },
    { look: look({ sun: 3.2, sky: 1.05, fill: 0.44, bloom: 0.12, lens: 0.2, rays: 0.6, cloudSun: 2.6, mistC: '#F4C69A', band: '#C98A56', mote: '#FFDF9A', exp: 0.88 }), sky: ['#4B77CC', '#F2A27E', '#FFD79A'], disc: '#FFE9A8', sun: [0.62, 0.5, -0.36], sunAt: [0.22, 0.16, 1], sunC: [1.08, 0.76, 0.5], amb: [0.54, 0.46, 0.56], gnd: [0.44, 0.34, 0.24], fog: '#F3C49A', fogD: 0.0056, grass: ['#6FA840', '#8DBE50'], out: '#C99C6C', pitch: '#C2935F', cloud: 0.48, night: false },
    { look: look({ sun: 2.0, sky: 0.95, env: 1.1, fill: 0.52, fog: 0.62, bloom: 0.2, lens: 0.3, rays: 0.3, cloudSun: 0.2, mistC: '#6C74AC', band: '#6C78C0', bandI: 0.6, motes: 220, mote: '#FFE27A', exp: 1.0 }), sky: ['#0A1240', '#26357C', '#6A5AA4'], disc: '#FFF6DA', sun: [-0.4, 0.8, -0.36], sunAt: [0.3, 0.42, 0.85], sunC: [0.52, 0.62, 0.9], amb: [0.36, 0.42, 0.7], gnd: [0.22, 0.26, 0.36], fog: '#3A4583', fogD: 0.0058, grass: ['#3E9058', '#4FA866'], out: '#8D7A78', pitch: '#8F7A72', cloud: 0.26, night: true },
    { look: look({ sun: 2.9, sky: 1.15, fill: 0.42, bloom: 0.11, lens: 0.16, rays: 0.6, cloudSun: 2.8, mist: 0.03, mistC: '#F9DCDD', band: '#C08E9A', mote: '#FFF0E0', exp: 0.88 }), sky: ['#5E8CDA', '#F4AFC0', '#FFE6D0'], disc: '#FFF0D8', sun: [-0.62, 0.56, -0.4], sunAt: [-0.26, 0.2, 1], sunC: [1.0, 0.76, 0.68], amb: [0.55, 0.52, 0.62], gnd: [0.4, 0.38, 0.34], fog: '#F3D0D2', fogD: 0.0062, grass: ['#66AC4A', '#86C45C'], out: '#CBA583', pitch: '#C49C76', cloud: 0.52, night: false },
  ];
  /* Give a venue the sky for a distance: the next time of day comes in over the last fifth of each stretch. */
  const skies = (V, every, more = {}) => { let lit = -1, own; blend(V, SKIES[0], SKIES[0], 0); Object.assign(V, more); return (E, z) => { const n = Math.floor(z / every), k = Math.round(clamp((z / every - n - 0.8) / 0.2, 0, 1) * 12), id = n * 20 + k; if (id === lit && own === E.V) return; blend(V, SKIES[n % 4], SKIES[(n + 1) % 4], k / 12); V.look.kind = [1, 1, 2, 1][(n + (k > 6)) % 4]; Object.assign(V, more); if (E.V === V) E.relight(V); own = V; lit = id; }; };

  /* F: where the feet are, facing along z. o: k, shirt, trim, pants, cap, t, ph (steps), act, size, bag. */
  function runner(E, F, o) {
    const q = o.ph || 0, t = o.t, k = o.size || 0.86, w = sin(q), c = cos(q); let p, D = F; E.zoom = [k, F[9], F[10], F[11]];
    if (o.act === 'air') p = { hip: [0, 0.72, 0], lean: 0.12, hp: -0.15, fl: [-0.13, 0.42, 0.3], fr: [0.13, 0.12, -0.42], hl: [-0.62, 1.42 + sin(t * 20) * 0.05, 0.12], hr2: [0.62, 1.42 + cos(t * 20) * 0.05, 0.12], pole: [0.7, 0, 0] };
    else if (o.act === 'slide') p = { hip: [0, 0.2, -0.1], lean: -0.95, hp: 0.75, fl: [-0.14, 0.08, 0.62], fr: [0.14, 0.2, 0.5], hl: [-0.42, 0.12, -0.45], hr2: [0.42, 0.42, -0.1], pole: [0.6, 0.2, -0.4] };
    else if (o.act === 'hang') p = { hip: [0, 0.62, 0], lean: 0.28, hp: -0.35, fl: [-0.14, 0.12 + sin(t * 5) * 0.06, -0.38], fr: [0.14, 0.12 + cos(t * 5) * 0.06, -0.3], hl: [-0.34, 1.98, 0.2], hr2: [0.34, 1.98, 0.2], pole: [0.8, 0, 0] };
    else if (o.act === 'swim') { D = rx(at(F, 0, 0, 0), 1.32); p = { hip: [0, 0.0, 0], roll: w * 0.1, hp: -1.05, fl: [-0.17, -0.62, -0.1 + w * 0.2], fr: [0.17, -0.62, -0.1 - w * 0.2], hl: [-0.5, 0.75 + c * 0.4, 0.05 + max(0, w) * -0.4], hr2: [0.5, 0.75 - c * 0.4, 0.05 + max(0, -w) * -0.4], pole: [0.8, 0.1, -0.3] }; }
    else if (o.act === 'leap') { D = rx(at(F, 0, 0.1, 0), 0.75); p = { hip: [0, 0.35, 0], hp: -0.5, fl: [-0.16, -0.2, -0.15], fr: [0.16, -0.2, -0.05], hl: [-0.42, 1.35, 0.1], hr2: [0.42, 1.35, 0.1], pole: [0.8, 0.1, -0.3] }; }
    else { const b = abs(w) * 0.09; p = { hip: [0, 0.6 + b, 0], ty: w * 0.16, hy: 0, roll: c * 0.05, lean: 0.24, hp: -0.12, fl: [-0.12, max(0, c) * 0.3, w * 0.5], fr: [0.12, max(0, -c) * 0.3, -w * 0.5], hl: [-0.36, 0.95 + max(0, -w) * 0.26, -w * 0.46 + 0.12], hr2: [0.36, 0.95 + max(0, w) * 0.26, w * 0.46 + 0.12] }; }
    const T = G.puppet(E, D, o, p); if (o.bag) o.bag(E, T); E.zoom = null; return T;
  }
  const satchel = (c1, c2) => (E, T) => { E.hi = true; E.add('B', T, 0, 0.26, -0.33, 0.46, 0.5, 0.26, c1, M.leather); E.add('B', T, 0, 0.38, -0.36, 0.49, 0.26, 0.27, c2, M.leather + 0.1); E.add('B', T, 0, 0.27, -0.505, 0.1, 0.09, 0.03, '#E8B84A', M.metal + 0.5); for (const s of [-1, 1]) E.add('B', rx(at(T, s * 0.17, 0.42, 0.02), 0), 0, 0, 0, 0.07, 0.4, 0.5, c1, M.leather); E.hi = false; };

  /* Things to pick up, floating and turning. */
  const spin = (x, y, z, t) => fr(x, y + sin(t * 2.6 + z) * 0.06, z, t * 2.4 + z * 0.3), glow = (E, x, y, z, r, c, a = 0.35) => E.bit([x, y, z], r, c, a, { add: 1 });
  function letter(E, x, y, z, t) { const F = rx(spin(x, y, z, t), -0.15); E.add('K', F, 0, 0, 0, 0.62, 0.42, 0.06, '#FFF6E2', 0.35); for (const s of [-1, 1]) { const q = s * 0.036; for (const e of [-1, 1]) E.rod(pt(F, [e * 0.3, 0.2, q]), pt(F, [0, -0.03, q]), 0.018, '#E8506A', 0.4); E.add('S', F, 0, -0.03, q, 0.075, 0.075, 0.025, '#D8304E', 0.75); } glow(E, x, y, z, 0.62, '#FFD98A', 0.22); }
  function coin(E, x, y, z, t) { const F = rx(spin(x, y, z, t), PI / 2); E.hi = true; E.add('Y', F, 0, 0, 0, 0.27, 0.07, 0.27, '#FFB81E', 0.85); E.hi = false; E.add('Y', F, 0, 0, 0, 0.19, 0.095, 0.19, '#FFDC6A', 0.8); glow(E, x, y, z, 0.55, '#FFC94A', 0.2); }
  function shell(E, x, y, z, t) { const F = spin(x, y, z, t); for (let i = -2; i < 3; i++) E.add('S', rz(at(F, 0, -0.16, 0), i * 0.36), 0, 0.2, 0, 0.075, 0.24 - abs(i) * 0.02, 0.09, i & 1 ? '#FF9E8A' : '#FFD9B0', 0.8); E.add('S', F, 0, -0.17, 0, 0.13, 0.07, 0.09, '#FFB59A', 0.8); glow(E, x, y, z, 0.6, '#FFC9A0', 0.24); }
  /* A see-through bubble is a ring of light around the prize inside it. */
  const bubble = (E, x, y, z, c, t) => { E.bit([x, y, z], 0.78 + sin(t * 4) * 0.04, c, 0.9, { k: 3, add: 1 }); glow(E, x, y, z, 1.1, c, 0.35); };
  function wing(E, F, s, c1, c2, t) { for (const q of [-1, 1]) { const Q = rz(at(F, 0, 0, 0), q * 0.32 + sin(t * 3) * 0.05); E.add('W', at(Q, 0, 0, 0), 0, 0, 0, q * s, s * 1.4, s * 1.1, q > 0 ? c1 : c2, M.cloth + 0.3); } E.rod(pt(F, [0, 0.02, s * 0.6]), pt(F, [0, 0.02, -s * 0.5]), 0.035, '#7A5438', M.wood); for (let i = 1; i < 6; i++) E.add('L', F, sin(t * 6 - i) * 0.12 * i, -0.05 * i, -s * 0.5 - i * 0.3, 0.09, 0.05, 0.12, i & 1 ? c1 : '#FFC93C', M.cloth); }
  const horseshoe = (E, F, s) => { let a = null; for (let i = 0; i <= 8; i++) { const w = PI + (i / 8) * PI, b = pt(F, [cos(w) * 0.3 * s, sin(w) * 0.3 * s, 0]); if (a) E.rod(a, b, 0.1 * s, '#E4483B', 0.8); a = b; } for (const q of [-1, 1]) { E.rod(pt(F, [q * 0.3 * s, 0, 0]), pt(F, [q * 0.3 * s, 0.2 * s, 0]), 0.1 * s, '#E4483B', 0.8); E.rod(pt(F, [q * 0.3 * s, 0.2 * s, 0]), pt(F, [q * 0.3 * s, 0.36 * s, 0]), 0.102 * s, '#E9EEF2', M.metal + 0.5); } };

  /* Garden plants as tall as houses, because these runners are tiny. */
  function flower(E, x, z, h, kind, c, seed) {
    const q = WP.rng(seed), b = (q() - 0.5) * 0.9, top = [x + b, h, z + (q() - 0.5) * 0.7]; let a = [x, 0, z]; for (let i = 1; i <= 4; i++) { const u = i / 4, p = [lerp(x, top[0], u * u), h * u, lerp(z, top[2], u * u)]; E.rod(a, p, 0.1 - u * 0.02, '#4C9A44', M.leaf); a = p; }
    for (let i = 0; i < 4; i++) { const y = h * (0.12 + i * 0.15), F = rx(fr(x + b * (y / h) ** 2, y, z, i * 2.3 + seed), -0.55); E.add('S', F, 0, 0, 0.62, 0.24, 0.035, 0.66, i & 1 ? '#4FA548' : '#5FB552', M.leaf); }
    const H = rx(fr(...top, (x > 0 ? -1 : 1) * 1.9 + q() * 0.6), 0.75);
    if (kind === 'tulip') for (let i = 0; i < 6; i++) { const F = ry(fr(...top), i * 1.047); E.add('S', rx(F, 0.16), 0, 0.42, 0.24, 0.3, 0.56, 0.13, i & 1 ? c : WP.light(c, 0.15), M.cloth + 0.3); }
    else if (kind === 'bell') for (let i = 0; i < 5; i++) { const F = fr(x + b * 0.6 + sin(i * 2.4) * 0.35, h * (0.55 + i * 0.1), z + cos(i * 2.4) * 0.35); E.add('H', F, 0, 0, 0, 0.28, 0.42, 0.28, c, M.cloth + 0.3); E.add('L', F, 0, -0.02, 0, 0.07, 0.09, 0.07, '#FFE08A', M.lantern + 1.15); }
    else { const n = kind === 'sun' ? 14 : 9, r = kind === 'sun' ? 0.95 : 0.7; for (let i = 0; i < n; i++) { const F = ry(H, (i / n) * 2 * PI); E.add('S', rx(F, -0.2), 0, 0.03, r * 0.72, r * (kind === 'sun' ? 0.17 : 0.24), 0.045, r * 0.48, i & 1 ? c : WP.light(c, 0.12), M.cloth + 0.2); } E.add('S', H, 0, 0.05, 0, r * 0.4, 0.17, r * 0.4, kind === 'sun' ? '#6B4425' : '#FFC93C', M.leaf); }
  }
  function mushroom(E, x, z, h, c) { const F = fr(x, 0, z, x); E.add('T', F, 0, h * 0.35, 0, h * 0.2, h * 0.75, h * 0.2, '#FFF3DC', M.leather); E.add('S', F, 0, h * 0.62, 0, h * 0.3, h * 0.05, h * 0.3, '#F2DDBE', M.leather); E.add('H', F, 0, h * 0.62, 0, h * 0.56, h * 0.42, h * 0.56, c, M.leather + 0.45); for (let i = 0; i < 9; i++) { const a = i * 2.4, u = 0.25 + (i % 3) * 0.24, y = Math.sqrt(1 - u * u); E.add('S', F, cos(a) * u * h * 0.56, h * (0.62 + y * 0.42), sin(a) * u * h * 0.56, h * 0.075, h * 0.03, h * 0.075, '#FFFDF6', M.leather); } }
  function pot(E, x, z, s, c, leaf, seed) { const F = fr(x, 0, z, seed), up = [F[0], 0, F[2], 0, -1, 0, F[6], 0, F[8], x, 0.75 * s, z]; E.hi = true; E.add('T', up, 0, 0, 0, 0.8 * s, 1.5 * s, 0.8 * s, c, M.wall); E.add('Y', F, 0, 1.45 * s, 0, 0.92 * s, 0.34 * s, 0.92 * s, WP.light(c, 0.12), M.wall); E.hi = false; for (let i = 0; i < 6; i++) { const a = i * 1.05; E.add('F', F, cos(a) * 0.5 * s * (i ? 1 : 0), (2 + (i % 2) * 0.35) * s, sin(a) * 0.5 * s * (i ? 1 : 0), 0.6 * s, 0.6 * s, 0.6 * s, leaf, M.leaf); } for (let i = 0; i < 9; i++) { const a = i * 2.4; E.add('S', F, cos(a) * 0.85 * s, (1.9 + (i % 4) * 0.28) * s, sin(a) * 0.85 * s, 0.17 * s, 0.17 * s, 0.17 * s, ['#E8506A', '#FFC93C', '#FFFDF6'][(i + seed) % 3], M.cloth); } }
  WP.run3 = { stage, skies, SKIES, burst, blend, runner, satchel, letter, coin, shell, bubble, wing, horseshoe, flower, mushroom, pot, glow, spin };
})();
