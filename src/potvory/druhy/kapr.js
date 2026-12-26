// Christmas carp in wellies. Nobody can hold him for longer than two seconds: catch, pass, catch, pass. Five passes and he is out of breath.
// Quiet traps: slimy hands, the leash slips out of them and the glass too; whoever keeps him too long gets slapped.
import { clamp, dampA } from '../../actors.js';
import { V3 } from '../../actors.js';
import { def } from '../reg.js';
import { PINK } from '../kit.js';
import { kus } from '../kusy.js';
import { bodyOf, ref, other, r2 } from '../boj.js';
const { sin, cos, abs, max, min, PI, hypot } = Math,
  A = V3();
const BACK = 0x6f7a2c,
  SIDE = 0xd6a53a,
  LIP = 0xe8895a,
  BOOT = 0x2f8f3e;
const boot = q => {
  const G = [0.03, 0.27, 0.06];
  q.loft([{ p: [0, 0, 0.05], r: [0.085, 0.15] }, { p: [0, 0.06, 0.045], r: [0.09, 0.15] }, { p: [0, 0.12, 0], r: [0.075, 0.085] }, { p: [0, 0.3, 0], r: [0.085, 0.085] }], { n: 8, col: i => (i ? G : [0.7, 0.66, 0.5]), cap0: true, cap1: true, m: [1.2, 0, 0] });
};
const CATCH = ['hon', 'nap', 'pysk', 'toc', 'plac', 'leti', 'unav', 'zlost'];

def('kapr', {
  n: 'Kapr',
  cls: 'S',
  hp: 46,
  kg: 9,
  v: 110,
  r: 0.36,
  h: 0.95,
  top: 0.42,
  reg: 'lpvsk',
  od: 1,
  time: 50,
  pitch: 0.55,
  main: 'hon',
  clang: 'facka',
  jaw: 0.7,
  lines: {
    zlost: ['Vánoce letos ruším.', 'Do vany nejdu.', 'Já su z Třeboně. Pomalu.'],
    utek: ['Jdu domů. Pěšky.'],
    dovol: ['S dovolením.'],
    pysk: ['Vodu.', 'Moment.'],
  },
  suit: { n: 'Kapr rovnou z vany' },
  build(b) {
    const S = b.suit;
    b.bone('body', null, [0, 0.66, 0]);
    b.bone('head', 'body', [0, 0.68, 0.16]);
    b.bone('jaw', 'head', [0, 0.6, 0.32]).bone('lip', 'head', [0, 0.66, 0.42]);
    b.bone('pink', 'body', [0, 0.52, 0.02]);
    b.bone('t1', 'body', [0, 0.66, -0.26]).bone('t2', 't1', [0, 0.66, -0.46]);
    b.bone('finL', 'body', [0.17, 0.6, 0.06], [0, 0, 0]).bone('finR', 'body', [-0.17, 0.6, 0.06]);
    b.bone('dor', 'body', [0, 0.86, -0.02]);
    b.bone('legL', 'body', [0.09, 0.5, -0.02]).bone('legR', 'body', [-0.09, 0.5, -0.02]);
    b.bone('botL', 'legL', [0.1, 0.3, 0]).bone('botR', 'legR', [-0.1, 0.3, 0]);
    b.bone('d1', 'head', [0.15, 0.76, 0.28]).bone('d2', 'body', [-0.19, 0.7, 0]).bone('d3', 'head', [0, 0.92, 0.2]);
    const c = (i, k, a) => {
      const u = cos(a);
      return u > 0.55 ? BACK : u > -0.1 ? ((i + k) % 2 ? SIDE : 0xc18d2c) : 0xe9cf8a;
    };
    const ring = (z, r, h, w) => ({ p: [0, 0.67, z], r: [r, h], x: [1, 0, 0], z: [0, 1, 0], w });
    b.loft(null, [ring(0.4, 0.08, 0.075, 'head'), ring(0.33, 0.135, 0.135, 'head'), ring(0.2, 0.19, 0.2, 'head'), ring(0.05, 0.215, 0.235, 'body'), ring(-0.12, 0.185, 0.205, 'body'), ring(-0.28, 0.115, 0.14, b.W('body', 't1', 0.6)), ring(-0.42, 0.055, 0.08, 't1')], c, { n: 12, cap0: true, cap1: true, e: 2, m: [1.3, 0, 0], ph: 0 });
    b.ico('pink', [0, 0.535, 0.03], [0.165, 0.12, 0.25], PINK, { m: [1.6, 0.1, 0] });
    // tail, back fin, side fins that work as hands
    for (const s of [1, -1]) {
      b.tri('t2', [0.012 * s, 0.68, -0.4], [0.012 * s, 0.96, -0.68], [0.012 * s, 0.7, -0.6], 0xc9592c);
      b.tri('t2', [-0.012 * s, 0.68, -0.4], [-0.012 * s, 0.7, -0.6], [-0.012 * s, 0.96, -0.68], 0xb34a22);
      b.tri('t2', [0.012 * s, 0.66, -0.4], [0.012 * s, 0.66, -0.6], [0.012 * s, 0.4, -0.66], 0xc9592c);
      b.tri('t2', [-0.012 * s, 0.66, -0.4], [-0.012 * s, 0.4, -0.66], [-0.012 * s, 0.66, -0.6], 0xb34a22);
    }
    b.box('t2', [0, 0.67, -0.45], [0.035, 0.1, 0.12], 0xc9592c);
    b.loft('dor', [{ p: [0, 0.86, -0.04], r: [0.02, 0.2] }, { p: [0, 0.98, -0.08], r: [0.012, 0.14] }, { p: [0, 1.04, -0.14], r: [0.006, 0.04] }], 0x8a6a22, { n: 6, cap0: true, cap1: true });
    for (const [n, s] of [['L', 1], ['R', -1]]) {
      b.loft('fin' + n, [{ p: [s * 0.18, 0.62, 0.06], r: [0.05, 0.02] }, { p: [s * 0.32, 0.56, 0.02], r: [0.09, 0.016] }, { p: [s * 0.42, 0.52, -0.02], r: [0.07, 0.01] }], 0xd2632c, { n: 6, x: [0, 0, 1], z: [0, 1, 0], cap0: true, cap1: true });
      // thin legs in big wellies
      b.tube('leg' + n, [[s * 0.09, 0.52, -0.02], [s * 0.1, 0.3, 0]], [0.045, 0.035], LIP, { n: 6 });
      b.loft('bot' + n, [{ p: [s * 0.11, 0, 0.055], r: [0.09, 0.16] }, { p: [s * 0.11, 0.055, 0.05], r: [0.095, 0.16] }, { p: [s * 0.105, 0.13, 0], r: [0.08, 0.09] }, { p: [s * 0.1, 0.31, 0], r: [0.092, 0.092] }], i => (i ? BOOT : 0xe9dfae), { n: 8, cap0: true, cap1: true, m: [1.4, 0, 0] });
      b.loft('bot' + n, [{ p: [s * 0.1, 0.285, 0], r: [0.1, 0.1] }, { p: [s * 0.1, 0.33, 0], r: [0.1, 0.1] }], 0xf2e05a, { n: 8, cap1: true });
      b.eye(n, 'head', [s * 0.125, 0.79, 0.25], 0.088, { yaw: s * 0.42, pitch: 0.05, iris: 0xe08a1c, ir: 0.72, pr: 0.42, lid: 0x7f7a2c, brow: 0x4a4a1c, bw: 1.7, bh: 0.36, by: 1.22 });
      b.tube('head', [[s * 0.07, 0.6, 0.38], [s * 0.13, 0.55, 0.42], [s * 0.15, 0.5, 0.4]], [0.014, 0.01, 0.005], LIP, { n: 4 }); // whiskers
    }
    // fat lips
    const L = (n, y, h) => b.tube(n, [0, 1, 2, 3, 4, 5, 6].map(i => { const a = (i / 6) * PI - PI / 2; return [sin(a) * 0.095, y + (h > 0 ? cos(a) * 0.02 : -cos(a) * 0.02), 0.36 + cos(a) * 0.09]; }), [0.022, 0.036, 0.04, 0.042, 0.04, 0.036, 0.022], LIP, { n: 6, m: [1.2, 0, 0] });
    L('lip', 0.665, 1);
    L('jaw', 0.615, -1);
    b.ico('head', [0, 0.64, 0.375], [0.07, 0.035, 0.05], 0x3a1016);
    if (S) {
      // straight from the bathtub
      b.ico('head', [0, 0.87, 0.12], [0.2, 0.13, 0.19], 0x8fd6f2, { wob: 0.12, m: [1.2, 0, 0] });
      for (let i = 0; i < 10; i++) b.ico('head', [sin(i * 0.628) * 0.185, 0.82, 0.12 + cos(i * 0.628) * 0.18], 0.035, 0xffffff, { d: 0 });
      b.lathe('body', [[0.4, 0.2, 0.21], [0.44, 0.24, 0.26], [0.52, 0.245, 0.27]], i => (i % 2 ? 0xf6f4ee : 0xe0357a), { n: 10, at: [0, 0.02, -0.02], cap0: false, cap1: false });
    }
    b.plaster('d1', [0.17, 0.72, 0.31], 0.11, 0.5);
    b.plaster('d2', [-0.215, 0.7, 0.02], 0.16, 1);
    b.ico('d3', [0, 0.93, 0.17], [0.06, 0.09, 0.06], 0xff9a8a, { m: [1.2, 0.2, 0] });
  },
  open: F => F.is('unav', 'pysk') || (F.n.x.k || 0) >= 5,
  host: {
    hon(F, dt) {
      if (F.biter()) return caught(F);
      const e = near(F);
      if (!e) return void (F.n.v = 0);
      F.face(e, dt, 6);
      const d = F.dist(e);
      F.move(F.n.yaw, d > 1.1 ? min(3.7, 1.4 + d) * (0.55 + 0.45 * abs(sin(F.t * 9))) : 0, dt);
      if (d < 1.35 && F.sT > 0.6) F.go('nap');
    },
    nap(F, dt) {
      if (F.biter()) return caught(F);
      const e = F.target();
      F.n.v = 0;
      if (e) F.face(e, dt, 8);
      if (F.sT > 0.62) F.go('facka');
    },
    facka(F, dt) {
      F.n.yaw += dt * 17;
      F.move(F.n.x.sy || 0, 0, dt);
      if (F.sT > 0.4) F.go('pysk');
    },
    // a fish on dry land has to breathe sometimes
    pysk(F) {
      if (F.biter()) return caught(F);
      F.n.v = 0;
      if (F.sT > 1.9) F.go('hon');
    },
    unav(F) {
      if (F.biter()) return caught(F);
      F.n.v = 0;
      if (F.sT > 5) {
        F.n.x.k = 3;
        F.go('hon');
      }
    },
    drz(F, dt) {
      const e = F.biter();
      if (e) {
        F.d.last = ref(e);
        F.setTarget(e);
        if (F.sT > ((F.n.x.k || 0) >= 5 ? 3.5 : 2.1)) {
          // slapped with the tail, he is gone
          F.g.hurt(e, { id: 'ocas', dmg: 10, vx: -sin(e.yaw) * 4, vz: -cos(e.yaw) * 4, by: F.n });
          if (!F.n.x.w) F.n.x.w = 1;
          F.fling(sin(e.yaw) * 2.5, 5.5, cos(e.yaw) * 2.5);
        }
        return;
      }
      // released: he flies to the friend
      const a = bodyOf(F.g, F.d.last),
        o = a && other(a),
        d = o ? hypot(o.pos.x - F.pos.x, o.pos.z - F.pos.z) : 99,
        h = F.airH || 0.8;
      let tx = sin(F.n.yaw + 1.57) * -5 + F.pos.x,
        tz = cos(F.n.yaw + 1.57) * -5 + F.pos.z,
        T = 1.05;
      if (a) {
        tx = a.pos.x + sin(a.yaw) * 5;
        tz = a.pos.z + cos(a.yaw) * 5;
      }
      if (o && !o.x.ko && d < 15) {
        T = 0.85 + d * 0.045;
        tx = o.pos.x + (o.vx || 0) * T * 0.8;
        tz = o.pos.z + (o.vz || 0) * T * 0.8;
      }
      F.air = h;
      F.fling((tx - F.pos.x) / T, (1 - h) / T + 5.5 * T, (tz - F.pos.z) / T);
    },
    leti(F, dt) {
      if (F.sT > 0.12 && F.biter()) return caught(F);
      const p = F.n.pos;
      p.x += F.vx * dt;
      p.z += F.vz * dt;
      F.g.W.collide(p, 0.3, max(1, F.air));
      F.n.yaw += dt * 3;
      if (F.sT > 0.12 && F.air <= 0) F.go((F.n.x.k || 0) >= 5 ? 'unav' : 'plac');
    },
  },
  enter: {
    nap(F) {
      F.snd('blub');
      F.snd('nadech');
    },
    facka(F) {
      F.snd('facka');
    },
    pysk(F) {
      F.say('pysk');
      F.snd('blub', { at: 0.4 });
    },
    drz(F) {
      F.snd('cvach');
      F.g.parts.burst(F.pos.clone().setY(F.pos.y + 1), 10, [0.7, 0.9, 1], { v: 1.6, up: 2, s: 0.03 });
    },
    leti(F) {
      F.snd('cvach');
      F.snd('let_', { vol: 0.4 });
    },
    unav(F) {
      F.snd('blub');
      F.snd('blub', { at: 0.7 });
    },
    konec(F) {
      F.snd('blub');
      F.snd('facka', { at: 0.15 });
    },
  },
  tick(F, dt, g) {
    const e = F.biter();
    F.airH = 0;
    if (e && !F.is('konec', 'dolu') && F.m) {
      // in the arms or in the teeth, on every phone at once
      if (e.kind === 'dog') {
        e.a.mouth(A);
        F.airH = max(0.05, A.y - F.pos.y - 0.62);
      } else {
        A.set(e.pos.x + sin(e.yaw) * 0.42, 0, e.pos.z + cos(e.yaw) * 0.42);
        F.airH = 0.55 + e.air;
      }
      F.n.pos.x = A.x;
      F.n.pos.z = A.z;
      F.n.yaw = e.yaw + PI / 2;
      F.air = F.airH;
      if (e.kind === 'owner' && !e.a.do) {
        e.swT = 0.17;
        e.swP = (e.swP || V3()).set(A.x, F.pos.y + F.airH + 0.5, A.z);
      }
      if ((F.d.sn = (F.d.sn || 0) - dt) < 0) {
        F.d.sn = 0.21;
        F.snd('cvach', { vol: 0.5 });
      }
    }
    if (F.n.x.w && !F.d.w) {
      F.d.w = 1;
      const m = kus('holinka', boot);
      g.kusy.add(m, F.pos.clone().setY(F.pos.y + 0.9), { vx: 1.6, vy: 4, vz: -1, sp: [5, 2, 3], life: 60, rest: 0.02 });
    }
  },
  strike(F, e) {
    const d = F.dist(e);
    if (F.s === 'facka' && F.sT < 0.34 && d < 1.45 && e.air < 0.8) return { vx: ((e.pos.x - F.pos.x) / (d || 1)) * 4.6, vz: ((e.pos.z - F.pos.z) / (d || 1)) * 4.6 };
  },
  hit(F, o, g, front) {
    if ((F.n.x.k || 0) >= 5 || F.is('unav', 'plac', 'toc', 'pysk', 'leti')) return { w: 'pink', d: o.dmg * 1.3 };
    return front ? { w: 'clang', d: 0 } : { w: 'back', d: o.dmg * 0.4 };
  },
  onHit(F, m) {
    if (F.is('unav', 'pysk', 'plac', 'toc') && m.d >= 10) {
      F.fling(m.vx * 2.2, 5.6, m.vz * 2.2); // a kick sends him up, belly to the sky
      return true;
    }
  },
  bite: {
    carry: 1,
    can(F, e) {
      if (!F.is(...CATCH) || F.biter() || (F.d.from === e && F.s === 'leti' && F.sT < 0.45)) return false;
      const d = F.dist(e);
      if ((F.n.x.k || 0) >= 5 && e.kind === 'owner') return false; // out of breath: now it is time to hit
      return F.s === 'leti' ? d < 2.1 && F.air < 2.5 : d < 1.5;
    },
    on(F, e, g) {
      F.d.from = e;
      e.x.sliz = 1;
      e.slT = 10;
    },
    off() {},
  },
  // ---------- the look ----------
  pose(m, F) {
    const s = F.s,
      t = F.sT,
      T = m.t,
      f = m.face,
      v = abs(m.v),
      go = clamp(v / 2),
      w = T * 13;
    f.open = 0.92;
    f.brow = 1;
    f.bulge = 0;
    f.jaw = 0.25 + 0.25 * max(0, sin(T * 4));
    f.browUp = 0;
    m.k = 18;
    m.s('botL', F.n.x.w ? 0.001 : 1);
    m.o('body', 0, abs(sin(w)) * 0.1 * go);
    m.rz = sin(w) * 0.2 * go;
    m.r('legL', sin(w) * 1 * go);
    m.r('legR', -sin(w) * 1 * go);
    m.r('t1', 0, sin(w * 0.5 + 1) * (0.16 + 0.3 * go));
    m.r('t2', 0, sin(w * 0.5) * (0.2 + 0.4 * go));
    m.r('finL', 0, 0, sin(T * 8) * 0.3 + 0.2);
    m.r('finR', 0, 0, -sin(T * 8) * 0.3 - 0.2);
    m.r('body', -0.12);
    if (s === 'ven') {
      const k = clamp((t - 0.1) / 0.45);
      m.sink = (1 - k * k * (3 - 2 * k)) * 1.2;
      m.r('body', -1.1 * (1 - clamp((t - 0.6) / 0.3)));
      m.r('t1', 0, sin(t * 30) * 0.6);
      f.jaw = 1;
      f.bulge = 1;
    } else if (s === 'zlost') {
      m.r('finL', 0, 0, -0.7);
      m.r('finR', 0, 0, 0.7);
      m.r('legR', -max(0, sin(t * 17)) * 0.6);
      m.r('body', -0.25, sin(t * 10) * 0.14);
    } else if (s === 'nap') {
      // cheeks full, tail cocked
      const k = min(1, t / 0.45);
      m.k = 13;
      m.s('head', 1 + 0.28 * k, 1 + 0.14 * k, 1);
      m.r('t1', -0.5 * k, 1 * k);
      m.r('t2', -0.4 * k, 0.8 * k);
      m.r('body', 0.2 * k, -0.7 * k);
      f.bulge = k;
      f.jaw = 0;
      f.brow = 1.6;
    } else if (s === 'facka') {
      m.k = 34;
      m.r('t1', 0, -1);
      m.r('t2', 0, -1);
      m.r('body', 0.35);
      m.r('legL', 0.4);
      m.r('legR', -0.6);
      f.jaw = 0.2;
    } else if (s === 'pysk' || s === 'toc') {
      const k = max(0, sin(t * 7));
      m.r('body', -0.35 + k * 0.12);
      m.s('head', 1 + k * 0.1);
      m.r('finL', 0, 0, 0.9);
      m.r('finR', 0, 0, -0.9);
      f.jaw = k;
      f.brow = -0.9;
      f.bulge = 0.4 * k;
      m.r('t2', 0.6);
      if (s === 'toc') m.rz = sin(T * 5) * 0.25;
    } else if (s === 'drz') {
      // thrashing like mad
      const k = 0.6 + 0.4 * clamp(t / 1.6);
      m.k = 40;
      m.r('body', sin(T * 26) * 0.3 * k, sin(T * 31) * 0.55 * k, 0);
      m.r('t1', 0, -sin(T * 31) * 1 * k);
      m.r('t2', 0, -sin(T * 31 - 0.8) * 1 * k);
      m.r('legL', sin(T * 28) * 0.9);
      m.r('legR', -sin(T * 28) * 0.9);
      m.rz = 0.5 * sin(T * 13) * k;
      f.jaw = 1;
      f.bulge = 1;
      f.brow = t > 1.4 ? 1.8 : -1;
      if (t > 1.4) m.s('head', 1.2);
    } else if (s === 'leti') {
      // belly to the sky, everybody sees the pink
      m.rx = 0;
      m.salto = t * 7;
      m.mid = 0.66;
      m.k = 30;
      m.r('t1', 0, sin(T * 28) * 0.8);
      m.r('t2', 0, sin(T * 28 - 1) * 0.9);
      m.r('legL', sin(T * 24));
      m.r('legR', -sin(T * 24));
      m.r('finL', 0, 0, sin(T * 30) * 1.2);
      m.r('finR', 0, 0, -sin(T * 30) * 1.2);
      f.jaw = 1;
      f.bulge = 1;
      f.brow = -1.6;
    } else if (s === 'plac' || s === 'unav' || s === 'konec') {
      m.salto = PI;
      m.mid = 0.42;
      m.k = 26;
      const k = s === 'konec' ? max(0, 1 - t) : max(0, sin(T * 6));
      m.r('t1', 0.25 * k, sin(T * 9) * 0.3 * k);
      m.r('t2', 0.5 * k);
      m.r('legL', 0.25 + sin(T * 5) * 0.3 * k);
      m.r('legR', -0.1 - sin(T * 5) * 0.3 * k);
      m.r('finL', 0, 0, 0.8);
      m.r('finR', 0, 0, -0.8);
      f.jaw = k;
      f.brow = -1.2;
      f.open = s === 'konec' ? 0.45 : 0.7;
      if (s !== 'plac') m.o('body', 0, -0.02 + sin(T * 6) * 0.01 * k);
    } else if (s === 'krade' || s === 'utek') {
      m.r('body', 0.2);
    } else if (s === 'dolu') {
      m.sink = clamp(t / 0.7) * 1.3;
      m.r('body', clamp(t / 0.3) * 1.5);
      m.r('t1', 0, sin(t * 26) * 0.6);
    }
    if (F.au > 0) {
      f.bulge = 1;
      f.jaw = 1;
    }
  },
});

function near(F) {
  const e = F.target();
  return e && !e.x.ko && F.dist(e) < 34 ? e : F.nearest(34);
}
function caught(F) {
  const e = F.biter(),
    l = F.d.last,
    x = F.n.x;
  // only a pass between two different friends counts
  if (l && e && F.s === 'leti' && (l[0] !== e.team.id || l[1] !== (e.kind === 'dog' ? 1 : 0))) {
    x.k = min(5, (x.k || 0) + 1);
    F.hp = max(6, F.hp - 3);
  }
  F.go('drz');
}
