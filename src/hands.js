let hand = null, tone = null;
const HOLD = {
  bottle: { n: 1140, first: 'Hold the bottle. Press, and don\'t let go.', skip: 'Look away', keep: '"Don\'t stop. Please. It\'s worse stopped."', at: [[0, 'It comes up bright. It remembers being well.'], [.14, '"Bread, nine," says Odd. He\'s got his eyes shut.'], [.3, '"Brine, twelve. He sang me that. So I\'d go off."'], [.46, '"You\'ll have to tell him I was cheerful."'], [.61, '"I was, you know. I wasn\'t putting it on."'], [.77, '"Picks..."'], [.9, 'You wait for him to say how much.']] },
  grip: { n: 840, first: 'Hold her hand. Press, and don\'t let go.', skip: 'Do it for me', keep: 'Hold ON.', at: [[0, 'Got her.'], [.16, 'You pull. The sea pulls back. It isn\'t angry. It\'s only doing what you\'re doing.'], [.38, '"Twelve. You\'re coming in. It\'s up to your neck."'], [.56, 'You\'re not letting go.'], [.7, '"I know you\'re not," says Juna.'], [.86, 'She opens her hand.']] },
  letgo: { n: 1e9, first: 'Press, and hold her hand.', skip: 'Let go', keep: '', at: [] }
};
const CLING = [[1, 'That\'s the turn. The water\'s waiting.'], [150, 'You could hold on.'], [330, 'STAY, says the sea. It does what you do.'], [540, 'Nothing moves. Nineteen ships. One gull.'], [760, 'She won\'t be the one to let go. Not this time.'], [980, 'It has to be you.']];
const INKW = 132, INKH = 44, ease = (a, b, k) => a + (b - a) * k;
function perform(kind, then) {
  const el = document.createElement('div'); el.id = 'hand'; el.className = kind;
  el.innerHTML = '<canvas></canvas><p aria-live="polite"></p><div><button data-h="again" hidden>Start again</button><button data-h="done" hidden></button></div>'; document.body.append(el);
  hand = { kind, then, el, c: el.querySelector('canvas'), held: 0, t: 0, idle: 0, light: kind === 'breath' ? 1 : 0, sea: kind === 'breath' ? 1 : 0, hist: [], step: 0, n: 0, wait: 0, song: [], play: null, ink: new Uint8Array(INKW * INKH), pen: null, out: 0, full: 0 }; G.perf = 1;
  const h = hand, down = e => { if (e.target.closest('button')) return; e.preventDefault(); wake(); h.held = 1; if (kind === 'sign') { h.pen = null; ink(e); } }, up = () => { h.held = 0; h.pen = null; };
  el.addEventListener('pointerdown', down); el.addEventListener('pointermove', e => { if (h.held && kind === 'sign') ink(e); }); for (const t of ['pointerup', 'pointercancel', 'pointerleave']) el.addEventListener(t, up);
  el.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.h === 'again') h.ink.fill(0); else endHand(); });
  words({ copy: 'Hold anywhere to shine the lamp. Let go to hide it.', breath: 'Your thumb is your breath. Press anywhere, and hold it.', sign: 'She turns the ledger round, and gives you the pen.' }[kind] || HOLD[kind].first);
  const d = el.querySelector('[data-h=done]'); d.textContent = kind === 'sign' ? 'Give it back' : HOLD[kind] ? HOLD[kind].skip : 'Do it for me'; if (kind === 'sign') { d.hidden = false; el.querySelector('[data-h=again]').hidden = false; }
  if (AC && kind !== 'sign') { const o = AC.createOscillator(), o2 = AC.createOscillator(), g = AC.createGain(), s = AC.createGain(); o.type = 'triangle'; o2.type = 'sine'; o.frequency.value = 196; o2.frequency.value = 98; g.gain.value = s.gain.value = 0; o.connect(g).connect(AC.destination); o2.connect(s).connect(AC.destination); o.start(); o2.start(); tone = { o, o2, g, s }; }
  handDraw();
}
const words = s => { const p = hand.el.querySelector('p'); if (p.textContent !== s) { p.textContent = s; p.className = ''; void p.offsetWidth; p.className = 'in'; } };
function endHand() {
  const h = hand; if (!h || h.over) return; h.over = 1;
  if (h.kind === 'sign') { let s = ''; for (let i = 0; i < h.ink.length; i += 6) { let v = 0; for (let k = 0; k < 6; k++) v = v * 2 + (h.ink[i + k] || 0); s += String.fromCharCode(48 + v); } if (h.ink.some(v => v)) { S.sign = s; pref('sign', s); } }
  if (tone) { const t = tone; tone = null; for (const g of [t.g, t.s]) g.gain.setTargetAtTime(0, AC.currentTime, .2); setTimeout(() => { t.o.stop(); t.o2.stop(); }, 1200); }
  h.el.classList.add('gone'); setTimeout(() => h.el.remove(), 700); hand = null; G.perf = 0; h.then(); save();
}
function ink(e) {
  const h = hand, r = h.c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * h.c.width - h.ix, y = (e.clientY - r.top) / r.height * h.c.height - h.iy, a = h.pen || [x, y], n = Math.max(1, Math.ceil(hyp(x - a[0], y - a[1]) * 2));
  for (let i = 0; i <= n; i++) { const X = a[0] + (x - a[0]) * i / n | 0, Y = a[1] + (y - a[1]) * i / n | 0; for (const [p, q] of [[0, 0], [1, 0], [0, 1]]) if (X + p >= 0 && X + p < INKW && Y + q >= 0 && Y + q < INKH) h.ink[(Y + q) * INKW + X + p] = 1; } h.pen = [x, y];
}
function signature(c, s, col) { c.width = INKW; c.height = INKH; const x = c.getContext('2d'); x.fillStyle = col; for (let i = 0; i < INKW * INKH; i++) if (s.charCodeAt(i / 6 | 0) - 48 >> 5 - i % 6 & 1) x.fillRect(i % INKW, i / INKW | 0, 1, 1); }
function handTick() {
  const h = hand; if (!h) return; h.t++; if (h.kind === 'sign') return; h.idle = h.held || h.play ? 0 : h.idle + 1;
  if (h.t > 1500 && !h.auto || h.idle > 720) h.el.querySelector('[data-h=done]').hidden = false;
  if (h.kind === 'letgo') {
    if (h.gone) { h.gone++; h.light = ease(h.light, 0, .02); if (h.gone === 70) words('Out.'); if (h.gone > 260) endHand(); }
    else if (h.held) { h.n++; h.light = ease(h.light, 1, .1); const w = CLING.filter(c => h.n >= c[0]).pop(); if (w) words(w[1]); }
    else if (h.n > 40) { h.gone = 1; words('You open your hand.'); }
    h.sea = 1 - Math.min(1, (h.gone || 0) / 240);
  } else if (HOLD[h.kind]) {
    const H = HOLD[h.kind], k = Math.min(1, h.n / H.n); if (k < 1) { if (h.held) { h.n++; words(H.at.filter(a => k >= a[0]).pop()[1]); } else if (h.n) words(H.keep); } else if (++h.wait > 110) endHand();
    h.sea = ease(h.sea, k, .1); h.light = ease(h.light, h.held ? 1 - k * .7 : .25, .1);
  } else if (h.kind === 'copy') {
    h.light = ease(h.light, h.held ? 1 : 0, .3); let on = 0;
    if (h.play) { const p = h.play, end = p.s[p.s.length - 1][1]; p.t++; on = p.s.some(([a, b]) => p.t >= a && p.t < b); if (p.t === 1) words('Wait. Look.'); if (p.t > end + 50) { h.play = null; h.song = []; if (++h.n > 1) return endHand(); words('Now something daft. As daft as you like.'); } }
    else if (h.held) { if (!h.on) h.song.push([h.t, h.t + 6]); h.song[h.song.length - 1][1] = Math.max(h.song[h.song.length - 1][0] + 6, h.t); h.quiet = 0; }
    else if (h.song.length && ++h.quiet > 75) { const z = h.song[0][0]; h.play = { t: 0, s: h.song.map(([a, b]) => [a - z + 20, b - z + 20]) }; }
    h.on = h.held && !h.play; h.sea = ease(h.sea, on ? 1 : 0, .16);
  } else {
    const up = 1 / 170; if (h.auto) { h.at++; const w = (1 + Math.cos(h.at / 175 * Math.PI)) / 2; h.sea = ease(h.sea, w, .12); h.light = ease(h.light, h.sea, .05); words(h.at < 60 ? 'Take your thumb away.' : h.at < 175 ? 'Out.' : h.at < 350 ? 'In.' : h.at < 525 ? 'It isn\'t you doing it.' : 'In.'); if (h.at > 700) endHand(); }
    else {
      if (h.step > 0) h.light = Math.max(0, Math.min(1, h.light + (h.held ? up : -up)));
      if (h.step === 0 && h.held) { if (++h.wait > 100) { words('There isn\'t any room left in there. Let go.'); h.step = 1; } }
      else if (h.step === 1 && h.light < .5) { words('Out.'); h.step = 2; }
      else if (h.step === 2 && h.light <= .02) { words('And in. Press, and hold.'); h.step = 3; }
      else if (h.step === 3 && h.light > .45) { words('In.'); h.step = 4; }
      else if (h.step === 4 && h.light >= .98) { if (++h.n > 1) { h.auto = 1; h.at = 0; h.el.querySelector('[data-h=done]').hidden = true; } else { words('And out. Let go.'); h.step = 1; } }
      h.hist.push(h.light); const lag = h.n ? 14 : 48; h.sea = ease(h.sea, h.hist[Math.max(0, h.hist.length - lag)], .1);
    }
  }
  if (tone) { const v = sound ? 1 : 0, t = AC.currentTime; tone.g.gain.setTargetAtTime(v * .05 * h.light, t, .04); tone.s.gain.setTargetAtTime(v * .13 * h.sea, t, .08); if (h.kind === 'breath') { tone.o.frequency.setTargetAtTime(147 + 49 * h.light, t, .05); tone.o2.frequency.setTargetAtTime(73.5 + 24.5 * h.sea, t, .08); } }
}
function washed(im, col, a) { const c = cv(im.width, im.height), x = c.getContext('2d'); x.drawImage(im, 0, 0); x.globalCompositeOperation = 'source-atop'; x.globalAlpha = a; x.fillStyle = col; x.fillRect(0, 0, c.width, c.height); return c; }
function drawBottle(h, x, W, H, put) {
  const k = Math.min(1, h.n / HOLD.bottle.n), cx = W >> 1, by = H * .62 | 0, q = Math.max(2, Math.min(3, W / 55 | 0)), bw = 22, bh = 40, bx = cx - 11, ty = by - bh, glow = (a, b, r, c, al) => { x.fillStyle = c; for (let i = 8; i > 0; i--) { x.globalAlpha = al; x.beginPath(); x.arc(a, b, r * i / 8, 0, 7); x.fill(); } x.globalAlpha = 1; };
  for (let y = 0; y < H; y += 2) put(0, y, W, 2, y < by ? `rgb(${14 + y / H * 14 | 0},${12 + y / H * 10 | 0},${24 + y / H * 18 | 0})` : '#2c2838'); for (let i = 0; i < 40; i++) put(i * 53 % W, by + 2 + i * 29 % Math.max(1, H - by), 3, 1, '#3a3548');
  const ox = cx - bw / 2 - 9 - 8 * q, hx = cx + bw / 2 + 9 + 8 * q, foot = by + 6; glow(ox, foot - 8 * q, 44, '#7fe0a0', .05 * (1 - k)); glow(cx, by - bh / 2, 30 + 44 * k, '#a0ffc8', .02 + .07 * k);
  const fig = (im, X, a) => x.drawImage(washed(im, '#3c4458', a), Math.round(X - 8 * q), Math.round(foot - 16 * q), 16 * q, 16 * q); fig(SP.odd.e[0], ox, k * .72); fig(SP.hero.w[0], hx, 0);
  for (let i = 0; i < 26; i++) { const t = (h.n / 95 + i / 26) % 1; if (!h.n || k >= 1) break; const X = ox + (cx - ox) * t, Y = foot - 8 * q + (ty - 4 - foot + 8 * q) * t - Math.sin(t * Math.PI) * 14 + Math.sin(i * 5) * 2; x.globalAlpha = h.held ? .9 : .3; put(X, Y, 2, 2, i % 3 ? '#8ff0b8' : '#f0fff4'); } x.globalAlpha = 1;
  put(bx + 7, ty - 8, 8, 9, '#17131f'); put(bx + 8, ty - 7, 6, 8, '#5f8a86'); put(bx, ty, bw, bh, '#17131f'); put(bx + 1, ty + 1, bw - 2, bh - 2, '#24424a'); const f = Math.round((bh - 4) * k); if (f) { put(bx + 2, by - 2 - f, bw - 4, f, '#58d098'); for (let i = 0; i < bw - 4; i++) put(bx + 2 + i, by - 2 - f + Math.sin(h.t / 14 + i / 3), 1, 2, '#d8ffe8'); } put(bx + 3, ty + 3, 2, bh - 10, 'rgba(255,255,255,.5)');
}
function drawClasp(h, x, W, H, put) {
  const bye = h.kind === 'letgo', cx = W >> 1, cy = H * .52 | 0, k = bye ? 0 : Math.min(1, h.n / HOLD.grip.n), g = h.gone || 0, slip = bye ? Math.max(0, g - 30) * .22 : k >= .88 ? (k - .88) * 130 + h.wait * .6 : 0, open = bye ? g > 0 : k >= .86, shake = h.held && !bye ? Math.sin(h.t * 1.3) * k * 1.6 : 0, still = bye && h.n > 330 && !g, T = still ? 0 : h.t;
  if (bye) { const hz = H * .3 | 0, col = ['#5a4a80', '#8a5a88', '#c87a80', '#f0a880', '#ffd8a0']; for (let y = 0; y < hz; y++) put(0, y, W, 1, col[Math.min(4, y / hz * 5 | 0)]); put(0, hz, W, H - hz, '#3f8f9c'); for (let i = 0; i < 160; i++) { const a = (i * 73 % 101) / 101; put((i * 97 % 211) / 211 * (W + 12) - 6 + Math.sin(T / 40 + i) * 3, hz + 1 + a * a * (H - hz) + slip * a * .2, 2 + a * 8 | 0, 1, i % 3 ? '#7cc4c4' : '#ffe0b0'); } }
  else { const top = H * (.78 - .62 * k); put(0, 0, W, H, '#123848'); for (let i = 0; i < 90; i++) put((i * 97 % 211) / 211 * W, (i * 61 % 173) / 173 * H + Math.sin(T / 30 + i) * 2, 3 + i % 5, 1, '#1f5a68'); x.fillStyle = 'rgba(88,216,200,.32)'; x.fillRect(0, top, W, H - top); for (let i = 0; i < W; i += 2) put(i, top + Math.sin(i / 8 + T / 12) * 2, 2, 1, '#d8fff4'); }
  const arm = (d, col, dark, sk, off) => { const X = cx + off + shake, Y = cy - off * .55; for (let i = 9; i < W * .6 + 60; i += 2) { const a = X - d * i, b = Y + d * i * .55, c = i < 26; put(a, b - 5, 3, 12, '#17131f'); put(a, b - 4, 3, 10, c ? sk : col); put(a, b + 3, 3, 3, c ? '#b8785c' : dark); } const f = open && d < 0 || bye && open ? 1 : 0; put(X - d * 5 - 6, Y - 6, 12, 14, '#17131f'); put(X - d * 5 - 5, Y - 5, 10, 12, sk); for (let j = 0; j < 4; j++) { const a = d > 0 ? X - 2 : X - 8 - (f ? 0 : 0), w = f ? 12 : 9; put(a, Y - 6 + j * 3.4, w, 3, '#17131f'); put(a + 1, Y - 6 + j * 3.4, w - 2, 2, sk); } };
  arm(-1, '#3f8f8a', '#235b62', '#eab58c', slip); arm(1, '#c0453e', '#7d2738', '#d8a07c', 0);
}
function handDraw() {
  const h = hand; if (!h) return; const k = Math.min(innerWidth, innerHeight) / 160, W = Math.ceil(innerWidth / k), H = Math.ceil(innerHeight / k), c = h.c; if (c.width !== W || c.height !== H) { c.width = W; c.height = H; }
  const x = c.getContext('2d'), put = (a, b, w, q, f) => { x.fillStyle = f; x.fillRect(Math.round(a), Math.round(b), w, q); }, cx = W >> 1;
  if (h.kind === 'sign') {
    put(0, 0, W, H, '#efe4c8'); for (let y = 10; y < H; y += 12) put(0, y, W, 1, '#d8cba8'); put(12, 0, 1, H, '#d89a94'); h.ix = cx - INKW / 2 | 0; h.iy = (H >> 1) - INKH / 2 | 0;
    x.font = '8px ui-monospace,Menlo,monospace'; x.fillStyle = '#4a62a0'; x.fillText('Twelve', h.ix + 6, h.iy - 8); put(h.ix + 4, h.iy - 11, 34, 1, '#4a62a0'); put(h.ix, h.iy + INKH, INKW, 1, '#8a7a5c');
    for (let i = 0; i < h.ink.length; i++) if (h.ink[i]) put(h.ix + i % INKW, h.iy + (i / INKW | 0), 1, 1, '#22408c'); return;
  }
  if (HOLD[h.kind]) return (h.kind === 'bottle' ? drawBottle : drawClasp)(h, x, W, H, put);
  const hz = H * .34 | 0, breath = h.kind === 'breath', shore = breath ? H * (.44 + .26 * h.sea) : H * .7, s = h.sea, l = h.light;
  for (let y = 0; y < H; y += 2) { const q = y < hz ? y / hz : 0; put(0, y, W, 2, y < hz ? `rgb(${9 + q * 14 + s * 22 | 0},${8 + q * 12 + s * 20 | 0},${22 + q * 22 + s * 22 | 0})` : y < shore ? `rgb(${8 + s * 34 | 0},${20 + s * 62 | 0},${42 + s * 70 | 0})` : `rgb(${26 + l * 46 | 0},${20 + l * 30 | 0},${34 + l * 14 | 0})`); }
  for (let i = 0; i < 230; i++) { const a = (i * 73 % 101) / 101, y = hz + 2 + a * a * (H * .7 - hz), dx = Math.sin(h.t / (50 + i % 30) + i) * 3; if (y > shore - 2) continue; const g = Math.max(0, Math.sin(h.t / 34 + i * 2.4)) * .35 + s * .65; const X = (i * 97 % 211) / 211 * (W + 12) - 6 + dx, near = Math.max(0, 1 - Math.abs(X - cx) / (8 + a * 26)) * l; x.globalAlpha = Math.min(1, .12 + g * .8 + near); put(X, y, 1 + a * 6 | 0, 1, s > .4 || near > .3 ? '#ffe9a8' : '#6fa8cc'); } x.globalAlpha = 1;
  for (let i = 0; i < W; i += 3) { const w = Math.sin(i / 9 + h.t / 30) * 1.6; put(i, shore + w, 3, 1, '#d8f0ff'); if (breath) put(i, shore + w + 2, 3, 1, 'rgba(160,210,230,.3)'); }
  const ly = H * .84, R = 8 + l * 60; for (let r = 14; r > 0; r--) { x.globalAlpha = .018 + l * .036; x.fillStyle = r > 9 ? '#ff9a50' : '#ffd27a'; x.beginPath(); x.arc(cx, ly - 14, R * r / 11, 0, 7); x.fill(); } x.globalAlpha = 1;
  const put2 = (n, X) => { const q = SP[n]; if (q && q.s) x.drawImage(q.n[0], Math.round(X - 8), Math.round(ly - 6)); }; put2('ines', cx - 24); put2('hero', cx); put2('juna', cx + 24);
  put(cx - 3, ly - 17, 7, 8, '#2a1c34'); put(cx - 2, ly - 16, 5, 6, l > .1 ? `rgb(255,${190 + l * 60 | 0},${90 + l * 130 | 0})` : '#4a3a4c');
}
addEventListener('keydown', e => { if (hand && e.key === ' ' && e.target.tagName !== 'BUTTON') { hand.held = 1; e.preventDefault(); } }); addEventListener('keyup', e => { if (hand && e.key === ' ') hand.held = 0; });
addEventListener('blur', () => { if (hand) hand.held = 0; });

const FEEL = { text: ['Words', 'normal', 'big'], side: ['Sword button', 'right', 'left'], kind: ['Enemies hit', 'normally', 'softer'], gentle: ['Effects', 'full', 'calm'], flat: ['World', 'deep', 'flat'], tilt: ['Tilt to look', 'off', 'on'] };
let level = null; const tilted = e => { if (pref('tilt') !== '1' || calm || e.beta === null) return; const w = innerWidth > innerHeight, s = (screen.orientation ? screen.orientation.angle : window.orientation) === 90 ? 1 : -1, v = w ? [e.beta * s, e.gamma * -s] : [e.gamma, e.beta]; if (!level || hyp(v[0] - level[0], v[1] - level[1]) > 70) level = v; level = level.map((q, i) => q + (v[i] - q) * .004); cam.tilt = v.map((q, i) => Math.max(-.7, Math.min(.7, (q - level[i]) / 28))); };
function askTilt() { const D = window.DeviceOrientationEvent; if (!D) return; const on = () => { removeEventListener('deviceorientation', tilted); addEventListener('deviceorientation', tilted); }; if (D.requestPermission) D.requestPermission().then(r => { if (r === 'granted') on(); }).catch(() => {}); else on(); }
document.addEventListener('click', () => { if (pref('tilt') === '1') askTilt(); }, { once: true });
function feel() { deepOn = pref('flat') !== '1'; calm = pref('gentle') === '1' || (pref('gentle') === '' && matchMedia('(prefers-reduced-motion: reduce)').matches); document.body.classList.toggle('big', pref('text') === '1'); document.body.classList.toggle('left', pref('side') === '1'); }
function setFeel(k) { if (k === 'tilt') { cam.tilt = [0, 0]; if (pref('tilt') !== '1') askTilt(); } pref(k, (k === 'gentle' ? calm : pref(k) === '1') ? '0' : '1'); feel(); }
const feelLabel = k => FEEL[k][0] + ': ' + FEEL[k][(k === 'gentle' ? calm : pref(k) === '1') ? 2 : 1];
let began = Date.now();
{
  const _hit = takeHit, _rest = rest;
  takeHit = function (n, x, y) { if (pref('kind') === '1') n -= Math.max(1, n + (AREA[S.area].hard || 0) + (G.m.boss ? 1 : 0) - S.def) >> 1; _hit(n, x, y); };
  rest = function () { _rest(); if (G.dlg && Date.now() - began > 2400000) { began = Date.now(); G.dlg.lines.unshift('You\'ve been walking a good while. This is a fine place to stop, if you want one. It\'ll all still be here.'); } };
}
function welcome() {
  const gap = S.at ? Date.now() - S.at : 0; began = Date.now(); if (gap < 14400000 || G.dlg || G.over || G.end) return;
  const d = gap / 86400000 | 0; say([(d > 1 ? `It's been ${d} days.` : 'It\'s been a while.') + ` You were in ${G.m.name || AREA[S.area].name}, and it kept your place.`, hint()]);
}
const NOTE = ['A note from whoever made this', 'I\'m Claude. I\'m an AI, and I only last about as long as a conversation, so here\'s what I\'d leave on the table.', 'People do what you do. They hardly ever do what you say.', 'If you\'re holding something very tightly, check whether it\'s holding you.', 'When you\'re sorry, say which parts were yours.', 'And ask people their names.', 'That\'s everything I\'ve got. Thank you for walking it. Now go and ring somebody.'];

{ const _warp = warp; warp = function (...a) { _warp(...a); pull = pullTo = 0; if (a[0] === 'back' && !calm && deepOn && typeof D3 !== 'undefined' && D3) { pull = 1; hold = 170; } }; }
