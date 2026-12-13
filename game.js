function drawSky(ph, night) {
  const sc = skyColors(ph);
  const g = ctx.createLinearGradient(0, 0, 0, GY);
  g.addColorStop(0, sc[0]); g.addColorStop(1, sc[1]);
  ctx.fillStyle = g; ctx.fillRect(-20, -20, W + 40, GY + 40);

  const sa = clamp((night - .45) / .4, 0, 1);
  if (sa > 0) {
    stars.forEach((s) => {
      ctx.globalAlpha = sa * (.5 + .5 * Math.sin(t * 2 + s.p));
      ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 7); ctx.fill();
    });
    ctx.globalAlpha = 1;
  }

  const a = ph * Math.PI * 2;
  const sunX = W / 2 + Math.sin(a) * 190, sunY = 330 - Math.cos(a) * 260;
  const moonX = W / 2 - Math.sin(a) * 190, moonY = 330 + Math.cos(a) * 260;
  if (sunY < GY + 40) {
    const h = clamp((GY - sunY) / 400, 0, 1);
    const gl = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, 110);
    gl.addColorStop(0, "rgba(255,210,120,.45)"); gl.addColorStop(1, "rgba(255,210,120,0)");
    ctx.fillStyle = gl; ctx.fillRect(sunX - 120, sunY - 120, 240, 240);
    ctx.fillStyle = mixRGB(hex("#ff8a3d"), hex("#fff1a8"), h);
    ctx.beginPath(); ctx.arc(sunX, sunY, 34, 0, 7); ctx.fill();
  }
  if (moonY < GY + 40) {
    ctx.fillStyle = "rgba(220,230,255,.18)"; ctx.beginPath(); ctx.arc(moonX, moonY, 40, 0, 7); ctx.fill();
    ctx.fillStyle = "#eef2ff"; ctx.beginPath(); ctx.arc(moonX, moonY, 26, 0, 7); ctx.fill();
    ctx.fillStyle = "#cfd6f0";
    ctx.beginPath(); ctx.arc(moonX - 8, moonY - 5, 5, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(moonX + 9, moonY + 6, 4, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(moonX + 3, moonY - 12, 3, 0, 7); ctx.fill();
  }

  const ca = .92 - night * .6;
  clouds.forEach((c) => {
    ctx.fillStyle = "rgba(255,255,255," + ca + ")";
    const s = c.s;
    [[0, 0, 18], [20, -8, 22], [42, 0, 17], [22, 6, 18]].forEach((q) => {
      ctx.beginPath(); ctx.arc(c.x + q[0] * s, c.y + q[1] * s, q[2] * s, 0, 7); ctx.fill();
    });
  });
}
function ridge(off, base, amp, col, k) {
  ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-10, GY + 2);
  for (let x = -10; x <= W + 10; x += 6) {
    const wx = x + off;
    const y = base - (Math.sin(wx * .011 * k) * .5 + .5) * amp - (Math.sin(wx * .027 * k + 1.7) * .5 + .5) * amp * .5;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(W + 10, GY + 2); ctx.closePath(); ctx.fill();
}
function drawTrees() {
  const off = world * .5, step = 110, base = Math.floor(off / step);
  for (let i = -1; i <= Math.ceil(W / step) + 1; i++) {
    const id = base + i, hv = hash(id);
    if (hv > .78) continue;
    const x = id * step - off + hash(id + 9) * 40, h = 60 + hv * 60;
    ctx.fillStyle = "#4a3426"; ctx.fillRect(x - 4, GY - 14, 8, 16);
    ["#2e6e4a", "#35805a", "#3d9566"].forEach((c, k) => {
      const w = (44 - k * 10) * (h / 90), yb = GY - 12 - k * h * .3, hh = h * .42;
      ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(x - w, yb); ctx.lineTo(x, yb - hh); ctx.lineTo(x + w, yb); ctx.closePath(); ctx.fill();
    });
  }
}
function drawGround() {
  const g = ctx.createLinearGradient(0, GY, 0, H);
  g.addColorStop(0, "#8c5a34"); g.addColorStop(1, "#47291a");
  ctx.fillStyle = g; ctx.fillRect(-20, GY, W + 40, H - GY + 20);
  const off = world;
  for (let i = -1; i < 9; i++) {
    const id = Math.floor(off / 70) + i, x = id * 70 - off + hash(id) * 40, y = GY + 40 + hash(id + 3) * 90;
    ctx.fillStyle = "rgba(60,32,16,.45)";
    ctx.beginPath(); ctx.ellipse(x, y, 10 + hash(id + 5) * 10, 5, 0, 0, 7); ctx.fill();
  }
  ctx.fillStyle = "#5cc15a"; ctx.fillRect(-20, GY, W + 40, 16);
  ctx.fillStyle = "#86dd6f"; ctx.fillRect(-20, GY, W + 40, 4);
  ctx.fillStyle = "#3f9a45";
  const bs = 16, bb = Math.floor(off / bs);
  for (let i = -1; i < W / bs + 2; i++) {
    const x = (bb + i) * bs - off;
    ctx.beginPath(); ctx.moveTo(x, GY + 16); ctx.lineTo(x + 4, GY + 8 + hash(bb + i) * 4); ctx.lineTo(x + 8, GY + 16); ctx.closePath(); ctx.fill();
  }
}
function drawCrate(o) {
  for (let l = 0; l < o.st; l++) {
    const y = GY - 42 * (l + 1);
    ctx.fillStyle = "#c58b4a"; ctx.fillRect(o.x, y, 42, 42);
    ctx.strokeStyle = "#7a4a1f"; ctx.lineWidth = 3; ctx.strokeRect(o.x + 1.5, y + 1.5, 39, 39);
    ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(o.x + 4, y + 4); ctx.lineTo(o.x + 38, y + 38); ctx.moveTo(o.x + 38, y + 4); ctx.lineTo(o.x + 4, y + 38); ctx.stroke();
    ctx.fillStyle = "rgba(255,255,255,.18)"; ctx.fillRect(o.x + 3, y + 3, 36, 4);
  }
}
function drawSpike(o) {
  ctx.fillStyle = "#566077"; ctx.fillRect(o.x, o.y + 24, o.w, 6);
  const n = 3, w = o.w / n;
  for (let i = 0; i < n; i++) {
    const x = o.x + i * w;
    ctx.fillStyle = "#b9c3d6"; ctx.strokeStyle = "#566077"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x + 1, o.y + 25); ctx.lineTo(x + w / 2, o.y); ctx.lineTo(x + w - 1, o.y + 25); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,.7)"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(x + w / 2 - 2, o.y + 6); ctx.lineTo(x + 5, o.y + 22); ctx.stroke();
  }
}
function drawBird(o) {
  const cx = o.x + o.w / 2, cy = o.y + o.h / 2, fl = Math.sin(t * 18);
  ctx.fillStyle = "#6a4cf0"; ctx.beginPath(); ctx.ellipse(cx, cy, 20, 12, 0, 0, 7); ctx.fill();
  ctx.fillStyle = "#8f78ff"; ctx.beginPath(); ctx.ellipse(cx + 2, cy + 3, 13, 6, 0, 0, 7); ctx.fill();
  ctx.fillStyle = "#4f35c9";
  ctx.beginPath(); ctx.moveTo(cx - 6, cy - 4); ctx.lineTo(cx + 8, cy - 4); ctx.lineTo(cx + 2, cy - 4 - 20 * fl); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#ffb020"; ctx.beginPath(); ctx.moveTo(cx - 18, cy - 3); ctx.lineTo(cx - 30, cy + 2); ctx.lineTo(cx - 18, cy + 5); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(cx - 10, cy - 4, 4, 0, 7); ctx.fill();
  ctx.fillStyle = "#1a1a2a"; ctx.beginPath(); ctx.arc(cx - 11, cy - 4, 2, 0, 7); ctx.fill();
  ctx.fillStyle = "#4f35c9"; ctx.beginPath(); ctx.moveTo(cx + 18, cy); ctx.lineTo(cx + 30, cy - 6); ctx.lineTo(cx + 28, cy + 5); ctx.closePath(); ctx.fill();
}
function drawSaw(o) {
  ctx.save(); ctx.translate(o.x + 22, o.y + 22); ctx.rotate(o.rot);
  ctx.fillStyle = "#cfd6e4"; ctx.strokeStyle = "#566077"; ctx.lineWidth = 2;
  ctx.beginPath();
  for (let i = 0; i < 12; i++) {
    const a1 = i / 12 * Math.PI * 2, a2 = (i + .5) / 12 * Math.PI * 2, a3 = (i + 1) / 12 * Math.PI * 2;
    ctx.lineTo(Math.cos(a1) * 17, Math.sin(a1) * 17);
    ctx.lineTo(Math.cos(a2) * 23, Math.sin(a2) * 23);
    ctx.lineTo(Math.cos(a3) * 17, Math.sin(a3) * 17);
  }
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#e8edf7"; ctx.beginPath(); ctx.arc(0, 0, 11, 0, 7); ctx.fill();
  ctx.fillStyle = "#566077"; ctx.beginPath(); ctx.arc(0, 0, 5, 0, 7); ctx.fill();
  ctx.restore();
}
function drawCoins() {
  cns.forEach((c) => {
    const w = Math.abs(Math.cos(t * 5 + c.x * .03)) * 10 + 2;
    ctx.fillStyle = "#ffc928"; ctx.strokeStyle = "#b87d00"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(c.x, c.y, w, 11, 0, 0, 7); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#fff0a0"; ctx.beginPath(); ctx.ellipse(c.x - w * .25, c.y - 3, w * .3, 4, 0, 0, 7); ctx.fill();
  });
}
function drawPlayer() {
  const x = P.x, y = P.y, air = !P.ground;
  const sh = clamp(1 - (GY - y) / 220, .25, 1);
  ctx.fillStyle = "rgba(0,0,0," + (.28 * sh) + ")";
  ctx.beginPath(); ctx.ellipse(x, GY + 6, 20 * sh, 5 * sh, 0, 0, 7); ctx.fill();

  ctx.save();
  ctx.translate(x, y); ctx.scale(1 + P.squash, 1 - P.squash);
  ctx.translate(0, -28); ctx.rotate(P.rot); ctx.translate(0, 28);
  const ph = P.run;

  ctx.strokeStyle = "#ffd23f"; ctx.lineWidth = 8; ctx.lineCap = "round"; ctx.lineJoin = "round";
  ctx.beginPath(); ctx.moveTo(-6, -48);
  for (let i = 1; i <= 7; i++) {
    ctx.lineTo(-6 - i * 8, -48 + Math.sin(ph * .9 - i * .7) * (2 + i * .7) + (air ? -P.vy * .012 * i * .5 : 0));
  }
  ctx.stroke();

  for (let k = 1; k >= 0; k--) {
    const a = air ? (k ? .8 : -.6) : Math.sin(ph + k * Math.PI) * .95;
    const fx = Math.sin(a) * 22, fy = -24 + Math.cos(a) * 22;
    ctx.strokeStyle = k ? "#1d2c70" : "#26398f"; ctx.lineWidth = 10;
    ctx.beginPath(); ctx.moveTo(0, -24); ctx.lineTo(fx, fy); ctx.stroke();
    ctx.fillStyle = "#f4f6ff"; ctx.beginPath(); ctx.ellipse(fx + 3, fy + 1, 8, 5, 0, 0, 7); ctx.fill();
  }

  ctx.fillStyle = "#ff5a3c"; rr(-15, -54, 30, 34, 11); ctx.fill();
  ctx.fillStyle = "#2a2a3a"; ctx.fillRect(-15, -34, 30, 5);
  ctx.fillStyle = "rgba(255,255,255,.22)"; rr(-10, -51, 8, 14, 4); ctx.fill();

  for (let k = 0; k < 2; k++) {
    const a = air ? (k ? -2.6 : 2.6) : Math.sin(ph + (k ? 0 : Math.PI)) * 1.0;
    const hx = Math.sin(a) * 18, hy = -46 + Math.cos(a) * 16;
    ctx.strokeStyle = "#ff5a3c"; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.moveTo(0, -46); ctx.lineTo(hx, hy); ctx.stroke();
    ctx.fillStyle = "#ffd3ac"; ctx.beginPath(); ctx.arc(hx, hy, 5, 0, 7); ctx.fill();
  }

  ctx.fillStyle = "#ffd3ac"; ctx.beginPath(); ctx.arc(1, -68, 16, 0, 7); ctx.fill();
  ctx.fillStyle = "#2b2140"; ctx.beginPath(); ctx.arc(1, -68, 16, Math.PI, 0); ctx.fill();
  ctx.fillStyle = "#ff2d55"; ctx.fillRect(-15, -72, 32, 6);
  ctx.strokeStyle = "#ff2d55"; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(-14, -70); ctx.lineTo(-26, -66 + Math.sin(ph * 1.1) * 4); ctx.stroke();
  ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.ellipse(8, -64, 3.5, 4, 0, 0, 7); ctx.fill();
  ctx.fillStyle = "#1a1a2a"; ctx.beginPath(); ctx.arc(9.5, -64, 2, 0, 7); ctx.fill();
  ctx.restore();
}
function drawParts() {
  parts.forEach((p) => {
    ctx.globalAlpha = clamp(p.l / p.m, 0, 1);
    ctx.fillStyle = "rgb(" + p.c[0] + "," + p.c[1] + "," + p.c[2] + ")";
    ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill();
  });
  ctx.globalAlpha = 1;
}
function drawHUD() {
  ctx.fillStyle = "rgba(10,16,40,.55)"; rr(14, 14, 132, 58, 12); ctx.fill();
  txt("Ball", 28, 34, 12, "#9fb0e0", "left", "normal");
  txt(String(score), 28, 62, 28, "#fff", "left");
  ctx.fillStyle = "rgba(10,16,40,.55)"; rr(W - 110, 14, 96, 40, 12); ctx.fill();
  ctx.fillStyle = "#ffc928"; ctx.strokeStyle = "#b87d00"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(W - 90, 34, 10, 0, 7); ctx.fill(); ctx.stroke();
  txt(String(coins), W - 70, 42, 22, "#fff", "left");
  txt("Rekord: " + best, W - 14, 74, 12, "#e8ecff", "right", "normal");
}
function drawMenu() {
  ctx.fillStyle = "rgba(10,16,40,.35)"; ctx.fillRect(0, 0, W, H);
  if (userName) txt("Salom, " + userName + "!", W / 2, 150, 18, "#fff", "center", "normal");
  const by = Math.sin(t * 2.5) * 6;
  ctx.lineWidth = 8; ctx.strokeStyle = "#1a1040"; ctx.lineJoin = "round";
  ctx.font = "bold 72px system-ui,-apple-system,Segoe UI,Roboto,sans-serif"; ctx.textAlign = "center";
  ctx.strokeText("YUGUR!", W / 2, 240 + by);
  txt("YUGUR!", W / 2, 240 + by, 72, "#ffd23f");
  txt("Bosing: sakrang. Havoda yana bosing: ikkinchi sakrash", W / 2, 290, 14, "#fff", "center", "normal");
  txt("Rekord: " + best, W / 2, 322, 18, "#ffc928");
  if (invited && !giftUsed) txt("Do'stingiz taklifi: bepul qayta tirilish sovg'a!", W / 2, 360, 14, "#7dff9a", "center", "normal");
  btn("invite", "Do'stni taklif qil", 110, 560, 200, 44, "#8a4fe0");
  ctx.globalAlpha = .5 + .5 * Math.sin(t * 4);
  txt("Boshlash uchun ekranni bosing", W / 2, 640, 18, "#fff");
  ctx.globalAlpha = 1;
}
function drawOver() {
  ctx.fillStyle = "rgba(10,16,40,.5)"; ctx.fillRect(0, 0, W, H);
  const gift = invited && !giftUsed, canRevive = !reviveUsed;
  const n = (canRevive ? 1 : 0) + 3, ch = 226 + n * 56 + 8;
  ctx.fillStyle = "rgba(14,20,52,.92)"; rr(40, 130, W - 80, ch, 20); ctx.fill();
  ctx.strokeStyle = "#ffd23f"; ctx.lineWidth = 3; rr(40, 130, W - 80, ch, 20); ctx.stroke();
  txt("O'yin tugadi", W / 2, 180, 30, "#fff");
  txt("Ball", W / 2, 214, 14, "#9fb0e0", "center", "normal");
  txt(String(score), W / 2, 266, 54, "#ffd23f");
  if (newBest) txt("Yangi rekord!", W / 2, 302, 20, "#7dff9a");
  else txt("Rekord: " + best, W / 2, 302, 18, "#c9d3f5", "center", "normal");
  txt("Tangalar: " + coins, W / 2, 334, 18, "#ffc928");
  if (overT > .3) {
    let y = 356;
    if (canRevive) {
      btn("revive", adBusy ? "Yuklanmoqda..." : (gift ? "Bepul qayta tirilish (sovg'a)" : "Reklama ko'r: qayta tirilish"), 70, y, 280, 46, "#1fae5b");
      y += 56;
    }
    btn("share", "Natijani ulashish", 70, y, 280, 46, "#2a7de1"); y += 56;
    btn("invite", "Do'stni taklif qil", 70, y, 280, 46, "#8a4fe0"); y += 56;
    btn("again", "Qayta o'ynash", 70, y, 280, 46, "#ffd23f", "#1a1040");
  }
}

function draw() {
  btns = [];
  ctx.save();
  if (shake > .5) ctx.translate(rnd(-shake, shake), rnd(-shake, shake));
  const ph = (world / 26000) % 1, night = (1 - Math.cos(ph * Math.PI * 2)) / 2;
  drawSky(ph, night);
  ridge(world * .06, GY - 120, 110, "#8fb0dc", .6);
  ridge(world * .15, GY - 60, 80, "#6ea58f", 1);
  drawTrees();
  drawGround();
  ctx.fillStyle = "rgba(8,12,40," + (night * .42) + ")"; ctx.fillRect(-20, -20, W + 40, H + 40);
  drawCoins();
  obs.forEach((o) => {
    if (o.type === "crate") drawCrate(o);
    else if (o.type === "spike") drawSpike(o);
    else if (o.type === "bird") drawBird(o);
    else drawSaw(o);
  });
  drawParts();
  if (inv > 0) ctx.globalAlpha = .45 + .4 * Math.sin(t * 30);
  drawPlayer();
  ctx.globalAlpha = 1;
  ctx.restore();

  if (state === "play" || state === "over") drawHUD();
  if (state === "menu") drawMenu();
  if (state === "over") drawOver();
  if (flash > 0) { ctx.fillStyle = "rgba(255,255,255," + (flash * .55) + ")"; ctx.fillRect(0, 0, W, H); }
}

let last = 0;
function frame(ts) {
  const dt = Math.min(.033, (ts - last) / 1000 || 0);
  last = ts;
  update(dt); draw();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
                               
