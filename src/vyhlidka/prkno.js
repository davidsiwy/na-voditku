// Bodies around the billiard table: the dog held like a cue, the owner who holds him, people with a real cue.
import * as T from 'three';
import { Biped, Quad, clamp, damp, lerp } from '../actors.js';
import { ik2 } from '../rig.js';

const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z),
  UP = V(0, 1, 0),
  a = V(),
  b = V(),
  c = V(),
  h = V(),
  q = new T.Quaternion(),
  q2 = new T.Quaternion(),
  m4 = new T.Matrix4();
// a rotation whose forward (+z) is f and whose up is as close to u as possible
const look = (f, u, o) => {
  const x = a.crossVectors(u, f).normalize(),
    y = b.crossVectors(f, x);
  return o.setFromRotationMatrix(m4.makeBasis(x, y, f));
};
const move = (r, d) => {
  for (const p of r.wp) p.add(d);
};

// The dog as a plank: his nose is at `tip`, his body goes back and up along `ax`.
// Men are made of the two legged model lying in the air, real dogs of their own four legs.
export class Plank {
  constructor(def, scene) {
    this.def = def;
    this.real = !!def.breed;
    this.a = this.real ? new Quad(def) : new Biped(def);
    scene.add(this.a.mesh);
    this.tip = V();
    this.ax = V(0, 0.2, -1);
    this.stiff = 1; // 1 = like a plank, 0 = like a wet towel
    this.sag = 0;
    this.hip = V(); // where he is held
    this.chest = V();
    this.wag = 0;
  }
  dispose() {
    this.a.dispose();
  }
  // tip: world point of the nose, dir: horizontal direction of the shot, rise: how much the body climbs per metre
  update(dt, tip, dir, rise, face = {}) {
    const A = this.a,
      r = A.rig,
      ix = A.ix,
      F = A.face;
    this.sag = damp(this.sag, 1 - this.stiff, 9, dt);
    A.t += dt;
    A.dtl = dt;
    F.look = face.look || null;
    F.bulge = damp(F.bulge, face.bulge || 0, 14, dt);
    F.jaw = damp(F.jaw, face.jaw || 0, 16, dt);
    F.tongue = damp(F.tongue, face.tongue || 0, 9, dt);
    F.brow = damp(F.brow, face.brow || 0, 10, dt);
    F.browUp = damp(F.browUp, face.browUp || 0, 10, dt);
    F.dizzy = damp(F.dizzy, face.dizzy || 0, 5, dt);
    F.blush = damp(F.blush, face.blush || 0, 6, dt);
    F.open = damp(F.open, face.open ?? 1, 9, dt);
    const back = c.copy(dir).multiplyScalar(-1);
    back.y = rise;
    back.normalize();
    this.ax.copy(back);
    if (this.real) {
      // a real dog simply hangs in the air with his legs out
      const L = A.H.l || 0.6;
      A.pos.copy(tip).addScaledVector(back, L * 0.9);
      A.pos.y -= (A.H.by || 0.35) + 0.12;
      A.yaw = Math.atan2(dir.x, dir.z);
      A.lastYaw = A.yaw;
      A.v = 0;
      A.slope = -rise * 0.8;
      A.update(dt);
      A.mouth(h);
      move(r, h.sub(tip).multiplyScalar(-1));
      A.commit();
      this.hip.copy(tip).addScaledVector(back, L * 1.25);
      this.chest.copy(tip).addScaledVector(back, L * 0.7);
      return;
    }
    // body: head end forward and down, belly to the ground
    const up = h.copy(back).multiplyScalar(-1).clone(), // from the hips to the head
      belly = V(0, -1, 0).addScaledVector(up, up.y).normalize(),
      Q = look(belly, up, new T.Quaternion()),
      s = this.sag,
      side = V().crossVectors(up, belly);
    for (let i = 0; i < r.n; i++) r.r[i].copy(r.r0[i]);
    r.wq[0].copy(Q).multiply(r.bq[0]);
    r.wp[0].set(0, 0, 0);
    r.fk(1);
    // limp: the spine bends down at both ends
    if (s > 0.01) {
      for (const [n, k] of [
        ['Spine', 0.32],
        ['Spine1', 0.36],
        ['Spine2', 0.3],
      ]) {
        r.fkOne(ix[n]);
        r.setWorldQ(ix[n], q.setFromAxisAngle(side, k * s).multiply(r.wq[ix[n]]).clone());
        r.fk(ix[n] + 1);
      }
    }
    // head looks along the shot, chin on the cloth
    const f = V().copy(dir);
    f.y = -0.42 - s * 0.9;
    f.normalize();
    look(f, UP, q2);
    r.setWorldQ(ix.Head, q2.clone().multiply(r.bq[ix.Head]));
    r.fk(ix.Head + 1);
    // arms along the body, legs together and straight; both hang when he goes limp
    const t = this.a.t;
    for (const [n, k] of [
      ['L', 1],
      ['R', -1],
    ]) {
      const hand = V()
        .copy(r.wp[0])
        .addScaledVector(side, -k * 0.2)
        .addScaledVector(up, 0.02)
        .addScaledVector(belly, 0.03);
      if (s > 0.01) hand.lerp(V().copy(r.wp[ix[n + 'UpperArm']]).add(V(0, -0.5, 0)), s);
      ik2(r, ix[n + 'UpperArm'], ix[n + 'Forearm'], ix[n + 'Hand'], hand, V().copy(belly).multiplyScalar(-1));
      const foot = V()
        .copy(r.wp[0])
        .addScaledVector(side, -k * 0.075)
        .addScaledVector(up, -0.8)
        .addScaledVector(belly, -0.02 + Math.sin(t * 21 + k) * 0.1 * this.wag);
      if (s > 0.01) foot.lerp(V().copy(r.wp[0]).addScaledVector(side, -k * 0.12).addScaledVector(up, -0.35).add(V(0, -0.62, 0)), s);
      ik2(r, ix[n + 'Thigh'], ix[n + 'Calf'], ix[n + 'Foot'], foot, belly);
    }
    // the whole body moves so that the tip of the nose is where it has to be
    const hs = A.H.hs,
      nose = V(0, -0.012 + 0.084 * hs, 0.006 + (0.127 + 0.046 * (this.def.nose || 1)) * hs)
        .applyQuaternion(q2)
        .add(r.wp[ix.Head]),
      d = nose.sub(tip).multiplyScalar(-1);
    A.pos.copy(tip);
    move(r, d);
    A.doFace(dt);
    A.commit();
    this.hip.copy(r.wp[0]).addScaledVector(up, -0.05);
    this.chest.copy(r.wp[ix.Spine1]);
  }
  fade(v) {
    this.a.mesh.material.uniforms.uFade.value = v;
  }
}

// both hands of a two legged body to two points in the world, after the game has posed him
export function hands(A, L, R, lean = null) {
  const r = A.rig,
    ix = A.ix;
  if (lean) {
    // bend in the waist towards the thing he holds
    r.setWorldQ(ix.Spine, q.setFromAxisAngle(lean.ax, lean.k).multiply(r.wq[ix.Spine]).clone());
    r.fk(ix.Spine + 1);
  }
  const s = Math.sin(A.yaw),
    co = Math.cos(A.yaw);
  if (L) ik2(r, ix.LUpperArm, ix.LForearm, ix.LHand, L, V(co * 0.8 - s * 0.3, -0.7, -s * 0.8 - co * 0.3));
  if (R) ik2(r, ix.RUpperArm, ix.RForearm, ix.RHand, R, V(-co * 0.8 - s * 0.3, -0.7, s * 0.8 - co * 0.3));
  A.commit();
}
export { V, clamp, lerp, damp, UP };
