const $ = q => document.querySelector(q), SAVE = 'lowtide-save-2', cvs = $('#c'); let X2 = cvs.getContext('2d'); let bg, frame = 0, titleOn = true, slideFrom;
const inp = { x: 0, y: 0 }; let playing = false;
function save() { if (!S || titleOn) return; S.at = Date.now(); try { localStorage.setItem(SAVE, JSON.stringify(S)); } catch (e) {} }
function stored() { try { const s = JSON.parse(localStorage.getItem(SAVE)); return s && s.v === 2 ? s : null; } catch (e) { return null; } }
function human(k, d, x, y, f, flash) { const s = SP[k]; if (!s.s) return X2.drawImage(s, Math.round(x - s.width / 2), Math.round(y - s.height + 6)); X2.drawImage(flash ? white.h : s[d][f % 4], Math.round(x - 8), Math.round(y - 10)); }
const box = (x, y, w, h, c) => { X2.fillStyle = c; X2.fillRect(Math.round(x), Math.round(y), w, h); };
function blade(x, y, a, len, c1, c2) { if (air2 && X2 !== air2) return inAir(() => blade(x, y, a, len, c1, c2)); for (let i = 5; i < len; i++) { box(x + Math.cos(a) * i - 1, y + Math.sin(a) * i - 1, i < 8 ? 3 : 2, i < 8 ? 3 : 2, i < 7 ? PAL.n : i < 8 ? PAL.y : i % 3 ? c1 : c2); } }
const ANG = { n: -Math.PI / 2, e: 0, s: Math.PI / 2, w: Math.PI };
const chain = (x, y, a, b) => { if (air2 && X2 !== air2) return inAir(() => chain(x, y, a, b)); const d = hyp(a - x, b - y); for (let i = 0; i < d; i += 4) box(x + (a - x) * i / d - 1, y + (b - y) * i / d - 1, 2, 2, i % 8 ? PAL.m : PAL.M); };
function drawFoe(e) {
  const x = Math.round(e.x), y = Math.round(e.y); if (e.def) return drawBoss(e, x, y); const tel = e.tell > 0 && (e.tell / 4 | 0) % 2, f = e.flash > 0 || tel, sh = e.stun > 0 ? Math.round(Math.sin(frame / 2)) : 0;
  if (e.burrow) { if (e.k === 'd') { const j = e.up > 0 ? frame % 4 - 2 : 0; box(x - 6 + j, y + 1, 12, 4, '#6d5a4c'); box(x - 4 + j, y - 1, 8, 3, '#a08a70'); } else if (e.hole > 0) { const j = frame % 4 - 2; box(x - 7 + j, y - 2, 4, 3, PAL.t); box(x + 3 - j, y - 4, 4, 3, PAL.t); } return; }
  X2.fillStyle = 'rgba(10,6,20,.35)'; X2.fillRect(x - (e.k === 'X' ? 13 : 6), y + (e.k === 'X' ? 8 : 5), e.k === 'X' ? 26 : 12, 3);
  if ('gZ'.includes(e.k)) {
    const d = e.dir[0] ? (e.dir[0] > 0 ? 'e' : 'w') : e.dir[1] < 0 ? 'n' : 's', [a, b] = V[d];
    if (e.act > 0 && e.k === 'Z' && e.hk) { chain(x, y, e.hk.x, e.hk.y); box(e.hk.x - 3, e.hk.y - 3, 6, 6, PAL.m); }
    human(e.k === 'g' ? 'guard' : 'bram', d, x + sh, y, e.stun || e.rec || e.tell > 0 ? 0 : frame / 8 | 0, f);
    if (e.k === 'g' && !e.bare) { box(x + a * 6 - 4 + (a ? 1 : 0), y + b * 5 - 2, a ? 5 : 8, 8, PAL.k); box(x + a * 6 - 3 + (a ? 1 : 0), y + b * 5 - 1, a ? 3 : 6, 6, PAL.y); }
    if (e.act > 0 && !(e.mv > 0)) blade(x, y, ANG[d] - 1.2 + (14 - e.act) * .19, 19, PAL.w, PAL.m); else if (e.tell > 0 && !(e.mv > 0)) blade(x, y, ANG[d] - 1.9, 17, PAL.w, PAL.m);
    if (e.k === 'Z' && e.tell > 0 && e.mv === 2) { box(x - 1, y - 24, 3, 12, PAL.n); box(x - 5, y - 27, 11, 6, PAL.m); if (!air2) { X2.strokeStyle = 'rgba(255,90,80,.7)'; X2.beginPath(); X2.arc(x, y, 32, 0, 7); X2.stroke(); } }
    if (e.k === 'Z' && e.tell > 0 && e.mv === 1) box(x + a * 9 - 2, y + b * 9 - 6, 5, 5, PAL.m);
  } else {
    const k = e.k === 'statue' && !e.asleep ? 'statueon' : e.k === 'j' && (e.lit || (e.warn && frame % 8 < 4)) ? 'jl' : e.k === 'b' && e.crack ? 'bx' : e.k, im = f && white[e.k] ? white[e.k] : SP[k], bob = e.k === 'j' ? Math.round(Math.sin(frame / 12) * 2) : e.act > 0 || 'abX'.includes(e.k) || ['slugling', 'hermit', 'diver', 'slug', 'moth'].includes(e.k) ? (frame / 6 | 0) % 2 : 0;
    if (e.k === 'j' && e.lit && !air2) { X2.fillStyle = 'rgba(255,240,140,.25)'; X2.beginPath(); X2.arc(x, y, 15, 0, 7); X2.fill(); }
    X2.drawImage(im, x - im.width / 2 + sh, y - im.height / 2 - bob - (e.k === 'Y' ? 6 : 0));
    if (e.k === 'diver' && (e.act > 0 || e.tell > 0)) { const [a, b] = e.dir, q = e.act > 0 ? 30 : 12; for (let i = 6; i < q; i += 2) box(x + a * i - 1, y + b * i - 1, 2, 2, i > q - 5 ? PAL.w : PAL.n); }
    if (e.k === 'statue' && e.act > 0) box(x + e.dir[0] * 12 - 6, y + e.dir[1] * 12 - 6, 12, 12, PAL.m);
    if (e.k === 'b' && !e.crack) { box(x + e.dir[0] * 7 - 1, y + e.dir[1] * 6 - 1, 3, 3, PAL.w); }
  }
  if (e.ice > 0) { X2.globalAlpha = .75; if (SP.ice) X2.drawImage(SP.ice, x - 8, y - 8); else box(x - 8, y - 8, 16, 16, '#a8dcf4'); X2.globalAlpha = 1; }
  if (e.stun > 0 && !e.ice) for (let i = 0; i < 3; i++) box(x + Math.cos(frame / 8 + i * 2.1) * 8, y - (e.big ? 16 : 11) + Math.sin(frame / 8 + i * 2.1) * 2, 2, 2, PAL.y);
}
function drawBoss(e, x, y) {
  if (e.burrow) { const j = frame % 6 - 3; X2.fillStyle = 'rgba(10,6,20,.5)'; X2.beginPath(); X2.ellipse(x, y + 4, 14 + j, 6, 0, 0, 7); X2.fill(); return; }
  const D = e.def, person = !!(SP[D.spr] || {}).s, f = e.flash > 0, warn = e.tell > 0 && (e.tell / 10 | 0) % 2 === 0, sh = e.stun > 0 ? Math.round(Math.sin(frame / 2)) : 0, bob = D.fly ? Math.round(Math.sin(frame / 14) * 3) : (frame / 10 | 0) % 2;
  X2.fillStyle = 'rgba(10,6,20,.35)'; X2.fillRect(x - (D.r || 11), y + (D.r || 11) - 2, 2 * (D.r || 11), 3);
  if (!air2 && e.tell > 0 && e.mv && e.mv.m === 'ring') { X2.strokeStyle = 'rgba(255,90,80,.8)'; X2.beginPath(); X2.arc(x, y, e.mv.r || 34, 0, 7); X2.stroke(); }
  if (person) human(D.spr, e.dir[0] ? (e.dir[0] > 0 ? 'e' : 'w') : e.dir[1] < 0 ? 'n' : 's', x + sh, y, e.tell > 0 || e.stun ? 0 : frame / 8 | 0, f || warn);
  else { const im = f ? white[D.spr] : SP[D.spr] || SP.X; const px = Math.round(x - im.width / 2 + sh), py = Math.round(y - im.height / 2 - bob - Math.max(0, im.height / 2 - (D.r || 11) - 2)); X2.drawImage(im, px, py); if (warn && white[D.spr]) { X2.globalAlpha = .45; X2.drawImage(white[D.spr], px, py); X2.globalAlpha = 1; } }
  if (e.mv && e.mv.m === 'slash' && (e.act > 0 || e.tell > 0)) { const a = Math.atan2(e.dir[1], e.dir[0]); blade(x, y, e.act > 0 ? a - 1.2 + (14 - e.act) * .19 : a - 1.9, (e.mv.reach || 16) + 8, PAL.w, PAL.m); }
  if (e.stun > 0) for (let i = 0; i < 3; i++) box(x + Math.cos(frame / 8 + i * 2.1) * 10, y - 18 + Math.sin(frame / 8 + i * 2.1) * 2, 2, 2, PAL.y);
}
const HEAD = {
  axe: (x, y, q) => { X2.save(); X2.translate(x, y); X2.rotate(q); box(-5, -8, 9, 12, PAL.k); box(-4, -7, 7, 10, PAL.m); box(-4, -7, 7, 3, PAL.w); X2.restore(); },
  star: (x, y) => { box(x - 6, y - 6, 12, 12, PAL.k); box(x - 5, y - 5, 10, 10, PAL.M); box(x - 3, y - 4, 4, 3, PAL.m); for (const [a, b] of [[-8, -1], [6, -1], [-1, -8], [-1, 6]]) box(x + a, y + b, 3, 3, PAL.w); }
};
function weapon() {
  const p = G.p, k = p.atk, x = p.x, y = p.y, a = ANG[p.d]; if (p.cast) box(x + V[p.d][0] * 10 - 2, y + V[p.d][1] * 10 - 2, 4, 4, '#58c8c0');
  if (k) {
    const t = k.t, w = k.arm, pale = k.weak ? PAL.M : PAL.w;
    const pole = (q, len, head) => { for (let i = 4; i < len; i += 2) box(x + Math.cos(q) * i - 1, y + Math.sin(q) * i - 1, 2, 2, PAL.n); const hx = Math.round(x + Math.cos(q) * len), hy = Math.round(y + Math.sin(q) * len); head(hx, hy, q); };
    if (w === 'sword' || w === 'oldsword') { const len = w === 'oldsword' ? 25 : 20; if (k.full) { const q = a + t * .42; if (t < 20) { for (let i = 0; i < 4; i++) { X2.globalAlpha = 1 - i * .23; blade(x, y, q - i * .3, len + 7, i ? '#8fd4ff' : PAL.w, i ? '#8fd4ff' : PAL.m); } X2.globalAlpha = 1; } } else blade(x, y, a - 1.25 + t * .18, len, w === 'oldsword' ? '#fff0a0' : pale, w === 'oldsword' ? PAL.y : PAL.m); }
    else if (w === 'axe') pole(t < 12 ? a - 2 : Math.min(a + .6, a - 2 + (t - 12) * .5), 18, HEAD.axe);
    else if (w === 'sickle') { const q = a + t * (k.full ? .5 : .42), len = k.full ? 30 : 17; for (let i = 0; i < 6; i++) { X2.globalAlpha = 1 - i * .15; box(x + Math.cos(q - i * .16) * len - 2, y + Math.sin(q - i * .16) * len - 2, 4, 4, k.full ? '#8fd4ff' : pale); } X2.globalAlpha = 1; pole(q, len - 4, () => {}); }
    else if (w === 'spear') pole(a, k.full ? 24 : t < 4 ? 12 : t < 13 ? 32 : 18, (q, r) => box(q - 2, r - 2, 5, 5, k.full ? '#8fd4ff' : pale));
    else if (w === 'star') pole(k.full ? a - 1.6 + Math.min(1.6, t * .1) : a + Math.max(0, t - 12) * .4, 21, HEAD.star);
  }
  if (G.hook) { chain(x, y, G.hook.x, G.hook.y); box(G.hook.x - 3, G.hook.y - 3, 6, 6, PAL.k); box(G.hook.x - 2, G.hook.y - 2, 4, 4, PAL.w); }
}
function drawHero(bare) {
  const p = G.p, f = p.walk / 7 | 0; if (p.inv > 0 && p.inv < 60 && frame % 6 < 3 && !G.over) return;
  const x = p.x, y = p.y; X2.fillStyle = 'rgba(10,6,20,.35)'; X2.fillRect(Math.round(x) - 5, Math.round(y) + 4, 10, 3);
  if (G.over) { X2.save(); X2.translate(Math.round(x), Math.round(y)); X2.rotate(Math.PI / 2); X2.drawImage(SP.hero.s[0], -8, -8); X2.restore(); return; }
  if (p.d === 'n' && !bare) weapon(); human('hero', p.d, x, y, f); if (p.d !== 'n' && !bare) weapon();
}
function drawNpc(n) { if (n.s === 'pet') X2.drawImage(SP.pet, n.x - 8, n.y - 8 - (frame / 20 | 0) % 2); else { const dx = G.p.x - n.x, dy = G.p.y - n.y, d = hyp(dx, dy) > 40 ? 's' : Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'e' : 'w') : dy > 0 ? 's' : 'n'; if (SP[n.s] && !SP[n.s].s) X2.drawImage(SP[n.s], Math.round(n.x - SP[n.s].width / 2), Math.round(n.y + 8 - SP[n.s].height - (n.still ? 0 : (frame / 30 | 0) % 2))); else human(SP[n.s] ? n.s : 'man', d, n.x, n.y, 0); } }
function drawDrop(d) { const y = d.y + Math.sin(frame / 9) * 1.5; if (d.k === 'm') { box(d.x - 2, y - 3, 4, 7, PAL.k); box(d.x - 1, y - 2, 3, 5, PAL.t); } else if (d.k === 'h') { box(d.x - 3, y - 2, 7, 3, PAL.r); box(d.x - 2, y + 1, 5, 1, PAL.r); box(d.x - 1, y + 2, 3, 1, PAL.r); box(d.x, y - 2, 1, 1, PAL.k); } else { box(d.x - 3, y - 2, 6, 5, PAL.k); box(d.x - 2, y - 1, 4, 3, PAL.w); box(d.x - 1, y - 1, 1, 3, PAL.o); } }
function drawShot(s) { box(s.x - 3, s.y - 3, 6, 6, PAL.k); box(s.x - 2, s.y - 2, 4, 4, s.el === 'boil' ? PAL.o : s.mine ? '#8fd4ff' : '#d8f060'); if (s.el) box(s.x - s.vx * 2 - 1, s.y - s.vy * 2 - 1, 3, 3, s.el === 'boil' ? PAL.y : '#fff'); }
function drawFx() {
  X2.font = 'bold 8px ui-monospace,Menlo,monospace'; X2.textAlign = 'center';
  for (const f of G.fx) if (f.bolt) { const [a, b, c, d] = f.bolt; X2.strokeStyle = f.t % 4 < 2 ? '#fff' : PAL.y; X2.lineWidth = 2; X2.beginPath(); X2.moveTo(a, b); for (let i = 1; i < 5; i++) X2.lineTo(a + (c - a) * i / 5 + rnd(10) - 5, b + (d - b) * i / 5 + rnd(10) - 5); X2.lineTo(c, d); X2.stroke(); X2.lineWidth = 1; } else if (f.beam) { X2.globalAlpha = f.t / 10; if (f.row !== null) box(16, f.row - 8, 128, 16, '#fff6d0'); if (f.col !== null) box(f.col - 8, 16, 16, 96, '#fff6d0'); X2.globalAlpha = 1; } else if (f.ring) { X2.strokeStyle = f.c || '#fff'; X2.lineWidth = 2; X2.beginPath(); X2.arc(f.x, f.y, f.r * (1 - f.t / 18), 0, 7); X2.stroke(); X2.lineWidth = 1; } else if (f.s) { if (three()) continue; const x = Math.max(24, Math.min(136, f.x)), y = Math.max(8, f.y); X2.fillStyle = PAL.k; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) X2.fillText(f.s, x + a, y + b); X2.fillStyle = PAL.y; X2.fillText(f.s, x, y); } else box(f.x, f.y, 2, 2, f.c);
}
function here() { const q = proj(G.p.x, 26, G.p.y), x = Math.round(q[0]), y = Math.round(q[1] - 3 + Math.sin(frame / 10) * 2); for (let i = 0; i < 6; i++) { box(x - 6 + i, y - 6 + i, 13 - i * 2, 2, PAL.k); } for (let i = 0; i < 5; i++) box(x - 4 + i, y - 6 + i, 9 - i * 2, 1, PAL.y); }
function shouts() { X2.font = 'bold 8px ui-monospace,Menlo,monospace'; X2.textAlign = 'center'; for (const f of G.fx) if (f.s) { const q = proj(f.x, 14, f.y + 8), x = Math.max(28, Math.min(132, q[0])), y = Math.max(28, Math.min(138, q[1])); X2.fillStyle = PAL.k; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) X2.fillText(f.s, x + a, y + b); X2.fillStyle = PAL.y; X2.fillText(f.s, x, y); } }
function world() {
  if (three()) return world3();
  if (G.dirty || !bg) { bg = paint(); G.dirty = 0; }
  X2.drawImage(bg, 0, 0); ground(); garden(); ghost();
  G.g.forEach((c, i) => { if (c === 'V' && G.t % 120 > 62) { const x = i % 10 * 16, y = (i / 10 | 0) * 16, h = G.t % 120 > 70 ? 6 : 2; for (const [a, b] of [[4, 4], [11, 4], [4, 11], [11, 11]]) box(x + a - 1, y + b - h, 2, h, PAL.w); } if (c === 'f' || c === 'J') { const x = i % 10 * 16 + 8, y = (i / 10 | 0) * 16; const h = 5 + Math.abs(Math.sin(frame / 7)) * 4; box(x - 4, y + (c === 'J' ? 7 : 12) - h, 8, h, PAL.o); box(x - 2, y + (c === 'J' ? 7 : 12) - h * .7, 4, h * .7, PAL.y); } });
  for (const h of G.haz) { X2.globalAlpha = frame % 8 < 4 ? .5 : .28; X2.fillStyle = '#ff5a50'; if (h.r) { X2.beginPath(); X2.arc(h.x, h.y, h.r, 0, 7); X2.fill(); } else { if (h.row !== null) X2.fillRect(16, h.row - 9, 128, 18); if (h.col !== null) X2.fillRect(h.col - 9, 16, 18, 96); } X2.globalAlpha = 1; }
  for (const d of G.drops) if (d.t > 90 || frame % 6 < 3) drawDrop(d);
  const L = soul.fell || soul.back ? [] : [{ y: G.p.y, f: drawHero }];
  for (const e of G.ents) L.push({ y: e.burrow ? 0 : e.y, f: () => drawFoe(e) });
  for (const n of G.npcs) L.push({ y: n.y, f: () => drawNpc(n) });
  if (S.mate) { const t = G.trail[0] || G.p; if (G.trail.length > 3) L.push({ y: t.y - .1, f: () => human(MATES[S.mate].spr, t.d, t.x, t.y, G.p.walk / 7 | 0) }); }
  L.sort((a, b) => a.y - b.y).forEach(o => o.f()); drawBits(); threads();
  for (const s of G.shots) drawShot(s); drawFx();
  const dk = G.m.dark === undefined ? (AREA[S.area] || {}).dark : G.m.dark; air(); if (dk && !GL) dark(dk);
}
const DK = cv(160, 128);
function dark(a) { const x = DK.getContext('2d'); x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, 160, 128); x.fillStyle = `rgba(8,6,24,${a})`; x.fillRect(0, 0, 160, 128); x.globalCompositeOperation = 'destination-out'; const L = [[G.p.x, G.p.y, 46]]; G.g.forEach((c, i) => { if ('fqJl'.includes(c)) L.push([i % 10 * 16 + 8, (i / 10 | 0) * 16 + 8, 34 + Math.sin(frame / 9) * 2]); }); for (const e of G.ents) if (e.lit) L.push([e.x, e.y, 26]); for (const [q, y, r] of L) { x.fillStyle = 'rgba(0,0,0,.55)'; x.beginPath(); x.arc(q, y, r, 0, 7); x.fill(); x.beginPath(); x.arc(q, y, r * .72, 0, 7); x.fill(); } X2.drawImage(DK, 0, 0); }
function heart(x, y, n) { box(x, y + 1, 7, 3, PAL.k); box(x + 1, y, 5, 6, PAL.k); const c = '#5a3040'; box(x + 1, y + 1, 2, 3, n > 0 ? PAL.r : c); box(x + 2, y + 3, 1, 2, n > 0 ? PAL.r : c); box(x + 3, y + 2, 1, 4, n > 1 ? PAL.r : n > 0 ? PAL.r : c); box(x + 4, y + 1, 2, 3, n > 1 ? PAL.r : c); box(x + 4, y + 3, 1, 2, n > 1 ? PAL.r : c); }
function hud() {
  box(0, 0, 160, 16, '#17131f'); const n = S.max / 2; for (let i = 0; i < n; i++) heart(10 + i % 8 * 7, i < 8 ? 1 : 9, S.hp - i * 2);
  box(70, 3, 40, 6, '#3a384e'); box(71, 4, Math.round(38 * G.will), 4, G.will >= 1 ? (frame % 20 < 10 ? '#fff' : '#8fd4ff') : G.will < .3 ? '#8a5a6c' : '#4a9fe0');
  const lo = need(S.lvl), hi = need(S.lvl + 1); if (S.mmax) { box(70, 9, 40, 3, '#1f3a48'); box(70, 9, Math.round(40 * S.mp / S.mmax), 3, PAL.t); } box(70, 13, 40, 1, '#3a384e'); box(70, 13, Math.round(40 * Math.min(1, (S.xp - lo) / (hi - lo))), 1, PAL.y);
  X2.font = 'bold 8px ui-monospace,Menlo,monospace'; X2.textAlign = 'left'; box(114, 4, 6, 5, PAL.w); box(116, 4, 1, 5, PAL.o); X2.fillStyle = PAL.w; X2.fillText(S.shells, 122, 10);
  const k = S.keys[S.area]; if (k) { box(141, 4, 5, 5, PAL.y); box(143, 6, 1, 1, PAL.k); box(146, 6, 6, 2, PAL.y); box(150, 8, 2, 2, PAL.y); }
  const b = G.ents.find(e => e.big); if (b && !G.slide) { box(20, 130, 120, 11, 'rgba(23,19,31,.85)'); X2.fillStyle = PAL.w; X2.textAlign = 'center'; X2.fillText(b.f.name, 80, 137); box(24, 139, 112, 2, '#4a2030'); box(24, 139, Math.round(112 * Math.max(0, b.hp) / b.f.hp), 2, PAL.r); }
}
function draw() {
  frame++; soulTick(); X2.setTransform(1, 0, 0, 1, 0, 0); X2.imageSmoothingEnabled = false; X2.fillStyle = '#000'; X2.fillRect(0, 0, 160, 144);
  if (titleOn) { drawTitle(); if (lightDraw()) X2.clearRect(0, 0, 160, 144); titleHero(); return; } X2.save(); const sh = G.shake ? Math.round((G.shake % 4 - 1.5) * Math.min(1.5, G.shake / 6)) : 0;
  if (three()) X2.translate(0, 16); else if (G.slide && slideFrom) { const [a, b] = V[G.slide.d], k = G.slide.t / 16; X2.drawImage(slideFrom, Math.round(-a * 160 * (1 - k)), 16 + Math.round(-b * 128 * (1 - k))); X2.translate(Math.round(a * 160 * k), 16 + Math.round(b * 128 * k)); } else X2.translate(sh, 16);
  world(); X2.restore(); if (lightDraw()) X2.clearRect(0, 0, 160, 144); if (three()) pull < .05 ? shouts() : pull > .6 && S.area !== 'back' && here(); marks(); if (G.fade > 0) { X2.fillStyle = `rgba(0,0,0,${Math.min(1, G.fade / 14)})`; X2.fillRect(0, 16, 160, 128); } cards(); hud();
}
function drawTitle() {
  for (let y = 0; y < 144; y++) box(0, y, 160, 1, y < 62 ? ['#1c1838', '#2c2250', '#4a2f66', '#7a4470', '#b8646c', '#e8976a'][Math.min(5, y / 11 | 0)] : ['#8a5f70', '#75506a', '#5e4060', '#483250', '#352640'][Math.min(4, (y - 62) / 16 | 0)]);
  box(104, 26, 14, 14, '#f8e0a0'); box(102, 28, 18, 10, '#f8e0a0');
  for (let i = 0; i < 9; i++) box(i * 13 - 4, 40 + (i * 7 % 5) * 3, 12, 30, '#241c3a'); box(0, 58, 74, 10, '#241c3a'); for (let i = 0; i < 12; i++) box(4 + i * 6, 48 + i * 5 % 11, 1, 2, '#f4cf62');
  for (let i = 0; i < 16; i++) if ((frame / 20 + i * 3 | 0) % 7) box(i * 37 % 160, i * 11 % 30, 1, 1, '#fff2d8');
  for (let i = 0; i < 9; i++) { const q = (frame / 3 + i * 40) % 200 - 20; box(q, 68 + i * 8, 6 + i, 1, 'rgba(255,220,180,.35)'); }
  const lt = frame % 420, on = lt < 210 && lt % 70 < 46; box(142, 55, 3, 7, '#2a1c34'); if (on) { X2.globalAlpha = .25; box(136, 48, 15, 12, '#f4cf62'); X2.globalAlpha = 1; box(142, 53, 3, 3, '#fff6d0'); }
  box(106, 74, 40, 6, '#2a1c34'); box(110, 80, 30, 4, '#2a1c34'); box(122, 48, 2, 26, '#2a1c34'); box(112, 56, 22, 1, '#2a1c34'); box(100, 71, 10, 4, '#2a1c34');
  titleLight();
}
function titleHero() {
  X2.save(); X2.translate(74, 108); X2.scale(2, 2); X2.drawImage(SP.hero.n[0], -8, -12); X2.restore();
}
let shown = '', shownAt = 0, talkOf = null, talkAt = 0, stuck = 0, stuckIn = '';
const early = b => performance.now() - talkAt < 350 || performance.now() - shownAt < (b ? 300 : 120);
function minimap() {
  const M = Object.keys(MAPS[S.area]).filter(k => S.seen[S.area + k]).map(k => k.split(',').map(Number)), xs = M.map(m => m[0]), ys = M.map(m => m[1]), x0 = Math.min(...xs), y0 = Math.min(...ys);
  return `<div class="map" style="grid-template-columns:repeat(${Math.max(...xs) - x0 + 1},1fr)">` + M.map(([x, y]) => `<span class="${x === S.x && y === S.y ? 'here' : ''}" style="grid-column:${x - x0 + 1};grid-row:${y - y0 + 1}">${MAPS[S.area][x + ',' + y].g.includes('f') ? '♨' : ''}</span>`).join('') + '</div>';
}
function overlay() {
  const el = $('#o'); let h = '';
  if (G && (G.dlg || 0) !== talkOf) { talkOf = G.dlg || 0; talkAt = performance.now(); }
  if (titleOn) h = 'title' + (stored() ? 1 : 0) + (window.sure || ''); else if (G.perf) h = 'perf'; else if (G.dlg) h = 'd' + G.dlg.i + G.dlg.lines[G.dlg.i] + (G.dlg.choices ? 1 : ''); else if (G.level) h = 'level' + S.lvl; else if (G.over) h = soul.fell > 84 ? 'over' : ''; else if (G.end) h = 'end' + S.act + (soul.seen === S.act ? '' : 'walk') + (window.note || ''); else if (pullTo > 0 && !window.menu) h = 'far'; else if (window.menu) h = 'menu' + window.menu + sound + (window.menu === 4 ? Object.keys(FEEL).map(feelLabel) : '') + S.brine + S.mp;
  if (G && G.end && S.flags.ending) pref('ending', S.flags.ending);
  if (h === shown) return; shown = h; shownAt = performance.now(); document.body.classList.toggle('ui', !!h); const bt = (l, i, sub) => `<button data-i="${i}">${l}${sub ? `<small>${sub}</small>` : ''}</button>`;
  el.className = ''; if (!h || h === 'perf') { el.innerHTML = ''; return; }
  if (titleOn) { el.className = 'title'; el.innerHTML = `<h1>LOW TIDE</h1><div class="opts${stored() ? ' two' : ''}">${stored() ? bt('Continue', 'cont') : ''}${bt(window.sure ? 'Tap again to erase save' : 'New game', 'new')}</div>`; }
  else if (G.dlg) { const l = G.dlg.lines[G.dlg.i], m = l.match(/^([A-Z][\w '\-]{0,20})\|(.*)$/s), last = G.dlg.i === G.dlg.lines.length - 1; el.className = 'say' + (G.p.y > 60 ? ' top' : '') + (last && G.dlg.choices ? ' pick' : ''); el.innerHTML = `<div class="t">${m ? `<b>${m[1]}</b>` : ''}${m ? m[2] : l}${last && G.dlg.choices ? '' : '<i>▼</i>'}</div>` + (last && G.dlg.choices ? `<div class="opts${G.dlg.choices.length > 3 ? ' two' : ''}">${G.dlg.choices.map((c, i) => bt(c[0], i)).join('')}</div>` : ''); }
  else if (G.level) { el.className = 'full'; el.innerHTML = `<h2>You feel stronger</h2><div class="opts two">${PERK.map((k, i) => bt(k[1], i, k[2])).join('')}</div>`; }
  else if (G.over) { el.className = 'full thin'; el.innerHTML = `<h2>You fall down</h2><p>Nothing is lost. You try this place again with full hearts.</p><div class="opts">${bt('Get up', 'up')}</div>`; }
  else if (G.end && soul.seen !== S.act) { el.className = 'full walk'; el.innerHTML = `<canvas width="640" height="${innerWidth > innerHeight ? 400 : 480}"></canvas><p>Every step you took to get here.</p><div class="opts">${bt('Go on', 'walk')}</div>`; walkArt(el.querySelector('canvas')); }
  else if (G.end && window.note) { el.className = 'full note page'; el.innerHTML = `<h2>${NOTE[0]}</h2>${NOTE.slice(1).map(l => `<p>${l}</p>`).join('')}<div class="opts">${bt('Back', 'note')}</div>`; }
  else if (G.end) { const A = ACTS[S.act], sg = S.act === 4 && S.sign; el.className = 'full page'; el.innerHTML = `<h2>${A.title}</h2>${sg ? '<canvas class="sign" role="img" aria-label="Your name, in your handwriting"></canvas>' : ''}<p>${A.text()}</p><p>${Math.round(S.time / 3600)} minutes · ${S.falls} falls · level ${S.lvl + 1}</p><div class="opts${S.act === 4 ? ' two' : ''}">${ACTS[S.act + 1] ? bt('Go on', 'next') : ''}${S.act === 4 ? bt('One more thing', 'note') : ''}${bt('Keep exploring', 'keep')}${bt('Title screen', 'title')}</div>`; if (sg) signature(el.querySelector('.sign'), sg, '#22408c'); }
  else if (h === 'far') { el.className = 'far'; el.innerHTML = `<h2>${AREA[S.area].name[0].toUpperCase() + AREA[S.area].name.slice(1)}</h2><div class="opts two">${bt('Go back down', 'down')}${bt('Your steps', 'm3')}</div>`; }
  else if (window.menu === 2) { el.className = 'full'; el.innerHTML = `<h2>${AREA[S.area].name[0].toUpperCase() + AREA[S.area].name.slice(1)}</h2>${minimap()}<div class="opts two">${bt('Back', 'm1')}${bt('Your steps', 'm3')}</div>`; }
  else if (window.menu === 3) { el.className = 'full walk'; el.innerHTML = `<canvas width="640" height="${innerWidth > innerHeight ? 400 : 480}"></canvas><div class="opts">${bt('Back', 'm2')}</div>`; walkArt(el.querySelector('canvas')); }
  else if (window.menu === 4) { el.className = 'full menu'; el.innerHTML = `<h2>Comfort</h2><p>Set it up however suits you. None of it changes the story.</p><div class="opts two">${Object.keys(FEEL).map(k => bt(feelLabel(k), 'f-' + k)).join('')}${bt('Back', 'm1')}</div>`; }
  else { el.className = 'full menu'; el.innerHTML = `<h2>Paused</h2><p>Level ${S.lvl + 1} · Saved automatically${found().length ? ' · Bottles ' + found().length + ' of 10' : ''}</p><p>Stamina ${S.st.sta} · Power ${S.st.pow} · Wisdom ${S.st.wis} · Will ${S.st.wil}${S.picks ? ' · Picks ' + S.picks : ''}</p><div class="opts two">${bt('Back to the game', 'close')}${bt('Map', 'm2')}${S.brine ? bt('Drink brine (' + S.brine + ')', 'brine') : ''}${bt('Sound: ' + (sound ? 'on' : 'off'), 'snd')}${bt('Comfort', 'm4')}${bt('Title screen', 'title')}</div>`; }
}
$('#o').addEventListener('click', e => {
  wake(); const b = e.target.closest('button'), i = b && b.dataset.i;
  if (titleOn) { if (i === 'cont') { S = stored(); G = {}; load(); go2(); welcome(); } else if (i === 'new') { if (stored() && !window.sure) window.sure = 1; else { newGame(); go2(); } } else if (!b) lampTap(e); return overlay(); }
  if ((G.dlg || G.level) && early(b)) return;
  if (G.dlg) { if (b) choose(+i); else if (!(G.dlg.choices && G.dlg.i === G.dlg.lines.length - 1)) advance(); } else if (G.level && b) pick(+i); else if (i === 'note') window.note = window.note ? '' : 1; else if (i === 'm4') window.menu = 4; else if (i && i.startsWith('f-')) setFeel(i.slice(2)); else if (i === 'up') retry(); else if (i === 'walk') soul.seen = S.act; else if (i === 'keep') G.end = 0; else if (i === 'next') { G.end = 0; S.act++; S.flags.travel = 1; ACTS[S.act].begin(); } else if (i === 'm1') window.menu = 1; else if (i === 'm2') { if (three()) { window.menu = 0; pullTo = 1; } else window.menu = 2; } else if (pullTo > 0 && i !== 'm3') pullTo = 0; else if (i === 'm3') window.menu = 3; else if (i === 'brine') drink(); else if (i === 'title') { G.end = 0; save(); window.menu = 0; window.sure = 0; titleOn = true; } else if (i === 'close') window.menu = 0; else if (i === 'snd') { sound = !sound; localStorage.setItem('lowtide-sound', sound ? 'on' : 'off'); }
  if (!titleOn && !G.dlg) save(); overlay();
});
function go2() { titleOn = false; areaNow = ''; window.sure = 0; bg = null; save(); }
const press = { a: pressA, b: pressB, swap, spell: swapSpell, eat, juna: askMate, menu: () => { if (!G.dlg && !busy()) window.menu = window.menu ? 0 : 1; } };
function hitBtn(k) { wake(); if (titleOn || G.perf || pullTo > 0 || (window.menu && k !== 'menu') || (G.dlg && early())) return; press[k](); overlay(); }
document.querySelectorAll('[data-b]').forEach(b => { b.addEventListener('pointerdown', e => { e.preventDefault(); b.classList.add('on'); hitBtn(b.dataset.b); }); for (const t of ['pointerup', 'pointercancel', 'pointerleave']) b.addEventListener(t, () => b.classList.remove('on')); });
const zone = $('#zone'), pad = $('#pad'), knob = $('#knob'); let pid = null;
function steer(e) { const r = pad.getBoundingClientRect(), R = r.width / 2; let x = e.clientX - r.left - R, y = e.clientY - r.top - R; const d = hyp(x, y); if (d < R * .16) { inp.x = inp.y = 0; } else { const a = Math.round(Math.atan2(y, x) / (Math.PI / 4)) * Math.PI / 4; inp.x = Math.abs(Math.cos(a)) < .01 ? 0 : Math.cos(a); inp.y = Math.abs(Math.sin(a)) < .01 ? 0 : Math.sin(a); } const m = Math.min(1, R * .55 / (d || 1)); knob.style.transform = `translate(${x * m}px,${y * m}px)`; }
zone.addEventListener('pointerdown', e => {
  e.preventDefault(); wake(); if (pid !== null) return; pid = e.pointerId; try { zone.setPointerCapture(pid); } catch (q) {}
  const z = zone.getBoundingClientRect(), R = pad.offsetWidth / 2, lim = (v, n) => Math.max(R, Math.min(n - R, v));
  pad.style.left = lim(e.clientX - z.left, z.width) - R + 'px'; pad.style.top = lim(e.clientY - z.top, z.height) - R + 'px'; pad.style.bottom = 'auto'; pad.classList.add('on'); steer(e);
});
zone.addEventListener('pointermove', e => { if (e.pointerId === pid) steer(e); });
for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) zone.addEventListener(t, e => { if (e.pointerId === pid) { pid = null; inp.x = inp.y = 0; knob.style.transform = ''; pad.style.cssText = ''; pad.classList.remove('on'); } });
let pinch = 0, pinned = 0, drag = null; const gap = e => hyp(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY), farOut = v => { if (titleOn || G.dlg || busy() || G.perf || window.menu || !three()) return; pullTo = v; overlay(); };
document.addEventListener('touchstart', e => { if (e.touches.length === 1) pinned = performance.now(); if (e.touches.length === 2 && performance.now() - pinned < 260 && ![...e.touches].some(t => t.target.closest && t.target.closest('button'))) { pinch = gap(e); inp.x = inp.y = 0; pid = -1; } }, { passive: true });
document.addEventListener('touchmove', e => { if (pinch && e.touches.length === 2) { const g = gap(e) / pinch; if (g < .78) farOut(1); else if (g > 1.28 && pullTo) farOut(0); } }, { passive: true });
document.addEventListener('touchend', e => { if (pinch && e.touches.length < 2) { pinch = 0; pid = null; } }, { passive: true });
document.addEventListener('wheel', e => { if (Math.abs(e.deltaY) > 8) farOut(e.deltaY > 0 ? 1 : 0); }, { passive: true });
document.addEventListener('pointerdown', e => { if (!pinch && !e.target.closest('button,#zone,#hand,#o.say,#o.full,#o.title')) drag = [e.pointerId, e.clientX, e.clientY]; });
document.addEventListener('pointermove', e => { if (drag && drag[0] === e.pointerId && !pinch) { cam.held = 1; cam.drag = [Math.max(-1, Math.min(1, (drag[1] - e.clientX) / 140)), Math.max(-1, Math.min(1, (drag[2] - e.clientY) / 140))]; } });
for (const t of ['pointerup', 'pointercancel']) document.addEventListener(t, e => { if (drag && drag[0] === e.pointerId) { drag = null; cam.held = 0; } });
const held = {}, KB = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] };
addEventListener('keydown', e => { if (KB[e.key]) { held[e.key] = 1; e.preventDefault(); } else if (!e.repeat) { const k = { z: 'a', ' ': 'a', x: 'b', c: 'swap', d: 'spell', v: 'eat', j: 'juna', Escape: 'menu' }[e.key]; if (e.key === 'm' || (pullTo > 0 && k)) farOut(pullTo > 0 ? 0 : 1); else if (k) { e.preventDefault(); hitBtn(k); } } keys(); }); addEventListener('keyup', e => { if (KB[e.key]) { delete held[e.key]; keys(); } });
function keys() { inp.x = inp.y = 0; for (const k in held) { inp.x += KB[k][0]; inp.y += KB[k][1]; } }
for (const t of ['touchstart', 'touchmove', 'gesturestart', 'dblclick', 'contextmenu']) document.addEventListener(t, e => { if (!e.target.closest('#o button,#hand button')) e.preventDefault(); }, { passive: false });
document.addEventListener('touchend', e => { const o = e.target.closest && e.target.closest('#o'); if (o && !e.target.closest('button')) { e.preventDefault(); const q = e.changedTouches[0]; o.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: q.clientX, clientY: q.clientY })); } }, { passive: false });
const lab = (b, t) => { const e = $(`[data-b=${b}] span`); if (e.textContent !== t) e.textContent = t; }, dim = (b, d) => $(`[data-b=${b}]`).classList.toggle('dim', !!d);
function labels() {
  const on = !titleOn, t = on && !G.dlg && !busy() && !G.p.atk && target(); lab('a', t ? t[0] : on && S.arm ? ARMS[S.arm].name : 'Hit'); $('[data-b=a]').classList.toggle('act', !!t); dim('a', on && !S.arm && !t && !G.dlg);
  lab('b', on && S.spell ? SPELL[S.spell].name : 'Magic'); dim('b', !on || !S.spell || S.mp < SPELL[S.spell].mp); teach(on); $('[data-b=swap]').hidden = !on || S.arms.length < 2; $('[data-b=spell]').hidden = !on || S.spells.length < 2;
  lab('eat', 'Bread ' + (on ? S.bread : '')); lab('juna', on && S.mate ? MATES[S.mate].name : 'Hint');
}
function teach(on) {
  const free = on && !G.dlg && !busy() && !window.menu && !G.perf; if (free && G.p.walk) S.flags.walked = 1; if (free && G.p.atk) S.flags.swung = 1;
  if (!on || key() !== stuckIn) { stuckIn = on ? key() : ''; stuck = 0; } else if (free && !G.ents.length) stuck += 4;
  pad.classList.toggle('teach', !!(free && !S.flags.walked)); $('[data-b=a]').classList.toggle('teach', !!(free && S.arm && !S.flags.swung)); $('[data-b=juna]').classList.toggle('teach', !!(free && stuck > 5400 && S.act < 5 && !S.flags.a4_done));
}
const music = () => titleOn ? 'title' : (() => { const b = G.ents.find(e => e.big); return b ? (b.def && b.def.tune) || (b.k === 'Z' ? 'bramfight' : 'boss') : motif() || G.m.tune || (AREA[S.area] || {}).tune || 'flats'; })();
let last = 0, acc = 0, where = '';
function loop(t) {
  requestAnimationFrame(loop); acc += Math.min(100, t - last) * soul.rate; last = t;
  while (acc >= 1000 / 60) { acc -= 1000 / 60; if (G && G.perf) handTick(); else if (!titleOn && !window.menu && pull < .05) { const k = key(), had = G; let snap = null; if (!G.slide && bg) snap = bg; tick(inp); if (G !== had || key() !== k) { slideFrom = snap; bg = null; } if (key() !== where) { where = key(); save(); } } }
  draw(); handDraw(); surround(); overlay(); if (frame % 4 === 0) labels();
}
document.addEventListener('visibilitychange', () => { if (document.hidden) { save(); if (AC) AC.suspend(); } else if (AC) AC.resume(); });
feel(); makeArt(); tdart(); outfit(); lightInit(); document.addEventListener('webglcontextlost', glLost, true); document.addEventListener('webglcontextrestored', glBack, true); requestAnimationFrame(loop); if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
