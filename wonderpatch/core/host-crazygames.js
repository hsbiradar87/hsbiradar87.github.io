/* Connects one game to the CrazyGames SDK (v3). If the SDK is missing or switched off, the game still plays and saves locally. */
(function () {
  const WP = window.WP; let sdk = null, playing = false;
  const call = (name) => { if (!sdk) return; try { sdk.game[name](); } catch (e) { /* never let the portal stop a game */ } };
  const H = (WP.host = {
    touch: matchMedia('(pointer: coarse)').matches, disk: null,
    async ready() {
      try {
        const s = window.CrazyGames && window.CrazyGames.SDK; if (!s) return;
        await Promise.race([s.init(), new Promise((_, no) => setTimeout(() => no(new Error('slow')), 5000))]);
        if (!['local', 'crazygames'].includes(s.environment)) return;
        sdk = s; call('loadingStart');
        try { H.touch = sdk.user.systemInfo.device.type !== 'desktop'; } catch (e) { /* keep the browser's answer */ }
        try { sdk.data.setItem('wonderpatch.check', '1'); sdk.data.removeItem('wonderpatch.check'); H.disk = sdk.data; } catch (e) { H.disk = null; }
        const mute = (v) => { WP.sound.forced = !!(v && v.muteAudio); }; mute(sdk.game.settings); sdk.game.addSettingsChangeListener(mute); call('loadingStop');
      } catch (e) { sdk = null; }
    },
    play() { if (!playing) { playing = true; call('gameplayStart'); } },
    stop() { if (playing) { playing = false; call('gameplayStop'); } },
    happy() { call('happytime'); },
  });
})();
