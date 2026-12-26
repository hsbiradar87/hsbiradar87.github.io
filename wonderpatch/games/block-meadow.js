/* Block Meadow: a side-on building world, 32 squares wide and 18 high, that saves itself. */
(function () {
  const WP = window.WP, { C, paper, rr, circ, oval, leaf, clamp } = WP, W = 32, H = 18, S = 40;
  /* 0 is air. Water is stored as 6 for a source and 20 + n for flow that weakens as it spreads. */
  const MAT = [null, ['Moss', '#4FA38C'], ['Clay', '#C27A5B'], ['Pebble', '#A79BB8'], ['Sand', '#EBCD8E'], ['Plank', '#B98552'], ['Water', '#5DB4D6'], ['Glass', '#CFEBF3'], ['Lantern', '#FFD25E'], ['Brick', '#C5573F'], ['Thatch', '#D9A441'], ['Leaves', '#4E9A57'], ['Flower', '#C8375D']];
  const isW = (v) => v === 6 || v > 20, soft = (v) => v === 0 || isW(v) || v === 12;
  /* join lists the sides that touch the same material: up, right, down, left. Open corners are cut round. */
  function block(g, m, x, y, s, t = 0, night = 0, join = [0, 0, 0, 0]) {
    if (m === 12) { g.strokeStyle = C.leafDark; g.lineWidth = s * 0.09; g.beginPath(); g.moveTo(x + s / 2, y + s); g.lineTo(x + s / 2, y + s * 0.45); g.stroke(); WP.flower(g, x + s / 2, y + s * 0.38, s * 0.33, C.berry, 5); return; }
    const c = MAT[m][1], [u, r, d, l] = join, q = s * (m === 11 || m === 3 ? 0.46 : 0.3), L = (fill, fn) => { g.fillStyle = fill; g.beginPath(); fn(); g.fill(); }, body = () => g.roundRect(x - (l ? 0.5 : 0), y - (u ? 0.5 : 0), s + (r ? 1 : 0), s + (d ? 1 : 0), [u || l ? 0 : q, u || r ? 0 : q, d || r ? 0 : q, d || l ? 0 : q]);
    if (m === 7) { g.save(); g.globalAlpha *= 0.55; L(c, body); g.restore(); L('#fff', () => leaf(x + s * 0.22, y + s * 0.72, s * 0.62, -0.8, 0.12)(g)); return; }
    L(c, body);
    if (m === 1) { L('#2F7F74', () => { for (let i = 0; i < 2; i++) circ(x + s * (0.25 + i * 0.5), y + s * 0.72, s * 0.17)(g); }); L('#A9DDBE', () => { circ(x + s * 0.3, y + s * 0.28, s * 0.07)(g); circ(x + s * 0.72, y + s * 0.36, s * 0.05)(g); }); }
    if (m === 2) { g.strokeStyle = '#A9634A'; g.lineWidth = s * 0.06; g.lineCap = 'round'; g.beginPath(); g.moveTo(x + s * 0.14, y + s * 0.4); g.quadraticCurveTo(x + s * 0.5, y + s * 0.2, x + s * 0.86, y + s * 0.4); g.moveTo(x + s * 0.3, y + s * 0.78); g.quadraticCurveTo(x + s * 0.5, y + s * 0.66, x + s * 0.7, y + s * 0.78); g.stroke(); }
    if (m === 3) L('#C4BAD2', () => { oval(x + s * 0.36, y + s * 0.34, s * 0.24, s * 0.17, -0.2)(g); oval(x + s * 0.68, y + s * 0.72, s * 0.2, s * 0.14, 0.2)(g); });
    if (m === 4) L('#D8B56E', () => { for (const [a, b] of [[0.2, 0.25], [0.65, 0.35], [0.4, 0.7], [0.82, 0.78]]) circ(x + a * s, y + b * s, s * 0.05)(g); });
    if (m === 5) L('#976A3E', () => { for (const k of [0.3, 0.68]) rr(x + s * 0.08, y + s * k, s * 0.84, s * 0.06, 2)(g); circ(x + s * 0.3, y + s * 0.52, s * 0.07)(g); });
    if (m === 8) { L('#A66300', () => { rr(x + s * 0.12, y, s * 0.76, s * 0.13, 4)(g); rr(x + s * 0.12, y + s * 0.87, s * 0.76, s * 0.13, 4)(g); }); L('#FFF3C4', () => leaf(x + s * 0.5, y + s * 0.8, s * (0.56 + night * 0.05 * Math.sin(t * 5)), -Math.PI / 2, 0.42)(g)); }
    if (m === 9) L('#E5A28E', () => { rr(x + s * 0.1, y + s * 0.12, s * 0.8, s * 0.32, s * 0.12)(g); rr(x + s * 0.02, y + s * 0.56, s * 0.42, s * 0.32, s * 0.12)(g); rr(x + s * 0.54, y + s * 0.56, s * 0.42, s * 0.32, s * 0.12)(g); });
    if (m === 10) L('#B98527', () => { for (let i = 0; i < 3; i++) leaf(x + s * (0.2 + i * 0.3), y + s * 0.95, s * 0.8, -Math.PI / 2 + (i - 1) * 0.12, 0.09)(g); });
    if (m === 11) L('#7CC07A', () => { leaf(x + s * 0.12, y + s * 0.5, s * 0.42, -0.6, 0.35)(g); leaf(x + s * 0.5, y + s * 0.88, s * 0.42, -0.6, 0.35)(g); });
  }
  function start(slot) {
    const r = WP.rng(slot * 91 + 4), c = Array(W * H).fill(0), top = [], a = r() * 6, at = (x, y, m) => { if (x >= 0 && x < W && y >= 0) c[y * W + x] = m; };
    for (let x = 0; x < W; x++) { const pond = x > 17 && x < 24; top[x] = Math.round(12 + Math.sin(x * 0.33 + a) * 1.6); if (pond) top[x] = 14; for (let j = top[x]; j < H; j++) at(x, j, pond && j === 14 ? 4 : j === top[x] ? 1 : j < top[x] + 2 ? 2 : 3); }
    for (const x of [18, 19, 20, 21, 22, 23]) at(x, 13, 6); for (const x of [17, 24]) { for (let j = 13; j < top[x]; j++) at(x, j, j === 13 ? 1 : 2); top[x] = Math.min(top[x], 13); }
    for (const x of [3, 28]) { const y = top[x]; for (let j = 1; j < 4; j++) at(x, y - j, 5); for (const [dx, dy] of [[-2, -4], [-1, -4], [0, -4], [1, -4], [2, -4], [-1, -5], [0, -5], [1, -5]]) at(x + dx, y + dy, dx % 2 === 0 && dy === -4 ? 8 : 9); }
    for (let x = 6; x < 32; x += 2 + r.int(3)) if (x < 17 || (x > 24 && x !== 28)) at(x, top[x] - 1, 12); return c;
  }
  const pack = (c) => c.map((v) => v.toString(36)).join('.'), unpack = (s) => { const a = String(s).split('.').map((v) => parseInt(v, 36)); if (a.length !== W * H || a.some((v) => !(v >= 0 && v <= 27 && !(v > 12 && v < 21)))) return null; return a; };

  WP.register({
    id: 'block-meadow', open: true, keys: 'arrows move the marker, Space places, X removes, 1 to 9, 0, - and = pick a block, N changes day and night, Z undoes.',
    how: ['Pick a block and tap to build.', 'The trowel removes blocks. The hand moves the view.', 'Water flows, sand falls and lamps glow at night.', 'Your meadow saves itself.'],
    view: (w, h) => (w > h ? { w: 1290, h: 720 + 116 } : { w: 640, h: 1040 }), repeat: true,
    art(g, w, h, t, hint) {
      const s = h / 7, n = Math.ceil(w / s) + 1; g.fillStyle = C.sky; g.fillRect(0, 0, w, h); paper(g, WP.star(w * 0.82, h * 0.2, s * 0.8, 0.78, 14, t * 0.1), C.sun, 4); WP.cloud(g, w * 0.3, h * 0.17, s * 0.8);
      for (let x = 0; x < n; x++) { block(g, 1, x * s, 5 * s, s, 0, 0, [0, 1, 0, 1]); block(g, 2, x * s, 6 * s, s, 0, 0, [0, 1, 1, 1]); } const ox = Math.floor(w / s / 2) - 2, put = [[0, 4, 9], [1, 4, 9], [3, 4, 9], [0, 3, 9], [1, 3, 7], [3, 3, 9], [2, 3, 9], [0, 2, 10], [1, 2, 10], [2, 2, 10], [3, 2, 10], [1, 1, 10], [2, 1, 10]], k = hint ? Math.floor((t % 5) * 4) : 99;
      put.forEach(([x, y, m], i) => { if (i < k) block(g, m, (ox + x) * s, y * s, s); }); block(g, 12, (ox + 4.6) * s, 4 * s, s); WP.critter(g, 'rabbit', (ox - 0.8) * s, 4.55 * s, s * 0.4, { t }); if (hint) { const p = put[Math.min(k, put.length - 1)]; WP.hand(g, (ox + p[0] + 0.5) * s, (p[1] + 0.5) * s, s * 0.9); }
    },
    /* Pictures for the home screen, drawn from each saved meadow. */
    creations: (D) => [1, 2, 3].filter((n) => D.slots && D.slots[n] && unpack(D.slots[n])).map((n) => ({ name: `Meadow ${n}`, pick() { D.slot = n; }, remove() { delete D.slots[n]; }, draw(g, w, h) { const c = unpack(D.slots[n]), s = Math.max(w / W, h / H); g.fillStyle = D.night ? '#35406F' : C.sky; g.fillRect(0, 0, w, h); g.save(); g.translate((w - W * s) / 2, h - H * s); c.forEach((v, i) => { if (v) { const m = v > 20 ? 6 : v; block(g, m, (i % W) * s, ((i / W) | 0) * s, s + 0.4); } }); g.restore(); } })),
    create(api) {
      const D = api.data; if (!D.slots || typeof D.slots !== 'object') D.slots = {}; let slot = [1, 2, 3].includes(D.slot) ? D.slot : 1, cells, night = !!D.night, dusk = night ? 1 : 0;
      const open = () => { cells = (D.slots[slot] && unpack(D.slots[slot])) || start(slot); undo = []; redo = []; dirty = true; }; let undo = [], redo = [], dirty = false, saveT = 0;
      let mat = 1, tool = 'put', camX = 0, camY = 0, cur = null, stroke = null, tickT = 0, last = null, pan = null, wipe = 0, ui = [];
      const pets = [{ k: 'rabbit', x: 6, y: 0, d: 1, t: 1 }, { k: 'duck', x: 22, y: 0, d: -1, t: 2 }]; const at = (x, y) => (x < 0 || x >= W || y >= H ? 3 : y < 0 ? 0 : cells[y * W + x]); open();
      const fx = new WP.Scraps(), save = () => { D.slots[slot] = pack(cells); D.slot = slot; D.night = night; api.saveData(); dirty = false; };
      let vw, vh, bar; function resize() { vw = Math.min(api.W, W * S); vh = Math.min(H * S, api.H - (api.wide ? 116 : 320)); clampCam(); layout(); } const clampCam = () => { camX = clamp(camX, 0, W * S - vw); camY = clamp(camY, 0, H * S - vh); };
      function layout() {
        ui = []; const z = api.wide ? 62 : 84, gp = 8, per = api.wide ? 12 : 6; bar = vh + 16; const x0 = api.wide ? 6 : (api.W - per * (z + gp) + gp) / 2; for (let i = 0; i < 12; i++) ui.push({ k: 'm', m: i + 1, x: x0 + (i % per) * (z + gp), y: bar + ((i / per) | 0) * (z + gp) + (api.wide ? 16 : 0), w: z, h: z });
        const T = ['dig', 'pan', 'undo', 'redo', 'night', 'slot']; T.forEach((k, i) => ui.push({ k, x: (api.wide ? 12 * (z + gp) + 20 : x0) + i * (z + gp), y: api.wide ? bar + 16 : bar + 2 * (z + gp) + 6, w: z, h: z }));
      }
      const ox = () => (api.W - vw) / 2; function snap() { undo.push(cells.slice()); if (undo.length > 20) undo.shift(); redo = []; }
      function put(x, y, m) { if (x < 0 || y < 0 || x >= W || y >= H) return; const v = cells[y * W + x]; if (v === m || (m === 0 && !v)) return; cells[y * W + x] = m; dirty = true; saveT = 0.4; api.sfx(m === 6 ? 'splash' : m ? 'place' : 'tap'); if (!m && v < 20) fx.burst(ox() + (x + 0.5) * S - camX, (y + 0.5) * S - camY, [MAT[v][1]], 5, 160, 8); }
      function tap(u) {
        api.sfx('tap'); if (u.k === 'm') { mat = u.m; tool = 'put'; } if (u.k === 'dig') tool = 'dig'; if (u.k === 'pan') tool = 'pan';
        if (u.k === 'undo' && undo.length) { redo.push(cells); cells = undo.pop(); dirty = true; saveT = 0.2; } if (u.k === 'redo' && redo.length) { undo.push(cells); cells = redo.pop(); dirty = true; saveT = 0.2; } if (u.k === 'night') { night = !night; dirty = true; saveT = 0.2; }
        if (u.k === 'slot') { save(); slot = (slot % 3) + 1; open(); save(); api.say(`Meadow ${slot} of 3`); }
      }
      function flow() {
        const n = cells.slice(); let ch = false; const set = (i, v) => { if (n[i] !== v) { n[i] = v; ch = true; } };
        for (let y = H - 2; y >= 0; y--) for (let x = 0; x < W; x++) { const i = y * W + x, b = i + W; if (n[i] === 4 && soft(n[b]) && n[b] !== 4) { n[i] = isW(n[b]) ? n[b] : 0; n[b] = 4; ch = true; } if (n[i] === 12 && (n[b] === 0 || isW(n[b]))) { n[i] = 0; ch = true; } }
        for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x, v = n[i]; if (v === 6 || !(v === 0 || v > 20 || v === 12)) continue; let lv = 0; const up = y ? cells[i - W] : 0; if (isW(up)) lv = 7; for (const d of [-1, 1]) { const q = x + d; if (q < 0 || q >= W) continue; const s = cells[i + d]; if (isW(s)) { const under = y + 1 < H ? cells[i + d + W] : 3; if (!(under === 0 || under > 20 || under === 12) ) lv = Math.max(lv, (s === 6 ? 6 : s - 20) - 1); } } if (lv > 0) set(i, 20 + lv); else if (v > 20) set(i, 0); }
        if (ch) { cells = n; dirty = true; saveT = Math.max(saveT, 0.5); }
      }
      const cellAt = (x, y) => [Math.floor((x - ox() + camX) / S), Math.floor((y + camY) / S)]; function paint(x, y) { const [a, b] = cellAt(x, y); if (last) { const n = Math.max(Math.abs(a - last[0]), Math.abs(b - last[1])); for (let i = 1; i <= n; i++) put(Math.round(WP.lerp(last[0], a, i / n)), Math.round(WP.lerp(last[1], b, i / n)), tool === 'dig' ? 0 : mat); } else put(a, b, tool === 'dig' ? 0 : mat); last = [a, b]; }
      resize();
      return {
        resize, down(x, y) { cur = null; const u = ui.find((q) => x >= q.x - 3 && x <= q.x + q.w + 3 && y >= q.y - 3 && y <= q.y + q.h + 3); if (u) { tap(u); return; } if (y > vh || x < ox() || x > ox() + vw) return; if (tool === 'pan') { pan = [x, y, camX, camY]; return; } snap(); stroke = 1; last = null; paint(x, y); },
        move(x, y) { if (pan) { camX = pan[2] - x + pan[0]; camY = pan[3] - y + pan[1]; clampCam(); } else if (stroke && y < vh) paint(x, y); }, up() { stroke = pan = last = null; }, cancel() { stroke = pan = last = null; },
        key(k, on) {
          if (!on) return; const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[k]; if (!cur) cur = { x: Math.floor((camX + vw / 2) / S), y: Math.floor((camY + vh / 2) / S) }; else if (d) { cur.x = clamp(cur.x + d[0], 0, W - 1); cur.y = clamp(cur.y + d[1], 0, H - 1); }
          camX = clamp(camX, (cur.x + 2) * S - vw, (cur.x - 1) * S); camY = clamp(camY, (cur.y + 2) * S - vh, (cur.y - 1) * S); clampCam(); if (k === 'Space' || k === 'Enter') { snap(); put(cur.x, cur.y, mat); } if (k === 'x') { snap(); put(cur.x, cur.y, 0); } const i = '1234567890-='.indexOf(k); if (k.length === 1 && i >= 0) { mat = i + 1; tool = 'put'; } if (k === 'n') tap({ k: 'night' }); if (k === 'z') tap({ k: 'undo' });
        },
        update(dt) {
          fx.update(dt); dusk += ((night ? 1 : 0) - dusk) * Math.min(1, dt * 3); tickT += dt; if (tickT > 0.14) { tickT = 0; flow(); } if (dirty) { saveT -= dt; if (saveT <= 0 && !stroke) save(); }
          for (const p of pets) { p.t -= dt; if (p.t < 0) { p.t = 1 + Math.random() * 3; p.d = Math.random() < 0.3 ? 0 : Math.random() < 0.5 ? -1 : 1; } const top = (x, y) => { let j = clamp(Math.round(y), 0, H - 1); while (j > 0 && !soft(at(x, j))) j--; while (j < H - 1 && soft(at(x, j + 1))) j++; return j; }; const nx = clamp(p.x + p.d * dt * 1.3, 0.5, W - 0.5), ty = top(Math.floor(nx), p.y); if (p.y - ty > 1.6) p.d *= -1; else p.x = nx; const q = top(Math.floor(p.x), p.y); p.y += (q - p.y) * Math.min(1, dt * 9); }
          api.hud([['Meadow', slot], ['Block', tool === 'dig' ? 'Trowel' : tool === 'pan' ? 'Hand' : MAT[mat][0]]]);
        },
        draw(g) {
          const v = api.view, t = api.t; g.fillStyle = '#A9D3A0'; g.fillRect(v.l, v.t, v.r - v.l, v.b - v.t); const sky = WP.mix('#BFE3F2', '#2B3560', dusk); g.fillStyle = sky; g.fillRect(v.l, v.t, v.r - v.l, vh - v.t); g.save(); g.beginPath(); g.rect(v.l, v.t, v.r - v.l, vh - v.t); g.clip();
          const sy = 90 + dusk * 400; paper(g, WP.star(api.W * 0.8, sy, 50, 0.78, 14, t * 0.08), C.sun, 4); if (dusk > 0.02) { g.globalAlpha = dusk; paper(g, (p) => { const X = api.W * 0.78, Y = 90; p.arc(X, Y, 44, 0.5, 4.6); p.quadraticCurveTo(X - 14, Y + 14, X + 38, Y + 21); }, '#FFF3C4', 3); g.fillStyle = '#FFF3C4'; for (let i = 0; i < 24; i++) { g.beginPath(); circ(v.l + ((i * 197) % (v.r - v.l)), 20 + ((i * 83) % 300), 2 + (i % 3))(g); g.fill(); } g.globalAlpha = 1; } WP.cloud(g, api.W * 0.25 - camX * 0.1, 100, 44, WP.mix('#FFFDF6', '#5A6694', dusk));
          g.translate(ox() - camX, -camY);
          for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const m = cells[y * W + x]; if (!m) continue; const X = x * S, Y = y * S; if (X > camX + vw || X + S < camX || Y > camY + vh) continue; if (isW(m)) { const lv = m === 6 ? 7 : m - 20, top = isW(at(x, y - 1)) ? 0 : S * (0.12 + (7 - lv) * 0.1); g.fillStyle = 'rgba(70,165,205,.78)'; g.fillRect(X, Y + top + (top ? Math.sin(t * 3 + x) * 2 : 0), S + 0.6, S - top + 0.6); g.fillStyle = 'rgba(255,255,255,.55)'; if (top) g.fillRect(X + 6, Y + top + 5 + Math.sin(t * 3 + x) * 2, S * 0.4, 3); } else { if (m !== 12 && m !== 7 && !soft(at(x, y - 1)) && !soft(at(x, y + 1)) && !soft(at(x - 1, y)) && !soft(at(x + 1, y))) { g.fillStyle = WP.dark(MAT[m][1], 0.25); g.fillRect(X, Y, S + 0.6, S + 0.6); } const same = (a, b) => at(a, b) === m && b >= 0 && a >= 0 && a < W; block(g, m, X, Y, S, t, dusk, [same(x, y - 1), same(x + 1, y), y === H - 1 || same(x, y + 1), same(x - 1, y)]); } }
          for (const p of pets) WP.critter(g, p.k, p.x * S, p.y * S + S * 0.58 - Math.abs(Math.sin(t * 7)) * (p.d ? 5 : 0), S * 0.42, { t, look: p.d, mood: night && !p.d ? 'sleep' : 'happy' });
          if (dusk > 0.02) { g.fillStyle = `rgba(22,26,60,${0.42 * dusk})`; g.fillRect(-3000, -3000, 9000, 9000); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < W * H; i++) if (cells[i] === 8) { const X = ((i % W) + 0.5) * S, Y = (((i / W) | 0) + 0.5) * S, q = g.createRadialGradient(X, Y, 4, X, Y, S * 3.2); q.addColorStop(0, `rgba(255,200,90,${0.55 * dusk})`); q.addColorStop(1, 'rgba(255,200,90,0)'); g.fillStyle = q; g.fillRect(X - S * 3.2, Y - S * 3.2, S * 6.4, S * 6.4); } g.globalCompositeOperation = 'source-over'; }
          if (cur) { g.strokeStyle = C.berry; g.lineWidth = 5; g.strokeRect(cur.x * S + 1, cur.y * S + 1, S - 2, S - 2); } g.restore(); fx.draw(g);
          paper(g, (p) => p.rect(v.l, vh, v.r - v.l, v.b - vh + 20), C.cream, -0); for (const u of ui) { const sel = (u.k === 'm' && tool === 'put' && mat === u.m) || (u.k === 'dig' && tool === 'dig') || (u.k === 'pan' && tool === 'pan'), off = (u.k === 'undo' && !undo.length) || (u.k === 'redo' && !redo.length), z = u.w; paper(g, rr(u.x, u.y, z, z, 16), sel ? C.marigold : '#EADDBF', 4); g.globalAlpha = off ? 0.35 : 1; const cx = u.x + z / 2, cy = u.y + z / 2; if (u.k === 'm') { if (u.m === 6) { g.fillStyle = MAT[6][1]; g.beginPath(); g.moveTo(cx, u.y + z * 0.17); g.quadraticCurveTo(cx + z * 0.42, cy + z * 0.3, cx, u.y + z * 0.82); g.quadraticCurveTo(cx - z * 0.42, cy + z * 0.3, cx, u.y + z * 0.17); g.fill(); } else { g.save(); g.beginPath(); rr(u.x + z * 0.18, u.y + z * 0.18, z * 0.64, z * 0.64, 8)(g); g.clip(); block(g, u.m, u.x + z * 0.18, u.y + z * 0.18, z * 0.64); g.restore(); } } else icon(g, u.k, cx, cy, z * 0.3); g.globalAlpha = 1; if (sel) { g.strokeStyle = C.soil; g.lineWidth = 4; g.beginPath(); rr(u.x, u.y, z, z, 16)(g); g.stroke(); } }
        },
        save, debug: { put, flow, snap, get cells() { return cells; }, save },
      };
      function icon(g, k, x, y, r) {
        g.strokeStyle = C.soil; g.fillStyle = C.soil; g.lineWidth = r * 0.26; g.lineCap = g.lineJoin = 'round'; g.beginPath();
        if (k === 'undo' || k === 'redo') { const s = k === 'undo' ? 1 : -1; g.arc(x, y + r * 0.2, r * 0.75, s > 0 ? Math.PI * 1.1 : -Math.PI * 0.1, s > 0 ? Math.PI * 0.4 : Math.PI * 0.6, s < 0); g.moveTo(x - s * r * 1.1, y - r * 0.5); g.lineTo(x - s * r * 0.75, y); g.lineTo(x - s * r * 0.15, y - r * 0.3); g.stroke(); }
        if (k === 'dig') { g.moveTo(x + r, y - r); g.lineTo(x + r * 0.2, y - r * 0.2); g.stroke(); g.fillStyle = '#7C8A92'; g.beginPath(); WP.poly([[x + r * 0.5, y + r * 0.2], [x - r * 0.2, y - r * 0.5], [x - r, y + r]])(g); g.fill(); }
        if (k === 'pan') { g.beginPath(); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { g.moveTo(x, y); g.lineTo(x + a * r, y + b * r); g.moveTo(x + a * r * 0.65 + b * r * 0.35, y + b * r * 0.65 + a * r * 0.35); g.lineTo(x + a * r, y + b * r); g.lineTo(x + a * r * 0.65 - b * r * 0.35, y + b * r * 0.65 - a * r * 0.35); } g.stroke(); }
        if (k === 'night') { if (night) paper(g, WP.star(x, y, r * 1.15, 0.7, 10), C.sun, 2); else { g.fillStyle = '#4A548C'; g.beginPath(); g.arc(x, y, r, 0.6, 4.5); g.quadraticCurveTo(x - r * 0.3, y + r * 0.3, x + r * 0.82, y + r * 0.56); g.fill(); } }
        if (k === 'slot') WP.text(g, slot + '/3', x, y, r * 1.5);
      }
    },
  });
})();
