// Character rendering: the apprentice (satchel, rolled map, cap) and the
// storm-keeper (tall coat, umbrella, lantern), drawn from plain shapes so
// both read by silhouette at a glance.

window.RG = window.RG || {};

RG.drawApprentice = function (ctx, x, groundY, facing, walkPhase) {
  const bob = walkPhase ? Math.sin(walkPhase) * 2 : 0;
  const top = groundY - 118 + bob;
  ctx.save();
  ctx.translate(x, 0);
  ctx.scale(facing, 1);

  // shadow
  ctx.fillStyle = 'rgba(4,18,24,0.35)';
  ctx.beginPath();
  ctx.ellipse(0, groundY + 4, 30, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  // legs
  ctx.strokeStyle = '#274b57';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  const stride = walkPhase ? Math.sin(walkPhase) * 10 : 0;
  ctx.beginPath();
  ctx.moveTo(0, top + 78);
  ctx.lineTo(-6 + stride, groundY);
  ctx.moveTo(2, top + 78);
  ctx.lineTo(8 - stride, groundY);
  ctx.stroke();

  // rolled map on the back
  ctx.fillStyle = '#efe3c2';
  ctx.save();
  ctx.translate(-14, top + 34);
  ctx.rotate(0.5);
  ctx.fillRect(-4, -26, 9, 52);
  ctx.fillStyle = '#c9a45c';
  ctx.fillRect(-4, -4, 9, 6);
  ctx.restore();

  // coat
  ctx.fillStyle = '#2e7d86';
  ctx.beginPath();
  ctx.moveTo(-14, top + 80);
  ctx.lineTo(-11, top + 34);
  ctx.quadraticCurveTo(0, top + 26, 12, top + 34);
  ctx.lineTo(15, top + 80);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#25666f';
  ctx.fillRect(-13, top + 62, 27, 5);

  // satchel
  ctx.fillStyle = '#8a5a33';
  ctx.fillRect(4, top + 52, 20, 17);
  ctx.fillStyle = '#a87347';
  ctx.fillRect(4, top + 52, 20, 6);
  ctx.strokeStyle = '#6e4525';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-8, top + 34);
  ctx.lineTo(10, top + 52);
  ctx.stroke();

  // arm
  ctx.strokeStyle = '#2e7d86';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(9, top + 40);
  ctx.lineTo(17, top + 64);
  ctx.stroke();

  // head and cap
  ctx.fillStyle = '#e9b98d';
  ctx.beginPath();
  ctx.arc(1, top + 16, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#c2574a';
  ctx.beginPath();
  ctx.arc(1, top + 13, 14, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(8, top + 11, 13, 4);

  ctx.restore();
};

RG.drawKeeper = function (ctx, x, groundY, time) {
  const top = groundY - 168;
  ctx.save();
  ctx.translate(x, 0);

  // shadow and lantern glow
  ctx.fillStyle = 'rgba(4,18,24,0.4)';
  ctx.beginPath();
  ctx.ellipse(0, groundY + 4, 36, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  const glow = ctx.createRadialGradient(30, top + 92, 4, 30, top + 92, 90);
  glow.addColorStop(0, 'rgba(255,196,96,0.5)');
  glow.addColorStop(1, 'rgba(255,196,96,0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(30, top + 92, 90, 0, Math.PI * 2);
  ctx.fill();

  // long coat
  ctx.fillStyle = '#233447';
  ctx.beginPath();
  ctx.moveTo(-20, groundY);
  ctx.lineTo(-13, top + 46);
  ctx.quadraticCurveTo(0, top + 36, 14, top + 46);
  ctx.lineTo(21, groundY);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#2e4258';
  ctx.fillRect(-3, top + 48, 5, 92);

  // arm holding the lantern
  ctx.strokeStyle = '#233447';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(11, top + 58);
  ctx.lineTo(29, top + 82);
  ctx.stroke();

  // lantern
  const flicker = 0.85 + 0.15 * Math.sin(time * 7.3);
  ctx.fillStyle = '#3a2c18';
  ctx.fillRect(22, top + 82, 16, 22);
  ctx.fillStyle = 'rgba(255,205,110,' + flicker.toFixed(3) + ')';
  ctx.fillRect(25, top + 86, 10, 14);

  // head, beard, hat brim
  ctx.fillStyle = '#d9a878';
  ctx.beginPath();
  ctx.arc(0, top + 26, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#cfd6d4';
  ctx.beginPath();
  ctx.moveTo(-11, top + 30);
  ctx.quadraticCurveTo(0, top + 58, 11, top + 30);
  ctx.quadraticCurveTo(0, top + 38, -11, top + 30);
  ctx.fill();
  ctx.fillStyle = '#1b2a3a';
  ctx.fillRect(-20, top + 14, 40, 5);
  ctx.fillRect(-11, top - 2, 22, 17);

  // umbrella
  ctx.strokeStyle = '#15222f';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-16, top + 70);
  ctx.lineTo(-22, top - 26);
  ctx.stroke();
  ctx.fillStyle = '#39506b';
  ctx.beginPath();
  ctx.moveTo(-86, top - 22);
  ctx.quadraticCurveTo(-22, top - 66, 44, top - 22);
  ctx.quadraticCurveTo(12, top - 32, -22, top - 22);
  ctx.quadraticCurveTo(-54, top - 32, -86, top - 22);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(190,220,230,0.35)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-22, top - 58);
  ctx.lineTo(-60, top - 26);
  ctx.moveTo(-22, top - 58);
  ctx.lineTo(16, top - 26);
  ctx.stroke();

  ctx.restore();
};
