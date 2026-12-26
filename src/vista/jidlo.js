// The breakfast: what lies on the buffet, what is in the robe, what rolls on the floor. One letter = one thing.
import * as T from 'three';
import { toGeo, lin, mulc } from '../lp.js';
import { flatMat } from '../gfx.js';
import { put } from './nabytek.js';
const W1 = [[0, 1]];
const hyp = Math.hypot;
// kg = how much it upsets the balance, kc = what a starving guest pays
export const J = {
  r: { n: 'rohlík', kg: 1, kc: 160 },
  v: { n: 'vejce', kg: 1, kc: 140 },
  p: { n: 'párky', kg: 2, kc: 340 },
  m: { n: 'meloun', kg: 3, kc: 420 },
  s: { n: 'šunka', kg: 3, kc: 780 },
  h: { n: 'humr', kg: 3, kc: 1300 },
  d: { n: 'dort', kg: 5, kc: 1900 },
};
export const kila = s => [...(s || '')].reduce((a, k) => a + (J[k] ? J[k].kg : 0), 0);
const tvar = {
  r(q) {
    for (let i = -3; i <= 3; i++) q.ico([i * 0.045, 0.045 + Math.abs(i) * -0.003, Math.abs(i) ** 1.6 * 0.012], [0.036, 0.045 - Math.abs(i) * 0.006, 0.048 - Math.abs(i) * 0.007], v => mulc(lin(0xd98f3a), 0.75 + v[1] * 0.4), W1, { d: 1 });
  },
  v(q) {
    q.loft([[0, 0.045], [0.012, 0.05], [0.05, 0.02], [0.07, 0.035], [0.085, 0.042]].map(([y, r]) => ({ p: [0, y, 0], r: [r, r] })), { n: 8, col: lin(0xf4f2ec), wob: 0 });
    q.ico([0, 0.115, 0], [0.042, 0.055, 0.042], lin(0xf2d9bd), W1, { d: 1 });
  },
  p(q) {
    for (let i = 0; i < 4; i++) q.tube([[-0.11, 0.04 + (i % 2) * 0.045, -0.06 + i * 0.035], [0, 0.055 + (i % 2) * 0.045, -0.055 + i * 0.035], [0.11, 0.04 + (i % 2) * 0.045, -0.06 + i * 0.035]], [0.018, 0.027, 0.018], lin(0xc4553a), W1, { n: 6, m: [0.7, 0.05, 0] });
  },
  m(q) {
    q.ico([0, 0.15, 0], [0.19, 0.155, 0.155], v => (Math.sin(Math.atan2(v[1], v[2]) * 9) > 0.1 ? lin(0x2f7a35) : lin(0x8fc45a)), W1, { d: 1, m: [0.5, 0, 0] });
  },
  s(q) {
    q.loft([[-0.17, 0.05], [-0.13, 0.11], [0, 0.14], [0.11, 0.115], [0.16, 0.05]].map(([x, r]) => ({ p: [x, 0.13, 0], r: [r, r], x: [0, 0, 1], z: [0, 1, 0] })), { n: 9, col: (i, k) => (k % 3 ? lin(0xd9685a) : lin(0xf0b9a0)), cap0: true, cap1: true, m: [0.6, 0.05, 0] });
    q.tube([[0.14, 0.13, 0], [0.28, 0.15, 0]], [0.02, 0.026], lin(0xf4ead8), W1);
    q.ico([0.29, 0.15, 0], 0.036, lin(0xf4ead8));
  },
  h(q) {
    const c = lin(0xd8321f);
    q.loft([[-0.26, 0.05], [-0.16, 0.055], [-0.02, 0.07], [0.12, 0.075], [0.2, 0.03]].map(([x, r]) => ({ p: [x, 0.07, 0], r: [r * 1.1, r * 0.8], x: [0, 0, 1], z: [0, 1, 0] })), { n: 7, col: (i, k) => mulc(c, i % 2 ? 0.8 : 1.1), cap0: true, cap1: true, m: [0.9, 0.05, 0] });
    for (const s of [1, -1]) {
      q.tube([[0.12, 0.07, s * 0.06], [0.26, 0.09, s * 0.16], [0.36, 0.09, s * 0.12]], 0.018, c, W1);
      q.ico([0.42, 0.1, s * 0.1], [0.09, 0.035, 0.05], c, W1, { m: [0.9, 0.05, 0] });
      q.ico([0.17, 0.13, s * 0.03], 0.014, lin(0x111114));
      q.tube([[0.2, 0.09, s * 0.03], [0.42, 0.26, s * 0.12]], [0.006, 0.002], c, W1, { n: 3 });
      for (let i = 0; i < 3; i++) q.tube([[0.02 - i * 0.07, 0.05, s * 0.06], [0.03 - i * 0.07, 0.0, s * 0.16]], 0.008, c, W1, { n: 3 });
    }
    q.box([-0.31, 0.06, 0], [0.09, 0.02, 0.15], c);
  },
  d(q) {
    const st = (y, r, h, c) => q.loft([{ p: [0, y, 0], r: [r, r] }, { p: [0, y + h, 0], r: [r, r] }], { n: 14, col: lin(c), cap1: true, wob: 0, m: [0.3, 0, 0] });
    st(0, 0.23, 0.13, 0xf8efe0);
    st(0.13, 0.165, 0.11, 0xf0b9c4);
    st(0.24, 0.1, 0.09, 0xf8efe0);
    for (let i = 0; i < 9; i++) q.ico([Math.sin(i * 0.698) * 0.19, 0.145, Math.cos(i * 0.698) * 0.19], 0.026, lin(0xd0283a));
    q.ico([0, 0.35, 0], 0.035, lin(0xd0283a));
  },
};
let G = null,
  M = null;
export const latka = () => (M ||= flatMat({ ns: '12.' }));
export function kus(k) {
  G ||= {};
  G[k] ||= toGeo(q => tvar[k](q), 9, 0.06);
  const m = new T.Mesh(G[k], latka());
  m.layers.enable(2);
  m.frustumCulled = false;
  return m;
}
// silver tray for the waiter
export function tacek() {
  const m = new T.Mesh(
    toGeo(q => {
      q.loft([{ p: [0, 0, 0], r: [0.19, 0.19] }, { p: [0, 0.012, 0], r: [0.24, 0.24] }], { n: 14, col: lin(0xd8dde2), cap0: true, cap1: true, wob: 0, m: [1.6, 0.05, 0] });
    }, 3, 0.03),
    latka(),
  );
  m.layers.enable(2);
  m.frustumCulled = false;
  return m;
}
// things on the floor and in the air. Every phone lets them fall by itself from the same first throw
export class Kusy {
  constructor(g, grp) {
    this.g = g;
    this.grp = grp;
    this.l = [];
  }
  add(id, k, x, y, z, vx, vy, vz, o = {}) {
    if (this.l.some(q => q.id === id)) return;
    const m = kus(k);
    m.position.set(x, y, z);
    this.grp.add(m);
    const q = { id, k, m, pos: m.position, vx, vy, vz, t: 0, w: (vx + vz) * 1.5 + 3, ...o };
    this.l.push(q);
    if (this.l.length > 46) this.del(this.l[0].id);
    return q;
  }
  del(id) {
    const i = this.l.findIndex(q => q.id === id);
    if (i < 0) return null;
    const q = this.l[i];
    q.m.removeFromParent();
    this.l.splice(i, 1);
    return q;
  }
  near(p, r) {
    let b = null;
    for (const q of this.l) {
      if (q.cil || q.t < 0.35) continue;
      const d = hyp(q.pos.x - p.x, q.pos.z - p.z);
      if (d < r) {
        r = d;
        b = q;
      }
    }
    return b;
  }
  step(dt, zvuk) {
    const g = this.g;
    for (let i = this.l.length - 1; i >= 0; i--) {
      const q = this.l[i],
        p = q.pos;
      q.t += dt;
      if (q.cil) {
        // flies in an arc to somebody's hands
        const k = Math.min(1, q.t / q.d),
          c = q.cil();
        p.set(q.x0 + (c.x - q.x0) * k, q.y0 + (c.y - q.y0) * k + Math.sin(k * Math.PI) * q.vys, q.z0 + (c.z - q.z0) * k);
        q.m.rotation.x += dt * 9;
        if (k >= 1) {
          this.del(q.id);
          q.konec && q.konec();
        }
        continue;
      }
      if (q.lezi) {
        if (q.t > 80) this.del(q.id);
        continue;
      }
      q.vy -= 9.5 * dt;
      p.x += q.vx * dt;
      p.y += q.vy * dt;
      p.z += q.vz * dt;
      q.m.rotation.x += q.w * dt;
      q.m.rotation.y += q.w * 0.6 * dt;
      if (q.vx * q.vx + q.vz * q.vz > 0.05) g.W.collide(p, 0.12);
      const y = g.W.height(p.x, p.z);
      if (p.y < y) {
        p.y = y;
        if (q.vy < -1.2) zvuk && zvuk(q);
        q.vy *= -0.38;
        q.vx *= 0.62;
        q.vz *= 0.62;
        q.w *= 0.5;
        if (Math.abs(q.vy) < 0.5 && hyp(q.vx, q.vz) < 0.25) {
          q.lezi = 1;
          q.m.rotation.set(0, q.m.rotation.y, 0);
        }
      }
    }
  }
  let_(k, od, cil, d, vys, konec) {
    this.add('l' + Math.random(), k, od.x, od.y, od.z, 0, 0, 0, { x0: od.x, y0: od.y, z0: od.z, cil, d, vys, konec });
  }
  clear() {
    while (this.l.length) this.del(this.l[0].id);
  }
}
export { put };
