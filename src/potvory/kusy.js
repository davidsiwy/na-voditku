// Loose pieces: a hat that parachutes down, a torn beard, a lost boot, slices of dumpling. Every phone shows its own, nothing is sent.
import * as T from 'three';
import { Geo } from '../lp.js';
import { flatMat } from '../gfx.js';
import { every } from '../audio.js';
let mt;
export const mat = () => (mt ||= flatMat({ ns: '14.' }));
const GC = {};
// a mesh from a drawing function, geometry is made once per key
export function kus(key, draw, seed = 7) {
  const g = (GC[key] ||= (() => {
    const q = new Geo(seed, 0.07);
    draw(q);
    return q.build();
  })());
  const m = new T.Mesh(g, mat());
  m.layers.enable(2);
  m.frustumCulled = false;
  return m;
}
export class Kusy {
  constructor(g) {
    this.g = g;
    this.l = [];
  }
  // o: vx vy vz, sp = spin [x,y,z], life seconds, para = parachute (falls slowly and sways), rest = height of the lying piece,
  //    touch(e) = a player walked over it (return true to take it), land() once
  add(m, p, o = {}) {
    m.position.copy(p);
    this.g.scene.add(m);
    const k = { m, vx: 0, vy: 0, vz: 0, sp: [0, 0, 0], life: 12, t: 0, rest: 0.04, s: m.scale.x, ...o };
    this.l.push(k);
    if (this.l.length > 26) this.off(this.l[0]);
    return k;
  }
  off(k) {
    const i = this.l.indexOf(k);
    if (i >= 0) this.l.splice(i, 1);
    k.m.removeFromParent();
    k.gone = 1;
  }
  clear() {
    while (this.l.length) this.off(this.l[0]);
  }
  step(dt) {
    const W = this.g.W;
    for (let i = this.l.length - 1; i >= 0; i--) {
      const k = this.l[i],
        p = k.m.position,
        r = k.m.rotation;
      k.t += dt;
      const gy = W.height(p.x, p.z) + k.rest;
      if (!k.lie) {
        if (k.para) {
          k.vy = Math.max(k.vy - 9 * dt, k.vy > 0 ? -9 : -0.95);
          if (k.vy < 0) {
            p.x += Math.sin(k.t * 3.1) * 0.5 * dt;
            r.z = Math.sin(k.t * 3.1) * 0.45;
            r.x *= Math.exp(-3 * dt);
          }
        } else k.vy -= 11 * dt;
        p.x += k.vx * dt;
        p.y += k.vy * dt;
        p.z += k.vz * dt;
        if (!k.para || k.vy > 0) {
          r.x += k.sp[0] * dt;
          r.y += k.sp[1] * dt;
          r.z += k.sp[2] * dt;
        }
        if (p.y <= gy) {
          p.y = gy;
          if (k.vy < -2.6 && !k.para) {
            // two or three bounces, then it lies
            k.vy *= -0.38;
            k.vx *= 0.6;
            k.vz *= 0.6;
            k.sp = k.sp.map(v => v * 0.6);
            k.hop && every('kus', 0.08) && k.hop();
          } else {
            k.lie = 1;
            if (k.flat !== undefined) r.set(k.flat, r.y, 0);
            else r.set(0, r.y, 0);
            k.land && k.land(k);
          }
        }
      }
      if (k.touch && k.t > 0.6)
        for (const e of this.g.ents)
          if (e.mine && !(e.down > 0) && !e.x.ko && Math.hypot(e.pos.x - p.x, e.pos.z - p.z) < (k.tr || 0.75) && p.y - e.pos.y < 1.7 && k.touch(e, k)) {
            this.off(k);
            break;
          }
      if (k.gone) continue;
      const left = k.life - k.t;
      if (left < 0.5) k.m.scale.setScalar(Math.max(0.001, k.s * left * 2));
      if (left <= 0) this.off(k);
    }
  }
}
