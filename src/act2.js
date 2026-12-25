Object.assign(AREA, {
  drain: { name: 'the Drain', tune: 'drain', tier: 1, hard: 1, dark: .38, theme: { f: '#6d8f98', f2: '#5f818b', w: '#a9c8bd', w2: '#2b4152', w3: '#1c2d3b', v: '#060c15', style: 'stone' } },
  plumb: { name: 'Plumb', tune: 'plumb', tier: 1, hard: 1, dark: .12, theme: { f: '#8f9a66', f2: '#7e8957', w: '#d9a95c', w2: '#5b4268', w3: '#3d2b4b', v: '#150c1e', style: 'sand' } },
  plumbin: { name: 'Plumb', tune: 'plumb', tier: 1, hard: 1, theme: { f: '#b08e72', f2: '#9d7c62', w: '#dfe0a8', w2: '#5b4268', w3: '#3d2b4b', v: '#150c1e', style: 'wood' } },
  cistern: { name: 'the Cistern', tune: 'deep', tier: 1, hard: 1, dark: .3, theme: { f: '#a3c2bf', f2: '#8fb0ae', w: '#eef0dc', w2: '#3d6482', w3: '#294760', v: '#081522', style: 'smooth' } },
  organ: { name: 'the Organ Works', tune: 'deep', tier: 1, hard: 1, dark: .2, theme: { f: '#746a88', f2: '#675d7a', w: '#f0c25a', w2: '#8a5228', w3: '#5c331c', v: '#1a0b14', style: 'stone' } }
});
const A2 = f => FL('a2_' + f), a2set = (...l) => l.forEach(f => { S.flags['a2_' + f] = 1; });
const a2flash = () => { G.fx.push({ beam: 1, row: null, col: 80, x: 0, y: 0, t: 55 }); sfx('bell'); };

scr('drain', 1, 0, { s: '.' }, ['~~....~~', '~~.,..~~', '~~....~~', '~~~..~~~', '~~....~~', '~......~']);
scr('drain', 1, 1, { n: '.', e: '.', s: '.' }, ['.....~~~', '.....~~~', '.P.~~~.P', '...~~~..', '~~~~~...', '~~~~....'], { foes: [['moth', 2, 2], ['moth', 7, 5]] });
scr('drain', 2, 1, { w: '.' }, ['u.t.t.u.', '........', '...s....', '......C.', '.f......', '....u.u.'], { chest: 'brine', look: { t: 'a2_cups' }, name: 'the first camp', sign: ['Day 1. Rope good.', 'Day 9. Rope good.', 'Day 30. Rope gone. Somebody should go up and tell them about the rope.'] });
scr('drain', 1, 2, { n: '.', s: '.', w: 'Q' }, ['..#..#..', '~~....~~', '........', '........', '~~....~~', '..#..#..'], { enter: 'a2_lamp', foes: [['ray', 7, 3], ['ray', 2, 4], ['moth', 5, 4]] });
scr('drain', 0, 2, { e: 'Q' }, ['n.nn.n.n', '...C....', '........', '........', '.i.i.i..', 'n.n.nn.n'], { chest: 'heart', look: { i: 'a2_towers' } });
scr('drain', 1, 3, { n: '.', s: 'S' }, ['p......p', '........', '...s1...', '........', 'p......p', '~~....~~'], { gate: 'a2_toll', sign: ['WAIT HERE.'], npc: { 1: { s: 'toll', talk: 'a2_tolltalk', if: () => !A2('toll') } } });
scr('drain', 1, 4, { n: '.', s: '.' }, ['........', '.n.nn.n.', '........', '.~~..~~.', '........', '........'], { enter: 'a2_flash1', foes: [['diver', 2, 5], ['moth', 7, 1], ['moth', 7, 5], ['a', 7, 3]] });
scr('drain', 1, 5, { n: '.', e: '.', s: 'R' }, ['HHH...f.', 'HEH.....', '........', '........', '.s....~~', '......~~'], { enter: 'a2_landing', name: 'the Landing', doors: { E: ['plumb', 1, 1, 4, 6] }, sign: ['PLUMB. Population 61.', 'Please wipe your feet.', 'If you are a ghost, please wipe your feet anyway.'] });
scr('drain', 2, 5, { w: '.', e: '.', n: '.' }, ['...WWW..', '.T.WWW.T', '...WWW..', '...WWW..', '.T.WWW..', '...WWW.o'], { enter: 'a2_pool', foes: [['j', 2, 3], ['j', 7, 5]] });
scr('drain', 2, 4, { s: '.' }, ['..#C#...', '..#S#..s', '........', '........', '.z......', 'p......p'], { enter: 'a2_ice', chest: 'heart', sign: ['NO STONES LEFT.', 'USE WHAT YOU HAVE.', '(Scratched underneath: "It bit me. Freeze it first.")'] });
scr('drain', 3, 5, { w: '.' }, ['nnnnnnnn', 'n#nFn#nn', '........', '........', 'f.....l.', 'l.o..o..'], { enter: 'a2_works', name: 'the Organ Works', foes: [['d', 3, 4], ['d', 6, 4]], doors: { F: ['organ', 1, 4, 4, 6, 'a2_angler', 'The door has a water wheel where the handle should be. No water, no door.'] } });
scr('drain', 1, 6, { n: 'R', s: '.', w: 'Q' }, ['R......R', '.R....R.', '...RR...', '...RR...', '.R....R.', '..R..R..'], { dark: .48, foes: [['hermit', 1, 4], ['hermit', 8, 4], ['urn', 5, 5], ['c', 1, 6], ['moth', 7, 6]] });
scr('drain', 0, 6, { e: 'Q' }, ['l.uC.t.l', '........', '........', '........', '.t....t.', '........'], { chest: 'coat', enter: 'a2_hut', look: { t: 'a2_huttable' } });
scr('drain', 1, 7, { n: '.', s: 'S' }, ['........', '.VV..VV.', '.p....p.', '........', '.VV..VV.', '........'], { dark: .48, gate: 'a2_organ', enter: 'a2_valve', foes: [['wisp', 2, 4], ['wisp', 7, 4], ['diver', 5, 5], ['ray', 6, 6], ['c', 8, 1]] });
scr('drain', 1, 8, { n: '.', s: 'S' }, ['l......l', '........', '.f....x.', '........', '~~....~~', '~~....~~'], { dark: .3, gate: 'a2_letter3', name: 'the last landing', enter: 'a2_boots', look: { S: 'a2_nailed', x: 'a2_bootlook' } });
scr('drain', 1, 9, { n: '.', s: 'F' }, ['p......p', '........', '........', '........', '........', '~~....~~'], { dark: .22, lock: 1, boss: ['a2_bell', 'a2_bell'], intro: 'a2_bellstart', doors: { F: ['drain', 5, 9, 4, 1, 'a2_bell', 'It is between you and the door. It is facing the door.'] } });
scr('drain', 5, 9, { n: 'E' }, ['l......l', '......2.', '..tt1...', '........', '.y....u.', 'x......x'], { dark: 0, tune: 'sad', theme: 'in', enter: 'a2_ines', look: { t: 'a2_table', y: 'a2_desk' }, doors: { E: ['drain', 1, 9, 4, 6] }, npc: { 1: { s: 'ines', talk: 'a2_inestalk' }, 2: { s: 'lamp', talk: 'a2_lamplook' } } });
MAPS.drain['1,9'].g[64] = MAPS.drain['1,9'].g[65] = '.';

scr('plumb', 1, 1, { s: 'E', n: '.' }, ['k.n..n.k', '........', '.1....k.', '........', 'k......l', 'kk....kk'], { enter: 'a2_plumb', doors: { E: ['drain', 1, 5, 2, 3] }, npc: { 1: { s: 'plumb1', talk: 'a2_hask' } } });
scr('plumb', 1, 0, { s: '.', w: '.', e: '.' }, ['HHH..HHH', 'HEH..HFH', '........', '........', '.l.1..2.', 'k......k'], { doors: { E: ['plumbin', 10, 0, 4, 6], F: ['plumbin', 11, 0, 4, 6] }, npc: { 1: { s: 'plumb3', talk: 'a2_marl' }, 2: { s: 'plumb3', talk: 'a2_fennhome', if: () => A2('organ') } } });
scr('plumb', 0, 0, { e: '.' }, ['HHH...k.', 'HGH.....', '........', '....1...', '.f....l.', 'k.....kk'], { name: 'Plumb', doors: { G: ['cistern', 1, 4, 4, 6] }, npc: { 1: { s: 'kid', talk: 'a2_wick' } } });
scr('plumb', 2, 0, { w: '.' }, ['HHH.HHH.', 'HEH.HFH.', '........', '......1.', '..k...x.', 'k.k....l'], { look: { x: 'a2_chair' }, doors: { E: ['plumbin', 12, 0, 4, 6], F: ['plumbin', 13, 0, 4, 6] }, npc: { 1: { s: 'plumb1', talk: 'a2_pell' } } });
scr('plumbin', 10, 0, { s: 'E' }, ['tt.tt.tt', '........', '..1.....', '.....tt.', '.oo.....', '.oo.....'], { doors: { E: ['plumb', 1, 0, 2, 3] }, npc: { 1: { s: 'plumb2', talk: 'a2_burr' } } });
scr('plumbin', 11, 0, { s: 'E' }, ['tttttttt', '........', '...1....', '..yyy...', '........', 't......t'], { books: 1, look: { t: 'a2_files' }, doors: { E: ['plumb', 1, 0, 7, 3] }, npc: { 1: { s: 'plumb3', talk: 'a2_sedge' } } });
scr('plumbin', 12, 0, { s: 'E' }, ['u..t..t.', '........', '.....1..', '..t.....', '........', '......u.'], { look: { t: 'a2_cup' }, doors: { E: ['plumb', 2, 0, 2, 3] }, npc: { 1: { s: 'plumb2', talk: 'a2_tansy' } } });
scr('plumbin', 13, 0, { s: 'E' }, ['xxxxxxxx', 'x..xx..x', '........', '..1.....', 'x......x', 'xx....xx'], { look: { x: 'a2_rope' }, doors: { E: ['plumb', 2, 0, 6, 3] }, npc: { 1: { s: 'plumb1', talk: 'a2_hob' } } });

scr('cistern', 1, 4, { s: 'E', n: '.', w: '.' }, ['WW....WW', 'W......W', '..s##...', '........', 'WW....WW', 'WW....WW'], { enter: 'a2_cisternin', doors: { E: ['plumb', 0, 0, 2, 3] }, sign: ['PLEASE DO NOT SWIM.', '(Under it, in chalk: "in what")'], foes: [['slug', 7, 3], ['ray', 2, 2], ['slug', 3, 4]] });
scr('cistern', 0, 4, { e: '.' }, ['..#C#...', '..#S#.o.', '........', '...X....', 'o......o', 'oo.z..oo'], { chest: 'key', enter: 'a2_stone' });
scr('cistern', 1, 3, { s: '.', n: 'D', e: '.' }, ['WW....WW', 'WWW..WWW', '........', '...,....', 'WW.WW.WW', 'WW....WW'], { foes: [['j', 2, 4], ['c', 8, 3], ['ray', 3, 3], ['b', 6, 4]] });
scr('cistern', 2, 3, { w: '.' }, ['o.o.o..C', '....s...', '..o..o..', '........', '.o.o..o.', '........'], { chest: 'brine', foes: [['urn', 4, 1], ['urn', 5, 4], ['urn', 7, 6]], sign: ['Dear all. Some of the pots are not pots.', 'We have not worked out which.', 'Please stop thanking them.'] });
scr('cistern', 1, 2, { s: 'D', n: 'S' }, ['.W....W.', '.W....W.', '...C....', '........', '.W....W.', '.W....W.'], { chest: 'spear', sealed: 1, gate: 'got_spear', foes: [['slug', 2, 4], ['diver', 7, 3], ['c', 5, 1]] });
scr('cistern', 1, 1, { s: 'S', e: '.' }, ['W.W.....', 'WWW..T..', '........', '........', '.T....T.', '........'], { enter: 'a2_island', gate: 'got_spear', foes: [['c', 2, 1], ['d', 7, 4], ['j', 5, 1], ['d', 4, 4]] });
scr('cistern', 2, 1, { w: '.', n: '.' }, ['..W.....', '..W..T..', '..W.....', '..W...T.', 'C.W.....', '..W.....'], { chest: 'rime', enter: 'a2_bottle' });
scr('cistern', 2, 0, { s: '.', w: 'S' }, ['.....~zT', '.#z#.~.T', '.....~.T', '..X..~XT', '.....W.T', '.#...~.T']);
scr('cistern', 1, 0, { e: '.', w: '.' }, ['..T..T.f', '........', '........', '........', '.T.TT.T.', '........'], { dark: .62, enter: 'a2_falselight', name: 'the Cistern', foes: [['ray', 3, 4], ['slug', 5, 2], ['wisp', 2, 2], ['diver', 5, 3]] });
scr('cistern', 0, 0, { e: '.', n: 'F' }, ['T......T', '........', '........', '........', '........', 'T......T'], { dark: .3, lock: 1, boss: ['a2_angler', 'a2_angler'], intro: 'a2_anglerstart', enter: 'a2_anglerroom', doors: { F: ['plumb', 0, 0, 2, 3, 'a2_angler', 'A drainpipe, too slippery to climb while that is watching.'] } });

scr('organ', 1, 4, { s: 'E', n: '.', w: '.' }, ['nn....nn', 'n.m..m.n', '........', '........', 'n......n', 'nn....nn'], { enter: 'a2_organin', look: { m: 'a2_dials' }, doors: { E: ['drain', 3, 5, 4, 3] }, foes: [['statue', 7, 3], ['moth', 3, 4], ['statue', 2, 4]] });
scr('organ', 0, 4, { e: '.' }, ['C.V.V.V.', '#######.', '......#.', '.nnnn...', '.n..V...', '...n.no.'], { chest: 'heart', foes: [['moth', 2, 6], ['moth', 5, 5]] });
scr('organ', 1, 3, { s: '.', n: 'Q', e: '.', w: 'R' }, ['..n..n..', '..n..n..', '........', '........', '..n..n..', '..n..n..'], { foes: [['wisp', 2, 2], ['diver', 7, 4], ['c', 8, 1]] });
scr('organ', 0, 3, { e: 'R' }, ['n.u...tn', '........', '...1....', '........', '.t......', 'n..t...n'], { dark: 0, books: 1, look: { t: 'a2_sheets' }, npc: { 1: { s: 'plumb3', talk: 'a2_fenn', if: () => !A2('organ') } } });
scr('organ', 2, 3, { w: '.', n: 'S' }, ['.#z#....', '........', '........', '........', '..X.....', 'n..nn..n'], { enter: 'a2_shield', foes: [['c', 1, 1], ['c', 7, 1]] });
scr('organ', 2, 2, { s: '.', w: 'R' }, ['n..pp..n', '........', '........', '...C....', '..n..n..', '........'], { chest: 'star', sealed: 1, foes: [['g', 2, 2], ['statue', 7, 2], ['moth', 6, 3]] });
scr('organ', 1, 2, { s: 'Q', e: 'R', n: 'R', w: '.' }, ['n.p..p.n', '........', '..n..n..', '..n..n..', '........', 'n.p..p.n'], { foes: [['hermit', 1, 3], ['diver', 5, 5], ['c', 4, 3], ['urn', 7, 2]] });
scr('organ', 0, 2, { e: '.' }, ['#q#.#C#.', '###.#S#.', '........', '........', 'n.n..n.n', '...s....'], { chest: 'shells', sign: ['Tuner\'s note: the crystal in the wall wakes up when there is a storm.', 'We do not get storms.'] });
scr('organ', 1, 1, { s: 'R', n: 'S' }, ['n......n', '..~~~~..', '...C....', '........', '.~~..~~.', '........'], { chest: 'spark', sealed: 1, gate: 'got_spark', foes: [['wisp', 1, 3], ['wisp', 8, 3], ['slug', 5, 5], ['b', 4, 4]] });
scr('organ', 1, 0, { s: '.', e: 'S' }, ['~~~..f..', '~q~.....', '~~~.....', '~~~.....', '.p......', '........'], { enter: 'a2_crystal', name: 'the great pipes', foes: [['ray', 7, 5], ['hermit', 7, 6], ['slug', 5, 3]] });
scr('organ', 2, 0, { w: '.', s: 'F' }, ['n......n', '........', '........', '........', 'n......n', '~~....~~'], { dark: .1, lock: 1, boss: ['a2_organ', 'a2_organ'], intro: 'a2_organstart', doors: { F: ['drain', 3, 5, 4, 3, 'a2_organ', 'The breath is holding it shut.'] } });

MATES.toll = { name: 'Toll', spr: 'toll', cd: 330, stun: 80, dmg: 0, ask: 'Stand in front of me', act() { G.guard = 3; sfx('clang'); return 'Toll|I am in front of you. The next three things in this room will hit me instead. That is fine. I am mostly brass.'; } };

Object.assign(BOSS, {
  a2_angler: { name: 'The False Light', hp: 70, xp: 16, spr: 'angler', r: 13, speed: .45, at: [72, 48], moves: [{ m: 'charge', v: 2.3, stun: 95 }, { m: 'shot', n: 3, spread: .45, v: 1.2 }, { m: 'dive', near: 90 }], half: [{ m: 'charge', v: 2.6, free: 1, stun: 95, dmg: 2 }, { m: 'dive', dmg: 2 }, { m: 'shot', n: 5, spread: .4, v: 1.2 }], halfEv: 'a2_anglerhalf', end: 'a2_anglerend' },
  a2_organ: { name: 'The Held Breath', hp: 96, xp: 18, spr: 'organ', r: 15, speed: 0, weak: 'spark', imm: 'rime', at: [80, 40], moves: [{ m: 'wave', v: 1.05 }, { m: 'beam', col: 1, dmg: 2, rec: 24 }, { m: 'ring', r: 38, near: 52, dmg: 2 }], half: [{ m: 'wave', v: 1.25 }, { m: 'beam', both: 1, dmg: 2, rec: 24 }, { m: 'rain', n: 7, dmg: 2, rec: 24 }, { m: 'ring', r: 42, near: 52, dmg: 2 }], halfEv: 'a2_organhalf', end: 'a2_organend' },
  a2_bell: { name: 'The Doorkeeper', hp: 110, xp: 22, spr: 'bell', r: 13, speed: .45, fly: 1, yank: 1, at: [80, 72], moves: [{ m: 'ring', r: 36, near: 60, dmg: 2 }, { m: 'shot', n: 8, all: 1, v: 1.1, rec: 28 }, { m: 'dive', dmg: 2 }], half: [{ m: 'beam', both: 1, dmg: 2, rec: 24 }, { m: 'shot', n: 10, all: 1, v: 1.2, rec: 28 }, { m: 'dive', dmg: 2 }, { m: 'ring', r: 40, near: 60, dmg: 2 }, { m: 'summon', k: 'j', n: 1, max: 1 }], halfEv: 'a2_bellhalf', end: 'a2_bellend' }
});

const LETTER1 = ['It\'s in blue ink. "I have built a light, and tonight I am going to use it."', '"The sea came over the wall again this winter. Two hundred and twelve. I knew most of them to say hello to."', '"They say you can\'t reason with it. But I\'ve watched it for a year, and I swear it looks up when I light the lamp."', '"So I am going to ask it to stop." It\'s signed with a little fish.', 'Juna said her mother went to ask it to stop. You had both pictured a monster.', 'There\'s no monster in the letter. "It" is the sea.'];
const LETTER2 = ['"It worked. I told it STOP, and it stopped."', '"It stopped the way a dog stops when you shout. It put its head down and it left. All of it, down the deepest hole it could find, to be out of my way."', '"I taught it one word. I never taught it for how long."', '"So I\'m going down after it. To say sorry, and to call it home." A little fish.', 'Nothing ever drank the sea. It was sent out of the room.'];
const LETTER3 = ['"I got to the bottom with the lamp in my hand. It was waiting for me. It was so pleased."', '"One word and it would have come home. But I\'d passed nineteen ships on the way down, lying in the mud, and there was washing hung between them."', '"There was a cot."', '"If I call it home, it goes over them first. So I tell it STAY. Just for tonight. I\'ll think of something by morning."', 'There\'s no fish this time. Under it are pencil marks, one for each night. They run off the page and down the gate for years, and then they stop.'];

Object.assign(EV, {
  a2_cups() { say(['Eight tin cups, set out for tea. Seven have dust in them.', 'The eighth has been used, washed, and put back very slightly wrong.']); },
  a2_towers() { say(['Little stone towers, like the ones on the flats. But these are old, and there\'s a name under each.', 'Somebody was doing this down here long before Juna was doing it up there.']); },
  a2_lamp() {
    a2set('lamp');
    const j = S.mate === 'juna';
    say(j ? ['The light from above swings away, and the whole hole goes black.', 'Juna|The lamp. There\'s wind up there, and nobody holding it.', 'Juna|If it isn\'t pointing straight down you\'ll be walking off ledges in the dark. Both of us will.', 'She looks up. She looks down. She hates both.', 'Juna|All those people I sent down this road. The one time I come along myself, I\'m needed upstairs.', 'Juna|Go on. I\'ll hold it steady. And if it ever wobbles, that\'s only me, waving.', 'She climbs. She\'s quick. After a while the light comes back, and it holds.']
      : ['The light from above swings away, and the whole hole goes black.', 'There\'s wind up there, and nobody holding the lamp. You stand very still on a ledge you can\'t see.', 'Then it swings back, and it holds. Somebody has put both hands on it.', 'It wobbles, just once, from side to side. You never asked her to. It looks a bit like waving.'],
    () => { S.mate = null; G.trail = []; });
  },
  a2_tolltalk() {
    say(['A brass diving suit is standing beside a sign that says WAIT HERE. There\'s moss up to his knees.', 'Suit|Hello. I was told to wait for whoever came down. Are you whoever came down?', 'You nod.', 'Suit|Good. That took nine coats of moss.', 'He lifts his visor, to be polite. There\'s nobody inside.', 'Suit|There is nobody in here. People like to check. It says TOLL on my chest. I think it was a price. I use it as a name.', 'Toll|I was given a letter for you. It is a bit damp. That is my fault.'], () => {
      say(LETTER1, () => { a2set('toll', 'letter1'); S.mate = 'toll'; G.npcs = []; G.trail = []; sfx('item'); say(['Toll|I have finished waiting now. I would like to try walking.', 'He lifts one foot out of the moss. Several things that had been living under it are very upset.', 'Toll joins you. Tap TOLL when you don\'t know where to go. He has had time to think about it.'], () => { for (const [k, x, y] of [['slug', 88, 72], ['a', 40, 72], ['a', 120, 72]]) G.ents.push(mk(k, x, y)); }); });
    });
  },
  a2_flash1() { a2set('flash1'); a2flash(); say(['Far below, somebody covers a lamp and uncovers it. Three long flashes.', 'Toll has stopped with one foot in the air.', 'Toll|...I do that. I do not know why. Shall we go on?']); },
  a2_landing() { a2set('landing'); say(['At the bottom of the longest stair in the world there is a small front door, with a doormat.', 'The stair goes on down past it, but it\'s choked with fallen rock.']); },
  a2_pool() { a2set('pool'); say(['A pool, right across the path. It\'s flat as a table. You drop a pebble in, and it doesn\'t ripple.', 'Toll|It has been told to be good.', knows('rime') ? 'You have winter in a bottle. Face the water, and the button says FREEZE.' : 'It\'s far too wide to jump, and there\'s nothing to hook. You\'d need it to be something other than water.']); },
  a2_ice() { if (S.open['drain2,4:24']) return; G.ents.push(mk('b', 104, 56), mk('b', 104, 88)); },
  a2_works() { a2set('works'); say(['Pipes, floor to roof, thick as chimneys. All of them are playing the same chord. It never stops to breathe.', A2('angler') ? 'The water wheel on the door is turning.' : 'Toll|The door runs on water. The water comes from the Cistern. Nothing is coming from the Cistern.']); },
  a2_hut() { a2set('hut'); say(['Somebody lived here for a while, on the way down. The bed is made. The wall is covered in one drawing, over and over.', 'A baby\'s hand. Open, shut. Open, shut.', 'Toll|I think it is waving.']); },
  a2_huttable() { say(['A list, in blue ink. "Ways to say COME BACK SLOWLY." Every line under it is crossed out.']); },
  a2_valve() {
    if (!A2('organ')) return say(['An iron door like the lid of a jar, sucked tight into its frame. You can\'t get a fingernail under it.', 'Toll|Something is holding its breath behind this. The door will open when it lets go. The Organ Works is where it breathes.']);
    a2set('valve'); say(['An iron door like the lid of a jar. It must have been stuck fast for years. Now it\'s hanging open, and the draught is warm.']);
  },
  a2_boots() { a2set('boots'); say(['A quiet landing, deep in dust. Somebody laid a fire here years ago and never got round to lighting it. You light it.', 'Something is nailed to the gate.']); },
  a2_bootlook() { say(['A pair of small boots, laced and polished, pointing up the stairs. Somebody put them out ready for the morning.', 'The dust on them is years thick.']); },
  a2_nailed() { say(LETTER3, () => { a2set('letter3'); sfx('door'); say(['The gate wasn\'t locked. It just had a letter on it.', 'Toll|She has been thinking of something by morning for a very long time.']); }); },

  a2_plumb() { a2set('plumb'); say(['A village, tucked under a ledge, lit by mushrooms. Every door has a doormat.', 'A woman sees you, screams politely, and puts down her basket so she can do it properly.']); },
  a2_hask() {
    if (A2('form') && !A2('w3')) { a2set('w3'); return say(['Hask|A witness? Yes, I saw you wipe your feet. Both of them. Ghosts only ever do the one.', 'He signs the form. That\'s the feet.']); }
    if (A2('alive')) return say(['Hask|Welcome to Plumb! And congratulations on your life.']);
    if (A2('hask')) return say(['Hask|Marl is in the square, if you\'ve unfinished business. They usually have.']);
    a2set('hask');
    say(['Hask|Welcome to Plumb. We are all so sorry for your loss.', 'You look behind you.', 'Hask|Of yourself. Everyone above is dead. You\'ve come from above. So.', 'Toll|He is not dead. I have seen him eat bread.', 'Hask|They often don\'t know, poor things. If you feel strongly about it, the Registrar has a form. East house on the square.', 'Hask|If you want anything else, ask Marl. She\'s by the lamp. She\'s in charge of wanting things.']);
  },
  a2_marl() {
    if (A2('organ')) return say(['Marl|You broke the Organ. Forty years of one note, and now it\'s so quiet I can hear my own opinions.', 'Marl|If you still mean to go down, the star will shift those rocks. South of the Landing.', 'Marl|Give her our best. The lady with the coat. We let a basket down the pipe every week, and every week it comes back up empty, and washed.']);
    if (A2('angler')) return say(['Marl|Tea! Real tea! I cried in it and it was STILL better than soup.', 'Marl|Water\'s running, so the Works door will be turning. East of the Landing, over the still pool. Fetch the tuner\'s star.', 'Marl|And if you find our tuner, tell Fenn his supper is three weeks cold.']);
    a2set('marl');
    say(['Marl|Down? Past us? Nobody goes down. The stair\'s been full of rocks ever since the Organ went sour and shook them loose.', 'Marl|To shift rocks you\'d want our tuner\'s morning star. He took it into the Organ Works and hasn\'t come out.', 'Marl|The Works is over the still pool, and its door runs on water. And we\'ve no water, because something has moved into the Cistern.', 'Marl|So. Cistern, Organ, rocks. The Cistern door is the well house, just west. I\'d write it down for you, but the pen\'s in there too.', 'Marl|There\'s a bottle of winter in there as well, for the pool. We used to freeze it on Sundays and skate.']);
  },
  a2_wick() {
    if (A2('form') && !A2('w2')) { a2set('w2'); return say(['Wick|I\'ll sign it! You fidgeted. I saw. When the lamp went, you scratched your nose.', 'Wick|Dead people are REALLY good at Stop.', 'He signs the form, with a drawing of you scratching your nose. That\'s the fidgeting.']); }
    if (A2('alive')) return say(['Wick|I said there was a light up there. I said it answers. I got sent to bed for it, TWICE.', 'Wick|Do you want to play Stop? You can go first. You\'ll lose.']);
    say(['Wick|Do you know Stop? It\'s easy. When the lamp down there goes three long, you stop where you are. If you move, you\'re out.', 'Wick|Nobody made it up. Everyone just sort of knew it.', 'Wick|Toll\'s the best in the world. He\'s never moved. Not once, not ever.', 'Toll|I am not playing.', 'Wick|That\'s how good he is.']);
  },
  a2_pell() {
    if (A2('alive')) return say(['Pell has the chair pointed straight up. He hasn\'t blinked in some time.', 'Pell|There. Three long. It says hello back. All those years, and it was only good manners to look up.']);
    say(['Pell|I\'m the Lookout. This is the lookout chair.', 'The chair is facing the wall.', 'Pell|We watched the top for nine years. We signalled, too. Three long, same as the lady\'s lamp, that being how you say hello.', 'Pell|Nobody ever said hello back. So it went to a vote, and the surface lost.', 'Pell|We turned the chair round after that. It seemed rude to stare.']);
  },
  a2_chair() { say([A2('alive') ? 'The lookout chair. Someone has added a cushion, and a second chair.' : 'The lookout chair, made from half a barrel. It has worn two grooves in the ground, facing up. Then two newer ones, facing the wall.']); },
  a2_burr() {
    const go = () => shop('Burr', A2('angler') ? 'Mushroom bread, now with water in it. It\'s a revelation.' : 'Mushroom bread. Mushroom brine. Picks, for mushrooms.', [['bread', 8], ['pick', 16], ['brine', 12]]);
    if (A2('form') && !A2('w1')) { a2set('w1'); return say(['Burr|A witness to you eating? Go on, then.', 'She hands you a mushroom the size of a hat, and watches. You eat it. It takes a while.', 'Burr|Well, he\'s dead or he\'s hungry. My money\'s on hungry.', 'She signs the form. That\'s the eating.'], go); }
    go();
  },
  a2_files() { say(['A file for everyone in Plumb. Births, deaths, and a very thick one called COMPLAINTS (MUSHROOM).', 'One shelf is labelled SURFACE. It holds a single sheet of paper, and a flower that\'s been dead for thirty years.']); },
  a2_sedge() {
    if (A2('alive')) return say(['Sedge|Your certificate is in order. Do try to keep it valid.', 'Toll|Am I still pending?', 'Sedge|You are still pending, Toll.']);
    if (A2('w1') && A2('w2') && A2('w3')) {
      a2set('alive');
      return say(['Sedge reads the form twice. She breathes on her stamp.', 'It says ALIVE (PROVISIONAL).', 'Sedge|There. You\'re alive, and you came from up there.', 'She stops, with the stamp still in her hand.', 'Sedge|Then it isn\'t... There might be... Would you excuse me? I have to go and turn a chair round.'], () => {
        warp('plumb', 2, 0, 6, 3, 's'); G.npcs.push({ s: 'plumb3', x: 56, y: 72 }, { s: 'kid', x: 88, y: 100 }, { s: 'plumb2', x: 72, y: 90 });
        say(['The whole of Plumb is standing round one chair. Pell takes hold of it, and turns it to face up.', 'They look. For a long time there\'s only dark.', 'Then, so high it might be a star, a light goes out, and comes back. Three long.'], () => {
          a2flash(); say(['Pell|It\'s answering. How long has it been ANSWERING?', 'Wick|I told you. I told you and told you.', 'Nobody says anything. Then Sedge, who has never once done anything without a form, lifts her arm and waves.', 'Toll is standing very still at the back.', 'Marl comes and presses a jar into your hands. She doesn\'t seem able to say what it\'s for.'], () => give('heart'));
        });
      });
    }
    if (A2('form')) return say(['Sedge|Three witnesses, please.' + (A2('w1') ? '' : ' Eating: try Burr, next door.') + (A2('w2') ? '' : ' Fidgeting: try Wick, by the well house.') + (A2('w3') ? '' : ' Feet: try Hask, at the door.')]);
    a2set('form');
    say(['Sedge|You wish to be registered as alive. Name?', 'Toll|Twelve.', 'Sedge|That\'s a number. Under Name, I shall put Number.', 'Sedge|To be alive in Plumb you need three witnesses. One who has seen you eat, one who has seen you fidget, one who has seen you wipe your feet.', 'Sedge|Burr next door, Wick by the well house, and Hask on the mat. They\'re all very observant. There\'s nothing else to do.', 'Toll|I applied once. By post.', 'Sedge|You are pending, Toll. You\'ve been pending for thirty-one years.']);
  },
  a2_cup() { say(['A teacup on a shelf of its own, with a card. "DO NOT WASH."', 'There\'s a brown ring in the bottom, forty years old.']); },
  a2_tansy() {
    if (A2('organ')) return say(['Tansy|You\'re going on down, aren\'t you? Take your shoes off if she asks. She was particular about floors.']);
    say(['Tansy|The lady with the coat? She had tea out of that cup. I was six. Nobody\'s allowed to wash it.', 'Tansy|Big yellow coat, little tiny lady. She said thank you. Nobody had said thank you for weeks.', 'Tansy|My dad asked her what was left up top. She said, "Nothing I can go back to."', 'Tansy|So that was that. He wrote it in the minutes. SURFACE: NOTHING.', 'Tansy|I\'ve thought about it since. I don\'t think she meant it how he wrote it.']);
  },
  a2_rope() { say(['It isn\'t barrels. It\'s rope, coiled up as high as your head. All of it is beautifully made.']); },
  a2_hob() {
    if (A2('alive')) return say(['Hob|So there\'s someone up there to tie it to.', 'He looks at the rope. All forty years of it.', 'Hob|Well, now I feel silly for stopping for lunch.']);
    say(['Hob|I make rope. We ran out of it once, and it was the worst day we ever had.', 'You ask how much he\'s made.', 'Hob|Enough to reach the top. Oh, years ago. Then enough to reach it twice.', 'Hob|Nobody\'s ever asked for any. There\'s nobody up there to tie it to.']);
  },

  a2_cisternin() { a2set('cisternin'); say(['The Cistern. White tiles, and pools that ought to be full. The pens and spoons of Plumb are lying at the bottom.', 'Toll|Pink ones split if you hit them with a small thing. Hit them with a big thing.']); },
  a2_stone() { a2set('stone'); say(['There\'s a loose block, and a brass plate in the floor.', 'Toll|That stone would like to be on that plate. I can tell. We are both heavy.', 'Walk into a block to push it. If it gets stuck, leave the room and come back.']); },
  a2_island() { a2set('island'); say(['Something spits at you from the middle of the water. Your sword won\'t reach it.', 'Toll|You have a longer thing now.']); },
  a2_bottle() { if (knows('rime')) { a2set('bottle'); return; } if (G.told2) return; G.told2 = 1; say(['A strip of water, wall to wall. The way on is over there. The chest is over here.']); return true; },
  a2_falselight() { a2set('falselight'); say(['Deep in the dark ahead, a light goes on and off. It has to be her lamp.', 'You\'ve taken two steps towards it before Toll puts a hand on your shoulder.', 'Toll|That one is not hers.', 'You ask him how he knows.', 'Toll|I did not stop.']); },
  a2_anglerroom() { MAPS.cistern['0,0'].dark = .3; },
  a2_anglerstart() { say(['The light bobs closer. There\'s a great deal of fish behind it.', 'Toll|It charges in a line. It cannot steer. Please be somewhere else when it arrives.']); },
  a2_anglerhalf(e) { MAPS.cistern['0,0'].dark = .74; e.lit = 1; say(['It snaps its jaws, and every lamp in the room goes out but one.', 'Toll|Now the wrong light is useful. Watch it.']); },
  a2_anglerend() {
    MAPS.cistern['0,0'].dark = .1; a2set('letter2'); sfx('splash');
    say(['The light on its forehead isn\'t part of it. It\'s a real lantern, swallowed whole. There\'s a letter rolled up inside the glass.', ...LETTER2], () => say(['Toll looks at the page for longer than it takes to read it.', 'Toll|It was only trying to be good.', 'Then the walls cough, and forty pipes start to run. Somewhere above you, a whole village is shouting the word TEA.', 'A drainpipe in the north wall leads straight back up to Plumb.']));
  },

  a2_organin() { a2set('organin'); say(['The chord is so loud in here that you stop hearing it.', 'It\'s pulling at your clothes. These pipes aren\'t blowing. They\'re breathing in.', 'Toll|The statue is asleep. It will not stay asleep. Freeze it, or hit it while it is flashing.']); },
  a2_dials() {
    say(A2('organ') ? ['Two brass dials. The one that says BREATHES OUT has torn its paper.', 'It has moved. Only a little, and only once.'] : ['Two brass dials. One says BREATHES IN. The needle is hard over against the pin, and it\'s rusted there.', 'The other says BREATHES OUT. It still has the shop\'s paper on the glass.', 'Whoever built this thought there would be two.']);
  },
  a2_shield() { a2set('shield'); say(['Two spitters up on the far wall, and a plate between them.', 'Toll|If I were walking towards those, I would like to be pushing something large.']); },
  a2_sheets() { say(['Sheet music, thousands of pages. It\'s all the same note. He\'s written "nearly!" next to one of them.']); },
  a2_fenn() {
    if (A2('fenn')) return say(['Fenn|MIND THE MIDDLE PIPE. IT\'S SENSITIVE.']);
    a2set('fenn');
    say(['A man is sitting up in a nest of sheet music, beaming at you.', 'Fenn|WHAT?', 'You haven\'t said anything yet. You tell him Plumb is looking for him.', 'Fenn|PLUM? NO THANK YOU, I\'VE EATEN.', 'Fenn|IT\'S NOT AN ORGAN, YOU KNOW! IT\'S AN EAR! THE LADY PUT THE PIPES DOWN SO SHE\'D HEAR IF IT EVER ANSWERED BACK!', 'Fenn|AND ALL IT\'S EVER DONE IS BREATHE IN! FORTY YEARS! YOU TRY IT! YOU\'D BE CROSS TOO!', 'Fenn|HERE! TAKE THIS! THEY SAY IT\'S FOR THE NERVES!'], () => give('brine'));
  },
  a2_fennhome() { say(['Fenn|It\'s so quiet. I can hear the kettle. I can hear my own shoes.', 'Fenn|I can hear my wife. She says she\'s been talking this whole time. Thirty years.', 'Fenn|Some of it was important.']); },
  a2_crystal() { a2set('crystal'); say(['A crystal, out over the drop, and a shut gate.', 'Toll|You could throw the hook at it. Or you could be a storm. You have the bottle for it.']); },
  a2_organstart() { say(['Every pipe in the place runs to this one room, and in the middle of it something has grown a face.', 'It has been breathing in for forty years. It looks exactly how you\'d look.', 'Toll|When it plays the whole keyboard at once, there is always a gap. Stand in the gap.']); },
  a2_organhalf() { say(['A pipe splits. The chord goes up half a note. It\'s the first new one anyone has ever heard.']); },
  a2_organend() {
    a2flash();
    const rest = () => say(['The chord stops.', 'And then, for the first time in forty years, the pipes breathe out.', 'It\'s warm. It smells of salt, and rain, and somewhere a very long way off. Every pool in the Drain ripples, once.', 'Toll|Oh. That felt nice.', 'Then, from below, much faster than usual: three long flashes.', 'The pipes go quiet. The pools go flat. Toll stops, mid-word, with his hand held out as if he\'d nearly caught something.', 'Toll|...What was I saying?', 'There\'s a door to the south, and it isn\'t stuck any more.']);
    if (!knows('spark')) S.spells.push('spark'), S.spell = 'spark', S.mmax += 4, S.flags.got_spark = 1;
    if (!has('star')) { S.arms.push('star'); S.arm = 'star'; S.flags.got_star = 1; return say(['In the wreckage there\'s an iron ball on a stick, with FENN painted on the handle. The tuner\'s morning star. It breaks rock.'], rest); }
    rest();
  },

  a2_bellstart() { say(['A diving bell, cracked down one side. There\'s an eye in it as wide as a door.', 'It doesn\'t turn round when you come in. It\'s watching the little door behind it.', 'Then your foot scrapes, and it turns round.', 'Toll|The crack is where it opens. A hook would open it further.']); },
  a2_bellhalf() { say(['It backs up. Not away from you. Back towards the door, like somebody leaning on it.']); },
  a2_bellend() { say(['The eye looks past you, at the door, one more time. Then it closes, slowly, like something that has been awake for years.', 'Toll|It was not trying to stop you going in.', 'There are scratches round the lock. They\'re on this side, where something has held it shut.', 'The door has a doormat.']); },

  a2_table() { say(['The table is laid for two. The second plate is very clean. It\'s been washed every night for forty years, and never used.']); },
  a2_lamplook() { say(['The lamp. The handle has been worn to the shape of one hand.', 'There\'s a drum of oil beside it. You knock on it. It\'s mostly echo.']); },
  a2_desk() { say(['A code, in blue ink, one word to a line. Most of the page is empty. "STOP." "STAY."', 'Then a lot of crossing out.']); },
  a2_inestalk() { say(['Ines|Still here. Still lit. Go on, you\'re letting the cold in.']); },
  a2_ines() {
    if (A2('done')) { if (S.act === 2) G.end = 1; return; }
    S.hp = S.max; S.mp = S.mmax;
    say(['A round room, warm, about the size of a ship\'s kitchen. One big lamp. One old chair beside it.', 'The table is laid for two.', 'Woman|Shoes.', 'You look at your shoes.', 'Woman|Off, please. Forty years, and I\'ve only just got that floor how I like it.', 'She\'s very small, and her yellow coat isn\'t. She has her back to you. She\'s salting something.', 'Ines|I\'m Ines. Sit down. Eat first. Nobody ever took bad news properly on an empty stomach.', 'It\'s mushrooms, and butter, and something green she won\'t explain. It\'s the best meal of your life. You think about that for a second.'], a2supper);
  }
});
function a2supper() {
  say(['She looks up, and sees who\'s standing in the doorway.', 'Ines|Toll! You took your time.', 'Toll|You said to wait.', 'Ines|I did, didn\'t I. Oh, you daft old thing.', 'He has left wet footprints all across her floor. She looks at them for slightly too long, and doesn\'t say anything.', 'Ines|You got past the bell, then. It wasn\'t there to keep you out, you know.', 'Ines|I tried to leave once. Nineteen years ago. I put my boots out on the landing, ready, and came back for my hat.', 'Ines|And when I opened the door again, there it was. Looking at me.', 'Ines|The sea put it there. It only knows the words I taught it. I suppose it wanted to use one.', 'Toll|My lift is just outside, if anybody is ever leaving.', 'Ines|You have a LIFT?', 'Toll|It goes to the top. Nobody asked.', 'You and Ines both look at him for quite some time.', 'On the shelf, a small clock goes ting.', 'Ines|Excuse me. I\'m on.'], () => {
    a2flash(); say(['She gets up, a bit at a time. She puts her hand over the lamp, and takes it away. One.'], () => {
      a2flash(); say(['Two.'], () => {
        a2flash(); say(['Three.', 'In the doorway, Toll has stopped with one foot in the air.', 'Out past the glass, something the size of everything goes still.', 'Ines|There. Stay. Good.', 'She says it the way you\'d say it to a dog you loved.'], a2stay);
      });
    });
  });
}
function a2stay() {
  say(['Three long flashes. Plumb thinks it means hello. Juna thinks it\'s only her mother\'s handwriting.', 'It means STAY. It has always meant STAY. Nothing down here is keeping the sea from coming home, except her.', 'Ines|And now they\'ll answer. Wait for it.', 'Very high up, very small: three long flashes back.', 'Ines|Every night, for more than thirty years. I only ever taught that code to one person. We were courting. He thought it was romantic.', 'Ines|So I know what he\'s telling me. Stay. Stay down there. And I thought, well. He\'s entitled.', 'Ines|The first ones were so wobbly. I used to think his hands were shaking.'], null, [['Tell her who holds the lamp', a2juna]]);
}
function a2juna() {
  say(['You tell her. A woman with a satchel, and a little fish stitched on the flap. She learned the flashes by watching them. She thinks it\'s only her mother\'s handwriting.', 'Ines puts down her spoon.', 'Ines|She was eleven months old. She\'d just learned to wave.', 'Ines|She\'d have had to stand on a box, to reach the lamp.', 'Ines|...She was copying me. That\'s all. I did it, so she did it back. She\'s got no idea what it says.', 'Ines|My daughter has been telling me to stay, every night, for thirty years. And I did as I was told.', 'She laughs. It goes on a bit too long, and then it isn\'t laughing. Then it stops, and she gives you more mushrooms.'], a2problem);
}
function a2problem() {
  say(['Ines|Right. This is how it is. I can\'t go home. The night I don\'t light that lamp, the sea comes back.', 'Ines|All of it, all at once, because I never found a way to tell it slowly. It\'d be over those ships before anybody got their shoes on.', 'Ines|And I can\'t stay, either. I\'m seventy, and I cough, and there\'s forty days of oil left in that drum. I haven\'t told a soul.', 'Forty days. You\'ve heard that number before. A man on a harbour wall read it to another man, out of a table.', 'Ines looks at you properly, for the first time. The haircut. The scars. The sort of person somebody would send.', 'She takes her sleeve, and she wipes down the chair by the lamp.', 'Ines|So.', 'Ines|Are you my replacement?'], null, [
    ['Look at the chair', () => a2last('chair', 'It\'s worn to the shape of one person. You think it would take about a year to fit you.')],
    ['Look at the door', () => a2last('door', 'It\'s standing open, for the first time in nineteen years. When you look back, she\'s looking at it too.')]
  ]);
}
function a2last(k, line) {
  S.flags.a2_answer = k;
  say([line, 'You don\'t answer. She doesn\'t seem to mind. She has had a lot of practice at that.', 'High above you both, the light wobbles, from side to side.', 'Ines watches it. After a while she lifts one hand, and opens it, and shuts it.'], () => {
    a2set('done'); S.fires = [...(S.oldfires || []), ...S.fires]; delete S.oldfires; G.end = 1;
  });
}

HINT.push(() => {
  if (S.act !== 2) return;
  const a = S.area, at2 = (x, y) => S.x === x && S.y === y;
  if (A2('done')) return 'Go back in and sit with Ines. It\'s nearly time to go up.';
  if (!A2('toll')) return at2(1, 3) ? 'Talk to the diving suit.' : 'Keep going down. At a gap, line up with the post on the far side, face it, and throw the hook.';
  if (!A2('angler')) {
    if (a === 'cistern') {
      if (!S.open['cistern1,3:4'] && !S.open['cistern1,3:5']) return S.keys.cistern ? 'We have a key. The locked door is two rooms north of the entrance.' : 'West of the entrance. Push the stone down onto the plate, and take the key.';
      if (!has('spear')) return 'Go through the locked door, clear the room, and open the chest. The gate north is waiting for you to.';
      if (!knows('rime')) return 'North, then east. There is a chest with winter in it.';
      return at2(2, 0) ? 'Two stones, two plates. Push both stones north. One is across the water, so freeze a path from the left. If one sticks, leave and come back.' : at2(1, 0) ? 'West. Rest at the fire first.' : 'Freeze the water in the room with the chest, and go north. Then west.';
    }
    if (!A2('marl')) return 'Plumb has a front door, at the bottom of the stair. Go in, go north, and talk to Marl in the square.';
    return 'The Cistern is under the well house. That is the west end of Plumb.';
  }
  if (!A2('organ')) {
    if (a === 'organ') {
      if (!has('star')) return at2(2, 3) ? 'Push the block north from below. It will stop the spit. Put it on the plate.' : at2(2, 2) ? 'Clear the room, and open the chest.' : 'North of the entrance, then east, then north. The tuner\'s star is there.';
      if (!knows('spark')) return at2(2, 2) ? 'Smash the rocks in the west wall.' : at2(1, 1) ? 'Clear the room, and open the chest.' : at2(1, 2) ? 'Smash the rocks in the north wall.' : 'The star breaks rocks and cracked walls. Go to the room with rocks in its north wall.';
      return at2(1, 0) ? 'Wake the crystal with the hook, or with Spark. Rest. Then go east.' : 'North, all the way, and then east.';
    }
    if (a === 'cistern') return 'The drainpipe in the north wall goes back to Plumb.';
    return a.startsWith('plumb') ? 'Leave Plumb by its front door. The Organ Works is east of the Landing, over the still pool.' : 'East of the Landing is the still pool. Face it and tap FREEZE. The Organ Works is on the other side.';
  }
  if (a === 'organ') return 'The door in the south wall is open now.';
  if (a === 'drain' && S.y > 5) return A2('bell') ? 'Go through the little door.' : S.y === 8 && !A2('letter3') ? 'There is a letter nailed to the gate. Read it.' : S.y === 8 ? 'Rest. Then south.' : 'Down. There is only down now.';
  return 'The rocks are at the south side of the Landing, outside Plumb\'s front door. Smash them, and go down.';
});

ACTS[2] = {
  title: 'End of Act Two', text: () => 'Forty days of oil. Nineteen ships. One chair.',
  begin() {
    S.oldfires = S.fires; S.fires = []; S.asked = 0; warp('drain', 1, 0, 4, 2, 's');
    say(S.mate === 'juna' ? ['The rope ran out an hour ago. Since then it\'s been ledges.', 'Juna|I\'ve looked down this hole every night since I was tall enough to reach the lamp. I never once thought about the stairs.', 'The light of the great lamp comes straight down past you both, like a rope you can\'t hold.']
      : ['The rope ran out an hour ago. Since then it\'s been ledges.', 'The light of the great lamp comes straight down past you, like a rope you can\'t hold.', 'You keep thinking somebody is about to tell you which way to go.']);
  },
  test() {
    const f = {}; for (const k of ['wake', 'tam1', 'arena', 'sword', 'night', 'tamgone', 'wall', 'land', 'junaseen', 'juna', 'keel', 'hammer', 'wreckout', 'wreckin', 'moray', 'lampkey', 'lightout', 'lightin', 'bram', 'model', 'ledger', 'fire', 'got_sword', 'got_axe', 'got_chain', 'got_sickle', 'got_mend']) f[k] = 1;
    const t = Math.random() < .5;
    Object.assign(S, { arms: ['sword', 'axe', 'chain', 'sickle'], arm: 'sword', spells: ['mend'], spell: 'mend', hp: 18, max: 18, mmax: 10, mp: 10, lvl: 8, xp: 190, st: { sta: 3, pow: 2, wis: 1, wil: 2 }, shells: 85, bread: 3, picks: 1, mate: t ? 'juna' : null, flags: { ...f, ended: t ? 'together' : 'alone', together: t ? 1 : 0 } });
  }
};
