const V_ROOM = `precision highp float;attribute vec3 P;attribute vec2 U,K;uniform mat4 VP;uniform vec2 off;uniform float lift;uniform vec4 sw;float SW(vec2 p){vec2 q=p+vec2(-80.,sw.y);float a=abs(q.x);return sw.x*(sin(q.y*.017+sw.z)*2.4+sw.w*q.x*.2+max(0.,a-80.)*.16*sin(q.y*.02+sw.z*1.2-a*.02));}uniform sampler2D fld;uniform float T,cur;varying vec2 u,w;varying float s,kd,h;
void main(){vec3 p=P;kd=K.y;if(kd>.5&&kd<1.5){vec2 c=P.xz;float r=(texture2D(fld,c/vec2(160.,128.)).r-.502)*7.5*cur;p.y+=P.y>-6.?r*2.4+sin(c.x*.16+T*1.5)*.45+sin(c.y*.23-T*1.1+c.x*.05)*.45:0.;}
u=U;w=p.xz+off;h=p.y;s=K.x;gl_Position=VP*vec4(w.x,p.y+lift+SW(w),w.y,1.);}`;
const LIT3 = `uniform sampler2D lit,occ;uniform vec3 dim;uniform vec4 amb;
vec3 LL(vec2 w){vec2 q=clamp(w,vec2(1.),vec2(159.,127.));float d=length(w-q);return mix(texture2D(lit,vec2(q.x/160.,1.-(q.y+16.)/144.)).rgb*2.5*mix(1.,exp(-max(0.,d-3.)/dim.x)*dim.y,step(1.5,d)),amb.rgb*(dim.y<.6?.16:1.),amb.a*clamp(d/22.,0.,1.));}
float OC(vec2 w){return texture2D(occ,w/vec2(160.,128.)).r;}`;
const F_ROOM = `precision highp float;varying vec2 u,w;varying float s,kd,h;uniform sampler2D tex,art,fld,mir;uniform float cur,T,clip,rich,wet,dry;uniform vec2 res,wo;uniform vec3 eye,skyc;${LIT3}
float N(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}float V(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(N(i),N(i+vec2(1.,0.)),f.x),mix(N(i+vec2(0.,1.)),N(i+1.),f.x),f.y);}
float FL(vec2 p){return cur*(texture2D(fld,p/vec2(160.,128.)).r-.502)*7.5;}
vec2 SL(vec2 p){return vec2(FL(p+vec2(1.5,0.))-FL(p-vec2(1.5,0.)),FL(p+vec2(0.,1.5))-FL(p-vec2(0.,1.5)));}
vec2 WV(vec2 p){return vec2(cos(p.x*.21+p.y*.09+T*1.3)+cos(p.x*.13-p.y*.23-T*1.7),cos(p.y*.27-p.x*.07+T*1.1)+cos(p.y*.17+p.x*.19-T*1.5))*.5;}
float CA(vec2 p){vec2 q=p*.085;float c=1.;for(int i=0;i<3;i++){float f=float(i);q+=vec2(sin(q.y*1.9+T*.8+f*2.1),cos(q.x*1.7-T*.7+f*1.3))*.55;c*=.35+abs(sin(q.x+f)+cos(q.y-f))*.62;}return pow(clamp(1.-c,0.,1.),5.);}
vec3 MR(vec2 o){vec2 q=gl_FragCoord.xy/res+o;q=(floor(q*vec2(240.,216.))+.5)/vec2(240.,216.);return texture2D(mir,clamp(q,vec2(.003),vec2(.997))).rgb;}
void main(){if(h<clip)discard;vec3 c=texture2D(tex,u/vec2(160.,256.)).rgb;vec3 c0=c;bool in_=cur>.5&&w.x>0.&&w.x<160.&&w.y>0.&&w.y<128.;if(in_&&kd<.5&&u.y<128.&&h<3.)c=texture2D(art,(floor(w)+vec2(.5,16.5))/vec2(160.,144.)).rgb;
vec2 q=w;if(kd>2.5)q.y+=2.;vec3 l=kd>4.?amb.rgb*.95:LL(q);float a=1.;if(in_&&h<3.&&kd<.5){a-=.13*(OC(w+vec2(3.,0.))+OC(w-vec2(3.,0.))+OC(w-vec2(0.,4.))+OC(w+vec2(0.,2.)));float t=texture2D(fld,w/vec2(160.,128.)).g;c+=c*t*vec3(.62,.5,.3);}
float red=in_?smoothstep(.05,.13,(c.r-c.g)-(c0.r-c0.g)):0.;vec3 add=vec3(0.);float mixr=0.;vec3 rc=vec3(0.);vec2 pw=floor(w)+.5;
if(kd>.5&&kd<1.5){vec2 g=SL(w);if(rich<.5){c=mix(c,vec3(.36,.66,.86),clamp(.42+h*.09,.0,.5))*(1.-(g.x+g.y)*.32);c+=step(.96,sin(w.x*.35+sin(w.y*.7+T)*2.+T*.8)*sin(w.y*1.1-T*1.7))*.4*l;}
else{vec2 gp=SL(pw),n=gp*.55+WV(pw+wo)*.3;vec2 rf=clamp(pw-n*2.6,vec2(.5),vec2(159.5,127.5));vec3 bed=in_?texture2D(art,(floor(rf)+vec2(.5,16.5))/vec2(160.,144.)).rgb:c;
float lap=FL(pw+vec2(2.,0.))+FL(pw-vec2(2.,0.))+FL(pw+vec2(0.,2.))+FL(pw-vec2(0.,2.))-4.*FL(pw);float ca=CA(rf+wo)*1.15+clamp(-lap*.8,-.25,1.2);
c=mix(bed*vec3(.62,.86,.98),vec3(.12,.42,.54),.36)*(1.05+ca*vec3(1.9,2.3,2.1));c*=1.-clamp((gp.x+gp.y)*.22,-.35,.35);
float sh=0.;if(in_){sh=max(max(OC(pw+vec2(0.,-3.)),OC(pw+vec2(3.,0.))),max(OC(pw-vec2(3.,0.)),OC(pw+vec2(0.,3.))));}
vec3 d=normalize(eye-vec3(w.x,h,w.y));float f=pow(1.-max(0.,normalize(vec3(-n.x*.5,1.,-n.y*.5)).y*d.y),2.);mixr=clamp(.3+f*.8,0.,.75);rc=MR(vec2(n.x*.012,n.y*.016));add=l*step(.985,CA(pw*1.7+wo+40.)*.6+n.x*.5+n.y*.18)*.5;}}
else if(rich>.5&&dry+wet>.01&&kd<.5&&h<1.4&&h>-1.2&&s>.8){vec2 b=pw+wo;float m=V(b*.034)*.62+V(b*.083+7.)*.28+V(b*.21)*.1,ed=in_?1.:0.;float lm=mix(.82,.6,wet),dp=wet>.01?smoothstep(lm-.13,lm,m):0.,pd=wet>.01?smoothstep(lm,lm+.015,m):0.;float rb=sin((b.y+V(b*.045)*26.+V(b*.012)*30.)*1.05);c*=1.+dry*(1.-dp)*smoothstep(.38,.62,V(b*.028+31.))*(rb>.55?.085:rb<-.55?-.085:0.);c*=mix(vec3(1.),vec3(.70,.69,.74),dp);vec2 n=SL(pw)*.8+WV(b*1.6)*.05;vec3 d=normalize(eye-vec3(w.x,0.,w.y));float f=pow(1.-d.y,1.5);mixr=pd*clamp(.48+f*.7,0.,.76)+(dp-pd)*max(0.,dp)*.10;rc=cur>.5?MR(vec2(n.x*.012,n.y*.016)):skyc*.7;rc*=.66+.5*V(vec2(b.x*.045+T*.06,b.y*.08))+.12*V(b*.16-T*.05);add=l*pd*step(m,lm+.027)*.16;}
if(h<-6.&&kd<4.)c*=max(0.,1.+(h+6.)/16.);vec3 o=c*l*s*a;float m=max(o.r,max(o.g,o.b));if(m>.7)o*=(.7+(m-.7)*.32)/m;o=mix(o,rc,mixr*(1.-red*.92))+add*(1.-red);if(kd>.5&&kd<1.5)o=mix(o,vec3(.74,.22,.22),red*.6);gl_FragColor=vec4(o,1.);}`;
const V_CARD = `precision highp float;attribute vec3 P;attribute vec2 U;attribute vec3 K;uniform mat4 VP;uniform vec4 sw;float SW(vec2 p){vec2 q=p+vec2(-80.,sw.y);float a=abs(q.x);return sw.x*(sin(q.y*.017+sw.z)*2.4+sw.w*q.x*.2+max(0.,a-80.)*.16*sin(q.y*.02+sw.z*1.2-a*.02));}varying vec2 u,w;varying float s,h;void main(){u=U;w=K.yz;s=K.x;h=P.y;vec3 p=P;p.y+=SW(w);gl_Position=VP*vec4(p,1.);}`;
const F_CARD = `precision highp float;varying vec2 u,w;varying float s,h;uniform sampler2D tex;uniform float ghost,rich,clip;${LIT3}
void main(){vec4 c=texture2D(tex,u);if(c.a<.5||h<max(clip,-.2))discard;if(ghost>.5){gl_FragColor=vec4(.55,.75,1.,.34);return;}vec3 l=w.y<-300.?amb.rgb:w.y<0.?vec3(1.1):clamp(LL(w),vec3(.22),vec3(1.5));vec3 o=c.rgb/c.a*l*s;if(rich>.5&&w.y>=0.){vec3 Y=vec3(.4,.45,.15),A=LL(w+vec2(9.,0.)),B=LL(w-vec2(9.,0.)),F=LL(w+vec2(0.,8.)),K=LL(w-vec2(0.,8.));vec2 g=vec2(dot(A-B,Y),dot(F-K,Y));float k=clamp(length(g)*1.7-.08,0.,1.);vec2 e=vec2(abs(g.x)>.04?sign(g.x)/1024.:0.,g.y<-.04?-1./512.:0.);if(k>.01&&(texture2D(tex,u+vec2(e.x,0.)).a<.5||texture2D(tex,u+vec2(0.,e.y)).a<.5))o+=(g.x>0.?A:B)*k*.6;else o*=1.-.16*k*step(g.y,-.04);}float m=max(o.r,max(o.g,o.b));if(m>.82&&w.y>=0.)o*=(.82+(m-.82)*.3)/m;gl_FragColor=vec4(o,1.);}`;
const V_BIT = `precision highp float;attribute vec3 P;attribute vec3 K;uniform mat4 VP;uniform float px;uniform vec4 sw;float SW(vec2 p){vec2 q=p+vec2(-80.,sw.y);float a=abs(q.x);return sw.x*(sin(q.y*.017+sw.z)*2.4+sw.w*q.x*.2+max(0.,a-80.)*.16*sin(q.y*.02+sw.z*1.2-a*.02));}varying vec3 c;varying vec2 w;void main(){c=K;w=P.xz;gl_Position=VP*vec4(P.x,P.y+SW(w),P.z,1.);gl_PointSize=max(1.,px/gl_Position.w);}`;
const F_BIT = `precision highp float;varying vec3 c;varying vec2 w;${LIT3}void main(){gl_FragColor=vec4(c*max(LL(w)*1.1,vec3(.45)),1.);}`;
const F_AIR = `precision highp float;varying vec2 u,w;varying float s,h;uniform sampler2D tex;void main(){vec4 c=texture2D(tex,u);if(c.a<.02)discard;gl_FragColor=c;}`;
const F_BRT = `precision highp float;varying vec2 v;uniform sampler2D art;uniform vec2 dir;uniform float first;vec3 S(vec2 p){vec3 c=texture2D(art,p).rgb;if(first>.5){float m=max(c.r,max(c.g,c.b));return c*smoothstep(.86,1.05,m);}return c;}
void main(){vec3 c=S(v)*.2;for(int i=1;i<6;i++){float f=float(i);float w=.16-.024*f;c+=(S(v+dir*f)+S(v-dir*f))*w;}gl_FragColor=vec4(c,1.);}`;
const F_POST = `precision highp float;varying vec2 v;uniform sampler2D scn,glow,mnd,fog;uniform float rich;uniform mat3 inv;uniform vec3 tint;uniform vec2 res;uniform float tilt;
float N(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
vec2 M(vec2 q){vec3 f=inv*vec3(q.x/80.-1.,1.-q.y/72.,1.);vec2 p=f.xy/f.z;return texture2D(mnd,clamp(p,vec2(2.),vec2(158.,126.))/vec2(160.,128.)).rg;}
vec3 A(vec2 q){return texture2D(scn,vec2(q.x/160.,1.-q.y/144.)).rgb;}
void main(){vec2 r=vec2(v.x*160.,(1.-v.y)*144.);float B=16.;vec2 p=floor(r)+.5;for(int i=0;i<4;i++){vec2 q=(floor(p/B)+.5)*B;float need=B>12.?.16:B>6.?.36:B>3.?.58:.8;if(M(q).x>need+(N(q)-.5)*.14)B*=.5;else break;}
vec3 c;if(B>1.5){p=(floor(p/B)+.5)*B;float o=B*.25;c=(A(p)+A(p+vec2(o,o))+A(p+vec2(-o,o))+A(p+vec2(o,-o))+A(p-vec2(o,o)))*.2;vec2 s=abs(fract(r/B)-.5)*B;c*=1.-.13*step(B*.5-.5,max(s.x,s.y));}
else{c=A(r);float b=smoothstep(.3,.62,abs(r.y/144.-.56))*tilt;if(b>.02){float R=b*2.2;c=c*.2+(A(r+vec2(R,0.))+A(r-vec2(R,0.))+A(r+vec2(0.,R))+A(r-vec2(0.,R))+A(r+vec2(R,R)*.7)+A(r-vec2(R,R)*.7)+A(r+vec2(R,-R)*.7)+A(r+vec2(-R,R)*.7))*.1;}}
float sat=M(p).y*2.;float y0=dot(c,vec3(.35,.5,.15));c=max(vec3(0.),mix(y0*vec3(.86,.94,1.12),c,sat));
if(rich>.5){vec3 f=texture2D(fog,v).rgb;c=c*(1.-.25*max(f.r,max(f.g,f.b)))+f;}c+=texture2D(glow,v).rgb*.8;float g=dot(c,vec3(.33));c=mix(c,c*tint,.55);c=mix(vec3(g),c,1.12);vec2 q=v-vec2(.5,.445);c*=1.06-dot(q,q)*.4;gl_FragColor=vec4(c,1.);}`;

const BLK = { '#': 12, D: 9, Q: 12, S: 10, N: 10, H: 16, R: 12, I: 11, X: 8, x: 9, n: 10, t: 9, u: 5, m: 7, y: 7, C: 7, O: 5 }, OBJ = new Set('TpolPAKirqsBJfk'), ROUND = new Set('TpolPiqrBJ');
let D3 = null, deepOn = true, PT = { low: 0, th: null }, air2 = null;
const cam = { x: 80, y: 2, z: 64, d: 390, p: .6, a: 0, vp: null, look: [0, 0], tilt: [0, 0], drag: [0, 0] };
function deepInit() {
  const g = GL.g; if (!g.renderbufferStorageMultisample) return;
  const prog = (vs, fs, at) => { const p = g.createProgram(); for (const [t, s] of [[g.VERTEX_SHADER, vs], [g.FRAGMENT_SHADER, fs]]) { const o = g.createShader(t); g.shaderSource(o, s); g.compileShader(o); if (!g.getShaderParameter(o, g.COMPILE_STATUS)) throw Error(g.getShaderInfoLog(o)); g.attachShader(p, o); } at.forEach((n, i) => g.bindAttribLocation(p, i, n)); g.linkProgram(p); if (!g.getProgramParameter(p, g.LINK_STATUS)) throw Error(g.getProgramInfoLog(p)); const u = {}; for (let i = 0; i < g.getProgramParameter(p, g.ACTIVE_UNIFORMS); i++) { const n = g.getActiveUniform(p, i).name; u[n] = g.getUniformLocation(p, n); } return { p, u }; };
  try {
    const atlas = cv(1024, 512), air = cv(160, 128);
    D3 = { g, room: prog(V_ROOM, F_ROOM, ['P', 'U', 'K']), card: prog(V_CARD, F_CARD, ['P', 'U', 'K']), bit: prog(V_BIT, F_BIT, ['P', 'K']), airp: prog(V_CARD, F_AIR, ['P', 'U', 'K']), brt: prog(LFB, F_BRT, ['q']), post: prog(LFB, F_POST, ['q']), rooms: new Map(), atlas, ax: atlas.getContext('2d'), air, airx: air.getContext('2d'), at: tex3(g, g.NEAREST), airt: tex3(g, g.NEAREST), cards: [], w: 0, ms: 0 };
    D3.cb = g.createBuffer(); D3.cv = vao(g, D3.cb, [3, 2, 3]); D3.bb = g.createBuffer(); D3.bv = vao(g, D3.bb, [3, 3]);
  } catch (e) { console.warn(e); D3 = null; }
}
function tex3(g, f) { const t = g.createTexture(); g.bindTexture(g.TEXTURE_2D, t); for (const [a, b] of [[g.TEXTURE_MIN_FILTER, f], [g.TEXTURE_MAG_FILTER, f], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]]) g.texParameteri(g.TEXTURE_2D, a, b); return t; }
function vao(g, b, L) { const v = g.createVertexArray(), n = L.reduce((a, c) => a + c) * 4; g.bindVertexArray(v); g.bindBuffer(g.ARRAY_BUFFER, b); let o = 0; L.forEach((c, i) => { g.enableVertexAttribArray(i); g.vertexAttribPointer(i, c, g.FLOAT, false, n, o); o += c * 4; }); g.bindVertexArray(null); return v; }
const three = () => !!(D3 && GL && deepOn && !titleOn);

function gridOf(area, x, y) { const m = MAPS[area][x + ',' + y], K = area + x + ',' + y; return m.g.map((c, i) => S.open[K + ':' + i] ? (c === 'C' ? 'O' : '.') : ENT.includes(c) || /\d/.test(c) ? '.' : c); }
function roomPics(area, x, y, grid) {
  const s0 = S, g0 = G; S = { ...S, area, x, y }; const here = g0.m === MAPS[area][x + ',' + y]; G = { ...(here ? g0 : {}), m: MAPS[area][x + ',' + y], g: grid };
  const lu = q => q.getContext('2d').getImageData(0, 0, 160, 128), run = (gr, low, th) => { G.g = gr; PT = { low, th }; const c = paint(); PT = { low: 0, th: null }; return c; };
  try {
    const th = theme(), house = i => [i - 1, i + 1, i - 10, i + 10].some(j => grid[j] === 'H'), flat = i => i > 69 || '#HEFGQ'.includes(grid[i + 10]);
    const top = run(grid.map((c, i) => OBJ.has(c) ? '.' : 'EFG'.includes(c) ? (flat(i) ? c : house(i) ? 'H' : '#') : c === 'Q' ? '#' : c), 1), full = run(grid, 0), a = lu(run(grid, 0, { ...th, f: '#010203', f2: '#040506' })), b = lu(run(grid, 0, { ...th, f: '#fdfcfb', f2: '#f8f7f6' }));
    return { th, top, full, a: a.data, b: b.data, t: lu(top).data, house, flat };
  } finally { S = s0; G = g0; }
}
function roomMesh(area, x, y, grid) {
  const g = D3.g, R = roomPics(area, x, y, grid), base = new Uint32Array([0]), H = new Float32Array(160 * 128), KD = new Uint8Array(160 * 128), hx = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), F0 = hx(R.th.f), W2 = hx(R.th.w2), lum = (d, o) => d[o] * .4 + d[o + 1] * .45 + d[o + 2] * .15, lf = F0[0] * .4 + F0[1] * .45 + F0[2] * .15, lw = W2[0] * .4 + W2[1] * .45 + W2[2] * .15;
  for (let j = 0; j < 128; j++) for (let i = 0; i < 160; i++) {
    const t = (j >> 4) * 10 + (i >> 4), c = grid[t], q = j * 160 + i, l = lum(R.t, q * 4); let h;
    if ('EFG'.includes(c)) h = R.flat(t) ? 0 : R.house(t) ? 16 : 12; else h = BLK[c] || 0; if (h && t > 69) h = Math.min(h, 5);
    if (h) h += c === '#' || c === 'Q' ? (l > lw + 6 ? 1 : l < lw - 6 ? -1 : 0) : 0; else if (c === 'W') { h = -3; KD[q] = 1; } else if (c === 'w') { h = -1.5; KD[q] = 1; } else if (c === '~') h = area === 'back' ? -1.4 : -26; else if (c === 'h' && l < 14) h = -16; else if (c === 'z') h = 1; else if (!OBJ.has(c) && 'EFG'.includes(c)) h = 0; else h = l < lf - 5 ? -.6 : l > lf + 12 ? .8 : 0;
    H[q] = h;
  }
  let v = new Float32Array(1 << 17), n = 0; const put = (...a) => { if (n + 7 > v.length) { const o = v; v = new Float32Array(o.length * 2); v.set(o); } v.set(a, n); n += 7; };
  const quad = (A, B, C, D, s, k) => { for (const p of [A, B, C, D]) put(p[0], p[1], p[2], p[3], p[4], s, k); };
  const wall = t => { const c = grid[t]; return BLK[c] || 'EFG'.includes(c); };
  for (let j = 0; j < 128; j++) for (let i = 0; i < 160;) {
    const q = j * 160 + i, h = H[q], k = KD[q]; if (k || (area === 'back' && h === -1.4)) { i++; continue; } let e = i + 1; while (e < 160 && H[j * 160 + e] === h && !KD[j * 160 + e]) e++;
    let j2 = j + 1; quad([i, h, j, i, j], [e, h, j, e, j], [e, h, j2, e, j2], [i, h, j2, i, j2], h > 2 ? 1.06 : h < -.1 ? .86 : 1, 0); i = e;
  }
  for (let j = 0; j < 128; j += 2) for (let i = 0; i < 160; i += 2) { const q = j * 160 + i; if (!KD[q]) continue; const h = H[q], u = [i, j]; quad([i, h, j, i, j], [i + 2, h, j, i + 2, j], [i + 2, h, j + 2, i + 2, j + 2], [i, h, j + 2, i, j + 2], 1, 1); quad([i, h, j + 2, i, j], [i + 2, h, j + 2, i + 2, j], [i + 2, -9, j + 2, i + 2, j + 1], [i, -9, j + 2, i, j + 1], .72, 1); for (const X of [i, i + 2]) quad([X, h, j, i, j], [X, h, j + 2, i + 1, j], [X, -9, j + 2, i + 1, j + 1], [X, -9, j, i, j + 1], .8, 1); }
  for (let j = 0; j < 127; j++) for (let i = 0; i < 160;) {
    const q = j * 160 + i, a = H[q], b = KD[q + 160] ? -9 : H[q + 160]; if (a <= b || KD[q]) { i++; continue; } const t = (j >> 4) * 10 + (i >> 4); let e = i + 1; while (e < 160 && H[j * 160 + e] === a && (KD[j * 160 + e + 160] ? -9 : H[j * 160 + e + 160]) === b && !KD[j * 160 + e] && ((e >> 4) === (i >> 4) || !wall(t))) e++;
    if (wall(t) && a > 2) { const V = (j >> 4) * 16 + 144; quad([i, a, j + 1, i, V - Math.min(16, a)], [e, a, j + 1, e, V - Math.min(16, a)], [e, b, j + 1, e, V - Math.max(0, b) - .01], [i, b, j + 1, i, V - Math.max(0, b) - .01], .84, 3); } else quad([i, a, j + 1, i, j + .5], [e, a, j + 1, e, j + .5], [e, b, j + 1, e, j + .5], [i, b, j + 1, i, j + .5], .66, 3); i = e;
  }
  for (let i = 0; i < 159; i++) for (let j = 0; j < 128;) {
    const q = j * 160 + i, a = KD[q] ? -9 : H[q], b = KD[q + 1] ? -9 : H[q + 1]; if (a === b || (KD[q] && KD[q + 1])) { j++; continue; } let e = j + 1; const hi = Math.max(a, b), lo = Math.min(a, b), c = a > b ? i : i + 1; while (e < 128 && (e >> 4) === (j >> 4) && (KD[e * 160 + i] ? -9 : H[e * 160 + i]) === a && (KD[e * 160 + i + 1] ? -9 : H[e * 160 + i + 1]) === b) e++;
    const t = (j >> 4) * 10 + (c >> 4), X = i + 1; if (wall(t) && hi > 2) { const U = (c >> 4) * 16, V = (j >> 4) * 16 + 144, o = j % 16; quad([X, hi, j, U + o, V - Math.min(16, hi)], [X, hi, e, U + o + e - j, V - Math.min(16, hi)], [X, lo, e, U + o + e - j, V - Math.max(0, lo) - .01], [X, lo, j, U + o, V - Math.max(0, lo) - .01], a > b ? .7 : .62, 0); } else quad([X, hi, j, c + .5, j], [X, hi, e, c + .5, e], [X, lo, e, c + .5, e], [X, lo, j, c + .5, j], .74, 0); j = e;
  }
  const solid = n / 28, parts = {};
  grid.forEach((c, t) => {
    if (!OBJ.has(c)) return; const from = n / 28; const X = t % 10 * 16, Y = (t / 10 | 0) * 16, sc = c === 'k' ? .55 : 1, on = (i, j) => { if (i < 0 || j < 0 || i > 15 || j > 15) return 0; const o = ((Y + j) * 160 + X + i) * 4; return R.a[o] === R.b[o] && R.a[o + 1] === R.b[o + 1] && R.a[o + 2] === R.b[o + 2]; }; let bot = 15; while (bot > 0 && !Array.from({ length: 16 }, (_, i) => on(i, bot)).some(Boolean)) bot--;
    const dp = Array.from({ length: 16 }, (_, j) => { const r = new Float32Array(16); let a = 16, b = -1; for (let i = 0; i < 16; i++) if (on(i, j)) { a = Math.min(a, i); b = i; } const rr = (b - a + 1) / 2, m = (a + b) / 2; for (let i = a; i <= b; i++) if (on(i, j)) r[i] = ROUND.has(c) ? Math.max(1, Math.sqrt(Math.max(.4, rr * rr - (i - m) * (i - m))) * .85) : c === 'K' ? 5 : c === 'k' ? 3 + i % 4 : 2; return r; });
    const z = Y + (c === 'k' ? 8 : 9), D = (i, j) => i < 0 || i > 15 || j < 0 || j > 15 ? 0 : dp[j][i];
    for (let j = 0; j <= bot; j++) for (let i = 0; i < 16; i++) {
      const d = D(i, j); if (!d) continue; const h1 = (bot + 1 - j) * sc, h0 = h1 - sc, x0 = X + i, u = x0 + .5, w = Y + j + 128.5;
      quad([x0, h1, z + d, u, w], [x0 + 1, h1, z + d, u, w], [x0 + 1, h0, z + d, u, w], [x0, h0, z + d, u, w], .9, 3);
      if (D(i, j - 1) < d) quad([x0, h1, z - d, u, w], [x0 + 1, h1, z - d, u, w], [x0 + 1, h1, z + d, u, w], [x0, h1, z + d, u, w], 1.12, 3);
      if (D(i - 1, j) < d) quad([x0, h1, z - d, u, w], [x0, h1, z + d, u, w], [x0, h0, z + d, u, w], [x0, h0, z - d, u, w], .74, 3);
      if (D(i + 1, j) < d) quad([x0 + 1, h1, z - d, u, w], [x0 + 1, h1, z + d, u, w], [x0 + 1, h0, z + d, u, w], [x0 + 1, h0, z - d, u, w], .68, 3);
    }
    parts[t] = [from, n / 28 - from];
  });
  const nq = n / 28, ix = new Uint32Array(nq * 6); for (let i = 0; i < nq; i++) ix.set([i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3], i * 6);
  const b = g.createBuffer(), va = vao(g, b, [3, 2, 2]), ib = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, b); g.bufferData(g.ARRAY_BUFFER, v.subarray(0, n), g.STATIC_DRAW); g.bindVertexArray(va); g.bindBuffer(g.ELEMENT_ARRAY_BUFFER, ib); g.bufferData(g.ELEMENT_ARRAY_BUFFER, ix, g.STATIC_DRAW); g.bindVertexArray(null);
  const pic = cv(160, 256), px = pic.getContext('2d'); px.drawImage(R.top, 0, 0); px.drawImage(R.full, 0, 128); { const im = px.getImageData(0, 0, 160, 128); rims(im.data, H, KD); px.putImageData(im, 0, 0); } g.activeTexture(g.TEXTURE0 + 6); const t = tex3(g, g.NEAREST); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, pic);
  return { va, b, ib, t, n: ix.length, solid, parts, grid: [...grid], top: R.top, a: R.a,b2: R.b, quads: nq, th: R.th, used: frame };
}
function roomOf(area, x, y, grid) {
  if (!MAPS[area][x + ',' + y]) return null; const k = area + x + ',' + y, gr = grid || gridOf(area, x, y), sig = gr.join('') + (grid ? (G.sw || 0) + '' + (G.open || '') : ''), M = D3.rooms; let r = M.get(k); if (r && r.sig === sig) { r.used = frame; r.now = gr; return r; }
  if (r && r.sig.slice(80) === sig.slice(80) && gr.every((c, i) => c === r.grid[i] || (c === '.' && r.parts[i]))) { r.used = frame; r.now = gr; return r; }
  if (r && !grid && r.sig.startsWith(gr.join(''))) { r.used = frame; r.now = gr; return r; } if (r) dropRoom(k); r = roomMesh(area, x, y, gr); r.sig = sig; r.now = gr; M.set(k, r); if (M.size > 60) { let o = null; for (const [q, e] of M) if (!o || e.used < M.get(o).used) o = q; dropRoom(o); } return r;
}
function dropRoom(k) { const r = D3.rooms.get(k), g = D3.g; g.deleteBuffer(r.b); g.deleteBuffer(r.ib); g.deleteVertexArray(r.va); g.deleteTexture(r.t); D3.rooms.delete(k); }

function drawRoom(r) {
  const g = D3.g; g.bindVertexArray(r.va); let a = 0, b = r.solid; const put = () => { if (b > a) g.drawElements(g.TRIANGLES, (b - a) * 6, g.UNSIGNED_INT, a * 24); };
  for (const t in r.parts) { const [f, n] = r.parts[t]; if (r.now[t] === r.grid[t]) { if (f === b) b += n; else { put(); a = f; b = f + n; } } } put();
}
let shelf = [0, 0, 0];
function stand(w, h, x, foot, z, d, f, lift = 0, lit = 1) {
  if (shelf[0] + w > 1024) shelf = [0, shelf[1] + shelf[2], 0]; if (shelf[1] + h > 512) return; const [a, b] = shelf; shelf[0] += w; shelf[2] = Math.max(shelf[2], h);
  const c = D3.ax, keep = X2; c.setTransform(1, 0, 0, 1, 0, 0); c.save(); c.beginPath(); c.rect(a, b, w, h); c.clip(); const ox = Math.round(x - w / 2), oy = Math.round(foot - h + 4); c.translate(a - ox, b - oy); X2 = c; try { f(); } finally { X2 = keep; c.restore(); }
  D3.cards.push({ a, b, w, h, x: ox, top: foot - oy + lift, z, d, lz: lit ? Math.min(127, z) : -1 });
}
function inAir(f) { if (!air2) return f(); const k = X2; X2 = air2; try { f(); } finally { X2 = k; } }
const blob = (x, y, r) => { X2.fillStyle = 'rgba(8,5,18,.34)'; X2.beginPath(); X2.ellipse(x, y, r, r * .6, 0, 0, 7); X2.fill(); };
function world3() {
  const rm = roomOf(S.area, S.x, S.y, G.g), p = G.p, c = D3.airx; bg = bg || rm.top; if (G.dirty) { bg = paint(); G.dirty = 0; } D3.now = rm; D3.cards = []; shelf = [0, 0, 0]; D3.ax.setTransform(1, 0, 0, 1, 0, 0); D3.ax.clearRect(0, 0, 1024, 512); D3.ax.imageSmoothingEnabled = false; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, 160, 128); c.imageSmoothingEnabled = false; air2 = c;
  X2.drawImage(rm.top, 0, 0); ground();
  for (const h of G.haz) { X2.globalAlpha = frame % 8 < 4 ? .55 : .3; X2.fillStyle = '#ff5a50'; if (h.r) { X2.beginPath(); X2.arc(h.x, h.y, h.r, 0, 7); X2.fill(); } else { if (h.row !== null) X2.fillRect(16, h.row - 9, 128, 18); if (h.col !== null) X2.fillRect(h.col - 9, 16, 18, 96); } X2.globalAlpha = 1; }
  for (const e of G.ents) { const r = e.def ? e.def.r || 11 : e.big ? 12 : 6; if (!e.burrow) blob(e.x, e.y + (e.def ? r - 1 : 5), r + 1); const R = e.tell > 0 && (e.mv && e.mv.m === 'ring' ? e.mv.r || 34 : e.k === 'Z' && e.mv === 2 ? 32 : 0); if (R) { X2.strokeStyle = 'rgba(255,90,80,.85)'; X2.lineWidth = 2; X2.beginPath(); X2.arc(e.x, e.y, R, 0, 7); X2.stroke(); X2.lineWidth = 1; } }
  for (const n of G.npcs) blob(n.x, n.y + 5, 6); if (!soul.fell) blob(p.x, p.y + 5, 6);
  if (!soul.fell && !soul.back) { stand(32, 32, p.x, p.y + 6, p.y + 4, 3, () => drawHero(1)); if (!G.over) inAir(weapon); }
  for (const e of G.ents) { const D = e.def, person = D && (SP[D.spr] || {}).s, im = D ? SP[D.spr] || SP.X : SP[e.k] || SP.X, big = D || e.big, foot = 'gZ'.includes(e.k) || person ? e.y + 6 : D ? e.y + (D.r || 11) + 2 : e.y + (im.height || 16) / 2, w = big ? Math.max(80, (im.width || 16) + 24) : 48; stand(w, w, e.x, foot, (e.burrow ? 0 : 0) + Math.max(e.y + (D ? (D.r || 11) * .4 : 4), 0), big ? 6 : 3, () => drawFoe(e), (D && D.fly) || 'jm'.includes(e.k) ? 4 : 0); }
  for (const n of G.npcs) { const s = SP[n.s], big = s && !s.s; stand(big ? Math.max(32, s.width + 4) : 24, big ? Math.max(32, s.height + 6) : 26, n.x, n.y + (big ? 8 : 6), n.y + 4, big ? 5 : 4, () => drawNpc(n)); }
  if (S.mate) { const t = G.trail[0] || p; if (G.trail.length > 3) { blob(t.x, t.y + 5, 6); stand(24, 26, t.x, t.y + 6, t.y + 3.9, 4, () => human(MATES[S.mate].spr, t.d, t.x, t.y, p.walk / 7 | 0)); } }
  for (const c of soul.cuts) stand(c.im.width + 12, c.im.width + 12, c.x, c.y + c.im.width / 2 + 6, c.y, 4, () => drawCut(c), c.z - 6);
  for (const [i, q] of ((S.fell || {})[key()] || []).entries()) stand(12, 16, q[0], q[1] + 1, q[1] + 1, 2, () => garden(i));
  G.g.forEach((t, i) => { const x = i % 10 * 16 + 8, y = (i / 10 | 0) * 16; if (t === 'f' || t === 'J') { const h = 6 + Math.abs(Math.sin(frame / 7)) * 4; for (const [dz, k, w] of [[7, .7, 6], [9, 1, 8], [11, .6, 5]]) stand(12, 16, x, y + 16, y + dz, 2, () => { const H = h * k + Math.sin(frame / 5 + dz) * 1.2, B = y + 16; box(x - w / 2, B - H, w, H, PAL.o); box(x - w / 4, B - H * .65, w / 2, H * .65, PAL.y); }, t === 'J' ? 7 : 3, 0); } if (t === 'V' && G.t % 120 > 62) { const h = G.t % 120 > 70 ? 7 : 2; for (const b of [4, 11]) stand(16, 12, x, y + 12, y + b, 2, () => { for (const a of [-4, 3]) box(x + a - 1, y + 12 - h, 2, h, PAL.w); }); } });
  for (const d of G.drops) if (d.t > 90 || frame % 6 < 3) stand(12, 14, d.x, d.y + 5, d.y + 1, 3, () => drawDrop(d), 1.5 + Math.sin(frame / 9));
  inAir(() => { ghost(); threads(); for (const s of G.shots) drawShot(s); drawFx(); if (G.hook) 0; air(); }); air2 = null;
}
const mul4 = (a, b) => { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) o[c * 4 + r] += a[k * 4 + r] * b[c * 4 + k]; return o; };
function lens(aspect) {
  const t = Math.tan(.21), n = 30, f = 9000, sp = Math.sin(cam.p), cp = Math.cos(cam.p), sa = Math.sin(cam.a), ca = Math.cos(cam.a), F = [-sa * sp, -cp, -ca * sp], E = [cam.x - F[0] * cam.d, cam.y - F[1] * cam.d, cam.z - F[2] * cam.d], R = [ca, 0, -sa], U = [R[1] * F[2] - R[2] * F[1], R[2] * F[0] - R[0] * F[2], R[0] * F[1] - R[1] * F[0]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const view = new Float32Array([R[0], U[0], -F[0], 0, R[1], U[1], -F[1], 0, R[2], U[2], -F[2], 0, -dot(R, E), -dot(U, E), dot(F, E), 1]), P = new Float32Array([1 / (t * aspect), 0, 0, 0, 0, 1 / t, 0, 0, 0, cam.sh === undefined ? .11 : cam.sh, (f + n) / (n - f), -1, 0, 0, 2 * f * n / (n - f), 0]);
  cam.E = E; const m = cam.vp = mul4(P, view), a = m[0], b = m[8], c = m[12], d = m[1], e = m[9], h = m[13], i = m[3], j = m[11], k = m[15], D = a * (e * k - h * j) - b * (d * k - h * i) + c * (d * j - e * i);
  cam.inv = new Float32Array([(e * k - h * j) / D, (h * i - d * k) / D, (d * j - e * i) / D, (c * j - b * k) / D, (a * k - c * i) / D, (b * i - a * j) / D, (b * h - c * e) / D, (c * d - a * h) / D, (a * e - b * d) / D]);
}
function proj(x, h, z) { const m = cam.vp, w = m[3] * x + m[7] * h + m[11] * z + m[15]; return [((m[0] * x + m[4] * h + m[8] * z + m[12]) / w + 1) * 80, (1 - (m[1] * x + m[5] * h + m[9] * z + m[13]) / w) * 72, w]; }
let bank = 0, pull = 0, pullTo = 0, hold = 0;
const known = (x, y) => S.area === 'back' || S.seen[S.area + x + ',' + y] || [['e', 39, -1, 0], ['s', 74, 0, -1], ['w', 30, 1, 0], ['n', 4, 0, 1]].some(([, i, a, b]) => { const k = S.area + (x + a) + ',' + (y + b), m = MAPS[S.area][(x + a) + ',' + (y + b)]; return S.seen[k] && m && !'#QR'.includes(m.g[i]); });
function wide() {
  const M = S.area === 'back' ? [[-.7, -.7], [.7, 2.7]] : Object.keys(MAPS[S.area]).map(k => k.split(',').map(Number)).filter(k => known(...k)), X = M.map(m => m[0]), Y = M.map(m => m[1]), x0 = Math.min(...X), x1 = Math.max(...X) + 1, y0 = Math.min(...Y), y1 = Math.max(...Y) + 1;
  return { x: ((x0 + x1) / 2 - S.x) * 160, z: ((y0 + y1) / 2 - S.y) * 128, y: 0, d: Math.max((x1 - x0) * 160 * 2.75, (y1 - y0) * 128 * 3.1, 480) + 90, p: .44, a: Math.sin(frame / 260) * .16 };
}
function crowd() {
  const was = D3.cards; D3.cards = []; for (const k in MAPS[S.area]) {
    const [x, y] = k.split(',').map(Number); if ((x === S.x && y === S.y) || !S.seen[S.area + k]) continue; const m = MAPS[S.area][k], ox = (x - S.x) * 160, oz = (y - S.y) * 128, dead = emptied(S.area + k, m) ? S.dead[S.area + k] || [] : [], put = (s, X, Y, i) => { if (!s) return; const w = s.width, h = s.height, q = i * 1.7 + x * 3 + y, dx = Math.sin(frame / 90 + q) * 5, dy = Math.cos(frame / 130 + q) * 3; stand(w + 2, h + 2, X + dx, Y + h / 2, Y + 3 + dy, 3, () => X2.drawImage(s, Math.round(X + dx - w / 2), Math.round(Y - h / 2 + 2))); const c = D3.cards[D3.cards.length - 1]; if (c) { c.x += ox; c.z += oz; c.lz = -400; } };
    m.g.forEach((c, i) => { const X = i % 10 * 16 + 8, Y = (i / 10 | 0) * 16 + 8; if (ENT.includes(c) && !dead.includes(i)) put(look({ k: c }), X, Y, i); else if (/\d/.test(c)) { const n = m.npc[c]; if (!n.if || n.if()) put(SP[n.s] && (SP[n.s].s ? SP[n.s].s[0] : SP[n.s]), X, Y, i); } else if (c === 'f') { stand(12, 16, X, Y + 8, Y + 1, 2, () => { box(X - 4, Y - 2, 8, 10, PAL.o); box(X - 2, Y + 2, 4, 6, PAL.y); }, 3, 0); const q = D3.cards[D3.cards.length - 1]; if (q) { q.x += ox; q.z += oz; } } });
    (m.foes || []).forEach(([c, X, Y], n) => { if (!dead.includes(100 + n)) put(look({ k: c }), X * 16 + 8, Y * 16 + 8, n); });
  } D3.far = D3.cards; D3.cards = was;
}
function skin() {
  const c = cv(160, 256), x = c.getContext('2d'); let s = 7; const r = n => (s = (s * 1103515245 + 12345) & 0x7fffffff, (s >> 8) % n), th = AREA.back.theme; x.fillStyle = th.f; x.fillRect(0, 0, 160, 256);
  for (let i = 0; i < 900; i++) { x.fillStyle = r(2) ? th.f2 : '#ad9874'; x.fillRect(r(160), r(256), 2 + r(4), 1 + r(2)); }
  for (let i = 0; i < 26; i++) { const X = 10 + r(140), Y = 10 + r(236), R = 3 + r(8); x.fillStyle = '#6f5a46'; x.beginPath(); x.arc(X, Y, R, 0, 7); x.fill(); x.fillStyle = r(3) ? '#8d7757' : '#c99a5c'; x.beginPath(); x.arc(X, Y, R * .6, 0, 7); x.fill(); }
  return c;
}
function flatMesh() {
  const g = D3.g, v = [], q = (A, B, C, D, s) => { for (const p of [A, B, C, D]) v.push(...p, s, 5); }, wide = z => { const t = (z + 96) / 560; if (t < 0) return 0; if (z > 400) return z < 440 ? 34 : z < 520 ? 34 + (z - 440) * 1.35 : 0; return 34 + 216 * Math.pow(Math.max(0, Math.sin(Math.PI * Math.min(1, t))), .62); }, hi = (a, W) => -1.5 - Math.pow(a / Math.max(W, 1), 3) * 30;
  for (let z = -96; z < 520; z += 4) { const W = wide(z), Wn = wide(z + 4); for (let x = -180; x < 340; x += 4) { const a = Math.abs(x + 2 - 80); if (a > W) continue; const L = Math.abs(x - 80), R = Math.abs(x + 4 - 80), c = d => hi(Math.min(d, W), W), e = d => hi(Math.min(d, Math.max(Wn, 1)), Math.max(Wn, 1)), u = ((x + 180) % 160), w = ((z + 96) % 256), fin = a > W - 34 ? (((z >> 2) % 3) ? .82 : .6) : 1; q([x, c(L), z, u, w], [x + 4, c(R), z, u + 4, w], [x + 4, a > Wn ? c(R) : e(R), z + 4, u + 4, w + 4], [x, a > Wn ? c(L) : e(L), z + 4, u, w + 4], fin);
    if (a > Wn || z + 4 >= 520) q([x, c(L), z + 4, u, w], [x + 4, c(R), z + 4, u + 4, w], [x + 4, c(R) - 9, z + 4, u + 4, w + 3], [x, c(L) - 9, z + 4, u, w + 3], .4); if (a + 4 > W) { const X = x > 80 ? x + 4 : x; q([X, c(a), z, u, w], [X, c(a), z + 4, u, w + 4], [X, c(a) - 9, z + 4, u + 3, w + 4], [X, c(a) - 9, z, u + 3, w], .45); } } }
  const spine = (x, z, h) => { const u = 2, w = 2; q([x - 2, h, z + 2, u, w], [x + 2, h, z + 2, u + 1, w], [x + 2, -2, z + 2, u + 1, w + 1], [x - 2, -2, z + 2, u, w + 1], 1.7); q([x - 2, h, z - 2, u, w], [x - 2, h, z + 2, u + 1, w], [x - 2, -2, z + 2, u + 1, w + 1], [x - 2, -2, z - 2, u, w + 1], 1.2); q([x + 2, h, z - 2, u, w], [x + 2, h, z + 2, u + 1, w], [x + 2, -2, z + 2, u + 1, w + 1], [x + 2, -2, z - 2, u, w + 1], 1.1); q([x - 2, h, z - 2, u, w], [x + 2, h, z - 2, u + 1, w], [x + 2, h, z + 2, u + 1, w + 1], [x - 2, h, z + 2, u, w + 1], 2); };
  for (let z = 14; z < 372; z += 12) for (const x of [11, 149]) spine(x, z, 7 + (z / 12 | 0) % 2 * 4); for (let x = 23; x < 145; x += 12) { spine(x, 12, 6); spine(x, 372, 6); }
  const n = v.length / 28, ix = new Uint32Array(n * 6); for (let i = 0; i < n; i++) ix.set([i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3], i * 6);
  const b = g.createBuffer(), va = vao(g, b, [3, 2, 2]), ib = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, b); g.bufferData(g.ARRAY_BUFFER, new Float32Array(v), g.STATIC_DRAW); g.bindVertexArray(va); g.bindBuffer(g.ELEMENT_ARRAY_BUFFER, ib); g.bufferData(g.ELEMENT_ARRAY_BUFFER, ix, g.STATIC_DRAW); g.bindVertexArray(null); g.activeTexture(g.TEXTURE6); const t = tex3(g, g.NEAREST); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, skin()); return { va, n: ix.length, t };
}
function flatfish(bind, u, L) {
  const g = D3.g, F = D3.flat = D3.flat || flatMesh(), go = frame * 1.3, H = 640, W = 640; g.uniform1f(u.cur, 0); g.uniform4f(u.sw, 0, 0, 0, 0); g.uniform3f(u.dim, 60, .8, 0); g.uniform4f(u.amb, .52, .47, .47, 1); g.uniform1f(u.lift, -74); let one = 1;
  for (const k in MAPS.flats) { const [x, y] = k.split(',').map(Number); if (y > 4) continue; const id = 'flats' + k; if (!D3.rooms.has(id) && one-- <= 0) continue; const X0 = x * 160 + Math.sin(frame / 700) * 150 - 240, Z0 = ((y * 128 + go) % H + H) % H - S.y * 128; for (const X of [X0 - W, X0, X0 + W]) for (const Z of [Z0 - H, Z0, Z0 + H]) { if (Math.abs(X) > (pull > .1 ? 700 : 420) || Math.abs(Z) > (pull > .1 ? 760 : 420)) continue; const r = roomOf('flats', x, y); bind(6, r.t); g.uniform2f(u.off, X, Z); drawRoom(r); } }
  L(u); g.uniform1f(u.lift, 0); bind(6, F.t); g.uniform2f(u.off, 0, -S.y * 128); g.bindVertexArray(F.va); g.drawElements(g.TRIANGLES, F.n, g.UNSIGNED_INT, 0);
}
function camera() {
  const p = G.p, talk = G.dlg && G.npcs.slice().sort((a, b) => hyp(a.x - p.x, a.y - p.y) - hyp(b.x - p.x, b.y - p.y))[0], near = talk && hyp(talk.x - p.x, talk.y - p.y) < 44, boss = G.ents.find(e => e.big), show = boss && soul.age < 70 && !boss.tell && !boss.act && !G.dlg, calmly = calm;
  let q = { x: 80 + (p.x - 80) * .1, y: 2, z: 63 + (p.y - 64) * .1, d: 346, p: .6, a: calm ? 0 : (p.x - 80) / 80 * -.05, k: .08 };
  if (!calmly) { if (near) q = { x: (p.x + talk.x) / 2, y: 6, z: (p.y + talk.y) / 2, d: 250, p: .86, a: (p.x - talk.x) * .006, k: .05 }; else if (show) q = { x: (p.x + boss.x) / 2, y: 12, z: (p.y + boss.y) / 2 + 6, d: 215, p: 1.16, a: Math.sin(bossCard.t / 60) * .16, k: .07 }; else if (G.rouse) q = { x: 80, y: 4, z: 62, d: 240, p: .95, a: Math.sin(G.rouse / 50) * .2, k: .05 }; else if (soul.still > 150) q = { x: p.x, y: 8, z: p.y - 6, d: 170, p: 1.14, a: Math.sin(soul.still / 160) * .35, k: .018 }; else if (soul.fell) q = { ...q, x: p.x, z: p.y, d: 300, p: .3, k: .03 }; }
  const sl = G.slide && soul.age < 40 ? G.slide.t / 16 : 0, [dx, dy] = sl ? V[G.slide.d] : [0, 0]; if (sl && !cam.sl) { cam.x -= dx * 160; cam.z -= dy * 128; } cam.sl = sl; if (G.fade > 10 || cam.first !== 1) { Object.assign(cam, q); cam.first = 1; } const k = sl ? .22 : q.k; for (const n of ['x', 'y', 'z', 'd', 'p', 'a']) cam[n] += (q[n] - cam[n]) * k; cam.slk = sl;
  for (const i of [0, 1]) { cam.look[i] += (cam.tilt[i] + cam.drag[i] - cam.look[i]) * .12; if (!cam.held) cam.drag[i] *= .94; }
  if (hold > 0) hold--; else if (pull !== pullTo) pull = Math.abs(pullTo - pull) < .012 ? pullTo : pull + Math.sign(pullTo - pull) * (.006 + .02 * Math.sin(Math.PI * Math.max(.05, Math.min(.95, pull)))); if (hold === 0 && pullTo === -1) pullTo = pull = 0;
  const keep = { ...cam }; if (pull > 0) { const e = pull * pull * (3 - 2 * pull), w = wide(); for (const n of ['x', 'y', 'z', 'p', 'a']) cam[n] += (w[n] - cam[n]) * e; cam.d = Math.exp(Math.log(cam.d) + (Math.log(w.d) - Math.log(cam.d)) * e); cam.sh = .11 * (1 - e); }
  const a = cam.a, b = cam.p, s = G.shake ? Math.sin(frame * 2.1) * Math.min(1.6, G.shake / 6) : 0; cam.a += cam.look[0] * .5; cam.p = Math.max(.12, Math.min(1.3, cam.p + cam.look[1] * .4)); cam.x += s; lens(160 / 144); for (const n of ['x', 'y', 'z', 'p', 'a', 'd', 'sh']) cam[n] = keep[n];
}
function deepDraw(bind, set) {
  const { g } = GL, W = glc.width, H = glc.height, D = D3; camera();
  if (D.w !== W) { D.w = W; for (const k of ['fb', 'fb2']) if (D[k]) g.deleteFramebuffer(D[k]); const col = g.createRenderbuffer(), dep = g.createRenderbuffer(), n = Math.min(4, g.getParameter(g.MAX_SAMPLES)); D.fb = g.createFramebuffer(); g.bindFramebuffer(g.FRAMEBUFFER, D.fb); g.bindRenderbuffer(g.RENDERBUFFER, col); g.renderbufferStorageMultisample(g.RENDERBUFFER, n, g.RGBA8, W, H); g.framebufferRenderbuffer(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.RENDERBUFFER, col); g.bindRenderbuffer(g.RENDERBUFFER, dep); g.renderbufferStorageMultisample(g.RENDERBUFFER, n, g.DEPTH_COMPONENT24, W, H); g.framebufferRenderbuffer(g.FRAMEBUFFER, g.DEPTH_ATTACHMENT, g.RENDERBUFFER, dep); if (D.col) { g.deleteRenderbuffer(D.col); g.deleteRenderbuffer(D.dep); g.deleteTexture(D.scn); } D.col = col; D.dep = dep; D.fb2 = g.createFramebuffer(); g.activeTexture(g.TEXTURE7); D.scn = tex3(g, g.LINEAR); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, W, H, 0, g.RGBA, g.UNSIGNED_BYTE, null); g.bindFramebuffer(g.FRAMEBUFFER, D.fb2); g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, D.scn, 0); }
  if (pull > .02) crowd(); bind(6, D.at); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, D.atlas); const v = []; let main = 0;
  const all = pull > .02 && D.far ? D.cards.concat(D.far) : D.cards, lean = Math.max(0, Math.min(.62, (1 - Math.sin(cam.p)) / Math.max(.3, Math.cos(cam.p)))); const slab = (c, z, s) => { const u0 = c.a / 1024, u1 = (c.a + c.w) / 1024, v0 = c.b / 512, v1 = (c.b + c.h) / 512, x0 = c.x, x1 = c.x + c.w, h1 = c.top, h0 = c.top - c.h, zt = z - h1 * lean, zb = z - h0 * lean, A = [x0, h1, zt, u0, v0, s, c.x + c.w / 2, c.lz], B = [x1, h1, zt, u1, v0, s, c.x + c.w / 2, c.lz], C = [x1, h0, zb, u1, v1, s, c.x + c.w / 2, c.lz], E = [x0, h0, zb, u0, v1, s, c.x + c.w / 2, c.lz]; v.push(...A, ...B, ...C, ...A, ...C, ...E); };
  for (const c of D.cards) slab(c, c.z + c.d / 2, 1.04); main = v.length / 8; for (const c of all.slice(D.cards.length)) slab(c, c.z, 1.04); for (const c of D.cards) for (let o = c.d - .5; o >= 0; o -= .5) slab(c, c.z - c.d / 2 + o, .7);
  const live = v.length / 8, h = 7; v.push(0, h, 0, 0, 0, 1, 0, 0, 160, h, 0, 1, 0, 1, 0, 0, 160, h, 128, 1, 1, 1, 0, 0, 0, h, 0, 0, 0, 1, 0, 0, 160, h, 128, 1, 1, 1, 0, 0, 0, h, 128, 0, 1, 1, 0, 0);
  g.bindVertexArray(D.cv); g.bindBuffer(g.ARRAY_BUFFER, D.cb); g.bufferData(g.ARRAY_BUFFER, new Float32Array(v), g.DYNAMIC_DRAW);
  const back = S.area === 'back', ot = outside(), amb = [...(ot ? [1.02, .9, .78] : [.6, .62, .8]), back ? 1 : Math.min(1, pull * 1.6)]; bank += (((G.lean && (G.lean.warn > 14 ? -.25 : 1) * G.lean.d) || 0) - bank) * .07; 
  const R = rich() && !G.slide, sk = ot ? airTint() : set.sky.map((c, i) => c * 1.2 + [.07, .1, .15][i]), wt = R ? wetness() * Math.max(0, 1 - pull * 8) : 0, sf = surface(), mirror = R && !back && pull < .1 && (wt || sf); let vp = cam.vp, clip = -999;
  const L = u => { g.uniformMatrix4fv(u.VP, false, vp); if (u.clip) g.uniform1f(u.clip, clip); if (u.rich) g.uniform1f(u.rich, R ? 1 : 0); if (u.lit) g.uniform1i(u.lit, 2); if (u.occ) g.uniform1i(u.occ, 1); if (u.amb) g.uniform4f(u.amb, ...amb); if (u.sw) g.uniform4f(u.sw, back ? 1 : 0, S.y * 128, frame / 60 * 1.7, bank); };
  const setRoom = (u, r, W, H) => { L(u); g.uniform1i(u.art, 0); g.uniform1i(u.fld, 4); g.uniform1i(u.tex, 6); g.uniform1i(u.mir, 9); g.uniform1f(u.T, frame / 60); g.uniform1f(u.lift, 0); g.uniform1f(u.rich, r); g.uniform1f(u.wet, r ? wt : 0); g.uniform1f(u.dry, r && ot && theme().style === 'sand' ? 1 : 0); g.uniform2f(u.res, W, H); g.uniform2f(u.wo, S.x * 160, S.y * 128); g.uniform3f(u.eye, ...cam.E); g.uniform3f(u.skyc, ...sk); };
  bind(9, null); if (mirror) {
    const M = new Float32Array([1, 0, 0, 0, 0, -1, 0, 0, 0, 0, 1, 0, 0, 2 * sf, 0, 1]); vp = mul4(cam.vp, M); clip = .9; g.bindFramebuffer(g.FRAMEBUFFER, LUX.mir.b); g.viewport(0, 0, 400, 360); g.clearColor(...sk, 1); g.enable(g.DEPTH_TEST); g.disable(g.BLEND); g.depthMask(true); g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT);
    g.useProgram(D.room.p); setRoom(D.room.u, 0, 400, 360); bind(6, D.now.t); g.uniform2f(D.room.u.off, 0, 0); g.uniform1f(D.room.u.cur, 1); g.uniform3f(D.room.u.dim, 60, .8, 0); drawRoom(D.now);
    bind(6, D.at); g.bindVertexArray(D.cv); g.useProgram(D.card.p); L(D.card.u); g.uniform1i(D.card.u.tex, 6); g.uniform3f(D.card.u.dim, 60, 1, 0); g.uniform1f(D.card.u.ghost, 0); g.drawArrays(g.TRIANGLES, 0, main); vp = cam.vp; clip = -999; bind(9, LUX.mir.t);
  }
  bind(7, null); g.bindFramebuffer(g.FRAMEBUFFER, D.fb); g.viewport(0, 0, W, H); g.clearColor(...(back ? [.36, .3, .25] : set.sky), 1); g.enable(g.DEPTH_TEST); g.depthMask(true); g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT);
  g.useProgram(D.room.p); const u = D.room.u; setRoom(u, R ? 1 : 0, W, H); if (back) flatfish(bind, u, L);
  const near = [[0, 0]]; for (const [a, b] of [[0, -1], [1, 0], [-1, 0], [0, 1], [-1, -1], [1, -1], [1, 1], [-1, 1]]) near.push([a, b]);
  if (pull > .02) { near.length = 1; for (const k in MAPS[S.area]) { const [a, b] = k.split(',').map(Number); if (a !== S.x || b !== S.y) near.push([a - S.x, b - S.y]); } near.sort((a, b) => hyp(...a) - hyp(...b)); }
  let budget = frame % 2; for (const [a, b] of near) { const K = (S.x + a) + ',' + (S.y + b); if (!MAPS[S.area][K] || !known(S.x + a, S.y + b)) continue; const cur = !a && !b, k = S.area + K; if (!cur && !D.rooms.has(k) && budget-- <= 0) continue; const r = cur ? D.now : roomOf(S.area, S.x + a, S.y + b), seen = back || S.seen[S.area + K]; bind(6, r.t); g.uniform2f(u.off, a * 160, b * 128); g.uniform1f(u.cur, cur ? 1 : 0); g.uniform3f(u.dim, (seen ? 60 : 22) + 400 * (cam.slk || 0), seen ? .8 : .5, 0); drawRoom(r); }
  bind(6, D.at); g.bindVertexArray(D.cv); g.useProgram(D.card.p); L(D.card.u); g.uniform1i(D.card.u.tex, 6); g.uniform3f(D.card.u.dim, 60, 1, 0); g.enable(g.BLEND); g.blendFunc(g.SRC_ALPHA, g.ONE_MINUS_SRC_ALPHA); g.depthMask(false); g.depthFunc(g.GREATER); g.uniform1f(D.card.u.ghost, 1); g.drawArrays(g.TRIANGLES, 0, main); g.depthFunc(g.LESS); g.disable(g.BLEND); g.depthMask(true); g.uniform1f(D.card.u.ghost, 0); g.drawArrays(g.TRIANGLES, 0, live); g.enable(g.BLEND); g.depthMask(false);
  if (soul.bits.length) { const q = new Float32Array(soul.bits.length * 6); soul.bits.forEach((b, i) => q.set([b.x + .5, Math.max(.4, b.z), b.y, (b.c & 255) / 255, (b.c >> 8 & 255) / 255, (b.c >> 16 & 255) / 255], i * 6)); g.depthMask(true); g.disable(g.BLEND); g.bindVertexArray(D.bv); g.bindBuffer(g.ARRAY_BUFFER, D.bb); g.bufferData(g.ARRAY_BUFFER, q, g.DYNAMIC_DRAW); g.useProgram(D.bit.p); L(D.bit.u); g.uniform3f(D.bit.u.dim, 60, 1, 0); g.uniform1f(D.bit.u.px, H * .5 / Math.tan(.21) * 1.15); g.drawArrays(g.POINTS, 0, soul.bits.length); g.enable(g.BLEND); g.depthMask(false); }
  bind(6, D.airt); g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, D.air); g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA); g.bindVertexArray(D.cv); g.useProgram(D.airp.p); g.uniformMatrix4fv(D.airp.u.VP, false, cam.vp); g.uniform1i(D.airp.u.tex, 6); g.drawArrays(g.TRIANGLES, live, 6);
  g.disable(g.BLEND); g.disable(g.DEPTH_TEST); g.depthMask(true); g.bindVertexArray(null); g.bindFramebuffer(g.READ_FRAMEBUFFER, D.fb); g.bindFramebuffer(g.DRAW_FRAMEBUFFER, D.fb2); g.blitFramebuffer(0, 0, W, H, 0, 0, W, H, g.COLOR_BUFFER_BIT, g.NEAREST); g.bindFramebuffer(g.FRAMEBUFFER, null); g.bindBuffer(g.ARRAY_BUFFER, GL.quad); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0);
}
