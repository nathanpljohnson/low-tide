const tdhold = (kind, then) => typeof perform === 'function' ? perform(kind, then) : then();
const tdone = f => { if (FL(f)) return true; S.flags[f] = 1; return false; };
const tdodd = () => A3('oddgone');

Object.assign(AREA, {
  sand: { name: 'under the pit', tune: 'pit', tier: 2, hard: 2, dark: .3, theme: { f: '#5b5a6e', f2: '#4f4e62', w: '#8b8aa2', w2: '#3a384e', w3: '#2a283a', v: '#0e0c18', style: 'stone' } },
  low: { name: 'the shallows', tune: 'none', out: 0, tier: 3, hard: 2, dark: .22, theme: { f: '#a9a893', f2: '#979782', w: '#7fb4b4', w2: '#2a6478', w3: '#1c4560', v: '#0c2238', style: 'sand' } }
});

function tdart() {
  if (typeof SP === 'undefined' || SP.even) return;
  people('even', { h: '#a89486', c: '#4f8a5a', d: '#27553f' });
  const draw = (k, w, h, f) => { const c = cv(w, h), x = c.getContext('2d'); f((a, b, m, n, q) => { x.fillStyle = q; x.fillRect(a, b, m, n); }, x); SP[k] = c; const o = cv(w, h), y = o.getContext('2d'); y.drawImage(c, 0, 0); y.globalCompositeOperation = 'source-in'; y.fillStyle = '#fff'; y.fillRect(0, 0, w, h); white[k] = o; };
  const K = PAL.k, N = PAL.n, D = PAL.N, lie = (k, s) => draw(k, 18, 16, (R, x) => { x.translate(17, 0); x.rotate(Math.PI / 2); x.drawImage(SP[s].s[0], 0, 0); });
  lie('evenlie', 'even'); lie('oddlie', 'odd');
  draw('lodger', 40, 36, (R, x) => {
    R(8, 0, 30, 24, K); R(9, 1, 28, 22, '#3a384e'); R(9, 1, 28, 3, '#8b8aa2'); R(9, 20, 28, 3, '#5b5a6e'); R(11, 5, 24, 14, '#0e0c18'); R(20, 14, 14, 4, '#b8a888'); R(20, 13, 4, 2, '#f4efe0'); for (let a = 12; a < 36; a += 4) { R(a, 4, 2, 16, '#6c7690'); R(a, 4, 1, 16, '#aeb8c8'); }
    x.drawImage(sprite(HALF.bigcrab, 1, { o: '#d08a6a', O: '#8a4a40', y: '#f4cf62' }), 2, 14);
  });
  draw('bottle', 10, 14, R => { R(1, 5, 8, 9, '#1f5a5c'); R(3, 2, 4, 4, '#1f5a5c'); R(2, 6, 6, 7, '#6fd0bc'); R(4, 3, 2, 3, '#6fd0bc'); R(2, 6, 1, 6, '#d8fff4'); R(4, 7, 3, 5, '#fff6e0'); R(4, 9, 3, 1, '#b89a78'); R(3, 0, 4, 3, '#c8945a'); R(3, 0, 4, 1, '#e8b87a'); });
  for (const [k, a, b] of [['cup', '#2f6a78', '#58c8c0'], ['cuplit', '#a4ece2', '#ffffff']]) draw(k, 26, 18, R => { R(0, 5, 8, 9, '#8a4a40'); R(18, 4, 8, 9, '#8a4a40'); R(1, 5, 6, 3, '#d08a6a'); R(19, 4, 6, 3, '#d08a6a'); R(5, 10, 16, 6, a); R(8, 8, 10, 9, a); R(9, 10, 7, 3, b); });
  draw('a4sword', 10, 22, R => { R(3, 0, 4, 14, K); R(4, 0, 2, 14, PAL.m); R(4, 0, 1, 14, PAL.w); R(4, 0, 2, 3, N); R(1, 4, 8, 3, K); R(2, 5, 6, 1, PAL.y); R(1, 14, 8, 2, '#7d7c69'); });
  draw('a4rope', 8, 96, R => { for (let i = 0; i < 96; i += 4) { R(2, i, 4, 4, K); R(3, i, 2, 4, '#d8b080'); R(3, i, 1, 2, '#f0d8a8'); } });
  draw('a4bub', 30, 28, (R, x) => { x.fillStyle = 'rgba(190,250,240,.35)'; x.beginPath(); x.ellipse(15, 14, 14, 13, 0, 0, 7); x.fill(); x.strokeStyle = '#e8fffa'; x.stroke(); x.drawImage(SP.juna.s[0], 7, 7); R(7, 5, 5, 1, '#fff'); R(5, 7, 1, 4, '#fff'); });
  draw('a4barge', 44, 26, (R, x) => { x.drawImage(SP.even.s[0], 26, 0); R(4, 5, 18, 9, K); R(5, 6, 16, 8, '#5fae6a'); R(5, 6, 16, 2, '#f4efe0'); R(8, 9, 10, 1, '#2f6a50'); R(0, 13, 44, 8, K); R(1, 14, 42, 3, '#e8c088'); R(2, 17, 40, 3, N); R(22, 9, 4, 4, '#f4efe0'); R(0, 21, 44, 2, PAL.w); R(5, 23, 12, 1, '#4f93b8'); });
}

scr('sand', 0, 0, { n: 'E', e: '.' }, ['..#..#..', '..#..#..', '........', '........', '.1#..#2.', 'f.#..#..'], { enter: 'a3_cells', name: 'the cells', doors: { E: ['sarrow', 0, 2, 7, 4] }, npc: { 1: { s: 'guard', talk: 'a3_cellguard' }, 2: { s: 'orla', talk: 'a3_cellorla' } } });
scr('sand', 1, 0, { w: '.', e: '.' }, ['o......o', '...##...', '...##...', '........', '...##...', 'o..##..s'], { sign: ['Cell Nine\'s wall, or what\'s left of it. Somebody\'s scratched a list of soups. It\'s all one soup.', 'Under it, in a different hand: "I made up a tune about the soup. It goes up, and then it comes down."'], foes: [['hermit', 7, 2], ['hermit', 3, 6], ['slug', 7, 5], ['ray', 5, 4]] });
scr('sand', 2, 0, { w: '.' }, ['p......p', '........', '........', '........', '........', 'p......p'], { enter: 'a3_sand', name: 'the sand', dark: .16, lock: 1, boss: ['a3_lodger', 'a3_lodger'], intro: 'a3_lodgerin' });
scr('low', 2, 0, { n: 'E', w: '.' }, ['W......W', '........', '........', '........', '........', 'WW....WW'], { enter: 'a4_lowin', doors: { E: ['bed', 3, 2, 4, 5, 'a4_back', 'That\'s the way on. You look at it. Your feet don\'t.'] } });
scr('low', 1, 0, { w: '.', e: '.' }, ['WWWWWWWW', 'WW....WW', '........', '........', 'WW....WW', 'WWWWWWWW'], { enter: 'a4_lowwalk' });
scr('low', 0, 0, { e: '.' }, ['p......p', '........', '........', '........', '........', 'WW....WW'], { enter: 'a4_lowrope', name: 'the end of a rope', dark: .08 });

BOSS.a3_lodger = { name: 'The Lodger', hp: 175, spr: 'lodger', r: 13, speed: .45, armor: 1, yank: 1, weak: 'spark', tune: 'boss', at: [80, 44], halfEv: 'a3_lodgerhalf', end: 'a3_lodgerend',
  moves: [{ m: 'charge', v: 2.6, tell: 46, stun: 95 }, { m: 'ring', r: 38, near: 54, tell: 46 }, { m: 'shot', n: 3, tell: 36, rec: 42 }],
  half: [{ m: 'charge', v: 2.8, tell: 44, stun: 90, dmg: 2 }, { m: 'ring', r: 42, near: 58, tell: 44, dmg: 2 }, { m: 'rain', n: 5, tell: 36, rec: 42, dmg: 2 }] };

const tdnpc = (s, x, y, talk, still) => G.npcs.push({ s, x: x * 16 + 8, y: y * 16 + 8, talk, still });

Object.assign(EV, {
  a3_board() {
    if (S.mate !== 'odd' || tdone('a3_board')) return;
    say(["Odd has stopped at the board by the railings. He reads it, and then he reads it again.", "Odd|What? No. Nobody. Nobody you'd know.", "Odd|Shall we get on?"]);
  },
  a3_clock() { if (A3('tables') && A3('odd') && !A3('gone')) EV.a3_gone(); },
  a3_gone() {
    say(["You turn round to tell Odd.", "He isn't there. His tray is. It's on the top stair with the lid folded back, and everything in it squared up neatly.", 'There\'s the price list. He\'s crossed out all the prices. Underneath: "Sorry. Odd."', "Your hand goes to your belt by itself.", "The bottle that remembers being well is gone.",
      'Merrow|The cheerful boy? He writes to me. Every morning since the thaw. Such a polite hand. "Dear sir, please may I have my father back."', "Merrow|A bargeman. He came in the winter with his cap in his hands. He wanted a bottle, a whole quart, that remembered being well. There was a child sick.", "Merrow|He'd nothing to buy it with. He looked about for something, and he sold me himself.", "Merrow|I thought, now there's a strong one. I gave him a number, and I went in to supper.", "Thirteen, it says on the board by the pit. The paint's still wet.",
      "The bell's still going. Merrow has stopped pulling the rope. He's looking at it.", "Merrow|That's the harbour bell. It opens the gates, so that the boats can get out.", "Merrow|It opens all the gates.", "There are more things than people under that pit."], () => {
      Object.assign(S.flags, { a3_gone: 1 }); S.mate = null; G.trail = []; S.spells = S.spells.filter(s => s !== 'mend'); if (S.spell === 'mend') S.spell = S.spells[0]; S.bread += 4; S.brine += 2; sfx('item');
      say(["You've lost: Mend.", "You've got: four loaves, two flasks of brine, and an empty tray.", "The pit's west of the square, at the bottom of the Long Stairs. Run."]);
    });
  },
  a3_run() { if (tdone('a3_run')) return; say(["All down the Long Stairs, front doors are opening, and people are carrying boats out of their living rooms.", "And under the bell, a long way down, somebody's calling out a price list.", '"Bread, nine! Brine, twelve! Picks, sixteen!"', "He isn't selling. He's looking for somebody who'd know it anywhere."]); },
  a3_cells() { tdart(); if (tdone('a3_cells')) return; say(["You know the smell before you know anything else.", "Nobody's moved your straw.", "All the doors are open, and all the cells are empty. Somebody's been round here with a hat on."]); },
  a3_cellguard() { say(tdodd() ? ["Guard|I used to carry a man's two shells to the hatter. I thought that was the worst walk in this city."] : ["Guard|The bell did the big gates. The ones with people in, I'd done already.", "He's holding a broom like a spear. He's shaking, and he hasn't gone home.", "Guard|It's through there, on the sand. It's outgrown its shell."]); },
  a3_cellorla() { say(tdodd() ? ["Orla doesn't say anything. She's taken the hat off."] : ["Orla|Nine out, and up the stairs. That's everyone but the big fellow. He says somebody's got to stand in the way till they're clear.", "Orla|And a boy went past me like I was furniture. Shouting about BREAD.", "Orla|East, Twelve. I've got the stairs."]); },
  a3_sand() {
    tdart(); if (tdodd()) return;
    if (A3('lodger')) return EV.a3_well(); tdnpc('even', 7, 1); tdnpc('odd', 2, 1);
  },
  a3_lodgerin() { say(["It's a hermit crab. They caught it small, years ago, in somebody's teapot. It kept on growing, and nobody ever brought it a bigger pot.", "So it's moved into Cell Nine. It's wearing it. The bed's still made.", "Against the far wall there's a big man with no breath left, standing in front of a little gate with his arms out.", "Odd|DAD!", "It's iron in front. Let it run into a wall. And iron never did like a storm."]); },
  a3_lodgerhalf() { say(["The bars have bent. It can't get any further in, and it can't get out. It's never been so cross."]); },
  a3_lodgerend() { G.npcs = []; say(["The cell comes off, all in one piece. What's underneath is pink, and soft, and about as big as a dog, and very embarrassed. It runs for the stairs.", "You look round for Odd, because he'd have laughed at that."], EV.a3_well); },
  a3_well() {
    tdart(); S.flags.a3_lodger = 1; G.m.tune = 'sad'; G.npcs = []; G.trail = []; tdnpc('evenlie', 5, 3); tdnpc('odd', 6, 3); Object.assign(G.p, { x: 72, y: 78, d: 'n', atk: null }); S.px = 72; S.py = 78;
    const ask = l => say(l, null, [['Take the bottle', take], ['"No."', no], ['"Half each?"', half]]);
    const half = () => say(["Odd|I thought of that. Half a well person's only an ill one.", "Odd|Then there'd be two of us poorly, and nobody to make the soup."], null, [['Take the bottle', take], ['"No."', no]]);
    const no = () => say(["Odd|No. I know. I'd have said that.", "The big man breathes in. You both wait, to hear if he's going to do the other half.", "He does. Only just.", "Odd|I'm not being brave. I'm paying him back."], null, [['Take the bottle', take], ['"I can\'t."', cant]]);
    const cant = () => { S.flags.a3_cant = 1; say(["Odd|That's all right. You don't have to. That's all right.", "He puts the bottle between his knees, and gets his own two hands round it. They shake so hard that it rings.", "You listen to it ring for as long as you can.", "Then you put your hands round his."], pour); };
    const take = () => say(["You take the bottle. He puts his hand flat on the top of it, like someone being sworn in.", "Odd|Don't let go in the middle. That'd be the worst of both."], pour);
    const pour = () => tdhold('bottle', EV.a3_after);
    const on = l => ask([l, "Odd|He sold himself for me. Did you know? I was ill. Properly. I got a whole quart of it, and when I could stand up again, there was nobody there to thank.", "Odd|It never went away. It's still in there. I'm lovely in the mornings, and about noon I go out a bit, and then I come in again.", "High. Low. High. Low. Those wet footprints. You thought it was his boots.", "Odd|I'm not better, you see. I'm ill, with the sea stood in front of it.", "He looks at his dad. He looks at the empty bottle. You watch him do the sum. He's a shopkeeper. He's quick.", "Odd|You can't make any more of it. It's only ever got to be somewhere.", "Odd|I'd do it myself, but my hands go. Would you hold the bottle?"]);
    say(["He's on his knees. He's got your bottle in his hand, upside down, and he's shaking it.", "Odd|It doesn't work. It only does cuts. It's a spoonful, it only does CUTS.", "He sees it's you. He holds the bottle out. It's empty. He's wiped it.", "Odd|I was going to put it back. You'd never have known.", "The big man's breathing like a door in the wind. You've sat where Odd's sitting. You know how long this takes."], null, [
      ['Sit down with him', () => on("You sit down on the sand. He leans on you a bit. He's very cold. He always has been.")], ['"Why didn\'t you ask?"', () => on("Odd|Because you'd have said yes. And then it'd be you that gave it to me, and it didn't work.")]]);
  },
  a3_after() {
    G.npcs = []; tdnpc('oddlie', 6, 3, null, 1); tdnpc('evenlie', 4, 3);
    say(["Sixteen. You know it's sixteen. Everybody on the coast knows it's sixteen.", "It isn't heavy, all that a person's got. It's about a quart.", "You lift the big man's head, and you give it to him. You go slowly. You don't spill any.", "The colour comes up in his face, like somebody carrying a lamp upstairs."], () => {
      G.npcs = []; tdnpc('oddlie', 6, 3, null, 1); tdnpc('even', 5, 3);
      say(["He breathes in. He breathes out. He does it again, as if there was nothing to it.", "Big man|I had the strangest", "Then he sees who's next to him.", "Nobody says anything for a while.", "Even|That was paid for.", "Even|I bought him that. That was HIS.", "He takes the bottle off you. He holds it to the boy's mouth, and tips it, and waits, the way you'd wait for a child to take his medicine.", "You tell him it was Odd's idea. That's true. It doesn't help.", "Even|Did he say it was all right?", "You nod.", "Even|He says that about everything."], () => {
        say(["He doesn't shout. He finds the tray, and wipes it, and shuts the lid. Then he picks his son up, as if he'd only dropped off on the way home.", "And he sings to him, not very loudly, all the way up the stairs and out of that place.", '"Bread, nine. Brine, twelve. Picks, sixteen."', "It's a price list. You'll know it for the rest of your life."], () => {
          G.npcs = []; G.m.tune = 'none'; S.flags.a3_oddgone = 1; if (!knows('mend')) S.spells.unshift('mend'); S.spell = 'mend'; S.mp = S.mmax;
          say(["He's left you the bottle. There's a spoonful in the bottom that wouldn't pour.", "You got: Mend.", "It still remembers being well. It remembers one other thing now."]);
        });
      });
    });
  },
  a3_even() { say(["Even has got the rope over his shoulder. The barge comes unstuck, first try. There's somebody on it, under the good blanket.", "Even|Perfectly good, he told everyone she was. He never once had her in the water.", "Even|I'm going to find out."]); },

  a4_sword() {
    if (!FL('a4_rope')) return say(["Your sword. You put your hand out for it, and your hand stops.", "You've picked that thing up every time somebody asked. You never noticed you could not.", "You leave it where it is.", "There's a bit of daylight, a long way off to the west."]);
    if (S.bag) { S.arms = S.bag.arms; S.arm = S.bag.arm; delete S.bag; } S.flags.a4_back = 1; G.npcs = []; sfx('item'); G.dirty = 1;
    say(["It's only a sword. It doesn't light up. It doesn't know your name. It never picked you.", "You pick it up.", "Bram|There. That's all that ever happens. Everyone thinks there's a trumpet.", "Bram|North, is it?"]);
  },
  a4_lowin() {
    tdart(); if (!FL('a4_back')) tdnpc('a4sword', 6, 3, 'a4_sword', 1); if (FL('a4_down')) return;
    const up = () => { S.flags.a4_down = 1; say(["You get up. It takes a few goes."]); };
    const three = () => say(["Nobody comes.", "That's the trouble with being the one who comes."], null, [['Get up', up]]);
    const two = () => say(["The water comes up as far as your ear, and has a listen, and goes away again.", ...(tdodd() ? ['"Bread, nine," it says. It only knows what it\'s heard.'] : [])], null, [['Get up', up], ['Stay down', three]]);
    const one = () => say([tdodd() ? "You held the bottle. You poured the oil. You had her by the hand." : "You poured the oil. You had her by the hand.", "You did what you were asked, every time, and you did it well."], null, [['Get up', up], ['Stay down', two]]);
    say(["You're on your back, somewhere shallow. You don't know how long.", "Your sword's standing up in the sand, a little way off, where the water put it down. It was quite careful about it.", "You don't get up."], null, [['Get up', up], ['Stay down', one]]);
  },
  a4_lowwalk() {
    if (FL('a4_rope') || tdone('a4_lowwalk')) return;
    say(["Nobody stops you. You'd half thought somebody would.", "The bottles on your belt are talking in their sleep. The sea only ever says what it's heard.", '"Are you my replacement?"', '"You\'re strong enough. What a pity."', ...(tdodd() ? ['"Would you hold the bottle?"'] : []), "Everybody you ever met had something for you to carry.", "You keep walking. It's quite easy. It's only one foot, and then the other one, the other way."]);
  },
  a4_lowrope() {
    tdart(); if (FL('a4_rope')) return tdnpc('a4rope', 6, 2, 'a4_ropelook', 1); tdnpc('a4rope', 6, 2, 'a4_rope', 1); tdnpc('bram', 4, 3, 'a4_rope');
    if (tdone('a4_lowrope')) return;
    say(["A rope's hanging down out of the dark, with daylight on the top end of it.", "At the bottom end there's somebody enormous in a red scarf, going slowly round and round, trying to get his foot out.", "Bram|Don't help. I've nearly got it. ...TWELVE!", "He looks behind you, for Juna. Then he looks at your hands, and there's no sword in them.", "He doesn't laugh.", "Bram|Right. Sit down. There's pie.",
      tdodd() ? "You tell him. The boy, and the bottle. The oil. Her hand." : "You tell him. The oil. Her hand.", "You tell him they've got the wrong one. You think you've always known.",
      "Bram|Well, of COURSE you're not the one. There isn't a one! There were twelve of us!", "Bram|I was stronger than you. Four was cleverer. Nine could sing. Do you know what you were? You were next.", "Bram|I said no, up there. It was a good no. I'd say it again.", "Bram|So you can have one too. That's the way up. There's soup at the top. Nobody'll say a word to you, and if they do, I'll sit on them.", "He means it. He shuffles over, so that you can get to the rope."]);
  },
  a4_rope() {
    const light = ["And out in the middle of all that dark, going the wrong way, there's a smaller one. It's only a hand lamp. It's flashing.", "It isn't saying STAY. It isn't saying anything. She's just letting you know there's somebody in."];
    const on = l => say([...l, "Nobody's making you.", "You look at your hands. They're only hands. They're what there is."], () => {
      S.flags.a4_rope = 1; S.mate = 'bram'; S.asked = 0; S.hp = S.max; S.mp = S.mmax; G.trail = []; G.npcs = G.npcs.filter(n => n.s !== 'bram'); sfx('heal');
      say(["Bram|I won't be a lighthouse. I've been very clear about that.", "Bram|But nobody ever asked me to be a WALL.", "He eats the last of the pie in one go, and wipes his axe on his trousers.", "Bram|Come on. You left something in the sand."]);
    });
    say(["You put your hand on the rope. It's tight. Somebody's got hold of the other end.", ...(tdodd() ? ["Bram|That's Even. He came down to the hatch with a barge and a rope, and he wouldn't let anyone else have a turn.", "Bram|He says it's for whoever's down here. He says he's got nothing else on.", "You can feel him, all that way up. He isn't pulling. He's just got hold of it."] : ["Bram|That's Hob. Forty years of rope, and he won't let anyone else hold it."])], null, [
      ['Climb', () => on(["You climb. You're good at it. It's the easiest thing you've done all week.", "When you're as high as a house, you can see out over the top of the water.", "A long way east there's a small light. One long. Two long. The third one spits.", ...light, "You hang there for a bit.", "You climb down.", "Bram|Forget something?"])],
      ['Let go of it', () => on(["You give it two tugs, so he knows you're here. Then you let go.", "It tugs back. Twice.", "It's very quiet. You can see a long way, down here, when you stop. A long way east there's a small light. One long. Two long. The third one spits.", ...light])]]);
  },
  a4_ropelook() { say(["The rope. It's still tight. He's still got hold of it."]); },
  a4_grip() {
    tdnpc('a4bub', 2, 5.6);
    say(["The end of the lane, with the water stood all round it. And she's right there. The room of air has come up to the edge, where the wall's thin, and stopped.", "Juna|It's turning round. Twelve, there's not much left in here to breathe. You'll have to be quick.", "You put your arm in, up to the shoulder. It's so cold that it's loud.", "Her hand's there."], () => tdhold('grip', () => {
      say(["You never let go.", "She did. It was the only way to get you out of there.", "You'd have done the same. That's no use to you at all.", "Her lamp goes away through the green, smaller, and smaller, and round a corner.", "Then the wall comes down on you like a house."], () => {
        S.flags.a4_low = 1; S.bag = { arms: S.arms, arm: S.arm }; S.arms = []; S.arm = null; S.mate = null; warp('low', 2, 0, 4, 4, 's');
      });
    }));
  },
  a4_s_even() {
    if (tdone('a4_s_e')) return say(["Even|Go on, then. She'll be in again at half past six. I like to be out there, when she comes round the ribs."]);
    say(["A barge, with the rollers still on her, sitting on the water as if she'd never done anything else. There's a big man at the tiller. He isn't holding it.", "Even|She floats.", "Even|He never once had her in. He just said it. Perfectly good, he told them, all the way up that road.", "There's a licence nailed up by the tiller. It's for two. He hasn't taken it down.", "Even|I held your rope.", "Even|I wasn't going to lose hold of that one.", "He opens the tray, and holds out a loaf. Then he stops, because he's got to say it.", "Even|Nine.", "You give him nine shells. He counts them. It was the right thing to do. You don't know how you knew."], () => { S.shells = Math.max(0, S.shells - 9); S.bread++; sfx('item'); });
  },
  a4_n_even() { say(["The barge has been out eleven times tonight. He's tied the rope round his own middle.", "Even|Licence for two, it says.", "Even|I had nineteen in her, that last time.", "He's already pushing off."]); }
});

const tdbub = { a4_statues: 7, a4_braziers: 5, a4_crystal: 7, a4_many: 6 };
function tdtake(then) {
  say(["She goes up to it. She puts her hand flat on the wall, the way you'd touch a horse.", "On the other side, something puts a hand there too.", "Juna|Oh. It knows me.", "STAY, says the sea.", "Juna|No, I can't, I've got to"], () => { S.flags.a4_taken = 1; S.mate = null; G.trail = []; G.shake = 6; sfx('splash'); say(["It doesn't snatch. It takes her the way you'd pick up something you'd been looking for everywhere. The wall shuts behind her without a mark.", "You hit it. You hit it with everything you've got. It's like hitting a field.", "Then you see her. She's inside it, in a room of air about as big as a bed, going away from you backwards, with both hands on the green.", "It comes through very small, like someone in the next house.", "Juna|EAST! It's going EAST! Twelve, RUN!"], then); });
}
for (const k of ['a4_statues', 'a4_braziers', 'a4_crystal', 'a4_many', 'a4_empties']) {
  const old = EV[k]; EV[k] = () => {
    tdart(); if (S.act === 4 && S.mate === 'juna' && !FL('a4_taken') && !FL('a4_stayed')) { return tdtake(k === 'a4_empties' ? EV.a4_grip : null); }
    if (FL('a4_taken') && !FL('a4_low')) { if (k === 'a4_empties') return EV.a4_grip(); if (tdbub[k]) tdnpc('a4bub', tdbub[k], 0.2); }
    old();
  };
}
