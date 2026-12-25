// Techniques learned from: Yaazarai/GMShaders-Radiance-Cascades (Unlicense), evanw/webgl-water (MIT),
// Ameobea/three-good-godrays (zlib-style), KodyJKing/hello-threejs. Rewritten for this game; credits in README.
const F_SCENE = `precision highp float;varying vec2 v;uniform sampler2D art,occ,lit;uniform vec4 L[12];uniform vec3 C[12];
void main(){vec2 p=floor(v*vec2(160.,128.))+.5;float s=step(.4,texture2D(occ,p/vec2(160.,128.)).r);vec3 e=vec3(0.);
if(s>.5){vec3 a=texture2D(art,vec2(p.x/160.,(p.y+16.)/144.)).rgb;float y=dot(a,vec3(.35,.5,.15));a=max(vec3(0.),mix(vec3(y),a,1.7));e=a*texture2D(lit,vec2(p.x/160.,1.-(p.y+16.)/144.)).rgb*2.5*.62;}
for(int i=0;i<12;i++){if(L[i].z<1.||L[i].w<0.)continue;if(length(L[i].xy-vec2(0.,16.)-p)<3.2){s=1.;e=max(e,C[i]*L[i].z*.07);}}gl_FragColor=vec4(e,s);}`;
const F_CASC = `precision highp float;uniform sampler2D scn,up;uniform float n,t0,len,top;
void main(){vec2 Z=vec2(160.,128.),px=floor(gl_FragCoord.xy),tile=Z/n,t=floor(px/tile),pr=px-t*tile,o=(pr+.5)*n;float k=t.x+t.y*n,a=(k+.5)/(n*n)*6.2831853,st=len<3.?1.:len<9.?1.:len<40.?2.:4.;vec2 d=vec2(cos(a),sin(a));
float in_=texture2D(scn,o/Z).a;for(int i=0;i<34;i++){float r=t0+(float(i)+.5)*st;if(r>t0+len)break;vec2 q=o+d*r;if(q.x<0.||q.y<0.||q.x>160.||q.y>128.){gl_FragColor=vec4(0.,0.,0.,1.);return;}vec4 s=texture2D(scn,q/Z);if(s.a<.5)in_=0.;else if(in_<.5){gl_FragColor=vec4(s.rgb,1.);return;}}
if(top>.5){gl_FragColor=vec4(0.,0.,0.,1.);return;}
float m=n*2.;vec2 T2=Z/m,b=clamp(o/m,vec2(.5),T2-.5);vec3 c=vec3(0.);for(int j=0;j<4;j++){float q=k*4.+float(j);c+=texture2D(up,(vec2(mod(q,m),floor(q/m))*T2+b)/Z).rgb;}gl_FragColor=vec4(c*.25,1.);}`;
const F_GATHER = `precision highp float;varying vec2 v;uniform sampler2D up;void main(){vec2 b=clamp(v*.5,vec2(.004),vec2(.496));gl_FragColor=vec4((texture2D(up,b).rgb+texture2D(up,b+vec2(.5,0.)).rgb+texture2D(up,b+vec2(0.,.5)).rgb+texture2D(up,b+vec2(.5)).rgb)*.25,1.);}`;
const F_FOG = `precision highp float;varying vec2 v;uniform sampler2D lit,occ;uniform mat3 inv;uniform vec3 eye,base;uniform float T,amt;uniform vec4 beam;
float N(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}float V(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(N(i),N(i+vec2(1.,0.)),f.x),mix(N(i+vec2(0.,1.)),N(i+1.),f.x),f.y);}
void main(){vec3 f=inv*vec3(v*2.-1.,1.);vec2 P=f.xy/f.z;vec3 s=vec3(0.);float j=N(gl_FragCoord.xy);
for(int i=0;i<16;i++){float h=(float(i)+j)*2.7;vec2 q=P+(eye.xz-P)*(h/eye.y);if(beam.w>0.){vec2 z=q-beam.xy-vec2(h*.42,-h*.2);float r=length(z)/beam.z;s+=vec3(.62,.78,1.)*beam.w*smoothstep(1.,.55,r)*(.55+.45*sin(z.x*1.1+z.y*.4+sin(T*.3)*2.))*(.6+.8*V(q*.09+vec2(T*.2,-h*.08)));}vec2 e=smoothstep(vec2(-6.),vec2(8.),q)*smoothstep(vec2(166.,134.),vec2(152.,120.),q);float w=e.x*e.y;if(w<.01)continue;vec2 c=clamp(q,vec2(1.),vec2(159.,127.));if(h<12.&&texture2D(occ,c/vec2(160.,128.)).r>.75)continue;
vec3 l=texture2D(lit,vec2(c.x/160.,1.-(c.y+16.)/144.)).rgb*2.5;s+=max(l-base,vec3(0.))*w*exp(-h/17.)*(.45+1.1*V(q*.045+vec2(T*.13,h*.06-T*.05)));}
gl_FragColor=vec4(min(s/16.*amt,vec3(1.)),1.);}`;
let LUX = null, lux = true;
const rich = () => !!(LUX && lux && !titleOn);
function glowInit() {
  const g = GL.g; if (!g.texImage3D || !(g.getExtension('EXT_color_buffer_float') || g.getExtension('EXT_color_buffer_half_float'))) return;
  const prog = f => { const p = g.createProgram(); for (const [t, s] of [[g.VERTEX_SHADER, LFB], [g.FRAGMENT_SHADER, f]]) { const o = g.createShader(t); g.shaderSource(o, s); g.compileShader(o); if (!g.getShaderParameter(o, g.COMPILE_STATUS)) throw Error(g.getShaderInfoLog(o)); g.attachShader(p, o); } g.bindAttribLocation(p, 0, 'q'); g.linkProgram(p); const u = {}; for (let i = 0; i < g.getProgramParameter(p, g.ACTIVE_UNIFORMS); i++) { const n = g.getActiveUniform(p, i).name; u[n.replace('[0]', '')] = g.getUniformLocation(p, n); } return { p, u }; };
  const target = (w, h, f, half) => { const t = tex3(g, f), b = g.createFramebuffer(); g.texImage2D(g.TEXTURE_2D, 0, half ? g.RGBA16F : g.RGBA, w, h, 0, g.RGBA, half ? g.HALF_FLOAT : g.UNSIGNED_BYTE, null); g.bindFramebuffer(g.FRAMEBUFFER, b); g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, t, 0); if (g.checkFramebufferStatus(g.FRAMEBUFFER) !== g.FRAMEBUFFER_COMPLETE) throw Error('no half float'); return { t, b, w, h }; };
  try {
    g.activeTexture(g.TEXTURE8);
    const o = { scene: prog(F_SCENE), casc: prog(F_CASC), gather: prog(F_GATHER), fogp: prog(F_FOG), sc: target(160, 128, g.NEAREST, 1), c: [target(160, 128, g.LINEAR, 1), target(160, 128, g.LINEAR, 1)], gi: target(80, 64, g.LINEAR, 1), fog: target(160, 144, g.LINEAR), mir: target(400, 360, g.LINEAR) };
    const d = g.createRenderbuffer(); g.bindRenderbuffer(g.RENDERBUFFER, d); g.renderbufferStorage(g.RENDERBUFFER, g.DEPTH_COMPONENT16, 400, 360); g.bindFramebuffer(g.FRAMEBUFFER, o.mir.b); g.framebufferRenderbuffer(g.FRAMEBUFFER, g.DEPTH_ATTACHMENT, g.RENDERBUFFER, d); LUX = o;
  } catch (e) { console.warn(e); LUX = null; }
}
function bounce(bind, run, pos, col) {
  const { g } = GL, X = LUX; bind(2, GL.lit.t); bind(8, null); bind(9, null);
  run(X.scene, X.sc, u => { g.uniform1i(u.art, 0); g.uniform1i(u.occ, 1); g.uniform1i(u.lit, 2); g.uniform4fv(u.L, pos); g.uniform3fv(u.C, col); });
  bind(8, X.sc.t); let up = null; for (let i = 3; i >= 0; i--) { const to = X.c[i & 1]; bind(9, up); run(X.casc, to, u => { g.uniform1i(u.scn, 8); g.uniform1i(u.up, 9); g.uniform1f(u.n, 2 << i); g.uniform1f(u.t0, (4 ** i - 1) / 3 * 2); g.uniform1f(u.len, 4 ** i * 2); g.uniform1f(u.top, i === 3 ? 1 : 0); }); up = to.t; }
  bind(9, up); run(X.gather, X.gi, u => g.uniform1i(u.up, 9)); bind(2, null); bind(9, null); bind(8, X.gi.t);
}
function mist(run, amb) { const { g } = GL; run(LUX.fogp, LUX.fog, u => { g.uniform1i(u.lit, 2); g.uniform1i(u.occ, 1); g.uniformMatrix3fv(u.inv, false, cam.inv); g.uniform3f(u.eye, ...cam.E); g.uniform3f(u.base, ...amb.map(c => c * 1.05 + .34)); g.uniform1f(u.T, frame / 60); const b = shaft(); g.uniform4f(u.beam, b ? b[0] : 0, b ? b[1] : 0, 15, b ? .36 : 0); g.uniform1f(u.amt, Math.max(0, 1 - pull * 3) * (S.area === 'back' ? .3 : outside() ? .42 : .7)); }); }
// The sea left forty years ago: high ground is dry, low ground only a little damp.
const WET = { shore: 1, night: 1, bed: 1 };
const wetness = () => outside() ? WET[S.area] || (S.area === 'flats' && S.y > 1 ? S.act > 2 ? .4 : .2 : 0) : G.g.some(c => 'Ww'.includes(c)) ? .8 : 0;
let shaftAt = null, shaftOf = '';
function shaft() {
  const k = key(); if (k === shaftOf) return shaftAt; shaftOf = k; shaftAt = null; if (outside() || G.g.some(c => 'fJl'.includes(c))) return null;
  const F = theme().f, free = G.g.map((c, i) => i).filter(i => i % 10 > 1 && i % 10 < 8 && i > 19 && i < 60 && G.g[i] === '.' && G.g[i + 1] === '.'); let h = 7; for (const c of k) h = (h * 31 + c.charCodeAt(0)) >>> 0; if (free.length > 3) { const i = free[h % free.length]; shaftAt = [i % 10 * 16 + 14, (i / 10 | 0) * 16 + 8]; } return shaftAt;
}
const airTint = () => { const h = new Date().getHours() + new Date().getMinutes() / 60, K = [[0, .16, .2, .46], [5, .26, .26, .52], [7, .8, .66, .8], [9, .5, .7, .84], [15, .44, .67, .84], [17.5, .78, .66, .82], [19.5, .56, .42, .74], [21, .3, .26, .56], [24, .16, .2, .46]]; let i = 0; while (h >= K[i + 1][0]) i++; const f = (h - K[i][0]) / (K[i + 1][0] - K[i][0]); return [1, 2, 3].map(j => K[i][j] + (K[i + 1][j] - K[i][j]) * f); };
const surface = () => G.g.includes('W') ? -3 : G.g.includes('w') ? -1.5 : 0;
function rims(d, H, KD) {
  for (let j = 0; j < 127; j++) for (let i = 1; i < 159; i++) { const q = j * 160 + i, h = H[q]; if (h < 3 || KD[q]) continue; const f = h - H[q + 160] > 3 ? 1.5 : h - H[q - 1] > 3 || h - H[q + 1] > 3 ? 1.28 : h - H[q - 160] > 3 ? 1.12 : H[q - 160] - h > 3 ? .7 : 1; if (f === 1) continue; const o = q * 4; for (let k = 0; k < 3; k++) d[o + k] = Math.min(255, d[o + k] * f + (f > 1 ? 10 * (f - 1) : 0)); }
}
