const PAL = { k: '#17131f', w: '#f4efe0', m: '#aeb8c8', M: '#6c7690', r: '#d9443f', R: '#8e2535', o: '#e8873a', O: '#a34e28', y: '#f4cf62', g: '#5fae6a', G: '#2f6a50', b: '#4a7fc0', B: '#294a80', p: '#b06ac8', P: '#643a86', t: '#58c8c0', T: '#267a86', s: '#eab58c', n: '#8a5a3c', N: '#53342a', h: '#4a3040', c: '#4a7fc0', d: '#294a80' };
const HALF = {
  front: ['........', '....kkkk', '...khhhh', '..khhhhh', '..khhhhh', '..khhsss', '..kssksk', '..ksskss', '...kssss', '..kkcccc', '.kcccccc', '.ksccccc', '.kskdddd', '..kkcccc', '...kNNNk', '...kkkkk'],
  back: ['........', '....kkkk', '...khhhh', '..khhhhh', '..khhhhh', '..khhhhh', '..khhhhh', '..kshhhh', '...kkhhh', '..kkcccc', '.kcccccc', '.kcccccc', '.kskdddd', '..kkcccc', '...kNNNk', '...kkkkk'],
  crab: ['........', '........', '........', '........', '.kk.....', 'kook.kk.', 'kok..kwk', '.kokkkkk', '..kkoooo', '.kkooooo', 'kokooyoo', 'k.kOoooo', '.kokOOOO', '.k.kkkkk', '.k..k.k.', '........'],
  shell: ['........', '........', '....kkkk', '..kkPppp', '.kPppppw', '.kPpPppp', 'kPppPppp', 'kPppPPpp', 'kPPppPPP', 'kPPPPPPP', '.kkkkkkk', '.kskwkss', '.kssssss', '..kksksk', '...k.k..', '........'],
  spit: ['........', '........', '......kk', '...k.kGg', '..kGkGgg', '.kGggGgg', '.kGggkkk', 'kGggkrrr', 'kGggkrkk', 'kGggkrrr', 'kGgggkkk', 'kGGggggg', '.kGGgggg', '.kkGGGGG', '..kkkkkk', '........'],
  eel: ['....kkkk', '...kTttt', '..kTtttt', '..kTkwtt', '..kTkktt', '..kTtttt', '..kTTwkw', '...kTkkk', '...kTtty', '...kTtty', '...kTtty', '...kTtty', '..kkTtty', '.kNkTTtt', 'kNNNkkkk', '.kkkkkkk'],
  jelly: ['........', '....kkkk', '..kkpppp', '.kpppwpp', '.kppwppp', 'kppppppp', 'kppkpppp', 'kPppppkp', 'kPPppppp', '.kkkkkkk', '..kP.kP.', '..kP.kP.', '...kP.kP', '..kP.kP.', '..k...k.', '........'],
  bigcrab: ['......kk........', '....kkook.......', '...kooook..kkk..', '..koookk...kwwk.', '..kook.....kwkk.', '..kooOk.....kkk.', '..kkoOkk...kkook', '....kkOkkkkooooo', '......kkoooooooo', '.....koooyyooooo', '..kkkooyyooooooo', '.kOOkoooooooyyoo', 'kOkkOOoooooooooo', 'kk.kOOOooookwkwk', '.kkOkOOOoookkkkk', 'kOOkkkOOOOOOOOOO', 'kOk.kOkkOOOOOOOO', 'kk..kOk.kkkkkkkk', '....kOk..kOk....', '.....kk...kk....'],
  moray: ['.....kkkkkkk', '...kkTTttttt', '..kTTttttttt', '..kTtttttttt', '.kTtkyyktttt', '.kTtkykktttt', '.kTttkkttttt', '.kTTtttttktt', '.kTTTttttttt', '.kRRRRRRRRRR', '.kwRwRwRwRwR', '.kRRRRRRRRRR', '.kwkwkwkwkwk', '.kTTTTTTTTTT', '..kTTttttttt', '..kTTttyyyyy', '...kTttyyyyy', '...kTttyyyyy', '...kTttyyyyy', '..kkTTtyyyyy', '.kNNkTttyyyy', 'kNnnnkTTTTTT', 'kNNnnnkkkkkk', '.kkNNNNNNNNN', '...kkkkkkkkk']
};
const SIDE = ['................', '....kkkkkk......', '...khhhhhhk.....', '..khhhhhhhhk....', '..khhhhhhhhk....', '..khhhhsssk.....', '..khhhssksk.....', '..kkhsssksk.....', '....kssssk......', '....kcccck......', '...kcccccck.....', '...kccscdck.....', '...kddsddk......', '....kcccck......', '....kNNNNk......', '....kkkkkk......'];
const WHO = {
  hero: { h: '#3a2c3c', c: '#c0453e', d: '#7d2738' }, juna: { h: '#d58a3c', c: '#3f8f8a', d: '#235b62' }, tam: { h: '#b8b4ae', c: '#7a6a58', d: '#4c4138' }, guard: { h: '#7c88a0', c: '#47506e', d: '#2b3048' }, merrow: { h: '#20202c', c: '#54306a', d: '#2f1a42' }, clerk: { h: '#8a6a48', c: '#a89a80', d: '#6c604e' }, old: { h: '#e4e0d4', c: '#3c5a80', d: '#223a58' }, woman: { h: '#5a2e24', c: '#c08a3a', d: '#845424' }, man: { h: '#2e2620', c: '#5c7a3c', d: '#3a5228' }, kid: { h: '#e0b050', c: '#5aa0c8', d: '#33698c' }, orla: { h: '#c8ccd8', c: '#7a3a5a', d: '#4c2038', s: '#a8704c' }, bram: { h: '#6a3420', c: '#3a4a5c', d: '#c8323a', s: '#c98d62' }
};
const cv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
function sprite(rows, half, pal = {}, flat) {
  const full = half ? rows.map(r => r + [...r].reverse().join('')) : rows, c = cv(full[0].length, full.length), x = c.getContext('2d');
  full.forEach((r, j) => [...r].forEach((q, i) => { if (q !== '.') { x.fillStyle = flat || pal[q] || PAL[q]; x.fillRect(i, j, 1, 1); } })); return c;
}
const mirror = c => { const o = cv(c.width, c.height), x = o.getContext('2d'); x.translate(c.width, 0); x.scale(-1, 1); x.drawImage(c, 0, 0); return o; };
const SP = {}, white = {};
function feet(c, side, f) { const o = cv(16, 16), x = o.getContext('2d'); x.drawImage(c, 0, 0); if (side) { x.clearRect(0, 14, 16, 2); x.fillStyle = PAL.k; if (f) { x.fillRect(3, 14, 4, 2); x.fillRect(9, 13, 4, 2); } else { x.fillRect(5, 14, 5, 2); } } else { const l = f ? 0 : 8; x.clearRect(l, 14, 8, 2); x.fillStyle = PAL.k; x.fillRect(l + (f ? 4 : 1), 14, 3, 1); } return o; }
function people(k, p) {
  const s = sprite(HALF.front, 1, p), n = sprite(HALF.back, 1, p), e = sprite(SIDE, 0, p);
  SP[k] = { s: [s, feet(s, 0, 0), s, feet(s, 0, 1)], n: [n, feet(n, 0, 0), n, feet(n, 0, 1)], e: [e, feet(e, 1, 0), e, feet(e, 1, 1)] }; SP[k].w = SP[k].e.map(mirror);
}
function makeArt() {
  for (const [k, p] of Object.entries(WHO)) people(k, p);
  people('echo', { h: '#2c6f9c', c: '#8cc8e4', d: '#4f93b8', s: '#c8f0ff', N: '#2c6f9c' });
  const one = (k, r, p) => { SP[k] = sprite(HALF[r], 1, p); white[k] = sprite(HALF[r], 1, {}, '#fff'); };
  one('a', 'crab'); one('b', 'shell'); one('c', 'spit'); one('d', 'eel'); one('j', 'jelly'); one('X', 'bigcrab'); one('Y', 'moray'); one('pet', 'crab', { o: '#7ac0d8', O: '#3f7c98', y: '#d9443f' });
  if (typeof WHO2 !== 'undefined') for (const [k, p] of Object.entries(WHO2)) people(k, p);
  if (typeof ART2 !== 'undefined') for (const [k, a] of Object.entries(ART2)) { SP[k] = sprite(a.rows, a.half, a.pal); white[k] = sprite(a.rows, a.half, {}, '#fff'); }
  if (SP.toll) for (const d of 'nesw') for (const c of new Set(SP.toll[d])) { const x = c.getContext('2d'), R = (a, b, w, h, q) => { x.fillStyle = q; x.fillRect(a, b, w, h); }; R(3, 0, 10, 10, PAL.k); R(2, 2, 12, 7, PAL.k); R(4, 1, 8, 8, '#c8963c'); R(3, 3, 10, 5, '#c8963c'); R(4, 1, 6, 2, '#f0cc70'); if (d !== 'n') { const o = d === 's' ? 5 : d === 'e' ? 8 : 3; R(o, 3, 6, 5, PAL.k); R(o + 1, 4, 4, 3, '#58c8c0'); R(o + 1, 4, 1, 1, '#fff'); } }
  if (typeof ART2 !== 'undefined') { SP.twinsred = mirror(sprite(ART2.twins.rows, ART2.twins.half, { ...ART2.twins.pal, t: '#d9443f', T: '#8e2535' })); white.twinsred = mirror(white.twins); }
  { const mk = c => { const o = cv(26, 44), x = o.getContext('2d'), R = (a, b, w, h, q) => { x.fillStyle = c || q; x.fillRect(a, b, w, h); }; R(11, 0, 5, 34, '#17131f'); R(12, 1, 3, 32, '#8a5f3c'); R(12, 1, 1, 32, '#b98654'); R(8, 6, 11, 3, '#17131f'); R(9, 7, 9, 1, '#9aa4ac'); for (const [a, b, r] of [[7, 34, 6], [18, 33, 6], [13, 38, 6], [12, 28, 5], [17, 25, 3], [9, 24, 3]]) { x.fillStyle = c || '#17131f'; x.beginPath(); x.arc(a, b, r + 1, 0, 7); x.fill(); if (c) continue; x.fillStyle = '#b7a9a0'; x.beginPath(); x.arc(a, b, r, 0, 7); x.fill(); x.fillStyle = '#e9ddd0'; x.beginPath(); x.arc(a - 1, b - 1, r * .55, 0, 7); x.fill(); x.fillStyle = '#4c3c44'; x.fillRect(a - 1, b - 1, 2, 2); } return o; }; SP.harpoon = mk(); white.harpoon = mk('#fff'); }
  SP.jl = sprite(HALF.jelly, 1, { p: '#fff6b0', P: '#f0b040' }); SP.bx = sprite(HALF.shell, 1, { p: '#caa8a0', P: '#7c5a66', w: '#17131f' }); white.h = sprite(HALF.front, 1, {}, '#fff');
}
const TH = {
  pit: { f: '#5b5a6e', f2: '#4f4e62', w: '#8b8aa2', w2: '#3a384e', w3: '#2a283a', v: '#0e0c18' },
  flats: { f: '#cdb489', f2: '#b89c74', w: '#8d6f8e', w2: '#5e4669', w3: '#40304d', v: '#241a38' },
  deep: { f: '#8f9a9c', f2: '#7c878c', w: '#63608c', w2: '#403c68', w3: '#2a2748', v: '#120e26' },
  in: { f: '#a8784c', f2: '#946640', w: '#d8c08c', w2: '#6e4a34', w3: '#4c3226', v: '#17131f' },
  wreck: { f: '#7a5a48', f2: '#694b3d', w: '#a07850', w2: '#4a3430', w3: '#342428', v: '#0c1420' },
  light: { f: '#3f4668', f2: '#373d5c', w: '#7880b0', w2: '#262a48', w3: '#1a1c34', v: '#07060f' }
};
TH.pit.style = 'stone'; TH.light.style = 'stone'; TH.flats.style = TH.deep.style = 'sand'; TH.in.style = TH.wreck.style = 'wood';
const theme = () => (G.m.theme && (TH[G.m.theme] || G.m.theme)) || (S.area === 'flats' && S.y > 1 && S.x !== 0 ? TH.deep : (AREA[S.area] || {}).theme || TH[S.area] || TH.pit);
function paint() {
  const c = cv(160, 128), x = c.getContext('2d'), th = PT.th || theme(), R = (a, b, w, h, q) => { x.fillStyle = q; x.fillRect(a, b, w, h); };
  let sd = (S.x * 31 + S.y * 57 + S.area.length * 13) | 0; const rn = n => (sd = (sd * 1103515245 + 12345) & 0x7fffffff, (sd >> 8) % n);
  const wood = th.style === 'wood', sand = th.style === 'sand', flat = th.style === 'smooth', g = G.g, A = i => g[i] || '#';
  for (let i = 0; i < 80; i++) {
    const X = i % 10 * 16, Y = (i / 10 | 0) * 16, t = g[i];
    R(X, Y, 16, 16, th.f);
    if (wood) { for (let j = 3; j < 16; j += 4) R(X, Y + j, 16, 1, th.f2); R(X + rn(12), Y + rn(4) * 4, 1, 3, th.f2); }
    else if (sand) for (let j = 0; j < 3; j++) { const a = rn(11), b = rn(14); R(X + a, Y + b, 4, 1, th.f2); R(X + a + 1, Y + b + 1, 2, 1, th.f2); }
    else if (flat) { if (!rn(3)) R(X + rn(10), Y + rn(14), 5, 1, th.f2); }
    else { R(X, Y + 15, 16, 1, th.f2); R(X + (i / 10 & 1 ? 15 : 7), Y, 1, 16, th.f2); if (!rn(5)) R(X + rn(12), Y + rn(12), 3, 2, th.f2); }
    if (t === ',') { R(X + 4, Y + 9, 3, 2, th.w); R(X + 9, Y + 5, 4, 3, th.w); R(X + 9, Y + 8, 4, 1, th.w2); }
    if (t === '#' || t === 'S' || t === 'N' || t === 'Q') {
      const low = PT.low || '#SNDQ'.includes(A(i + 10)) || Y === 112;
      if (sand) { R(X, Y, 16, 16, th.w2); for (let j = 0; j < 4; j++) { const a = rn(10), b = rn(10); R(X + a, Y + b, 6, 4, th.w); R(X + a, Y + b + 4, 6, 1, th.w3); } if (!low) R(X, Y + 13, 16, 3, th.w3); }
      else if (low) { R(X, Y, 16, 16, th.w2); R(X + 1, Y + 1, 14, 14, th.w3); R(X + 2, Y + 2, 12, 11, th.w2); }
      else { R(X, Y, 16, 5, th.w); R(X, Y + 5, 16, 11, th.w2); R(X, Y + 9, 16, 1, th.w3); R(X + 7, Y + 5, 1, 4, th.w3); R(X + 2, Y + 10, 1, 5, th.w3); R(X + 12, Y + 10, 1, 5, th.w3); R(X, Y + 15, 16, 1, th.v); }
      if (t === 'Q') { R(X + 7, Y + 4, 1, 4, th.v); R(X + 8, Y + 7, 2, 1, th.v); R(X + 5, Y + 8, 3, 1, th.v); R(X + 9, Y + 8, 1, 4, th.v); }
      else if (t !== '#') { R(X, Y, 16, 16, th.v); for (let j = 1; j < 16; j += 4) { R(X + j, Y, 2, 16, PAL.m); R(X + j + 1, Y, 1, 16, PAL.M); } R(X, Y + 6, 16, 2, PAL.M); }
    }
    if (t === 'D') { R(X, Y, 16, 16, PAL.N); R(X + 1, Y + 1, 14, 14, PAL.n); R(X, Y + 3, 16, 2, PAL.M); R(X, Y + 11, 16, 2, PAL.M); if (X === 64) R(X + 13, Y + 6, 3, 4, PAL.y); else R(X, Y + 6, 3, 4, PAL.y); }
    if ('EFG'.includes(t)) { R(X, Y, 16, 16, sand ? '#7a5238' : th.v); R(X + 2, Y + 2, 12, 14, '#0e0a14'); R(X + 3, Y + 11, 10, 5, th.style === 'wood' && Y > 100 ? '#e0c890' : '#3a2a30'); }
    if (t === 'H') { const roof = PT.low || 'HEFG'.includes(A(i + 10)); if (roof) { R(X, Y, 16, 16, '#7a3f3a'); for (let j = 0; j < 16; j += 4) { R(X, Y + j + 3, 16, 1, '#56282c'); R(X + (j & 4 ? 4 : 11), Y + j, 1, 3, '#56282c'); } } else { R(X, Y, 16, 16, '#9a6c48'); for (let j = 3; j < 16; j += 4) R(X, Y + j, 16, 1, '#744c34'); R(X + 5, Y + 4, 6, 6, '#2a2030'); R(X + 6, Y + 5, 4, 4, '#f4cf62'); } }
    if (t === '~' || t === 'h') { if (t === '~') { R(X, Y, 16, 16, th.v); if (!'~'.includes(A(i - 10))) { R(X, Y, 16, 3, th.w2); R(X, Y + 3, 16, 1, th.w3); } if (!rn(3)) R(X + rn(14), Y + 5 + rn(9), 1, 1, th.w); } else { R(X + 1, Y + 3, 14, 10, th.w3); R(X + 3, Y + 5, 10, 7, '#07060f'); } }
    if (t === 'P') { R(X + 5, Y + 1, 6, 14, PAL.N); R(X + 6, Y + 1, 3, 13, PAL.n); R(X + 4, Y + 4, 8, 2, PAL.m); R(X + 4, Y + 6, 8, 1, PAL.M); R(X + 3, Y + 14, 10, 2, th.f2); }
    if (t === 'A') { R(X + 6, Y + 3, 5, 13, '#5a4638'); R(X + 7, Y + 3, 2, 12, '#8a6e54'); R(X + 1, Y + 5, 6, 2, '#5a4638'); R(X + 1, Y + 1, 2, 5, '#5a4638'); R(X + 10, Y + 7, 5, 2, '#5a4638'); R(X + 13, Y + 2, 2, 6, '#5a4638'); R(X + 8, Y, 2, 4, '#5a4638'); R(X + 4, Y + 14, 9, 2, '#3e3028'); }
    if (t === 'K') { for (let j = 0; j < 4; j++) { R(X + j * 4, Y, 4, 16, j % 2 ? '#24543e' : '#2f6a4a'); R(X + j * 4 + 1, Y + rn(4), 1, 10, '#5a9a66'); R(X + j * 4 + 2, Y + 4 + rn(6), 2, 3, '#173c2e'); } }
    if (t === 'I') { R(X, Y, 16, 16, '#5a9cc8'); R(X + 1, Y + 1, 14, 13, '#a8dcf4'); R(X + 3, Y + 3, 4, 1, '#fff'); R(X + 3, Y + 4, 1, 4, '#fff'); R(X + 9, Y + 8, 4, 1, '#5a9cc8'); }
    if (t === 'W') { R(X, Y, 16, 16, '#265a80'); for (let j = 0; j < 3; j++) R(X + rn(10), Y + 2 + j * 5, 5, 1, '#4f93b8'); if (A(i - 10) !== 'W') R(X, Y, 16, 3, th.w3); }
    if (t === 'w') { R(X, Y, 16, 16, '#8cc8e4'); R(X + 2, Y + 4, 6, 1, '#d8f4ff'); R(X + 8, Y + 10, 5, 1, '#d8f4ff'); }
    if (t === 'B' || t === 'J') { R(X + 4, Y + 8, 8, 7, PAL.M); R(X + 2, Y + 6, 12, 3, PAL.m); R(X + 5, Y + 14, 6, 2, PAL.k); if (t === 'B') R(X + 4, Y + 5, 8, 1, PAL.k); }
    if (t === 'X') { R(X, Y, 16, 16, th.w3); R(X + 1, Y + 1, 14, 11, th.w); R(X + 1, Y + 12, 14, 3, th.w2); R(X + 4, Y + 4, 8, 5, th.w2); R(X + 5, Y + 5, 6, 3, th.w); }
    if (t === 'z') { R(X + 2, Y + 2, 12, 12, th.w3); R(X + 3, Y + 3, 10, 10, PAL.y); R(X + 5, Y + 5, 6, 6, '#a07830'); }
    if (t === 'V') { R(X + 1, Y + 1, 14, 14, th.f2); for (const [a, b] of [[4, 4], [11, 4], [4, 11], [11, 11]]) R(X + a - 1, Y + b - 1, 2, 2, th.v); }
    if (t === 'p') { R(X + 2, Y + 1, 12, 14, th.w3); R(X + 3, Y + 1, 9, 13, th.w2); R(X + 4, Y + 1, 3, 13, th.w); R(X + 1, Y, 14, 3, th.w); R(X + 1, Y + 13, 14, 3, th.w2); }
    if (t === 'x') { R(X + 2, Y + 2, 12, 13, PAL.k); R(X + 3, Y + 3, 10, 11, PAL.n); R(X + 5, Y + 3, 3, 11, '#b07a50'); R(X + 3, Y + 5, 10, 1, PAL.M); R(X + 3, Y + 11, 10, 1, PAL.M); }
    if (t === 'l') { R(X + 7, Y + 5, 2, 10, PAL.M); R(X + 5, Y + 14, 6, 2, PAL.M); R(X + 4, Y, 8, 7, PAL.k); R(X + 5, Y + 1, 6, 5, PAL.y); R(X + 6, Y + 2, 3, 2, PAL.w); }
    if (t === 'n') { R(X, Y, 16, 16, PAL.k); R(X, Y + 2, 16, 12, PAL.M); R(X, Y + 3, 16, 4, PAL.m); R(X + 4, Y + 1, 3, 14, '#8e98b0'); R(X + 12, Y + 1, 2, 14, '#4a526c'); R(X + 5, Y + 9, 1, 2, PAL.k); }
    if (t === 'T') { R(X + 1, Y + 3, 14, 12, th.w3); R(X + 2, Y + 1, 12, 11, th.w2); R(X + 3, Y + 1, 8, 6, th.w); }
    if (t === 'R') { R(X, Y, 16, 16, th.w3); R(X + 1, Y + 1, 14, 13, '#9c8c98'); R(X + 1, Y + 11, 14, 3, '#74667a'); R(X + 7, Y + 1, 1, 5, th.w3); R(X + 8, Y + 5, 3, 1, th.w3); R(X + 5, Y + 6, 3, 1, th.w3); R(X + 5, Y + 7, 1, 5, th.w3); R(X + 10, Y + 6, 1, 4, th.w3); }
    if (t === 'i') { R(X + 2, Y + 12, 12, 3, '#6d6880'); R(X + 3, Y + 8, 10, 4, '#a7a2b4'); R(X + 5, Y + 5, 6, 3, '#8a8498'); R(X + 6, Y + 2, 4, 3, '#c6c2d0'); R(X + 3, Y + 11, 10, 1, '#5a5468'); }
    if (t === 'r') { R(X + 5, Y, 5, 16, '#e8e0cc'); R(X + 9, Y, 2, 16, '#b0a690'); R(X + 4, Y + 13, 8, 3, '#b0a690'); }
    if (t === 'o') { R(X + 3, Y + 4, 10, 10, PAL.k); R(X + 4, Y + 3, 8, 11, '#b56a42'); R(X + 5, Y + 4, 2, 8, '#dc9660'); R(X + 5, Y + 2, 6, 2, '#6c3a2c'); }
    if (t === 'k') { for (let j = 0; j < 4; j++) { const a = X + 1 + j * 4, h = rn(3); R(a, Y + h, 3, 16 - h, sand && S.y > 1 ? '#4a6a4c' : '#7a7c3c'); R(a, Y + h, 1, 16 - h, sand && S.y > 1 ? '#6c9462' : '#a8a656'); } }
    if (t === 'C' || t === 'O') { R(X + 1, Y + 3, 14, 11, PAL.k); R(X + 2, Y + 4, 12, 9, PAL.n); R(X + 2, Y + 7, 12, 1, PAL.k); R(X + 7, Y + 6, 2, 4, PAL.y); if (t === 'O') { R(X + 2, Y + 4, 12, 4, '#0e0a14'); } else R(X + 2, Y + 4, 12, 1, '#b8845c'); }
    if (t === 's') { R(X + 7, Y + 9, 2, 6, PAL.N); R(X + 2, Y + 2, 12, 8, PAL.k); R(X + 3, Y + 3, 10, 6, PAL.n); R(X + 4, Y + 4, 7, 1, PAL.w); R(X + 4, Y + 6, 5, 1, PAL.w); }
    if (t === 'f') { R(X + 2, Y + 11, 12, 3, PAL.N); R(X + 4, Y + 12, 8, 2, PAL.n); }
    if (t === 't') { const books = S.area === 'light' || G.m.books; R(X, Y + 1, 16, 14, PAL.N); if (books) { for (let j = 0; j < 7; j++) R(X + 1 + j * 2, Y + 3, 2, 10, [PAL.b, PAL.R, PAL.g, PAL.y, PAL.T, PAL.P][rn(6)]); } else { R(X + 1, Y + 2, 14, 8, '#c08a58'); R(X + 4, Y + 4, 4, 3, PAL.w); } }
    if (t === 'u') { R(X + 1, Y + 1, 14, 14, PAL.N); R(X + 2, Y + 2, 12, 4, PAL.w); R(X + 2, Y + 6, 12, 8, PAL.b); R(X + 2, Y + 6, 12, 1, PAL.w); }
    if (t === 'm') { R(X, Y + 1, 16, 14, PAL.N); R(X + 1, Y + 2, 14, 10, '#cdb489'); R(X + 3, Y + 4, 2, 2, PAL.r); R(X + 8, Y + 6, 2, 2, PAL.r); R(X + 11, Y + 3, 2, 3, PAL.k); }
    if (t === 'y') { R(X, Y + 4, 16, 11, PAL.N); R(X + 1, Y + 4, 14, 7, PAL.n); R(X + 4, Y + 4, 8, 6, PAL.w); R(X + 8, Y + 4, 1, 6, PAL.M); }
    if (t === 'q') { R(X + 4, Y + 11, 8, 4, PAL.M); R(X + 6, Y + 2, 4, 9, G.sw ? PAL.y : PAL.p); R(X + 5, Y + 4, 6, 5, G.sw ? PAL.y : PAL.p); R(X + 6, Y + 3, 1, 5, PAL.w); }
  }
  return c;
}
