// Scene art: the painted rain garden at dusk, layered gradients and
// brush-like shapes on one canvas. Also draws the hotspot affordances
// (name plates, focus outline, hover verb) so usable things look usable.

window.RG = window.RG || {};

RG.GROUND_Y = 502;
RG.SCENE_H = 536;

function rgRand(seed, n) {
  let v = Math.sin(seed * 127.1 + n * 311.7) * 43758.5453;
  return v - Math.floor(v);
}

RG.drawScene = function (ctx) {
  const s = RG.state;
  const f = s.flags;
  const t = s.time;

  // --- sky and glasshouse shell ---
  const sky = ctx.createLinearGradient(0, 0, 0, RG.SCENE_H);
  sky.addColorStop(0, '#17384a');
  sky.addColorStop(0.55, '#1d4a54');
  sky.addColorStop(1, '#27584f');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 1280, RG.SCENE_H);

  // storm clouds
  ctx.fillStyle = 'rgba(16,32,48,0.85)';
  for (let i = 0; i < 7; i++) {
    const cx = 90 + i * 185 + rgRand(s.seed, i) * 40;
    const cy = 34 + rgRand(s.seed, i + 20) * 26;
    ctx.beginPath();
    ctx.ellipse(cx, cy, 105, 26, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + 55, cy + 8, 75, 20, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // glasshouse ribs
  ctx.strokeStyle = 'rgba(120,190,195,0.4)';
  ctx.lineWidth = 5;
  for (let i = 0; i < 6; i++) {
    const rx = 60 + i * 235;
    ctx.beginPath();
    ctx.moveTo(rx, RG.SCENE_H);
    ctx.quadraticCurveTo(rx + 60, 30, rx + 150, 6);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(120,190,195,0.22)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 120);
  ctx.quadraticCurveTo(640, 60, 1280, 120);
  ctx.stroke();

  // hanging paper maps
  for (let i = 0; i < 5; i++) {
    const mx = 120 + i * 250 + rgRand(s.seed, i + 40) * 30;
    const sway = Math.sin(t * 0.8 + i * 1.7) * 3;
    ctx.save();
    ctx.translate(mx, 96);
    ctx.rotate(sway * 0.004);
    ctx.fillStyle = 'rgba(238,227,196,0.92)';
    ctx.fillRect(-26, 0, 52, 66);
    ctx.strokeStyle = 'rgba(120,90,50,0.7)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-18, 14);
    ctx.quadraticCurveTo(-4, 4, 8, 16);
    ctx.quadraticCurveTo(16, 24, 18, 40);
    ctx.moveTo(-16, 48);
    ctx.lineTo(14, 52);
    ctx.stroke();
    ctx.restore();
  }

  // distant hedge silhouettes
  ctx.fillStyle = '#16332e';
  ctx.beginPath();
  ctx.moveTo(0, 430);
  for (let x = 0; x <= 1280; x += 80) {
    ctx.quadraticCurveTo(x + 40, 398 + rgRand(s.seed, x) * 18, x + 80, 430);
  }
  ctx.lineTo(1280, RG.SCENE_H);
  ctx.lineTo(0, RG.SCENE_H);
  ctx.closePath();
  ctx.fill();

  // ground
  const ground = ctx.createLinearGradient(0, 452, 0, RG.SCENE_H);
  ground.addColorStop(0, '#2c5a46');
  ground.addColorStop(1, '#1d4034');
  ctx.fillStyle = ground;
  ctx.fillRect(0, 452, 1280, RG.SCENE_H - 452);

  // --- gate of petals (four) ---
  ctx.fillStyle = '#3b2d20';
  ctx.fillRect(48, 238, 14, 226);
  ctx.fillRect(150, 238, 14, 226);
  ctx.fillStyle = '#57402a';
  ctx.fillRect(52, 258, 110, 190);
  ctx.strokeStyle = '#3b2d20';
  ctx.lineWidth = 4;
  ctx.strokeRect(52, 258, 110, 190);
  ctx.beginPath();
  ctx.moveTo(52, 320);
  ctx.lineTo(162, 320);
  ctx.moveTo(52, 388);
  ctx.lineTo(162, 388);
  ctx.stroke();
  for (let i = 0; i < 4; i++) {
    const px = 78 + (i % 2) * 58;
    const py = 288 + Math.floor(i / 2) * 66;
    ctx.fillStyle = '#d98ca6';
    ctx.beginPath();
    ctx.ellipse(px, py, 13, 19, i * 0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e8c476';
    ctx.beginPath();
    ctx.arc(px, py, 4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#2b1f14';
  ctx.beginPath();
  ctx.arc(150, 356, 6, 0, Math.PI * 2);
  ctx.fill();

  // --- bell clock (stopped at seven) ---
  ctx.fillStyle = '#4a3a28';
  ctx.fillRect(222, 150, 64, 300);
  ctx.fillStyle = '#5d4932';
  ctx.fillRect(214, 140, 80, 16);
  ctx.beginPath();
  ctx.moveTo(210, 140);
  ctx.lineTo(254, 92);
  ctx.lineTo(298, 140);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#c9a45c';
  ctx.beginPath();
  ctx.moveTo(238, 118);
  ctx.quadraticCurveTo(254, 100, 270, 118);
  ctx.lineTo(274, 134);
  ctx.lineTo(234, 134);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#efe3c2';
  ctx.beginPath();
  ctx.arc(254, 196, 30, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#4a3a28';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(254, 196);
  ctx.lineTo(254, 176); // minute hand up
  ctx.moveTo(254, 196);
  ctx.lineTo(241, 208); // hour hand on seven
  ctx.stroke();
  ctx.fillStyle = '#4a3a28';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('7', 238, 214);
  ctx.fillStyle = 'rgba(90,140,150,0.5)';
  ctx.fillRect(230, 240, 48, 60);

  // --- fountain, steps (three), paper boat ---
  ctx.fillStyle = '#5b6e72';
  ctx.fillRect(336, 486, 226, 14); // lowest step
  ctx.fillRect(352, 472, 194, 14);
  ctx.fillRect(368, 458, 162, 14); // top step
  ctx.fillStyle = '#71868a';
  ctx.beginPath();
  ctx.ellipse(449, 452, 118, 26, 0, 0, Math.PI * 2);
  ctx.fill();
  const water = ctx.createLinearGradient(0, 430, 0, 470);
  water.addColorStop(0, f.rainStarted ? '#7fc4cf' : '#4d7f8c');
  water.addColorStop(1, '#2e5a68');
  ctx.fillStyle = water;
  ctx.beginPath();
  ctx.ellipse(449, 448, 106, 20, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#5b6e72';
  ctx.fillRect(440, 392, 18, 52);
  ctx.beginPath();
  ctx.ellipse(449, 392, 26, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  if (f.rainStarted) {
    ctx.strokeStyle = 'rgba(210,240,245,0.75)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(449, 384);
    ctx.quadraticCurveTo(430, 420, 424, 446);
    ctx.moveTo(449, 384);
    ctx.quadraticCurveTo(468, 420, 474, 446);
    ctx.stroke();
  }
  // paper boat
  const boatBob = Math.sin(t * 1.6) * 2;
  ctx.save();
  ctx.translate(452, 440 + boatBob);
  ctx.fillStyle = '#f4ecd4';
  ctx.beginPath();
  ctx.moveTo(-34, 4);
  ctx.lineTo(34, 4);
  ctx.lineTo(20, 16);
  ctx.lineTo(-20, 16);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-16, 4);
  ctx.lineTo(0, -18);
  ctx.lineTo(16, 4);
  ctx.closePath();
  ctx.fillStyle = '#e7dcc0';
  ctx.fill();
  ctx.strokeStyle = 'rgba(120,90,50,0.6)';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.restore();
  if (!f.hasKey) {
    const glint = 0.5 + 0.5 * Math.sin(t * 3.1);
    ctx.fillStyle = 'rgba(232,196,118,' + (0.35 + glint * 0.5).toFixed(3) + ')';
    ctx.beginPath();
    ctx.arc(488, 452, 4, 0, Math.PI * 2);
    ctx.fill();
  }

  // --- rain bed ---
  ctx.fillStyle = f.rainStarted ? '#3d2c1e' : '#5a4630';
  ctx.beginPath();
  ctx.ellipse(660, 516, 108, 16, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = f.rainStarted ? '#4c3826' : '#6a543a';
  ctx.beginPath();
  ctx.ellipse(660, 512, 92, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  if (f.planted) {
    const h = 10 + s.bloom * 34;
    ctx.strokeStyle = '#7fc46a';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(660, 514);
    ctx.quadraticCurveTo(656, 514 - h * 0.6, 660, 514 - h);
    ctx.stroke();
    ctx.fillStyle = '#9be07e';
    ctx.beginPath();
    ctx.ellipse(648, 514 - h * 0.55, 11, 5, -0.6, 0, Math.PI * 2);
    ctx.ellipse(672, 514 - h * 0.75, 11, 5, 0.6, 0, Math.PI * 2);
    ctx.fill();
    if (s.bloom > 0.4) {
      ctx.fillStyle = '#e8c476';
      ctx.beginPath();
      ctx.arc(660, 514 - h - 4, 6 + s.bloom * 4, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // --- brass rain gauge (focal point) ---
  const gaugeGlow = ctx.createRadialGradient(652, 300, 10, 652, 300, 190);
  gaugeGlow.addColorStop(0, 'rgba(255,205,110,0.28)');
  gaugeGlow.addColorStop(1, 'rgba(255,205,110,0)');
  ctx.fillStyle = gaugeGlow;
  ctx.beginPath();
  ctx.arc(652, 300, 190, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(150,205,205,0.55)';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(576, 500);
  ctx.quadraticCurveTo(652, 130, 728, 500);
  ctx.stroke();
  ctx.fillStyle = '#8a6a34';
  ctx.fillRect(638, 300, 28, 196);
  ctx.fillStyle = '#a9823f';
  ctx.beginPath();
  ctx.moveTo(612, 300);
  ctx.lineTo(692, 300);
  ctx.lineTo(676, 252);
  ctx.lineTo(628, 252);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#c9a45c';
  ctx.beginPath();
  ctx.ellipse(652, 252, 32, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  // three dials on the column
  for (let i = 0; i < 3; i++) {
    const dy = 330 + i * 52;
    ctx.fillStyle = '#e8d9ae';
    ctx.beginPath();
    ctx.arc(652, dy, 19, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#6e5226';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = '#3d2c10';
    ctx.font = 'bold 19px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(String(s.dials[i]), 652, dy + 7);
  }
  ctx.fillStyle = '#6e5226';
  ctx.fillRect(622, 486, 60, 12);

  // --- kite-map easel ---
  ctx.strokeStyle = '#4a3a28';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(770, 474);
  ctx.lineTo(820, 300);
  ctx.lineTo(872, 474);
  ctx.moveTo(820, 330);
  ctx.lineTo(820, 474);
  ctx.stroke();
  ctx.save();
  ctx.translate(820, 348);
  ctx.rotate(-0.04);
  ctx.fillStyle = f.planted ? '#f7eec9' : '#efe3c2';
  ctx.beginPath();
  ctx.moveTo(0, -86);
  ctx.lineTo(66, -8);
  ctx.lineTo(0, 96);
  ctx.lineTo(-66, -8);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#8a6a34';
  ctx.lineWidth = 3;
  ctx.stroke();
  // chart lines
  ctx.strokeStyle = f.planted ? '#3f7d5a' : 'rgba(90,110,90,0.8)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-40, 20);
  ctx.quadraticCurveTo(-10, -20, 22, -34);
  ctx.quadraticCurveTo(40, -10, 30, 30);
  ctx.moveTo(-30, 46);
  ctx.quadraticCurveTo(0, 30, 26, 52);
  ctx.stroke();
  ctx.fillStyle = '#c2574a';
  ctx.beginPath();
  ctx.arc(22, -34, 4, 0, Math.PI * 2);
  ctx.fill();
  if (!f.mapMended) {
    ctx.strokeStyle = '#7a4a3a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-8, -60);
    ctx.lineTo(4, -30);
    ctx.lineTo(-6, 2);
    ctx.lineTo(6, 34);
    ctx.stroke();
  } else {
    ctx.strokeStyle = '#b07a3f';
    ctx.lineWidth = 2.5;
    for (let i = 0; i < 6; i++) {
      const sy = -48 + i * 18;
      ctx.beginPath();
      ctx.moveTo(-9, sy);
      ctx.lineTo(9, sy + 8);
      ctx.stroke();
    }
  }
  if (f.planted) {
    // blooming living chart: flowers along the paths
    for (let i = 0; i < 9; i++) {
      const fx = -38 + rgRand(s.seed, i + 80) * 76;
      const fy = -44 + rgRand(s.seed, i + 90) * 110;
      const r = 3 + s.bloom * 4;
      ctx.fillStyle = i % 2 ? '#d98ca6' : '#e8c476';
      ctx.beginPath();
      ctx.arc(fx, fy, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = 'rgba(127,196,106,0.8)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-50, 70);
    ctx.quadraticCurveTo(0, 30, 48, 66);
    ctx.stroke();
  }
  ctx.restore();

  // --- seed drawer cabinet ---
  ctx.fillStyle = '#4a3a28';
  ctx.fillRect(1062, 330, 160, 166);
  ctx.fillStyle = '#5d4932';
  ctx.fillRect(1052, 316, 180, 16);
  const slide = s.drawerAnim * 34;
  ctx.fillStyle = '#6e5638';
  ctx.fillRect(1076 + slide, 352, 132, 52);
  ctx.strokeStyle = '#3b2d20';
  ctx.lineWidth = 3;
  ctx.strokeRect(1076 + slide, 352, 132, 52);
  ctx.fillStyle = '#c9a45c';
  ctx.beginPath();
  ctx.arc(1142 + slide, 378, 7, 0, Math.PI * 2);
  ctx.fill();
  if (f.drawerOpen && !f.hasSeed && !f.planted) {
    ctx.fillStyle = '#2e2114';
    ctx.fillRect(1084 + slide, 360, 116, 36);
  }
  if (f.drawerOpen && f.hasSeed) {
    ctx.fillStyle = '#a8d47e';
    ctx.beginPath();
    ctx.ellipse(1142 + slide, 374, 9, 13, 0.3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#6e5638';
  ctx.fillRect(1076, 418, 132, 52);
  ctx.strokeRect(1076, 418, 132, 52);
  ctx.fillStyle = '#c9a45c';
  ctx.beginPath();
  ctx.arc(1142, 444, 7, 0, Math.PI * 2);
  ctx.fill();
  // small potted seedlings on top
  ctx.fillStyle = '#8a5a33';
  ctx.fillRect(1090, 296, 22, 20);
  ctx.fillRect(1168, 296, 22, 20);
  ctx.strokeStyle = '#7fc46a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(1101, 296);
  ctx.lineTo(1101, 282);
  ctx.moveTo(1179, 296);
  ctx.lineTo(1179, 280);
  ctx.stroke();

  // puddles with ripples
  const puddles = [[250, 522, 70], [520, 528, 56], [900, 524, 80], [1150, 528, 60]];
  for (let i = 0; i < puddles.length; i++) {
    const p = puddles[i];
    ctx.fillStyle = 'rgba(120,180,195,0.35)';
    ctx.beginPath();
    ctx.ellipse(p[0], p[1], p[2], 7, 0, 0, Math.PI * 2);
    ctx.fill();
    if (f.rainStarted) {
      const phase = (t * 0.9 + i * 0.37) % 1;
      ctx.strokeStyle = 'rgba(210,240,245,' + (0.6 * (1 - phase)).toFixed(3) + ')';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(p[0], p[1], 6 + phase * (p[2] - 8), 1.5 + phase * 5, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  // rain
  if (f.rainStarted) {
    ctx.strokeStyle = 'rgba(190,225,235,0.55)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    for (let i = 0; i < 110; i++) {
      const rx = rgRand(s.seed, i + 200) * 1280;
      const speed = 340 + rgRand(s.seed, i + 300) * 160;
      const ry = (rgRand(s.seed, i + 400) * 560 + t * speed) % 545;
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx - 3, ry + 13);
    }
    ctx.stroke();
  }

  RG.drawHotspotAffordances(ctx);
};

RG.drawHotspotAffordances = function (ctx) {
  const s = RG.state;
  const focused = RG.focusedHotspot();
  for (let i = 0; i < RG.HOTSPOTS.length; i++) {
    const h = RG.HOTSPOTS[i];
    const isFocus = focused && focused.id === h.id;
    const isHover = s.hoverId === h.id;
    // name plate
    ctx.font = 'bold 14px Georgia, serif';
    const w = ctx.measureText(h.label).width + 16;
    const px = h.x + h.w / 2 - w / 2;
    const py = h.y - 24;
    ctx.fillStyle = isFocus || isHover ? 'rgba(58,44,18,0.92)' : 'rgba(10,26,32,0.72)';
    ctx.beginPath();
    ctx.roundRect(px, py, w, 20, 5);
    ctx.fill();
    ctx.fillStyle = isFocus || isHover ? '#ffe9b0' : '#cfe3d8';
    ctx.textAlign = 'center';
    ctx.fillText(h.label, h.x + h.w / 2, py + 15);
    if (isFocus || isHover) {
      ctx.strokeStyle = isHover ? '#ffe9b0' : '#e8c476';
      ctx.lineWidth = 2.5;
      ctx.setLineDash([7, 5]);
      ctx.beginPath();
      ctx.roundRect(h.x - 3, h.y - 3, h.w + 6, h.h + 6, 8);
      ctx.stroke();
      ctx.setLineDash([]);
    }
  }
  // hover verb chip near the top of the hovered hotspot
  if (s.hoverId) {
    const h = RG.hotspotById(s.hoverId);
    if (h) {
      ctx.font = 'bold 15px Georgia, serif';
      const w = ctx.measureText(h.verb).width + 20;
      const px = Math.max(6, Math.min(1274 - w, h.x + h.w / 2 - w / 2));
      ctx.fillStyle = 'rgba(58,44,18,0.95)';
      ctx.beginPath();
      ctx.roundRect(px, 44, w, 26, 7);
      ctx.fill();
      ctx.fillStyle = '#ffe9b0';
      ctx.textAlign = 'center';
      ctx.fillText(h.verb, px + w / 2, 62);
    }
  }
};
