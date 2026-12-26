// Rag doll: 13 points held together by sticks. It starts from the very picture in which the blow caught him, so nothing snaps.
// No dice in here: the same blow into the same body always gives the same flight. One phone decides, the others play the same thing.
import * as T from 'three';
import { ik2 } from '../rig.js';
import { G, clamp, smooth } from '../actors.js';
import { kit, YY } from './body.js';
import { every, fx, sample } from '../audio.js';
const { sin, cos, min, max, abs, hypot, sqrt, sign, PI } = Math;
const N = 13,
  HL = 0,
  HR = 1,
  SL = 2,
  SR = 3,
  HD = 4,
  EL = 5,
  ER = 6,
  ML = 7,
  MR = 8,
  KL = 9,
  KR = 10,
  FL = 11,
  FR = 12;
const GRAV = 11.5,
  M = [ML, MR, FL, FR],
  B = [EL, ER, KL, KR];
const V = () => new T.Vector3(),
  Qn = () => new T.Quaternion();
const X = V(),
  Y = V(),
  Z = V(),
  Hm = V(),
  Sm = V(),
  t1 = V(),
  h1 = V(),
  M4 = new T.Matrix4(),
  QF = Qn(),
  Qh = Qn(),
  Qc = Qn(),
  Qt = Qn(),
  Qu = Qn(),
  Qd = Qn(),
  obs = [];
// orientation of a frame given by left, right and the way from the hips to the shoulders
function frame(l, r, h, s, q) {
  X.subVectors(l, r);
  Y.subVectors(s, h).normalize();
  Z.crossVectors(X, Y);
  if (Z.lengthSq() < 1e-8) Z.set(0, 0, 1);
  Z.normalize();
  X.crossVectors(Y, Z);
  return q.setFromRotationMatrix(M4.makeBasis(X, Y, Z));
}
// sticks, thickness and rest frames of one model
function build(a) {
  const k = kit(a);
  if (k.rag) return k.rag;
  const r = a.rig,
    ix = a.ix,
    L = k.L,
    bones = [L[2][0], L[3][0], L[0][0], L[1][0], ix.Head, L[0][1], L[1][1], L[0][2], L[1][2], L[2][1], L[3][1], L[2][2], L[3][2]],
    p = bones.map(i => r.bp[i].clone()),
    hs = a.H.hs || 1;
  const up = k.human ? new T.Vector3(0, 0.125 * hs, 0) : new T.Vector3(0, 0.02, 0.08 * hs);
  p[HD].add(up);
  const d = (i, j) => p[i].distanceTo(p[j]),
    R = {
      bones,
      up,
      // i, j, length, stiffness, 1 = only pushes apart
      st: [],
      rad: k.human ? [0.12, 0.12, 0.11, 0.11, 0.13 * hs, 0.05, 0.05, 0.05, 0.05, 0.07, 0.07, 0.07, 0.07] : null,
      h: V().addVectors(p[HL], p[HR]).multiplyScalar(0.5),
      s: V().addVectors(p[SL], p[SR]).multiplyScalar(0.5),
      qh: Qn(),
      qc: Qn(),
      root: V(),
      nk: V(),
    };
  if (!R.rad) {
    const q = a.H.r * 0.8,
      l = 0.03;
    R.rad = [q, q, q, q, 0.09 * hs, l, l, l, l, l, l, l, l];
  } else {
    const b = (k.belly || 0) * 0.04;
    for (let i = 0; i < 4; i++) R.rad[i] += b;
  }
  frame(p[HL], p[HR], R.h, R.s, R.qh).invert();
  frame(p[SL], p[SR], R.h, R.s, R.qc).invert();
  R.root.copy(r.bp[0]).sub(R.h);
  R.nk.copy(p[HD]).sub(R.s);
  const S = (i, j, w = 1, f = 1, o = 0) => R.st.push(i, j, d(i, j) * f, w, o);
  S(HL, HR);
  S(SL, SR);
  S(HL, SL);
  S(HR, SR);
  S(HL, SR, 0.55);
  S(HR, SL, 0.55);
  S(HD, SL);
  S(HD, SR);
  S(HD, HL, 0.5, 0.82, 1);
  S(HD, HR, 0.5, 0.82, 1);
  const lim = (A, B, C, far) => {
    S(A, B);
    S(B, C);
    const l = d(A, B) + d(B, C);
    R.st.push(A, C, l * 0.42, 0.7, 1); // an elbow and a knee never fold completely
    if (far >= 0) R.st.push(B, far, d(A, far) * 0.62, 0.6, 1); // a knee does not go through the chest
  };
  lim(SL, EL, ML, -1);
  lim(SR, ER, MR, -1);
  lim(HL, KL, FL, SL);
  lim(HR, KR, FR, SR);
  R.st.push(KL, KR, 0.14 * (k.human ? 1 : 0.7), 0.5, 1, FL, FR, 0.12 * (k.human ? 1 : 0.7), 0.5, 1);
  R.arm = d(SL, EL) + d(EL, ML);
  R.leg = d(HL, KL) + d(KL, FL);
  R.len = R.h.distanceTo(R.s);
  R.thick = (R.rad[0] + R.rad[2]) / 2;
  R.human = k.human;
  return (k.rag = R);
}
const MU = { asfalt: 0.34, trava: 0.5, listi: 0.42, hlina: 0.46 };
export class Rag {
  constructor() {
    this.p = new Float32Array(N * 3);
    this.o = new Float32Array(N * 3);
    this.v = new Float32Array(N * 3);
    this.fw = V();
    this.up = V();
    this.c = V(); // middle of the trunk
    this.cv = V(); // its speed
    this.ev = V();
    this.l0 = new Float32Array(40);
  }
  // o: spin (turns forward, radians per second), style, hold (seconds he stays down), quick (a player)
  start(g, b, vx, vy, vz, o = {}) {
    const a = b.a,
      R = (this.R = build(a)),
      p = this.p,
      r = a.rig;
    Object.assign(this, { g, b, a, t: 0, mode: 'let', mt: 0, bn: 0, gr: 0, rest: 0, gt: 0, sat: 0, leaves: 0, ex: 0, air: 1, done: 0, hold: o.hold || 0, quick: !!o.quick, by: o.by || null, style: o.style ?? 0, top: 0, imp: 0, frz: 0, dom: 0, ph: (b.i || 0) % 6, tree: null, out: null, slide: 0 });
    for (let i = 0; i < N; i++) {
      t1.copy(r.wp[R.bones[i]]);
      if (i === HD) t1.add(X.copy(R.up).applyQuaternion(Qt.copy(r.bq[a.ix.Head]).invert().premultiply(r.wq[a.ix.Head])));
      p[i * 3] = t1.x;
      p[i * 3 + 1] = t1.y;
      p[i * 3 + 2] = t1.z;
    }
    if (hypot(p[0] - b.pos.x, p[2] - b.pos.z) > 3.5 || !(p[1] === p[1])) this.stand();
    // the sticks grow from the pose he is in to their real length, otherwise he would jump by himself
    for (let i = 0; i < R.st.length; i += 5) {
      const u = R.st[i] * 3,
        w = R.st[i + 1] * 3,
        l = hypot(p[u] - p[w], p[u + 1] - p[w + 1], p[u + 2] - p[w + 2]);
      this.l0[i / 5] = R.st[i + 4] ? min(l, R.st[i + 2]) : l;
    }
    this.gather();
    const s = hypot(vx, vz),
      dx = s > 0.01 ? vx / s : sin(b.yaw),
      dz = s > 0.01 ? vz / s : cos(b.yaw),
      w = o.spin ?? 2 + vy * 0.7,
      wy = (((b.i || 0) % 5) - 2) * 0.7;
    for (let i = 0; i < N; i++) {
      const x = p[i * 3] - this.c.x,
        y = p[i * 3 + 1] - this.c.y,
        z = p[i * 3 + 2] - this.c.z,
        j = i * 3;
      // speed of the whole plus the turn around the axis across the way
      this.v[j] = vx + dx * w * y + wy * z;
      this.v[j + 1] = vy - w * (dx * x + dz * z);
      this.v[j + 2] = vz + dz * w * y - wy * x;
    }
    this.cv.set(vx, vy, vz);
    this.lx = b.pos.x;
    this.lz = b.pos.z;
    this.surf = g.W.surface(this.c.x, this.c.z);
    a.rag = b.rag = this;
    a.stage = null;
    a.pn = null;
    a.snT = 0;
    return this;
  }
  // a body whose picture does not exist yet: stand him in his place
  stand() {
    const R = this.R,
      a = this.a,
      b = this.b,
      s = sin(b.yaw),
      c = cos(b.yaw);
    for (let i = 0; i < N; i++) {
      const q = a.rig.bp[R.bones[i]];
      this.p[i * 3] = b.pos.x + q.x * c + q.z * s;
      this.p[i * 3 + 1] = b.pos.y + q.y + (i === HD ? R.up.y : 0);
      this.p[i * 3 + 2] = b.pos.z - q.x * s + q.z * c;
    }
  }
  get(i, o) {
    return o.set(this.p[i * 3], this.p[i * 3 + 1], this.p[i * 3 + 2]);
  }
  mid(i, j, o) {
    const p = this.p;
    return o.set((p[i * 3] + p[j * 3]) / 2, (p[i * 3 + 1] + p[j * 3 + 1]) / 2, (p[i * 3 + 2] + p[j * 3 + 2]) / 2);
  }
  // middle, directions of the trunk
  gather() {
    this.mid(HL, HR, Hm);
    this.mid(SL, SR, Sm);
    this.c.addVectors(Hm, Sm).multiplyScalar(0.5);
    this.up.subVectors(Sm, Hm).normalize();
    this.get(HL, t1);
    this.get(HR, h1);
    frame(t1, h1, Hm, Sm, QF);
    Qh.copy(QF).multiply(this.R.qh);
    this.fw.set(0, 0, 1).applyQuaternion(Qh);
  }
  shift(x, y, z) {
    for (let j = 0; j < N * 3; j += 3) {
      this.p[j] += x;
      this.p[j + 1] += y;
      this.p[j + 2] += z;
    }
  }
  push(x, y, z) {
    for (let j = 0; j < N * 3; j += 3) {
      this.v[j] += x;
      this.v[j + 1] += y;
      this.v[j + 2] += z;
    }
  }
  slow(k) {
    for (let j = 0; j < N * 3; j++) this.v[j] *= k;
  }
  // moves a point towards a place (muscles, or a hand stuck to a tree)
  pull(i, x, y, z, k) {
    const j = i * 3;
    this.p[j] += (x - this.p[j]) * k;
    this.p[j + 1] += (y - this.p[j + 1]) * k;
    this.p[j + 2] += (z - this.p[j + 2]) * k;
  }
  // place given in the frame of the trunk, measured from joint i
  limb(m, i, x, y, z, k) {
    t1.set(x, y, z).applyQuaternion(Qh);
    const j = i * 3;
    this.pull(m, this.p[j] + t1.x, this.p[j + 1] + t1.y, this.p[j + 2] + t1.z, k);
  }
  // waving must not lift him: whatever the arms and legs gain, the whole body gives back
  muscles(h) {
    const p = this.p;
    let x = 0,
      y = 0,
      z = 0;
    for (let j = 0; j < N * 3; j += 3) {
      x += p[j];
      y += p[j + 1];
      z += p[j + 2];
    }
    this.wave(h);
    for (let j = 0; j < N * 3; j += 3) {
      x -= p[j];
      y -= p[j + 1];
      z -= p[j + 2];
    }
    this.shift(x / N, y / N, z / N);
  }
  wave(h) {
    const R = this.R,
      A = R.arm * 0.95,
      L = R.leg * 0.95,
      // wide awake in the air, a sack after the first real blow
      k = (this.bn ? 0.1 : 0.3) * clamp(h * 60, 0, 1.4) * min(1, this.t * 4) * (this.gr > 0.12 ? 0 : 1);
    const f = this.t * 15 + this.ph,
      a = this.a;
    if (k > 0.01) {
      if (!R.human) {
        // four legs run in the air
        for (let i = 0; i < 2; i++) {
          const s = i ? -1 : 1;
          this.limb(ML + i, SL + i, s * 0.03, -A * 0.75 + cos(f + i * 0.9) * A * 0.18, sin(f + i * 0.9) * A * 0.65, k);
          this.limb(FL + i, HL + i, s * 0.03, -L * 0.75 - cos(f + i * 0.9) * L * 0.18, -sin(f + i * 0.9) * L * 0.65, k);
        }
      } else if (this.style === 3) {
        // composed even in flight: arms along the body, knees together
        for (let i = 0; i < 2; i++) {
          const s = i ? -1 : 1;
          this.limb(ML + i, SL + i, s * 0.05, -A, 0.06, k);
          this.limb(FL + i, HL + i, 0, -L, 0, k);
        }
      } else if (this.style === 2) {
        // a star
        for (let i = 0; i < 2; i++) {
          const s = i ? -1 : 1;
          this.limb(ML + i, SL + i, s * A * 0.8, A * 0.5 + sin(f * 1.4 + i) * 0.08, 0, k);
          this.limb(FL + i, HL + i, s * L * 0.55, -L * 0.78, sin(f * 1.4 + i * 3) * 0.08, k);
        }
      } else {
        // windmill with the arms, the legs still run for the tram
        const wm = this.style === 1 ? 0 : 1;
        for (let i = 0; i < 2; i++) {
          const s = i ? -1 : 1,
            u = f + i * PI;
          if (wm) this.limb(ML + i, SL + i, s * 0.16, sin(u) * A * 0.85, cos(u) * A * 0.85, k);
          else this.limb(ML + i, SL + i, s * 0.1, A * 0.25 + sin(u) * 0.1, A * 0.85, k);
          this.limb(FL + i, HL + i, s * 0.04, -L * 0.7 + max(0, cos(u)) * L * 0.25, sin(u) * L * 0.6, k);
        }
      }
    }
    // the owner may fall, the beer may not
    if (R.human && a.beer) {
      const j = SL * 3;
      this.pull(ML, this.p[j] + this.fw.x * 0.1, max(this.p[j + 1] + A * 0.7, this.gy + 0.3), this.p[j + 2] + this.fw.z * 0.1, 0.4);
    }
  }
  solve(n) {
    const p = this.p,
      st = this.R.st,
      l0 = this.l0,
      u = min(1, this.t * 3);
    for (let q = 0; q < n; q++)
      for (let s = 0; s < st.length; s += 5) {
        const i = st[s] * 3,
          j = st[s + 1] * 3,
          L = l0[s / 5] + (st[s + 2] - l0[s / 5]) * u;
        const x = p[j] - p[i],
          y = p[j + 1] - p[i + 1],
          z = p[j + 2] - p[i + 2],
          d2 = x * x + y * y + z * z;
        if (st[s + 4] && d2 >= L * L) continue;
        const d = sqrt(d2) || 1e-4;
        // the trunk is heavier than hands and feet
        const wi = st[s] < 4 ? 0.6 : st[s] === HD ? 0.8 : 1.3,
          wj = st[s + 1] < 4 ? 0.6 : st[s + 1] === HD ? 0.8 : 1.3,
          k = ((d - L) / d) * st[s + 3],
          a = (k * wi) / (wi + wj),
          b = (k * wj) / (wi + wj);
        p[i] += x * a;
        p[i + 1] += y * a;
        p[i + 2] += z * a;
        p[j] -= x * b;
        p[j + 1] -= y * b;
        p[j + 2] -= z * b;
      }
  }
  step(dt) {
    const g = this.g,
      b = this.b,
      W = g.W;
    if (this.frz > 0) {
      this.frz -= dt;
      return;
    }
    this.t += dt;
    this.mt += dt;
    // somebody else moved him: the leash, or the phone that decides
    const ex = b.pos.x - this.lx,
      ez = b.pos.z - this.lz;
    if (ex * ex + ez * ez > 1e-7) this.shift(ex, 0, ez);
    const n = max(1, Math.ceil(dt * 70)),
      h = dt / n;
    this.surf = W.surface(this.c.x, this.c.z);
    for (let i = 0; i < n && !this.done; i++) this.sub(h);
    this.gather();
    b.pos.x = this.lx = this.c.x;
    b.pos.z = this.lz = this.c.z;
    b.pos.y = W.height(b.pos.x, b.pos.z);
  }
  sub(h) {
    const p = this.p,
      o = this.o,
      v = this.v,
      R = this.R,
      G_ = G.height,
      fly = this.mode === 'let';
    this.h = h;
    o.set(p);
    this.gather();
    this.gy = G_(this.c.x, this.c.z);
    const e = 0.4,
      mu = MU[this.surf] ?? 0.5,
      sx = (G_(this.c.x + e, this.c.z) - G_(this.c.x - e, this.c.z)) / (2 * e),
      sz = (G_(this.c.x, this.c.z + e) - G_(this.c.x, this.c.z - e)) / (2 * e);
    for (let j = 0; j < N * 3; j += 3) {
      v[j + 1] -= GRAV * h;
      p[j] += v[j] * h;
      p[j + 1] += v[j + 1] * h;
      p[j + 2] += v[j + 2] * h;
    }
    this.muscles(h);
    if (!fly) this[this.mode](h);
    this.solve(4);
    if (this.mode === 'let') this.walls();
    // ground
    let touch = 0,
      deep = 0;
    for (let i = 0; i < N; i++) {
      const j = i * 3,
        y = G_(p[j], p[j + 2]) + R.rad[i];
      if (p[j + 1] >= y || (this.mode === 'zabod' && i === HD) || this.mode === 'ker') continue;
      if (i < 5) {
        touch = 1;
        deep = max(deep, -(p[j + 1] - o[j + 1]) / h);
      }
      p[j + 1] = y;
      // friction, and the hill pulls
      const f = i < 5 ? 1 : 0.55,
        wx = (p[j] - o[j]) / h - sx * GRAV * 0.8 * h,
        wz = (p[j + 2] - o[j + 2]) / h - sz * GRAV * 0.8 * h,
        s = hypot(wx, wz),
        q = s > 0 ? max(0, 1 - (mu * f * GRAV * 1.6 * h) / s) : 0;
      p[j] = o[j] + wx * q * h;
      p[j + 2] = o[j + 2] + wz * q * h;
    }
    const dr = 1 - (touch ? 1.6 : 0.12) * h;
    let cx = 0,
      cy = 0,
      cz = 0;
    for (let j = 0; j < N * 3; j++) v[j] = clamp(((p[j] - o[j]) / h) * dr, -26, 26);
    for (let i = 0; i < 4; i++) {
      cx += v[i * 3] / 4;
      cy += v[i * 3 + 1] / 4;
      cz += v[i * 3 + 2] / 4;
    }
    if (this.ex) {
      // he has just let go: no spring in him, only the given speed
      this.ex = 0;
      for (let j = 0; j < N * 3; j += 3) {
        v[j] = this.ev.x;
        v[j + 1] = this.ev.y;
        v[j + 2] = this.ev.z;
      }
    }
    this.cv.set(cx, cy, cz);
    this.gr = touch ? this.gr + h : 0;
    if (this.mode === 'let') this.landing(touch, deep, h);
  }
  landing(touch, deep, h) {
    const g = this.g,
      s = hypot(this.cv.x, this.cv.z),
      c = this.c;
    if (!touch) {
      this.air += h;
      this.top = max(this.top, c.y - this.gy);
      const k = this.air > 0.1 && this.cv.y < 1 && c.y - this.gy < 2 && g.bushAt?.(c.x, c.z);
      if (k && s + abs(this.cv.y) > 3.5) return this.go('ker', k);
      return;
    }
    if (this.air > 0.12 && deep > 1.2) {
      this.imp = deep;
      const soft = this.surf !== 'asfalt',
        hy = this.p[HD * 3 + 1];
      // straight down on his head into the lawn: he stays planted there
      if (!this.bn && this.R.human && soft && this.up.y < -0.6 && hy < c.y - 0.2 && deep > 4.2) return this.go('zabod');
      // bottom first: he lands sitting, as if he had meant it
      if (this.R.human && this.up.y > 0.72 && this.a.kind === 'biped' && deep > 2.5 && s < 5) {
        g.thud?.(this, deep);
        this.sat = 1;
        this.done = 1;
        return;
      }
      g.thud?.(this, deep);
      // a cartoon bounces: the whole body, lower every time
      const up = this.bn < 3 ? min(4.2, deep * (soft ? 0.36 : 0.42)) : 0;
      if (up > 0.9) this.push(this.cv.x * 0.04, up, this.cv.z * 0.04);
      this.bn++;
    }
    this.air = 0;
    this.gt += h; // time on the ground: nobody trembles against a tree for ever
    if (s > 1.6) {
      this.slide += s * h;
      g.scrape?.(this, s);
    }
    if (s + abs(this.cv.y) < 0.75) this.rest += h;
    else this.rest = max(0, this.rest - h * 0.5);
    if ((this.rest > (this.quick ? 0.16 : 0.5) && this.t > this.hold) || (s < 2.5 && this.gt > max(this.quick ? 0.9 : 2.2, this.hold)) || this.t > 7) this.done = 1;
  }
  // trees and houses
  walls() {
    const g = this.g,
      W = g.W,
      c = t1;
    this.mid(HL, SR, c);
    const y = c.y - G.height(c.x, c.z),
      s = hypot(this.cv.x, this.cv.z);
    if (s > 0.3) {
      W.near(c.x, c.z, 0.36, obs);
      for (const o of obs) {
        if (o.bush || o.h < y) continue;
        const dx = c.x - o.x,
          dz = c.z - o.z,
          d = hypot(dx, dz) || 1,
          vn = (this.cv.x * dx + this.cv.z * dz) / d;
        if (vn < -4.6 && this.R.human) return this.go('splat', { x: o.x, z: o.z, r: o.r, nx: dx / d, nz: dz / d, y: clamp(y, 0.75, 2.6), tree: o.tree });
        const m = o.r + 0.24 - d;
        if (m > 0) {
          this.shift((dx / d) * m, 0, (dz / d) * m);
          if (vn < 0) this.kick((-dx / d) * vn * 1.45, (-dz / d) * vn * 1.45, abs(vn));
        }
      }
    }
    const x = c.x,
      z = c.z;
    c.y = 0;
    const hit = W.collide(c, 0.26, max(0.7, y));
    if (hit > 0) {
      const dx = c.x - x,
        dz = c.z - z,
        d = hypot(dx, dz);
      if (d < 1e-4) return;
      const vn = (this.cv.x * dx + this.cv.z * dz) / d;
      if (vn < -4.6 && this.R.human && W.dist(c.x, c.z) < 0.6) return this.go('splat', { x: c.x - (dx / d) * 0.3, z: c.z - (dz / d) * 0.3, r: 0, nx: dx / d, nz: dz / d, y: clamp(y, 0.75, 2.6), wall: 1 });
      this.shift(dx, 0, dz);
      if (vn < 0) this.kick((-dx / d) * vn * 1.45, (-dz / d) * vn * 1.45, abs(vn));
    }
  }
  // a push that must survive the end of the step, so it goes into the old place as well
  kick(x, z, s) {
    const h = this.h;
    for (let j = 0; j < N * 3; j += 3) {
      this.o[j] -= x * h;
      this.o[j + 2] -= z * h;
    }
    if (s > 2.5) this.g.thud?.(this, s, 1);
  }
  free(x, y, z) {
    this.mode = 'let';
    this.mt = 0;
    this.air = 0.2;
    this.style = 4;
    this.ex = 1;
    this.ev.set(x, y, z);
  }
  go(m, q) {
    this.mode = m;
    this.mt = 0;
    this.q = q;
    this.bn++;
    const c = this.c,
      s = hypot(this.cv.x, this.cv.z) || 1;
    this.dx = this.cv.x / s;
    this.dz = this.cv.z / s;
    this.hx = this.p[HD * 3];
    this.hz = this.p[HD * 3 + 2];
    if (m === 'splat') {
      // which side of him met the tree first
      this.sd = this.fw.x * q.nx + this.fw.z * q.nz < 0 ? 1 : -1;
      this.sy = q.y;
    }
    if (m === 'ker') {
      const x = c.x - q.x,
        z = c.z - q.z,
        d = hypot(x, z);
      // from above into the middle: the shoes point back where he flew from
      this.nx = d > 0.4 ? x / d : -this.dx;
      this.nz = d > 0.4 ? z / d : -this.dz;
      this.sy = clamp(c.y - this.gy, 0.65, min(1.25, q.h * 0.55));
    }
    this.slow(0.15);
    this.g.stuck?.(this, m, c);
  }
  // spread over the trunk like a pancake, then slowly down
  splat(h) {
    const q = this.q,
      R = this.R,
      k = min(1, h * 26),
      t = this.mt,
      w = q.r + 0.13,
      cx = q.x + q.nx * w,
      cz = q.z + q.nz * w,
      px = q.nz,
      pz = -q.nx,
      sd = this.sd;
    if (t > 0.55) {
      const u = min(1.5, 0.25 + (t - 0.55) * 1.1);
      this.sy -= u * h;
      if (every('sq' + (this.b.i ?? this.b.kind), 0.26)) this.g.squeak?.(this, u);
    }
    const gy = G.height(cx, cz),
      y = gy + this.sy,
      l = R.len / 2,
      tr = sin(t * 38) * max(0, 0.05 - t * 0.12); // he still trembles from the blow
    // left and right swap when he sticks there with his back
    const s = sd * 0.5 * hypot(this.p[HL * 3] - this.p[HR * 3], this.p[HL * 3 + 2] - this.p[HR * 3 + 2]);
    const W2 = max(0.09, abs(s));
    this.pull(HL, cx - px * W2 * sd, y - l, cz - pz * W2 * sd, k);
    this.pull(HR, cx + px * W2 * sd, y - l, cz + pz * W2 * sd, k);
    this.pull(SL, cx - px * 0.17 * sd + px * tr, y + l, cz - pz * 0.17 * sd + pz * tr, k);
    this.pull(SR, cx + px * 0.17 * sd + px * tr, y + l, cz + pz * 0.17 * sd + pz * tr, k);
    const wr = q.wall ? 0 : q.r + 0.06,
      A = R.arm * 0.86,
      L = R.leg * 0.86;
    for (let i = 0; i < 2; i++) {
      const e = (i ? 1 : -1) * sd;
      // hands around the trunk, or flat on the wall
      this.pull(ML + i, cx + px * e * (q.wall ? A : min(A, q.r + 0.3)) - q.nx * wr, y + l + A * 0.35, cz + pz * e * (q.wall ? A : min(A, q.r + 0.3)) - q.nz * wr, k);
      this.pull(FL + i, cx + px * e * (q.wall ? 0.3 : min(0.34, q.r + 0.22)) - q.nx * wr * 0.8, max(gy + 0.06, y - l - L * 0.72), cz + pz * e * (q.wall ? 0.3 : min(0.34, q.r + 0.22)) - q.nz * wr * 0.8, k);
    }
    this.pull(HD, cx + q.nx * 0.03, y + l + 0.24, cz + q.nz * 0.03, k);
    if (this.sy < R.leg * 0.5 + 0.12 + l) {
      this.free(q.nx * 1.5, 0.4, q.nz * 1.5);
    }
  }
  // head in the lawn, legs in the air
  zabod(h) {
    const t = this.mt,
      k = min(1, h * 22),
      R = this.R,
      gy = G.height(this.hx, this.hz),
      f = t * 17,
      lean = sin(t * 9) * 0.05;
    this.pull(HD, this.hx, gy - 0.03, this.hz, 1);
    const y0 = gy + 0.2;
    // the trunk stands on the neck
    const px = this.dz,
      pz = -this.dx;
    for (let i = 0; i < 2; i++) {
      const e = i ? -1 : 1;
      this.pull(SL + i, this.hx + px * e * 0.17, y0, this.hz + pz * e * 0.17, k * 0.6);
      this.pull(HL + i, this.hx + px * e * 0.1 + this.dx * lean, y0 + R.len, this.hz + pz * e * 0.1 + this.dz * lean, k * 0.6);
      const j = (HL + i) * 3,
        u = f + i * PI;
      // legs look for the ground
      this.pull(FL + i, this.p[j] + this.dx * sin(u) * 0.34, this.p[j + 1] + R.leg * 0.72 + cos(u) * 0.08, this.p[j + 2] + this.dz * sin(u) * 0.34, k * 0.9);
      // hands push against the lawn
      const pu = t > 0.75 ? 0.05 + abs(sin(t * 12)) * 0.05 : 0.05;
      this.pull(ML + i, this.hx + px * e * 0.36, gy + pu, this.hz + pz * e * 0.36, k * 0.7);
    }
    if (t > (this.quick ? 0.95 : 1.7)) {
      this.free(this.dx * 1.6, 1.8, this.dz * 1.6);
      this.g.plop?.(this);
    }
  }
  // only the shoes stick out of the bush, on the side he came from
  ker(h) {
    const t = this.mt,
      q = this.q,
      R = this.R,
      k = min(1, h * 10),
      dl = R.human ? 1 : 0.6,
      w = q.r * 0.74 - max(0, 0.25 - t) * 0.8, // dives in and settles
      nx = this.nx,
      nz = this.nz,
      cx = q.x + nx * w,
      cz = q.z + nz * w,
      y = G.height(cx, cz) + this.sy,
      f = t * 15;
    for (let i = 0; i < 2; i++) {
      const e = i ? -1 : 1,
        kick = t > 0.7 ? sin(f + i * PI) * 0.2 : 0;
      this.pull(SL + i, cx - nx * 0.3 * dl - nz * e * 0.15 * dl, y - 0.16 * dl, cz - nz * 0.3 * dl + nx * e * 0.15 * dl, k);
      this.pull(HL + i, cx + nx * 0.12 * dl - nz * e * 0.09 * dl, y, cz + nz * 0.12 * dl + nx * e * 0.09 * dl, k);
      const j = (HL + i) * 3;
      this.pull(FL + i, this.p[j] + nx * R.leg * 0.82, this.p[j + 1] + R.leg * 0.45 + kick, this.p[j + 2] + nz * R.leg * 0.82, k * 1.4);
    }
    if (t > 0.7 && every('kr' + (this.b.i ?? this.b.kind), 0.3)) this.g.rustle?.(q, 3, cx, y, cz);
    if (t > (this.quick ? 1.1 : 1.9)) {
      this.free(nx * 2.6, 1.2, nz * 2.6);
      this.g.rustle?.(q, 12, cx, y, cz);
      this.leaves = 1;
    }
  }
  // the picture
  show(a, dt) {
    const R = this.R,
      r = a.rig,
      ix = a.ix,
      k = kit(a),
      F = a.face;
    this.gather(); // Qh, Hm, Sm
    this.get(SL, t1);
    this.get(SR, h1);
    Qc.copy(frame(t1, h1, Hm, Sm, QF)).multiply(R.qc);
    r.wp[0].copy(R.root).applyQuaternion(Qh).add(Hm);
    if (R.human) {
      r.wq[0].copy(Qh).multiply(r.bq[0]);
      for (let i = 1; i < 20; i++) r.r[i].copy(r.r0[i]);
      for (let i = 1; i < 4; i++) {
        r.fkOne(i);
        r.setWorldQ(i, Qt.copy(Qh).slerp(Qc, i / 3).multiply(r.bq[i]));
      }
      r.fk(4);
    } else {
      r.wq[0].copy(Qh).multiply(r.bq[0]);
      for (const i of k.bones) if (i) r.r[i].copy(r.r0[i]);
      r.r[ix.Tail].setFromAxisAngle(YY, sin(a.t * 14) * 0.4);
      r.fk(1);
    }
    // the head follows its own point: heavy, always a little late
    this.get(HD, t1).sub(Sm).normalize();
    h1.copy(R.nk).applyQuaternion(Qc).normalize();
    Qd.setFromUnitVectors(h1, t1).multiply(Qc);
    Qu.copy(Qd).multiply(r.bq[ix.Head]);
    r.setWorldQ(ix.Neck, Qt.copy(Qc).slerp(Qd, 0.5).multiply(r.bq[ix.Neck]));
    r.fkOne(ix.Head);
    r.setWorldQ(ix.Head, Qu);
    r.fk(6);
    for (let i = 0; i < 4; i++) {
      const [A, b, C] = k.L[i];
      this.get(M[i], t1);
      this.get(B[i], h1).sub(r.wp[A]);
      // knees bend forward, elbows back, whatever the points think
      X.set(0, 0, i < 2 ? (R.human ? -0.12 : -0.05) : R.human ? 0.14 : 0.05).applyQuaternion(i < 2 ? Qc : Qh);
      h1.add(X);
      ik2(r, A, b, C, t1, h1);
      Qt.copy(r.bq[b]).invert().premultiply(r.wq[b]).multiply(r.bq[C]);
      r.setWorldQ(C, Qt);
    }
    // face: terror in the air, blank after the blow; some never lose composure
    const calm = this.style === 3,
      fl = this.mode === 'let' && !this.bn,
      K = 1 - Math.exp(-16 * dt),
      to = (n, v) => (F[n] += (v - F[n]) * K);
    F.look = null;
    to('jaw', calm ? 0.02 : fl ? 0.95 : this.mode === 'splat' ? 0.25 : 0.35);
    to('bulge', calm ? 0 : fl || this.mode === 'splat' ? 1 : 0.1);
    to('browUp', calm ? 0.1 : fl ? 1 : 0.2);
    to('brow', 0);
    to('tongue', fl || calm ? 0 : 0.6);
    to('open', calm ? 0.8 : fl || this.mode === 'splat' ? 1 : 0.25);
    to('dizzy', !fl && this.rest > 0.1 ? 0.8 : 0);
    a.doFace(dt);
    a.commit();
  }
}
const pool = [];
export const take = () => pool.pop() || new Rag();
export const give = r => {
  r.a = r.b = r.by = r.q = null;
  if (pool.length < 40) pool.push(r);
};
