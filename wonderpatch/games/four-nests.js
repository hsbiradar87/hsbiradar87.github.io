/* Four Nests: a dice race round a square path of 40 steps, with home paths running in from the corners. */
(function () {
  const WP = window.WP, { C, paper, rr, circ, leaf } = WP, S = 60, KIND = ['fox', 'duck', 'frog', 'cat'], COL = ['#DE7437', '#F5B82E', '#58A05A', '#5F7FC0'], NAME = ['Fox', 'Duck', 'Frog', 'Cat'];
  const loop = []; for (let i = 0; i < 10; i++) loop.push([i, 0]); for (let i = 0; i < 10; i++) loop.push([10, i]); for (let i = 0; i < 10; i++) loop.push([10 - i, 10]); for (let i = 0; i < 10; i++) loop.push([0, 10 - i]);
  const DIR = [[1, 1], [-1, 1], [-1, -1], [1, -1]], CORNER = [[0, 0], [10, 0], [10, 10], [0, 10]], NEST = [[5, 2.35], [7.65, 5], [5, 7.65], [2.35, 5]];
  /* A bird's step: -1 in the nest, 0 to 39 on the loop, 40 to 43 on the home path. 43 is home. */
  const where = (p, s, i) => { if (s < 0) { const [x, y] = NEST[p]; return [x + (i % 2 ? 0.52 : -0.52), y + (i > 1 ? 0.5 : -0.5)]; } if (s < 40) return loop[(p * 10 + s) % 40]; const k = s - 39; return [CORNER[p][0] + DIR[p][0] * k, CORNER[p][1] + DIR[p][1] * k]; };
  const PIPS = [[], [[0, 0]], [[-1, -1], [1, 1]], [[-1, -1], [0, 0], [1, 1]], [[-1, -1], [1, -1], [-1, 1], [1, 1]], [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]]];
  function die(g, x, y, s, n, a = 0) { g.save(); g.translate(x, y); g.rotate(a); paper(g, rr(-s / 2, -s / 2, s, s, s * 0.24), C.cream, 6); g.fillStyle = C.soil; g.beginPath(); for (const [p, q] of PIPS[n]) circ(p * s * 0.26, q * s * 0.26, s * 0.09)(g); g.fill(); g.restore(); }
  function board(g, t) {
    const o = S / 2; paper(g, rr(-26, -26, 11 * S + 52, 11 * S + 52, 46), '#8A6244', 10); g.fillStyle = '#A5D195'; g.beginPath(); rr(S + 3, S + 3, 9 * S - 6, 9 * S - 6, 22)(g); g.fill();
    for (let p = 0; p < 4; p++) { const [x, y] = NEST[p]; paper(g, circ(x * S + o, y * S + o, 78), WP.dark(COL[p], 0.12), 5); g.strokeStyle = 'rgba(255,248,231,.5)'; g.lineWidth = 4; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(x * S + o, y * S + o, 70 - i * 6, i * 2 + 0.4, i * 2 + 2); g.stroke(); } }
    loop.forEach(([x, y], i) => { const p = i % 10 === 0 ? i / 10 : -1; paper(g, rr(x * S + 4, y * S + 4, S - 8, S - 8, 15), p >= 0 ? COL[p] : i % 2 ? C.cream : '#F1E3C2', 3); if (p >= 0) { g.fillStyle = C.cream; g.beginPath(); WP.star(x * S + o, y * S + o, 19, 0.52)(g); g.fill(); } });
    for (let p = 0; p < 4; p++) for (let k = 1; k < 5; k++) { const x = CORNER[p][0] + DIR[p][0] * k, y = CORNER[p][1] + DIR[p][1] * k; paper(g, circ(x * S + o, y * S + o, k === 4 ? 27 : 22), k === 4 ? COL[p] : WP.light(COL[p], 0.35), 3); if (k === 4) { g.fillStyle = C.cream; g.beginPath(); leaf(x * S + o - 12, y * S + o + 10, 32, -0.7, 0.4)(g); g.fill(); } }
    WP.flower(g, 5 * S + o, 5 * S + o, 30, C.berry, 7, C.sun, t * 0.2);
  }
  WP.register({
    id: 'four-nests', keys: 'Space rolls the dice, left and right choose a piece, Space moves it.',
    how: ['Tap the dice to roll.', 'A six lets an animal out of its nest, and you roll again.', 'Land on others to send them back to their nest. Stars are safe.', 'First to bring everyone home wins.'],
    modes: [['c1', 'You and 1 computer'], ['c3', 'You and 3 computers'], ['f2', '2 people'], ['f4', '4 people']],
    view: (w, h) => (w > h ? { w: 1010, h: 740 } : { w: 740, h: 1000 }),
    art(g, w, h, t, hint) { g.fillStyle = '#F3D08A'; g.fillRect(0, 0, w, h); const k = (h * 1.02) / 660; g.save(); g.translate(w / 2, h / 2); g.rotate(-0.08); g.scale(k, k); g.translate(-330, -330); board(g, t); const s = hint ? Math.floor(t * 3) % 12 : 5, q = where(0, s, 0); WP.critter(g, 'duck', 330 + 180, 330 - 20, 26, {}); WP.critter(g, 'frog', 330, 330 + 170, 26, {}); WP.critter(g, 'cat', 150, 330, 26, {}); WP.critter(g, 'fox', q[0] * S + 30, q[1] * S + 22, 32, { t }); die(g, 330, 330, 110, hint ? 1 + (Math.floor(t * 1.5) % 6) : 6, 0.2); g.restore(); },
    create(api) {
      const mode = api.mode || 'c1', seats = { c1: [1, 0, 2, 0], c3: [1, 2, 2, 2], f2: [1, 0, 1, 0], f4: [1, 1, 1, 1] }[mode] || [1, 0, 2, 0], people = seats.filter((v) => v === 1).length, N = api.level === 1 ? 2 : 4, fx = new WP.Scraps();
      let pos = [0, 1, 2, 3].map(() => Array(N).fill(-1)), turn = 0, roll = 0, phase = 'roll', sixes = 0, t = 0, anim = null, spin = 0, over = false, pick = 0, msg = '', dx, dy, bx, by, tries = 0;
      const r = api.run; if (r) { if (!(Array.isArray(r.pos) && r.pos.length === 4 && r.pos.every((l) => l.length >= 2 && l.length <= 4 && l.every((v) => Number.isInteger(v) && v >= -1 && v <= 43)) && seats[r.turn])) throw new Error('bad save'); pos = r.pos.map((l) => [...l]); turn = r.turn; }
      const resize = () => { if (api.wide) { bx = 40; by = 40; dx = 880; dy = 370; } else { bx = 40; by = 38; dx = 370; dy = 875; } }; resize();
      const M = pos[0].length, can = (p, i, n) => { const s = pos[p][i]; return s < 0 ? n === 6 : s + n <= 43; }, opts = () => pos[turn].map((_, i) => i).filter((i) => can(turn, i, roll)), state = () => (over ? null : { pos, turn });
      const next = () => { sixes = tries = 0; do turn = (turn + 1) % 4; while (!seats[turn]); phase = 'roll'; t = 0; api.keep(state()); };
      function throwDie(force) { if (phase !== 'roll' || over) return; phase = 'spin'; t = 0; tries++; const allHome = pos[turn].every((s) => s < 0 || s === 43); roll = force || 1 + ((Math.random() * 6) | 0); if (!force && allHome && roll !== 6 && Math.random() < 0.28) roll = 6; api.sfx('roll'); }
      function afterRoll() { if (roll === 6) sixes++; const o = opts(); if (!o.length) { phase = 'wait'; msg = 'No move'; t = 0; return; } phase = 'choose'; t = 0; pick = o[0]; const same = o.every((i) => pos[turn][i] === pos[turn][o[0]]); if (same) move(o[0]); else if (seats[turn] === 2) phase = 'think'; }
      function move(i) { if (!can(turn, i, roll)) { api.sfx('no'); return; } const from = pos[turn][i], path = from < 0 ? [0] : Array.from({ length: roll }, (_, k) => from + k + 1); anim = { p: turn, i, path, k: 0, t: 0, from }; phase = 'move'; }
      function landed() {
        const { p, i } = anim, s = pos[p][i]; anim = null; let again = roll === 6 && sixes < 3;
        if (s < 40) { const c = (p * 10 + s) % 40; if (c % 10) for (let q = 0; q < 4; q++) if (q !== p && seats[q]) pos[q].forEach((v, j) => { if (v >= 0 && v < 40 && (q * 10 + v) % 40 === c) { pos[q][j] = -1; api.sfx('bump'); const w = loop[c]; fx.burst(bx + w[0] * S + 30, by + w[1] * S + 30, [COL[q], C.cream], 16, 300, 11); fx.float(bx + w[0] * S + 30, by + w[1] * S, 'Back to the nest!', C.berry, 32); } }); }
        if (s === 43) { api.sfx('good', 3); const w = where(p, 43, 0); fx.burst(bx + w[0] * S + 30, by + w[1] * S + 30, [COL[p], C.sun, C.cream], 22, 320, 12); }
        if (pos[p].every((v) => v === 43)) { over = true; const solo = people === 1, won = p === 0; api.finish({ stars: !solo || won ? 3 : pos[0].filter((v) => v === 43).length >= M / 2 ? 2 : 1, score: solo && won ? 1 : 0, title: solo ? (won ? 'All home! You win!' : `${NAME[p]} got home first`) : `${NAME[p]} wins!`, note: solo && !won ? 'A good race. Try again?' : 'Everyone is back safe.' }); return; }
        if (again) { phase = 'roll'; t = 0; api.keep(state()); } else next();
      }
      function brain() { const o = opts(); const val = (i) => { const s = pos[turn][i], e = s < 0 ? 0 : s + roll; let v = e * 0.1; if (s < 0) v += 14; if (e === 43) v += 30; if (e >= 40 && s < 40) v += 12; if (e < 40) { const c = (turn * 10 + e) % 40; if (c % 10 === 0) v += 6; else for (let q = 0; q < 4; q++) if (q !== turn && seats[q]) for (const z of pos[q]) { if (z < 0 || z > 39) continue; const d = (c - ((q * 10 + z) % 40) + 40) % 40; if (d === 0) v += api.level === 1 ? 2 : 18; else if (d <= 6) v -= api.level * 1.6; } } return v + Math.random() * (4 - api.level) * 3; }; return o.sort((a, b) => val(b) - val(a))[0]; }
      const mine = () => seats[turn] === 1;
      return {
        resize, getState: () => (phase === 'roll' ? state() : null),
        down(x, y) { if (!mine()) return; if (phase === 'roll') { if (Math.abs(x - dx) < 125 && Math.abs(y - dy) < 105) throwDie(); } else if (phase === 'choose') { let best = null, bd = 60; for (const i of opts()) { const [a, b] = where(turn, pos[turn][i], i), d = Math.hypot(x - (bx + a * S + 30), y - (by + b * S + 30)); if (d < bd) { bd = d; best = i; } } if (best !== null) move(best); } },
        key(k, on) { if (!on || !mine()) return; if (k === 'Space' || k === 'Enter') { if (phase === 'roll') throwDie(); else if (phase === 'choose') move(pick); } if (phase === 'choose' && /Left|Right/.test(k)) { const o = opts(); pick = o[(o.indexOf(pick) + (k === 'ArrowRight' ? 1 : o.length - 1)) % o.length]; api.sfx('tap'); } },
        update(dt) {
          fx.update(dt); if (over) return; t += dt; if (phase === 'spin') { spin += dt; if (t > 0.5) afterRoll(); } else if (phase === 'roll' && !mine() && t > 0.55) throwDie(); else if (phase === 'think' && t > 0.45) move(brain()); else if (phase === 'wait' && t > 0.8) { msg = ''; if (roll === 6 && sixes < 3) { phase = 'roll'; t = 0; } else next(); }
          else if (phase === 'move') { anim.t += dt * (anim.from < 0 ? 3 : 6.5); if (anim.t >= 1) { anim.t = 0; anim.from = pos[anim.p][anim.i] = anim.path[anim.k++]; api.sfx('pop', anim.k); if (anim.k >= anim.path.length) landed(); } }
          api.hud([['Turn', seats[turn] === 1 ? (people === 1 ? 'You' : NAME[turn]) : NAME[turn]], ['Home', `${pos[people === 1 ? 0 : turn].filter((v) => v === 43).length}/${M}`]]);
        },
        draw(g) {
          const v = api.view; g.fillStyle = '#F3D08A'; g.fillRect(v.l, v.t, v.r - v.l, v.b - v.t); WP.hills(g, v.l, v.r, v.b - (v.b - v.t) * 0.28, v.b, '#E9BE6C', 26, 170); g.save(); g.translate(bx, by); board(g, api.t); const o = phase === 'choose' && mine() ? opts() : [], list = [];
          for (let p = 0; p < 4; p++) if (seats[p]) pos[p].forEach((s, i) => { let [x, y] = where(p, s, i), up = 0; const same = s >= 0 ? pos[p].filter((q, j) => q === s && j < i).length : 0; x += same * 0.17; y -= same * 0.17; if (anim && anim.p === p && anim.i === i) { const [a, b] = where(p, anim.path[anim.k], i); x += (a - x) * anim.t; y += (b - y) * anim.t; up = Math.sin(anim.t * Math.PI) * 26; } if (p === turn && o.includes(i)) up = Math.abs(Math.sin(api.t * 6)) * 12; list.push([x * S + 30, y * S + 30, up, p, i]); }); list.sort((a, b) => a[1] - b[1]);
          for (const [x, y, up, p, i] of list) { const can2 = p === turn && o.includes(i); g.fillStyle = 'rgba(51,41,31,.25)'; g.beginPath(); WP.oval(x, y + 20, 22, 8)(g); g.fill(); if (can2) { g.strokeStyle = i === pick ? C.berry : C.soil; g.lineWidth = 5; g.beginPath(); circ(x, y, 33)(g); g.stroke(); } paper(g, circ(x, y - up + 1, 25), C.cream, 2); g.strokeStyle = COL[p]; g.lineWidth = 5; g.beginPath(); circ(x, y - up + 1, 25)(g); g.stroke(); WP.critter(g, KIND[p], x, y - up - 1, 17, { t: api.t + i, mood: pos[p][i] === 43 ? 'happy' : pos[p][i] < 0 ? 'sleep' : 'happy' }); } g.restore();
          paper(g, rr(dx - 120, dy - 100, 240, 200, 34), COL[turn], 7); const rolling = phase === 'spin', w = phase === 'roll' && mine() ? 1 + Math.sin(api.t * 6) * 0.04 : 1; die(g, dx, dy - 14, 108 * w, rolling ? 1 + (Math.floor(api.t * 16) % 6) : roll || 6, rolling ? spin * 14 : 0); const s = msg || (phase === 'roll' ? (mine() ? 'Tap to roll' : `${NAME[turn]} rolls`) : phase === 'choose' ? 'Pick one' : ''); if (s) { paper(g, rr(dx - 92, dy + 56, 184, 38, 14), C.cream, 2); WP.text(g, s, dx, dy + 75, 25); } fx.draw(g);
        },
        debug: { throwDie, move, opts, get s() { return { pos, turn, phase, roll, over, seats, sixes }; } },
      };
    },
  });
})();
