/* All saving happens here, on this device only. Nothing is ever sent anywhere. */
(function () {
  const WP = window.WP, KEY = 'wonderpatch.v1', BACK = KEY + '.backup';
  const AVATARS = Object.keys(WP.CAST);
  const NAMES = ['Pip', 'Clover', 'Bramble', 'Fern', 'Acorn', 'Poppy', 'Sprout', 'Hazel', 'Pebble', 'Willow', 'Maple', 'Beetle', 'Juniper', 'Moss', 'Tansy', 'Berry', 'Robin', 'Conker', 'Daisy', 'Thistle', 'Nettle', 'Wren', 'Barley', 'Sorrel'];
  const SKILLS = ['Counting', 'First letters', 'Adding', 'Taking away', 'Spelling', 'Times tables', 'Fractions'];
  const isDay = (d) => typeof d === 'string' && /^\d{4}-\d\d-\d\d$/.test(d), day = (back = 0) => { const d = new Date(); d.setDate(d.getDate() - back); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const plain = (o) => o !== null && typeof o === 'object' && !Array.isArray(o);
  const num = (v, d, lo, hi) => (Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : d);
  const blankPlayer = (i, n) => ({ id: 'p' + i, nickname: n || NAMES[0], avatar: 'otter', age: 2, stars: 0, games: {}, favs: [], stickers: [], log: {}, extra: {} });
  const LIMITS = [0, 15, 30, 45, 60];                                       // minutes of play a day; 0 is no limit
  const fresh = () => ({ schemaVersion: 1, ready: false, active: 'p1', muted: false, calm: false, silent: false, limit: 0, backedUp: '', since: '', players: [blankPlayer(1)] });

  /* Rebuild a save from known fields only, so a damaged or edited file can't break the app. */
  function clean(raw) {
    if (!plain(raw) || raw.schemaVersion !== 1 || !Array.isArray(raw.players) || !raw.players.length) return null;
    const out = fresh(), ids = new Set(); out.ready = !!raw.ready; out.muted = !!raw.muted; out.calm = !!raw.calm; out.silent = !!raw.silent; out.limit = LIMITS.includes(raw.limit) ? raw.limit : 0; for (const k of ['backedUp', 'since']) out[k] = isDay(raw[k]) ? raw[k] : ''; out.players = [];
    for (const p of raw.players.slice(0, 4)) {
      if (!plain(p) || !/^p\d{1,3}$/.test(p.id) || ids.has(p.id)) continue;
      ids.add(p.id);
      const q = blankPlayer(1); q.id = p.id; q.nickname = NAMES.includes(p.nickname) ? p.nickname : NAMES[0]; q.avatar = AVATARS.includes(p.avatar) ? p.avatar : 'otter';
      q.age = Math.round(num(p.age, 2, 1, 3)); q.stars = Math.round(num(p.stars, 0, 0, 1e7));
      if (plain(p.games)) for (const id of Object.keys(p.games)) {
        if (!Object.hasOwn(WP.catalog, id) || !plain(p.games[id])) continue;
        const s = p.games[id];
        q.games[id] = { level: Math.round(num(s.level, q.age, 1, 3)), best: num(s.best, 0, 0, 1e9), bestStars: Math.round(num(s.bestStars, 0, 0, 3)), rounds: Math.round(num(s.rounds, 0, 0, 1e7)), recent: Array.isArray(s.recent) ? s.recent.filter((v) => v >= 1 && v <= 3).slice(-2) : [], seen: !!s.seen, data: plain(s.data) ? s.data : {} };
      }
      const ids2 = (a) => (Array.isArray(a) ? [...new Set(a.filter((v) => Object.hasOwn(WP.catalog, v)))] : []); q.favs = ids2(p.favs); q.stickers = ids2(p.stickers);
      if (plain(p.log)) for (const d of Object.keys(p.log).filter(isDay).sort().slice(-30)) { const l = p.log[d], e = (q.log[d] = { secs: {}, skills: {} }); if (!plain(l)) continue; if (plain(l.secs)) for (const id of ids2(Object.keys(l.secs))) e.secs[id] = num(l.secs[id], 0, 0, 86400); if (plain(l.skills)) for (const k of SKILLS) if (Array.isArray(l.skills[k])) e.skills[k] = [num(l.skills[k][0], 0, 0, 1e5), num(l.skills[k][1], 0, 0, 1e5)]; }
      if (plain(p.extra) && isDay(p.extra.day)) q.extra = { day: p.extra.day, mins: num(p.extra.mins, 0, 0, 600) };
      out.players.push(q);
    }
    if (!out.players.length) return null;
    out.active = ids.has(raw.active) ? raw.active : out.players[0].id;
    return out;
  }
  /* A game portal can supply its own place to save, such as the player's account there. */
  const disk = () => (WP.host && WP.host.disk) || window.localStorage;
  const S = { AVATARS, NAMES, LIMITS, SKILLS, day, problem: '', state: null };
  const read = (k) => { try { return clean(JSON.parse(disk().getItem(k))); } catch (e) { return null; } };
  S.load = () => {
    let had = false; try { had = !!disk().getItem(KEY); } catch (e) { S.problem = 'Saving is switched off in this browser, so stars will be lost when you close the page.'; }
    S.state = read(KEY);
    if (!S.state) { S.state = read(BACK); if (had) S.problem = S.state ? 'The last save was damaged, so an earlier copy was brought back.' : 'The save was damaged and could not be brought back.'; }
    if (!S.state) S.state = fresh();
    WP.sound.muted = S.state.muted; WP.sound.quiet = S.state.silent;
  };
  S.save = () => {
    try { const old = disk().getItem(KEY); if (old && read(KEY)) disk().setItem(BACK, old); disk().setItem(KEY, JSON.stringify(S.state)); }
    catch (e) { const first = !S.problem; S.problem = 'This device could not save. Its storage may be full or blocked.'; if (first && WP.notice) WP.notice(S.problem); }
  };
  S.player = () => S.state.players.find((p) => p.id === S.state.active) || S.state.players[0];
  S.game = (id) => { const p = S.player(); return Object.hasOwn(p.games, id) ? p.games[id] : (p.games[id] = { level: p.age, best: 0, bestStars: 0, rounds: 0, recent: [], seen: false, data: {} }); };
  /* Today's page of the play diary. Pages older than 30 days are dropped. */
  S.today = () => { const p = S.player(), d = day(); if (!p.log[d]) { p.log[d] = { secs: {}, skills: {} }; for (const k of Object.keys(p.log).sort().slice(0, -30)) delete p.log[k]; } return p.log[d]; };
  S.played = (id, secs) => { const l = S.today(); l.secs[id] = Math.round(((l.secs[id] || 0) + secs) * 10) / 10; };
  S.learn = (skill, ok) => { const l = S.today().skills; if (!l[skill]) l[skill] = [0, 0]; l[skill][0] += ok ? 1 : 0; l[skill][1]++; };
  /* Seconds of play left today, or Infinity with no limit. */
  S.left = () => { const p = S.player(); if (!S.state.limit) return Infinity; const used = Object.values(S.today().secs).reduce((a, b) => a + b, 0); return (S.state.limit + (p.extra.day === day() ? p.extra.mins : 0)) * 60 - used; };
  S.moreTime = (mins) => { const p = S.player(), d = day(), short = Math.max(0, Math.ceil(-S.left() / 60)); p.extra = { day: d, mins: (p.extra.day === d ? p.extra.mins : 0) + mins + short }; S.save(); };
  S.finish = (id, stars, score) => {
    const p = S.player(), s = S.game(id), first = !s.rounds; const record = score > s.best && !first;
    p.stars += stars; s.rounds++; const sticker = !p.stickers.includes(id); if (sticker) p.stickers.push(id); s.best = Math.max(s.best, score || 0); s.bestStars = Math.max(s.bestStars, stars); s.recent = [...s.recent, stars].slice(-2);
    if (s.recent.length === 2 && s.recent.every((v) => v === 3) && s.level < 3) { s.level++; s.recent = []; }
    else if (s.recent.length === 2 && s.recent.every((v) => v === 1) && s.level > 1) { s.level--; s.recent = []; }
    S.save(); return { first, record, sticker };
  };
  S.addPlayer = () => {
    if (S.state.players.length >= 4) return null;
    const n = Math.max(...S.state.players.map((p) => +p.id.slice(1))) + 1, used = S.state.players.map((p) => p.nickname);
    const p = blankPlayer(n, NAMES.find((x) => !used.includes(x))); p.avatar = AVATARS.find((a) => !S.state.players.some((q) => q.avatar === a)); S.state.players.push(p); S.state.active = p.id; S.save(); return p;
  };
  S.removePlayer = (id) => { S.state.players = S.state.players.filter((p) => p.id !== id); if (!S.state.players.length) S.state = fresh(); if (!S.state.players.some((p) => p.id === S.state.active)) S.state.active = S.state.players[0].id; S.save(); };
  S.exportText = () => JSON.stringify(S.state, null, 1);
  S.check = (t) => { try { return clean(JSON.parse(t)); } catch (e) { return null; } };
  S.replace = (st) => { S.state = st; WP.sound.muted = st.muted; WP.sound.quiet = st.silent; S.save(); };
  S.wipe = () => { try { disk().removeItem(KEY); disk().removeItem(BACK); } catch (e) { /* nothing stored */ } S.state = fresh(); };
  WP.store = S;
})();
