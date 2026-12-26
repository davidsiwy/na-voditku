// BALÍKOVAČ: a huge bale of straw rolls down the hill and takes everybody along. Heads and tails stick out, it gets fatter, and at the first
// wall it bursts and they all fly. A friend or the dog who gets in its way rolls inside, unharmed, and his stick steers it.
// Every phone rolls the bale by the same rule; the host catches, corrects the others and decides when it bursts.
import * as T from 'three';
import { V3, dampA } from '../actors.js';
import { toGeo, lin } from '../lp.js';
import { flat } from '../zbrane/modely.js';
import { fx, every } from '../audio.js';
import { refOf, byRef } from '../zbrane/jadro.js';
import { pridej, uroven, silaZb, SMRT } from '../hony/arzenal.js';
import { bum, pridejZvuk } from '../hony/zvuk.js';
import { HAVET } from './hony.js';
const hyp = Math.hypot,
  r2 = v => Math.round(v * 100) / 100,
  W1 = [[0, 1]],
  ID = 'balikovac';
const START = 11.5, // metres per second out of the barrel
  MAXV = 18,
  KOPEC = 17, // how much a slope pulls it (real gravity looks lazy)
  ZIVOT = 5,
  VEJDE = 8,
  RANA = 140,
  ZA_KUS = 45, // for every body inside
  OHEN = 60; // per second
const straw = lin(0xb8842a),
  straw2 = lin(0xcf9d3a),
  dark = lin(0x7a5218);
// radius 1, width 1, lies along x
const balikGeo = () =>
  toGeo(q => {
    q.tube([[-0.5, 0, 0], [-0.44, 0, 0], [0.44, 0, 0], [0.5, 0, 0]], [0.93, 1, 1, 0.93], (i, k) => (k % 2 ? straw : straw2), W1, { n: 12, wob: 0.05 });
    // the ends are wound like a snail
    for (const s of [-1, 1]) for (let i = 0; i < 16; i++) {
        const a = i * 0.72,
          r = 0.84 - i * 0.05;
        q.box([s * 0.505, Math.sin(a) * r, Math.cos(a) * r], [0.03, 0.05, 0.42 * r + 0.08], dark, W1, { y: [0, Math.sin(a), Math.cos(a)] });
      }
    for (const x of [-0.26, 0.26]) q.tube([[x - 0.025, 0, 0], [x + 0.025, 0, 0]], 1.025, lin(0xd2281e), W1, { n: 12, wob: 0 });
    // loose straw
    for (let i = 0; i < 26; i++) {
      const a = i * 2.4,
        x = ((i * 0.37) % 1) * 0.9 - 0.45,
        s = Math.sin(a),
        c = Math.cos(a);
      q.tube([[x, s * 0.95, c * 0.95], [x + 0.05, s * 1.16 + c * 0.08, c * 1.16 - s * 0.08]], [0.03, 0.008], i % 3 ? straw2 : dark, W1, { n: 4 });
    }
  }, 8);
pridej(ID, {
  i: '🌾',
  n: 'Balíkovač',
  kc: 20000,
  isl: 'vyhlidka',
  blizko: 26,
  daleko: 5,
  mesh: q => {
    const r = lin(0xc9302c),
      d = lin(0x24252a);
    q.box([0, 0.04, -0.08], [0.16, 0.16, 0.36], r);
    q.box([0, 0, -0.33], [0.08, 0.16, 0.18], d);
    q.box([0, -0.11, 0], [0.05, 0.17, 0.07], d);
    // the big mouth with a bale in it
    q.tube([[0, 0.07, 0.08], [0, 0.07, 0.2], [0, 0.07, 0.46]], [0.09, 0.17, 0.225], r, W1, { n: 10 });
    q.tube([[0, 0.07, 0.43], [0, 0.07, 0.49]], 0.24, lin(0xf4f2ec), W1, { n: 10 });
    q.ico([0, 0.07, 0.46], [0.19, 0.19, 0.1], straw2, W1, { wob: 0.12 });
    for (let i = 0; i < 9; i++) q.tube([[Math.sin(i * 2.4) * 0.12, 0.07 + Math.cos(i * 2.4) * 0.12, 0.5], [Math.sin(i * 2.4) * 0.19, 0.07 + Math.cos(i * 2.4) * 0.19, 0.63]], [0.014, 0.005], straw, W1, { n: 4 });
    q.tube([[0, 0.12, -0.12], [0, 0.34, -0.14]], 0.03, d, W1, { n: 7 });
  },
});
pridejZvuk(ID, (g, t, { nz, to }) => (to(g, t, 0.32, 150, 38, 1.5), nz(g, t, 0.3, 900, 200, 1.1), nz(g, t + 0.05, 0.25, 5200, 2600, 0.35, 'bandpass')));
pridejZvuk('kutali', (g, t, { nz, to, R }) => (nz(g, t, 0.17, 3600 * R(), 1500, 0.55, 'bandpass'), to(g, t, 0.13, 74 * R(), 42, 0.8)));
pridejZvuk('senobum', (g, t, { nz, to }) => (nz(g, t, 0.7, 4800, 400, 1.3), to(g, t, 0.4, 120, 30, 1.6), nz(g, t + 0.12, 0.6, 6000, 3000, 0.35, 'bandpass')));

let S;
const zije = n => n && n.type === 'havet' && !n.mrt && !n.x.pryc && !n.x.pod;
const jeZed = n => !!HAVET[n.o.k]?.boss || HAVET[n.o.k]?.ai === 'nic';
const polomer = q => (q.m ? 0.6 : 0.98) + 0.075 * q.p.length;
const najdi = i => S.b.find(q => q.i === i);
const jezdci = q => q.p.map(r => (typeof r === 'string' ? r : null)).filter(Boolean);

// ---------- rolling, the same on every phone ----------
const pc = V3();
function kutalej(g, q, dt) {
  const W = g.W,
    R = (q.R += (polomer(q) - q.R) * Math.min(1, dt * 6)),
    e = 1.3;
  q.t += dt;
  const zem = W.height(q.x, q.z) + R;
  if (q.y <= zem + 0.35) {
    q.vx += ((W.height(q.x - e, q.z) - W.height(q.x + e, q.z)) / (2 * e)) * KOPEC * dt;
    q.vz += ((W.height(q.x, q.z - e) - W.height(q.x, q.z + e)) / (2 * e)) * KOPEC * dt;
  }
  let v = hyp(q.vx, q.vz);
  // the one inside leans and it turns after him
  if (q.sx || q.sz) {
    const a = Math.atan2(q.vx, q.vz),
      b = dampA(a, Math.atan2(q.sx, q.sz), 2.6, dt);
    v = Math.min(MAXV, v + 4.5 * dt);
    q.vx = Math.sin(b) * v;
    q.vz = Math.cos(b) * v;
  }
  const br = Math.exp(-0.1 * dt) * (v > MAXV ? MAXV / v : 1);
  q.vx *= br;
  q.vz *= br;
  // one wall is met once
  const n = Math.max(1, Math.ceil((v * dt) / 0.35));
  let zed = null;
  for (let i = 0; i < n; i++) {
    const x = q.x + (q.vx * dt) / n,
      z = q.z + (q.vz * dt) / n;
    pc.set(x, 0, z);
    // it rolls over whatever does not reach to its middle
    const h = W.collide(pc, Math.min(0.8, R * 0.72), R * 0.8);
    if (h > 0.001) {
      const nx = pc.x - x,
        nz = pc.z - z,
        l = hyp(nx, nz) || 1,
        k = (q.vx * nx + q.vz * nz) / l;
      if (k < 0) {
        if (-k > 3 && -k > v * 0.45) zed = { x: nx / l, z: nz / l };
        q.vx -= ((1.35 * k * nx) / l);
        q.vz -= ((1.35 * k * nz) / l);
      }
    }
    q.x = pc.x;
    q.z = pc.z;
    if (zed) break;
  }
  // over a crest it flies
  const z1 = W.height(q.x, q.z) + R;
  q.vy -= 17 * dt;
  q.y += q.vy * dt;
  q.let = q.y > z1 + 0.3 ? (q.let || 0) + dt : q.y > z1 ? q.let : q.let || 0;
  if (q.y <= z1) {
    if (q.let > 0.25) {
      bum('zem', q, 0.8);
      g.parts.dust(q.x, q.z, 8, [0.8, 0.65, 0.3], 2);
    }
    // it keeps to the slope up and down and takes off only over an edge
    q.vy = Math.min(6, Math.max(-9, (z1 - (q.y0 ?? z1)) / Math.max(dt, 0.004)));
    q.y = z1;
    q.let = 0;
  }
  q.y0 = q.y;
  v = hyp(q.vx, q.vz);
  if (v > 0.3) q.yaw = dampA(q.yaw, Math.atan2(q.vx, q.vz), 12, dt);
  const o = q.a;
  q.a += (v / R) * dt;
  // the sound of every half turn
  if (Math.floor(o / Math.PI) !== Math.floor(q.a / Math.PI)) {
    bum('kutali', q, 0.35 + v * 0.04);
    g.parts.burst(pc.set(q.x, q.y + R * 0.5, q.z), 4, [0.95, 0.75, 0.25], { v: 2.6, up: 2.5, s: 0.06 });
    const b = q.p.length && byRef(g, q.p[Math.floor(o) % q.p.length]);
    if (b && b.type === 'havet') bum(HAVET[b.o.k].zv, q, 0.5);
  }
  return zed;
}
// ---------- somebody inside ----------
const M1 = new T.Matrix4(),
  M2 = new T.Matrix4(),
  M3 = new T.Matrix4(),
  Q1 = new T.Quaternion(),
  Q2 = new T.Quaternion(),
  Eu = new T.Euler(),
  fw = V3(),
  up = V3(),
  ax = V3(),
  J = V3(1, 1, 1),
  P1 = V3();
const otoc = q => Q1.setFromEuler(Eu.set(q.a, q.yaw, 0, 'YXZ'));
// the finished body, standing somewhere, is moved as it is into the straw
function nalep(q, i, a, hrac, dog) {
  const R = q.R,
    f = i * 2.4 + 0.4;
  let h, ox, oy, oz;
  if (hrac) {
    // along the axle, like on a spit: head out on one side, legs on the other
    const s = i % 2 ? -1 : 1;
    if (dog) (fw.set(s, 0, 0), up.set(0, 1, 0), (h = 0.45), (ox = s * 0.72));
    else (up.set(s, 0, 0), fw.set(0, 0, 1), (h = 0.9), (ox = s * 0.34));
    oy = i > 1 ? 0.5 : 0;
    oz = 0;
  } else {
    // every other one with his head in
    const s = i % 3 === 2 ? -1 : 1,
      c = Math.cos(f),
      n = Math.sin(f);
    fw.set(0, c * s, n * s);
    up.set(0, -n, c);
    h = 0.2 + (a.H?.h || 0.3) * 0.5;
    ox = ((i % 3) - 1) * 0.36;
    const k = R + Math.max(0, 0.22 - (a.H?.l || 0.5) * 0.3); // the small ones sit further out, or nobody would see them
    oy = c * k;
    oz = n * k;
  }
  ax.crossVectors(up, fw);
  M1.compose(P1.set(q.x, q.y, q.z), otoc(q), J);
  M2.makeBasis(ax, up, fw).setPosition(ox, oy, oz);
  M1.multiply(M2);
  M2.makeRotationFromQuaternion(Q2.setFromEuler(Eu.set(0, -a.yaw, 0)));
  M3.makeTranslation(-a.pos.x, -a.pos.y - h, -a.pos.z);
  a.mesh.matrix.copy(M1.multiply(M2).multiply(M3));
  a.mesh.matrixWorldNeedsUpdate = true;
}
const odlep = a => {
  if (!a) return;
  a.post = null;
  a.mesh.matrix.identity();
  a.mesh.matrixWorldNeedsUpdate = true;
};
// on the phone of the one who has just got in
function nastup(g, q, e) {
  if (e.ovz && e.ovz === q.jizda) return;
  if (e.rag) g.ragOff(e);
  if (e.team.on) g.setLeash(e.team, false);
  e.down = 0;
  q.jizda = (e, dt) => {
    if (!S.b.includes(q) || !q.p.includes(refOf(e)) || e.x.ko) return vystup(g, e), false;
    e.pos.set(q.x, g.W.height(q.x, q.z), q.z);
    e.vx = q.vx;
    e.vz = q.vz;
    e.v = 6;
    e.air = 0;
    e.vy = 0;
    e.run = 0;
    e.yaw = q.yaw;
    e.imu = e.hoS = g.time + 0.3;
    e.team.leash.init = false;
    const m = e.in.m > 0.15 ? 1 : 0,
      x = m ? r2(e.in.x) : 0,
      z = m ? r2(e.in.z) : 0;
    q.sx = x;
    q.sz = z;
    if (!g.simHost() && every('bas', 0.12)) g.send({ k: ID + ':r', i: q.i, x, z });
    return true;
  };
  e.ovz = q.jizda;
  fx('boing', { x: q.x, z: q.z });
  g.shake(0.4, e);
  if (e === g.me && !S.zoom) {
    S.zoom = g.cam.zoom || 1;
    g.cam.zoom = S.zoom * 1.8;
  }
}
function vystup(g, e) {
  e.ovz = null;
  if (e === g.me && S.zoom) ((g.cam.zoom = S.zoom), (S.zoom = 0));
}
// ---------- host ----------
const posli = (g, q) => g.send({ k: ID + ':s', i: q.i, x: r2(q.x), y: r2(q.y), z: r2(q.z), vx: r2(q.vx), vz: r2(q.vz), p: q.p, o: q.o ? 1 : 0, t: q.t0, m: q.m });
function chyt(g, q, n) {
  if (n.rag) g.ragOff(n);
  q.p.push(refOf(n));
  bum('kutali', q, 1);
  if (!n.team) {
    n.baO = n.ov;
    n.ba = q;
    n.klid = null;
    n.on = null;
    delete n.x.na;
    n.sk = null;
    n.run = 0;
    n.ov = n => (n.ba ? ((n.v = 7), true) : ((n.ov = null), true));
  } else if (n.mine) nastup(g, q, n);
  posli(g, q);
}
const pustN = n => {
  if (!n.ba) return;
  n.ba = null;
  n.ov = n.baO;
  n.out = 0.5;
};
function hostBalik(g, q, dt, zed) {
  const R = q.R;
  for (const r of q.p) {
    const n = byRef(g, r);
    if (!n || n.team) continue;
    n.pos.set(q.x, g.W.height(q.x, q.z), q.z);
    n.out = Math.max(n.out || 0, 0.3);
  }
  // the dead and the lost make room
  if (q.p.some(r => { const n = byRef(g, r); return !n || (n.team ? n.x.ko : !zije(n)); })) ((q.p = q.p.filter(r => { const n = byRef(g, r); return n && (n.team ? !n.x.ko : zije(n)); })), posli(g, q));
  const nizko = q.y - R < g.W.height(q.x, q.z) + 1.2;
  if (nizko)
    for (const n of g.npcs) {
      if (!zije(n) || n.ba || n.vPesT > g.time) continue;
      const d = hyp(n.pos.x - q.x, n.pos.z - q.z),
        z = jeZed(n);
      if (d > R + (z ? 0.9 : 0.5) || (n.a?.air || 0) > R + 0.6) continue;
      if (z) {
        // too big to swallow. If he was just charging, it takes his breath away
        if (HAVET[n.o.k].boss && (n.run > 0 || n.sk) && g.time > (n.baT || 0)) {
          n.baT = g.time + 7;
          n.x.toc = 1;
          n.out = 2.6;
          n.run = 0;
          n.sk = null;
        }
        q.cil = n;
        return prask(g, q, { x: (q.x - n.pos.x) / (d || 1), z: (q.z - n.pos.z) / (d || 1) });
      }
      if (q.p.length < VEJDE) chyt(g, q, n);
      else if (g.time > (n.baT || 0)) {
        n.baT = g.time + 0.6;
        g.hony.ublizit(g, { i: n.i, d: RANA * 0.5 * q.d, vx: q.vx, vy: 7, vz: q.vz, t: q.t0, a: 0, w: 0, id: ID });
      }
    }
  if (nizko && !q.m)
    for (const e of g.ents) {
      if (!e.a || e.x.ko || e.team.hid || e.x.jed || e.x.nes || e.x.kk || q.p.includes(refOf(e)) || g.time < (e.baT || 0) || (refOf(e) === q.e && q.t < 1) || (e.air || 0) > R || S.b.some(b => b !== q && b.p.includes(refOf(e)))) continue;
      if (hyp(e.pos.x - q.x, e.pos.z - q.z) < R + 0.4) chyt(g, q, e);
    }
  if (q.o) {
    if ((q.ot = (q.ot || 0) - dt) < 0) {
      q.ot = 0.5;
      for (const r of q.p.slice()) if (typeof r !== 'string') g.hony.ublizit(g, { i: r, d: OHEN * 0.5 * q.d, vx: 0, vy: 1, vz: 0, t: q.t0, a: 0, w: 0, id: ID });
    }
  }
  const v = hyp(q.vx, q.vz);
  q.st = v < 1.4 ? (q.st || 0) + dt : 0;
  if (zed || q.st > 0.5 || q.t > ZIVOT + (jezdci(q).length ? 3 : 0) - (q.m ? 2.5 : 0)) return prask(g, q, zed);
  if ((q.ps = (q.ps || 0) - dt) < 0) ((q.ps = 0.14), posli(g, q));
}
function prask(g, q, zed) {
  const v = hyp(q.vx, q.vz) || 1,
    // away from the wall, or on in the direction it rolled
    nx = zed ? zed.x : q.vx / v,
    nz = zed ? zed.z : q.vz / v,
    k = q.o ? 1.6 : 1,
    p = q.p.slice(),
    N = p.filter(r => typeof r !== 'string').length,
    D = RANA * (q.m ? 0.5 : 1) + ZA_KUS * N,
    m = { k: ID + ':b', i: q.i, x: r2(q.x), z: r2(q.z), nx: r2(nx), nz: r2(nz), p, o: q.o ? 1 : 0 };
  q.p = [];
  p.forEach((r, i) => {
    const n = byRef(g, r);
    if (!n || n.team || !zije(n)) return;
    pustN(n);
    const a = Math.atan2(nx, nz) + ((i + 0.5) / N - 0.5) * 2.6;
    n.pos.set(q.x + nx * 0.4, g.W.height(q.x, q.z), q.z + nz * 0.4);
    n.a && (odlep(n.a), n.a.pos.copy(n.pos));
    g.launch(n, Math.sin(a) * (6 + (i % 3) * 1.6), 7 + (i % 2) * 1.5, Math.cos(a) * (6 + (i % 3) * 1.6));
    // in the air, one after another, like popcorn
    g.zb.later(0.42 + i * 0.09, () => zije(n) && g.hony.ublizit(g, { i: n.i, d: r2(D * k * q.d), vx: r2(Math.sin(a) * 6), vy: 5, vz: r2(Math.cos(a) * 6), t: q.t0, a: 1, w: 0, id: ID }));
  });
  for (const n of g.npcs.slice()) {
    if (!zije(n) || p.includes(n.i)) continue;
    const x = n.pos.x - q.x,
      z = n.pos.z - q.z,
      d = hyp(x, z) || 1;
    if (n === q.cil || d < 3.6 * k) g.hony.ublizit(g, { i: n.i, d: r2(D * k * q.d * (n === q.cil ? 1 : 0.6)), vx: r2((x / d) * 9), vy: 6, vz: r2((z / d) * 9), t: q.t0, a: 0, w: 0, id: ID });
  }
  g.send(m);
  roztrhni(g, m);
  // star three: two small ones jump out of the big one
  if (q.s >= 3 && !q.m)
    for (const s of [-1, 1]) {
      const a = Math.atan2(nx, nz) + s * 0.75,
        o = { k: ID + ':n', i: q.i + (s > 0 ? 'a' : 'b'), x: r2(q.x + Math.sin(a) * 1.2), z: r2(q.z + Math.cos(a) * 1.2), vx: r2(Math.sin(a) * 9), vz: r2(Math.cos(a) * 9), t: q.t0, e: q.e, d: q.d, s: 0, m: 1 };
      g.send(o);
      novy(g, o);
    }
}
// ---------- every phone ----------
function novy(g, m) {
  if (najdi(m.i)) return najdi(m.i);
  const q = { i: m.i, x: m.x, z: m.z, vx: m.vx, vz: m.vz, vy: 0, y: 0, a: 0, yaw: Math.atan2(m.vx, m.vz), t: 0, t0: m.t, e: m.e, d: m.d || 1, s: m.s || 0, m: m.m || 0, p: [], sx: 0, sz: 0, ex: 0, ez: 0, me: new T.Mesh((S.geo ||= balikGeo()), flat()) };
  q.R = polomer(q) * 0.45; // it swells out of the barrel
  q.y = g.W.height(q.x, q.z) + q.R + (q.m ? 0.3 : 0.6);
  q.me.layers.enable(2);
  q.me.frustumCulled = false;
  g.scene.add(q.me);
  S.b.push(q);
  return q;
}
function pryc(g, q) {
  for (const r of q.vid || []) {
    const n = byRef(g, r);
    if (n && n.a) odlep(n.a);
  }
  if (g.simHost()) for (const r of q.p) { const n = byRef(g, r); n && !n.team && pustN(n); }
  q.me.removeFromParent();
  const i = S.b.indexOf(q);
  if (i >= 0) S.b.splice(i, 1);
}
function roztrhni(g, m) {
  const q = najdi(m.i),
    P = V3(m.x, g.W.height(m.x, m.z) + 0.9, m.z),
    maly = q && q.m;
  bum('senobum', P, maly ? 0.6 : 1.2);
  if (m.o) bum('vybuch', P, 1);
  g.parts.burst(P, maly ? 22 : 70, [0.62, 0.36, 0.05], { v: 8, up: 8, s: 0.15, d: 1.3, g: 5 });
  g.parts.burst(P, maly ? 8 : 24, [0.4, 0.2, 0.03], { v: 6, up: 6, s: 0.2, d: 1.2, g: 5 });
  if (m.o) g.parts.burst(P, 40, [1, 0.5, 0.1], { v: 9, up: 7, s: 0.22, glow: 2 });
  const d = hyp(g.me.pos.x - m.x, g.me.pos.z - m.z);
  if (d < 30) g.shake((maly ? 0.3 : 0.8) * (1 - d / 30), g.me);
  if (q) pryc(g, q);
  // the one who was inside flies too, that is the best of it
  for (const r of m.p) {
    const e = typeof r === 'string' && byRef(g, r);
    if (!e || !e.a) continue;
    odlep(e.a);
    e.baT = g.time + 3;
    if (!e.mine) continue;
    vystup(g, e);
    e.pos.set(m.x + m.nx * 0.5, g.W.height(m.x, m.z), m.z + m.nz * 0.5);
    g.W.collide(e.pos, 0.3);
    e.imu = e.hoS = g.time + 2.4;
    g.launch(e, m.nx * 7, 7.5, m.nz * 7);
  }
}
function zapal(g, m) {
  const q = najdi(m.i);
  if (!q || q.o) return;
  q.o = 1;
  bum('ohen', q, 1);
  g.parts.burst(pc.set(q.x, q.y, q.z), 30, [1, 0.5, 0.1], { v: 5, up: 5, s: 0.2, glow: 2 });
}
const hori = (g, q) => {
  const m = { k: ID + ':o', i: q.i };
  g.send(m);
  zapal(g, m);
};
SMRT.push((g, n) => pustN(n));

export default {
  id: ID,
  order: 62,
  init(g) {
    S = { b: [], zoom: 0 };
    g.balik = { S };
    const Z = g.zb;
    Z.WG[ID] = 1;
    Z.gun(ID, { i: '🌾', w: 'h_balik', range: 40, cd: 0.7, sp: 20, push: 3, up: 0.5, rec: 2, sh: 0.45, mag: 1, nab: 2.2 });
    g.defShot('h_balik', {
      life: 1,
      start(g, q) {
        if (!q.mine || !q.by) return;
        const e = q.by,
          l = hyp(q.vx, q.vz) || 1,
          s = q.vx / l,
          c = q.vz / l;
        // it never starts behind a wall
        let d = 2;
        while (d > 0.6 && !g.zb.volno(e.pos.x, e.pos.z, e.pos.x + s * d, e.pos.z + c * d)) d -= 0.4;
        const m = { k: ID + ':n', i: q.i, x: r2(e.pos.x + s * d), z: r2(e.pos.z + c * d), vx: r2(s * START), vz: r2(c * START), t: e.team.id, e: refOf(e), d: r2(silaZb(g, ID)), s: uroven(g, ID) };
        g.send(m);
        novy(g, m);
      },
      step: (g, q) => (g.dropShot(q, 1), true),
    });
  },
  leave(g) {
    while (S.b.length) pryc(g, S.b[0]);
    for (const e of g.ents) if (e.mine && e.ovz && S.zoom) vystup(g, e);
  },
  step(g, dt) {
    if (!S.hot) {
      S.hot = 1;
      // inside the bale there is no gun and no leash to be seen, and nobody shoots
      const dl = g.drawLeash,
        zf = g.zbFire;
      g.drawLeash = function (t, dt) {
        dl.call(this, t, dt);
        if (S.b.length && S.b.some(q => q.p.includes(t.id + ':o'))) {
          for (const id in t.zmesh || {}) t.zmesh[id].visible = false;
          t.mug.visible = false;
        }
      };
      g.zbFire = (t, ...a) => (S.b.length && S.b.some(q => q.p.includes(t.id + ':o')) ? false : zf(t, ...a));
    }
    if (!g.ui.game) return;
    const host = g.simHost();
    for (let i = S.b.length - 1; i >= 0; i--) {
      const q = S.b[i];
      if (!q) continue;
      const zed = kutalej(g, q, dt);
      if (host) {
        const j = jezdci(q)[0],
          e = j && byRef(g, j);
        if (!e) q.sx = q.sz = 0;
        hostBalik(g, q, dt, zed);
        if (!S.b.includes(q)) continue;
      } else {
        const k = Math.min(1, dt * 8);
        q.x += q.ex * k;
        q.z += q.ez * k;
        q.ex -= q.ex * k;
        q.ez -= q.ez * k;
        if (q.t > ZIVOT + 5) {
          pryc(g, q);
          continue;
        }
        for (const r of q.p) {
          const e = byRef(g, r);
          if (e && e.team && e.mine && !e.ovz && !e.x.ko) nastup(g, q, e);
        }
      }
      const R = q.R;
      q.me.position.set(q.x, q.y, q.z);
      q.me.quaternion.copy(otoc(q));
      q.me.scale.set(1.25 * (q.m ? 0.6 : 1) + 0.05 * q.p.length, R, R);
      if (hyp(q.vx, q.vz) > 4 && every('bap' + q.i, 0.07)) g.parts.add(q.x - q.vx * 0.06, q.y - R + 0.15, q.z - q.vz * 0.06, (Math.random() - 0.5) * 2, 1.6, (Math.random() - 0.5) * 2, { c: [0.62, 0.38, 0.06], s: 0.09, d: 0.7 });
      if (q.o) {
        for (let j = 0; j < 2; j++) {
          const a = Math.random() * 6.28;
          g.parts.add(q.x + Math.sin(a) * R * 0.8, q.y + (Math.random() - 0.2) * R, q.z + Math.cos(a) * R * 0.8, q.vx * 0.4, 2.5, q.vz * 0.4, { c: [1, 0.12 + Math.random() * 0.3, 0.02], s: 0.24, grow: 0.2, g: -3, d: 0.6, glow: 0.9 });
        }
        if (every('baoh' + q.i, 0.3)) bum('ohen', q, 0.7);
      } else {
        // fire of mine near it: a rocket or a burning breath
        for (const s of g.zb.shots) if (s.w === 'h_raketa' && s.mine && s.t > 0.05 && hyp(s.x - q.x, s.z - q.z) < R + 0.7 && Math.abs(s.y - q.y) < R + 0.8) {
            hori(g, q);
            g.dropShot(s);
            break;
          }
        const me = g.me;
        if (!q.o && me.x.pi === 'rum' && !(g.piti.S.kd > 0) && hyp(q.x - me.pos.x, q.z - me.pos.z) < 6.5 && Math.cos(Math.atan2(q.x - me.pos.x, q.z - me.pos.z) - g.cam.yaw) > 0.8) hori(g, q);
      }
      // who is inside
      q.p.forEach((r, j) => {
        const n = byRef(g, r);
        if (!n || !n.a) return;
        if (n.team) {
          const jt = jezdci(q).indexOf(r);
          n.a.post = a => nalep(q, jt, a, 1, n.kind === 'dog');
        } else {
          if (!host) n.v = 7;
          n.a.face.bulge = 1;
          n.a.face.jaw = 0.8;
          nalep(q, j, n.a);
        }
      });
      for (const r of q.vid || []) if (!q.p.includes(r)) (byRef(g, r)?.a && odlep(byRef(g, r).a));
      q.vid = q.p;
    }
  },
  sync(g, send) {
    if (g.simHost()) for (const q of S.b) posli(g, q);
  },
  msg: {
    n: (g, m) => novy(g, m),
    s(g, m) {
      if (g.simHost()) return;
      const q = najdi(m.i) || novy(g, m);
      q.ex = m.x + m.vx * 0.06 - q.x;
      q.ez = m.z + m.vz * 0.06 - q.z;
      if (hyp(q.ex, q.ez) > 5) ((q.x = m.x), (q.z = m.z), (q.ex = q.ez = 0));
      q.vx = m.vx;
      q.vz = m.vz;
      q.p = m.p;
      if (m.o && !q.o) zapal(g, m);
    },
    b: (g, m) => roztrhni(g, m),
    o: (g, m) => zapal(g, m),
    r(g, m) {
      const q = g.simHost() && najdi(m.i);
      if (q) ((q.sx = m.x), (q.sz = m.z));
    },
  },
};
