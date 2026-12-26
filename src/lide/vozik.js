// The cart of the cleaning service, the collecting yard, and how a body lies on them.
import * as T from 'three';
import { toGeo, lin, rng } from '../lp.js';
import { flatMat } from '../gfx.js';
import { plate } from '../props2.js';
import { item } from '../bits.js';
import { ik2 } from '../rig.js';

const W1 = [[0, 1]];
let mat;
const mesh = geo => {
  const m = new T.Mesh(geo, (mat ||= flatMat({ ns: '30.' })));
  m.layers.enable(2);
  m.frustumCulled = false;
  return m;
};
export const BED = 0.6, // height of the loading area
  ARM = 1.55; // from the man who pushes to the middle of the cart

// front = +z, the handle is behind
export function cart(scene) {
  const g = toGeo(
      q => {
        const o = lin(0xf08a1e),
          d = lin(0x3a3f46),
          w = lin(0xf0ede4),
          wood = lin(0xb98a55);
        for (let i = 0; i < 4; i++) q.box([(i - 1.5) * 0.225, BED - 0.03, 0], [0.21, 0.05, 1.8], wood);
        for (const s of [1, -1]) {
          q.box([s * 0.47, BED + 0.07, 0], [0.04, 0.2, 1.84], o);
          q.box([s * 0.495, BED + 0.07, 0], [0.015, 0.06, 1.84], w);
          q.tube([[s * 0.5, 0.32, -0.05], [s * 0.57, 0.32, -0.05]], 0.32, lin(0x24262a), W1, { n: 12, ref: [0, 0, 1] });
          q.tube([[s * 0.56, 0.32, -0.05], [s * 0.59, 0.32, -0.05]], 0.12, o, W1, { n: 8, ref: [0, 0, 1] });
          q.tube([[s * 0.36, BED - 0.06, -0.7], [s * 0.36, 0.95, -1.28]], 0.02, d, W1, { n: 5 });
          q.tube([[s * 0.36, BED - 0.05, -0.75], [s * 0.36, 0.05, -0.8]], 0.02, d, W1, { n: 5 });
        }
        q.box([0, BED + 0.07, -0.91], [0.94, 0.2, 0.04], o);
        q.tube([[-0.42, 0.95, -1.28], [0.42, 0.95, -1.28]], 0.022, d, W1, { n: 5 });
        // broom and shovel stand in the corners
        q.tube([[-0.42, 0.5, -0.98], [-0.46, 1.75, -1.02]], 0.017, wood, W1, { n: 5 });
        q.box([-0.465, 1.82, -1.02], [0.34, 0.16, 0.07], lin(0x8a5a2a), W1, { taper: [1.25, 1] });
        q.tube([[0.42, 0.5, -0.98], [0.46, 1.5, -1.02]], 0.017, wood, W1, { n: 5 });
        q.box([0.465, 1.62, -1.02], [0.22, 0.3, 0.03], lin(0x9aa3ab));
      },
      31,
      0.06,
    ),
    m = mesh(g);
  const lamp = mesh(toGeo(q => q.loft([{ p: [0, 0, 0], r: [0.07, 0.07] }, { p: [0, 0.11, 0], r: [0.055, 0.055] }], { n: 8, col: lin(0xff9a1e), cap1: true, wob: 0 }), 3));
  lamp.position.set(0.47, BED + 0.17, 0.86);
  m.add(lamp);
  m.lamp = lamp;
  // what they have picked up so far
  m.kus = ['hovno', 'hovno', 'hovno', 'parek', 'parek'].map((k, i) => {
    const p = item(k);
    p.position.set([-0.3, 0.32, -0.1, 0.25, -0.28][i], BED, [0.74, 0.62, 0.8, -0.72, -0.6][i]);
    p.scale.setScalar(1.25);
    m.add(p);
    return p;
  });
  scene.add(m);
  return m;
}

export const BAYS = ['SKLO', 'BIO', 'BOTY', 'DÁMY A|PÁNI'];
export const bayX = i => (i - 1.5) * 2.3;
export function yard(scene) {
  const r = rng(5),
    g = toGeo(
      q => {
        const wood = lin(0x9a7448),
          post = lin(0x5a4632),
          base = [0x6f8f86, 0x6b5a34, 0x8a7f74, 0xa9a297];
        for (let i = 0; i < 4; i++) {
          const x = bayX(i);
          q.box([x, 0.02, 0], [2.1, 0.12, 1.9], lin(base[i]));
          for (let k = 0; k < 3; k++) q.box([x, 0.2 + k * 0.24, -1], [2.2, 0.2, 0.06], wood);
          q.box([x + 0.55, 0.85, -1.06], [0.08, 1.9, 0.08], post);
        }
        for (let i = 0; i < 5; i++) for (let k = 0; k < 2; k++) q.box([(i - 2) * 2.3, 0.2 + k * 0.24, -0.1], [0.06, 0.2, 1.85], wood);
        // glass, neatly
        for (let i = 0; i < 16; i++) {
          const x = bayX(0) - 0.75 + (i % 6) * 0.29,
            z = -0.7 + Math.floor(i / 6) * 0.3,
            c = lin([0x3f8f4a, 0x7a4a1c, 0xb9d6d2][i % 3]);
          q.loft([{ p: [x, 0.08, z], r: [0.075, 0.075] }, { p: [x, 0.32, z], r: [0.075, 0.075] }, { p: [x, 0.4, z], r: [0.028, 0.028] }, { p: [x, 0.5, z], r: [0.028, 0.028] }], { n: 7, col: c, cap1: true, wob: 0 });
        }
        // compost
        for (let i = 0; i < 15; i++) {
          const a = r() * 6.28,
            d = r() * 0.8;
          q.ico([bayX(1) + Math.sin(a) * d, 0.1 + (0.8 - d) * 0.22, Math.cos(a) * d * 0.8 - 0.1], [0.3, 0.16, 0.28], lin([0x4f7a34, 0x6b4a24, 0x7f9a3a, 0x54391c][i % 4]), W1, { wob: 0.25, s: i });
        }
        // shoes in pairs, by size
        for (let i = 0; i < 12; i++) {
          const k = i >> 1,
            x = bayX(2) - 0.75 + (k % 3) * 0.62 + (i % 2) * 0.17,
            z = -0.55 + Math.floor(k / 3) * 0.62,
            s = 0.8 + k * 0.08,
            c = lin([0xc9302c, 0x2f4f7a, 0x2a2a2e, 0xe0b23a, 0xf0eeea, 0x7a4fd0][k]);
          q.box([x, 0.13, z], [0.12 * s, 0.1, 0.33 * s], c);
          q.box([x, 0.21, z - 0.09 * s], [0.115 * s, 0.12, 0.14 * s], c);
        }
        // the best place of all has a mattress
        for (let k = 0; k < 7; k++) q.box([bayX(3), 0.18, -0.8 + k * 0.265], [1.5, 0.17, 0.262], lin(k % 2 ? 0xe9e4d6 : 0x6f93b8));
      },
      17,
      0.07,
    ),
    m = mesh(g);
  BAYS.forEach((s, i) => {
    const p = plate(s);
    p.children[1].visible = false;
    p.scale.setScalar(4.1);
    p.position.set(bayX(i) + 0.55, 2.0, -0.98);
    m.add(p);
  });
  scene.add(m);
  return m;
}

// ---------- lying bodies ----------
const Q = () => new T.Quaternion(),
  qy = Q(),
  qc = Q(),
  qi = Q(),
  v = new T.Vector3(),
  UP = new T.Vector3(0, 1, 0),
  RX = new T.Vector3(1, 0, 0),
  // two legs: on the back, head to the front. Four legs: on the back, legs up.
  BACK = Q().setFromAxisAngle(new T.Vector3(0, 1, 1).normalize(), Math.PI),
  LEGS = Q().setFromAxisAngle(new T.Vector3(0, 0, 1), Math.PI),
  SIDE = Q().setFromAxisAngle(new T.Vector3(1, 1, 1).normalize(), (Math.PI * 2) / 3);
// takes the finished standing pose and lays the whole body down like a log at p
export function lay(a, p, yaw, pitch = 0, side = 0) {
  const r = a.rig,
    two = a.kind === 'biped',
    ql = side ? SIDE : two ? BACK : LEGS,
    h = side ? 0.24 : two ? 0.14 : a.human ? 0.8 : (a.by || 0.4) + 0.16;
  qc.setFromAxisAngle(UP, yaw).multiply(qi.setFromAxisAngle(RX, pitch));
  qy.setFromAxisAngle(UP, -a.yaw);
  for (let i = 0; i < r.n; i++) {
    v.copy(r.wp[i]).sub(a.pos).applyQuaternion(qy);
    if (two) v.y -= 0.88;
    v.applyQuaternion(ql);
    v.y += h;
    r.wp[i].copy(v.applyQuaternion(qc)).add(p);
    r.wq[i].premultiply(qy).premultiply(ql).premultiply(qc);
  }
  r.write();
  r.skel.update();
}
const t1 = new T.Vector3(),
  hint = new T.Vector3();
// both hands of the man who pushes hold the handle
export function hold(a, m) {
  const r = a.rig,
    ix = a.ix;
  for (const [n, s] of [
    ['L', 1],
    ['R', -1],
  ]) {
    t1.set(s * 0.27, 1.0, -1.32).applyQuaternion(m.quaternion).add(m.position);
    hint.set(s * 0.6, -0.8, -0.4).applyQuaternion(m.quaternion);
    ik2(r, ix[n + 'UpperArm'], ix[n + 'Forearm'], ix[n + 'Hand'], t1, hint);
  }
  r.write();
  r.skel.update();
}
