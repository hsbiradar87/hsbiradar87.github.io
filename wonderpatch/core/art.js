/* Cut-paper drawing kit shared by every game. Everything is drawn in code. */
(function () {
  const WP = (window.WP = window.WP || { games: {}, order: [] });
  WP.register = (def) => { WP.games[def.id] = def; WP.order.push(def.id); };

  const C = {
    leaf: '#3E8E5A', leafDark: '#2C6B45', leafLight: '#8CC58A', sky: '#BFE3F2', skyDeep: '#7FBFDC',
    marigold: '#F5A623', berry: '#C8375D', cream: '#FFF8E7', soil: '#33291F', earth: '#7A5438',
    earthLight: '#A97C55', plum: '#6B4A8C', river: '#3F9DB8', riverDeep: '#2C7C98', stone: '#9AA39B',
    sun: '#FFD25E', blush: '#F2A08C', white: '#FFFFFF',
  };

  const TAU = Math.PI * 2;
  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  const lerp = (a, b, t) => a + (b - a) * t;
  const ease = (t) => 1 - Math.pow(1 - clamp(t, 0, 1), 3);

  /* Small seeded random generator, so levels are the same on every device. */
  function rng(seed) {
    let a = (seed * 2654435761) >>> 0 || 1;
    const r = () => {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    r.int = (n) => Math.floor(r() * n);
    r.range = (lo, hi) => lo + r() * (hi - lo);
    r.pick = (arr) => arr[Math.floor(r() * arr.length)];
    r.shuffle = (arr) => {
      for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; }
      return arr;
    };
    return r;
  }

  function mix(a, b, t) {
    const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
    const x = p(a), y = p(b);
    return '#' + x.map((v, i) => Math.round(lerp(v, y[i], t)).toString(16).padStart(2, '0')).join('');
  }
  const dark = (c, t = 0.2) => mix(c, '#33291F', t);
  const light = (c, t = 0.3) => mix(c, '#FFF8E7', t);

  /* paper(): one sheet of cut paper. The path is drawn twice: a soft offset shadow, then the sheet. */
  function paper(g, path, fill, lift = 4) {
    if (g.clay) { g.fillStyle = fill; g.beginPath(); path(g); g.solid(g.subs, lift); return; }                       // clay.js throws real shadows
    if (lift > 0) {
      g.save(); g.translate(lift * 0.35, lift);
      g.fillStyle = 'rgba(51,41,31,.2)'; g.beginPath(); path(g); g.fill(); g.restore();
    }
    g.fillStyle = fill; g.beginPath(); path(g); g.fill();
  }
  const rr = (x, y, w, h, r) => (g) => g.roundRect(x, y, w, h, Math.min(r, w / 2, h / 2));
  const circ = (x, y, r) => (g) => { g.moveTo(x + r, y); g.arc(x, y, r, 0, TAU); };
  const oval = (x, y, rx, ry, a = 0) => (g) => { g.moveTo(x + rx * Math.cos(a), y + rx * Math.sin(a)); g.ellipse(x, y, rx, ry, a, 0, TAU); };
  const poly = (pts) => (g) => { pts.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.closePath(); };
  /* A hand-cut circle with uneven edges. */
  const blob = (x, y, r, seed = 1, wob = 0.08, n = 9) => (g) => {
    const R = rng(seed), p = [];
    for (let i = 0; i < n; i++) { const a = (i / n) * TAU, q = r * (1 + (R() - 0.5) * 2 * wob); p.push([x + Math.cos(a) * q, y + Math.sin(a) * q]); }
    const m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    let s = m(p[n - 1], p[0]); g.moveTo(s[0], s[1]);
    for (let i = 0; i < n; i++) { const e = m(p[i], p[(i + 1) % n]); g.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); }
    g.closePath();
  };
  const star = (x, y, r, inner = 0.5, n = 5, rot = -Math.PI / 2) => (g) => {
    for (let i = 0; i < n * 2; i++) { const a = rot + (i / (n * 2)) * TAU, q = i % 2 ? r * inner : r; g[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * q, y + Math.sin(a) * q); }
    g.closePath();
  };
  const leaf = (x, y, len, a, fat = 0.38) => (g) => {
    const c = Math.cos(a), s = Math.sin(a), q = (u, v) => [x + (u * c - v * s) * len, y + (u * s + v * c) * len];
    g.moveTo(x, y); const t = q(1, 0), a1 = q(0.4, fat), a2 = q(0.4, -fat);
    g.quadraticCurveTo(a1[0], a1[1], t[0], t[1]); g.quadraticCurveTo(a2[0], a2[1], x, y);
  };

  function text(g, s, x, y, size, color = C.soil, align = 'center', weight = 800) {
    g.font = `${weight} ${size}px Grandstander, "Trebuchet MS", sans-serif`;
    g.textAlign = align; g.textBaseline = 'middle'; g.fillStyle = color; g.fillText(s, x, y + size * 0.06);
  }

  /* Rolling layered hills, used as scenery behind several games. */
  function hills(g, l, r, base, bottom, color, amp, wave, off = 0) {
    g.fillStyle = color; g.beginPath(); g.moveTo(l, bottom);
    for (let x = l; x <= r + 24; x += 24) g.lineTo(x, base + Math.sin((x + off) / wave) * amp + Math.sin((x + off) / (wave * 0.43) + 2) * amp * 0.4);
    g.lineTo(r + 24, bottom); g.closePath(); g.fill();
  }
  function cloud(g, x, y, s, fill = '#FFFDF6') {
    if (g.clay) { g.puffs(x, y, s, fill); return; }
    paper(g, (p) => { circ(x - s * 0.55, y, s * 0.34)(p); circ(x, y - s * 0.16, s * 0.48)(p); circ(x + s * 0.55, y, s * 0.36)(p); p.roundRect(x - s * 0.85, y, s * 1.7, s * 0.34, s * 0.17); }, fill, 4);
  }
  function flower(g, x, y, r, color, n = 5, mid = C.sun, rot = 0) {
    if (g.clay) { g.bloom(x, y, r, color, n, mid, rot); return; }
    g.fillStyle = color; g.beginPath();
    for (let i = 0; i < n; i++) { const a = rot + (i / n) * TAU; oval(x + Math.cos(a) * r * 0.58, y + Math.sin(a) * r * 0.58, r * 0.46, r * 0.34, a)(g); }
    g.fill(); g.fillStyle = mid; g.beginPath(); circ(x, y, r * 0.3)(g); g.fill();
  }

  /* The animal cast. critter() draws a head; body() adds a simple standing body. */
  const CAST = {
    otter: { fur: '#75503A', face: '#F0DDBE', ear: 'tiny', whiskers: 1 },
    goat: { fur: '#F1E6D2', face: '#FFF8E7', ear: 'side', horns: '#A97C55' },
    hedgehog: { fur: '#E7C49A', face: '#F5DDBB', ear: 'tiny', spikes: '#6E4B35' },
    badger: { fur: '#FFF8E7', face: '#FFF8E7', ear: 'round', stripes: '#3B3430' },
    frog: { fur: '#6DAE55', face: '#A6D585', ear: 'eyes' },
    rabbit: { fur: '#D9BFA6', face: '#FFF4E4', ear: 'long' },
    mole: { fur: '#5D5468', face: '#8C8199', ear: 'none', nose: '#F08A93' },
    fox: { fur: '#DE7437', face: '#FFF1DC', ear: 'point' },
    duck: { fur: '#F6C544', face: '#F9D775', ear: 'none', bill: '#E8812B' },
    cat: { fur: '#8F98A8', face: '#E3E6EC', ear: 'point' },
    bear: { fur: '#9B6B45', face: '#E2BE93', ear: 'round' },
    owl: { fur: '#7B6BA8', face: '#D9CFF0', ear: 'point', beak: '#F5A623' },
  };
  function critter(g, kind, x, y, r, o = {}) {
    if (g.clay) { g.head(kind, x, y, r, o); return; }
    const k = CAST[kind], blink = o.blink || (o.t !== undefined && (o.t + r) % 3.4 < 0.12), mood = o.mood || 'happy';
    g.save(); g.translate(x, y); if (o.rot) g.rotate(o.rot); g.scale((o.flip ? -1 : 1) * (o.sx || 1), o.sy || 1);
    const F = (path, c) => { g.fillStyle = c; g.beginPath(); path(g); g.fill(); };
    if (k.spikes) F(star(0, -r * 0.08, r * 1.24, 0.8, 13), k.spikes);
    if (k.horns) { F(leaf(-r * 0.4, -r * 0.6, r * 0.85, -2.1, 0.22), k.horns); F(leaf(r * 0.4, -r * 0.6, r * 0.85, -1.04, 0.22), k.horns); }
    const inner = mix(k.fur, C.blush, 0.55);
    if (k.ear === 'tiny') for (const s of [-1, 1]) F(circ(s * r * 0.74, -r * 0.62, r * 0.24), dark(k.fur, 0.12));
    if (k.ear === 'round') for (const s of [-1, 1]) { F(circ(s * r * 0.7, -r * 0.7, r * 0.32), k.stripes || k.fur); F(circ(s * r * 0.7, -r * 0.7, r * 0.16), inner); }
    if (k.ear === 'long') for (const s of [-1, 1]) { F(oval(s * r * 0.36, -r * 1.25, r * 0.23, r * 0.68, s * 0.16), k.fur); F(oval(s * r * 0.36, -r * 1.22, r * 0.11, r * 0.48, s * 0.16), inner); }
    if (k.ear === 'point') for (const s of [-1, 1]) { F(poly([[s * r * 0.92, -r * 1.12], [s * r * 0.16, -r * 0.8], [s * r * 0.94, -r * 0.2]]), k.fur); F(poly([[s * r * 0.8, -r * 0.88], [s * r * 0.42, -r * 0.7], [s * r * 0.8, -r * 0.4]]), inner); }
    if (k.ear === 'side') for (const s of [-1, 1]) F(leaf(s * r * 0.7, -r * 0.25, r * 0.75, s > 0 ? 0.25 : Math.PI - 0.25, 0.34), dark(k.fur, 0.1));
    if (k.ear === 'eyes') for (const s of [-1, 1]) F(circ(s * r * 0.5, -r * 0.72, r * 0.36), k.fur);
    F(oval(0, 0, r, r * 0.92), k.fur);
    if (k.stripes) for (const s of [-1, 1]) F(oval(s * r * 0.42, -r * 0.22, r * 0.2, r * 0.66, s * -0.12), k.stripes);
    if (kind === 'fox' || kind === 'cat') { for (const s of [-1, 1]) F(oval(s * r * 0.45, r * 0.32, r * 0.46, r * 0.4), k.face); }
    else if (kind === 'owl') { for (const s of [-1, 1]) F(circ(s * r * 0.4, -r * 0.1, r * 0.42), k.face); }
    else if (!k.bill) F(oval(0, r * 0.34, r * 0.58, r * 0.44), k.face);
    const ey = k.ear === 'eyes' ? -r * 0.72 : -r * 0.1, ex = k.ear === 'eyes' ? r * 0.5 : r * 0.42;
    for (const s of [-1, 1]) {
      if (mood === 'sleep' || blink) { g.strokeStyle = k.stripes ? '#FFF8E7' : C.soil; g.lineWidth = r * 0.08; g.lineCap = 'round'; g.beginPath(); g.arc(s * ex, ey - r * 0.03, r * 0.13, 0.2, Math.PI - 0.2); g.stroke(); }
      else { if (k.stripes || k.ear === 'eyes') F(circ(s * ex, ey, r * 0.2), '#FFFDF6'); F(circ(s * ex + (o.look || 0) * r * 0.05, ey, r * 0.13), C.soil); F(circ(s * ex + r * 0.04, ey - r * 0.05, r * 0.045), '#fff'); }
      F(oval(s * r * 0.66, r * 0.24, r * 0.15, r * 0.1), 'rgba(226,104,92,.45)');
    }
    if (k.whiskers) { F(oval(0, -r * 0.62, r * 0.34, r * 0.16), '#8E664C'); g.strokeStyle = '#F0DDBE'; g.lineWidth = r * 0.05; g.lineCap = 'round'; g.beginPath(); for (const s of [-1, 1]) for (const d of [-0.1, 0.06, 0.22]) { g.moveTo(s * r * 0.6, r * (0.3 + d * 0.5)); g.lineTo(s * r * 1.16, r * (0.24 + d)); } g.stroke(); }
    if (k.bill) F(oval(0, r * 0.28, r * 0.42, r * 0.2), k.bill);
    else if (k.beak) F(poly([[-r * 0.13, r * 0.06], [r * 0.13, r * 0.06], [0, r * 0.34]]), k.beak);
    else if (k.ear !== 'eyes') F(oval(0, r * 0.14, r * 0.15, r * 0.1), k.nose || C.soil);
    if (!k.beak) {
      g.strokeStyle = C.soil; g.lineWidth = r * 0.07; g.lineCap = 'round'; g.beginPath();
      if (mood === 'wow') { g.fillStyle = '#8C2F3F'; oval(0, r * 0.46, r * 0.14, r * 0.17)(g); g.fill(); }
      else if (mood === 'oops') { g.arc(0, r * 0.62, r * 0.18, Math.PI * 1.15, Math.PI * 1.85); g.stroke(); }
      else { const w = k.ear === 'eyes' ? 0.42 : 0.2; g.arc(0, r * (k.bill ? 0.42 : 0.28), r * w, 0.25, Math.PI - 0.25); g.stroke(); }
    }
    g.restore();
  }

  function snail(g, x, y, r, shell, flip, t = 0) {
    g.save(); g.translate(x, y); if (flip) g.scale(-1, 1);
    g.fillStyle = '#F0C99B'; g.beginPath(); g.roundRect(-r * 1.1, r * 0.35, r * 2.2, r * 0.45, r * 0.22); g.roundRect(r * 0.65, -r * 0.5, r * 0.42, r * 1.2, r * 0.2); g.fill();
    g.strokeStyle = '#F0C99B'; g.lineWidth = r * 0.1; g.lineCap = 'round'; g.beginPath(); g.moveTo(r * 0.76, -r * 0.4); g.lineTo(r * (0.66 + Math.sin(t * 3) * 0.04), -r * 0.85); g.moveTo(r * 0.96, -r * 0.4); g.lineTo(r * 1.12, -r * 0.85); g.stroke();
    g.fillStyle = C.soil; g.beginPath(); circ(r * 0.66, -r * 0.88, r * 0.1)(g); circ(r * 1.12, -r * 0.88, r * 0.1)(g); g.fill();
    paper(g, circ(-r * 0.2, -r * 0.1, r * 0.78), shell, 2);
    g.strokeStyle = dark(shell, 0.35); g.lineWidth = r * 0.12; g.beginPath();
    for (let a = 0; a < 11; a += 0.25) { const q = r * 0.055 * a; g[a ? 'lineTo' : 'moveTo'](-r * 0.2 + Math.cos(a) * q, -r * 0.1 + Math.sin(a) * q); }
    g.stroke(); g.restore();
  }

  /* A pointing paper hand, used in the how-to pictures. */
  function hand(g, x, y, s) { g.save(); g.translate(x, y); g.rotate(-0.35); paper(g, (p) => { p.roundRect(-s * 0.17, -s * 0.1, s * 0.34, s * 1.1, s * 0.17); p.roundRect(-s * 0.2, s * 0.62, s * 0.95, s * 0.85, s * 0.3); p.roundRect(-s * 0.52, s * 0.72, s * 0.5, s * 0.32, s * 0.16); }, C.cream, 4); g.restore(); }

  /* Scraps of paper that fly off when something good happens. */
  class Scraps {
    constructor() { this.p = []; }
    burst(x, y, colors, n = 12, power = 260, size = 9) {
      if (WP.reduced) n = Math.ceil(n / 4);
      for (let i = 0; i < n && this.p.length < 260; i++) {
        const a = Math.random() * TAU, s = power * (0.35 + Math.random() * 0.65);
        this.p.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - power * 0.35, a, w: (Math.random() - 0.5) * 12, z: size * (0.6 + Math.random() * 0.7), c: colors[i % colors.length], life: 0.6 + Math.random() * 0.5, t: 0 });
      }
    }
    float(x, y, s, color = C.soil, size = 34) { this.p.push({ x, y, vx: 0, vy: -70, s, c: color, z: size, life: 0.95, t: 0, a: 0, w: 0 }); }
    update(dt) { for (const q of this.p) { q.t += dt; q.x += q.vx * dt; q.y += q.vy * dt; if (!q.s) q.vy += 620 * dt; q.a += q.w * dt; } this.p = this.p.filter((q) => q.t < q.life); }
    draw(g) {
      for (const q of this.p) {
        const k = 1 - q.t / q.life; g.globalAlpha = Math.min(1, k * 2.2);
        if (q.s) { g.lineWidth = q.z * 0.22; g.strokeStyle = C.cream; g.lineJoin = 'round'; g.font = `800 ${q.z}px Grandstander, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.strokeText(q.s, q.x, q.y + q.z * 0.06); text(g, q.s, q.x, q.y, q.z, q.c); }
        else { g.save(); g.translate(q.x, q.y); g.rotate(q.a); g.fillStyle = q.c; g.fillRect(-q.z / 2, -q.z / 3, q.z, q.z * 0.66); g.restore(); }
      }
      g.globalAlpha = 1;
    }
  }

  Object.assign(WP, { C, TAU, clamp, lerp, ease, rng, mix, dark, light, paper, rr, circ, oval, poly, blob, star, leaf, text, hills, cloud, flower, critter, snail, hand, CAST, Scraps });
})();
