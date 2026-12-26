// Everything the police look like: bushes, eyes in the bushes, the hedge, the box of koblihy, the net, the cage.
import * as T from 'three';
import { toGeo, lin, mulc, mixc, rng } from '../lp.js';
import { flatMat } from '../gfx.js';
import { V3 } from '../actors.js';
import { ik2 } from '../rig.js';
const W1 = [[0, 1]],
  METAL = [1.2, 0, 0],
  GEO = {};
let mat;
export const material = () => (mat ||= flatMat({ ns: '24.' }));
const geo = (k, f, seed = 5, jit = 0.06) => (GEO[k] ||= toGeo(f, seed, jit));
const mesh = (g, big) => {
  const m = new T.Mesh(g, material());
  m.layers.enable(2);
  m.frustumCulled = !!big;
  return m;
};
const LEAF = [0x3f7d33, 0x5c9a3a, 0x86b548].map(lin);
const leafy = (c, y) => mixc(mixc(LEAF[0], LEAF[1], Math.min(1, y * 1.3)), LEAF[2], Math.max(0, c[1]) * 0.55);

// a round bush, 1.36 m high and 1.7 m wide, standing on the ground
export const bushGeo = () =>
  geo(
    'bush',
    q => {
      const r = rng(4),
        blob = (x, y, z, s, h) => q.ico([x, y, z], [s, h, s], n => leafy(n, y / 1.2), W1, { d: 1, wob: 0.2, s: x * 9 + z * 5, ao: v => 0.62 + 0.38 * Math.max(0, Math.min(1, v[1] * 0.7 + y * 0.6)) });
      for (let i = 0; i < 6; i++) {
        const a = i * 1.047 + 0.3;
        blob(Math.sin(a) * 0.45, 0.38 + (i % 2) * 0.08, Math.cos(a) * 0.45, 0.42, 0.4);
      }
      for (let i = 0; i < 3; i++) {
        const a = i * 2.09 + 0.8;
        blob(Math.sin(a) * 0.27, 0.8, Math.cos(a) * 0.27, 0.38, 0.36);
      }
      blob(0.03, 1.02, 0, 0.32, 0.32);
      // single leaves so that the edge is not a ball
      for (let i = 0; i < 44; i++) {
        const a = r() * 6.283,
          y = 0.12 + r() * 1.12,
          k = Math.sqrt(Math.max(0.05, 1 - (y / 1.42) ** 2)) * 0.86,
          x = Math.sin(a) * k,
          z = Math.cos(a) * k,
          w = 0.06 + r() * 0.05,
          t = [Math.cos(a) * w, 0, -Math.sin(a) * w],
          o = 0.12 + r() * 0.1;
        q.tri([x - t[0], y, z - t[2]], [x + t[0], y + 0.03, z + t[2]], [x + Math.sin(a) * o, y + 0.1 + r() * 0.1, z + Math.cos(a) * o], mixc(LEAF[1], LEAF[2], r()), W1);
      }
    },
    7,
    0.09,
  );
export const bush = () => mesh(bushGeo());

// a pair of eyes looking out of the leaves (z = forward)
export const eyes = () =>
  mesh(
    geo('eyes', q => {
      for (const s of [1, -1]) {
        q.ico([s * 0.072, 0, 0], [0.062, 0.066, 0.05], [0.93, 0.94, 0.95], W1, { d: 1, m: [0.6, 0.25, 0] });
        q.ico([s * 0.066, 0, 0.041], [0.028, 0.031, 0.014], [0.012, 0.01, 0.012], W1, { d: 0, m: [1.4, 0, 0] });
        q.ico([s * 0.056, 0.013, 0.053], [0.008, 0.008, 0.004], [1, 1, 1], W1, { m: [0, 0.8, 0] });
      }
    }),
  );
export const lids = () =>
  mesh(
    geo('lids', q => {
      for (const s of [1, -1]) q.ico([s * 0.072, 0.004, 0.004], [0.07, 0.074, 0.056], mulc(LEAF[0], 0.7), W1, { d: 1, cut: n => n[1] < 0.08 });
    }),
  );
// a few twigs behind the band of a cap, and leaves that stay on whoever crawled out of a bush
export const twigs = () =>
  mesh(
    geo('twigs', q => {
      for (let i = 0; i < 9; i++) {
        const a = i * 0.7 + 0.2,
          x = Math.sin(a) * 0.13,
          z = Math.cos(a) * 0.13,
          o = 0.1 + (i % 3) * 0.04;
        q.tube([[x, 0, z], [x * 1.35, 0.07, z * 1.35], [x * 1.55, 0.12 + (i % 2) * 0.05, z * 1.55]], [0.007, 0.006, 0.003], lin(0x6a4c38), W1, { n: 3 });
        for (const k of [0, 1, 2])
          q.tri([x * 1.4, 0.06 + k * 0.03, z * 1.4], [x * 1.4 + Math.cos(a + k) * 0.05, 0.1 + k * 0.03, z * 1.4 - Math.sin(a + k) * 0.05], [x * 1.4 + Math.sin(a + k * 2) * o, 0.13 + k * 0.03, z * 1.4 + Math.cos(a + k * 2) * o], mixc(LEAF[1], LEAF[2], (i % 4) / 3), W1);
      }
    }),
  );

// one block of the moving hedge: 2 m long (x), neatly trimmed
export const hedgeGeo = () =>
  geo(
    'hedge',
    q => {
      const n = 14,
        ring = (x, k) => ({ p: [x, 0.92, 0], r: [0.42 * k, 0.6 * k] });
      q.loft([ring(-1.02, 0.86), ring(-0.95, 1), ring(-0.6, 1.03), ring(-0.2, 1), ring(0.2, 1.03), ring(0.6, 1), ring(0.95, 1.02), ring(1.02, 0.86)], {
        n,
        x: [0, 0, 1],
        z: [0, 1, 0],
        e: 5,
        cap0: true,
        cap1: true,
        wob: 0.13,
        col: (i, k, a) => leafy([0, Math.cos(a), 0], 0.55 + 0.45 * Math.cos(a)),
      });
      const r = rng(9);
      for (let i = 0; i < 60; i++) {
        const top = i % 3 === 0,
          s = i % 2 ? 1 : -1,
          x = (r() - 0.5) * 2,
          y = top ? 1.5 : 0.4 + r() * 1.05,
          z = top ? (r() - 0.5) * 0.7 : s * 0.4,
          w = 0.05 + r() * 0.04;
        q.tri([x - w, y, z], [x + w, y + 0.02, z], [x + (r() - 0.5) * 0.1, y + 0.09, z + (top ? 0.02 : s * 0.09)], mixc(LEAF[1], LEAF[2], r()), W1);
      }
    },
    3,
    0.09,
  );
// one trouser leg with a black boot, hip at the origin
export const legGeo = () =>
  geo('leg', q => {
    q.tube([[0, 0.02, 0], [0, -0.22, 0.02], [0, -0.44, 0]], [0.085, 0.075, 0.07], lin(0x18233c), W1, { n: 6 });
    q.loft(
      [
        [-0.08, 0.05, 0.05],
        [0.0, 0.055, 0.06],
        [0.1, 0.055, 0.045],
        [0.17, 0.03, 0.025],
      ].map(([z, x, y]) => ({ p: [0, -0.5 + y * 0.5, z], r: [x, y] })),
      { n: 6, x: [1, 0, 0], z: [0, 1, 0], col: lin(0x141416), cap0: true, cap1: true, wob: 0.02, m: [0.5, 0, 0] },
    );
  });

// ---------- koblihy ----------
export const koblihaGeo = () =>
  geo('kobliha', q => {
    const n = 9,
      R = 0.052,
      dough = lin(0xc9853a),
      glaze = lin(0xf27ab0),
      dots = [0xffffff, 0xffd23e, 0x5ad1ff, 0x7be04a].map(lin);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * 6.2832,
        b = ((i + 1) / n) * 6.2832,
        p = (t, r, y) => [Math.sin(t) * r, y, Math.cos(t) * r],
        ring = [
          [R - 0.03, 0.022],
          [R - 0.017, 0.042],
          [R + 0.014, 0.043],
          [R + 0.033, 0.022],
          [R + 0.014, 0.0],
          [R - 0.017, 0.0],
        ];
      for (let k = 0; k < 6; k++) {
        const [r0, y0] = ring[k],
          [r1, y1] = ring[(k + 1) % 6];
        q.quad(p(a, r0, y0), p(b, r0, y0), p(b, r1, y1), p(a, r1, y1), k < 3 ? glaze : dough, W1, k < 3 ? [0.9, 0.05, 0] : [0, 0, 0]);
      }
      const d = p(a + 0.3, R + (i % 2 ? 0.012 : -0.01), 0.045);
      q.box(d, [0.014, 0.005, 0.005], dots[i % 4], W1, { x: [Math.cos(i * 2.1), 0, Math.sin(i * 2.1)] });
    }
  });
// the box: pink cardboard, lid leaning back
export const box = () => {
  const gr = new T.Group(),
    m = mesh(
      geo('box', q => {
        const c = lin(0xf6a6c8),
          w = lin(0xfdf3f0);
        q.box([0, 0.01, 0], [0.46, 0.02, 0.32], w);
        for (const s of [1, -1]) {
          q.box([s * 0.225, 0.05, 0], [0.012, 0.09, 0.32], c);
          q.box([0, 0.05, s * 0.155], [0.46, 0.09, 0.012], c);
        }
        q.box([0, 0.2, -0.2], [0.46, 0.012, 0.32], c, W1, { y: [0, 0.35, 0.94] });
        q.ico([0, 0.22, -0.185], [0.09, 0.05, 0.02], w, W1, { d: 1 });
        q.ico([0, 0.225, -0.17], [0.045, 0.03, 0.012], lin(0xd97a3a), W1, { d: 1 });
      }),
    ),
    k = (gr.k = new T.InstancedMesh(koblihaGeo(), material(), 5)),
    M = new T.Matrix4();
  k.layers.enable(2);
  k.frustumCulled = false;
  const at = [
    [-0.13, 0.065],
    [0.01, 0.075],
    [0.14, 0.06],
    [-0.07, -0.07],
    [0.08, -0.07],
  ];
  at.forEach(([x, z], i) => k.setMatrixAt(i, M.makeRotationY(i * 1.7).setPosition(x, 0.025, z)));
  gr.add(m, k);
  gr.fill = n => {
    k.count = n;
    k.visible = n > 0;
  };
  return gr;
};
export const kobliha = () => mesh(koblihaGeo());
// pink glaze round the mouth of whoever ate them
export const glaze = () =>
  mesh(
    geo('glaze', q => {
      for (let i = 0; i < 11; i++) {
        const a = (i / 11) * 6.2832;
        q.ico([Math.cos(a) * 0.062, Math.sin(a) * 0.042, Math.sin(i * 3) * 0.006], [0.018 + (i % 3) * 0.005, 0.014, 0.01], lin(i % 4 === 1 ? 0xffffff : 0xf27ab0), W1, { m: [0.8, 0.1, 0] });
      }
    }),
  );

// ---------- what they hold ----------
export const phone = () => mesh(geo('phone', q => (q.box([0, 0, 0], [0.034, 0.15, 0.07], lin(0x1d1e24), W1, { m: [0.8, 0, 0] }), q.box([0.018, 0, 0], [0.003, 0.13, 0.06], lin(0x7fd0ff), W1, { m: [0.4, 0.9, 0] }))));
export const pad = () =>
  mesh(
    geo('pad', q => {
      q.box([0, 0, 0], [0.15, 0.012, 0.2], lin(0x4a2f22));
      q.box([0, 0.009, 0.004], [0.135, 0.006, 0.18], lin(0xfbf8ee));
      for (let i = 0; i < 5; i++) q.box([-0.01 + (i % 2) * 0.01, 0.0135, 0.06 - i * 0.03], [0.09 - (i % 3) * 0.02, 0.001, 0.007], lin(0x6a7a9a));
      q.box([0, 0.016, -0.09], [0.07, 0.014, 0.016], lin(0xb9bcc2), W1, { m: METAL });
    }),
  );
export const pen = () => mesh(geo('pen', q => q.tube([[0, 0, 0], [0, 0.12, 0]], [0.004, 0.008], lin(0x2458b8), W1, { n: 5 })));
export const ticket = () =>
  mesh(
    geo('ticket', q => {
      q.box([0, 0, 0], [0.13, 0.002, 0.2], lin(0xfbf8ee));
      for (let i = 0; i < 6; i++) q.box([0, 0.002, 0.07 - i * 0.026], [0.09 - (i % 2) * 0.03, 0.001, 0.008], lin(0x8a8f9a));
    }),
  );
// hoop on a pole, net bag hanging down; the grip is at the origin and the pole goes along +z
export const net = () =>
  mesh(
    geo('net', q => {
      q.tube([[0, 0, -0.35], [0, 0, 1.35]], 0.018, lin(0xb58a5a), W1, { n: 5 });
      const R = 0.46,
        cz = 1.35 + R,
        ring = [];
      for (let i = 0; i <= 12; i++) {
        const a = (i / 12) * 6.2832;
        ring.push([Math.sin(a) * R, 0, cz - Math.cos(a) * R]);
      }
      q.tube(ring, 0.016, lin(0x9aa0a6), W1, { n: 4, m: METAL, ref: [0, 1, 0] });
      const c = lin(0xf2f0e6);
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * 6.2832,
          p = (t, k, y) => [Math.sin(t) * R * k, y, cz - Math.cos(t) * R * k];
        q.tube([p(a, 1, 0), p(a + 0.12, 0.86, -0.28), p(a + 0.25, 0.42, -0.58), p(a + 0.3, 0.05, -0.7)], 0.006, c, W1, { n: 3, cap0: false, cap1: false });
        for (const [k, y] of [
          [0.93, -0.15],
          [0.75, -0.38],
          [0.45, -0.57],
        ])
          q.tube([p(a, k, y), p(a + 0.5236, k, y)], 0.005, c, W1, { n: 3, cap0: false, cap1: false });
      }
    }),
  );
// the cage: 1.5 m long (z), 1 m wide, on four small wheels. group.door swings
export const cage = () => {
  const gr = new T.Group(),
    iron = lin(0x6f7a86),
    H = 1.12,
    L = 0.78,
    B = 0.5,
    Y = 0.2;
  const m = mesh(
    geo('cage', q => {
      const bar = (a, b, w = 0.012, c = iron) => q.tube([a, b], w, c, W1, { n: 4, m: [0.9, 0, 0] });
      q.box([0, Y, 0], [B * 2, 0.05, L * 2], lin(0x8a5a34));
      for (const x of [B, -B])
        for (const z of [L, -L]) {
          bar([x, Y, z], [x, Y + H, z], 0.022);
          q.tube([[x * 0.86 - 0.02, 0.085, z * 0.82], [x * 0.86 + 0.02, 0.085, z * 0.82]], 0.085, lin(0x222226), W1, { n: 9, ref: [0, 0, 1] });
          bar([x * 0.86, 0.09, z * 0.82], [x * 0.86, Y, z * 0.82], 0.016);
        }
      for (const x of [B, -B]) {
        bar([x, Y + H, -L], [x, Y + H, L], 0.02);
        for (let i = 1; i < 8; i++) bar([x, Y, -L + (i / 8) * 2 * L], [x, Y + H, -L + (i / 8) * 2 * L]);
      }
      bar([-B, Y + H, -L], [B, Y + H, -L], 0.02);
      bar([-B, Y + H, L], [B, Y + H, L], 0.02);
      for (let i = 1; i < 5; i++) bar([-B + (i / 5) * 2 * B, Y, -L], [-B + (i / 5) * 2 * B, Y + H, -L]);
      for (let i = 1; i < 7; i++) bar([-B, Y + H, -L + (i / 7) * 2 * L], [B, Y + H, -L + (i / 7) * 2 * L]);
      // the board nobody can take seriously: a bone in a circle
      q.box([0, Y + H + 0.13, -L], [0.62, 0.24, 0.03], lin(0xf2c21c), W1, { m: [0.3, 0, 0] });
      q.tube([[-0.1, Y + H + 0.13, -L - 0.02], [0.1, Y + H + 0.13, -L - 0.02]], 0.02, lin(0xf7f2e4), W1, { n: 5 });
      for (const s of [1, -1]) for (const t of [1, -1]) q.ico([s * 0.115, Y + H + 0.13 + t * 0.022, -L - 0.02], 0.03, lin(0xf7f2e4));
      // handle to push it
      for (const s of [1, -1]) bar([s * 0.34, Y + 0.7, -L], [s * 0.34, Y + 0.82, -L - 0.26], 0.018);
      bar([-0.38, Y + 0.82, -L - 0.26], [0.38, Y + 0.82, -L - 0.26], 0.022, lin(0xc9302c));
    }),
  );
  const d = (gr.door = mesh(
    geo('cagedoor', q => {
      const bar = (a, b, w = 0.012) => q.tube([a, b], w, iron, W1, { n: 4, m: [0.9, 0, 0] });
      const w = B * 2 - 0.04;
      bar([0, 0.03, 0], [w, 0.03, 0], 0.018);
      bar([0, H - 0.02, 0], [w, H - 0.02, 0], 0.018);
      for (let i = 0; i <= 5; i++) bar([(i / 5) * w, 0.03, 0], [(i / 5) * w, H - 0.02, 0], i % 5 ? 0.012 : 0.018);
      q.box([w - 0.08, H * 0.5, 0.03], [0.1, 0.12, 0.05], lin(0xe0a53a), W1, { m: METAL });
      q.box([w - 0.08, H * 0.5 - 0.01, 0.058], [0.016, 0.05, 0.004], [0.02, 0.02, 0.02]);
    }),
  ));
  d.position.set(-B + 0.02, Y, L);
  gr.add(m, d);
  return gr;
};
// breath test: a balloon that grows, and the medal for the record of the shift
export const balloon = () => mesh(geo('balloon', q => (q.ico([0, 0, 0.5], [0.42, 0.42, 0.5], lin(0xe5402c), W1, { d: 1, m: [1, 0.05, 0] }), q.tube([[0, 0, 0.03], [0, 0, -0.06]], [0.05, 0.03], lin(0xb8301e), W1, { n: 5 }))));
export const medal = () =>
  mesh(
    geo('medal', q => {
      for (const s of [1, -1]) q.tube([[s * 0.09, 0.14, -0.06], [s * 0.06, 0.03, 0.02], [0, -0.05, 0.05]], 0.012, lin(s > 0 ? 0x2458b8 : 0xd1342b), W1, { n: 4 });
      q.tube([[0, -0.09, 0.045], [0, -0.09, 0.062]], 0.05, lin(0xf2b71c), W1, { n: 10, m: [1.8, 0.15, 0] });
      q.box([0, -0.09, 0.066], [0.016, 0.05, 0.006], lin(0x9a6a10));
    }),
  );

// ---------- arms: put the hands where they are needed, after the body has been posed ----------
const a1 = V3(),
  a2 = V3(),
  hint = V3(),
  qy = new T.Quaternion(),
  UP = V3(0, 1, 0);
// t: target in the body's own frame [side, up from the shoulder, forward] or a world point (Vector3)
export function reach(a, side, t, k = 1) {
  const r = a.rig,
    ix = a.ix,
    s = side === 'L' ? 1 : -1;
  if (ix.LUpperArm === undefined || a.kind !== 'biped') return;
  qy.setFromAxisAngle(UP, a.yaw);
  a1.copy(r.wp[ix[side + 'UpperArm']]);
  if (t.isVector3) a2.copy(t);
  else a2.set(t[0] * s, t[1], t[2]).applyQuaternion(qy).add(a1);
  if (k < 1) a2.lerp(r.wp[ix[side + 'Hand']], 1 - k);
  ik2(r, ix[side + 'UpperArm'], ix[side + 'Forearm'], ix[side + 'Hand'], a2, hint.set(0.8 * s, -0.7, -0.25).applyQuaternion(qy));
}
export const armsDone = a => a.commit();
