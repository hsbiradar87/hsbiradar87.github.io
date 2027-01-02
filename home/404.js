/* Suggests the page whose name is closest to the address that was typed. */
(function () {
  const pages = [
    ["/wreckwing/", "Wreckwing"],
    ["/wonderpatch/app/", "Wonderpatch"],
    ["/humanai-concierge/", "HumanAI Concierge"],
    ["/status/", "Site status"],
    ["/letter-lantern/", "Letter Lantern"],
    ["/glims-orbit/", "Glim's Orbit"],
    ["/tidebrawl/", "Tidebrawl"],
    ["/oldietechplay/", "OldieTechPlay"],
    ["/Photo-tidy/", "Photo Tidy"],
    ["/nestdirect/", "NestDirect"],
    ["/wonderpatch/play/bumpy-buggy/", "Bumpy Buggy"],
    ["/wonderpatch/play/river-dash/", "River Dash"],
    ["/wonderpatch/play/runaway-ruins/", "Runaway Ruins"],
    ["/wonderpatch/play/tram-dash/", "Tram Dash"],
    ["/wonderpatch/play/sky-steps/", "Sky Steps"],
    ["/wonderpatch/play/goose-maze/", "Wild Goose Maze"],
    ["/wonderpatch/play/paint-patrol/", "Paint Patrol"],
    ["/wonderpatch/play/tin-turtles/", "Tin Turtles"],
    ["/wonderpatch/play/puffball-patch/", "Puffball Patch"],
    ["/wonderpatch/play/caterpillar-conga/", "Caterpillar Conga"],
    ["/wonderpatch/play/pillbug-pinball/", "Pillbug Pinball"],
    ["/wonderpatch/play/pot-crash/", "Clay Pot Crash"],
    ["/wonderpatch/play/dewdrop-pop/", "Dewdrop Pop"],
    ["/wonderpatch/play/birdbath-blaster/", "Birdbath Blaster"],
    ["/wonderpatch/play/cork-quest/", "Cork Quest"],
    ["/wonderpatch/play/hedge-heroes/", "Hedge Heroes"],
    ["/wonderpatch/play/paper-planes/", "Paper Planes"],
    ["/wonderpatch/play/garden-fit/", "Garden Fit"],
    ["/wonderpatch/play/petal-swap/", "Petal Swap"],
    ["/wonderpatch/play/mahjong-meadow/", "Mahjong Meadow"],
    ["/wonderpatch/play/garden-solitaire/", "Garden Solitaire"],
    ["/wonderpatch/play/clever-kitchen/", "Clever Kitchen"],
    ["/wonderpatch/play/garden-crossword/", "Garden Crossword"],
    ["/wonderpatch/play/word-burrow/", "Word Burrow"],
    ["/wonderpatch/play/sudoku-sprouts/", "Sudoku Sprouts"],
    ["/wonderpatch/play/sprout-up/", "Sprout Up"],
    ["/wonderpatch/play/sixer-storm/", "Sixer Storm"],
    ["/wonderpatch/play/moss-golf/", "Mossy Mini Golf"],
    ["/wonderpatch/play/lantern-lake/", "Lantern Lake Fishing"],
    ["/wonderpatch/play/pond-pool/", "Pond Pool"],
    ["/wonderpatch/play/goal-garden/", "Goal Garden"],
    ["/wonderpatch/play/ladybug-checkers/", "Ladybug Checkers"],
    ["/wonderpatch/play/four-nests/", "Four Nests"],
    ["/wonderpatch/play/little-town/", "Little Town"],
    ["/wonderpatch/play/snack-stand/", "Snack Stand"],
    ["/wonderpatch/play/block-meadow/", "Block Meadow"],
    ["/wonderpatch/play/puddle-pal/", "Puddle Pal"]];
  const plain = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
  let typed;
  try { typed = decodeURIComponent(location.pathname); } catch { return; }
  const words = typed.replace(/index\.html?$/i, '').split('/').map(plain).filter(Boolean);
  function distance(a, b) {
    let row = [...Array(b.length + 1).keys()];
    for (let i = 1; i <= a.length; i++) {
      const next = [i];
      for (let j = 1; j <= b.length; j++) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] !== b[j - 1]));
      row = next;
    }
    return row[b.length];
  }
  let best = null, least = 1;
  for (const [url, name] of pages) for (const word of words) {
    const n = plain(name), d = distance(word, n) / Math.max(word.length, n.length);
    if (d < least) { least = d; best = [url, name]; }
  }
  if (!best || least > 0.34) return;
  const box = document.getElementById('guess'), link = box.querySelector('a');
  link.href = best[0]; link.textContent = best[1]; box.hidden = false;
})();
