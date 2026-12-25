const AIR = { pit: 'dust', flats: 'sand', keel: 'ember', wreck: 'dust', light: 'dust', drain: 'drip', plumb: 'spore', deep: 'bubble', city: 'sand', boss: 'dust', final: 'bubble' };
let calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
let motes = [], airOf = '', card = { t: 0 }, bossCard = { t: 0 }, bossNow = null, blank = 0, areaNow = '', step = 0;
const MOTE = {
  dust: { n: 12, c: ['#fff2c8'], a: .3, v: () => [rnd(.12) - .06, -.04 - rnd(.07)] },
  sand: { n: 16, c: ['#fff0c0', '#e8cf98'], a: .45, v: () => [.5 + rnd(.9), rnd(.2) - .06], w: 3 },
  ember: { n: 10, c: ['#f4a040', '#f4cf62'], a: .6, v: () => [rnd(.3) - .1, -.15 - rnd(.3)] },
  drip: { n: 10, c: ['#8fd4ff'], a: .6, v: () => [0, 1.3 + rnd(.8)], h: 3 },
  spore: { n: 16, c: ['#b8f0a0', '#8ff0d8'], a: .55, v: () => [Math.sin(rnd(6)) * .15, -.05 - rnd(.12)] },
  bubble: { n: 14, c: ['#bfeaff'], a: .5, v: () => [rnd(.16) - .08, -.2 - rnd(.35)], o: 1 }
};
function air() {
  const k = AREA[S.area].air || AIR[G.m.tune || AREA[S.area].tune], M = MOTE[k]; if (!M) return;
  if (airOf !== k) { airOf = k; motes = Array.from({ length: calm ? 0 : M.n }, () => ({ x: rnd(160), y: rnd(128), v: M.v(), c: M.c[rnd(M.c.length) | 0], p: rnd(6) })); }
  for (const m of motes) {
    m.x = (m.x + m.v[0] + Math.sin(frame / 40 + m.p) * .08 + 160) % 160; m.y = (m.y + m.v[1] + 128) % 128;
    X2.globalAlpha = M.a * (.6 + .4 * Math.sin(frame / 25 + m.p)); if (M.o) { box(m.x, m.y - 1, 2, 1, m.c); box(m.x - 1, m.y, 1, 2, m.c); box(m.x + 2, m.y, 1, 2, m.c); box(m.x, m.y + 2, 2, 1, m.c); } else box(m.x, m.y, M.w || 1, M.h || 1, m.c);
  }
  X2.globalAlpha = 1;
}
function ground() {
  G.g.forEach((c, i) => {
    const x = i % 10 * 16, y = (i / 10 | 0) * 16;
    if (c === 'W' && !GL) { const s = (frame / 5 + i * 7) % 48; if (s < 14) box(x + s, y + 5 + i % 3 * 3, 3, 1, '#a8dcf4'); }
    if (c === 'q' && !G.sw && frame % 90 < 12) { box(x + 7, y + 3, 1, 5, '#fff'); box(x + 5, y + 5, 5, 1, '#fff'); }
    if (c === 'C' && (frame + i * 9) % 140 < 10) box(x + 10, y + 5, 2, 2, '#fff');
    if ('fJl'.includes(c) && !GL) { X2.globalAlpha = .1 + Math.sin(frame / 9 + i) * .02; X2.fillStyle = '#ffb050'; for (const r of [26, 17]) { X2.beginPath(); X2.arc(x + 8, y + 9, r, 0, 7); X2.fill(); } X2.globalAlpha = 1; }
  });
  eyes(); const p = G.p; if (p.walk && !G.dlg && !G.slide && ++step % 14 === 0 && !calm) G.fx.push({ x: p.x - V[p.d][0] * 4 + rnd(4) - 2, y: p.y + 5, vx: 0, vy: 0, t: 10, c: 'rgba(255,245,220,.35)' });
}
function type(s, y, c, size) { X2.font = `bold ${size}px ui-monospace,Menlo,monospace`; X2.textAlign = 'center'; X2.fillStyle = '#17131f'; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1]]) X2.fillText(s, 80 + a, y + b); X2.fillStyle = c; X2.fillText(s, 80, y); }
function cards() {
  const b = G.ents.find(e => e.big);
  if (b !== bossNow) { if (bossNow && !G.over && bossNow.dead) blank = 22; if (b) bossCard = { t: 110, s: b.f.name }; bossNow = b; }
  if (areaNow !== S.area) { areaNow = S.area; card = { t: 130, s: AREA[S.area].name[0].toUpperCase() + AREA[S.area].name.slice(1) }; }
  if (G.fade > 0 || G.slide || G.dlg) return;
  if (blank > 0) { blank--; X2.globalAlpha = blank / 30; box(0, 16, 160, 128, '#fff'); X2.globalAlpha = 1; }
  if (bossCard.t > 0 && b) { const t = bossCard.t--, h = Math.round(14 * Math.min(1, (110 - t) / 10, t / 12)); box(0, 16, 160, h, '#17131f'); box(0, 144 - h, 160, h, '#17131f'); if (t < 100 && t > 12) type(bossCard.s.toUpperCase(), 27, '#f4cf62', 9); }
  else if (card.t > 0) { const t = card.t--; X2.globalAlpha = Math.min(1, t / 25, (130 - t) / 15); type(card.s, 40, '#fff6d8', 11); const w = Math.min(50, (130 - t) * 2); box(80 - w, 45, w * 2, 1, '#f4cf62'); X2.globalAlpha = 1; }
}
const pref = (k, v) => { try { if (v !== undefined) localStorage.setItem('lowtide-' + k, v); return localStorage.getItem('lowtide-' + k) || ''; } catch (e) { return ''; } };
let taps = [], answer = 0, wallOf = '';
function surround() {
  const k = titleOn ? 'title' : S.area + (theme().w2 || ''); if (k === wallOf || (!titleOn && !bg)) return; wallOf = k;
  const g = $('#g').style; if (titleOn) { g.backgroundImage = 'none'; g.backgroundColor = '#352640'; return; }
  const c = cv(32, 32), x = c.getContext('2d');
  for (const [a, b] of [[0, 0], [16, 0], [0, 16], [16, 16]]) x.drawImage(bg, 0, a === b ? 0 : 112, 16, 16, a, b, 16, 16);
  g.backgroundImage = `linear-gradient(rgba(14,10,24,.35),rgba(14,10,24,.72)),url(${c.toDataURL()})`; g.backgroundColor = '#17131f';
}
function outfit() { people('hero', pref('coat') ? { h: '#3a2c3c', c: '#f4cf62', d: '#c08a3a' } : WHO.hero); }
function lampTap(e) {
  const r = cvs.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 160, y = (e.clientY - r.top) / r.height * 144;
  if (x < 120 || y < 32 || y > 80) return false;
  const now = performance.now(); taps = taps.filter(t => now - t < 4000); taps.push(now); sfx('blip');
  if (taps.length === 3) { taps = []; answer = 240; pref('coat', pref('coat') ? '' : '1'); outfit(); setTimeout(() => sfx('bell'), 300); setTimeout(() => sfx('secret'), 1500); }
  return true;
}
function titleLight() {
  if (answer > 0) { const t = 240 - answer--; if (t % 80 < 52) { X2.globalAlpha = .3; X2.fillStyle = '#fff6d0'; X2.beginPath(); X2.moveTo(143, 54); X2.lineTo(40, 92); X2.lineTo(108, 124); X2.fill(); X2.globalAlpha = 1; box(140, 51, 7, 7, '#fff'); } }
  const end = pref('ending'); if (!end) return;
  if (end === 'turn') {
    const q = Math.sin(frame / 260), top = 84 - q * 10;
    X2.globalAlpha = .55; box(0, top, 160, 144 - top, '#2c6f9c'); X2.globalAlpha = 1;
    for (let i = 0; i < 26; i++) box((i * 41 + frame / 6 * (1 + i % 3 * .4)) % 170 - 8, top + 2 + i * 13 % 58, 5 + i % 4 * 2, 1, i % 3 ? '#8cc8e4' : '#d8f4ff');
    for (let i = 0; i < 5; i++) { const x = 14 + i * 31, y = top - 1 + Math.sin(frame / 40 + i * 1.7) * 1.5; box(x, y, 16, 3, '#2a1c34'); box(x + 2, y + 3, 12, 2, '#2a1c34'); box(x + 7, y - 9, 1, 9, '#2a1c34'); box(x + 8, y - 8, 5, 6, '#e8d8c0'); box(x + 3, y + 1, 1, 1, '#f4cf62'); }
  } else if (end === 'keeper') { X2.globalAlpha = .12; X2.fillStyle = '#fff6d0'; X2.beginPath(); X2.moveTo(143, 54); X2.lineTo(0, 78); X2.lineTo(0, 130); X2.fill(); X2.globalAlpha = 1; }
}
const SIGN = { hit: () => { box(-1, -5, 2, 7, PAL.k); box(-3, 1, 6, 2, PAL.k); box(-1, 3, 2, 3, PAL.k); }, big: () => { box(-1, -6, 2, 12, PAL.k); box(-6, -1, 12, 2, PAL.k); box(-4, -4, 2, 2, PAL.k); box(2, -4, 2, 2, PAL.k); box(-4, 2, 2, 2, PAL.k); box(2, 2, 2, 2, PAL.k); }, magic: () => { box(-1, -5, 2, 3, PAL.k); box(-3, -2, 6, 3, PAL.k); box(-4, 1, 8, 3, PAL.k); box(-3, 4, 6, 1, PAL.k); }, back: () => { box(-5, -1, 10, 2, PAL.k); box(-3, -3, 2, 6, PAL.k); box(-4, -2, 1, 4, PAL.k); } };
function marks() {
  for (const e of G.ents) if (e.def && e.def.ai === 'echo' && e.guess && !(e.half && e.def.hide)) { const q = three() ? proj(e.x, 24, e.y) : [e.x, e.y - 8], y = Math.max(26, q[1]), x = Math.round(q[0]); box(x - 9, y - 9, 18, 17, PAL.k); box(x - 8, y - 8, 16, 15, '#e8f6ff'); box(x - 2, y + 8, 4, 2, '#e8f6ff'); X2.save(); X2.translate(Math.round(x), Math.round(y)); SIGN[e.guess](); X2.restore(); }
}

function eyes() {
  const head = S.area === 'back' && S.y === 0, L = head ? [[42, 40], [118, 40]] : G.rouse ? [[80, 60]] : []; if (!L.length) return; const p = G.p, open = head ? G.calmed ? 0 : frame % 260 < 8 ? .1 : 1 : Math.min(1, (170 - G.rouse) / 60);
  for (const [x, y] of L) { const r = 19, h = Math.max(1, 13 * open), a = Math.atan2(p.y - y, p.x - x), E = (w, v, c, dx = 0, dy = 0) => { X2.fillStyle = c; X2.beginPath(); X2.ellipse(x + dx, y + dy, w, v, 0, 0, 7); X2.fill(); }; E(r + 4, h + 4, '#5a4838'); E(r + 1, h + 1, '#2a1f1c'); if (open < .15) continue; E(r, h, '#e8b84c'); E(r - 3, Math.max(1, h - 3), '#f6dc84'); const q = Math.min(1, open); E(8 * q, Math.min(h, 9), '#17131f', Math.cos(a) * 7, Math.sin(a) * 3.5); E(2, Math.min(2, h), '#fff', Math.cos(a) * 7 - 3, Math.sin(a) * 3.5 - 3); }
}
