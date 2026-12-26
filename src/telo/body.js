// Bodies: a whole human pose is one small table of numbers (P), and every change of pose is blended from the last picture,
// so nothing ever snaps. Used by poses.js (acting) and rag.js (falling). Nothing in here allocates per frame.
import * as T from 'three';
import { ik2 } from '../rig.js';
import { G } from '../actors.js';
const V = () => new T.Vector3(),
  Qn = () => new T.Quaternion();
const t1 = V(),
  h1 = V(),
  c1 = V(),
  E = new T.Euler(),
  Qy = Qn(),
  Qb = Qn(),
  Qc = Qn(),
  Qh = Qn(),
  Qt = Qn(),
  Qu = Qn(),
  Qi = Qn();
export const XX = new T.Vector3(1, 0, 0),
  YY = new T.Vector3(0, 1, 0),
  ZZ = new T.Vector3(0, 0, 1);
const LN = [
  ['LUpperArm', 'LForearm', 'LHand'],
  ['RUpperArm', 'RForearm', 'RHand'],
  ['LThigh', 'LCalf', 'LFoot'],
  ['RThigh', 'RCalf', 'RFoot'],
];
// everything about a model that never changes, computed once
export function kit(a) {
  if (a.kit_) return a.kit_;
  const ix = a.ix,
    r = a.rig,
    human = !a.H.B,
    k = (a.kit_ = { human });
  a.L ||= human ? LN.map(l => l.map(n => ix[n])) : ['FL', 'FR', 'BL', 'BR'].map(n => [ix[n], ix[n + '2'], ix[n + '3']]);
  k.L = a.L;
  // bones that belong to the pose (the face has its own life)
  k.bones = [];
  for (const n in ix) if (!/^(Jaw|Tongue|Eye|Lid|Brow|Ear|Hair)/.test(n)) k.bones.push(ix[n]);
  k.bones.sort((x, y) => x - y);
  k.snap = { q: k.bones.map(Qn), rq: Qn(), rp: V() };
  if (human) {
    // orientation of a hand lying flat on the ground, fingers forward
    k.palm = [1, -1].map(s => {
      const d = new T.Vector3(s * 0.05, -0.066, 0.052).normalize(),
        n = new T.Vector3(0, 0.1, 1);
      n.addScaledVector(d, -n.dot(d)).normalize();
      const m = new T.Vector3().crossVectors(d, n).normalize().multiplyScalar(-s),
        hb = new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(d, m, new T.Vector3().crossVectors(d, m))).invert(),
        f = new T.Vector3(0, -0.16, 1).normalize(),
        u = new T.Vector3(0, -1, -0.16).normalize();
      return new T.Quaternion()
        .setFromRotationMatrix(new T.Matrix4().makeBasis(f, u, new T.Vector3().crossVectors(f, u)))
        .multiply(hb)
        .multiply(r.bq[ix[s > 0 ? 'LHand' : 'RHand']]);
    });
    k.core = [
      [ix.Bip01, 0.1],
      [ix.Spine1, 0.1],
      [ix.Spine2, 0.1],
    ];
    k.belly = a.H.P.belly || 0;
    k.leg = r.t[ix.LCalf].length() + r.t[ix.LFoot].length();
    k.arm = r.t[ix.LForearm].length() + r.t[ix.LHand].length();
  } else {
    k.core = [
      [ix.Root, a.H.r * 0.85],
      [ix.Head, 0.1 * a.H.hs],
    ];
    k.leg = r.t[ix.BL2].length() + r.t[ix.BL3].length();
    k.arm = r.t[ix.FL2].length() + r.t[ix.FL3].length();
  }
  return k;
}
// half thickness of the trunk: how high the pelvis lies above the ground
export const thick = a => 0.125 + kit(a).belly * 0.05 + (a.fat || 0) * 0.15;
export const slopeAt = a => {
  const s = Math.sin(a.yaw) * 0.45,
    c = Math.cos(a.yaw) * 0.45;
  return Math.atan2(G.height(a.pos.x + s, a.pos.z + c) - G.height(a.pos.x - s, a.pos.z - c), 0.9);
};
// ---------- the pose table ----------
const limb = () => ({ f: -1, x: 0, y: 0, z: 0, hx: 0, hy: 0, hz: 0, fl: 0, out: 0, palm: 0 });
export const P = { base: 0, x: 0, y: 0, z: 0, pitch: 0, spin: 0, roll: 0, yaw: 0, b1: 0, b2: 0, b3: 0, side: 0, tw: 0, hp: 0, hy: 0, hr: 0, hb: 0, l: [limb(), limb(), limb(), limb()] };
export const F = { open: NaN, jaw: NaN, tongue: NaN, bulge: NaN, brow: NaN, browUp: NaN, dizzy: NaN };
export function clear() {
  for (const k in P) if (k !== 'l') P[k] = 0;
  for (const l of P.l) {
    l.f = -1;
    l.fl = l.out = l.palm = 0;
  }
  for (const k in F) F[k] = NaN;
}
// where a limb ends. f: 0 = metres around the body, y above the ground there; 1 = from its joint, world up; 2 = from its joint, in the frame of the trunk; 3 = world point
// h = where the elbow or knee points; fl = bend of the wrist or ankle; palm 1 = flat on the ground
export function limbTo(i, f, x, y, z, hx, hy, hz, fl = 0, palm = 0, out = 0) {
  const l = P.l[i];
  l.f = f;
  l.x = x;
  l.y = y;
  l.z = z;
  l.hx = hx;
  l.hy = hy;
  l.hz = hz;
  l.fl = fl;
  l.palm = palm;
  l.out = out;
}
// wrist or ankle: straight with the forearm (shin), bent by fl
function end(r, B, C, fl) {
  Qt.copy(r.bq[B]).invert().premultiply(r.wq[B]).multiply(Qu.setFromAxisAngle(XX, fl)).multiply(r.bq[C]);
  r.setWorldQ(C, Qt);
}
// builds the skeleton of a human from the table
export function applyHuman(a) {
  const k = kit(a),
    r = a.rig,
    ix = a.ix,
    s = Math.sin(a.yaw),
    c = Math.cos(a.yaw),
    yaw = a.yaw + P.yaw;
  Qy.setFromAxisAngle(YY, yaw);
  if (P.base) {
    // keep the trunk of the walking animation, only read its direction
    Qb.copy(r.bq[0]).invert().premultiply(r.wq[0]);
    Qc.copy(r.bq[3]).invert().premultiply(r.wq[3]);
  } else {
    const px = a.pos.x + P.x * c + P.z * s,
      pz = a.pos.z - P.x * s + P.z * c;
    Qb.setFromEuler(E.set(P.pitch, yaw, P.roll, 'YXZ'));
    if (P.spin) Qb.multiply(Qt.setFromAxisAngle(YY, P.spin));
    r.wp[0].set(px, G.height(px, pz) + P.y + a.air, pz);
    Qt.copy(Qb).multiply(r.bq[0]);
    r.wq[0].copy(Qt);
    for (let i = 1; i < 20; i++) r.r[i].copy(r.r0[i]);
    Qc.copy(Qb);
    for (let i = 1; i < 4; i++) {
      r.fkOne(i);
      Qc.multiply(Qt.setFromEuler(E.set(i === 1 ? P.b1 : i === 2 ? P.b2 : P.b3, i === 1 ? 0 : P.tw / 2, i === 1 ? 0 : P.side / 2, 'XYZ')));
      r.setWorldQ(i, Qu.copy(Qc).multiply(r.bq[i]));
    }
    r.fk(4);
    // head: hb = 1 moves with the chest, 0 = looks level into the world
    Qh.setFromEuler(E.set(P.hp, P.hy, P.hr, 'YXZ')).premultiply(P.hb ? Qc : Qy);
    Qu.copy(Qh).multiply(r.bq[ix.Head]);
    r.setWorldQ(ix.Neck, Qt.copy(r.wq[ix.Neck]).slerp(Qu, 0.45));
    r.fkOne(ix.Head);
    r.setWorldQ(ix.Head, Qu);
    r.fk(6);
  }
  for (let i = 0; i < 4; i++) {
    const l = P.l[i];
    if (l.f < 0) continue;
    const [A, B, C] = k.L[i];
    if (l.f === 0) {
      const x = a.pos.x + l.x * c + l.z * s,
        z = a.pos.z - l.x * s + l.z * c;
      t1.set(x, G.height(x, z) + l.y + a.air, z);
      h1.set(l.hx, l.hy, l.hz).applyQuaternion(Qy);
    } else if (l.f === 1) {
      t1.set(l.x, l.y, l.z).applyQuaternion(Qy).add(r.wp[A]);
      h1.set(l.hx, l.hy, l.hz).applyQuaternion(Qy);
    } else if (l.f === 2) {
      const q = i < 2 ? Qc : Qb;
      t1.set(l.x, l.y, l.z).applyQuaternion(q).add(r.wp[A]);
      h1.set(l.hx, l.hy, l.hz).applyQuaternion(q);
    } else {
      t1.set(l.x, l.y, l.z);
      h1.set(l.hx, l.hy, l.hz).applyQuaternion(Qy);
    }
    ik2(r, A, B, C, t1, h1);
    if (l.palm) {
      if (i < 2) Qt.setFromAxisAngle(YY, yaw + l.out).multiply(k.palm[i]);
      else
        Qt.setFromAxisAngle(YY, yaw + l.out)
          .multiply(Qu.setFromAxisAngle(XX, l.fl))
          .multiply(r.bq[C]);
      r.setWorldQ(C, Qt);
    } else end(r, B, C, l.fl);
  }
}
// the same for a real dog: the trunk is one piece, chest and hips bend a little
export function applyDog(a) {
  const k = kit(a),
    r = a.rig,
    ix = a.ix,
    s = Math.sin(a.yaw),
    c = Math.cos(a.yaw),
    yaw = a.yaw + P.yaw,
    px = a.pos.x + P.x * c + P.z * s,
    pz = a.pos.z - P.x * s + P.z * c;
  Qy.setFromAxisAngle(YY, yaw);
  Qb.setFromEuler(E.set(P.pitch, yaw, P.roll, 'YXZ'));
  r.wq[0].copy(Qb);
  r.wp[0].set(px, G.height(px, pz) + P.y + a.air, pz);
  for (const i of k.bones) if (i) r.r[i].copy(r.r0[i]);
  r.r[ix.Chest].setFromEuler(E.set(P.b2, P.tw, 0));
  r.r[ix.Hips].setFromEuler(E.set(P.b3, -P.tw, 0));
  r.fk(1);
  Qh.setFromEuler(E.set(P.hp, P.hy, P.hr, 'YXZ')).premultiply(P.hb ? Qb : Qy);
  r.setWorldQ(ix.Neck, Qt.copy(r.wq[ix.Neck]).slerp(Qh, P.hb ? 1 : 0.55));
  r.fkOne(ix.Head);
  r.setWorldQ(ix.Head, Qh);
  r.r[ix.Tail].setFromEuler(E.set(P.b1, Math.sin(a.t * 9) * 0.15 * a.wag, 0));
  r.fk(ix.Jaw);
  for (let i = 0; i < 4; i++) {
    const l = P.l[i],
      [A, B, C] = k.L[i];
    if (l.f < 0) continue;
    if (l.f === 0) {
      const x = a.pos.x + l.x * c + l.z * s,
        z = a.pos.z - l.x * s + l.z * c;
      t1.set(x, G.height(x, z) + l.y + a.air, z);
      h1.set(l.hx, l.hy, l.hz).applyQuaternion(Qy);
    } else {
      const q = l.f === 1 ? Qy : Qb;
      t1.set(l.x, l.y, l.z).applyQuaternion(q).add(r.wp[A]);
      h1.set(l.hx, l.hy, l.hz).applyQuaternion(q);
    }
    ik2(r, A, B, C, t1, h1);
    r.setWorldQ(C, l.palm ? Qy : Qt.copy(r.wq[B]).multiply(Qu.setFromAxisAngle(XX, l.fl)));
  }
}
export const applyBody = a => (a.H.B ? applyDog(a) : applyHuman(a));
// ---------- blending from the last picture ----------
export function snap(a, sec) {
  const k = kit(a),
    r = a.rig,
    S = k.snap;
  for (let i = 0; i < k.bones.length; i++) S.q[i].copy(r.r[k.bones[i]]);
  Qi.setFromAxisAngle(YY, -a.yaw);
  S.rq.copy(r.wq[0]).premultiply(Qi);
  S.rp.copy(r.wp[0]).sub(a.pos).applyQuaternion(Qi);
  a.snT = a.snD = sec;
}
export function blend(a, dt) {
  if (!(a.snT > 0)) return 1;
  a.snT -= dt;
  const u = Math.max(0, a.snT / a.snD),
    w = u * u * (3 - 2 * u),
    k = kit(a),
    r = a.rig,
    S = k.snap;
  if (w <= 0) return 1;
  Qi.setFromAxisAngle(YY, a.yaw);
  r.wq[0].slerp(Qt.copy(Qi).multiply(S.rq), w);
  r.wp[0].lerp(t1.copy(S.rp).applyQuaternion(Qi).add(a.pos), w);
  for (let i = 0; i < k.bones.length; i++) if (k.bones[i]) r.r[k.bones[i]].slerp(S.q[i], w);
  r.fk(1);
  return 1 - w;
}
// nobody sinks into the lawn: first the trunk and the head, then hands, feet, elbows and knees
export function floor(a) {
  const k = kit(a),
    r = a.rig,
    ix = a.ix;
  let up = 0;
  for (const [i, R] of k.core) {
    const p = r.wp[i],
      d = G.height(p.x, p.z) + R - p.y;
    if (d > up) up = d;
  }
  if (k.human) {
    // the big round head
    Qt.copy(r.bq[ix.Head]).invert().premultiply(r.wq[ix.Head]);
    c1.set(0, 0.125 * a.H.hs, 0)
      .applyQuaternion(Qt)
      .add(r.wp[ix.Head]);
    const d = G.height(c1.x, c1.z) + 0.105 * a.H.hs - c1.y;
    if (d > up) up = d;
  }
  if (up > 0) for (let i = 0; i < r.n; i++) r.wp[i].y += up;
  const e = k.human ? 0.055 : 0.02;
  for (let i = 0; i < 4; i++) {
    const [A, B, C] = k.L[i],
      p = r.wp[C],
      m = r.wp[B],
      gp = G.height(p.x, p.z) + e - p.y,
      gm = G.height(m.x, m.z) + e - m.y;
    if (gp <= 0.004 && gm <= 0.004) continue;
    t1.copy(p);
    if (gp > 0) t1.y += gp;
    h1.copy(m).sub(r.wp[A]);
    if (gm > 0) h1.y += gm * 3;
    Qi.copy(r.wq[C]);
    ik2(r, A, B, C, t1, h1);
    r.setWorldQ(C, Qi);
  }
}
