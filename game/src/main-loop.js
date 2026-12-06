// Main loop: wires the canvas, pointer, and keyboard to the state, then
// runs update and draw. The game runs fully offline from these files.

window.RG = window.RG || {};

(function () {
  const canvas = document.getElementById('game');
  const ctx = canvas.getContext('2d');
  const fallback = document.getElementById('fallback');
  if (fallback) fallback.style.display = 'none';

  RG.readShotParams();

  function toLogical(ev) {
    const r = canvas.getBoundingClientRect();
    return {
      x: (ev.clientX - r.left) * (1280 / r.width),
      y: (ev.clientY - r.top) * (720 / r.height),
    };
  }

  canvas.addEventListener('click', function (ev) {
    canvas.focus();
    const p = toLogical(ev);
    RG.handleClick(p.x, p.y);
  });
  canvas.addEventListener('mousemove', function (ev) {
    const p = toLogical(ev);
    const h = p.y < RG.DIALOGUE_Y ? RG.hotspotAt(p.x, p.y) : null;
    RG.state.hoverId = h ? h.id : null;
    canvas.style.cursor = h ? 'pointer' : 'default';
  });
  canvas.addEventListener('keydown', RG.handleKey);
  canvas.addEventListener('keyup', RG.handleKeyUp);
  window.addEventListener('keydown', function (ev) {
    if (document.activeElement !== canvas) RG.handleKey(ev);
  });
  window.addEventListener('keyup', RG.handleKeyUp);

  function update(dt) {
    const s = RG.state;
    if (s.frozen) return;
    s.time += dt;
    RG.updateMovement(dt);
    if (s.flags.drawerOpen && s.drawerAnim < 1) s.drawerAnim = Math.min(1, s.drawerAnim + dt * 2.2);
    if (s.flags.mapMended && s.mendAnim < 1) s.mendAnim = Math.min(1, s.mendAnim + dt * 1.4);
    if (s.flags.planted && s.bloom < 1) {
      s.bloom = Math.min(1, s.bloom + dt * 0.45);
      if (s.bloom >= 1) s.ended = true;
    }
  }

  function draw() {
    const s = RG.state;
    ctx.clearRect(0, 0, 1280, 720);
    RG.drawScene(ctx);
    const walking = s.playerTargetX !== null || s.keysHeld['arrowleft'] || s.keysHeld['arrowright'] || s.keysHeld['a'] || s.keysHeld['d'];
    RG.drawApprentice(ctx, s.playerX, RG.GROUND_Y, s.facing, walking ? s.time * 11 : 0);
    RG.drawKeeper(ctx, 978, RG.GROUND_Y, s.time);
    RG.drawObjective(ctx);
    RG.drawGaugePanel(ctx);
    RG.drawHelp(ctx);
    RG.drawEnding(ctx);
    RG.drawDialogue(ctx);
    RG.drawInventory(ctx);
  }

  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    update(dt);
    draw();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  // A small handle for automated playtesting and curious mapmakers.
  window.__RG = {
    state: function () { return RG.state; },
    interact: function (id) { RG.interact(id); },
    activate: function (id) { RG.activateHotspot(id); },
    choose: function (i) { RG.chooseDialogue(i); },
    confirmGauge: function () { RG.confirmGauge(); },
    restart: function () { RG.restart(); },
    snapshot: function () {
      const s = RG.state;
      return {
        flags: JSON.parse(JSON.stringify(s.flags)),
        dialogue: { speaker: s.dialogue.speaker, text: s.dialogue.text, choices: s.dialogue.choices.map(function (c) { return c.id; }) },
        items: RG.ownedItems(),
        dials: s.dials.slice(),
        gaugeOpen: s.gaugeOpen,
        ended: s.ended,
        objective: s.objective,
      };
    },
  };
})();
