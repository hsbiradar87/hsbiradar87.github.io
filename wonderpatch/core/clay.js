/* Turns the flat cut-paper pictures of a game into solid pieces. A game keeps drawing with ordinary canvas calls; this file records them and builds the same
   picture from thick cut-outs, rounded balls and tubes that stack on each other, for the 3D engine to light. Words are printed on top, so they stay sharp.
   The camera looks straight at the picture through a shifted lens, so everything stays where the game expects a finger to find it. */
(function () {
  'use strict';
  const WP = window.WP, { clamp, lerp } = WP, G = WP.gl3, { M } = G, { sin, cos, abs, min, max, hypot, floor, ceil, sqrt, round, PI } = Math, TAU = PI * 2;

  /* ---------- Colours and materials ---------- */
  const colors = new Map();
  function color(s) {
    if (s && s.stops) { const n = s.stops.length || 1, o = [0, 0, 0, 0]; for (const q of s.stops) { const c = color(q[1]); for (let i = 0; i < 4; i++) o[i] += c[i] / n; } return o; }
    let c = colors.get(s); if (c) return c; const t = String(s); if (t[0] === '#') { const h = t.length < 6 ? [...t.slice(1, 4)].map((q) => q + q).join('') : t.slice(1, 7); c = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)); c.push(1); } else if (t.startsWith('rgb')) { c = t.match(/[\d.]+/g).map(Number); if (c.length < 4) c.push(1); } else c = t === 'white' ? [255, 255, 255, 1] : [0, 0, 0, t === 'transparent' ? 0 : 1];
    if (colors.size > 3000) colors.clear(); colors.set(s, c); return c;
  }
  const hex = (c) => '#' + ((1 << 24) + (round(c[0]) << 16) + (round(c[1]) << 8) + round(c[2])).toString(16).slice(1), lum = (c) => (c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11) / 255;
  function stuff(c, size, set) {
    const h = hex(c); if (set.mats && set.mats[h.toUpperCase()] !== undefined) return set.mats[h.toUpperCase()]; const hi = max(c[0], c[1], c[2]), lo = min(c[0], c[1], c[2]), s = hi ? (hi - lo) / hi : 0; if (size < 20) return M.paint + 0.35;
    if (c[0] === hi && c[1] >= c[2] && s > 0.28 && s < 0.78 && hi < 205 && c[1] > c[0] * 0.5) return M.wood; if (s < 0.13 && hi > 70 && hi < 200) return M.stone; if (c[1] === hi && s > 0.25 && size > 120) return M.leaf; return M.paint + (size > 160 ? 0.12 : 0.28);
  }

  /* ---------- Cut-outs ---------- */
  /* Cuts a flat outline into triangles by clipping its corners one at a time. */
  function ears(p) {
    const n = p.length, V = Array.from({ length: n }, (_, i) => i), out = [], X = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); let guard = n * n;
    while (V.length > 3 && guard-- > 0) { let cut = false; for (let i = 0; i < V.length; i++) { const l = V.length, a = p[V[(i + l - 1) % l]], b = p[V[i]], c = p[V[(i + 1) % l]]; if (X(a, b, c) <= 0) continue; let ok = true; for (const j of V) { const q = p[j]; if (q === a || q === b || q === c) continue; if (X(a, b, q) > 0 && X(b, c, q) > 0 && X(c, a, q) > 0) { ok = false; break; } } if (!ok) continue; out.push(V[(i + l - 1) % l], V[i], V[(i + 1) % l]); V.splice(i, 1); cut = true; break; } if (!cut) V.splice(0, 1); }
    if (V.length === 3) out.push(...V); return out;
  }
  /* A thick piece with rounded edges, one unit deep. The edge is the size of the rounding, in the units of the outline. */
  function cutout(pts, edge) {
    let area = 0; const q = []; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = q[q.length - 1]; if (!b || hypot(a[0] - b[0], a[1] - b[1]) > 0.25) q.push(a); } while (q.length > 2 && hypot(q[0][0] - q[q.length - 1][0], q[0][1] - q[q.length - 1][1]) < 0.25) q.pop(); if (q.length < 3) return null;
    for (let i = 0; i < q.length; i++) { const a = q[i], b = q[(i + 1) % q.length]; area += a[0] * b[1] - b[0] * a[1]; } if (abs(area) < 1) return null; if (area < 0) q.reverse(); const n = q.length, p = [], N = [], ix = [];
    const nrm = q.map((b, i) => { const a = q[(i + n - 1) % n], c = q[(i + 1) % n], u = [b[1] - a[1], a[0] - b[0]], v = [c[1] - b[1], b[0] - c[0]], lu = hypot(...u) || 1, lv = hypot(...v) || 1, m = [u[0] / lu + v[0] / lv, u[1] / lu + v[1] / lv], l = hypot(...m) || 1, k = min(2, 2 / max(0.4, l)); return [m[0] / l, m[1] / l, k]; });
    const ring = (inset, z, up) => { const at = p.length / 3; q.forEach((b, i) => { const e = nrm[i]; p.push(b[0] - e[0] * inset * e[2], b[1] - e[1] * inset * e[2], z); const k = sqrt(1 - up * up); N.push(e[0] * k, e[1] * k, up); }); return at; };
    const R = [ring(0, 0, 0), ring(0, 0.5, 0), ring(edge * 0.29, 0.85, 0.7), ring(edge, 1, 0.96)]; for (let r = 0; r < 3; r++) for (let i = 0; i < n; i++) { const a = R[r] + i, b = R[r] + ((i + 1) % n), c = R[r + 1] + i, d = R[r + 1] + ((i + 1) % n); ix.push(a, b, d, a, d, c); }
    const top = ring(edge, 1, 1), T = ears(q); for (const i of T) ix.push(top + i); return p.length / 3 < 65000 ? { p, n: N, ix } : null;
  }

  const area2 = (p) => { let a = 0; for (let i = 0; i < p.length; i++) { const q = p[i], r = p[(i + 1) % p.length]; a += q[0] * r[1] - r[0] * q[1]; } return a; };
  const bulges = (p) => { const s = area2(p) < 0 ? -1 : 1, n = p.length; for (let i = 0; i < n; i++) { const a = p[i], b = p[(i + 1) % n], c = p[(i + 2) % n]; if (((b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0])) * s < -0.5) return false; } return true; };
  /* Is a box wholly inside an outline without dents? */
  function inside(p, x0, y0, x1, y1) { const s = area2(p) < 0 ? -1 : 1; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const a = p[j], u = (p[i][0] - a[0]) * s, v = (p[i][1] - a[1]) * s; if (u * ((u > 0 ? y0 : y1) - a[1]) - v * ((v > 0 ? x1 : x0) - a[0]) < -0.01) return false; } return true; }
  /* Points around a circle, worked out once for each count. */
  const rings = []; const around = (n) => rings[n] || (rings[n] = Array.from({ length: n + 1 }, (_, i) => [cos((i / n) * TAU), sin((i / n) * TAU)]));
  /* The part of an outline that lies inside another one, which must have no dents. */
  function within(p, box) {
    const s = area2(box) < 0 ? -1 : 1; for (let i = 0; i < box.length && p.length; i++) { const a = box[i], b = box[(i + 1) % box.length], side = (q) => ((b[0] - a[0]) * (q[1] - a[1]) - (b[1] - a[1]) * (q[0] - a[0])) * s, o = []; for (let j = 0; j < p.length; j++) { const u = p[j], v = p[(j + 1) % p.length], su = side(u), sv = side(v); if (su >= 0) o.push(u); if ((su > 0 && sv < 0) || (su < 0 && sv > 0)) { const t = su / (su - sv); o.push([lerp(u[0], v[0], t), lerp(u[1], v[1], t)]); } } p = o; } return p;
  }

  /* ---------- A canvas that remembers ---------- */
  class Clay {
    constructor(set, E, real) { this.clay = this; this.set = set; this.E = E; this.real = real; this.keys = new Map(); this.age = 0; this.stack = []; this.reset(); }
    reset() { this.m = [1, 0, 0, 1, 0, 0]; this.fillStyle = this.strokeStyle = '#000000'; this.lineWidth = 1; this.globalAlpha = 1; this.font = ''; this.textAlign = 'left'; this.textBaseline = 'alphabetic'; this.lineCap = 'butt'; this.lineJoin = 'miter'; this.lineDashOffset = 0; this.dash = []; this.box = null; this.cut = null; this.stack.length = 0; this.subs = []; this.words = []; this.veil = []; this.base = null; this.sum = 7; this.globalCompositeOperation = 'source-over'; this.imageSmoothingEnabled = true; }
    begin(v, k, table) {
      this.reset(); this.age++; this.v = v; this.k = k; this.table = table; const w = v.r - v.l, h = v.b - v.t; this.cell = max(w, h) / 170; this.gw = ceil(w / this.cell) + 1; this.gh = ceil(h / this.cell) + 1; const n = this.gw * this.gh; if (!this.hi || this.hi.length !== n) { this.hi = new Float32Array(n); this.co = new Array(n); } this.hi.fill(0); this.co.fill(null);
      this.up = table ? [0, 0, 1] : [0, 1, 0]; this.out = table ? [0, 1, 0] : [0, 0, -1]; this.cx = (v.l + v.r) / 2; this.cy = (v.t + v.b) / 2; this.ox = this.set.lift3 || 0;
    }
    mix(n) { this.sum = (Math.imul(this.sum, 31) + (n * 64 | 0)) | 0; }
    /* A place on the picture, h above it, in the world. */
    P(x, y, h) { const k = this.k, a = (x - this.cx) * k, b = (this.cy - y) * k, c = h * k; return this.table ? [a, c, b] : [a, b + this.ox, -c]; }
    save() { this.stack.push([this.m.slice(), this.fillStyle, this.strokeStyle, this.lineWidth, this.globalAlpha, this.font, this.textAlign, this.textBaseline, this.box, this.dash, this.globalCompositeOperation, this.lineCap, this.cut]); }
    restore() { const s = this.stack.pop(); if (s) [this.m, this.fillStyle, this.strokeStyle, this.lineWidth, this.globalAlpha, this.font, this.textAlign, this.textBaseline, this.box, this.dash, this.globalCompositeOperation, this.lineCap, this.cut] = s; }
    transform(a, b, c, d, e, f) { const m = this.m; this.m = [m[0] * a + m[2] * b, m[1] * a + m[3] * b, m[0] * c + m[2] * d, m[1] * c + m[3] * d, m[0] * e + m[2] * f + m[4], m[1] * e + m[3] * f + m[5]]; }
    translate(x, y) { this.transform(1, 0, 0, 1, x, y); } scale(x, y) { this.transform(x, 0, 0, y, 0, 0); } rotate(a) { const c = cos(a), s = sin(a); this.transform(c, s, -s, c, 0, 0); }
    X(x, y) { const m = this.m; return [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]]; }
    size() { const m = this.m; return sqrt(abs(m[0] * m[3] - m[1] * m[2])) || 1e-3; }

    beginPath() { this.subs = []; }
    last() { const s = this.subs[this.subs.length - 1]; if (s && s.p && !s.shut) return s; const n = { p: s && s.p && s.shut ? [s.p[0]] : [] }; this.subs.push(n); return n; }
    moveTo(x, y) { const s = this.subs[this.subs.length - 1]; if (s && s.p && s.p.length < 2 && !s.shut) s.p = [[x, y]]; else this.subs.push({ p: [[x, y]] }); }
    lineTo(x, y) { this.last().p.push([x, y]); } closePath() { const s = this.subs[this.subs.length - 1]; if (s) s.shut = 1; }
    quadraticCurveTo(a, b, x, y) { const p = this.last().p, o = p[p.length - 1] || [a, b], z = (hypot(a - o[0], b - o[1]) + hypot(x - a, y - b)) * this.size(), n = clamp(ceil(z / 14), 3, 10); for (let i = 1; i <= n; i++) { const t = i / n, u = 1 - t; p.push([u * u * o[0] + 2 * u * t * a + t * t * x, u * u * o[1] + 2 * u * t * b + t * t * y]); } }
    bezierCurveTo(a, b, c, d, x, y) { const p = this.last().p, o = p[p.length - 1]; for (let i = 1; i <= 10; i++) { const t = i / 10, u = 1 - t; p.push([u * u * u * o[0] + 3 * u * u * t * a + 3 * u * t * t * c + t * t * t * x, u * u * u * o[1] + 3 * u * u * t * b + 3 * u * t * t * d + t * t * t * y]); } }
    arc(x, y, r, a, b, back) { this.ellipse(x, y, r, r, 0, a, b, back); }
    ellipse(x, y, rx, ry, rot, a, b, back) {
      rx = max(0, rx); ry = max(0, ry); let d = b - a; if (abs(d) >= TAU - 1e-3) { const s = this.subs[this.subs.length - 1]; if (s && s.p && s.p.length < 2) this.subs.pop(); this.subs.push({ e: [x, y, rx, ry, rot] }); return; }
      if (back) { while (d > 0) d -= TAU; } else while (d < 0) d += TAU; const p = this.last().p, n = clamp(ceil((abs(d) / TAU) * clamp(max(rx, ry) * this.size() * 0.4, 10, 80)), 2, 80), c = cos(rot), s = sin(rot); for (let i = 0; i <= n; i++) { const w = a + (d * i) / n, u = cos(w) * rx, v = sin(w) * ry; p.push([x + u * c - v * s, y + u * s + v * c]); }
    }
    rect(x, y, w, h) { this.subs.push({ r: [x, y, w, h, 0] }); } roundRect(x, y, w, h, r) { this.subs.push({ r: [x, y, w, h, typeof r === 'number' ? r : (r && r[0]) || 0] }); }
    static outline(s, z = 1) {
      if (s.p) return s.p; if (s.e) { const [x, y, a, b, w] = s.e, c = cos(w), q = sin(w); const n = clamp(round(max(a, b) * z * 0.22), 20, 56); const R = around(n), o = new Array(n); for (let i = 0; i < n; i++) { const u = R[i][0] * a, v = R[i][1] * b; o[i] = [x + u * c - v * q, y + u * q + v * c]; } return o; }
      let [x, y, w, h, r] = s.r; if (w < 0) { x += w; w = -w; } if (h < 0) { y += h; h = -h; } r = min(r, w / 2, h / 2); if (r < 0.6) return [[x, y], [x + w, y], [x + w, y + h], [x, y + h]]; const o = [], n = r > 14 ? 6 : 4, R = around(n * 4); for (let e = 0; e < 4; e++) { const cx = e === 0 || e === 3 ? x + w - r : x + r, cy = e < 2 ? y + h - r : y + r; for (let i = 0; i <= n; i++) { const q = R[e * n + i]; o.push([cx + q[0] * r, cy + q[1] * r]); } } return o;
    }

    /* The heights and colours of what lies on the picture so far. */
    over(x0, y0, x1, y1, f) {
      const c = this.cell, v = this.v, X = this.gw - 1, Y = this.gh - 1; let a = ceil((x0 - v.l) / c - 0.5), d = floor((x1 - v.l) / c - 0.5), b = ceil((y0 - v.t) / c - 0.5), e = floor((y1 - v.t) / c - 0.5); if (a > d) a = d = floor(((x0 + x1) / 2 - v.l) / c); if (b > e) b = e = floor(((y0 + y1) / 2 - v.t) / c);
      a = clamp(a, 0, X); d = clamp(d, 0, X); b = clamp(b, 0, Y); e = clamp(e, 0, Y); for (let j = b; j <= e; j++) for (let i = a; i <= d; i++) f(j * this.gw + i, v.l + (i + 0.5) * c, v.t + (j + 0.5) * c); }
    top(x0, y0, x1, y1) { let h = 0; const H = this.hi; this.over(x0, y0, x1, y1, (i) => { if (H[i] > h) h = H[i]; }); return h; }
    under(x, y) { let c = null; this.over(x, y, x, y, (i) => { c = this.co[i]; }); return c; }
    clipped(x, y) { const b = this.box; return !!b && (x < b[0] || y < b[1] || x > b[2] || y > b[3]); }
    clip() { let b = [1e9, 1e9, -1e9, -1e9]; const l = this.subs.filter((q) => !q.p || q.p.length > 2); if (l.length === 1) { const p = Clay.outline(l[0]).map((q) => this.X(q[0], q[1])); this.cut = [...(this.cut || []), { p, round: bulges(p) }]; } for (const s of l) for (const q of Clay.outline(s)) { const [x, y] = this.X(...q); b = [min(b[0], x), min(b[1], y), max(b[2], x), max(b[3], y)]; } this.box = this.box ? [max(b[0], this.box[0]), max(b[1], this.box[1]), min(b[2], this.box[2]), min(b[3], this.box[3])] : b; }

    /* Filled with a hole: the outside and the hole become one outline, joined by a thin cut. */
    fill(rule) {
      if (rule !== 'evenodd' || this.subs.length !== 2) { this.solid(this.subs, 0); return; } let [a, b] = this.subs.map((s) => Clay.outline(s, this.size()).slice()); if (area2(a) * area2(b) > 0) b.reverse(); let at = [0, 0], d = 1e9; a.forEach((p, i) => b.forEach((q, j) => { const l = hypot(p[0] - q[0], p[1] - q[1]); if (l < d) { d = l; at = [i, j]; } })); const [i, j] = at;
      this.solid([{ p: [...a.slice(0, i + 1), ...b.slice(j), ...b.slice(0, j + 1), ...a.slice(i)], hole: 1 }], 0);
    }
    solid(subs, lift) {
      let c = color(this.fillStyle), a = c[3] * this.globalAlpha; if (a < 0.05) return; const v = this.v, area = (v.r - v.l) * (v.b - v.t), jobs = [];
      for (const s of subs) {
        if (this.fillStyle.radial) { const q = this.fillStyle.at, [x, y] = this.X(q[0], q[1]), n = this.fillStyle.stops[0]; if (!this.clipped(x, y)) this.glow(x, y, q[2] * this.size(), n ? color(n[1]) : c); continue; } const pts = Clay.outline(s, this.size()); if (pts.length < 3) continue; let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const q of pts) { const [x, y] = this.X(q[0], q[1]); if (x < x0) x0 = x; if (y < y0) y0 = y; if (x > x1) x1 = x; if (y > y1) y1 = y; }
        if (x1 < v.l || y1 < v.t || x0 > v.r || y0 > v.b || x1 - x0 < 0.6 || y1 - y0 < 0.6 || this.clipped((x0 + x1) / 2, (y0 + y1) / 2)) continue; if (this.cut && this.cut.some((q) => !q.round || !inside(q.p, x0, y0, x1, y1))) {
          let p = pts.map((q) => this.X(q[0], q[1])); for (const q of this.cut) p = q.round ? within(p, q.p) : bulges(p) ? within(q.p, p) : p; if (p.length < 3) continue; x0 = y0 = 1e9; x1 = y1 = -1e9; for (const [x, y] of p) { x0 = min(x0, x); y0 = min(y0, y); x1 = max(x1, x); y1 = max(y1, y); } if (x1 - x0 < 1 || y1 - y0 < 1) continue; jobs.push([{ p, raw: 1 }, p, x0, y0, x1, y1]); continue;
        }
        jobs.push([s, pts, x0, y0, x1, y1]);
      }
      const m = this.m; for (const [s, pts, x0, y0, x1, y1] of jobs) {
        let film = false;
        this.m = s.raw ? [1, 0, 0, 1, 0, 0] : m; if (this.set.skip && this.set.skip.includes(hex(c).toUpperCase()) && (x1 - x0) * (y1 - y0) > area * 0.03) continue;
        const w = x1 - x0, h = y1 - y0, full = (min(x1, v.r) - max(x0, v.l)) * (min(y1, v.b) - max(y0, v.t)); if (a < 0.96 && !s.hole) { if (lum(c) < 0.3 && a < 0.55) { if (full > area * 0.5) { this.veil.push([x0, y0, w, h, hex(c), a]); this.mix(a * 60); continue; } if (s.e && h < w * 0.6) continue; film = true; } if (full > area * 0.6) { this.veil.push([x0, y0, w, h, hex(c), a]); this.mix(a * 60); continue; } }
        if (full > area * 0.92 && (s.r || (pts.length === 4 && abs(area2(pts)) * this.size() * this.size() > w * h * 1.9))) { this.ground(c); continue; } this.piece(s, pts, x0, y0, x1, y1, a < 0.96 ? this.blend(c, a, (x0 + x1) / 2, (y0 + y1) / 2) : c, lift, film);
      } this.m = m;
    }
    blend(c, a, x, y) { const u = this.under(x, y) || this.base || [255, 255, 255]; return [lerp(u[0], c[0], a), lerp(u[1], c[1], a), lerp(u[2], c[2], a), 1]; }
    ground(c) { this.E.wipe(); this.words = []; this.veil = []; this.base = c; this.co.fill(null); this.hi.fill(0); this.mix(c[0]); this.mix(c[1]); this.mix(c[2]); }
    floor() { const c = this.base; if (!c || this.set.sky) return; const v = this.v, k = this.k, w = (v.r - v.l) * k * 1.4, h = (v.b - v.t) * k * 1.4, d = 0.6, p = this.P(this.cx, this.cy, -d / 2 / k); this.E.add('K', [1, 0, 0, ...this.up, ...this.out, ...p], 0, 0, 0, w, h, d, hex(c), this.set.table === undefined ? stuff(c, 999, this.set) : this.set.table); }
    /* Heights grow more slowly the higher the pile, so that nothing leans far from its place. */
    tall(h) { return h < 46 ? h : 46 + (h - 46) * 0.35; }
    piece(s, pts, x0, y0, x1, y1, c, lift, film) {
      const w = x1 - x0, h = y1 - y0, small = min(w, h), H = this.hi, mx = (x0 + x1) / 2, my = (y0 + y1) / 2, z = this.size(), hx = hex(c), round3 = s.e && small < (this.set.flat || 230), ix = w * 0.12, iy = h * 0.12; let base = this.top(x0 + ix, y0 + iy, x1 - ix, y1 - iy);
      const low = film || this.set.low && this.set.low.includes(hx.toUpperCase()), T = low ? 1 : round3 ? max(1.6, small * 0.5 * (this.set.puff || 0.9)) : clamp(small * 0.24, 2.2, this.set.thick || 17) + lift * 0.6; const m = film ? M.cloth : stuff(c, small, this.set), b0 = this.tall(base), t0 = max(1.5, this.tall(base + T) - b0); this.mix(x0); this.mix(y0); this.mix(x1); this.mix(y1); this.mix(c[0] * 3 + c[1] * 5 + c[2]); this.mix(base);
      if (round3) {
        const [x, y, rx, ry, rot] = s.e, u = cos(rot), q = sin(rot), F = this.frame(u, q, -q, u), p = this.X(x, y), n = small > 90 ? 'S2' : small > 16 ? 'S' : small > 7 ? 'L' : 'D'; this.E.add(n, [...F, ...this.P(p[0], p[1], b0 - (small > 26 ? 0 : t0 * 0.15))], 0, 0, 0, rx, ry, t0 / z, hx, m);
        const rr = (w * w) / 4, rq = (h * h) / 4; this.over(x0, y0, x1, y1, (i, a, b) => { const d = ((a - mx) * (a - mx)) / rr + ((b - my) * (b - my)) / rq; if (d < 1) { const e = base + T * sqrt(1 - d); if (e > H[i]) H[i] = e; this.co[i] = c; } }); if (small < this.cell * 2) this.over(mx, my, mx, my, (i) => { H[i] = max(H[i], base + T); this.co[i] = c; }); return;
      }
      let ax = 1e9, ay = 1e9; for (const q of pts) { if (q[0] < ax) ax = q[0]; if (q[1] < ay) ay = q[1]; } const f = z > 1.6 ? 2 * z : 2; let key = small < 14 ? 'a' : small < 60 ? 'b' : 'c'; for (const q of pts) key += round((q[0] - ax) * f) + ',' + round((q[1] - ay) * f) + ',';
      let e = this.keys.get(key); if (!e) { const g = cutout(pts.map((q) => [q[0] - ax, q[1] - ay]), min(small * 0.17, 7) / z); e = { id: g ? 'c' + ++Clay.n : null, t: 0 }; if (g) this.E.mold(e.id, g); this.keys.set(key, e); } e.t = this.age; if (!e.id) return;
      const p = this.X(ax, ay); this.E.add(e.id, [...this.frame(1, 0, 0, 1), ...this.P(p[0], p[1], b0 - 0.5)], 0, 0, 0, 1, 1, (t0 + 0.5) / z, hx, m);
this.raise(pts, x0, y0, x1, y1, base + T, c);
    }
    /* Mark the ground that a cut-out covers, row by row. */
    raise(pts, x0, y0, x1, y1, h, c) {
      const H = this.hi, z = this.cell, v = this.v, set = (i) => { if (h > H[i]) H[i] = h; this.co[i] = c; }; if (x1 - x0 < z * 2.5 || y1 - y0 < z * 2.5) { this.over(x0, y0, x1, y1, set); return; }
      const p = pts.map((q) => this.X(q[0], q[1])), n = p.length, a = max(0, ceil((y0 - v.t) / z - 0.5)), b = min(this.gh - 1, floor((y1 - v.t) / z - 0.5));
      for (let j = a; j <= b; j++) { const y = v.t + (j + 0.5) * z, X = []; for (let i = 0; i < n; i++) { const q = p[i], w = p[(i + 1) % n]; if (q[1] <= y !== w[1] <= y) X.push(q[0] + ((y - q[1]) / (w[1] - q[1])) * (w[0] - q[0])); } X.sort((q, w) => q - w); for (let i = 0; i + 1 < X.length; i += 2) for (let e = max(0, ceil((X[i] - v.l) / z - 0.5)), f = min(this.gw - 1, floor((X[i + 1] - v.l) / z - 0.5)); e <= f; e++) set(j * this.gw + e); }
    }
    /* The three axes of a piece whose own right and down are (a, b) and (c, d) on the picture. */
    frame(a, b, c, d) { const m = this.m, k = this.k, z = this.size() * k, X = [(m[0] * a + m[2] * b) * k, (m[1] * a + m[3] * b) * k], Y = [(m[0] * c + m[2] * d) * k, (m[1] * c + m[3] * d) * k], u = this.up, o = this.out; return [X[0], -X[1] * u[1], -X[1] * u[2], Y[0], -Y[1] * u[1], -Y[1] * u[2], o[0] * z, o[1] * z, o[2] * z]; }
    glow(x, y, r, c) { this.E.bit(this.P(x, y, this.tall(this.top(x, y, x, y)) + 6), r * this.k, hex(c), min(0.4, c[3] * 0.7 * this.globalAlpha), { add: 1 }); this.mix(x); this.mix(y); }

    stroke() {
      const c0 = color(this.strokeStyle), a = c0[3] * this.globalAlpha; if (a < 0.08) return; const z = this.size(), level = this.set.level && this.cut, r = max(0.7, (this.lineWidth * z) / (level ? 4 : 2)), v = this.v, E = this.E, dash = this.dash.length ? this.dash : null; let c = null;
      for (const s of this.subs) {
        const o = Clay.outline(s, z); if (!o.length) continue; const P = o.map((q) => this.X(q[0], q[1])); if (s.shut || s.e || s.r) P.push(P[0]); if (P.length === 1) P.push([P[0][0] + 0.01, P[0][1]]); const mid = P[P.length >> 1]; if (this.clipped(...mid)) continue; if (!c) c = a < 0.96 ? this.blend(c0, a, mid[0], mid[1]) : c0; const hx = hex(c), m = stuff(c, r < 6 ? 10 : r * 3, this.set); this.mix(c[0] + c[1] * 3 + c[2] * 5);
        let run = 0, prev = null, ph = this.top(P[0][0], P[0][1], P[0][0], P[0][1]); const mark = [], flat = level || s.e || s.r || (s.shut && r > 6) || (!dash && P.length < 5 && r > 2.5); let ring = 0; if (s.e) { const l = P.map((q) => this.top(q[0], q[1], q[0], q[1])).sort((q, w) => q - w); ring = l[floor(l.length * 0.7)]; } else if (flat) for (let i = 0; i < P.length; i++) { const p = P[i], q = P[i + 1] || p; for (let j = 0; j < 8; j++) { const x = lerp(p[0], q[0], j / 8), y = lerp(p[1], q[1], j / 8); ring = max(ring, this.top(x, y, x, y)); } } if (flat) ph = ring;
        const seg = (p, q, h0, h1) => { const A = this.P(p[0], p[1], this.tall(h0) + r * 0.25), B = this.P(q[0], q[1], this.tall(h1) + r * 0.25); E.rod(A, B, r * this.k, hx, m, r > 4 ? 'Y' : 'Y0'); };
        for (let i = 1; i < P.length; i++) { const p = P[i - 1], q = P[i]; if ((p[0] < v.l - 40 && q[0] < v.l - 40) || (p[0] > v.r + 40 && q[0] > v.r + 40) || (p[1] < v.t - 40 && q[1] < v.t - 40) || (p[1] > v.b + 40 && q[1] > v.b + 40)) { ph = this.top(q[0], q[1], q[0], q[1]); continue; } this.mix(q[0]); this.mix(q[1]);
          const l = hypot(q[0] - p[0], q[1] - p[1]), n = dash ? 1 : clamp(ceil(l / 60), 1, 24); if (dash) { const u = dash[0] * z, g = (dash[1] === undefined ? dash[0] : dash[1]) * z, T = max(4, u + g); for (let t = -(run % T); t < l; t += T) { const f0 = max(0, t) / l, f1 = min(l, t + max(u, 0.1)) / l; if (f1 <= f0) continue; const A = [lerp(p[0], q[0], f0), lerp(p[1], q[1], f0)], B = [lerp(p[0], q[0], f1), lerp(p[1], q[1], f1)], h = this.top(...A, ...A); if (hypot(A[0] - B[0], A[1] - B[1]) > 1) seg(A, B, h, h); this.E.add(r > 5 ? 'S' : 'L', [1, 0, 0, 0, 1, 0, 0, 0, 1, ...this.P(B[0], B[1], this.tall(h) + r * 0.25)], 0, 0, 0, r * this.k, r * this.k, r * this.k, hx, m); } run += l; continue; }
          let A = p; for (let j = 1; j <= n; j++) { const B = [lerp(p[0], q[0], j / n), lerp(p[1], q[1], j / n)], h = flat ? ring : this.top(B[0], B[1], B[0], B[1]); seg(A, B, ph, h); mark.push([B, h]); if (r > 1.4 && (i < P.length - 1 || this.lineCap === 'round')) { const g = r * this.k; E.add(r > 9 ? 'S' : r > 3 ? 'L' : 'D', [1, 0, 0, 0, 1, 0, 0, 0, 1, ...this.P(B[0], B[1], this.tall(h) + r * 0.25)], 0, 0, 0, g, g, g, hx, m); } ph = h; A = B; } }
        if (r > 3) { for (const [q, h] of mark) this.over(q[0] - r * 0.6, q[1] - r * 0.6, q[0] + r * 0.6, q[1] + r * 0.6, (i) => { this.hi[i] = max(this.hi[i], h + r); this.co[i] = c; }); } void prev;
      }
    }
    fillRect(x, y, w, h) { const s = this.subs; this.subs = [{ r: [x, y, w, h, 0] }]; this.solid(this.subs, 0); this.subs = s; }
    strokeRect(x, y, w, h) { const s = this.subs; this.subs = [{ r: [x, y, w, h, 0] }]; this.stroke(); this.subs = s; } clearRect() {}
    setLineDash(d) { this.dash = d; } getTransform() { const [a, b, c, d, e, f] = this.m; return { a, b, c, d, e, f }; } setTransform(a, b, c, d, e, f) { this.m = [a, b, c, d, e, f]; }
    measureText(s) { this.real.font = this.font; return this.real.measureText(s); }
    word(s, x, y, stroke) { const p = this.X(x, y); if (this.clipped(p[0], p[1])) return; this.words.push({ m: this.m, s, x, y, h: this.top(p[0], p[1], p[0], p[1]), p, font: this.font, c: stroke ? this.strokeStyle : this.fillStyle, al: this.textAlign, bl: this.textBaseline, ga: this.globalAlpha, stroke: stroke ? this.lineWidth : 0 }); for (const q of String(s)) this.mix(q.charCodeAt(0)); this.mix(p[0]); this.mix(p[1]); }
    fillText(s, x, y) { this.word(s, x, y, false); } strokeText(s, x, y) { this.word(s, x, y, true); }
    createLinearGradient() { return { stops: [], addColorStop(a, c) { this.stops.push([a, c]); } }; } createRadialGradient(a, b, c, x, y, r) { return { radial: 1, at: [x, y, r], stops: [], addColorStop(a, c) { this.stops.push([a, c]); } }; }

    /* A pixel picture becomes a wall of little blocks. Runs of one colour are joined, and the colour of the ground stays low. */
    drawImage(img, x, y, w = img.width, h = img.height) {
      const g = img.getContext('2d', { willReadFrequently: true }), W = img.width, H = img.height, d = new Uint32Array(g.getImageData(0, 0, W, H).data.buffer), [ox, oy] = this.X(x, y), z = this.size(), sx = (w * z) / W, sy = (h * z) / H, count = new Map(); if (this.clipped(ox + (w * z) / 2, oy + (h * z) / 2)) return; for (let i = 0; i < d.length; i += 7) count.set(d[i], (count.get(d[i]) || 0) + 1); const low = W > 60 ? [...count].sort((a, b) => b[1] - a[1])[0][0] : 0, F = this.frame(1, 0, 0, 1), base = this.top(ox, oy, ox + w * z, oy + h * z), s0 = this.size(), done = new Uint8Array(d.length); let sum = 0;
      const box = (i, j, n, m, c, t, mt) => this.E.add('K', [...F, ...this.P(ox + (i + n / 2) * sx, oy + (j + m / 2) * sy, this.tall(base) + t / 2)], 0, 0, 0, (n * sx) / s0, (m * sy) / s0, t / s0, c, mt); const css = (q) => '#' + ((1 << 24) + ((q & 255) << 16) + (((q >> 8) & 255) << 8) + ((q >> 16) & 255)).toString(16).slice(1);
      if (low >>> 24) box(0, 0, W, H, css(low), 1.5, M.paint + 0.3); for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const q = d[j * W + i]; sum = (Math.imul(sum, 33) + q) | 0; if (done[j * W + i] || q === low || !(q >>> 24)) continue; let n = 1; while (i + n < W && n < 16 && d[j * W + i + n] === q && !done[j * W + i + n]) n++; let m = 1; for (; j + m < H && m < 16; m++) { let ok = true; for (let e = 0; e < n; e++) if (d[(j + m) * W + i + e] !== q || done[(j + m) * W + i + e]) { ok = false; break; } if (!ok) break; } for (let a = 0; a < m; a++) for (let e = 0; e < n; e++) done[(j + a) * W + i + e] = 1; const c = css(q); box(i, j, n, m, c, sx * (0.9 + lum(color(c)) * 0.9) + 1.5, M.paint + 0.3); } this.mix(sum); this.mix(ox); this.mix(oy);
      const T = base + sx * 1.6; this.over(ox, oy, ox + w * z, oy + h * z, (i) => { this.hi[i] = max(this.hi[i], T); });
    }

    /* ---------- The art kit's own pieces, made properly round ---------- */
    head(kind, x, y, r, o) {
      const p = this.X(x, y), z = this.size() * r, m = this.m; if (z < 1 || this.globalAlpha < 0.1 || this.clipped(...p)) return; const flip = (o.flip ? -1 : 1) * (m[0] * m[3] - m[1] * m[2] < 0 ? -1 : 1), base = this.top(p[0] - z * 0.6, p[1] - z * 0.6, p[0] + z * 0.6, p[1] + z * 0.6), T = z * 0.8, s = (z * this.k) / 0.34, C = this.P(p[0], p[1], this.tall(base) + z * 0.12), u = this.up, q = this.out, a = Math.atan2(m[1], m[0]) * 1 + (o.rot || 0) * (m[0] < 0 ? -1 : 1) - (m[0] < 0 && m[3] > 0 ? PI : 0), D = 0.72;
      const H0 = [-1, 0, 0, ...u, ...q, ...C], H = G.ry(G.rz(H0, a), -(o.look || 0) * 0.3 * flip - (o.flip ? 0.25 : 0) * 0), blink = o.blink || o.mood === 'sleep' || (o.t !== undefined && (o.t + r) % 3.4 < 0.12); H[6] *= D; H[7] *= D; H[8] *= D; const sx = o.sx || 1, sy = o.sy || 1; if (sx !== 1 || sy !== 1) for (let i = 0; i < 3; i++) { H[i] *= sx; H[3 + i] *= sy; }
      this.E.zoom = [s, ...C]; if (kind === 'hedgehog') for (let i = 0; i < 13; i++) { const b = (i / 13) * TAU + 0.24, e = [-1, 0, 0].map((n, j) => H[j] * sin(b) + H[3 + j] * cos(b)), f = [0, 1, 2].map((j) => H[j] * cos(b) - H[3 + j] * sin(b)); this.E.add('N', [...f, ...e, H[6], H[7], H[8], ...[0, 1, 2].map((j) => C[j] + e[j] * 0.36 - H[6 + j] * 0.1)], 0, 0, 0, 0.1, 0.26, 0.1, i & 1 ? '#8A6B4C' : '#6E5239', M.paint + 0.25); }
      G.head(this.E, H, kind, { t: o.t || 0, blink, open: o.mood === 'wow', far: z < 13 }); this.E.zoom = null; const f = color(WP.CAST[kind].fur); this.over(p[0] - z, p[1] - z, p[0] + z, p[1] + z, (i, X, Y) => { const d = hypot(X - p[0], Y - p[1]) / z; if (d < 1) { this.hi[i] = max(this.hi[i], base + T * sqrt(1 - d * d * 0.8)); this.co[i] = f; } }); this.mix(p[0]); this.mix(p[1]); this.mix(z); this.mix(a * 60); this.mix(blink ? 3 : 1); this.mix((o.look || 0) * 9);
    }
    bloom(x, y, r, c, n, mid, rot) {
      const p = this.X(x, y), z = this.size() * r, k = this.k; if (this.clipped(...p) || z < 1) return; const base = this.top(p[0] - z * 0.5, p[1] - z * 0.5, p[0] + z * 0.5, p[1] + z * 0.5), h = this.tall(base), al = this.globalAlpha, dim = (q) => hex(al < 0.96 ? this.blend(color(q), al, ...p) : color(q)), cc = dim(c), u = this.up, q = this.out, a0 = Math.atan2(this.m[1], this.m[0]);
      for (let i = 0; i < n; i++) { const a = rot + a0 + (i / n) * TAU, e = [cos(a), -sin(a)], X = [e[0], e[1] * u[1], e[1] * u[2]], Y = [-e[1], e[0] * u[1], e[0] * u[2]], o = this.P(p[0] + cos(a) * z * 0.58, p[1] + sin(a) * z * 0.58, h + z * 0.1), t = 0.32, X2 = X.map((v, j) => v * cos(t) + q[j] * sin(t)), Z2 = q.map((v, j) => v * cos(t) - X[j] * sin(t)); this.E.add(z > 24 ? 'S' : z > 9 ? 'L' : 'D', [...X2, ...Y, ...Z2, ...o], 0, 0, 0, z * 0.48 * k, z * 0.36 * k, z * 0.13 * k, i & 1 ? WP.light(cc, 0.12) : cc, M.cloth + 0.3); }
      this.E.add(z > 24 ? 'S' : 'L', [1, 0, 0, ...u, ...q, ...this.P(p[0], p[1], h + z * 0.12)], 0, 0, 0, z * 0.3 * k, z * 0.3 * k, z * 0.22 * k, dim(mid), M.cloth + 0.2); const f = color(c); this.over(p[0] - z * 0.8, p[1] - z * 0.8, p[0] + z * 0.8, p[1] + z * 0.8, (i) => { this.hi[i] = max(this.hi[i], base + z * 0.3); this.co[i] = f; }); this.mix(p[0]); this.mix(p[1]); this.mix(z); this.mix(rot * 40); this.mix(al * 50);
    }
    puffs(x, y, s, c) { const p = this.X(x, y), z = this.size() * s, k = this.k, h = this.tall(this.top(p[0], p[1], p[0], p[1])), cc = hex(color(c)); for (const [a, b, r, d] of [[-0.55, 0.06, 0.34, 0], [0, -0.16, 0.5, 0.1], [0.55, 0.04, 0.37, 0], [-0.26, 0.1, 0.36, 0.2], [0.27, 0.12, 0.36, 0.2], [-0.82, 0.17, 0.2, 0.05], [0.84, 0.17, 0.2, 0.05]]) this.E.add('S', [1, 0, 0, ...this.up, ...this.out, ...this.P(p[0] + a * z, p[1] + b * z, h + d * z * 0.5)], 0, 0, 0, r * z * k, r * z * k * 0.86, r * z * k * 0.8, cc, M.cloth); this.mix(p[0]); this.mix(p[1]); }

    /* ---------- The finished picture ---------- */
    print(g, D, py) {
      for (const [x, y, w, h, c, a] of this.veil) { g.globalAlpha = a; g.fillStyle = c; g.fillRect(x, y, w, h); }
      for (const q of this.words) { if (this.top(q.p[0], q.p[1], q.p[0], q.p[1]) > q.h + 4) continue; const s = D / (D - this.tall(q.h)); g.save(); g.transform(s, 0, 0, s, this.cx * (1 - s), py * (1 - s)); g.transform(...q.m); g.globalAlpha = q.ga; g.font = q.font; g.textAlign = q.al; g.textBaseline = q.bl; if (q.stroke) { g.lineJoin = 'round'; g.lineWidth = q.stroke; g.strokeStyle = q.c; g.strokeText(q.s, q.x, q.y); } else { g.fillStyle = q.c.stops ? hex(color(q.c)) : q.c; g.fillText(q.s, q.x, q.y); } g.restore(); }
      g.globalAlpha = 1;
    }
    /* Forget outlines that have not been used for a while. */
    tidy() { if (this.keys.size < 260) return; for (const [k, e] of this.keys) if (e.t < this.age - 20) { if (e.id) this.E.melt(e.id); this.keys.delete(k); } }
    free() { for (const e of this.keys.values()) if (e.id) this.E.melt(e.id); this.keys.clear(); }
  }
  Clay.n = 0;

  /* ---------- Which games, and how each one is set up ---------- */
  const S0 = WP.run3.SKIES[0], SET = {
    'bumpy-buggy': { level: 1, wall: 1, sky: 1, off: -0.06 },
    'sky-steps': { wall: 1, sky: 1, off: -0.3, high: 20, floor: 'cloud', land: null },
    'goose-maze': { thick: 26 },
    'paint-patrol': { low: ['#B4D88C', '#AAD180', '#A6CF7C', '#9CC771'] },
    'tin-turtles': {},
    'puffball-patch': {},
    'caterpillar-conga': { low: ['#B9D98C', '#ABCF7B'], mats: { '#B9D98C': M.cloth, '#ABCF7B': M.cloth } },
    'pillbug-pinball': {},
    'pot-crash': {},
    'dewdrop-pop': { thick: 7 },
    'birdbath-blaster': { wall: 1, sky: 1, off: -0.2 },
    'cork-quest': { thick: 8 },
    'hedge-heroes': {},
    'paper-planes': {},
    'garden-fit': {},
    'petal-swap': {},
    'mahjong-meadow': {},
    'garden-solitaire': { table: M.cloth },
    'clever-kitchen': {},
    'garden-crossword': {},
    'word-burrow': {},
    'sudoku-sprouts': {},
    'sprout-up': {},
    'moss-golf': { low: ['#73B661', '#7CC06A', '#2B2118'], mats: { '#73B661': M.cloth, '#7CC06A': M.cloth } },
    'lantern-lake': { wall: 1, sky: 1, day: 1, off: 0.16, skip: ['#F6CFA0'], V: { sunC: S0.sunC, amb: S0.amb } },
    'pond-pool': { low: ['#1F3F4C'] },
    'goal-garden': { wall: 1, sky: 1, skip: ['#BFE3F2'], puff: 0.5, thick: 6, low: ['#79B96D', '#86C47A'], mats: { '#79B96D': M.cloth, '#86C47A': M.cloth } },
    'ladybug-checkers': {},
    'four-nests': {},
    'little-town': { wall: 1 },
    'snack-stand': { wall: 1 },
    'block-meadow': {},
    'puddle-pal': { wall: 1, mats: { '#74B56B': M.fur, '#A9D893': M.fur, '#4B8A57': M.fur, '#5D9E62': M.fur } },
  };
  function open(id, def, api, plain) {
    const set = SET[id] || plain; if (!set) return null; let E = G.engine(), C = null, last = null; if (!E) return null; const S = WP.run3.SKIES, V = { mow: 0 }, day = S[set.day || 0], table = !set.wall;
    Object.assign(V, day, { look: { ...day.look, kind: set.day === 2 ? 2 : 1, ...(table ? { mist: 0, motes: 0, rays: 0, lens: 0.04, fog: 1, fill: 0.5, sun: 2.7, bloom: 0.07 } : { mist: 0.006, motes: set.motes || 60, rays: 0.2 }), ...(set.look || {}) }, floor: table ? 'none' : set.floor || 'lane', sun: table ? [-0.62, 0.8, 0.5] : [-0.6, 0.72, -0.62], fogD: table ? 0 : 0.004, land: table || set.land === null ? null : { r: 120, rise: 90, h: 24, f: 0.014, sharp: 0.4, far: 0.3, c: ['#6FAA52', '#94A071'] }, bed: 0, ...(table ? { amb: [0.62, 0.59, 0.53], gnd: [0.42, 0.4, 0.34], sunC: [0.98, 0.86, 0.68] } : {}), ...(set.V || {}) });
    return {
      draw(g, game) {
        if (E.lost) { E = G.engine(); if (!E) return false; } if (E.owner !== api) { E.clear(); E.crowd([]); E.land(V.land); E.bake(() => {}); E.owner = api; if (C) C.keys.clear(); C = new Clay(set, E, g); last = null; }
        const v = api.view, w = v.r - v.l, h = v.b - v.t, k = 10 / h, m = g.getTransform(), t = api.t, D = h * (table ? 1.9 : 1.6), off = set.off !== undefined ? set.off : table ? -0.42 : 0.3, py = (v.t + v.b) / 2 - h * off, W = w * m.a, HH = h * m.d; C.real = g; C.begin(v, k, table); set.lift3 = table ? 0 : set.high || 5; C.ox = set.lift3; game.draw(C); C.floor(); C.tidy(); E.pace();
        const sig = C.sum + '|' + W + '|' + HH + '|' + E.q + '|' + E.scale; if (table && sig === last && !api.fresh) { E.wipe(); return true; } api.fresh = false; {
          const e = C.P(C.cx, py, D), l = C.P(C.cx, py, 0), th = h / 2 / D; E.frame({ p: e, l, up: C.up, fov: 2 * Math.atan(th), shift: [0, -off * 2], focus: C.P(C.cx, C.cy, 0), box: (max(w, h) * k) / 2 + 0.6 }, W, HH, V, { t, up: 0, dim: 0, few: 1, org: [0, 0, 0], far: 200 }); last = sig; }
        g.drawImage(E.cv, v.l, v.t, w, h); C.print(g, D, py); return true;
      },
      free() { if (C) C.free(); if (E.owner === api) E.owner = null; },
    };
  }
  /* A picture on its own, for the start screens and the icons: anything that draws on a canvas, made solid. Gives false when the device cannot do it. */
  let own = null; const hide = () => { if (own) own.clay.free(); own = null; };
  function show(g, id, w, h, t, draw) {
    if (own && own.id !== id) hide(); if (!own) { const api = { view: null, t: 0, fresh: true }, clay = open(id, null, api, {}); if (!clay) return false; own = { id, api, clay }; } own.api.view = { l: 0, t: 0, r: w, b: h }; own.api.t = t; own.api.fresh = true; return own.clay.draw(g, { draw });
  }
  WP.clay = { open, show, hide, SET, Clay };
})();
