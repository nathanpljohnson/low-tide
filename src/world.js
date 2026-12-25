const MAPS = {};
Object.assign(AREA, {
  pit: { name: 'the pit', tune: 'pit' }, flats: { name: 'the flats', tune: 'flats' }, in: { name: 'Keel', tune: 'keel' }, wreck: { name: 'the Marchioness', tune: 'wreck', dark: .38 }, light: { name: 'the Low Light', tune: 'light', dark: .5, hard: 1, tier: 1 }
});
const FL = f => !!S.flags[f];
function scr(area, x, y, ex, rows, o = {}) {
  const g = Array(80).fill('#');
  rows.forEach((r, j) => [...r].forEach((c, i) => { g[(j + 1) * 10 + i + 1] = c; }));
  if (ex.n) g[4] = g[5] = ex.n; if (ex.s) g[74] = g[75] = ex.s;
  if (ex.w) g[30] = g[40] = ex.w; if (ex.e) g[39] = g[49] = ex.e;
  (MAPS[area] = MAPS[area] || {})[x + ',' + y] = { g, ...o };
}
const say = (lines, then, choices) => { G.dlg = { lines: [].concat(lines), i: 0, then, choices }; };

scr('pit', 0, 0, { s: '.' }, ['........', '........', '...,....', '........', '.....,..', '........'], { lock: 1, enter: 'arena' });
scr('pit', 0, 1, { n: 'S', e: 'N' }, ['..#..#..', '..#..#..', '........', '........', '1.#..#,.', '..#..#..'], { gate: 'tam1', enter: 'wake', npc: { 1: { s: 'tam', talk: 'tam' } } });
scr('pit', 1, 1, { w: '.', e: 'S' }, ['.o....o.', '........', '........', '........', '..#..#..', 'o.#1.#.C'], { gate: 'sword', chest: 'sword', npc: { 1: { s: 'guard', talk: 'sleeper' } } });
scr('pit', 2, 1, { w: '.', e: '.' }, ['o......o', '...##...', '...##.g.', '..a.....', '...##...', 'u..##..f'], { look: { u: 'cell11' } });
scr('pit', 3, 1, { w: '.' }, ['.......~', '..1..2.~', '.......~', '.......~', '.......~', '.......~'], { enter: 'wall', npc: { 1: { s: 'merrow', if: () => !FL('wall') }, 2: { s: 'clerk', if: () => !FL('wall') } } });

scr('flats', 0, 0, { e: '.', s: '.' }, ['........', '..,..k..', '.k......', '....,.a.', '..k...,.', 'k..a...k'], { enter: 'land' });
scr('flats', 1, 0, { w: '.', e: '.', s: '.' }, ['i.i.i.ii', 'i......i', '........', '...1....', '........', 'i.....ii'], { enter: 'junaseen', look: { i: 'cairn' }, npc: { 1: { s: 'juna', if: () => !FL('juna'), talk: 'junajoin' } } });
scr('flats', 2, 0, { w: '.', s: '.' }, ['kkkkkkkk', 'k..kkC.k', '..kkkk.k', '..k.ak.k', 'k..kk..k', 'kk....kk'], { chest: 'shells' });
scr('flats', 0, 1, { n: '.', e: '.', s: '.' }, ['...,..c.', '.a......', '...TT...', '...TT...', '......a.', '.a......']);
scr('flats', 1, 1, { n: '.', e: '.', s: '.', w: '.' }, ['........', '.T....T.', '..s.....', '........', '.T..b.T.', 'a......a'], { sign: ['East: Keel. Beds, bread, no questions.', 'West and south: Lantern Hill.', 'South: down. Everything is down from here.'] });
scr('flats', 2, 1, { n: '.', e: '.', w: '.' }, ['HHH1.HHH', 'HEH..HFH', '........', 'HHH...2.', 'HGH.3...', '.......f'], { enter: 'keel', name: 'Keel', tune: 'keel', doors: { E: ['in', 0, 0, 4, 6], F: ['in', 1, 0, 4, 6], G: ['in', 2, 0, 4, 6] }, npc: { 1: { s: 'old', talk: 'keel1' }, 2: { s: 'woman', talk: 'keel2' }, 3: { s: 'man', talk: 'keel3' } } });
scr('flats', 3, 1, { w: '.' }, ['r.r..r.r', '........', '...c....', '....a...', 'r.r..r.r', '1...C...'], { chest: 'pick', npc: { 1: { s: 'pet', if: () => FL('petask') && !FL('pet'), talk: 'pet' } } });
scr('flats', 0, 2, { n: '.', e: '.' }, ['HHH.....', 'HEH.....', '........', '.,......', '..f..,..', '........'], { doors: { E: ['in', 3, 0, 4, 6] } });
scr('flats', 1, 2, { n: '.', e: 'k', s: '.', w: '.' }, ['........', '..d.....', '......a.', '....,...', '.....d..', '.a......']);
scr('flats', 2, 2, { w: 'k', e: 'A', s: 'k' }, ['k.kkkk.k', '....b...', '..a..j..', '........', '.kj...k.', 'kk....kk']);
scr('flats', 3, 2, { w: 'A' }, ['HHHHHHHH', 'HHHEHHHH', '........', '..g..g..', '........', 'f......r'], { enter: 'wreckout', doors: { E: ['wreck', 1, 2, 4, 6] } });
scr('flats', 2, 3, { n: 'k' }, ['kkk..kkk', 'kjk..kk.', 'k......k', 'k.kk.j.k', 'k.k.kkCk', 'kkkkk..k'], { chest: 'heart' });
scr('flats', 1, 3, { n: '.', s: '.' }, ['...P....', '........', '~~~~~~~~', '~~~~~~~~', '........', '....P...'], { enter: 'trench' });
scr('flats', 1, 4, { n: '.' }, ['f.......', '........', 'T.j..b.T', '........', 'HHHEHHHH', 'HHHHHHHH'], { enter: 'lightout', doors: { E: ['light', 1, 3, 4, 6, 'lampkey', 'A heavy door with a glass keyhole. Whatever opens it is not on you.'] } });

const out = (x, y, tx, ty) => ({ E: ['flats', x, y, tx, ty] });
scr('in', 0, 0, { s: 'E' }, ['tttttt.u', '.1......', '........', '...2....', '........', '........'], { doors: out(2, 1, 2, 3), npc: { 1: { s: 'woman', talk: 'shop' }, 2: { s: 'old', talk: 'inn' } } });
scr('in', 1, 0, { s: 'E' }, ['t..u..u.', '..1.....', '........', '....2...', '........', '........'], { doors: out(2, 1, 7, 3), npc: { 1: { s: 'man', talk: 'cook' }, 2: { s: 'woman', talk: 'cookwife' } } });
scr('in', 2, 0, { s: 'E' }, ['uu...t..', '........', '...1....', '........', 't.......', '........'], { doors: out(2, 1, 3, 6), npc: { 1: { s: 'kid', talk: 'kid' } } });
scr('in', 3, 0, { s: 'E' }, ['t.t..u..', '...1....', '........', '........', '......t.', '........'], { doors: out(0, 2, 2, 3), npc: { 1: { s: 'orla', talk: 'orla' } } });

scr('wreck', 1, 2, { s: 'E', n: '.', w: '.' }, ['o......o', '.....a..', '...a....', '........', '......a.', 'o......o'], { enter: 'wreckin', doors: out(3, 2, 4, 3) });
scr('wreck', 0, 2, { e: '.' }, ['C..#..a.', '...#....', '...S..b.', '...#....', '...#..a.', '...#....'], { chest: 'key' });
scr('wreck', 1, 1, { s: '.', n: 'D', e: '.', w: 'R' }, ['o......o', '..c..c..', '........', '.j..a...', '........', 'o......o']);
scr('wreck', 0, 1, { e: 'R' }, ['oooooooo', 'o......o', '...C....', '........', 'o......o', 'oooooooo'], { chest: 'heart' });
scr('wreck', 1, 0, { s: '.' }, ['..g..g..', '........', '...C....', '........', '........', '........'], { chest: 'chain', sealed: 1 });
scr('wreck', 2, 1, { w: '.', e: '.' }, ['..~~~..c', '..~~~...', '..~~~.P.', '..~~~...', '..~~~...', 'P.~~~...'], { enter: 'gap' });
scr('wreck', 3, 1, { w: '.', n: 'D', s: '.' }, ['..c..c..', '........', '....j...', '......f.', '.g......', '........']);
scr('wreck', 3, 2, { n: '.' }, ['...c....', '.b....b.', '........', '........', '........', '...C....'], { chest: 'key', sealed: 1 });
scr('wreck', 3, 0, { s: '.' }, ['h.#F#..h', '........', '........', '........', '........', 'h......h'], { lock: 1, boss: ['Y', 'moray'], doors: { F: ['flats', 3, 2, 4, 3, 'moray', 'A ladder, folded up out of reach.'] } });

scr('light', 1, 3, { s: 'E', n: 'D', w: '.', e: '.' }, ['f.T..T..', '........', '........', '.g....g.', '..T..T..', '........'], { enter: 'lightin', doors: out(1, 4, 4, 4) });
scr('light', 0, 3, { e: '.', n: 'S' }, ['........', '........', '........', '........', '~~~~~~~~', '...q....']);
scr('light', 0, 2, { s: '.' }, ['.g.c..g.', '........', '...C....', '........', '....d...', '........'], { chest: 'key', sealed: 1 });
scr('light', 2, 3, { w: '.', n: 'K' }, ['..j..j..', '......c.', '...b....', '........', '.j....C.', '........'], { chest: 'sickle', sealed: 1 });
scr('light', 2, 2, { s: 'K' }, ['........', '.RRRRR..', '.R.C.R..', '.RRRRR..', '........', '......s.'], { chest: 'heart', sign: ['Scratched into the wall with a blade:', '"If the bread is fresh, ask who baked it."'] });
scr('light', 1, 2, { s: '.', n: '.' }, ['....P...', 'c......j', '~~~~~~~~', '~~~~~~~~', '........', '...P....']);
scr('light', 1, 1, { s: '.', n: 'S' }, ['...c....', '.g....b.', '........', '......g.', '........', 'f.......']);
scr('light', 1, 0, { s: '.', n: 'F' }, ['T......T', '........', '........', '........', '........', 'T......T'], { lock: 1, boss: ['Z', 'bram'], intro: 'bramstart', doors: { F: ['light', 5, 5, 4, 6, 'bram', 'He is standing in front of it.'] }, npc: { 1: { s: 'bram' } } });
scr('light', 5, 5, { s: 'E' }, ['tt....tt', '........', '..m..y..', '........', '........', '........'], { enter: 'room', look: { m: 'model', y: 'ledger' }, tune: 'sad', doors: { E: ['light', 1, 0, 4, 1] }, npc: { 1: { s: 'juna' } } });

Object.assign(ITEM, {
  sword: { n: 'Your sword', l: ['Somebody sharpened it.', 'Let the blue bar fill before you swing and it becomes a spin that cuts through shells and shields. Swinging on an empty bar barely scratches.'], box: 'The chest isn\'t locked. There\'s a little fish burned into the lid.', do() { S.flags.sword = 1; } },
  axe: { n: 'the axe', l: ['Slow, wide and heavy. It chops dead trees and cracks shells.', 'Tap WEAPON to change what you\'re holding.'] },
  chain: { n: 'the hook and chain', l: ['It drags enemies to you, rips away shields, and pulls you across gaps to wooden posts.', 'Line up with a post and the button says HOOK.'] },
  sickle: { n: 'the sickle', l: ['It whirls all the way around you, and it cuts the thick kelp.', 'With the bar full, it keeps on whirling.'] },
  spear: { n: 'the spear', l: ['Long and thin. It reaches things that would rather you didn\'t.', 'With the bar full, you charge, and nothing can touch you while you do.'] },
  star: { n: 'the morning star', l: ['An iron ball on a stick. It breaks rock and cracked walls.', 'With the bar full, it shakes the whole room.'] },
  oldsword: { n: 'the Lantern Blade', l: ['It gives off light, as if it\'s remembering a lamp.'] },
  mend: { n: 'a bottle of tide: Mend', l: ['A spoonful of the old sea, corked. The sea remembers things. This one remembers being well.', 'Tap MAGIC to heal. Magic comes back slowly, or all at once at a fire.'] },
  rime: { n: 'a bottle of tide: Rime', l: ['This one remembers winter. It freezes enemies solid, and you can push them around.', 'Face a pool and the button says FREEZE.'] },
  spark: { n: 'a bottle of tide: Spark', l: ['This one remembers storms. It jumps from enemy to enemy, and wakes up crystals.'] },
  boil: { n: 'a bottle of tide: Boil', l: ['This one remembers the vents at the very bottom. It burns, melts ice and lights braziers.'] },
  hush: { n: 'a bottle of tide: Hush', l: ['This one remembers midnight. Everything in the room falls asleep.'] },
  flood: { n: 'a bottle of tide: Flood', l: ['This one remembers all of it.'] },
  heart: { n: 'a jar of sea-honey', l: ['You gain a whole heart, for good.'] },
  key: { n: 'a key', l: ['It opens one locked door in this place.'] },
  bread: { n: 'two loaves of bread', l: ['Tap BREAD to eat one and heal.'] },
  shells: { n: 'a purse of shells', l: ['They spend like coins.'] },
  pick: { n: 'three picks', l: ['Each one breaks one rock, or one cracked wall. Look closely at walls.'] },
  brine: { n: 'two flasks of brine', l: ['Drink one from the pause menu to refill your magic.'] },
  coat: { n: 'a padded coat', l: ['Everything hurts less.'] }
});

const EV = {
  wake() {
    say(['Forty years ago the tide went out. It never came back.', 'Tam|Up, Twelve. They want you on the sand.', 'Tam|It\'s a crab the size of a cart today. It can\'t steer. Be to one side, and let it meet the wall. Or let it meet somebody else.', 'The gate to the north grinds open.'], () => { S.flags.tam1 = 1; }); S.flags.wake = 1;
  },
  tam() {
    if (FL('tamgone') && FL('tambread') && !FL('tamhalf')) return say(['Tam is still. His hand is open. There\'s half a loaf in it.', 'It\'s the bigger half. He never touched it.'], () => { S.flags.tamhalf = 1; S.bread += 2; sfx('item'); });
    if (FL('night')) return say(FL('tamgone') ? ['Tam is still. His hand is open.'] : ['Tam|...Go on. Before somebody remembers the door.']);
    S.flags.tam1 = 1;
    const l = ['Tam|When a thing flashes white, that\'s it making up its mind. Hit it right then and it falls to bits.', 'Tam|Funny, I\'ve known a lot of numbers down here. I never once met an Eleven.'];
    if (FL('tambread') || FL('tamno') || !S.bread) return say(l);
    say([...l, 'You\'ve got one loaf. He hasn\'t got any. He isn\'t going to mention it.'], null, [
      ['Give him your bread', () => { S.flags.tambread = 1; S.bread--; sfx('item'); say(['Tam|Don\'t be daft.', 'Tam|...Half, then. I\'ll keep you the other half.']); }],
      ['Keep it', () => { S.flags.tamno = 1; say(['Tam|Good. Eat it if it goes badly out there.']); }]]);
  },
  arena() {
    if (FL('arena')) return;
    G.ents.push(mk('a', 48, 40), mk('a', 112, 40)); G.wave = 1; S.arms = ['sword']; S.arm = 'sword';
    say(['They throw you a sword as you walk out. You throw it back when you\'re done. Those are the rules.', 'Tap the red button to swing. If you wait until the blue bar is full, the swing becomes a spin.']);
  },
  arenaDone() {
    S.flags.arena = 1; S.flags.night = 1; S.arms = []; S.arm = null; cupful();
    say(['Its shell is cracked right across, and there\'s a cupful of water in it. Real water. It\'s moving by itself.', 'Then it lights up. Three long flashes, slowly, one after another. And it runs away into the sand.', 'You look up, to see who else saw that. Everyone\'s busy cheering.', 'One person isn\'t. They\'re writing something down.', 'Then it\'s dark, and you\'re in the cells, and they\'ve carried Tam back from his own fight.'], () => {
      warp('pit', 0, 1, 2, 6);
      say(['Tam|Don\'t look at it. Look at me.', 'Tam|There\'s a woman on Lantern Hill, out on the flats. Orla Voss. She fought here and she walked out.', 'Tam|Tell her Tam still owes her a hat.', 'Tam|Twelve. The gate. Listen to the gate.', 'You listen. Every night of your life it has closed with two clicks.', 'Tonight there was one.'], () => { S.flags.tamgone = 1; });
    });
  },
  sleeper() { say(['He\'s snoring. His boots are off, and lined up neatly.', 'On the bench beside him is a whole roast chicken, still hot, with one bite out of it.'], null, FL('leg') || FL('noleg') ? null : [
    ['Leave it', () => { S.flags.noleg = 1; say(['You leave it. He\'ll be in enough trouble in the morning.']); }],
    ['Take a leg', () => { S.flags.leg = 1; S.hp = S.max; sfx('heal'); say(['It\'s the best thing you\'ve ever eaten. Your hearts fill up.']); }]]); },
  wall() {
    say(['Two men stand at the edge of the harbour wall, looking out at where the sea was.', 'Clerk|The tables say forty days, sir. Perhaps fewer.', 'Merrow|Then he had better be quick.', 'Clerk|And if he\'s like the last one?', 'Merrow|The last one was the best we ever had. That was the trouble with him.', 'They leave by the stairs. Boots are coming up behind you. Ahead there\'s only the edge.']); S.flags.wall = 1;
  },
  fall() {
    say(['You were always going to jump. You jump.'], () => { warp('flats', 0, 0, 3, 2); });
  },
  land() {
    say(['You land in a heap of old fishing net. Somebody has piled it very high, right here.', 'The bottom of the sea goes on forever, and all of it slopes gently down.']); S.flags.land = 1;
  },
  junaseen() { say(['Someone is stacking stones into a little tower. There are others.']); S.flags.junaseen = 1; },
  junajoin() {
    say(['Juna|Oh! You\'re from the pit. You\'ve got the haircut.', 'Juna|I\'m Juna. I walk the flats and find things. It\'s a living, if you like bread.', 'She has a satchel with a little fish stitched on the flap.', 'Juna|Lantern Hill? I know the way. South of here, then west. Walk with me, it\'s safer in twos.', 'Juna joins you. Tap JUNA any time you\'re not sure where to go.'], () => { S.flags.juna = 1; S.mate = 'juna'; G.npcs = []; G.trail = []; });
  },
  cairn() { say([FL('juna') ? 'Juna|Friends of mine. The flats take people.' : 'Stones, stacked with care.', 'You count the little towers. Ten.']); },
  keel() { S.flags.keel = 1; say(['Keel. When the water left, nineteen ships sat down in the mud together. Nobody has moved them, so now it\'s a town.']); },
  keel1() { say(FL('moray') ? ['Old sailor|You killed the thing in the Marchioness? With what, that?', 'Old sailor|My brother was purser on that ship. Thank you.'] : ['Old sailor|People think the sea dried up. Dried! Where\'s the salt, then? There should be salt to your knees.', 'Old sailor|It didn\'t dry. It went somewhere.']); },
  keel2() { say(['Net-mender|The further down you walk, the bigger they get. It\'s not magic. Down is where the last puddles were, so down is where everything went to eat everything else.', FL('juna') ? 'Net-mender|Hello again, Juna love. Is this a new one?' : 'Net-mender|Mind yourself.', FL('juna') ? 'Juna|A new friend. Yes.' : 'She goes back to her net.']); },
  keel3() { say(['Man with a cart|Every spring somebody orders forty loaves and a crate of lamp oil, paid in full, left on the step.', 'Man with a cart|I don\'t ask. You know what happens to people who ask? They stop getting an order for forty loaves.']); },
  shop() { shop('Innkeeper', 'What\'ll it be?', [['bread', 6], ['pick', 14], ['coat', 40]]); },
  inn() { say(['Guest|I met a fighter in here, last spring. Big fellow, red scarf, laughed at everything.', 'Guest|He had a hook on a chain, and the girl with him was forever telling him which way to go.', 'Guest|He said he\'d come back and pay for my supper. He didn\'t seem like a liar.'], null, FL('supper') || S.act > 1 || S.shells < 6 ? null : [
    ['Pay for his supper (6 shells)', () => { S.flags.supper = 1; S.shells -= 6; sfx('coin'); say(['You put six shells down on the bar, and go before he can turn round.']); }],
    ['Say nothing', null]]); },
  cook() { say(['Cook|Shellbacks? Hard in front and soft behind. Get round them, or let them run into something.', 'Cook|A hammer will do it too. Then butter.']); },
  cookwife() { say(['Baker|There used to be a light down at the bottom of the slope. The Low Light. For ships.', 'Baker|I was a girl before I thought to ask. What kind of lighthouse gets built at the bottom of the sea?']); },
  kid() {
    if (FL('pet') && !FL('petdone')) { S.flags.petdone = 1; S.max += 2; S.hp = S.max; sfx('item'); return say(['Pim|BUTTON! You found him! Did he bite you? He bites everyone.', 'Pim|Here. It\'s honey. I was saving it for if I got sad, and now I\'m not going to.', 'You gain a whole heart, for good.']); }
    if (FL('petdone')) return say(['Pim|Button says thank you. That\'s what the clicking is.']);
    S.flags.petask = 1; say(['Pim|Have you seen a crab? He\'s small and he has a ribbon and he\'s called Button.', 'Pim|He likes the big ribs, east of town. He thinks they\'re his mum.']);
  },
  pet() { say(['A very small crab with a ribbon looks up at you, and bites you, and climbs into your pocket.'], () => { S.flags.pet = 1; G.npcs = []; sfx('item'); }); },
  orla() {
    if (FL('hammer')) return say(FL('moray') ? ['Orla|You\'ve got the glass key. Then you\'re going down there.', 'Orla|I got as far as the trench, once. I looked over it and I went home, and I\'ve never been sorry.', 'Orla|If you meet someone who wants to stop you, let them say their piece before you hit them.'] : ['Orla|Still here? East, through the kelp, and chop the dead trees.', 'Orla|Axe for shells. Sword for everything that\'s stupid enough to flash at you.']);
    say(['Orla|Pit haircut. Which one sent you?', 'You tell her about Tam, and the hat.', 'She\'s quiet for a while. Then she looks past you, at Juna, for slightly too long.', 'Orla|You.', 'Juna|We haven\'t met.', 'Orla|...No. My mistake. My eyes are bad.', 'Orla|Merrow\'s been hunting for whatever drank the sea. If you want to be free of him, find it first. The way down is past a locked light, and the key went down with the Marchioness, east of the kelp.', 'Orla|Take my axe. The way east is all dead trees. It\'s good on shells, too.'], () => {
      S.flags.hammer = 1; give('axe');
    });
  },
  wreckout() { S.flags.wreckout = 1; say(['The Marchioness, lying on her side. Someone has propped the hatch open with a barrel.', FL('juna') ? 'Juna|Lucky.' : 'Lucky.']); },
  wreckin() { S.flags.wreckin = 1; say(['Juna|Mind the jellies. When they\'re lit up, don\'t touch.', 'Juna|And if something spits at you, hit the spit. It goes right back.']); },
  gap() { if (has('chain')) return; say(['The floor has fallen in. There\'s a post standing on the far side.', 'Juna|If we had a hook... I bet there\'s one behind that locked door.']); return true; },
  trench() { if (has('chain')) return; say(['A trench, too wide to jump and too deep to see into. There\'s a post on the far side.', 'Juna|We need the key from the wreck anyway. Let\'s go there first.']); return true; },
  moray() {
    S.flags.moray = 1;
    say(['The eel goes still. Something is caught between its teeth: a key made entirely of glass.', 'Juna|That\'s it. That\'s the Low Light.', 'Juna|You\'re the first one who... I mean, you\'re good at this. Come on.', 'Behind where it lay there\'s a small corked bottle, and the water inside it is moving.', 'A ladder drops from the hatch at the top of the room.'], () => { S.flags.lampkey = 1; give('mend'); });
  },
  lightout() { S.flags.lightout = 1; say(['The Low Light. It\'s built like a lighthouse, except the lamp is at the wrong end.', 'Juna|I\'ve never been past this door.', 'You notice she says that carefully, the way you\'d put down something heavy.']); },
  lightin() { S.flags.lightin = 1; say(['There\'s a fire already burning. There\'s always a fire already burning.']); },
  bramstart() {
    say(['A big man in a red scarf is sitting against the far door with a sword across his knees. There\'s a hook on his belt, and an axe.', 'Man|Turn around, friend. I\'m asking nicely. I ask everybody nicely.', 'Man|You\'re Twelve, aren\'t you? Then she\'s with you.', 'Juna|...Hello, Bram.', 'Bram|I won\'t let you do it to another one. I\'m sorry. This is me being kind.']);
  },
  bramhalf() { say(['Bram|Did you ever wonder why the road was so easy?']); },
  bram() {
    S.flags.bram = 1;
    say(['Bram sits down, all at once, like someone let go of his strings. He\'s laughing.', 'Bram|All right. All right. You\'re better than me, that\'s a shame.', 'Bram|I\'ll live. I\'m Eleven, by the way. Pleased to meet you.', 'Bram|Go in, then. Read the book. And then ask her who packs the chests.', 'Juna isn\'t standing beside you any more.']); S.flags.junagone = 1; S.mate = null;
  },
  room() { if (FL('ended') && S.act === 1) { G.end = 1; return; } say(['A small, warm, tidy room. There\'s a table, and a desk with a book on it.']); return true; },
  model() {
    S.flags.model = 1;
    say(['It\'s a model of the seabed, made of sand and cork. Here\'s the harbour wall. Here\'s a tiny heap of net below it.', 'Here\'s Keel, and Lantern Hill, and the wreck. Little pins mark the places you found chests. Little red pins mark the places you found fires.', 'There are twelve painted figures. Ten are lying down. One sits by the lamp.', 'The last one is you. She got the haircut right.'], roomCheck);
  },
  ledger() {
    S.flags.ledger = 1;
    say(['The book is neat, in blue ink. There\'s a fish drawn on the cover.', '"Four. Told him everything first. He ran the second night."', '"Seven. Lost in the wreck. Move the bread closer to the door."', '"Eleven. Reached the Light. Read this book. Refused."', '"Twelve. Won his tenth. One click. Net is up. Chicken for the guard. He tried to save the old man\'s hand from getting cold. I think I like this one."'], roomCheck);
  },
  juna2() {
    say(['Juna|You found my handwriting.', 'Juna|The gate was me. The net, the fires, the axe Orla thinks is hers. Merrow runs the pit, and I run the road. He finds people who can fight. I find out if they can walk.', 'Juna|The first four, I just asked. Please go down and stop the thing that\'s drinking the sea. Do you know how far they got?', 'Juna|People will go a lot further running away than they ever will being sent.', 'Juna|So I gave you something to run from. I\'m sorry about Tam. That part wasn\'t mine. I want you to know which parts were mine.'], null, [
      ['"Why not go yourself?"', () => juna3('Juna|Because it knows me. Come here. Look.')],
      ['"Ten people died."', () => juna3('Juna|I know. I stacked the stones. Come here. Please. Look at why.')]
    ]);
  }
};
function juna3(first) {
  say([first, 'She takes you to the window. The great lamp of the Low Light is pointing straight down, into a hole with no bottom.', 'She covers it with her hand, and uncovers it. Three long flashes, into the dark.', 'You wait. Nothing. Then, a very long way down:', 'Three long flashes back.', 'You\'ve seen that before. There was a cupful of it, in a crab.', 'Juna|My mother built this lighthouse, forty years ago. She went down there to ask it to stop.', 'Juna|That\'s her handwriting.'], null, [
    ['Take the lamp. "Walk with me, then."', () => finish('together')],
    ['Take the lamp. "I go alone. My road, this time."', () => finish('alone')]
  ]);
}
function finish(e) { S.flags.ended = e; S.flags.together = e === 'together' ? 1 : 0; S.mate = e === 'together' ? 'juna' : null; S.flags.junagone = 0; G.end = 1; }
ACTS[1] = { title: 'End of Act One', text: () => FL('together') ? 'Two of you go down.' : 'You go down with a lamp, alone. Behind you, someone starts stacking the first stone, and then stops, and puts it down.' };
function roomCheck() {
  if (!FL('model') || !FL('ledger') || FL('ended')) return;
  G.npcs.push({ s: 'juna', x: 72, y: 104 }); sfx('door'); EV.juna2();
}
HINT.push(() => {
  if (S.act !== 1) return;
  const j = 'Juna|', w = S.area === 'wreck', l = S.area === 'light';
  if (FL('ended')) return 'Go to the window in the room behind Bram. It\'s time to go down.';
  if (!FL('juna')) return !FL('tam1') ? 'Talk to Tam. Stand next to him and tap the button when it says TALK.' : !FL('arena') ? 'Go north, onto the sand.' : !S.arm ? 'The east gate isn\'t locked. Look for your sword.' : S.area === 'pit' ? 'Keep going east.' : 'There\'s someone to the east.';
  if (FL('bram')) return S.area === 'light' && S.x === 5 ? 'Look at the table, and the book.' : 'The door behind Bram is open.';
  if (!FL('hammer')) return j + 'Orla\'s house is on Lantern Hill. From the crossroads with the sign, go west, then south.';
  if (!FL('moray')) {
    if (!w) return j + 'East of the salt flat there\'s kelp. Cut it with your sword. Then chop the dead trees and we\'re at the wreck.';
    if (!has('chain')) return S.keys.wreck || S.open['wreck1,1:4'] ? j + 'We have a key. North of the entrance, then north again.' : j + 'I\'d look west of the entrance for a key.';
    return S.keys.wreck || S.open['wreck3,1:4'] ? j + 'The locked door in the far east room, going north. Eat something first.' : j + 'East, across the gap. Line up with the post and throw the hook. Then south for a key.';
  }
  if (!l) return j + 'The trench is south of the salt flat. Stand in line with the post, face it, and throw the hook.';
  return S.keys.light || S.open['light1,3:4'] ? j + 'North. All the way north.' : j + 'West room. Throw the hook at the crystal over the gap, then go north for the key.';
});
