// VYHLÍDKA: six butchers. Everyone kills with what he is and dies of it. The hook is bosove/spolecne.js, the finishes
// (what happens to him when he is dead) are in KONEC at the end, hook smrt.
import { Quaternion } from 'three';
import { V3, damp, dampA, wrap, clamp, smooth } from '../actors.js';
import { toGeo, lin } from '../lp.js';
import { fx, sample, every } from '../audio.js';
import { bum, pridejZvuk } from '../hony/zvuk.js';
import { HAVET } from '../mod/hony.js';
import { faze, vypni, omraci, ztrat, udal, jdi, posun, krouzi, volny, vol, nej, chyt, pust, ref, kdo, natoc, naHlave, naTele, kost, kus, uriz } from './spolecne.js';
const hyp = Math.hypot,
  sin = Math.sin,
  cos = Math.cos,
  PI = Math.PI,
  r2 = v => Math.round(v * 100) / 100,
  rnd = (a, b) => a + Math.random() * (b - a),
  W1 = [[0, 1]],
  RUDA = [0.62, 0.02, 0.02],
  P = V3(),
  Q = V3();
const O = n => HAVET[n.o.k].o;
const pul = n => (n.x.hp ?? 1) < 0.5; // half of him is gone: the same joke, bigger
const pred = (n, f, r = 0) => [n.pos.x + sin(n.yaw) * f + cos(n.yaw) * r, n.pos.z + cos(n.yaw) * f - sin(n.yaw) * r];
const vys = n => (O(n).h + O(n).r) * (n.a?.big || 1);
const zem = (g, x, z) => g.W.height(x, z);

// ==================== blood. One door: whatever better comes (g.krev), it comes here ====================
export function krev(g, x, y, z, k = 1, vx = 0, vz = 0) {
  g.maso.masakr(g, V3(x, y - 0.3, z), vx, vz, k);
  if (k >= 1) g.krev.strik(V3(x, y, z), vx, vz, Math.min(1.2, k * 0.35));
}
const strik = (g, x, y, z, n = 4, v = 3, c = RUDA) => {
  for (let i = 0; i < n; i++) g.parts.add(x, y, z, rnd(-v, v), rnd(0.5, v * 1.3), rnd(-v, v), { c, s: rnd(0.05, 0.13), g: 9, d: 0.8 });
};
const louze = (g, x, z, r = 0.4) => g.decals.add(x, z, r, [0.36, 0.01, 0.01], 0.85, 22);
const cervena = (g, e) => {
  g.krev.zalij(e, 0.18);
  if (e === g.me) ((g.hony.S.red = 1), g.krev.sklo(0.5), g.shake(0.35, e));
};

// ==================== small things that live by themselves: run on every phone by mod/jatka.js ====================
export const VECI = [];
// f(dt, m, t) returns false when it is over
export const vec = (g, geo, f) => {
  const m = kus(g, geo),
    q = { m, f, t: 0 };
  VECI.push(q);
  return q;
};
const GEO = {};
const geom = (k, f) => (GEO[k] ||= toGeo(f, 17));
export const DELKA = () => Object.fromEntries(Object.entries(KONEC).map(([k, K]) => [k, K.T]));
export function veciStep(dt) {
  for (let i = VECI.length - 1; i >= 0; i--) {
    const q = VECI[i];
    q.t += dt;
    if (q.f(dt, q.m, q.t) === false) (q.m.removeFromParent(), VECI.splice(i, 1));
  }
}
export function veciPryc() {
  for (const q of VECI) q.m.removeFromParent();
  VECI.length = 0;
  BALY.length = 0;
}
const naZem = (g, m, x, z, y = 0) => m.position.set(x, zem(g, x, z) + y, z);

// ==================== he falls apart: under half he has no ear, open ribs, a hanging gut and he limps ====================
const RANA = {
  // unit size = radius of his body
  zebra: q => {
    q.ico([0, 0, 0], [0.16, 0.62, 0.72], lin(0x5a0606), W1, { wob: 0.12, s: 3 });
    q.ico([0.06, -0.05, 0.05], [0.14, 0.44, 0.52], lin(0xa81414), W1, { wob: 0.18, s: 5 });
    for (let i = 0; i < 4; i++) {
      const z = -0.45 + i * 0.3;
      q.tube([[0.05, 0.55, z], [0.24, 0.3, z + 0.03], [0.28, -0.05, z + 0.05], [0.12, -0.42, z]], [0.05, 0.055, 0.05, 0.03], lin(0xf3ead2), W1, { n: 5 });
    }
  },
  strevo: q => {
    const c = lin(0xd9697a);
    q.tube([[0, 0, 0], [0.12, -0.3, 0.1], [-0.1, -0.55, 0.02], [0.14, -0.8, -0.12], [-0.05, -1.05, 0.02], [0.08, -1.25, 0.08]], [0.12, 0.13, 0.11, 0.13, 0.12, 0.07], c, W1, { n: 6 });
    q.ico([0, 0.02, 0], [0.26, 0.12, 0.24], lin(0x7a0a0a), W1, { s: 2 });
  },
  pahyl: q => {
    q.ico([0, 0, 0], [0.05, 0.03, 0.045], lin(0x8a0c0c), W1, { s: 2 });
    q.ico([0, 0.02, 0], 0.014, lin(0xf3ead2), W1);
  },
};
const rany = {
  zebra: { geo: RANA.zebra, at: (m, g, n, a) => pul(n) && !n.mele && naTele(m, a, 'Root', O(n).r * 1.02, 0.05, -0.1, O(n).r * 1.05) },
  strevo: {
    geo: RANA.strevo,
    at(m, g, n, a) {
      if (!pul(n) || n.mele) return false;
      naTele(m, a, 'Root', O(n).r * 0.5, -O(n).r * 0.75, 0, O(n).r * 0.8);
      m.rotateX(sin(g.time * 5) * 0.25 + Math.min(0.8, n.v * 0.07));
      m.rotateZ(sin(g.time * 3.7) * 0.2);
    },
  },
  pahyl: { geo: RANA.pahyl, at: (m, g, n, a) => pul(n) && naHlave(m, a, 0.088, 0.125, -0.015) },
};
// every phone, on the finished skeleton
function kulhej(g, n, a) {
  const p = pul(n);
  if (p && n.v > 0.8) natoc(a, 0, 0, Math.max(0, sin(g.time * 9)) * 0.13, 0.2);
}
function krvaci(g, n) {
  if (!pul(n)) return;
  if (!n.kap) {
    // the moment it comes off
    n.kap = 1;
    g.krev.utrhni(n, 'EarL', [cos(n.yaw) * 4, 7, -sin(n.yaw) * 4]);
    g.krev.utrhni(n, 'BL', [cos(n.yaw) * 5, 5, -sin(n.yaw) * 5]);
    krev(g, n.pos.x, n.pos.y + vys(n), n.pos.z, 2.5, sin(n.yaw + 1.6) * 6, cos(n.yaw + 1.6) * 6);
  }
  if (every('krv' + n.i, 0.22)) {
    const [x, z] = pred(n, 0, O(n).r);
    strik(g, x, n.pos.y + O(n).h, z, 1, 0.8);
    if (n.v > 0.5 && every('krl' + n.i, 0.5)) louze(g, x, z, rnd(0.12, 0.3));
  }
}
// ==================== what a caught one looks like ====================
const ruka = e => {
  // whatever sticks out of the ground: a hand of his master, or of the man on all fours, a paw of a real dog
  const pes = !!e.def.breed,
    k = e.def.skin ?? 0xd9a083,
    r = e.def.top?.c ?? 0x8a5a32;
  return geom('ruka' + pes + k + r, q => {
    if (pes) {
      q.tube([[0, -0.3, 0], [0.02, 0.1, 0], [0, 0.42, 0.04]], [0.09, 0.075, 0.07], lin(0x9a6a3a), W1, { n: 6 });
      q.ico([0, 0.48, 0.06], [0.1, 0.09, 0.11], lin(0x9a6a3a), W1, { s: 2 });
      for (let i = -1; i < 2; i++) q.ico([i * 0.05, 0.54, 0.12], 0.035, lin(0x2a1a14), W1);
      return;
    }
    q.tube([[0, -0.3, 0], [0.01, 0.02, 0], [0, 0.22, 0.02]], [0.085, 0.08, 0.075], lin(r), W1, { n: 6 });
    q.tube([[0, 0.2, 0.02], [0, 0.42, 0.03]], [0.05, 0.04], lin(k), W1, { n: 6 });
    q.ico([0, 0.5, 0.03], [0.07, 0.08, 0.035], lin(k), W1, { s: 2 });
    for (let i = 0; i < 4; i++) q.tube([[-0.05 + i * 0.034, 0.55, 0.03], [-0.075 + i * 0.05, 0.68 - Math.abs(i - 1.5) * 0.02, 0.03]], [0.018, 0.014], lin(k), W1, { n: 4 });
    q.tube([[0.06, 0.48, 0.03], [0.13, 0.55, 0.04]], [0.02, 0.015], lin(k), W1, { n: 4 });
  });
};
const hlinaG = q => {
  for (let i = 0; i < 11; i++) {
    const a = i * 2.4,
      r = i ? 0.28 + (i % 3) * 0.12 : 0;
    q.ico([sin(a) * r, 0.06 + (i < 4 ? 0.12 : 0), cos(a) * r], [0.27, 0.17, 0.27], lin(i % 4 === 1 ? 0x6a1210 : i % 2 ? 0x5a3a20 : 0x47301a), W1, { wob: 0.14, s: i });
  }
};
const chce = e => e.mine && !e.x.ko && e.in.m > 0.15;
// moves the finished body aside, after everybody else has bent it: so that he lies in the middle of what he lies in
function vedle(e, x, z) {
  const a = e.a,
    q = e.nosi;
  q.sx = x;
  q.sz = z;
  if (a.jatP) return;
  a.jatP = 1;
  const p = a.post;
  a.post = b => {
    p && p(b);
    const s = e.nosi;
    if (s && (s.sx || s.sz)) for (let i = 0; i < b.rig.n; i++) ((b.rig.wp[i].x += s.sx), (b.rig.wp[i].z += s.sz));
  };
}
// flat on the ground like a pancake: drawn through the squeeze of the body
const placka = (e, k) => (e.a.sq = k);

// ==================== 1. BERAN BULLDOZER ====================
const radliceG = q => {
  const z = lin(0xf2b71c),
    c = lin(0x24242a),
    s = lin(0xb9bec4);
  for (let i = 0; i < 7; i++) {
    const x = -1.2 + i * 0.4,
      zz = 0.16 * Math.abs(i - 3) ** 1.5 * 0.35;
    q.box([x, 0.5, zz], [0.4, 0.9, 0.12], i % 2 ? c : z);
    q.box([x, 0.99, zz + 0.07], [0.4, 0.16, 0.12], z);
    q.box([x, 0.05, zz + 0.09], [0.4, 0.14, 0.12], s);
  }
  for (const k of [-1, 1]) q.tube([[k * 0.55, 0.45, -0.05], [k * 0.5, 0.5, -1.0]], 0.07, c, W1, { n: 6 });
};
const majakG = q => {
  q.box([0, 0.02, 0], [0.4, 0.08, 0.4], lin(0x24242a));
  q.tube([[0, 0.05, 0], [0, 0.3, 0]], [0.15, 0.13], lin(0xff7a10), W1, { n: 8 });
  q.ico([0, 0.31, 0], 0.13, lin(0xffb01f), W1, { m: [1, 0, 0] });
  q.tube([[0.3, -0.1, -0.35], [0.3, 0.55, -0.35], [0.3, 0.7, -0.5]], 0.075, lin(0x3a3a40), W1, { n: 7 });
};
const hromadaG = q => {
  for (let i = 0; i < 26; i++) {
    const a = i * 2.4,
      r = Math.sqrt(i / 26) * 1.15,
      h = (1 - r / 1.3) * 1.0;
    q.ico([sin(a) * r * 1.15, h * 0.7, cos(a) * r * 0.8], [0.34, 0.3 + h * 0.1, 0.34], lin([0x5a3a20, 0x47301a, 0x6b4526, 0x3a2616][i % 4]), W1, { wob: 0.16, s: i });
  }
  for (let i = 0; i < 6; i++) q.ico([sin(i * 1.7) * 0.8, 0.55 + (i % 2) * 0.25, cos(i * 1.7) * 0.5 + 0.15], [0.14, 0.05, 0.12], lin(0x4f8a2a), W1, { s: i });
  // somebody was here before you
  q.tube([[-0.5, 0.75, 0.35], [-0.72, 1.15, 0.5]], 0.05, lin(0xf3ead2), W1, { n: 5 });
  for (const k of [-0.05, 0.05]) q.ico([-0.73 + k, 1.18, 0.5], 0.07, lin(0xf3ead2), W1);
  q.ico([0.6, 0.72, 0.45], [0.15, 0.16, 0.15], lin(0xf3ead2), W1, { s: 2 });
  for (const k of [-0.05, 0.06]) q.ico([0.6 + k, 0.73, 0.59], 0.035, lin(0x1c1410), W1);
};
const berak = {
  klid: 4,
  // the engine is idling, he eats the lawn
  jinak(g, n, dt, c, d) {
    if (!(n.pas > g.time)) ((n.pas = g.time + rnd(2, 3)), (n.zere = !n.zere));
    if (n.zere) n.v = damp(n.v, 0, 5, dt);
    else krouzi(g, n, dt, c, 8, 2.6);
  },
  start(g, n) {
    faze(g, n, 'nap');
  },
  faze: {
    nap(g, n, dt, c, d, t) {
      n.v = 0;
      if (c) n.face(c.pos.x, c.pos.z, dt, 5);
      if (t > 1.15) ((n.hr = 0.2), (n.cap = 0), faze(g, n, 'tlac'));
    },
    tlac(g, n, dt, c, d, t) {
      if (c && !n.cap) n.yaw += clamp(wrap(Math.atan2(c.pos.x - n.pos.x, c.pos.z - n.pos.z) - n.yaw), -1.5 * dt, 1.5 * dt);
      n.v = damp(n.v, (pul(n) ? 10 : 8.2) * (1 - n.hr * 0.35), 3, dt);
      n.hr += dt * 0.2;
      const k = posun(g, n, dt, 0.7);
      n.x.hr = r2(n.hr);
      // whoever is in front is in the heap
      const [x, z] = pred(n, 1.9 + n.hr * 0.6);
      for (const e of g.ents)
        if (vol(g, e) && !(e.air > 1.2) && hyp(e.pos.x - x, e.pos.z - z) < 1.15 + n.hr * 0.5 && chyt(g, n, e, 'hromada', 5.4, { max: 8, bol: 1, vy: 5 })) ((n.cap = g.time), (n.hr += 0.12));
      if (n.hr >= 1) return faze(g, n, 'hrabe');
      if (k < 0.3 && t > 0.4) {
        // a wall: all of it comes back over him
        udal(g, n, 'sesyp');
        return omraci(g, n, 2.6);
      }
      if (n.cap && g.time > n.cap + (pul(n) ? 2.5 : 1.8)) return faze(g, n, 'prejed');
    },
    // over the heap and over you
    prejed(g, n, dt, c, d, t) {
      n.v = damp(n.v, 9, 6, dt);
      posun(g, n, dt, 0.7);
      if (t > 0.55) ((n.v = 0), vypni(g, n, 4.5));
    },
    // too much: four legs run on the spot
    hrabe(g, n, dt, c, d, t) {
      n.v = 0;
      if (t > 1) (udal(g, n, 'sesyp'), omraci(g, n, 3));
    },
  },
  // shot from the front it all stays in the heap and the heap grows
  rana(g, n, m) {
    if (n.x.fa !== 'tlac' || m.vx * sin(n.yaw) + m.vz * cos(n.yaw) > 0) return;
    n.hr += clamp((m.d / n.hpM) * 5, 0.012, 0.12);
    return 0.35;
  },
  vidi(g, n, dt, f, t) {
    krvaci(g, n);
    const a = n.a,
      [x, z] = pred(n, -0.3, 0.4);
    n.kd = (n.kd || 0) - dt;
    if (n.kd < 0) ((n.kd = f ? 0.07 : 0.4), g.parts.add(x, n.pos.y + vys(n) + 1, z, 0.2, 2.4, 0, { c: [0.13, 0.12, 0.12], s: f ? 0.24 : 0.12, grow: 0.5, g: -0.4, drag: 0.5, d: 1.1 }));
    a.spin = f === 'hrabe' ? 1 : 0;
    a.headD = f ? 0.7 : 0;
    if (!f && n.v < 0.4 && a.actn !== 'eat') a.do('eat', 1.2);
    if (f === 'nap' && every('pip' + n.i, 0.28)) bum('couva', n.pos, 1);
    if (f && every('mot' + n.i, 0.1)) bum('motor', n.pos, f === 'nap' ? 0.7 : 1);
    if (f === 'tlac' || f === 'prejed') {
      const [X, Z] = pred(n, 2.4, rnd(-1.2, 1.2));
      if (every('hlin' + n.i, 0.05)) g.parts.add(X, n.pos.y + rnd(0.3, 1.2), Z, sin(n.yaw) * 5 + rnd(-2, 2), rnd(2, 5), cos(n.yaw) * 5 + rnd(-2, 2), { c: [0.3, 0.19, 0.1], s: rnd(0.08, 0.2), g: 10, d: 0.8 });
      if (every('kolej' + n.i, 0.16)) for (const s of [-0.5, 0.5]) g.decals.add(...pred(n, -0.6, s), 0.34, [0.22, 0.14, 0.08], 0.8, 25);
      if (hyp(n.pos.x - g.me.pos.x, n.pos.z - g.me.pos.z) < 16) g.shake(0.1, g.me);
    }
    if (f === 'hrabe' && every('hrab' + n.i, 0.04)) g.parts.add(...pred3(n, -0.9, rnd(-0.6, 0.6)), -sin(n.yaw) * 7, rnd(2, 6), -cos(n.yaw) * 7, { c: [0.3, 0.19, 0.1], s: rnd(0.1, 0.25), g: 10, d: 0.9 });
  },
  poza(g, n, a) {
    kulhej(g, n, a);
  },
  rekv: {
    ...rany,
    radlice: {
      geo: radliceG,
      at(m, g, n, a, f, t) {
        const s = a.big || 1,
          [x, z] = pred(n, 1.75 * s);
        naZem(g, m, x, z, (f ? 0.05 : 0.42) + (f === 'nap' ? Math.max(0, 0.5 - t * 2) : 0));
        m.rotation.set(f ? 0 : -0.25, n.yaw, f === 'tlac' ? sin(g.time * 31) * 0.02 : 0, 'YXZ');
        m.scale.setScalar(s);
      },
    },
    majak: { geo: majakG, at: (m, g, n, a, f) => !n.k1 && (naTele(m, a, 'Root', 0, O(n).r * 1.12 + 0.5, 0, 1), f && m.rotateY(g.time * 14), true) },
    hromada: {
      geo: hromadaG,
      at(m, g, n, a, f, t) {
        if (f !== 'tlac' && f !== 'hrabe' && f !== 'prejed') return ((n.hrv = 0), false);
        n.hrv = damp(n.hrv || 0, 0.45 + (n.x.hr || 0.2) * 1.05, 6, a.dtl || 0.016);
        const [x, z] = f === 'prejed' ? [n.hx ?? n.pos.x, n.hz ?? n.pos.z] : pred(n, 2.5 + n.hrv * 0.35);
        ((n.hx = x), (n.hz = z));
        naZem(g, m, x, z, -0.08);
        m.rotation.set(0, n.yaw, 0);
        m.scale.set(n.hrv, n.hrv * (f === 'prejed' ? Math.max(0.12, 1 - t * 2.4) : 1 + sin(g.time * 23) * 0.03), n.hrv);
      },
    },
  },
  nes: {
    // up to the neck in the heap, then under him, then a pancake that peels itself off the ground
    hromada(g, e, q, dt, n) {
      const f = n?.fk;
      if (!q.fl && (f === 'tlac' || f === 'hrabe')) {
        const hr = n.hrv || 0.5,
          [x, z] = pred(n, 2.6 + hr * 0.5, sin(g.time * 3 + (e.kind === 'dog' ? 2 : 0)) * 0.45);
        e.pos.x = x;
        e.pos.z = z;
        e.air = 0;
        e.yaw = n.yaw + sin(g.time * 7) * 0.5;
        q.dy = (e.kind === 'dog' ? 0.35 : -0.75) + hr * 0.45 + sin(g.time * 13) * 0.07;
        q.rz = sin(g.time * 11) * 0.3;
        q.rx = sin(g.time * 9) * 0.2;
        e.a.face.bulge = e.a.face.jaw = 1;
        if (every('drt' + e.kind, 0.16)) strik(g, x, zem(g, x, z) + 0.8, z, 2, 2.5);
        return;
      }
      if (!q.fl) {
        q.fl = q.t;
        q.fx = e.pos.x;
        q.fz = e.pos.z;
        krev(g, q.fx, zem(g, q.fx, q.fz) + 0.5, q.fz, 3);
        louze(g, q.fx, q.fz, 1.5);
        bum('krup', e.pos, 1);
        cervena(g, e);
      }
      const t = q.t - q.fl;
      e.pos.x = q.fx;
      e.pos.z = q.fz;
      e.yaw = q.fy ??= e.yaw;
      e.air = 0;
      q.dy = 0.03;
      q.rx = PI / 2;
      q.rz = 0;
      q.h = 0;
      placka(e, 0.9 - 0.12 * Math.abs(sin(t * 16)) * (t > 0.8 ? 1 : 0));
      e.a.face.bulge = 1;
      if (t > 1.25 && e.mine) pust(g, e, { vy: 6, bol: 1 });
    },
  },
  pustil(g, e) {
    e.a.sq = 0;
    fx('boing', { x: e.pos.x, z: e.pos.z });
  },
  ud: {
    sesyp(g, n) {
      const [x, z] = pred(n, 1.2);
      bum('zem', n.pos, 1);
      for (let i = 0; i < 30; i++) g.parts.add(x + rnd(-1.4, 1.4), n.pos.y + rnd(0.5, 2.5), z + rnd(-1.4, 1.4), rnd(-3, 3), rnd(0, 4), rnd(-3, 3), { c: [0.3, 0.19, 0.1], s: rnd(0.14, 0.4), g: 11, d: 1.1 });
      g.shake(0.4, g.me);
    },
  },
};
const pred3 = (n, f, r) => {
  const [x, z] = pred(n, f, r);
  return [x, n.pos.y + 0.2, z];
};

// ==================== 2. DIVOČÁK POPCORN ====================
const zrnko = (q, x, y, z, s, i, krv) => {
  const b = lin(krv ? [0xf2d9c4, 0xd98a7a, 0xc23a2e][i % 3] : [0xfff6dc, 0xfff0c4, 0xffe9a8][i % 3]);
  for (let k = 0; k < 3; k++) q.ico([x + sin(k * 2.1 + i) * 0.085 * s, y + (k === 1 ? 0.07 : 0) * s, z + cos(k * 2.1 + i) * 0.085 * s], 0.1 * s, b, W1, { d: 0, wob: 0.12, s: i + k });
  q.ico([x, y - 0.06 * s, z], 0.045 * s, lin(krv ? 0x7a0a0a : 0xc9812a), W1, { d: 0 });
};
const polePG = q => {
  // a cone in the middle, scattered to the edge. Radius 1, scaled by the field
  for (let i = 0; i < 104; i++) {
    const a = i * 2.4,
      r = i < 54 ? Math.sqrt(i / 54) * 0.4 : 0.36 + ((i * 7) % 50) / 78,
      y = i < 54 ? Math.max(0.03, (0.4 - r) * 0.75) : 0.03;
    zrnko(q, sin(a) * r, y, cos(a) * r, 0.42, i, i % 6 === 0);
  }
};
const klasG = q => {
  q.tube([[-0.13, 0, 0], [-0.08, 0, 0], [0.05, 0, 0], [0.13, 0, 0]], [0.018, 0.034, 0.034, 0.014], lin(0xffd23e), W1, { n: 7 });
  for (let i = 0; i < 16; i++) q.ico([-0.09 + (i % 8) * 0.027, sin(i * 1.3) * 0.032, cos(i * 1.3) * 0.032], 0.013, lin(i % 3 ? 0xffe06a : 0xf2b71c), W1, { d: 0 });
  q.tube([[-0.2, 0.03, 0.02], [-0.12, 0, 0]], [0.012, 0.03], lin(0x6a9a2a), W1, { n: 5 });
};
const POLE = [];
function vysyp(g, x, z, R, krv) {
  const y = zem(g, x, z),
    p = { x, z, R, t: 0, je: 1 };
  POLE.push(p);
  vec(g, geom('pole', polePG), (dt, m, t) => {
    p.t = t;
    const k = Math.min(1, t / 0.22),
      h = t < 1.6 ? 1 : Math.max(0.25, 1 - (t - 1.6) * 0.8),
      ven = clamp((9 - t) / 1.2);
    m.position.set(x, y - 0.02, z);
    m.scale.set(R * k * ven, R * k * h * ven * (0.5 + Math.min(0.9, t * 3)), R * k * ven);
    if (t < 9) return;
    POLE.splice(POLE.indexOf(p), 1);
    return false;
  });
  bum('vybuch', V3(x, y, z), 0.8);
  bum('praska', V3(x, y, z), 1);
  for (let i = 0; i < 42; i++) g.parts.add(x, y + 1, z, rnd(-8, 8), rnd(4, 11), rnd(-8, 8), { c: i % 4 ? [1, 0.93, 0.7] : krv ? RUDA : [1, 0.8, 0.3], s: rnd(0.09, 0.2), g: 11, d: 1.3 });
}
const HORI = 1.5;
const divous = {
  klid: 4.2,
  // he looks for corn cobs and grinds them
  jinak(g, n, dt, c, d) {
    if (!(n.pas > g.time)) ((n.pas = g.time + 1.9), (n.zere = !n.zere));
    if (n.zere) n.v = damp(n.v, 0, 6, dt);
    else krouzi(g, n, dt, c, 5.5, 3.4);
  },
  start(g, n, c, d) {
    faze(g, n, d > 5 ? 'jde' : 'hori');
  },
  faze: {
    // he wants to go off close to you
    jde(g, n, dt, c, d, t) {
      if (c) jdi(g, n, c.pos.x, c.pos.z, 9, dt, 1.6);
      if (d < 3.4 || t > 2.6 || !c) faze(g, n, 'hori');
    },
    hori(g, n, dt, c, d, t) {
      // blown up like a ball he still waddles after you
      if (c) n.face(c.pos.x, c.pos.z, dt, 5);
      n.v = damp(n.v, d > 2.2 ? 3.4 : 0, 9, dt);
      posun(g, n, dt);
      if (t < 0.1) n.hD = 0;
      if (n.pukni) {
        // shot through the skin before he was done: it all goes off inside
        n.pukni = 0;
        udal(g, n, 'praskl');
        omraci(g, n, 3.2);
        return g.hony.ublizit(g, { i: n.i, d: n.hpM * 0.03, vx: 0, vy: 2, vz: 0, t: n.kdoT || g.team0.id, a: 0 });
      }
      if (t < HORI) return;
      const R = pul(n) ? 6.2 : 4.6;
      udal(g, n, 'puk', { x: r2(n.pos.x), z: r2(n.pos.z), R });
      for (const e of g.ents) {
        const l = hyp(e.pos.x - n.pos.x, e.pos.z - n.pos.z);
        if (l > R || !e.a) continue;
        chyt(g, n, e, 'popkorn', 3.1, { max: 6, bol: 1, X: r2(n.pos.x), Z: r2(n.pos.z), sam: 1, a: r2(Math.atan2(e.pos.x - n.pos.x, e.pos.z - n.pos.z)), vy: 3 });
      }
      vypni(g, n, 4.5);
    },
  },
  rana(g, n, m) {
    if (n.x.fa !== 'hori' || n.ft < 0.4) return;
    n.kdoT = m.t;
    if ((n.hD = (n.hD || 0) + m.d / n.hpM) > 0.035) n.pukni = 1;
    return 1.5;
  },
  vidi(g, n, dt, f, t) {
    krvaci(g, n);
    const a = n.a,
      u = a.mesh.material.uniforms.uFlash.value,
      k = f === 'hori' ? clamp(t / HORI) : 0;
    n.fat = damp(n.fat, k * k * 2.4 + (k > 0.3 ? Math.abs(sin(g.time * 26)) * 0.3 : 0), 14, dt);
    if (k) ((n.zar = 1), u.set(1, 0.25 - k * 0.2, 0.02, k * 0.75));
    else if (n.zar) ((n.zar = 0), u.set(1, 1, 1, 0));
    if (!f && n.v < 0.5) {
      if (a.actn !== 'eat') a.do('eat', 1.5);
      if (every('klas' + n.i, 0.3)) (fx('hryz', { x: n.pos.x, z: n.pos.z, vol: 0.5 }), strik(g, ...hub(n), 3, 2, [1, 0.8, 0.2]));
    }
    if (k) {
      a.face.bulge = k * 1.6;
      a.face.jaw = k > 0.75 ? 1 : 0;
      // the lid is jumping: the pops come faster and faster
      if ((n.puT = (n.puT || 0) - dt) < 0) {
        n.puT = 0.3 * (1 - k) + 0.045;
        bum('praska', n.pos, 0.5 + k * 0.5);
        strik(g, n.pos.x + rnd(-0.6, 0.6), n.pos.y + vys(n) + 0.3, n.pos.z + rnd(-0.6, 0.6), 1, 3, [1, 0.93, 0.7]);
      }
      if (every('ucho' + n.i, 0.05)) g.parts.add(n.pos.x + rnd(-0.4, 0.4), n.pos.y + vys(n) + 0.6, n.pos.z + rnd(-0.4, 0.4), rnd(-1, 1), 5, rnd(-1, 1), { c: [0.95, 0.95, 0.95], s: 0.16, grow: 0.7, g: -0.3, drag: 1.4, d: 0.8 });
    }
    n.a.air = f === 'hori' ? Math.abs(sin(t * 19)) * 0.16 * k : damp(n.a.air || 0, 0, 7, dt);
    // popcorn is food for whoever comes later
    for (const p of POLE) {
      if (p.t < 1.2 || !p.je) continue;
      for (const e of g.ents) {
        if (!e.mine || e.nosi || e.x.ko || hyp(e.pos.x - p.x, e.pos.z - p.z) > p.R * 0.8) continue;
        e.pos.x += e.vx * 0.35 * dt; // and it rolls under the feet
        e.pos.z += e.vz * 0.35 * dt;
        if ((e.zdr ?? 10) >= 10 || !every('mnam' + e.kind, 0.5)) continue;
        e.zdr = Math.min(10, e.zdr + 2);
        g.pop('🍿', e.a.headTop(V3()), '#fff');
        fx('hryz', { x: e.pos.x, z: e.pos.z });
      }
    }
  },
  poza(g, n, a) {
    kulhej(g, n, a);
  },
  rekv: {
    ...rany,
    klas: { geo: klasG, at: (m, g, n, a, f) => !(f === 'hori') && !n.x.toc && naHlave(m, a, 0, -0.035, 0.085 + 0.13 * O(n).sn) },
  },
  nes: {
    // up on the fountain, popped from below, down on the bottom
    popkorn(g, e, q, dt) {
      const t = q.t,
        r = t < 1.9 ? 0.5 + 0.35 * sin(t * 5) : 0.5 + (t - 1.9) * 4.2,
        a = q.a + (t < 1.9 ? t * 3.2 : 1.9 * 3.2);
      const x = q.X + sin(a) * r,
        z = q.Z + cos(a) * r,
        k = Math.min(1, t * 6);
      if (g.W.dist(x, z) > 0.6) ((e.pos.x += (x - e.pos.x) * k), (e.pos.z += (z - e.pos.z) * k));
      e.air = t < 0.4 ? sin((t / 0.4) * (PI / 2)) * 3.4 : t < 1.9 ? 2.3 + Math.abs(sin(t * 9)) * 0.8 : Math.max(0.05, 2.4 - (t - 1.9) * 2.6);
      e.yaw = t < 1.9 ? q.y0 + t * 9 : a;
      q.rx = t < 1.9 ? sin(t * 8) * 0.9 : -0.9;
      q.rz = t < 1.9 ? cos(t * 7) * 0.7 : 0;
      e.a.face.bulge = e.a.face.jaw = 1;
      if (t < 1.9 && every('fon' + e.kind, 0.05)) {
        g.parts.add(e.pos.x, e.pos.y + e.air, e.pos.z, rnd(-3, 3), rnd(3, 7), rnd(-3, 3), { c: Math.random() < 0.3 ? RUDA : [1, 0.93, 0.7], s: rnd(0.1, 0.18), g: 10, d: 0.9 });
        if (every('fonz', 0.12)) bum('praska', e.pos, 0.7);
      }
      if (!q.prv && t > 0.05) ((q.prv = 1), krev(g, e.pos.x, e.pos.y + 1, e.pos.z, 1.6), cervena(g, e));
    },
  },
  ud: {
    puk(g, n, m) {
      vysyp(g, m.x, m.z, m.R, 1);
      g.shake(0.6 * clamp(1 - hyp(g.me.pos.x - m.x, g.me.pos.z - m.z) / 24), g.me);
    },
    praskl(g, n) {
      bum('vybuch', n.pos, 0.7);
      bum('praska', n.pos, 1);
      krev(g, n.pos.x, n.pos.y + 1.3, n.pos.z, 3);
      for (let i = 0; i < 26; i++) g.parts.add(...hub(n), sin(n.yaw) * rnd(2, 9) + rnd(-2, 2), rnd(2, 7), cos(n.yaw) * rnd(2, 9) + rnd(-2, 2), { c: i % 2 ? [1, 0.93, 0.7] : RUDA, s: rnd(0.1, 0.2), g: 10, d: 1.1 });
      n.a?.do('shake', 1);
    },
  },
};
const hub = n => {
  if (!n.a) return [n.pos.x, n.pos.y + 1, n.pos.z];
  const p = n.a.mouth(Q),
    k = n.a.big || 1;
  return [n.pos.x + (p.x - n.pos.x) * k, n.pos.y + (p.y - n.pos.y) * k, n.pos.z + (p.z - n.pos.z) * k];
};

// ==================== 3. KOCOUR DOMÁCÍ ====================
const cepiceG = q => {
  const c = lin(0x5a5a62),
    d = lin(0x43434a);
  q.ico([0, 0.03, -0.01], [0.15, 0.055, 0.15], c, W1, { d: 1, wob: 0.03 });
  q.box([0, 0.005, 0.13], [0.2, 0.02, 0.11], d);
  q.ico([0, 0.085, -0.01], 0.018, d, W1);
};
const kliceG = q => {
  const z = lin(0xf2c21c);
  q.tube([[0, 0, 0], [0.09, -0.08, 0], [0, -0.16, 0], [-0.09, -0.08, 0], [0, 0, 0]], 0.016, lin(0xb9bec4), W1, { n: 5 });
  for (let i = -1; i < 2; i++) {
    q.tube([[i * 0.05, -0.15, 0], [i * 0.11, -0.38, 0.02]], 0.02, i ? z : lin(0xb9bec4), W1, { n: 5 });
    q.box([i * 0.11 + 0.03, -0.35, 0.02], [0.06, 0.03, 0.015], i ? z : lin(0xb9bec4));
  }
};
// a cat, therefore you are the mouse, therefore he brings you home: to the feet of your friend
const HRA = { bije: 1.5, bezi: 3, tlapa: 3.35, zuby: 5.6 };
const kocourak = {
  klid: 4,
  jinak(g, n, dt, c, d) {
    if (tecka(g, n)) return faze(g, n, 'tecka');
    if (!(n.pas > g.time)) ((n.pas = g.time + rnd(1.8, 2.8)), (n.zere = !n.zere));
    if (n.zere) n.v = damp(n.v, 0, 6, dt);
    else krouzi(g, n, dt, c, 8, 3);
  },
  start(g, n, c, d) {
    if (tecka(g, n)) return faze(g, n, 'tecka');
    if (c) faze(g, n, 'nap');
  },
  faze: {
    // the behind wiggles, everybody who has a cat knows what comes now
    nap(g, n, dt, c, d, t) {
      if (!c) return vypni(g, n, 1);
      if (d > 9.5) jdi(g, n, c.pos.x, c.pos.z, 7, dt);
      else ((n.v = 0), n.face(c.pos.x, c.pos.z, dt, 9));
      if (d > 9.5 && t > 0.1) n.ft = t < 3 ? Math.min(t, 0.2) : t;
      if (t > 3) return vypni(g, n, 1);
      if (t > 1.15) ((n.sx = n.pos.x), (n.sz = n.pos.z), (n.tx = c.pos.x + (c.vx || 0) * 0.3), (n.tz = c.pos.z + (c.vz || 0) * 0.3), faze(g, n, 'skok'));
    },
    skok(g, n, dt, c, d, t) {
      const k = Math.min(1, t / 0.5),
        l = hyp(n.tx - n.sx, n.tz - n.sz) || 1,
        m = Math.max(0, l - 1.3) / l;
      n.v = 0;
      const x = n.sx + (n.tx - n.sx) * k * m,
        z = n.sz + (n.tz - n.sz) * k * m;
      if (g.W.dist(x, z) > 0.8) ((n.pos.x = x), (n.pos.z = z));
      g.W.collide(n.pos, 0.5);
      if (k < 1) return;
      const e = nej(g, { x: n.pos.x + sin(n.yaw), z: n.pos.z + cos(n.yaw) }, 2.5, vol);
      if (e && chyt(g, n, e, 'mys', HRA.zuby + 0.3, { max: 11, bol: 1, vx: r2(sin(n.yaw) * 8), vy: 6, vz: r2(cos(n.yaw) * 8) })) ((n.ci = e), faze(g, n, 'hraje'));
      else vypni(g, n, 2.2);
    },
    hraje(g, n, dt, c, d, t) {
      n.v = 0;
      if (!c || (t > 0.4 && !c.nosi) || t > 6) return vypni(g, n, 4.5);
      if (t > HRA.tlapa + 0.8) {
        const k = g.ents.find(e => e !== c && e.team === c.team && e.a && !e.x.ko);
        if (k && hyp(k.pos.x - n.pos.x, k.pos.z - n.pos.z) > 3) return void jdi(g, n, k.pos.x, k.pos.z, 12, dt, 2.4);
        if (k) return pust(g, c, { vx: sin(n.yaw) * 2, vy: 2.5, vz: cos(n.yaw) * 2, bol: 1 }); // here you are
        return;
      }
      if (t < HRA.tlapa) n.face(c.pos.x, c.pos.z, dt, 7);
      // he lets you run and strolls behind
      if (t > HRA.bije + 0.5 && t < HRA.tlapa) {
        n.v = d > 2 ? 6.5 : 0;
        posun(g, n, dt);
      }
    },
    // the red dot. He knows it is stupid, he cannot help it
    tecka(g, n, dt, c, d, t) {
      const q = n.te;
      if (!q || g.time > q.T + 1.1 || t > 8) return vypni(g, n, 1.5);
      const l = hyp(q.x - n.pos.x, q.z - n.pos.z);
      n.go(q.x, q.z, l > 2.2 ? 11.5 : 5, dt, 0.6);
      if (posun(g, n, dt) < 0.3 && n.v > 5) return (udal(g, n, 'bouch'), omraci(g, n, 3)); // head first into a tree
      n.teD = (n.teD || 0) + (g.time < q.T + 0.5 ? dt : 0);
      if (n.teD > 2.4) ((n.teK = g.time + 11), (n.teD = 0), udal(g, n, 'bouch'), omraci(g, n, 3.2));
    },
    // a cucumber
    lek(g, n, dt, c, d, t) {
      const s = 5 * dt;
      if (g.W.dist(n.pos.x - sin(n.yaw) * s, n.pos.z - cos(n.yaw) * s) > 1) ((n.pos.x -= sin(n.yaw) * s), (n.pos.z -= cos(n.yaw) * s));
      n.v = 0;
      if (t > 0.95) (udal(g, n, 'bouch'), omraci(g, n, 2.8));
    },
  },
  konec(g, n) {
    n.teD = 0;
  },
  rana(g, n, m) {
    if (m.id === 'okurkovnice' && g.time > (n.okK || 0) && !n.x.toc && n.x.fa !== 'lek') ((n.okK = g.time + 12), faze(g, n, 'lek'));
  },
  vidi(g, n, dt, f, t) {
    krvaci(g, n);
    ukaz(g, n, dt);
    const a = n.a;
    a.air = f === 'skok' ? sin(Math.min(1, t / 0.5) * PI) * 2.6 : f === 'lek' ? sin(Math.min(1, t / 0.95) * PI) * 4.2 : damp(a.air || 0, 0, 12, dt);
    a.face.bulge = f === 'lek' ? 2 : f ? 1 : damp(a.face.bulge, 0, 4, dt);
    n.fat = damp(n.fat, f === 'lek' ? 1 : 0, 12, dt);
    if (f === 'nap' && every('vrr' + n.i, 0.12)) bum('vrc', n.pos, 0.8);
    if (!f && n.v < 0.4 && a.actn !== 'sit') a.do('sit', 1.6);
    if (f === 'hraje') {
      if (t < HRA.bije && a.actn !== 'beg') a.do('beg', HRA.bije);
      if (t > HRA.bije && t < HRA.bezi && a.actn !== 'sit' && n.v < 1) a.do('sit', 0.8);
      a.face.jaw = t > HRA.tlapa ? 0.7 : 0.15;
    }
    if (f === 'tecka') {
      a.face.bulge = 1.6;
      if (every('tapa' + n.i, 0.25)) (fx('svist', { x: n.pos.x, z: n.pos.z, vol: 0.4 }), a.do('dig', 0.3));
    }
    if (n.v > 1 && every('klice' + n.i, 0.35)) fx('cink', { x: n.pos.x, z: n.pos.z, vol: 0.25 });
  },
  zmena(g, n, f) {
    if (f === 'lek') bum('mrau', n.pos, 1.2);
    if (f === 'skok') bum('mrau', n.pos, 0.9);
  },
  poza(g, n, a, f, t) {
    kulhej(g, n, a);
    if (f === 'nap') natoc(a, 0.13, sin(t * 24) * 0.14 * Math.min(1, t * 3), sin(t * 24) * 0.05, 0.5);
    else if (f === 'skok') natoc(a, -0.7 + Math.min(1, t / 0.5) * 1.3, 0, 0, vys(n) * 0.6);
    else if (f === 'lek') natoc(a, sin(t * 6) * 0.5, t * 2, sin(t * 40) * 0.12, vys(n) * 0.6);
  },
  rekv: {
    ...rany,
    cepice: { geo: cepiceG, at: (m, g, n, a) => naHlave(m, a, 0, 0.13, 0.02) },
    klice: {
      geo: kliceG,
      at(m, g, n, a) {
        naTele(m, a, 'Chest', 0, -O(n).r * 0.55, O(n).r * 1.05, 1.5);
        m.rotateZ(sin(g.time * 8) * 0.12 * (1 + n.v * 0.3));
      },
    },
  },
  nes: {
    mys(g, e, q, dt, n) {
      if (!n || !n.a) return;
      const t = q.t,
        v = zem(g, n.pos.x, n.pos.z);
      e.a.face.bulge = 1;
      if (t < HRA.bije) {
        // paw to paw, every blow has claws
        const i = Math.floor(t / 0.5),
          k = (t % 0.5) / 0.5,
          s = i % 2 ? 1 : -1,
          [x, z] = pred(n, 1.9 + sin(k * PI) * 0.4, s * (1 - 2 * k) * 1.2);
        if (q.uder !== i) {
          q.uder = i;
          fx('facka', { x, z, vol: 1 });
          krev(g, e.pos.x, v + 1, e.pos.z, 1.1, cos(n.yaw) * s * -7, sin(n.yaw) * s * 7);
          cervena(g, e);
        }
        e.pos.x = x;
        e.pos.z = z;
        e.air = 0.25 + sin(k * PI) * 1.3;
        e.yaw = n.yaw + PI + k * 6.28 * s;
        q.rz = s * k * 6.28;
        q.rx = 0.5;
      } else if (t < HRA.bezi) {
        // run, little mouse
        q.rx = q.rz = 0;
        e.air = damp(e.air, 0, 9, dt);
        if (!e.mine) return;
        let a = Math.atan2(e.pos.x - n.pos.x, e.pos.z - n.pos.z);
        if (e.ctl !== 'bot' && e.in.m > 0.1) a = Math.atan2(e.in.x, e.in.z);
        const go = e.ctl === 'bot' || e.in.m > 0.1;
        if (!go) return;
        e.yaw = dampA(e.yaw, a, 12, dt);
        e.v = e.sp = 5.4;
        e.pos.x += sin(e.yaw) * 5.4 * dt;
        e.pos.z += cos(e.yaw) * 5.4 * dt;
        g.W.collide(e.pos, 0.3);
        if (every('mysk', 0.2)) louze(g, e.pos.x, e.pos.z, 0.16);
      } else if (t < HRA.tlapa) {
        // the paw comes down
        const [x, z] = pred(n, 1.7),
          k = Math.min(1, (t - HRA.bezi) * 9);
        if (!q.pl) ((q.pl = 1), bum('krup', e.pos, 1), g.shake(0.4, e), strik(g, e.pos.x, v + 0.5, e.pos.z, 10, 5));
        e.pos.x += (x - e.pos.x) * k;
        e.pos.z += (z - e.pos.z) * k;
        e.air = 0;
        placka(e, 0.7);
      } else {
        // in the teeth, shaken until something comes off
        const [x, y, z] = hub(n),
          w = sin(t * 23) * (t < HRA.tlapa + 0.8 ? 1 : 0.15);
        e.pos.x = x + cos(n.yaw) * w * 0.35;
        e.pos.z = z - sin(n.yaw) * w * 0.35;
        e.air = Math.max(0, y - v - (e.kind === 'dog' ? 0.4 : 1));
        e.yaw = n.yaw + PI / 2;
        q.rx = 0;
        q.rz = 1.2 + w * 0.6;
        e.a.sq = 0;
        n.a.headY = w * 0.7;
        if (!q.noha && t > HRA.tlapa + 0.7) ((q.noha = 1), ztrat(g, e, 'LThigh', 5), bum('krup', e.pos, 1));
        if (every('trha' + e.kind, 0.13)) (strik(g, x, y, z, 4, 5), louze(g, x + rnd(-1.5, 1.5), z + rnd(-1.5, 1.5), rnd(0.1, 0.35)));
        if (every('trhz' + e.kind, 0.35)) fx('hryz', { x, z, vol: 1 });
      }
    },
  },
  pustil(g, e, q, n) {
    e.a.sq = 0;
    if (n?.a) n.a.headY = 0;
    if (q.t > HRA.tlapa) krev(g, e.pos.x, e.pos.y + 1, e.pos.z, 1.4);
  },
  ud: {
    tecka(g, n, m) {
      n.te = { x: m.x, z: m.z, T: g.time };
    },
    bouch(g, n) {
      bum('zem', n.pos, 1);
      fx('boing', { x: n.pos.x, z: n.pos.z });
      const [x, y, z] = hub(n);
      strik(g, x, y, z, 14, 5);
    },
  },
};
// host: somebody is moving a dot in front of him
const tecka = (g, n) => n.te && g.time < n.te.T + 0.35 && g.time > (n.teK || 0) && !n.x.toc;
const teckaG = q => q.ico([0, 0, 0], [0.22, 0.05, 0.22], [1, 0.05, 0.03], W1, { d: 1 });
// every phone: near him my own cross is a red dot on the ground
function ukaz(g, n, dt) {
  const e = g.me;
  let q = n.tk;
  if (!q || !VECI.includes(q)) {
    q = n.tk = vec(g, geom('tecka', teckaG), () => !!n.a && !n.mrt && g.npcs.includes(n));
    q.v = 0;
  }
  q.m.visible = false;
  // dots of the others
  if (n.te && g.time < n.te.T + 0.25 && !n.te.moje) q.m.visible = true, naZem(g, q.m, n.te.x, n.te.z, 0.08);
  if (n.x.toc || n.klid || e.nosi || e.x.ko || hyp(e.pos.x - n.pos.x, e.pos.z - n.pos.z) > 28) return;
  const c = g.gfx.cam.position,
    d = g.gfx.cam.getWorldDirection(P);
  if (d.y > -0.02) return;
  let t = 0,
    x = 0,
    z = 0;
  for (t = 2; t < 42; t += 0.5) {
    x = c.x + d.x * t;
    z = c.z + d.z * t;
    if (c.y + d.y * t < zem(g, x, z)) break;
  }
  const l = hyp(x - n.pos.x, z - n.pos.z);
  if (t >= 42 || l > 17 || g.W.dist(x, z) < 0.6) return;
  const o = O(n);
  if (n.fk !== 'tecka' && (l < o.r + 0.5 || g.zb.oko(e, 0, 0, 45).n === n)) return ((q.po = 0), undefined); // the cross is on him: that is not a toy but a shot
  q.m.visible = true;
  naZem(g, q.m, x, z, 0.08);
  q.m.scale.setScalar(1 + sin(g.time * 21) * 0.12);
  q.v = damp(q.v, q.x === undefined ? 0 : hyp(x - q.x, z - q.z) / Math.max(dt, 0.001), 6, dt);
  q.x = x;
  q.z = z;
  // a hand that only aims is not a game yet
  q.po = q.v > 1.6 ? (q.po || 0) + dt : Math.max(0, (q.po || 0) - dt);
  if (q.po > 0.5 && q.v > 1.6 && g.time > (q.pos || 0)) {
    q.pos = g.time + 0.14;
    q.po = Math.min(q.po, 1);
    udal(g, n, 'tecka', { x: r2(x), z: r2(z) });
    n.te.moje = 1;
  }
}

// ==================== 4. HRABOŠ KOMBAJN ====================
const listaG = q => {
  const r = lin(0xc9261c),
    k = lin(0xb9bec4),
    c = lin(0x24242a);
  q.box([0, 0.95, -0.12], [2.7, 0.14, 0.2], r);
  q.box([0, 0.5, -0.2], [2.7, 0.8, 0.08], r);
  for (const s of [-1, 1]) q.box([s * 1.36, 0.5, 0.15], [0.1, 1.0, 0.95], r);
  q.box([0, 0.08, 0.2], [2.7, 0.08, 0.6], k);
  for (let i = 0; i < 13; i++) q.tube([[-1.26 + i * 0.21, 0.09, 0.45], [-1.26 + i * 0.21, 0.1, 0.85]], [0.055, 0.004], i % 4 === 1 ? lin(0x8a0c0c) : k, W1, { n: 4 });
  q.tube([[-0.4, 0.8, -0.2], [-0.2, 0.9, -0.8]], 0.07, c, W1, { n: 5 });
  q.tube([[0.4, 0.8, -0.2], [0.2, 0.9, -0.8]], 0.07, c, W1, { n: 5 });
};
const valecG = q => {
  const k = lin(0xd9dde2),
    c = lin(0x24242a);
  q.tube([[-1.28, 0, 0], [1.28, 0, 0]], 0.08, c, W1, { n: 7, ref: [0, 0, 1] });
  for (let i = 0; i < 6; i++) {
    const a = i * 1.047,
      y = sin(a) * 0.42,
      z = cos(a) * 0.42;
    q.box([0, y, z], [2.5, 0.07, 0.07], i % 2 ? k : lin(0xa81414));
    for (const x of [-1.2, 0, 1.2]) q.tube([[x, 0, 0], [x, y, z]], 0.03, k, W1, { n: 4, ref: [0, 0, 1] });
  }
};
const kominG = q => {
  q.tube([[0, -0.2, 0], [0, 0.6, 0], [0, 0.72, -0.12]], 0.09, lin(0x3a3a40), W1, { n: 7 });
  q.box([-0.5, 0.05, 0.1], [0.3, 0.3, 0.3], lin(0xc9261c));
};
const balikG = krv => q => {
  // lies along x: radius 0.62, 1.2 long
  const s = krv ? [0xb0281c, 0xc9782a, 0x8a1410, 0xd99a3a] : [0xd9b04a, 0xc99a34, 0xe6c86a, 0xb98a2a];
  q.tube([[-0.6, 0, 0], [-0.55, 0, 0], [0, 0, 0], [0.55, 0, 0], [0.6, 0, 0]], [0.5, 0.6, 0.64, 0.6, 0.5], lin(s[0]), W1, { n: 11, ref: [0, 0, 1], wob: 0.05 });
  for (const x of [-0.3, 0.3]) q.tube([[x - 0.03, 0, 0], [x + 0.03, 0, 0]], 0.655, lin(krv ? 0x5a0606 : 0x8a6a2a), W1, { n: 11, ref: [0, 0, 1] });
  for (let i = 0; i < 40; i++) {
    const a = i * 2.4,
      x = -0.5 + ((i * 7) % 20) / 20,
      r = 0.62;
    q.tube([[x, sin(a) * r, cos(a) * r], [x + 0.14, sin(a + 0.1) * (r + 0.13), cos(a + 0.1) * (r + 0.13)]], [0.025, 0.006], lin(s[i % 4]), W1, { n: 3 });
  }
  for (const k of [-1, 1]) q.ico([k * 0.58, 0, 0], [0.06, 0.45, 0.45], lin(s[1]), W1, { s: 2 });
  if (krv) for (let i = 0; i < 6; i++) q.ico([-0.4 + i * 0.16, sin(i * 2) * 0.6, cos(i * 2) * 0.6], [0.09, 0.07, 0.09], lin(i % 2 ? 0x6a0808 : 0xe8a090), W1, { s: i });
};
const BALY = []; // { id, x, z, vx, vz, r (rolling), hn: somebody has pushed it, T }
function novyBalik(g, id, x, z, vx, vz, krv) {
  if (BALY.length > 6) BALY[0].T = 99;
  const b = { id, x, z, vx, vz, r: 0, yaw: Math.atan2(vx, vz) || 0, T: 0, hn: 0 };
  BALY.push(b);
  vec(g, geom('balik' + !!krv, balikG(krv)), (dt, m) => {
    b.T += dt;
    const v = hyp(b.vx, b.vz);
    if (v > 0.1) {
      b.x += b.vx * dt;
      b.z += b.vz * dt;
      const p = P.set(b.x, 0, b.z);
      g.W.collide(p, 0.6);
      b.x = p.x;
      b.z = p.z;
      const k = Math.exp(-0.75 * dt);
      b.vx *= k;
      b.vz *= k;
      b.yaw = dampA(b.yaw, Math.atan2(b.vx, b.vz), 5, dt);
      b.r += (v / 0.62) * dt;
    }
    // shoulders against it: it rolls
    for (const e of g.ents) {
      if (!e.mine || !e.a || e.nosi || e.air > 1) continue;
      const dx = b.x - e.pos.x,
        dz = b.z - e.pos.z,
        d = hyp(dx, dz);
      if (d > 1 || !d) continue;
      e.pos.x -= (dx / d) * (1 - d);
      e.pos.z -= (dz / d) * (1 - d);
      const s = Math.max(4.5, (hyp(e.vx, e.vz) || 0) * 1.7);
      b.vx = (dx / d) * s;
      b.vz = (dz / d) * s;
      b.hn = 1;
      if (every('balik' + id, 0.2)) g.send({ k: 'jatka:strk', id, x: r2(b.x), z: r2(b.z), vx: r2(b.vx), vz: r2(b.vz) });
    }
    m.position.set(b.x, zem(g, b.x, b.z) + 0.6, b.z);
    m.rotation.set(b.r, b.yaw, 0, 'YXZ');
    m.scale.setScalar(clamp((45 - b.T) * 2));
    if (b.T < 45) return;
    const i = BALY.indexOf(b);
    if (i >= 0) BALY.splice(i, 1);
    return false;
  });
  return b;
}
export const strcBalik = (g, m) => {
  const b = BALY.find(b => b.id === m.id);
  if (b) Object.assign(b, { x: m.x, z: m.z, vx: m.vx, vz: m.vz, hn: 1 });
};
const MLYN = { v: 0.75, ven: 1.25 }; // seconds in the reel, seconds until he comes out behind
const hrabac = {
  klid: 4.4,
  jinak(g, n, dt, c, d) {
    if (!(n.pas > g.time)) ((n.pas = g.time + rnd(1.6, 2.4)), (n.zere = !n.zere));
    if (n.zere) n.v = damp(n.v, 0, 6, dt);
    else krouzi(g, n, dt, c, 9, 3);
  },
  start(g, n) {
    faze(g, n, 'nap');
  },
  faze: {
    nap(g, n, dt, c, d, t) {
      n.v = 0;
      if (c) n.face(c.pos.x, c.pos.z, dt, 5);
      if (t > 1.2) ((n.bal = 0.9), (n.smer = n.i % 2 ? 1 : -1), faze(g, n, 'jede'));
    },
    // round and round through the grass, always a little closer
    jede(g, n, dt, c, d, t) {
      if (c) {
        const a = Math.atan2(c.pos.x - n.pos.x, c.pos.z - n.pos.z);
        n.yaw += clamp(wrap(a - n.yaw + (d > 7 ? 0.45 * n.smer : 0)), -2.1 * dt, 2.1 * dt);
      }
      n.v = damp(n.v, pul(n) ? 11 : 9, 3, dt);
      if (posun(g, n, dt, 0.7) < 0.3) n.yaw += 2.5 * dt * n.smer;
      const [x, z] = pred(n, 1.9);
      // something too big in the throat
      const b = BALY.find(b => b.hn && b.T > 0.8 && b.T < 44 && hyp(b.x - x, b.z - z) < 1.35),
        k = g.ents.find(e => e.nosi && e.nosi.j === 'semlet' && e.nosi.t > MLYN.ven + 0.7 && hyp(e.pos.x - x, e.pos.z - z) < 1.35);
      if (b || k) {
        udal(g, n, 'zadusil', { id: b ? b.id : 0 });
        if (k) pust(g, k, { vx: sin(n.yaw) * 5, vy: 7, vz: cos(n.yaw) * 5 });
        return faze(g, n, 'dusi');
      }
      for (const e of g.ents)
        if (vol(g, e) && !(e.air > 1.4) && hyp(e.pos.x - x, e.pos.z - z) < 1.3) chyt(g, n, e, 'semlet', 5.2, { max: 7, tah: 1, bol: 1, vy: 6 });
      if ((n.bal -= dt) < 0) {
        n.bal = 1.5;
        const [X, Z] = pred(n, -2);
        udal(g, n, 'balik', { id: 'b' + n.i + (n.bN = (n.bN || 0) + 1), x: r2(X), z: r2(Z), vx: r2(cos(n.yaw) * 5 * n.smer * -1), vz: r2(sin(n.yaw) * 5 * n.smer) });
      }
      if (t > (pul(n) ? 6 : 4.4)) vypni(g, n);
    },
    dusi(g, n, dt, c, d, t) {
      n.v = 0;
      if (t > 1) (udal(g, n, 'vyplivl'), omraci(g, n, 3));
    },
  },
  vidi(g, n, dt, f, t) {
    krvaci(g, n);
    const a = n.a;
    n.ot = damp(n.ot || 0, f === 'jede' ? 17 : f === 'nap' ? t * 13 : 0, 5, dt); // revolutions
    n.val = (n.val || 0) + n.ot * dt;
    n.fat = damp(n.fat, f === 'dusi' ? 1.7 + sin(t * 30) * 0.3 : 0, 9, dt);
    a.face.bulge = f === 'dusi' ? 2 : 0;
    a.air = f === 'nap' ? Math.abs(sin(g.time * 31)) * 0.07 : 0;
    if (f === 'nap' || f === 'jede') {
      if (every('kom' + n.i, f === 'nap' ? 0.07 : 0.12)) {
        const [x, z] = pred(n, -0.5, 0.2);
        g.parts.add(x, n.pos.y + vys(n) + 1.1, z, rnd(-0.4, 0.4), 3, 0, { c: [0.12, 0.11, 0.11], s: 0.26, grow: 0.7, g: -0.4, drag: 0.5, d: 1.2 });
      }
      if (every('mok' + n.i, 0.09)) bum('motor', n.pos, 1);
    }
    if (f === 'jede') {
      const [x, z] = pred(n, 1.6, rnd(-1.3, 1.3));
      if (every('trav' + n.i, 0.04)) g.parts.add(x, n.pos.y + 0.6, z, rnd(-3, 3), rnd(3, 7), rnd(-3, 3), { c: Math.random() < 0.6 ? [0.35, 0.55, 0.15] : [0.85, 0.7, 0.3], s: rnd(0.05, 0.12), g: 9, d: 0.8 });
      // the stubble stays
      if (every('strn' + n.i, 0.12)) g.decals.add(...pred(n, 0.6), 1.25, [0.72, 0.6, 0.26], 0.75, 30);
    }
    if (!f && n.v < 0.4 && a.actn !== 'eat') a.do('eat', 1.2);
  },
  poza(g, n, a) {
    kulhej(g, n, a);
  },
  rekv: {
    ...rany,
    lista: {
      geo: listaG,
      at(m, g, n, a, f) {
        const s = a.big || 1,
          [x, z] = pred(n, 1.6 * s);
        naZem(g, m, x, z, f === 'jede' ? 0.02 : 0.18);
        m.rotation.set(0, n.yaw, f ? sin(g.time * 37) * 0.02 : 0, 'YXZ');
        m.scale.set(s, s * 0.72, s);
      },
    },
    valec: {
      geo: valecG,
      at(m, g, n, a, f) {
        const s = a.big || 1,
          [x, z] = pred(n, 1.95 * s);
        naZem(g, m, x, z, (f === 'jede' ? 0.42 : 0.58) * s);
        m.rotation.set(n.val || 0, n.yaw, 0, 'YXZ');
        m.scale.set(s, s * 0.8, s * 0.8);
      },
    },
    komin: { geo: kominG, at: (m, g, n, a) => !n.mele && naTele(m, a, 'Root', 0.2, O(n).r * 1.1, -0.3, 1) },
  },
  nes: {
    semlet(g, e, q, dt, n) {
      const t = q.t;
      if (t < MLYN.ven) {
        if (!n) return;
        if (t < MLYN.v) {
          // feet first into the reel, round and round
          const [x, z] = pred(n, 1.9 - t * 0.6);
          e.pos.x = x;
          e.pos.z = z;
          e.yaw = n.yaw + PI;
          e.air = 0.2;
          q.h = 0.7;
          q.rx = t * 26;
          q.dy = -t * 0.5;
          if (every('mele' + e.kind, 0.05)) for (let i = 0; i < 3; i++) g.parts.add(x, e.pos.y + 0.7, z, rnd(-6, 6), rnd(3, 9), rnd(-6, 6), { c: i ? RUDA : [0.9, 0.55, 0.5], s: rnd(0.07, 0.2), g: 10, d: 1 });
          if (every('melz', 0.12)) (fx('hryz', { x, z, vol: 1 }), cervena(g, e));
          if (!q.prv) ((q.prv = 1), krev(g, x, e.pos.y + 1, z, 3));
        } else {
          const [x, z] = pred(n, 0);
          e.pos.x = x;
          e.pos.z = z;
          q.dy = -6; // inside
          q.rx = 0;
        }
        return;
      }
      if (!q.vc) {
        // and out behind: a red bale with your legs
        const [x, z] = n ? pred(n, -2.2) : [e.pos.x, e.pos.z];
        e.pos.x = x;
        e.pos.z = z;
        q.dy = 0;
        q.v = n ? -5 : 0;
        q.y = n ? n.yaw : 0;
        q.r = 0;
        q.vzl = 0.4;
        bum('plivnul', e.pos, 1);
        louze(g, x, z, 0.8);
        q.vc = vec(g, geom('balikP', balikG(1)), (dt, m) => {
          if (e.nosi !== q || !e.a) return false;
          m.position.set(e.pos.x, zem(g, e.pos.x, e.pos.z) + 0.6 + (q.hop || 0), e.pos.z);
          m.rotation.set(q.r, q.y, 0, 'YXZ');
        });
      }
      // the stick rolls it: into a wall, into a friend, or back into his throat
      if (e.mine) {
        const go = chce(e) && e.ctl !== 'bot';
        if (go) {
          const w = wrap(Math.atan2(e.in.x, e.in.z) - q.y);
          if (Math.abs(w) > PI / 2) q.v = damp(q.v, -6.5, 2, dt), (q.y = dampA(q.y, Math.atan2(-e.in.x, -e.in.z), 4, dt));
          else (q.v = damp(q.v, 6.5, 2, dt)), (q.y = dampA(q.y, Math.atan2(e.in.x, e.in.z), 4, dt));
        } else q.v *= Math.exp(-0.9 * dt);
        e.pos.x += sin(q.y) * q.v * dt;
        e.pos.z += cos(q.y) * q.v * dt;
        g.W.collide(e.pos, 0.6);
      } else {
        // on the other phones it turns as far as it moved
        const dx = e.pos.x - (q.lx ?? e.pos.x),
          dz = e.pos.z - (q.lz ?? e.pos.z),
          l = hyp(dx, dz);
        if (l > 0.01) q.y = dampA(q.y, Math.atan2(dx, dz), 8, dt);
        q.v = l / Math.max(dt, 0.001);
      }
      q.lx = e.pos.x;
      q.lz = e.pos.z;
      q.r += (q.v / 0.62) * dt;
      q.hop = Math.max(0, sin(Math.min(1, (t - MLYN.ven) * 2.5) * PI)) * 0.7;
      e.yaw = q.y;
      e.air = 0.6 + q.hop;
      // the body lies in the axis, the head inside, the legs out
      if (e.kind === 'dog') {
        q.h = 0.45;
        q.dy = -0.45;
        q.ry = PI / 2;
        q.rz = q.r;
        q.rx = 0;
        vedle(e, -cos(q.y) * 0.5, sin(q.y) * 0.5);
      } else {
        q.h = 0;
        q.dy = 0.001;
        q.rz = PI / 2;
        q.rx = q.r;
        vedle(e, cos(q.y) * 1.35, -sin(q.y) * 1.35);
      }
      if (Math.abs(q.v) > 1 && every('bkap', 0.3)) louze(g, e.pos.x, e.pos.z, rnd(0.15, 0.35));
    },
  },
  pustil(g, e, q) {
    if (!q.vc) return;
    ztrat(g, e, 'RUpperArm', 5);
    krev(g, e.pos.x, e.pos.y + 0.8, e.pos.z, 2);
    for (let i = 0; i < 18; i++) g.parts.add(e.pos.x, e.pos.y + 0.7, e.pos.z, rnd(-5, 5), rnd(2, 6), rnd(-5, 5), { c: i % 2 ? [0.85, 0.65, 0.25] : RUDA, s: rnd(0.06, 0.16), g: 9, d: 1 });
  },
  ud: {
    balik: (g, n, m) => (novyBalik(g, m.id, m.x, m.z, m.vx, m.vz), bum('plivnul', m, 0.6)),
    zadusil(g, n, m) {
      const b = BALY.find(b => b.id === m.id);
      if (b) b.T = 99;
      bum('krup', n.pos, 1);
      const [x, z] = pred(n, 1.9);
      for (let i = 0; i < 16; i++) g.parts.add(x, n.pos.y + 0.8, z, rnd(-4, 4), rnd(2, 6), rnd(-4, 4), { c: [0.85, 0.7, 0.3], s: rnd(0.06, 0.16), g: 9, d: 0.9 });
    },
    vyplivl(g, n) {
      const [x, y, z] = hub(n);
      bum('chro', n.pos, 1);
      krev(g, x, y, z, 1.6, sin(n.yaw) * 9, cos(n.yaw) * 9);
      for (let i = 0; i < 22; i++) g.parts.add(x, y, z, sin(n.yaw) * rnd(3, 9) + rnd(-2, 2), rnd(2, 6), cos(n.yaw) * rnd(3, 9) + rnd(-2, 2), { c: i % 3 ? [0.85, 0.7, 0.3] : RUDA, s: rnd(0.08, 0.2), g: 9, d: 1 });
    },
  },
};

// ==================== 5. REX ZE STAVBY ====================
const helmaG = q => {
  const z = lin(0xffc21c);
  q.ico([0, 0.02, -0.02], [0.155, 0.12, 0.17], z, W1, { d: 1, cut: p => p[1] < -0.1 });
  q.box([0, 0.0, 0.14], [0.22, 0.022, 0.1], z);
  q.box([0, 0.13, -0.02], [0.04, 0.03, 0.24], lin(0xe5a010));
};
const klacekG = q => {
  const c = lin(0x7a5232);
  q.tube([[-0.55, 0, 0], [-0.2, 0.03, 0.02], [0.2, -0.02, 0], [0.6, 0.03, 0.02]], [0.045, 0.05, 0.05, 0.035], c, W1, { n: 6 });
  q.tube([[0.2, 0, 0], [0.34, 0.16, 0.05]], [0.03, 0.012], c, W1, { n: 5 });
};
const JAMA = { huba: 1.5, dovnitr: 2.1 };
const rex = {
  klid: 4,
  jinak(g, n, dt, c, d) {
    if (!(n.pas > g.time)) ((n.pas = g.time + rnd(1.8, 2.6)), (n.zere = !n.zere));
    if (n.zere) n.v = damp(n.v, 0, 6, dt);
    else krouzi(g, n, dt, c, 8, 4);
  },
  start(g, n, c) {
    if (c) faze(g, n, 'nap');
  },
  faze: {
    nap(g, n, dt, c, d, t) {
      n.v = 0;
      if (c) n.face(c.pos.x, c.pos.z, dt, 7);
      if (t > 1.05) faze(g, n, 'beh');
    },
    beh(g, n, dt, c, d, t) {
      if (!c || t > 2.4) return vypni(g, n, 2);
      n.yaw += clamp(wrap(Math.atan2(c.pos.x - n.pos.x, c.pos.z - n.pos.z) - n.yaw), -2.6 * dt, 2.6 * dt);
      n.v = damp(n.v, pul(n) ? 13.5 : 11.5, 5, dt);
      posun(g, n, dt);
      const [x, z] = pred(n, 1.5),
        e = nej(g, { x, z }, 1.5, (g, e) => vol(g, e) && !(e.air > 1.2));
      if (e && chyt(g, n, e, 'kost', pul(n) ? 7.4 : 6.2, { max: 8, tah: 1, bol: 1, vy: 7 })) ((n.ci = e), (n.nx = n.yaw + rnd(-0.6, 0.6)), faze(g, n, 'nese'));
    },
    // a bone has to be put away
    nese(g, n, dt, c, d, t) {
      const [x, z] = [n.pos.x + sin(n.nx) * 6, n.pos.z + cos(n.nx) * 6];
      if (jdi(g, n, x, z, 7, dt) < 0.4) n.nx += 2 * dt;
      if (t > 1.15) ((n.v = 0), faze(g, n, 'hrabe'));
    },
    hrabe(g, n, dt, c, d, t) {
      n.v = 0;
      if (t > 1.5) vypni(g, n, 4.5);
    },
    // somebody has thrown something. He is on duty, he is not allowed, he goes
    aport(g, n, dt, c, d, t) {
      const q = n.kla;
      if (!q || t > 7) return vypni(g, n, 1);
      if (!n.x.kl) {
        if (hyp(q.x - n.pos.x, q.z - n.pos.z) > 1.7) return void (jdi(g, n, q.x, q.z, 14, dt) < 0.25 && t > 2.5 && vypni(g, n, 1));
        n.x.kl = 1;
        n.v = 0;
        n.poc = t;
        return;
      }
      if (t < n.poc + 0.35) return;
      const e = nej(g, n.pos, 60);
      if (!e) return vypni(g, n, 1);
      if (hyp(e.pos.x - n.pos.x, e.pos.z - n.pos.z) > 3.4 && t < 6.6) return void jdi(g, n, e.pos.x, e.pos.z, 12, dt, 2);
      // good boy. He sits, he waits, he sees nothing else
      n.face(e.pos.x, e.pos.z, 1, 9);
      n.klT = g.time + 9;
      omraci(g, n, 3.3);
    },
  },
  konec(g, n) {
    n.kd = g.time + 3; // he keeps it in his mouth while he sits
  },
  vidi(g, n, dt, f, t) {
    krvaci(g, n);
    hlidejHod(g);
    const a = n.a;
    if (g.simHost() && n.x.kl && !f && !n.x.toc) delete n.x.kl;
    if (f === 'nap') {
      if (every('vrc' + n.i, 0.16)) bum('chro', n.pos, 0.8);
      if (every('sli' + n.i, 0.06)) g.parts.add(...hub(n), rnd(-1, 1), 0, rnd(-1, 1), { c: [0.85, 0.92, 0.95], s: 0.07, g: 9, d: 0.7 });
      a.face.jaw = 0.5 + 0.5 * sin(t * 30);
    }
    if (f === 'hrabe') {
      if (a.actn !== 'dig') a.do('dig', 1.5);
      if (every('hrb' + n.i, 0.04)) {
        const [x, z] = pred(n, 1.4);
        g.parts.add(x, n.pos.y + 0.2, z, -sin(n.yaw) * rnd(3, 7) + rnd(-2, 2), rnd(3, 7), -cos(n.yaw) * rnd(3, 7) + rnd(-2, 2), { c: Math.random() < 0.25 ? RUDA : [0.3, 0.19, 0.1], s: rnd(0.1, 0.24), g: 10, d: 0.9 });
      }
    }
    if (n.x.kl && n.x.toc) ((a.wag = n.wag = 3), a.actn !== 'sit' && a.do('sit', 1.2));
    else n.wag = f === 'aport' ? 2 : 0.4;
    if (!f && n.v < 0.4 && !n.x.toc && a.actn !== 'pee') a.do('pee', 1.6);
  },
  poza(g, n, a, f, t) {
    kulhej(g, n, a);
    if (f === 'nap') natoc(a, 0.16, 0, sin(t * 40) * 0.03, 0.4);
  },
  rekv: {
    ...rany,
    helma: { geo: helmaG, at: (m, g, n, a) => naHlave(m, a, 0, 0.09, 0.0) },
    klacek: { geo: klacekG, at: (m, g, n, a) => !!n.x.kl && naHlave(m, a, 0, -0.03, 0.08 + 0.11 * O(n).sn, 0.35) },
  },
  nes: {
    kost(g, e, q, dt, n) {
      const t = q.t;
      e.a.face.bulge = 1;
      if (t < JAMA.huba && n?.a) {
        const [x, y, z] = hub(n),
          v = zem(g, x, z),
          w = sin(t * 20) * Math.max(0, 1 - t * 0.6);
        e.pos.x = x + sin(n.yaw) * 0.2;
        e.pos.z = z + cos(n.yaw) * 0.2;
        e.air = Math.max(0, y - v - (e.kind === 'dog' ? 0.35 : 0.95));
        e.yaw = n.yaw;
        q.rz = PI / 2 + w * 0.5;
        q.ry = w * 0.5;
        if (every('kost' + e.kind, 0.14)) (strik(g, x, y, z, 3, 4), louze(g, x, z, rnd(0.12, 0.3)));
        if (!q.prv) ((q.prv = 1), krev(g, x, y, z, 2), cervena(g, e), ztrat(g, e, 'LThigh', 7), bum('krup', e.pos, 1));
        return;
      }
      if (q.gx === undefined) {
        q.gx = e.pos.x;
        q.gz = e.pos.z;
        // the grave with whatever sticks out of it
        q.vc = vec(g, geom('hlina', hlinaG), (dt, m, u) => {
          if (e.nosi !== q || !e.a) return false;
          const k = clamp(u / 0.6);
          naZem(g, m, e.pos.x, e.pos.z, -0.12);
          m.scale.set(1.5 * k, 1.5 * k * (1 + q.tr * 0.25), 1.5 * k);
        });
        q.ru = vec(g, ruka(e), (dt, m) => {
          if (e.nosi !== q || !e.a) return false;
          const k = clamp((q.t - JAMA.dovnitr) * 3);
          naZem(g, m, e.pos.x, e.pos.z, 0.05 + k * 0.32);
          m.rotation.set(sin(g.time * 6) * 0.15, q.t, sin(g.time * (7 + q.tr * 16)) * (0.3 + q.tr * 0.35), 'YXZ');
          m.scale.setScalar(1.35 * Math.max(0.01, k));
        });
      }
      if (e.mine) ((e.pos.x = q.gx), (e.pos.z = q.gz));
      const k = clamp((t - JAMA.huba) / (JAMA.dovnitr - JAMA.huba));
      e.air = 0;
      q.ry = 0;
      q.rz = (PI / 2) * (1 - k);
      q.dy = -k * (e.kind === 'dog' ? 1.6 : 2.3);
      if (q.tr > 0.8 && every('zem' + e.kind, 0.08)) strik(g, q.gx, zem(g, q.gx, q.gz) + 0.3, q.gz, 5, 3, [0.3, 0.19, 0.1]);
    },
  },
  pustil(g, e, q) {
    if (!q.vc) return;
    bum('zem', e.pos, 0.8);
    fx('plop', { x: e.pos.x, z: e.pos.z, vol: 1 });
    strik(g, e.pos.x, e.pos.y + 0.4, e.pos.z, 22, 6, [0.3, 0.19, 0.1]);
  },
  ud: {
    klacek(g, n, m) {
      if (!g.simHost() || n.mrt || n.x.toc || n.klid || n.x.fa === 'aport' || g.time < (n.klT || 0)) return;
      n.klT = g.time + 12;
      n.kla = { x: m.x, z: m.z };
      for (const e of g.ents) if (e.nosi && e.nosi.i === n.i && e.nosi.t < JAMA.huba) pust(g, e, { vy: 4 });
      delete n.x.kl;
      faze(g, n, 'aport');
    },
  },
  zmena(g, n, f) {
    if (f === 'aport') fx('haf', { x: n.pos.x, z: n.pos.z });
  },
};
// whatever of ours falls on the ground near him was thrown for him
let hlidam = null;
function hlidejHod(g) {
  if (hlidam === g) return;
  hlidam = g;
  const p = g.dropShot;
  g.dropShot = function (q, quiet) {
    if (q.mine && q.t > 0.12)
      for (const n of g.npcs) {
        if (n.type !== 'havet' || n.o.k !== 'rex' || n.mrt || !n.a) continue;
        const d = hyp(q.x - n.pos.x, q.z - n.pos.z);
        if (d > 3.2 && d < 24 && q.y < zem(g, q.x, q.z) + 0.7 && g.W.dist(q.x, q.z) > 1 && every('hodil', 0.5)) udal(g, n, 'klacek', { x: r2(q.x), z: r2(q.z) });
      }
    return p.call(this, q, quiet);
  };
}

// ==================== 6. MEDVĚD GRILMISTR ====================
const kucharG = q => {
  const w = lin(0xf6f3ea);
  q.tube([[0, 0, 0], [0, 0.1, 0]], [0.115, 0.12], w, W1, { n: 10 });
  for (let i = 0; i < 6; i++) q.ico([sin(i * 1.05) * 0.08, 0.16 + (i % 2) * 0.02, cos(i * 1.05) * 0.08], 0.085, w, W1, { s: i });
  q.ico([0, 0.2, 0], 0.1, w, W1);
  q.ico([0.1, 0.12, 0.08], [0.03, 0.05, 0.03], lin(0xa81414), W1);
};
const zasteraG = q => {
  const w = lin(0xf0ece0);
  q.box([0, 0, 0], [0.95, 1.05, 0.07], w, W1, { taper: [0.7, 1] });
  for (const [x, y, s] of [[-0.2, -0.15, 0.16], [0.22, 0.1, 0.12], [0.05, -0.36, 0.2], [-0.28, 0.25, 0.09]]) q.ico([x, y, 0.04], [s, s * 1.3, 0.02], lin(0xa81414), W1, { s: 3 });
};
const klesteG = q => {
  const k = lin(0xc4c9ce);
  q.tube([[0, 0, 0], [0.1, 0.02, 0.6], [0.06, 0, 1.25], [0.0, 0, 1.6]], [0.05, 0.055, 0.05, 0.07], k, W1, { n: 6 });
  for (let i = 0; i < 3; i++) q.ico([0.0, 0, 1.45 + i * 0.08], [0.05, 0.12, 0.03], k, W1);
};
const mrizkaG = q => {
  for (let i = 0; i < 4; i++) q.box([0, 0.24 - i * 0.16, 0], [0.42, 0.045, 0.02], lin(0x140a06));
};
const gril = g => g.gril?.kde?.() || null;
const GR = { a: 0.4, flip: 1.4, sul: 2.3, chut: 2.75, konec: 3.6 };
const medved = {
  klid: 4,
  // his place is at the fire, he turns the sausages
  jinak(g, n, dt, c, d) {
    const q = gril(g);
    // hungry only now and then (mod/nesrat.js), never in the middle of a guest
    n.jedl ??= g.time + 25;
    if (n.kl < 1.2 && g.time > n.jedl) ((n.grT = 0), (n.smiJ = g.time + 9), (n.jedl = g.time + 45));
    if (!q || d < 5) return krouzi(g, n, dt, c, 7, 3);
    if (hyp(q.x - n.pos.x, q.z - n.pos.z) > 3.2) return void jdi(g, n, q.x + sin(q.yaw) * 2.4, q.z + cos(q.yaw) * 2.4, 4, dt);
    n.v = damp(n.v, 0, 6, dt);
    n.face(q.x, q.z, dt, 5);
  },
  start(g, n, c) {
    const q = gril(g);
    if (q && !q.hori) return faze(g, n, 'podpal');
    if (c) faze(g, n, 'nap');
  },
  faze: {
    podpal(g, n, dt, c, d, t) {
      const q = gril(g);
      n.grT = g.time + 1.5;
      if (!q || q.hori || t > 7) return vypni(g, n, 1.5);
      if (hyp(q.x - n.pos.x, q.z - n.pos.z) > 2.9) return void ((n.fo = 0), jdi(g, n, q.x + sin(q.yaw) * 2.3, q.z + cos(q.yaw) * 2.3, 6.5, dt));
      n.v = 0;
      n.face(q.x, q.z, dt, 9);
      if ((n.fo = (n.fo || 0) + dt) > 1.6) (g.gril.zapal(), vypni(g, n, 2.5));
    },
    nap(g, n, dt, c, d, t) {
      n.grT = g.time + 1.5;
      if (!c) return vypni(g, n, 1);
      n.face(c.pos.x, c.pos.z, dt, 6);
      n.v = 0;
      if (d > 5.5 && t < 3) {
        jdi(g, n, c.pos.x, c.pos.z, 8, dt);
        n.ft = Math.min(n.ft, 0.15);
        n.jd = (n.jd || 0) + dt;
        if (n.jd > 3.5) ((n.jd = 0), vypni(g, n, 1.5));
        return;
      }
      if (t > 1.15) ((n.jd = 0), faze(g, n, 'chnap'));
    },
    chnap(g, n, dt, c, d, t) {
      n.grT = g.time + 1.5;
      if (c && t < 0.2) n.face(c.pos.x, c.pos.z, dt, 9);
      n.v = 12;
      posun(g, n, dt);
      const [x, z] = pred(n, 2),
        e = nej(g, { x, z }, 1.5, vol);
      if (e && chyt(g, n, e, 'steak', 10, { max: 10, tah: 1, vy: 6 })) return ((n.ci = e), faze(g, n, 'nese'));
      if (t > 0.5) ((n.v = 0), vypni(g, n, 2.4));
    },
    nese(g, n, dt, c, d, t) {
      const q = gril(g);
      n.grT = g.time + 1.5;
      if (!c || !c.nosi) return vypni(g, n, 3);
      const x = q ? q.x + sin(q.yaw) * 2.4 : n.pos.x,
        z = q ? q.z + cos(q.yaw) * 2.4 : n.pos.z;
      if (q && hyp(x - n.pos.x, z - n.pos.z) > 0.9 && t < 3.6) return void jdi(g, n, x, z, 10.5, dt);
      n.v = 0;
      // no fire, or too far: he slams you on the ground instead
      if (!q || t >= 3.6) return (pust(g, c, { vx: sin(n.yaw) * 7, vy: 5, vz: cos(n.yaw) * 7, bol: 1 }), vypni(g, n, 3.5));
      faze(g, n, 'gril');
    },
    gril(g, n, dt, c, d, t) {
      const q = gril(g);
      n.grT = g.time + 1.5;
      n.v = 0;
      if (!q || !c) return vypni(g, n, 3);
      n.face(q.x, q.z, dt, 9);
      if (!q.hori) {
        // the fire is out: he stares at it, a cook without a kitchen
        if (!n.stu) ((n.stu = 1), udal(g, n, 'studeny'));
        if ((n.stT = (n.stT || 0) + dt) > 0.9) ((n.stu = n.stT = 0), omraci(g, n, 3));
        return;
      }
      if (n.pal) ((n.pal = 0), udal(g, n, 'jazyk'), omraci(g, n, 3.2));
      else if (!c.nosi || t > GR.konec) {
        if (c.nosi) pust(g, c, { vx: r2(sin(q.yaw + rnd(-0.5, 0.5)) * -5), vy: 8, vz: r2(cos(q.yaw) * -5), bol: 1 });
        vypni(g, n, 5);
      }
    },
  },
  konec(g, n) {
    n.pal = n.stu = n.stT = 0;
  },
  // hit while he tastes: face on the grate
  rana(g, n) {
    if (n.x.fa === 'gril' && n.ft > GR.chut && n.ft < GR.konec) n.pal = 1;
  },
  vidi(g, n, dt, f, t) {
    krvaci(g, n);
    const a = n.a;
    if (g.simHost() && !(g.time < n.smiJ)) n.grT = Math.max(n.grT || 0, g.time + 0.5); // also when he only comes to himself
    if (f === 'nap' && t > 0.15 && every('cvak' + n.i, 0.36)) bum('kleste', n.pos, 1.2);
    a.face.jaw = f === 'gril' && t > GR.chut ? 0.9 : f === 'nap' ? 0.4 : 0;
    if (f === 'podpal' && n.v < 0.3 && every('fuka' + n.i, 0.05)) {
      const q = gril(g);
      if (q) g.parts.add(...hub(n), (q.x - n.pos.x) * 1.6, 0, (q.z - n.pos.z) * 1.6, { c: [0.9, 0.9, 0.92], s: 0.12, grow: 0.5, g: 0, drag: 0.5, d: 0.6 });
    }
    if (f === 'gril') {
      if (t > GR.chut && !n.rek) ((n.rek = 1), n.say('Ještě chvilku.', { force: 1 }));
      if (t > GR.sul && t < GR.chut && every('sul' + n.i, 0.03)) {
        const q = gril(g);
        if (q) g.parts.add(q.x + rnd(-0.7, 0.7), q.y + 1.8, q.z + rnd(-0.4, 0.4), 0, 0, 0, { c: [1, 1, 1], s: 0.05, g: 9, d: 0.8 });
      }
    } else n.rek = 0;
  },
  poza(g, n, a, f, t) {
    kulhej(g, n, a);
    // on his hind legs when he shows what he has in his paw
    const k = f === 'nap' ? smooth(0.1, 0.45, t) : f === 'chnap' ? 1 - t * 2 : f === 'nese' || (f === 'gril' && t < GR.a) ? 0.35 : 0;
    n.vz2 = damp(n.vz2 || 0, k, 12, a.dtl || 0.016);
    if (n.vz2 > 0.02) natoc(a, -0.85 * n.vz2, 0, 0, 0.5, 0, 0, -0.3 * n.vz2);
    if (f === 'gril' && t > GR.chut) natoc(a, 0.3 * smooth(GR.chut, GR.chut + 0.3, t), 0, 0, 0.3);
  },
  rekv: {
    ...rany,
    kuchar: { geo: kucharG, at: (m, g, n, a) => naHlave(m, a, 0, 0.12, -0.01) },
    zastera: { geo: zasteraG, at: (m, g, n, a) => (naTele(m, a, 'Chest', 0, -0.45, 1.42, 1.3), m.rotateX(0.3)) },
    kl1: { geo: klesteG, at: (m, g, n, a, f, t) => tongs(m, g, n, a, f, t, 1) },
    kl2: { geo: klesteG, at: (m, g, n, a, f, t) => tongs(m, g, n, a, f, t, -1) },
  },
  nes: {
    steak(g, e, q, dt, n) {
      if (!n) return;
      const G = gril(g),
        f = n.fk,
        t = n.ft || 0;
      e.a.face.bulge = e.a.face.jaw = 1;
      if (f !== 'gril' || !G) {
        // by the leg, head down
        const [x, z] = pred(n, 2.5);
        e.pos.x += (x - e.pos.x) * Math.min(1, q.t * 5);
        e.pos.z += (z - e.pos.z) * Math.min(1, q.t * 5);
        e.air = 0.85;
        e.yaw = n.yaw + PI + sin(q.t * 6) * 0.6;
        q.h = 0.9;
        q.rx = PI + sin(q.t * 9) * 0.3;
        if (!q.prv) ((q.prv = 1), strik(g, x, n.pos.y + 1.4, z, 12, 4), cervena(g, e), bum('krup', e.pos, 0.8));
        q.lx = undefined;
        return;
      }
      if (q.lx === undefined) ((q.lx = e.pos.x), (q.lz = e.pos.z));
      const k = smooth(0, GR.a, t),
        h = t > GR.flip && t < GR.flip + 0.45 ? (t - GR.flip) / 0.45 : 0,
        v = G.y - zem(g, G.x, G.z) + 0.14,
        px = e.kind === 'dog' ? 0.35 : 0.9;
      // the feet to one side, the pivot of the body in the middle of the grate
      e.pos.x = q.lx + (G.x - q.lx) * k;
      e.pos.z = q.lz + (G.z - q.lz) * k;
      e.yaw = G.yaw + PI / 2;
      q.h = 0;
      if (e.kind === 'dog') {
        // on the belly, then on the back
        e.air = v * k + sin(h * PI) * 1.7 + sin(k * PI) * 1.1;
        q.h = 0.3;
        q.dy = -0.28 * k;
        q.rx = 0;
        q.rz = t > GR.flip + 0.45 ? PI : h * PI;
      } else {
        // lies along the grate, the middle of him in the middle of it
        q.rx = PI / 2 + (t > GR.flip + 0.45 ? PI : h * PI);
        q.dy = 0;
        e.air = Math.max(0, v * k + sin(h * PI) * 1.2 + sin(k * PI) * 1.1 - cos(q.rx) * px * k);
        vedle(e, -sin(e.yaw) * px * k * sin(q.rx), -cos(e.yaw) * px * k * sin(q.rx));
      }
      if (t > GR.a && !h) q.ry = sin(g.time * 33) * 0.05;
      if (t < GR.a) return;
      const sm = G.hori && !h;
      if (sm && every('smaz' + e.kind, 0.05)) g.parts.add(G.x + rnd(-0.8, 0.8), G.y + 0.1, G.z + rnd(-0.3, 0.3), rnd(-0.4, 0.4), rnd(1.5, 4), rnd(-0.4, 0.4), { c: Math.random() < 0.4 ? [1, 0.5, 0.1] : [0.35, 0.33, 0.33], s: 0.18, grow: 0.5, g: -0.6, drag: 0.6, d: 0.9 });
      if (sm && every('smaz2', 0.14)) bum('syci', e.pos, 1);
      if (sm && every('smaz3' + e.kind, 0.3)) (strik(g, G.x, G.y + 0.2, G.z, 2, 4, [0.9, 0.75, 0.3]), cervena(g, e));
      if (sm) opec(g, e, 1);
    },
  },
  pustil(g, e, q) {
    if (e.opec) (opec(g, e, 6), bum('syci', e.pos, 1));
  },
  ud: {
    studeny(g, n) {
      fx('cvak', { x: n.pos.x, z: n.pos.z, vol: 1 });
    },
    jazyk(g, n) {
      const q = gril(g);
      bum('syci', n.pos, 1.3);
      bum('chro', n.pos, 1);
      if (q) for (let i = 0; i < 20; i++) g.parts.add(q.x, q.y + 0.2, q.z, rnd(-3, 3), rnd(2, 6), rnd(-3, 3), { c: i % 2 ? [0.95, 0.95, 0.95] : RUDA, s: 0.16, grow: 0.4, g: 2, d: 0.9 });
    },
  },
};
function tongs(m, g, n, a, f, t, s) {
  // open and shut: twice in the air, then on you
  const u = f === 'nap' ? 0.12 + 0.3 * Math.abs(cos(t * 8.7)) : f === 'chnap' ? 0.45 : f === 'nese' ? 0.1 : 0.05;
  naTele(m, a, 'Chest', O(n).r * 0.75, -0.1, O(n).r * 1.1, 1);
  if (!f || f === 'podpal' || f === 'gril') m.rotateX(0.5);
  m.rotateY(s * u);
  m.scale.x *= s;
}
// burnt: brown, smoking, with the grate on his back
export function opec(g, e, s) {
  const nov = !(e.opec > 0);
  e.opec = Math.max(e.opec || 0, s);
  if (!nov) return;
  const u = e.a.mesh.material.uniforms.uFlash.value;
  const druhy = vec(g, geom('mriz', mrizkaG), (dt, m) => mriz(m, 1));
  vec(g, geom('mriz', mrizkaG), (dt, m) => {
    e.opec -= dt;
    if (!e.a || e.opec <= 0) return (e.a && u.set(1, 1, 1, 0), (druhy.f = () => false), false);
    u.set(0.16, 0.06, 0.02, 0.55 * Math.min(1, e.opec));
    if (every('kour' + e.kind + e.team.id, 0.14)) {
      const p = e.a.rig.wp[0];
      g.parts.add(p.x, p.y, p.z, rnd(-0.3, 0.3), 1.6, rnd(-0.3, 0.3), { c: [0.25, 0.24, 0.24], s: 0.16, grow: 0.6, g: -0.4, d: 1 });
    }
    return mriz(m, -1);
  });
  function mriz(m, s) {
    if (!e.a) return false;
    const a = e.a,
      i = a.ix.Spine1 ?? a.ix.Root ?? 0,
      j = a.ix.Neck,
      up = Q.copy(a.rig.wp[j]).sub(a.rig.wp[0]).normalize();
    m.visible = e.a.mesh.visible;
    m.quaternion.copy(a.rig.wq[i]).multiply(QI.copy(a.rig.bq[i]).invert());
    P.set(0, 0, 1).applyQuaternion(m.quaternion);
    const r = a.H.B ? a.H.r * 1.1 : 0.17 + (a.fat || 0) * 0.08;
    m.position.copy(a.rig.wp[i]).addScaledVector(P, r * s).addScaledVector(up, 0.02);
    m.scale.setScalar(a.H.B ? 0.6 : 0.9);
  }
}
const QI = new Quaternion();

// ==================== THE END OF EVERY ONE OF THEM ====================
// n is dead, his body is still here for `T` seconds. (g, n, t, dt, n.f0 = t was 0 in this call) on every phone. After that hony.js scatters the meat.
const KONEC = {
  // his own heap falls on him and he is a pancake with horns
  berak: {
    T: 2.1,
    krok(g, n, t, dt) {
      const a = n.a;
      if (!n.kh) {
        n.kh = vec(g, geom('hromadaK', hromadaG), (dt, m, u) => {
          const y = u < 0.55 ? 5.5 * (1 - (u / 0.55) ** 2) : 0;
          naZem(g, m, n.pos.x, n.pos.z, y - (u > 1.1 ? (u - 1.1) * 0.35 : 0));
          m.scale.set(1.9, u < 0.55 ? 1.9 : 0.75, 1.9);
          return u < 9;
        });
        bum('motor', n.pos, 1);
      }
      a.spin = t < 0.55 ? 1 : 0;
      a.face.bulge = 2;
      if (t > 0.55) {
        a.sq = 0.9;
        if (!n.k1) {
          n.k1 = 1;
          bum('krup', n.pos, 1.2);
          bum('zem', n.pos, 1);
          g.shake(0.8, g.me);
          for (let i = 0; i < 12; i++) krev(g, n.pos.x, n.pos.y + 0.5, n.pos.z, 0.5, sin(i * 0.52) * 16, cos(i * 0.52) * 16);
          for (let i = 0; i < 9; i++) louze(g, n.pos.x + sin(i * 0.7) * rnd(1.5, 3.5), n.pos.z + cos(i * 0.7) * rnd(1.5, 3.5), rnd(0.4, 1));
        }
      }
    },
  },
  // corn from the inside: he swells, the skin goes, he is snow
  divous: {
    T: 2.0,
    krok(g, n, t, dt) {
      const k = t / 1.9;
      n.fat = n.a.fat = 0.6 + k * 3.2 + Math.abs(sin(t * 30)) * 0.4;
      n.a.air = Math.abs(sin(t * 17)) * 0.3 * k;
      n.a.face.bulge = 2;
      n.a.face.jaw = 1;
      n.a.mesh.material.uniforms.uFlash.value.set(1, 0.15, 0.02, k * 0.8);
      if ((n.kp = (n.kp || 0) - dt) < 0) {
        // a hole after a hole, popcorn and meat out of every one
        n.kp = 0.24 * (1 - k) + 0.05;
        const a = rnd(0, 6.28),
          y = n.pos.y + rnd(0.6, 1.9);
        bum('praska', n.pos, 1);
        for (let i = 0; i < 6; i++) g.parts.add(n.pos.x + sin(a) * 0.7, y, n.pos.z + cos(a) * 0.7, sin(a) * rnd(3, 8), rnd(2, 6), cos(a) * rnd(3, 8), { c: i % 2 ? [1, 0.93, 0.7] : RUDA, s: rnd(0.1, 0.22), g: 10, d: 1 });
        if (every('kpk', 0.3)) krev(g, n.pos.x, y, n.pos.z, 0.6, sin(a) * 9, cos(a) * 9);
      }
      if (t > 1.85 && !n.k1) {
        n.k1 = 1;
        vysyp(g, n.pos.x, n.pos.z, 5.5, 1);
        krev(g, n.pos.x, n.pos.y + 1, n.pos.z, 7);
        g.shake(0.8, g.me);
      }
    },
  },
  // the dot sits on his own belly
  kocourak: {
    T: 2.2,
    krok(g, n, t, dt) {
      const a = n.a;
      if (!n.kt) {
        n.kt = vec(g, geom('tecka', teckaG), (dt, m) => {
          if (!n.a) return false;
          naTele(m, n.a, 'Root', 0, -O(n).r * 0.9 + sin(g.time * 9) * 0.1, 0.3 + sin(g.time * 5) * 0.35, 1.5);
        });
        a.actn = null;
      }
      a.face.bulge = 2;
      a.do('dig', 0.5);
      a.air = 0.5;
      n.valR = PI * smooth(0, 0.35, t);
      if (t > 0.4 && every('drapk', 0.07)) {
        const y = n.pos.y + vys(n) * 0.9;
        strik(g, n.pos.x + rnd(-0.4, 0.4), y, n.pos.z + rnd(-0.4, 0.4), 4, 5);
        if (every('drapm', 0.28)) (krev(g, n.pos.x, y, n.pos.z, 1.2, rnd(-8, 8), rnd(-8, 8)), fx('hryz', { x: n.pos.x, z: n.pos.z, vol: 1 }), bum('mrau', n.pos, 0.6));
      }
      if (t > 1.1 && !n.k1) {
        // what was inside
        n.k1 = 1;
        for (let i = 0; i < 4; i++) {
          const a = i * 1.6 + 0.4,
            y0 = zem(g, n.pos.x, n.pos.z);
          vec(g, geom('strevoK', RANA.strevo), (dt, m, u) => {
            const k = Math.min(1, u / 0.5),
              x = n.pos.x + sin(a) * k * 1.7,
              z = n.pos.z + cos(a) * k * 1.7;
            m.position.set(x, y0 + 0.2 + sin(k * PI) * 1.6 + (k < 1 ? 1 - k : 0), z);
            m.rotation.set(k < 1 ? u * 12 : PI / 2, a, 0, 'YXZ');
            m.scale.setScalar(0.9);
            return u < 8;
          });
        }
      }
    },
    poza: (g, n, a) => n.valR && natoc(a, 0, 0, n.valR, vys(n) * 0.62),
  },
  // the reel turns round and takes him from the tail
  hrabac: {
    T: 2.4,
    krok(g, n, t, dt) {
      const a = n.a,
        k = clamp((t - 0.35) / 1.6);
      n.val = (n.val || 0) - 22 * dt;
      a.face.bulge = 2;
      a.face.jaw = 1;
      n.mele = k;
      a.air = 0.12 + Math.abs(sin(t * 40)) * 0.1;
      if (every('kmot', 0.08)) bum('motor', n.pos, 1);
      if (k > 0 && k < 1 && every('kmel', 0.04)) {
        const [x, z] = pred(n, 1.6);
        for (let i = 0; i < 4; i++) g.parts.add(x, n.pos.y + 0.7, z, sin(n.yaw) * rnd(-2, 9) + rnd(-3, 3), rnd(3, 9), cos(n.yaw) * rnd(-2, 9) + rnd(-3, 3), { c: i ? RUDA : [0.9, 0.55, 0.5], s: rnd(0.1, 0.24), g: 10, d: 1.1 });
        if (every('kmem', 0.3)) (krev(g, x, n.pos.y + 0.8, z, 1.2, sin(n.yaw) * 9, cos(n.yaw) * 9), fx('hryz', { x, z, vol: 1 }));
      }
      if (t > 1.95 && !n.k1) {
        n.k1 = 1;
        a.mesh.visible = false;
        n.celek = 1;
        krev(g, n.pos.x, n.pos.y + 1, n.pos.z, 4);
        // a red bale, his paws and his tail
        novyBalik(g, 'k' + n.i, n.pos.x, n.pos.z, sin(n.yaw) * 6, cos(n.yaw) * 6, 1);
        const b = BALY[BALY.length - 1];
        vec(g, geom('packy', packyG), (dt, m) => {
          if (b.T > 44) return false;
          m.position.set(b.x, zem(g, b.x, b.z) + 0.6, b.z);
          m.rotation.set(b.r, b.yaw, 0, 'YXZ');
        });
        bum('plivnul', n.pos, 1);
      }
    },
    // his own reel pulls him in by the behind
    poza(g, n, a) {
      if (!n.mele) return;
      const r = a.rig,
        k = 1 - n.mele * 0.92;
      natoc(a, 0, PI * Math.min(1, n.mele * 6), 0, 0.5, 0, 0, 0.9 * n.mele);
      const [x, z] = pred(n, 1.7),
        y = n.pos.y + 0.7;
      for (let i = 0; i < r.n; i++) {
        r.wp[i].x = x + (r.wp[i].x - x) * k;
        r.wp[i].y = y + (r.wp[i].y - y) * k;
        r.wp[i].z = z + (r.wp[i].z - z) * k;
        r.s[i].setScalar(Math.max(0.05, i < 8 ? k : Math.min(1, k * 1.6)));
      }
    },
  },
  // he brings you the last stick. It is dynamite
  rex: {
    T: 2.6,
    krok(g, n, t, dt) {
      const a = n.a;
      n.wag = a.wag = 3;
      if (t < 1.5) {
        if (a.actn !== 'sit') a.do('sit', 3);
        const e = nej(g, n.pos, 30);
        if (e) n.yaw = dampA(n.yaw, Math.atan2(e.pos.x - n.pos.x, e.pos.z - n.pos.z), 8, dt);
      }
      if (!n.kd2) {
        n.kd2 = vec(g, geom('dynamit', dynamitG), (dt, m) => {
          if (!n.a || n.k1) return false;
          naHlave(m, n.a, 0, -0.03, 0.08 + 0.11 * O(n).sn, 0.5);
          if (every('dyn', 0.03)) (P.set(0.5, 0.14, 0).multiplyScalar(m.scale.x).applyQuaternion(m.quaternion).add(m.position), g.parts.add(P.x, P.y, P.z, rnd(-2, 2), rnd(1, 3), rnd(-2, 2), { c: [1, 0.75, 0.2], s: 0.08, d: 0.35, glow: 2.4 }));
          if (every('dynz', 0.1)) bum('syci', n.pos, 0.6);
        });
      }
      if (t > 1.5 && !n.k1) {
        n.k1 = 1;
        const [x, y, z] = hub(n);
        bum('vybuch', n.pos, 1.3);
        g.shake(1, g.me);
        g.parts.burst(V3(x, y, z), 40, [1, 0.6, 0.12], { v: 9, up: 8, s: 0.25, glow: 2 });
        krev(g, x, y, z, 7);
        // the helmet comes down last
        vec(g, geom('helmaK', helmaG), (dt, m, u) => {
          const k = Math.min(1, u / 1);
          naZem(g, m, n.pos.x + 1.1 * k, n.pos.z + 0.6 * k, sin(k * PI) * 5 + 0.35 * k);
          m.rotation.set(u < 1 ? u * 14 : 0.3, 1, 0);
          m.scale.setScalar(2.4);
          return u < 9;
        });
      }
      if (t > 1.5) {
        // the rest of him has not noticed yet
        if (every('krk', 0.05)) {
          const p = kost(a, 'Neck', P);
          g.parts.add(p.x, p.y, p.z, rnd(-1, 1), rnd(4, 8), rnd(-1, 1), { c: RUDA, s: rnd(0.1, 0.2), g: 12, d: 0.9 });
        }
        n.padR = 1.5 * smooth(2.05, 2.4, t);
        if (n.padR && !n.k2) ((n.k2 = 1), bum('zem', n.pos, 1));
      }
    },
    poza(g, n, a) {
      if (n.k1) uriz(a, 'Head');
      if (n.padR) natoc(a, 0, 0, n.padR, 0.3);
    },
  },
  // the last thing on his grill
  medved: {
    T: 2.8,
    krok(g, n, t, dt) {
      const a = n.a,
        q = gril(g),
        blizko = q && (n.kg ??= hyp(q.x - n.pos.x, q.z - n.pos.z) < 45 ? 1 : 0),
        u = a.mesh.material.uniforms.uFlash.value;
      n.kx ??= n.pos.x;
      n.kz ??= n.pos.z;
      const X = blizko ? q.x : n.kx,
        Z = blizko ? q.z : n.kz,
        k = smooth(0, 0.6, t);
      n.pos.x = n.kx + (X - n.kx) * k;
      n.pos.z = n.kz + (Z - n.kz) * k;
      n.pos.y = zem(g, n.pos.x, n.pos.z);
      n.konX = X;
      n.konZ = Z;
      if (blizko) n.yaw = dampA(n.yaw, q.yaw + PI / 2, 8, dt);
      a.air = sin(k * PI) * 3 + (blizko ? 1.55 * k : 0);
      n.valR = PI * smooth(0, 0.5, t);
      a.face.bulge = 2;
      if (t < 0.6) return;
      if (!n.k1) {
        n.k1 = 1;
        if (blizko && g.simHost()) g.gril.zapal();
        bum('ohen', n.pos, 1);
        bum('zem', n.pos, 1);
        g.shake(0.8, g.me);
        krev(g, n.pos.x, n.pos.y + 2, n.pos.z, 3);
      }
      const p = clamp((t - 0.6) / 1.9);
      u.set(0.2 - p * 0.12, 0.07 - p * 0.04, 0.02, 0.25 + p * 0.65);
      if (every('kgr', 0.03)) (P.x = rnd(0, 6.28)), g.parts.add(n.pos.x + sin(P.x) * 1.5, n.pos.y + 1.5, n.pos.z + cos(P.x) * 1.5, -sin(P.x), rnd(2, 5), -cos(P.x), { c: Math.random() < 0.7 ? [1, rnd(0.3, 0.7), 0.06] : [0.3, 0.28, 0.28], s: 0.34, grow: -0.1, g: -1, d: 0.7, glow: 1.5 });
      if (every('kgz', 0.14)) bum('syci', n.pos, 1.2);
      if (t > 1.5 && t < 2 && every('kgs', 0.03)) g.parts.add(n.pos.x + rnd(-1, 1), n.pos.y + 4.5, n.pos.z + rnd(-0.6, 0.6), 0, 0, 0, { c: [1, 1, 1], s: 0.06, g: 9, d: 0.8 });
      if (t > 2 && !n.k2) ((n.k2 = 1), bum('kleste', n.pos, 1));
    },
    poza: (g, n, a) => n.valR && natoc(a, 0, 0, n.valR, vys(n) * 0.55),
  },
};
const packyG = q => {
  const c = lin(0xa07a48),
    r = lin(0xd98a80);
  for (const s of [-1, 1])
    for (const y of [-0.22, 0.22]) {
      q.tube([[s * 0.5, y, 0.1], [s * 0.85, y * 1.5, 0.16]], [0.12, 0.09], c, W1, { n: 6 });
      q.ico([s * 0.95, y * 1.55, 0.2], [0.14, 0.08, 0.1], r, W1, { s: 2 });
    }
  q.tube([[0.5, 0, -0.1], [0.9, 0.1, -0.2], [1.25, -0.05, -0.1], [1.5, 0.12, -0.25]], [0.06, 0.05, 0.035, 0.012], r, W1, { n: 5 });
};
const dynamitG = q => {
  for (const [y, z] of [[0, 0], [0.085, 0.03], [0.03, 0.09]]) q.tube([[-0.34, y, z], [0.34, y, z]], 0.05, lin(0xd2281e), W1, { n: 7, ref: [0, 0, 1] });
  q.box([0, 0.04, 0.04], [0.09, 0.2, 0.2], lin(0x24242a));
  q.tube([[0.34, 0.04, 0.03], [0.44, 0.06, 0.03], [0.5, 0.14, 0]], 0.014, lin(0xe9dcc0), W1, { n: 4 });
};

// ==================== sounds ====================
pridejZvuk('couva', (g, t, { to }) => to(g, t, 0.16, 980, 980, 0.28, 'square'));
pridejZvuk('motor', (g, t, { to, nz, R }) => (to(g, t, 0.12, 62 * R(), 48, 0.7, 'sawtooth'), nz(g, t, 0.1, 420, 140, 0.4)));
pridejZvuk('praska', (g, t, { to, nz, R }) => (nz(g, t, 0.035, 5200, 1800, 1.1, 'bandpass'), to(g, t, 0.05, 420 * R(), 130, 0.6)));
pridejZvuk('krup', (g, t, { to, nz, R }) => {
  for (let i = 0; i < 4; i++) nz(g, t + i * 0.035, 0.03, 3200 * R(), 700, 1.1, 'bandpass');
  nz(g, t + 0.05, 0.25, 700, 120, 1.2);
  to(g, t, 0.14, 150, 45, 0.9);
});
pridejZvuk('vrc', (g, t, { to, R }) => to(g, t, 0.1, 44 * R(), 38, 0.6, 'sawtooth'));
pridejZvuk('mrau', (g, t, { to, R }) => (to(g, t, 0.22, 420 * R(), 980, 0.4, 'sawtooth'), to(g, t + 0.2, 0.4, 960, 260, 0.45, 'sawtooth')));
pridejZvuk('plivnul', (g, t, { to, nz }) => (nz(g, t, 0.18, 700, 200, 1.1), to(g, t, 0.16, 190, 60, 0.8)));
pridejZvuk('kleste', (g, t, { to, nz }) => (nz(g, t, 0.04, 7000, 3000, 1, 'bandpass'), to(g, t, 0.16, 2300, 2100, 0.35, 'triangle'), to(g, t, 0.1, 1450, 1400, 0.3, 'square')));
pridejZvuk('syci', (g, t, { nz }) => (nz(g, t, 0.26, 6500, 4200, 0.5, 'highpass'), nz(g, t, 0.12, 2600, 1500, 0.3, 'bandpass')));

const vsichni = { berak, divous, kocourak, hrabac, rex, medved };
for (const B of Object.values(vsichni)) {
  const z = B.zmena;
  // teeth in his leg stop him (hony.js), but not in the first seconds: everybody has to see what he does
  B.zmena = (g, n, f) => {
    if (f) n.drT = Math.max(n.drT || 0, g.time + 2.8);
    z?.(g, n, f);
  };
}
// the end: seconds, every frame, and the pose of it
for (const k in KONEC) {
  const B = vsichni[k],
    K = KONEC[k],
    z = B.poza;
  B.smrt = K.krok;
  B.poza = (g, n, a, f, t, dt) => (f === 'smrt' ? K.poza?.(g, n, a) : z(g, n, a, f, t, dt));
}
export default vsichni;
