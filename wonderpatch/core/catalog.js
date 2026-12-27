/* The list of games. To add one: write games/<id>.js, add a line here, run `node tools/build.mjs`. */
(function () {
  const list = {
    'Run and explore': [
      ['bumpy-buggy', 'Bumpy Buggy', 'Balance over the hills', '#4F9FCB'],
      ['river-dash', 'River Dash', 'Swim, leap and dive', '#3F9DB8'],
      ['runaway-ruins', 'Runaway Ruins', 'Turn, jump and slide', '#5F8F78'],
      ['tram-dash', 'Tram Dash', 'Deliver post over toy trams', '#E9764F'],
      ['sky-steps', 'Sky Steps', 'Climb to the kite', '#7FBFDC'],
      ['goose-maze', 'Wild Goose Maze', 'Gather berries, dodge geese', '#4F9450'],
    ],
    'Arcade': [
      ['paint-patrol', 'Paint Patrol', 'Loop out and paint the garden', '#C8375D'],
      ['tin-turtles', 'Tin Turtles', 'Retro tank battle', '#20303F'],
      ['puffball-patch', 'Puffball Patch', 'Retro blast and dig', '#5B4636'],
      ['caterpillar-conga', 'Caterpillar Conga', 'Eat leaves, grow longer', '#A6CF7C'],
      ['pillbug-pinball', 'Pillbug Pinball', 'Flip, bounce and score', '#6B4A8C'],
      ['pot-crash', 'Clay Pot Crash', 'Bounce and smash pots', '#C96F4A'],
      ['dewdrop-pop', 'Dewdrop Pop', 'Aim and match drops', '#4F9FCB'],
      ['birdbath-blaster', 'Birdbath Blaster', 'Splash the muddy birds', '#9CCFE3'],
      ['cork-quest', 'Cork Quest', 'Find targets by spyglass', '#2F5A48'],
      ['hedge-heroes', 'Hedge Heroes', 'A giant pillow raid', '#B9783F'],
    ],
    'Puzzles': [
      ['paper-planes', 'Paper Planes', 'Launch them in the right order', '#7FBFDC'],
      ['garden-fit', 'Garden Fit', 'Fit the flower beds', '#C8375D'],
      ['petal-swap', 'Petal Swap', 'Match three flowers', '#6B4A8C'],
      ['mahjong-meadow', 'Mahjong Meadow', 'Clear the matching tiles', '#3E8E5A'],
      ['garden-solitaire', 'Garden Solitaire', 'Sort the cards by number', '#2C6B45'],
    ],
    'Words and numbers': [
      ['clever-kitchen', 'Clever Kitchen', 'Cook with sums and spelling', '#C96F4A'],
      ['garden-crossword', 'Garden Crossword', 'Solve clues, fill the grid', '#F5A623'],
      ['word-burrow', 'Word Burrow', 'Find the hidden words', '#A97C55'],
      ['sudoku-sprouts', 'Sudoku Sprouts', 'One of each in every row', '#8CC58A'],
      ['sprout-up', 'Sprout Up', 'Slide and add numbers', '#D9B36C'],
    ],
    'Sport and board': [
      ['sixer-storm', 'Sixer Storm', 'Fearless 3D cricket', '#F5A623'],
      ['moss-golf', 'Mossy Mini Golf', 'Nine tricky holes', '#6DAE55'],
      ['lantern-lake', 'Lantern Lake Fishing', 'Drop a line, fill your book', '#2C5F84'],
      ['pond-pool', 'Pond Pool', 'Aim, bounce and pot', '#2C7C98'],
      ['goal-garden', 'Goal Garden', 'Shoot, then save', '#3E8E5A'],
      ['ladybug-checkers', 'Ladybug Checkers', 'Jump across the board', '#C5573F'],
      ['four-nests', 'Four Nests', 'A dice race for 1 to 4', '#F5A623'],
    ],
    'Make and care': [
      ['little-town', 'Little Town', 'Dress up and make stories', '#F2A08C'],
      ['snack-stand', 'Snack Stand', 'Serve hungry animals', '#F5A623'],
      ['block-meadow', 'Block Meadow', 'Build a little world', '#6DAE55'],
      ['puddle-pal', 'Puddle Pal', 'Care for a bog sprite', '#8CC58A'],
    ],
  };
  const needs = { 'sixer-storm': ['core/gl3d.js'], 'runaway-ruins': ['core/road.js', 'core/gl3d.js', 'core/run3d.js'], 'tram-dash': ['core/road.js', 'core/gl3d.js', 'core/run3d.js'], 'river-dash': ['core/gl3d.js', 'core/run3d.js'], 'garden-crossword': ['core/words.js'], 'word-burrow': ['core/words.js'], 'clever-kitchen': ['core/words.js'] };
  window.WP.catalog = {};
  for (const [group, games] of Object.entries(list)) for (const [id, name, line, color] of games) window.WP.catalog[id] = { id, name, line, color, group, needs: [...new Set([...(needs[id] || []), 'core/gl3d.js', 'core/run3d.js', 'core/clay.js'])] };
})();
