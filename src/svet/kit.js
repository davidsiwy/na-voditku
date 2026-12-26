// The part of the world that is the same on every island and stays on the graphics card for the whole game:
// materials (so nothing is compiled again while travelling), shapes of the trees, the grass, the sky and the clouds.
import * as T from 'three';
import { Q, PARS, withU, flatMat } from '../gfx.js';
import { Geo, lin, mixc, mulc, toGeo, rng } from '../lp.js';
const cl = (v, a, b) => Math.max(a, Math.min(b, v));
export const KINDS = 8, // kinds of trees
  CELL = 2; // metres between two corners of the terrain net

// height and colour of the ground in a shader. uBox: x0, y1, width, depth of the core; uOut: x0, y1, step of the coarse grid around it, uOutN: its last indexes
const GROUND = /* glsl */ `uniform highp sampler2D uH,uHo; uniform sampler2D uCol,uMask,uPaths; uniform vec4 uBox; uniform vec3 uOut; uniform vec2 uOutN;
float hAt(vec2 m){ vec2 g=vec2(m.x-uBox.x,uBox.y-m.y); if(g.x>=0.&&g.y>=0.&&g.x<=uBox.z&&g.y<=uBox.w){ ivec2 i=ivec2(min(floor(g),uBox.zw-1.)); vec2 f=g-vec2(i); return mix(mix(texelFetch(uH,i,0).r,texelFetch(uH,i+ivec2(1,0),0).r,f.x),mix(texelFetch(uH,i+ivec2(0,1),0).r,texelFetch(uH,i+ivec2(1,1),0).r,f.x),f.y); }
 g=vec2(m.x-uOut.x,uOut.y-m.y)/uOut.z; g=clamp(g,vec2(0.),uOutN-.001); ivec2 i=ivec2(floor(g)); vec2 f=g-vec2(i); return mix(mix(texelFetch(uHo,i,0).r,texelFetch(uHo,i+ivec2(1,0),0).r,f.x),mix(texelFetch(uHo,i+ivec2(0,1),0).r,texelFetch(uHo,i+ivec2(1,1),0).r,f.x),f.y); }
vec2 mUV(vec2 m){ return vec2((m.x-uBox.x)/uBox.z,(uBox.y-m.y)/uBox.w); } vec3 s2l(vec3 c){ return pow(c,vec3(2.2)); }
float hq1(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }`;

// textures and numbers of the current island; the objects stay, only .value changes
export const islandUniforms = () => ({
  uH: { value: null },
  uHo: { value: null },
  uCol: { value: null },
  uMask: { value: null },
  uPaths: { value: null },
  uBox: { value: new T.Vector4(0, 0, 2, 2) },
  uOut: { value: new T.Vector3(0, 0, 10) },
  uOutN: { value: new T.Vector2(1, 1) },
});

// ---------- ground: one 32 m patch, drawn many times in different sizes ----------
export function terrainKit(u) {
  const N = 16,
    C = 2,
    p = [],
    ix = [];
  for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) p.push(i, j, 0);
  const at = (i, j) => j * (N + 1) + i;
  for (let j = 0; j < N; j++)
    for (let i = 0; i < N; i++) {
      const a = at(i, j),
        b = at(i + 1, j),
        c = at(i + 1, j + 1),
        d = at(i, j + 1);
      if ((i + j) & 1) ix.push(a, b, c, c, d, a);
      else ix.push(b, c, d, d, a, b);
    }
  const ring = [];
  for (let i = 0; i < N; i++) ring.push([i, 0]);
  for (let j = 0; j < N; j++) ring.push([N, j]);
  for (let i = N; i > 0; i--) ring.push([i, N]);
  for (let j = N; j > 0; j--) ring.push([0, j]);
  const s0 = p.length / 3;
  ring.forEach(([i, j]) => p.push(i, j, 1));
  ring.forEach(([i, j], k) => {
    const l = (k + 1) % ring.length,
      a = at(i, j),
      b = at(...ring[l]);
    ix.push(a, b, s0 + l, a, s0 + l, s0 + k);
  });
  const g = new T.InstancedBufferGeometry();
  g.setAttribute('position', new T.BufferAttribute(new Float32Array(p), 3));
  g.setIndex(ix);
  const tiles = new T.InstancedBufferAttribute(new Float32Array(600 * 3), 3);
  tiles.setUsage(T.DynamicDrawUsage);
  g.setAttribute('iT', tiles);
  g.instanceCount = 0;
  const vs = `precision highp float; in vec3 iT; ${GROUND} flat out vec3 vC; flat out vec3 vK; out vec3 vW;
      void main(){ float st=${CELL}.*iT.z; vec2 gi=iT.xy+position.xy*iT.z; vec2 jt=vec2(hq1(gi+3.7),hq1(gi*1.7+9.1))-.5; vec2 lo=vec2(uBox.x,uBox.y-uBox.w); vec2 m=lo+gi*${CELL}.+jt*${CELL}.*.62*step(.5,gi.x)*step(.5,gi.y); m=clamp(m,lo,vec2(uBox.x+uBox.z,uBox.y)); float h=hAt(m); vec2 uv=mUV(m); vC=s2l(textureLod(uCol,uv,0.).rgb)*(.86+.28*hq1(gi+.5)); vK=textureLod(uMask,uv,0.).rgb; vW=vec3(m.x,h-position.z*(.3+st*.5),-m.y); gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`;
  const mat = new T.ShaderMaterial({
    glslVersion: T.GLSL3,
    side: T.DoubleSide,
    uniforms: withU(u),
    vertexShader: vs,
    fragmentShader:
      PARS +
      `uniform sampler2D uPaths; uniform vec4 uBox; flat in vec3 vC; flat in vec3 vK; in vec3 vW; out vec4 oC;
    void main(){ vec3 n=flatN(vW); if(n.y<0.) n=-n; vec2 m=vec2(vW.x,-vW.z); vec3 pt=texture(uPaths,vec2((m.x-uBox.x)/uBox.z,(uBox.y-m.y)/uBox.w)).rgb; float fc=dot(vC,vec3(3.1,2.7,5.3)); vec3 c=vC; float g=vn2(m*3.1)*.6+vn2(m*9.7)*.4; c*=.88+.24*g;
     float dm=smoothstep(.36,.46,pt.g+(vn2(m*1.9)-.5)*.22); vec3 dc=vec3(.62,.42,.235)*(.82+.36*fract(fc*7.3))*(.88+.24*g); c=mix(c,dc,dm); c=mix(c,c*.62,smoothstep(.10,.0,abs(pt.g-.38))*.35*(1.-dm));
     float d=(pt.r-.5)*6.; float a=smoothstep(-.05,.05,d+(vn2(m*2.3)-.5)*.12); vec3 ac=vec3(.235,.225,.245)*(.86+.30*fract(fc*5.1))*(.90+.2*g); ac=mix(ac,vec3(.36,.33,.31),smoothstep(.34,.0,d)*.55); c=mix(mix(c,c*.66,smoothstep(-.42,0.,d)*.8),ac,a);
     float sh=shadowAt(vW,n); oC=outC(c*light(vW,n,1.,sh,.0),vW); }`,
  });
  const m = new T.Mesh(g, mat);
  m.frustumCulled = false;
  return { mesh: m, geo: g, tiles };
}

// ---------- sky and clouds ----------
export function skyMesh() {
  const m = new T.Mesh(
    new T.PlaneGeometry(2, 2),
    new T.ShaderMaterial({
      glslVersion: T.GLSL3,
      depthWrite: false,
      uniforms: withU({ uI: { value: new T.Matrix4() } }),
      vertexShader: 'out vec3 vD; uniform mat4 uI; void main(){ vec4 p=uI*vec4(position.xy,1.,1.); vD=p.xyz/p.w; gl_Position=vec4(position.xy,.99999,1.); }',
      fragmentShader:
        PARS +
        `in vec3 vD; out vec4 o; void main(){ vec3 v=normalize(vD-uCam); vec3 h=fogC(v); float k=clamp(v.y,0.,1.); vec3 c=mix(h,uZen,pow(k,.52)); float s=max(dot(v,uSun),0.); c+=uSunC*(smoothstep(.99935,.9997,s)*7.+pow(s,260.)*.7)*(1.-uNight*.4);
    if(uNight>.35&&v.y>.02){ vec3 q=v*90.; vec3 i=floor(q); float r=h31(i); vec3 f=fract(q)-.5; c+=vec3(.9,.95,1.)*smoothstep(.35,.95,uNight)*step(.985,r)*smoothstep(.16,.0,length(f))*(.5+.5*sin(uTime*2.+r*90.)); } o=vec4(c,0.); }`,
    }),
  );
  m.frustumCulled = false;
  m.renderOrder = 50;
  return m;
}
export function cloudMesh() {
  const cg = new Geo(9, 0.03),
    R = rng(77);
  for (let i = 0; i < 13; i++) {
    const a = (i / 13) * 6.283 + R() * 0.3,
      d = 900 + R() * 900,
      y = 190 + R() * 260,
      s = 34 + R() * 52,
      n = 5 + Math.floor(R() * 4),
      px = -Math.sin(a),
      pz = Math.cos(a);
    for (let k = 0; k < n; k++) {
      const t = (k / (n - 1) - 0.5) * 2,
        q = s * (1 - Math.abs(t) * 0.55) * (0.75 + R() * 0.4);
      cg.ico([Math.sin(a) * d + pz * t * s * 2.2, y + q * 0.22, -Math.cos(a) * d - px * -t * s * 2.2], [q, q * 0.55, q], v => mulc([0.95, 0.95, 0.97], 0.8 + 0.2 * v[1]), undefined, {
        d: 1,
        wob: 0.12,
        s: k + i * 9,
      });
    }
  }
  const cm = flatMat({ ns: '.01', wrap: '.7', fe: 'oC=vec4(mix(r*.62+uSky*.35,fogC(normalize(vW-uCam)),.38),1./(1.+length(vW-uCam)*.05)); return;' });
  const m = new T.Mesh(cg.build(), cm);
  m.frustumCulled = false;
  m.position.y = 60;
  return m;
}
export const skylineMat = () =>
  flatMat({
    f: '',
    fe: `{ vec3 V=vW-uCam; float d=length(V); V/=d; vec3 b=vC*(uSunC*.42*max(0.,.55+.45*dot(-normalize(vec3(V.x,0.,V.z)),uSun))+uSky*.75); if(uNight>.05){ vec2 q=vec2(atan(vW.x,-vW.z)*900.,(vW.y)*.36); vec2 i=floor(q),f=fract(q); b+=vec3(1.6,.95,.4)*step(.80,h21(i))*step(.3,f.x)*step(f.x,.7)*step(.3,f.y)*step(f.y,.75)*.8*uNight*step(vM.w,1.5); } vec3 F=fogC(V); oC=vec4(mix(b,F,vM.y),1./(1.+d*.05)); return; }`,
  });

// ---------- trees ----------
export function treeShapes() {
  const leaf = [
      [0x5f9a34, 0x9cc04a],
      [0x4b8a3a, 0x86b548],
      [0x3f7d3e, 0x74a850],
      [0x56903a, 0x9ab84c],
      [0x7c9a3a, 0xb8bf4e],
      [0x23563f, 0x3f7d55],
      [0x5a9a3e, 0xa2c552],
      [0x4a8238, 0x86ab46],
    ].map(q => q.map(lin)),
    bark = lin(0x6a4c38),
    birch = lin(0xcfc8bc);
  const mk = (k, lo) =>
    toGeo(
      g => {
        const r = rng(100 + k * 7),
          L = leaf[k],
          lc = (n, y) => mixc(L[0], L[1], cl(n[1] * 0.42 + y * 0.62 + 0.1, 0, 1));
        const LM = [0, 0, 1];
        const bk = k === 6 ? birch : bark,
          blob = (c, q, d = 1) =>
            g.ico(c, q, n => lc(n, (c[1] - 0.3) / 0.7), undefined, { d: lo ? 0 : d, wob: 0.17, s: k * 3 + c[0] * 9 + c[1] * 5, m: LM, ao: v => cl(0.6 + 0.3 * v[1] + (c[1] - 0.35) * 0.5, 0.45, 1) });
        if (k === 5) {
          g.tube(
            [
              [0, -0.03, 0],
              [0, 0.3, 0],
              [0, 0.9, 0],
            ],
            [0.09, 0.07, 0.02],
            bk,
            [[0, 1]],
            { n: lo ? 3 : 5 },
          );
          const n = lo ? 3 : 5;
          for (let i = 0; i < n; i++) {
            const y0 = 0.1 + (i / n) * 0.7,
              y1 = y0 + (1.35 / n) * (0.95 - i * 0.05),
              rr = 1 - (i / n) * 0.82,
              m = lo ? 5 : 8;
            const P = [];
            for (let a = 0; a < m; a++) {
              const t = ((a + (i % 2) * 0.5) / m) * 6.283,
                j = rr * (0.86 + r() * 0.28);
              P.push([Math.sin(t) * j, y0 + (r() - 0.5) * 0.04, Math.cos(t) * j]);
            }
            for (let a = 0; a < m; a++) {
              g.tri(P[a], P[(a + 1) % m], [(r() - 0.5) * 0.05, Math.min(1, y1), (r() - 0.5) * 0.05], mixc(L[0], L[1], r() * 0.6 + (i / n) * 0.4), undefined, LM, [0.75, 0.75, 1]);
              g.tri(P[a], P[(a + 1) % m], [0, y0 + 0.05, 0], mulc(L[0], 0.55), undefined, LM, 0.5);
            }
          }
          return;
        }
        if (k === 7) {
          const n = lo ? 3 : 6;
          for (let i = 0; i < n; i++) {
            const a = i * 2.4,
              q = i ? 0.46 : 0;
            blob([Math.sin(a) * q, 0.42 + (i ? (r() - 0.5) * 0.18 : 0.14), Math.cos(a) * q], [0.58 - (i ? 0.12 : 0), 0.44, 0.58 - (i ? 0.12 : 0)]);
          }
          return;
        }
        const th = k === 6 ? 0.34 : 0.3,
          tr = k === 6 ? 0.055 : 0.062,
          bend = (r() - 0.5) * 0.16;
        g.tube(
          [
            [0, -0.03, 0],
            [bend * 0.3, th * 0.55, 0],
            [bend, th * 1.25, bend * 0.4],
            [bend * 0.8, 0.62, 0],
          ],
          [tr * 1.7, tr * 1.1, tr * 0.9, tr * 0.4],
          bk,
          [[0, 1]],
          { n: lo ? 3 : 6, wob: 0.1, cap0: false },
        );
        if (!lo)
          for (let i = 0; i < 3; i++) {
            const a = i * 2.1 + r();
            g.tube(
              [
                [bend * 0.7, th * (1 + i * 0.14), 0],
                [Math.sin(a) * 0.22 + bend, th * 1.45 + i * 0.06, Math.cos(a) * 0.22],
                [Math.sin(a) * 0.46, th * 1.9 + i * 0.07, Math.cos(a) * 0.46],
              ],
              [tr * 0.55, tr * 0.42, tr * 0.2],
              bk,
              [[0, 1]],
              { n: 4 },
            );
          }
        const sh = [[8, 0.6, 0.4], [7, 0.56, 0.44], [8, 0.52, 0.47], [7, 0.62, 0.36], [6, 0.6, 0.38], 0, [5, 0.56, 0.42]][k],
          n = lo ? 4 : sh[0];
        blob([bend, 0.7, 0], [sh[1] * 1.02, sh[2] * 0.72, sh[1] * 1.02]);
        for (let i = 0; i < n - 1; i++) {
          const t = i / (n - 1),
            a = i * 2.39996 + k,
            y = 0.5 + t * 0.36 + (r() - 0.5) * 0.05,
            q = (0.52 - Math.abs(t - 0.35) * 0.34) * (k === 4 ? 1.12 : 1),
            s = (0.46 - t * 0.1) * (0.85 + r() * 0.3) * (lo ? 1.18 : 1);
          blob([Math.sin(a) * q + bend, y, Math.cos(a) * q], [s, s * 0.62 * (sh[2] / 0.42), s]);
        }
        blob([bend + 0.05, 0.9, 0.04], [0.34, 0.13, 0.34]);
      },
      40 + k,
      0.075,
    );
  return Array.from({ length: KINDS }, (_, k) => ({ hi: mk(k, false), lo: mk(k, true) }));
}
export function treeMat() {
  const vp = 'in vec3 iTint; out vec3 vT; uniform float uWind;',
    v = 'vT=iTint;',
    vw =
      'float hh=w.y-M[3].y; float ph=M[3].x*.31+M[3].z*.17; w.xz+=vec2(sin(uTime*1.1+ph),cos(uTime*.9+ph*1.3))*hh*hh*.0011*uWind; w.xyz+=vec3(sin(uTime*2.3+w.z*1.7),cos(uTime*2.9+w.x*1.3),sin(uTime*2.1+w.y*1.9))*.035*aM.z*uWind;';
  return flatMat({
    ns: '1.4',
    vp,
    v,
    vw,
    wrap: '.30',
    fp: 'in vec3 vT;',
    f: 'c*=mix(vec3(1.),vT,vM.z); { float dc=distance(vW,uCam); if(dc<3.4&&h21(gl_FragCoord.xy)>smoothstep(1.2,3.4,dc)) discard; }',
    fe: 'r+=c*vM.z*uSunC*sh*pow(max(0.,dot(normalize(vW-uCam),uSun)),3.)*.30;',
  });
}

// ---------- houses, furniture, walls with pictures ----------
export const roofMat = () => flatMat({ ns: '.6' });
export const propMat = () => flatMat({ ns: '6.' });
export const outerMat = () => flatMat({ ns: '.35' });
// windows drawn from bay and storey coordinates
export const wallMat = () =>
  flatMat({
    ns: '.5',
    vp: 'in vec3 aU; out vec3 vU;',
    v: 'vU=aU;',
    fp: 'in vec3 vU;',
    f: `float ly=vU.z; float fh=ly<.5?3.6:ly<1.5?3.0:ly<2.5?2.8:3.4; vec2 q=vec2(vU.x,vU.y/fh); vec2 id=floor(q),f=fract(q); float rn=h21(id+floor(vP.xz*.04)); vec2 hw=ly<.5?vec2(.21,.30):ly<1.5?vec2(.30,.32):ly<2.5?vec2(.32,.27):vec2(.40,.28); vec2 e=abs(f-vec2(.5,.52)); vec2 fw=fwidth(q)*.7+.001; float on=step(.02,vU.y)*step(ly,4.5); float w=(1.-smoothstep(hw.x-fw.x,hw.x+fw.x,e.x))*(1.-smoothstep(hw.y-fw.y,hw.y+fw.y,e.y))*on; float fr=(1.-smoothstep(hw.x+.05-fw.x,hw.x+.05+fw.x,e.x))*(1.-smoothstep(hw.y+.04-fw.y,hw.y+.04+fw.y,e.y))*on-w; c=mix(c,c*1.28+.05,clamp(fr,0.,1.)*.8); vec3 gl=mix(vec3(.045,.065,.10),vec3(.13,.19,.27),step(.6,rn)+step(0.,f.y-.52-hw.y*(.2-rn))*.5); c=mix(c,gl,w); if(ly<.5) c=mix(c,c*1.25,step(.94,f.y)*on); float lit=w*step(.52,rn)*uNight;`,
    fe: 'r+=mix(vec3(2.4,1.35,.5),vec3(1.5,1.5,1.4),step(.88,rn))*lit*.8;',
  });
export const picMat = () =>
  flatMat({
    ns: '6.',
    uniforms: { uPic: { value: null } },
    vp: 'in vec3 aU; out vec3 vU;',
    v: 'vU=aU;',
    fp: 'in vec3 vU; uniform mediump sampler2DArray uPic;',
    f: 'c=pow(texture(uPic,vec3(vU.xy,floor(vU.z+.5)-1.)).rgb,vec3(2.2))*vC;',
  });

// ---------- grass and flowers around the camera ----------
export function grassKit(u) {
  const mob = Q.grass,
    GN = Math.round(Math.sqrt(44000 * mob)),
    R = 15 + 13 * mob;
  const p = [],
    b = [],
    r = rng(8);
  for (let k = 0; k < 6; k++) {
    const a = r() * 6.283,
      d = r() * 0.13,
      x = Math.sin(a) * d,
      z = Math.cos(a) * d,
      w = 0.02 + r() * 0.016,
      f = r() * 3.14,
      h = 0.55 + r() * 0.5,
      lx = (r() - 0.5) * 0.5,
      lz = (r() - 0.5) * 0.5;
    const c = Math.cos(f) * w,
      s = Math.sin(f) * w;
    p.push(x - c, 0, z - s, x + c, 0, z + s, x + lx * h * 0.35, h, z + lz * h * 0.35);
    const q = r();
    b.push(q, 0, q, 0, q, 1);
  }
  const g = new T.InstancedBufferGeometry();
  g.setAttribute('position', new T.BufferAttribute(new Float32Array(p), 3));
  g.setAttribute('aB', new T.BufferAttribute(new Float32Array(b), 2));
  g.instanceCount = GN * GN;
  const un = { uC: { value: new T.Vector2() }, uR: { value: R }, uG: { value: GN } };
  const head = `precision highp float; precision highp int; ${GROUND} uniform vec2 uC; uniform float uR,uG,uTime,uWind; uniform vec4 uPush[6]; uniform vec3 uCam; `;
  const place = `float id=float(gl_InstanceID); vec2 gc=vec2(mod(id,uG),floor(id/uG)); float r1=hq1(gc+.3),r2=hq1(gc*1.3+7.),r3=hq1(gc*2.1+17.); float D=2.*uR; vec2 bp=(gc+vec2(r1,r2))*D/uG; vec2 m=uC+mod(bp-uC+uR,D)-uR; vec2 uv=mUV(m); vec3 pt=textureLod(uPaths,uv,0.).rgb; vec3 k=textureLod(uMask,uv,0.).rgb; float dist=length(m-uC); float edge=1.-smoothstep(uR*.72,uR,dist); float free=(1.-smoothstep(.22,.40,pt.g))*(1.-smoothstep(.36,.47,pt.r)); `;
  const mat = new T.ShaderMaterial({
    glslVersion: T.GLSL3,
    side: T.DoubleSide,
    uniforms: withU({ ...u, ...un }),
    vertexShader:
      head +
      `in vec2 aB; out vec3 vC; out vec3 vW; out float vT; void main(){ ${place}
    float lush=smoothstep(.25,.8,k.g), lit=smoothstep(.2,.6,k.b); float dens=free*(1.-lit*.72)*(.62+.38*lush); float s=step(r3,dens)*edge; float hh=(.075+.085*r1+lush*(.10+.34*r2*r2))*s; vec3 q=position; float an=r1*6.283; q.xz=mat2(cos(an),-sin(an),sin(an),cos(an))*q.xz*(1.+lush*.6)*step(.01,s); q.y*=hh; float g=hAt(m); vec3 w=vec3(m.x+q.x,g-.01+q.y,-m.y+q.z); float t=aB.y; float wv=sin(uTime*1.7+m.x*.35+m.y*.22)*.5+sin(uTime*3.1+m.x*1.1)*.25; w.xz+=vec2(.8,.35)*wv*hh*.35*t*uWind;
    for(int i=0;i<6;i++){ vec2 d=w.xz-uPush[i].xz; float l=length(d); float f=smoothstep(uPush[i].w,uPush[i].w*.3,l)*step(abs(uPush[i].y-w.y),1.2); w.xz+=d/max(l,.05)*f*hh*.9*t; w.y-=f*q.y*.72; }
    vec3 c=s2l(textureLod(uCol,uv,0.).rgb); c*=mix(.72,1.30,t)*(.84+.32*aB.x); c=mix(c,vec3(.56,.47,.16),step(.86,aB.x)*.55); vC=c; vT=t; vW=w; gl_Position=s<.01?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(w,1.); }`,
    fragmentShader:
      PARS +
      `in vec3 vC; in vec3 vW; in float vT; out vec4 oC; void main(){ vec3 n=normalize(vec3(.0,1.,.0)+.18*normalize(uCam-vW)); vec3 q=(uMN*vec4(vW,1.)).xyz; vec2 e=abs(q.xy-.5); float sh; if(max(e.x,e.y)<.46) sh=texture(uShN,q); else { q=(uMF*vec4(vW+vec3(0.,.3,0.),1.)).xyz; sh=texture(uShF,q); } vec3 c=vC*light(vW,n,.72+.28*vT,sh,.25); c+=vC*uSunC*sh*pow(max(0.,dot(normalize(vW-uCam),uSun)),4.)*vT*.6; oC=outC(c,vW); }`,
  });
  const grass = new T.Mesh(g, mat);
  grass.frustumCulled = false;
  const fg = toGeo(
      q => {
        q.tri([-0.006, 0, 0], [0.006, 0, 0], [0, 1, 0], lin(0x4f8a35));
        q.tri([0, 0, -0.006], [0, 0, 0.006], [0, 1, 0], lin(0x4f8a35));
        q.ico([0, 1, 0], [1, 1, 1], [1, 1, 1], undefined, { m: [0, 0, 1] });
      },
      2,
      0.1,
    ),
    f2 = new T.InstancedBufferGeometry();
  f2.setAttribute('position', fg.attributes.position);
  f2.setAttribute('aC', fg.attributes.aC);
  f2.setAttribute('aM', fg.attributes.aM);
  const FN = Math.round(46 * Math.sqrt(mob));
  f2.instanceCount = FN * FN;
  const flowers = new T.Mesh(
    f2,
    new T.ShaderMaterial({
      glslVersion: T.GLSL3,
      side: T.DoubleSide,
      uniforms: withU({ ...u, uC: un.uC, uR: { value: R * 0.9 }, uG: { value: FN } }),
      vertexShader:
        head +
        `in vec4 aC; in vec4 aM; out vec3 vC; out vec3 vW; void main(){ ${place} float clump=hq1(floor(m*.16)+3.); float s=step(r3,.75*free*(1.-smoothstep(.2,.5,k.b))*step(.42,clump))*edge; float hh=(.10+.10*r1+.16*k.g)*s; vec3 q=position; float hd=aM.z; if(hd>.5){ q.y=(q.y-1.); q*=.022+.014*r2; q.y+=hh; } else q.y*=hh; float ty=fract(clump*7.13); vec3 hc=ty<.34?vec3(1.,.66,.03):ty<.62?vec3(.95,.93,.88):ty<.82?vec3(.45,.22,.72):vec3(.86,.16,.12); vec3 w=vec3(m.x+q.x,hAt(m)+q.y,-m.y+q.z); w.xz+=vec2(.8,.35)*sin(uTime*1.7+m.x*.35+m.y*.22)*q.y*.12*uWind; vC=mix(aC.rgb,hc*aC.g,hd); vW=w; gl_Position=s<.01?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(w,1.); }`,
      fragmentShader:
        PARS + 'in vec3 vC; in vec3 vW; out vec4 oC; void main(){ vec3 n=flatN(vW); vec3 q=(uMF*vec4(vW+vec3(0.,.3,0.),1.)).xyz; float sh=texture(uShF,q); oC=outC(vC*light(vW,n,1.,sh,.4),vW); }',
    }),
  );
  flowers.frustumCulled = false;
  return { grass, flowers, un };
}
