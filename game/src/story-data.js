// Story data for The Cartographer's Rain Garden: hotspot geometry, spoken
// lines, and the objective ladder. Everything the other files need to know
// about the tale lives here so the logic files stay small.

window.RG = window.RG || {};

RG.STORY = {
  title: "The Cartographer's Rain Garden",
  gaugeAnswer: [7, 4, 3],
  keeperHint:
    'Rain remembers three numbers — the hour the bell drowned, the petals on the gate, the steps to the fountain.',
  opening:
    'Dusk settles over the rain garden. The storm-keeper waits by the seed drawer, lantern lit.',
  finalLine:
    'There it is. A chart that grows itself. You charted the rain, apprentice — now the garden charts you back.',
};

// Hotspots in scene order. rect is the clickable box in logical canvas
// coordinates; standX is where the apprentice stops to use it.
RG.HOTSPOTS = [
  { id: 'gate', label: 'Gate of Petals', verb: 'Examine the gate', x: 34, y: 206, w: 146, h: 258, standX: 168 },
  { id: 'bell', label: 'Bell Clock', verb: 'Examine the bell clock', x: 196, y: 64, w: 116, h: 216, standX: 262 },
  { id: 'boat', label: 'Paper Boat', verb: 'Examine the paper boat', x: 398, y: 388, w: 116, h: 62, standX: 436 },
  { id: 'steps', label: 'Fountain Steps', verb: 'Examine the fountain steps', x: 322, y: 448, w: 246, h: 58, standX: 372 },
  { id: 'gauge', label: 'Rain Gauge', verb: 'Use the rain gauge', x: 594, y: 164, w: 116, h: 322, standX: 652 },
  { id: 'kitemap', label: 'Kite-Map', verb: 'Examine the kite-map', x: 734, y: 236, w: 176, h: 238, standX: 806 },
  { id: 'keeper', label: 'Storm-Keeper', verb: 'Talk to the storm-keeper', x: 926, y: 224, w: 104, h: 268, standX: 892 },
  { id: 'drawer', label: 'Seed Drawer', verb: 'Open the seed drawer', x: 1050, y: 286, w: 184, h: 204, standX: 1118 },
  { id: 'bed', label: 'Rain Bed', verb: 'Examine the rain bed', x: 556, y: 492, w: 208, h: 42, standX: 656 },
];

RG.ITEMS = {
  thread: { id: 'thread', name: 'Waxed Thread' },
  key: { id: 'key', name: 'Copper Key' },
  seed: { id: 'seed', name: 'Storm Seed' },
};

RG.objectiveFor = function (flags) {
  if (flags.planted) return 'Objective: The living chart blooms.';
  if (flags.rainStarted && flags.mapMended && flags.hasSeed) {
    return 'Objective: Plant the storm seed in the rain bed.';
  }
  if (flags.rainStarted && !flags.mapMended) {
    return 'Objective: Mend the kite-map with waxed thread.';
  }
  if (flags.hasSeed && !flags.rainStarted) {
    return 'Objective: Read the garden’s three numbers, then set the rain gauge.';
  }
  if (flags.hasKey && !flags.drawerOpen) {
    return 'Objective: Open the seed drawer with the copper key.';
  }
  if (flags.talkedToKeeper && !flags.hasKey) {
    return 'Objective: Find the copper key the keeper mentioned.';
  }
  return 'Objective: Speak with the storm-keeper.';
};
