/* The list of games. To add one: write games/<id>.js, add a line here, run `node tools/build.mjs`. */
(function () {
  const list = [
    ['garden-fit', 'Garden Fit', 'Fit the flower beds', '#C8375D'],
    ['river-dash', 'River Dash', 'Swim, leap and dive', '#3F9DB8'],
    ['sky-steps', 'Sky Steps', 'Climb to the kite', '#7FBFDC'],
    ['petal-swap', 'Petal Swap', 'Match three flowers', '#6B4A8C'],
    ['block-meadow', 'Block Meadow', 'Build a little world', '#6DAE55'],
    ['four-nests', 'Four Nests', 'A dice race for 1 to 4', '#F5A623'],
    ['pond-pool', 'Pond Pool', 'Aim, bounce and pot', '#2C7C98'],
    ['puddle-pal', 'Puddle Pal', 'Care for a bog sprite', '#8CC58A'],
    ['goal-garden', 'Goal Garden', 'Shoot, then save', '#3E8E5A'],
    ['hedge-heroes', 'Hedge Heroes', 'A giant pillow raid', '#B9783F'],
    ['sixer-storm', 'Sixer Storm', 'Fearless 3D cricket', '#F5A623'],
  ];
  window.WP.catalog = {};
  for (const [id, name, line, color] of list) window.WP.catalog[id] = { id, name, line, color };
})();
