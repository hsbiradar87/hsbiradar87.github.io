/* The home screen, the play screen, pausing, results, players and the grown-ups area. */
(function () {
  const WP = window.WP, { C, clamp } = WP, store = WP.store, sound = WP.sound;
  const $ = (id) => document.getElementById(id);
  const cfg = window.WP_PAGE || {};           // { game: 'river-dash' } on a single-game page
  const root = cfg.root || '../';
  const host = WP.host || null;                 // set by core/host-crazygames.js on portal builds
  const hosted = /^https?:$/.test(location.protocol) && !cfg.single && !cfg.android && !host;
  const canTalk = 'speechSynthesis' in window;

  const svg = (d, extra = '') => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" ${extra}>${d}</svg>`;
  const I = {
    pause: svg('<path d="M8 5v14M16 5v14"/>'), play: svg('<path d="M7 4.5 19 12 7 19.5z" fill="currentColor"/>'),
    sound: svg('<path d="M4 9.5v5h3.5L12 18.500V5.500L7.500 9.500zM16 9a4.500 4.500 0 0 1 0 6M18.500 6.500a8 8 0 0 1 0 11"/>'),
    mute: svg('<path d="M4 9.500v5h3.500L12 18.500V5.500L7.500 9.500zM16.500 9.500l5 5M21.500 9.500l-5 5"/>'),
    home: svg('<path d="M4 11.500 12 4.500l8 7M6.500 10v9h11v-9"/>'), again: svg('<path d="M19 12a7 7 0 1 1-2.200-5.100M19 4v4.500h-4.500"/>'),
    left: svg('<path d="M15 5 7.500 12l7.500 7"/>'), right: svg('<path d="m9 5 7.500 7L9 19"/>'), up: svg('<path d="m5 15 7-7.500 7 7.500"/>'), down: svg('<path d="m5 9 7 7.500L19 9"/>'),
    heart: svg('<path d="M12 20C2 13.500 3.500 5 8.200 5c2 0 3.100 1.200 3.800 2.500C12.700 6.200 13.800 5 15.800 5 20.500 5 22 13.500 12 20z"/>'), bulb: svg('<path d="M9 17c0-2.500-3-3.800-3-7.500a6 6 0 0 1 12 0c0 3.700-3 5-3 7.500zM10 21h4"/>'),
    talk: svg('<path d="M4 5h16v11h-9l-4.500 4v-4H4zM8.500 10.500h7"/>'), grown: svg('<circle cx="9" cy="7" r="3.200"/><path d="M3.500 20c0-9 11-9 11 0M18 11.500v0M15.800 20c0-6 5.200-6 5.200 0"/><circle cx="18.400" cy="12.300" r="1.600"/>'),
  };
  const starSvg = (on, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2.300 2.900 6.200 6.800.8-5 4.700 1.300 6.700-6-3.300-6 3.300L7.300 14l-5-4.700 6.800-.8z" fill="${on ? '#F5A623' : 'none'}" stroke="${on ? '#A66300' : '#A08B70'}" stroke-width="1.700" stroke-linejoin="round" ${on ? '' : 'stroke-dasharray="2.500 2.500"'}/></svg>`;

  document.body.innerHTML = `
  <main id="home" hidden><header class="scene"><canvas id="sky" aria-hidden="true"></canvas>
    <div class="top"><button class="me" id="me"></button><div class="gap"></div><button class="icon" id="homeMute"></button><button class="icon" id="grown" aria-label="Grown-ups">${I.grown}</button></div>
    <h1>Wonderpatch</h1></header>
    <div class="bed"><div class="packets" id="packets"></div><div class="foot"><button class="btn" id="install" hidden>Install the app</button><p>${cfg.android ? 'Every game is free, for ever. No sign-up.' : 'No ads. No sign-up. Works offline once installed.'}</p></div></div></main>
  <section id="play" hidden><canvas id="stage" tabindex="0"></canvas>
    <div id="bar"><button class="icon" id="pause" aria-label="Pause">${I.pause}</button><div id="hud" aria-live="off"></div><button class="icon" id="bulb" aria-label="Hint" hidden>${I.bulb}</button><button class="icon" id="mute"></button></div><div id="pad"></div></section>
  <div id="sheets"></div><div id="note" role="status" hidden></div>`;

  WP.reduced = false;
  const setCalm = () => { WP.reduced = store.state.calm || matchMedia('(prefers-reduced-motion: reduce)').matches; };
  let noteTimer = 0;
  WP.notice = (t) => { $('note').textContent = t; $('note').hidden = false; clearTimeout(noteTimer); noteTimer = setTimeout(() => { $('note').hidden = true; }, 5000); };

  /* ---------- small helpers ---------- */
  function el(html) { const d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstElementChild; }
  function sizeCanvas(c, w, h) { const d = Math.min(2, window.devicePixelRatio || 1); c.width = Math.round(w * d); c.height = Math.round(h * d); const g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); return g; }
  function face(kind, size) { const c = document.createElement('canvas'), g = sizeCanvas(c, size, size); const tall = WP.CAST[kind].ear === 'long'; WP.critter(g, kind, size / 2, size * (tall ? 0.68 : 0.57), size * (tall ? 0.28 : 0.33)); return c; }
  let sheet = null, sheetLoop = 0, backTo = null;
  function closeSheet() { cancelAnimationFrame(sheetLoop); if (!sheet) return; sheet.remove(); sheet = null; $('home').inert = $('play').inert = false; if (backTo && document.contains(backTo)) backTo.focus({ preventScroll: true }); backTo = null; }
  function openSheet(html, label, opt = {}) {
    const from = sheet ? backTo : document.activeElement; if (sheet) { cancelAnimationFrame(sheetLoop); sheet.remove(); }
    backTo = from; sheet = el(`<div class="veil"><div class="sheet ${opt.wide ? 'wide' : ''}" role="dialog" aria-modal="true" aria-label="${label}">${html}</div></div>`);
    $('sheets').append(sheet); $('home').inert = $('play').inert = true;
    sheet.onEsc = opt.esc; if (opt.esc) sheet.addEventListener('click', (e) => { if (e.target === sheet) opt.esc(); });
    const first = sheet.querySelector('[data-first]') || sheet.querySelector('button'); if (first) first.focus({ preventScroll: true });
    return { q: (s) => sheet.querySelector(s), on: (s, fn) => sheet.querySelectorAll(s).forEach((b) => b.addEventListener('click', (e) => { sound.unlock(); sound.play('tap'); fn(b, e); })) };
  }

  /* ---------- home ---------- */
  function paintMute() { for (const b of [$('mute'), $('homeMute')]) { b.innerHTML = sound.muted ? I.mute : I.sound; b.setAttribute('aria-label', sound.muted ? 'Turn sound on' : 'Turn sound off'); } }
  function toggleMute() { sound.unlock(); sound.muted = !sound.muted; store.state.muted = sound.muted; if (sound.muted && 'speechSynthesis' in window) speechSynthesis.cancel(); store.save(); paintMute(); }
  $('mute').onclick = $('homeMute').onclick = toggleMute;
  let homeLoop = 0;
  function drawHome() {
    const p = store.player(), me = $('me'); me.replaceChildren(face(p.avatar, 46)); me.append(p.nickname); me.append(el(`<span class="stars">${starSvg(true)}${p.stars}</span>`)); me.setAttribute('aria-label', `${p.nickname}, ${p.stars} stars. Change player`);
    const box = $('packets'); box.replaceChildren();
    const heading = (t) => box.append(el(`<h2 class="group">${t}</h2>`)), age = p.age, start = !Object.values(p.games).some((q) => q.rounds || q.seen) ? ['garden-fit', 'river-dash', 'sky-steps'][age - 1] : '';
    let group = ''; const list = []; if (p.favs.length) list.push(['Favourites', p.favs]); const made = Object.keys(WP.catalog).filter((id) => WP.games[id].creations && Object.hasOwn(p.games, id)).flatMap((id) => WP.games[id].creations(p.games[id].data).map((c) => [id, c]));
    if (list.length) { heading('Favourites'); for (const id of p.favs) packet(id); }
    if (made.length) { heading('My creations'); for (const [id, c] of made) { const b = el(`<button class="packet made" data-made="${id}"><canvas aria-hidden="true"></canvas><b>${c.name}</b><span>${WP.catalog[id].name}</span><div class="got"></div></button>`); try { c.draw(sizeCanvas(b.querySelector('canvas'), 240, 240), 240, 240); } catch (e) { continue; } b.onclick = () => { sound.unlock(); sound.play('tap'); if (c.pick) c.pick(); openGame(id); }; box.append(b); } }
    for (const id of Object.keys(WP.catalog)) { if (WP.catalog[id].group !== group) { group = WP.catalog[id].group; heading(group); } const b = packet(id); b.dataset.game = id; if (id === start) { b.classList.add('try'); b.append(el('<em>Try this one!</em>')); } }
    function packet(id) {
      const m = WP.catalog[id];
      const s = Object.hasOwn(p.games, id) ? p.games[id] : null, n = s ? s.bestStars : 0, open = WP.games[id].open;
      const b = el(`<button class="packet"><canvas aria-hidden="true"></canvas><b>${m.name}</b><span>${m.line}</span><div class="got" aria-label="${open ? '' : n + ' of 3 stars'}">${open ? '' : [1, 2, 3].map((i) => starSvg(i <= n)).join('')}</div></button>`);
      const g = sizeCanvas(b.querySelector('canvas'), 240, 240); card(g, id, 240);
      b.onclick = () => { sound.unlock(); sound.play('tap'); openGame(id); }; box.append(b); return b;
    }
  }
  function art(g, id, w, h, t, hint) { g.save(); g.beginPath(); g.rect(0, 0, w, h); g.clip(); WP.games[id].art(g, w, h, t, hint); g.restore(); }
  /* The same picture made of solid pieces, or flat where that is not possible. */
  function solid(g, id, w, h, t, hint) { try { if (WP.clay && WP.clay.show(g, id, w, h, t, (c) => WP.games[id].art(c, w, h, t, hint))) return; } catch (e) { console.error(e); WP.clay.hide(); g.globalAlpha = 1; } art(g, id, w, h, t, hint); }
  /* The small pictures were made solid beforehand by tools/icons.mjs. */
  function card(g, id, s) { art(g, id, s, s, 1.2); if (!WP.cards || !WP.cards[id]) return; const m = new Image(); m.onload = () => g.drawImage(m, 0, 0, s, s); m.src = WP.cards[id]; }
  function scene(ms) {
    const c = $('sky'), w = c.clientWidth, h = c.clientHeight, t = ms / 1000;
    if (w && !$('home').hidden) {
      const g = sizeCanvas(c, w, h); const A = store.player().avatar;
      g.fillStyle = C.sky; g.fillRect(0, 0, w, h);
      WP.paper(g, WP.star(w * 0.86, h * 0.44, 46 + w * 0.012, 0.78, 14, t * 0.06), C.sun, 4);
      WP.cloud(g, ((w * 0.55 + t * 7) % (w + 200)) - 100, h * 0.32, 44); WP.cloud(g, ((w * 0.1 + t * 4) % (w + 200)) - 100, h * 0.52, 30);
      WP.hills(g, 0, w, h * 0.74, h, '#A9D3A0', 14, 130); WP.critter(g, A, w * 0.62, h * 0.79 + Math.max(-4, Math.sin(t * 1.3) * 10), Math.min(46, h * 0.17), { t });
      WP.hills(g, 0, w, h * 0.86, h, C.leaf, 10, 90, 200);
      for (let i = 0; i < w / 74; i++) { const x = i * 74 + 30 + Math.sin(i * 9) * 20, y = h - 8, s = 17 + (i % 3) * 5, q = Math.sin(t * 1.4 + i) * 3; g.strokeStyle = C.leafDark; g.lineWidth = 4; g.beginPath(); g.moveTo(x, h); g.quadraticCurveTo(x, y - s, x + q, y - s * 1.5); g.stroke(); WP.flower(g, x + q, y - s * 1.5, s * 0.8, [C.berry, C.cream, C.marigold, '#9C7BC0'][i % 4], 5 + (i % 2), i % 4 === 2 ? C.berry : C.sun, i); }
      WP.hills(g, 0, w, h - 5, h, '#2C6B45', 3, 60);
    }
    if (!$('home').hidden && !WP.reduced) homeLoop = requestAnimationFrame(scene);
  }
  function goHome() {
    stopGame(); closeSheet();
    if (cfg.game) { intro(cfg.game); return; }
    $('play').hidden = true; $('home').hidden = false; document.title = 'Wonderpatch'; drawHome(); paintMute(); cancelAnimationFrame(homeLoop); homeLoop = requestAnimationFrame(scene);
  }

  /* ---------- first visit ---------- */
  function welcome() {
    const s = openSheet(`<h2 class="center" style="font-size:44px">Wonderpatch</h2><canvas class="demo" width="640" height="360" aria-hidden="true"></canvas><p class="center">${cfg.android ? 'Every game is free. No account needed.' : 'No ads. No account needed.'}</p><button class="btn go" id="start" data-first>${I.play} Play</button>`, 'Welcome to Wonderpatch');
    const g = s.q('.demo').getContext('2d'), A = ['fox', 'otter', 'rabbit', 'owl'], loop = (n) => { const t = n / 1000; g.fillStyle = C.sky; g.fillRect(0, 0, 640, 360); WP.paper(g, WP.star(540, 80, 46, 0.78, 14, t * 0.2), C.sun, 4); WP.cloud(g, 130 + Math.sin(t * 0.3) * 30, 80, 44); WP.hills(g, 0, 640, 250, 360, '#A9D3A0', 14, 110); A.forEach((k, i) => WP.critter(g, k, 100 + i * 147, 268 - Math.abs(Math.sin(t * 2.4 + i * 0.8)) * 34, 48, { t: t + i })); WP.hills(g, 0, 640, 316, 360, C.leaf, 8, 80); for (let i = 0; i < 9; i++) WP.flower(g, 34 + i * 72, 330 - (i % 2) * 12, 17, [C.berry, C.cream, '#B892D8'][i % 3], 6); if (!WP.reduced) sheetLoop = requestAnimationFrame(loop); }; loop(1000);
    s.on('#start', () => gate(facts, welcome));
  }
  const limits = (id) => `<div class="pick words" id="${id}">${store.LIMITS.slice(1).concat(0).map((m) => `<button data-min="${m}" aria-pressed="${m === store.state.limit}">${m ? m + ' min' : 'No limit'}</button>`).join('')}</div>`;
  const onLimits = (s, id) => s.on(`#${id} button`, (b) => { store.state.limit = +b.dataset.min; store.save(); s.q('#' + id).querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === b)); });
  function facts() {
    store.state.limit = 30; const s = openSheet(`<h2>For the grown-up</h2><ol class="how"><li>It saves a made-up name, an age group, stars and creations.</li><li>${cfg.android ? 'The saves stay on this device. Nothing about your child is sent to us.' : 'The saves stay on this device and are never sent anywhere.'}</li><li>Every game is free, and there is nothing to buy.${cfg.android ? ' Children can choose to watch an ad to get a hint.' : ''}</li></ol><h3>Play time each day</h3>${limits('lim')}<button class="btn go" id="set" data-first>Set up a player</button>`, 'For the grown-up'); onLimits(s, 'lim'); s.on('#set', () => { store.save(); editPlayer(true); });
  }

  /* ---------- players ---------- */
  function editPlayer(first) {
    const p = store.player(); let set = store.NAMES.slice(0, 8); if (!set.includes(p.nickname)) set[0] = p.nickname;
    const draw = () => {
      const s = openSheet(`<h2>${first ? 'Who is playing?' : 'Change player'}</h2><div class="pick" id="av"></div><div class="pick words" id="nm">${set.map((n) => `<button aria-pressed="${n === p.nickname}">${n}</button>`).join('')}<button id="mix">More</button></div>
        <h3>Age</h3><div class="pick words" id="ag">${['4 to 5', '6 to 8', '9 to 12'].map((a, i) => `<button aria-pressed="${p.age === i + 1}" aria-label="Age ${a}">${a}</button>`).join('')}</div><button class="btn go" id="ok" data-first>${first ? 'Start playing' : 'Done'}</button>`, 'Choose your player', first ? {} : { esc: done });
      for (const a of store.AVATARS) { const b = el(`<button aria-label="${a}" aria-pressed="${a === p.avatar}"></button>`); b.append(face(a, 62)); s.q('#av').append(b); }
      const press = (box, b) => box.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === b));
      s.on('#av button', (b) => { p.avatar = b.getAttribute('aria-label'); press(s.q('#av'), b); });
      s.on('#nm button', (b) => { if (b.id === 'mix') { set = WP.rng(Date.now() % 1e6).shuffle([...store.NAMES]).slice(0, 8); draw(); return; } p.nickname = b.textContent; press(s.q('#nm'), b); });
      s.on('#ag button', (b) => { const i = [...s.q('#ag').children].indexOf(b) + 1; if (i !== p.age) { p.age = i; for (const k of Object.values(p.games)) { k.level = i; k.recent = []; } } press(s.q('#ag'), b); });
      s.on('#ok', done);
    };
    const done = () => { store.state.ready = true; store.save(); closeSheet(); if (cfg.game) intro(cfg.game); else goHome(); };
    draw();
  }
  function choosePlayer() {
    const all = store.state.players;
    const s = openSheet(`<h2>Who is playing?</h2><div class="pick" id="who"></div><div class="row"><button class="btn" id="edit">Change ${store.player().nickname}</button>${all.length < 4 ? '<button class="btn" id="add">Add a player</button>' : ''}<button class="btn" id="stk">Stickers: ${store.player().stickers.length}</button></div>`, 'Players', { esc: closeSheet });
    for (const p of all) { const b = el(`<button aria-pressed="${p.id === store.state.active}"></button>`); b.append(face(p.avatar, 62), p.nickname); b.onclick = () => { store.state.active = p.id; store.save(); closeSheet(); goHome(); }; s.q('#who').append(b); }
    s.on('#stk', stickers); s.on('#edit', () => editPlayer(false)); s.on('#add', () => { store.addPlayer(); editPlayer(true); });
  }
  $('me').onclick = choosePlayer;
  function stickers() { const p = store.player(), ids = Object.keys(WP.catalog), s = openSheet(`<h2>${p.nickname}'s stickers</h2><p>Finish a game for the first time to earn its sticker.</p><div class="stickers">${ids.map((id) => `<div class="${p.stickers.includes(id) ? 'on' : ''}"><canvas data-s="${id}" role="img" aria-label="${WP.catalog[id].name}${p.stickers.includes(id) ? '' : ', not earned yet'}"></canvas></div>`).join('')}</div><button class="btn go" id="z" data-first>Done</button>`, 'Stickers', { wide: true, esc: closeSheet }); for (const id of p.stickers) sticker(s.q(`[data-s=${id}]`), id); s.on('#z', closeSheet); }
  function sticker(c, id) { const g = sizeCanvas(c, 96, 96); g.fillStyle = '#FFFDF6'; g.beginPath(); WP.circ(48, 48, 47)(g); g.fill(); g.save(); g.beginPath(); WP.circ(48, 48, 41)(g); g.clip(); art(g, id, 96, 96, 1.2); g.restore(); }

  /* ---------- grown-ups ---------- */
  let promptEvent = null;
  addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); promptEvent = e; $('install').hidden = false; });
  addEventListener('appinstalled', () => { promptEvent = null; $('install').hidden = true; });
  const install = async () => { if (!promptEvent) return; promptEvent.prompt(); await promptEvent.userChoice; promptEvent = null; $('install').hidden = true; };
  $('install').onclick = install;
  let misses = 0, waitTo = 0;
  function gate(then, out = leave) {
    if (Date.now() < waitTo) { WP.notice(`Too many tries. Wait ${Math.ceil((waitTo - Date.now()) / 1000)} seconds.`); return; }
    const a = 6 + Math.floor(Math.random() * 4), b = 6 + Math.floor(Math.random() * 4);
    const s = openSheet(`<h2>Grab a grown-up</h2><form class="row"><label for="sum" style="font-size:26px;font-weight:800">${a} × ${b} =</label><input id="sum" type="number" inputmode="numeric" data-first autocomplete="off"><button class="btn go">Open</button></form><button class="btn plain" id="no">Go back</button>`, 'Grown-up check', { esc: out });
    s.q('form').onsubmit = (e) => { e.preventDefault(); if (+s.q('#sum').value === a * b) { misses = 0; then(); } else if (++misses >= 3) { misses = 0; waitTo = Date.now() + 30000; out(); WP.notice('Three wrong answers. Try again in 30 seconds.'); } else { gate(then, out); WP.notice('Not quite. Here is a new one.'); } }; s.on('#no', out);
  }
  const leave = () => { closeSheet(); goHome(); };
  /* The grown-ups area closes after two minutes without a tap. */
  let idle = 0; const stay = () => { clearTimeout(idle); idle = setTimeout(() => { if (sheet && sheet.querySelector('.adults')) leave(); }, 120000); };
  function week(p) {
    const days = [6, 5, 4, 3, 2, 1, 0].map((n) => [store.day(n), new Date(Date.now() - n * 864e5)]), mins = days.map(([d]) => Math.round(Object.values((p.log[d] || { secs: {} }).secs).reduce((a, b) => a + b, 0) / 60)), top = Math.max(15, ...mins), by = {}, sk = {}; for (const [d] of days) { const l = p.log[d]; if (!l) continue; for (const [k, v] of Object.entries(l.secs)) by[k] = (by[k] || 0) + v; for (const [k, v] of Object.entries(l.skills)) { sk[k] = sk[k] || [0, 0]; sk[k][0] += v[0]; sk[k][1] += v[1]; } }
    const fav = Object.entries(by).sort((a, b) => b[1] - a[1]).slice(0, 5), skill = Object.entries(sk); return `<h3>${p.nickname}'s week</h3><div class="week">${days.map(([, d], i) => `<div><b>${mins[i]}</b><i style="height:${Math.round((mins[i] / top) * 90) + 3}px"></i><span>${d.toLocaleDateString('en', { weekday: 'short' })}</span></div>`).join('')}</div><p>Minutes played each day.${fav.length ? ` Played most: ${fav.map(([k, v]) => `${WP.catalog[k].name} (${Math.max(1, Math.round(v / 60))} min)`).join(', ')}.` : ' Nothing played yet this week.'}</p>${skill.length ? `<p>Clever Kitchen, right first time: ${skill.map(([k, v]) => `${k} ${v[0]} of ${v[1]}`).join(', ')}.</p>` : ''}`;
  }
  function grownups() {
    const games = Object.values(WP.catalog), st = store.state;
    const s = openSheet(`<h2 class="adults">Grown-ups</h2>
      ${st.players.some((p) => p.stars) && (!st.backedUp || st.backedUp < store.day(14)) && st.since < store.day(st.backedUp ? 14 : 3) ? '<p class="tip">It has been a while since the last backup. A backup file keeps stars and creations safe.</p>' : ''}
      <h3>Play time each day</h3>${limits('lim')}<p>Today: ${st.players.map((p) => `${p.nickname} ${Math.round(Object.values((p.log[store.day()] || { secs: {} }).secs).reduce((a, b) => a + b, 0) / 60)} min`).join(', ')}. When time is up, a child can finish the round first.</p>
      ${week(store.player())}
      ${cfg.android ? '' : `<h3>Install</h3><p>${!hosted ? 'To install, open Wonderpatch from its web address. This copy runs straight from a file.' : 'In Chrome or Edge, use the button or the browser menu. On an iPhone or iPad, open this page in Safari, tap Share, then Add to Home Screen.'}</p>`}
      ${promptEvent ? '<button class="btn go" id="inst">Install Wonderpatch</button>' : ''}
      ${hosted && !cfg.game ? `<details><summary>Install one game by itself</summary><div class="list">${games.map((g) => `<a href="${root}play/${g.id}/">${g.name}</a>`).join('')}</div></details>` : ''}
      <h3>What is saved</h3><p>Each player's animal, made-up name, age group, stars, scores, creations and 30 days of play times. It stays on this device and is never sent anywhere. ${cfg.android ? 'Removing the app or clearing its data' : "Clearing the browser's data"} erases it, so keep a backup file.${hosted || cfg.android ? ` <a href="${root}privacy.html">Privacy policy</a>` : ''}</p>
      <div class="row"><button class="btn" id="back">Back up</button><button class="btn" id="rest">Restore</button><button class="btn" id="calm" aria-pressed="${st.calm}">Calm motion: ${st.calm ? 'on' : 'off'}</button><button class="btn" id="voice" aria-pressed="${!st.silent}">Read aloud: ${st.silent ? 'off' : 'on'}</button></div>
      <h3>Delete</h3><div class="row">${st.players.map((p) => `<button class="btn plain" data-del="${p.id}">${p.nickname}</button>`).join('')}${made().map(([, c], i) => `<button class="btn plain" data-made="${i}">${c.name}</button>`).join('')}<button class="btn warn" id="wipe">Everything</button></div>
      <button class="btn go" id="done" data-first>Done</button><input type="file" id="file" accept=".json,application/json" hidden>`, 'Grown-ups', { wide: true, esc: leave });
    stay(); sheet.addEventListener('pointerdown', stay); sheet.addEventListener('keydown', stay); onLimits(s, 'lim'); s.on('#done', leave); s.on('#inst', install); s.on('#voice', () => { st.silent = !st.silent; sound.quiet = st.silent; store.save(); grownups(); });
    s.on('[data-made]', (b) => { const [id, c] = made()[+b.dataset.made]; confirmBox(`Delete ${c.name}, made by ${store.player().nickname} in ${WP.catalog[id].name}?`, 'Delete ' + c.name, () => { c.remove(); store.save(); grownups(); }); });
    s.on('#calm', () => { st.calm = !st.calm; store.save(); setCalm(); grownups(); });
    s.on('#back', () => { st.backedUp = store.day(); store.save(); if (window.WonderFiles) { window.WonderFiles.save(store.exportText()); return; } const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([store.exportText()], { type: 'application/json' })); a.download = 'wonderpatch-backup.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); });
    s.on('#rest', () => s.q('#file').click());
    s.q('#file').onchange = async (e) => { const f = e.target.files[0]; if (!f) return; const got = f.size < 5e6 ? store.check(await f.text()) : null; if (!got) { WP.notice('That file is not a Wonderpatch backup.'); return; } confirmBox(`Replace everything here with the backup for ${got.players.map((p) => p.nickname).join(', ')}?`, 'Replace', () => { store.replace(got); setCalm(); grownups(); WP.notice('Backup restored.'); }); };
    s.on('[data-del]', (b) => { const p = st.players.find((x) => x.id === b.dataset.del); confirmBox(`Delete ${p.nickname}, with ${p.stars} stars and all creations?`, 'Delete ' + p.nickname, () => { store.removePlayer(p.id); grownups(); }); });
    s.on('#wipe', () => confirmBox('Delete every player, star and creation on this device?', 'Delete everything', () => { store.wipe(); setCalm(); leave(); if (!cfg.game) welcome(); }));
  }
  const made = () => Object.keys(WP.catalog).filter((id) => WP.games[id].creations && Object.hasOwn(store.player().games, id)).flatMap((id) => WP.games[id].creations(store.game(id).data).map((c) => [id, c]));
  function confirmBox(q, yes, fn) { const s = openSheet(`<h2>${q}</h2><div class="row"><button class="btn" id="n" data-first>Keep it</button><button class="btn warn" id="y">${yes}</button></div>`, 'Are you sure?', { esc: grownups }); s.on('#n', grownups); s.on('#y', fn); }
  $('grown').onclick = () => gate(grownups);

  /* ---------- play ---------- */
  let cur = null;
  const stage = $('stage'), g2 = stage.getContext('2d');
  /* The daily play time is up: a calm stop, and a grown-up can add 15 minutes. */
  const timeUp = () => !host && store.left() <= 0;
  function rest() { stopGame(); if (cfg.game) $('play').hidden = false; else { $('play').hidden = true; $('home').hidden = false; drawHome(); cancelAnimationFrame(homeLoop); homeLoop = requestAnimationFrame(scene); } const s = openSheet(`<canvas class="demo" width="640" height="360" aria-hidden="true"></canvas><h2 class="center">Time for a rest</h2><p class="center">Everything is saved. The garden will be here tomorrow.</p><div class="row"><button class="btn go" id="a" data-first>${cfg.game ? 'OK' : 'Garden'}</button><button class="btn plain" id="b">Grown-ups: 15 more minutes</button></div>`, 'Time for a rest'); const g = s.q('.demo').getContext('2d'); g.fillStyle = '#35406F'; g.fillRect(0, 0, 640, 360); g.fillStyle = '#FFF1C4'; g.beginPath(); WP.circ(510, 90, 42)(g); g.fill(); g.fillStyle = '#FFF8E7'; g.beginPath(); for (let i = 0; i < 14; i++) WP.circ((i * 97) % 640, 24 + ((i * 53) % 150), 3)(g); g.fill(); WP.hills(g, 0, 640, 250, 360, '#2C6B45', 14, 110); WP.critter(g, store.player().avatar, 320, 236, 74, { mood: 'sleep' }); s.on('#a', () => { closeSheet(); if (cfg.game) backdrop(cfg.game); }); s.on('#b', () => gate(() => { store.moreTime(15); closeSheet(); if (cfg.game) intro(cfg.game); else goHome(); }, rest)); }
  function openGame(id) { if (timeUp()) { rest(); return; } $('home').hidden = true; cancelAnimationFrame(homeLoop); intro(id); }
  function intro(id) {
    stopGame(); $('play').hidden = false; $('home').hidden = true; $('hud').replaceChildren(); $('pad').replaceChildren(); paintMute();
    const def = WP.games[id], m = WP.catalog[id], s = store.game(id); document.title = m.name + (cfg.game ? '' : ' - Wonderpatch');
    backdrop(id);
    const top = clamp(Math.floor(+s.data.top || 1), 1, def.levels || 1); let stageNo = top, mode = def.modes ? def.modes[0][0] : null;
    const run = !def.open && s.data.run && typeof s.data.run === 'object';
    const box = openSheet(`<h2>${m.name}</h2><canvas class="demo" width="640" height="360" aria-hidden="true"></canvas><ol class="how">${def.how.map((h) => `<li>${h}</li>`).join('')}</ol>
      ${def.modes ? `<div class="pick words" id="modes">${def.modes.map((x, i) => `<button aria-pressed="${!i}" data-m="${x[0]}">${x[1]}</button>`).join('')}</div>` : ''}
      ${def.levels ? `<div class="nums" role="group" aria-label="Level">${Array.from({ length: def.levels }, (_, i) => `<button ${i + 1 > top ? 'disabled' : ''} aria-pressed="${i + 1 === top}" aria-label="Level ${i + 1}">${i + 1}</button>`).join('')}</div>` : ''}
      <p class="keys">Keyboard: ${def.keys}</p>
      <div class="row mid">${host ? '' : cfg.game ? `<button class="icon" id="gr" aria-label="Grown-ups">${I.grown}</button>` : `<button class="icon" id="hm" aria-label="Home">${I.home}</button><button class="icon fav" id="fv" aria-label="Favourite" aria-pressed="${store.player().favs.includes(id)}">${I.heart}</button>`}${canTalk && !sound.quiet ? `<button class="icon" id="tk" aria-label="Read this aloud">${I.talk}</button>` : ''}${run ? '<button class="btn" id="new">New game</button><button class="btn go" id="on" data-first>Carry on</button>' : `<button class="btn go" id="go" data-first>${I.play} Go</button>`}</div>`, m.name, { esc: cfg.game ? null : goHome });
    const c = box.q('.demo'), gg = c.getContext('2d'), t0 = performance.now();
    const loop = (n) => { solid(gg, id, 640, 360, WP.reduced ? 1.2 : Math.max(0, n - t0) / 1000, true); if (!WP.reduced) sheetLoop = requestAnimationFrame(loop); }; loop(t0);
    box.on('.nums button', (b) => { stageNo = +b.textContent; box.q('.nums').querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === b)); });
    box.on('#modes button', (b) => { mode = b.dataset.m; box.q('#modes').querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === b)); });
    box.on('#fv', (b) => { const f = store.player().favs, i = f.indexOf(id); if (i < 0) f.push(id); else f.splice(i, 1); b.setAttribute('aria-pressed', i < 0); store.save(); }); box.on('#hm', goHome); box.on('#gr', () => gate(grownups)); box.on('#tk', () => { if (sound.muted) WP.notice('Turn the sound on to hear this.'); else if (!sound.speak(m.name + '. ' + def.how.join(' '))) WP.notice('This browser cannot read aloud.'); });
    box.on('#go, #new', () => begin(id, { stage: stageNo, mode })); box.on('#on', () => begin(id, { stage: +s.data.run.stage || 1, mode: s.data.run.mode, run: s.data.run }));
  }
  function backdrop(id) { const r = stage.getBoundingClientRect(), g = sizeCanvas(stage, r.width, r.height), k = Math.max(r.width, r.height); g.translate((r.width - k) / 2, (r.height - k) / 2); solid(g, id, k, k, 1.2); }

  function begin(id, o) {
    if (timeUp()) { rest(); return; }
    closeSheet(); stopGame(); sound.unlock(); if ('speechSynthesis' in window) speechSynthesis.cancel();
    const def = WP.games[id], s = store.game(id); s.seen = true;
    const me = { id, def, o, paused: false, over: false, time: 0, last: 0, raf: 0, keys: new Set(), touches: new Map() }; cur = me;
    const api = (me.api = {
      level: s.level, stage: o.stage, mode: o.mode, run: o.run || null, data: s.data, W: 0, H: 0, view: { l: 0, t: 0, r: 0, b: 0 }, t: 0, wide: false,
      sfx: (n, a) => sound.play(n, a), say: WP.notice, keys: me.keys, avatar: store.player().avatar, best: s.best,
      hud(list) { const k = JSON.stringify(list); if (k === me.hud) return; me.hud = k; $('hud').replaceChildren(...list.map(([a, b]) => { const d = el('<div class="chip"><i></i><b></b></div>'); d.firstChild.textContent = a; d.lastChild.textContent = b; return d; })); },
      keep(run) { if (me.over) return; s.data.run = { ...run, stage: o.stage, mode: o.mode }; store.save(); }, saveData: () => store.save(),
      learn(skill, ok) { store.learn(skill, ok); }, hint: askHint,
      addStar(n) { store.player().stars += n; store.save(); },
      finish(r) { if (me.over) return; me.over = true; delete s.data.run; if (def.levels && r.passed) s.data.top = Math.max(+s.data.top || 1, Math.min(def.levels, o.stage + 1)); const res = store.finish(id, r.stars, r.score || 0); sound.play('win'); if (host) { host.stop(); if (res.record) host.happy(); } setTimeout(() => { if (cur === me) results(id, o, r, res); }, 650); },
    });
    $('bulb').hidden = true; $('pad').replaceChildren(); const touchy = host ? host.touch : matchMedia('(pointer: coarse)').matches || innerWidth < 900;
    if (def.dpad && touchy) stick(def.dpad);
    if (def.pad && touchy) {
      for (const side of [0, 1]) { const d = document.createElement('div'); for (const [key, icon, name] of def.pad[side]) { const b = el(`<button aria-label="${name}">${I[icon]}</button>`); const set = (on) => (e) => { e.preventDefault(); if (on) b.setPointerCapture(e.pointerId); b.classList.toggle('on', on); press(key, on); }; b.onpointerdown = set(true); b.onpointerup = b.onpointercancel = b.onlostpointercapture = set(false); b.oncontextmenu = (e) => e.preventDefault(); d.append(b); } $('pad').append(d); }
    }
    fit();
    try { me.game = def.create(api); } catch (e) { console.error(e); s.data = def.levels ? { top: s.data.top } : {}; api.data = s.data; api.run = null; me.game = def.create(api); WP.notice('That save could not be opened, so a new game was started.'); }
    me.clay = WP.clay ? WP.clay.open(id, def, api) : null;
    $('bulb').hidden = !me.game.hint; if (WP.ads) WP.ads.load();
    stage.setAttribute('aria-label', WP.catalog[id].name + '. ' + def.keys); stage.focus({ preventScroll: true });
    if (host) host.play(); me.last = performance.now(); me.raf = requestAnimationFrame(tick);
  }
  /* A hint. In the Android app it is a thank-you for choosing to watch an ad. With no ad to show, it is simply free. */
  function askHint(give) {
    const me = cur; if (!me || me.over) return; const go = () => { const say = give(); if (typeof say === 'string') WP.notice(say); }; if (!WP.ads || !WP.ads.ready()) { go(); return; }
    letGo(); me.paused = true; const back = () => { closeSheet(); if (cur === me) { me.paused = false; me.last = performance.now(); stage.focus({ preventScroll: true }); } };
    const s = openSheet(`<h2 class="center">Need a hint?</h2><p class="center"><span class="ad">Ad</span> Watch a short ad and get a hint. You can keep playing without one.</p><div class="row"><button class="btn" id="n" data-first>Keep playing</button><button class="btn" id="y">Watch an ad</button></div>`, 'Hint', { esc: back });
    s.on('#n', back); s.on('#y', () => { WP.ads.show((won) => { back(); if (cur !== me) return; if (won) go(); else WP.notice('No hint this time. Ask again whenever you like.'); }); });
  }
  $('bulb').onclick = () => { sound.unlock(); if (cur && !cur.paused && cur.game.hint) askHint(() => cur.game.hint()); };
  /* A round direction pad: slide a thumb over it to steer. */
  function stick(action) {
    const wrap = document.createElement('div'), d = el(`<div class="dpad" role="group" aria-label="Steer">${['up', 'left', 'right', 'down'].map((k) => `<i class="${k}">${I[k]}</i>`).join('')}</div>`); let now = null;
    const set = (k) => { if (k === now) return; if (now) press('Arrow' + now, false); now = k; d.querySelectorAll('i').forEach((i) => i.classList.toggle('on', !!k && i.className.startsWith(k.toLowerCase()))); if (k) press('Arrow' + k, true); };
    const steer = (e) => { const r = d.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2; if (Math.hypot(x, y) < 12) return; set(Math.abs(x) > Math.abs(y) ? (x > 0 ? 'Right' : 'Left') : y > 0 ? 'Down' : 'Up'); };
    d.onpointerdown = (e) => { e.preventDefault(); d.setPointerCapture(e.pointerId); steer(e); }; d.onpointermove = (e) => { if (d.hasPointerCapture(e.pointerId)) steer(e); }; d.onpointerup = d.onpointercancel = d.onlostpointercapture = () => set(null); d.oncontextmenu = (e) => e.preventDefault(); wrap.append(d); $('pad').append(wrap);
    const [key, name] = action, b = el(`<button class="act" aria-label="${name}">${name}</button>`), act = (on) => (e) => { e.preventDefault(); if (on) b.setPointerCapture(e.pointerId); b.classList.toggle('on', on); press(key, on); };
    b.onpointerdown = act(true); b.onpointerup = b.onpointercancel = b.onlostpointercapture = act(false); b.oncontextmenu = (e) => e.preventDefault(); const right = document.createElement('div'); right.append(b); $('pad').append(right);
  }
  function fit() {
    if (!cur) return; const r = stage.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1); if (!r.width || !r.height) return;
    stage.width = Math.round(r.width * d); stage.height = Math.round(r.height * d);
    const top = $('bar').getBoundingClientRect().bottom, foot = !$('pad').children.length ? 8 : cur.def.dpad ? (r.width > r.height ? 8 : 178) : 92, ah = Math.max(120, r.height - top - foot);
    const v = cur.def.view(r.width, ah), k = Math.min(r.width / v.w, ah / v.h), a = cur.api;
    cur.k = k * d; cur.ox = ((r.width - v.w * k) / 2) * d; cur.oy = (top + (ah - v.h * k) / 2) * d; cur.css = k;
    a.W = v.w; a.H = v.h; a.wide = r.width > ah; a.view = { l: -cur.ox / cur.k, t: -cur.oy / cur.k, r: (stage.width - cur.ox) / cur.k, b: (stage.height - cur.oy) / cur.k };
    a.fresh = true; if (cur.game && cur.game.resize) cur.game.resize();
  }
  /* Games always move in equal steps, so they play the same on 60, 120 and 165 Hz screens. */
  const STEP = 1 / 120;
  function step(dt) { const m = cur; m.time += dt; m.api.t = m.time; m.game.update(dt); }
  function render() { const m = cur; g2.setTransform(m.k, 0, 0, m.k, m.ox, m.oy); if (m.clay) { try { if (m.clay.draw(g2, m.game)) return; } catch (e) { console.error(e); m.clay.free(); m.clay = null; g2.setTransform(m.k, 0, 0, m.k, m.ox, m.oy); g2.globalAlpha = 1; } } m.game.draw(g2); }
  function tick(now) { const m = cur; if (!m) return; const dt = clamp((now - m.last) / 1000, 0, 0.05); m.last = now; if (!m.paused && !m.over && !host) { m.spent = (m.spent || 0) + dt; if (m.spent > 5) { store.played(m.id, m.spent); m.spent = 0; if (m.def.open && store.left() < -120) { rest(); return; } if (!m.told && timeUp()) { m.told = true; WP.notice(m.def.open ? 'Two more minutes, then it is time for a rest.' : 'Time is nearly up. Finish this round first.'); } } } if (!m.paused) { m.owed = (m.owed || 0) + dt; while (m.owed >= STEP && cur === m && !m.paused) { m.owed -= STEP; step(STEP); } if (cur === m) render(); } if (cur === m) m.raf = requestAnimationFrame(tick); }
  function saveNow() { if (cur && cur.def.open && cur.game.save) cur.game.save(); if (cur && !cur.over && cur.game.getState) { const st = cur.game.getState(); if (st) cur.api.keep(st); } }
  function letGo() { if (!cur) return; for (const k of [...cur.keys]) press(k, false); if (cur.touches.size && cur.game.cancel) cur.game.cancel(); cur.touches.clear(); $('pad').querySelectorAll('.on').forEach((b) => b.classList.remove('on')); }
  function stopGame() { if (WP.clay) WP.clay.hide(); if (!cur) return; $('note').hidden = true; $('bulb').hidden = true; if (cur.spent) { store.played(cur.id, cur.spent); store.save(); } saveNow(); cancelAnimationFrame(cur.raf); if (cur.game.destroy) cur.game.destroy(); if (cur.clay) cur.clay.free(); cur = null; }
  function pause(fromHost) {
    if (!cur || cur.over || cur.paused) return; letGo(); cur.paused = true; saveNow(); if (host && fromHost !== true) host.stop(); const { id, o, def } = cur;
    const go = () => { closeSheet(); if (cur) { cur.paused = false; cur.last = performance.now(); if (host) host.play(); stage.focus({ preventScroll: true }); } };
    const s = openSheet(`<h2>Paused</h2><button class="btn go" id="a" data-first>${I.play} Carry on</button><div class="row">${def.open ? '' : `<button class="btn" id="b">${I.again} Restart</button>`}<button class="btn" id="c">How to play</button><button class="btn" id="d">${I.home} ${cfg.game ? 'Leave game' : 'Home'}</button></div>`, 'Paused', { esc: go });
    s.on('#a', go); s.on('#b', () => begin(id, { ...o, run: null })); s.on('#c', () => { const h = openSheet(`<h2>How to play</h2><ol class="how">${def.how.map((x) => `<li>${x}</li>`).join('')}</ol><p class="keys">Keyboard: ${def.keys}</p><button class="btn go" id="a">Carry on</button>`, 'How to play', { esc: go }); h.on('#a', go); }); s.on('#d', goHome);
  }
  $('pause').onclick = () => { sound.unlock(); pause(); };
  function results(id, o, r, res) {
    const def = WP.games[id], next = def.levels && r.passed && o.stage < def.levels;
    const s = openSheet(`<div class="big" role="img" aria-label="${r.stars} of 3 stars">${[1, 2, 3].map((i) => starSvg(i <= r.stars, i <= r.stars ? 'new' : '')).join('')}</div><h2 class="center">${r.title}</h2><p class="center">${r.note || ''}${res.record ? ' That is your best yet!' : ''}</p>${res.sticker && !host ? '<div class="newstick"><canvas></canvas><b>A new sticker!</b></div>' : ''}
      <div class="row">${next ? `<button class="btn go" id="n" data-first>Next level</button>` : ''}<button class="btn ${next ? '' : 'go'}" id="a" ${next ? '' : 'data-first'}>${I.again} Play again</button><button class="btn" id="h">${I.home} ${cfg.game ? 'Start screen' : 'Garden'}</button></div>`, r.title);
    s.q('.big').querySelectorAll('.new').forEach((x, i) => { x.style.animationDelay = i * 0.16 + 's'; });
    if (res.sticker && !host) sticker(s.q('.newstick canvas'), id);
    s.on('#n', () => begin(id, { stage: o.stage + 1 })); s.on('#a', () => begin(id, { ...o, run: null })); s.on('#h', goHome);
  }

  /* ---------- input ---------- */
  function at(e) { const r = stage.getBoundingClientRect(), d = stage.width / r.width; return [((e.clientX - r.left) * d - cur.ox) / cur.k, ((e.clientY - r.top) * d - cur.oy) / cur.k]; }
  const live = () => cur && cur.game && !cur.paused && !cur.over;
  stage.addEventListener('pointerdown', (e) => { sound.unlock(); if (host) $('note').hidden = true; if (!live() || (cur.touches.size && !cur.def.multi)) return; e.preventDefault(); stage.focus({ preventScroll: true }); try { stage.setPointerCapture(e.pointerId); } catch (x) { /* pointer already gone */ } cur.touches.set(e.pointerId, 1); if (cur.game.down) cur.game.down(...at(e), e.pointerId); });
  stage.addEventListener('pointermove', (e) => { if (!live()) return; if (cur.touches.has(e.pointerId)) { if (cur.game.move) cur.game.move(...at(e)); } else if (cur.game.hover && e.pointerType === 'mouse') cur.game.hover(...at(e)); });
  const up = (ok) => (e) => { if (!cur || !cur.touches.delete(e.pointerId) || !live()) return; if (ok) { if (cur.game.up) cur.game.up(...at(e), e.pointerId); } else if (cur.game.cancel) cur.game.cancel(); };
  stage.addEventListener('pointerup', up(true)); stage.addEventListener('pointercancel', up(false)); stage.addEventListener('contextmenu', (e) => e.preventDefault());
  function press(k, on) { if (!cur || !cur.game) return; if (on) { if (host) $('note').hidden = true; if (!live() || cur.keys.has(k)) return; cur.keys.add(k); } else if (!cur.keys.delete(k)) return; if (cur.game.key) cur.game.key(k, on); }
  const norm = (e) => (e.key === ' ' ? 'Space' : e.key.length === 1 ? e.key.toLowerCase() : e.key);
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { if (host) return; if (sheet) { if (sheet.onEsc) sheet.onEsc(); } else pause(); return; }
    if (sheet && e.key === 'Tab') { const f = [...sheet.querySelectorAll('button:not([disabled]),a,input:not([hidden])')], i = f.indexOf(document.activeElement); if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); } return; }
    if (sheet || !cur || e.ctrlKey || e.metaKey || e.altKey || document.activeElement !== stage) return;
    const k = norm(e); if (k === 'p' && !e.repeat && !cur.def.letters) { pause(); return; }
    if (/^(Arrow|Space|Enter)/.test(k)) e.preventDefault(); sound.unlock(); if (e.repeat && cur.def.repeat && live()) cur.game.key(k, true); else if (!e.repeat) press(k, true);
  });
  addEventListener('keyup', (e) => press(norm(e), false)); addEventListener('blur', letGo);
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause(true); }); addEventListener('pagehide', saveNow);
  new ResizeObserver(() => { if (cur) { fit(); if (cur.paused || cur.over) render(); } }).observe(stage);

  /* iOS only wakes sound inside these events. */
  for (const n of ['touchend', 'click']) addEventListener(n, () => sound.unlock(), { passive: true });
  /* The Android back button. Returns false when the app should close. */
  WP.back = () => { if (cur && !cur.paused && !cur.over) { pause(); return true; } if (sheet && sheet.onEsc) { sheet.onEsc(); return true; } if (cur) { goHome(); return true; } return false; };

  /* ---------- start ---------- */
  WP.shell = { get cur() { return cur; }, begin, openGame, goHome, step, render, pause, press };
  function dropIn(id) {                          // portals want players in the game at once, with no menu first
    const def = WP.games[id], d = store.game(id).data, run = !def.open && d.run && typeof d.run === 'object' ? d.run : null;
    $('play').hidden = false; paintMute(); document.title = WP.catalog[id].name;
    begin(id, run ? { stage: +run.stage || 1, mode: run.mode, run } : { stage: clamp(Math.floor(+d.top || 1), 1, def.levels || 1), mode: def.modes ? def.modes[0][0] : null });
    WP.notice(host.touch ? def.how.slice(0, 2).join(' ') : 'Keys: ' + def.keys + (def.pad ? '' : ' Or use the mouse.'));
  }
  WP.start = async () => {
    if (!CanvasRenderingContext2D.prototype.roundRect) { openSheet('<h2>Please update this browser</h2><p>These games need a newer version of your browser. On Android, update Android System WebView and Chrome in the Play Store.</p>', 'Update needed'); return; }
    if (host) await host.ready();
    store.load(); if (!store.state.since) store.state.since = store.day(); setCalm(); matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', setCalm);
    if (host) dropIn(cfg.game); else if (cfg.game) intro(cfg.game); else { goHome(); if (!store.state.ready) welcome(); }
    if (store.problem) WP.notice(store.problem);
    if (document.fonts) document.fonts.ready.then(() => { if (!$('home').hidden) drawHome(); });
    if (hosted && 'serviceWorker' in navigator) navigator.serviceWorker.register(root + 'sw.js').catch(() => {});
  };
})();
