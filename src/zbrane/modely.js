// Low poly models of the weapons and of what belongs to them. Metres, the grip is at 0,0,0, forward is +z, up is +y.
import * as T from 'three';
import { toGeo, lin, mulc, mixc } from '../lp.js';
import { flatMat } from '../gfx.js';

const W = [[0, 1]],
  X = [1, 0, 0],
  Y = [0, 1, 0],
  M = [1, 0, 0],
  PI = Math.PI;
const cache = {};
let mat;
export const flat = () => (mat ||= flatMat({ ns: '26.' }));
// one mesh of a model, the geometry is shared
export const part = (k, m) => {
  const g = (cache[k] ||= toGeo(PARTS[k], 7, 0.07)),
    q = new T.Mesh(g, m || flat());
  q.layers.enable(2);
  q.frustumCulled = false;
  return q;
};
export const group = (...l) => {
  const g = new T.Group();
  for (const q of l) g.add(q);
  return g;
};
const circle = (r, y, n = 12, a0 = 0) =>
  Array.from({ length: n + 1 }, (_, i) => {
    const a = a0 + (i / n) * 2 * PI;
    return [Math.sin(a) * r, y, Math.cos(a) * r];
  });
// a round thing standing on y: profile [[y, r], …]
const lathe = (q, prof, col, o = {}) => q.loft(prof.map(([y, r, rz]) => ({ p: [o.cx || 0, y, o.cz || 0], r: [r, rz ?? r] })), { n: 10, wob: 0.01, cap0: true, cap1: true, e: 2, ...o, col });
// a round thing lying along z: profile [[z, r], …]
const along = (q, prof, col, o = {}) => q.loft(prof.map(([z, r, ry, oy]) => ({ p: [o.cx || 0, (o.cy || 0) + (oy || 0), z], r: [r, ry ?? r] })), { n: 9, x: X, z: Y, wob: 0.01, cap0: true, cap1: true, e: 2, ...o, col });
const eye = (q, p, r, look = [0, 0, 1]) => {
  q.ico(p, r, [0.92, 0.92, 0.9], W, { d: 1, m: [1.2, 0, 0] });
  const l = Math.hypot(...look) || 1;
  q.ico([p[0] + (look[0] / l) * r * 0.62, p[1] + (look[1] / l) * r * 0.62, p[2] + (look[2] / l) * r * 0.62], r * 0.55, [0.015, 0.012, 0.012], W, { d: 1, m: [1.6, 0, 0] });
};

const IRON = 0x565b63,
  DARK = 0x24252a,
  GOLD = 0xf0b32a;

export const PARTS = {
  // ==================== Parukářka ====================
  // the live Christmas carp, held by the tail
  kapr: q => {
    const back = lin(0x56642f),
      side = lin(0xb0953f),
      bel = lin(0xecd79c),
      fin = lin(0xb8602c);
    const R = [
      [-0.03, 0.016, 0.05, 0],
      [0.06, 0.03, 0.052, 0],
      [0.16, 0.058, 0.094, 0.004],
      [0.28, 0.08, 0.136, 0.01],
      [0.4, 0.086, 0.142, 0.008],
      [0.5, 0.078, 0.12, 0],
      [0.57, 0.062, 0.088, -0.008],
      [0.615, 0.04, 0.05, -0.016],
    ];
    q.loft(
      R.map(([z, x, y, o]) => ({ p: [0, o, z], r: [x, y] })),
      { n: 10, x: X, z: Y, cap0: true, cap1: true, c1: lin(0xc98a7a), m: [0.9, 0, 0], wob: 0.02, col: (i, k, a) => (Math.cos(a) > 0.5 ? back : Math.cos(a) < -0.55 ? bel : (i + k) % 2 ? side : mulc(side, 0.8)) },
    );
    const f = (a, b, c) => q.tri(a, b, c, fin, W, [0.5, 0, 0]);
    f([0, 0.03, -0.01], [0, 0.15, -0.17], [0, 0.0, -0.08]);
    f([0, -0.03, -0.01], [0, 0.0, -0.08], [0, -0.14, -0.16]);
    f([0, 0.1, 0.16], [0, 0.235, 0.22], [0, 0.15, 0.33]);
    f([0, 0.235, 0.22], [0, 0.17, 0.44], [0, 0.14, 0.33]);
    f([0, -0.1, 0.18], [0, -0.18, 0.1], [0, -0.12, 0.25]);
    for (const s of [1, -1]) {
      f([s * 0.076, -0.06, 0.44], [s * 0.18, -0.13, 0.33], [s * 0.074, -0.1, 0.37]);
      // gill and barbel
      q.tube(
        [
          [s * 0.076, 0.07, 0.47],
          [s * 0.087, 0, 0.455],
          [s * 0.072, -0.07, 0.47],
        ],
        0.007,
        mulc(back, 0.7),
        W,
        { n: 4 },
      );
      q.tube(
        [
          [s * 0.03, -0.03, 0.61],
          [s * 0.06, -0.075, 0.63],
          [s * 0.065, -0.11, 0.62],
        ],
        [0.007, 0.006, 0.003],
        fin,
        W,
        { n: 4 },
      );
    }
  },
  kaprOko: q => eye(q, [0, 0, 0], 0.036),
  kaprPusa: q => q.tube(circle(0.034, 0, 8).map(([x, , z]) => [x, z * 1.15, 0]), 0.013, lin(0xd99a86), W, { n: 5, ref: [0, 0, 1], m: M }),
  // blue tub with water, as on every corner before Christmas
  kad: q => {
    lathe(q, [[0, 0.46], [0.02, 0.5], [0.5, 0.56], [0.56, 0.6], [0.58, 0.58], [0.56, 0.54], [0.46, 0.53]], i => lin(i > 2 ? 0x2f86d6 : 0x2673c2), { n: 14, cap1: true, c1: lin(0x4f8fa0), m: [0.7, 0, 0] });
    for (const s of [1, -1]) q.tube([[s * 0.58, 0.46, -0.1], [s * 0.66, 0.42, 0], [s * 0.58, 0.46, 0.1]], 0.018, lin(0x1f5fa6), W, { n: 5 });
  },
  cedule: q => {
    q.box([0, 0.55, -0.02], [0.05, 1.1, 0.03], lin(0x8a6238));
    q.box([0, 0.92, 0.01], [0.62, 0.46, 0.02], lin(0xc9a26a));
  },
  holinka: q => {
    lathe(q, [[0.02, 0.055, 0.06], [0.1, 0.05, 0.055], [0.24, 0.06, 0.062], [0.26, 0.064, 0.066]], lin(0xe8b71c), { n: 8, m: [0.8, 0, 0], c1: lin(0x3a2f10) });
    q.box([0, 0.045, 0.075], [0.1, 0.075, 0.13], lin(0xe8b71c), W, { taper: [0.85, 0.75], m: [0.8, 0, 0] });
    q.box([0, 0.01, 0.045], [0.112, 0.022, 0.22], lin(0x3a3220));
  },
  // the hook for manhole covers
  hak: q => {
    q.tube([[-0.13, 0, 0], [0.13, 0, 0]], 0.018, lin(0xd9502c), W, { n: 6 });
    q.tube([[0, 0, 0], [0, 0, 0.72], [0, -0.03, 0.8], [0, -0.1, 0.82], [0, -0.13, 0.76], [0, -0.1, 0.71]], [0.015, 0.015, 0.016, 0.017, 0.015, 0.008], lin(0x8d949c), W, { n: 6, m: [1.2, 0, 0] });
  },
  poklop: q => {
    const c = lin(IRON),
      l = lin(0x7f868f);
    lathe(q, [[-0.024, 0.31], [0.018, 0.325], [0.024, 0.31]], c, { n: 16, m: [0.8, 0, 0], wob: 0 });
    q.tube(circle(0.27, 0.026, 16), 0.009, l, W, { n: 4, ref: Y, m: M });
    q.tube(circle(0.27, -0.026, 16), 0.009, l, W, { n: 4, ref: Y, m: M });
    // a paw in the middle, the town has a sense of humour
    for (const s of [1, -1]) {
      q.ico([0, s * 0.028, -0.03], [0.07, 0.012, 0.058], l, W, { m: M });
      for (const [x, z] of [[-0.085, 0.045], [-0.032, 0.09], [0.032, 0.09], [0.085, 0.045]]) q.ico([x, s * 0.028, z], [0.028, 0.011, 0.034], l, W, { m: M });
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * 2 * PI;
        q.box([Math.sin(a) * 0.215, s * 0.027, Math.cos(a) * 0.215], [0.05, 0.012, 0.022], l, W, { x: [Math.cos(a), 0, -Math.sin(a)], m: M });
      }
    }
    q.box([0, 0.03, 0.17], [0.05, 0.02, 0.02], lin(0x18181b));
  },
  dira: q => {
    lathe(q, [[-0.03, 0.44], [0.02, 0.43], [0.022, 0.335], [-0.03, 0.335]], i => lin(i < 1 ? 0x8f8a82 : 0x6d6f75), { n: 16, cap0: false, cap1: false, wob: 0.02 });
    lathe(q, [[-0.02, 0.33], [-0.018, 0.33]], [0.006, 0.006, 0.008], { n: 16, wob: 0 });
  },
  rohlik: q => {
    const c = lin(0xd9954a),
      d = lin(0xb9702c);
    const P = [[-0.12, 0, 0.012], [-0.085, 0, 0.003], [-0.03, 0, -0.004], [0.03, 0, -0.004], [0.085, 0, 0.003], [0.12, 0, 0.012]];
    q.tube(P, [0.01, 0.028, 0.034, 0.034, 0.028, 0.01], (i, k) => ((i + k) % 3 ? c : d), W, { n: 7, wob: 0.05, m: [0.5, 0, 0] });
    for (let i = 0; i < 7; i++) q.box([(i - 3) * 0.03, 0.034, (i % 2) * 0.012 - 0.006], [0.006, 0.004, 0.006], [0.95, 0.93, 0.88]);
  },
  pytel: q => {
    const c = lin(0xcaa676);
    lathe(q, [[0, 0.09, 0.06], [0.12, 0.1, 0.068], [0.25, 0.095, 0.06], [0.27, 0.105, 0.07]], (i, k) => (k % 2 ? c : mulc(c, 0.88)), { n: 8, wob: 0.09, cap1: true, c1: mulc(c, 0.4) });
    for (const [x, z, a] of [[-0.05, 0, 0.25], [0.01, 0.025, -0.1], [0.055, -0.01, -0.35], [-0.015, -0.03, 0.1]]) q.tube([[x, 0.2, z], [x + a * 0.05, 0.3, z], [x + a * 0.14, 0.38, z]], [0.026, 0.03, 0.012], lin(0xd9954a), W, { n: 6, wob: 0.05 });
  },
  // the little keg: body and limbs are separate, he hugs his mum
  soudek: q => {
    const w = lin(0xb9793a);
    lathe(q, [[-0.17, 0.115], [-0.09, 0.15], [0, 0.162], [0.09, 0.15], [0.17, 0.115]], (i, k) => (k % 2 ? w : mulc(w, 0.82)), { n: 10, m: [0.35, 0, 0], c1: lin(0xd9a766), c0: lin(0x8a5a2a) });
    for (const [y, r] of [[-0.12, 0.14], [0.12, 0.14], [0.045, 0.16], [-0.045, 0.16]]) q.tube(circle(r, y, 12), 0.0085, lin(0x7b828b), W, { n: 4, ref: Y, m: [1.4, 0, 0] });
    // the bung on top and a leaf of hops behind his ear
    lathe(q, [[0.165, 0.03], [0.2, 0.024]], lin(0x8a5a2a), { n: 7 });
    q.tri([0.05, 0.17, 0.02], [0.13, 0.23, 0.05], [0.1, 0.17, -0.05], lin(0x5f9a34));
    q.tri([0.05, 0.17, 0.02], [0.12, 0.26, -0.02], [0.1, 0.17, -0.05], lin(0x76b03e));
  },
  soudekPipa: q => {
    q.tube([[0, 0, 0], [0, 0, 0.07], [0, -0.03, 0.095], [0, -0.055, 0.095]], [0.016, 0.017, 0.016, 0.014], lin(GOLD), W, { n: 6, m: [1.7, 0.1, 0] });
    q.tube([[0, 0.01, 0.045], [0, 0.055, 0.045]], 0.007, lin(GOLD), W, { n: 5, m: M });
    q.box([0, 0.06, 0.045], [0.06, 0.014, 0.018], lin(0xe5402c));
  },
  soudekOko: q => eye(q, [0, 0, 0], 0.03),
  soudekRuka: q => {
    q.tube([[0, 0, 0], [0, -0.01, 0.1], [0, 0, 0.2]], [0.016, 0.014, 0.014], lin(0x9a6430), W, { n: 5 });
    q.ico([0, 0, 0.225], [0.032, 0.024, 0.036], lin(0xf4f0e4), W, { d: 1 });
  },
  soudekNoha: q => {
    q.tube([[0, 0, 0], [0, -0.07, 0.03], [0, -0.13, 0.0]], [0.018, 0.016, 0.016], lin(0x9a6430), W, { n: 5 });
    q.box([0, -0.145, 0.028], [0.05, 0.034, 0.1], lin(0x2f4f7a), W, { taper: [0.9, 0.8] });
  },
  sprej: q => {
    lathe(q, [[-0.1, 0.03], [-0.095, 0.034], [0.07, 0.034], [0.085, 0.026], [0.09, 0.012], [0.11, 0.012]], i => lin(i === 1 ? GOLD : 0xd9dde2), { n: 10, m: [1.5, 0.06, 0], wob: 0 });
    lathe(q, [[-0.05, 0.0348], [0.035, 0.0348]], lin(0x7a2bd0), { n: 10, cap0: false, cap1: false, wob: 0 });
    q.ico([0, -0.005, 0.036], [0.018, 0.024, 0.004], lin(0xffe27a), W, { d: 1, m: [1.6, 0.4, 0] });
    lathe(q, [[0.11, 0.015], [0.132, 0.014]], lin(0xf4f2ec), { n: 7 });
    q.box([0, 0.122, 0.015], [0.006, 0.006, 0.006], lin(DARK));
  },
};
export const M_ = { W, X, Y, M, IRON, DARK, GOLD, circle, lathe, along, eye, mixc, PI };
