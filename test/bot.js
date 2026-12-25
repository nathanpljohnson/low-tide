const vm = require('vm'), fs = require('fs'), src = __dirname + '/../src/';
const ALL = process.argv[4] === 'all', ACT = +process.argv[4] || 1, files = ['engine', 'world', 'act2', 'act3', 'act4', 'tides', 'bottles', 'giant'].filter(f => fs.existsSync(src + f + '.js'));
vm.runInThisContext('var sfx=()=>{};' + files.map(f => fs.readFileSync(src + f + '.js', 'utf8')).join('\n') + ';var X={get S(){return S},set S(v){S=v},get G(){return G}};');
const N = +process.argv[2] || 20, skill = process.argv[3] || 'ok', V2 = { n: [0, -1], e: [1, 0], s: [0, 1], w: [-1, 0] };
let bad = 0;
for (const [a, m] of Object.entries(MAPS)) for (const [k, s] of Object.entries(m)) {
  if (s.g.length !== 80) { bad++; console.log('size', a, k); } const [x, y] = k.split(',').map(Number);
  for (const [d, i, dx, dy] of [['e', 39, 1, 0], ['s', 74, 0, 1], ['w', 30, -1, 0], ['n', 4, 0, -1]]) { const open = !'#EF'.includes(s.g[i]), n = m[(x + dx) + ',' + (y + dy)], j = { e: 30, s: 4, w: 39, n: 74 }[d]; if (open && s.g[i] !== '~' && (!n || n.g[j] === '#')) { bad++; console.log('edge', a, k, d); } }
  for (const [k2] of s.foes || []) if (!FOE[k2]) { bad++; console.log('foe', a, k, k2); }
  for (const [c, d] of Object.entries(s.doors || {})) { const t = MAPS[d[0]] && MAPS[d[0]][d[1] + ',' + d[2]]; if (!t) { bad++; console.log('door', a, k, c); } else if (SOLID.has(t.g[d[4] * 10 + d[3]])) { bad++; console.log('door lands in solid', a, k, c); } }
  for (const c of s.g) { if (/\d/.test(c) && !(s.npc && s.npc[c])) { bad++; console.log('npc', a, k, c); } if (/[EFG]/.test(c) && !(s.doors && s.doors[c])) { bad++; console.log('no door', a, k, c); } }
  for (const f of [s.enter, s.intro, ...Object.values(s.look || {}), ...Object.values(s.npc || {}).map(n => n.talk).filter(Boolean)]) if (f && !EV[f]) { bad++; console.log('no EV', a, k, f); }
  if (s.chest && !ITEM[s.chest]) { bad++; console.log('item', a, k, s.chest); }
  if (s.boss && !BOSS[s.boss[0]] && !FOE[s.boss[0]]) { bad++; console.log('boss', a, k); }
  if (s.g.includes('C') && !s.chest) { bad++; console.log('chest', a, k); }
}
let log = {}, inside = {}, frames;
function step(i = {}) { if (i && fighting) { const p = X.G.p; i = { ...i, x: (p.x < 14 && i.x < 0) || (p.x > 146 && i.x > 0) ? 0 : i.x, y: (p.y < 12 && i.y < 0) || (p.y > 112 && i.y > 0) ? 0 : i.y }; }
  if (X.G.dlg) { if (X.G.dlg.i >= X.G.dlg.lines.length - 1 && X.G.dlg.choices) choose(X.G.dlg.choices[0][0] === 'Stay here' ? 0 : X.G.dlg.choices.length - 1 && Math.random() < .5 ? 1 : 0); else advance(); return; }
  if (X.G.level) return pick([0, 1, 3, 0, 2, 1][X.S.lvl % 6]);
  if (X.G.over) { const K = X.S.area + X.S.x + ',' + X.S.y; log[K] = (log[K] || 0) + 1; if (log[K] > 25 * N) throw Error('too many deaths ' + K); return retry(); }
  if (i.A) pressA(); if (i.B) pressB(); if (skill === 'ok' && X.S.hp <= X.S.max / 2 && X.S.spells.includes('mend') && X.S.mp >= 3 && !X.G.p.atk && !X.G.hook) { X.S.spell = 'mend'; pressB(); } tick(i); if (X.S.hp <= (skill === 'ok' ? Math.max(2, X.S.max / 3) : 2)) eat();
  if (!X.G.hook && !X.G.dlg && !X.G.fade && !X.G.slide && at(X.G.p.x, X.G.p.y + 3) !== '' && SOLID.has(at(X.G.p.x, X.G.p.y + 3))) { inside[key()] = (inside[key()] || 0) + 1; }
  if (++frames > 60 * 60 * 60) throw Error('timeout ' + key() + ' ' + cur + JSON.stringify([X.G.p, X.G.ents, X.G.hook, X.S.arm, X.G.will, target() && target()[0]]));
}
let cur = '', hist = [], drift = 0, hooked = {};
function bfs(goal, cutk) {
  const { G } = X, s = ((G.p.y + 3) / 16 | 0) * 10 + (G.p.x / 16 | 0), q = [s], prev = { [s]: -1 };
  while (q.length) { const c = q.shift(); if (goal(c)) { const path = []; let k = c; while (k !== -1) { path.unshift(k); k = prev[k]; } return path; } for (const [dx, dy] of Object.values(V2)) { const x = c % 10 + dx, y = (c / 10 | 0) + dy, n = y * 10 + x; if (x < 0 || y < 0 || x > 9 || y > 7 || n in prev) continue; const t = G.g[n], w = !SOLID.has(t) || (cutk && 'ko'.includes(t)); if (!w || G.npcs.some(o => Math.abs(o.x - x * 16 - 8) < 9 && Math.abs(o.y - y * 16 - 8) < 9)) continue; prev[n] = c; q.push(n); } }
}
function toward(n) {
  const { G } = X, p = G.p, tx = n % 10 * 16 + 8, ty = (n / 10 | 0) * 16 + 8 - 3, dx = tx - p.x, dy = ty - p.y;
  const i = Math.abs(dx) > Math.abs(dy) ? { x: Math.sign(dx) } : { y: Math.sign(dy) };
  if ('ko'.includes(G.g[n]) && !p.atk) { step(i); step({ A: X.G.p.atk ? 0 : 1 }); } else step(i);
}
let fighting = false, whiffs = 0, foeHp = 0;
function fight() { const h = X.G.ents.reduce((t, e) => t + e.hp, 0); if (whiffs < 3000) whiffs = h < foeHp ? 0 : whiffs + 1; foeHp = h; fighting = true; try { return brawl(); } finally { fighting = false; } }
function brawl() {
  const { G, S } = X; if (!G.ents.length || G.dlg || G.over || G.level) return step(); const p = G.p;
  if (!G.m.lock && (p.x < 14 || p.x > 146 || p.y < 14 || p.y > 108)) return step({ x: Math.sign(80 - p.x) * +(p.x < 14 || p.x > 146), y: Math.sign(64 - p.y) * +(p.y < 14 || p.y > 108) });
  const e = [...G.ents].sort((a, b) => Math.hypot(a.x - p.x, a.y - p.y) - Math.hypot(b.x - p.x, b.y - p.y)).find(e => !e.burrow) || G.ents[0];
  const dx = e.x - p.x, dy = e.y - p.y, d = Math.hypot(dx, dy), tel = G.ents.find(o => o.tell > 0 && Math.hypot(o.x - p.x, o.y - p.y) < 60);
  if (skill === 'mash' || whiffs >= 3000) { if (d > 17) { const path = bfs(c => c === ((e.y / 16 | 0) * 10 + (e.x / 16 | 0)), 1); return path && path.length > 2 ? toward(path[1]) : step({ x: dx / d, y: dy / d, A: 0 }); } return step({ x: Math.abs(dx) > Math.abs(dy) ? Math.sign(dx) : 0, y: Math.abs(dy) >= Math.abs(dx) ? Math.sign(dy) : 0, A: 1 }); }
  const face = { x: Math.abs(dx) > Math.abs(dy) ? Math.sign(dx) : 0, y: Math.abs(dy) >= Math.abs(dx) ? Math.sign(dy) : 0 };
  const shot = G.shots.find(s => !s.mine && Math.hypot(s.x - p.x, s.y - p.y) < 24); if (shot && !p.atk) { const a = shot.x - p.x, b = shot.y - p.y; step(Math.abs(a) > Math.abs(b) ? { x: Math.sign(a) } : { y: Math.sign(b) }); return step({ A: 1 }); }
  if (e.lit || (e.warn && d < 26) || (e.burrow && d < 26) || ((e.act > 0) && !'d'.includes(e.k) && d < 46)) { const s = e.k === 'b' || e.k === 'X' ? (e.dir[0] ? { y: dy > 0 ? -1 : 1 } : { x: dx > 0 ? -1 : 1 }) : { x: -dx / d, y: -dy / d }; return step(s); }
  if (tel && tel !== e) return step({ x: -(tel.x - p.x) / 30, y: -(tel.y - p.y) / 30 });
  if (d < 24 + (e.k === 'X' ? 6 : 0)) { if (p.atk || p.tl) return step(); step(face); const open = e.stun || e.rec || e.tell > 0 || 'acdjY'.includes(e.k) || G.will >= 1; return open && Math.random() < .5 ? step({ A: 1 }) : step(e.k === 'Z' || e.k === 'g' ? {} : { x: -face.y * .8, y: face.x * .8 }); }
  if (G.will < 1 && !e.stun && !'cdY'.includes(e.k)) return step();
  if ((e.k === 'Y' || e.k === 'c') && e.burrow) return step();
  const path = bfs(c => c === ((e.y / 16 | 0) * 10 + (e.x / 16 | 0)), 1); if (path && path.length > 2) toward(path[1]); else step({ x: dx / d, y: dy / d });
}
function strayed(K0) { const a = K0.replace(/[^a-z]/g, ''), r = K0.slice(a.length), [x, y] = r.split(',').map(Number); return X.S.area === a && !MAPS[a][r].boss && Math.abs(X.S.x - x) + Math.abs(X.S.y - y) === 1; }
function run(st) { whiffs = 0;
  const [k, a, b] = st; if (k === 'hook') hooked[key()] = st; cur = st.join(' '); hist.push(cur + '@' + key()); let K0 = key(), n = 0;
  const settle = () => { while (X.G.dlg || X.G.level || X.G.over || X.G.slide || X.G.fade || X.G.lvlwait) step(); };
  const lim = () => { if (++n > 40000) { const { G } = X; throw Error('stuck: ' + cur + ' at ' + key() + ' p' + [G.p.x | 0, G.p.y | 0] + ' ents ' + JSON.stringify(G.ents) + JSON.stringify(G.p) + G.stop + ' ' + X.S.hp + '\n' + G.g.join('').match(/.{10}/g).join('\n')); } };
  settle(); K0 = key();
  const back = () => { const [a0, c0] = K0.match(/([a-z]+)(.*)/).slice(1), [x0, y0] = c0.split(',').map(Number); if (X.S.area !== a0) { warp(a0, x0, y0, 4, 4); drift++; return settle(); } const dx = x0 - X.S.x, dy = y0 - X.S.y; const d = dx > 0 ? 'e' : dx < 0 ? 'w' : dy > 0 ? 's' : 'n'; let g = 0; const at0 = key(); while (key() === at0 && g++ < 9000) { settle(); const path = bfs(c => ({ n: [4, 5], s: [74, 75], w: [30, 40], e: [39, 49] }[d]).includes(c), 1); if (path && path.length > 1) toward(path[1]); else if (!path && g > 2000 && hooked[at0]) { g = 0; run(hooked[at0]); } else step({ x: V2[d][0], y: V2[d][1] }); } settle(); };
  if (k === 'clear') { while (X.G.ents.length || X.G.wave || strayed(K0)) { lim(); if (key() === K0) fight(); if (key() !== K0) back(); } settle(); return; }
  if (k === 'exit') { const cells = { n: [4, 5], s: [74, 75], w: [30, 40], e: [39, 49] }[a], [dx, dy] = V2[a]; while (key() === K0) { lim(); settle(); if (key() !== K0) break; const { G } = X; const near = G.ents.find(e => !e.burrow && Math.hypot(e.x - G.p.x, e.y - G.p.y) < 40); if (near && X.S.arm && n < 20000) { fight(); continue; } const path = bfs(c => cells.includes(c), X.S.arm); if (!path) { if (n > 3000 && hooked[K0]) { n = 0; run(hooked[K0]); continue; } step(); continue; } if (path.length > 1) toward(path[1]); else step({ x: dx, y: dy }); }
    settle(); if (X.S.area === 'low' && K0.startsWith('bed')) return; const [x0, y0] = K0.replace(/[a-z]+/, '').split(',').map(Number); if (!K0.startsWith(X.S.area) || (X.S.x !== x0 + dx || X.S.y !== y0 + dy)) { back(); return run(st); } return; }
  const adj = ch => { const { G } = X; const t = /\d/.test(ch) ? null : G.g.map((c, i) => c === ch ? i : -1).filter(i => i >= 0), np = /\d/.test(ch) ? [((G.npcs[b || 0].y / 16 | 0) * 10 + (G.npcs[b || 0].x / 16 | 0))] : t; return np; };
  if (k === 'until') { while (key() !== a) { lim(); settle(); if (key() === a) break; const { G } = X, near = G.ents.find(e => !e.burrow && Math.hypot(e.x - G.p.x, e.y - G.p.y) < 40); if (near) fight(); else { const path = bfs(c => c === 54, 1); path && path.length > 1 ? toward(path[1]) : step(); } } return settle(); }
  if (k === 'arm') { if (!has(a)) throw Error('no arm ' + a); X.S.arm = a; return; }
  if (k === 'spell') { if (!knows(a)) throw Error('no spell ' + a); X.S.spell = a; return; }
  if (k === 'expect') { if (key() !== a) throw Error('expected ' + a + ' at ' + key()); return; }
  if (k === 'flag') { if (!X.S.flags[a]) throw Error('flag ' + a + ' not set'); return; }
  if (k === 'use' || k === 'door') {
    const f0 = JSON.stringify([X.S.open, X.S.flags, X.S.keys, X.S.hp]); let done = false;
    while (!done) {
      lim(); settle(); if (key() !== K0) { if (k === 'door' && !(K0.startsWith(X.S.area) && Math.abs(X.S.x - K0.replace(/[a-z]+/, '').split(',')[0]) < 2)) return; if (k !== 'use' || 'CD'.includes(a)) { back(); continue; } if (!K0.startsWith(X.S.area) && !'12'.includes(a)) { back(); continue; } return; } const T = adj(a); if (!T.length) return; const near = X.G.ents.find(e => !e.burrow && Math.hypot(e.x - X.G.p.x, e.y - X.G.p.y) < 40); if (near) { fight(); continue; }
      const nb = {}; for (const t of T) for (const [d, [dx, dy]] of Object.entries(V2)) { const x = t % 10 - dx, y = (t / 10 | 0) - dy; if (x >= 0 && y >= 0 && x < 10 && y < 8) nb[y * 10 + x] = d; }
      const path = bfs(c => c in nb, X.S.arm); if (!path) throw Error('no path ' + cur + ' ' + key() + '\n' + X.G.g.join('').match(/.{10}/g).join('\n')); if (path.length > 1) { toward(path[1]); continue; }
      const c = path[0], tx = c % 10 * 16 + 8, ty = (c / 10 | 0) * 16 + 5, p = X.G.p; if (Math.hypot(tx - p.x, ty - p.y) > 3) { step(Math.abs(tx - p.x) > Math.abs(ty - p.y) ? { x: Math.sign(tx - p.x) * .7 } : { y: Math.sign(ty - p.y) * .7 }); if (X.G.t % 7) continue; }
      const [dx, dy] = V2[nb[c]]; if (k === 'door') { step({ x: dx, y: dy }); continue; }
      step({ x: dx, y: dy });
      if (target()) { const n0 = X.G.g.filter(q => q === a).length; pressA(); settle(); done = !'CKARQDIB'.includes(a) || X.G.g.filter(q => q === a).length < n0 || key() !== K0; if (!done) while (X.G.ents.length) { lim(); fight(); } }
    } return settle();
  }
  if (k === 'hook' || k === 'push') {
    const [tx, ty] = [a * 16 + 8, b * 16 + 5], d = V2[st[3]], times = k === 'push' ? +st[4] || 1 : 1; let ok = 0;
    while (ok < times) {
      lim(); settle(); if (X.G.p.y < ty - 24 && st[3] === 'n' && k === 'hook' && !bfs(c => c === (b * 10 + a), 1)) return; const p = X.G.p, near = X.G.ents.find(e => !e.burrow && !e.asleep && Math.hypot(e.x - p.x, e.y - p.y) < 34); if (near) { fight(); continue; }
      const gx = tx + (k === 'push' ? d[0] * 16 * ok : 0), gy = ty + (k === 'push' ? d[1] * 16 * ok : 0), gc = ((gy + 3) / 16 | 0) * 10 + (gx / 16 | 0), path = bfs(c => c === gc, 1); if (!path) throw Error('no path ' + cur + ' at ' + key());
      if (path.length > 1) { toward(path[1]); continue; } if (Math.hypot(gx - p.x, gy - p.y) > 2) { step(Math.abs(gx - p.x) > Math.abs(gy - p.y) ? { x: Math.sign(gx - p.x) * .6 } : { y: Math.sign(gy - p.y) * .6 }); if (X.G.t % 9) continue; }
      if (k === 'push') { const c0 = X.G.g.join(''); for (let i = 0; i < 40 && X.G.g.join('') === c0; i++) step({ x: d[0], y: d[1] }); if (X.G.g.join('') !== c0) ok++; continue; }
      step({ x: d[0], y: d[1] }); const q = [X.G.p.x, X.G.p.y]; if (st[4]) X.S.arm = 'chain'; step({ A: 1 }); for (let i = 0; i < 80; i++) step(); if (Math.hypot(X.G.p.x - q[0], X.G.p.y - q[1]) > 24 || (st[4] && X.G.sw)) ok = 1;
    } return;
  }
}
const route = n => fs.readFileSync(__dirname + '/routes/act' + n + '.txt', 'utf8').split(/[;\n]/).map(s => s.trim()).filter(s => s && s[0] !== '/').map(s => s.split(' ')), PLAN = ALL ? Object.keys(ACTS).map(Number) : [ACT];
const res = [], t0 = Date.now();
for (let g = 0; g < N; g++) {
  newGame(); if (ACT > 1) { ACTS[ACT].test(); S.act = ACT; ACTS[ACT].begin(); } frames = 0; hist = [];
  try { for (const n of PLAN) { if (n > 1 && ALL) { if (!X.G.end) throw Error('act ' + (n - 1) + ' did not end'); X.G.end = 0; X.S.act = n; X.S.flags.travel = 1; X.S = JSON.parse(JSON.stringify(X.S)); ACTS[n].begin(); } for (const st of route(n)) { if (st[0] === 'use' && st[1] === 'C' && key() === 'pit0,1') continue; if (st[0] === 'fall') { while (key() !== 'flats0,0') { step({ x: 1 }); } continue; } run(st.map((v, i) => i && /^\d$/.test(v) && (st[0] === 'hook' || st[0] === 'push' || i === 2) ? +v : v)); } } if (!X.G.end) throw Error('act did not end'); res.push({ min: +(frames / 3600).toFixed(1), falls: X.S.falls, lvl: X.S.lvl + 1, xp: X.S.xp, max: X.S.max / 2, shells: X.S.shells, bread: X.S.bread }); } catch (e) { bad++; console.log('act', X.S.act, 'mate', X.S.mate, 'hp', X.S.max, 'arms', X.S.arms.join()); console.log(hist.slice(-9).join(' | ')); console.log('GAME', g, String(e.message).slice(0, 700), e instanceof TypeError ? e.stack.slice(0, 300) : ''); if (bad > 3) break; }
}
const avg = k => (res.reduce((s, r) => s + r[k], 0) / res.length).toFixed(1);
console.log('act', ALL ? 'all' : ACT, skill, 'finished', res.length + '/' + N, 'avg active min', avg('min'), 'falls', avg('falls'), 'lvl', avg('lvl'), 'xp', avg('xp'), 'hearts', avg('max'), 'shells', avg('shells'), 'bot wandered out a door', drift, 'deaths by room', JSON.stringify(log), 'frames inside something solid', JSON.stringify(inside), (Date.now() - t0) / 1000 + 's'); process.exit(bad ? 1 : 0);
