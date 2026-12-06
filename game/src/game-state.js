// Game state: one plain object holding the apprentice, the dialogue on
// screen, and every memory flag the storm-keeper reacts to.

window.RG = window.RG || {};

RG.freshFlags = function () {
  return {
    talkedToKeeper: false,
    foundBoatBeforeTalk: false,
    triedDrawerLocked: false,
    learnedBell: false,
    learnedGate: false,
    learnedSteps: false,
    hasKey: false,
    drawerOpen: false,
    hasSeed: false,
    rainStarted: false,
    mapMended: false,
    planted: false,
    gaugeAttempts: 0,
  };
};

RG.freshState = function () {
  return {
    time: 0,
    frozen: false,
    seed: 1,
    playerX: 300,
    playerTargetX: null,
    pendingHotspot: null,
    facing: 1,
    keysHeld: {},
    focusIndex: 4, // the rain gauge, the scene's focal point
    hoverId: null,
    selectedItem: null,
    muted: false,
    helpOpen: false,
    gaugeOpen: false,
    dials: [0, 0, 0],
    dialSel: 0,
    flags: RG.freshFlags(),
    dialogue: { speaker: 'Narration', text: RG.STORY.opening, choices: [] },
    objective: RG.objectiveFor(RG.freshFlags()),
    bloom: 0,
    drawerAnim: 0,
    mendAnim: 0,
    ended: false,
    shot: null,
  };
};

RG.state = RG.freshState();

RG.say = function (speaker, text, choices) {
  RG.state.dialogue = { speaker: speaker, text: text, choices: choices || [] };
};

RG.refreshObjective = function () {
  RG.state.objective = RG.objectiveFor(RG.state.flags);
};

RG.restart = function () {
  const shot = RG.state.shot;
  const seed = RG.state.seed;
  RG.state = RG.freshState();
  RG.state.shot = shot;
  RG.state.seed = seed;
  if (RG.audio) RG.audio.stopRain();
};

RG.hotspotById = function (id) {
  for (let i = 0; i < RG.HOTSPOTS.length; i++) {
    if (RG.HOTSPOTS[i].id === id) return RG.HOTSPOTS[i];
  }
  return null;
};

RG.focusedHotspot = function () {
  return RG.HOTSPOTS[RG.state.focusIndex % RG.HOTSPOTS.length];
};
