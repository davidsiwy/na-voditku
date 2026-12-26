// A beer keg that thinks it is a bull. The owner is the torero, the dog bites the tap from behind and rides the thing like a rocket.
// Quiet traps: what runs out of the tap is its strength and also its price; it cannot turn in the charge, trees can.
import { clamp, wrap, dampA } from '../../actors.js';
import { def } from '../reg.js';
import { PINK } from '../kit.js';
const { sin, cos, abs, max, min, PI } = Math;
const STEEL = 0xaab2ba,
  DARK = 0x59616a;

def('sud', {
  n: 'Sud',
  cls: 'M',
  hp: 105,
  kg: 58,
  v: 260,
  r: 0.45,
  h: 0.95,
  top: 0.55,
  reg: 'plvks',
  od: 2,
  time: 60,
  pitch: 0.35,
  main: 'hon',
  clang: 'sud',
  jaw: 0.5,
  fallDmg: 14,
  lines: {
    zlost: ['Naražená jsem dost.', 'Kdo tu má žízeň?', 'Zálohu nevracím.'],
    utek: ['Zavíračka.', 'Jedu domů.'],
    dovol: ['S dovolením.'],
    bum: ['Ten tu včera nebyl.', 'To byl on.'],
  },
  suit: { n: 'Sud nealko' },
  build(b) {
    const S = b.suit;
    b.bone('body', null, [0, 0.6, 0]);
    b.bone('head', 'body', [0, 0.62, 0.36]);
    b.bone('jaw', 'head', [0, 0.47, 0.41]);
    b.bone('hornL', 'head', [0.2, 0.84, 0.32]).bone('hornR', 'head', [-0.2, 0.84, 0.32]);
    b.bone('pipa', 'body', [0, 0.72, -0.42]).bone('pink', 'pipa', [0, 0.8, -0.56]);
    for (const [n, x, z] of [['FL', 0.19, 0.25], ['FR', -0.19, 0.25], ['BL', 0.19, -0.25], ['BR', -0.19, -0.25]]) b.bone('leg' + n, 'body', [x, 0.4, z]);
    b.bone('d1', 'body', [0.29, 0.66, 0.05]).bone('d2', 'body', [-0.28, 0.7, -0.1]).bone('d3', 'head', [0, 0.95, 0.25]);
    // the barrel lies on its side, ribs and rims
    const ring = (z, r) => ({ p: [0, 0.6, z], r: [r, r], x: [1, 0, 0], z: [0, 1, 0] });
    b.loft('body', [ring(0.42, 0.29), ring(0.42, 0.335), ring(0.36, 0.335), ring(0.33, 0.3), ring(0.16, 0.315), ring(0.13, 0.345), ring(0.08, 0.345), ring(0.05, 0.315), ring(-0.05, 0.315), ring(-0.08, 0.345), ring(-0.13, 0.345), ring(-0.16, 0.315), ring(-0.33, 0.3), ring(-0.36, 0.335), ring(-0.42, 0.335), ring(-0.42, 0.29)], i => (i === 8 || i === 6 ? (S ? 0x2f9e5a : 0xc9302c) : i % 2 ? 0x98a1aa : STEEL), { n: 14, e: 2, wob: 0, m: [1.9, 0.02, 0] });
    b.loft('body', [ring(0.4, 0.3), ring(0.401, 0.01)], DARK, { n: 14, e: 2, wob: 0, m: [1.2, 0, 0] });
    b.loft('body', [ring(-0.401, 0.01), ring(-0.4, 0.3)], DARK, { n: 14, e: 2, wob: 0, m: [1.2, 0, 0] });
    // the face on the lid: big snout with two valves
    b.loft('head', [{ p: [0, 0.545, 0.4], r: [0.19, 0.115], x: [1, 0, 0], z: [0, 1, 0] }, { p: [0, 0.535, 0.5], r: [0.17, 0.1], x: [1, 0, 0], z: [0, 1, 0] }, { p: [0, 0.535, 0.53], r: [0.12, 0.07], x: [1, 0, 0], z: [0, 1, 0] }], 0xc08a5a, { n: 9, cap1: true, wob: 0.03, m: [0.7, 0, 0] });
    b.loft('jaw', [{ p: [0, 0.44, 0.39], r: [0.14, 0.05], x: [1, 0, 0], z: [0, 1, 0] }, { p: [0, 0.435, 0.49], r: [0.11, 0.04], x: [1, 0, 0], z: [0, 1, 0] }], 0xa87548, { n: 8, cap0: true, cap1: true });
    for (const s of [1, -1]) {
      b.ico('head', [s * 0.07, 0.555, 0.52], [0.032, 0.036, 0.03], 0x2a1410);
      b.eye(s > 0 ? 'L' : 'R', 'head', [s * 0.12, 0.735, 0.385], 0.083, { yaw: s * 0.1, iris: 0xb8321c, lid: 0x7c858e, brow: 0x3a2a1c, bw: 2, bh: 0.5, by: 1.15 });
      // horns are handles of half litre glasses
      const h = s > 0 ? 'hornL' : 'hornR';
      b.tube(h, [[s * 0.2, 0.83, 0.32], [s * 0.38, 0.86, 0.34], [s * 0.47, 0.98, 0.38], [s * 0.43, 1.12, 0.42]], [0.055, 0.052, 0.042, 0.02], S ? 0xeaf4ee : 0xf0dfb4, { n: 7, m: [1.5, 0, 0] });
      if (!S) b.lathe(h, [[0, 0.03], [0.05, 0.045], [0.09, 0.02]], 0xffffff, { n: 7, at: [s * 0.43, 1.09, 0.42] }); // foam on the tips
    }
    // the ring in the nose is a bottle opener
    b.tube('jaw', [0, 1, 2, 3, 4, 5, 6].map(i => { const a = (i / 6) * PI; return [cos(a) * 0.065, 0.5 - sin(a) * 0.1, 0.535]; }), 0.014, 0xf2c21c, { n: 5, m: [1.8, 0.05, 0] });
    // the tap instead of a tail
    b.tube('pipa', [[0, 0.72, -0.4], [0, 0.72, -0.56]], [0.06, 0.045], 0xd9a52a, { n: 8, m: [1.9, 0.03, 0] });
    b.tube('pipa', [[0, 0.72, -0.53], [0, 0.6, -0.57]], [0.045, 0.036], 0xd9a52a, { n: 8, m: [1.9, 0.03, 0] });
    b.tube('pink', [[0, 0.74, -0.52], [0, 0.98, -0.6]], [0.04, 0.05], PINK, { n: 7, m: [1.4, 0.1, 0] });
    b.ico('pink', [0, 1, -0.61], [0.09, 0.085, 0.085], PINK, { m: [1.5, 0.15, 0] });
    for (const [n, x, z] of [['FL', 0.19, 0.25], ['FR', -0.19, 0.25], ['BL', 0.19, -0.25], ['BR', -0.19, -0.25]]) {
      b.tube('leg' + n, [[x, 0.42, z], [x * 1.05, 0.12, z]], [0.085, 0.06], 0x8a5a34, { n: 6 });
      b.lathe('leg' + n, [[0, 0.085], [0.1, 0.075], [0.13, 0.06]], 0x241a14, { n: 7, at: [x * 1.05, 0, z + 0.015] });
      if (S && z > 0) b.lathe('leg' + n, [[0.17, 0.085], [0.25, 0.085]], 0xf4f2ec, { n: 7, at: [x * 1.04, 0, z] });
    }
    if (S) {
      // a sportsman: headband and a towel
      b.loft('head', [ring(0.42, 0.3), ring(0.37, 0.345)].map((r, i) => ({ ...r, p: [0, 0.68 + i * 0.02, 0.43 - i * 0.05], r: [0.31, 0.2] })), 0xf4f2ec, { n: 12, e: 2 });
      b.box('body', [0, 0.955, -0.02], [0.2, 0.03, 0.34], 0xf4f2ec);
      b.box('body', [0.28, 0.8, -0.02], [0.03, 0.34, 0.3], 0xf4f2ec, { x: [0.75, -0.65, 0], y: [0.65, 0.75, 0] });
    }
    b.ico('d1', [0.325, 0.68, 0.0], [0.05, 0.12, 0.12], 0x4a525a, { m: [1, 0, 0] });
    b.plaster('d2', [-0.28, 0.8, 0], 0.2, 0.5);
    b.ico('d3', [0.05, 0.96, 0.2], [0.09, 0.09, 0.08], 0xff9a8a, { m: [1.2, 0.2, 0] });
  },
  host: {
    // keeps its distance and measures you
    hon(F, dt) {
      if (F.biter()) return F.go('raketa');
      let e = F.target();
      // a raised full glass is a red cape
      const o = e && e.team.owner;
      if (!e || e.x.ko || F.dist(e) > 32) e = F.nearest(32);
      else if (o !== e && !o.x.ko && F.dist(o) < 12 && o.team.beer > 0.25 && F.t > 8) e = o;
      if (!e) return void (F.n.v = 0);
      F.setTarget(e);
      const d = F.dist(e);
      F.face(e, dt, 6);
      if (d < 3.6) F.move(F.n.yaw + PI, 2.4, dt), (F.n.v = -2.4);
      else F.move(F.n.yaw, d > 6 ? 4 : 0, dt);
      if (F.sT > 1.2 && d < 9) F.go('nap');
    },
    nap(F, dt) {
      if (F.biter()) return F.go('raketa');
      const e = F.target();
      F.n.v = 0;
      if (e && F.sT < 0.6) F.face(e, dt, 9);
      if (F.sT > 0.95) F.go('utok');
    },
    utok(F, dt) {
      if (F.biter()) return F.go('raketa');
      const e = F.target();
      if (e && F.sT < 0.35) F.face(e, dt, 1.6);
      const h = F.move(F.n.yaw, min(9, 3 + F.sT * 14), dt);
      if (h > 0.22 && F.sT > 0.2) {
        F.g.potSend({ k: 'potvory:rekni', i: F.n.i, s: 'bum' });
        return F.go('toc', 3);
      }
      if (F.sT > 1.25) F.go('brzda');
    },
    // brakes with all four, its back to everybody
    brzda(F, dt) {
      if (F.biter()) return F.go('raketa');
      F.move(F.n.yaw, max(0, 5 - F.sT * 8), dt);
      if (F.sT > 1.7) F.go('hon');
    },
    raketa(F, dt) {
      const e = F.biter();
      if (!e || F.sT > 3) return F.go('toc', 2.4 + F.sT * 0.3);
      F.setTarget(e);
      // the rider steers a little
      const I = e.in,
        st = I && I.m > 0.2 ? wrap(Math.atan2(I.x, I.z) - F.n.yaw) : 0;
      F.n.yaw += (sin(F.sT * 5) * 2.2 + clamp(st, -1, 1) * 2.4 + 0.9) * dt;
      const h = F.move(F.n.yaw, min(7, 2 + F.sT * 7), dt);
      if (!F.o.suit) F.vk = max(0.4, (F.vk ?? 1) - 0.13 * dt);
      F.hp = max(8, F.hp - 10 * dt);
      if (h > 0.3 && F.sT > 0.4) F.go('toc', 3.4);
    },
  },
  enter: {
    nap(F) {
      F.snd('frk');
      F.snd('kopyto', { at: 0.3 });
      F.snd('kopyto', { at: 0.62 });
    },
    utok(F) {
      F.snd('frk', { vol: 1 });
    },
    brzda(F) {
      F.dust(10, 2);
      F.snd('kopyto');
    },
    raketa(F) {
      F.snd('strik', { vol: 1 });
    },
    toc(F, g, old) {
      if (old === 'utok') {
        F.snd('sud', { vol: 1 });
        F.dust(14, 2.4);
        F.m && F.m.jelly(7);
        g.shake(0.3, g.me && F.dist(g.me) < 12 ? g.me : null);
      }
    },
    konec(F) {
      F.snd((F.p && F.p.v < 200) || F.d.pr ? 'prazdny' : 'sud', { vol: 1 });
    },
  },
  tick(F, dt, g) {
    const s = F.s,
      m = F.m;
    if (!m) return;
    F.d.st = (F.d.st || 0) - dt;
    if ((s === 'hon' || s === 'utok') && abs(F.n.v) > 1 && F.d.st < 0) {
      F.d.st = s === 'utok' ? 0.12 : 0.2;
      F.snd('dup', { vol: s === 'utok' ? 0.9 : 0.4 });
      if (s === 'utok') F.dust(3, 1.4);
    }
    if (s === 'raketa') {
      const p = m.at('pipa', [0, 0.6, -0.6]),
        a = F.n.yaw;
      for (let i = 0; i < 3; i++)
        g.parts.add(p.x, p.y, p.z, -sin(a) * (5 + Math.random() * 3) + (Math.random() - 0.5) * 1.6, 1.4 + Math.random() * 1.6, -cos(a) * (5 + Math.random() * 3) + (Math.random() - 0.5) * 1.6, i ? { c: [0.95, 0.7, 0.22], s: 0.05, g: 7, d: 0.7 } : { c: [1, 0.98, 0.92], s: 0.07, grow: 0.1, g: 4, d: 0.8 });
      if (F.d.st < 0) {
        F.d.st = 0.33;
        F.snd('strik', { vol: 0.8 });
      }
    }
  },
  strike(F, e) {
    const d = F.dist(e),
      fr = abs(wrap(F.ang(e) - F.n.yaw)) < 1.2;
    if ((F.s === 'utok' && F.sT > 0.12) || (F.s === 'raketa' && F.sT > 0.4))
      if (d < F.r + 0.42 && fr && e.air < 0.95) return { vx: sin(F.n.yaw) * 6 + cos(F.n.yaw) * 2, vz: cos(F.n.yaw) * 6 - sin(F.n.yaw) * 2, vy: 4.4 };
  },
  hit(F, o, g, front) {
    if (F.is('toc', 'leti', 'plac')) return { w: 'pink', d: o.dmg * 1.3 };
    if (F.s === 'brzda' && !front) return { w: 'pink', d: o.dmg * 1.3 };
    return { w: 'clang', d: 0 };
  },
  onHit(F, m) {
    // a good kick into a dizzy one makes it hop, everything after that is a hit in the air
    if (F.s === 'toc' && m.d >= 12 && !F.d.hop) {
      F.d.hop = 1;
      F.fling(m.vx * 1.6, 5.4, m.vz * 1.6);
      return true;
    }
  },
  bite: {
    can(F, e) {
      if (F.biter() || !F.is('hon', 'nap', 'utok', 'brzda')) return false;
      const x = F.pos.x - sin(F.n.yaw) * 0.6 * F.big,
        z = F.pos.z - cos(F.n.yaw) * 0.6 * F.big;
      return Math.hypot(e.pos.x - x, e.pos.z - z) < 1.55 && abs(wrap(F.ang(e) - F.n.yaw)) > 1.3;
    },
    at: (F, o) => F.m.at('pink', [0, 0.97, -0.63], o),
    out: F => ({ a: F.n.yaw + PI + sin(F.sT * 9) * 0.25, up: 0.1 + 0.18 * abs(sin(F.sT * 8)), sl: 0.1 }),
    pull(F, e, dt, g) {
      if (F.s !== 'raketa') return;
      if (!F.o.suit) e.drunk = min(1, e.drunk + dt * 0.13); // it goes straight into him
      const t = e.team;
      if (t.on && t.r && t.r.stretch > 1.5) g.setLeash(t, false);
    },
    jerk(F, e, g) {
      g.potHost({ k: 'potvory:kus', i: F.n.i, a: 'prak' });
    },
    off() {},
  },
  piece(F, o, e) {
    if (o.a === 'prak' && F.s === 'raketa') (F.thrower = e), F.fling(sin(F.n.yaw) * 2, 7.4, cos(F.n.yaw) * 2);
  },
  pose(m, F) {
    const s = F.s,
      t = F.sT,
      T = m.t,
      f = m.face,
      v = abs(m.v),
      go = clamp(v / 2.5),
      w = T * (6 + min(v, 9) * 1.5);
    f.open = 0.9;
    f.brow = 1.3;
    f.bulge = 0;
    f.jaw = 0;
    f.browUp = 0;
    m.k = 20;
    const leg = (a, b, k = 0) => {
      m.r('legFL', a);
      m.r('legFR', b);
      m.r('legBL', b + k);
      m.r('legBR', a + k);
    };
    leg(sin(w) * 0.8 * go, -sin(w) * 0.8 * go);
    m.o('body', 0, abs(sin(w)) * 0.05 * go);
    m.r('body', sin(w * 2) * 0.05 * go, 0, sin(w) * 0.07 * go);
    m.r('pipa', sin(T * 3) * 0.08, sin(T * 5) * 0.2);
    if (s === 'ven') {
      const k = clamp((t - 0.1) / 0.5);
      m.sink = (1 - k * k * (3 - 2 * k)) * 1.3;
      m.r('body', -0.5 * (1 - clamp((t - 0.6) / 0.3)));
      f.bulge = 1;
      if (t > 0.65) m.rz = sin(t * 34) * 0.1;
    } else if (s === 'zlost') {
      m.r('head', -0.2, sin(t * 11) * 0.25);
      f.jaw = 0.5 + 0.5 * sin(t * 20);
      m.r('legFR', -max(0, sin(t * 15)) * 0.8);
    } else if (s === 'nap') {
      // paws the ground, head down
      const k = min(1, t / 0.3);
      m.rx = 0.2 * k;
      m.r('head', 0.35 * k);
      m.r('legFR', -0.7 + sin(t * 20) * 0.8);
      m.o('body', 0, -0.03 * k, -0.1 * k);
      m.r('pipa', 0.8 * k);
      f.brow = 2;
      f.bulge = 0.3;
    } else if (s === 'utok') {
      m.rx = 0.16;
      m.r('head', 0.35);
      m.r('pipa', -0.5);
      f.jaw = 0.5;
      f.brow = 2;
    } else if (s === 'brzda') {
      m.rx = -0.22 * clamp(1.4 - t);
      leg(-0.75, -0.75, 0.2);
      f.bulge = clamp(1 - t);
      f.brow = t < 0.8 ? -0.8 : 0.5;
      m.r('head', 0, t > 0.8 ? sin((t - 0.8) * 5) * 0.8 : 0); // where did he go
    } else if (s === 'raketa') {
      m.k = 34;
      m.rx = -0.2 + sin(t * 11) * 0.12;
      m.rz = sin(t * 8) * 0.22;
      m.o('body', 0, 0.1 + abs(sin(t * 12)) * 0.12);
      leg(sin(t * 34) * 1.1, -sin(t * 34) * 1.1);
      f.bulge = 1;
      f.brow = -1.8;
      f.jaw = 1;
      const e = 1 - 0.09 * clamp(t / 3);
      m.s('body', e, e, 1);
    } else if (s === 'toc' || s === 'plac') {
      m.rz = sin(T * 4.5) * 0.24;
      m.rx = cos(T * 3.6) * 0.1;
      leg(0.2, -0.1);
      m.o('body', 0, -0.08);
      f.brow = -1;
      f.open = 0.7;
      f.jaw = 0.4;
    } else if (s === 'leti') {
      m.salto = -t * 6;
      m.mid = 0.6;
      leg(sin(t * 24), -sin(t * 24));
      f.bulge = 1;
      f.brow = -1.8;
      f.jaw = 1;
    } else if (s === 'krade' || s === 'utek') {
      f.brow = 0;
    } else if (s === 'dolu') {
      m.sink = clamp(t / 0.7) * 1.4;
      m.rx = clamp(t / 0.4) * 0.9;
    } else if (s === 'konec') {
      // rolls on its back, four hooves up
      m.k = 26;
      m.rz = PI * clamp(t / 0.35);
      m.o('body', 0, 0);
      m.sink = -0.95 * clamp(t / 0.35) * F.big;
      const k = max(0, 1 - t);
      leg(sin(t * 20) * 0.5 * k, -sin(t * 20) * 0.5 * k);
      f.open = 0.35;
      f.brow = -0.8;
      f.jaw = 0.5;
    }
    if (F.au > 0) {
      f.bulge = 1;
      f.jaw = 1;
    }
  },
});
