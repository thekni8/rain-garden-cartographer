// Puzzle logic: every hotspot interaction, the keeper's memory of what
// the apprentice has done, and the rain-gauge number check. Puzzles are
// solved from the story, and wrong attempts answer in-story.

window.RG = window.RG || {};

RG.talkToKeeper = function () {
  const f = RG.state.flags;
  const choices = [
    { id: 'ask-numbers', label: 'Ask about the three numbers' },
    { id: 'ask-seed', label: 'Ask about the storm seed' },
    { id: 'leave', label: 'Step back' },
  ];
  let opening;
  if (!f.talkedToKeeper && f.foundBoatBeforeTalk) {
    opening = 'You found the paper boat before you found me. The garden approves of curious hands, apprentice.';
  } else if (!f.talkedToKeeper) {
    opening = 'Apprentice. The clouds are closing and the last storm seed still sleeps. Mend the kite-map, wake the rain, and plant it.';
  } else if (f.rainStarted && !f.mapMended) {
    opening = 'Hear that? The garden rains again. Now mend the kite-map — your waxed thread will hold what the storm tore.';
  } else if (f.mapMended && f.rainStarted && f.hasSeed) {
    opening = 'Map mended, rain falling, seed in hand. The rain bed is waiting for you.';
  } else if (f.triedDrawerLocked && !f.hasKey) {
    opening = 'That drawer sulks without its copper key. Paper boats hide more than wishes — look in the fountain.';
  } else if (f.hasKey && !f.drawerOpen) {
    opening = 'Copper key in hand. The seed drawer has been patient long enough.';
  } else {
    opening = 'The garden is listening, apprentice. What would you ask it?';
  }
  f.talkedToKeeper = true;
  RG.refreshObjective();
  RG.say('Storm-Keeper', opening, choices);
};

RG.chooseDialogue = function (index) {
  const d = RG.state.dialogue;
  const choice = d.choices[index];
  if (!choice) return;
  const f = RG.state.flags;
  RG.audio.click();
  if (choice.id === 'ask-numbers') {
    RG.say('Storm-Keeper', RG.STORY.keeperHint + ' Read them off the garden itself — do not guess at my rain.', [
      { id: 'ask-seed', label: 'Ask about the storm seed' },
      { id: 'leave', label: 'Step back' },
    ]);
  } else if (choice.id === 'ask-seed') {
    const line = f.drawerOpen
      ? 'The seed is yours now. It wants wet earth and a whole map above it.'
      : 'The last storm seed sleeps in the seed drawer. Its copper key went missing near the fountain — a paper boat guards it, if the garden is kind.';
    RG.say('Storm-Keeper', line, [
      { id: 'ask-numbers', label: 'Ask about the three numbers' },
      { id: 'leave', label: 'Step back' },
    ]);
  } else if (choice.id === 'leave') {
    RG.say('Narration', 'The keeper nods and watches the clouds. The garden waits for your hands.');
  }
};

RG.confirmGauge = function () {
  const s = RG.state;
  const f = s.flags;
  const a = RG.STORY.gaugeAnswer;
  if (s.dials[0] === a[0] && s.dials[1] === a[1] && s.dials[2] === a[2]) {
    f.rainStarted = true;
    s.gaugeOpen = false;
    RG.audio.chime();
    RG.audio.startRain();
    RG.say('Storm-Keeper', 'Seven, four, three. There — the garden remembers how to rain. The fountain bed fills, and the rain bed drinks.');
  } else {
    f.gaugeAttempts++;
    RG.audio.thock();
    const known = f.learnedBell && f.learnedGate && f.learnedSteps;
    if (!known) {
      RG.say('Narration', 'The dials click, but the garden stays dry. The numbers must be read from the garden itself — the bell clock, the gate, and the fountain steps.');
    } else if (s.dials[0] !== a[0]) {
      RG.say('Narration', 'Dry clicks. The order matters: the bell’s drowned hour comes first.');
    } else {
      RG.say('Narration', 'The gauge sighs and stays dry. Petals before steps, apprentice — the gate comes second.');
    }
  }
  RG.refreshObjective();
};

RG.interact = function (id) {
  const s = RG.state;
  const f = s.flags;
  const item = s.selectedItem;

  // Item misuse answers in-story instead of failing silently.
  if (item === 'key' && id !== 'drawer') {
    RG.audio.thock();
    RG.say('Narration', 'The copper key fits nothing here. Its teeth match one lock: the seed drawer.');
    return;
  }
  if (item === 'thread' && id !== 'kitemap') {
    RG.audio.thock();
    RG.say('Narration', 'Waxed thread mends torn maps, not this. The kite-map on its easel is the thing that tore.');
    return;
  }
  if (item === 'seed' && id !== 'bed') {
    RG.audio.thock();
    RG.say('Narration', 'The storm seed would only sleep here. It wants the wet earth of the rain bed.');
    return;
  }

  if (id === 'keeper') {
    RG.talkToKeeper();
  } else if (id === 'boat') {
    if (!f.hasKey) {
      f.hasKey = true;
      if (!f.talkedToKeeper) f.foundBoatBeforeTalk = true;
      RG.audio.plink();
      RG.say('Narration', 'Beneath the paper boat, a copper key glints in the fountain water. You lift it out and dry it on your sleeve. The copper key joins the waxed thread in your satchel.');
    } else {
      RG.audio.plink();
      RG.say('Narration', 'The paper boat bobs on, its secret spent. Somewhere upstream, a mapmaker’s apprentice once hid a key and called it a joke.');
    }
  } else if (id === 'drawer') {
    if (!f.hasKey) {
      f.triedDrawerLocked = true;
      RG.audio.thock();
      RG.say('Narration', 'Locked. The keyhole is copper-green and stubborn. Something small and copper must turn it — and the keeper would know where it went.');
    } else if (!f.drawerOpen) {
      f.drawerOpen = true;
      f.hasSeed = true;
      s.drawerAnim = 0;
      s.selectedItem = null;
      RG.audio.chime();
      RG.say('Narration', 'The copper key turns with a soft, green click. Inside, on a bed of dry moss, sleeps the storm seed — warm as a held breath. You take it carefully.');
    } else {
      RG.say('Narration', 'The seed drawer stands open, smelling of moss and coming rain. Nothing else sleeps inside.');
    }
  } else if (id === 'bell') {
    f.learnedBell = true;
    RG.audio.click();
    RG.say('Narration', 'The bell clock drowned at seven, and its hands never forgave the water. Seven — the first number the rain remembers.');
  } else if (id === 'gate') {
    f.learnedGate = true;
    RG.audio.click();
    RG.say('Narration', 'Four carved petals bloom on the gate, one for each season the garden refused to keep. Four — the second number.');
  } else if (id === 'steps') {
    f.learnedSteps = true;
    RG.audio.click();
    RG.say('Narration', 'Three worn steps climb to the fountain, polished by a hundred wet boots. Three — the last of the keeper’s numbers.');
  } else if (id === 'gauge') {
    if (f.rainStarted) {
      RG.say('Narration', 'Rain ticks against the brass gauge, steady as a heartbeat. Seven, four, three — the garden is keeping time again.');
    } else {
      s.gaugeOpen = true;
      RG.audio.dial();
      RG.say('Narration', 'Three brass dials, stiff with age: the bell’s hour, the gate’s petals, the fountain’s steps. Set them from what the garden taught you.');
    }
  } else if (id === 'kitemap') {
    if (!f.mapMended) {
      f.mapMended = true;
      s.mendAnim = 0;
      s.selectedItem = null;
      RG.audio.chime();
      RG.say('Narration', 'Waxed thread draws the tear closed, stitch by stitch, until the kite-map holds its coastline again. It only wants rain and a seed now.');
    } else if (f.planted) {
      RG.say('Narration', 'The mended kite-map blooms along every path — a living chart, still growing.');
    } else {
      RG.say('Narration', 'The kite-map hangs whole on its easel, stitches neat as handwriting. Plant the storm seed and it will learn to bloom.');
    }
  } else if (id === 'bed') {
    if (f.planted) {
      RG.say('Narration', 'The rain bed hums with new green. The storm seed has become the garden’s first sentence.');
    } else if (!f.rainStarted) {
      RG.audio.thock();
      RG.say('Narration', 'The rain bed is cracked and dry. Nothing roots in dust — it needs the gauge’s rain first.');
    } else if (!f.hasSeed) {
      RG.audio.thock();
      RG.say('Narration', 'Wet earth, ready and waiting. It wants a seed — and the seed drawer keeps the last one.');
    } else if (!f.mapMended) {
      RG.audio.thock();
      RG.say('Narration', 'Not yet. Mend the kite-map first, so the chart can bloom whole instead of tearing along the old wound.');
    } else {
      f.planted = true;
      f.hasSeed = false;
      s.selectedItem = null;
      s.bloom = 0;
      RG.audio.chime();
      RG.say('Storm-Keeper', RG.STORY.finalLine);
    }
  }
  RG.refreshObjective();
};
