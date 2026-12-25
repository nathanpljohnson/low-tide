const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
const src = fs.readFileSync(path.join(__dirname, '../src/audio.js'), 'utf8');

let time = 0, connected = new Set(), sources = new Set(), started = [], created = 0;
const finite = (...v) => v.forEach(x => assert(Number.isFinite(x), 'non-finite audio value'));
class Param {
  constructor(v = 0) { this.v = v; }
  get value() { return this.v; } set value(v) { finite(v); this.v = v; }
  setValueAtTime(v, t) { finite(v, t); assert(t >= 0); this.v = v; }
  linearRampToValueAtTime(v, t) { finite(v, t); }
  exponentialRampToValueAtTime(v, t) { finite(v, t); assert(v > 0, 'exponential ramp to zero'); }
  setTargetAtTime(v, t, k) { finite(v, t, k); assert(k > 0); }
}
class Node {
  constructor(kind) { created++; this.kind = kind; for (const p of ['gain', 'frequency', 'detune', 'delayTime', 'threshold', 'ratio', 'attack', 'release']) this[p] = new Param(); }
  connect(n) { assert(n, 'connect to nothing'); connected.add(this); return n; }
  disconnect() { connected.delete(this); }
  setPeriodicWave(w) { assert(w); }
  start(t) { finite(t); assert(t >= time - 1e-9, 'start in the past'); this.from = t; }
  stop(t) { finite(t); assert(t > this.from, 'stop before start'); this.end = t; sources.add(this); started.push(this); }
}
class FakeContext {
  constructor() { contexts++; this.state = 'suspended'; this.sampleRate = 8000; this.destination = {}; }
  get currentTime() { return time; }
  resume() { this.state = 'running'; return Promise.resolve(); }
  createBuffer(c, n) { const d = new Float32Array(n); return { getChannelData: () => d }; }
  createPeriodicWave(re, im) { [...re, ...im].forEach(x => finite(x)); return {}; }
}
for (const k of ['Oscillator', 'Gain', 'Delay', 'BiquadFilter', 'BufferSource', 'DynamicsCompressor']) FakeContext.prototype['create' + k] = () => new Node(k);

let contexts = 0, timers = [], intervals = [], want = '';
const document = { hidden: false };
const box = { window: { AudioContext: FakeContext }, document, localStorage: { getItem: () => null }, setInterval: (f, ms) => intervals.push({ f, ms: ms / 1000, at: time }), setTimeout: (f, ms) => timers.push({ f, at: time + ms / 1000 }), console };
vm.createContext(box);
vm.runInContext(src + '\nglobalThis.T = { TUNES, AUDIO, wake, sfx, setSound: v => { sound = v; } };', box);
const { TUNES, AUDIO, wake, sfx, setSound } = box.T;
function advance(sec) {
  for (const stopAt = time + sec; time < stopAt;) {
    time += .02;
    for (const s of sources) if (s.end <= time) { sources.delete(s); if (s.onended) s.onended(); }
    timers = timers.filter(t => t.at > time || (t.f(), false));
    for (const i of intervals) if (time - i.at >= i.ms - 1e-9) { i.at = time; i.f(); }
  }
}

const NAMES = 'title pit flats keel wreck light drain plumb deep city boss final sad end'.split(' ');
const SFX = 'swing spin hit counter clang hurt kill boom tell charge spit zap door item level heal coin die blip hook cut axe sickle spear star magic freeze burn spark mend secret key save step splash bell flash'.split(' ');
const PC = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 };
const pc = s => (PC[s[0].toLowerCase()] + (s[1] === '#' ? 1 : s[1] === 'b' ? 11 : 0)) % 12;
const MODE = { '': [0, 2, 4, 5, 7, 9, 11], m: [0, 2, 3, 5, 7, 8, 10], ' lydian': [0, 2, 4, 6, 7, 9, 11] };
const ACCIDENTALS = { title: 'c#', pit: 'g# bb', flats: 'e f#', keel: 'b', wreck: 'b db gb', light: 'g f', drain: 'b a db', plumb: '', deep: 'c a#', city: 'e gb', boss: 'd# f', final: 'c# eb g# b', sad: 'g#', end: '' };

assert.deepStrictEqual(Object.keys(TUNES).sort(), [...NAMES].sort());
const seconds = {};
for (const name of NAMES) {
  const song = AUDIO.compile(name), n = song.length, tune = TUNES[name];
  for (const v of ['lead', 'harm', 'bass', 'drum']) assert.strictEqual(song[v].length, n, `${name} ${v} length`);
  assert(n / song.bar >= 16 && n / song.bar <= 40, `${name}: ${n / song.bar} bars`);
  assert(new Set(tune.form.split(' ')).size >= 2, name + ' needs two sections');
  const [, root, mode] = /^([A-G][#b]?)(.*)$/.exec(tune.key);
  const scale = MODE[mode].map(i => (i + pc(root)) % 12), odd = ACCIDENTALS[name].split(' ').filter(Boolean).map(pc);
  const lead = song.lead.filter(Boolean);
  for (const e of lead) assert(scale.includes(e.n % 12) || odd.includes(e.n % 12), `${name}: ${e.n} is outside ${tune.key}`);
  const outside = lead.filter(e => !scale.includes(e.n % 12)).length / lead.length;
  assert(outside <= .2, `${name}: ${(outside * 100).toFixed(0)}% accidentals`);
  for (const e of lead) assert(e.n >= 57 && e.n <= 84, `${name}: lead note ${e.n} out of range`);
  const busy = Array(n * 2).fill(false);
  for (const v of ['lead', 'harm', 'bass']) song[v].forEach((e, i) => { for (let k = 0; k < e.len; k++) busy[i + k] = busy[(i + k + n) % (n * 2)] = true; });
  let gap = 0, worst = 0;
  busy.forEach(b => { gap = b ? 0 : gap + 1; worst = Math.max(worst, gap); });
  assert(worst * song.step < 1.5, `${name}: silent for ${worst * song.step}s`);
  seconds[name] = n * song.step;
}

const head = name => { const l = AUDIO.compile(name).lead.filter(Boolean).slice(name === 'final' ? 12 : 0, 40).map(e => e.n); return l; };
const STEPS = { title: [5, 3, -1, -4], sad: [5, 3, -1, -4], end: [5, 4, -2, -3], final: [5, 3, -1, -4] };
for (const n in STEPS) { const l = head(n), d = l.slice(1).map((x, i) => x - l[i]).join(); assert(d.includes(STEPS[n].join()), n + ' has lost the leitmotif'); }

SFX.forEach(sfx);
assert.strictEqual(contexts + created, 0, 'sound before the first tap');
wake(); wake();
assert.strictEqual(contexts, 1);
advance(1);
assert.strictEqual(sources.size, 0, 'music without a music() function');
box.music = () => want;
const idle = connected.size;
assert.deepStrictEqual(Object.keys(AUDIO.FX).sort(), [...SFX].sort());
for (const n of SFX) { const before = started.length; sfx(n); assert(started.length > before, n + ' made no sound'); advance(.1); }
sfx('no-such-sound'); want = 'no-such-tune'; advance(4);
assert.strictEqual(connected.size, idle, 'sfx left nodes connected');

want = 'flats'; started = []; advance(20);
const kicks = [...new Set(started.map(s => +s.from.toFixed(6)))].sort((a, b) => a - b), step = 15 / TUNES.flats.bpm;
kicks.forEach(t => { const k = (t - kicks[0]) / step; assert(Math.abs(k - Math.round(k)) < 1e-3, 'note off the grid'); });

started = []; let peak = 0;
for (let s = 0; s < 600; s++) {
  if (s % 23 === 0) want = NAMES[(s / 23) % NAMES.length | 0];
  for (let k = 0; k < 5; k++) { sfx(SFX[(s * 5 + k) % SFX.length]); advance(.2); peak = Math.max(peak, connected.size); }
  if (s === 200) { document.hidden = true; advance(12); assert.strictEqual(connected.size, idle, 'nodes left while hidden'); document.hidden = false; }
  if (s === 400) { setSound(false); advance(5); assert.strictEqual(connected.size, idle, 'nodes left while muted'); setSound(true); }
}
assert(peak < 150, 'too many live nodes: ' + peak);
want = ''; advance(5);
assert.strictEqual(connected.size, idle, 'nodes leaked after play');
assert.strictEqual(sources.size, 0);

console.log(NAMES.map(n => `${n} ${seconds[n].toFixed(0)}s`).join(', '));
console.log(`${SFX.length} sfx ok; 10 min simulated: ${created} nodes made, peak ${peak} live, ${connected.size - idle} leaked`);
console.log('PASS');
