let S, G;
const V = { n: [0, -1], e: [1, 0], s: [0, 1], w: [-1, 0] };
const SOLID = new Set('#TW~PRDSNCOosfiHrtuhmyqEFGAQIBJXKpxln'), ENT = 'abcdgj';
const AREA = {}, BOSS = {}, HINT = [], ACTS = {};
const FOE = {
  a: { hp: 3, xp: 1 }, b: { hp: 7, xp: 3, good: 'axe', weak: 'boil' }, c: { hp: 4, xp: 2, good: 'spear' }, d: { hp: 6, xp: 3, weak: 'spark', good: 'sickle' }, g: { hp: 8, xp: 4, good: 'chain' }, j: { hp: 4, xp: 2, weak: 'rime', imm: 'spark', good: 'spear', fly: 1 },
  moth: { hp: 3, xp: 2, good: 'sickle', weak: 'boil', fly: 1 }, urn: { hp: 6, xp: 4, good: 'axe' }, diver: { hp: 10, xp: 5, weak: 'spark', good: 'chain' }, ray: { hp: 6, xp: 3, good: 'spear', weak: 'rime', fly: 1 }, wisp: { hp: 6, xp: 4, imm: 'rime', weak: 'spark', fly: 1 },
  slug: { hp: 8, xp: 2, weak: 'boil', good: 'axe' }, slugling: { hp: 2, xp: 1, weak: 'boil' }, statue: { hp: 12, xp: 6, good: 'star', weak: 'rime' }, hermit: { hp: 6, xp: 3, good: 'star', weak: 'boil' },
  X: { hp: 18, xp: 6, big: 1, name: 'The Cartwright' }, Y: { hp: 34, xp: 10, big: 1, name: 'The Purser' }, Z: { hp: 44, xp: 12, big: 1, name: 'Bram' }
};
const ARMS = {
  sword: { name: 'Sword', dur: 15, on: [1, 12], dmg: 1 }, axe: { name: 'Axe', dur: 28, on: [12, 19], dmg: 1.7 }, sickle: { name: 'Sickle', dur: 18, on: [2, 15], dmg: .8 },
  chain: { name: 'Chain', dur: 999, dmg: .8 }, spear: { name: 'Spear', dur: 18, on: [4, 12], dmg: 1.2 }, star: { name: 'Star', dur: 36, on: [12, 28], dmg: 2.1 }, oldsword: { name: 'Lantern', dur: 15, on: [1, 12], dmg: 2.4 }
};
const SPELL = { mend: { name: 'Mend', mp: 3 }, rime: { name: 'Rime', mp: 2 }, spark: { name: 'Spark', mp: 3 }, boil: { name: 'Boil', mp: 2 }, hush: { name: 'Hush', mp: 4 }, flood: { name: 'Flood', mp: 7 } };
const need = n => 4 * n + 2 * n * (n + 1);
const PERK = [['sta', 'Stamina', 'One more heart'], ['pow', 'Power', 'Every weapon hits harder'], ['wis', 'Wisdom', 'More magic, stronger magic'], ['wil', 'Will', 'The blue bar fills faster']];
const MATES = { juna: { name: 'Juna', spr: 'juna', cd: 420, stun: 55, dmg: 0, ask: 'Patch me up', act() { S.hp = Math.min(S.max, S.hp + 6); sfx('mend'); return 'Juna|Hold still. There. Good as almost new.'; } } };
const rnd = n => Math.random() * n, sgn = Math.sign, hyp = Math.hypot, pickOf = a => a[rnd(a.length) | 0];
function newGame() {
  S = { v: 2, act: 1, area: 'pit', x: 0, y: 1, px: 72, py: 56, hp: 6, max: 6, mp: 0, mmax: 0, xp: 0, lvl: 0, st: { sta: 0, pow: 0, wis: 0, wil: 0 }, def: 0, shells: 0, bread: 1, picks: 0, brine: 0, arms: [], arm: null, spells: [], spell: null, mate: null, asked: 0, flags: {}, keys: {}, open: {}, dead: {}, seen: {}, fires: [], tries: {}, time: 0, falls: 0 };
  G = {}; load();
}
const key = () => S.area + S.x + ',' + S.y;
const tier = () => (AREA[S.area] || {}).tier || 0;
function mk(k, x, y, extra) { const f = FOE[k]; return { k, f, x, y, hp: f.hp * (f.big ? 1 : 1 + tier() * .55), t: 30 + rnd(50), dir: [0, 1], stun: 0, tell: 0, act: 0, rec: 0, kx: 0, ky: 0, ice: 0, burrow: k === 'd' || k === 'Y', big: !!f.big, asleep: k === 'statue' || k === 'urn', ...extra }; }
function mkBoss(id) { const d = BOSS[id]; FOE['!' + id] = { hp: d.hp, xp: d.xp || 14, big: 1, name: d.name, weak: d.weak, imm: d.imm, fly: d.fly }; return mk('!' + id, (d.at || [80, 40])[0], (d.at || [80, 40])[1], { def: d, id, t: 50 }); }
function load() {
  const m = MAPS[S.area][S.x + ',' + S.y], K = key(), p = G.p || {}; S.seen[K] = 1; S.past = S.past || [K];
  G = { m, g: [...m.g], ents: [], npcs: [], shots: [], fx: [], drops: [], haz: [], dirty: 1, shake: 0, stop: 0, will: 1, p: { x: S.px, y: S.py, d: p.d || 's', inv: 40, kx: 0, ky: 0, walk: 0 }, trail: [], mate: 300, t: 0, dlg: null };
  G.g.forEach((c, i) => {
    const x = i % 10 * 16 + 8, y = (i / 10 | 0) * 16 + 8;
    if (ENT.includes(c)) { G.g[i] = '.'; addFoe(c, x, y, i); }
    else if (/\d/.test(c)) { G.g[i] = '.'; const n = m.npc[c]; if (!n.if || n.if()) G.npcs.push({ ...n, x, y }); }
    if (S.open[K + ':' + i]) G.g[i] = c === 'C' ? 'O' : '.';
  });
  (m.foes || []).forEach(([k, x, y], n) => addFoe(k, x * 16 + 8, y * 16 + 8, 100 + n));
  gates(true);
  if (m.boss && !FL(m.boss[1])) { G.ents.push(FOE[m.boss[0]] && 'XYZ'.includes(m.boss[0]) ? mk(m.boss[0], 80, 40) : mkBoss(m.boss[0])); if (m.intro && !FL('_i' + m.boss[1])) { S.flags['_i' + m.boss[1]] = 1; EV[m.intro](); } }
  if (m.enter && !FL(m.enter)) EV[m.enter]();
}
// The original's rule: a room you emptied stays empty until you've been in four others since. Leave anything alive and it all comes back.
function emptied(K, m) {
  const d = S.dead[K] || [], i = (S.past || []).indexOf(K); if (i < 0 || i > 3) return false;
  return m.g.every((c, j) => !ENT.includes(c) || d.includes(j)) && (m.foes || []).every((f, n) => d.includes(100 + n));
}
function revisit() { const K = key(); if (!emptied(K, MAPS[S.area][S.x + ',' + S.y])) delete S.dead[K]; S.past = [K, ...(S.past || []).filter(k => k !== K)].slice(0, 4); }
function addFoe(k, x, y, i) { if (!(S.dead[key()] || []).includes(i)) { const e = mk(k, x, y); e.i = i; G.ents.push(e); } }
const inside = c => G.ents.some(e => e.ice > 0 && (e.y / 16 | 0) * 10 + (e.x / 16 | 0) === c);
function gates(quiet) {
  const m = G.m, g = G.g; if (!g.includes('S') && !g.includes('N')) return;
  const ok = m.gate ? FL(m.gate) : m.g.includes('q') ? G.sw : m.g.includes('B') ? !g.includes('B') : m.g.includes('z') ? m.g.every((c, i) => c !== 'z' || g[i] === 'X' || inside(i)) : !G.ents.length && G.t > 5;
  g.forEach((c, i) => { if ((c === 'S' && ok) || (c === 'N' && FL('night'))) { g[i] = '.'; S.open[key() + ':' + i] = 1; G.dirty = 1; if (!quiet) sfx('door'); } });
}
function warp(a, x, y, tx, ty, d) { Object.assign(S, { area: a, x, y, px: tx * 16 + 8, py: ty * 16 + 5 }); revisit(); const p = G.p || {}; load(); G.fade = 20; G.p.d = d || p.d || 's'; }
function edge(d) {
  const [dx, dy] = V[d], nx = S.x + dx, ny = S.y + dy, n = MAPS[S.area][nx + ',' + ny]; if (!n) return;
  const p = G.p; S.x = nx; S.y = ny; S.px = dx ? (dx > 0 ? 8 : 152) : p.x; S.py = dy ? (dy > 0 ? 6 : 118) : p.y;
  for (const i of { n: [74, 75], s: [4, 5], e: [30, 40], w: [39, 49] }[d]) if ('kKARDSNQI'.includes(n.g[i])) S.open[key() + ':' + i] = 1;
  revisit(); load(); G.slide = { d, t: 16 }; G.p.d = d;
}
const at = (x, y) => x < 0 || y < 0 || x >= 160 || y >= 128 ? '' : G.g[(y / 16 | 0) * 10 + (x / 16 | 0)];
const FLY = new Set('~Wh');
function hits(x, y, w, h, foe, fly) {
  for (const a of [-w, w]) for (const b of [-h, h]) { const c = at(x + a, y + b); if (c === '') { if (foe || locked()) return true; } else if (SOLID.has(c) && !(fly && FLY.has(c))) return true; }
  return false;
}
const locked = () => G.m.lock && (G.ents.length > 0 || G.wave > 0);
function go(o, dx, dy, w, h, foe) {
  let b = 0; const fly = o.f && o.f.fly;
  if (dx && !hits(o.x + dx, o.y, w, h, foe, fly)) o.x += dx; else if (dx) b = 1;
  if (dy && !hits(o.x, o.y + dy, w, h, foe, fly)) o.y += dy; else if (dy) b = 1;
  return b;
}
const FY = 3;
function walk(p, dx, dy) {
  const q = { x: p.x, y: p.y + FY }, b = go(q, dx, dy, 5, 4), nx = q.x, ny = q.y - FY;
  for (const n of G.npcs) if (Math.abs(nx - n.x) < 10 && Math.abs(ny - n.y) < 10 && hyp(nx - n.x, ny - n.y) < hyp(p.x - n.x, p.y - n.y)) { const o = { x: p.x, y: p.y + FY }; go(o, dy && !dx ? (sgn(p.x - n.x) || 1) * .8 : 0, dx && !dy ? (sgn(p.y - n.y) || 1) * .8 : 0, 5, 4); p.x = o.x; p.y = o.y - FY; return 1; }
  for (const e of G.ents) if (e.ice > 0 && hyp(nx - e.x, ny - e.y) < 13 && hyp(nx - e.x, ny - e.y) < hyp(p.x - e.x, p.y - e.y)) { const ax = Math.abs(p.x - e.x) > Math.abs(p.y - e.y); if (go(e, ax ? dx : 0, ax ? 0 : dy, 6, 6, 1)) return 1; }
  p.x = nx; p.y = ny;
  if (b && !(dx && dy)) {
    const cx = (p.x / 16 | 0) * 16 + 8, cy = ((p.y + FY) / 16 | 0) * 16 + 8, s = .9;
    if (dx) { if (!hits(p.x + sgn(dx) * 3, cy, 5, 4) && Math.abs(cy - p.y - FY) > .5) p.y += sgn(cy - p.y - FY) * Math.min(s, Math.abs(cy - p.y - FY)); }
    else if (!hits(cx, p.y + FY + sgn(dy) * 3, 5, 4) && Math.abs(cx - p.x) > .5) p.x += sgn(cx - p.x) * Math.min(s, Math.abs(cx - p.x));
  }
  return b;
}
const puff = (x, y, c, n = 5, s = 1.4) => { for (let i = 0; i < n; i++) { const a = rnd(6.3); G.fx.push({ x, y, vx: Math.cos(a) * rnd(s), vy: Math.sin(a) * rnd(s), t: 14 + rnd(10), c }); } };
const pop = (x, y, s) => G.fx.push({ x, y, vx: 0, vy: -.4, t: 40, s });
const ring = (x, y, r, c) => G.fx.push({ ring: 1, x, y, t: 16, r, c });
function advance() {
  const d = G.dlg; if (!d) return; if (d.i < d.lines.length - 1) { d.i++; sfx('blip'); return; }
  if (d.choices) return; G.dlg = null; sfx('blip'); if (d.then) d.then();
}
function choose(i) { const c = G.dlg.choices[i]; G.dlg = null; sfx('blip'); if (c[1]) c[1](); }
function front() { const p = G.p, [a, b] = V[p.d]; const x = p.x + a * 13, y = p.y + FY + b * 12; return { x, y, i: (y / 16 | 0) * 10 + (x / 16 | 0), c: at(x, y) }; }
const has = a => S.arms.includes(a), knows = s => S.spells.includes(s);
function clear(i, c, keep) { G.g[i] = c || '.'; if (!keep) S.open[key() + ':' + i] = 1; G.dirty = 1; }
function lineUp() {
  if (!has('chain')) return; const p = G.p, [a, b] = V[p.d]; let gap = 0;
  for (let n = 10; n < 96; n += 4) { const c = at(p.x + a * n, p.y + 2 + b * n); if (c === 'P') return gap; if (c === '~' || c === 'W') gap = 1; else if (c === '' || (SOLID.has(c) && c !== 'h')) return; }
}
function target() {
  const f = front(), K = key(), m = G.m, c = f.c, cx = f.i % 10 * 16 + 8, cy = (f.i / 10 | 0) * 16 + 8, near = S.arm && G.ents.some(e => !e.asleep && !e.ice && hyp(e.x - G.p.x, e.y - G.p.y) < 36);
  if (c === 'A' && has('axe')) return ['Chop', () => { clear(f.i); sfx('axe'); G.shake = 4; puff(cx, cy, '#8a6a4a', 12); }];
  if (c === 'K' && has('sickle')) return ['Cut', () => { clear(f.i); sfx('sickle'); puff(cx, cy, '#4f8a58', 12); }];
  if ((c === 'R' || c === 'Q') && has('star')) return ['Smash', () => smash(f.i)];
  if ((c === 'R' || c === 'Q') && S.picks) return ['Pick', () => { S.picks--; smash(f.i); }];
  if (c === 'I' && knows('boil')) return ['Melt', () => { clear(f.i); sfx('burn'); puff(cx, cy, '#bfe8ff', 12); }];
  if (c === 'B' && knows('boil')) return ['Light', () => { G.g[f.i] = 'J'; G.dirty = 1; sfx('burn'); puff(cx, cy, '#ffb050', 10); }];
  if (c === 'W' && knows('rime')) return ['Freeze', () => { const [a, b] = V[G.p.d]; let i = f.i; for (let n = 0; n < 4 && G.g[i] === 'W'; n++) { clear(i, 'w', 1); i += a + b * 10; } sfx('freeze'); puff(cx, cy, '#bfe8ff', 14); }];
  if (near) return;
  if (lineUp()) return ['Hook', () => throwChain(true)];
  const n = G.npcs.find(n => n.talk && hyp(n.x - f.x, n.y - f.y) < 13); if (n) return ['Talk', () => EV[n.talk]()];
  if (c === 'C') return ['Open', () => {
    if (m.sealed && G.ents.length) { sfx('clang'); return say(['Not with company in the room.']); }
    clear(f.i, 'O'); give(m.chest, true);
  }];
  if (c === 'D') return ['Unlock', () => {
    if (!(S.keys[S.area] > 0)) { sfx('clang'); return say(['Locked. It needs a key.']); }
    S.keys[S.area]--; for (const pair of [[4, 5], [74, 75], [30, 40], [39, 49], [f.i, f.i]]) if (pair.includes(f.i)) for (const i of pair) if (G.g[i] === 'D') clear(i); sfx('key'); puff(f.x, f.y, '#f0c060', 10);
  }];
  if (c === 's') return ['Read', () => say(m.sign)];
  if (c === 'f') return ['Rest', rest];
  if (m.look && m.look[c]) return ['Look', EV[m.look[c]]];
}
function smash(i) { const q = G.m.g[i] === 'Q'; clear(i); for (const j of [[4, 5], [74, 75], [30, 40], [39, 49]].find(a => a.includes(i)) || []) if ('RQ'.includes(G.g[j])) clear(j); G.shake = 8; sfx(q ? 'secret' : 'star'); puff(i % 10 * 16 + 8, (i / 10 | 0) * 16 + 8, '#a090a8', 16, 2); }
function rest() {
  S.hp = S.max; S.mp = S.mmax; S.asked = 0; sfx('save'); puff(G.p.x, G.p.y, '#ffb050', 12); const K = key(); if (!S.fires.some(f => f[0] === K)) S.fires.push([K, S.area, S.x, S.y, G.p.x / 16 | 0, G.p.y / 16 | 0, G.m.name || AREA[S.area].name]);
  const l = [FL('fire') ? 'You rest. Everything full.' : 'A campfire. Nobody around, but the kettle\'s warm. You rest, and your hearts fill up.']; S.flags.fire = 1;
  if (!FL('travel') || S.fires.length < 2) return say(l);
  say(l, null, [['Stay here', null], ...S.fires.filter(f => f[0] !== K).slice(-5).map(f => ['Walk to ' + f[6], () => warp(f[1], f[2], f[3], f[4], f[5])])]);
}
const ITEM = {};
function give(k, chest) {
  const t = ITEM[k]; sfx('item');
  if (ARMS[k]) { S.arms.push(k); if (k === 'oldsword') S.arms = S.arms.filter(a => a !== 'sword'); S.arm = k; } else if (SPELL[k]) { S.spells.push(k); S.spell = k; S.mmax += 4; S.mp = S.mmax; }
  else if (k === 'heart') { S.max += 2; S.hp = S.max; } else if (k === 'key') S.keys[S.area] = (S.keys[S.area] || 0) + 1; else if (k === 'bread') S.bread += 2; else if (k === 'shells') S.shells += 15 + 15 * tier();
  else if (k === 'pick') S.picks += 3; else if (k === 'brine') S.brine += 2; else if (k === 'coat') S.def++;
  if (t.do) t.do(); S.flags['got_' + k] = 1; gates(); say([...(chest ? [t.box || 'There\'s a little fish burned into the lid.'] : []), 'You got: ' + t.n + '!', ...t.l]);
}
function shop(who, line, stock) {
  const c = stock.filter(([k]) => !(ARMS[k] && has(k)) && !(SPELL[k] && knows(k)) && !((k === 'coat' || k === 'heart') && FL('sold_' + key() + k))).map(([k, n]) => [`${ITEM[k].n} (${n} shells)`, () => { if (S.shells < n) { sfx('clang'); return say([who + '|You\'re a few shells short.']); } S.shells -= n; if (k === 'coat' || k === 'heart') S.flags['sold_' + key() + k] = 1; give(k); }]);
  say([who + '|' + line + ` (You have ${S.shells} shells.)`], null, [...c, ['Nothing', null]]);
}
const pow = () => 1 + S.st.pow * .28, mag = () => 1 + S.st.wis * .3;
function pressA() {
  if (G.dlg) return advance(); if (busy()) return; const p = G.p; if (p.atk || G.hook) return;
  const t = target(); if (t) return t[1](); if (!S.arm) return;
  if (S.arm === 'chain') return throwChain();
  const A = ARMS[S.arm], full = G.will >= 1; p.atk = { arm: S.arm, t: 0, dur: full && S.arm === 'sickle' ? 48 : full ? A.dur + 7 : A.dur, full, weak: G.will < .3, did: new Set() }; G.will = 0; did(full ? 'big' : 'hit'); sfx(full ? 'spin' : S.arm === 'sword' || S.arm === 'oldsword' ? 'swing' : S.arm);
}
function throwChain(free) { const p = G.p; G.hook = { x: p.x, y: p.y + 2, d: V[p.d], n: 0, back: 0, full: G.will >= 1, weak: !free && G.will < .3 }; if (!free) { did(G.will >= 1 ? 'big' : 'hit'); G.will = 0; } sfx('hook'); }
function pressB() {
  const p = G.p; if (G.dlg || busy() || !S.spell || p.atk || G.hook || p.cast) return; const s = S.spell, c = SPELL[s].mp;
  if (S.mp < c) { sfx('clang'); return pop(p.x, p.y - 12, 'No magic'); } if (s === 'mend' && S.hp >= S.max) return;
  S.mp -= c; p.cast = 14; did('magic'); cast(s);
}
function cast(s) {
  const p = G.p, [a, b] = V[p.d], o = { el: s }, live = G.ents.filter(e => !e.burrow);
  if (s === 'mend') { S.hp = Math.min(S.max, S.hp + 4 + S.st.wis); sfx('mend'); puff(p.x, p.y, '#7fe08a', 14); if (S.flags.a3_oddgone) pop(p.x, p.y - 14, ['Perfectly good.', 'Closed never.', 'Mind the lid.'][rnd(3) | 0]); }
  if (s === 'rime' || s === 'boil') { const e = live.filter(e => (e.x - p.x) * a + (e.y - p.y) * b > 0).sort((m, n) => hyp(m.x - p.x, m.y - p.y) - hyp(n.x - p.x, n.y - p.y))[0], q = e ? Math.atan2(e.y - p.y, e.x - p.x) : Math.atan2(b, a); G.shots.push({ x: p.x, y: p.y, vx: Math.cos(q) * 2.6, vy: Math.sin(q) * 2.6, t: 90, mine: 1, el: s }); sfx(s === 'rime' ? 'freeze' : 'burn'); }
  if (s === 'spark') { sfx('spark'); let x = p.x, y = p.y; for (const e of live.sort((m, n) => hyp(m.x - p.x, m.y - p.y) - hyp(n.x - p.x, n.y - p.y)).slice(0, 3)) { G.fx.push({ bolt: [x, y, e.x, e.y], x, y, t: 12 }); x = e.x; y = e.y; hurt(e, 2.4 * mag(), o, p.x, p.y); if (G.dlg) return; } G.g.forEach((c, i) => { if (c === 'q') crystal(); }); }
  if (s === 'hush') { sfx('bell'); ring(p.x, p.y, 80, '#c8a0f0'); for (const e of live) { e.stun = Math.max(e.stun, e.big ? 60 : 200 + 30 * S.st.wis); e.tell = e.act = 0; } }
  if (s === 'flood') { sfx('splash'); G.shake = 20; ring(p.x, p.y, 110, '#58c8c0'); for (const e of live) { hurt(e, 6 * mag(), o, p.x, p.y); if (G.dlg) return; } }
}
const cyc = (l, c) => l[(l.indexOf(c) + 1) % l.length];
function swap() { if (S.arms.length > 1 && !(G.p.atk || G.hook)) { S.arm = cyc(S.arms, S.arm); sfx('blip'); } }
function swapSpell() { if (S.spells.length > 1) { S.spell = cyc(S.spells, S.spell); sfx('blip'); } }
function eat() { if (G.dlg || busy() || !S.bread || S.hp >= S.max) return; S.bread--; S.hp = Math.min(S.max, S.hp + 6 + 2 * tier()); sfx('heal'); puff(G.p.x, G.p.y, '#7fe08a', 10); }
function drink() { if (G.dlg || busy() || !S.brine || S.mp >= S.mmax) return; S.brine--; S.mp = S.mmax; sfx('magic'); puff(G.p.x, G.p.y, '#58c8c0', 10); }
function askMate() {
  if (G.dlg || busy()) return; const m = MATES[S.mate], h = hint(); if (!m) return say([h]);
  say([(h.includes('|') ? '' : m.name + '|') + h], null, [['Thanks', null], ...(S.asked ? [] : [[m.ask + ' (once per rest)', () => { S.asked = 1; say([m.act()]); }]])]);
}
const hint = () => { for (const f of HINT) { const h = f(); if (h) return h; } return 'Look around. You\'ll find it.'; };
const busy = () => G.over || G.level || G.end || G.slide || G.fade > 0;
function takeHit(n, x, y) {
  const p = G.p; if (p.inv > 0 || G.dlg || G.over) return;
  if (G.guard > 0) { G.guard--; p.inv = 40; sfx('clang'); pop(p.x, p.y - 12, 'Blocked'); return; }
  n = Math.max(1, n + (AREA[S.area].hard || 0) + (G.m.boss ? 1 : 0) - S.def);
  S.hp -= n; p.inv = 65; const d = hyp(p.x - x, p.y - y) || 1; p.kx = (p.x - x) / d * 3; p.ky = (p.y - y) / d * 3; G.shake = 8; G.stop = 4; sfx('hurt'); puff(p.x, p.y, '#e04050', 8);
  if (S.hp <= 0) { S.hp = 0; G.over = 1; S.falls++; const b = bossKey(); if (b) S.tries[b] = (S.tries[b] || 0) + 1; sfx('die'); }
}
const bossKey = () => G.m.boss ? G.m.boss[1] : G.wave ? 'crab' : 0;
function retry() { S.hp = S.max; S.mp = Math.max(S.mp, S.mmax / 2 | 0); G.over = 0; G.p.d = 's'; load(); }
function hurt(e, dmg, o, sx, sy) {
  if (e.burrow || e.dead) return false; if (e.slip > 0) { puff(e.x, e.y, '#8fd4ff', 5); return true; }
  const p = G.p, d = hyp(sx - e.x, sy - e.y) || 1, facing = ((sx - e.x) * e.dir[0] + (sy - e.y) * e.dir[1]) / d > .45, f = e.f, melee = o.arm && o.arm !== 'spear' && o.arm !== 'chain';
  if (e.asleep) { if (e.k === 'statue' && o.arm !== 'star' && !o.el) { sfx('clang'); return true; } e.asleep = false; e.t = 40; }
  if (e.k === 'j' && e.lit && melee) { takeHit(1, e.x, e.y); return true; }
  if (o.el && f.imm === o.el) { sfx('clang'); pop(e.x, e.y - 12, 'No effect'); return true; }
  if (o.el && f.weak === o.el) { dmg *= 2; pop(e.x, e.y - 12, 'WEAK!'); }
  if (o.arm && f.good === o.arm) dmg *= 1.6;
  if (o.arm === 'chain') { if (e.big) { if (e.k === 'Y' || (e.def && e.def.yank)) { e.stun = 100; e.tell = e.act = 0; pop(e.x, e.y - 16, 'YANK!'); } } else { e.bare = 1; if (e.k !== 'c' && e.k !== 'statue') e.pull = 24; e.stun = o.full ? 110 : 75; e.tell = e.act = 0; } }
  let arm = facing && !e.stun && !e.rec && !e.ice && !e.bare && ((e.k === 'b' && !e.crack) || e.k === 'g' || e.k === 'X' || e.k === 'Z' || (e.k === 'hermit' && !e.crack) || (e.def && e.def.armor));
  if (e.tell > 0 && !o.shot && !o.weak && !o.el) { dmg *= 2; e.tell = 0; e.act = 0; e.stun = e.big ? 55 : 70; arm = false; pop(e.x, e.y - 12, 'COUNTER!'); sfx('counter'); G.stop = 7; G.shake = 5; }
  if ((o.arm === 'axe' || o.arm === 'star') && (e.k === 'b' || e.k === 'hermit') && !e.crack && !o.weak) { e.crack = 1; e.stun = 50; arm = false; pop(e.x, e.y - 10, 'CRACK!'); }
  if (o.el || o.shot || (!e.big && (o.full || (o.arm === 'star' && !o.weak)))) arm = false;
  if (arm) { sfx('clang'); puff((e.x + sx) / 2, (e.y + sy) / 2, '#fff', 4); p.kx = (p.x - e.x) / d * 1.5; p.ky = (p.y - e.y) / d * 1.5; return true; }
  const b = e.big && bossKey(); if (b) dmg *= 1 + .25 * Math.min(4, S.tries[b] || 0); if (e.ice > 0 && !o.el) { dmg *= 1.5; e.ice = 1; }
  e.hp -= dmg; e.flash = 6; if (o.weak) e.t = Math.min(e.t, 6); if (!e.big && !e.pull) { const kb = o.weak ? .8 : 2.6; e.kx = (e.x - sx) / d * kb; e.ky = (e.y - sy) / d * kb; } G.stop = Math.max(G.stop, 3); sfx('hit'); puff(e.x, e.y, '#fff', 4);
  if (o.el === 'rime') { if (e.big) e.stun = Math.max(e.stun, 30); else { e.ice = 240 + 40 * S.st.wis; e.tell = e.act = 0; } }
  if (e.hp > 0 && e.k === 'slug' && !e.ice && o.arm !== 'axe' && G.ents.length < 9) { G.ents.push(mk('slugling', e.x + rnd(10) - 5, e.y + rnd(10) - 5)); }
  const half = e.hp < (e.k === 'Z' ? 22 : e.f.hp / 2);
  if (e.k === 'Z' && half && !e.half) { e.half = 1; e.tell = e.act = 0; e.rec = 30; EV.bramhalf(); }
  if (e.def && half && !e.half) { e.half = 1; e.tell = e.act = 0; e.mv = null; e.rec = 40; G.shake = 16; if (e.hp > 0 && e.def.halfEv) EV[e.def.halfEv](e); }
  if (e.hp <= 0) kill(e); return true;
}
function kill(e) {
  e.dead = 1; if (e.k === 'X') G.grave = [e.x, e.y]; G.ents = G.ents.filter(o => o !== e); puff(e.x, e.y, '#f0e0b0', 14, 2); sfx(e.big ? 'boom' : 'kill'); if (e.big) { G.shake = 24; G.shots = []; G.haz = []; G.ents = G.ents.filter(o => o.big); }
  if (e.i !== undefined) (S.dead[key()] = S.dead[key()] || []).push(e.i);
  if (!e.big) { const r = rnd(1), n = e.f.xp < 2 ? 1 : 2 + tier(); if (S.hp < S.max && r < .3) G.drops.push({ k: 'h', x: e.x, y: e.y, t: 500 }); else if (S.mp < S.mmax && r < .5) G.drops.push({ k: 'm', x: e.x, y: e.y, t: 500 }); else if (r < .9) for (let i = 0; i < n; i++) G.drops.push({ k: 's', x: e.x + rnd(12) - 6, y: e.y + rnd(8) - 4, t: 500 }); }
  S.xp += Math.round(e.f.xp * (1 + tier() * .5)); if (S.xp >= need(S.lvl + 1)) G.lvlwait = 20;
  if (e.k === 'Y') EV.moray(); if (e.k === 'Z') { G.npcs.push({ s: 'bram', x: 120, y: 40, talk: 'bramafter' }); EV.bram(); G.trail = []; }
  if (e.def) { S.flags[G.m.boss[1]] = 1; EV[e.def.end](e); }
}
function pick(i) { const k = PERK[i][0]; S.st[k]++; if (k === 'sta') S.max += 2; if (k === 'wis' && S.mmax) S.mmax += 3; S.hp = S.max; S.mp = S.mmax; S.lvl++; G.level = 0; sfx('item'); if (S.xp >= need(S.lvl + 1)) G.lvlwait = 10; }
const shoot = (e, a, v, k) => G.shots.push({ x: e.x, y: e.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: 220, k });
function face(e, p) { const dx = p.x - e.x, dy = p.y - e.y; e.dir = Math.abs(dx) > Math.abs(dy) ? [sgn(dx), 0] : [0, sgn(dy)]; }
const floorAt = (x, y) => !SOLID.has(at(x, y)) && at(x, y) !== '';
function spot(min) { for (let n = 0; n < 40; n++) { const x = 24 + (rnd(8) | 0) * 16, y = 24 + (rnd(6) | 0) * 16; if (floorAt(x, y) && hyp(x - G.p.x, y - G.p.y) > min) return [x, y]; } return [80, 40]; }

function foe(e) {
  const p = G.p, dx = p.x - e.x, dy = p.y - e.y, d = hyp(dx, dy) || 1, sz = e.k === 'X' ? 11 : e.def ? e.def.r || 11 : 6;
  if (e.flash) e.flash--;
  if (e.ice > 0) { e.ice--; return; } if (e.asleep) { if (d < (e.k === 'urn' ? 26 : 40)) { e.wake = (e.wake || 0) + 1; if (e.wake > 25) { e.asleep = false; e.t = 30; sfx('boom'); } } return; }
  if (e.pull > 0) { e.pull--; if (d > 18) go(e, dx / d * 4, dy / d * 4, 6, 5, 1); else e.pull = 0; return; }
  if (Math.abs(e.kx) + Math.abs(e.ky) > .2) { go(e, e.kx, e.ky, sz, sz - 1, 1); e.kx *= .75; e.ky *= .75; }
  if (d < 11 && !e.burrow && !e.big && !e.act) go(e, -dx / d, -dy / d, sz, sz - 1, 1);
  if (!e.big && hits(e.x, e.y, sz, sz - 1, 1, e.f.fly)) { e.x += sgn((e.x / 16 | 0) * 16 + 8 - e.x) * .5; e.y += sgn((e.y / 16 | 0) * 16 + 8 - e.y) * .5; }
  if (e.stun > 0) { e.stun--; return; }
  if (e.rec > 0) { e.rec--; return; }
  e.t--;
  const touch = (r, n) => { if (hyp(p.x - e.x, p.y - e.y) < r) takeHit(n, e.x, e.y); };
  const step = v => go(e, dx / d * v, dy / d * v, sz, sz - 1, 1);
  if (e.def) return bossAct(e, dx, dy, d, sz, touch, step);
  if (e.k === 'a' || e.k === 'slugling') {
    if (e.tell > 0) { if (!--e.tell) { e.act = 20; e.v = [dx / d * 2.1, dy / d * 2.1]; } return; }
    if (e.act > 0) { e.act--; if (go(e, ...e.v, 5, 4, 1)) e.act = 0; touch(11, 1); if (!e.act) e.t = 60 + rnd(50); return; }
    if (e.t <= 0) { if (d < 64) { e.tell = 30; sfx('tell'); } else { e.t = 40; } e.w = rnd(2) < 1 ? 1 : -1; }
    if (go(e, (e.w || 1) * .55, d < 90 ? dy / d * .25 : 0, 5, 4, 1)) e.w = -(e.w || 1);
  } else if (e.k === 'b' || e.k === 'X' || e.k === 'hermit') {
    const X = e.k === 'X';
    if (e.tell > 0) { if (!--e.tell) { e.act = 200; sfx('charge'); } return; }
    if (e.act > 0) { e.act--; const v = X ? 2.7 : 2.2, b = go(e, e.dir[0] * v, e.dir[1] * v, sz, sz - 2, 1); touch(X ? 19 : 13, 1); if (b) { if (e.k === 'hermit' && !e.bounce) { e.bounce = 1; face(e, p); return; } e.bounce = 0; e.act = 0; e.stun = X ? 100 : 75; e.t = 40; G.shake = X ? 10 : 4; sfx('boom'); puff(e.x + e.dir[0] * sz, e.y + e.dir[1] * sz, '#c8b890', 8); if (X && e.hp < 10 && !e.half) { e.half = 1; G.ents.push(mk('a', 24, 28), mk('a', 136, 28)); } } return; }
    face(e, p); step(X ? .35 : .3);
    const al = Math.min(Math.abs(dx), Math.abs(dy)) < (X ? 14 : 9); if (e.t <= 0 && al) { e.tell = X ? 44 : 36; e.t = 70; sfx('tell'); }
  } else if (e.k === 'c') {
    e.dir = [dx / d, dy / d]; if (e.tell > 0) { if (!--e.tell) { shoot(e, Math.atan2(dy, dx), 1.15); sfx('spit'); e.t = 105 + rnd(50); } return; }
    if (e.t <= 0) { e.tell = 28; sfx('tell'); }
  } else if (e.k === 'd') {
    if (e.act > 0) { e.act--; if (e.act > 56) touch(14, 1); if (!e.act) { e.burrow = true; e.t = 50; puff(e.x, e.y, '#c8b890', 6); } return; }
    if (e.up > 0) { e.up--; if (!e.up) { e.burrow = false; e.act = 80; sfx('boom'); puff(e.x, e.y, '#c8b890', 10); } return; }
    if (!e.burrow) { e.burrow = true; e.t = 50; } step(.75); if (d < 15 && e.t <= 0) { e.up = 30; sfx('tell'); }
  } else if (e.k === 'g' || e.k === 'diver' || e.k === 'statue') {
    const far = e.k === 'diver', R = far ? 26 : 14;
    if (e.tell > 0) { if (!--e.tell) { e.act = far ? 14 : 12; sfx(far ? 'spear' : 'swing'); } return; }
    if (e.act > 0) { e.act--; const q = far ? [10, 20, 28] : [R]; if (d < 13 || q.some(r => hyp(p.x - e.x - e.dir[0] * r, p.y - e.y - e.dir[1] * r) < (far ? 9 : 13))) takeHit(e.k === 'statue' ? 2 : 1, e.x, e.y); if (!e.act) { e.rec = 42; e.t = 20; } return; }
    face(e, p); const al = !far || Math.min(Math.abs(dx), Math.abs(dy)) < 8; if (d < (far ? 36 : 25) && al) { if (e.t <= 0) { e.tell = 32; sfx('tell'); } } else if (d < 120) step(e.k === 'statue' ? .4 : .55);
  } else if (e.k === 'j') {
    e.c = ((e.c || rnd(100)) + 1) % 170; const was = e.lit; e.lit = e.c > 110; e.warn = e.c > 85 && !e.lit; if (e.lit && !was) sfx('zap');
    step(e.lit ? .15 : .35); if (e.lit) touch(14, 1);
  } else if (e.k === 'moth') {
    if (e.tell > 0) { if (!--e.tell) { e.act = 34; e.v = [dx / d * 2.3, dy / d * 2.3]; } return; }
    if (e.act > 0) { e.act--; go(e, e.v[0], e.v[1], 4, 4, 1); touch(10, 1); if (!e.act) e.t = 70 + rnd(40); return; }
    e.ph = (e.ph || rnd(6)) + .07; go(e, Math.cos(e.ph) * .9 + dx / d * .15, Math.sin(e.ph * 1.7) * .8 + dy / d * .15, 4, 4, 1); if (e.t <= 0 && d < 80) { e.tell = 26; sfx('tell'); }
  } else if (e.k === 'urn') {
    if (e.tell > 0) { if (!--e.tell) { e.act = 22; e.v = [dx / d * 1.9, dy / d * 1.9]; } return; }
    if (e.act > 0) { e.act--; go(e, e.v[0], e.v[1], 5, 5, 1); touch(12, 1); if (!e.act) { e.rec = 26; e.t = 24; } return; } if (e.t <= 0) { e.tell = 22; sfx('tell'); }
  } else if (e.k === 'ray') {
    e.v = e.v || pickOf([[1, 1], [-1, 1], [1, -1], [-1, -1]]); if (e.tell > 0) { if (!--e.tell) { e.act = 60; e.v = [sgn(dx) || 1, sgn(dy) || 1]; } return; }
    const s = e.act > 0 ? 1.9 : .8; if (e.act > 0) e.act--; const x = e.x, y = e.y; go(e, e.v[0] * s, 0, 6, 5, 1); go(e, 0, e.v[1] * s, 6, 5, 1); if (e.x === x) e.v[0] *= -1; if (e.y === y) e.v[1] *= -1; if (s > 1) touch(12, 1); if (e.t <= 0) { e.t = 170; e.tell = 28; sfx('tell'); }
  } else if (e.k === 'wisp') {
    if (e.tell > 0) { if (!--e.tell) { for (const a of [-.3, .3]) shoot(e, Math.atan2(dy, dx) + a, 1.2); sfx('spit'); e.act = 30; } return; }
    if (e.act > 0) { if (!--e.act) { puff(e.x, e.y, '#58c8c0', 8); [e.x, e.y] = spot(40); puff(e.x, e.y, '#58c8c0', 8); e.t = 60 + rnd(30); } return; } if (e.t <= 0) { e.tell = 34; sfx('tell'); }
  } else if (e.k === 'slug') {
    if (e.tell > 0) { if (!--e.tell) { e.act = 14; sfx('boom'); ring(e.x, e.y, 22, '#b0e060'); } return; }
    if (e.act > 0) { e.act--; touch(20, 1); if (!e.act) e.rec = 40; return; } step(.3); if (d < 24 && e.t <= 0) { e.tell = 34; e.t = 60; sfx('tell'); }
  } else if (e.k === 'Y') {
    if (e.burrow) {
      if (!e.hole) { const q = pickOf([[24, 24], [136, 24], [24, 104], [136, 104]].filter(q => q[0] !== e.x || q[1] !== e.y)); e.x = q[0]; e.y = q[1]; e.hole = 45; sfx('tell'); }
      if (!--e.hole) { e.burrow = false; e.n = e.hp < 17 ? 3 : 2; e.tell = 34; sfx('boom'); } return;
    }
    e.dir = [dx / d, dy / d]; touch(15, 1);
    if (e.tell > 0) { if (!--e.tell) { const a = Math.atan2(dy, dx); for (const o of e.hp < 17 ? [-.5, 0, .5] : [-.28, .28]) shoot(e, a + o, 1.25); sfx('spit'); e.n--; e.t = 46; } return; }
    if (e.t <= 0) { if (e.n > 0) { e.tell = 30; sfx('tell'); } else { e.burrow = true; e.hole = 0; puff(e.x, e.y, '#a08060', 8); } }
  } else if (e.k === 'Z') bramAct(e, dx, dy, d, step);
}
function bramAct(e, dx, dy, d, step) {
  const p = G.p;
  if (e.tell > 0) { if (--e.tell) return; if (e.mv === 0) { e.act = 14; sfx('swing'); } else if (e.mv === 1) { e.act = 40; e.hk = { x: e.x, y: e.y, a: Math.atan2(dy, dx) }; sfx('hook'); } else { e.act = 16; G.shake = 12; sfx('boom'); ring(e.x, e.y, 36); } return; }
  if (e.act > 0) {
    e.act--;
    if (e.mv === 0) { go(e, e.dir[0] * 1.6, e.dir[1] * 1.6, 5, 5, 1); if (hyp(p.x - e.x - e.dir[0] * 13, p.y - e.y - e.dir[1] * 13) < 14) takeHit(1, e.x, e.y); }
    else if (e.mv === 1) { const h = e.hk; if (e.act > 14) { h.x += Math.cos(h.a) * 4; h.y += Math.sin(h.a) * 4; if (hyp(p.x - h.x, p.y - h.y) < 10 && p.inv <= 0) { takeHit(1, p.x + Math.cos(h.a) * 9, p.y + Math.sin(h.a) * 9); e.act = 14; } } if (!e.act) e.hk = null; }
    else if (hyp(dx, dy) < 32) takeHit(1, e.x, e.y);
    if (!e.act) { e.rec = e.mv === 2 ? 70 : 52; e.t = e.hp < 22 ? 24 : 42; } return;
  }
  face(e, p); if (d > 22) step(e.hp < 22 ? .8 : .65);
  if (e.t <= 0) { e.mv = d > 48 ? 1 : rnd(1) < .6 ? 0 : 2; e.tell = [32, 34, 44][e.mv]; sfx('tell'); }
}
const MOVE = {
  charge: { tell: 42, go(e, m, dx, dy) { e.v = m.free ? [dx, dy].map(q => q / (hyp(dx, dy) || 1)) : e.dir; e.act = 220; sfx('charge'); }, run(e, m, sz, touch) { const v = m.v || 2.6, b = go(e, e.v[0] * v, e.v[1] * v, sz, sz - 2, 1); touch(sz + 7, m.dmg || 1); if (b) { e.act = 0; e.stun = m.stun || 85; G.shake = 9; sfx('boom'); puff(e.x, e.y, '#c8b890', 8); } } },
  shot: { tell: 32, go(e, m, dx, dy) { const n = m.n || 3, a = Math.atan2(dy, dx); for (let i = 0; i < n; i++) shoot(e, m.all ? a + i * 6.283 / n : a + (i - (n - 1) / 2) * (m.spread || .4), m.v || 1.25); sfx('spit'); e.act = 12; } },
  ring: { tell: 44, go(e, m) { e.act = 14; G.shake = 12; sfx('boom'); ring(e.x, e.y, (m.r || 34) + 4); }, run(e, m, sz, touch) { touch(m.r || 34, m.dmg || 1); } },
  slash: { tell: 32, go(e) { e.act = 14; sfx('swing'); }, run(e, m, sz) { const p = G.p, r = m.reach || 16; go(e, e.dir[0] * 1.7, e.dir[1] * 1.7, sz, sz, 1); if (hyp(p.x - e.x - e.dir[0] * r, p.y - e.y - e.dir[1] * r) < r) takeHit(m.dmg || 1, e.x, e.y); } },
  blink: { tell: 20, go(e) { puff(e.x, e.y, '#c8a0f0', 12); [e.x, e.y] = spot(44); puff(e.x, e.y, '#c8a0f0', 12); sfx('magic'); e.act = 6; e.skip = 1; } },
  summon: { tell: 34, go(e, m) { if (G.ents.length <= (m.max || 2)) for (let i = 0; i < (m.n || 2); i++) { const [x, y] = spot(36); G.ents.push(mk(m.k || 'a', x, y)); puff(x, y, '#fff', 8); } sfx('magic'); e.act = 16; } },
  rain: { tell: 30, go(e, m) { const n = m.n || 5; for (let i = 0; i < n; i++) { const x = i ? 20 + rnd(120) : G.p.x, y = i ? 20 + rnd(92) : G.p.y; G.haz.push({ x, y, r: m.r || 12, t: 46 + i * 6, dmg: m.dmg || 1 }); } sfx('tell'); e.act = 46 + n * 6; } },
  beam: { tell: 26, go(e, m) { const p = G.p; G.haz.push({ row: m.col ? null : p.y, col: m.col || m.both ? p.x : null, t: 44, dmg: m.dmg || 1 }); sfx('tell'); e.act = 60; } },
  wave: { tell: 34, go(e, m) { const gap = (rnd(6) | 0) + 1; for (let i = 0; i < 9; i++) if (i !== gap && i !== gap + 1) G.shots.push({ x: 16 + i * 16, y: 18, vx: 0, vy: m.v || 1, t: 160 }); sfx('splash'); e.act = 30; } },
  dive: { tell: 24, go(e) { e.act = 60; e.hid = 1; sfx('splash'); puff(e.x, e.y, '#58c8c0', 12); }, run(e, m, sz) { e.burrow = true; const p = G.p; if (e.act > 24) { e.x += (p.x - e.x) * .06; e.y += (p.y - e.y) * .06; } if (!e.act) { e.burrow = false; e.x = Math.max(16 + sz, Math.min(144 - sz, e.x)); e.y = Math.max(16 + sz, Math.min(112 - sz, e.y)); if (hits(e.x, e.y, sz, sz - 1, 1, 1)) [e.x, e.y] = [80, 48]; sfx('boom'); ring(e.x, e.y, sz + 12); if (hyp(p.x - e.x, p.y - e.y) < sz + 10) takeHit(m.dmg || 1, e.x, e.y); } } }
};
function bossAct(e, dx, dy, d, sz, touch, step) {
  if (e.def.ai) return AI[e.def.ai](e, dx, dy, d, sz, touch, step);
  const D = e.def, list = e.half && D.half ? D.half : D.moves, sp = (e.half ? 1.25 : 1) * (D.speed === undefined ? .45 : D.speed);
  if (e.tell > 0) { if (!--e.tell) MOVE[e.mv.m].go(e, e.mv, dx, dy); return; }
  if (e.act > 0) { e.act--; const M = MOVE[e.mv.m]; if (M.run) M.run(e, e.mv, sz, touch); if (!e.act && !e.stun) { e.rec = e.skip ? 0 : e.mv.rec || 44; e.skip = 0; e.t = e.half ? 22 : 40; } return; }
  face(e, G.p); if (d > sz + 12 && sp) step(sp);
  if (e.t <= 0) { const o = list.filter(m => (!m.near || d < m.near) && (!m.far || d > m.far) && (m !== e.mv || list.length < 2)); e.mv = pickOf(o.length ? o : list); e.tell = e.mv.tell || MOVE[e.mv.m].tell; sfx('tell'); }
}

const HABITS = ['hit', 'big', 'magic', 'back'];
const mind = () => S.mem || (S.mem = { c: {}, last: ['back', 'back'], n: 0, right: 0, arms: {} });
const nearest = () => G.ents.reduce((m, e) => e.burrow || e.asleep ? m : Math.min(m, hyp(e.x - G.p.x, e.y - G.p.y)), 999);
function views() { const m = mind(), d = nearest(), z = d < 26 ? 0 : d < 50 ? 1 : 2; return ['*', 'z' + z, m.last[1], m.last.join() , m.last.join() + z]; }
function foresee() {
  const m = mind(), w = [0, 0, 0, 0];
  views().forEach((v, i) => { const c = m.c[v]; if (!c) return; const t = c[0] + c[1] + c[2] + c[3]; for (let k = 0; k < 4; k++) w[k] += c[k] / (t + 1.5) * (1 + i * .8); });
  if (S.mp < 1 || !S.spell) w[2] = 0; const t = w[0] + w[1] + w[2] + w[3] || 1, k = w.indexOf(Math.max(...w)); return { a: HABITS[k], p: w[k] / t };
}
function did(a) {
  const m = mind(), d = nearest(); if (d > 75 || !S.spells.length) return; G.calm = 0;
  const g = foresee(); m.n++; if (g.a === a) m.right++; if (a !== 'back' && a !== 'magic') m.arms[S.arm] = (m.arms[S.arm] || 0) + 1;
  for (const v of views()) { const c = m.c[v] || (m.c[v] = [0, 0, 0, 0]); for (let k = 0; k < 4; k++) c[k] = +(c[k] * .97).toFixed(2); c[HABITS.indexOf(a)]++; }
  m.last = [m.last[1], a]; const e = G.ents.find(e => e.def && e.def.ai === 'echo'); if (e) meet(e, a);
}
function watch(p) { if (p.atk || G.hook || p.cast || nearest() > 75) { G.calm = 0; return; } if (++G.calm > 110) did('back'); }
function meet(e, a) {
  if (!e.guess || e.tell > 0 || e.act > 0 || e.stun > 0) return; const g = e.guess; e.guess = null; e.wait = 26;
  if (g !== a) { e.stun = 72; e.rec = 0; pop(e.x, e.y - 16, 'SURPRISED!'); sfx('counter'); G.shake = 5; return; }
  pop(e.x, e.y - 16, 'KNEW IT'); sfx('magic');
  if (a === 'big' || a === 'hit') { e.slip = 24; const [q, w] = V[G.p.d], s = rnd(1) < .5 ? 1 : -1; for (let i = 0; i < 12; i++) go(e, (q + w * s) * 2.2, (w + q * s) * 2.2, 6, 5, 1); } else if (a === 'magic') e.slip = 40;
  face(e, G.p); e.mv = { m: 'slash', reach: 16, rec: 46 }; e.tell = a === 'back' ? 40 : 34;
}
const AI = { echo(e, dx, dy, d, sz, touch, step) {
  if (e.slip > 0) e.slip--;
  if (e.tell > 0) { if (!--e.tell) MOVE.slash.go(e, e.mv); return; }
  if (e.act > 0) { e.act--; MOVE.slash.run(e, e.mv, sz); if (!e.act) { e.rec = e.mv.rec; e.wait = 20; } return; }
  face(e, G.p); if (d > 40) step(.8); else if (d < 24) step(-.5); else { const s = Math.sin(G.t / 50) > 0 ? .5 : -.5; go(e, -dy / d * s, dx / d * s, sz, sz - 1, 1); }
  if (!e.guess && !(--e.wait > 0)) { e.guess = foresee().a; e.gt = 0; sfx('blip'); } if (e.guess) e.gt++;
} };

function unstick(p) {
  if (at(p.x, p.y + FY) === '' || floorAt(p.x, p.y + FY)) return; let best = 1e9, to;
  G.g.forEach((c, i) => { const x = i % 10 * 16 + 8, y = (i / 10 | 0) * 16 + 8, d = hyp(x - p.x, y - p.y); if (i > 9 && i < 70 && i % 10 % 9 && !SOLID.has(c) && d < best) { best = d; to = [x, y - FY]; } });
  if (to) { [p.x, p.y] = to; p.kx = p.ky = 0; }
}
function tick(inp) {
  if (G.fade > 0) { G.fade--; return; } if (G.slide) { if (--G.slide.t <= 0) G.slide = null; return; }
  if (G.shake) G.shake--; if (G.stop) { G.stop--; return; }
  G.fx = G.fx.filter(f => { f.x += f.vx || 0; f.y += f.vy || 0; return --f.t > 0; });
  if (G.dlg || busy()) return;
  if (G.lvlwait && !--G.lvlwait) { G.level = 1; sfx('level'); return; }
  G.t++; S.time++;
  const p = G.p; if (p.inv) p.inv--; if (p.cast) p.cast--;
  if (!p.atk && !G.hook) G.will = Math.min(1, G.will + (1 + S.st.wil * .22) / 80); if (S.mmax) S.mp = Math.min(S.mmax, S.mp + (1 + S.st.wis * .25) / 600);
  let dx = inp.x || 0, dy = inp.y || 0; const l = hyp(dx, dy); if (l > 1) { dx /= l; dy /= l; }
  if (Math.abs(p.kx) + Math.abs(p.ky) > .3) { walk(p, p.kx, p.ky); p.kx *= .8; p.ky *= .8; }
  if (G.hook) hookTick(); else {
    if (l > .2 && !p.atk) p.d = Math.abs(dx) >= Math.abs(dy) ? (dx > 0 ? 'e' : 'w') : dy > 0 ? 's' : 'n';
    const v = 1.3 * (p.atk ? (p.atk.arm === 'axe' || p.atk.arm === 'star' ? .2 : .45) : 1); if (l > .2) { walk(p, dx * v, dy * v); p.walk++; if (p.walk % 18 === 9) sfx('step'); } else p.walk = 0;
  }
  if (p.atk) { p.atk.t++; if (p.atk.t > p.atk.dur) p.atk = null; else strike(p.atk); }
  if (S.area === 'pit' && S.x === 3 && p.x > 119) return EV.fall();
  const f = front(), pad = l > .2;
  if (pad && f.c === 'X') { p.push = (p.push || 0) + 1; if (p.push > 12) { p.push = 0; const [a, b] = V[p.d], n = f.i + a + b * 10, c = G.g[n]; if ((c === '.' || c === ',' || c === 'z') && n % 10 > 0 && n % 10 < 9) { G.g[n] = 'X'; G.g[f.i] = G.m.g[f.i] === 'z' ? 'z' : '.'; G.dirty = 1; sfx('door'); if (c === 'z') G.shake = 5; } } } else p.push = 0;
  if (pad && f.c && 'EFG'.includes(f.c)) { const q = G.m.doors[f.c]; if (q[5] && !FL(q[5])) { if (!G.told) { G.told = 1; return say([q[6]]); } } else if (hyp(f.x - p.x, f.y - p.y) < 17 && Math.abs(p.x - (f.i % 10 * 16 + 8)) < 9 && !(G.m.lock && G.ents.length)) { sfx('door'); return warp(...q.slice(0, 5)); } }
  if (Math.abs(p.kx) + Math.abs(p.ky) > .3 || l <= .2) { p.x = Math.max(4, Math.min(156, p.x)); p.y = Math.max(2, Math.min(122, p.y)); }
  if (p.x < 4) return edge('w'); if (p.x > 156) return edge('e'); if (p.y < 2) return edge('n'); if (p.y > 122) return edge('s');
  if (at(p.x, p.y + FY) === 'V' && G.t % 120 > 70) takeHit(1, p.x - V[p.d][0], p.y - V[p.d][1]);
  watch(p); if (!G.hook && G.t % 20 === 0) unstick(p); for (const e of [...G.ents]) { if (e.dead) continue; foe(e); if (G.over || G.dlg) return; }
  G.shots = G.shots.filter(s => {
    s.x += s.vx; s.y += s.vy; const c = at(s.x, s.y); if (c === 'B' && s.el === 'boil') { G.g[(s.y / 16 | 0) * 10 + (s.x / 16 | 0)] = 'J'; G.dirty = 1; } if (c === '' || '#THRDSNtAQIKBJXp'.includes(c)) { puff(s.x, s.y, '#b0e060', 3); return false; }
    if (s.mine) { const e = G.ents.find(e => !e.burrow && hyp(e.x - s.x, e.y - s.y) < 9 + (e.big ? 9 : 4)); if (e) { hurt(e, s.el ? 2.2 * mag() : 3, s.el ? { el: s.el } : { shot: 1 }, s.x, s.y); return false; } } else if (hyp(p.x - s.x, p.y - s.y) < 8) { takeHit(1, s.x, s.y); return false; }
    return --s.t > 0;
  });
  if (G.dlg) return;
  G.haz = G.haz.filter(h => { if (--h.t > 0) return true; const hit = h.r ? hyp(p.x - h.x, p.y - h.y) < h.r : (h.row !== null && Math.abs(p.y - h.row) < 9) || (h.col !== null && Math.abs(p.x - h.col) < 9); if (hit) takeHit(h.dmg, h.r ? h.x : p.x, h.r ? h.y : p.y - 1); if (h.r) { puff(h.x, h.y, '#ffb0a0', 6); } else { G.shake = 8; G.fx.push({ beam: 1, row: h.row, col: h.col, x: 0, y: 0, t: 10 }); } sfx('boom'); return false; });
  G.drops = G.drops.filter(o => { if (hyp(o.x - p.x, o.y - p.y) < 13) { if (o.k === 'h') { S.hp = Math.min(S.max, S.hp + 2 + tier()); sfx('heal'); } else if (o.k === 'm') { S.mp = Math.min(S.mmax, S.mp + 3); sfx('magic'); } else { S.shells++; sfx('coin'); } return false; } return --o.t > 0; });
  if (S.mate) {
    const t = G.trail, M = MATES[S.mate]; if (!t.length || hyp(t[t.length - 1].x - p.x, t[t.length - 1].y - p.y) > 1) { t.push({ x: p.x, y: p.y, d: p.d }); if (t.length > 16) t.shift(); }
    if (G.ents.length && --G.mate <= 0) { const e = G.ents.find(e => !e.burrow && !e.stun && !e.asleep && (M.dmg || !e.big)); if (e) { G.mate = M.cd; pop(t[0].x, t[0].y - 12, M.name + '!'); puff(e.x, e.y, '#fff', 5); if (!e.big) { e.stun = M.stun || 0; e.tell = 0; } if (M.dmg) hurt(e, M.dmg * (1 + tier() * .4), { shot: 1 }, t[0].x, t[0].y); else sfx('hit'); if (G.dlg) return; } }
    if (S.mate === 'juna' && S.hp <= 2 && !S.flags.gift && !S.bread) { S.flags.gift = 1; S.bread = 1; sfx('item'); say(['Juna|You look terrible. Here, bread. Eat it.']); }
  }
  if (G.wave === 1 && !G.ents.length) { G.wave = 2; G.ents.push(mk('X', 80, 36, { t: 60 })); sfx('boom'); G.shake = 14; say(['The far gate goes up. Something the size of a cart comes out sideways.']); }
  else if (G.wave === 2 && !G.ents.length) { G.wave = 0; EV.arenaDone(); return; }
  gates();
}
function cut(i) { G.g[i] = '.'; G.dirty = 1; const x = i % 10 * 16 + 8, y = (i / 10 | 0) * 16 + 8; puff(x, y, '#8a9a50', 7); sfx('cut'); const r = rnd(1); if (r < .16) G.drops.push({ k: r < .05 && S.hp < S.max ? 'h' : r < .08 && S.mp < S.mmax ? 'm' : 's', x, y, t: 500 }); }
function crystal() { if (G.sw) return; G.sw = 1; G.dirty = 1; sfx('counter'); G.shake = 6; }
function strike(k) {
  const p = G.p, [a, b] = V[p.d], A = ARMS[k.arm], t = k.t, w = k.arm; let C = [], dmg = A.dmg * pow() * (k.full ? 2.5 : k.weak ? .4 : 1);
  const o = { arm: w, full: k.full, weak: k.weak };
  if (w === 'spear' && k.full) { if (t < 11) { walk(p, a * 4, b * 4); p.inv = Math.max(p.inv, 6); } if (t < 16) C = [[p.x + a * 12, p.y + b * 12, 13]]; }
  else if (w === 'star' && k.full) { if (t === 18) { G.shake = 18; sfx('boom'); ring(p.x, p.y, 90); for (const e of [...G.ents]) { if (!e.burrow && !(e.f.fly && !e.big)) hurt(e, dmg * .8, o, p.x, p.y); if (!e.big) e.stun = 70; if (G.dlg) return; } reach((x, y) => hyp(x - p.x, y - p.y) < 40); } return; }
  else if (w === 'axe' && k.full) { if (t === 14) { G.shake = 10; sfx('boom'); ring(p.x + a * 14, p.y + b * 14, 40); } if (t >= 14 && t < 22) C = [[p.x + a * 14, p.y + b * 14, 37]]; }
  else if (w === 'sickle' && k.full) { if (t % 15 === 1) k.did = new Set(); C = [[p.x, p.y, 33]]; dmg *= .5; if (t % 15 === 1) sfx('sickle'); }
  else if (k.full) { if (t < 19) C = [[p.x, p.y, w === 'oldsword' ? 34 : 27]]; if (w === 'oldsword' && t === 2) { const q = Math.atan2(b, a); G.shots.push({ x: p.x, y: p.y, vx: Math.cos(q) * 3, vy: Math.sin(q) * 3, t: 60, mine: 1 }); } }
  else if (t >= A.on[0] && t <= A.on[1]) C = w === 'spear' ? [12, 21, 30].map(r => [p.x + a * r, p.y + b * r, 7]) : w === 'sickle' ? [[p.x, p.y, 20]] : w === 'star' ? [[p.x, p.y, 25]] : w === 'axe' ? [[p.x + a * 15, p.y + b * 15, 17]] : [[p.x + a * 14, p.y + b * 14, w === 'oldsword' ? 18 : 14]];
  if (!C.length) return; const inC = (x, y, r) => C.some(c => hyp(x - c[0], y - c[1]) < c[2] + r);
  for (const e of [...G.ents]) if (!k.did.has(e) && inC(e.x, e.y, e.k === 'X' ? 10 : e.def ? (e.def.r || 11) - 1 : 5)) { if (hurt(e, dmg, o, p.x, p.y)) k.did.add(e); if (G.dlg) return; }
  for (const s of G.shots) if (!s.mine && inC(s.x, s.y, 4)) { s.mine = 1; const e = G.ents.filter(e => !e.burrow).sort((m, n) => hyp(m.x - s.x, m.y - s.y) - hyp(n.x - s.x, n.y - s.y))[0], q = e ? Math.atan2(e.y - s.y, e.x - s.x) : Math.atan2(b, a); s.vx = Math.cos(q) * 2.8; s.vy = Math.sin(q) * 2.8; s.t = 90; sfx('counter'); }
  reach((x, y) => inC(x, y, -2));
}
function reach(f) { G.g.forEach((c, i) => { if ((c === 'k' || c === 'o' || c === 'q') && f(i % 10 * 16 + 8, (i / 10 | 0) * 16 + 8)) c === 'q' ? crystal() : cut(i); }); }
function hookTick() {
  const h = G.hook, p = G.p, end = () => { G.hook = null; };
  if (h.fly) {
    const d = hyp(h.tx - p.x, h.ty - p.y); if (d < 4) { p.x = h.tx; p.y = h.ty; p.inv = Math.max(p.inv, 15); end(); } else { p.x += (h.tx - p.x) / d * 4; p.y += (h.ty - p.y) / d * 4; p.inv = Math.max(p.inv, 5); } return;
  }
  if (h.back) { const d = hyp(h.x - p.x, h.y - p.y); if (d < 7) end(); else { h.x -= (h.x - p.x) / d * 6; h.y -= (h.y - p.y) / d * 6; } return; }
  for (let s = 0; s < 2; s++) {
    h.x += h.d[0] * 2.5; h.y += h.d[1] * 2.5; h.n += 2.5;
    const sx = h.d[1] ? [0, -5, 5] : [0], sy = h.d[0] ? [0, -5, 5] : [0];
    for (const a of sx) for (const b of sy) {
      const X = h.x + a, Y = h.y + b, c = at(X, Y);
      if (c === 'P') { const i = X / 16 | 0, j = Y / 16 | 0; if (!floorAt((i - h.d[0]) * 16 + 8, (j - h.d[1]) * 16 + 8)) { sfx('clang'); h.back = 1; return; } h.fly = 1; h.x = i * 16 + 8; h.y = j * 16 + 8; h.tx = (i - h.d[0]) * 16 + 8; h.ty = (j - h.d[1]) * 16 + 8 - FY; sfx('hit'); return; }
      if (c === 'q') { crystal(); h.back = 1; return; }
    }
    const c = at(h.x, h.y); if (c === 'k' || c === 'o') cut((h.y / 16 | 0) * 10 + (h.x / 16 | 0));
    const e = G.ents.find(e => !e.burrow && hyp(e.x - h.x, e.y - h.y) < 11 + (e.big ? 5 : 0)); if (e) { hurt(e, ARMS.chain.dmg * pow() * (h.full ? 2 : h.weak ? .4 : 1), { arm: 'chain', full: h.full, weak: h.weak }, p.x, p.y); h.back = 1; return; }
    if (c === '' || (SOLID.has(c) && !FLY.has(c)) || h.n > 96) { h.back = 1; return; }
  }
}
