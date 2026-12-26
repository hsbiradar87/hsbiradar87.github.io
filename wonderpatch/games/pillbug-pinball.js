/* Pillbug Pinball: a rolled-up pillbug on a garden table, with toadstool bumpers, leaf targets and a burrow. */
(function () {
  const WP = window.WP, { C, paper, rr, circ, clamp } = WP, W = 600, H = 1000, R = 13;
  const LINES = [], POSTS = [[200, 300, 36, 0], [345, 300, 36, 1], [272, 405, 40, 2]], LANES = [[165, 175], [272, 135], [379, 175]], LEAVES = [0, 1].flatMap((s) => [0, 1, 2].map((i) => ({ s, y: 470 + i * 54 }))), HOLE = [272, 560];
  for (let i = 0; i < 24; i++) { const a = Math.PI + (i / 24) * Math.PI, b = Math.PI + ((i + 1) / 24) * Math.PI; LINES.push([300 + Math.cos(a) * 270, 300 + Math.sin(a) * 270, 300 + Math.cos(b) * 270, 300 + Math.sin(b) * 270]); }
  LINES.push([30, 300, 30, 1040], [570, 300, 570, 1040], [515, 290, 515, 1040], [515, 962, 570, 962]);
  for (const m of [(x) => x, (x) => 545 - x]) LINES.push([m(78), 705, m(78), 800], [m(78), 800, m(160), 850], [m(130), 682, m(130), 772], [m(130), 772, m(186), 806], [m(218), 150, m(218), 205]);
  const SLING = [[130, 682, 186, 806], [415, 682, 359, 806]], FLIP = [{ x: 164, y: 852, s: 1 }, { x: 381, y: 852, s: -1 }], LONG = 92;
  function bug(g, x, y, a, r = R) { paper(g, circ(x, y, r), '#C3CFE2', r * 0.25); g.save(); g.translate(x, y); g.rotate(a); g.strokeStyle = '#66758F'; g.lineWidth = r * 0.16; for (const q of [-0.5, 0, 0.5]) { g.beginPath(); g.ellipse(q * r, 0, r * 0.16, r * Math.sqrt(1 - q * q) * 0.92, 0, 0, 7); g.stroke(); } g.fillStyle = '#FFFFFF'; g.beginPath(); circ(-r * 0.3, -r * 0.45, r * 0.2)(g); g.fill(); g.restore(); }
  function toad(g, x, y, r, i, hit) { const k = 1 + hit * 0.18; g.save(); g.translate(x, y); g.scale(k, k); paper(g, circ(0, 0, r), C.cream, 7); paper(g, circ(0, 0, r * 0.86), [C.berry, C.marigold, '#3F9DB8'][i], 0); g.fillStyle = '#FFFDF6'; g.beginPath(); circ(0, 0, r * 0.24)(g); for (let j = 0; j < 5; j++) circ(Math.cos(j * 1.257) * r * 0.55, Math.sin(j * 1.257) * r * 0.55, r * 0.13)(g); g.fill(); if (hit > 0) { g.strokeStyle = C.sun; g.lineWidth = 6; g.beginPath(); circ(0, 0, r + 7)(g); g.stroke(); } g.restore(); }
  function flip(g, f, a) { g.save(); g.translate(f.x, f.y); g.rotate(a); paper(g, (p) => { p.moveTo(0, -15); p.lineTo(LONG, -8); p.arc(LONG, 0, 8, -Math.PI / 2, Math.PI / 2); p.lineTo(0, 15); p.arc(0, 0, 15, Math.PI / 2, -Math.PI / 2); }, C.sun, 5); g.fillStyle = C.berry; g.beginPath(); circ(0, 0, 7)(g); g.fill(); g.restore(); }
  const rest = 0.5, high = -0.52;
  WP.register({
    id: 'pillbug-pinball', multi: true, keys: 'left and right arrows flip. Hold Space, then let go to launch.',
    how: ['Hold anywhere, then let go to launch the pillbug.', 'Tap the left or right side to flip that flipper.', 'Bump toadstools and knock down every leaf.', 'Light all three flowers to multiply your points.'],
    view: () => ({ w: W, h: H - 40 }),
    art(g, w, h, t, hint) { g.fillStyle = '#3F2D5C'; g.fillRect(0, 0, w, h); const s = h / 420; g.save(); g.translate(w / 2 - 272 * s, h / 2 - 210 * s); g.scale(s, s); WP.hills(g, -400, 900, 330, 440, '#4F3A70', 20, 120); toad(g, 170, 110, 50, 0, hint && t % 2 < 0.2 ? 1 : 0); toad(g, 375, 110, 50, 1, 0); toad(g, 272, 215, 44, 2, hint && (t + 1) % 2 < 0.2 ? 1 : 0); const q = hint ? Math.abs(Math.sin(t * 1.57)) : 0.6; bug(g, 272 + Math.sin(t * 1.57) * 18, 350 - q * 60, t * 5, 24); const a = hint && q < 0.3 ? high : 0.3; flip(g, { x: 150, y: 355 }, a); g.save(); g.translate(395, 355); g.scale(-1, 1); flip(g, { x: 0, y: 0 }, a); g.restore(); g.restore(); },
    create(api) {
      const lv = api.level, fx = new WP.Scraps(), hits = [0, 0, 0], kick = [0, 0], ang = [rest, rest], spin = [0, 0]; let b, left = 3, score = 0, mult = 1, lanes = [0, 0, 0], leaves = [], charge = 0, holding = false, over = false, saver = 0, still = 0, hole = 0, holeCool = 0, sides = [0, 0], combo = 0, setLeaves = 0; const fingers = new Map();
      const load = () => { b = { x: 542, y: 948, vx: 0, vy: 0, r: R, a: 0, lane: true }; charge = 0; }; load(); const stand = () => { leaves = LEAVES.map((q) => ({ ...q, up: 1 })); }; stand();
      const add = (n, x, y, c) => { score += n * mult; if (x !== undefined) fx.float(x, y, '+' + n * mult, c || C.sun, 26); };
      const flipping = (i) => sides[i] > 0;
      function side(i, on) { const was = sides[i]; sides[i] = Math.max(0, sides[i] + (on ? 1 : -1)); if (on && !was) { api.sfx('click'); if (!b.lane) lanes = i ? [lanes[2], lanes[0], lanes[1]] : [lanes[1], lanes[2], lanes[0]]; } }
      function launch() { if (!holding) return; holding = false; if (b.lane && b.y > 900) { b.vy = -(780 + charge * 900); api.sfx('boing'); saver = [14, 9, 5][lv - 1]; } charge = 0; }
      const ready = () => b.lane && b.y > 900 && Math.abs(b.vy) < 60;
      function tick(dt) {
        b.vy += 760 * dt; b.vx *= 1 - 0.06 * dt; b.vy *= 1 - 0.06 * dt; const sp = Math.hypot(b.vx, b.vy); if (sp > 1750) { b.vx *= 1750 / sp; b.vy *= 1750 / sp; } b.x += b.vx * dt; b.y += b.vy * dt; b.a += (b.vx * dt) / R;
        for (const l of LINES) { const v = WP.bounce(b, l[0], l[1], l[2], l[3], 4, 0.42); if (v > 260) api.sfx('knock', v / 1400); }
        if (b.x < 516) b.lane = false; if (b.vy > 0 && !b.lane) WP.bounce(b, 515, 290, 570, 232, 4, 0.4); 
        POSTS.forEach(([x, y, r], i) => { const dx = b.x - x, dy = b.y - y, d = Math.hypot(dx, dy) || 1; if (d > r + R) return; b.x = x + (dx / d) * (r + R); b.y = y + (dy / d) * (r + R); const vn = (b.vx * dx + b.vy * dy) / d; b.vx += ((-vn + 520) * dx) / d; b.vy += ((-vn + 520) * dy) / d; hits[i] = 1; combo++; add(100, x, y - r - 10); api.sfx('pop', combo % 8); fx.burst(b.x, b.y, [C.cream, C.sun], 4, 180, 7); });
        SLING.forEach((l, i) => { const v = WP.bounce(b, ...l, 5, 0.5); if (v > 60) { const nx = i ? -0.91 : 0.91; b.vx += nx * 420; b.vy -= 170; kick[i] = 1; add(20); api.sfx('boing'); } });
        for (const q of leaves) if (q.up && Math.abs(b.y - q.y) < 30 && (q.s ? b.x > 515 - 26 && !b.lane : b.x < 56)) { q.up = 0; b.vx = (q.s ? -1 : 1) * Math.max(160, Math.abs(b.vx) * 0.6); add(250, q.s ? 440 : 100, q.y, C.leafLight); api.sfx('place'); fx.burst(q.s ? 500 : 45, q.y, [C.leaf, C.leafLight], 8, 220, 10); if (leaves.every((l) => !l.up)) { add(2500, 272, 500, C.berry); saver = Math.max(saver, 10); api.say('All the leaves! Your pillbug is safe for 10 seconds.'); api.sfx('good', 3); setLeaves = 1.2; } }
        LANES.forEach(([x, y], i) => { if (!lanes[i] && Math.hypot(b.x - x, b.y - y) < 30 && !b.lane) { lanes[i] = 1; add(150, x, y - 30); api.sfx('coin'); if (lanes.every(Boolean)) { lanes = [0, 0, 0]; mult = Math.min(6, mult + 1); add(500); api.say(`Points now count ${mult} times!`); api.sfx('good', 4); fx.burst(272, 150, [C.berry, C.sun, C.cream], 20, 300, 11); } } });
        if (holeCool <= 0 && Math.hypot(b.x - HOLE[0], b.y - HOLE[1]) < 20 && Math.hypot(b.vx, b.vy) < 900) { hole = 1.1; b.x = HOLE[0]; b.y = HOLE[1]; b.vx = b.vy = 0; add(1000, HOLE[0], HOLE[1] - 34, C.berry); api.sfx('good', 1); }
        FLIP.forEach((f, i) => { const goal = flipping(i) ? high : rest, old = ang[i], rate = flipping(i) ? 17 : 11; ang[i] = old < goal ? Math.min(goal, old + rate * dt) : Math.max(goal, old - rate * dt); spin[i] = (ang[i] - old) / dt; const a = f.s > 0 ? ang[i] : Math.PI - ang[i], w = f.s * spin[i], tx = f.x + Math.cos(a) * LONG, ty = f.y + Math.sin(a) * LONG; WP.bounce(b, f.x, f.y, tx, ty, 11, w ? 0.35 : 0.25, (px, py) => [-w * (py - f.y), w * (px - f.x)]); });
      }
      return {
        down(x, y, id) { if (ready()) { holding = true; fingers.set(id, -1); return; } const i = x < 272 ? 0 : 1; fingers.set(id, i); side(i, true); },
        up(x, y, id) { const i = fingers.get(id); fingers.delete(id); if (i === -1) launch(); else if (i !== undefined) side(i, false); }, cancel() { fingers.clear(); sides = [0, 0]; holding = false; charge = 0; },
        key(k, on) { if (k === 'ArrowLeft' || k === 'z' || k === 'a') side(0, on); if (k === 'ArrowRight' || k === '/' || k === 'd') side(1, on); if (k === 'Space' || k === 'ArrowDown') { if (on && ready()) holding = true; if (!on) launch(); } },
        update(dt) {
          fx.update(dt); for (const a of [hits, kick]) a.forEach((v, i) => { a[i] = Math.max(0, v - dt * 5); }); if (over) return; if (holding) charge = Math.min(1, charge + dt * 0.95); if (setLeaves > 0 && (setLeaves -= dt) <= 0) stand(); if (!b.lane) saver = Math.max(0, saver - dt); holeCool -= dt;
          if (hole > 0) { hole -= dt; if (hole <= 0) { const a = -Math.PI / 2 + (Math.random() - 0.5) * 0.9; b.vx = Math.cos(a) * 820; b.vy = Math.sin(a) * 820; holeCool = 0.7; api.sfx('boing'); } } else { if (!(ready() && b.y > 940)) for (let i = 0; i < 4; i++) tick(dt / 4); else { b.vy = 0; b.y = 945; b.x = 542; } }
          if (!b.lane && hole <= 0) { still = Math.hypot(b.vx, b.vy) < 30 ? still + dt : 0; if (still > 2 && !flipping(0) && !flipping(1)) { b.vx = (Math.random() - 0.5) * 500; b.vy = -500; still = 0; } }
          if (b.y > 1015) { if (saver > 0) { load(); api.say('Saved! Launch again.'); api.sfx('good'); } else { left--; combo = 0; api.sfx('sleep'); if (left <= 0) { over = true; const st = score >= [15000, 22000, 30000][lv - 1] ? 3 : score >= [5000, 8000, 12000][lv - 1] ? 2 : 1; api.finish({ stars: st, score, title: 'Good rolling!', note: `You scored ${score.toLocaleString('en')} points.` }); } else { load(); mult = 1; } } }
          api.hud([['Points', score.toLocaleString('en')], ['Times', '×' + mult], ['Pillbugs', left]]);
        },
        draw(g) {
          const v = api.view, t = api.t; WP.fill(g, v, '#2F2247'); paper(g, rr(8, 8, 584, 1100, 290), '#A97C55', 10); g.save(); g.beginPath(); rr(26, 26, 548, 1100, 274)(g); g.clip(); g.fillStyle = '#4F3A70'; g.fillRect(0, 0, W, 1200); WP.hills(g, 0, W, 560, 1200, '#5A4480', 26, 90); WP.hills(g, 0, W, 760, 1200, '#66508E', 18, 70); g.fillStyle = 'rgba(255,248,231,.14)'; for (let i = 0; i < 26; i++) { g.beginPath(); circ(60 + ((i * 97) % 440), 60 + ((i * 173) % 480), 2 + (i % 3))(g); g.fill(); } g.fillStyle = '#3F2D5C'; g.fillRect(515, 290, 60, 900); g.restore();
          LANES.forEach(([x, y], i) => { g.globalAlpha = lanes[i] ? 1 : 0.35; WP.flower(g, x, y, 26, lanes[i] ? C.berry : C.cream, 6, C.sun, t * (lanes[i] ? 1 : 0)); g.globalAlpha = 1; });
          paper(g, circ(...HOLE, 24), C.earth, 0); g.fillStyle = '#1F1630'; g.beginPath(); circ(HOLE[0], HOLE[1], 18)(g); g.fill(); WP.text(g, '1000', HOLE[0], HOLE[1] + 44, 28, C.cream);
          for (const q of leaves) if (q.up) paper(g, WP.leaf(q.s ? 510 : 35, q.y + 22, 52, q.s ? -2.1 : -1.04, 0.42), C.leafLight, 3); else { g.fillStyle = 'rgba(255,248,231,.2)'; g.beginPath(); circ(q.s ? 500 : 45, q.y, 5)(g); g.fill(); }
          g.strokeStyle = C.cream; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); for (const l of LINES.slice(24)) { g.moveTo(l[0], l[1]); g.lineTo(l[2], l[3]); } g.stroke(); SLING.forEach((l, i) => { paper(g, WP.poly(i ? [[415, 682], [359, 806], [415, 772]] : [[130, 682], [186, 806], [130, 772]]), kick[i] ? C.sun : C.berry, 4); });
          g.strokeStyle = 'rgba(255,210,94,.6)'; g.lineWidth = 5; g.beginPath(); g.moveTo(515, 290); g.lineTo(566, 236); g.stroke(); POSTS.forEach(([x, y, r, i]) => toad(g, x, y, r, i, hits[i])); FLIP.forEach((f, i) => { if (f.s > 0) flip(g, f, ang[i]); else { g.save(); g.translate(f.x, f.y); g.scale(-1, 1); flip(g, { x: 0, y: 0 }, ang[i]); g.restore(); } });
          g.fillStyle = C.berry; g.fillRect(530, 964 + charge * 22, 24, 10); if (ready()) { paper(g, rr(526, 700, 32, 160, 12), C.cream, 2); g.fillStyle = C.berry; const q = 148 * charge; g.beginPath(); rr(532, 854 - q, 20, q, 8)(g); g.fill(); } if (saver > 0 && !b.lane) { WP.text(g, 'Safe', 272, 940, 28, saver < 2 && t % 0.4 < 0.2 ? C.berry : C.leafLight); } if (hole <= 0) bug(g, b.x, b.y, b.a); fx.draw(g);
        },
        debug: { side, launch(p) { holding = true; charge = p; launch(); }, get s() { return { b, left, score, over, lane: b.lane, ready: ready(), hole }; } },
      };
    },
  });
})();
