// Furniture of the resort. Every function draws into a Geo at x, z with a yaw (0 looks south, +z), nothing here allocates later.
// The look follows the real house: oak, light stone, anthracite, wire lamps, dark shell chairs and very loud paintings.
import { lin, mulc, mixc } from '../lp.js';
export const C = {
  dub: 0xc8965a,
  dubT: 0xa3703c,
  dubS: 0xe0b981,
  antr: 0x2c2f35,
  cerna: 0x18191d,
  beton: 0xa6a39d,
  seda: 0xd8d4cb,
  bila: 0xf1eee6,
  zelena: 0x1d3f3c,
  petrol: 0x2a5a66,
  cervena: 0xd02437,
  kuze: 0x8a6a52,
  mata: 0xa9d2c4,
  pisek: 0xdcc6a2,
  med: 0xc47a40,
  zlato: 0xe3b04a,
  sklo: 0xcfe3ea,
  zaves: 0x9a8d7d,
  ocel: 0xb9c0c6,
};
const W1 = [[0, 1]],
  L = Object.fromEntries(Object.entries(C).map(([k, v]) => [k, lin(v)]));
export { L as BARVA };
// draws a piece around 0,0 and then moves it to its place
export function put(q, x, y, z, yaw, fn, s = 1) {
  const i0 = q.p.length;
  fn(q);
  const c = Math.cos(yaw),
    n = Math.sin(yaw);
  for (let i = i0; i < q.p.length; i += 3) {
    const a = q.p[i] * s,
      b = q.p[i + 2] * s;
    q.p[i] = x + a * c + b * n;
    q.p[i + 1] = y + q.p[i + 1] * s;
    q.p[i + 2] = z - a * n + b * c;
  }
}
const ring = (y, r, r2 = r) => ({ p: [0, y, 0], r: [r, r2] });
const leg = (q, x, z, h, sx = 0, sz = 0, col = L.dub, w = 0.022) =>
  q.tube(
    [
      [x + sx, 0, z + sz],
      [x, h, z],
    ],
    [w * 0.7, w],
    col,
    W1,
    { n: 4, cap0: false, cap1: false },
  );
export const N = {
  // shell chair on four oak legs
  zidle(q, x, z, yaw, col = C.antr) {
    const c = lin(col);
    put(q, x, 0, z, yaw, q => {
      for (const s of [1, -1]) for (const t of [1, -1]) leg(q, s * 0.17, t * 0.16, 0.42, s * 0.06, t * 0.06);
      q.loft([ring(0.4, 0.17), ring(0.46, 0.26, 0.25)], { n: 8, col: c, cap1: true, c1: mulc(c, 1.25), wob: 0 });
      q.loft([ring(0.45, 0.26, 0.25), ring(0.62, 0.3, 0.28), { p: [0, 0.82, -0.05], r: [0.24, 0.26] }], { n: 8, col: c, wob: 0, skip: (i, k) => k === 0 || k === 7 || (i > 0 && (k === 1 || k === 6)) });
    });
  },
  barovka(q, x, z, yaw) {
    put(q, x, 0, z, yaw, q => {
      for (const s of [1, -1]) for (const t of [1, -1]) leg(q, s * 0.13, t * 0.13, 0.72, s * 0.08, t * 0.08);
      for (const t of [1, -1]) q.box([0, 0.28, t * 0.19], [0.36, 0.025, 0.025], L.dub);
      q.box([0, 0.745, 0], [0.38, 0.05, 0.36], L.antr);
      q.box([0, 0.96, -0.17], [0.4, 0.14, 0.03], L.dubS);
    });
  },
  kreslo(q, x, z, yaw, col = C.kuze) {
    const c = lin(col),
      d = mulc(c, 0.85);
    put(q, x, 0, z, yaw, q => {
      for (const s of [1, -1]) for (const t of [1, -1]) leg(q, s * 0.28, t * 0.26, 0.2, s * 0.03, t * 0.03, L.dubT, 0.02);
      q.box([0, 0.3, 0.03], [0.62, 0.2, 0.62], c, W1, { taper: [0.98, 0.96] });
      q.box([0, 0.62, -0.28], [0.74, 0.52, 0.14], c, W1, { taper: [0.86, 0.7] });
      for (const s of [1, -1]) q.box([s * 0.36, 0.44, 0], [0.13, 0.34, 0.68], d, W1, { taper: [0.8, 0.94] });
    });
  },
  // chunky oak table with leaning legs
  stul(q, x, z, yaw, w = 1.5, d = 0.95, h = 0.75) {
    put(q, x, 0, z, yaw, q => {
      q.box([0, h - 0.03, 0], [w, 0.06, d], () => mulc(L.dub, 0.95 + q.r() * 0.12));
      for (const s of [1, -1]) for (const t of [1, -1]) leg(q, s * (w / 2 - 0.16), t * (d / 2 - 0.13), h - 0.05, s * 0.08, t * 0.06, L.dubT, 0.05);
    });
  },
  stolek(q, x, z, r = 0.32, h = 0.5) {
    put(q, x, 0, z, 0, q => {
      q.loft([ring(h - 0.035, r), ring(h, r)], { n: 10, col: L.dubS, cap0: true, cap1: true, wob: 0 });
      q.tube(
        [
          [0, 0.02, 0],
          [0, h - 0.03, 0],
        ],
        0.035,
        L.dubT,
        W1,
        { n: 6 },
      );
      q.loft([ring(0, r * 0.55), ring(0.025, r * 0.5)], { n: 8, col: L.dubT, cap1: true, wob: 0 });
    });
  },
  // laid table: plates, glasses, a small vase
  prostreno(q, x, z, yaw, w = 1.5, h = 0.75, n = 2) {
    put(q, x, h, z, yaw, q => {
      for (const s of n > 2 ? [-0.28, 0.28] : [0])
        for (const t of [1, -1]) {
          q.loft([ring(0.004, 0.07), ring(0.016, 0.125)], { n: 9, col: L.bila, cap1: true, wob: 0, m: [0.6, 0, 0] });
          put(q, s * w, 0, t * 0.26, 0, q => {
            q.loft([ring(0.004, 0.07), ring(0.016, 0.125)], { n: 9, col: L.bila, cap1: true, wob: 0, m: [0.6, 0, 0] });
            q.box([0.19, 0.012, 0], [0.018, 0.012, 0.19], L.ocel, W1, { m: [1.4, 0, 0] });
            q.box([-0.19, 0.012, 0], [0.018, 0.012, 0.19], L.ocel, W1, { m: [1.4, 0, 0] });
          });
          put(q, s * w + 0.21, 0, t * 0.12, 0, q => N.sklenka(q));
        }
      N.vaza(q, 0, 0, 0);
    });
  },
  sklenka(q, vino = 0) {
    q.loft([ring(0, 0.032), ring(0.006, 0.03), ring(0.01, 0.005), ring(0.09, 0.005), ring(0.12, 0.034), ring(0.175, 0.03)], { n: 6, col: i => (vino && i === 3 ? L.zlato : L.sklo), wob: 0, m: [1.6, 0.05, 0] });
  },
  vaza(q, x, y, z, k = 1) {
    put(q, x, y, z, 0, q => {
      q.loft([ring(0, 0.03), ring(0.05, 0.052), ring(0.11, 0.028), ring(0.13, 0.033)], { n: 7, col: lin(0x6d6a72), cap0: true, wob: 0 });
      for (let i = 0; i < 6; i++) {
        const a = i * 1.05,
          c = [0xd9476a, 0xf0c040, 0xe88aa0, 0xffffff, 0xc93a4a, 0xe8a23a][i];
        q.tube(
          [
            [0, 0.12, 0],
            [Math.sin(a) * 0.05, 0.21 + (i % 3) * 0.02, Math.cos(a) * 0.05],
          ],
          0.004,
          lin(0x4f7a3c),
          W1,
          { n: 3 },
        );
        q.ico([Math.sin(a) * 0.055, 0.22 + (i % 3) * 0.02, Math.cos(a) * 0.055], 0.024, lin(c));
      }
    }, k);
  },
  // wire cage lamp hanging from the ceiling H at height y; kind 0 wide, 1 tall, 2 copper
  drat(q, x, z, H, y, r = 0.36, kind = 0) {
    const col = kind === 2 ? L.med : lin(0x23252a),
      hh = kind === 1 ? r * 2.1 : r * 1.35,
      n = 18,
      S = 7;
    put(q, x, y, z, 0, q => {
      const P = (a, t) => {
        const u = t * Math.PI,
          rr = Math.sin(0.28 + u * 0.82) * r;
        return [Math.sin(a) * rr, (0.5 - t) * hh, Math.cos(a) * rr];
      };
      for (let i = 0; i < n; i++) {
        const a = (i / n) * 6.2832,
          w = 0.0085 / r;
        for (let j = 0; j < S; j++) q.quad(P(a - w, j / S), P(a + w, j / S), P(a + w, (j + 1) / S), P(a - w, (j + 1) / S), col, W1, [0.4, 0, 0]);
      }
      q.ico([0, 0, 0], 0.055, [1, 0.86, 0.6], W1, { d: 0, m: [0, 0.9, 0] });
      q.loft([ring(hh * 0.5 - 0.02, r * 0.3), ring(hh * 0.5 + 0.02, r * 0.26)], { n: 8, col, cap1: true, wob: 0 });
    });
    q.box([x, (H + y + hh / 2) / 2, z], [0.012, H - y - hh / 2, 0.012], col);
    q.loft([{ p: [x, H - 0.03, z], r: [0.07, 0.07] }, { p: [x, H, z], r: [0.08, 0.08] }], { n: 8, col: L.bila, cap0: true, wob: 0 });
  },
  // onion pendant over the lounge
  cibule(q, x, z, H, y, col = C.cerna, r = 0.2) {
    const c = lin(col);
    put(q, x, y, z, 0, q => {
      q.loft([ring(0, r * 0.72), ring(0.05, r), ring(0.11, r * 0.86), ring(0.16, r * 0.42), ring(0.21, r * 0.16), ring(0.3, r * 0.1)], { n: 10, col: c, cap1: true, wob: 0, m: [0.9, 0, 0] });
      q.loft([ring(0.012, r * 0.02), ring(0.01, r * 0.7)], { n: 10, col: [1, 0.9, 0.7], wob: 0, m: [0, 0.8, 0] });
    });
    q.box([x, (H + y + 0.3) / 2, z], [0.01, H - y - 0.3, 0.01], c);
  },
  // slatted oak panel in a black frame, standing in the plane x (width w) facing +z
  lamely(q, x, z, yaw, w, h, y = 0, rozt = 0.085) {
    put(q, x, y, z, yaw, q => {
      q.quad([-w / 2, 0, 0], [w / 2, 0, 0], [w / 2, h, 0], [-w / 2, h, 0], mulc(L.dubT, 0.35));
      const n = Math.round(w / rozt);
      for (let i = 0; i < n; i++) {
        const cx = -w / 2 + ((i + 0.5) / n) * w,
          a = rozt * 0.29,
          c = mulc(L.dub, 0.88 + q.r() * 0.22);
        q.quad([cx - a, 0, 0.035], [cx + a, 0, 0.035], [cx + a, h, 0.035], [cx - a, h, 0.035], c);
        q.quad([cx + a, 0, 0.035], [cx + a, 0, 0], [cx + a, h, 0], [cx + a, h, 0.035], mulc(c, 0.7));
        q.quad([cx - a, 0, 0], [cx - a, 0, 0.035], [cx - a, h, 0.035], [cx - a, h, 0], mulc(c, 0.7));
      }
      for (const s of [1, -1]) q.box([(s * (w + 0.05)) / 2, h / 2, 0.02], [0.05, h + 0.05, 0.07], L.cerna);
      q.box([0, h + 0.02, 0.02], [w + 0.1, 0.05, 0.07], L.cerna);
    });
  },
  // oak wall panels with black joints
  obklad(q, x, z, yaw, w, h, y = 0, kus = 1.1) {
    put(q, x, y, z, yaw, q => {
      const n = Math.max(1, Math.round(w / kus)),
        m = Math.max(1, Math.round(h / 1.25));
      q.quad([-w / 2, 0, 0], [w / 2, 0, 0], [w / 2, h, 0], [-w / 2, h, 0], L.cerna);
      for (let i = 0; i < n; i++)
        for (let j = 0; j < m; j++) {
          const a = -w / 2 + (i / n) * w + 0.012,
            b = -w / 2 + ((i + 1) / n) * w - 0.012,
            c = (j / m) * h + 0.012,
            d = ((j + 1) / m) * h - 0.012;
          q.quad([a, c, 0.012], [b, c, 0.012], [b, d, 0.012], [a, d, 0.012], mulc(mixc(L.dub, L.dubT, q.r() * 0.5), 0.92 + q.r() * 0.16), W1, [0.15, 0, 0]);
        }
    });
  },
  // stacked slate
  kamen(q, x, z, yaw, w, h, y = 0) {
    const T = [0x7a6a5a, 0x8c7a66, 0x5f5750, 0x9a8468, 0x6d625a, 0xa58d70].map(lin);
    put(q, x, y, z, yaw, q => {
      q.quad([-w / 2, 0, 0], [w / 2, 0, 0], [w / 2, h, 0], [-w / 2, h, 0], mulc(T[2], 0.4));
      for (let yy = 0; yy < h - 0.03; ) {
        const hh = 0.075 + q.r() * 0.07;
        for (let xx = -w / 2 - q.r() * 0.2; xx < w / 2; ) {
          const l = 0.22 + q.r() * 0.42,
            a = Math.max(-w / 2, xx + 0.008),
            b = Math.min(w / 2, xx + l - 0.008),
            d = 0.03 + q.r() * 0.06,
            t = Math.min(h, yy + hh) - 0.008,
            c = T[(q.r() * 6) | 0];
          if (b - a > 0.04) {
            q.quad([a, yy, d], [b, yy, d], [b, t, d], [a, t, d], c);
            q.quad([a, t, d], [b, t, d], [b, t, 0], [a, t, 0], mulc(c, 1.35));
          }
          xx += l;
        }
        yy += hh;
      }
    });
  },
  // heavy curtain
  zaves(q, x, z, yaw, w, h, col = C.zaves) {
    const c = lin(col),
      n = Math.max(4, Math.round(w / 0.09));
    put(q, x, 0, z, yaw, q => {
      for (let i = 0; i < n; i++) {
        const a = -w / 2 + (i / n) * w,
          b = -w / 2 + ((i + 1) / n) * w,
          z0 = i % 2 ? 0.1 : 0.02,
          z1 = i % 2 ? 0.02 : 0.1;
        q.quad([a, 0.02, z0], [b, 0.02, z1], [b, h, z1], [a, h, z0], mulc(c, i % 2 ? 0.8 : 1.08));
      }
    });
  },
  // a loud picture: thick strokes in pure colours. seed decides everything
  malba(q, x, y, z, yaw, w, h, seed = 1) {
    let s = seed * 7919 + 13;
    const r = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646,
      PAL = [
        [0xd8231f, 0xf4b512, 0x1a1a1f, 0xe9621a, 0x2456b8, 0xf6efdf],
        [0x1f63c4, 0x36a4d9, 0xf2f2ea, 0xe53a2a, 0xf4c81c, 0x123a5c],
        [0x2f8a3e, 0x9ac23a, 0xf4d21c, 0x7a3fa0, 0xe8e2cf, 0x174a2a],
        [0xe0357a, 0xf49a1c, 0x6a2fa0, 0xf8e8d0, 0x22b0b0, 0x1c1c24],
      ][seed % 4].map(lin);
    put(q, x, y, z, yaw, q => {
      q.box([0, 0, 0.012], [w + 0.05, h + 0.05, 0.024], L.cerna);
      q.quad([-w / 2, -h / 2, 0.026], [w / 2, -h / 2, 0.026], [w / 2, h / 2, 0.026], [-w / 2, h / 2, 0.026], PAL[seed % 6]);
      const n = Math.round(22 + w * h * 16);
      for (let i = 0; i < n; i++) {
        const cx = (r() - 0.5) * w * 0.94,
          cy = (r() - 0.5) * h * 0.94,
          a = r() * 6.28,
          l = (0.08 + r() * 0.2) * Math.min(w, h) * 0.9,
          t = l * (0.16 + r() * 0.2),
          bend = (r() - 0.5) * l,
          c = PAL[(r() * 6) | 0],
          zz = 0.028 + i * 0.0006;
        const P = (u, v) => {
          const lx = u * l,
            ly = v * t + u * u * bend,
            X = cx + lx * Math.cos(a) - ly * Math.sin(a),
            Y = cy + lx * Math.sin(a) + ly * Math.cos(a);
          return [Math.max(-w / 2, Math.min(w / 2, X)), Math.max(-h / 2, Math.min(h / 2, Y)), zz];
        };
        q.quad(P(-1, -1), P(0, -1.2), P(0, 1.2), P(-1, 1), c, W1, [0.35, 0, 0]);
        q.quad(P(0, -1.2), P(1, -0.7), P(1, 0.7), P(0, 1.2), mulc(c, 1.12), W1, [0.35, 0, 0]);
      }
    });
  },
  // round black framed mirror
  zrcadlo(q, x, y, z, yaw, r = 0.45) {
    put(q, x, y, z, yaw, q => {
      const n = 20;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * 6.2832,
          b = ((i + 1) / n) * 6.2832,
          P = (t, k, zz) => [Math.sin(t) * r * k, Math.cos(t) * r * k, zz];
        q.tri([0, 0, 0.02], P(a, 0.93, 0.02), P(b, 0.93, 0.02), i < 9 ? lin(0xbfd3dc) : lin(0x9fb6c2), W1, [1.2, 0.06, 0]);
        q.quad(P(a, 0.92, 0.035), P(b, 0.92, 0.035), P(b, 1.03, 0.035), P(a, 1.03, 0.035), L.cerna);
        q.quad(P(a, 1.03, 0.035), P(b, 1.03, 0.035), P(b, 1.03, 0), P(a, 1.03, 0), L.cerna);
      }
    });
  },
  klavir(q, x, z, yaw) {
    const k = lin(0x14151a),
      m = [1.3, 0, 0];
    put(q, x, 0, z, yaw, q => {
      const out = [
          [-0.75, 0.55],
          [0.75, 0.55],
          [0.75, 0.1],
          [0.62, -0.55],
          [0.2, -1.05],
          [-0.35, -1.2],
          [-0.75, -0.95],
        ],
        n = out.length;
      for (let i = 0; i < n; i++) {
        const [a, b] = out[i],
          [c, d] = out[(i + 1) % n];
        q.quad([a, 0.68, b], [c, 0.68, d], [c, 0.98, d], [a, 0.98, b], k, W1, m);
        q.tri([-0.1, 0.982, -0.3], [a, 0.982, b], [c, 0.982, d], mulc(k, 1.6), W1, m);
        // open lid
        q.tri([-0.75 + 0.55 * 0.1, 1.55, -0.3], [-0.75 + (a + 0.75) * 0.55, 0.99 + (a + 0.75) * 0.72, b], [-0.75 + (c + 0.75) * 0.55, 0.99 + (c + 0.75) * 0.72, d], k, W1, m);
      }
      q.box([0, 0.74, 0.66], [1.44, 0.05, 0.26], k, W1, { m });
      q.box([0, 0.775, 0.67], [1.32, 0.02, 0.17], L.bila);
      for (let i = 0; i < 14; i++) if (![2, 6, 9, 13].includes(i)) q.box([-0.6 + i * 0.092, 0.792, 0.64], [0.045, 0.02, 0.1], k);
      q.box([0, 1.12, 0.38], [0.7, 0.26, 0.02], k, W1, { m });
      q.box([0.02, 1.13, 0.395], [0.4, 0.22, 0.005], L.bila);
      for (const [a, b] of [
        [-0.62, 0.42],
        [0.62, 0.42],
        [-0.25, -0.95],
      ])
        q.box([a, 0.34, b], [0.1, 0.68, 0.1], k, W1, { m, taper: [1.4, 1.4] });
    });
  },
  lehatko(q, x, z, yaw, rucnik = C.mata) {
    put(q, x, 0, z, yaw, q => {
      for (const s of [1, -1]) for (const t of [-0.75, 0.7]) q.box([s * 0.3, 0.16, t], [0.05, 0.32, 0.05], L.dubT);
      q.box([0, 0.33, 0.1], [0.68, 0.05, 1.5], L.dub);
      q.box([0, 0.4, 0.2], [0.64, 0.1, 1.3], L.pisek);
      q.box([0, 0.62, -0.72], [0.64, 0.1, 0.75], L.pisek, W1, { y: [0, 0.82, 0.57], x: [1, 0, 0] });
      if (rucnik)
        q.tube(
          [
            [-0.24, 0.52, 0.72],
            [0.24, 0.52, 0.72],
          ],
          0.085,
          i => mulc(lin(rucnik), 0.95 + (i % 2) * 0.1),
          W1,
          { n: 8, m: [0, 0, 0] },
        );
    });
  },
  // pot with a small tree
  strom(q, x, z, h = 1.9, seed = 1) {
    put(q, x, 0, z, seed, q => {
      q.loft([ring(0, 0.2), ring(0.42, 0.26)], { n: 9, col: L.antr, cap1: true, c1: lin(0x3a2a1c), wob: 0 });
      q.tube(
        [
          [0, 0.4, 0],
          [0.04, h * 0.6, 0.02],
          [0, h * 0.8, 0],
        ],
        [0.03, 0.022, 0.015],
        L.dubT,
        W1,
        { n: 5 },
      );
      for (let i = 0; i < 7; i++) {
        const a = i * 2.4 + seed;
        q.ico([Math.sin(a) * 0.24, h * (0.72 + (i % 3) * 0.1), Math.cos(a) * 0.24], [0.26, 0.2, 0.26], v => mulc(lin(0x4d8a45), 0.8 + 0.35 * v[1]), W1, { d: 1, wob: 0.2, s: i + seed });
      }
    });
  },
  lahve(q, x, y, z, yaw, w, seed = 1) {
    const c = [0x2f5a3a, 0x7a3a1c, 0xd9b45a, 0x3a4a6a, 0xc9ced2, 0x8a2a2a, 0x1f1f24].map(lin);
    put(q, x, y, z, yaw, q => {
      for (let i = 0, a = -w / 2; a < w / 2; i++, a += 0.1 + ((i * seed) % 3) * 0.02) {
        const h = 0.24 + ((i * 7 + seed) % 5) * 0.022,
          k = c[(i * 5 + seed) % 7];
        q.loft([[0, 0.036], [h * 0.6, 0.036], [h * 0.78, 0.013], [h, 0.013]].map(([y, r]) => ({ p: [a, y, 0], r: [r, r] })), { n: 6, col: k, cap1: true, wob: 0, m: [1, 0, 0] });
      }
    });
  },
};
// wide oak planks laid like a river between two waving shores, the rest of the floor is stone tiles
export function podlaha(q, w, d, reka, dl = 1.0) {
  const X = w / 2,
    Z = d / 2;
  for (let i = 0; i < w / dl; i++)
    for (let j = 0; j < d / dl; j++) {
      const a = -X + i * dl,
        b = -Z + j * dl;
      q.quad([a + 0.006, 0.004, b + 0.006], [a + dl - 0.006, 0.004, b + 0.006], [a + dl - 0.006, 0.004, b + dl - 0.006], [a + 0.006, 0.004, b + dl - 0.006], mulc(L.beton, 0.9 + q.r() * 0.16), W1, [0.18, 0, 0]);
    }
  // planks run along x; reka(x) = [north shore, south shore]
  const S = 0.24;
  for (let z = -Z; z < Z; z += S) {
    let x = -X + q.r() * 1.2 - 1.2;
    while (x < X) {
      const l = 1.3 + q.r() * 1.1,
        a = Math.max(-X, x),
        b = Math.min(X, x + l - 0.008),
        c = mulc(mixc(L.dub, L.dubS, q.r() * 0.6), 0.86 + q.r() * 0.24);
      x += l;
      if (b - a < 0.1) continue;
      const [n0, s0] = reka(a),
        [n1, s1] = reka(b),
        y = 0.01,
        lo = (v, u) => Math.max(v, u),
        hi = (v, u) => Math.min(v, u),
        za = lo(z, n0),
        zb = lo(z, n1),
        zc = hi(z + S - 0.008, s1),
        zd = hi(z + S - 0.008, s0);
      if (zd <= za && zc <= zb) continue;
      q.quad([a, y, Math.min(za, zd)], [b, y, Math.min(zb, zc)], [b, y, Math.max(zb, zc)], [a, y, Math.max(za, zd)], c, W1, [0.3, 0, 0]);
    }
  }
}
// what is seen through the big windows: sky, hills, red clay courts, pines. Drawn on the wall z = 0 looking south, with real trunks in front of it
export function vyhled(q, w, h, hl = 1.1) {
  const nebe = [lin(0x7fb4de), lin(0xbfe0f0)],
    lesT = lin(0x3f7a3e),
    lesS = lin(0x86b050);
  const n = Math.round(w / 0.8);
  for (let i = 0; i < n; i++) {
    const a = -w / 2 + (i / n) * w,
      b = -w / 2 + ((i + 1) / n) * w;
    q.quad([a, h * 0.7, 0], [b, h * 0.7, 0], [b, h, 0], [a, h, 0], nebe[0], W1, [0, 0.12, 0]);
    q.quad([a, h * 0.38, 0], [b, h * 0.38, 0], [b, h * 0.7, 0], [a, h * 0.7, 0], mixc(nebe[0], nebe[1], 0.7), W1, [0, 0.12, 0]);
    // two rows of hills
    for (const [k, y, c] of [
      [0, 0.5, mixc(lesT, nebe[1], 0.45)],
      [1, 0.42, mixc(lesT, lesS, 0.3)],
    ]) {
      const f = x => h * (y + 0.045 * Math.sin(x * 0.55 + k * 2) + 0.02 * Math.sin(x * 2.1 + k));
      q.quad([a, 0, 0.01 + k * 0.01], [b, 0, 0.01 + k * 0.01], [b, f(b), 0.01 + k * 0.01], [a, f(a), 0.01 + k * 0.01], c);
    }
    q.quad([a, 0, 0.03], [b, 0, 0.03], [b, h * 0.2, 0.03], [a, h * 0.2, 0.03], lesS);
  }
  // clay courts far below
  for (let i = 0; i < Math.floor(w / 4.2); i++) {
    const x = -w / 2 + 2 + i * 4.2,
      y = h * 0.2,
      r = lin(0xc9643c);
    q.quad([x - 1.2, y, 0.04], [x + 1.2, y, 0.04], [x + 0.95, y + h * 0.13, 0.04], [x - 0.95, y + h * 0.13, 0.04], r);
    for (const [u, v] of [
      [0.12, 0.012],
      [0.5, 0.01],
      [0.88, 0.009],
    ])
      q.quad([x - 1.05 + u * 0.2, y + h * 0.13 * u, 0.045], [x + 1.05 - u * 0.2, y + h * 0.13 * u, 0.045], [x + 1.05 - u * 0.2, y + h * 0.13 * u + v, 0.045], [x - 1.05 + u * 0.2, y + h * 0.13 * u + v, 0.045], L.bila);
  }
  // pines on the terrace edge
  for (let i = 0; i < w / 1.9; i++) {
    const x = -w / 2 + 0.7 + i * 1.9 + Math.sin(i * 5.1) * 0.5,
      z = 0.25 + (i % 3) * 0.3,
      c = lin([0xb5714a, 0x9a5f42, 0xa86a48][i % 3]);
    q.tube(
      [
        [x, 0, z],
        [x + 0.05, h * 0.5, z],
        [x + 0.12 * Math.sin(i), h * 1.02, z],
      ],
      [0.1, 0.08, 0.06],
      c,
      W1,
      { n: 5 },
    );
    if (i % 2) for (let k = 0; k < 3; k++) q.ico([x + (k - 1) * 0.42, h * (0.86 + (k % 2) * 0.1), z], [0.5, 0.17, 0.3], v => mulc(lesT, 0.85 + v[1] * 0.4), W1, { d: 1, wob: 0.2, s: i + k });
  }
  // terrace floor
  q.quad([-w / 2, 0.012, 0.03], [w / 2, 0.012, 0.03], [w / 2, 0.012, hl], [-w / 2, 0.012, hl], lin(0x8f8d8a));
}
// black window frames in front of the view, w long, posts every step
export function okna(q, x0, x1, z, h, step = 2.6, dole = 0.06) {
  const c = lin(0x1c1e22);
  q.box([(x0 + x1) / 2, dole, z], [x1 - x0, 0.12, 0.12], c);
  q.box([(x0 + x1) / 2, h - 0.08, z], [x1 - x0, 0.16, 0.14], c);
  const n = Math.round((x1 - x0) / step);
  for (let i = 0; i <= n; i++) q.box([x0 + ((x1 - x0) * i) / n, h / 2, z], [0.09, h, 0.12], c);
}
