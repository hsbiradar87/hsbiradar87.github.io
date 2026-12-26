/* Short, soft sound effects made with Web Audio. Nothing plays before the first tap. */
(function () {
  const WP = window.WP;
  let ac = null, out = null;
  const S = { muted: false, forced: false };   // forced: the page around the game asked for silence
  S.unlock = () => {
    if (!ac) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return; ac = new A(); out = ac.createGain(); out.gain.value = 0.5; out.connect(ac.destination); }
    if (ac.state === 'suspended') ac.resume();
  };
  function tone(f0, f1, at, len, vol = 0.25, type = 'sine') {
    const t = ac.currentTime + at, o = ac.createOscillator(), v = ac.createGain();
    o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + len);
    v.gain.setValueAtTime(0.0001, t); v.gain.exponentialRampToValueAtTime(vol, t + 0.012); v.gain.exponentialRampToValueAtTime(0.0001, t + len);
    o.connect(v); v.connect(out); o.start(t); o.stop(t + len + 0.03);
  }
  function hush(at, len, freq, vol = 0.2) {
    const t = ac.currentTime + at, n = Math.floor(ac.sampleRate * len), b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
    const s = ac.createBufferSource(), f = ac.createBiquadFilter(), v = ac.createGain(); s.buffer = b; f.type = 'bandpass'; f.frequency.value = freq; v.gain.value = vol;
    s.connect(f); f.connect(v); v.connect(out); s.start(t);
  }
  const scale = [392, 440, 523, 587, 659, 784, 880, 1047, 1175, 1319];
  const FX = {
    tap: () => tone(520, 640, 0, 0.07, 0.16),
    place: () => { tone(220, 150, 0, 0.1, 0.3, 'triangle'); hush(0, 0.05, 900, 0.18); },
    pop: (n = 0) => tone(scale[n % 10], scale[n % 10] * 1.25, 0, 0.12, 0.25),
    good: (n = 0) => [0, 2, 4].forEach((k, i) => tone(scale[Math.min(9, k + n)], scale[Math.min(9, k + n)], i * 0.07, 0.18, 0.2, 'triangle')),
    no: () => tone(240, 180, 0, 0.16, 0.18, 'triangle'),
    jump: () => tone(300, 620, 0, 0.16, 0.2),
    splash: () => { hush(0, 0.28, 1100, 0.45); tone(340, 160, 0, 0.18, 0.12); },
    slice: () => hush(0, 0.12, 3200, 0.5),
    knock: (v = 1) => { tone(700, 420, 0, 0.05, 0.28 * Math.min(1, v), 'triangle'); hush(0, 0.03, 2400, 0.25 * Math.min(1, v)); },
    bump: () => { tone(150, 70, 0, 0.22, 0.4, 'triangle'); hush(0, 0.1, 300, 0.4); },
    roll: () => { for (let i = 0; i < 6; i++) hush(i * 0.06, 0.04, 1500 + (i % 3) * 500, 0.4); },
    win: () => [0, 2, 4, 5, 7].forEach((k, i) => tone(scale[k], scale[k], i * 0.11, 0.3, 0.22, 'triangle')),
    sleep: () => tone(420, 230, 0, 0.5, 0.14),
  };
  S.play = (name, arg) => { if (S.muted || S.forced || !ac || ac.state !== 'running') return; try { FX[name](arg); } catch (e) { /* sound is optional */ } };
  S.speak = (words) => {
    if (!('speechSynthesis' in window)) return false;
    speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(words); u.rate = 0.95; speechSynthesis.speak(u); return true;
  };
  WP.sound = S;
})();
