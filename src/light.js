const LV = 'attribute vec2 q;varying vec2 v;void main(){v=vec2(q.x*.5+.5,.5-q.y*.5);gl_Position=vec4(q,0.,1.);}';
const LFB = 'attribute vec2 q;varying vec2 v;void main(){v=q*.5+.5;gl_Position=vec4(q,0.,1.);}';
const F_LIGHT = `precision highp float;varying vec2 v;uniform sampler2D art,occ;uniform vec4 L[12];uniform vec3 C[12];uniform vec3 amb,sun;uniform vec2 sd;uniform float sh,rich;uniform sampler2D gi;vec3 GI(vec2 p){return texture2D(gi,vec2(p.x/160.,(p.y-16.)/128.)).rgb;}
float O(vec2 p){return texture2D(occ,vec2(p.x/160.,(p.y-16.)/128.)).r;}
float lum(vec2 p){return dot(texture2D(art,p/vec2(160.,144.)).rgb,vec3(.4,.45,.15));}
void main(){vec2 p=floor(v*vec2(160.,144.))+.5;float self=O(p);vec2 n=vec2(lum(p-vec2(1.,0.))-lum(p+vec2(1.,0.)),lum(p-vec2(0.,1.))-lum(p+vec2(0.,1.)));vec3 t=amb;
float s=1.;if(self<.5)for(int i=1;i<9;i++){if(O(p+sd*float(i)*2.)>float(i)*.085+.2)s=0.;}t+=sun*mix(1.,mix(.0,1.,s),sh)*(1.+dot(n,sd)*.9);
for(int i=0;i<12;i++){vec4 l=L[i];if(l.z<1.)continue;vec2 d=l.xy-p;float D=length(d);if(D>l.z)continue;float a=1.-D/l.z;a*=a;float b=1.;
if(self<.5&&D>7.){for(int k=1;k<14;k++){float f=float(k)/14.;vec2 m=p+d*f;if(D*(1.-f)>l.w&&D*f>5.&&O(m)>.4)b-=.34;}b=max(b,1.-sh);}
t+=C[i]*a*b*(1.+1.6*dot(n,d/(D+.01)));}
if(rich>.5){vec3 b=GI(p),Y=vec3(.4,.45,.15);vec2 e=vec2(dot(GI(p+vec2(3.,0.))-GI(p-vec2(3.,0.)),Y),dot(GI(p+vec2(0.,3.))-GI(p-vec2(0.,3.)),Y));t+=b*.95*(1.+1.5*dot(n,e/(length(e)+.02)));}
t=min(t,1.)+(1.-exp(-max(t-1.,0.)))*.42;gl_FragColor=vec4(t*.4,1.);}`;
const F_BLUR = `precision highp float;varying vec2 v;uniform sampler2D art,lit;uniform vec2 dir;uniform float first;
vec3 S(vec2 p){if(first>.5){vec2 a=vec2(p.x,1.-p.y);vec3 c=texture2D(art,a).rgb*texture2D(lit,p).rgb*2.5;if(a.y<.111)return vec3(0.);float m=max(c.r,max(c.g,c.b));return c*smoothstep(.92,1.3,m);}return texture2D(art,p).rgb;}
void main(){vec3 c=S(v)*.2;for(int i=1;i<6;i++){float f=float(i);float w=.16-.024*f;c+=(S(v+dir*f)+S(v-dir*f))*w;}gl_FragColor=vec4(c,1.);}`;
const F_OUT = `precision highp float;varying vec2 v;uniform sampler2D art,occ,lit,glow;uniform sampler2D fld,mnd;uniform float T,flood,bead,live;uniform vec3 tint,cam;
float H(vec2 p){return (texture2D(fld,vec2(p.x/160.,(p.y-16.)/128.)).r-.502)*7.5;}
vec2 M(vec2 p){return texture2D(mnd,vec2(p.x/160.,(p.y-16.)/128.)).rg;}
float N(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
vec3 A(vec2 p){return texture2D(art,p/vec2(160.,144.)).rgb;}
void main(){vec2 r=v*vec2(160.,144.);if(r.y>16.)r=cam.xy+(r-cam.xy)/cam.z;vec2 p=floor(r)+.5;vec2 raw=r;float B=1.;vec2 g=vec2(0.);float sat=1.;
if(live>.5&&p.y>16.){B=16.;for(int i=0;i<4;i++){vec2 q=(floor(p/B)+.5)*B;float need=B>12.?.16:B>6.?.36:B>3.?.58:.8;if(M(q).x>need+(N(q)-.5)*.14)B*=.5;else break;}
if(B>1.5)p=(floor(p/B)+.5)*B;else{g=vec2(H(p+vec2(1.,0.))-H(p-vec2(1.,0.)),H(p+vec2(0.,1.))-H(p-vec2(0.,1.)));float wet=texture2D(occ,vec2(p.x/160.,(p.y-16.)/128.)).g>.5?1.:0.;p=floor(clamp(p+clamp(g*mix(1.1,2.6,wet),-mix(1.4,5.,wet),mix(1.4,5.,wet)),vec2(.5,17.),vec2(159.5,143.)))+.5;}sat=M(p).y*2.;}
vec3 c=A(p);if(B>1.5){float o4=B*.25;c=(c+A(floor(p+vec2(o4,o4))+.5)+A(floor(p+vec2(-o4,o4))+.5)+A(floor(p+vec2(o4,-o4))+.5)+A(floor(p-vec2(o4,o4))+.5))*.2;}vec4 o=texture2D(occ,vec2(p.x/160.,(p.y-16.)/128.));vec2 lp=vec2(raw.x/160.,1.-raw.y/144.);if(B>1.5)lp=vec2(p.x/160.,1.-p.y/144.);
if(p.y>16.){vec3 l=texture2D(lit,lp).rgb*2.5;
if(o.g>.5){float top=o.b*128.+16.;float dy=p.y-top;float w=sin(p.y*1.3+T*2.2)*1.3+sin(p.y*.45-T*1.4)*1.1;vec2 m=vec2(clamp(p.x+w,1.,159.),max(17.,top-dy*.9-1.));vec3 f=A(floor(m)+.5)*(texture2D(lit,vec2(m.x/160.,1.-m.y/144.)).rgb*2.5);
float spec=step(.93,sin(p.x*.35+sin(p.y*.7+T)*2.+T*.8)*sin(p.y*1.1-T*1.7));c=mix(c*l,f*vec3(.62,.85,1.05),.52*(1.-clamp(dy/70.,0.,.7)))+spec*.35*flood*l;}
else c*=l;
if(live>.5&&B<1.5){vec2 s=fract(raw)-.5;float tr=texture2D(fld,vec2(p.x/160.,(p.y-16.)/128.)).g;if(o.r<.2&&o.g<.5)c+=c*tr*vec3(.62,.5,.3);float e=(g.x+g.y);c+=l*clamp(-e,-.5,1.)*(o.g>.5?.34:.1);
if(bead>.01){vec2 px=vec2(1./160.,1./144.);vec3 w=vec3(.4,.45,.15);vec2 ld=vec2(dot(texture2D(lit,lp+vec2(px.x*3.,0.)).rgb-texture2D(lit,lp-vec2(px.x*3.,0.)).rgb,w),-dot(texture2D(lit,lp+vec2(0.,px.y*3.)).rgb-texture2D(lit,lp-vec2(0.,px.y*3.)).rgb,w));ld=ld/(length(ld)+.05);float rr=dot(s,s)*4.;float dome=sqrt(max(0.,1.-rr*.62));vec3 n=normalize(vec3(s*1.7,dome));float df=dot(n,normalize(vec3(ld*.9,.75)));float sp=pow(max(0.,df),22.);float gap=smoothstep(.5,.4,max(abs(s.x),abs(s.y)));c=mix(c,(c*(.62+.5*df)+l*sp*.13)*(.8+.2*gap),bead*.85);}}
if(B>1.5){vec2 s=abs(fract(raw/B)-.5)*B;c*=1.-.13*step(B*.5-.5,max(s.x,s.y));}
if(live>.5){float y0=dot(c,vec3(.35,.5,.15));c=max(vec3(0.),mix(y0*vec3(.86,.94,1.12),c,sat));}
c+=texture2D(glow,lp).rgb*.95;float g=dot(c,vec3(.33));c=mix(c,c*tint,.55);c=mix(vec3(g),c,1.1);
vec2 q=v-vec2(.5,.555);c*=1.-dot(q,q)*.42;}
gl_FragColor=vec4(c,1.);}`;
let GL = null, glc = null, glSlow = 0, glLast = 0, shSoft = 1;
const occ = new Uint8Array(160 * 128 * 4);
function lightInit() {
  glc = $('#gl'); const g = ['webgl2', 'webgl'].reduce((c, n) => c || glc.getContext(n, { alpha: false, antialias: false, depth: false }), null); if (!g) return;
  const prog = (vs, fs) => { const p = g.createProgram(); for (const [t, s] of [[g.VERTEX_SHADER, vs], [g.FRAGMENT_SHADER, fs]]) { const o = g.createShader(t); g.shaderSource(o, s); g.compileShader(o); if (!g.getShaderParameter(o, g.COMPILE_STATUS)) throw Error(g.getShaderInfoLog(o)); g.attachShader(p, o); } g.bindAttribLocation(p, 0, 'q'); g.linkProgram(p); const u = {}; for (let i = 0; i < g.getProgramParameter(p, g.ACTIVE_UNIFORMS); i++) { const n = g.getActiveUniform(p, i).name; u[n.replace('[0]', '')] = g.getUniformLocation(p, n); } return { p, u }; };
  const tex = (f, w, h) => { const t = g.createTexture(); g.bindTexture(g.TEXTURE_2D, t); for (const [a, b] of [[g.TEXTURE_MIN_FILTER, f], [g.TEXTURE_MAG_FILTER, f], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]]) g.texParameteri(g.TEXTURE_2D, a, b); if (w) g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, w, h, 0, g.RGBA, g.UNSIGNED_BYTE, null); return t; };
  const target = (w, h, f) => { const t = tex(f, w, h), b = g.createFramebuffer(); g.bindFramebuffer(g.FRAMEBUFFER, b); g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, t, 0); return { t, b, w, h }; };
  try {
    const o = { g, light: prog(LFB.replace('v=q*.5+.5', 'v=vec2(q.x*.5+.5,.5-q.y*.5)'), F_LIGHT), blur: prog(LFB, F_BLUR), out: prog(LV, F_OUT), art: tex(g.NEAREST), occ: tex(g.NEAREST), fld: tex(g.NEAREST), mnd: tex(g.LINEAR), lit: target(160, 144, g.LINEAR), b1: target(80, 72, g.LINEAR), b2: target(80, 72, g.LINEAR) };
    const b = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, b); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0);
    g.pixelStorei(g.UNPACK_ALIGNMENT, 1); GL = o; GL.quad = b; glc.hidden = false; deepInit(); if (D3) glowInit();
  } catch (e) { console.warn(e); glc.hidden = true; }
}
const TALL = { '#': 1, T: 1, p: 1, H: 1, A: .8, R: 1, Q: 1, D: 1, S: 1, N: 1, I: .7, X: .7, x: .6, t: .5, n: .6, K: .9, P: .5, i: .6, q: .5, r: .5, C: .4, o: .4 };
let occKey = '', occBase = new Uint8Array(160 * 128 * 4);
function occlude() {
  const k = key() + G.g.join('') + (G.sw || 0) + (G.open || '');
  if (k !== occKey) {
    occKey = k; occBase.fill(0);
    G.g.forEach((c, i) => {
      const h = (TALL[c] || (three() && 'EFG'.includes(c) && [i - 1, i + 1, i - 10].some(j => G.g[j] === 'H') ? 1 : 0)) * 255, w = 'Ww'.includes(c) && c, edge = i % 10 === 0 || i % 10 === 9 || i < 10 || i > 69, in_ = !edge && h ? (c === '#' || c === 'H' || 'RQDSNKEFG'.includes(c) ? 0 : 3) : 0; let top = i; if (w) while (top >= 10 && 'Ww'.includes(G.g[top - 10])) top -= 10;
      for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const o = (((i / 10 | 0) * 16 + y) * 160 + i % 10 * 16 + x) * 4; occBase[o] = x >= in_ && x < 16 - in_ && y >= in_ ? h : 0; occBase[o + 1] = c === 'W' ? 255 : 0; occBase[o + 2] = (top / 10 | 0) * 16 / 128 * 255; }
    });
  }
  occ.set(occBase); const stamp = (x, y, r) => { for (let j = -2; j <= 3; j++) for (let i = -r; i <= r; i++) { const X = x + i | 0, Y = y + j + 2 | 0; if (X >= 0 && X < 160 && Y >= 0 && Y < 128) occ[(Y * 160 + X) * 4] = Math.max(occ[(Y * 160 + X) * 4], 150); } };
  stamp(G.p.x, G.p.y, 3); for (const e of G.ents) if (!e.burrow) stamp(e.x, e.y, e.big ? 9 : 4); for (const n of G.npcs) stamp(n.x, n.y, 3); if (S.mate && G.trail.length > 3) stamp(G.trail[0].x, G.trail[0].y, 3);
}
const OUT = { sarrow: 1, deep: 0, bed: 0, shore: 0, night: 0, keep: 0, heart: 0, plumb: 0, drain: 0 };
const floorLum = () => { const c = theme().f, v = i => parseInt(c.slice(i, i + 2), 16) / 255; return v(1) * .4 + v(3) * .45 + v(5) * .15; };
const outside = () => { const m = G.m, A = AREA[S.area]; return m.out !== undefined ? m.out : OUT[S.area] !== undefined ? OUT[S.area] : A.out !== undefined ? A.out : theme().style === 'sand'; };
function sky() {
  const d = new Date(), h = d.getHours() + d.getMinutes() / 60, k = [[0, .62, .7, 1, .1], [5, .66, .7, .98, .12], [7, 1, .82, .74, .5], [10, 1, .97, .9, .5], [15, 1, .97, .88, .5], [18, 1.05, .82, .64, .55], [20, .88, .68, .82, .28], [22, .64, .7, 1, .12], [24, .62, .7, 1, .1]];
  let i = 0; while (h >= k[i + 1][0]) i++; const f = (h - k[i][0]) / (k[i + 1][0] - k[i][0]), v = k[i].map((q, j) => q + (k[i + 1][j] - q) * f), a = (h - 6) / 12 * Math.PI; return { c: v.slice(1, 4), s: v[4], d: [Math.cos(a) * .9 || .1, -.55] };
}
function lamps() {
  const L = [], fl = i => 1 + Math.sin(frame / 7 + i) * .05 + Math.sin(frame / 3.1 + i * 2) * .03, add = (x, y, r, c, k = 5) => L.push([x, y + 16, r, k, c]);
  G.g.forEach((c, i) => { const x = i % 10 * 16 + 8, y = (i / 10 | 0) * 16 + 8; if (c === 'f' || c === 'J') add(x, y - 1, 82 * fl(i), [1.25, .68, .28], 10); else if (c === 'l') add(x, y - 4, 74 * fl(i), [1.05, .82, .42], 11); else if (c === 'q' && !G.sw) add(x, y, 34, [.35, .6, .9], 10); });
  for (const n of G.npcs) if (n.s === 'cuplit') add(n.x, n.y, 130, [.6, 1.15, 1.1]); else if (n.s === 'bottle') add(n.x, n.y, 26, [.12, .3, .28]);
  for (const f of G.fx) if (f.bolt) add(f.x, f.y, 90, [.8, .8, 1.1]); else if (f.ring) add(f.x, f.y, f.r * 1.2, [.35, .4, .5]); else if (f.beam) add(f.col || 80, f.row || 64, 110, [.9, .8, .5]);
  for (const s of G.shots) add(s.x, s.y, 30, s.el === 'boil' ? [1.1, .5, .2] : s.mine || s.el ? [.4, .7, 1.1] : [.5, .8, .3], 6);
  for (const e of G.ents) if (!e.burrow) { if (e.def && e.def.glow) add(e.x, e.y, 60, e.def.glow, 14); if (e.lit) add(e.x, e.y, 46, [1, .9, .4], 9); if (e.tell > 0) add(e.x, e.y, e.big ? 58 : 32, [.9, .22, .16], e.big ? 14 : 8); if (e.ice) add(e.x, e.y, 28, [.3, .6, .9], 9); if (['wisp', 'j', 'moth'].includes(e.k)) add(e.x, e.y, 26, [.4, .35, .6], 8); }
  if (G.p.atk && G.p.atk.full) add(G.p.x, G.p.y, 56, [.4, .7, 1], 8); if (G.p.cast) add(G.p.x, G.p.y, 60, [.3, .9, .8], 8);
  return L;
}
// Low Power Mode holds iPhones to 30 frames a second. If drawing less doesn't speed things up, put it all back.
function easeOff() {
  GL.warm = 0; GL.k = GL.k || 6; if (!GL.was) { GL.was = glSlow; GL.lux0 = lux; }
  if (rich()) lux = false; else if (GL.k > 3) GL.k--; else if (!GL.cap && glSlow > GL.was - 3) { lux = GL.lux0; GL.k = 6; GL.cap = 1; }
}
let lostAt = 0;
function glLost(e) { if (e.target !== glc) return; e.preventDefault(); GL = D3 = LUX = null; glc.hidden = true; lostAt = performance.now(); }
function glBack(e) { if (e.target === glc && !GL) { lostAt = 0; lightInit(); } }
function glRetry() { if (!lostAt || performance.now() - lostAt < 1500) return; lostAt = performance.now(); const c = glc.cloneNode(); glc.replaceWith(c); lightInit(); if (GL) lostAt = 0; }
function lightDraw() {
  if (!GL) { glRetry(); return false; } const { g } = GL; if (g.isContextLost()) return false;
  const now = performance.now(); if (glLast && now - glLast < 200) { glSlow = glSlow * .98 + (now - glLast) * .02; if (glSlow > (GL.cap ? 40 : 27) && GL.warm > 240) easeOff(); } glLast = now; GL.warm = (GL.warm || 0) + 1;
  const k = Math.min(GL.k || 6, Math.max(2, Math.ceil(cvs.clientWidth * (window.devicePixelRatio || 1) / 160))); if (glc.width !== 160 * k) { glc.width = 160 * k; glc.height = 144 * k; }
  const bind = (n, t) => { g.activeTexture(g.TEXTURE0 + n); g.bindTexture(g.TEXTURE_2D, t); };
  bind(0, GL.art); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, cvs);
  let amb = [1, 1, 1], sun = [0, 0, 0], sd = [0, 0], tint = [1, 1, 1], L = [], sh = 0;
  if (titleOn) { occ.fill(0); const end = pref('ending'), t0 = end === 'turn' ? 72 : 46; for (let y = t0; y < 128; y++) for (let x = 0; x < 160; x++) { const o = (y * 160 + x) * 4; occ[o + 1] = 255; occ[o + 2] = t0 / 128 * 255; } occKey = ''; amb = [.96, .92, .96]; L = [[142, 56, 40 + Math.sin(frame / 30) * 3, 30, [.4, .3, .15]], [111, 33, 60, 40, [.3, .22, .12]]]; }
  else {
    occlude(); const out = outside(), dk = G.m.dark === undefined ? (AREA[S.area] || {}).dark || 0 : G.m.dark; shSoft = G.slide ? 0 : Math.min(1, shSoft + .08); sh = shSoft; if (!G.slide) { L = lamps(); const q = Math.max(.3, Math.min(1, 1.35 - floorLum() * 1.15)); for (const l of L) l[4] = l[4].map(c => c * q); }
    if (out) { const s = sky(), f = 1 - dk * .7; amb = s.c.map(c => c * (1.02 - s.s * .82) * f); sun = s.c.map(c => c * s.s * f); sd = s.d; }
    else { const a = dk ? .86 - dk * .72 : .86; amb = [a * .94, a * .97, a * 1.1]; }
    if (!G.slide && !out && rich()) { const b = shaft(); if (b) L.push([b[0], b[1] + 16, 34, 30, [.34, .44, .6]]); }
    if (!G.slide && soul.glow > .03) L.unshift([G.p.x, G.p.y + 14, 30 + soul.glow * 60, 9, [soul.glow, soul.glow * .85, soul.glow * .5]]);
    if (!G.slide) L.unshift([G.p.x, G.p.y + 14, out ? 40 : 64 + dk * 30, 9, out ? [.1, .09, .06] : dk ? [.62, .55, .44] : [.3, .27, .21]]); tint = out ? [1.02, 1, .98] : [.98, 1, 1.05];
  }
  bind(1, GL.occ); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, 160, 128, 0, g.RGBA, g.UNSIGNED_BYTE, occ);
  const pos = new Float32Array(48), col = new Float32Array(36); L.slice(0, 12).forEach((l, i) => { pos.set(l.slice(0, 4), i * 4); col.set(l[4], i * 3); });
  const run = (P, to, set) => { g.useProgram(P.p); g.bindFramebuffer(g.FRAMEBUFFER, to ? to.b : null); g.viewport(0, 0, to ? to.w : glc.width, to ? to.h : glc.height); set(P.u); g.drawArrays(g.TRIANGLES, 0, 3); };
  if (!titleOn) { bind(4, GL.fld); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, FW, FH, 0, g.RGBA, g.UNSIGNED_BYTE, field); bind(5, GL.mnd); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, MW, MH, 0, g.RGBA, g.UNSIGNED_BYTE, mindT); }
  bind(2, null); bind(3, null); const R = rich() && !G.slide; if (R) { amb = amb.map(c => c * (outside() ? .68 : .9)); sun = sun.map(c => c * .95); const q = pos.slice(); L.slice(0, 12).forEach((l, i) => { if (l[0] === G.p.x && l[1] === G.p.y + 14) q[i * 4 + 3] = -1; }); bounce(bind, run, q, col); }
  run(GL.light, GL.lit, u => { g.uniform1i(u.art, 0); g.uniform1i(u.occ, 1); g.uniform4fv(u.L, pos); g.uniform3fv(u.C, col); g.uniform3fv(u.amb, amb); g.uniform3fv(u.sun, sun); g.uniform2fv(u.sd, sd); g.uniform1f(u.sh, sh); g.uniform1i(u.gi, 8); g.uniform1f(u.rich, R ? 1 : 0); });
  if (three()) {
    const D = D3, v = theme().v, c = [1, 3, 5].map(i => parseInt(v.slice(i, i + 2), 16) / 255 * .3); bind(2, GL.lit.t); deepDraw(bind, { sky: c, amb, sun }); if (R) { bind(9, null); mist(run, amb); bind(9, LUX.fog.t); }
    bind(7, D.scn); run(D.brt, GL.b1, u => { g.uniform1i(u.art, 7); g.uniform2f(u.dir, 1 / 80, 0); g.uniform1f(u.first, 1); }); bind(3, GL.b1.t); run(D.brt, GL.b2, u => { g.uniform1i(u.art, 3); g.uniform2f(u.dir, 0, 1 / 72); g.uniform1f(u.first, 0); });
    bind(3, GL.b2.t); run(D.post, null, u => { g.uniform1i(u.scn, 7); g.uniform1i(u.fog, 9); g.uniform1f(u.rich, R ? 1 : 0); g.uniform1i(u.glow, 3); g.uniform1i(u.mnd, 5); g.uniformMatrix3fv(u.inv, false, cam.inv); g.uniform3fv(u.tint, tint); g.uniform2f(u.res, glc.width, glc.height); g.uniform1f(u.tilt, calm ? 0 : 1); }); return true;
  }
  bind(2, GL.lit.t); run(GL.blur, GL.b1, u => { g.uniform1i(u.art, 0); g.uniform1i(u.lit, 2); g.uniform2f(u.dir, 1 / 80, 0); g.uniform1f(u.first, 1); });
  bind(3, GL.b1.t); run(GL.blur, GL.b2, u => { g.uniform1i(u.art, 3); g.uniform1i(u.lit, 2); g.uniform2f(u.dir, 0, 1 / 72); g.uniform1f(u.first, 0); });
  bind(3, GL.b2.t); run(GL.out, null, u => { g.uniform1i(u.art, 0); g.uniform1i(u.occ, 1); g.uniform1i(u.lit, 2); g.uniform1i(u.glow, 3); g.uniform1i(u.fld, 4); g.uniform1i(u.mnd, 5); g.uniform1f(u.live, titleOn ? 0 : 1); g.uniform1f(u.bead, Math.max(0, Math.min(1, (soul.zoom - 1.25) * 2.4))); g.uniform3f(u.cam, soul.zx, Math.max(16, soul.zy), titleOn ? 1 : soul.zoom); g.uniform1f(u.T, frame / 60); g.uniform1f(u.flood, titleOn ? .25 : 1); g.uniform3fv(u.tint, tint); });
  return true;
}
