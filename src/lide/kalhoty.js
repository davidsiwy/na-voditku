// Clothes of the trouser affair: silly shorts for whoever lost his trousers, and the trousers that walk away with a pug inside.
import * as T from 'three';
import { Geo, lin, mulc, V } from '../lp.js';
import { humanDefs } from '../rig.js';
import { dogHead, BREEDS } from '../dogs.js';
import { EXTRA } from '../people.js';
import { MK } from '../actors.js';
const { add, lp } = V;
// colour of the cloth and what is printed on it
const PRINTS = [
  { c: 0x8fd0ee, t: 'kachna' },
  { c: 0xf6efe2, t: 'srdce' },
  { c: 0x3f9a5a, t: 'parek' },
];
export const SHORTS = PRINTS.length;
export const inShorts = (def, i) => {
  const p = PRINTS[(i - 1) % SHORTS];
  // black socks belong to it
  return { ...def, bot: { t: 'shorts', c: p.c }, socks: def.socks ?? 0x24242a, wear: [...(def.wear || []), 'vzor'], vz: (i - 1) % SHORTS };
};
const motif = {
  kachna(g, p, k, w) {
    const y = lin(0xffc51e);
    g.ico(p, [0.034 * k, 0.026 * k, 0.012], y, w);
    g.ico(add(p, [0.024 * k, 0.03 * k, 0.003]), [0.019 * k, 0.019 * k, 0.012], y, w);
    g.ico(add(p, [0.046 * k, 0.028 * k, 0.004]), [0.012 * k, 0.007 * k, 0.008], lin(0xf0641e), w);
  },
  srdce(g, p, k, w) {
    const c = lin(0xe0263c);
    for (const s of [1, -1]) g.ico(add(p, [s * 0.016 * k, 0.01 * k, 0]), [0.022 * k, 0.02 * k, 0.012], c, w);
    g.ico(add(p, [0, -0.012 * k, 0]), [0.02 * k, 0.024 * k, 0.011], c, w);
  },
  parek(g, p, k, w) {
    g.ico(p, [0.044 * k, 0.018 * k, 0.012], lin(0xe8b469), w);
    g.ico(add(p, [0, 0.008 * k, 0.005]), [0.052 * k, 0.011 * k, 0.011], lin(0xc2402c), w);
  },
};
EXTRA.vzor = ({ g, B, Y, P, P3, w8, f }) => {
  const m = motif[PRINTS[P.vz].t],
    rt = f ? 0.08 : 0.09 * (0.5 + 0.5 * w8);
  for (const s of [1, -1]) {
    const L = s > 0 ? 'L' : 'R',
      a = P3(L + 'Thigh'),
      q = P3(L + 'Calf');
    [0.3, 0.62].forEach((t, i) => m(g, add(lp(a, q, t), [s * (i ? 0.02 : -0.012), 0, rt * 1.16]), 1.15, B(L + 'Thigh')));
    m(g, add(lp(a, q, 0.55), [s * 0.02, 0, -rt * 1.16]), 1.15, B(L + 'Thigh'));
  }
  // the big one is at the back
  m(g, [0, Y(-0.03), -0.155], 2.3, B('Bip01'));
};
// Trousers pulled up to the neck of a pug. A human skeleton with hardly any back, so it walks like a gentleman.
MK.kalhoty = P => {
  const leg = 0.7,
    arm = 0.86,
    s = 0.16,
    D = humanDefs({ leg, LCalf: leg, RCalf: leg, LFoot: leg, RFoot: leg, LForearm: arm, RForearm: arm, LHand: arm, RHand: arm, Spine: s, Spine1: s, Spine2: s, Neck: s, Head: 0.6 }),
    ix = {};
  D.forEach((d, i) => (ix[d.n] = i));
  const g = new Geo(5, 0.085),
    AN = BREEDS.mops,
    HI = ix.Head,
    HO = D[HI].bp,
    AS = 1.75,
    y0 = D[0].bp.y,
    AH = [HO.x, y0 + 0.33, HO.z + 0.02],
    hh = (x, y, z) => [AH[0] + x * AS, AH[1] + y * AS, AH[2] + z * AS],
    aex = 0.058 * AS,
    ay = 0.074 * AS,
    az = 0.068 * AS,
    xb = (n, p, b) => {
      ix[n] = D.length;
      D.push({ n, p, bp: new T.Vector3(...b), bq: new T.Quaternion() });
    };
  xb('Jaw', HI, hh(0, -0.03, 0.05));
  xb('Tongue', ix.Jaw, hh(0, -0.044, 0.07));
  xb('Tongue2', ix.Tongue, hh(0, -0.044, 0.07 + 0.05 * (0.6 + 0.5 * AN.sn)));
  for (const [q, n] of [
    [1, 'L'],
    [-1, 'R'],
  ]) {
    xb('Eye' + n, HI, [AH[0] + q * aex, AH[1] + ay, AH[2] + az]);
    xb('Lid' + n, HI, [AH[0] + q * aex, AH[1] + ay, AH[2] + az]);
    xb('Brow' + n, HI, [AH[0] + q * aex, AH[1] + ay + 0.065 * AS, AH[2] + az + 0.03 * AS]);
    xb('Ear' + n, HI, hh(q * 0.085, 0.11, -0.015));
  }
  const B = n => [[ix[n], 1]],
    B2 = (a, b, t) => [
      [ix[a], 1 - t],
      [ix[b], t],
    ],
    P3 = n => D[ix[n]].bp.toArray(),
    c = lin(P.c),
    fur = lin(AN.c),
    dark = mulc(c, 0.72);
  // seat and waistband with a belt pulled tight round the neck
  g.loft(
    [
      { p: [0, y0 - 0.13, 0], r: [0.1, 0.09], w: B('Bip01') },
      { p: [0, y0 - 0.03, 0], r: [0.185, 0.15], w: B('Bip01') },
      { p: [0, y0 + 0.08, 0], r: [0.17, 0.145], w: B('Bip01') },
      { p: [0, y0 + 0.17, 0], r: [0.15, 0.13], w: B('Bip01') },
    ],
    { n: 9, col: c, cap0: true, wob: 0.05 },
  );
  g.loft(
    [
      { p: [0, y0 + 0.13, 0], r: [0.163, 0.142], w: B('Bip01') },
      { p: [0, y0 + 0.165, 0], r: [0.16, 0.14], w: B('Bip01') },
    ],
    { n: 9, col: lin(0x2a1c12) },
  );
  g.box([0, y0 + 0.148, 0.142], [0.05, 0.04, 0.014], lin(0xe0b03a), B('Bip01'));
  g.tube([[0, y0 + 0.12, 0], [0, y0 + 0.24, 0.0], [AH[0], AH[1] - 0.05, AH[2] - 0.03]], [0.12, 0.125, 0.15], fur, [B('Bip01'), B2('Bip01', 'Head', 0.5), B('Head')], { n: 8 });
  // front paws hold the belt
  for (const q of [1, -1]) {
    g.tube([[q * 0.13, y0 + 0.25, 0.05], [q * 0.17, y0 + 0.23, 0.14], [q * 0.09, y0 + 0.17, 0.19]], [0.035, 0.032, 0.028], fur, B('Bip01'), { n: 5 });
    g.ico([q * 0.085, y0 + 0.165, 0.195], [0.044, 0.036, 0.034], mulc(fur, 1.1), B('Bip01'));
  }
  // legs: too long, so they fold and drag behind the heels
  for (const q of [1, -1]) {
    const L = q > 0 ? 'L' : 'R',
      a = P3(L + 'Thigh'),
      k = P3(L + 'Calf'),
      z = P3(L + 'Foot');
    g.tube(
      [add(a, [-q * 0.01, 0.035, 0]), lp(a, k, 0.3), lp(a, k, 0.95), lp(k, z, 0.3), lp(k, z, 0.55), lp(k, z, 0.72), lp(k, z, 0.9), add(z, [0, -0.045, 0.01])],
      [0.1, 0.105, 0.088, 0.09, 0.105, 0.088, 0.112, 0.125],
      i => (i > 5 ? dark : c),
      [B2('Bip01', L + 'Thigh', 0.5), B(L + 'Thigh'), B2(L + 'Thigh', L + 'Calf', 0.4), B(L + 'Calf'), B(L + 'Calf'), B(L + 'Calf'), B2(L + 'Calf', L + 'Foot', 0.5), B(L + 'Foot')],
      { n: 7, ref: [0, 0, 1], wob: 0.07 },
    );
    g.loft(
      [
        [-0.1, 0.05],
        [0.02, 0.1],
        [0.15, 0.085],
        [0.21, 0.03],
      ].map(([zz, x]) => ({ p: [z[0], 0.022, z[2] + zz], r: [x, 0.022], w: B(L + 'Foot') })),
      { n: 5, x: [1, 0, 0], z: [0, 1, 0], col: dark, cap0: true, cap1: true, wob: 0.06 },
    );
  }
  dogHead({ g, B0: { ...AN, leg: 0 }, b: 'mops', HP: AH, hh, hs: AS, W: B, ex: aex, eP: [0, ay, az], er: 0.054 * AN.eye * AS, sn: AN.sn, c: fur, bl: lin(AN.belly), mk: lin(AN.mask), ec: lin(AN.earc), pf: 0 });
  const geo = g.build(true);
  return { geo, defs: D, ix, leg, hs: AS, tris: g.tris, P, sit: 0, up: 1, Bh: AN };
};
