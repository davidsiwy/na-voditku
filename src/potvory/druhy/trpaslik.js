// Garden gnome. The dog hangs on his rubber beard, the owner bonks the bald head; every bonk drives him into the lawn like a nail.
// Quiet traps: his lost hat makes you a colleague; the beard is rubber, let go when it is stretched; pull too long and it tears off.
import { clamp, wrap, dampA } from '../../actors.js';
import { def } from '../reg.js';
import { PINK } from '../kit.js';
import { hatDraw, wear } from '../ozdoby.js';
import { kus } from '../kusy.js';
const { sin, cos, abs, max, min, PI } = Math;
const SKIN = 0xe59a78,
  RED = 0xd8281e,
  BLUE = 0x2b62ad,
  WHITE = 0xf4f1ea;
const ushanka = q => {
  q.loft([{ p: [0, -0.02, 0], r: [0.25, 0.25] }, { p: [0, 0.1, 0], r: [0.27, 0.27] }, { p: [0, 0.2, 0], r: [0.22, 0.22] }], { n: 9, col: [0.16, 0.09, 0.05], cap0: true, cap1: true, wob: 0.16 });
  q.box([0, 0.11, 0.24], [0.3, 0.17, 0.08], [0.24, 0.14, 0.08]);
  for (const s of [1, -1]) q.box([s * 0.26, -0.1, 0], [0.07, 0.26, 0.17], [0.2, 0.115, 0.065]);
};
const BITABLE = ['hon', 'nap', 'smich', 'zlost', 'toc', 'plac', 'zatl', 'zapich', 'drz', 'toci'];

def('trpaslik', {
  n: 'Trpaslík',
  cls: 'S',
  hp: 84,
  kg: 14,
  v: 90,
  r: 0.34,
  h: 0.95,
  top: 0.75,
  reg: 'lvps',
  od: 0,
  time: 50,
  pitch: 1.5,
  main: 'hon',
  clang: 'tuk',
  jaw: 0.5,
  konecT: 1.7,
  fallDmg: 7,
  lines: {
    zlost: ['Kdo mi kope do trávníku?', 'Já tu spal. Od roku osmdesát.', 'Tady se nekope.'],
    stydi: ['Nekoukej na mě.', 'Dej ho sem.'],
    smich: ['Další.', 'A lež.'],
    dovol: ['S dovolením.'],
    utek: ['Mám padla.', 'Jdu si stěžovat.'],
    kolega: ['Čau, kolego.', 'Dobrý. Ty jo, on ne.'],
  },
  suit: { n: 'Trpaslík z Karlova mostu' },
  build(b) {
    const S = b.suit;
    b.bone('body', null, [0, 0.42, 0]);
    b.bone('legL', 'body', [0.13, 0.27, 0]).bone('legR', 'body', [-0.13, 0.27, 0]);
    b.bone('head', 'body', [0, 0.64, 0]);
    b.bone('hat', 'head', [0, 0.86, 0]).bone('pink', 'head', [0, 0.82, -0.01]);
    b.bone('b1', 'head', [0, 0.66, 0.16]).bone('b2', 'b1', [0, 0.48, 0.24]).bone('b3', 'b2', [0, 0.28, 0.25]);
    b.bone('armL', 'body', [0.25, 0.55, 0]).bone('handL', 'armL', [0.36, 0.38, 0.06]);
    b.bone('armR', 'body', [-0.25, 0.55, 0]).bone('handR', 'armR', [-0.36, 0.38, 0.06]);
    b.bone('jaw', 'head', [0, 0.66, 0.16]);
    b.bone('d1', 'head', [0, 0.72, 0.2]).bone('d2', 'body', [0, 0.45, 0.25]).bone('d3', 'pink', [0.08, 1, 0.03]);
    // body like a pear, belt, buttons
    b.lathe('body', [[0.16, 0.2], [0.24, 0.29], [0.36, 0.33], [0.44, 0.31], [0.56, 0.25], [0.64, 0.17]], i => (i < 1 ? 0x6b4423 : S ? 0x3a7d44 : BLUE), { n: 11 });
    b.lathe('body', [[0.33, 0.342], [0.4, 0.335]], 0x3a2416, { n: 11 });
    b.box('body', [0, 0.365, 0.335], [0.12, 0.09, 0.03], 0xf2c21c, { m: [1.6, 0.05, 0] });
    if (S) b.box('body', [0, 0.52, 0.29], [0.2, 0.12, 0.02], 0xf4f2ec); // T-shirt print
    for (const [n, s] of [['L', 1], ['R', -1]]) {
      b.tube('leg' + n, [[s * 0.13, 0.27, 0], [s * 0.14, 0.12, 0.01]], [0.1, 0.09], 0x6b4423, { n: 7 });
      b.loft('leg' + n, [{ p: [s * 0.14, 0, 0.05], r: [0.1, 0.17] }, { p: [s * 0.14, 0.07, 0.04], r: [0.105, 0.17] }, { p: [s * 0.14, 0.13, 0.01], r: [0.085, 0.1] }, { p: [s * 0.14, 0.17, 0], r: [0.1, 0.1] }], 0x241c18, { n: 8, cap0: true, cap1: true, m: [0.8, 0, 0] });
      b.tube('arm' + n, [[s * 0.23, 0.56, 0], [s * 0.33, 0.47, 0.02], [s * 0.36, 0.39, 0.05]], [0.09, 0.08, 0.075], S ? 0x3a7d44 : BLUE, { n: 7 });
      b.tube('hand' + n, [[s * 0.355, 0.41, 0.045], [s * 0.365, 0.37, 0.06]], [0.085, 0.085], WHITE, { n: 7 });
      b.ico('hand' + n, [s * 0.37, 0.31, 0.07], [0.08, 0.075, 0.085], SKIN);
      b.ico('hand' + n, [s * 0.32, 0.33, 0.12], [0.035, 0.035, 0.045], SKIN);
    }
    // head: cheeks, potato nose, ears
    b.ico('head', [0, 0.76, 0], [0.225, 0.2, 0.205], SKIN, { wob: 0.03 });
    b.ico('head', [0, 0.715, 0.245], [0.088, 0.078, 0.085], 0xe4664f, { m: [0.6, 0, 0] });
    for (const s of [1, -1]) {
      b.ico('head', [s * 0.14, 0.7, 0.14], [0.07, 0.055, 0.06], 0xe8856a);
      b.ico('head', [s * 0.235, 0.76, -0.01], [0.04, 0.065, 0.05], SKIN);
      b.eye(s > 0 ? 'L' : 'R', 'head', [s * 0.085, 0.8, 0.165], 0.066, { yaw: s * 0.12, iris: 0x2f7d5a, lid: 0xd98a68, brow: WHITE, bw: 2.1, bh: 0.62, by: 1.2 });
      // moustache
      b.loft('jaw', [{ p: [s * 0.01, 0.668, 0.235], r: [0.02, 0.03] }, { p: [s * 0.09, 0.65, 0.22], r: [0.045, 0.045] }, { p: [s * 0.19, 0.67, 0.14], r: [0.012, 0.012] }], WHITE, { n: 6, x: [0, 1, 0], z: [0, 0, 1], cap0: true, cap1: true });
    }
    // white hair ring, the pink bald head under the hat
    b.lathe('head', [[0.79, 0.235, 0.215], [0.86, 0.225, 0.205]], WHITE, { n: 11, at: [0, 0, -0.012], skip: (i, k) => k > 8 || k < 1 });
    b.ico('pink', [0, 0.85, -0.005], [0.2, 0.17, 0.19], PINK, { m: [1.5, 0.12, 0] });
    b.ico('d3', [0.09, 1.0, 0.04], [0.065, 0.075, 0.065], 0xffa0c8, { m: [1.5, 0.2, 0] });
    b.plaster('d3', [0.09, 1.02, 0.1], 0.12, 0.6);
    // rubber beard, a soft chain of three
    b.loft(null, [
      { p: [0, 0.68, 0.13], r: [0.17, 0.08], w: 'head' },
      { p: [0, 0.6, 0.19], r: [0.185, 0.095], w: [[b.ix.b1, 1]] },
      { p: [0, 0.48, 0.24], r: [0.165, 0.09], w: [[b.ix.b1, 0.4], [b.ix.b2, 0.6]] },
      { p: [0, 0.36, 0.26], r: [0.12, 0.075], w: [[b.ix.b2, 0.8], [b.ix.b3, 0.2]] },
      { p: [0, 0.24, 0.26], r: [0.075, 0.055], w: [[b.ix.b3, 1]] },
      { p: [0, 0.13, 0.24], r: [0.015, 0.012], w: [[b.ix.b3, 1]] },
    ], WHITE, { n: 9, cap0: true, cap1: true, wob: 0.09 });
    // hat
    const hx = (S ? ushanka : hatDraw(RED));
    const q0 = b.q,
      w = b.W('hat'),
      sh = { box: (at, s, c, _w, o) => b.box('hat', [at[0], at[1] + 0.86, at[2]], s, c, o), loft: (R, o) => b.loft('hat', R.map(r => ({ ...r, p: [r.p[0], r.p[1] + 0.86, r.p[2]] })), o.col, o) };
    hx(sh, q0, w);
    if (S) {
      // selfie stick with a phone
      b.tube('handR', [[-0.37, 0.31, 0.1], [-0.42, 0.62, 0.62]], 0.013, 0x2a2a2e, { n: 5 });
      b.box('handR', [-0.42, 0.68, 0.64], [0.2, 0.12, 0.025], 0x18181c, { m: [1.4, 0, 0] });
      b.box('handR', [-0.42, 0.68, 0.625], [0.17, 0.1, 0.01], 0x7fd0ff, { m: [0, 0.8, 0] });
    }
    // plaster figure: cracks on the cheek and belly
    b.crack('d1', [[0.05, 0.86, 0.2], [0.1, 0.76, 0.212], [0.07, 0.7, 0.222], [0.12, 0.63, 0.2]], 0.018, 0x5a2416);
    b.crack('d2', [[0.12, 0.58, 0.3], [0.03, 0.5, 0.33], [0.1, 0.42, 0.345], [-0.05, 0.3, 0.35]], 0.03, 0xe9dcc8);
  },
  open(F) {
    return !!F.n.x.c && (F.is('zatl', 'stydi', 'drz') || !!F.biter());
  },
  // ---------- the brain ----------
  host: {
    hon(F, dt) {
      if (F.biter()) return F.go('drz');
      let e = F.target();
      const free = q => q && !q.x.ko && F.dist(q) < 30 && !q.x.cepice;
      if (!free(e)) {
        const o = e && (e.kind === 'dog' ? e.team.owner : e.team.dog);
        e = free(o) ? o : F.g.ents.find(q => free(q) && F.dist(q) < 14);
      }
      if (!e) {
        // everybody around is a colleague
        F.n.v = 0;
        const c = F.nearest(8);
        if (c && !F.f1) {
          F.f1 = 1;
          F.g.potSend({ k: 'potvory:rekni', i: F.n.i, s: 'kolega' });
        }
        if (c) F.face(c, dt, 5);
        return;
      }
      F.face(e, dt, 7);
      const d = F.dist(e);
      F.move(F.n.yaw, d > 1.35 ? min(3.5, 1.2 + d) * (F.sT < 0.3 ? 0.4 : 1) : 0, dt);
      if (d < 1.55 && F.sT > 0.5) F.go('nap');
    },
    nap(F, dt) {
      if (F.biter()) return F.go('drz');
      const e = F.target();
      if (e && F.sT < 0.4) F.face(e, dt, 12);
      F.move(F.n.yaw, -0.9, dt);
      if (F.sT > 0.62) F.go('utok');
    },
    utok(F, dt) {
      F.move(F.n.yaw, 7.2, dt);
      if (F.sT > 0.36) F.go(F.g.ents.some(e => e.down > 0.2 && F.dist(e) < 3) ? 'smich' : 'zapich');
    },
    // he missed, his hat is stuck in the lawn
    zapich(F) {
      F.n.v = 0;
      if (F.sT > 1.7) F.go('hon');
    },
    smich(F, dt) {
      if (F.biter()) return F.go('drz');
      F.n.v = 0;
      if (F.sT > 1.1) F.go('hon');
    },
    drz(F, dt) {
      const e = F.biter();
      F.n.v = 0;
      if (!e) return F.go('zlost');
      F.setTarget(e);
      F.n.yaw = dampA(F.n.yaw, F.ang(e), 5, dt);
      const sr = e.x.sr || 0;
      if (F.sT > (sr > 0.3 ? 3.4 : 2.1)) F.go('toci');
    },
    toci(F, dt) {
      const e = F.biter();
      if (!e) return F.go('toc', 1.5);
      const w = min(11, 2 + F.sT * 7.5);
      F.n.yaw += w * dt;
      F.n.v = 0;
      if (F.sT > 1.9) F.go('toc', 2.6);
    },
    // driven into the ground
    zatl(F) {
      F.n.v = 0;
      if (F.sT > (F.p >= 3 ? 0.8 : 1.5)) F.go('vysko');
    },
    vysko(F) {
      if (F.sT > 0.5) F.go('hon');
    },
    stydi(F, dt) {
      F.n.v = 0;
      if (F.sT > 3) F.go('hon');
    },
  },
  enter: {
    nap(F) {
      F.snd('nadech');
    },
    utok(F) {
      F.snd('bruci', { p: 1.6 });
    },
    zapich(F, g) {
      F.snd('dup');
      F.dust(10, 1.4);
    },
    smich(F) {
      F.say('smich');
      F.snd('bruci', { p: 2 });
    },
    drz(F) {
      F.snd('guma', { p: 0.4 });
    },
    zatl(F) {
      F.dust(8, 1.2);
      F.snd('tuk', { p: 1 - (F.d.zk = min(4, (F.d.zk || 0) + 1)) * 0.07 });
    },
    vysko(F, g) {
      F.d.zk = 0;
      F.snd('ven', { p: 1.4 });
      F.dust(14, 2.2);
    },
    stydi(F) {
      F.say('stydi');
    },
    konec(F, g) {
      F.snd('tuk', { p: 0.6 });
      F.snd('hvezdy', { at: 0.5 });
      F.dust(14, 2);
    },
  },
  tick(F, dt, g) {
    // hat and beard fly off once, on every phone
    const x = F.n.x,
      D = F.d,
      a = F.m;
    if (x.c && !D.c) {
      D.c = 1;
      if (a) {
        const S = F.o.suit,
          m = kus(S ? 'usanka' : F.o.gold ? 'cepiceG' : 'cepiceT', S ? ushanka : hatDraw(F.o.gold ? 0xffc62a : RED));
        m.scale.setScalar(F.big);
        g.kusy.add(m, a.headTop().setY(F.pos.y + F.air + 0.9 * F.big), {
          vx: (Math.random() - 0.5) * 2,
          vy: 7,
          vz: (Math.random() - 0.5) * 2,
          sp: [6, 3, 5],
          para: 1,
          life: 40,
          touch(e) {
            if (e.x.cepice) return false;
            wear(e, 'cepice', 90);
            F.snd('blub');
            return true;
          },
        });
      }
    }
    if (x.b && !D.b) {
      D.b = 1;
      F.snd('prak');
      const e = F.biter() || g.ents.find(q => q.kind === 'dog' && F.dist(q) < 3);
      if (e && e.mine) {
        wear(e, 'vous', 60);
        delete e.x.kg;
      }
    }
    if (F.s === 'toci' && F.sT > 0.35) {
      const k = min(1, F.sT);
      if ((D.w = (D.w || 0) - dt) < 0) {
        D.w = 0.34 - k * 0.16;
        F.snd('prak', { vol: 0.25 });
        F.dust(3, 1.3);
      }
    }
  },
  strike(F, e, g) {
    const d = F.dist(e),
      dx = (e.pos.x - F.pos.x) / (d || 1),
      dz = (e.pos.z - F.pos.z) / (d || 1);
    if (F.s === 'utok' && d < F.r + 0.5 && e.air < 0.7 && !e.x.cepice) return { vx: sin(F.n.yaw) * 5, vz: cos(F.n.yaw) * 5 };
    if (F.s === 'vysko' && F.sT < 0.2 && d < 1.35) return { vx: dx * 4.5, vz: dz * 4.5 };
    // the flying friend is a club
    if (F.s === 'toci' && F.sT > 0.5 && d < 2.1 && abs(wrap(F.ang(e) - F.n.yaw)) < 0.7) return { vx: cos(F.n.yaw) * 6, vz: -sin(F.n.yaw) * 6 };
  },
  hit(F, o, g, front) {
    const x = F.n.x;
    if (F.is('leti', 'plac', 'toc') && !x.c) return { w: 'pink', d: o.dmg * 1.2, m: { c: 1 } };
    if (F.open()) return { w: 'pink', d: o.dmg * 1.4, m: { z: 1 } };
    if (F.biter()) return { w: 'nic', d: 2, m: { c: 1 } }; // the hat comes off first
    if (F.s === 'zapich') return { w: 'back', d: o.dmg * 0.8 };
    if (!front) return x.c ? { w: 'pink', d: o.dmg, m: { z: 1 } } : { w: 'back', d: o.dmg * 0.5 };
    return { w: 'clang', d: 0 };
  },
  onHit(F, m, e, g) {
    const x = F.n.x;
    if (m.m && m.m.c) x.c = 1;
    if (m.w === 'pink' && F.s !== 'leti') {
      // the third bonk is the last one for now, then he comes out like a cork
      if (F.s !== 'zatl' || F.p < 3) F.go('zatl', ((F.s === 'zatl' && F.p) || 0) + 1);
      return true;
    }
    if (F.s === 'zapich' && m.d) {
      F.fling(m.vx * 3, 5.5, m.vz * 3);
      return true;
    }
  },
  land(F) {
    F.n.x.c = 1;
    return false;
  },
  // ---------- teeth ----------
  bite: {
    can: (F, e) => !F.n.x.b && F.is(...BITABLE) && !F.biter() && F.dist(e) < F.r + 1.35,
    at: (F, o) => F.m.at('b3', [0, 0.16, 0.26], o),
    out(F, e) {
      const w = F.s === 'toci' ? min(1, F.sT * 1.4) : 0;
      return { a: F.n.yaw - w * 0.25, up: w * 0.5, sl: -w * 0.35 };
    },
    pull(F, e, dt, g) {
      const I = e.in,
        a = F.n.yaw,
        out = F.is('drz', 'zatl', 'toc') && I.m > 0.25 && I.x * sin(a) + I.z * cos(a) > 0.25,
        s0 = e.x.sr || 0;
      e.x.sr = Math.round(clamp(s0 + (out ? dt * 1.15 : -dt * 2)) * 100) / 100;
      if (out && (e.guT = (e.guT || 0) - dt) < 0) {
        e.guT = 0.17;
        F.snd('guma', { p: e.x.sr });
      }
      e.teT = e.x.sr >= 1 ? (e.teT || 0) + dt : 0;
      if (e.teT > 1.5) {
        e.teT = 0;
        g.potHost({ k: 'potvory:kus', i: F.n.i, a: 'trh' });
      }
    },
    jerk(F, e, g) {
      g.potHost({ k: 'potvory:kus', i: F.n.i, a: 'prak', s: 0.75, up: 1 });
      e.x.sr = 0;
    },
    off(F, e, g, o) {
      if (F.s === 'toci') g.hurt(e, { id: 'kolotoc', dmg: 0, vx: cos(F.n.yaw) * 7, vz: -sin(F.n.yaw) * 7, vy: 4.5, by: F.n });
      else if (o.sr > 0.45 && F.is('drz', 'zatl', 'toc')) g.potHost({ k: 'potvory:kus', i: F.n.i, a: 'prak', s: o.sr });
    },
  },
  // host: what the dog did with him
  piece(F, o, e, g) {
    if (o.a === 'prak' && !F.is('leti', 'konec')) {
      const w = e && e.team.owner,
        a = F.n.yaw,
        up = 6.4 + o.s * 2.2,
        T = (2 * up) / 11;
      let vx = o.up ? 0 : sin(a) * 4 * o.s,
        vz = o.up ? 0 : cos(a) * 4 * o.s;
      // he likes to fly to the one who can bat him
      if (w && !w.x.ko && F.dist(w) < 9) {
        vx = ((w.pos.x + sin(w.yaw) * 0.7 - F.pos.x) / T) * 0.95;
        vz = ((w.pos.z + cos(w.yaw) * 0.7 - F.pos.z) / T) * 0.95;
      }
      F.n.x.c = 1;
      F.thrower = e;
      F.fling(vx, up, vz);
    }
    if (o.a === 'trh' && !F.n.x.b) {
      F.n.x.b = 1;
      F.n.x.c = 1;
      F.hp = max(1, F.hp - 10);
      F.go('stydi');
    }
  },
  // ---------- the look ----------
  pose(m, F, dt) {
    const s = F.s,
      t = F.sT,
      T = m.t,
      f = m.face,
      v = abs(m.v),
      e = F.biter(),
      sr = e ? e.x.sr || 0 : 0;
    f.open = 1;
    f.brow = 1;
    f.bulge = 0;
    f.jaw = 0;
    f.browUp = 0;
    m.k = 18;
    const w = T * 11,
      go = clamp(v / 2);
    // waddle
    m.rz = sin(w) * 0.17 * go;
    m.r('legL', sin(w) * 0.8 * go);
    m.r('legR', -sin(w) * 0.8 * go);
    m.o('body', 0, abs(sin(w)) * 0.05 * go);
    m.r('armL', -0.5 - 0.5 * sin(w) * go, 0, 0.35);
    m.r('armR', -0.5 + 0.5 * sin(w) * go, 0, -0.35);
    m.r('hat', sin(w * 0.5) * 0.06, 0, sin(w) * 0.09 * go);
    m.r('b1', 0.05 + sin(T * 3) * 0.04 - go * 0.15, 0, sin(w) * 0.1 * go);
    m.s('hat', F.n.x.c ? 0.001 : 1);
    if (F.n.x.b) for (const b of ['b1', 'b2', 'b3']) m.s(b, 0.12, 0.12, 0.12);
    if (s === 'ven') {
      const k = clamp((t - 0.15) / 0.45);
      m.sink = (1 - k * k * (3 - 2 * k)) * 1.45;
      m.rx = -0.1;
      m.r('head', -0.3);
      f.bulge = 1;
      m.r('armL', 0, 0, 1.6);
      m.r('armR', 0, 0, -1.6);
      if (t > 0.6) m.r('body', 0, sin(t * 26) * 0.16); // shakes the soil off
    } else if (s === 'zlost') {
      // stamps, fists on the hips
      m.r('legR', -max(0, sin(t * 17)) * 0.7);
      m.r('armL', 0.3, 0, 0.9);
      m.r('armR', 0.3, 0, -0.9);
      m.r('handL', 0, 0, -1.4);
      m.r('handR', 0, 0, 1.4);
      m.r('head', 0.12, sin(t * 9) * 0.15);
    } else if (s === 'nap') {
      const k = min(1, t / 0.45);
      m.k = 13;
      m.rx = -0.42 * k;
      m.s('body', 1 + 0.12 * k, 1 - 0.1 * k, 1 + 0.12 * k);
      m.r('armL', 0.9 * k, 0, 0.5);
      m.r('armR', 0.9 * k, 0, -0.5);
      m.r('head', 0.3 * k);
      f.bulge = k;
      f.brow = 1.5;
    } else if (s === 'utok') {
      m.k = 34;
      m.rx = 1.05;
      m.r('head', 0.4);
      m.o('body', 0, 0.1, 0);
      m.r('armL', 1.6, 0, 0.3);
      m.r('armR', 1.6, 0, -0.3);
      m.r('legL', 0.7);
      m.r('legR', -0.4);
    } else if (s === 'zapich') {
      // upside down on the tip of the hat, boots in the air
      const u = clamp((t - 1.4) / 0.25),
        k = 1 - u;
      m.salto = 2.75 * k;
      m.mid = 0.55;
      m.k = 26;
      m.o('body', 0, 0.12 * k);
      m.r('legL', sin(t * 24) * 0.75 * k);
      m.r('legR', -sin(t * 24) * 0.75 * k);
      m.r('armL', 0, 0, 1.9 * k);
      m.r('armR', 0, 0, -1.9 * k);
      m.r('b1', -2.6 * k);
      f.bulge = 1;
      f.brow = -1;
    } else if (s === 'smich') {
      m.rx = -0.2;
      m.r('head', -0.25 + sin(t * 24) * 0.09);
      m.o('body', 0, abs(sin(t * 12)) * 0.04);
      m.r('armL', -0.4, 0, -0.3);
      m.r('armR', -0.4, 0, 0.3);
      f.jaw = 0.8;
      f.brow = 0.4;
      f.open = 0.5;
    } else if (s === 'drz' || s === 'toc' || s === 'toci' || s === 'zatl') {
      if (e) {
        // the rubber
        m.r('b1', -1.42);
        m.r('b2', -0.05, sin(T * 23) * 0.12);
        m.o('b2', 0, -0.05 - sr * 0.42, 0);
        m.o('b3', 0, -0.05 - sr * 0.62, 0);
        m.s('b2', 1 - sr * 0.3, 1, 1 - sr * 0.3);
        m.s('b3', 1 - sr * 0.15, 1, 1);
        m.r('head', 0.18 + sr * 0.3, sin(T * 21) * 0.12);
        f.bulge = 0.6 + sr * 0.6;
        f.brow = 0.6 - sr * 1.6;
        m.rx = -0.16 - sr * 0.22;
        m.r('armL', -1.3 + sin(T * 19) * 0.5, 0, 0.9);
        m.r('armR', -1.3 - sin(T * 19) * 0.5, 0, -0.9);
      }
      if (s === 'toci') {
        const k = min(1, t * 1.3);
        m.rx = -0.3 * k;
        m.r('b1', -0.25 * k);
        m.r('armL', -0.4, 0, 0.5);
        m.r('armR', -0.4, 0, -0.5);
        m.r('legL', sin(t * 30) * 0.5);
        m.r('legR', -sin(t * 30) * 0.5);
        f.brow = 1.6;
        f.jaw = 0.5;
      }
      if (s === 'toc') {
        m.rz = sin(T * 5) * 0.24;
        m.rx = cos(T * 4) * 0.16;
        f.brow = -0.8;
        f.open = 0.75;
      }
      if (s === 'zatl') {
        const k = [0, 0.16, 0.3, 0.42][F.p || 1],
          t0 = F.p >= 3 ? 0.2 : 0.9,
          wu = clamp((t - t0) / 0.5);
        m.sink = k * F.big;
        m.k = 30;
        if (!e) {
          m.r('armL', -0.3 + sin(t * 30) * 0.4, 0, 1.5);
          m.r('armR', -0.3 - sin(t * 30) * 0.4, 0, -1.5);
        }
        f.brow = -1.2 + wu * 3;
        f.bulge = 1;
        f.jaw = 0.7;
        m.s('body', 1 + wu * 0.22, 1 - wu * 0.06, 1 + wu * 0.22);
        m.rz = sin(T * 40) * 0.05 * wu;
      }
    } else if (s === 'vysko') {
      m.sink = 0;
      m.o('body', 0, sin(clamp(t / 0.5) * PI) * 0.7);
      m.r('armL', 0, 0, 1.9);
      m.r('armR', 0, 0, -1.9);
      f.jaw = 1;
    } else if (s === 'leti') {
      m.salto = t * 9;
      m.mid = 0.5;
      m.r('armL', sin(t * 20), 0, 1.7);
      m.r('armR', -sin(t * 20), 0, -1.7);
      m.r('legL', sin(t * 22) * 0.9);
      m.r('legR', -sin(t * 22) * 0.9);
      m.r('b1', -1 + sin(t * 9) * 0.9);
      f.bulge = 1;
      f.brow = -1.4;
      f.jaw = 1;
    } else if (s === 'plac') {
      m.k = 40;
      m.rx = 1.5;
      m.o('body', 0, -0.2, 0);
      m.s('body', 1.2, 1, 0.7);
      m.r('armL', 0, 0, 1.6);
      m.r('armR', 0, 0, -1.6);
      f.open = 0.3;
    } else if (s === 'stydi') {
      // both hands on the naked chin
      m.r('armL', -1.3, -1.2, -0.35);
      m.r('armR', -1.3, 1.2, 0.35);
      m.r('head', 0.35, sin(t * 5) * 0.3);
      f.brow = -1.4;
      m.rx = 0.12;
    } else if (s === 'krade' || s === 'utek') {
      m.rx = 0.3;
      m.r('armL', -1.9);
      m.r('armR', -1.9);
      if (s === 'utek' && F.p && F.p.beer) m.r('head', -0.4);
    } else if (s === 'dolu') {
      m.sink = clamp(t / 0.7) * 1.6;
      m.r('armR', -2.6 + sin(t * 14) * 0.2); // waves
      f.brow = 0;
    } else if (s === 'konec') {
      // a garden gnome again: stiff, polite, up to the belt in the lawn
      m.k = 30;
      m.sink = 0.4 * F.big * clamp(t / 0.12);
      m.r('armL', -0.2, 0, 0.2);
      m.r('armR', -2.5, 0, 0.1);
      m.r('head', 0, 0, 0.14);
      f.brow = -0.3;
      f.jaw = 0.4;
      f.look = null;
      f.dizzy = 0;
      f.bl = 9;
    }
    if (F.au > 0) {
      f.bulge = 1;
      f.jaw = 1;
    }
  },
});
