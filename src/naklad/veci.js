// Big things: how they look, what they weigh, what they are worth and how they move.
// Metres, everything stands on y = 0, front = +z. s = 0..3 says how battered it is: parts fall off, the shape gets dented.
import * as T from 'three';
import { Geo, lin, mulc } from '../lp.js';
import { flatMat } from '../gfx.js';

const W1 = [[0, 1]],
  SHINE = [1.1, 0, 0],
  SOFT = [0.35, 0, 0];
const wood = lin(0x8a5a30),
  woodD = lin(0x5c381d),
  steel = lin(0xaab2ba),
  dark = lin(0x24242a),
  brass = lin(0xd9a031),
  white = lin(0xf2f0ea);

// a ring of points for tubes
const circle = (r, y, n = 12, ax = 'y', off = [0, 0, 0]) =>
  Array.from({ length: n + 1 }, (_, i) => {
    const a = (i / n) * Math.PI * 2,
      c = Math.cos(a) * r,
      s = Math.sin(a) * r;
    return ax === 'y' ? [c + off[0], y, s + off[2]] : [off[0] + y, c + off[1], s + off[2]];
  });

const SHAPES = {
  // cast iron bathtub on four paws, long along z, the tap end is the back
  vana(q, s) {
    const out = white,
      rim = [0.4, 0.86];
    q.loft(
      [
        { p: [0, 0.17, 0], r: [0.2, 0.6] },
        { p: [0, 0.27, 0], r: [0.31, 0.75] },
        { p: [0, 0.6, 0], r: [0.385, 0.84] },
        { p: [0, 0.645, 0], r: [rim[0] + 0.035, rim[1] + 0.035] },
        { p: [0, 0.665, 0], r: [rim[0] + 0.03, rim[1] + 0.03] },
        { p: [0, 0.64, 0], r: [0.355, 0.81] },
        { p: [0, 0.36, 0], r: [0.29, 0.72] },
        { p: [0, 0.27, 0], r: [0.17, 0.55] },
      ],
      { n: 12, e: 2.7, col: i => (i > 4 ? lin(0xdfe9ec) : i === 0 ? mulc(out, 0.82) : out), cap0: true, cap1: true, c1: lin(0xc9d8dc), m: [0.9, 0, 0], wob: 0.012 },
    );
    for (const [x, z] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) {
      if (s > 1 && x > 0 && z > 0) continue;
      q.tube([[x * 0.23, 0.28, z * 0.5], [x * 0.31, 0.15, z * 0.56], [x * 0.29, 0.03, z * 0.6]], [0.055, 0.04, 0.055], brass, W1, { n: 5, m: SHINE });
    }
    if (s < 3) {
      q.tube([[0, 0.55, -0.88], [0, 0.86, -0.88], [0, 0.93, -0.8], [0, 0.88, -0.7]], 0.024, brass, W1, { n: 6, m: [1.6, 0, 0] });
      for (const x of [-0.11, 0.11]) q.ico([x, 0.74, -0.87], 0.045, brass, W1, { m: [1.6, 0, 0] });
      q.tube([[-0.11, 0.74, -0.88], [0.11, 0.74, -0.88]], 0.017, brass, W1, { n: 5, m: [1.6, 0, 0] });
    }
    if (s < 2) q.ico([0.24, 0.7, 0.72], [0.07, 0.055, 0.07], lin(0xffc81e), W1); // the duck that survived
  },
  // washing machine that never finished its last cycle
  pracka(q, s) {
    const c = lin(0xe9ecee);
    q.box([0, 0.46, 0], [0.64, 0.84, 0.6], (i) => (i === 0 ? c : mulc(c, i === 1 ? 0.8 : 0.93)), W1, { m: SOFT });
    q.box([0, 0.8, 0.315], [0.58, 0.12, 0.03], lin(0x5b83a8));
    for (let i = 0; i < 3; i++) q.tube([[0.04 + i * 0.09, 0.8, 0.32], [0.04 + i * 0.09, 0.8, 0.36]], 0.028, i ? white : lin(0xe5402c), W1, { n: 7 });
    if (s < 2) q.box([-0.17, 0.8, 0.335], [0.18, 0.07, 0.02], white);
    q.tube(circle(0.2, 0, 14, 'y').map(([x, , z]) => [x, 0.45 + z, 0.32]), 0.035, steel, W1, { n: 5, m: SHINE, cap0: false, cap1: false });
    q.ico([0, 0.45, 0.3], [0.185, 0.185, 0.06], lin(0x2c4a62), W1, { d: 1, m: [2.2, 0, 0] });
    q.ico([0.05, 0.38, 0.35], [0.08, 0.05, 0.02], lin(0xd84f8a), W1);
    for (const x of [-0.26, 0.26]) for (const z of [-0.23, 0.23]) q.tube([[x, 0, z], [x, 0.06, z]], 0.035, dark, W1, { n: 5 });
    q.tube([[-0.2, 0.7, -0.3], [-0.24, 0.5, -0.42], [-0.18, 0.2, -0.4], [-0.3, 0.06, -0.62]], 0.03, lin(0x8b9298), W1, { n: 5 });
    if (s > 0) q.box([0.1, 0.9, -0.02], [0.5, 0.03, 0.5], mulc(c, 0.7), W1, { x: [0.97, 0.12 * s, 0], y: [-0.12 * s, 0.97, 0] });
    else q.box([0, 0.9, 0], [0.66, 0.05, 0.62], white, W1, { m: SOFT });
  },
  // the sofa, front = +z = where the sitters look
  gauc(q, s) {
    const c = lin(0xb0612b),
      d = lin(0x7d3f1b),
      str = lin(0xe0a24a);
    q.box([0, 0.24, 0], [1.9, 0.22, 0.8], d);
    q.box([0, 0.66, -0.36], [1.9, 0.76, 0.24], (i) => (i === 0 ? c : d), W1, { taper: [0.96, 0.7] });
    for (const x of [-1, 1]) q.loft([[0.12, 0.12, 0.4], [0.5, 0.13, 0.42], [0.6, 0.17, 0.44], [0.68, 0.11, 0.4]].map(([y, a, b]) => ({ p: [x * 0.96, y, 0.02], r: [a, b] })), { n: 8, e: 3, col: c, cap1: true, wob: 0.03 });
    for (let i = 0; i < 3; i++) {
      if (s > 1 && i === 2) continue;
      q.box([(i - 1) * 0.58, 0.42, 0.05], [0.56, 0.17, 0.68], (f) => (f === 4 ? (i % 2 ? str : c) : c), W1, { taper: [0.93, 0.93] });
      q.box([(i - 1) * 0.58, 0.72, -0.19], [0.55, 0.46, 0.14], i % 2 ? c : str, W1, { taper: [0.9, 0.8] });
    }
    for (const [x, z] of [[0.85, 0.32], [-0.85, 0.32], [0.85, -0.38], [-0.85, -0.38]]) if (!(s > 0 && x > 0 && z > 0)) q.tube([[x, 0, z], [x, 0.15, z]], [0.025, 0.045], woodD, W1, { n: 5 });
    if (s > 1) for (let i = 0; i < 4; i++) q.tube(Array.from({ length: 9 }, (_, k) => [0.42 + i * 0.1 + Math.cos(k * 1.6) * 0.03, 0.34 + k * 0.035, 0.1 + Math.sin(k * 1.6) * 0.03]), 0.008, steel, W1, { n: 3 });
  },
  // oak barrel lying on its side: rolls along z, axis = x. Middle in y = .36
  sud(q, s) {
    const R = [[-0.48, 0.265], [-0.3, 0.33], [0, 0.36], [0.3, 0.33], [0.48, 0.265]],
      hoop = lin(0x4b4f55);
    q.loft(
      R.map(([x, r]) => ({ p: [x, 0.36, 0], r: [r, r], x: [0, 1, 0], z: [0, 0, 1] })),
      { n: 14, e: 2, col: (i, k) => (s > 1 && k === 3 && i === 1 ? null : mulc(wood, k % 2 ? 1.08 : 0.86)), cap0: true, cap1: true, c0: lin(0xc48a4c), c1: lin(0xc48a4c), wob: 0.01 },
    );
    for (const [x, r] of [[-0.4, 0.305], [-0.17, 0.352], [0.17, 0.352], [0.4, 0.305]]) if (!(s > 2 && x > 0.3)) q.tube(circle(r, x, 14, 'x', [0, 0.36, 0]), 0.018, hoop, W1, { n: 4, m: SHINE, cap0: false, cap1: false });
    q.tube([[0.49, 0.36, 0.1], [0.58, 0.36, 0.1]], 0.035, brass, W1, { n: 6, m: SHINE });
    q.tube([[0, 0.7, 0], [0, 0.75, 0]], 0.04, lin(0xc48a4c), W1, { n: 6 });
  },
  // tractor tyre standing on its tread
  pneu(q, s) {
    const r = 0.62,
      c = lin(0x303036),
      P = [];
    for (let i = 0; i <= 18; i++) {
      const a = (i / 18) * Math.PI * 2;
      P.push([0, r + Math.cos(a) * 0.46, Math.sin(a) * 0.46]);
    }
    q.tube(P, [0.19, 0.17].concat(Array(17).fill(0.17)).map(() => [0.2, 0.165]), c, W1, { n: 7, ref: [1, 0, 0], cap0: false, cap1: false, m: [0.25, 0, 0], wob: 0.01 });
    for (let i = 0; i < 18; i++) {
      if (s > 1 && i % 5 === 0) continue;
      const a = (i / 18) * Math.PI * 2,
        y = r + Math.cos(a) * 0.6,
        z = Math.sin(a) * 0.6,
        k = i % 2 ? 1 : -1;
      q.box([k * 0.09, y, z], [0.24, 0.07, 0.07], mulc(c, 0.75), W1, { x: [0.94, -Math.sin(a) * 0.3 * k, Math.cos(a) * 0.3 * k], y: [0, Math.cos(a), Math.sin(a)] });
    }
    if (s < 3) q.tube([[0.19, r + 0.12, 0.3], [0.23, r + 0.15, 0.33]], 0.05, lin(0xe5402c), W1, { n: 6 }); // the patch that holds it all together
  },
  // canoe, long along z
  kanoe(q, s) {
    const c = lin(0xd7402e),
      L = 2.25,
      N = [[-1, 0.03, 0.32, 0.44], [-0.82, 0.17, 0.12, 0.36], [-0.45, 0.33, 0.04, 0.33], [0, 0.38, 0.02, 0.32], [0.45, 0.33, 0.04, 0.33], [0.82, 0.17, 0.12, 0.36], [1, 0.03, 0.32, 0.44]];
    const at = (i, u) => {
      const [t, w, y0, y1] = N[i];
      return [Math.sin(u) * w, y0 + (y1 - y0) * (1 - Math.cos(u)), t * L];
    };
    const K = 6;
    for (let i = 0; i < N.length - 1; i++) {
      for (let k = 0; k < K; k++) {
        const u0 = -Math.PI / 2 + (k / K) * Math.PI,
          u1 = -Math.PI / 2 + ((k + 1) / K) * Math.PI;
        if (s > 1 && i === 3 && k === 1) continue;
        q.quad(at(i, u0), at(i, u1), at(i + 1, u1), at(i + 1, u0), k === 0 || k === K - 1 ? white : i % 5 ? c : mulc(c, 0.85), W1, [0.7, 0, 0]);
      }
      for (const u of [-Math.PI / 2, Math.PI / 2]) q.tube([at(i, u), at(i + 1, u)], 0.022, wood, W1, { n: 4 });
    }
    for (const z of [-0.8, 0.8]) q.box([0, 0.3, z], [0.62, 0.03, 0.2], lin(0xc48a4c));
    if (s < 3) q.tube([[0.12, 0.2, -1.0], [0.05, 0.36, 0.7]], 0.018, lin(0xc48a4c), W1, { n: 5 });
  },
  // church bell standing on its rim, with the beam it fell down with
  zvon(q, s) {
    const c = lin(0xb5813a);
    q.loft([[0, 0.56], [0.07, 0.55], [0.2, 0.44], [0.55, 0.33], [0.8, 0.29], [0.92, 0.2], [0.97, 0.08]].map(([y, r]) => ({ p: [0, y, 0], r: [r, r] })), {
      n: 14,
      e: 2,
      col: i => (i === 0 || i === 3 ? mulc(c, 1.25) : c),
      cap1: true,
      m: [1.3, 0, 0],
      wob: 0.008,
    });
    for (const y of [0.13, 0.62]) q.tube(circle(y < 0.3 ? 0.5 : 0.325, y, 14), 0.016, mulc(c, 0.7), W1, { n: 4, cap0: false, cap1: false, m: SHINE });
    q.tube([[-0.12, 0.96, 0], [-0.08, 1.12, 0], [0.08, 1.12, 0], [0.12, 0.96, 0]], 0.035, mulc(c, 0.8), W1, { n: 5, m: SHINE });
    if (s < 2) q.box([0, 1.2, 0], [0.95, 0.16, 0.2], woodD);
    else q.box([-0.15, 1.2, 0], [0.55, 0.16, 0.2], woodD, W1, { x: [0.95, 0.3, 0], y: [-0.3, 0.95, 0] });
  },
  // upright piano on four little wheels, keys look to +z
  klavir(q, s) {
    const c = lin(0x4a2a1c),
      d = lin(0x2f1a12);
    q.box([0, 0.68, -0.12], [1.46, 1.14, 0.42], (i) => (i === 0 ? c : d), W1, { m: [0.8, 0, 0] });
    q.box([0, 0.66, 0.22], [1.46, 0.12, 0.36], c, W1, { m: [0.8, 0, 0] });
    for (const x of [-0.68, 0.68]) {
      q.box([x, 0.38, 0.32], [0.08, 0.48, 0.1], d);
      q.box([x, 0.13, 0.05], [0.12, 0.09, 0.76], d);
    }
    if (s < 1) q.box([0, 1.28, -0.12], [1.54, 0.06, 0.5], c, W1, { m: [0.9, 0, 0] });
    else q.box([0.05, 1.33, -0.16], [1.54, 0.05, 0.48], c, W1, { x: [0.995, 0.06, 0], y: [-0.06, 0.9, 0.4] });
    for (let i = 0; i < 14; i++) {
      const x = -0.62 + i * 0.0955;
      if (s > 0 && (i * 7 + s * 3) % 13 < s * 3) continue; // teeth knocked out
      q.box([x, 0.735, 0.27], [0.086, 0.035, 0.24], white, W1, { m: [0.7, 0, 0] });
      if (![2, 6, 9, 13].includes(i)) q.box([x + 0.048, 0.765, 0.21], [0.044, 0.035, 0.13], dark);
    }
    q.box([0, 0.96, 0.11], [0.5, 0.26, 0.02], lin(0xf0e2bd), W1, { y: [0, 0.96, -0.25] });
    for (const x of [-0.6, 0.6]) for (const z of [-0.24, 0.36]) q.tube([[x - 0.03, 0.05, z], [x + 0.03, 0.05, z]], 0.055, brass, W1, { n: 8, ref: [0, 0, 1], m: SHINE });
    for (const x of [-0.45, 0.45]) if (s < 2) q.tube([[x, 0.9, 0.1], [x, 0.94, 0.2], [x, 1.08, 0.2]], 0.018, brass, W1, { n: 5, m: SHINE });
  },
};

// n name · kg · v value in Kc · size [w, h, l] · mu [standing, sliding, sideways] grip on the ground
// roll: radius when it rolls around its x axis · wheels: runs along z · seats: where riders sit [x, y, z] · frag: how fast it loses value
export const KINDS = {
  pracka: { n: 'Pračka', kg: 65, v: 900, size: [0.64, 0.9, 0.6], mu: [0.58, 0.32], frag: 1, seats: [[0, 0.55, 0]] },
  sud: { n: 'Sud', kg: 90, v: 1400, size: [0.96, 0.72, 0.72], mu: [0.07, 0.035, 0.6], roll: 0.36, frag: 0.8 },
  gauc: { n: 'Gauč s výhledem', kg: 105, v: 1600, size: [2.05, 1, 0.85], mu: [0.42, 0.18], frag: 0.7, seats: [[0, 0.12, 0.05], [0.58, 0.12, 0.05]] },
  vana: { n: 'Litinová vana', kg: 98, v: 2200, size: [0.86, 0.7, 1.8], mu: [0.44, 0.13], frag: 0.8, seats: [[0, 0.02, -0.38], [0, 0.02, 0.38]] },
  pneu: { n: 'Pneumatika z traktoru', kg: 85, v: 1100, size: [0.4, 1.24, 1.24], mu: [0.06, 0.03, 0.7], roll: 0.62, frag: 0.3 },
  kanoe: { n: 'Kánoe', kg: 38, v: 1800, size: [0.78, 0.45, 4.5], mu: [0.5, 0.16], carry: 1, frag: 1.1, seats: [[0, 0, -0.7], [0, 0, 0.7]] },
  zvon: { n: 'Zvon svaté Ludmily', kg: 135, v: 4200, size: [1.12, 1.25, 1.12], mu: [0.46, 0.24], frag: 0.6 },
  klavir: { n: 'Pianino', kg: 230, v: 6500, size: [1.5, 1.3, 0.86], mu: [0.12, 0.035, 0.42], wheels: 1, frag: 1.3, seats: [[0, 0.95, -0.1]] },
};
for (const k in KINDS) KINDS[k].build = SHAPES[k];

// ---- geometry with dents: the same corner always moves the same way, so faces stay together
const hash = (x, y, z, s) => {
  const v = Math.sin(x * 127.1 + y * 311.7 + z * 74.7 + s * 17.3) * 43758.5453;
  return v - Math.floor(v) - 0.5;
};
const geos = {};
export function thingGeo(kind, s = 0) {
  return (geos[kind + s] ||= (() => {
    const q = new Geo(kind.length * 7 + 3, 0.07);
    KINDS[kind].build(q, s);
    if (s) {
      const P = q.p,
        k = s * 0.035;
      for (let i = 0; i < P.length; i += 3) {
        const x = Math.round(P[i] * 50) / 50,
          y = Math.round(P[i + 1] * 50) / 50,
          z = Math.round(P[i + 2] * 50) / 50;
        P[i] += hash(x, y, z, 1) * k;
        P[i + 1] += hash(x, y, z, 2) * k * Math.min(1, y * 4);
        P[i + 2] += hash(x, y, z, 3) * k;
      }
      for (let i = 0; i < q.c.length; i += 12) {
        // scratches, whole faces go darker
        const d = hash(i, s, 1, 5) + 0.5 < s * 0.12 ? 0.55 : 1;
        for (let j = 0; j < 12; j += 4) for (let c = 0; c < 3; c++) q.c[i + j + c] *= d;
      }
    }
    return q.build();
  })());
}
let mat;
export const thingMat = () => (mat ||= flatMat({ ns: '14.' }));
export function thingMesh(kind, s = 0) {
  const m = new T.Mesh(thingGeo(kind, s), thingMat());
  m.layers.enable(2);
  return m;
}
