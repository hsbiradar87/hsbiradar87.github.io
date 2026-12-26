// Android app only. Optional ads that give a hint: nothing is loaded until a game with hints opens, and nothing shows unless the player asks.
(function () {
  const WP = window.WP, app = window.WonderAds; if (!app) return;
  let then = null;
  WP.ads = {
    load() { app.load(); }, ready: () => app.ready(),
    show(fn) { then = fn; app.show(); },
    done(won) { const fn = then; then = null; if (fn) fn(!!won); },        // called by MainActivity when the ad has closed
  };
})();
