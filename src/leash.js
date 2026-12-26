// Leashes: rope physics with wrapping around trees, lamps and people, plus a look and a personality for each type.
import * as T from 'three';
import { flatMat, U } from './gfx.js';
import { lin, toGeo } from './lp.js';
import { G } from './actors.js';
// len metres, el stretch (0 stiff, 1 rubber), pull how strongly it drags, kg weight that slows the dog, price at Ščur's
// what each one changes in the game lives in src/voditko/types.js
export const LEASHES = {
  klasika: { name: 'Klasika', len: 4.2, el: 0.06, pull: 1, kg: 0, price: 0, c: 0xd2382c, txt: 'Poctivej popruh. Táhne oba stejně.' },
  flexi: { name: 'Samonaviják', len: 9.5, el: 0.04, pull: 0.8, kg: 0, price: 60, c: 0x2a3140, thin: 1, reel: 1, txt: 'Devět metrů svobody. Krabičku nepouštět.' },
  guma: { name: 'Bungee', len: 3.6, el: 1, pull: 1.5, kg: 0, price: 90, c: 0xf07a1e, c2: 0xffe14a, txt: 'Natáhni, pusť, leť. Platí pro oba.' },
  buty: { name: 'Řetěz z buřtů', len: 3.8, el: 0.1, pull: 0.9, kg: 0.1, price: 70, c: 0xb5442e, deco: 'burt', txt: 'Sedmnáct buřtů. Zatím.' },
  hadice: { name: 'Pivní hadice', len: 4.4, el: 0.12, pull: 1, kg: 0.1, price: 110, c: 0xe6a52a, fat: 1, txt: 'Pivo teče dolů. Dole je pes.' },
  kotva: { name: 'Lodní řetěz', len: 3.2, el: 0, pull: 1.7, kg: 0.42, price: 100, c: 0x8b9298, deco: 'clanek', lock: 1, txt: 'Neutrhne se. Klíč je v moři.' },
};
// leashes that are gone: old saves get the nearest one that stayed
const GONE = { bluetooth: 'flexi', svetylka: 'hadice', papir: 'klasika' };
for (const k in GONE) Object.defineProperty(LEASHES, k, { value: LEASHES[GONE[k]], enumerable: false });
export const leashId = k => (GONE[k] ? GONE[k] : LEASHES[k] ? k : 'klasika');
export function fixLeashes(t) {
  t.lt = leashId(t.lt);
  if (t.own)
    for (const k of Object.keys(t.own))
      // keys with @ are lost gear at the roulette (kasino/veci.js), not leashes
      if (k[0] !== '@' && leashId(k) !== k) {
        t.own[leashId(k)] ||= 1;
        delete t.own[k];
      }
  return t;
}
const N = 17, // points of the rope
  M_WRAP = 9,
  v = new T.Vector3(),
  v2 = new T.Vector3(),
  sc = new T.Vector3(),
  mm = new T.Matrix4(),
  qq = new T.Quaternion(),
  YY = new T.Vector3(0, 1, 0),
  q90 = new T.Quaternion().setFromAxisAngle(YY, 1.57);
// small things that hang on the rope: how many, how long is one
const DECO = {
  burt: {
    n: 17,
    len: 0.205,
    geo: () =>
      toGeo(q => {
        const p = [
          [0, -0.105, 0],
          [0, -0.075, 0.004],
          [0, 0, 0.014],
          [0, 0.075, 0.004],
          [0, 0.105, 0],
        ];
        q.tube(p, [0.006, 0.034, 0.039, 0.034, 0.006], lin(0xb5442e), [[0, 1]], { n: 6, m: [0.6, 0, 0] });
      }, 3),
  },
  clanek: {
    n: 30,
    len: 0.094,
    geo: () =>
      toGeo(q => {
        const p = [];
        for (let i = 0; i < 9; i++) {
          const a = (i / 8) * 6.283;
          p.push([Math.cos(a) * 0.046, Math.sin(a) * 0.07, 0]);
        }
        q.tube(p, 0.015, lin(0x98a0a8), [[0, 1]], { n: 4, m: [1, 0, 0], ref: [0, 0, 1], cap0: false, cap1: false });
      }, 4),
  },
};
// what lies on the ground at the end of a leash that nobody holds
const handles = {};
const handle = type =>
  (handles[type] ||= toGeo(q => {
    const d = LEASHES[type];
    if (d.reel) {
      q.box([0, 0.07, 0], [0.06, 0.13, 0.17], lin(0xe5402c), [[0, 1]], { m: [0.5, 0, 0] });
      const p = [
        [0, 0.07, -0.08],
        [0, 0.14, -0.15],
        [0, 0.07, -0.21],
        [0, 0.01, -0.15],
        [0, 0.03, -0.08],
      ];
      q.tube(p, 0.018, lin(0x20242c), [[0, 1]], { n: 5, ref: [1, 0, 0] });
      return;
    }
    const p = [];
    for (let i = 0; i <= 9; i++) {
      const a = (i / 9) * 6.283;
      p.push([Math.sin(a) * 0.1, 0.03 + (i % 2) * 0.004, -0.13 + Math.cos(a) * 0.13]);
    }
    q.tube(p, d.deco === 'clanek' ? 0.026 : 0.019, lin(d.c), [[0, 1]], { n: 5, ref: [0, 1, 0] });
  }, 7));
export class Leash {
  constructor(scene, type = 'klasika') {
    this.scene = scene;
    this.p = Array.from({ length: N }, () => new T.Vector3());
    this.o = Array.from({ length: N }, () => new T.Vector3());
    this.rg = Array.from({ length: N }, () => Array.from({ length: 5 }, () => [0, 0, 0]));
    this.wraps = [];
    this.wind = 0; // how far the dog has walked around his owner, radians
    this.la = null;
    this.on = true;
    this.init = false;
    this.tw = 0; // plucked like a string
    this.twT = 0;
    this.shiver = 0; // both pull, 0..1
    this.flow = 0; // beer in the hose: 1 to the dog, -1 to the owner
    this.set(type);
  }
  set(type) {
    this.type = type = leashId(type);
    const d = (this.d = LEASHES[type]);
    this.L = d.len;
    this.clear();
    const n = (N - 1) * 5 * 6,
      g = new T.BufferGeometry(),
      C = new Float32Array(n * 4),
      M = new Float32Array(n * 4),
      c = lin(d.c),
      c2 = d.c2 ? lin(d.c2) : null;
    g.setAttribute('position', new T.BufferAttribute(new Float32Array(n * 3), 3));
    for (let i = 0; i < n; i++) {
      const k = c2 && Math.floor(i / 30) % 2 ? c2 : c;
      C.set([k[0], k[1], k[2], 1], i * 4);
      M[i * 4] = 0.3;
    }
    g.setAttribute('aC', new T.BufferAttribute(C, 4));
    g.setAttribute('aM', new T.BufferAttribute(M, 4));
    this.mesh = new T.Mesh(g, flatMat({ ns: '60.' }));
    this.mesh.frustumCulled = false;
    this.mesh.layers.enable(2);
    this.scene.add(this.mesh);
    const D = DECO[d.deco];
    if (D) {
      this.dm = new T.InstancedMesh(D.geo(), flatMat({ ns: '60.' }), D.n);
      this.dm.frustumCulled = false;
      this.dm.layers.enable(2);
      this.scene.add(this.dm);
    }
    this.mesh.visible = !D;
  }
  // a sausage was eaten, or it is whole again: k = share of the full length
  cut(k) {
    this.L = this.d.len * k;
    this.left = k;
  }
  clear() {
    for (const m of [this.mesh, this.dm, this.hd]) {
      if (!m) continue;
      m.removeFromParent();
      if (m !== this.hd) m.geometry.dispose(); // handles are shared
      m.material.dispose();
    }
    this.mesh = this.dm = this.hd = null;
    this.left = 1;
  }
  reset(a, b) {
    for (let i = 0; i < N; i++) {
      this.p[i].lerpVectors(a, b, i / (N - 1));
      this.o[i].copy(this.p[i]);
    }
    this.wraps.length = 0;
    this.wind = 0;
    this.la = null;
    this.init = true;
  }
  pluck(k) {
    this.tw = Math.max(k, this.tw * 0.5);
    this.twT = 0;
  }
  // 2D path of the rope around obstacles {x, z, r}. They may move, the wrap points move with them.
  // Returns the stretch in metres (below 0 = slack) and the direction into the rope at both ends
  solve(a, b, obs, dt) {
    const W = this.wraps,
      pt = i => (i < 0 ? a : i >= W.length ? b : W[i]);
    for (const w of W) {
      w.x = w.c.x + w.ox;
      w.z = w.c.z + w.oz;
    }
    const hit = (p, q) => {
      let best = null,
        bt = 9;
      for (const c of obs) {
        const dx = q.x - p.x,
          dz = q.z - p.z,
          L2 = dx * dx + dz * dz;
        if (L2 < 0.01) continue;
        const t = ((c.x - p.x) * dx + (c.z - p.z) * dz) / L2;
        if (t < 0.04 || t > 0.96) continue;
        const ex = p.x + dx * t - c.x,
          ez = p.z + dz * t - c.z;
        if (ex * ex + ez * ez < c.r * c.r * 0.92 && t < bt) {
          best = { c, s: Math.sign(dx * (c.z - p.z) - dz * (c.x - p.x)) || 1, dx, dz, L: Math.sqrt(L2) };
          bt = t;
        }
      }
      return best;
    };
    const cr = (p, q, r) => (q.x - p.x) * (r.z - q.z) - (q.z - p.z) * (r.x - q.x);
    for (let i = W.length - 1; i >= 0; i--) {
      const w = W[i],
        p = pt(i - 1),
        n = pt(i + 1);
      if (cr(p, w, n) * w.s < -1e-4 || Math.hypot(p.x - w.x, p.z - w.z) < 0.05) W.splice(i, 1);
    }
    if (W.length < M_WRAP)
      for (let i = W.length; i >= 0; i--) {
        const h = hit(pt(i - 1), pt(i));
        if (!h) continue;
        const k = h.c.r * 1.03,
          ox = (h.dz / h.L) * h.s * k,
          oz = (-h.dx / h.L) * h.s * k;
        W.splice(i, 0, { x: h.c.x + ox, z: h.c.z + oz, ox, oz, c: h.c, s: h.s });
        break;
      }
    let P = 0;
    for (let i = 0; i <= W.length; i++) {
      const p = pt(i - 1),
        q = pt(i);
      P += Math.hypot(q.x - p.x, q.z - p.z);
    }
    const f = pt(0),
      l = pt(W.length - 1),
      an = Math.atan2(b.x - a.x, b.z - a.z);
    if (this.la !== null && Math.hypot(b.x - a.x, b.z - a.z) < this.L * 1.3) {
      const d = an - this.la;
      this.wind += Math.atan2(Math.sin(d), Math.cos(d));
    }
    this.la = an;
    this.wind *= 1 - dt * 0.05;
    const eff = Math.max(0.7, this.L - Math.max(0, Math.abs(this.wind) - 3) * 0.16);
    this.path = P;
    this.eff = eff;
    const na = Math.hypot(f.x - a.x, f.z - a.z) || 1,
      nb = Math.hypot(l.x - b.x, l.z - b.z) || 1,
      R = (this.res ||= {});
    R.stretch = P - eff;
    R.ax = (f.x - a.x) / na;
    R.az = (f.z - a.z) / na;
    R.bx = (l.x - b.x) / nb;
    R.bz = (l.z - b.z) / nb;
    R.wraps = W.length;
    R.P = P;
    R.eff = eff;
    return R;
  }
  // the rope you see. bod = the dog's back {ax,az,bx,bz,r,top}, free = nobody holds end a, it lies on the ground
  update(dt, a, b, obs, bod, free) {
    const d = this.d,
      p = this.p,
      o = this.o;
    if (!this.init) this.reset(a, b);
    if (this.mesh) this.mesh.visible = this.on && !d.deco;
    if (this.dm) this.dm.visible = this.on;
    this.showHandle(free && this.on, a);
    if (!this.on) return;
    const seg = Math.max(this.eff ?? this.L, a.distanceTo(b)) / (N - 1),
      h = Math.min(dt, 0.033),
      g = d.kg > 0.3 ? -14 : -9;
    for (let i = 1; i < N - 1; i++) {
      v.subVectors(p[i], o[i]).multiplyScalar(0.965);
      const vl = v.length();
      if (vl > 0.3) v.multiplyScalar(0.3 / vl);
      if (v.y > 0.05) v.y = 0.05;
      o[i].copy(p[i]);
      p[i].add(v);
      p[i].y += g * h * h;
    }
    for (let k = 0; k < 9; k++) {
      p[0].copy(a);
      p[N - 1].copy(b);
      for (let i = 0; i < N - 1; i++) {
        v.subVectors(p[i + 1], p[i]);
        const l = v.length() || 1e-4;
        if (l < seg) continue;
        const c = (l - seg) / l;
        if (i === 0) p[1].addScaledVector(v, -c);
        else if (i === N - 2) p[i].addScaledVector(v, c);
        else {
          p[i].addScaledVector(v, c * 0.5);
          p[i + 1].addScaledVector(v, -c * 0.5);
        }
      }
      if (k % 3 === 2) for (let i = 1; i < N - 1; i++) this.push(p[i], o[i], i, obs, bod);
    }
    p[0].copy(a);
    p[N - 1].copy(b);
    this.twT += dt;
    this.draw();
  }
  // out of the ground, the dog's back and the trunks
  push(p, o, i, obs, bod) {
    const gy = G.height(p.x, p.z) + 0.025;
    if (p.y < gy) {
      p.y = gy;
      o.lerp(p, 0.4);
    }
    if (bod && i > 2) {
      const dx = bod.bx - bod.ax,
        dz = bod.bz - bod.az,
        t = Math.max(0, Math.min(1, ((p.x - bod.ax) * dx + (p.z - bod.az) * dz) / (dx * dx + dz * dz + 1e-6))),
        ex = p.x - bod.ax - dx * t,
        ez = p.z - bod.az - dz * t;
      if (ex * ex + ez * ez < bod.r * bod.r && p.y < bod.top) {
        p.y += Math.min(0.12, bod.top - p.y);
        o.y = p.y;
      }
    }
    for (const c of obs) {
      const dx = p.x - c.x,
        dz = p.z - c.z,
        q = dx * dx + dz * dz;
      if (q < c.r * c.r && q > 1e-6) {
        const s = c.r / Math.sqrt(q);
        p.x = c.x + dx * s;
        p.z = c.z + dz * s;
      }
    }
  }
  showHandle(on, a) {
    if (!on) {
      if (this.hd) this.hd.visible = false;
      return;
    }
    if (!this.hd) {
      this.hd = new T.Mesh(handle(this.type), flatMat({ ns: '40.' }));
      this.hd.layers.enable(2);
      this.hd.frustumCulled = false;
      this.scene.add(this.hd);
    }
    this.hd.visible = true;
    this.hd.position.set(a.x, a.y - 0.02, a.z);
    this.hd.rotation.y = Math.atan2(this.p[2].x - a.x, this.p[2].z - a.z);
  }
  draw() {
    const d = this.d,
      p = this.p,
      now = U.uTime.value,
      // a plucked strap swings sideways and calms down, a strap under tension shivers
      A = this.tw * 0.16 * Math.exp(-this.twT * 4.6) * Math.cos(this.twT * 44) + this.shiver * 0.016 * Math.sin(now * 95);
    v2.subVectors(p[N - 1], p[0]);
    const al = Math.hypot(v2.x, v2.z) || 1,
      sx = v2.z / al,
      sz = -v2.x / al;
    if (this.mesh.visible) this.drawTube(A, sx, sz, now);
    if (!this.dm) return;
    const D = DECO[d.deco],
      n = Math.max(1, Math.round(D.n * (this.left ?? 1)));
    this.dm.count = n;
    for (let i = 0; i < n; i++) {
      const f = ((i + 0.5) / n) * (N - 1),
        a = Math.floor(f),
        b = Math.min(N - 1, a + 1);
      v.lerpVectors(p[a], p[b], f - a);
      v2.subVectors(p[b], p[a]);
      const l = v2.length(),
        w = A * Math.sin((f / (N - 1)) * Math.PI);
      v.x += sx * w;
      v.z += sz * w;
      qq.setFromUnitVectors(YY, v2.multiplyScalar(1 / (l || 1)));
      if (d.deco === 'clanek' && i % 2) qq.multiply(q90);
      mm.compose(v, qq, sc.set(1, (l * (N - 1)) / n / D.len, 1));
      this.dm.setMatrixAt(i, mm);
    }
    this.dm.instanceMatrix.needsUpdate = true;
  }
  drawTube(A, sx, sz, now) {
    const d = this.d,
      p = this.p,
      R = this.rg,
      at = this.mesh.geometry.attributes.position,
      arr = at.array,
      st = Math.max(0.5, Math.min(3.4, (this.path || 0) / (this.eff || 1))),
      r = (d.fat ? 0.031 : d.thin ? 0.0125 : 0.0195) * (d.el > 0.5 ? 1.55 / (0.55 + st) : 1);
    for (let i = 0; i < N; i++) {
      v.subVectors(p[Math.min(N - 1, i + 1)], p[Math.max(0, i - 1)]).normalize();
      const ul = Math.hypot(v.z, v.x) || 1,
        X0 = v.z / ul,
        X2 = -v.x / ul,
        Y0 = v.y * X2,
        Y1 = v.z * X0 - v.x * X2,
        Y2 = -v.y * X0,
        w = A * Math.sin((i / (N - 1)) * Math.PI),
        x = p[i].x + sx * w,
        y = p[i].y + Math.abs(w) * 0.3,
        z = p[i].z + sz * w,
        rr = d.fat && this.flow ? r * (1 + 0.42 * Math.max(0, Math.sin(i * 1.15 - now * 10 * this.flow))) : r;
      for (let j = 0; j < 5; j++) {
        const q = (j / 5) * 6.2832,
          c = Math.cos(q) * rr,
          e = Math.sin(q) * rr,
          o = R[i][j];
        o[0] = x + X0 * c + Y0 * e;
        o[1] = y + Y1 * e;
        o[2] = z + X2 * c + Y2 * e;
      }
    }
    let k = 0;
    for (let i = 0; i < N - 1; i++)
      for (let j = 0; j < 5; j++) {
        const l = (j + 1) % 5,
          a = R[i][j],
          b = R[i][l],
          c = R[i + 1][l],
          e = R[i + 1][j];
        for (let q = 0; q < 6; q++) {
          const o = q === 0 || q === 3 ? a : q === 1 ? b : q === 5 ? e : c;
          arr[k++] = o[0];
          arr[k++] = o[1];
          arr[k++] = o[2];
        }
      }
    at.needsUpdate = true;
  }
}
// ---- hand items ----
export function mug() { // half litre glass: ribs, amber, foam
  const gr = new T.Group(), m = flatMat({ ns: '40.' }), add = (g, l = true) => { const q = new T.Mesh(g, m); if (l) q.layers.enable(2); q.frustumCulled = false; gr.add(q); return q; };
  add(toGeo(q => { const gl = lin(0xdfe9ee); q.loft([{ p: [0, 0, 0], r: [.046, .046] }, { p: [0, .018, 0], r: [.045, .045] }], { n: 8, col: gl, cap0: true, cap1: true, m: [1.2, 0, 0], wob: 0 }); for (let i = 0; i < 8; i++) { const a = (i + .5) / 8 * 6.2832; q.box([Math.sin(a) * .0455, .075, Math.cos(a) * .0455], [.007, .125, .007], gl, undefined, { m: [1.4, 0, 0], x: [Math.cos(a), 0, -Math.sin(a)] }); } q.loft([{ p: [0, .134, 0], r: [.0485, .0485] }, { p: [0, .144, 0], r: [.0485, .0485] }], { n: 8, col: gl, m: [1.4, 0, 0], wob: 0 }); q.tube([[.044, .115, 0], [.078, .112, 0], [.088, .075, 0], [.078, .036, 0], [.044, .032, 0]], .0085, gl, [[0, 1]], { n: 5, m: [1.2, 0, 0], ref: [0, 0, 1] }); }, 2, .05));
  gr.beer = add(toGeo(q => q.loft([{ p: [0, 0, 0], r: [.042, .042] }, { p: [0, .112, 0], r: [.0435, .0435] }], { n: 8, col: lin(0xe8951c), cap1: true, m: [.8, .22, 0], wob: 0 }), 3, .08)); gr.beer.position.y = .017;
  gr.foam = add(toGeo(q => { for (let i = 0; i < 9; i++) { const a = i * 2.4, r = i ? .024 : 0; q.ico([Math.cos(a) * r, .004 + (i % 3) * .004, Math.sin(a) * r], .021, lin(0xfbf6e6), undefined, { wob: .15, s: i }); } }, 4, .04)); gr.level = l => { gr.beer.scale.y = Math.max(.03, l); gr.beer.visible = l > .02; gr.foam.position.y = .017 + .112 * l; gr.foam.visible = l > .03; gr.foam.scale.y = .4 + l * .9; }; gr.level(1); return gr;
}
