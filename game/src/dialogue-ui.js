// Dialogue and interface rendering: the always-visible dialogue bar, the
// satchel inventory strip, the objective chip, the rain-gauge dial panel,
// the help overlay, and the ending panel. Hit rectangles are recorded in
// RG.uiRects so input handling tests the same geometry that is drawn.

window.RG = window.RG || {};

RG.DIALOGUE_Y = 536;
RG.INVENTORY_Y = 628;
RG.uiRects = { choices: [], slots: [], dials: [], confirm: null, close: null, restart: null };

function rgWrap(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (let i = 0; i < words.length; i++) {
    const trial = line ? line + ' ' + words[i] : words[i];
    if (ctx.measureText(trial).width > maxWidth && line) {
      lines.push(line);
      line = words[i];
    } else {
      line = trial;
    }
  }
  if (line) lines.push(line);
  return lines;
}

RG.drawObjective = function (ctx) {
  ctx.font = 'bold 15px Georgia, serif';
  const w = ctx.measureText(RG.state.objective).width + 22;
  ctx.fillStyle = 'rgba(10,26,32,0.82)';
  ctx.beginPath();
  ctx.roundRect(10, 8, w, 26, 7);
  ctx.fill();
  ctx.fillStyle = '#ffe9b0';
  ctx.textAlign = 'left';
  ctx.fillText(RG.state.objective, 21, 26);
};

RG.drawDialogue = function (ctx) {
  const d = RG.state.dialogue;
  RG.uiRects.choices = [];
  ctx.fillStyle = '#10222c';
  ctx.fillRect(0, RG.DIALOGUE_Y, 1280, RG.INVENTORY_Y - RG.DIALOGUE_Y);
  ctx.strokeStyle = '#2b5a63';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, RG.DIALOGUE_Y);
  ctx.lineTo(1280, RG.DIALOGUE_Y);
  ctx.stroke();

  // speaker chip
  ctx.font = 'bold 15px Georgia, serif';
  const sw = ctx.measureText(d.speaker).width + 20;
  ctx.fillStyle = d.speaker === 'Storm-Keeper' ? '#39506b' : '#2e7d86';
  ctx.beginPath();
  ctx.roundRect(16, RG.DIALOGUE_Y + 10, sw, 24, 6);
  ctx.fill();
  ctx.fillStyle = '#f2ecd8';
  ctx.textAlign = 'left';
  ctx.fillText(d.speaker, 26, RG.DIALOGUE_Y + 27);

  // spoken line
  ctx.font = '18px Georgia, serif';
  ctx.fillStyle = '#eef3e4';
  const lines = rgWrap(ctx, d.text, d.choices.length ? 720 : 1220);
  for (let i = 0; i < Math.min(lines.length, 3); i++) {
    ctx.fillText(lines[i], 18, RG.DIALOGUE_Y + 56 + i * 22);
  }

  // numbered choices
  for (let i = 0; i < d.choices.length; i++) {
    const r = { x: 784, y: RG.DIALOGUE_Y + 10 + i * 26, w: 480, h: 23, index: i };
    RG.uiRects.choices.push(r);
    ctx.fillStyle = 'rgba(46,125,134,0.35)';
    ctx.beginPath();
    ctx.roundRect(r.x, r.y, r.w, r.h, 5);
    ctx.fill();
    ctx.strokeStyle = 'rgba(150,205,205,0.6)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.font = '15px Georgia, serif';
    ctx.fillStyle = '#ffe9b0';
    ctx.fillText((i + 1) + '. ' + d.choices[i].label, r.x + 10, r.y + 17);
  }
};

function rgDrawItemIcon(ctx, id, cx, cy) {
  if (id === 'thread') {
    ctx.fillStyle = '#c9a45c';
    ctx.fillRect(cx - 7, cy - 14, 14, 28);
    ctx.strokeStyle = '#7a4a3a';
    ctx.lineWidth = 2;
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(cx - 8, cy - 8 + i * 6);
      ctx.lineTo(cx + 8, cy - 4 + i * 6);
      ctx.stroke();
    }
    ctx.strokeStyle = '#e8d9ae';
    ctx.beginPath();
    ctx.moveTo(cx + 7, cy + 8);
    ctx.quadraticCurveTo(cx + 18, cy + 14, cx + 14, cy + 22);
    ctx.stroke();
  } else if (id === 'key') {
    ctx.strokeStyle = '#d9a04a';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(cx - 10, cy, 8, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - 3, cy);
    ctx.lineTo(cx + 16, cy);
    ctx.moveTo(cx + 10, cy);
    ctx.lineTo(cx + 10, cy + 7);
    ctx.moveTo(cx + 16, cy);
    ctx.lineTo(cx + 16, cy + 9);
    ctx.stroke();
  } else if (id === 'seed') {
    ctx.fillStyle = '#a8d47e';
    ctx.beginPath();
    ctx.ellipse(cx, cy + 2, 9, 14, 0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#7fc46a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy - 10);
    ctx.quadraticCurveTo(cx + 4, cy - 18, cx + 10, cy - 20);
    ctx.stroke();
  }
}

RG.ownedItems = function () {
  const f = RG.state.flags;
  const items = ['thread'];
  if (f.hasKey) items.push('key');
  if (f.hasSeed) items.push('seed');
  return items;
};

RG.drawInventory = function (ctx) {
  const s = RG.state;
  RG.uiRects.slots = [];
  ctx.fillStyle = '#0c1a22';
  ctx.fillRect(0, RG.INVENTORY_Y, 1280, 720 - RG.INVENTORY_Y);
  ctx.strokeStyle = '#2b5a63';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, RG.INVENTORY_Y);
  ctx.lineTo(1280, RG.INVENTORY_Y);
  ctx.stroke();

  ctx.font = 'bold 15px Georgia, serif';
  ctx.fillStyle = '#cfe3d8';
  ctx.textAlign = 'left';
  ctx.fillText('Satchel', 16, RG.INVENTORY_Y + 24);
  ctx.font = '12px Georgia, serif';
  ctx.fillStyle = '#8fb3a6';
  ctx.fillText(s.selectedItem ? 'Using: ' + RG.ITEMS[s.selectedItem].name : 'Click an item, then a hotspot', 16, RG.INVENTORY_Y + 44);

  const items = RG.ownedItems();
  for (let i = 0; i < 3; i++) {
    const r = { x: 170 + i * 160, y: RG.INVENTORY_Y + 10, w: 146, h: 72, item: items[i] || null };
    RG.uiRects.slots.push(r);
    ctx.fillStyle = r.item ? 'rgba(46,125,134,0.3)' : 'rgba(30,50,60,0.4)';
    ctx.beginPath();
    ctx.roundRect(r.x, r.y, r.w, r.h, 7);
    ctx.fill();
    ctx.strokeStyle = s.selectedItem && s.selectedItem === r.item ? '#ffe9b0' : 'rgba(150,205,205,0.5)';
    ctx.lineWidth = s.selectedItem && s.selectedItem === r.item ? 3 : 1.5;
    ctx.stroke();
    if (r.item) {
      rgDrawItemIcon(ctx, r.item, r.x + 34, r.y + 34);
      ctx.font = 'bold 15px Georgia, serif';
      ctx.fillStyle = '#f2ecd8';
      ctx.fillText(RG.ITEMS[r.item].name, r.x + 58, r.y + 41);
    }
  }

  ctx.font = '13px Georgia, serif';
  ctx.fillStyle = '#8fb3a6';
  ctx.textAlign = 'right';
  ctx.fillText('Click walk / use · Tab focus · Enter use · 1–3 talk', 1264, RG.INVENTORY_Y + 30);
  ctx.fillText('I satchel · H help · R restart · M ' + (s.muted ? 'unmute' : 'mute'), 1264, RG.INVENTORY_Y + 52);
};

RG.drawGaugePanel = function (ctx) {
  const s = RG.state;
  RG.uiRects.dials = [];
  RG.uiRects.confirm = null;
  RG.uiRects.close = null;
  if (!s.gaugeOpen) return;
  ctx.fillStyle = 'rgba(6,16,22,0.55)';
  ctx.fillRect(0, 0, 1280, RG.SCENE_H);
  const px = 430, py = 140, pw = 420, ph = 300;
  ctx.fillStyle = '#1a2c36';
  ctx.beginPath();
  ctx.roundRect(px, py, pw, ph, 12);
  ctx.fill();
  ctx.strokeStyle = '#c9a45c';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.font = 'bold 22px Georgia, serif';
  ctx.fillStyle = '#ffe9b0';
  ctx.textAlign = 'center';
  ctx.fillText('The Rain Gauge', px + pw / 2, py + 38);
  ctx.font = '15px Georgia, serif';
  ctx.fillStyle = '#cfe3d8';
  ctx.fillText('Three dials: the bell’s hour, the gate’s petals,', px + pw / 2, py + 64);
  ctx.fillText('the fountain’s steps. Click a dial, or use ← → and ↑ ↓.', px + pw / 2, py + 84);

  const names = ['Bell hour', 'Gate petals', 'Fountain steps'];
  for (let i = 0; i < 3; i++) {
    const cx = px + 90 + i * 120;
    const cy = py + 160;
    const r = { x: cx - 42, y: cy - 42, w: 84, h: 84, index: i };
    RG.uiRects.dials.push(r);
    ctx.fillStyle = '#e8d9ae';
    ctx.beginPath();
    ctx.arc(cx, cy, 40, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = s.dialSel === i ? '#ffe9b0' : '#6e5226';
    ctx.lineWidth = s.dialSel === i ? 5 : 3;
    ctx.stroke();
    ctx.fillStyle = '#3d2c10';
    ctx.font = 'bold 36px Georgia, serif';
    ctx.fillText(String(s.dials[i]), cx, cy + 13);
    ctx.font = '13px Georgia, serif';
    ctx.fillStyle = '#cfe3d8';
    ctx.fillText(names[i], cx, cy + 62);
  }

  const confirm = { x: px + 110, y: py + 238, w: 200, h: 40 };
  RG.uiRects.confirm = confirm;
  ctx.fillStyle = '#2e7d86';
  ctx.beginPath();
  ctx.roundRect(confirm.x, confirm.y, confirm.w, confirm.h, 8);
  ctx.fill();
  ctx.font = 'bold 17px Georgia, serif';
  ctx.fillStyle = '#f2ecd8';
  ctx.fillText('Release the rain', confirm.x + confirm.w / 2, confirm.y + 27);

  const close = { x: px + pw - 46, y: py + 10, w: 36, h: 36 };
  RG.uiRects.close = close;
  ctx.fillStyle = '#39506b';
  ctx.beginPath();
  ctx.roundRect(close.x, close.y, close.w, close.h, 7);
  ctx.fill();
  ctx.fillStyle = '#f2ecd8';
  ctx.font = 'bold 18px Georgia, serif';
  ctx.fillText('×', close.x + 18, close.y + 25);
};

RG.drawHelp = function (ctx) {
  if (!RG.state.helpOpen) return;
  ctx.fillStyle = 'rgba(6,16,22,0.72)';
  ctx.fillRect(0, 0, 1280, RG.SCENE_H);
  ctx.fillStyle = '#14242e';
  ctx.beginPath();
  ctx.roundRect(340, 110, 600, 320, 12);
  ctx.fill();
  ctx.strokeStyle = '#2b5a63';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.font = 'bold 22px Georgia, serif';
  ctx.fillStyle = '#ffe9b0';
  ctx.textAlign = 'center';
  ctx.fillText('How to play', 640, 150);
  ctx.font = '16px Georgia, serif';
  ctx.fillStyle = '#eef3e4';
  const lines = [
    'Click the garden to walk. Click a named hotspot to use it.',
    'Click again while walking to skip straight to the action.',
    'Arrows or WASD walk. Tab cycles hotspots, Enter uses one.',
    'Number keys answer the storm-keeper and set gauge dials.',
    'Click a satchel item, then a hotspot, to use the item there.',
    'I selects a satchel item. H closes this help.',
    'R restarts the story. M mutes the garden sounds.',
    'Read the garden itself: bell, gate, and fountain steps',
    'teach the three numbers the rain gauge remembers.',
  ];
  for (let i = 0; i < lines.length; i++) {
    ctx.fillText(lines[i], 640, 188 + i * 26);
  }
};

RG.drawEnding = function (ctx) {
  const s = RG.state;
  RG.uiRects.restart = null;
  if (!s.ended) return;
  ctx.font = 'bold 20px Georgia, serif';
  const text = 'The garden blooms into a living chart.';
  const w = ctx.measureText(text).width + 180;
  const x = 640 - w / 2;
  ctx.fillStyle = 'rgba(16,34,28,0.92)';
  ctx.beginPath();
  ctx.roundRect(x, 52, w, 46, 10);
  ctx.fill();
  ctx.strokeStyle = '#7fc46a';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#eaf6d8';
  ctx.textAlign = 'left';
  ctx.fillText(text, x + 16, 82);
  const r = { x: x + w - 150, y: 60, w: 134, h: 30 };
  RG.uiRects.restart = r;
  ctx.fillStyle = '#2e7d86';
  ctx.beginPath();
  ctx.roundRect(r.x, r.y, r.w, r.h, 7);
  ctx.fill();
  ctx.font = 'bold 15px Georgia, serif';
  ctx.fillStyle = '#f2ecd8';
  ctx.textAlign = 'center';
  ctx.fillText('Restart (R)', r.x + r.w / 2, r.y + 20);
};
