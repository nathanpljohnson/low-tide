const FW = 160, FH = 128, MW = 40, MH = 32;
let fA = new Float32Array(FW * FH), fB = new Float32Array(FW * FH), damp = new Float32Array(FW * FH), dampOf = '';
const field = new Uint8Array(FW * FH * 4), mindT = new Uint8Array(MW * MH * 4), clear_ = new Float32Array(MW * MH), sat_ = new Float32Array(MW * MH);
const soul = { r: 0, first: 1, still: 0, zoom: 1, zx: 80, zy: 80, bits: [], cuts: [], by: null, glow: 0, slow: 0, fell: 0, back: 0, sweep: null, hot: 0, ghost: null, age: 0, last: null, room: '', open: 0, walked: 0, seen: 0, rate: 1 };
const dab = (x, y, a, r = 3) => { for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const X = x + i | 0, Y = y + j | 0, d = hyp(i, j); if (d <= r && X > 0 && X < FW - 1 && Y > 0 && Y < FH - 1) fA[Y * FW + X] += a * (1 - d / (r + 1)); } };
const cell = (x, y) => Math.max(0, Math.min(39, x / 4 | 0)) + 40 * Math.max(0, Math.min(31, y / 4 | 0));
const wayOf = K => { const s = (S.way || {})[K] || '', o = []; for (let i = 0; i < s.length; i += 2) { const n = parseInt(s.slice(i, i + 2), 36); o.push([n % 40 * 4 + 2, (n / 40 | 0) * 4 + 2]); } return o; };
function look(e) { let s = e.hero ? SP.hero : e.def ? SP[e.def.spr] : e.k === 'g' ? SP.guard || SP.man : e.k === 'Z' ? SP.bram : SP[e.k]; s = s || SP.X; return s.s ? s.s[0] : s; }
function shatter(e, sx, sy, n) {
  const im = look(e), w = im.width, h = im.height, d = im.getContext('2d').getImageData(0, 0, w, h).data, a0 = Math.atan2(e.y - sy, e.x - sx), room = 1500 - soul.bits.length, all = []; let k = 0;
  for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 99) all.push(i); const skip = Math.max(1, all.length / Math.max(1, Math.min(n || 1100, room)));
  for (let q = 0; q < all.length; q += skip) { const i = all[q | 0], x = i / 4 % w, y = i / 4 / w | 0, a = a0 + (rnd(1) - .5) * 2.6, v = .3 + rnd(e.big ? 1.9 : 1.3); soul.bits.push({ x: e.x - w / 2 + x, y: e.y + h / 2 - 3 - rnd(3), z: h - y, vx: Math.cos(a) * v + (x - w / 2) * .03, vy: Math.sin(a) * v * .8, vz: rnd(1.6) + (h - y) * .04, c: d[i] | d[i + 1] << 8 | d[i + 2] << 16 | 255 << 24, t: 0, go: 42 + rnd(e.big ? 90 : 46), home: k++ % 5 !== 0 }); }
}
function halve(im, x, y, a) {
  const nx = -Math.sin(a), ny = Math.cos(a), w = im.width, h = im.height; return [1, -1].map(s => { const c = cv(w, h), g = c.getContext('2d'); g.drawImage(im, 0, 0); const d = g.getImageData(0, 0, w, h); let n = 0, sx = 0, sy = 0; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const o = (j * w + i) * 4; if (((i + .5 - x) * nx + (j + .5 - y) * ny) * s < 0) d.data[o + 3] = 0; else if (d.data[o + 3] > 99) { n++; sx += i; sy += j; if (Math.abs((i + .5 - x) * nx + (j + .5 - y) * ny) < .8) { d.data[o] = 255; d.data[o + 1] = 244; d.data[o + 2] = 214; } } } g.putImageData(d, 0, 0); return { im: c, n, s, nx: nx * s, ny: ny * s, mx: sx / (n || 1) - w / 2, my: sy / (n || 1) - h / 2 }; });
}
function slice(im, x, y, by, big) {
  const dx = x - by.x, dy = y - by.y, d = hyp(dx, dy) || 1, thrust = by.arm === 'spear', a = Math.atan2(dy, dx) + (thrust ? 0 : Math.PI / 2) + (by.t - 4) * .09, near = Math.max(-5, Math.min(5, thrust ? 0 : by.r - d)), off = [im.width / 2 + dx / d * near, im.height / 2 + dy / d * near], P = halve(im, ...off, a); if (P[0].n < 12 || P[1].n < 12) return 0;
  for (const q of P) soul.cuts.push({ ...q, x, y: y + 2, z: 2, vx: q.nx * (big ? .7 : 1) + dx / d * .8, vy: q.ny * .35 + dy / d * .5, vz: 1.5 + rnd(.8) - q.ny * .5, a: 0, va: q.s * (.05 + rnd(.05)), t: 0, go: big ? 90 : 44, big }); return 1;
}
function cutTick() {
  soul.cuts = soul.cuts.filter(c => {
    c.t++; const n = at(c.x + c.vx, c.y + c.vy); if (n === '' || (TALL[n] && !c.leaf)) { c.vx *= -.4; c.vy *= -.4; } c.x += c.vx; c.y += c.vy; c.z += c.vz; c.vz -= .15; c.a += c.va; if (c.z < 0) { c.z = 0; c.vz = c.vz < -.8 ? -c.vz * .3 : 0; c.vx *= .6; c.vy *= .6; c.va *= .5; if (c.vz) dab(c.x, c.y, 1, 2); }
    if (c.t < c.go) return true; const w = c.im.width, h = c.im.height, d = c.im.getContext('2d').getImageData(0, 0, w, h).data, step = c.leaf ? 5 : Math.max(1, c.n / Math.min(c.big ? 520 : 130, Math.max(1, 1500 - soul.bits.length))); let k = 0, i = 0; for (let o = 0; o < d.length; o += 4) if (d[o + 3] > 99 && ++i >= step) { i -= step; const X = o / 4 % w - w / 2, Y = (o / 4 / w | 0) - h / 2, C = Math.cos(c.a), s = Math.sin(c.a); soul.bits.push({ x: c.x + X * C - Y * s, y: c.y, z: Math.max(1, h / 2 + c.z - 4 - (X * s + Y * C)), vx: rnd(.6) - .3, vy: rnd(.6) - .3, vz: rnd(.8), c: d[o] | d[o + 1] << 8 | d[o + 2] << 16 | 255 << 24, t: 0, go: 16 + rnd(26), home: !c.leaf && k++ % 5 !== 0 }); if (c.leaf) soul.bits[soul.bits.length - 1].t = 1380; } return false;
  });
}
function drawCut(c) { X2.save(); X2.translate(Math.round(c.x), Math.round(c.y)); X2.rotate(c.a); X2.drawImage(c.im, -c.im.width / 2, -c.im.height / 2); X2.restore(); }
function gather() {
  const im = look({ hero: 1 }), w = im.width, h = im.height, d = im.getContext('2d').getImageData(0, 0, w, h).data, p = G.p;
  for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 99) { const x = i / 4 % w, y = i / 4 / w | 0, a = rnd(6.3), r = 26 + rnd(60); soul.bits.push({ tx: p.x - 8 + x, ty: p.y - 10 + y, x: p.x + Math.cos(a) * r, y: p.y + Math.sin(a) * r, z: 0, c: d[i] | d[i + 1] << 8 | d[i + 2] << 16 | 255 << 24, t: 0, go: rnd(12), form: 1 }); }
  soul.back = 46;
}
{
  const _kill = kill, _take = takeHit, _retry = retry, _load = load, _hurt = hurt;
  kill = function (e) {
    const p = G.p, me = G; const by = soul.by; if (!calm && !(by && by.e === e && e.id !== 'flat' && slice(look(e), e.x, e.y, by, e.big))) shatter(e, p.x, p.y, e.big ? 1100 : 260); else if (!calm && by.clean && !e.big) { pop(e.x, e.y - 16, 'CLEAN CUT'); G.drops.push({ k: 's', x: e.x, y: e.y, t: 500 }); sfx('counter'); } dab(e.x, e.y, e.big ? 9 : 4, e.big ? 9 : 5); if (e.big && !calm) soul.slow = 80;
    _kill(e); if (G === me && !G.ents.some(o => !o.asleep)) soul.sweep = { x: e.x, y: e.y, r: 0 };
  };
  hurt = function (e, dmg, o, sx, sy) { const h = e.hp, k = G.p.atk, [vx, vy] = V[G.p.d], R = { spear: 21, axe: 15, sickle: 20, star: 22 }[o.arm] || 14; soul.by = o.arm && !o.shot && !o.el && o.arm !== 'chain' && k ? { e, x: sx, y: sy, r: R, arm: o.arm, t: Math.min(9, k.t), clean: !o.weak && Math.abs((e.x - sx) * vy) + Math.abs((e.y - sy) * vx) < 3.5 } : null; const r = _hurt(e, dmg, o, sx, sy); soul.by = null; if (e.hp < h) dab(e.x, e.y, o.full ? 3.4 : 1.6, o.full ? 5 : 3); return r; };
  takeHit = function (...a) {
    const o = G.over; _take(...a); if (G.over && !o) { soul.fell = 1; if (!calm) shatter({ hero: 1, x: G.p.x, y: G.p.y }, a[1], a[2]); dab(G.p.x, G.p.y, 8, 8);
      const F = S.fell = S.fell || {}, L = F[key()] = F[key()] || []; if (L.length < 14) { let x = G.p.x, y = G.p.y + 4; for (let i = 0; i < 24 && (!floorAt(x, y) || L.some(q => hyp(q[0] - x, q[1] - y) < 7)); i++) { x = G.p.x + rnd(16 + i * 2) - 8 - i; y = G.p.y + rnd(16 + i * 2) - 8 - i; } if (floorAt(x, y)) L.push([x | 0, y | 0]); } }
  };
  retry = function () { _retry(); soul.fell = 0; soul.r = 0; soul.first = 1; soul.age = 0; if (!calm) gather(); };
  load = function () {
    const K = S.area + S.x + ',' + S.y, seen = S.seen[K]; soul.first = !seen; soul.r = seen ? 400 : 8; soul.age = 0; soul.room = K; soul.bits = soul.bits.length > 900 ? [] : soul.bits.filter(b => b.form); fA.fill(0); fB.fill(0); soul.cuts = []; soul.sweep = null; soul.still = 0; soul.last = null; soul.fell = 0;
    const w = wayOf(K); let cut = 0; w.forEach((q, i) => { if (i && hyp(q[0] - w[i - 1][0], q[1] - w[i - 1][1]) > 22) cut = i; }); soul.ghost = w.length - cut > 5 ? { w: w.slice(cut), t: 0 } : null;
    _load(); soul.hot = G.ents.some(e => !e.asleep) ? 1 : 0; soul.worn = null;
  };
}
function wave() {
  const K = soul.room + G.g.join(''); if (K !== dampOf) { dampOf = K; for (let y = 0; y < FH; y++) for (let x = 0; x < FW; x++) { const c = G.g[(y >> 4) * 10 + (x >> 4)]; damp[y * FW + x] = 'Ww'.includes(c) ? .986 : TALL[c] ? 0 : .9; } }
  for (let y = 1; y < FH - 1; y++) for (let i = y * FW + 1, e = i + FW - 2; i < e; i++) { const m = damp[i]; fB[i] = m ? ((fA[i - 1] + fA[i + 1] + fA[i - FW] + fA[i + FW]) * .5 - fB[i]) * m : 0; }
  const t = fA; fA = fB; fB = t;
}
function worn() {
  const w = soul.worn = new Uint8Array(FW * FH), pts = wayOf(soul.room); let a = null;
  for (const q of pts) { if (a && hyp(q[0] - a[0], q[1] - a[1]) <= 22) { const n = Math.max(1, hyp(q[0] - a[0], q[1] - a[1])); for (let i = 0; i < n; i++) { const X = a[0] + (q[0] - a[0]) * i / n | 0, Y = a[1] + 5 + (q[1] - a[1]) * i / n | 0; for (const [b, c, v] of [[0, 0, 40], [1, 0, 22], [-1, 0, 22], [0, 1, 22], [2, 1, 9], [-2, -1, 9]]) { const o = (Y + c) * FW + X + b; if (Y + c < FH && Y + c >= 0) w[o] = Math.min(150, w[o] + v); } } } a = q; }
}
function soulTick() {
  soul.age++; if (titleOn || !G.p) { soul.zoom = 1; return; } const p = G.p, boss = G.ents.find(e => e.big), hostile = G.ents.some(e => !e.asleep), talk = G.dlg, low = S.hp / S.max <= .3 && !G.over;
  const quiet = !hostile && !talk && !busy() && !window.menu && !inp.x && !inp.y && !p.atk && !G.hook; soul.still = quiet ? Math.min(400, soul.still + 1) : soul.still > 150 ? 150 : Math.max(0, soul.still - 12);
  if (soul.fell) soul.fell++; if (soul.back) soul.back--; soul.glow *= .95; soul.r += soul.first ? 3.4 : 20;
  if (!G.fade && !G.slide && !G.over) {
    const i = cell(p.x, p.y), wet = 'Ww'.includes(at(p.x, p.y + 5)) && at(p.x, p.y + 5); if (p.walk && frame % 7 === 0) dab(p.x, p.y + 5, wet ? 1.5 : .5, 2); for (const e of G.ents) if (!e.asleep && frame % 9 === 0 && 'Ww'.includes(at(e.x, e.y + 5) || '-')) dab(e.x, e.y + 5, .9, 2);
    if (frame % 9 === 0 && soul.last !== i && !G.hook) { soul.last = i; S.way = S.way || {}; S.way[soul.room] = ((S.way[soul.room] || '') + i.toString(36).padStart(2, '0')).slice(-180); soul.worn = null; }
    for (const f of G.fx) if (f.ring && f.t > 13) dab(f.x, f.y, 5, 7); if (frame % 23 === 0) G.g.forEach((c, j) => { if (c === 'W' && Math.random() < .16) dab(j % 10 * 16 + rnd(16), (j / 10 | 0) * 16 + rnd(16), .55, 2); });
  }
  wave(); if (!soul.worn) worn(); for (let i = 0; i < FW * FH; i++) { const o = i * 4; field[o] = Math.max(0, Math.min(255, 128 + fA[i] * 34)); field[o + 1] = soul.worn[i]; }
  if (soul.sweep) { soul.sweep.r += 2.3; if (soul.sweep.r > 260) soul.sweep = null; }
  const who = talk && (G.npcs.slice().sort((a, b) => hyp(a.x - p.x, a.y - p.y) - hyp(b.x - p.x, b.y - p.y))[0]), near = who && hyp(who.x - p.x, who.y - p.y) < 44, beat = low ? .5 + .5 * Math.sin(frame / 9) : 0, fall = soul.fell ? Math.min(1, soul.fell / 62) : 0;
  for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) {
    const i = y * MW + x, X = x * 4 + 2, Y = y * 4 + 2, d = hyp(X - p.x, Y - p.y); let c = Math.max(0, Math.min(1, (soul.r - d) / 46 + .1)), s = soul.hot && !soul.sweep && hostile ? .5 : 1.08;
    if (soul.sweep) { const q = soul.sweep.r - hyp(X - soul.sweep.x, Y - soul.sweep.y); s = q < 0 ? .5 : 1.08 + Math.max(0, 1 - q / 42) * .34; }
    if (low) { c = Math.min(c, 1 - Math.max(0, Math.min(1, (d - 44) / 50)) * (.42 + beat * .16)); s *= 1 - Math.max(0, Math.min(1, (d - 30) / 60)) * .5; }
    if (near) { const m = Math.min(d, hyp(X - who.x, Y - who.y)); c = Math.min(c, 1 - Math.max(0, Math.min(1, (m - 34) / 30)) * .28); s *= 1 - Math.max(0, Math.min(1, (m - 26) / 40)) * .35; }
    for (const e of G.ents) if (!e.asleep) { const q = hyp(X - e.x, Y - e.y), r = e.big ? 26 : 9; if (q < r + 22) { const k = Math.min(1, (r + 22 - q) / 22); if (e.big && soul.age < 60) c = Math.min(c, 1 - k * (1 - soul.age / 60)); else if (soul.age > 24) c = Math.max(c, Math.min(1, k * 1.8)); s = Math.max(s, k * 1.1); } }
    for (const o of G.shots.concat(G.haz.filter(h => h.r))) if (hyp(X - o.x, Y - o.y) < 14 + (o.r || 0)) { c = 1; s = Math.max(s, 1.1); }
    if (fall) { c *= 1 - fall; s *= 1 - fall * .8; } clear_[i] = calm && !fall ? 1 : c; const k = s > 1.1 ? .5 : .22; sat_[i] = soul.age < 2 ? s : sat_[i] + (s - sat_[i]) * k; mindT[i * 4] = clear_[i] * 255; mindT[i * 4 + 1] = Math.min(255, sat_[i] * 127);
  }
  const close = soul.still > 150 ? 1.75 : near ? 1.22 : 1, z = calm ? 1 : close, tx = near ? (p.x + who.x) / 2 : p.x, ty = (near ? (p.y + who.y) / 2 : p.y) + 16, k = close > 1.5 ? .012 : .07; soul.zoom += (z - soul.zoom) * k; const f = near || close > 1.5 ? .08 : .02; soul.zx += (tx - soul.zx) * f; soul.zy += (ty - soul.zy) * f; if (soul.zoom < 1.01 && z === 1) { soul.zoom = 1; soul.zx = p.x; soul.zy = p.y + 16; }
  if (soul.slow) soul.slow--; soul.rate = soul.slow > 0 ? soul.slow > 20 ? .22 : .22 + (20 - soul.slow) * .039 : 1;
  if (musicTone && frame % 12 === 0) musicTone.frequency.setTargetAtTime(G.over ? 160 : low ? 700 + beat * 300 : soul.still > 150 ? 1500 : hostile ? 5200 : 16000, AC.currentTime, .25);
  if (soul.rate >= 1 || frame % 3 === 0) cutTick(); bits(p);
}
function bits(p) {
  soul.bits = soul.bits.filter(b => {
    b.t++; if (b.form) { if (b.t > b.go) { b.x += (b.tx - b.x) * .16; b.y += (b.ty - b.y) * .16; } return soul.back > 0; }
    const j = (b.y | 0) * FW + (b.x | 0), c = at(b.x, b.y);
    if (b.t < b.go || !b.home || G.over) {
      b.x += b.vx; b.y += b.vy; b.z += b.vz; b.vz -= .16; const n = at(b.x, b.y); if (n === '' || (TALL[n] && n !== c)) { b.x -= b.vx * 1.6; b.y -= b.vy * 1.6; b.vx *= -.4; b.vy *= -.4; }
      if (b.z <= 0) { if (c === '~' || c === 'V') return false; b.z = 0; if ('Ww'.includes(c || '-')) { if (b.vz < -.5) dab(b.x, b.y, .4, 1); b.vz = 0; b.vx = b.vx * .9 + ((fA[j - 1] || 0) - (fA[j + 1] || 0)) * .12; b.vy = b.vy * .9 + ((fA[j - FW] || 0) - (fA[j + FW] || 0)) * .12; } else { b.vz = b.vz < -.7 ? -b.vz * .42 : 0; b.vx *= .72; b.vy *= .72; } }
      return b.home || b.t < 1500;
    }
    const dx = p.x - b.x, dy = p.y - 2 - b.y, d = hyp(dx, dy) || 1, v = Math.min(3.4, (b.t - b.go) * .07); b.z += (3 - b.z) * .1; b.x += dx / d * v + dy / d * v * .45; b.y += dy / d * v - dx / d * v * .45; if (d < 6) { soul.glow = Math.min(1, soul.glow + .02); return false; } return b.t < 500;
  });
}
const DUST = cv(FW, FH), dustX = DUST.getContext('2d'), dustD = dustX.createImageData(FW, FH), dust32 = new Uint32Array(dustD.data.buffer);
function drawBits() { if (!soul.bits.length) return; dust32.fill(0); for (const b of soul.bits) { const x = b.x | 0, y = b.y - b.z | 0, q = (b.y | 0) * FW + x; if (b.z > 2 && x >= 0 && x < FW && b.y >= 0 && b.y < FH && !dust32[q]) dust32[q] = 0x50140a14; if (x >= 0 && x < FW && y >= 0 && y < FH) dust32[y * FW + x] = b.c; } dustX.putImageData(dustD, 0, 0); X2.drawImage(DUST, 0, 0); }
const PETAL = [['#ff8fc0', '#fff2a0'], ['#fff4f8', '#f4b040'], ['#8fb8ff', '#fff6c0'], ['#c08cff', '#fff2a0'], ['#ff6a78', '#ffe890']];
function garden(only) {
  const L = (S.fell || {})[key()] || []; L.forEach(([x, y], i) => {
    if (only !== undefined && i !== only) return;
    const fresh = i === L.length - 1 && soul.age < 200 && soul.first, g = fresh ? Math.max(0, Math.min(1, (soul.age - 50) / 120)) : 1, h = Math.round(8 * g), j = y * FW + x, lean = Math.round(Math.sin(frame / 40 + x) * .8 + Math.max(-2, Math.min(2, ((fA[j - 2] || 0) - (fA[j + 2] || 0)) * 3))), [c, m] = PETAL[(x * 7 + y * 3) % 5];
    for (let k = 0; k < h; k++) box(x + (k > 3 ? lean : 0), y - k, 1, 1, '#4f9a58'); if (g > .4) box(x + 1, y - 2, 1, 1, '#7fd07a'); if (g > .75) { const X = x + lean, Y = y - h; box(X - 1, Y + 2, 3, 1, 'rgba(30,16,40,.5)'); box(X - 2, Y - 1, 5, 3, c); box(X - 1, Y - 2, 3, 5, c); box(X - 1, Y - 1, 1, 1, '#fff'); box(X - 1, Y, 1, 1, c); box(X + 1, Y, 1, 1, c); box(X, Y - 1, 1, 1, c); box(X, Y + 1, 1, 1, c); box(X, Y, 1, 1, m); }
  });
}
function ghost() {
  const g = soul.ghost; if (!g || G.ents.length || G.dlg || G.slide || soul.age < 50 || calm) return; const i = g.t / 9 | 0, a = g.w[i], b = g.w[i + 1]; if (!b) { soul.ghost = null; return; } g.t++;
  const f = g.t % 9 / 9, x = a[0] + (b[0] - a[0]) * f, y = a[1] + (b[1] - a[1]) * f, dx = b[0] - a[0], dy = b[1] - a[1], d = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'e' : 'w') : dy > 0 ? 's' : 'n', s = SP.hero[d][(g.t / 7 | 0) % 4];
  X2.save(); X2.globalAlpha = .26 * Math.min(1, g.t / 30, (g.w.length * 9 - 9 - g.t) / 30 + .05); X2.globalCompositeOperation = 'lighter'; X2.drawImage(s, Math.round(x - 8), Math.round(y - 10)); X2.restore();
}
function threads() {
  if (soul.still < 200 || calm) return; const p = G.p, a = Math.min(1, (soul.still - 200) / 80);
  for (const [d, i, tx, ty] of [['e', 39, 156, 64], ['s', 74, 80, 124], ['w', 30, 4, 64], ['n', 4, 80, 4]]) { const [dx, dy] = V[d], k = (S.x + dx) + ',' + (S.y + dy); if (!MAPS[S.area][k] || SOLID.has(G.g[i]) || S.seen[S.area + k]) continue;
    for (let q = 0; q < 16; q++) { const f = (frame / 170 + q / 16) % 1, w = Math.sin(f * 7 + frame / 50 + q) * 5 * (1 - f); X2.globalAlpha = a * Math.sin(f * Math.PI) * .9; box(p.x + (tx - p.x) * f + (dy ? w : 0), p.y + (ty - p.y) * f + (dx ? w : 0), 1, 1, '#fff0b0'); } } X2.globalAlpha = 1;
}
function walkArt(c) {
  const x = c.getContext('2d'), W = c.width, H = c.height, order = Object.keys(MAPS).filter(a => Object.keys(MAPS[a]).filter(k => ((S.way || {})[a + k] || '').length > 20).length > 1), B = []; x.fillStyle = '#0d0a18'; x.fillRect(0, 0, W, H);
  for (const a of order) { const R = Object.keys(MAPS[a]).filter(k => (S.way || {})[a + k]).map(k => k.split(',').map(Number)), rank = i => { const u = [...new Set(R.map(r => r[i]))].sort((p, q) => p - q); return v => u.indexOf(v); }, cx = rank(0), cy = rank(1); B.push({ a, R, cx, cy, w: (Math.max(...R.map(r => cx(r[0]))) + 1) * 40 + 10, h: (Math.max(...R.map(r => cy(r[1]))) + 1) * 32 + 10 }); }
  const pack = m => { let X = 0, Y = 0, l = 0, r = 0; for (const b of B) { if (X && X + b.w > m) { X = 0; Y += l; l = 0; } b.X = X; b.Y = Y; X += b.w; l = Math.max(l, b.h); r = Math.max(r, X); } return [r, Y + l]; };
  let best = 0, bw = 100; for (let m = 50; m < 1200; m += 20) { const [w, h] = pack(m), s = Math.min((W - 16) / w, (H - 16) / h); if (s > best) { best = s; bw = m; } } const [tw, th] = pack(bw), s = Math.min(best, 7), ox = (W - tw * s) / 2, oy = (H - th * s) / 2, P = (b, r, q) => [ox + (b.X + 5 + b.cx(r[0]) * 40 + q[0] / 4) * s, oy + (b.Y + 5 + b.cy(r[1]) * 32 + q[1] / 4) * s];
  x.lineCap = 'round'; x.lineJoin = 'round'; B.forEach((b, n) => {
    const t = ((AREA[b.a] || {}).theme || TH[b.a] || TH.pit).f, hue = 34 + n * 41;
    for (const r of b.R) { const [X, Y] = P(b, r, [0, 0]); x.globalAlpha = .2; x.fillStyle = t; x.fillRect(X, Y, 40 * s - 1, 32 * s - 1); }
    x.globalCompositeOperation = 'lighter';
    for (const r of b.R) {
      const w = wayOf(b.a + r), runs = []; w.forEach((q, i) => { if (!i || hyp(q[0] - w[i - 1][0], q[1] - w[i - 1][1]) > 22) runs.push([]); runs[runs.length - 1].push(q); });
      const rim = q => q[0] < 20 ? [0, q[1]] : q[0] > 140 ? [160, q[1]] : q[1] < 18 ? [q[0], 0] : q[1] > 108 ? [q[0], 128] : q;
      for (const [lw, al, li] of [[9, .07, 55], [4.5, .16, 58], [2, .5, 66], [.8, 1, 90]]) { x.globalAlpha = al; x.lineWidth = Math.max(1, lw * s); x.strokeStyle = `hsl(${hue} 95% ${li}%)`; x.beginPath(); for (const R of runs) [rim(R[0]), ...R, rim(R[R.length - 1])].forEach((q, i) => x[i ? 'lineTo' : 'moveTo'](...P(b, r, q))); x.stroke(); }
      MAPS[b.a][r].g.forEach((c, i) => { if (c !== 'f') return; const [u, v] = P(b, r, [i % 10 * 16 + 8, (i / 10 | 0) * 16 + 8]); for (const [k, al] of [[7, .1], [4, .22], [1.6, 1]]) { x.globalAlpha = al; x.fillStyle = k < 2 ? '#fff2c0' : '#ff9a40'; x.beginPath(); x.arc(u, v, k * s, 0, 7); x.fill(); } });
    }
    x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1;
    for (const r of b.R) for (const q of (S.fell || {})[b.a + r] || []) { const [u, v] = P(b, r, q), z = Math.max(1.5, s * 1.3), [c, m] = PETAL[(q[0] * 7 + q[1] * 3) % 5]; x.fillStyle = c; for (const [i, j] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) x.fillRect(u + i * z - z / 2, v + j * z - z / 2, z, z); x.fillStyle = m; x.fillRect(u - z / 2, v - z / 2, z, z); }
  });
}

{
  const _cut = cut, leaf = {};
  cut = function (i) {
    const c = G.g[i], x = i % 10 * 16 + 8, y = (i / 10 | 0) * 16 + 8, k = G.p.atk; _cut(i); if (calm || !k || soul.cuts.length > 24) return;
    let im = leaf[c + S.area]; if (!im) { const g = G.g, area = [...g].fill('.'); area[44] = c; const p = (f, f2) => { G.g = area; PT = { low: 0, th: { ...theme(), f, f2 } }; const o = paint(); PT = { low: 0, th: null }; G.g = g; return o.getContext('2d').getImageData(64, 64, 16, 16); }, A = p('#010203', '#040506'), B = p('#fdfcfb', '#f8f7f6'); for (let o = 0; o < A.data.length; o += 4) if (A.data[o] !== B.data[o]) A.data[o + 3] = 0; im = cv(16, 16); im.getContext('2d').putImageData(A, 0, 0); leaf[c + S.area] = im; }
    const [a, b] = V[G.p.d], top = halve(im, 8, 9, (b ? 0 : .35) + rnd(.3) - .15).find(q => q.ny > 0 === false) || {}; if (top.im) soul.cuts.push({ ...top, x, y, z: 3, vx: a * .5 + rnd(.8) - .4, vy: b * .3, vz: 1.2 + rnd(.8), a: 0, va: (rnd(1) - .5) * .2, t: 0, go: 34 + rnd(20), leaf: 1 });
  };
}
