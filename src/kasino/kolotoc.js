// How the roulette from the playground looks: a merry-go-round, a sawdust track, a tarp with three colours, a wheelbarrow, and small meshes of stakes.
import * as T from 'three';
import { toGeo, lin, mulc } from '../lp.js';
import { flatMat } from '../gfx.js';
import { FINDS } from '../data.js';
import { findMesh } from '../finds.js';
import { WEAPONS } from '../zbrane/jadro.js';
import { LEASHES } from '../leash.js';
import { ITEMS } from '../bits.js';
import { POCKETS, STEP } from './kolo.js';

export const R = { deck: 2.75, pocket: 2.12, track: 3.5, rim: 4.1, h: 0.11 };
// fields on the tarp in the frame of the table: u to the right, w towards the players
export const FIELD = { r: { u: -1.85, w: 5.55, a: 0.95, b: 0.75 }, z: { u: 0, w: 5.55, a: 0.68, b: 0.75 }, b: { u: 1.85, w: 5.55, a: 0.95, b: 0.75 } };
export const BARROW = { u: -4.2, w: 4.6 };
const HEX = { r: 0xd8321f, b: 0x25222b, z: 0x2f9e44 };

let mat;
export const material = () => (mat ||= flatMat({ ns: '16.' }));
export function solid(geo, scene) {
  const m = new T.Mesh(geo, material());
  m.layers.enable(2);
  m.frustumCulled = false;
  if (scene) scene.add(m);
  return m;
}
const once = {};
const geo = (k, f, seed = 5, jit = 0.05) => (once[k] ||= toGeo(f, seed, jit));

const wheel = q => {
  const N = 22,
    yel = lin(0xf2b71c),
    red = lin(0xc9302c);
  for (const p of POCKETS) {
    const a0 = (p.i - 0.5) * STEP,
      c = lin(HEX[p.c]);
    for (let k = 0; k < 2; k++) {
      const a = a0 + (k * STEP) / 2,
        b = a + STEP / 2,
        P = (t, r, y) => [Math.sin(t) * r, y, Math.cos(t) * r];
      q.quad(P(a, R.deck, R.h), P(b, R.deck, R.h), P(b, 1.3, R.h), P(a, 1.3, R.h), c);
      q.quad(P(a, R.deck, 0.02), P(b, R.deck, 0.02), P(b, R.deck, R.h), P(a, R.deck, R.h), yel);
    }
    // a low bar between two pockets
    const s = Math.sin(a0),
      z = Math.cos(a0);
    q.tube(
      [
        [s * 1.35, R.h, z * 1.35],
        [s * 1.45, 0.24, z * 1.45],
        [s * 2.6, 0.24, z * 2.6],
        [s * 2.7, R.h, z * 2.7],
      ],
      0.022,
      yel,
      [[0, 1]],
      { n: 4, m: [0.7, 0, 0] },
    );
  }
  // the middle: a planked disc, the post and the hand wheel everybody remembers from childhood
  for (let i = 0; i < N; i++) {
    const a = i * STEP,
      b = a + STEP;
    q.tri([Math.sin(a) * 1.3, R.h + 0.01, Math.cos(a) * 1.3], [Math.sin(b) * 1.3, R.h + 0.01, Math.cos(b) * 1.3], [0, R.h + 0.01, 0], mulc(lin(0xc48a4a), i % 2 ? 1 : 0.86));
  }
  q.tube(
    [
      [0, 0, 0],
      [0, 0.86, 0],
    ],
    0.07,
    red,
    [[0, 1]],
    { n: 8 },
  );
  q.loft(
    [
      { p: [0, 0.82, 0], r: [0.46, 0.46] },
      { p: [0, 0.88, 0], r: [0.5, 0.5] },
      { p: [0, 0.93, 0], r: [0.44, 0.44] },
    ],
    { n: 14, col: yel, cap0: true, cap1: true, c1: red, wob: 0 },
  );
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * 6.283 + 0.14,
      s = Math.sin(a),
      z = Math.cos(a);
    q.tube(
      [
        [s * 0.62, R.h, z * 0.62],
        [s * 0.66, 0.66, z * 0.66],
        [s * 0.9, 0.74, z * 0.9],
        [s * 1.14, 0.66, z * 1.14],
        [s * 1.18, R.h, z * 1.18],
      ],
      0.032,
      i % 2 ? red : yel,
      [[0, 1]],
      { n: 5, m: [0.7, 0, 0] },
    );
  }
};
const track = q => {
  const N = 36,
    P = (i, r, y) => [Math.sin((i / N) * 6.2832) * r, y, Math.cos((i / N) * 6.2832) * r];
  for (let i = 0; i < N; i++) q.quad(P(i, R.rim, 0.035), P(i + 1, R.rim, 0.035), P(i + 1, R.deck + 0.04, 0.035), P(i, R.deck + 0.04, 0.035), mulc(lin(0xd9b272), 0.9 + (i % 3) * 0.07));
  // half buried tyres
  for (let i = 0; i < 20; i++) {
    const a = ((i + 0.5) / 20) * 6.2832,
      s = Math.sin(a),
      c = Math.cos(a),
      r = R.rim + 0.12,
      w = i % 4 === 0 ? lin(0xf4f2ec) : lin(0x2a2a30),
      T_ = [c, 0, -s],
      o = [];
    for (let k = 0; k <= 6; k++) {
      const t = (k / 6) * Math.PI;
      o.push([s * r + T_[0] * Math.cos(t) * 0.34, Math.sin(t) * 0.34 - 0.04, c * r + T_[2] * Math.cos(t) * 0.34]);
    }
    q.tube(o, 0.1, w, [[0, 1]], { n: 6 });
  }
};
// the odds are painted on the tarp with a brush, nobody has to explain them
const STROKE = {
  x: [[[-0.5, 0.35], [0.5, -0.35]], [[-0.5, -0.35], [0.5, 0.35]]],
  2: [[[-0.45, 0.75], [0, 1], [0.45, 0.7], [0.3, 0.1], [-0.45, -1], [0.5, -1]]],
  1: [[[-0.35, 0.6], [0.05, 1], [0.05, -1]]],
  0: [[[0, 1], [-0.42, 0.6], [-0.42, -0.6], [0, -1], [0.42, -0.6], [0.42, 0.6], [0, 1]]],
};
const write = (q, str, u, w, s, col) => {
  const L = str.length;
  [...str].forEach((ch, i) => {
    const x0 = u + (i - (L - 1) / 2) * s * 1.35;
    for (const l of STROKE[ch]) q.tube(l.map(([a, b]) => [x0 + a * s, 0.05, w - b * s]), 0.028, col, [[0, 1]], { n: 4, ref: [0, 1, 0] });
  });
};
// The meadow is never flat, so the tarp lies on a low deck of old planks. Its top is y = 0 here, the legs disappear in the grass.
const tarp = q => {
  const cloth = lin(0x3c74a8);
  for (let i = 0; i < 6; i++) q.box([0, -0.3, 4.72 + i * 0.35], [6.3, 0.58, 0.32], mulc(lin(0xb98350), 0.86 + ((i * 7) % 4) * 0.07));
  q.quad([-3.0, 0.022, 6.5], [3.0, 0.022, 6.52], [2.98, 0.022, 4.62], [-3, 0.022, 4.6], cloth);
  for (const c in FIELD) {
    const f = FIELD[c];
    q.quad([f.u - f.a, 0.034, f.w + f.b], [f.u + f.a, 0.034, f.w + f.b], [f.u + f.a, 0.034, f.w - f.b], [f.u - f.a, 0.034, f.w - f.b], lin(HEX[c]));
    write(q, c === 'z' ? 'x10' : 'x2', f.u, f.w - 0.42, 0.17, lin(0xfff1cf));
  }
  // bricks hold the corners
  for (const [u, w] of [
    [-3, 6.5],
    [3, 6.5],
    [2.95, 4.65],
    [-2.95, 4.65],
  ])
    q.box([u, 0.07, w], [0.26, 0.12, 0.14], lin(0xb5563a));
};
const barrow = q => {
  const c = lin(0x2f7a52),
    m = lin(0x8b9298);
  q.loft(
    [
      { p: [0, 0.3, 0], r: [0.24, 0.34] },
      { p: [0, 0.62, 0], r: [0.42, 0.58] },
      { p: [0, 0.6, 0], r: [0.38, 0.54] },
      { p: [0, 0.36, 0], r: [0.22, 0.31] },
    ],
    { n: 10, col: c, cap0: true, cap1: true, wob: 0 },
  );
  q.tube(
    [
      [-0.05, 0.18, 0.7],
      [0.05, 0.18, 0.7],
    ],
    0.18,
    lin(0x25222b),
    [[0, 1]],
    { n: 10, ref: [0, 1, 0] },
  );
  for (const s of [1, -1]) {
    q.tube(
      [
        [s * 0.06, 0.18, 0.72],
        [s * 0.24, 0.32, 0.2],
        [s * 0.3, 0.52, -1],
      ],
      0.022,
      m,
      [[0, 1]],
      { n: 5 },
    );
    q.tube(
      [
        [s * 0.25, 0.34, -0.3],
        [s * 0.27, 0, -0.42],
      ],
      0.022,
      m,
      [[0, 1]],
      { n: 5 },
    );
  }
};

// deck = height of the board with the tarp, low = ground under the wheelbarrow, both above y
export function build(scene, x, y, z, yaw, deck, low) {
  const G = new T.Group();
  G.position.set(x, y, z);
  G.rotation.y = yaw;
  scene.add(G);
  const add = (k, f, p) => {
    const m = solid(geo(k, f));
    m.frustumCulled = true;
    (p || G).add(m);
    return m;
  };
  const w = add('wheel', wheel);
  add('track', track);
  add('tarp', tarp).position.y = deck;
  const b = add('barrow', barrow);
  b.position.set(BARROW.u, low, BARROW.w);
  b.rotation.y = 0.5;
  return { G, wheel: w };
}

// ---------- stakes ----------
const NOTE = { 10: 0xc9c4b4, 20: 0xc9c4b4, 50: 0xe08a8a, 100: 0x7fc6a4, 200: 0xf0a050, 500: 0xc98a62, 1000: 0x9a7ac9, 2000: 0x8fb04a, 5000: 0x5a8ac0 };
export const noteMesh = (n, thick = 1) =>
  geo('note' + n + '_' + thick, q => {
    const c = lin(NOTE[n] || 0x5a8ac0);
    for (let i = 0; i < thick; i++) {
      const a = Math.sin(i * 12.9) * 0.22,
        X = [Math.cos(a), 0, Math.sin(a)];
      q.box([Math.sin(i * 7) * 0.03, 0.02 + i * 0.034, Math.cos(i * 5) * 0.03], [0.62, 0.028, 0.31], mulc(c, 0.92 + (i % 2) * 0.12), [[0, 1]], { x: X });
      if (i === thick - 1) q.box([0, 0.038 + i * 0.034, 0], [0.16, 0.012, 0.2], lin(0xfff1cf), [[0, 1]], { x: X });
    }
  });
const coil = (id, c) =>
  geo('coil' + id, q => {
    for (let k = 0; k < 3; k++) {
      const o = [];
      for (let i = 0; i <= 14; i++) {
        const a = (i / 14) * 6.2832;
        o.push([Math.sin(a) * (0.26 - k * 0.03), 0.04 + k * 0.05, Math.cos(a) * (0.26 - k * 0.03)]);
      }
      q.tube(o, 0.035, mulc(c, 1 - k * 0.1), [[0, 1]], { n: 5 });
    }
    q.box([0.3, 0.09, 0.08], [0.14, 0.07, 0.05], lin(0x9aa0a6));
  });

const box = new T.Box3(),
  size = new T.Vector3();
// every stake is about half a metre so that a ring and a mammoth bone can be picked with a thumb; a multiplied thing grows
export function stakeMesh(s, note) {
  let m;
  if (s.t === 'kc') m = solid(noteMesh(note, Math.max(1, Math.min(12, Math.round(s.n / note)))));
  else if (s.t === 'vec') {
    const f = FINDS.find(q => q[0] === s.d[0]) || FINDS[0];
    m = findMesh(f, s.d[2]);
  } else if (s.t === 'gun') m = WEAPONS[s.d].mesh(null, 0);
  else if (s.t === 'lt') m = solid(coil(s.d, lin(LEASHES[s.d].c)));
  else m = solid((once['food' + s.d] ||= (ITEMS[s.d] || ITEMS.parek)())); // any food here is a sausage in a roll
  m.frustumCulled = false;
  let k = 1;
  if (s.t !== 'kc' && s.t !== 'lt') {
    // a weapon is a group of parts, a find is one mesh
    box.setFromObject(m).getSize(size);
    k = (s.t === 'gun' ? 0.8 : 0.52) / Math.max(size.x, size.y, size.z, 0.01);
  }
  m.userData.k = k;
  m.userData.y0 = s.t === 'gun' ? 0.16 : 0;
  return m;
}
