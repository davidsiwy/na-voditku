// Bones, forward kinematics, mocap playback and simple two bone reach.
import * as T from 'three'; import { SKEL } from './skel.js';
const I4 = new T.Matrix4();
export class Rig {
  constructor(defs) { // defs: {n,p,bp:Vector3,bq:Quaternion, t?, q?}
    this.n = defs.length; this.idx = {}; this.par = []; this.t = []; this.pre = []; this.r = []; this.r0 = []; this.wp = []; this.wq = []; this.s = []; this.bones = []; this.inv = []; this.bp = []; this.bq = [];
    defs.forEach((d, i) => {
      this.idx[d.n] = i; this.par[i] = d.p; const pb = d.p >= 0 ? defs[d.p] : null; const iq = pb ? pb.bq.clone().invert() : new T.Quaternion(); const t = d.t || (pb ? d.bp.clone().sub(pb.bp).applyQuaternion(iq) : d.bp.clone()); const pre = d.q || iq.clone().multiply(d.bq);
      this.t.push(t); this.pre.push(pre); this.r0.push(pre.clone().invert().multiply(iq.clone().multiply(d.bq))); this.r.push(this.r0[i].clone()); this.wp.push(d.bp.clone()); this.wq.push(d.bq.clone()); this.s.push(new T.Vector3(1, 1, 1)); const b = new T.Bone(); b.matrixAutoUpdate = false; b.matrixWorldAutoUpdate = false; this.bones.push(b); this.inv.push(new T.Matrix4().compose(d.bp, d.bq, new T.Vector3(1, 1, 1)).invert()); this.bp.push(d.bp); this.bq.push(d.bq);
    });
    this.skel = new T.Skeleton(this.bones, this.inv); this.off = new T.Vector3();
  }
  fkOne(i) { const p = this.par[i]; if (p < 0) return; this.wp[i].copy(this.t[i]).applyQuaternion(this.wq[p]).add(this.wp[p]); this.wq[i].copy(this.wq[p]).multiply(this.pre[i]).multiply(this.r[i]); }
  fk(from = 0) { for (let i = from; i < this.n; i++) this.fkOne(i); }
  write() { for (let i = 0; i < this.n; i++) this.bones[i].matrixWorld.compose(this.wp[i], this.wq[i], this.s[i]); }
  setWorldQ(i, q) { const p = this.par[i]; this.r[i].copy(this.wq[p]).multiply(this.pre[i]).invert().multiply(q); this.wq[i].copy(q); }
}
const _a = new T.Vector3(), _b = new T.Vector3(), _c = new T.Vector3(), _d = new T.Vector3(), _e = new T.Vector3(), _q = new T.Quaternion(), _q2 = new T.Quaternion();
// turns bone i so that its child lies in the direction `to`
function swing(rig, i, child, to, k) {
  _d.copy(rig.wp[child]).sub(rig.wp[i]).normalize();
  _q.setFromUnitVectors(_d, to);
  if (k < 1) _q.slerp(_q2.identity(), 1 - k);
  rig.setWorldQ(i, _q.multiply(rig.wq[i]));
}
// two bone IK in world space: a root, b middle, c end -> target t, bend hint h (direction). Runs for every limb of everybody, so it never allocates.
export function ik2(rig, a, b, c, t, h, k = 1) {
  const A = rig.wp[a],
    L1 = rig.t[b].length(),
    L2 = rig.t[c].length(),
    mx = (L1 + L2) * 0.999;
  _a.copy(t).sub(A);
  let d = _a.length();
  if (d > mx) {
    _a.multiplyScalar(mx / d);
    d = mx;
  }
  d = Math.max(d, Math.abs(L1 - L2) + 0.01);
  const dir = _a.normalize(),
    x = (L1 * L1 - L2 * L2 + d * d) / (2 * d),
    y = Math.sqrt(Math.max(0, L1 * L1 - x * x));
  _b.copy(h).addScaledVector(dir, -h.dot(dir));
  if (_b.lengthSq() < 1e-6) _b.set(0, 0, 1).addScaledVector(dir, -dir.z);
  _b.normalize();
  _c.copy(A).addScaledVector(dir, x).addScaledVector(_b, y);
  swing(rig, a, b, _e.copy(_c).sub(A).normalize(), k);
  rig.fkOne(b);
  _e.copy(A).addScaledVector(dir, d).sub(rig.wp[b]).normalize();
  rig.fkOne(c);
  swing(rig, b, c, _e, k);
  rig.fkOne(c);
}
export const SK = SKEL.map(b => ({ n: b[0], p: b[1], t: new T.Vector3(...b[2]), q: new T.Quaternion(...b[3]), bp: new T.Vector3(...b[4]), bq: new T.Quaternion(...b[5]) }));
export function humanDefs(k = {}) { // k: per bone length factors
  const D = []; SK.forEach((b, i) => { const f = k[b.n] ?? 1; const pb = b.p >= 0 ? SK[b.p] : null; const bp = pb ? b.bp.clone().sub(pb.bp).multiplyScalar(f).add(D[b.p].bp) : new T.Vector3(0, b.bp.y * (k.leg ?? 1) + .012, 0); D.push({ n: b.n, p: b.p, bp, bq: b.bq.clone(), t: b.t.clone().multiplyScalar(f), q: b.q.clone() }); }); return D;
}
export class Clips {
  constructor(buf) { const dv = new DataView(buf), n = dv.getUint32(0, true); this.h = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n))); this.buf = buf; this.o = 4 + n; for (const c of Object.values(this.h.clips)) { c.q = new Int16Array(buf, this.o + c.o, c.n * 80); c.h = new Int16Array(buf, this.o + c.o + c.n * 160, c.n * 3); } }
  // adds a weighted pose: out {q:[Quaternion]*20, h:Vector3, w}
  sample(name, t, out, w = 1) {
    const c = this.h.clips[name] || this.h.clips.idle; let f = t * c.fps, i, j; if (c.loop) { f = ((f % c.n) + c.n) % c.n; i = Math.floor(f); j = (i + 1) % c.n; } else { f = Math.max(0, Math.min(c.n - 1.001, f)); i = Math.floor(f); j = Math.min(c.n - 1, i + 1); } const u = f - i, Qd = c.q; const W = out.w + w, k = W > 0 ? w / W : 1;
    for (let b = 0; b < 20; b++) { const a = (i * 20 + b) * 4, d = (j * 20 + b) * 4; _q.set(Qd[a], Qd[a + 1], Qd[a + 2], Qd[a + 3]).normalize(); _q2.set(Qd[d], Qd[d + 1], Qd[d + 2], Qd[d + 3]).normalize(); _q.slerp(_q2, u); if (k >= 1) out.q[b].copy(_q); else out.q[b].slerp(_q, k); }
    const H = c.h; for (let a = 0; a < 3; a++) { const v = (H[i * 3 + a] * (1 - u) + H[j * 3 + a] * u) / 8000; const e = 'xyz'[a]; out.h[e] = k >= 1 ? v : out.h[e] + (v - out.h[e]) * k; } out.w = W; return c;
  }
}
export const newPose = () => ({ q: Array.from({ length: 20 }, () => new T.Quaternion()), h: new T.Vector3(), w: 0 });
export { I4 };
