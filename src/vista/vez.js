// The champagne tower in the middle of the lobby. It takes a minute to build and one second not to be there any more.
import * as T from 'three';
import { Geo, lin } from '../lp.js';
import { flatMat } from '../gfx.js';
import { fx } from '../audio.js';
const PATRA = [
  [0, 0.4, 14],
  [0, 0.2, 7],
  [1, 0.3, 10],
  [1, 0.1, 4],
  [2, 0.19, 6],
  [2, 0.0, 1],
  [3, 0.095, 3],
  [4, 0.0, 1],
];
export const MISTA = [];
for (const [p, r, n] of PATRA) for (let i = 0; i < n; i++) MISTA.push([Math.sin((i / n) * 6.2832 + p) * r, p * 0.152, Math.cos((i / n) * 6.2832 + p) * r]);
export const PLNA = MISTA.length;
export class Vez {
  constructor(g, x, y, z, grp) {
    Object.assign(this, { g, x, y, z, n: PLNA, vid: -1, leti: null, stop: 0 });
    const q = new Geo(4, 0.03),
      s = lin(0xe6f2f6),
      z_ = lin(0xf0bd4a);
    q.loft([[0, 0.034], [0.005, 0.03], [0.012, 0.006], [0.075, 0.006], [0.1, 0.05], [0.128, 0.062], [0.15, 0.06]].map(([y, r]) => ({ p: [0, y, 0], r: [r, r] })), { n: 8, col: i => (i === 4 ? z_ : s), wob: 0, m: [1.8, 0.1, 0] });
    q.loft([{ p: [0, 0.128, 0], r: [0.058, 0.058] }, { p: [0, 0.1281, 0], r: [0.001, 0.001] }], { n: 8, col: z_, wob: 0, m: [1.4, 0.3, 0] });
    this.m = new T.InstancedMesh(q.build(), flatMat({ ns: '20.' }), PLNA);
    this.m.frustumCulled = false;
    this.m.layers.enable(2);
    grp.add(this.m);
    this.o = new T.Object3D();
  }
  // n glasses stand on the table
  stav(n) {
    if (this.leti || n === this.vid) return;
    const o = this.o;
    for (let i = 0; i < PLNA; i++) {
      const p = MISTA[i];
      o.position.set(this.x + p[0], i < n ? this.y + p[1] : -50, this.z + p[2]);
      o.rotation.set(0, i, 0);
      o.updateMatrix();
      this.m.setMatrixAt(i, o.matrix);
    }
    this.m.instanceMatrix.needsUpdate = true;
    if (n > this.vid && this.vid >= 0 && n - this.vid < 3) fx('cink', { x: this.x, z: this.z, vol: 0.25 });
    this.vid = n;
  }
  bum(vx, vz) {
    if (this.leti || this.vid < 1) return;
    const l = [],
      s = Math.hypot(vx, vz) || 1;
    for (let i = 0; i < this.vid; i++) {
      const p = MISTA[i],
        h = p[1] / 0.6,
        // the lower ones go first, the top one hangs in the air for a moment and then understands
        k = 0.35 + ((i * 7919) % 13) / 20;
      l.push({ i, x: this.x + p[0], y: this.y + p[1], z: this.z + p[2], vx: (vx / s) * (1 + k * 2.2) + p[0] * 3, vy: 0.6 + k * 1.6, vz: (vz / s) * (1 + k * 2.2) + p[2] * 3, c: 0.05 + h * 0.55, r: 0, w: 3 + k * 9 });
    }
    this.leti = l;
    this.t = 0;
  }
  step(dt) {
    const l = this.leti;
    if (!l) return;
    this.t += dt;
    const o = this.o,
      g = this.g;
    let zivo = 0;
    for (const q of l) {
      if (q.y < -9) continue;
      zivo++;
      if ((q.c -= dt) < 0) {
        q.vy -= 9.8 * dt;
        q.x += q.vx * dt;
        q.y += q.vy * dt;
        q.z += q.vz * dt;
        q.r += q.w * dt;
      } else q.r = Math.sin(this.t * 30 + q.i) * 0.05;
      const na = Math.hypot(q.x - this.x, q.z - this.z) < 0.66 ? this.y : 0;
      if (q.y < na + 0.01 && q.c < 0) {
        fx('cink', { x: q.x, z: q.z, vol: 0.5 });
        g.parts.burst({ x: q.x, y: na + 0.06, z: q.z }, 4, [0.95, 0.85, 0.5], { v: 1.6, up: 1.3, s: 0.02, glow: 0.4 });
        if (na === 0 && q.i % 3 === 0) g.decals.add(q.x, q.z, 0.22, [0.9, 0.72, 0.3], 0.3, 40, {});
        q.y = -50;
      }
      o.position.set(q.x, q.y, q.z);
      o.rotation.set(q.r, q.i, q.r * 0.6);
      o.updateMatrix();
      this.m.setMatrixAt(q.i, o.matrix);
    }
    this.m.instanceMatrix.needsUpdate = true;
    if (!zivo) {
      this.leti = null;
      this.vid = 0;
    }
  }
}
