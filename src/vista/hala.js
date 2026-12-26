// The lobby of the main building: reception, restaurant with an open kitchen, bar, piano and the lounge where the fasting guests suffer.
import { lin, mulc } from '../lp.js';
import { N, C, BARVA as L, put, podlaha, vyhled, okna } from './nabytek.js';
const PI = Math.PI;
// room coordinates: x east, z south, 0,0 in the middle of the floor
export const HALA = {
  W: 26,
  D: 20,
  H: 4.6,
  dvere: { x: 0, z: 10, yaw: PI },
  bufet: { x: -5.6, z: -3.1, w: 7.4, d: 1.1, h: 0.86 },
  vez: { x: 0.2, z: 1.4, r: 0.72, h: 0.78 },
  recepce: { x: -8.6, z: 5.4 },
  kuchyne: { x: -12.1, z: -3 },
  // the three who have paid for eating nothing
  ocista: [
    { x: 7.2, z: 6.6, yaw: PI + 0.5 },
    { x: 9.5, z: 5.8, yaw: PI + 0.2 },
    { x: 11.5, z: 6.4, yaw: PI - 0.3 },
  ],
  stoly: [
    { x: -10, z: -7.1 },
    { x: -5.6, z: -7.1 },
    { x: -1.2, z: -7.1 },
    { x: 3.4, z: -7.1 },
  ],
  klavir: { x: 5.2, z: -2.6, yaw: 0.5 },
  bar: { x: 10.7, z: -3.4, d: 6.4 },
};
// the bill: a paper strip that crawls from the printer on the desk through the lobby
export function cestaUctu() {
  const p = [
      [-8.75, 1.24, 5.9],
      [-8.2, 1.22, 5.95],
      [-8.05, 0.7, 5.96],
      [-7.95, 0.03, 6.0],
    ],
    rady = [6.1, 7.0, 7.9, 8.8];
  rady.forEach((z, i) => {
    const a = i % 2 ? -1.6 : -7.6,
      b = i % 2 ? -7.6 : -1.6;
    for (let k = 0; k <= 12; k++) p.push([a + ((b - a) * k) / 12, 0.022 + i * 0.002, z + Math.sin(k * 1.3 + i) * 0.12]);
  });
  // then it leaves the carpet and heads for the lounge
  for (let k = 1; k <= 26; k++) p.push([-1.6 + k * 0.42, 0.03, 8.85 + Math.sin(k * 0.55) * 0.35]);
  return p;
}
export function stavHalu(b) {
  const { q } = b,
    H = HALA.H,
    X = HALA.W / 2,
    Z = HALA.D / 2;
  b.col('floor', 0x8f8c87);
  b.col('ceil', 0xefebe3);
  for (const k of 'nesw') b.col(k, 0xddd8ce);
  // floor: a river of oak between two shores of stone
  podlaha(q, HALA.W, HALA.D, x => [-4.6 + Math.sin(x * 0.35) * 1.1, 3.4 + Math.sin(x * 0.42 + 1) * 1.3]);
  // north: the view over the courts and the hills
  vyhled(b.n, HALA.W, H, 1.1);
  shift(b.n, 0, 0, -Z + 0.02);
  okna(b.n, -X, X, -Z + 1.15, H, 2.6);
  b.fence(-X, -Z + 1.1, X, -Z + 1.1, H);
  // ---------- restaurant ----------
  HALA.stoly.forEach((s, i) => {
    N.stul(q, s.x, s.z, 0, 1.5, 0.95);
    N.prostreno(q, s.x, s.z, 0);
    b.solid(s.x - 0.35, s.z, 0.5, 0.8);
    b.solid(s.x + 0.35, s.z, 0.5, 0.8);
    N.zidle(q, s.x, s.z - 0.85, 0, [C.antr, C.petrol, C.antr, C.petrol][i]);
    N.zidle(q, s.x, s.z + 0.85, PI, [C.antr, C.petrol, C.antr, C.petrol][i]);
    N.drat(q, s.x, s.z, H, 2.55, 0.4, i % 3);
    b.lamp(s.x, 2.4, s.z, { power: 0.8 });
    b.spot('stul' + i + 'a', s.x, s.z - 0.8, 0);
    b.spot('stul' + i + 'b', s.x, s.z + 0.8, PI);
  });
  // the buffet: a long table under white linen, two raised stands
  const B = HALA.bufet;
  b.box(B.x, B.z, B.w, B.d, B.h, C.bila);
  q.box([B.x, B.h + 0.012, B.z], [B.w + 0.06, 0.03, B.d + 0.06], L.bila);
  for (let i = 0; i < 26; i++) q.quad([B.x - B.w / 2 + (i / 26) * B.w, 0.04, B.z + B.d / 2 + 0.03], [B.x - B.w / 2 + ((i + 1) / 26) * B.w, 0.04, B.z + B.d / 2 + 0.03 + (i % 2) * 0.04], [B.x - B.w / 2 + ((i + 1) / 26) * B.w, B.h, B.z + B.d / 2 + 0.02], [B.x - B.w / 2 + (i / 26) * B.w, B.h, B.z + B.d / 2 + 0.02], mulc(L.bila, i % 2 ? 0.86 : 1));
  N.vaza(q, B.x - 0.1, B.h + 0.02, B.z - 0.3, 1.7);
  N.vaza(q, B.x + 2.2, B.h + 0.02, B.z - 0.32, 1.4);
  for (let i = 0; i < 3; i++) N.cibule(q, B.x - 2.4 + i * 2.4, B.z, H, 2.3, i === 1 ? C.zelena : C.cerna, 0.24);
  b.lamp(B.x - 1.8, 2.1, B.z, { power: 1.1 });
  b.lamp(B.x + 1.8, 2.1, B.z, { power: 1.1 });
  // open kitchen along the west wall
  const K = HALA.kuchyne;
  b.box(K.x + 1.1, K.z, 0.7, 5.4, 1.05, C.antr);
  q.box([K.x + 1.1, 1.08, K.z], [0.82, 0.06, 5.5], L.dub);
  b.box(-X + 0.32, K.z, 0.6, 5.4, 0.92, C.ocel);
  N.kamen(b.w, -X + 0.03, K.z, PI / 2, 5.8, 1.6, 0.92);
  q.box([-X + 0.45, 2.5, K.z], [0.8, 0.5, 2.6], L.med, [[0, 1]], { taper: [0.5, 0.8], m: [1.2, 0.1, 0] });
  q.box([-X + 0.4, 3.6, K.z], [0.4, 1.9, 0.9], L.med, [[0, 1]], { m: [1.2, 0.1, 0] });
  for (let i = 0; i < 5; i++) q.loft([{ p: [K.x + 1.05, 1.12, K.z - 2 + i * 0.95], r: [0.09, 0.09] }, { p: [K.x + 1.05, 1.18, K.z - 2 + i * 0.95], r: [0.15, 0.15] }], { n: 9, col: L.bila, cap1: true, wob: 0, m: [0.6, 0, 0] });
  for (let i = 0; i < 3; i++) N.cibule(q, K.x + 1.1, K.z - 1.7 + i * 1.7, H, 2.35, C.med, 0.18);
  b.lamp(K.x + 0.9, 2.2, K.z, { power: 1 });
  b.spot('kuchar', K.x + 0.25, K.z, PI / 2);
  // ---------- reception ----------
  const R = HALA.recepce;
  b.box(R.x, R.z, 0.8, 4.4, 1.1, C.antr);
  N.lamely(q, R.x + 0.41, R.z, PI / 2, 4.3, 1.02);
  q.box([R.x, 1.13, R.z], [0.95, 0.06, 4.55], L.dubS);
  N.obklad(b.w, -X + 0.03, R.z, PI / 2, 6.4, H - 0.6);
  // pigeon holes with keys
  for (let i = 0; i < 5; i++)
    for (let j = 0; j < 3; j++) {
      b.w.box([-X + 0.1, 1.55 + j * 0.36, R.z - 1 + i * 0.5], [0.12, 0.3, 0.42], mulc(L.dubT, 0.55));
      if ((i * 3 + j) % 4) b.w.box([-X + 0.18, 1.52 + j * 0.36, R.z - 1 + i * 0.5], [0.02, 0.14, 0.05], L.zlato, [[0, 1]], { m: [1.4, 0.05, 0] });
    }
  // till printer, bell, flowers
  q.box([R.x - 0.12, 1.24, 5.95], [0.34, 0.18, 0.26], L.cerna);
  q.box([R.x + 0.05, 1.3, 5.95], [0.05, 0.04, 0.2], [0.2, 0.9, 0.4], [[0, 1]], { m: [0, 0.8, 0] });
  q.ico([R.x + 0.1, 1.2, 4.6], [0.09, 0.07, 0.09], L.zlato, [[0, 1]], { d: 1, m: [1.6, 0.05, 0] });
  N.vaza(q, R.x - 0.1, 1.16, 3.7, 2.1);
  b.lamp(R.x, 2.4, R.z, { power: 1.1 });
  N.drat(q, R.x, R.z - 1.1, H, 2.7, 0.34, 2);
  N.drat(q, R.x, R.z + 1.1, H, 2.5, 0.34, 2);
  b.spot('alfred', R.x - 1.1, R.z, PI / 2);
  // robes on a rail beside the door
  q.tube([[-3.9, 1.75, Z - 0.35], [-2.1, 1.75, Z - 0.35]], 0.02, L.cerna, [[0, 1]], { n: 5 });
  for (const x of [-3.9, -2.1]) q.box([x, 0.88, Z - 0.35], [0.03, 1.75, 0.03], L.cerna);
  for (let i = 0; i < 5; i++)
    q.loft(
      [
        { p: [-3.7 + i * 0.35, 1.68, Z - 0.35], r: [0.05, 0.16] },
        { p: [-3.7 + i * 0.35, 1.5, Z - 0.35], r: [0.08, 0.24] },
        { p: [-3.7 + i * 0.35, 0.72, Z - 0.35], r: [0.1, 0.28] },
      ],
      { n: 7, col: i % 2 ? L.bila : L.mata, cap0: true, cap1: true },
    );
  b.fence(-3.9, Z - 0.35, -2.1, Z - 0.35, 1.7);
  // ---------- champagne table ----------
  const V = HALA.vez;
  b.round(V.x, V.z, V.r, V.h, C.bila);
  q.loft([{ p: [V.x, 0.02, V.z], r: [V.r * 1.12, V.r * 1.12] }, { p: [V.x, V.h, V.z], r: [V.r * 1.02, V.r * 1.02] }], { n: 18, col: i => L.bila, cap1: true, wob: 0.07 });
  // round carpet under it
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * 6.2832,
      c = ((i + 1) / 28) * 6.2832,
      P = (t, r, y) => [V.x + Math.sin(t) * r, y, V.z + Math.cos(t) * r];
    q.tri(P(a, 0, 0.016), P(a, 2.15, 0.016), P(c, 2.15, 0.016), L.zelena);
    q.quad(P(a, 1.9, 0.02), P(a, 2.02, 0.02), P(c, 2.02, 0.02), P(c, 1.9, 0.02), L.zlato);
  }
  N.drat(q, V.x, V.z, H, 3.35, 0.62, 2);
  b.lamp(V.x, 3.1, V.z, { power: 1.4 });
  // ---------- piano ----------
  const P = HALA.klavir;
  N.klavir(q, P.x, P.z, P.yaw);
  b.solid(P.x, P.z, 0.85, 1.2);
  b.solid(P.x - Math.sin(P.yaw) * 0.7, P.z - Math.cos(P.yaw) * 0.7, 0.6, 1.2);
  const px = P.x + Math.sin(P.yaw) * 1.15,
    pz = P.z + Math.cos(P.yaw) * 1.15;
  b.round(px, pz, 0.24, 0.42, C.cerna);
  b.spot('klavirista', px, pz, P.yaw + PI);
  b.lamp(P.x, 2.8, P.z, { power: 0.7 });
  // ---------- bar ----------
  const A = HALA.bar;
  b.box(A.x, A.z, 0.66, A.d, 1.08, C.zelena);
  N.lamely(q, A.x - 0.34, A.z, -PI / 2, A.d - 0.1, 0.96);
  q.box([A.x, 1.11, A.z], [0.84, 0.06, A.d + 0.1], L.dub);
  for (let i = 0; i < 5; i++) N.barovka(q, A.x - 0.85, A.z - 2.5 + i * 1.25, PI / 2);
  for (const y of [1.25, 1.75, 2.25]) {
    b.e.box([X - 0.16, y, A.z], [0.3, 0.04, A.d - 0.4], L.dubS);
    N.lahve(b.e, X - 0.16, y + 0.02, A.z, PI / 2, A.d - 0.7, Math.round(y * 4));
  }
  N.obklad(b.e, X - 0.02, A.z, -PI / 2, A.d, 3.1);
  for (let i = 0; i < 4; i++) N.cibule(q, A.x, A.z - 2.3 + i * 1.55, H, 2.2, C.zlato, 0.16);
  b.lamp(A.x - 0.2, 2.1, A.z - 1.6, { power: 0.9, col: [1, 0.75, 0.4] });
  b.lamp(A.x - 0.2, 2.1, A.z + 1.6, { power: 0.9, col: [1, 0.75, 0.4] });
  b.spot('bar', A.x + 1, A.z, -PI / 2);
  // ---------- lounge of the fasting guests ----------
  HALA.ocista.forEach((o, i) => {
    N.lehatko(q, o.x, o.z, o.yaw, i === 1 ? C.mata : 0);
    b.solid(o.x, o.z, 0.42, 0.7);
    const s = o.x - 0.85,
      z = o.z - 0.35;
    N.stolek(q, s, z, 0.24, 0.52);
    b.solid(s, z, 0.24, 0.6);
    // celery juice, day five
    q.loft([{ p: [s, 0.52, z], r: [0.04, 0.04] }, { p: [s, 0.68, z], r: [0.05, 0.05] }], { n: 7, col: lin(0x7fae3a), cap1: true, wob: 0, m: [1, 0.12, 0] });
    b.spot('ocista' + i, o.x, o.z, o.yaw);
  });
  N.strom(q, 5.4, 8.7, 2.3, 3);
  N.strom(q, 12.2, 8.9, 2.6, 5);
  N.strom(q, 12.2, 3.1, 2.1, 9);
  N.strom(q, -12.2, 0.8, 2.4, 4);
  for (const [x, z] of [[5.4, 8.7], [12.2, 8.9], [12.2, 3.1], [-12.2, 0.8]]) b.solid(x, z, 0.3, 2);
  N.zaves(b.e, X - 0.12, 6.4, -PI / 2, 6.4, 3.6, C.mata);
  b.lamp(9.4, 2.6, 6.2, { power: 0.9 });
  N.drat(q, 9.4, 6.2, H, 2.95, 0.5, 1);
  // paintings
  N.malba(b.s, -5.6, 2.55, Z - 0.02, PI, 2.4, 1.5, 3);
  N.malba(b.s, 4.2, 2.6, Z - 0.02, PI, 1.8, 1.8, 5);
  N.malba(b.s, 8.6, 2.6, Z - 0.02, PI, 2.8, 1.5, 6);
  N.malba(b.w, -X + 0.05, 2.7, 0.9, PI / 2, 1.4, 1.7, 8);
  // front door: black frame, two brass handles, a mat
  b.s.box([0, 1.35, Z - 0.03], [2.5, 2.7, 0.06], L.cerna);
  for (const s of [1, -1]) {
    b.s.box([s * 0.58, 1.32, Z - 0.07], [1.02, 2.4, 0.03], L.sklo, [[0, 1]], { m: [1.2, 0.25, 0] });
    b.s.box([s * 0.14, 1.2, Z - 0.12], [0.03, 0.7, 0.04], L.zlato, [[0, 1]], { m: [1.4, 0.05, 0] });
  }
  q.box([0, 0.012, Z - 1], [2.2, 0.02, 1.3], L.antr);
  b.spot('vchod', 0, Z - 2.2, PI);
}
// moves everything drawn so far into this Geo (only used right after vyhled, which draws around the origin)
function shift(q, x, y, z) {
  for (let i = 0; i < q.p.length; i += 3) {
    q.p[i] += x;
    q.p[i + 1] += y;
    q.p[i + 2] += z;
  }
}
