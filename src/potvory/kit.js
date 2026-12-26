// Puppets for creatures. One creature = one skinned mesh = one draw call, but every part is a bone of its own
// that can be moved, turned and squashed, so a carp can puff its cheeks and a keg can breathe.
import * as T from 'three';
import { Geo, lin, mixc } from '../lp.js';
import { flatMat } from '../gfx.js';
import { V3, clamp } from '../actors.js';

const I4 = new T.Matrix4(),
  ONE = new T.Vector3(1, 1, 1),
  M1 = new T.Matrix4(),
  M2 = new T.Matrix4(),
  M3 = new T.Matrix4(),
  Q1 = new T.Quaternion(),
  Q2 = new T.Quaternion(),
  E1 = new T.Euler(),
  P1 = V3(),
  P2 = V3(),
  SIDES = [
    ['L', 1],
    ['R', -1],
  ];

// The only pink in the park. Where it is pink, it hurts.
export const PINK = lin(0xff3f96);
const GOLD0 = lin(0x7a4a08),
  GOLD1 = lin(0xffdf5a);

// faces of a finer sphere for eyelids, made by the same generator as everything else
let IF;
const icoFaces = () => {
  if (IF) return IF;
  const g = new Geo(1, 0);
  g.ico([0, 0, 0], 1, [1, 1, 1], undefined, { d: 1 });
  IF = [];
  for (let i = 0; i < g.p.length; i += 9) IF.push([0, 3, 6].map(k => g.p.slice(i + k, i + k + 3)));
  return IF;
};

// ---------- building ----------
export class Builder {
  constructor(o = {}) {
    this.q = new Geo(o.seed || 5, o.jit ?? 0.07);
    this.gold = o.gold ? 1 : 0;
    this.suit = o.suit ? 1 : 0; // dressed-up version
    this.B = [];
    this.ix = {};
  }
  // a bone: name, parent, where it sits in the rest pose, optional rest turn [x, y, z] (then it moves around its own axes)
  bone(n, p, at, rot) {
    const q = new T.Quaternion();
    if (rot) q.setFromEuler(new T.Euler(rot[0], rot[1], rot[2] || 0, 'YXZ'));
    this.ix[n] = this.B.length;
    this.B.push({ n, p: p ? this.ix[p] : -1, rest: new T.Matrix4().compose(new T.Vector3(...at), q, ONE) });
    return this;
  }
  // weights: W('a') or W('a', 'b', .3) for a soft joint
  W(a, b, t) {
    return b === undefined ? [[this.ix[a], 1]] : [[this.ix[a], 1 - t], [this.ix[b], t]];
  }
  w_(n) {
    return Array.isArray(n) ? n : this.W(n);
  }
  tint(c) {
    if (!this.gold || c === PINK || c.keep) return c;
    const l = c[0] * 0.3 + c[1] * 0.55 + c[2] * 0.15;
    return mixc(GOLD0, GOLD1, clamp(l ** 0.42));
  }
  col(c) {
    if (typeof c === 'function')
      return (...a) => {
        const r = c(...a);
        return r && this.tint(typeof r === 'number' ? lin(r) : r);
      };
    return this.tint(typeof c === 'number' ? lin(c) : c);
  }
  // shine, glow
  mt(m) {
    if (this.gold && !(m && m[1] > 0.3)) return [1.7, 0.05, 0];
    return m || [0, 0, 0];
  }
  ico(n, at, r, c, o = {}) {
    this.q.ico(at, r, this.col(c), this.w_(n), { d: 1, ...o, m: this.mt(o.m) });
    return this;
  }
  box(n, at, s, c, o = {}) {
    this.q.box(at, s, this.col(c), this.w_(n), { ...o, m: this.mt(o.m) });
    return this;
  }
  tube(n, pts, r, c, o = {}) {
    this.q.tube(pts, r, this.col(c), Array.isArray(n) ? n : this.W(n), { ...o, m: this.mt(o.m) });
    return this;
  }
  // rings: [{ p, r: number or [rx, rz], w? }]
  loft(n, R, c, o = {}) {
    const w = n && this.w_(n);
    this.q.loft(
      R.map(g => ({ ...g, r: Array.isArray(g.r) ? g.r : [g.r, g.r], w: g.w ? this.w_(g.w) : w })),
      { ...o, col: this.col(c), c0: o.c0 !== undefined ? this.col(o.c0) : undefined, c1: o.c1 !== undefined ? this.col(o.c1) : undefined, m: this.mt(o.m) },
    );
    return this;
  }
  // a body turned on a lathe: [[y, r] or [y, rx, rz]], the colour may depend on the ring
  lathe(n, prof, c, o = {}) {
    const [x, y0, z] = o.at || [0, 0, 0];
    return this.loft(
      n,
      prof.map(([y, a, b]) => ({ p: [x, y0 + y, z], r: [a, b ?? a] })),
      c,
      { n: 10, cap0: true, cap1: true, wob: 0.03, ...o },
    );
  }
  tri(n, a, b, c, col, o = {}) {
    this.q.tri(a, b, c, this.col(col), this.w_(n), this.mt(o.m), o.ao);
    return this;
  }
  quad(n, a, b, c, d, col, o = {}) {
    this.q.quad(a, b, c, d, this.col(col), this.w_(n), this.mt(o.m));
    return this;
  }
  // a crack: zigzag of dark splinters lying on a surface, w = width
  crack(n, pts, w, c = 0x2a1c16) {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i],
        b = pts[i + 1],
        k = w * (1 - (i / pts.length) * 0.7);
      this.tri(n, [a[0] - k, a[1], a[2]], [a[0] + k, a[1] + k * 0.4, a[2]], b, c);
    }
    return this;
  }
  // a plaster over a bump
  plaster(n, at, s, turn = 0) {
    const c = Math.cos(turn),
      k = Math.sin(turn);
    return this.box(n, at, [s, s * 0.34, s * 0.12], 0xe9c9a0, { x: [c, k, 0], y: [-k, c, 0] }).box(n, [at[0], at[1], at[2] + s * 0.04], [s * 0.34, s * 0.3, s * 0.12], 0xf6ead6, { x: [c, k, 0], y: [-k, c, 0] });
  }
  // an eye with a lid and a brow. o: yaw, pitch (where it looks at rest), iris, lid colour, brow colour, bw bh by = size and height of the brow
  eye(s, p, at, r, o = {}) {
    const E = 'eye' + s,
      L = 'lid' + s,
      B = 'brow' + s,
      rot = [-(o.pitch || 0), o.yaw || 0, 0],
      sd = s[0] === 'L' ? 1 : -1;
    this.bone(E, p, at, rot).bone(L, p, at, rot);
    const M = this.B[this.ix[E]].rest,
      R3 = new T.Quaternion().setFromRotationMatrix(M),
      tf = v => new T.Vector3(...v).applyMatrix4(M).toArray(),
      keep = c => Object.assign([...lin(c)], { keep: 1 }),
      white = v => Object.assign([0.86, 0.86, 0.88].map(k => k * (0.82 + 0.18 * v[1])), { keep: 1 }),
      g0 = this.gold;
    this.gold = 0; // eyes stay eyes, also on a golden one
    this.q.ico(at, r, o.white ? keep(o.white) : white, this.W(E), { d: 1, m: [1.1, 0.03, 0] });
    const disc = (R, z, c, m, nn) => {
      const zz = z - (R * R) / (2 * r) - 0.002;
      for (let i = 0; i < nn; i++) {
        const a = (i / nn) * 6.2832,
          b = ((i + 1) / nn) * 6.2832;
        this.q.tri(tf([0, 0, z]), tf([Math.cos(a) * R, Math.sin(a) * R, zz]), tf([Math.cos(b) * R, Math.sin(b) * R, zz]), c, this.W(E), m);
      }
    };
    disc(r * (o.ir ?? 0.62), r * 1.02, keep(o.iris ?? 0x4a2c16), [1, 0, 0], 8);
    disc(r * (o.pr ?? 0.36), r * 1.045, keep(0x050406), [1.4, 0, 0], 7);
    this.q.quad(...[[-0.02, 0.18], [0.2, 0.18], [0.2, 0.4], [-0.02, 0.4]].map(([x, y]) => tf([x * r, y * r, r * 1.07])), Object.assign([1, 1, 1], { keep: 1 }), this.W(E), [0, 0.6, 0]);
    this.gold = g0;
    if (o.lid !== null)
      for (const t of icoFaces()) {
        if ((t[0][1] + t[1][1] + t[2][1]) / 3 < -0.06) continue;
        const k = r * 1.13;
        this.q.tri(...t.map(v => tf([v[0] * k, v[1] * k, v[2] * k])), this.col(o.lid ?? 0x888888), this.W(L), this.mt());
      }
    if (o.brow !== null && o.brow !== undefined) {
      const by = o.by ?? 1.25;
      this.bone(B, p, tf([0, r * by, r * 0.7]), rot);
      const X = new T.Vector3(1, -sd * 0.12, 0).normalize().applyQuaternion(R3),
        Y = new T.Vector3(sd * 0.12, 1, 0.1).normalize().applyQuaternion(R3);
      this.box(B, tf([0, r * by, r * 0.72]), [r * (o.bw ?? 1.9), r * (o.bh ?? 0.42), r * 0.5], o.brow, { x: X.toArray(), y: Y.toArray(), taper: [0.8, 0.7] });
    }
    return this;
  }
  done() {
    return { geo: this.q.build(true), B: this.B, ix: this.ix, tris: this.q.tris };
  }
}

// ---------- the living puppet ----------
let base;
const material = () => {
  base ||= flatMat({ ns: '9.' });
  const m = base.clone();
  // light is shared with the whole park, flash and fade are its own
  m.uniforms = { ...base.uniforms, uBlush: { value: 0 }, uFade: { value: 1 }, uFill: { value: 1 }, uFlash: { value: new T.Vector4(1, 1, 1, 0) } };
  return m;
};
export class Puppet {
  // K = result of Builder.done(), S = specification of the creature
  constructor(K, S = {}) {
    this.K = K;
    this.S = S;
    this.kind = 'potvora';
    this.human = false;
    this.def = {};
    this.H = { hs: 1 };
    const n = (this.n = K.B.length);
    this.bones = K.B.map(() => {
      const b = new T.Bone();
      b.matrixAutoUpdate = false;
      b.matrixWorldAutoUpdate = false;
      return b;
    });
    this.inv = K.B.map(b => b.rest.clone().invert());
    this.loc = K.B.map(b => (b.p < 0 ? b.rest.clone() : new T.Matrix4().multiplyMatrices(K.B[b.p].rest.clone().invert(), b.rest)));
    this.skel = new T.Skeleton(this.bones, this.inv);
    this.mesh = new T.SkinnedMesh(K.geo, material());
    this.mesh.frustumCulled = false;
    this.mesh.matrixAutoUpdate = false;
    this.mesh.bindMode = 'detached';
    this.mesh.bind(this.skel, I4);
    this.mesh.layers.enable(2);
    // nine numbers per bone: turn, move, scale; c = now, g = goal
    this.c = new Float32Array(n * 9);
    this.g = new Float32Array(n * 9);
    for (let i = 0; i < n * 9; i++) this.c[i] = this.g[i] = i % 9 > 5 ? 1 : 0;
    this.pos = V3();
    this.yaw = this.lastYaw = 0;
    this.air = 0;
    this.v = 0;
    this.t = Math.random() * 9;
    this.big = 1;
    this.fat = 0;
    this.rx = this.rz = 0; // lean of the whole body
    this.salto = 0;
    this.mid = (S.h || 1) * 0.5;
    this.sq = this.sqv = 0; // jelly
    this.lx = this.lxv = this.lz = this.lzv = 0; // wobble after a hit
    this.k = 18;
    this.weak = 0;
    this.dmg = 0;
    this.fl = 0;
    this.snap = 1;
    this.sink = 0;
    this.face = { open: 1, jaw: 0, look: null, brow: 0, browUp: 0, dizzy: 0, bulge: 0, talk: 0, tongue: 0, blush: 0, bl: 2, blink: 0 };
    // what the rest of the game expects from a body
    this.rig = { wp: [V3()] };
    this.ix = { Head: 0, Neck: 0 };
    this.actn = null;
    this.head = K.ix.head !== undefined ? 'head' : K.B[0].n;
  }
  play() {}
  do() {}
  setMode() {}
  has(n) {
    return this.K.ix[n] !== undefined;
  }
  // ---------- writing a pose: everything adds up, so a walk and a blow can run together ----------
  r(n, x = 0, y = 0, z = 0) {
    const i = this.K.ix[n];
    if (i === undefined) return;
    this.g[i * 9] += x;
    this.g[i * 9 + 1] += y;
    this.g[i * 9 + 2] += z;
  }
  o(n, x = 0, y = 0, z = 0) {
    const i = this.K.ix[n];
    if (i === undefined) return;
    this.g[i * 9 + 3] += x;
    this.g[i * 9 + 4] += y;
    this.g[i * 9 + 5] += z;
  }
  s(n, x = 1, y = x, z = x) {
    const i = this.K.ix[n];
    if (i === undefined) return;
    this.g[i * 9 + 6] *= x;
    this.g[i * 9 + 7] *= y;
    this.g[i * 9 + 8] *= z;
  }
  // ---------- physical answers ----------
  jelly(k) {
    this.sqv -= k;
  }
  wobble(x, z) {
    this.lxv += x;
    this.lzv += z;
  }
  flash(k = 0.7, r = 1, g = 1, b = 1) {
    this.fl = k;
    this.mesh.material.uniforms.uFlash.value.set(r, g, b, k);
  }
  // a point given in the rest pose that sticks to bone n, in world coordinates
  at(n, p, o = V3()) {
    const i = this.K.ix[n];
    return o.set(p[0], p[1], p[2]).applyMatrix4(M1.multiplyMatrices(this.bones[i].matrixWorld, this.inv[i]));
  }
  headTop(o = V3()) {
    return o.copy(this.rig.wp[0]).add(P2.set(0, (this.S.top ?? 0.35) * this.big, 0));
  }
  neck(o = V3()) {
    return o.copy(this.rig.wp[0]);
  }
  mouth(o = V3()) {
    return o.copy(this.rig.wp[0]);
  }
  rear(o = V3()) {
    return o.copy(this.pos);
  }
  hand(s, o = V3()) {
    return o.copy(this.rig.wp[0]);
  }
  update(dt, pose) {
    const g = this.g,
      c = this.c,
      n = this.n;
    this.t += dt;
    for (let i = 0; i < n * 9; i++) g[i] = i % 9 > 5 ? 1 : 0;
    pose && pose(this, dt);
    this.faces(dt);
    // the weak spot breathes, wounds pop out
    if (this.has('pink')) this.s('pink', 1 + (0.05 + 0.13 * this.weak) * Math.sin(this.t * (5 + this.weak * 6)) + 0.12 * this.weak);
    for (let i = 1; i < 4; i++) if (this.has('d' + i)) this.s('d' + i, this.dmg >= i ? 1 : 0.001);
    const k = this.snap ? 1 : 1 - Math.exp(-this.k * dt);
    this.snap = 0;
    for (let i = 0; i < n * 9; i++) c[i] += (g[i] - c[i]) * k;
    // springs in small steps, so a slow phone does not explode them
    for (let left = Math.min(dt, 0.1); left > 0; left -= 0.012) {
      const h = Math.min(left, 0.012);
      this.sqv += (-260 * this.sq - 13 * this.sqv) * h;
      this.sq += this.sqv * h;
      this.lxv += (-150 * this.lx - 8 * this.lxv) * h;
      this.lx += this.lxv * h;
      this.lzv += (-150 * this.lz - 8 * this.lzv) * h;
      this.lz += this.lzv * h;
    }
    if (this.fl > 0) {
      this.fl = Math.max(0, this.fl - dt * 7);
      this.mesh.material.uniforms.uFlash.value.w = this.fl;
    }
    const sq = clamp(this.sq, -0.55, 0.6),
      b = this.big;
    // root: place, heading, lean, somersault around the middle of the body
    Q1.setFromEuler(E1.set(0, this.yaw, 0, 'YXZ'));
    Q2.setFromEuler(E1.set(this.rx + clamp(this.lx, -0.7, 0.7), 0, this.rz + clamp(this.lz, -0.7, 0.7), 'YXZ'));
    M3.compose(P1.set(this.pos.x, this.pos.y + this.air - this.sink, this.pos.z), Q1.multiply(Q2), P2.set(b * (1 - sq * 0.5), b * (1 + sq), b * (1 - sq * 0.5)));
    if (this.salto) {
      M3.multiply(M2.makeTranslation(0, this.mid, 0));
      M3.multiply(M2.makeRotationX(this.salto));
      M3.multiply(M2.makeTranslation(0, -this.mid, 0));
    }
    for (let i = 0; i < n; i++) {
      const j = i * 9,
        p = this.K.B[i].p,
        W = this.bones[i].matrixWorld;
      W.multiplyMatrices(p < 0 ? M3 : this.bones[p].matrixWorld, this.loc[i]);
      M2.compose(P1.set(c[j + 3], c[j + 4], c[j + 5]), Q1.setFromEuler(E1.set(c[j], c[j + 1], c[j + 2], 'YXZ')), P2.set(c[j + 6], c[j + 7], c[j + 8]));
      W.multiply(M2);
    }
    this.rig.wp[0].setFromMatrixPosition(this.bones[this.K.ix[this.head]].matrixWorld);
    this.skel.update();
  }
  // eyes follow, lids blink, brows talk
  faces(dt) {
    const F = this.face,
      X = this.K.ix;
    F.bl -= dt;
    if (F.bl < 0) {
      F.bl = 1.2 + Math.random() * 3.4;
      F.blink = 1;
    }
    F.blink = Math.max(0, F.blink - dt * 7);
    F.talk = Math.max(0, F.talk - dt);
    for (const [s, sd] of SIDES) {
      const i = X['eye' + s];
      if (i === undefined) continue;
      let y = Math.sin(this.t * 0.7) * 0.15,
        p = 0;
      if (F.look) {
        M2.multiplyMatrices(this.bones[this.K.B[i].p].matrixWorld, this.loc[i]).invert();
        P1.copy(F.look).applyMatrix4(M2);
        y = clamp(Math.atan2(P1.x, Math.max(0.05, P1.z)), -0.62, 0.62);
        p = clamp(-Math.atan2(P1.y, Math.hypot(P1.x, P1.z)), -0.5, 0.5);
      }
      const dz = F.dizzy,
        a = this.t * (sd > 0 ? 6.1 : -7.3),
        jit = F.bulge > 0.5 ? (Math.random() - 0.5) * 0.14 : 0;
      this.r('eye' + s, p * (1 - dz) + Math.sin(a) * 0.6 * dz + jit, y * (1 - dz) + Math.cos(a) * 0.6 * dz + jit, 0);
      this.s('eye' + s, 1 + F.bulge * 0.35);
      this.s('lid' + s, 1 + F.bulge * 0.35);
      const cl = clamp(Math.max(F.blink > 0.5 ? (1 - F.blink) * 2 : F.blink * 2, 1 - F.open));
      this.r('lid' + s, -1.2 + 1.85 * cl, 0, 0);
      const h = this.S.h || 1;
      this.r('brow' + s, 0, 0, -sd * F.brow * 0.5);
      this.o('brow' + s, 0, (F.browUp * 0.05 - Math.max(0, F.brow) * 0.018) * h, 0);
    }
    this.r('jaw', clamp(F.jaw + (F.talk > 0 ? Math.abs(Math.sin(this.t * 17)) * 0.4 : 0)) * (this.S.jaw ?? 0.6), 0, 0);
  }
  dispose() {
    this.mesh.removeFromParent();
    this.mesh.material.dispose();
    this.skel.dispose();
  }
  // freezes the pose into an ordinary geometry (cargo, trophies)
  bake() {
    const G = this.K.geo,
      p = G.attributes.position,
      si = G.attributes.skinIndex,
      sw = G.attributes.skinWeight,
      N = p.count,
      out = new Float32Array(N * 3),
      S = this.bones.map((b, i) => new T.Matrix4().multiplyMatrices(b.matrixWorld, this.inv[i])),
      v = V3(),
      a = V3();
    for (let i = 0; i < N; i++) {
      a.set(0, 0, 0);
      for (let k = 0; k < 4; k++) {
        const w = sw.getComponent(i, k);
        if (w) a.addScaledVector(v.fromBufferAttribute(p, i).applyMatrix4(S[si.getComponent(i, k)]), w);
      }
      out[i * 3] = a.x;
      out[i * 3 + 1] = a.y;
      out[i * 3 + 2] = a.z;
    }
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.BufferAttribute(out, 3));
    g.setAttribute('aC', G.attributes.aC);
    g.setAttribute('aM', G.attributes.aM);
    g.computeBoundingSphere();
    g.computeBoundingBox();
    return g;
  }
}
