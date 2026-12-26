/* Clay Pot Crash: bounce a conker off the plank to smash the shelves of flowerpots. */
(function () {
  const WP = window.WP, { C, paper, rr, circ, clamp } = WP, W = 640, H = 900, PW = 72, PH = 46, X0 = 32, Y0 = 60, PY = 800;
  const GLAZE = ['', '#C96F4A', '#3F9DB8', '#6B4A8C'], RIM = ['', '#E08A62', '#64BBD2', '#8B68B0'];
  /* The left half of each shelf. 1 to 3 is how many knocks a pot takes. */
  const WALLS = [['1111', '1111', '1111'], ['..11', '.111', '1111', '.111', '..11'], ['1.1.', '1111', '2.2.', '1111'], ['2222', '1..1', '1.11', '1..1', '1111'], ['1212', '2121', '1212', '2121'], ['...2', '..21', '.211', '2111', '1111'], ['2..2', '.11.', '3113', '.11.', '2..2'], ['1111', '.22.', '1111', '.22.', '1111', '3..3'], ['3...', '13..', '113.', '1113', '1111'], ['2323', '1111', '....', '1111', '2323'], ['.333', '3111', '3122', '3111', '.333'], ['3232', '2323', '1111', '3232', '2323', '1111']];
  const GIFT = { wide: ['Long plank!', C.leaf], many: ['Three conkers!', C.berry], slow: ['Slow and steady', '#4F9FCB'], heart: ['Another conker!', '#EE6352'] };
  function pot(g, x, y, k, i, w = PW, h = PH) { const c = GLAZE[k], m = w * 0.06; paper(g, WP.poly([[x + m * 1.8, y + h * 0.3], [x + w - m * 1.8, y + h * 0.3], [x + w - m * 3.4, y + h - 2], [x + m * 3.4, y + h - 2]]), c, 4); paper(g, rr(x + m, y + 3, w - m * 2, h * 0.36, 7), RIM[k], 2); if (k > 1) { g.strokeStyle = C.cream; g.lineWidth = h * 0.07; g.beginPath(); g.moveTo(x + m * 3, y + h * 0.66); for (let j = 1; j < 7; j++) g.lineTo(x + m * 3 + (j * (w - m * 6)) / 6, y + h * (j % 2 ? 0.56 : 0.72)); g.stroke(); } if (i % 5 === 0) WP.flower(g, x + w / 2, y + 1, h * 0.24, C.cream, 5, C.sun, i); }
  function conker(g, x, y, r, a) { paper(g, circ(x, y, r), '#7A3B1D', r * 0.25); g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = '#E8CFA6'; g.beginPath(); WP.oval(0, r * 0.45, r * 0.5, r * 0.32)(g); g.fill(); g.fillStyle = 'rgba(255,255,255,.5)'; g.beginPath(); circ(-r * 0.3, -r * 0.4, r * 0.2)(g); g.fill(); g.restore(); }
  function plank(g, x, y, w) { paper(g, rr(x - w / 2, y, w, 26, 12), '#A97C55', 6); g.fillStyle = C.leaf; g.beginPath(); for (let i = 0; i < w / 14; i++) circ(x - w / 2 + 9 + i * 14, y + 3, 7 + (i % 3))(g); g.fill(); g.strokeStyle = '#8A6244'; g.lineWidth = 2; g.beginPath(); g.moveTo(x - w * 0.35, y + 16); g.lineTo(x + w * 0.1, y + 16); g.moveTo(x, y + 21); g.lineTo(x + w * 0.38, y + 21); g.stroke(); }
  function shed(g, v) { WP.fill(g, v, '#D9C7A3'); g.fillStyle = '#CDB88F'; for (let x = Math.floor(v.l / 80) * 80; x < v.r; x += 80) g.fillRect(x, v.t, 4, v.b - v.t); }
  WP.register({
    id: 'pot-crash', levels: 12, keys: 'left and right arrows move, Space lets the conker go.',
    how: ['Drag to slide the mossy plank.', 'Bounce the conker up to smash every pot.', 'Painted pots need more than one knock.', 'Catch falling seed bags for a helping hand.'],
    view: () => ({ w: W, h: H }),
    art(g, w, h, t, hint) { shed(g, { l: 0, t: 0, r: w, b: h }); const s = h / 5, n = Math.ceil(w / (s * 1.25)) + 1, ox = (w - n * s * 1.25) / 2; for (let j = 0; j < 2; j++) for (let i = 0; i < n; i++) if (!(j === 1 && i === (n >> 1) - 1)) pot(g, ox + i * s * 1.25, s * (0.35 + j * 0.95), 1 + ((i + j) % 3), i + j * 2, s * 1.2, s * 0.8); const q = hint ? Math.abs(Math.sin(t * 2)) : 0.5, x = w / 2 - s * 0.6 + Math.cos(t * 2) * s * 0.5; conker(g, x, h - s * 0.95 - q * s * 1.3, s * 0.27, t * 4); plank(g, x, h - s * 0.62, s * 2); },
    create(api) {
      const lv = api.level, n = api.stage, fx = new WP.Scraps(), pots = []; let px = W / 2, pw = [178, 142, 118][lv - 1], base = pw, balls = [], bags = [], lives = 3, score = 0, over = false, wide = 0, slow = 0, chain = 0, kb = 0, grab = null, luck = 0; const speed = () => ([330, 420, 480][lv - 1] + n * 7) * (slow > 0 ? 0.7 : 1);
      WALLS[n - 1].forEach((r, y) => [...r + [...r].reverse().join('')].forEach((k, x) => { if (k !== '.') pots.push({ x: X0 + x * PW, y: Y0 + y * (PH + 8), k: lv === 1 ? Math.min(2, +k) : +k, i: x + y * 3 }); }));
      const rack = () => { balls = [{ x: px, y: PY - 14, vx: 0, vy: 0, r: 13, a: 0, held: true }]; }; rack(); const free = () => balls.filter((b) => !b.held);
      function go() { for (const b of balls) if (b.held) { b.held = false; const a = -Math.PI / 2 + (Math.random() < 0.5 ? -1 : 1) * 0.45; b.vx = Math.cos(a) * speed(); b.vy = Math.sin(a) * speed(); api.sfx('jump'); } }
      function smash(p, b) { p.k--; chain++; score += 10 * Math.min(chain, 8); api.sfx(p.k ? 'knock' : 'pop', chain % 9); fx.burst(p.x + PW / 2, p.y + PH / 2, [GLAZE[p.k + 1], RIM[p.k + 1], C.earth], p.k ? 4 : 11, 250, 12); if (!p.k) { pots.splice(pots.indexOf(p), 1); luck += 0.2; if (Math.random() < luck - 0.35 && bags.length < 2) { luck = 0; const all = ['wide', 'many', 'slow', ...(lives < 3 ? ['heart'] : [])]; bags.push({ k: all[(Math.random() * all.length) | 0], x: p.x + PW / 2, y: p.y }); } } }
      function gift(k) { api.sfx('good', 2); score += 50; fx.float(px, PY - 40, GIFT[k][0], GIFT[k][1], 34); if (k === 'wide') wide = 15; if (k === 'slow') slow = 10; if (k === 'heart') lives = Math.min(4, lives + 1); if (k === 'many') { const b = free()[0] || balls[0]; if (b.held) go(); const a = Math.atan2(b.vy, b.vx); for (const d of [-0.4, 0.4]) balls.push({ ...b, vx: Math.cos(a + d) * speed(), vy: Math.sin(a + d) * speed() }); } }
      function tick(b, dt) {
        b.x += b.vx * dt; b.y += b.vy * dt; b.a += dt * 5; if (b.x < 14 + b.r) { b.x = 14 + b.r; b.vx = Math.abs(b.vx); api.sfx('knock', 0.4); } if (b.x > W - 14 - b.r) { b.x = W - 14 - b.r; b.vx = -Math.abs(b.vx); api.sfx('knock', 0.4); } if (b.y < 14 + b.r) { b.y = 14 + b.r; b.vy = Math.abs(b.vy); api.sfx('knock', 0.4); }
        for (const p of pots) { const cx = clamp(b.x, p.x + 4, p.x + PW - 4), cy = clamp(b.y, p.y + 3, p.y + PH), dx = b.x - cx, dy = b.y - cy; if (dx * dx + dy * dy >= b.r * b.r) continue; const ox = Math.min(b.x + b.r - p.x, p.x + PW - b.x + b.r), oy = Math.min(b.y + b.r - p.y, p.y + PH - b.y + b.r); if (ox < oy) b.vx = Math.abs(b.vx) * (b.x < p.x + PW / 2 ? -1 : 1); else b.vy = Math.abs(b.vy) * (b.y < p.y + PH / 2 ? -1 : 1); smash(p, b); break; }
        if (b.vy > 0 && b.y + b.r > PY && b.y < PY + 22 && Math.abs(b.x - px) < pw / 2 + b.r * 0.8) { const k = clamp((b.x - px) / (pw / 2), -1, 1), a = -Math.PI / 2 + k * 1.05, s = speed(); b.vx = Math.cos(a) * s; b.vy = Math.sin(a) * s; b.y = PY - b.r; chain = 0; api.sfx('place'); }
        const s = Math.hypot(b.vx, b.vy) || 1, want = speed(); let vx = b.vx / s, vy = b.vy / s; if (Math.abs(vy) < 0.25) { vy = 0.25 * (vy < 0 ? -1 : 1); vx = Math.sign(vx) * Math.sqrt(1 - vy * vy); } b.vx = vx * want; b.vy = vy * want;
      }
      return {
        down(x) { grab = { x, px, moved: 0 }; }, move(x) { if (!grab) return; grab.moved = Math.max(grab.moved, Math.abs(x - grab.x)); px = clamp(grab.px + (x - grab.x) * 1.15, pw / 2 + 12, W - pw / 2 - 12); }, up() { grab = null; go(); }, cancel() { grab = null; }, hover(x) { px = clamp(x, pw / 2 + 12, W - pw / 2 - 12); },
        key(k, on) { if (k === 'ArrowLeft' || k === 'ArrowRight') kb = api.keys.has('ArrowRight') - api.keys.has('ArrowLeft'); if (on && (k === 'Space' || k === 'Enter' || k === 'ArrowUp')) go(); },
        update(dt) {
          fx.update(dt); if (over) return; wide = Math.max(0, wide - dt); slow = Math.max(0, slow - dt); pw += clamp((wide ? base * 1.45 : base) - pw, -240 * dt, 240 * dt); px = clamp(px + kb * 640 * dt, pw / 2 + 12, W - pw / 2 - 12);
          for (const b of balls) if (b.held) { b.x = px; b.y = PY - 14; } else for (let i = 0; i < 2; i++) tick(b, dt / 2); balls = balls.filter((b) => b.y < H + 30); for (const q of bags) { q.y += 170 * dt; if (q.y > PY - 16 && q.y < PY + 30 && Math.abs(q.x - px) < pw / 2 + 22) { q.y = 9999; gift(q.k); } } bags = bags.filter((q) => q.y < H + 40);
          if (!pots.length) { over = true; api.finish({ stars: lives >= 3 ? 3 : lives, passed: true, score: score + lives * 100, title: 'Smashing!', note: lives >= 3 ? 'And you never dropped a conker.' : 'Every pot is in pieces.' }); } else if (!balls.length) { lives--; api.sfx('ouch'); if (lives <= 0) { over = true; api.finish({ stars: 1, score, title: 'Out of conkers', note: `${pots.length} ${pots.length === 1 ? 'pot is' : 'pots are'} still standing.` }); } else rack(); }
          api.hud([['Level', n], ['Points', score], ['Conkers', lives]]);
        },
        draw(g) {
          const v = api.view; shed(g, v); g.fillStyle = 'rgba(122,84,56,.16)'; g.fillRect(0, v.t, W, v.b - v.t); g.fillStyle = '#8A6244'; g.fillRect(0, v.t, 14, v.b - v.t); g.fillRect(W - 14, v.t, 14, v.b - v.t); g.fillRect(0, 0, W, 14);
          const rows = [...new Set(pots.map((p) => p.y))]; for (const y of rows) { g.fillStyle = 'rgba(122,84,56,.35)'; g.fillRect(14, y + PH, W - 28, 4); } for (const p of pots) pot(g, p.x, p.y, p.k, p.i); for (const q of bags) { paper(g, rr(q.x - 24, q.y - 26, 48, 52, 12), GIFT[q.k][1], 4); g.fillStyle = C.cream; g.fillRect(q.x - 24, q.y - 14, 48, 5); WP.text(g, { wide: '↔', many: '×3', slow: '½', heart: '♥' }[q.k], q.x, q.y + 9, 27, C.cream); }
          plank(g, px, PY, pw); for (const b of balls) conker(g, b.x, b.y, b.r, b.a); fx.draw(g); if (balls.some((b) => b.held) && !over) WP.text(g, 'Tap to bounce', W / 2, 640, 40, '#5E4C3A');
        },
        debug: { go, gift, get s() { return { px, balls, pots, lives, over, score, bags }; }, set px(x) { px = clamp(x, pw / 2 + 12, W - pw / 2 - 12); } },
      };
    },
  });
})();
