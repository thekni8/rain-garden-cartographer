// Deterministic screenshot states: ?shot=cover|dialogue|gauge|ending with
// ?seed=1 freezes time and arranges the garden so every render shows the
// characters, the usable hotspots, a dialogue line, and the satchel.

window.RG = window.RG || {};

RG.applyShotState = function (shot, seed) {
  const s = RG.state;
  const f = s.flags;
  s.shot = shot;
  s.seed = seed || 1;
  s.frozen = true;
  s.time = 2.4;

  if (shot === 'cover') {
    f.talkedToKeeper = true;
    f.hasKey = true;
    f.learnedBell = true;
    f.learnedGate = true;
    f.learnedSteps = true;
    s.dials = [7, 4, 0];
    s.playerX = 856;
    s.facing = 1;
    s.focusIndex = RG.HOTSPOTS.indexOf(RG.hotspotById('gauge'));
    s.hoverId = 'gauge';
    RG.say('Storm-Keeper', RG.STORY.keeperHint);
  } else if (shot === 'dialogue') {
    f.hasKey = true;
    f.foundBoatBeforeTalk = true;
    s.playerX = 862;
    s.facing = 1;
    s.focusIndex = RG.HOTSPOTS.indexOf(RG.hotspotById('keeper'));
    s.hoverId = 'keeper';
    RG.talkToKeeper();
  } else if (shot === 'gauge') {
    f.talkedToKeeper = true;
    f.hasKey = true;
    f.learnedBell = true;
    f.learnedGate = true;
    f.learnedSteps = true;
    f.rainStarted = true;
    s.dials = [7, 4, 3];
    s.dialSel = 2;
    s.gaugeOpen = true;
    s.playerX = 392;
    s.facing = 1;
    s.focusIndex = RG.HOTSPOTS.indexOf(RG.hotspotById('gauge'));
    RG.say('Narration', 'The dials settle — seven, four, three — and the first rain threads down through the glasshouse light.');
  } else if (shot === 'ending') {
    f.talkedToKeeper = true;
    f.hasKey = true;
    f.learnedBell = true;
    f.learnedGate = true;
    f.learnedSteps = true;
    f.drawerOpen = true;
    f.rainStarted = true;
    f.mapMended = true;
    f.planted = true;
    s.dials = [7, 4, 3];
    s.drawerAnim = 1;
    s.mendAnim = 1;
    s.bloom = 1;
    s.ended = true;
    s.playerX = 726;
    s.facing = 1;
    s.focusIndex = RG.HOTSPOTS.indexOf(RG.hotspotById('kitemap'));
    RG.say('Storm-Keeper', RG.STORY.finalLine);
  }
  RG.refreshObjective();
};

RG.readShotParams = function () {
  const params = new URLSearchParams(window.location.search);
  const shot = params.get('shot');
  const seed = Number(params.get('seed') || '1') || 1;
  if (shot === 'cover' || shot === 'dialogue' || shot === 'gauge' || shot === 'ending') {
    RG.applyShotState(shot, seed);
  } else {
    RG.state.seed = seed;
  }
};
