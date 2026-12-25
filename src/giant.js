AREA.back = { name: 'something\'s back', tune: 'boss', out: 1, theme: { f: '#a08a68', f2: '#8d7757', w: '#d8c79c', w2: '#5e4c40', w3: '#40332e', v: '#5a4a3e', style: 'sand' } };
const ride = (y, rows, o = {}) => { scr('back', 0, y, { n: y ? '.' : 0, s: y < 2 ? '.' : 0 }, rows, o); const g = MAPS.back['0,' + y].g; g.forEach((c, i) => { if (c === '#') g[i] = '~'; }); };
ride(2, ['........', '.k....k.', '..a..k..', '....k...', '.k....a.', '........'], { enter: 'flatride' });
ride(1, ['.V.kk.V.', '.a......', 'V......V', '...a..a.', 'V......V', '.V....V.']);
ride(0, ['........', '........', '........', '........', '.k....k.', '........'], { boss: ['flat', 'flat'], intro: 'flathead' });
BOSS.flat = { name: 'The Harpoon', hp: 38, spr: 'harpoon', r: 11, speed: 0, armor: 1, xp: 10, tune: 'boss', at: [80, 58], end: 'flatend',
  moves: [{ m: 'lean', rec: 105 }, { m: 'wave', v: .85, rec: 105 }, { m: 'rain', n: 4, r: 12, rec: 105 }],
  half: [{ m: 'lean', rec: 90 }, { m: 'wave', v: 1, rec: 90 }, { m: 'rain', n: 5, r: 12, rec: 90 }] };
const leanTo = d => { G.lean = { d, warn: 46, t: 64 }; pop(80, 30, 'It leans...'); sfx('charge'); };
MOVE.lean = { tell: 20, go(e) { leanTo(rnd(1) < .5 ? -1 : 1); e.act = 112; } };
const juna = l => S.mate === 'juna' ? ['Juna|' + l] : [];
Object.assign(EV, {
  flatride() { S.flags.flatride = 1; say(['This isn\'t the ground.', 'It\'s a fish. It\'s a flat fish the size of a street, and you\'re standing on the tail end of it.', 'It must have lain down when the water went, and let the sand blow over. You\'ve walked across it before and said nothing.', ...juna('I thought they were all dead. I\'ve been thinking that for years.'), ...juna('Something\'s hurting it. Go up, towards the head. Mind yourself when it leans.')]); },
  flathead() { say(['Two eyes, each as wide as a cart, both looking at you.', 'Between them there\'s an old harpoon, sunk in deep. Forty years of shell have grown over it.', 'Every time it moves, it hurts. So it moves.', 'Break the shell. Hit it when the fish lies still.']); },
  flatend() { S.max += 2; S.hp = S.max; G.lean = null; G.calmed = 1; say(['The shell cracks off. You put both hands round the harpoon and lean back, and it comes out all at once, and you sit down.', 'Everything stops shaking.', ...juna('It wasn\'t trying to throw us off. It was trying to scratch.'), 'It turns by itself, very level, and carries you south. It doesn\'t seem to need telling where.', 'You gain a whole heart, for good.', 'It sets you down, shuffles until the sand covers it, and goes back to being the ground.']); }
});
HINT.unshift(() => S.area === 'back' ? S.y ? 'Go up its back, towards the head. When it leans, lean the other way.' : 'Hit the harpoon when the fish lies still. Between shakes, you get a good long moment.' : 0);
{
  const _tick = tick;
  tick = function (inp) {
    if (G.dlg || busy() || G.stop) return _tick(inp); const p = G.p, back = S.area === 'back';
    if (G.rouse) { G.rouse--; if (G.rouse < 60) G.shake = 12; if (G.rouse === 60) sfx('boom'); if (!G.rouse) { warp('back', 0, 2, 4, 5, 'n'); return; } inp = {}; p.inv = 9; }
    else if (S.area === 'flats' && S.x === 1 && S.y === 2 && S.act < 4 && !FL('flat') && has('chain') && p.y > 58 && !p.atk && !G.hook) { G.rouse = 170; for (const e of G.ents) puff(e.x, e.y, '#c8b890', 10); G.ents = []; G.shots = []; G.shake = 8; sfx('boom'); inp = {}; }
    if (back) {
      if (FL('flat')) { warp('flats', 1, 2, 4, 6, 's'); return; }
      if (!G.m.boss && G.t % 420 === 260) leanTo(p.x > 80 ? 1 : -1);
      const L = G.lean; if (L) { if (L.warn) L.warn--; else { walk(p, L.d * .72, 0); for (const e of G.ents) if (!e.big) go(e, L.d * .5, 0, 6, 5, 1); if (--L.t <= 0) G.lean = null; } }
    }
    _tick(inp);
  };
}
