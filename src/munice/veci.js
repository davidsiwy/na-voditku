// Models of the ammunition factory: food, what comes out of the dog, bags, ribbons on trees, tins with coins.
// Letters of a thing (its properties, one per food):
//   h heavy, f fire, b bounces, l liquid, m many small ones, s stinks, a alive, g gold, x giant, v smells nice
import * as T from 'three';
import { toGeo, lin, mulc } from '../lp.js';
import { flatMat } from '../gfx.js';

const W1 = [[0, 1]],
  SHINE = [1.1, 0, 0],
  GOLD = [1.8, 0.22, 0],
  GLOW = [0, 1.3, 0];
const BROWN = lin(0x6f4522),
  GOLDC = lin(0xffc224),
  WHITE = [0.93, 0.93, 0.9],
  BLACK = [0.012, 0.01, 0.01];
export const has = (fl, k) => !!fl && fl.includes(k);

// ---------- faces: every lump has two eyes and an opinion ----------
function eyes(q, y, z, w, r, mood) {
  for (const s of [1, -1]) {
    q.ico([s * w, y, z], r, WHITE, W1, { d: 1, m: [1, 0, 0] });
    q.ico([s * w * 0.9, y - r * 0.12, z + r * 0.78], r * 0.5, BLACK, W1, { m: [1.4, 0, 0] });
    // brows: worried by default, angry when it burns, half closed when drunk
    const t = mood === 'angry' ? -0.55 : mood === 'drunk' ? 0.05 : 0.45,
      dy = mood === 'drunk' ? 0.55 : 1.25;
    q.box([s * w, y + r * dy, z + r * 0.55], [r * 1.9, r * 0.42, r * (mood === 'drunk' ? 1.3 : 0.6)], [0.05, 0.03, 0.015], W1, { x: [1, -s * t, 0], y: [s * t, 1, 0] });
  }
}
// colour of the skin by properties; returns [colour(i, k), material(i, k)]
function skin(fl) {
  if (has(fl, 'g')) return [() => GOLDC, () => GOLD];
  if (has(fl, 'f')) {
    const lava = [lin(0xff7a1a), lin(0xffb020)],
      coal = lin(0x3a1a10);
    const hot = (i, k) => (i * 7 + k * 5) % 7 < 3;
    return [(i, k) => (hot(i, k) ? lava[(i + k) & 1] : coal), (i, k) => (hot(i, k) ? GLOW : [0.2, 0, 0])];
  }
  if (has(fl, 's')) return [(i, k) => ((i * 5 + k * 3) % 6 === 0 ? lin(0x5f7a1c) : lin(0xa7b52e)), () => [0.25, 0.05, 0]];
  if (has(fl, 'v')) return [() => lin(0xc79be0), () => [0.8, 0.05, 0]];
  return [(i, k) => ((i + k) % 5 === 0 ? mulc(BROWN, 0.82) : BROWN), () => [0.35, 0, 0]];
}
// ---------- the lumps ----------
function swirl(q, fl, y0 = 0) {
  const N = 19,
    P = [],
    R = [];
  for (let i = 0; i < N; i++) {
    const t = i / (N - 1),
      a = t * 15.4 + 0.6,
      r = 0.112 * (1 - t) ** 0.85;
    P.push([Math.sin(a) * r, y0 + 0.048 + t * 0.165, Math.cos(a) * r]);
    R.push(0.056 * (1 - t * 0.62));
  }
  P.push([0.012, y0 + 0.245, 0.006]);
  R.push(0.006);
  const [c, m] = skin(fl);
  q.ico([0, y0 + 0.09, 0], [0.1, 0.085, 0.1], c(2, 1), W1, { m: m(2, 1) });
  q.tube(P, R, c, W1, { n: 7, m, ref: [0, 1, 0], wob: 0.05 });
  eyes(q, y0 + 0.125, 0.1, 0.045, 0.034, has(fl, 'f') ? 'angry' : has(fl, 'a') ? 'drunk' : '');
}
function ball(q, fl) {
  const h = has(fl, 'h'),
    b = has(fl, 'b'),
    r = h ? 0.2 : 0.15;
  const plain = !has(fl, 'g') && !has(fl, 'f') && !has(fl, 's') && !has(fl, 'v');
  const [c, m] = skin(fl),
    iron = lin(0x3f3a3a),
    rub = lin(0xe0776c);
  let i = 0;
  q.ico([0, 0, 0], r, n => (i++, plain ? (h ? mulc(iron, 0.9 + 0.25 * ((i * 7) % 3)) : rub) : c(i, i >> 2)), W1, { d: 1, m: plain ? [1.3, 0, 0] : m(1, 1), wob: h ? 0.02 : 0 });
  // glowing cracks and rubber stripes make the two kinds readable while they spin
  const ring = (rr, w, col, mm, tilt) => {
    const P = [];
    for (let k = 0; k <= 14; k++) {
      const a = (k / 14) * 6.2832;
      P.push([Math.sin(a) * rr, Math.cos(a) * rr * tilt, Math.cos(a) * rr * Math.sqrt(1 - tilt * tilt)]);
    }
    q.tube(P, w, col, W1, { n: 4, m: mm, ref: [1, 0, 0] });
  };
  if (b) ring(r * 0.985, r * 0.12, has(fl, 'f') ? lin(0xffc23a) : WHITE, has(fl, 'f') ? GLOW : SHINE, 0.25);
  if (h && has(fl, 'f')) for (const t of [0.9, -0.3]) ring(r * 0.99, r * 0.07, lin(0xff8a1a), GLOW, t);
  if (h && plain && !b) ring(r * 0.99, r * 0.055, lin(0x57504e), SHINE, 0.1);
  eyes(q, r * 0.28, r * 0.86, r * 0.34, r * 0.21, 'angry');
}
function legs(q) {
  // aM.z marks what swings, see walkMat
  const m = [0.3, 0, 1];
  for (const s of [1, -1]) {
    q.tube([[s * 0.05, 0.12, 0], [s * 0.056, 0.03, 0]], 0.015, lin(0xe8b592), W1, { n: 4, m });
    q.box([s * 0.058, 0.018, 0.018], [0.045, 0.036, 0.085], lin(0xe5402c), W1, { m, taper: [0.8, 0.75] });
    q.box([s * 0.058, 0.004, 0.018], [0.049, 0.012, 0.09], WHITE, W1, { m });
  }
}
function pile(q, fl) {
  const [c, m] = fl === 'm' ? [() => lin(0x86b53c), () => SHINE] : skin(fl);
  const at = [[0, 0, 0], [0.09, 0, 0.02], [-0.08, 0, 0.05], [0.02, 0, -0.09], [-0.05, 0, -0.06], [0.05, 0, 0.09], [0.02, 0.075, 0.02], [-0.04, 0.07, 0], [0.05, 0.07, -0.03]];
  const big = has(fl, 'h') ? 1.5 : 1;
  at.forEach(([x, y, z], i) => q.ico([x * big, (y + 0.05) * big, z * big], 0.05 * big * (0.9 + (i % 3) * 0.1), has(fl, 'h') && fl.length < 3 ? lin(0x3f3a3a) : c(i, i), W1, { d: 1, m: m(i, i) }));
}
export const isBall = fl => has(fl, 'h') || has(fl, 'b');
export const radius = fl => (has(fl, 'h') ? 0.2 : has(fl, 'b') ? 0.15 : 0.12) * (has(fl, 'x') ? 3.1 : 1);

// ---------- bags: the content shines through the bottom ----------
function sack(q, fl) {
  const g = lin(0x2fa34c),
    g2 = mulc(g, 1.25);
  const inside = has(fl, 'g') ? GOLDC : has(fl, 'f') ? lin(0xff7a1a) : has(fl, 's') ? lin(0xc6cf3a) : has(fl, 'h') ? lin(0x35403a) : has(fl, 'b') ? lin(0xd98a80) : has(fl, 'm') ? lin(0x9fd048) : has(fl, 'v') ? lin(0xc79be0) : lin(0x4b6b2c);
  const mi = has(fl, 'g') ? [1.4, 0.3, 0] : has(fl, 'f') ? [0.3, 0.9, 0] : has(fl, 's') ? [0.5, 0.15, 0] : [0.7, 0, 0];
  const sag = has(fl, 'h') ? 1.18 : 1;
  q.loft(
    [
      [0, 0.03],
      [0.025, 0.082 * sag],
      [0.085, 0.108 * sag],
      [0.15, 0.092],
      [0.2, 0.045],
      [0.222, 0.02],
    ].map(([y, r]) => ({ p: [0, y, 0], r: [r, r * 0.94] })),
    { n: 9, col: i => (i < 2 ? inside : i === 2 ? mulc(g, 0.9) : g), m: i => (i < 2 ? mi : [0.8, 0, 0]), cap0: true, wob: 0.1 },
  );
  if (has(fl, 'm')) for (let i = 0; i < 7; i++) q.ico([Math.sin(i * 0.9) * 0.088, 0.06 + (i % 3) * 0.035, Math.cos(i * 0.9) * 0.085], 0.026, mulc(inside, 1.1), W1, { m: mi });
  q.ico([0, 0.228, 0], 0.026, g2, W1, { m: SHINE });
  for (const s of [1, -1]) {
    q.tri([s * 0.006, 0.232, 0], [s * 0.085, 0.302, 0.022], [s * 0.052, 0.236, -0.02], g2, W1, [0.8, 0, 0]);
    q.tri([s * 0.006, 0.232, 0], [s * 0.06, 0.318, -0.02], [s * 0.085, 0.302, 0.022], mulc(g, 1.05), W1, [0.8, 0, 0]);
  }
}
// ---------- food ----------
const loop = (n, f) => Array.from({ length: n }, (_, i) => f(i));
export const FOODM = {
  parek: null, // drawn by bits.js
  miska: null,
  vodka: null,
  steak: null,
  chilli: q => {
    const r = lin(0xd4241c);
    q.tube([[-0.02, 0.07, 0], [0.04, 0.085, 0], [0.11, 0.075, 0.01], [0.17, 0.04, 0.025], [0.205, 0.012, 0.05]], [0.034, 0.045, 0.038, 0.022, 0.004], (i, k) => (k === 1 ? lin(0xf2503a) : r), W1, { n: 7, m: SHINE });
    q.tube([[-0.055, 0.075, 0], [-0.02, 0.071, 0]], [0.018, 0.036], lin(0x3f8a34), W1, { n: 6 });
    q.tube([[-0.052, 0.075, 0], [-0.1, 0.1, -0.012]], [0.012, 0.009], lin(0x3f8a34), W1, { n: 4 });
  },
  knedlik: q => {
    // a loaf with two slices already cut, everybody knows this plate
    const c = lin(0xf4ead2),
      e = lin(0xe2d2ac);
    const slice = (x, w, lean) =>
      q.tube([[x, 0.075, 0], [x + w, 0.075 - lean * 0.01, 0]], [[0.082, 0.07], [0.082, 0.07]], (i, k) => (k % 3 ? c : e), W1, { n: 9, ref: [0, 0, 1] });
    slice(-0.15, 0.17, 0);
    slice(0.045, 0.035, 1);
    q.tube([[0.105, 0.05, 0], [0.128, 0.085, 0]], [[0.08, 0.066], [0.08, 0.066]], (i, k) => (k % 3 ? c : e), W1, { n: 9, ref: [0, 0, 1] });
    for (let i = 0; i < 7; i++) q.ico([-0.13 + i * 0.045, 0.143, ((i % 3) - 1) * 0.02], 0.008, lin(0xc79a5a));
  },
  utopenec: q => {
    // a jar without a lid: sausages, onion, one red pepper
    q.loft([[0, 0.072], [0.012, 0.08], [0.1, 0.08], [0.118, 0.066], [0.13, 0.07]].map(([y, r]) => ({ p: [0, y, 0], r: [r, r] })), { n: 9, col: i => (i === 1 ? lin(0xc9d9b4) : lin(0xdfe9ee)), cap0: true, cap1: true, c1: lin(0xb9c98a), m: [1.3, 0, 0], wob: 0 });
    loop(4, i => {
      const a = i * 1.57 + 0.4;
      q.tube([[Math.sin(a) * 0.028, 0.1, Math.cos(a) * 0.028], [Math.sin(a) * 0.036, 0.18, Math.cos(a) * 0.036], [Math.sin(a) * 0.042, 0.205, Math.cos(a) * 0.042]], [0.026, 0.026, 0.01], lin(0xd98078), W1, { n: 6, m: SHINE });
    });
    q.tube(loop(8, i => [Math.sin(i * 0.9) * 0.05, 0.135, Math.cos(i * 0.9) * 0.05]), 0.009, [0.95, 0.95, 0.9], W1, { n: 3, m: SHINE });
    q.box([0.02, 0.16, 0.055], [0.05, 0.016, 0.03], lin(0xd4241c), W1, { x: [1, 0.4, 0] });
  },
  hrach: q => {
    // pea mash in a bowl, one spoon standing upright
    q.loft([[0, 0.05], [0.02, 0.085], [0.07, 0.112], [0.07, 0.1]].map(([y, r]) => ({ p: [0, y, 0], r: [r, r] })), { n: 10, col: lin(0x3f78b8), cap0: true, m: SHINE, wob: 0 });
    loop(19, i => {
      const a = i * 2.4,
        r = 0.088 * Math.sqrt(i / 19);
      q.ico([Math.sin(a) * r, 0.074 + (1 - i / 19) * 0.045, Math.cos(a) * r], 0.022, mulc(lin(0x86b53c), 0.85 + (i % 4) * 0.1), W1, { m: SHINE });
    });
    q.tube([[0.03, 0.09, 0], [0.075, 0.21, 0]], [0.007, 0.011], lin(0xc9ced2), W1, { n: 4, m: SHINE });
  },
  syrecek: q => {
    // three discs, sweating
    loop(3, i => q.tube([[(i - 1) * 0.02, 0.012 + i * 0.037, i * 0.008], [(i - 1) * 0.02, 0.044 + i * 0.037, i * 0.008]], 0.082 - i * 0.004, (j, k) => (k % 4 ? lin(0xe2a92f) : lin(0xc98a1e)), W1, { n: 11, m: [0.9, 0.06, 0], ref: [1, 0, 0] }));
    loop(4, i => q.ico([Math.sin(i * 1.7) * 0.082, 0.04 + i * 0.02, Math.cos(i * 1.7) * 0.082], [0.012, 0.016, 0.012], lin(0xf6df8a), W1, { m: SHINE }));
  },
  zlatyparek: q => {
    q.tube([[-0.1, 0.035, 0], [-0.075, 0.045, 0], [0, 0.05, 0], [0.075, 0.045, 0], [0.1, 0.035, 0]], [0.014, 0.03, 0.034, 0.03, 0.014], lin(0xf2d28a), W1, { n: 6, m: [0.6, 0, 0] });
    q.tube([[-0.115, 0.062, 0], [-0.09, 0.066, 0], [0, 0.072, 0], [0.09, 0.066, 0], [0.115, 0.062, 0]], [0.006, 0.019, 0.021, 0.019, 0.006], GOLDC, W1, { n: 6, m: GOLD });
  },
  pilulka: q => {
    const a = lin(0x8a4fd0),
      b = lin(0xf6d23a);
    q.tube([[-0.08, 0.04, 0], [-0.062, 0.04, 0], [0, 0.04, 0]], [0.018, 0.038, 0.04], a, W1, { n: 8, m: SHINE });
    q.tube([[0, 0.04, 0], [0.062, 0.04, 0], [0.08, 0.04, 0]], [0.042, 0.04, 0.02], b, W1, { n: 8, m: SHINE });
  },
  // other islands
  ustrice: q => {
    q.ico([0, 0.02, 0], [0.09, 0.02, 0.07], lin(0x8f97a3), W1, { d: 1, wob: 0.15 });
    q.ico([0, 0.03, 0.005], [0.066, 0.012, 0.05], lin(0xe8dccd), W1, { d: 1, m: SHINE });
    q.ico([0.012, 0.046, 0.01], 0.018, [0.95, 0.94, 0.98], W1, { d: 1, m: [1.8, 0.1, 0] });
  },
  lanyz: q => q.ico([0, 0.06, 0], [0.075, 0.06, 0.07], lin(0x3a2a20), W1, { d: 1, wob: 0.22 }),
  sampus: q => {
    const c = lin(0x2f5a34);
    q.loft([[0, 0.04], [0.012, 0.046], [0.14, 0.046], [0.2, 0.018], [0.27, 0.016]].map(([y, r]) => ({ p: [0, y, 0], r: [r, r] })), { n: 9, col: i => (i > 2 ? GOLDC : c), m: i => (i > 2 ? GOLD : SHINE), cap0: true, cap1: true, wob: 0 });
    q.box([0, 0.09, 0.045], [0.05, 0.05, 0.004], WHITE);
  },
  jitrnice: q => {
    q.tube(loop(9, i => {
      const a = -1.6 + i * 0.4;
      return [Math.sin(a) * 0.1, 0.035, Math.cos(a) * 0.08];
    }), [0.01, 0.03, 0.034, 0.034, 0.034, 0.034, 0.034, 0.03, 0.01], lin(0x7a6a62), W1, { n: 7, m: SHINE });
  },
  zeli: q => loop(9, i => q.ico([Math.sin(i * 2.4) * 0.035, 0.075 + (i % 3) * 0.016, Math.cos(i * 2.4) * 0.035], 0.062, mulc(lin(0xb9d98a), 0.85 + (i % 4) * 0.08), W1, { d: 1, wob: 0.16, s: i })),
  kvasnice: q => {
    q.box([0, 0.045, 0], [0.13, 0.09, 0.09], lin(0xd9c9a4), W1, { taper: [0.96, 0.96] });
    q.box([0, 0.045, 0], [0.136, 0.05, 0.096], lin(0xf4f2ec));
  },
};
// shoes that stayed in the dough
const shoes = q => {
  for (const s of [1, -1]) {
    q.box([s * 0.075, 0.05, 0.02 * s], [0.085, 0.07, 0.2], lin(0x4a3524), W1, { taper: [0.8, 0.7] });
    q.box([s * 0.075, 0.014, 0.02 * s], [0.095, 0.022, 0.22], [0.9, 0.9, 0.86]);
    q.box([s * 0.075, 0.09, -0.03 + 0.02 * s], [0.055, 0.02, 0.08], BLACK);
  }
};
const crumb = q => q.ico([0, 0, 0], 1, [1, 1, 1], W1, { d: 1, m: SHINE });
// ---------- ribbon: a band around the trunk (radius 1) and a bow with two tails ----------
const band = q => {
  // white fields keep their colour (aM.z = 1), the rest takes the colour of whoever rules here
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * 6.2832,
      b = ((i + 1) / 16) * 6.2832,
      A = [Math.sin(a), 0, Math.cos(a)],
      B = [Math.sin(b), 0, Math.cos(b)],
      y0 = -0.085,
      y1 = 0.085,
      w = i % 4 === 3;
    q.quad([A[0], y0, A[2]], [B[0], y0, B[2]], [B[0], y1, B[2]], [A[0], y1, A[2]], [0.95, 0.95, 0.95], W1, [0.3, 0.04, w ? 1 : 0]);
  }
};
const bow = q => {
  const c = [0.95, 0.95, 0.95],
    m = [0.3, 0.04, 0];
  for (const s of [1, -1]) {
    q.tri([0, 0, 0.02], [s * 0.17, 0.095, 0.05], [s * 0.19, -0.05, 0.04], c, W1, m);
    q.tri([0, 0, 0.02], [s * 0.19, -0.05, 0.04], [s * 0.17, 0.095, 0.05], mulc(c, 0.8), W1, m);
    // tails: position.y below zero flutters in the shader
    const x0 = s * 0.025,
      x1 = s * 0.1;
    q.quad([x0 - 0.03, -0.01, 0.03], [x0 + 0.03, -0.01, 0.03], [x1 + 0.034, -0.24, 0.05], [x1 - 0.026, -0.24, 0.05], c, W1, m);
    q.quad([x1 - 0.026, -0.24, 0.05], [x1 + 0.034, -0.24, 0.05], [x1 + 0.06, -0.42, 0.05], [x1 - 0.01, -0.46, 0.05], mulc(c, 0.93), W1, [0.3, 0.04, 1]);
  }
  q.ico([0, 0, 0.035], [0.036, 0.042, 0.03], c, W1, { m });
};
const tin = q => {
  const c = lin(0xb9bcc0);
  q.loft([[0, 0.075], [0.012, 0.082], [0.17, 0.082], [0.178, 0.076], [0.17, 0.07], [0.12, 0.07]].map(([y, r]) => ({ p: [0, y, 0], r: [r, r] })), { n: 10, col: i => (i === 1 ? lin(0xffc21e) : c), cap0: true, m: SHINE, wob: 0 });
};
const coins = q => {
  for (let i = 0; i < 9; i++) {
    const a = i * 2.4,
      r = i ? 0.036 : 0;
    q.tube([[Math.sin(a) * r, 0.0 + (i % 4) * 0.012, Math.cos(a) * r], [Math.sin(a) * r + 0.002, 0.009 + (i % 4) * 0.012, Math.cos(a) * r]], 0.03, i % 3 ? GOLDC : lin(0xd8dade), W1, { n: 8, m: GOLD, ref: [1, 0, 0] });
  }
};
const cloud = q => q.ico([0, 0, 0], 1, n => mulc(lin(0xa9bf3a), 0.75 + 0.4 * Math.max(0, n[1])), W1, { d: 1, wob: 0.16, m: [0, 0.1, 0] });

// ---------- cache of geometries and meshes ----------
const G = {},
  once = (k, f) => (G[k] ||= f());
export const mat = () => (mat.m ||= flatMat({ ns: '30.' }));
// little legs run in the shader, so a walking lump costs one draw call and no bones
export const walkMat = () =>
  (walkMat.m ||= flatMat({
    ns: '30.',
    v: 'if(aM.z>.5){ float s=sign(position.x), k=uTime*13.; float u=clamp(1.-position.y*8.,0.,1.); transformed.z+=sin(k)*s*.055*u; transformed.y+=max(0.,cos(k)*s)*.035*u; } else { transformed.x+=sin(uTime*6.5+position.y*5.)*.014; }',
  }));
// a cloud is a mist of dots so that you can see who is inside
export const cloudMat = () => {
  if (!cloudMat.m) {
    cloudMat.m = flatMat({ ns: '1.2', wrap: '.7' });
    cloudMat.m.uniforms = { ...cloudMat.m.uniforms, uFade: { value: 0.5 } };
  }
  return cloudMat.m;
};
const TINTV = { vp: 'in vec3 iTint; out vec3 vT;', v: 'vT=iTint;', fp: 'in vec3 vT;' };
export const tintMat = () => (tintMat.m ||= flatMat({ ns: '30.', ...TINTV, f: 'c*=vT;' }));
export const bandMat = () => (bandMat.m ||= flatMat({ ns: '20.', ...TINTV, f: 'c*=mix(vT,vec3(1.),step(.5,vM.z));' }));
export const bowMat = () =>
  (bowMat.m ||= flatMat({
    ns: '20.',
    ...TINTV,
    f: 'c*=vT;',
    uniforms: { uW2: { value: new T.Vector2(1, 0) } },
    vp: 'in vec3 iTint; out vec3 vT; uniform vec2 uW2;',
    vw: 'float dn=clamp(-position.y*2.2,0.,1.); float ph=M[3].x*1.7+M[3].z; w.xz+=uW2*dn*dn*(.24+.10*sin(uTime*5.+ph+position.y*9.)); w.y+=dn*dn*.10*sin(uTime*6.3+ph+position.y*7.)*length(uW2);',
  }));
export const geo = {
  lump: fl => once('l' + fl, () => toGeo(q => {
    const f = fl.replace('x', '');
    if (has(f, 'm')) pile(q, f);
    else if (isBall(f)) ball(q, f);
    else if (has(f, 'a')) {
      swirl(q, f, 0.075);
      legs(q);
    } else swirl(q, f);
  }, 9, 0.08)),
  bag: fl => once('b' + fl, () => toGeo(q => sack(q, fl), 14, 0.07)),
  shoes: () => once('shoes', () => toGeo(shoes, 5, 0.08)),
  crumb: () => once('crumb', () => toGeo(crumb, 3, 0.05)),
  band: () => once('band', () => toGeo(band, 3, 0.05)),
  bow: () => once('bow', () => toGeo(bow, 3, 0.05)),
  tin: () => once('tin', () => toGeo(tin, 3, 0.06)),
  coins: () => once('coins', () => toGeo(coins, 3, 0.08)),
  cloud: () => once('cloud', () => toGeo(cloud, 3, 0.08)),
  food: k => once('f' + k, () => toGeo(FOODM[k], 10, 0.08)),
};
const mk = (g, m) => {
  const o = new T.Mesh(g, m);
  o.layers.enable(2);
  o.frustumCulled = false;
  return o;
};
export const lumpMesh = fl => mk(geo.lump(fl), has(fl, 'a') && !isBall(fl) && !has(fl, 'm') ? walkMat() : mat());
export const bagMesh = fl => mk(geo.bag(fl), mat());
export const shoesMesh = () => mk(geo.shoes(), mat());
export const foodMesh = k => (FOODM[k] ? mk(geo.food(k), mat()) : null);
// instanced helper: one draw call for many equal things, tint = colour of each
export function inst(g, m, n) {
  const o = new T.InstancedMesh(g, m, n);
  o.frustumCulled = false;
  o.layers.enable(2);
  o.count = n;
  const t = new T.InstancedBufferAttribute(new Float32Array(n * 3).fill(1), 3);
  t.setUsage(T.DynamicDrawUsage);
  o.instanceMatrix.setUsage(T.DynamicDrawUsage);
  const own = g.clone();
  own.setAttribute('iTint', t);
  o.geometry = own;
  o.tint = t;
  const Z = new T.Matrix4().makeScale(0, 0, 0);
  for (let i = 0; i < n; i++) o.setMatrixAt(i, Z);
  return o;
}
