// Input handling: mouse walking and hotspot clicks (a second click skips
// the walk), hover verb labels, and the full keyboard set — arrows/WASD,
// Tab focus, Enter/Space use, number keys, I, H, R, M.

window.RG = window.RG || {};

RG.walkTo = function (x, hotspotId) {
  const s = RG.state;
  s.playerTargetX = Math.max(40, Math.min(1240, x));
  s.pendingHotspot = hotspotId || null;
  s.facing = s.playerTargetX >= s.playerX ? 1 : -1;
};

RG.activateHotspot = function (id) {
  const s = RG.state;
  const h = RG.hotspotById(id);
  if (!h) return;
  s.focusIndex = RG.HOTSPOTS.indexOf(h);
  if (Math.abs(s.playerX - h.standX) < 14) {
    RG.interact(id);
  } else if (s.pendingHotspot === id) {
    // second click: skip the walk
    s.playerX = h.standX;
    s.playerTargetX = null;
    s.pendingHotspot = null;
    RG.interact(id);
  } else {
    RG.walkTo(h.standX, id);
  }
};

function rgHit(rect, x, y) {
  return rect && x >= rect.x && x <= rect.x + rect.w && y >= rect.y && y <= rect.y + rect.h;
}

RG.hotspotAt = function (x, y) {
  // Later entries win overlaps: the boat sits inside the steps' box.
  for (let i = RG.HOTSPOTS.length - 1; i >= 0; i--) {
    const h = RG.HOTSPOTS[i];
    if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return h;
  }
  return null;
};

RG.handleClick = function (x, y) {
  const s = RG.state;
  if (s.ended && rgHit(RG.uiRects.restart, x, y)) {
    RG.restart();
    return;
  }
  if (s.gaugeOpen) {
    if (rgHit(RG.uiRects.close, x, y)) {
      s.gaugeOpen = false;
      RG.audio.click();
      return;
    }
    if (rgHit(RG.uiRects.confirm, x, y)) {
      RG.confirmGauge();
      return;
    }
    for (let i = 0; i < RG.uiRects.dials.length; i++) {
      if (rgHit(RG.uiRects.dials[i], x, y)) {
        s.dialSel = i;
        s.dials[i] = (s.dials[i] + 1) % 10;
        RG.audio.dial();
        return;
      }
    }
    return;
  }
  for (let i = 0; i < RG.uiRects.choices.length; i++) {
    if (rgHit(RG.uiRects.choices[i], x, y)) {
      RG.chooseDialogue(RG.uiRects.choices[i].index);
      return;
    }
  }
  for (let i = 0; i < RG.uiRects.slots.length; i++) {
    const slot = RG.uiRects.slots[i];
    if (slot.item && rgHit(slot, x, y)) {
      s.selectedItem = s.selectedItem === slot.item ? null : slot.item;
      RG.audio.click();
      return;
    }
  }
  if (y >= RG.DIALOGUE_Y) return;
  const h = RG.hotspotAt(x, y);
  if (h) {
    RG.activateHotspot(h.id);
  } else {
    RG.walkTo(x, null);
  }
};

RG.handleKey = function (ev) {
  const s = RG.state;
  const key = ev.key;
  const lower = key.length === 1 ? key.toLowerCase() : key;

  if (key === 'Tab') {
    ev.preventDefault();
    s.focusIndex = (s.focusIndex + (ev.shiftKey ? RG.HOTSPOTS.length - 1 : 1)) % RG.HOTSPOTS.length;
    RG.audio.click();
    return;
  }
  if (key === 'Escape') {
    s.gaugeOpen = false;
    s.helpOpen = false;
    return;
  }
  if (lower === 'r') { RG.restart(); return; }
  if (lower === 'm') {
    s.muted = !s.muted;
    if (s.muted) RG.audio.stopRain();
    else if (s.flags.rainStarted) RG.audio.startRain();
    return;
  }
  if (lower === 'h') { s.helpOpen = !s.helpOpen; return; }
  if (lower === 'i') {
    const items = RG.ownedItems();
    const at = items.indexOf(s.selectedItem);
    s.selectedItem = items[(at + 1) % items.length];
    RG.audio.click();
    return;
  }

  if (s.gaugeOpen) {
    if (key === 'ArrowLeft' || lower === 'a') s.dialSel = (s.dialSel + 2) % 3;
    else if (key === 'ArrowRight' || lower === 'd') s.dialSel = (s.dialSel + 1) % 3;
    else if (key === 'ArrowUp' || lower === 'w') { s.dials[s.dialSel] = (s.dials[s.dialSel] + 1) % 10; RG.audio.dial(); }
    else if (key === 'ArrowDown' || lower === 's') { s.dials[s.dialSel] = (s.dials[s.dialSel] + 9) % 10; RG.audio.dial(); }
    else if (/^[0-9]$/.test(key)) { s.dials[s.dialSel] = Number(key); RG.audio.dial(); }
    else if (key === 'Enter' || key === ' ') { ev.preventDefault(); RG.confirmGauge(); }
    return;
  }

  if (/^[1-9]$/.test(key) && s.dialogue.choices.length) {
    RG.chooseDialogue(Number(key) - 1);
    return;
  }
  if (key === 'Enter' || key === ' ') {
    ev.preventDefault();
    const h = RG.focusedHotspot();
    if (h) RG.activateHotspot(h.id);
    return;
  }
  if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].indexOf(key) >= 0) {
    ev.preventDefault();
  }
  s.keysHeld[lower] = true;
};

RG.handleKeyUp = function (ev) {
  const key = ev.key;
  const lower = key.length === 1 ? key.toLowerCase() : key;
  RG.state.keysHeld[lower] = false;
};

RG.updateMovement = function (dt) {
  const s = RG.state;
  if (s.gaugeOpen || s.helpOpen) return;
  let dir = 0;
  if (s.keysHeld['arrowleft'] || s.keysHeld['a']) dir -= 1;
  if (s.keysHeld['arrowright'] || s.keysHeld['d']) dir += 1;
  if (dir !== 0) {
    s.playerTargetX = null;
    s.pendingHotspot = null;
    s.facing = dir;
    s.playerX = Math.max(40, Math.min(1240, s.playerX + dir * 270 * dt));
    return;
  }
  if (s.playerTargetX !== null) {
    const dx = s.playerTargetX - s.playerX;
    const step = 430 * dt;
    if (Math.abs(dx) <= step) {
      s.playerX = s.playerTargetX;
      s.playerTargetX = null;
      const pending = s.pendingHotspot;
      s.pendingHotspot = null;
      if (pending) RG.interact(pending);
    } else {
      s.facing = dx > 0 ? 1 : -1;
      s.playerX += Math.sign(dx) * step;
    }
  }
};
