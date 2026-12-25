const TEN = ['PERRIN', 'MAUD', 'JOSS', 'LINNET', 'HOLLIS', 'NELL', 'IVO', 'CORRIE', 'WREN', 'ANSEL'];
const found = () => TEN.filter((n, i) => FL('bot' + (i + 1)));
const PAPER = {
  1: ['flats', 0, 1, 68, '"They asked me nicely, so I went. I\'m a baker, I don\'t know what they thought I\'d do. I got as far as the big rocks."', '"If you find this, turn round. It\'s only rocks. Yours, Perrin."'],
  2: ['flats', 1, 2, 18, '"MAUD. In capitals, so there\'s no mistake."', '"I can\'t swim, so this is the ideal sea for me. Tell my sister she can have the blue dress. She\'s wearing it anyway."'],
  7: ['wreck', 3, 1, 68, '"Is there meant to be bread? I was told there\'s always bread. I looked all over, and then the candle went."', '"If you find it, have mine. Ivo."'],
  10: ['light', 1, 1, 68, '"I sat down to get my breath, and I\'ve gone right off getting up. It\'s a nice enough room."', '"I was everybody\'s tenth. I was my mum\'s first. Ansel."'],
  4: ['drain', 1, 0, 62, '"I worked the whole thing out. Then I worked out that nobody would believe me. Then I ran."', '"It\'s no use being clever by yourself. Linnet."'],
  9: ['cistern', 1, 3, 41, '"I\'ve got a tune, and no words for it. It goes up for a bit, and then it comes down for a bit. That\'s all it does."', '"It\'s the best one I ever made. I don\'t know where I got it. Wren."'],
  3: ['organ', 1, 2, 58, '"I\'m not lost. I know exactly where I am. It\'s just that it all slopes one way, and it isn\'t the way home."', '"Joss. Not lost."'],
  8: ['hulls', 3, 3, 48, '"This is my last bit of paper, so. I was scared the whole way. And I went the whole way."', '"I\'d like both of those written down. Corrie."'],
  5: ['deep', 1, 2, 12, '"It\'s my birthday. I\'ve saved a biscuit. There\'s nobody to say it, so I\'ve said it to the biscuit."', '"Many happy returns, Hollis."'],
  6: ['bed', 1, 1, 12, '"I know it won\'t float. There\'s nothing to float on. I\'m going to throw it anyway, because that\'s what you do with a bottle."', '"If there\'s ever a sea again, wouldn\'t that be something. Nell."']
};
for (const [n, [a, x, y, i, ...page]] of Object.entries(PAPER)) {
  const m = MAPS[a][x + ',' + y], f = 'bot' + n; m.g[i] = '1'; m.npc = { 1: { s: 'bottle', still: 1, talk: f, if: () => !FL(f) } };
  EV[f] = () => {
    const first = !found().length, juna = S.act === 1 && S.mate === 'juna';
    say([first ? 'A bottle, with a cork in it and a bit of paper. It\'s come to rest here, the way everything rolls, until it stops.' : 'Another bottle, with a bit of paper in it.', ...page, ...(first ? ['It isn\'t to anybody. You put it in your pocket. Now it\'s to you.'] : []), ...(juna && first ? ['Juna looks at the paper for a long time.', 'Juna|I didn\'t know they wrote things.'] : [])], () => {
      S.flags[f] = 1; G.npcs = G.npcs.filter(o => o.talk !== f); sfx('item'); pop(G.p.x, G.p.y - 14, TEN[n - 1]);
      if (found().length === 10) say(['Ten bottles. They knock together when you walk.', 'It\'s a small noise. It\'s a bit like company.']);
    });
  };
}
const more = (k, f, at) => { const old = EV[k]; EV[k] = function (...a) { const d = G.dlg, r = old.apply(this, a), l = f(); if (l && G.dlg && G.dlg !== d) { const L = G.dlg.lines = [...G.dlg.lines]; L.splice(at === undefined ? L.length : at, 0, ...l); } return r; }; };

more('juna2', () => found().length && ['You put what you found on the desk. She turns the bottles round, one at a time, to read them.', 'Juna|I never asked what they were called. I thought it would make it harder.', 'Juna|It should have been harder.'], 1);
more('a4_s_stones', () => { const n = found().length; return n && (n === 10 ? ['Ten of them have got a bottle stood on top.', 'PERRIN. MAUD. JOSS. LINNET. HOLLIS. NELL. IVO. CORRIE. WREN. ANSEL.', 'When the water\'s high enough, they float. Nell\'s goes first.'] : [n === 1 ? 'One of them has got a bottle stood on top.' : 'Some of them have got a bottle stood on top. You count ' + n + '.', 'The rest have a clean flat stone, where a bottle would go.']); });
more('a4_n_stones', () => found().length && ['There are bottles stood along the top. She\'s put a candle end in every one, so people can see where the wall is.']);
more('a4_s_guard', () => FL('leg') ? ['Guard|There was a leg gone, mind. I\'ve thought about that leg for a long time.', 'He holds out the other one. You split it.'] : FL('noleg') && ['Guard|You left me the whole bird. A man on the run. I told my wife about that.', 'Guard|That\'s why I opened the rest of them, when it came to it. I thought, well. He could have.']);
more('a4_n_guard', () => FL('noleg') && ['Guard|You left me my supper, that time. I\'m only returning the plate.']);
more('a4_s_orla', () => FL('tambread') && ['You tell her he gave you the big half.', 'Orla|He always did. He\'d hold it behind his back, so you couldn\'t argue.']);
more('a4_s_fisher', () => FL('supper') && ['The guest from the inn is going along the wall with a pan and a ladle. He\'s feeding everybody. He won\'t take a shell for it.', 'Guest|Somebody I\'d never met once bought me my supper. It gives you ideas.']);
more('a4_n_cook', () => FL('supper') && ['The guest from the inn comes by with a pan of soup. His hands are shaking, and he doesn\'t spill any.', 'Guest|You bought me a supper once. I\'m only passing it on.']);
more('inn', () => {
  if (S.act < 3 || !FL('supper') || FL('supperback')) return;
  S.flags.supperback = 1; S.max += 2; S.hp = S.max;
  return ['The guest catches your sleeve. He\'s got a jar of sea-honey, with a ribbon round it.', 'Guest|You paid for my supper and you didn\'t even stay to be thanked. I\'ve been carrying this about for weeks.', 'You gain a whole heart, for good.'];
});

EV.cell11 = () => say(['Cell Eleven. The door\'s been taken off. You\'ve been walked past it every day, and nobody ever said the number.', 'There\'s a thread of red wool caught on the bed.', 'Scratched next to the pillow: "PEOPLE I OWE". There\'s nothing under it yet.']);

{
  const base = foe, hit = takeHit, LUNGE = new Set(['a', 'slugling', 'b', 'hermit', 'X', 'g', 'diver', 'statue', 'moth', 'urn', 'ray', 'slug', 'Z']), RUN = new Set(['b', 'hermit', 'X']);
  const dodgeable = e => LUNGE.has(e.k) || e.def && e.mv && ['charge', 'ring', 'slash', 'dive'].includes(e.mv.m);
  const flame = e => { let best = 76, to; G.g.forEach((c, i) => { if (!'fJl'.includes(c)) return; const x = i % 10 * 16 + 8, y = (i / 10 | 0) * 16 + 8, d = hyp(x - e.x, y - e.y); if (d < best) { best = d; to = [x, y]; } }); return to; };
  const crash = (e, r, dmg) => { for (const o of [...G.ents]) if (o !== e && !o.big && !o.burrow && !o.dead && !e.met.has(o) && hyp(o.x - e.x, o.y - e.y) < r) { e.met.add(o); pop(o.x, o.y - 12, 'CRASH!'); hurt(o, dmg, { shot: 1 }, e.x, e.y); o.stun = Math.max(o.stun, 90); o.tell = 0; } };
  foe = function (e) {
    const p = G.p, act = e.act, tell = e.tell; base(e); if (G.dlg || G.over || e.dead) return;
    if (e.tell > 0 && !(tell > 0)) e.from = [p.x, p.y];
    if (e.act > 0) {
      if (!(act > 0)) {
        e.met = new Set(); e.close = 0;
        if (e.k === 'moth') { const f = flame(e); if (f) { const d = hyp(f[0] - e.x, f[1] - e.y) || 1; e.v = [(f[0] - e.x) / d * 2.3, (f[1] - e.y) / d * 2.3]; e.lure = f; } }
        if (e.k === 'diver' && [16, 26].some(r => '#TRpnXQH'.includes(at(e.x + e.dir[0] * r, e.y + e.dir[1] * r) || '#'))) e.jam = 1;
        if (e.k === 'slug') crash(e, 24, 4);
      }
      if (RUN.has(e.k) || e.def && e.mv && e.mv.m === 'charge') crash(e, e.big ? 22 : 14, 5);
      if (p.inv > 0) e.close = -1; else if (!e.close && hyp(p.x - e.x, p.y - e.y) < (e.big ? 44 : 32)) e.close = 1;
      if (e.lure && hyp(e.lure[0] - e.x, e.lure[1] - e.y) < 17) { pop(e.x, e.y - 12, 'BURNED!'); e.lure = null; hurt(e, 9, { shot: 1 }, e.x, e.y + 1); }
    } else if (act > 0) {
      e.lure = null; if (e.jam) { e.jam = 0; e.rec = 110; pop(e.x, e.y - 12, 'STUCK!'); }
      if (dodgeable(e) && e.close === 1 && p.inv <= 0 && e.from && hyp(p.x - e.from[0], p.y - e.from[1]) > 10) { G.will = 1; pop(p.x, p.y - 14, 'DODGED'); ring(p.x, p.y, 16, '#8fd4ff'); sfx('blip'); }
    }
  };
  takeHit = function (...a) {
    const was = G.over; hit(...a); if (!G.over || was || bossKey() !== 'a4_tide') return;
    const L = found(), n = S.held = S.held && S.held.t === S.falls - 1 ? S.held : { t: S.falls - 1, n: 0 };
    if (n.n >= L.length) return;
    S.falls--; S.tries.a4_tide--; G.over = 0; S.hp = Math.ceil(S.max / 2); G.p.inv = 130; G.shots = []; G.haz = []; pop(G.p.x, G.p.y - 16, L[n.n++]); ring(G.p.x, G.p.y, 60, '#58c8c0'); sfx('mend');
    for (const e of G.ents) { e.stun = Math.max(e.stun, 70); e.tell = e.act = 0; }
    if (!FL('held')) { S.flags.held = 1; say(['You go down.', 'Something gets you under the arms, and stands you up again. It does it carefully, the way you\'d lift a tray of loaves.', 'The sea remembers everyone it ever met. It turns out you do, too.']); }
  };
}

const TUNES_ = {
  juna: {
    key: 'G', bpm: 96, form: 'A B', echo: .25, lead: { duty: .25, vol: .062, dec: .3, sus: .6, vib: 8 }, harm: { duty: .125, vol: .032, dec: .15, sus: .2 }, bass: { vol: .12, dec: .3, sus: .6 },
    A: { chords: 'G D/F# Em C G/B Am D G', harm: '0.1.2.1.', bass: '0---2---', drum: 'h...h.h.', lead: 'b4 - d5 - g5 - f#5 d5|a4 - - - d5 - - -|g4 - b4 - e5 - d5 b4|c5 - - - - - . .|d5 - b4 - g4 - b4 d5|c5 - e5 - a4 - c5 -|b4 - a4 - f#4 - a4 -|g4 - - - - - . .' },
    B: { chords: 'C G Am Em C G/B D D', harm: '2.1.0.1.', bass: '0---2---', drum: 'k...h...', lead: 'e5 - - d5 c5 - e5 -|d5 - - - b4 - - -|c5 - - b4 a4 - c5 -|b4 - - - g4 - - -|e5 - g5 - e5 - c5 -|d5 - - b4 g4 - b4 -|a4 - - - d5 - - -|f#5 - - - - - . .' }
  },
  bram: {
    key: 'C', bpm: 116, form: 'A', echo: .1, lead: { duty: .5, vol: .058, dec: .2, sus: .5, vib: 7 }, harm: { duty: .25, vol: .032, dec: .08, sus: .2 }, bass: { vol: .15, dec: .15, sus: .4 },
    A: { chords: 'C F G C Am F G C', harm: '..1...2.', bass: '0...2...', drum: 'k.h.s.h.', lead: 'g4 - c5 c5 e5 - d5 c5|a4 - c5 - f5 - - -|g5 - f5 e5 d5 - b4 -|c5 - - - g4 - . .|a4 - c5 - e5 - d5 c5|f5 - e5 d5 c5 - a4 -|g4 - b4 - d5 - f5 -|e5 - d5 - c5 - . .' }
  },
  odd: {
    key: 'F', bpm: 132, form: 'A', echo: .1, lead: { duty: .125, vol: .07, dec: .15, sus: .4, vib: 5 }, harm: { duty: .5, vol: .026, dec: .07, sus: .15 }, bass: { vol: .14, dec: .12, sus: .3 },
    A: { chords: 'F Bb C F Dm Gm C F', harm: '.1.2.1.2', bass: '0.2.0.2.', drum: 'k.h.k.hh', lead: 'f4 a4 c5 a4 f4 a4 c5 -|d5 - c5 bb4 a4 - g4 -|e4 g4 bb4 g4 c5 - bb4 -|a4 - c5 - f5 - . .|d5 - a4 - f4 - a4 d5|bb4 - d5 - g5 - f5 d5|c5 - e5 - g5 - e5 c5|f5 - c5 - f4 - . .' }
  },
  ines: {
    key: 'Em', bpm: 66, form: 'A', echo: .4, lead: { duty: .5, vol: .05, dec: .9, sus: .6, vib: 9 }, harm: { duty: .125, vol: .032, dec: .3, sus: .15 }, bass: { vol: .12, sus: .7 },
    A: { chords: 'Em Cmaj7 G D/F# Em Am B7 Em', harm: '0.1.2.3.', bass: '0-------', drum: 'w...|....', lead: 'b4 - - - - - - -|b4 - - - - - - -|b4 - - - - - g4 -|a4 - - - - - f#4 -|g4 - - a4 b4 - e5 -|c5 - - b4 a4 - - -|f#4 - a4 - d#5 - b4 -|e4 - - - - - . .' }
  }
};
{
  const T = TUNES_, bend = (s, m) => s.replace(/([a-g])(\d)/g, (q, n, o) => (m[n] || n) + o), flat = { b: 'bb', e: 'eb', a: 'ab' };
  T.junalow = { ...T.juna, bpm: 58, echo: .5, form: 'A', lead: { ...T.juna.lead, duty: .5, vol: .05, dec: .8 }, A: { chords: 'Gm D/F# Eb Cm Gm/Bb Adim D Gm', harm: '0---2---', bass: '0-------', lead: bend(T.juna.A.lead, { e: 'eb', b: 'bb' }) } };
  T.bramfight = { ...T.bram, bpm: 158, lead: { ...T.bram.lead, duty: .25, vol: .072 }, A: { chords: 'Cm Fm Gm Cm Ab Fm Gm Cm', harm: '01210121', bass: '00300302', drum: 'k.h.s.h.k.k.s.h.', lead: bend(T.bram.A.lead, flat) } };
  T.oddgone = { ...T.odd, bpm: 54, echo: .5, lead: { ...T.odd.lead, dec: .6, vol: .055 }, A: { chords: T.odd.A.chords, harm: '0---', bass: '0-------', lead: T.odd.A.lead } };
  T.inesout = { ...T.ines, bpm: 80, echo: .25, A: { chords: 'E Amaj7 E/G# B/D# E F#m B7 E', harm: '0.1.2.1.', bass: '0---2---', drum: 'w...|....', lead: bend(T.ines.A.lead, { g: 'g#', c: 'c#' }) } };
}
function motif() {
  const a = S.area, who = s => G.npcs.some(n => n.s === s); if (G.m.tune === 'none') return;
  if (a === 'shore') return S.x === 0 && who('ines') && 'inesout';
  if (a === 'night' || a === 'keep') return;
  if (a === 'low' || a === 'light' && S.x === 5 && FL('model') && FL('ledger')) return 'junalow';
  if (a === 'sand' && FL('a3_oddgone')) return 'oddgone';
  if (who('odd') || a === 'pitch' && S.mate === 'odd') return 'odd';
  if (who('bram')) return 'bram';
  if (who('ines')) return 'ines';
  if (a === 'flats' && who('juna')) return 'juna';
}
if (typeof TUNES !== 'undefined') Object.assign(TUNES, TUNES_);

function cupful() {
  const [x, y] = G.grave || [80, 56]; let from = 0;
  G.npcs.push({ x, y, still: 1, get s() { const d = G.dlg; if (typeof frame === 'undefined' || !d || d.i < 1) return 'cup'; from = from || frame; const t = frame - from; return t < 270 && t % 90 < 58 ? 'cuplit' : 'cup'; } });
}
