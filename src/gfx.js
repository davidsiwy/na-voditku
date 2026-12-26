// Renderer: faceted low poly look, sun shadows, coloured haze, soft lens blur and glow.
import * as T from 'three';
export const Q = { mobile: /iPhone|iPad|Android|Mobile/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Mac/.test(navigator.userAgent)) };
const qp = new URLSearchParams(location.search);
export function pickQuality(l) {
  const lvl = l ?? (qp.get('q') ? +qp.get('q') : Q.mobile ? 1 : 2);
  Object.assign(Q, [{ px: .60e6, grass: .35, sN: 1024, sF: 2048, msaa: 0, lod: 42, view: 420 }, { px: .86e6, grass: .5, sN: 1024, sF: 2048, msaa: 4, lod: 52, view: 560 }, { px: 2.2e6, grass: 1, sN: 2048, sF: 4096, msaa: 4, lod: 100, view: 900 }][lvl]); Q.level = lvl; return Q;
}
const C = (r, g, b) => new T.Color(r, g, b);
export const U = {
  uTime: { value: 0 }, uSun: { value: new T.Vector3(-.9, .3, .3).normalize() }, uSunC: { value: C(3, 2.2, 1.3) }, uSky: { value: C(.4, .5, .7) }, uGnd: { value: C(.3, .25, .15) }, uFogA: { value: C(.5, .62, .78) }, uFogB: { value: C(1.3, .95, .6) }, uFogD: { value: .0032 }, uFogH: { value: .5 },
  uZen: { value: C(.16, .30, .60) }, uShN: { value: null }, uShF: { value: null }, uMN: { value: new T.Matrix4() }, uMF: { value: new T.Matrix4() }, uShT: { value: new T.Vector2(1 / 2048, 1 / 4096) }, uCam: { value: new T.Vector3() }, uNight: { value: 0 }, uWind: { value: 1 },
  uLamp: { value: Array.from({ length: 6 }, () => new T.Vector4(0, -999, 0, 0)) }, uPush: { value: Array.from({ length: 6 }, () => new T.Vector4(0, -999, 0, 0)) }
};
export const withU = (u = {}) => Object.assign({}, U, u);
export const PARS = /* glsl */`
precision highp float; precision highp sampler2DShadow;
uniform float uTime,uFogD,uFogH,uNight; uniform vec3 uSun,uSunC,uSky,uGnd,uFogA,uFogB,uZen,uCam; uniform sampler2DShadow uShN,uShF; uniform mat4 uMN,uMF; uniform vec2 uShT; uniform vec4 uLamp[6];
float h11(float p){ p=fract(p*.1031); p*=p+33.33; p*=p+p; return fract(p); }
float h21(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float h31(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
float vn3(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z); }
float vn2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
float pcf(sampler2DShadow s, vec3 q, float t){ return (texture(s,q+vec3(-t,-t*.4,0.))+texture(s,q+vec3(t*.4,-t,0.))+texture(s,q+vec3(t,t*.4,0.))+texture(s,q+vec3(-t*.4,t,0.)))*.25; }
float shadowAt(vec3 w, vec3 n){ vec3 q=(uMF*vec4(w+n*.35,1.)).xyz; float f=1.; vec2 e=abs(q.xy-.5); if(max(e.x,e.y)<.498&&q.z<1.) f=pcf(uShF,q,uShT.y*1.1);
  q=(uMN*vec4(w+n*.03,1.)).xyz; e=abs(q.xy-.5); float m=max(e.x,e.y); if(m<.495){ float s=pcf(uShN,q,uShT.x*1.1); f=mix(s,f,smoothstep(.38,.49,m)); } return f; }
vec3 lampL(vec3 w, vec3 n){ vec3 c=vec3(0.); if(uNight<.01) return c; for(int i=0;i<6;i++){ vec3 d=uLamp[i].xyz-w; float r2=dot(d,d); c+=vec3(1.7,1.05,.5)*uLamp[i].w*(max(0.,dot(n,normalize(d)))*.75+.25)/(1.+r2*.16); } return c*uNight; }
vec3 light(vec3 w, vec3 n, float ao, float sh, float wrap){ float d=max(0.,(dot(n,uSun)+wrap)/(1.+wrap)); float up=n.y*.5+.5; vec3 v=normalize(uCam-w); vec3 a=mix(uGnd,uSky,smoothstep(.05,.95,up)); float rim=pow(1.-abs(dot(n,v)),3.); return uSunC*d*sh+a*ao+vec3(.34,.32,.31)*max(0.,dot(n,v))*ao*(1.-uNight*.55)+uSky*rim*.35*ao+uFogB*rim*max(0.,dot(-v,uSun))*.8*sh+lampL(w,n); }
vec3 fogC(vec3 v){ float s=max(dot(v,uSun),0.); return mix(uFogA,uFogB,pow(s,4.)*.50+pow(s,24.)*.40); }
vec4 outC(vec3 c, vec3 w){ vec3 v=w-uCam; float d=length(v); float f=1.-exp(-max(0.,d-14.)*uFogD); return vec4(mix(c,fogC(v/max(d,.001)),f*.96), 1./(1.+d*.05)); }
vec3 flatN(vec3 w){ vec3 n=normalize(cross(dFdx(w),dFdy(w))); return dot(n,uCam-w)<0.?-n:n; }
`;
// ---- one material for everything that is coloured per vertex; variants by defines ----
export function flatMat(o = {}) {
  const m = new T.ShaderMaterial({
    glslVersion: T.GLSL3, side: T.DoubleSide, uniforms: withU({ uBlush: { value: 0 }, uFlash: { value: new T.Vector4(1, 1, 1, 0) }, uWet: { value: 0 }, uFade: { value: 1 }, uFill: { value: 0 }, uKrev: { value: 0 }, ...(o.uniforms || {}) }), defines: o.defines || {},
    vertexShader: `#include <common>
#include <skinning_pars_vertex>
in vec4 aC; in vec4 aM; out vec3 vC; out vec4 vM; out vec3 vW; out vec3 vP; uniform float uTime; uniform vec3 uCam; ${o.vp || ''}
void main(){ vC=aC.rgb; vM=vec4(aM.xyz,aC.a); vec3 transformed=position; vP=position; mat4 M=modelMatrix;
#ifdef USE_INSTANCING
 M=modelMatrix*instanceMatrix; vP+=instanceMatrix[3].xyz;
#endif
#ifdef USE_SKINNING
#include <skinbase_vertex>
#include <skinning_vertex>
#endif
 ${o.v || ''} vec4 w=M*vec4(transformed,1.); ${o.vw || ''} vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: PARS + `in vec3 vC; in vec4 vM; in vec3 vW; in vec3 vP; out vec4 oC; uniform float uBlush,uWet,uFade,uFill,uKrev; uniform vec4 uFlash; ${o.fp || ''}
void main(){ if(uFade<.99&&h21(floor(gl_FragCoord.xy))>uFade) discard; vec3 n=flatN(vW); vec3 c=vC; ${o.f || ''} float g=vn3(vP*${o.ns || '26.'})*.6+vn3(vP*${o.ns || '26.'}*2.7)*.4; c*=.90+.20*g; c=mix(c,vec3(.62,.045,.03),vM.z*uBlush); if(uKrev>0.){ float kb=vn3(vP*6.5)*.7+vn3(vP*21.)*.3, kt=.92-uKrev*.62; c=mix(c,vec3(.30,.012,.010),smoothstep(kt,kt+.05,kb)*.94); }
 float sh=shadowAt(vW,n); vec3 L=light(vW,n,vM.w,sh,${o.wrap || '.12'}); vec3 r=c*L; vec3 v=normalize(uCam-vW),hv=normalize(v+uSun); r+=vM.x*(pow(max(0.,dot(n,hv)),46.)*uSunC*sh*1.2+pow(max(0.,dot(reflect(-v,n),normalize(vec3(.3,1.,.2)))),12.)*uSky*.6); r+=c*vM.y*3.2; if(uFill>0.){ float nv=max(0.,dot(n,v)); r+=uFill*(1.-uNight*.6)*(c*vec3(.42,.44,.50)*nv+vec3(.030,.036,.052)*(pow(1.-nv,2.)+.35*max(0.,n.y))); } r=mix(r,uFlash.rgb,uFlash.a); ${o.fe || ''} oC=outC(r,vW); }`
  }); return m;
}
export function depthMat(vp = '', v = '', defines = {}, extra = {}) {
  return new T.ShaderMaterial({ glslVersion: T.GLSL3, side: T.DoubleSide, defines, uniforms: withU(extra), polygonOffset: true, polygonOffsetFactor: 1.5, polygonOffsetUnits: 3, colorWrite: false, vertexShader: `#include <common>
in vec4 aC; in vec4 aM; uniform float uTime; uniform vec3 uCam; ${vp}
void main(){ vec3 transformed=position; mat4 M=modelMatrix;
#ifdef USE_INSTANCING
 M=modelMatrix*instanceMatrix;
#endif
 ${v} vec4 w=M*vec4(transformed,1.); gl_Position=projectionMatrix*viewMatrix*w; }`, fragmentShader: 'precision mediump float; out vec4 o; void main(){ o=vec4(1.); }' });
}
export const TIMES = {
  zlata: { az: 196, el: 24, sun: [3.3, 2.25, 1.25], sky: [.40, .54, .86], gnd: [.34, .27, .16], fa: [.33, .53, .80], fb: [1.30, .86, .46], zen: [.07, .22, .60], fog: .0019, night: 0, ex: .86 },
  den: { az: 205, el: 47, sun: [3.0, 2.75, 2.3], sky: [.50, .66, .92], gnd: [.32, .32, .20], fa: [.56, .72, .90], fb: [.95, .95, .88], zen: [.13, .36, .78], fog: .0014, night: 0, ex: .80 },
  noc: { az: 230, el: 32, sun: [.30, .42, .78], sky: [.10, .15, .32], gnd: [.05, .05, .08], fa: [.07, .11, .24], fb: [.22, .26, .44], zen: [.02, .035, .10], fog: .0030, night: 1, ex: 1.5 }
};
export class Gfx {
  constructor(canvas) {
    const r = this.r = new T.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false, depth: false, alpha: true, premultipliedAlpha: true });
    r.outputColorSpace = T.LinearSRGBColorSpace; r.toneMapping = T.NoToneMapping; r.autoClear = false; r.info.autoReset = false; r.shadowMap.enabled = false;
    this.scene = new T.Scene(); this.cam = new T.PerspectiveCamera(55, 1, .1, 4000);
    const mkS = s => { const t = new T.WebGLRenderTarget(s, s, { minFilter: T.NearestFilter, magFilter: T.NearestFilter }); t.depthTexture = new T.DepthTexture(s, s, T.UnsignedIntType); t.depthTexture.compareFunction = T.LessEqualCompare; t.depthTexture.minFilter = t.depthTexture.magFilter = T.LinearFilter; return t; };
    this.rtN = mkS(Q.sN); this.rtF = mkS(Math.min(Q.sF, r.capabilities.maxTextureSize)); U.uShN.value = this.rtN.depthTexture; U.uShF.value = this.rtF.depthTexture; U.uShT.value.set(1 / Q.sN, 1 / this.rtF.width);
    this.camN = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.camF = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.depthMat = new T.MeshBasicMaterial({ colorWrite: false, side: T.DoubleSide, polygonOffset: true, polygonOffsetFactor: 1.5, polygonOffsetUnits: 3 });
    this.fsCam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.fsq = new T.Mesh(new T.BufferGeometry().setAttribute('position', new T.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3)), null); this.fsq.frustumCulled = false; this.fss = new T.Scene(); this.fss.add(this.fsq);
    const V = 'out vec2 vUv; void main(){ vUv=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }', H = 'precision highp float; in vec2 vUv; out vec4 o;';
    const P = (f, u) => new T.ShaderMaterial({ glslVersion: T.GLSL3, vertexShader: V, fragmentShader: H + f, uniforms: u, depthTest: false, depthWrite: false }); const v = x => ({ value: x }), t = () => v(null), V2 = () => v(new T.Vector2());
    const COC = `uniform vec4 dof; float coc(float a){ float d=(1./max(a,1e-4)-1.)/.05; return clamp((d-dof.x)/dof.y,0.,1.)*dof.z; }`; this.dof = v(new T.Vector4(26, 150, .8, 0));
    this.mDown = P(COC + `uniform sampler2D t; uniform vec2 px; void main(){ vec4 s=vec4(0.); for(int i=0;i<4;i++){ vec4 a=texture(t,vUv+px*vec2(i%2==0?-1.:1.,i<2?-1.:1.)); float w=coc(a.a)+.004; s+=vec4(min(a.rgb,vec3(9.))*w,w); } o=s*.25; }`, { t: t(), px: V2(), dof: this.dof });
    this.mBright = P(`uniform sampler2D t; uniform vec2 px; void main(){ vec4 s=vec4(0.); for(int i=0;i<4;i++) s+=texture(t,vUv+px*vec2(i%2==0?-1.:1.,i<2?-1.:1.))*.25; vec3 k=min(s.rgb,vec3(10.)); float l=max(k.r,max(k.g,k.b)); o=vec4(k*smoothstep(1.0,2.6,l),1.-smoothstep(.004,.03,s.a)); }`, { t: t(), px: V2() });
    this.mBlur = P(`uniform sampler2D t; uniform vec2 d; void main(){ vec4 c=texture(t,vUv)*.227; c+=(texture(t,vUv+d*1.385)+texture(t,vUv-d*1.385))*.316; c+=(texture(t,vUv+d*3.231)+texture(t,vUv-d*3.231))*.0703; o=c; }`, { t: t(), d: V2() });
    this.mRays = P(`uniform sampler2D t; uniform vec2 s; uniform float k; void main(){ vec2 d=(s-vUv)/14.; vec2 p=vUv+d*fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453); float a=0.,w=1.; for(int i=0;i<13;i++){ a+=texture(t,p).a*w; w*=.93; p+=d; } vec2 q=(vUv-s)*vec2(1.6,1.); o=vec4(vec3(a/9.*k*exp(-dot(q,q)*2.4)),1.); }`, { t: t(), s: V2(), k: v(1) });
    this.mFinal = P(COC + `uniform sampler2D t,b1,b2,ry,f1,f2; uniform vec2 px,asp; uniform float tm,ex,drunk,trip,vig,fade,sat,snf; uniform vec3 rc;
      vec3 tone(vec3 x){ x=max(vec3(0.),x); return clamp((x*(2.43*x+.05))/(x*(2.36*x+.62)+.14),0.,1.); }
      vec4 S(vec2 u){ return texture(t,u); }
      void main(){ vec2 u=vUv; float n=fract(sin(dot(gl_FragCoord.xy+tm*61.,vec2(12.9898,78.233)))*43758.5453);
        if(drunk>.01||trip>.01){ float w=drunk*.011+trip*.018; u+=vec2(sin(u.y*7.+tm*1.7),cos(u.x*6.+tm*1.3))*w; u=.5+(u-.5)*(1.-.06*trip*sin(tm*2.)-.02*drunk); }
        vec4 a=S(u); vec3 c=a.rgb; float k=coc(a.a); vec4 q1=texture(f1,u),q2=texture(f2,u); c=mix(c,q1.rgb/max(q1.a,1e-4),smoothstep(.0,.45,k)); c=mix(c,q2.rgb/max(q2.a,1e-4),smoothstep(.4,1.,k));
        if(drunk>.05){ vec2 o2=vec2(sin(tm*.9),cos(tm*.7)*.5)*.024*drunk; c=mix(c,S(u+o2).rgb,.42*min(1.,drunk*1.4)); }
        c+=texture(b1,u).rgb*.16+texture(b2,u).rgb*.24; c+=texture(ry,u).r*rc;
        if(trip>.01){ float g=tm*.8+u.x*2.5; vec3 h=.5+.5*cos(g+vec3(0.,2.1,4.2)); c=mix(c,c*(.5+h*1.2),trip*.9); }
        float hot=smoothstep(1.1,2.2,max(c.r,max(c.g,c.b)))*step(.25,1.-min(c.r,min(c.g,c.b))/(max(c.r,max(c.g,c.b))+.001)); c=tone(c*ex); float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,sat); c=mix(c,vec3(l)*mix(vec3(.78,.86,1.12),vec3(1.1,1.04,.80),smoothstep(.25,.75,l)),snf*(1.-hot)*.92); c+=vec3(-.012,.0,.022)*(1.-l)*(1.-l); c*=vec3(1.02,1.,.97); c=pow(clamp(c,0.,1.),vec3(1./2.2)); vec2 q=(vUv-.5)*asp; c*=1.-dot(q,q)*vig; c+=(n-.5)*.014; o=vec4(c*fade,1.); }`,
      { t: t(), b1: t(), b2: t(), ry: t(), f1: t(), f2: t(), px: V2(), tm: v(0), ex: v(1), drunk: v(0), trip: v(0), vig: v(.62), fade: v(1), sat: v(1.05), snf: v(0), rc: v(new T.Color(1, .8, .5)), asp: v(new T.Vector2(1, 1)), dof: this.dof });
    this.sun2 = new T.Vector3(); this.scaleK = 1; this.resize();
  }
  time(n) { const p = TIMES[n], a = p.az * Math.PI / 180, e = p.el * Math.PI / 180; U.uSun.value.set(Math.sin(a) * Math.cos(e), Math.sin(e), -Math.cos(a) * Math.cos(e)); U.uSunC.value.setRGB(...p.sun); U.uSky.value.setRGB(...p.sky); U.uGnd.value.setRGB(...p.gnd); U.uFogA.value.setRGB(...p.fa); U.uFogB.value.setRGB(...p.fb); U.uZen.value.setRGB(...p.zen); U.uFogD.value = p.fog; U.uNight.value = p.night; this.mFinal.uniforms.ex.value = p.ex; this.tod = n; }
  pass(mat, rt) { this.fsq.material = mat; this.r.setRenderTarget(rt); this.r.render(this.fss, this.fsCam); }
  resize() {
    const w = innerWidth, h = innerHeight, dpr = Math.min(devicePixelRatio || 1, this.eco > 1 ? 1.6 : Q.mobile ? 2 : 2.5), cw = Math.round(w * dpr), ch = Math.round(h * dpr); const key = cw + 'x' + ch + 'x' + this.scaleK.toFixed(3) + (this.eco || 0); if (key === this.rkey) return; this.rkey = key; if (this.r.domElement.width !== cw || this.r.domElement.height !== ch) { this.r.setPixelRatio(1); this.r.setSize(cw, ch, false); }
    const s = Math.min(1, Math.sqrt(Q.px * this.scaleK / (cw * ch))), W = Math.max(320, Math.round(cw * s)), H = Math.max(200, Math.round(ch * s)); const o = { type: T.HalfFloatType, format: T.RGBAFormat, minFilter: T.LinearFilter, magFilter: T.LinearFilter, depthBuffer: false, generateMipmaps: false };
    ['rt', 'q1', 'q2', 'e1', 'e2', 'ry', 'f1', 'ft', 'f2', 'g2'].forEach(k => this[k] && this[k].dispose()); this.rt = new T.WebGLRenderTarget(W, H, { ...o, depthBuffer: true, samples: Q.msaa }); const q = k => new T.WebGLRenderTarget(Math.max(8, W / k | 0), Math.max(8, H / k | 0), o); this.q1 = q(4); this.q2 = q(4); this.e1 = q(10); this.e2 = q(10); this.ry = q(6); this.f1 = q(3); this.ft = q(3); this.f2 = q(7); this.g2 = q(7);
    this.cam.aspect = w / h; this.baseFov = w > h ? 52 : 66; this.cam.fov = this.baseFov; this.cam.updateProjectionMatrix(); this.W = W; this.H = H; this.mFinal.uniforms.asp.value.set(Math.min(1, w / h) * 1.1, Math.min(1, h / w) * 1.1);
  }
  aim(cam, c, ex, ey, depth, rt) {
    const d = U.uSun.value; cam.left = -ex; cam.right = ex; cam.top = ey; cam.bottom = -ey; cam.near = 0; cam.far = depth * 2; cam.up.set(0, 1, 0); cam.position.copy(c).addScaledVector(d, depth); cam.lookAt(c); cam.updateMatrixWorld(true);
    const tx = 2 * ex / rt.width, ty = 2 * ey / rt.width, k = new T.Vector3(1, 0, 0).applyQuaternion(cam.quaternion), k2 = new T.Vector3(0, 1, 0).applyQuaternion(cam.quaternion), o = new T.Vector3().applyMatrix4(cam.matrixWorldInverse);
    cam.position.addScaledVector(k, ((o.x % tx) + tx) % tx).addScaledVector(k2, ((o.y % ty) + ty) % ty); cam.updateMatrixWorld(true); cam.matrixWorldInverse.copy(cam.matrixWorld).invert(); cam.updateProjectionMatrix();
  }
  shadow(cam, rt, u, la, lb) { // la: plain depth, lb: own depth material
    const r = this.r; r.setRenderTarget(rt); r.clear(true, true, false); this.scene.overrideMaterial = this.depthMat; cam.layers.set(la); r.render(this.scene, cam); this.scene.overrideMaterial = null; cam.layers.set(lb); r.render(this.scene, cam); u.value.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(cam.projectionMatrix).multiply(cam.matrixWorldInverse);
  }
  thumb(m, n = 160) { // small picture of a model with a transparent background
    const r = this.r, sc = new T.Scene(), c = new T.PerspectiveCamera(26, 1, .05, 50), b = new T.Box3().setFromObject(m), s = b.getSize(new T.Vector3()), o = b.getCenter(new T.Vector3()), R = Math.max(s.x, s.y, s.z) * .5 * 1.25; sc.add(m); const d = R / Math.sin(13 * Math.PI / 180) * .92; c.position.set(o.x + d * .52, o.y + d * .42, o.z + d * .76); c.lookAt(o); c.updateMatrixWorld(); const cp = U.uCam.value.clone(), f = U.uFogD.value, su = U.uSun.value.clone(), nt = U.uNight.value, sc0 = U.uSunC.value.clone(), sk = U.uSky.value.clone(); U.uCam.value.copy(c.position); U.uFogD.value = 0; U.uNight.value = 0; U.uSun.value.set(.55, .75, .5).normalize(); U.uSunC.value.setRGB(2.6, 2.4, 2.1); U.uSky.value.setRGB(.6, .66, .8); const mf = U.uMF.value.clone(), mn = U.uMN.value.clone(); U.uMF.value.makeTranslation(9, 9, 9); U.uMN.value.makeTranslation(9, 9, 9);
    this.rtT ||= new T.WebGLRenderTarget(n, n, { type: T.HalfFloatType, samples: 4 }); this.mTh ||= new T.ShaderMaterial({ glslVersion: T.GLSL3, vertexShader: 'out vec2 vUv; void main(){ vUv=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }', fragmentShader: 'precision highp float; in vec2 vUv; out vec4 o; uniform sampler2D t; void main(){ vec4 a=texture(t,vUv); float k=clamp(a.a*1.6,0.,1.); vec3 c=a.rgb/max(k,.001); c=clamp((c*(2.43*c+.05))/(c*(2.36*c+.62)+.14),0.,1.); o=vec4(pow(c,vec3(1./2.2))*k,k); }', uniforms: { t: { value: null } }, depthTest: false, depthWrite: false, blending: T.NoBlending });
    m.layers.enable(0); r.setRenderTarget(this.rtT); r.setClearColor(0, 0); r.clear(true, true, false); r.render(sc, c); const w = r.domElement.width, h = r.domElement.height; this.mTh.uniforms.t.value = this.rtT.texture; r.setRenderTarget(null); r.setViewport(0, 0, n, n); this.fsq.material = this.mTh; r.render(this.fss, this.fsCam); const cv = document.createElement('canvas'); cv.width = cv.height = n; cv.getContext('2d').drawImage(r.domElement, 0, h - n, n, n, 0, 0, n, n); r.setViewport(0, 0, w, h); U.uCam.value.copy(cp); U.uFogD.value = f; U.uSun.value.copy(su); U.uNight.value = nt; U.uSunC.value.copy(sc0); U.uSky.value.copy(sk); U.uMF.value.copy(mf); U.uMN.value.copy(mn); sc.remove(m); return cv.toDataURL('image/png'); }
  farShadow(c, ex, ey) { this.aim(this.camF, c, ex, ey, 900, this.rtF); this.shadow(this.camF, this.rtF, U.uMF, 4, 5); }
  frame(target, dt, fx) {
    const r = this.r; r.info.reset(); U.uTime.value += dt; this.cam.updateMatrixWorld(); U.uCam.value.setFromMatrixPosition(this.cam.matrixWorld); const f = new T.Vector3(0, 0, -1).applyQuaternion(this.cam.quaternion); f.y = 0; f.normalize(); const E = fx.shExt || 19;
    // phones draw the shadows of people every second frame, nobody can tell
    const eco = this.eco ?? (this.eco = Q.mobile ? 1 : 0); this.fn = (this.fn || 0) + 1; if (!eco || this.fn % (eco > 1 ? 3 : 2) === 0 || this.fn < 4) { this.aim(this.camN, target.clone().addScaledVector(f, E * .42), E, E, 70, this.rtN); this.shadow(this.camN, this.rtN, U.uMN, 2, 3); }
    r.setRenderTarget(this.rt); r.setClearColor(0, 0); r.clear(true, true, false); this.cam.layers.set(0); r.render(this.scene, this.cam);
    const bl = (a, t, x, y) => { this.mBlur.uniforms.t.value = a.texture; this.mBlur.uniforms.d.value.set(x / a.width, y / a.height); this.pass(this.mBlur, t); };
    const dw = this.mDown.uniforms; dw.t.value = this.rt.texture; dw.px.value.set(.75 / this.W, .75 / this.H); if (eco < 2) { this.pass(this.mDown, this.f1); bl(this.f1, this.ft, 1, 0); bl(this.ft, this.f1, 0, 1); bl(this.f1, this.f2, 1.5, 0); bl(this.f2, this.g2, 0, 1.5); if (!eco) { bl(this.g2, this.f2, 1.9, 0); bl(this.f2, this.g2, 0, 1.9); } }
    const b = this.mBright.uniforms; b.t.value = this.rt.texture; b.px.value.set(1 / this.W, 1 / this.H); this.pass(this.mBright, this.q1);
    this.sun2.copy(U.uSun.value).multiplyScalar(1000).add(this.cam.position).project(this.cam); const vis = this.sun2.z < 1 && Math.abs(this.sun2.x) < 1.7 && Math.abs(this.sun2.y) < 1.8 && f.dot(U.uSun.value) > 0; const y = this.mRays.uniforms; y.t.value = this.q1.texture; y.s.value.set(this.sun2.x * .5 + .5, this.sun2.y * .5 + .5); y.k.value = vis ? .8 : 0; if (eco < 2 && (vis || !this.ryz)) { this.pass(this.mRays, this.ry); this.ryz = !vis; }
    if (eco < 2) { bl(this.q1, this.q2, 1, 0); bl(this.q2, this.q1, 0, 1); bl(this.q1, this.e1, 1.3, 0); bl(this.e1, this.e2, 0, 1.3); if (!eco) { bl(this.e2, this.e1, 2.4, 0); bl(this.e1, this.e2, 0, 2.4); } }
    const u = this.mFinal.uniforms; u.t.value = this.rt.texture; u.b1.value = this.q1.texture; u.b2.value = this.e2.texture; u.ry.value = this.ry.texture; u.f1.value = this.f1.texture; u.f2.value = this.g2.texture; u.tm.value = U.uTime.value % 100; u.drunk.value = fx.drunk || 0; u.trip.value = fx.trip || 0; u.snf.value = fx.snf || 0; u.fade.value = fx.fade ?? 1; u.rc.value.copy(U.uFogB.value).multiplyScalar(.24 * (1 - U.uNight.value * .7)); if (fx.dof) this.dof.value.set(...fx.dof, 0); if (eco > 1) this.dof.value.z = 0; this.pass(this.mFinal, null);
  }
}
