// Props of the wedding tent of Grilmistr: floor, table, grill, roof, walls, smoke, sausages.
import * as T from 'three';
import { toGeo, lin } from '../lp.js';
import { flatMat } from '../gfx.js';

let mat;
export const material = () => (mat ||= flatMat({ ns: '9.' }));
const cache = {};
// one geometry per name, built when first needed
export const geo = (name, build, seed = 5, jitter = 0.08) => (cache[name] ||= toGeo(build, seed, jitter));
export function mesh(name, build, near = true) {
  const m = new T.Mesh(geo(name, build), material());
  m.layers.enable(2);
  if (near) m.frustumCulled = false;
  return m;
}

export const HALF = { x: 4.5, z: 3.3 }; // half size of the floor
export const FLOOR = 0.04; // height of its top
export const TABLE = { x: -1.3, z: 0, hx: 1.5, hz: 0.55, y: 0.66 };
export const GRILL = { x: 2.05, z: -2.2, hx: 0.75, hz: 0.45 };
export const PEGS = [
  [-3.9, 2.75],
  [3.9, 2.75],
  [3.9, -2.75],
  [-3.9, -2.75],
];

// x, z and yaw of six chairs: the groom and the bride in the middle, one at the head of the table
export const SEATS = [
  [-1.8, -1.12, 0.1],
  [-1.15, -1.12, -0.1],
  [-0.5, -1.12, -0.2],
  [-2.45, -1.12, 0.2],
  [0.15, -1.12, -0.35],
  [-3.25, -0.05, Math.PI / 2],
];

const WOOD = [0xb98a56, 0xa87a48, 0xc49763],
  WHITE = 0xf6f1e6,
  RED = 0xc8372d;

export const floor = () =>
  mesh('podlaha', q => {
    for (let i = 0; i < 9; i++) q.box([i - 4, -0.08, 0], [0.97, 0.24, HALF.z * 2], lin(WOOD[i % 3]));
    for (const s of [1, -1]) q.box([0, -0.26, s * 2.6], [9, 0.14, 0.2], lin(0x7a5232));
    // short posts: the meadow falls away under one corner
    for (const x of [-4.2, 0, 4.2]) for (const z of [-3, 3]) q.box([x, -0.42, z], [0.2, 0.62, 0.2], lin(0x7a5232));
    for (const x of [-2.45, -1.8, -1.15, -0.5, 0.15]) {
      q.box([x, 0.4, -1.15], [0.46, 0.05, 0.44], lin(0xe9dcc0));
      q.box([x, 0.72, -1.36], [0.46, 0.5, 0.05], lin(0xe9dcc0));
      for (const a of [1, -1]) for (const b of [1, -1]) q.box([x + a * 0.19, 0.2, -1.15 + b * 0.18], [0.05, 0.4, 0.05], lin(0xc9b48c));
    }
    q.box([-3.28, 0.4, -0.05], [0.44, 0.05, 0.46], lin(0xe9dcc0));
    q.box([-3.5, 0.72, -0.05], [0.05, 0.5, 0.46], lin(0xe9dcc0));
    for (const a of [1, -1]) for (const b of [1, -1]) q.box([-3.28 + a * 0.18, 0.2, -0.05 + b * 0.19], [0.05, 0.4, 0.05], lin(0xc9b48c));
    for (const [x, z] of [
      [-4.4, 3.2],
      [4.4, 3.2],
      [4.4, -3.2],
      [-4.4, -3.2],
    ])
      q.tube(
        [
          [x, 0, z],
          [x, 2.75, z],
        ],
        0.055,
        lin(0xeee4cf),
        [[0, 1]],
        { n: 6 },
      );
  });

export const table = () =>
  mesh('stul', q => {
    const { x, z, y } = TABLE;
    q.box([x, y - 0.03, z], [2.9, 0.06, 1.05], lin(WHITE));
    for (const s of [1, -1]) {
      q.box([x, y - 0.22, z + s * 0.52], [2.9, 0.4, 0.03], lin(0xe9e2d2));
      q.box([x + s * 1.45, y - 0.22, z], [0.03, 0.4, 1.05], lin(0xe9e2d2));
    }
    for (const a of [1, -1]) for (const b of [1, -1]) q.box([x + a * 1.3, 0.2, z + b * 0.4], [0.07, 0.4, 0.07], lin(0x8a5a34));
    // glasses that nobody has finished since the wedding
    for (const gx of [-1.15, -0.5]) {
      q.loft(
        [
          { p: [gx + 0.25, y, z - 0.3], r: [0.035, 0.035] },
          { p: [gx + 0.25, y + 0.13, z - 0.3], r: [0.045, 0.045] },
        ],
        { n: 7, col: lin(0xe8d48a), cap1: true, c1: lin(0xfffbe8) },
      );
      q.loft(
        [
          { p: [gx, y, z - 0.3], r: [0.13, 0.13] },
          { p: [gx, y + 0.02, z - 0.3], r: [0.15, 0.15] },
        ],
        { n: 9, col: lin(0xfdfaf2), cap1: true },
      );
    }
  });

export const cake = () =>
  mesh('dort', q => {
    [
      [0.3, 0, 0.17],
      [0.22, 0.17, 0.15],
      [0.14, 0.32, 0.13],
    ].forEach(([r, y, h], i) => {
      q.loft(
        [
          { p: [0, y, 0], r: [r, r] },
          { p: [0, y + h, 0], r: [r, r] },
        ],
        { n: 11, col: lin(i === 1 ? 0xf0b8c4 : 0xfbf3e4), cap1: true, c1: lin(0xfffaf0) },
      );
      for (let k = 0; k < 7; k++) {
        const a = (k / 7) * 6.283;
        q.ico([Math.sin(a) * r, y + h, Math.cos(a) * r], 0.032, lin(0xe0577a));
      }
    });
  });

export const plateMesh = () =>
  mesh('talir', q => {
    q.loft(
      [
        { p: [0, 0, 0], r: [0.14, 0.14] },
        { p: [0, 0.012, 0], r: [0.24, 0.24] },
        { p: [0, 0.035, 0], r: [0.3, 0.3] },
      ],
      { n: 14, col: lin(0xf4f7fa), cap0: true, m: [1.2, 0, 0], wob: 0 },
    );
    q.loft(
      [
        { p: [0, 0.02, 0], r: [0.23, 0.23] },
        { p: [0, 0.022, 0], r: [0.17, 0.17] },
      ],
      { n: 14, col: lin(0x3a6fb0), cap1: true, c1: lin(0xfdfdfd), m: [1.2, 0, 0], wob: 0 },
    );
  });

export const hat = () =>
  mesh('cylindr', q => {
    q.loft(
      [
        { p: [0, 0, 0], r: [0.24, 0.26] },
        { p: [0, 0.02, 0], r: [0.24, 0.26] },
        { p: [0, 0.022, 0], r: [0.135, 0.15] },
        { p: [0, 0.3, 0], r: [0.15, 0.165] },
      ],
      { n: 12, col: lin(0x1d1c22), cap0: true, cap1: true },
    );
    q.loft(
      [
        { p: [0, 0.03, 0], r: [0.142, 0.157] },
        { p: [0, 0.08, 0], r: [0.143, 0.158] },
      ],
      { n: 12, col: lin(0xb52a3a) },
    );
  });

export const pram = () =>
  mesh('kocarek', q => {
    const c = lin(0x35608f);
    q.loft(
      [
        { p: [0, 0.38, 0], r: [0.2, 0.34] },
        { p: [0, 0.55, 0], r: [0.27, 0.43] },
        { p: [0, 0.68, 0], r: [0.28, 0.45] },
      ],
      { n: 10, col: c, cap0: true },
    );
    q.box([0, 0.6, 0], [0.44, 0.03, 0.7], lin(0xf3ecd9));
    // hood
    q.loft(
      [
        { p: [0, 0.66, -0.2], r: [0.28, 0.24] },
        { p: [0, 0.88, -0.24], r: [0.25, 0.2] },
        { p: [0, 1.0, -0.26], r: [0.12, 0.1] },
      ],
      { n: 10, col: lin(0x2a4c72), cap1: true },
    );
    q.tube(
      [
        [-0.2, 0.62, 0.4],
        [-0.2, 0.92, 0.72],
        [0.2, 0.92, 0.72],
        [0.2, 0.62, 0.4],
      ],
      0.02,
      lin(0xd9dde2),
      [[0, 1]],
      { n: 5 },
    );
    for (const a of [1, -1])
      for (const b of [0.3, -0.3])
        q.tube(
          [
            [a * 0.24 - 0.025, 0.17, b],
            [a * 0.24 + 0.025, 0.17, b],
          ],
          0.17,
          lin(0x26262b),
          [[0, 1]],
          { n: 10, ref: [0, 0, 1] },
        );
  });

export const grillMesh = () =>
  mesh('gril', q => {
    const iron = lin(0x2b2c31);
    q.box([0, 0.36, 0], [1.4, 0.34, 0.72], iron, undefined, { taper: [1.08, 1.12] });
    q.box([0, 0.545, 0], [1.4, 0.03, 0.72], [1.6, 0.32, 0.04], undefined, {});
    for (let i = 0; i < 11; i++) q.box([-0.65 + i * 0.13, 0.57, 0], [0.025, 0.025, 0.8], lin(0x9aa0a6));
    for (const a of [1, -1]) for (const b of [1, -1]) q.box([a * 0.6, 0.1, b * 0.28], [0.07, 0.22, 0.07], iron);
    // lid leaning back and a chimney
    q.box([0, 0.95, -0.52], [1.4, 0.7, 0.07], lin(0x7d2a22), undefined, { y: [0, 0.96, -0.28] });
    q.tube(
      [
        [0.82, 0.4, -0.2],
        [0.95, 0.55, -0.2],
        [0.95, 1.6, -0.2],
      ],
      0.075,
      iron,
      [[0, 1]],
      { n: 7 },
    );
  });

export const flame = () =>
  mesh('ohen', q => {
    for (let i = 0; i < 9; i++) {
      const x = -0.56 + i * 0.14,
        h = 0.3 + ((i * 37) % 10) * 0.035;
      q.loft(
        [
          { p: [x, 0, (i % 3) * 0.14 - 0.14], r: [0.08, 0.08] },
          { p: [x + 0.02, h * 0.5, (i % 3) * 0.14 - 0.14], r: [0.07, 0.07] },
          { p: [x - 0.02, h, (i % 3) * 0.14 - 0.14], r: [0.006, 0.006] },
        ],
        { n: 5, col: lin(i % 2 ? 0xffb52a : 0xff6a1c), cap1: true, m: [0, 0.9, 0] },
      );
    }
  });

// striped dome: y 0 at the edge, 1.5 at the top. The game stretches it into a balloon.
export const roof = () =>
  mesh('strecha', q => {
    const rings = [
      [0, 1],
      [0.12, 1.0],
      [0.5, 0.86],
      [0.95, 0.6],
      [1.3, 0.3],
      [1.45, 0.05],
    ];
    q.loft(
      rings.map(([y, k]) => ({ p: [0, y, 0], r: [4.75 * k, 3.55 * k], e: y < 0.6 ? 5 : 3 })),
      { n: 24, col: (i, k) => lin(k % 4 < 2 ? RED : WHITE), cap1: true, c1: lin(RED) },
    );
    // scalloped border
    for (let k = 0; k < 40; k++) {
      const s = k < 13 ? [-4.55 + k * 0.76, 3.42] : k < 26 ? [-4.55 + (k - 13) * 0.76, -3.42] : k < 33 ? [4.62, -2.7 + (k - 26) * 0.9] : [-4.62, -2.7 + (k - 33) * 0.9];
      q.ico([s[0], -0.05, s[1]], k < 26 ? [0.36, 0.2, 0.04] : [0.04, 0.2, 0.42], lin(k % 2 ? WHITE : RED));
    }
  });

// one wall hangs from y 0 down to -1
export const wall = long =>
  mesh('stena' + (long ? 1 : 0), q => {
    const n = long ? 12 : 9,
      w = (long ? 9 : 6.6) / n;
    for (let i = 0; i < n; i++) q.box([(i - (n - 1) / 2) * w, -0.5, (i % 2) * 0.05], [w * 1.02, 1, 0.03], lin(i % 2 ? RED : WHITE));
  });

export const peg = () =>
  mesh('kolik', q => {
    q.tube(
      [
        [0, -0.1, 0],
        [0.02, 0.34, 0],
      ],
      [0.035, 0.05],
      lin(0xf0a030),
      [[0, 1]],
      { n: 6 },
    );
    q.ico([0.02, 0.24, 0], [0.1, 0.07, 0.1], lin(0xf4e2b8), undefined, { wob: 0.2 });
    q.tube(
      [
        [0.02, 0.24, 0],
        [0.1, 0.6, 0.1],
        [0.2, 1.2, 0.2],
      ],
      0.022,
      lin(0xf4e2b8),
      [[0, 1]],
      { n: 5 },
    );
  });

export const spatula = () =>
  mesh('obracecka', q => {
    q.tube(
      [
        [-0.12, 0, 0],
        [0.42, 0, 0.02],
      ],
      0.014,
      lin(0x8a5a34),
      [[0, 1]],
      { n: 5 },
    );
    q.box([0.52, 0, 0.02], [0.22, 0.015, 0.16], lin(0xb9c0c6), undefined, {});
  });

// a straight taut rope of length 1 along +z
export const rope = () =>
  mesh('lano', q =>
    q.tube(
      [
        [0, 0, 0],
        [0, 0, 0.5],
        [0, 0, 1],
      ],
      0.028,
      lin(0xf4e2b8),
      [[0, 1]],
      { n: 5 },
    ),
  );

// many equal things in one draw call
export class Many {
  constructor(name, build, n) {
    this.n = n;
    this.m = new T.InstancedMesh(geo(name, build), material(), n);
    this.m.frustumCulled = false;
    this.m.layers.enable(2);
    this.k = 0;
    this.d = new T.Object3D();
  }
  begin() {
    this.k = 0;
  }
  put(x, y, z, s = 1, rx = 0, ry = 0, rz = 0) {
    if (this.k >= this.n) return;
    const d = this.d;
    d.position.set(x, y, z);
    d.rotation.set(rx, ry, rz);
    d.scale.setScalar(s);
    d.updateMatrix();
    this.m.setMatrixAt(this.k++, d.matrix);
  }
  end() {
    this.m.count = this.k;
    this.m.visible = this.k > 0;
    this.m.instanceMatrix.needsUpdate = true;
  }
}
export const sausages = n =>
  new Many(
    'klobasa',
    q => {
      q.tube(
        [
          [-0.2, 0.02, 0],
          [-0.17, 0, 0],
          [0, -0.02, 0],
          [0.17, 0, 0],
          [0.2, 0.02, 0],
        ],
        [0.012, 0.045, 0.05, 0.045, 0.012],
        lin(0xa8432a),
        [[0, 1]],
        { n: 7, m: [0.9, 0, 0] },
      );
      for (const x of [-0.1, -0.03, 0.04, 0.11]) q.box([x, 0.036, 0], [0.018, 0.02, 0.06], lin(0x4a1c12));
    },
    n,
  );
export const puffs = n => new Many('kour', q => q.ico([0, 0, 0], 1, lin(0x9c9890), undefined, { d: 1, wob: 0.14 }), n);
