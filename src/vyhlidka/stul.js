// How the billiard table looks: wood, cushions, cloth with soft shadows and the aiming line, sixteen balls that really roll.
import * as T from 'three';
import { flatMat, withU, PARS } from '../gfx.js';
import { toGeo, lin, mulc } from '../lp.js';
import { TABLE, FALL, OUT, HELD } from './fyzika.js';

export const S = 1.35; // the table is a bit bigger than a real one, otherwise nobody sees the balls on a phone
export const TOP = 0.82; // height of the cloth above the ground
export const COL = [0xf3efe2, 0xf2b81e, 0x2456c8, 0xd22f27, 0x6a35a8, 0xee6f1d, 0x17804a, 0x8c2028, 0x17171b];
export const colOf = id => COL[id === 0 ? 0 : ((id - 1) % 8) + 1];
const { a, b, R, mouth, side } = TABLE,
  A = a * S,
  B = b * S,
  RB = R * S;

// numbers on the balls: 4 x 4 little pictures
function numbers() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const x = c.getContext('2d');
  x.fillStyle = '#fff';
  x.fillRect(0, 0, 256, 256);
  x.fillStyle = '#000';
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  for (let i = 1; i < 16; i++) {
    x.font = `900 ${i > 9 ? 38 : 48}px Arial, sans-serif`;
    x.fillText(i, (i % 4) * 64 + 32, (i >> 2) * 64 + 35);
    if (i === 6 || i === 9) x.fillRect((i % 4) * 64 + 20, (i >> 2) * 64 + 54, 24, 4);
  }
  const t = new T.CanvasTexture(c);
  t.flipY = false;
  t.generateMipmaps = true;
  t.minFilter = T.LinearMipmapLinearFilter;
  t.anisotropy = 4;
  return t;
}

const ballMat = () =>
  new T.ShaderMaterial({
    glslVersion: T.GLSL3,
    uniforms: withU({ uNum: { value: numbers() } }),
    vertexShader: `in vec4 iB; out vec3 vN,vW,vO; flat out vec4 vB;
void main(){ vB=iB; vO=position; mat4 M=modelMatrix*instanceMatrix; vec4 w=M*vec4(position,1.); vN=normalize(mat3(M)*position); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader:
      PARS +
      `in vec3 vN,vW,vO; flat in vec4 vB; out vec4 oC; uniform sampler2D uNum;
void main(){ vec3 n=normalize(vN),o=normalize(vO),c=vB.rgb; float id=vB.a; vec3 iv=vec3(.93,.90,.81);
 float fw=fwidth(o.y)+.004; if(id>8.5) c=mix(iv,c,1.-smoothstep(.56-fw,.56+fw,abs(o.y)));
 if(id>.5){ float r=length(o.yz); float f=fwidth(r)+.004; float k=1.-smoothstep(.47-f,.47+f,r); vec2 u=vec2(o.x>0.?-o.z:o.z,-o.y)/.47*.5; float num=texture(uNum,(vec2(mod(id,4.),floor(id/4.))+clamp(u*.86+.5,.02,.98))*.25).r; c=mix(c,mix(vec3(.02),iv,num),k); }
 else { float r=min(length(o.yz),min(length(o.xz),length(o.xy))); c=mix(vec3(.75,.05,.04),iv,smoothstep(.10,.13,r)); }
 float sh=shadowAt(vW,n); vec3 v=normalize(uCam-vW); vec3 L=light(vW,n,.62+.38*n.y,sh,.25); vec3 h=normalize(v+uSun); vec3 col=c*L; float fr=pow(1.-max(0.,dot(n,v)),4.);
 col+=uSunC*sh*(pow(max(0.,dot(n,h)),190.)*1.7+pow(max(0.,dot(n,h)),28.)*.10); vec3 rf=reflect(-v,n); col+=mix(uGnd,uSky,smoothstep(-.1,.7,rf.y))*(.06+.55*fr)*smoothstep(-.4,.4,rf.y+.2);
 col+=vec3(1.,.93,.8)*smoothstep(.965,.985,dot(rf,normalize(vec3(.18,1.,.12))))*.55; oC=outC(col,vW); }`,
  });

export class Table {
  constructor() {
    this.g = new T.Group();
    this.u = {
      uB: { value: Array.from({ length: 16 }, () => new T.Vector3(9, 9, 0)) }, // x, z, strength of the shadow
      uA: { value: new T.Vector4() }, // aiming line from, to
      uA2: { value: new T.Vector4() }, // where the hit ball goes
      uA3: { value: new T.Vector4() }, // where the white goes
      uAk: { value: 0 },
      uAc: { value: new T.Color(1, 1, 1) },
    };
    const wood = flatMat({ ns: '14.' }),
      cloth = flatMat({
        ns: '95.',
        wrap: '.5',
        uniforms: this.u,
        fp: `uniform vec3 uB[16]; uniform vec4 uA,uA2,uA3; uniform float uAk; uniform vec3 uAc;
float sg(vec2 p, vec2 a, vec2 b){ vec2 d=b-a; float l=dot(d,d); if(l<1e-6) return 9.; return length(p-a-d*clamp(dot(p-a,d)/l,0.,1.)); }`,
        f: `vec2 p=vP.xz; float ao=1.; for(int i=0;i<16;i++){ vec2 d=p-uB[i].xy; float q=dot(d,d)/${(RB * RB).toFixed(6)}; ao*=1.-uB[i].z*.62*exp(-q*.85); } c*=ao;
 vec2 e2=vec2(${A.toFixed(3)},${B.toFixed(3)})-abs(p); c*=.72+.28*smoothstep(0.,.10,min(e2.x,e2.y));`,
        fe: `if(uAk>0.){ float w=max(fwidth(p.x),fwidth(p.y))*.9+.0035; vec2 d=uA.zw-uA.xy; float al=dot(p-uA.xy,normalize(d+1e-5));
 float k=(1.-smoothstep(w*.5,w*1.4,sg(p,uA.xy,uA.zw)))*step(${RB.toFixed(4)},al)*step(al,length(d)-${RB.toFixed(4)})*(.55+.45*step(.4,fract(al*9.-uTime*.8)));
 float g=abs(length(p-uA.zw)-${RB.toFixed(4)}); k=max(k,1.-smoothstep(w*.5,w*1.4,g)); r=mix(r,uAc*1.5,k*uAk*.92);
 float k2=(1.-smoothstep(w*.7,w*1.7,sg(p,uA2.xy,uA2.zw))); r=mix(r,vec3(2.1,1.5,.35),k2*uAk*.95); float k3=1.-smoothstep(w*.4,w*1.2,sg(p,uA3.xy,uA3.zw)); r=mix(r,uAc,k3*uAk*.5); }`,
      });
    const add = (geo, m) => {
      const q = new T.Mesh(geo, m);
      q.layers.enable(2);
      q.frustumCulled = false;
      this.g.add(q);
      return q;
    };
    add(body(), wood);
    add(
      toGeo(q => {
        // the cloth reaches under the cushions, cut into pieces so that the light does not look flat
        for (let i = 0; i < 12; i++)
          for (let k = 0; k < 6; k++) {
            const w = (2 * A + 0.1) / 12,
              h = (2 * B + 0.1) / 6,
              x = -A - 0.05 + i * w,
              z = -B - 0.05 + k * h;
            q.quad([x, TOP, z + h], [x + w, TOP, z + h], [x + w, TOP, z], [x, TOP, z], lin(0x1f8a5a));
          }
      }, 5, 0.012),
      cloth,
    );
    const g = new T.SphereGeometry(1, 22, 16);
    this.iB = new T.InstancedBufferAttribute(new Float32Array(16 * 4), 4);
    g.setAttribute('iB', this.iB);
    this.balls = new T.InstancedMesh(g, ballMat(), 16);
    this.balls.frustumCulled = false;
    this.balls.layers.enable(2);
    this.g.add(this.balls);
    this.M = new T.Matrix4();
    this.q = new T.Quaternion();
    this.p = new T.Vector3();
    this.s = new T.Vector3();
  }
  // table plane to world: sim x, y and height above the cloth in sim metres
  world(x, y, z = 0, o = new T.Vector3()) {
    return this.g.localToWorld(o.set(x * S, TOP + z * S, y * S));
  }
  local(v) {
    const p = this.g.worldToLocal(v);
    return [p.x / S, p.z / S];
  }
  // simulation to picture. The simulation has z up, the picture y up: (x, y, z) -> (x, z, y), a mirror, so turning goes backwards
  draw(sim, squash) {
    let i = 0;
    const C = new T.Color();
    for (const q of sim.balls) {
      const gone = q.s === OUT;
      if (!gone) {
        this.p.set(q.x * S, TOP + RB + q.z * S, q.y * S);
        this.q.set(-q.q[0], -q.q[2], -q.q[1], q.q[3]);
        this.s.setScalar(RB);
        this.M.compose(this.p, this.q, this.s);
        if (squash && q.id === squash.id) {
          // the moment of the hit: flat along the shot
          const m = this._m || (this._m = new T.Matrix4()),
            k = squash.k,
            c = squash.dx,
            s = squash.dy;
          m.set(1 - k * c * c, 0, -k * c * s, 0, 0, 1 + k * 0.5, 0, 0, -k * c * s, 0, 1 - k * s * s, 0, 0, 0, 0, 1);
          this.M.setPosition(0, 0, 0).premultiply(m).setPosition(this.p);
        }
      } else this.M.makeScale(0, 0, 0);
      this.balls.setMatrixAt(i, this.M);
      C.setHex(colOf(q.id)).convertSRGBToLinear();
      const l = lin(colOf(q.id));
      this.iB.setXYZW(i, l[0], l[1], l[2], q.id);
      this.u.uB.value[i].set(q.x * S, q.y * S, gone || q.s === FALL ? 0 : q.s === HELD ? 0.4 : 1);
      i++;
    }
    for (; i < 16; i++) {
      this.balls.setMatrixAt(i, this.M.makeScale(0, 0, 0));
      this.u.uB.value[i].z = 0;
    }
    this.balls.instanceMatrix.needsUpdate = true;
    this.iB.needsUpdate = true;
  }
  // the aiming line: straight to the first thing it meets, then where both balls go
  aim(sim, dx, dy, k, col = 0xffffff) {
    const u = this.u;
    u.uAk.value = k;
    if (!k) return;
    u.uAc.value.setHex(col);
    const c = sim.get(0),
      h = ray(sim, c.x, c.y, dx, dy);
    u.uA.value.set(c.x * S, c.y * S, h.x * S, h.y * S);
    if (h.b) {
      const nx = h.b.x - h.x,
        ny = h.b.y - h.y,
        l = Math.sqrt(nx * nx + ny * ny) || 1,
        cs = (nx * dx + ny * dy) / l,
        L = 0.1 + 0.26 * cs;
      u.uA2.value.set((h.b.x + (nx / l) * R) * S, (h.b.y + (ny / l) * R) * S, (h.b.x + (nx / l) * L) * S, (h.b.y + (ny / l) * L) * S);
      const tx = dx - (cs * nx) / l,
        ty = dy - (cs * ny) / l;
      u.uA3.value.set(h.x * S, h.y * S, (h.x + tx * 0.24) * S, (h.y + ty * 0.24) * S);
    } else {
      u.uA2.value.set(0, 0, 0, 0);
      u.uA3.value.set(0, 0, 0, 0);
    }
  }
}

// first ball or rail in the way of the white
export function ray(sim, x, y, dx, dy) {
  let t = 9,
    hit = null;
  const X = a - R,
    Y = b - R;
  if (dx > 1e-6) t = Math.min(t, (X - x) / dx);
  if (dx < -1e-6) t = Math.min(t, (-X - x) / dx);
  if (dy > 1e-6) t = Math.min(t, (Y - y) / dy);
  if (dy < -1e-6) t = Math.min(t, (-Y - y) / dy);
  for (const q of sim.balls) {
    if (!q.id || q.s >= FALL) continue;
    const px = q.x - x,
      py = q.y - y,
      bb = px * dx + py * dy;
    if (bb <= 0) continue;
    const d = bb * bb - (px * px + py * py - 4 * R * R);
    if (d < 0) continue;
    const k = bb - Math.sqrt(d);
    if (k < t) {
      t = Math.max(0, k);
      hit = q;
    }
  }
  return { x: x + dx * t, y: y + dy * t, b: hit, t };
}

// wood, cushions, pockets, three legs. The fourth one walked away years ago.
function body() {
  return toGeo(
    q => {
      const w1 = lin(0x6b3418),
        w2 = lin(0x8a4a22),
        gr = lin(0x17704a),
        gd = lin(0x0e5236),
        blk = lin(0x070607),
        lea = lin(0x2a1a12),
        gold = lin(0xe0a83a),
        c = mouth * S,
        w = side * S,
        h = RB * 1.12, // height of the cushion
        o = 0.075, // depth of the cushion
        W = 0.15; // width of the wood
      const y0 = TOP,
        y1 = TOP + h;
      // cushions: nose along the table, slanted ends at the pockets
      const cush = (p, n, e0, e1) => {
        // p(t, d) = point t along the rail and d behind its nose
        const [n0, n1] = n,
          P = (t, d, y) => {
            const v = p(t, d);
            return [v[0], y, v[1]];
          },
          a0 = P(n0, 0, y1 - 0.006),
          a1 = P(n1, 0, y1 - 0.006),
          b0 = P(n0 + e0, o, y1 + 0.006),
          b1 = P(n1 + e1, o, y1 + 0.006);
        q.quad(a0, a1, b1, b0, gr);
        q.quad(P(n0, 0.022, y0), P(n1, 0.022, y0), a1, a0, gd);
        q.quad(P(n0 + e0, o, y0), P(n0, 0.022, y0), a0, b0, gd);
        q.quad(P(n1, 0.022, y0), P(n1 + e1, o, y0), b1, a1, gd);
      };
      for (const s of [1, -1]) {
        for (const k of [1, -1]) cush((t, d) => [k * t, s * (B + d)], [w, A - c], -0.02, o * 1.25);
        cush((t, d) => [s * (A + d), t], [-(B - c), B - c], -o * 1.25, o * 1.25);
      }
      // wooden frame, six pieces between the pockets
      const fy = y1 - 0.045,
        fh = 0.13;
      for (const s of [1, -1]) {
        for (const k of [1, -1]) q.box([k * (w + 0.06 + (A - c * 0.55 - w - 0.06) / 2), fy, s * (B + o + W / 2)], [A - c * 0.55 - w - 0.06, fh, W], i => (i === 4 ? w2 : w1));
        q.box([s * (A + o + W / 2), fy, 0], [W, fh, 2 * (B - c * 0.55)], i => (i === 4 ? w2 : w1));
        // little marks for those who can count
        for (const k of [-0.75, -0.5, -0.25, 0.25, 0.5, 0.75]) q.box([k * A, fy + fh / 2 + 0.001, s * (B + o + W * 0.45)], [0.026, 0.004, 0.026], gold, [[0, 1]], { m: [1, 0, 0], x: [0.7071, 0, 0.7071] });
        for (const k of [-0.45, 0, 0.45]) q.box([s * (A + o + W * 0.45), fy + fh / 2 + 0.001, k * B * 1.1], [0.026, 0.004, 0.026], gold, [[0, 1]], { m: [1, 0, 0], x: [0.7071, 0, 0.7071] });
      }
      // skirt under the frame
      for (const s of [1, -1]) {
        q.box([0, TOP - 0.13, s * (B + o + 0.05)], [2 * (A + 0.1), 0.2, 0.05], w1);
        q.box([s * (A + o + 0.05), TOP - 0.13, 0], [0.05, 0.2, 2 * (B + 0.1)], w1);
      }
      q.box([0, TOP - 0.04, 0], [2 * A + 0.1, 0.05, 2 * B + 0.1], lin(0x3a2010));
      // pockets: a black hole, leather around it
      for (const kx of [-1, 0, 1])
        for (const kz of [-1, 1]) {
          const x = kx * (A + 0.024 * S),
            z = kz * (B + (kx ? 0.024 : 0.054) * S),
            r = (kx ? 0.083 : 0.074) * S,
            n = 14;
          for (let i = 0; i < n; i++) {
            const a0 = (i / n) * 6.28319,
              a1 = ((i + 1) / n) * 6.28319,
              P = (a, k, y) => [x + Math.cos(a) * k, y, z + Math.sin(a) * k];
            q.tri([x, TOP + 0.002, z], P(a1, r, TOP + 0.002), P(a0, r, TOP + 0.002), blk);
            // leather only on the outer side, a ball has to get in
            const m = (a0 + a1) / 2,
              out = Math.cos(m) * kx * 0.7071 + Math.sin(m) * kz * (kx ? 0.7071 : 1);
            if (out > (kx ? -0.12 : 0.05)) {
              const yt = fy + fh / 2 + 0.008;
              q.quad(P(a0, r, TOP + 0.002), P(a1, r, TOP + 0.002), P(a1, r, yt), P(a0, r, yt), mulc(lea, 0.55));
              q.quad(P(a0, r, yt), P(a1, r, yt), P(a1, r + 0.045, yt - 0.004), P(a0, r + 0.045, yt - 0.004), lea);
              q.quad(P(a0, r + 0.045, yt - 0.004), P(a1, r + 0.045, yt - 0.004), P(a1, r + 0.045, yt - 0.14), P(a0, r + 0.045, yt - 0.14), lea);
            }
          }
        }
      // three turned legs, the corner (+x, +z) is held by somebody
      for (const [sx, sz] of [
        [1, -1],
        [-1, 1],
        [-1, -1],
      ]) {
        const x = sx * (A - 0.02),
          z = sz * (B - 0.02);
        q.loft(
          [
            { p: [x, -0.25, z], r: [0.05, 0.05] },
            { p: [x, 0.05, z], r: [0.075, 0.075] },
            { p: [x, 0.16, z], r: [0.055, 0.055] },
            { p: [x, 0.42, z], r: [0.095, 0.095] },
            { p: [x, 0.58, z], r: [0.06, 0.06] },
            { p: [x, 0.7, z], r: [0.1, 0.1] },
          ],
          { n: 8, col: w1, wob: 0.02 },
        );
      }
    },
    21,
    0.07,
  );
}
