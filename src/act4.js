Object.assign(AREA, {
  deep: { name: 'the flooded Drain', tune: 'drain', tier: 3, hard: 2, dark: .34, theme: { f: '#5f868c', f2: '#51757c', w: '#d0925e', w2: '#75482f', w3: '#4a2d26', v: '#08161e', style: 'stone' } },
  bed: { name: 'the standing sea', tune: 'deep', tier: 3, hard: 2, theme: { f: '#dccfa6', f2: '#c6b78c', w: '#a4ece2', w2: '#2f8aa8', w3: '#1d5a84', v: '#0c2a4a', style: 'sand' } },
  heart: { name: 'the last stair', tune: 'deep', tier: 3, hard: 2, dark: .42, theme: { f: '#4a568c', f2: '#414c7e', w: '#f2cc80', w2: '#8c5a50', w3: '#5a3a48', v: '#0e0a20', style: 'stone' } },
  shore: { name: 'the wall at Sarrow', tune: 'title', theme: { f: '#eccaa4', f2: '#dab48e', w: '#fff2d6', w2: '#b8788a', w3: '#8a5474', v: '#f0a890', style: 'stone' } },
  keep: { name: 'the lamp room', tune: 'sad', dark: .3, theme: { f: '#a07a54', f2: '#8e6a48', w: '#e0c48c', w2: '#6e4a3a', w3: '#4c322c', v: '#14101c', style: 'wood' } },
  night: { name: 'the wall at Sarrow', tune: 'sad', dark: .3, theme: { f: '#5a6890', f2: '#4e5b80', w: '#9aa8cc', w2: '#363f68', w3: '#262c4c', v: '#0a0e20', style: 'stone' } }
});

const a4n = () => ['a4_p1', 'a4_p2', 'a4_p3'].filter(FL).length;
const a4ships = () => [1, 2, 3].filter(i => FL('a3_ship' + i));
const a4boat = i => ['The Patient Goose', 'The Second Helping', 'The Honest Mistake'][i - 1];
const a4mine = () => 'deep bed low heart shore keep night'.split(' ').includes(S.area);
const a4put = (s, x, y, talk) => G.npcs.push({ s, x: x * 16 + 8, y: y * 16 + 8, talk });
const a4set = (c, ...at) => { for (const i of at) G.g[i] = c; G.dirty = 1; };

function a4art() {
  if (typeof SP === 'undefined' || SP.a4chair) return;
  const draw = (k, w, h, f) => { const c = cv(w, h), x = c.getContext('2d'); f((a, b, m, n, q) => { x.fillStyle = q; x.fillRect(a, b, m, n); }, x); SP[k] = c; };
  const K = PAL.k, N = PAL.n, D = PAL.N;
  draw('a4chair', 16, 18, R => { R(2, 0, 12, 18, K); R(3, 1, 10, 9, N); R(5, 3, 2, 6, D); R(9, 3, 2, 6, D); R(3, 10, 10, 3, '#b07a50'); R(5, 13, 6, 5, '#3a2c3c'); R(3, 13, 2, 4, N); R(11, 13, 2, 4, N); });
  draw('a4gull', 16, 14, R => { R(1, 2, 5, 3, K); R(10, 2, 5, 3, K); R(2, 3, 5, 2, PAL.m); R(9, 3, 5, 2, PAL.m); R(5, 4, 6, 8, K); R(6, 3, 4, 8, PAL.w); R(6, 7, 1, 1, K); R(9, 7, 1, 1, K); R(7, 9, 2, 4, PAL.o); });
  draw('a4wave', 20, 22, R => { R(4, 6, 12, 16, '#267a86'); R(5, 5, 10, 16, PAL.t); R(3, 18, 14, 4, PAL.w); R(6, 4, 8, 2, PAL.w); R(7, 9, 2, 2, K); R(12, 9, 2, 2, K); R(8, 13, 5, 1, K); R(16, 2, 3, 8, PAL.t); R(16, 0, 3, 3, PAL.w); R(5, 20, 3, 2, PAL.t); R(12, 20, 3, 2, PAL.t); });
  const ship = (k, hull, flag) => draw(k, 44, 40, R => {
    R(20, 2, 2, 26, D); R(9, 6, 1, 18, K); R(33, 6, 1, 18, K); R(10, 6, 10, 17, K); R(23, 6, 10, 17, K); R(11, 7, 8, 15, PAL.w); R(24, 7, 8, 15, PAL.w); R(11, 14, 8, 4, flag); R(24, 10, 4, 5, '#d8c8a0'); R(15, 0, 6, 4, flag);
    R(1, 25, 42, 5, K); R(2, 26, 40, 3, '#e8c088'); R(3, 29, 38, 5, K); R(4, 29, 36, 4, hull); R(6, 33, 32, 3, hull); for (const a of [9, 16, 23, 30]) R(a, 30, 3, 2, PAL.y); R(0, 35, 44, 2, PAL.w); R(4, 37, 10, 1, '#4f93b8'); R(26, 37, 12, 1, '#4f93b8');
  });
  ship('a4ship1', '#8e4a3a', PAL.r); ship('a4ship2', '#3f7a70', PAL.y); ship('a4ship3', '#5a4a88', PAL.t); ship('a4ship', '#7a5238', PAL.b);
  draw('a4row', 26, 18, R => { R(8, 1, 6, 6, '#3a2c3c'); R(9, 4, 4, 3, PAL.s); R(8, 7, 6, 4, PAL.g); R(16, 3, 5, 4, '#e0b050'); R(16, 6, 5, 5, PAL.c); R(1, 10, 24, 5, K); R(2, 11, 22, 3, N); R(0, 15, 26, 2, PAL.w); R(5, 8, 2, 8, '#d8b080'); });
  draw('a4mast', 20, 24, R => { R(9, 1, 2, 20, D); R(4, 6, 12, 1, D); R(11, 2, 6, 4, PAL.r); R(4, 20, 12, 2, PAL.w); R(1, 22, 8, 1, '#4f93b8'); });
  draw('a4mum', 34, 28, (R, x) => { x.drawImage(sprite(HALF.bigcrab, 1, { o: '#7ac0d8', O: '#3f7c98', y: '#d9443f' }), 1, 6); R(11, 0, 5, 6, PAL.r); R(18, 0, 5, 6, PAL.r); R(15, 2, 4, 4, '#8e2535'); });
  draw('a4shroom', 14, 16, R => { R(2, 9, 10, 7, K); R(3, 10, 8, 5, '#b56a42'); R(5, 5, 4, 5, PAL.w); R(1, 1, 12, 5, K); R(2, 1, 10, 4, PAL.p); R(4, 2, 2, 1, PAL.w); R(8, 3, 2, 1, PAL.w); });
  people('a4juna', { h: '#c9b8a0', c: '#3f8f8a', d: '#235b62' });
  people('a4girl', { h: '#2a2230', c: '#e0a848', d: '#a86c2c', s: '#b87c54' });
  people('a4grey', { h: '#d8d4dc', c: '#a8504a', d: '#6c3034' });
  const hat = {}; for (const d of 'nesw') hat[d] = SP.orla[d].map(c => { const o = cv(16, 16), x = o.getContext('2d'); x.drawImage(c, 0, 0); for (const [a, b, m, n, q] of [[0, 3, 16, 3, K], [4, 0, 8, 4, K], [5, 1, 6, 3, '#b03038'], [5, 3, 6, 1, PAL.y], [1, 4, 14, 1, '#8e2535'], [11, 0, 2, 3, PAL.w]]) { x.fillStyle = q; x.fillRect(a, b, m, n); } return o; });
  SP.a4orla = hat;
  const young = SP.hero; Object.defineProperty(SP, 'hero', { configurable: true, get: () => S && S.area === 'keep' && S.x === 2 ? SP.a4grey : young });
}

scr('deep', 0, 1, { e: '.' }, ['..p..p..', 'W.......', 'W..1....', 'W.......', 'W.p..f..', 'WWW..WWW'], { enter: 'a4_lift', name: 'Toll\'s lift', npc: { 1: { s: 'toll', if: () => !FL('a4_plumb'), talk: 'a4_toll0' } } });
scr('deep', 1, 1, { w: '.', n: '.', e: '.', s: 'S' }, ['HH....HH', 'HH.1..HH', '........', '..2...3.', 'WW.s..WW', 'WWW..WWW'], { enter: 'a4_plumb', gate: 'a4_out', name: 'Plumb', tune: 'plumb', dark: .16, sign: ['PLUMB. Founded forty years ago, by people looking for the water.', 'Underneath, in fresh chalk: FOUND IT.'], npc: { 1: { s: 'plumb3', talk: 'a4_mayor', if: () => !FL('a4_out') }, 2: { s: 'toll', talk: 'a4_toll', if: () => !FL('a4_out') }, 3: { s: 'plumb2', talk: 'a4_shop', if: () => !FL('a4_out') } } });
scr('deep', 1, 0, { s: '.', w: 'Q', e: '.' }, ['#..P..1#', '#......#', '.~~~~~~.', '........', '..P.....', '........'], { enter: 'a4_loft', foes: [['ray', 7, 5], ['diver', 2, 6]], npc: { 1: { s: 'plumb1', talk: 'a4_choir', if: () => !FL('a4_p1') } } });
scr('deep', 0, 0, { e: 'Q' }, ['p..tt..p', '........', '.C......', '....s...', '.W....W.', 'WWW..WWW'], { chest: 'heart', sign: ['Scratched low on the wall, by somebody sitting down:', '"Day two. Passed a village. Had tea. They were so kind I nearly didn\'t go on." There\'s a little fish.'] });
scr('deep', 2, 0, { s: '.', w: '.' }, ['o...I1.t', '..o.I..t', '....####', '........', 'o......o', 'oo....oo'], { enter: 'a4_school', foes: [['urn', 3, 1], ['urn', 7, 5], ['slug', 6, 4]], npc: { 1: { s: 'plumb3', talk: 'a4_teacher', if: () => !FL('a4_p3') } } });
scr('deep', 2, 1, { w: '.', n: '.' }, ['p......p', '........', '..WWWWWW', '..Wk1..W', '..W...kW', '..WWWWWW'], { enter: 'a4_cellar', foes: [['j', 2, 5], ['j', 7, 2], ['ray', 2, 2]], npc: { 1: { s: 'plumb2', talk: 'a4_shroom', if: () => !FL('a4_p2') } } });
scr('deep', 1, 2, { n: '.', s: 'K' }, ['n......n', '..n..n..', '..V..V..', '.V....V.', '..n..n..', 'n......n'], { enter: 'a4_sluice', foes: [['diver', 2, 5], ['diver', 7, 5], ['moth', 4, 5]] });
scr('deep', 1, 3, { n: 'K', s: 'S' }, ['W......W', 'p......p', '.X.zz.X.', '........', 'p......p', 'W......W'], { enter: 'a4_plates', foes: [['a', 3, 5], ['a', 6, 5], ['wisp', 5, 6]] });
scr('deep', 1, 4, { n: '.', s: 'E' }, ['W..p.p.W', '........', '.f......', '........', 'W......W', 'WW....WW'], { enter: 'a4_edge', name: 'the bottom of the Drain', doors: { E: ['bed', 0, 0, 4, 1] } });

scr('bed', 0, 0, { n: 'E', e: 'A' }, ['........', '..r.....', '........', '.....1..', 'WW..r...', 'WWWWWWWW'], { enter: 'a4_shorein', doors: { E: ['deep', 1, 4, 4, 6] }, npc: { 1: { s: 'a4gull', talk: 'a4_gull' } } });
scr('bed', 1, 0, { w: 'A', e: '.', s: 'Q' }, ['..p..p..', '........', '........', '........', '..p..p..', 'r......r'], { enter: 'a4_statues', foes: [['statue', 3, 2], ['statue', 6, 2], ['wisp', 7, 5]] });
scr('bed', 1, 1, { n: 'Q' }, ['W......W', 'WW....WW', 'WWW..WWW', 'WW.C..WW', 'W....s.W', 'WWWWWWWW'], { chest: 'coat', sign: ['A coat peg, and a note pinned under it:', '"Spare. It gets cold when you\'re winning an argument with the sea. I. M."'] });
scr('bed', 2, 0, { w: '.', s: 'S' }, ['B.......', '.....WWW', '.....W.B', '.....WWW', '........', 'B.......'], { enter: 'a4_braziers', foes: [['hermit', 4, 5], ['slug', 7, 5]] });
scr('bed', 2, 1, { n: '.', e: 'S' }, ['........', '.~~~~~~.', '.~~q~~~.', '.~~~~~~.', '........', 'r......r'], { enter: 'a4_crystal', foes: [['ray', 7, 6], ['diver', 2, 5], ['moth', 5, 5]] });
scr('bed', 3, 1, { w: '.', s: '.' }, ['#C#..T..', '#Q#.....', '........', '........', '..T...T.', '........'], { enter: 'a4_many', chest: 'heart', foes: [['a', 6, 3], ['a', 7, 4], ['a', 7, 2], ['slug', 5, 5], ['hermit', 8, 5]] });
scr('bed', 3, 2, { n: '.', w: '.' }, ['r......r', '.....xx.', '......x.', '..f.....', '........', 'WW....WW'], { enter: 'a4_empties', look: { x: 'a4_crates' }, name: 'the empty crates' });
scr('bed', 2, 2, { e: '.', s: 'F' }, ['r......r', '........', '........', '........', '........', 'r......r'], { lock: 1, enter: 'a4_fishroom', boss: ['a4_stayed', 'a4_stayed'], intro: 'a4_fish', doors: { F: ['heart', 0, 0, 4, 1, 'a4_stayed', 'It is lying across the way out.'] } });

scr('heart', 0, 0, { n: 'E', e: 'S' }, ['tt...puu', '........', '...1....', '........', '........', '..l..f..'], { enter: 'a4_home', gate: 'a4_ines', tune: 'sad', dark: .18, name: 'Ines\'s house', theme: { f: '#a87c54', f2: '#946a46', w: '#f0d49a', w2: '#74503c', w3: '#50342c', v: '#17131f', style: 'wood' }, look: { p: 'a4_marks', l: 'a4_small', u: 'a4_bed', t: 'a4_shelf' }, doors: { E: ['bed', 2, 2, 4, 6] }, npc: { 1: { s: 'ines', talk: 'a4_inestalk', if: () => !FL('a4_ines') } } });
scr('heart', 1, 0, { w: '.', e: 'S' }, ['..n..n..', '........', '...WW...', '...WW...', '........', '..n..n..'], { enter: 'a4_stair', foes: [['wisp', 7, 1], ['diver', 7, 6], ['slug', 6, 2], ['j', 2, 5], ['statue', 7, 3]] });
scr('heart', 2, 0, { w: '.', e: '.' }, ['WW....WW', 'W......W', '........', '........', 'W..f...W', 'WW....WW'], { enter: 'a4_quiet', name: 'the last stair', tune: 'sad', lock: 1, boss: ['a4_echo', 'a4_echo'], intro: 'a4_echoin' });
scr('heart', 3, 0, { w: '.' }, ['W......W', '........', '........', '........', '........', 'W......W'], { lock: 1, enter: 'a4_glass', boss: ['a4_tide', 'a4_tide'], intro: 'a4_tidein', look: { y: 'a4_tables', h: 'a4_chair', l: 'a4_snuff' } });

scr('shore', 0, 0, { e: '.' }, ['HHH..HHH', 'HHHl.HHH', '..12.4.3', '........', 'WWWWWWWW', 'WWWWWWWW'], { enter: 'a4_shore1', look: { l: 'a4_porch' }, npc: { 1: { s: 'captainmerrow', talk: 'a4_s_merrow' }, 2: { s: 'ines', talk: 'a4_s_ines' }, 3: { s: 'guard', talk: 'a4_s_guard' }, 4: { s: 'kid', talk: 'a4_s_pim' } } });
scr('shore', 1, 0, { w: '.', e: '.' }, ['HH....HH', 'HH1.2.HH', '.4....3.', '........', 'WWWWWWWW', 'WWWWWWWW'], { enter: 'a4_shore2', npc: { 1: { s: 'plumb3', talk: 'a4_s_mayor' }, 2: { s: 'a4orla', talk: 'a4_s_orla' }, 3: { s: 'bram', talk: 'a4_s_bram' }, 4: { s: 'old', talk: 'a4_s_fisher' } } });
scr('shore', 2, 0, { w: '.' }, ['iiiiii.l', 'iiiii...', '......1.', '........', 'WWWWWWWW', 'WWWWWWWW'], { enter: 'a4_shore3', tune: 'end', look: { i: 'a4_s_stones', l: 'a4_again' }, npc: { 1: { s: 'juna', talk: 'a4_s_juna' } } });

scr('keep', 0, 0, { e: '.' }, ['tt.p..uu', '........', '....1...', '........', '......xx', 'l.....xx'], { enter: 'a4_keep1', look: { p: 'a4_k_marks', t: 'a4_k_letter', l: 'a4_k_lamp', x: 'a4_k_oil', u: 'a4_bed' }, npc: { 1: { s: 'juna', talk: 'a4_k_juna1' } } });
scr('keep', 1, 0, { w: '.', e: '.' }, ['tt.p..uu', '........', '...1....', '........', '.....xxx', 'l....xxx'], { enter: 'a4_keep2', look: { p: 'a4_k_marks', t: 'a4_k_letter', l: 'a4_k_lamp', x: 'a4_k_oil', u: 'a4_bed' }, npc: { 1: { s: 'a4juna', talk: 'a4_k_juna2' } } });
scr('keep', 2, 0, { w: '.' }, ['tt.p..uu', '........', '......1.', '........', '....xxxx', 'l...xxxx'], { enter: 'a4_keep3', look: { p: 'a4_k_marks', t: 'a4_k_book', l: 'a4_again', x: 'a4_k_oil', u: 'a4_bed' }, npc: { 1: { s: 'a4girl', talk: 'a4_k_girl' } } });

scr('night', 0, 0, { e: '.' }, ['HHH..HHH', 'HHHl.HHH', '...1..2.', '........', 'WWWWWWWW', 'WWWWWWWW'], { enter: 'a4_night1', look: { l: 'a4_n_porch' }, npc: { 1: { s: 'captainmerrow', talk: 'a4_n_merrow' }, 2: { s: 'guard', talk: 'a4_n_guard' } } });
scr('night', 1, 0, { w: '.', e: '.' }, ['HH....HH', 'HH1.2.HH', '.4....3.', '........', 'WWWWWWWW', 'WWWWWWWW'], { enter: 'a4_night2', npc: { 1: { s: 'plumb3', talk: 'a4_n_mayor' }, 2: { s: 'orla', talk: 'a4_n_orla' }, 3: { s: 'bram', talk: 'a4_n_bram' }, 4: { s: 'man', talk: 'a4_n_cook' } } });
scr('night', 2, 0, { w: '.' }, ['iiiiii.l', 'iiiii...', '......1.', '........', 'WWWWWWWW', 'WWWWWWWW'], { enter: 'a4_night3', dark: .12, tune: 'end', look: { i: 'a4_n_stones', l: 'a4_again' }, npc: { 1: { s: 'juna', talk: 'a4_n_juna' } } });

MATES.ines = { name: 'Ines', spr: 'ines', cd: 420, stun: 90, dmg: 0, ask: 'Fill my bottles', act() { S.mp = S.mmax; sfx('magic'); puff(G.p.x, G.p.y, '#58c8c0', 12); return 'Ines|Forty years of the stuff in these pockets. Hold still. There. Every bottle, right to the cork.'; } };

MOVE.a4_breath = {
  tell: 44, go(e) { e.act = 156; sfx('splash'); },
  run(e, m, sz, touch) {
    const p = G.p, dx = e.x - p.x, dy = e.y - p.y, d = hyp(dx, dy) || 1, pull = e.act > 78, v = pull ? .55 : -.75;
    if (d > sz + 10 || !pull) walk(p, dx / d * v, dy / d * v);
    if (e.act % 26 === 0) ring(e.x, e.y, pull ? 40 : 80, pull ? '#58c8c0' : '#f4efe0'); if (e.act === 78) sfx('splash'); touch(sz + 5, 1);
  }
};

BOSS.a4_stayed = {
  name: 'The One That Stayed', hp: 280, spr: 'angler', r: 13, speed: .4, fly: 1, weak: 'boil', tune: 'boss', at: [80, 44], xp: 14, halfEv: 'a4_fishhalf', end: 'a4_fishend',
  moves: [{ m: 'charge', v: 2.7, stun: 90, dmg: 3 }, { m: 'beam', dmg: 3 }, { m: 'shot', n: 3, all: 0, v: 1.2 }],
  half: [{ m: 'charge', v: 2.9, stun: 85, dmg: 3 }, { m: 'beam', both: 1, dmg: 3 }, { m: 'dive', dmg: 3 }, { m: 'shot', n: 9, all: 1, v: 1 }]
};
BOSS.a4_echo = { name: 'You', hp: 230, spr: 'echo', r: 8, ai: 'echo', hide: 1, glow: [.2, .5, .75], tune: 'boss', at: [80, 40], xp: 14, halfEv: 'a4_echohalf', end: 'a4_echoend', moves: [{ m: 'slash' }] };
BOSS.a4_tide = {
  name: 'The Tide', hp: 560, spr: 'tide', r: 16, get speed() { const e = G.ents && G.ents.find(e => e.id === 'a4_tide'); return e && e.half ? .4 : 0; }, fly: 1, imm: 'flood', tune: 'final', at: [80, 44], xp: .1, halfEv: 'a4_tidehalf', end: 'a4_tideend',
  moves: [{ m: 'wave', v: 1 }, { m: 'rain', n: 6, r: 13, dmg: 4 }, { m: 'ring', r: 44, dmg: 4, near: 60 }, { m: 'beam', dmg: 4 }],
  half: [{ m: 'charge', v: 2.8, stun: 100, dmg: 4 }, { m: 'a4_breath' }, { m: 'wave', v: 1.2 }, { m: 'rain', n: 7, r: 13, dmg: 4 }]
};

Object.assign(EV, {
  a4_lift() { a4art(); },
  a4_toll0() { say(['Toll|The water has reached my knees. I do not mind. They are mostly water already.', 'Toll|Plumb is through there, to the east. They are being very polite about it.']); },
  a4_plumb() {
    a4art(); const n = a4n(); if (FL('a4_out')) return a4set('W', 61, 62, 67, 68, 41, 48);
    if (n > 0) a4set('W', 61, 62, 67, 68); if (n > 1) a4set('W', 63, 66);
    if (n > 2) return EV.a4_farewell();
    if (FL('a4_met')) return; S.flags.a4_met = 1;
    say(['The bottom end of Plumb, with the sea coming in under the doors. It\'s wiping its feet.', 'Marl|There you are. We\'re being flooded. We have formed a committee.', 'Marl|We came down here to look for the water. I would like it written in the minutes that we\'ve found it.', 'Toll|The basket is ready. It is a very long way up. We need a good deal of rope.', 'At the back, a man called Hob, who has made rope every day for forty years, and has never once been asked for any, has to sit down.', 'Marl|So that\'s the rope. But three of us are being difficult. Pell won\'t leave the loft. Sedge won\'t leave her files. And Burr won\'t leave a mushroom.', 'Juna|North first, then. Then round.']);
  },
  a4_mayor() { const l = 3 - a4n(); say([FL('a2_alive') ? 'Marl|I waved at that light for a week, once I knew. It waved back. I\'d like to meet whoever that was.' : 'Marl|For forty years we\'ve said the surface was dead. Now I\'m told it\'s got shops.', FL('a2_alive') ? 'Juna goes very red.' : 'Marl|I don\'t know what to wear.', `Marl|${l === 3 ? 'Three' : l === 2 ? 'Two' : 'One'} still to find. The loft's north. The rest are round to the east.`]); },
  a4_toll() {
    if (FL('a4_words')) return say(['Toll|I am at four hundred and twelve words. I will keep the lift warm. That is a saying. The lift is not warm.']);
    S.flags.a4_words = 1; say(['Toll|Juna read me some of the book on the way down. High water is before breakfast.', 'Toll|I am always taller before breakfast. I had wondered.', 'Juna|Toll. What exactly is in there with you?', 'Toll|I have been counting my words. I have four hundred and twelve. My favourite is "again".', 'Juna|Why "again"?', 'Toll|You cannot say it about a thing that stopped.']);
  },
  a4_shop() { shop('Tansy', 'I\'m minding Burr\'s shop. Everything must go. Up, ideally.', [['bread', 8], ['brine', 12], ['pick', 10]]); },
  a4_loft() { if (FL('a4_loft1')) return; S.flags.a4_loft1 = 1; say(['The floor of the loft has dropped into the dark. On the far side, somebody has dragged a chair up as high as it will go, and sat in it.', 'Juna|There\'s a post. Straight north.']); },
  a4_choir() {
    if (FL('a4_p1')) return say(['Pell|I\'m right behind you. I\'m only folding the chair.']);
    say(['Pell|Can\'t stop. I\'m the Lookout. I\'m looking at the surface.', 'Juna|We\'re offering to take you TO the surface.', 'Pell thinks about this for some time.', 'Pell|Then what would I look at?', 'Juna|There\'s a sky.', 'Pell|Is it heavy?', 'Juna|...No. It just sort of leaves you alone.', 'Pell|You could look DOWN, from up there. You could see if anyone was signalling. You could wave straight back.', 'He\'s already folding up the chair.'], () => { S.flags.a4_p1 = 1; sfx('item'); if (a4n() > 2) say(['Juna|That\'s all three. Back to Toll.']); });
  },
  a4_school() { if (FL('a4_school1')) return; S.flags.a4_school1 = 1; say(['The old file room. Ice has come up through the floor, and somebody behind it is putting things in alphabetical order.', 'Juna|That\'s a lot of pots, for files. I don\'t think they\'re all pots.']); },
  a4_teacher() {
    if (FL('a4_p3')) return say(['Sedge|I\'ll be along. I\'m just finding a pen that works in the wet.']);
    say(['Sedge|I can\'t leave. The minutes are wrong.', 'She\'s holding a single sheet of paper. SURFACE: NOTHING.', 'Sedge|Forty years ago somebody asked the lady with the coat what was left up there, and wrote down what she said, and I filed it. I never checked.', 'Sedge|Sixty-one people. I\'d have to stand up, and say I was wrong.', 'Juna|I did that this morning. It gets easier around the third time.', 'Sedge crosses out NOTHING. She holds the pen over the gap.', 'Sedge|What should I put?', 'Juna|"See for yourself."', 'She writes that. Then she pulls out one more form, a very old one, and looks at the name on it, and puts it in her pocket.'], () => { S.flags.a4_p3 = 1; sfx('item'); if (a4n() > 2) say(['Juna|That\'s all three. Back to Toll.']); });
  },
  a4_cellar() { if (FL('a4_cellar1')) return; S.flags.a4_cellar1 = 1; say(['The mushroom beds are an island now. A woman is sitting on it with a bucket on her knees.', 'Juna|You could freeze a way over. Mind the ones that light up.']); },
  a4_shroom() {
    if (FL('a4_p2')) return say(['Burr|You go on. She likes to be carried slowly.']);
    say(['Burr|I\'m not leaving Dorothy.', 'Dorothy is a mushroom.', 'Burr|She\'s thirty-one. I\'ve baked every other one I ever met. I couldn\'t do it to her. She\'s got a look.', 'Burr|She doesn\'t like light, or air, or company.', 'Juna|She can come. There\'s room.', 'Burr|I know there\'s ROOM. I\'m asking if she\'ll be happy.', 'You look at Dorothy. You nod.', 'Burr|...All right. But if she hates it, I\'m telling her it was you.'], () => { S.flags.a4_p2 = 1; sfx('item'); if (a4n() > 2) say(['Juna|That\'s all three. Back to Toll.']); });
  },
  a4_farewell() {
    G.trail = []; const last = ['The water comes up around his brass boots, and his brass knees.', 'He lifts one hand. He opens it, and shuts it. He isn\'t sure he\'s got it right, so he does it again.', 'Then it\'s only a suit, standing there with its door open. You feel you ought to shut it, and you don\'t.', 'South, the sluice gate lifts by itself.'];
    say(['Toll|Sixty-one, and a mushroom. That is everyone.', 'Sedge|Not quite everyone. Toll. You\'re still pending.', 'Sedge|You were seen fidgeting, just now. You wiped your feet on the way in. And there\'s a biscuit inside you.', 'She breathes on her stamp. It says ALIVE. It doesn\'t say anything else.', 'Toll looks at it for longer than it takes to read it.', 'Toll|The winch is under water. I will turn it from there. I am good under water.', 'They go up on Hob\'s rope, all sixty-one, holding their candles. The candles get small, and turn into stars.', 'Then, from a very, very long way up: "IT\'S ENORMOUS! WHO LEFT IT ON?"', 'Juna|That\'ll be Fenn. That\'ll be the sky.', 'Toll comes back up out of the water, and opens the front of his helmet. There\'s nobody in there. People like to check.', 'There\'s a cupful of sea in there. It\'s looking at you.', 'Toll|I was curious about people, so I got into a suit. That is all I ever was. I would like to go in now, and I would like that not to be sad.', 'Juna|What happens when you do?', 'Toll|I have been a cupful for a long time. I would like to find out what I am a cupful of.', 'Toll|It only has two words, you see, and I have four hundred and twelve. I thought I would bring it some.', 'Toll|Hold out a bottle, please. This is a spoonful of me. That way I am in two places. I believe that is what being the sea is like.'],
      () => { G.npcs = []; S.flags.a4_out = 1; G.dirty = 1; if (knows('flood')) return say(last); give('flood'); G.dlg.lines.push(...last); });
  },
  a4_sluice() { if (FL('a4_sluice1')) return; S.flags.a4_sluice1 = 1; say(['The stair you took last time is under water. This is the other way down, the one they built for the sea.', 'Juna|I told you once that it knows me. I\'ve flashed that lamp every night for thirty years. I thought I was talking to my mother.', 'Juna|It was listening too. I\'ve told it STAY ten thousand times. If I\'d ever walked down here, I think it would\'ve knocked me flat, like a dog.']); },
  a4_plates() { if (FL('a4_plates1')) return; S.flags.a4_plates1 = 1; say(['Juna|Two plates. Anything heavy will do for them. Or anything frozen, if you\'re feeling clever.']); },
  a4_edge() { if (FL('a4_edge1')) return; S.flags.a4_edge1 = 1; say(['The Drain stops here. It just ends, like a sentence somebody walked away from.', 'There\'s light coming up through the hole in the floor. It smells of salt.', 'Juna|So that\'s where the salt went.']); },

  a4_shorein() {
    a4art(); if (FL('a4_shorein1')) return; S.flags.a4_shorein1 = 1;
    say(['The sea is standing up.', 'It was just about to come home when somebody told it STAY. It had already picked its feet up. So it stayed like that.', 'Walls of green water, high as streets, with nothing holding them. There\'s a lane of dry sand down the middle.', 'Juna|Look at it. Forty years. It never even put its foot down.'], () => { if (!FL('a4_taken')) tdtake(); });
  },
  a4_gull() { say(['A gull, halfway through a dive. Its beak is one inch from a fish.', 'It\'s been one inch from that fish for forty years. Its eye moves to look at you.', FL('a4_gulled') ? 'It has not calmed down.' : 'It is the angriest thing you\'ve ever seen, and you\'ve fought a crab the size of a cart.']); S.flags.a4_gulled = 1; },
  a4_statues() { if (FL('a4_statues1')) return; S.flags.a4_statues1 = 1; say(['Somewhere ahead: three long flashes. Then three. Then two.', 'All down the lane, things that were told to stay have started to look up.', 'She goes by on your left, through the green, knocking on it.']); },
  a4_braziers() { if (FL('a4_braziers1')) return; S.flags.a4_braziers1 = 1; say(['Three cold braziers. One of them\'s standing in a pool.', 'Somebody lit these once, to find her way back up. She must have thought she\'d be ten minutes.', 'Juna|Light them! It slows down for a light! It always wants to see who it is!']); },
  a4_crystal() { if (FL('a4_crystal1')) return; S.flags.a4_crystal1 = 1; say(['A ship\'s bell-crystal, hanging over a hole with no ship.', 'Juna|Spark! Or the hook, from right above it! I\'m all right! It\'s only a bit stuffy!']); },
  a4_many() { if (FL('a4_many1')) return; S.flags.a4_many1 = 1; say([knows('flood') ? 'The bottle on your belt has started to fidget. It\'s Toll\'s. It would like a word with everybody in this room.' : 'There are a lot of them.', 'The air in her room\'s gone grey. She\'s sat down.', 'Juna|If you\'ve been saving anything, don\'t.']); },
  a4_empties() { if (FL('a4_empties1')) return; S.flags.a4_empties1 = 1; say(['Thirty-nine empty oil crates, stacked very neatly, by someone with a lot of evenings.', ...(S.mate === 'bram' ? ['Bram|I\'ll never complain about washing up again.'] : [])]); },
  a4_crates() { say(['Each crate has a year chalked on it. The first one still has its label, in a careful black hand: PAID IN FULL.', 'He bought them, Juna lowered them, Ines burned them. It\'s the most the three of them ever did together, as a family.', 'There\'s a clean square in the sand, where the fortieth ought to be.', 'You know where the fortieth is. It\'s black and shiny, and it\'s keeping the sea out of Keel.']); },
  a4_fishroom() { if (FL('a4_stayed') && !has('oldsword')) EV.a4_fishend(); },
  a4_fish() { say(['You\'ve met one of these. That one had swallowed a lantern. This one\'s been living on what comes out of them.', 'Every night for forty years, Ines Merrow told the sea to STAY. She never said who else.', 'This was a small fish with a small light, once. It was only passing. It\'s been lying here ever since, doing as it was told, and growing.', 'Down the lane the lamp misses a flash. It looks up.', (S.mate === 'bram' ? 'Bram|' : '') + 'It\'s stone cold. Forty years without moving. Try warming it up.']); },
  a4_fishhalf() { say(['Its lantern is packed with little lights, three and three and three.', (S.mate === 'bram' ? 'Bram|' : '') + 'It\'s been eating the flashes. There was nothing else to eat.']); },
  a4_fishend() {
    S.flags.a4_stayed = 1;
    say(['It stops, and looks at you, and at the way out, and at you.', 'Nobody ever told it it could go.', 'You don\'t say anything. You step to one side, and hold your arm out, like a doorman.', 'It goes. It\'s the size of a house, and it goes like a minnow.', 'It\'s left its supper behind. Forty years of lamplight, all over the sand, and all over your sword.', 'You pick the sword up. It comes up lit.'], () => { const b = S.mate === 'bram'; if (b) { S.mate = null; G.trail = []; } if (!has('oldsword')) give('oldsword'); if (b && G.dlg) G.dlg.lines.push('Bram|You go in. I\'ll stop here, and see that nothing shuts.', 'Bram|I\'m good at sitting in front of doors.'); });
  },

  a4_home() {
    a4art(); if (FL('a4_ines')) { if (!FL('ending')) a4put('juna', 3, 5, 'a4_junakeep'); return; }
    const old = S.mate === 'juna'; S.flags.a4_taken = 1;
    say([...(old ? ['At the back door the sea puts out a hand, and takes Juna by the wrist, and shuts.'] : []), 'The same round room, from the back. The lamp\'s smoking. A very small woman in a very big yellow coat is working the shutter. One long. Two long. The third spits.', 'Ines|Shoes.', 'You take your shoes off.', 'Ines|You\'ve come in the back way. Nobody comes in the back way. There\'s only ever been one thing out the back.', 'Ines|The crate never came. So I\'m down to butter, and supper\'s off, and I\'ve got about an hour of', 'She turns round, and sees your face.', 'You tell her the sea\'s got her.', 'Ines|Got who, love?', 'You say the name.', 'The lamp ticks.', 'Ines|No, she\'s up at the Light. She\'s got a box to stand on. She says goodnight to me.', 'Ines|...She\'ll be forty.', 'Then somebody knocks.', 'It\'s the other door, the one to the stair, that only goes down to the water. Three knocks. Very polite.', 'In forty years, it\'s never knocked.', 'Ines opens it. The sea\'s standing there, all the way up. It\'s carrying something.', 'It bends down, and puts her on the mat. Then it opens its hand, slowly, one finger at a time, like a thing it\'s only just seen done.', 'It goes away down the stair. It shuts the door after itself.', 'Juna coughs up about a bucket, and sits up, in her socks, and sees who it is.', 'Nobody says anything.', 'Then Juna lifts one hand, and opens it, and shuts it.', 'Ines|...Over there. By the door frame. Back straight.'], () => {
      G.npcs = []; a4put('juna', 3, 2, 'a4_inestalk'); a4put('ines', 5, 2, 'a4_inestalk'); S.mate = null;
      say(['The door frame is covered in pencil marks. Forty of them, each a bit higher than the last, each with a year.', 'Ines|I had to guess. Every birthday. I gave you a big year at eleven. I don\'t know why.', 'She puts her hand flat on Juna\'s head, and looks to see where it comes on the wood.', 'She was out by one inch.', 'Juna|I told you to stay. Every night. I didn\'t know what it said.', 'Ines|I know, love.', 'Juna|I was only copying you.', 'Ines|I know. It was the best bit of the day.', 'It\'s a good while before anybody remembers the sea.'], EV.a4_plan);
    });
  },
  a4_plan() {
    say(['You tell her he kept the porch light on. It\'s the one thing he asked.', 'Ines|Did he? The old fool. All that oil.', 'She has to go and look at the lamp for a minute.', 'Then she reads his book standing up, with one finger. High. Low. High. Low.', 'Ines|I had a list once. Ways to say COME BACK SLOWLY. I crossed out every one. And he\'s had it on a shelf.', 'Ines|It was never one word. It was two, taking turns.', 'Ines|Six hours and six hours. Twelve, there and back.', 'She looks at you over the top of the book.', 'Ines|Twelve. Well. That\'s either a sign or it\'s a number.', 'Ines|There\'s a great glass, down the stair, right at the water. You\'d have to say it from there. But it felt me miss a flash. It\'s awake.', 'Ines|It\'s been holding its breath since before you were born. It\'ll come up fighting. Wouldn\'t you?', 'Juna|Then somebody stays here and keeps it steady while you go. Three long ones. Nine seconds each. I know how they go.', 'She sits down in her mother\'s chair. It fits her. None of you like how well it fits her.', 'Ines puts on the boots by the door. They\'ve been polished every day for nineteen years, and they\'ve never been further than the mat.', 'Ines|I\'ll just get my coat.', 'She already has her coat on.', 'Ines comes with you. When your magic runs dry, tap INES.'], () => { S.flags.a4_ines = 1; S.mate = 'ines'; S.asked = 0; G.npcs = []; G.trail = []; a4put('juna', 3, 5, 'a4_junakeep'); });
  },
  a4_inestalk() { EV.a4_plan(); },
  a4_junakeep() { say(FL('a4_tide') ? ['Juna|I\'m right behind you.'] : ['Juna|One long. Two long. Three. I\'ve got thirty years of these written down.', 'Juna|It\'s different from this end. You can feel it listening.', 'Juna|Go on. East. I\'ve got about an hour of butter.']); },
  a4_marks() { say(['Forty pencil marks, each with a year.', 'Next to the one for the year she\'d have been eleven, very small: "Growing like a weed, I expect."']); },
  a4_small() { say(['The lamp. There\'s butter smoking in it. The shutter\'s worn thin in the middle, where a thumb goes.']); },
  a4_bed() { say(['A narrow bed, made very neatly. It doesn\'t look slept in at night. Nights are for the lamp.']); },
  a4_shelf() { say(['The table, laid for two. Tonight there\'s a third plate that doesn\'t match. She must have got it down when nobody was looking.']); },
  a4_stair() { if (FL('a4_stair1')) return; S.flags.a4_stair1 = 1; say(['Ines|Oh, look at them all. I only know them by their eyes.', 'Ines|Spend whatever you\'ve got. Hush puts a room to sleep, if you\'d sooner not make a fuss. And I\'ve got refills.']); },
  a4_echoin() { say(['Two pools, so still you can see yourself in them.', 'You stop. Your reflection takes one more step.', 'Then it climbs out.', 'Ines|Oh. It\'s that bottle you carry. It\'s sea, love. It remembers one thing, and you\'ve had it on you all this time.', 'Ines|So it\'s learned you. Every fight. It knows what you do next. Look, it\'s even drawn you a picture.', 'Ines|Well, don\'t do THAT, then.']); },
  a4_echohalf() { say(['The picture over its head goes out.', 'Ines|It\'s stopped telling you. It hasn\'t stopped guessing.']); },
  a4_echoend() {
    const m = mind(), a = Object.keys(m.arms).sort((x, y) => m.arms[y] - m.arms[x])[0] || S.arm;
    say(['It stops, with its sword half up. It looks at its hands.', `Ines|It made ${m.n} guesses about you, and got ${m.right} right. It says you're fond of the ${ARMS[a].name.toLowerCase()}.`, 'Ines|The rest of the time it had no idea. I shouldn\'t worry. I was married to a man like that.', 'Then it bows to you. Carefully, like somebody trying a thing for the first time.', 'You\'ve never bowed to anyone in your life.', 'Ines|...It didn\'t get that one from you.', 'And it\'s only water again, running down the stair to be with the rest.'], () => EV.a4_quiet());
  },
  a4_quiet() { if (!FL('a4_echo') || FL('a4_quiet1')) return; S.flags.a4_quiet1 = 1; say(['There\'s a fire already burning. There\'s always a fire already burning.', 'Ines|She did these for me, you know. She thought I might come up one night, and be cold.', 'Ines|I asked if you were my replacement. That was a rotten thing to say to someone over mushrooms.', 'Ines|I\'ve got a week or so in me. Don\'t look like that, I\'ve known a while. I\'d like to spend it in some other chair.', 'She coughs. It takes a bit longer than she wants it to.', 'Ines|Have a rest. Then go in, and be kind to it. I mean hit it, obviously. But be kind.']); },

  a4_tidein() { say(['The great glass, taller than a house. Behind it, the dark. And then the dark opens its eyes.', 'It has the saddest face you\'ve ever seen. It\'s been halfway through one step for forty years.', 'Up the stair the little lamp stutters. STAY. STAY. ST', 'And it looks down at its feet, and you see it wonder.', 'Ines|Don\'t throw Toll at it. He\'s in there somewhere already.']); },
  a4_tidehalf(e) {
    G.shots = []; G.haz = [];
    say(['It stops.', 'It opens its mouth, very carefully, like something it\'s only ever seen other people do.', 'STOP, it says.', 'STAY, it says.', 'STOP. STAY. STOP. STAY.', 'Ines|...That\'s all I ever gave it. That\'s every word it\'s got.', 'Then it lifts one foot, that\'s been in the air for forty years, and puts it down.', 'It runs at things in a straight line, and it can\'t steer. You\'ve met that before. Be to one side. Let it meet the wall.']);
  },
  a4_tideend() { G.m.tune = 'none'; G.npcs = []; G.trail = []; S.mate = null; a4scene(); EV.a4_white(); },
  a4_glass() {
    a4art(); G.m.tune = FL('a4_tide') ? (FL('a4_lit') ? 'sad' : 'none') : undefined; G.m.dark = FL('a4_lit') ? .06 : undefined;
    if (!FL('a4_tide')) return; S.mate = null; a4scene(); if (!FL('a4_lit')) EV.a4_white();
  },
  a4_white() {
    const on = () => say(['You put it down. You\'re the first person who ever let it finish.', 'Far up the stair, the little lamp goes out. Nobody\'s sure how long the quiet lasts.', 'Then feet, running, and Juna, with a book under her arm.', 'Juna|That\'s it. That was the last of the butter.', 'The sea leans in over all three of you. It could come home now. There isn\'t a word left in the world to stop it.', 'It doesn\'t move. It\'s waiting to see what you say.', 'The sword is still shining. Forty years of lamplight, and the thing that ate it never spent a crumb.', 'You set it in the great glass. The whole bottom of the sea turns gold.'], () => { G.m.dark = .06; G.m.tune = 'sad'; sfx('magic'); EV.a4_copy(); });
    say(['It stops. All of it.', 'Then the whole sea flashes white, from one side of the world to the other.', 'You know what that is. That\'s a thing making up its mind.', 'Tam told you what to do about that. Hit it, right then, and it falls to bits.'], null, [['Put the sword down', on], ['Wait', on]]);
  },
  a4_copy() {
    const back = () => say(['You do something daft, all short ones, like a man falling down stairs.', 'The water does it back. It gets the falling down stairs exactly right.', ...back.lines], EV.a4_three);
    back.lines = ['Juna|It\'s copying you. It\'s only copying. That\'s what I did.', 'Ines sits down on the bottom step.', 'Ines|I told it STOP, and I stood there with my hand up. So it stopped.', 'Ines|I told it STAY. And then I stayed. Forty years. I never left that room.', 'Ines|It never obeyed me. Not once. It was doing what I did.', 'Ines|When I put my boots on, it sent me that bell. It was saying STAY back. I thought it was being cruel. It was being polite.', 'Juna|I had hold of Twelve. And I opened my hand.', 'Juna|And then it opened ITS hand.', 'Juna|It doesn\'t need telling. It needs somebody to go first.'];
    const two = l => say([l, 'Out in the dark, all that water glows, very faint: the same, straight back.'], null, [['Do something silly', back], ['Do something sillier', back]]);
    if (typeof perform === 'function') return say(['Ines|Say something to it. Anything. So it knows there\'s somebody in.'], () => perform('copy', () => say(['You do something daft. The water does it back. It gets every daft bit of it exactly right.', ...back.lines], EV.a4_three)));
    say(['Ines|Say something to it. Anything. So it knows there\'s somebody in.'], null, [['One long flash', () => two('One long flash.')], ['One short flash', () => two('One short flash.')]]);
  },
  a4_three() {
    S.flags.a4_lit = 1;
    say(['Ines|So. You\'ve got the lamp. There\'s three things you can do with one.', 'Ines|The chair, on the right. You stay, so it stays. Every night, for good. Everyone lives. It costs you.', 'Ines|The lamp. Put it out, and let the poor thing run home by itself. It\'d be free. It\'d be very quick. It costs whoever\'s in the way.', 'Ines|Or the book, on the left.', 'She stops, with her finger on the page.', 'Ines|It\'d go home slow, if somebody went first. But look at it. It\'s scared stiff. It won\'t follow a lamp. It\'ll want a hand to hold.', 'Ines|Out, and in, every tide, till it\'s been right through the book and knows it by heart. That\'s nineteen years.', 'Ines|So that\'s me. I\'m the obvious one. I\'ve got a week.', 'Juna|And then you\'d stop, Mum. And it\'d do what you did.', 'Nobody says anything, because she\'s right.', 'You say you\'ll go.', 'Juna|You\'ve known it an hour. I\'ve said goodnight to it for thirty years. It knows my hand.', 'Juna|I sent twelve people down a road I\'d picked for them. I\'d like to pick one for me.', 'Juna|But it\'s you that\'s got the light. I can\'t do it if you don\'t hold the light.', 'The book, the lamp, the chair. Walk to the one you mean.']);
  },
  a4_threetalk() { say(['Ines|The book costs Juna nineteen years. The chair costs you all of yours. The lamp costs whoever\'s in the way.', 'Ines|There isn\'t a trick to it, love. I\'d tell you.']); },
  a4_junathree() { say(['Juna|Nobody\'s sending me. That\'s the difference. It\'s a very big difference, from in here.']); },
  a4_tables() {
    say(['The tide tables. A husband\'s handwriting, copied from four hundred years of other people\'s.', 'It takes the moon nineteen years to get back to where it started. Then the book begins again.', 'Juna has taken her shoes off.'], null, [['Hold the light for her', () => {
      const inn = () => say(['In. The light comes back up, slow and gold, and stops when it\'s full, because that\'s what full means.', 'Out in the dark, all that water breathes in too. You hear ropes creak that haven\'t creaked for forty years.'], null, [['Again', again], ['And again', again]]);
      const again = () => say(['Out. In. Out. In.', 'Then you notice it isn\'t you doing it. The sea\'s a little ahead of you, like a child who\'s got hold of the song.', 'STOP, it says. STAY, it says.', 'And then, slowly, trying it out, in a voice you know from somewhere:', 'AGAIN.', 'Juna|...Oh, Toll.', 'Everything goes white, and then wet, and then up.'], () => a4end('turn', 'shore'));
      const hold = () => say(['You hold it. The sea holds it too. It\'s very good at that. You can feel how much it hates it.', 'So you breathe in.'], inn);
      const out = () => say(['Out. You let it all go, and the light goes long and thin with you.', 'A very long way off, something lets go too. It takes a while. It had a lot to let go of.'], null, [['Breathe in', inn], ['Hold it', hold]]);
      const wrong = () => say(['Juna|Can you? It\'s been holding its breath for forty years. There isn\'t any room in there.', 'So you do the other one first.'], out);
      say(['Juna holds the book up to the light. It\'s all there, line after line, in and out, as far as the back cover.', 'Juna|We can\'t flash six hours. How do you flash six hours?', 'You don\'t. You put your hand on the shutter, and move it with your breath.', 'Ines|...Well, I\'m a stupid old woman.', 'Juna gives her mother the satchel. She does it up first.', 'She goes down to the edge of all that water, and holds one hand out behind her, the way you would for a child at a kerb.', 'It thinks about it. Then something takes hold.', 'Now. You\'ve been holding your breath for forty years. What\'s the first thing you do?'], typeof perform === 'function' ? () => perform('breath', () => say(['STOP, it says. STAY, it says.', 'And then, slowly, trying it out, in a voice you know from somewhere:', 'AGAIN.', 'Juna|...Oh, Toll.', 'Everything goes white, and then wet, and then up.'], () => a4end('turn', 'shore'))) : null, typeof perform === 'function' ? null : [['Breathe out', out], ['Breathe in', wrong]]);
    }], ['Not yet', null]]);
  },
  a4_chair() {
    say(['A plain wooden chair. The arms are worn pale, where somebody\'s hands went.'], null, [['Sit down', () => say(['Ines|No. No, love. I asked you that before I knew you.', 'You sit down. It fits.', 'Three long flashes. You stay. So it stays. All that water shuts its eyes.', 'Ines|...It would last. That light. It took forty years to eat, it\'d take forty to burn.', 'She stands there in her coat and her good boots, with nothing to do, for the first time since before you were born. She doesn\'t know where to put her hands.', 'Juna|I\'ll come every spring. Forty loaves.', 'Juna|I\'ll come more than that.'], () => a4end('keeper', 'keep'))], ['Not yet', null]]);
  },
  a4_snuff() {
    say(['The great glass, with your sword burning in it. It would only take one hand.'], null, [['Put it out', () => say(['You take the sword out of the glass.', 'It is dark at the bottom of the sea, for the first time in forty years.', 'STAY? says the sea, to check.', 'Nobody answers.', 'You hear it turn round. You hear it start to run.', 'Ines|There. That\'s it. Off you go, you poor old thing. Mind the step.', 'Ines|Take her up, Twelve. Quick now. I\'ll be right behind you. I\'ll just get my coat.', 'You\'re halfway up the stair before Juna says it.', 'Juna|She was wearing her coat.'], () => a4end('dark', 'night'))], ['Not yet', null]]);
  },

  a4_shore1() {
    a4art(); a4put('a4ship', 2, 6); if (FL('petdone') || FL('pet')) a4put('pet', 7, 3, 0); a4put('a4mum', 7, 6.2, 0); if (FL('a4_shore1x')) return; S.flags.a4_shore1x = 1; const n = a4ships().length;
    say(['Morning.', 'She comes in first.', 'She\'s walking, barefoot, not fast, with one arm stretched out behind her. And holding on to her hand, looking at everything, is the sea.', 'It comes in the way you\'d come into a room where somebody\'s asleep.', 'It goes round Lantern Hill on both sides. It picks a big heap of old net up off the sand, and has a look at it, and puts it down somewhere better.', 'It comes to Keel. And in Keel, very slowly, every cup in every cupboard starts to slide the other way.', 'Nineteen houses remember what they are.', n === 3 ? 'Nineteen ships go up.' : `${['Sixteen', 'Seventeen', 'Eighteen'][n]} go up. ${['Three don\'t', 'Two don\'t', 'One doesn\'t'][n]}. But there\'s time. That\'s the whole thing. There\'s time.`, 'And you, and Ines in her big coat, come up with it, the way anything does that floats. Something has you by the collar. It\'s being very careful.', 'It puts you down on the wall at Sarrow. Juna walks up to the bottom step, and lays her free hand on the stone. High water.', 'Juna|Eleven minutes, Father. Then it turns, and I\'ve got to go with it. Is there any toast?', 'If she stayed, it would stay. It\'d stay right up over the roofs. Everybody on that wall works it out, and nobody says so.', 'There is toast. Then she goes out again, and nineteen ships go up and down behind her.', 'East along the wall, everybody you\'ve ever met is shouting.']);
  },
  a4_porch() { say(['The porch light. It\'s broad day, and it\'s still on.', 'Nobody\'s told him he can stop. Nobody\'s going to.']); },
  a4_s_merrow() { say(['He has a book open on his knee. For forty years, four times a day, he\'s written LOW in it.', 'This morning it says HIGH. He keeps going over the letters.', 'Merrow|Eleven minutes past six. I had it to the minute.', 'Merrow|She was four minutes late. I have never been so frightened in my life.', 'In the next column, where he used to put the weather, he\'s written: J. WELL. TWO SLICES.']); },
  a4_s_ines() { say(FL('a4_s_i') ? ['You look again, and the gap has gone.', 'Ines|Shoo, Twelve. We\'re not talking. It\'s going very well.'] : ['They\'re sitting on the wall, not saying much.', 'There\'s a gap between them, about the width of one person, or forty years. There\'s an old teacup in it, with tea in. Somebody from Plumb insisted.', 'Ines|He says I\'ve got thin. I said, well, you\'ve lost a sea.', 'Ines|Fourteen tides in a week. Eleven minutes each. It\'s more than I\'ve had of her in forty years, so you needn\'t look like that.']); S.flags.a4_s_i = 1; },
  a4_s_guard() { say(['The guard from the pit. His boots are off, and lined up neatly, with the tide going in and out of them.', 'Guard|Two clicks, that gate. Every night. There was one night I only did one.', 'He looks along the wall at Juna. He looks at the roast chicken in his lap.', 'Guard|...It was very good chicken.', 'Guard|There\'s no pit now. It filled up. There\'s ducks on it.']); },
  a4_shore2() {
    a4art(); const n = a4ships(); [1, 2, 3].forEach((i, k) => a4put(n.includes(i) ? 'a4ship' + i : 'a4mast', 1 + k * 3, 6)); if (n.length < 3) a4put('a4row', 3, 5.2); tdart(); if (tdodd()) a4put('a4barge', 6, 5, 'a4_s_even');
    if (FL('a4_shore2x')) return; S.flags.a4_shore2x = 1; const miss = [1, 2, 3].filter(i => !n.includes(i)).map(a4boat);
    say(n.length === 3 ? ['Every ship in Keel is afloat, every last one, with its washing still up.', 'The Patient Goose. The Second Helping. The Honest Mistake. The three that couldn\'t be saved are out in front, showing off.', 'Somebody\'s painted a small red haircut on each of their bows. It\'s not bad.'] : [n.length ? `There\'s Keel, going by, with its washing still up. ${n.map(a4boat).join(' and ')} came up first, and high.` : 'There\'s Keel, going by, with its washing still up.', `Where ${miss.length === 1 ? miss[0] : 'the others'} ought to be, there\'s only a mast. And round ${miss.length === 1 ? 'it' : 'every mast'} there are boats, varnished like pianos, out of the front rooms of Sarrow.`, 'They\'ve never been in the water before. Neither have most of the people rowing them. They\'re all shouting each other\'s names.', 'By noon they\'ve counted. Three hundred and eleven. They count again, to be sure. Three hundred and eleven.']);
  },
  a4_s_mayor() { say(['Marl|So that\'s the sky. Is it always on?', 'Marl|Hask went and wiped his feet before he looked at it.', 'There\'s a bucket next to her, with a mushroom in it, wearing somebody\'s sun hat.', 'Marl|Dorothy hates it. She won\'t come in.']); },
  a4_s_orla() { say(['Orla\'s wearing the hat. The feather\'s soaked. It\'s still a very good hat.', 'Orla|"For O. You won." That\'s what the card says.', 'She looks at the water for a while.', 'Orla|He\'d have hated this. He\'d have said "well, it\'s wet, isn\'t it", and stood here till dark.', 'Orla|Nineteen years, they say she\'ll be at it. I knew a man who did nineteen years. Two shells a week.', 'Orla|It adds up. You\'d never believe what it adds up to.', 'Orla|I\'d sooner have lost, you know.']); },
  a4_s_bram() { say(['Bram is soaked through, and laughing so hard he has to hold the wall.', 'Bram|I told ten people it couldn\'t be done! I told YOU! I hit you with an axe about it!', 'Bram|She asked me for a yes, and I said no, and I thought that was all the answers there were.', 'Bram|"What else have you got." That\'s all you had to say. I\'m going to say it to everybody. I\'m going to be unbearable.']); },
  a4_shore3() {
    a4art(); a4put('a4wave', 7, 6, 0); a4put('a4gull', 7, 1.4, 0); a4put('a4ship', 4, 6.4, 0);
    if (FL('a4_done')) { G.end = 1; return; } if (FL('a4_shore3x')) return; S.flags.a4_shore3x = 1;
    say(['A week. That\'s how long it takes to get to the end of a wall, if you stop and talk to everybody.', 'The first gull in forty years is standing on a lamp post, with a fish, looking at everyone as if it was their fault.', 'Below it one of the waves isn\'t doing what the others do. It comes up, and stops, and wobbles from side to side.', 'It\'s waving. It still isn\'t sure it\'s got it right. It does it again.', 'Ines had thirteen tides, out of the fourteen. She was very pleased with thirteen.', 'She went at low water, in the afternoon, in some other chair, with the window open, and a man beside her not saying much.', 'Juna was at the far end of the world, holding up the sea. There wasn\'t any way to tell her.', 'It\'s coming in now. Somebody had to be here, at the bottom of the steps. You said you would.']);
  },
  a4_s_pim() { say([FL('petdone') ? 'Pim|He was RIGHT! He said she was at the ribs, and everybody said they\'re just ribs, Button!' : 'Pim|That\'s Button! He came in with the water! And he\'s brought', 'A crab the size of a cart has come up the beach. She\'s wearing a ribbon. She\'s being extremely careful where she puts her feet.', 'Pim|This is Button\'s mum.', 'Button bites her, lovingly.', 'Pim|And I SAID it went up and down. I\'ve got chalk marks. I\'ve got EVIDENCE.']); },
  a4_s_stones() { say(['Eleven little towers of stones, up here on the wall, out of the water\'s reach. She must have carried them one stone at a time.', 'They used to have numbers. Now they\'ve all got names. The last one says TAM.', ...(tdodd() ? ['There\'s one with a lid on. ODD, it says. PERFECTLY GOOD.'] : []), 'And there\'s one where the mud\'s still wet. INES. Somebody\'s stood a teacup on it.']); },
  a4_s_juna() {
    if (FL('a4_done')) { G.end = 1; return; }
    say(['She comes in on her own two feet, with the sea behind her. She\'s brown, and salty, and she\'s laughing at something it did.', 'Juna|It\'s found a BOOT. It\'s been carrying it for two days. It wants to know whose', 'She sees that it\'s you. She looks along the wall, to where there\'s a teacup, and nobody next to it.', 'Eleven minutes.', 'You tell her. There isn\'t a good way. You tell her the window was open.', 'The sea holds very still. It thinks it\'s done something.', 'Juna|Did she say anything?', 'She said, "Is it in yet?"', 'Juna cries the way her mother flashed. Three long ones.', 'Then she wipes her face, and it\'s all salt anyway, and she holds her hand out for the satchel.', 'Juna|There\'s one thing I\'ve still got to do.', 'She sits on the bottom step with the ledger on her knees, and her feet in the water, so it knows she\'s there.', 'Juna|I found all of their names. It took asking. That\'s all it ever took.', 'Juna|There\'s one left I haven\'t got. I\'ve written it down a hundred times, and it\'s only a number.', 'Juna|What\'s your name?', 'You tell her.'], () => { const go = () => say(['She goes out backwards for a bit, so that she can see you. Then she turns round, because it\'s pulling, and it\'s got something to show her.', 'Out past the ribs. Out past Lantern Hill. All that water, going quietly, holding somebody\'s hand.', 'And something in it, with a very good vocabulary, says the best word there is.', 'AGAIN.', 'You light the lamp at the end of the wall. One long, one short. Out, and in. So she knows where the wall is.', 'Nobody asked you to.'], a4done), stay = () => say(['You say it. It\'s only one word.', 'STAY, says the sea.', 'And everything stops. The ropes, and the gull, and nineteen ships. It\'s so easy. It would last for as long as you could stand there.', 'She isn\'t cross. Everybody who ever loved her has said it.', 'She won\'t be the one to let go. Not this time. It has to be you.'], null, [['Let go', go]]);
      const on = () => say(['She crosses out "Twelve". She blows on the ink until it\'s dry.', 'Up on the wall, a pocket watch starts to ring.', 'Juna|That\'s the turn.', 'She holds out her hand, to say goodbye, and you take it.'], typeof perform === 'function' ? () => perform('letgo', go) : null, typeof perform === 'function' ? null : [['Let go', go], ['"Stay."', stay]]); typeof perform === 'function' ? perform('sign', on) : on(); });
  },

  a4_keep1() {
    a4art(); a4put('a4chair', 2, 6); if (FL('a4_keep1x')) return; S.flags.a4_keep1x = 1;
    say(['The first spring.', 'Three long flashes. Three long flashes back. That\'s one night. You\'re getting good at it.', 'Juna\'s here. She\'s talking before she\'s through the door.', 'When you\'re ready, the years go east.']);
  },
  a4_k_juna1() { say(['Juna|Forty loaves, and a crate of oil. The man with the cart didn\'t ask.', 'Juna|You don\'t need the oil, I know, you\'ve got the sword. I just wanted to be carrying something.', 'Juna|They sit on the harbour wall, the two of them, looking at where it isn\'t. She says it\'s the best view in Sarrow. She says everyone\'s in it.', 'Juna|Three flashes. Nine seconds each. I still write them down. You\'re very even.', 'Juna|Three hundred and eleven people in Keel. I made every one of them say thank you, so I could tell you I\'d heard it.', ...(tdodd() ? ['Juna|Even drags me down here on the barge. He won\'t take money for it. He says it\'s on his way.'] : []), 'She stays four days. She does the washing up twice.']); },
  a4_k_letter() { say(['A letter from Ines, in blue ink, with a little fish at the bottom.', '"Talk to it. It likes being read to. Not poems that rhyme, it gets stuck on them."', '"And eat something green. And love, use your left hand on the shutter some nights, or your right one goes."']); },
  a4_k_lamp() { say(['The sword\'s burning in the lamp. It\'s a tiny bit shorter than it was. Forty years in, forty years out.', 'You open the shutter. One long. Two long. Three.', S.x ? 'STAY, says the sea, before you\'ve finished. It says it to you, now. It hopes you will.' : 'STAY, says the sea. It says it so quietly. You\'d think it was worried about waking you.']); },
  a4_k_marks() { say([S.x ? 'New marks, next to the forty old ones. Juna\'s girl. Juna sends you the number and you put it on the wood.' : 'Forty pencil marks, and one inch above the last, in fresh ink: "ACTUAL."']); },
  a4_k_oil() { say(['Oil you don\'t need. You\'ve never told anybody to stop.']); },
  a4_keep2() {
    a4art(); a4put('a4chair', 2, 6); if (FL('a4_keep2x')) return; S.flags.a4_keep2x = 1;
    say(['The nineteenth spring.', 'You\'ve read the sea everything on the shelf. It has favourites. It has opinions. It\'s never once let you see it cry, and it\'s salt water, so you\'d know.', 'You haven\'t read it the tide tables. You keep them dusted. You keep them open.']);
  },
  a4_k_juna2() { say(['Juna|Eight seconds. Eight. Seven and a half. I\'m not worried. I\'m only telling you I noticed.', 'Juna|There\'s a statue of you now, in Keel. They\'ve got the haircut wrong. I complained.', 'Juna|Mum went in the end, you know, on the wall. It was only that first April. I should\'ve told you. I kept saying she was fine.', 'You knew. The letters had started spelling things differently.', 'Juna|Father turned the porch light off that night. Then he got up again, and put it back on.', 'Juna|He said, "Well. There\'s still somebody out."', 'She means you.']); },
  a4_keep3() {
    a4art(); a4put('a4chair', 2, 6); if (FL('a4_done')) { G.end = 1; return; } if (FL('a4_keep3x')) return; S.flags.a4_keep3x = 1;
    say(['The fortieth spring.', 'There was no Juna this year, or last. There was a crate, and forty loaves, and no note. You\'ve gone on not reading that for as long as you can.', 'The sword\'s burned down to a thread. It\'ll see out tonight.', 'Someone\'s standing in the door.']);
  },
  a4_k_book() { say(['The tide tables, open, dusted. Out, and in. Out, and in.', 'You put them where a visitor would see them. You\'ve never let yourself think about why.']); },
  a4_k_girl() {
    say(['She\'s about nineteen, with wet boots, and a satchel with a little fish stitched on the flap.', 'In your head you\'ve already called her Thirteen. You\'re ashamed of that straight away.', 'Girl|Nobody sent me, if that\'s what you\'re going to ask. My gran used to come here. I wanted to see who for.', 'Girl|Are you the one who\'s keeping the sea?', 'You try to remember how this goes. In all your life you\'ve hardly needed a word.', '"Have you eaten?" you say.', 'It comes out like a gate that hasn\'t been opened for a while. She\'s nice about it.', 'She\'s already at the shelf. There\'s only one book on it.', 'Girl|What\'s this one? It\'s just out, in, out, in. All the way to the back.', 'Girl|...Has anybody ever tried it?', 'The lamp\'s nearly gone. Out in the dark the sea says STAY, and waits, very politely, to hear what you say.', 'You pull out the other chair.'], a4done);
  },

  a4_night1() {
    a4art(); if (FL('a4_night1x')) return; S.flags.a4_night1x = 1;
    say(['It comes home the way it left: all of it, at once.', 'Lantern Hill goes in the first breath. The Low Light goes in the second. It doesn\'t hate anyone. It\'s just been kept in for a very long time.', 'Something has you and Juna by the collar. It\'s cold, and it\'s enormous, and it has brass manners.', 'It puts you down on the wall at Sarrow, one and then the other. It straightens your collar.', 'Then it goes back for somebody else. It goes back all night.']);
  },
  a4_n_porch() { say(['The porch light. You could see it from a long way out.', 'People did. They\'ve been swimming towards it for hours.']); },
  a4_n_merrow() { say(FL('a4_n_m') ? ['Merrow|I\'ll leave it on tonight.'] : ['Merrow|Did you tell her? About the light?', 'You nod.', 'Merrow|What did she say?', 'Juna|She said, "The old fool. All that oil."', 'He makes a noise, and it takes you a moment to work out that it\'s a laugh.', 'Merrow|Yes. That\'s what she\'d say.', 'He doesn\'t ask where she is. He gets the stool, and checks the lamp.']); S.flags.a4_n_m = 1; },
  a4_n_guard() { say(['The guard from the pit is carrying a stranger\'s grandmother up the steps. His boots are on the wrong feet.', 'Guard|I opened the gates. All of them. I didn\'t count the clicks.', 'He puts her down very carefully, and goes back.']); },
  a4_night2() {
    a4art(); const n = a4ships(); [1, 2, 3].forEach((i, k) => a4put(n.includes(i) ? 'a4ship' + i : 'a4mast', 1 + k * 3, 6)); tdart(); if (tdodd()) a4put('a4barge', 6, 5, 'a4_n_even'); if (FL('a4_night2x')) return; S.flags.a4_night2x = 1; const miss = [1, 2, 3].filter(i => !n.includes(i)).map(a4boat);
    say(n.length === 3 ? ['Keel comes up out of the dark with every lamp lit. It hits the water hard, and it holds.', 'Nineteen ships. You count them. You make Juna count them.', 'The Goose, the Helping and the Mistake are last in, because they kept stopping for people.'] : [`Keel comes up out of the dark with every lamp lit. ${['Sixteen', 'Seventeen', 'Eighteen'][n.length]} ships.`, 'You count again. You keep getting the same number.', `${miss.join('. ')}. There\'s a mast still showing, and nobody\'s rowing out to it. It was very quick.`, 'Somebody would have had to fix that, and there was such a lot to do. You\'ll think about it. You\'ll be quite old, and you\'ll think about it.']);
  },
  a4_n_mayor() { say(['Marl|We\'d been up here nine hours. We were just getting used to the quiet.', 'She\'s got a blanket round her. She\'s given away two others.', 'Marl|So it doesn\'t die, the surface. It has nights. Somebody ought to have written that down for us.']); },
  a4_n_orla() { say(['Orla isn\'t wearing the hat. Pim\'s asleep against the wall, soaked, and he\'s got it on, down over his ears. Something small in his pocket is clicking.', FL('a3_ship3') ? 'Orla|His mum\'s gone for soup. She\'ll be back in a minute.' : 'Orla|They got him out of a window. They didn\'t get everyone out of the window.', 'Orla|It\'s only a hat.', 'She tucks it in.']); },
  a4_n_bram() { say(FL('a3_ship1') ? ['Bram|I went in for them. I went in nine times, and nine times there was the Patient Goose, with a rope out.', 'Bram|You tarred that. You great quiet lump. You tarred that.', 'He\'s shaking too hard to laugh. He\'s having a go at it anyway.'] : ['Bram|I went in for them. I kept going in.', 'He isn\'t laughing. You didn\'t know his face did that.', 'Bram|I owed that man another supper.', 'Bram|Sit with me a minute. Don\'t say it was quick.']); },
  a4_s_fisher() { say(['The fisherman. He\'s got two buckets. They\'re both full, and he\'s giving them the look you\'d give a bus.', 'Fisherman|Patience, I said. Patience, and water.']); },
  a4_n_cook() { say(FL('a3_ship2') ? ['The cook and the baker, in one blanket.', 'Cook|It was blue. The first one you saw was blue.', 'Baker|He can have blue. I\'ve told him. Today he can have blue.'] : ['The cook, in a blanket. There\'s room in it for two.', 'Cook|It was red, you know. That snake. I\'ve been telling everyone.', 'Cook|She had it right. It was red all along.']); },
  a4_night3() {
    a4art(); a4put('a4gull', 7, 1.4, 0); a4put('a4wave', 7, 6, 0); if (FL('a4_done')) { G.end = 1; return; } if (FL('a4_night3x')) return; S.flags.a4_night3x = 1;
    say(['Dawn, or nearly. A gull lands on the lamp post with a fish in its beak, and for once doesn\'t complain.', 'One of the waves under the wall is moving very slowly, like somebody who\'s been carrying things all night.', 'Juna\'s here.']);
  },
  a4_n_stones() { const n = a4ships().length; say(['Eleven little towers of stones, high up on the wall, where the water can\'t reach.', ...(tdodd() ? ['There\'s one with a lid on. ODD, it says. PERFECTLY GOOD.'] : []), n === 3 ? 'She\'s started another. Beside it there\'s an old brown button, the big kind, off a coat.' : 'She\'s started some more. She\'s run out of small stones, and gone to find others.']); },
  a4_n_juna() {
    const n = a4ships().length;
    say(['She\'s got the ledger open on her knees, at a clean page.', 'And then, at about six, with nobody telling it anything at all, the sea goes out.', 'You both watch it. Right out past the ribs, and it stops, and thinks, and starts to come back in.', 'Juna|It knew how. It always knew how.', 'Juna|It only needed everybody to stop shouting at it. We could have just asked it to go slow.', n === 3 ? 'Juna|Everybody in Keel. I\'ve checked and I\'ve checked. It\'s just the one name.' : 'Juna|I\'ve got a list to write. Will you say them to me? I can\'t do it if I have to say them as well.', n === 3 ? 'She writes INES MERROW in blue ink, and under it, after a while: "Light keeper. Wore her coat."' : 'You say them. Not numbers. She makes sure of that. INES MERROW is the first.', n === 3 ? 'You sit with her until the ink\'s dry.' : 'It takes until the tide comes back in.', 'It\'s a beautiful morning. It has the nerve to be beautiful.'], a4done);
  },
  a4_again() {
    if (!FL('a4_done')) return say(['A lamp. It\'s stopped flashing. It\'s just being a lamp.']);
    say(['A lamp. If you look at it long enough, you can remember standing in front of another one, with your hand out, not having picked yet.'], null, [['Go back to the great glass', () => { for (const k of Object.keys(S.flags)) if (/^a4_(shore|keep|night)\dx$|^a4_(done|s_i|s_e|n_m)$|^ending$/.test(k)) delete S.flags[k]; warp('heart', 3, 0, 4, 6, 'n'); }], ['Leave it lit', null]]);
  }
});

function a4scene() {
  a4set('y', 42); a4set('l', 44); a4set('h', 47); G.shots = []; G.haz = []; G.drops = [];
  a4put('tide', 4.5, 2); a4put('a4chair', 7, 4); if (FL('a4_lit')) { a4put('ines', 6, 5, 'a4_threetalk'); a4put('juna', 3, 5, 'a4_junathree'); } else { a4put('ines', 7, 6, 'a4_threetalk'); a4put('juna', 2, 6, 'a4_junathree'); }
  Object.assign(G.p, { x: 72, y: 101, d: 'n', atk: null, kx: 0, ky: 0 }); G.hook = null; S.px = 72; S.py = 101;
}
function a4end(e, area) { S.flags.ending = e; S.mate = null; S.hp = S.max; warp(area, 0, 0, 1, 4, 'e'); }
function a4done() { S.flags.a4_done = 1; G.end = 1; }

ACTS[4] = {
  get title() { return { turn: 'Again', keeper: 'Stay', dark: 'Home' }[S.flags.ending] || 'The Turn'; },
  text: () => ({
    turn: 'Twice a day, all of Sarrow comes down to the wall with something hot. She has eleven minutes. There\'s one word that nobody ever says.<br><br>Fourteen tides. Thirteen thousand, eight hundred and sixty-six to go. A man on the hill has it written down, and lays the table for supper.',
    keeper: 'She stays till morning. Around four, very quietly, so as not to wake anybody, somebody opens the shutter, and breathes out.',
    dark: 'It comes in, and it goes out. The porch light at Sarrow stays on. Every boat that\'s ever lost knows where to look.'
  }[S.flags.ending] || '') + '<br><br>There are two other endings. Keep exploring, and the lamp here will let you choose again.',
  begin() {
    S.mate = 'juna'; S.asked = 0; warp('deep', 0, 1, 4, 3, 's'); a4art();
    S.fires = []; say(['Night. Behind you, all over Keel, people are cutting washing lines. Toll\'s basket goes down the Drain, and nobody in it talks.', 'At the bottom of the dark: three long flashes. Then three. Then two.', 'Juna|She\'s never missed one. Not one. I\'d have written it down.', 'Then there\'s a sound you\'ve never heard before, and you know it straight away. Everybody does.', 'Water, coming up the stairs.', 'Toll|We have arrived. Please mind the sea.', 'Juna|Plumb first. Then my mother. Then... whatever comes after that.']);
  },
  test() {
    Object.assign(S, { arms: ['sword', 'axe', 'chain', 'sickle', 'spear', 'star'], arm: 'sword', spells: ['mend', 'rime', 'spark', 'boil', 'hush'], spell: 'mend', max: 32, hp: 32, mmax: 44, mp: 44, lvl: 22, xp: 1080, st: { sta: 7, pow: 6, wis: 4, wil: 5 }, def: 2, shells: 120, bread: 4, picks: 1, brine: 1 });
    for (const f of 'wake tam1 arena night tamgone wall land juna hammer keel moray lampkey wreckin wreckout lightin lightout bram model ledger ended together fire got_mend got_axe got_chain got_sickle got_spear got_star got_rime got_spark got_boil got_hush a3_ship1 a3_ship2 a3_tables a3_odd a3_gone a3_lodger a3_oddgone a3_end petask pet petdone sword junaseen a2_done'.split(' ')) S.flags[f] = 1;
  }
};

HINT.push(() => {
  if (S.act !== 4) return; const j = S.mate === 'bram' ? 'Bram|' : FL('a4_stayed') || FL('a4_low') ? '' : 'Juna|', i = 'Ines|', a = S.area;
  if (a === 'low') return FL('a4_back') ? j + 'North. It\'s lying across the way out.' : FL('a4_rope') ? j + (S.x === 2 ? 'There it is. Go on. It won\'t bite.' : 'East. It\'s where you left it.') : S.x ? 'There\'s daylight to the west.' : 'The rope goes up. Nobody would say a word.';
  if (FL('a4_done')) return 'It\'s finished. The lamp in this last place will take you back, if you want to choose again.';
  if (a === 'shore' || a === 'night') return S.x < 2 ? 'Walk east along the wall. Talk to anybody you like.' : 'Juna\'s at the end of the wall. Go and sit with her.';
  if (a === 'keep') return S.x < 2 ? 'When you\'re ready, the years go east.' : 'There\'s somebody at the door.';
  if (!a4mine()) return 'This isn\'t the way down. Rest at a campfire, and walk back to ' + (FL('a4_stayed') ? 'Ines\'s house.' : 'Toll\'s lift.');
  if (FL('a4_tide')) return a === 'heart' && S.x === 3 ? 'The book on the left, the lamp in the middle, the chair on the right. Walk to the one you mean.' : 'Go back down to the great glass, all the way east.';
  if (FL('a4_ines')) return a !== 'heart' ? i + 'My house is past where the big fish was. Then the stair, going east.' : S.x === 1 ? i + 'The gate opens when the room\'s quiet. Then east.' : S.x === 2 && !FL('a4_echo') ? i + 'The picture over its head is what it thinks you\'ll do. Do anything else, and hit it while it\'s surprised.' : S.x === 2 ? i + 'Rest at the fire first. Then east, to the glass.' : S.x === 3 ? i + 'Stay to one side of it. When it runs into a wall, that\'s your moment.' : i + 'East, down the stair, to the great glass.';
  if (a === 'heart') return 'Talk to Ines.';
  if (FL('a4_stayed')) return j + 'The door behind where it was lying. South.';
  if (!FL('a4_out')) {
    if (a4n() > 2) return j + 'That\'s all three. Back to Toll, in the middle of Plumb.';
    if (a === 'deep' && S.x === 0 && S.y === 1) return j + 'East, into Plumb.';
    if (a === 'deep' && S.x === 0) return j + 'It\'s a dead end, but a good one. Back east.';
    const w = !FL('a4_p1') ? 'Pell\'s in the loft, north of the square. Line up with the post and throw the hook.' : !FL('a4_p3') ? 'Sedge is behind some ice. From the square go north, then east. Boil will melt it.' : 'Burr\'s on an island, east of the square. Face the water and freeze it.';
    return j + w;
  }
  if (a === 'deep') return j + (S.x !== 1 || S.y < 1 ? 'Back to the square, then south through the sluice.' : S.y === 1 ? 'South, through the sluice.' : S.y === 2 ? 'South. Cut the thick kelp with the sickle.' : S.y === 3 ? 'Push a block onto each yellow plate, and the gate opens. If you get stuck, leave and come back.' : 'Down through the hole, south of the fire.');
  const k = S.x + ',' + S.y;
  return j + ({ '0,0': 'There\'s a dead mast in the way, on the east side. It wants the axe.', '1,0': 'Keep going east. And that wall to the south\'s got a crack in it.', '1,1': 'Back up north, then east.', '2,0': 'Light all three braziers with Boil. Freeze the pool to reach the one in the water.', '2,1': 'Wake the crystal. Cast Spark, or stand right above it and throw the hook. Then east.', '3,1': 'South. There\'s a cracked wall in the corner, too, if you like honey.', '3,2': 'Rest first. It\'s through there, to the west.', '2,2': 'When it charges, step aside. When its light picks a line, get off the line. And it hates Boil.' }[k] || 'Down. It\'s always down.');
});
