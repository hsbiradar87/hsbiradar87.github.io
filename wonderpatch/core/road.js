/* A small 3D view for the runners: flat shapes in a world where x is right, y is up and z is ahead. */
(function () {
  const WP = window.WP, { C, mix, clamp } = WP, NEAR = 0.35;
  class View {
    constructor(fog, far) { Object.assign(this, { x: 0, y: 3, z: 0, yaw: 0, f: 600, cx: 0, hor: 0, fog, far }); }
    look(x, y, z, yaw) { this.x = x; this.y = y; this.z = z; this.yaw = yaw; this.s = Math.sin(yaw); this.c = Math.cos(yaw); }
    turn(x, y, z) { const a = x - this.x, b = z - this.z; return [a * this.c - b * this.s, y - this.y, a * this.s + b * this.c]; }
    flat(p) { const k = this.f / p[2]; return [this.cx + p[0] * k, this.hor - p[1] * k, k]; }
    /* Where a point lands on the screen: [x, y, pixels per unit], or null when it is behind the eye. */
    at(x, y, z) { const p = this.turn(x, y, z); return p[2] < NEAR ? null : this.flat(p); }
    tint(c, d) { return mix(c, this.fog, clamp((d - this.far * 0.45) / (this.far * 0.55), 0, 1)); }
    shape(g, pts, color, plain) {
      const p = pts.map((q) => this.turn(...q)), out = []; let d = 0; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; d += a[2] / p.length; if (a[2] >= NEAR) out.push(a); if (a[2] >= NEAR !== b[2] >= NEAR) { const t = (NEAR - a[2]) / (b[2] - a[2]); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, NEAR]); } }
      if (out.length < 3) return; g.fillStyle = plain ? color : this.tint(color, d); g.beginPath(); out.forEach((q, i) => { const s = this.flat(q); g[i ? 'lineTo' : 'moveTo'](s[0], s[1]); }); g.closePath(); g.fill();
    }
    floor(g, l, r, z0, z1, y, color) { this.shape(g, [[l, y, z0], [r, y, z0], [r, y, z1], [l, y, z1]], color); }
    /* A box seen from in front: the near face, the top, and whichever side shows. */
    box(g, l, r, y0, y1, z0, z1, c, y2 = y1) { if (this.x < l) this.shape(g, [[l, y0, z0], [l, y0, z1], [l, y2, z1], [l, y1, z0]], WP.dark(c, 0.3)); if (this.x > r) this.shape(g, [[r, y0, z0], [r, y0, z1], [r, y2, z1], [r, y1, z0]], WP.dark(c, 0.3)); this.shape(g, [[l, y1, z0], [r, y1, z0], [r, y2, z1], [l, y2, z1]], WP.light(c, 0.22)); if (y1 > y0) this.shape(g, [[l, y0, z0], [r, y0, z0], [r, y1, z0], [l, y1, z0]], c); }
  }
  WP.View = View;

  /* A runner seen from behind. o: t, air, slide, shirt, lean. (x, y) is where the feet touch, s is about the height. */
  WP.runner = (g, kind, x, y, s, o) => {
    const k = WP.CAST[kind], r = s * 0.23, run = o.air || o.slide ? 0 : Math.sin(o.t * 15), F = (p, c) => { g.fillStyle = c; g.beginPath(); p(g); g.fill(); }; g.save(); g.translate(x, y); g.rotate((o.lean || 0) * 0.2); if (o.slide) { g.scale(1.15, 0.55); }
    g.strokeStyle = WP.dark(k.fur, 0.12); g.lineCap = 'round'; g.lineWidth = s * 0.1; g.beginPath(); for (const q of [-1, 1]) { const up = o.air ? 0.1 : Math.max(0, q * run) * 0.17; g.moveTo(q * s * 0.1, -s * 0.28); g.lineTo(q * s * 0.12, -s * (0.04 + up)); } g.stroke(); g.lineWidth = s * 0.08; g.beginPath(); for (const q of [-1, 1]) { g.moveTo(q * s * 0.2, -s * 0.5); g.lineTo(q * s * (0.32 + (o.air ? 0.06 : 0)), -s * (o.air ? 0.72 : 0.36 + q * run * 0.12)); } g.stroke();
    g.translate(0, -Math.abs(run) * s * 0.025); WP.paper(g, WP.rr(-s * 0.21, -s * 0.62, s * 0.42, s * 0.42, s * 0.13), o.shirt || C.berry, s * 0.02); WP.paper(g, WP.rr(-s * 0.14, -s * 0.57, s * 0.28, s * 0.29, s * 0.07), '#A9744A', s * 0.02); F(WP.rr(-s * 0.09, -s * 0.44, s * 0.18, s * 0.12, s * 0.03), '#C99663'); const hy = -s * 0.79;
    if (k.spikes) F(WP.star(0, hy, r * 1.25, 0.8, 13), k.spikes); for (const q of [-1, 1]) { if (k.ear === 'long') F(WP.oval(q * r * 0.36, hy - r * 1.25, r * 0.23, r * 0.7, q * 0.16), k.fur); if (k.ear === 'point') F(WP.poly([[q * r * 0.92, hy - r * 1.12], [q * r * 0.16, hy - r * 0.8], [q * r * 0.94, hy - r * 0.2]]), WP.dark(k.fur, 0.1)); if (k.ear === 'round' || k.ear === 'tiny') F(WP.circ(q * r * 0.72, hy - r * 0.66, r * (k.ear === 'round' ? 0.33 : 0.24)), k.stripes || WP.dark(k.fur, 0.12)); if (k.ear === 'side') F(WP.leaf(q * r * 0.7, hy - r * 0.25, r * 0.75, q > 0 ? 0.25 : Math.PI - 0.25, 0.34), WP.dark(k.fur, 0.1)); if (k.ear === 'eyes') F(WP.circ(q * r * 0.5, hy - r * 0.72, r * 0.36), k.fur); if (k.horns) F(WP.leaf(q * r * 0.4, hy - r * 0.6, r * 0.85, q > 0 ? -1.04 : -2.1, 0.22), k.horns); }
    F(WP.oval(0, hy, r, r * 0.94), k.spikes ? k.spikes : k.fur); if (k.stripes) for (const q of [-1, 1]) F(WP.oval(q * r * 0.4, hy - r * 0.1, r * 0.18, r * 0.6, q * -0.12), k.stripes); if (o.hat) { F(WP.oval(0, hy - r * 0.42, r * 1.25, r * 0.3), WP.dark(o.hat, 0.15)); F((p) => { p.moveTo(-r * 0.72, hy - r * 0.45); p.quadraticCurveTo(0, hy - r * 1.75, r * 0.72, hy - r * 0.45); }, o.hat); } g.restore();
  };
})();
