import { RADA } from './arzenal.js';
// WHAT HE HAS IN HIS HEAD. Seven stupid ideas of a drunk, every one of them a weapon as long as the dog points him the right way.
// The phone that moves him runs the idea (start, krok), the others only see x.kk (what he has in hands) and x.kn (what he rides).
import * as T from 'three';
import { V3 } from '../actors.js';
import { toGeo, lin } from '../lp.js';
import { fx, sample, every } from '../audio.js';
import { flat } from '../zbrane/modely.js';
import { bum } from './zvuk.js';
import { uroven } from './zbrane.js';
import { HAVET } from '../mod/hony.js';
const hyp = Math.hypot,
  r2 = v => Math.round(v * 100) / 100,
  rnd = (a, b) => a + Math.random() * (b - a),
  W1 = [[0, 1]];
export const zije = n => n && n.a && !n.mrt && !n.x.pryc && !(n.zem > 0);
export const boss = n => n.type === 'havet' && !!HAVET[n.o.k]?.boss;
const zivy = n => zije(n) && n.type === 'havet' && n.o.k !== 'vrana';
// the better the guns of the pair, the worse his ideas
const M = g => RADA().slice(1).reduce((a, k) => a + (g.hasWeapon(k) ? 0.7 + uroven(g, k) * 0.3 : 0), 1);
const rana = (g, e, n, dmg, k, up, id = 'kousek') => {
  const a = Math.atan2(n.pos.x - e.pos.x, n.pos.z - e.pos.z);
  g.zb.whack(n, { id, dmg: r2(dmg * M(g)), vx: r2(Math.sin(a) * k), vy: up, vz: r2(Math.cos(a) * k), by: e });
};
const zamotej = (g, n, t = 3) => {
  const m = { k: 'panicek:toc', i: n.i, t };
  g.send(m);
  g.panicek.toc(m);
};
const dal = (g, e, R, x = []) => {
  let b = null,
    bd = R;
  for (const n of g.npcs) {
    if (!zivy(n) || x.includes(n)) continue;
    const d = hyp(n.pos.x - e.pos.x, n.pos.z - e.pos.z);
    if (d < bd) ((bd = d), (b = n));
  }
  return b;
};
const k_ = (e, n) => Math.atan2(n.pos.x - e.pos.x, n.pos.z - e.pos.z);
// runs by himself, the ground and the walls stay what they are
function bez(g, e, a, v, dt) {
  e.yaw = a;
  e.pos.x += Math.sin(a) * v * dt;
  e.pos.z += Math.cos(a) * v * dt;
  g.W.collide(e.pos, 0.3);
  if (g.W.dist(e.pos.x, e.pos.z) < 0.6) g.W.collide(e.pos, 0.6);
  e.pos.y = g.W.height(e.pos.x, e.pos.z);
  e.v = e.sp = v;
  e.vx = Math.sin(a) * v;
  e.vz = Math.cos(a) * v;
}
const stuj = e => (e.v = e.sp = e.vx = e.vz = 0);
// flies in an arc and lands on his behind
function vylet(q, yaw, d, h, T_) {
  q.l = { yaw, d, h, T: T_, t: 0 };
}
function leti(g, e, q, dt) {
  const l = q.l,
    k = (l.t += dt) / l.T;
  const x = e.pos.x + Math.sin(l.yaw) * (l.d / l.T) * dt,
    z = e.pos.z + Math.cos(l.yaw) * (l.d / l.T) * dt;
  if (g.W.dist(x, z) > 1) ((e.pos.x = x), (e.pos.z = z));
  e.pos.y = g.W.height(e.pos.x, e.pos.z);
  e.air = Math.max(0, Math.sin(Math.min(1, k) * 3.14) * l.h);
  e.yaw += 15 * dt;
  stuj(e);
  if (every('kour', 0.03)) g.parts.add(e.pos.x, e.pos.y + e.air + 1, e.pos.z, 0, 0.5, 0, { c: [0.25, 0.23, 0.22], s: 0.3, grow: 0.8, d: 0.8 });
  if (k < 1) return true;
  e.air = 0;
  q.l = null;
  bum('zem', e.pos, 1);
  fx('drzka', { x: e.pos.x, z: e.pos.z });
  g.parts.dust(e.pos.x, e.pos.z, 20, [0.55, 0.46, 0.33], 2.4);
  g.shake(0.4, g.me);
  // whoever is under him
  const n = dal(g, e, 2);
  if (n) rana(g, e, n, 60, 6, 6);
  return false;
}
function vybuch(g, e, P, R, dmg) {
  const m = { k: 'panicek:bum', x: r2(P.x), z: r2(P.z), R };
  g.send(m);
  g.panicek.bum(m);
  for (const n of g.npcs) {
    if (!zije(n) || n.type === 'vendor' || n.dk?.startsWith?.('vi_')) continue;
    const d = hyp(n.pos.x - P.x, n.pos.z - P.z) - (boss(n) ? 1 : 0);
    if (d < R) rana(g, e, n, n.type === 'havet' ? dmg * (1 - Math.max(0, d) / (R * 1.6)) : 20, 13, 9, 'utopenec');
  }
}

export const KOUSKY = {
  // ---- „Drž mi pivo“: a barrel with a fuse in his arms, straight at them
  sud: {
    i: '🧨', x: 1, rci: 'sud',
    start(g, e, q) {
      q.f = 4.2;
    },
    krok(g, e, q, dt) {
      if (q.l) return leti(g, e, q, dt);
      if (q.po) return (q.po -= dt) > 0 ? (stuj(e), true) : false;
      q.f -= dt;
      const n = zije(q.n) ? q.n : (q.n = dal(g, e, 30));
      if (every('knot', 0.04)) g.parts.add(e.pos.x, e.pos.y + 2.1, e.pos.z, rnd(-1.5, 1.5), 2, rnd(-1.5, 1.5), { c: [1, 0.75, 0.2], s: 0.08, d: 0.35, glow: 2.4 });
      if (every('knots', 0.5)) fx('klik', { x: e.pos.x, z: e.pos.z });
      const d = n ? hyp(n.pos.x - e.pos.x, n.pos.z - e.pos.z) : 9;
      if (q.f < 0 || (n && d < (boss(n) ? 2.4 : 1.6))) {
        delete e.x.kk;
        vybuch(g, e, e.pos, 7.5, 360);
        g.panicek.rekni(g, e, 'posud');
        const D = e.team.dog;
        // the dog was too near: he flies as well
        if (D.mine && D.dist(e) < 4) ((D.vx = (D.pos.x - e.pos.x) * 5), (D.vz = (D.pos.z - e.pos.z) * 5), (D.vy = 6), (D.air = 0.3));
        vylet(q, (n ? k_(e, n) : e.yaw) + Math.PI + rnd(-0.5, 0.5), 17, 8, 1.5);
        q.po = 1.3;
        e.saze = g.time + 6;
        return true;
      }
      bez(g, e, n ? k_(e, n) : e.yaw, 9.5, dt);
      return true;
    },
  },
  // ---- rodeo: jumps on the back of whatever it is and it goes mad among its own
  rodeo: {
    i: '🤠', x: 0, rci: 'rodeo', jen: n => boss(n) || HAVET[n.o.k].hp >= 20,
    start() {},
    krok(g, e, q, dt) {
      if (q.l) return leti(g, e, q, dt);
      const n = q.n;
      if (!q.sedi) {
        if (!zije(n) || (q.t += 0) > 8) return false;
        const d = hyp(n.pos.x - e.pos.x, n.pos.z - e.pos.z);
        if (d > 1.9) return (bez(g, e, k_(e, n), 9.5, dt), true);
        q.sedi = 1;
        q.st = 0;
        e.x.kn = n.i;
        const m = { k: 'panicek:rod', i: n.i, t: 7 };
        g.send(m);
        g.panicek.rod(m);
        g.pop('JIHÁÁÁ!', e.a.headTop(V3()), '#ffd23e');
        fx('start', { x: e.pos.x, z: e.pos.z });
      }
      q.st += dt;
      if (!zije(n) || q.st > 7) {
        delete e.x.kn;
        if (zije(n)) boss(n) ? zamotej(g, n, 3.4) : rana(g, e, n, 9999, 3, 6);
        vylet(q, n.yaw + rnd(-0.4, 0.4), 13, 6, 1.2);
        return true;
      }
      const O = HAVET[n.o.k].o;
      e.pos.set(n.pos.x, n.pos.y, n.pos.z);
      e.air = (O.h || 0.4) + (O.r || 0.2) - 0.12 + Math.abs(Math.sin(g.time * 12)) * 0.22;
      e.yaw = n.yaw;
      stuj(e);
      if (every('jiha', 1.5)) sample('smichM', { x: e.pos.x, z: e.pos.z, vol: 0.5 });
      return true;
    },
  },
  // ---- a stolen lawn mower: everything in the way becomes meat
  sekacka: {
    i: '🚜', x: 2, rci: 'sekacka',
    start(g, e, q) {
      q.v = 3;
      q.a = e.yaw;
    },
    krok(g, e, q, dt) {
      if (q.l) return leti(g, e, q, dt);
      if (q.t > 10) {
        delete e.x.kk;
        vybuch(g, e, e.pos, 4, 120);
        vylet(q, e.yaw, 9, 6, 1.2);
        return true;
      }
      const n = q.t < 6 && zije(q.n) && !(g.time < (q.n.sekT || 0)) ? q.n : dal(g, e, 45, q.x || []);
      const a = n ? k_(e, n) : q.a + 1.2 * dt,
        w = Math.atan2(Math.sin(a - q.a), Math.cos(a - q.a));
      q.a += Math.max(-4.2 * dt, Math.min(4.2 * dt, w));
      q.v = Math.min(12, q.v + 9 * dt);
      const x = e.pos.x,
        z = e.pos.z;
      bez(g, e, q.a, q.v, dt);
      if (hyp(e.pos.x - x, e.pos.z - z) < q.v * dt * 0.4) ((q.a += 2.4), (q.v = 5), fx('boing', { x, z }));
      if (every('motor', 0.09)) bum('tr', e.pos, 0.55);
      g.parts.add(e.pos.x - Math.sin(q.a) * 0.5, e.pos.y + 0.3, e.pos.z - Math.cos(q.a) * 0.5, rnd(-3, 3), rnd(2, 5), rnd(-3, 3), { c: [0.32, 0.6, 0.16], s: 0.09, g: 9, d: 0.7 });
      for (const m of g.npcs) {
        if (!zije(m) || m.type === 'vendor' || m.dk?.startsWith?.('vi_') || g.time < (m.sekT || 0)) continue;
        if (hyp(m.pos.x - e.pos.x - Math.sin(q.a) * 0.8, m.pos.z - e.pos.z - Math.cos(q.a) * 0.8) > (boss(m) ? 2.2 : 1.35)) continue;
        m.sekT = g.time + (boss(m) ? 0.7 : 0.5);
        if (m.type === 'havet') rana(g, e, m, boss(m) ? 75 : 150, 6, 6);
        else rana(g, e, m, 12, 9, 6);
        fx('hryz', { x: m.pos.x, z: m.pos.z, vol: 1 });
        g.shake(0.2, g.me);
      }
      return true;
    },
  },
  // ---- bare hands: slaps one after another into the sky
  facky: {
    i: '👊', x: 0, rci: 'facky',
    start(g, e, q) {
      q.p = 0;
      q.bito = [];
    },
    krok(g, e, q, dt) {
      if (q.pau > 0) return ((q.pau -= dt), stuj(e), true);
      if (q.t > 9 || q.p > 6) return false;
      let n = q.p === 0 && zije(q.n) ? q.n : dal(g, e, 16, q.bito);
      if (!n && zije(q.n) && boss(q.n)) n = q.n;
      if (!n) return q.p > 0 ? false : (stuj(e), false);
      const d = hyp(n.pos.x - e.pos.x, n.pos.z - e.pos.z);
      if (d > (boss(n) ? 2.2 : 1.4)) return (bez(g, e, k_(e, n), 11, dt), true);
      q.p++;
      if (!boss(n)) q.bito.push(n);
      e.yaw = k_(e, n);
      e.a.do?.('hod', 0.25);
      fx('facka', { x: n.pos.x, z: n.pos.z, vol: 1 });
      g.pop(['PRÁSK!', 'TUMÁŠ!', 'PLESK!', 'NA!'][q.p % 4], V3(n.pos.x, n.pos.y + 1.6, n.pos.z), '#ffd23e');
      g.shake(0.3, g.me);
      rana(g, e, n, boss(n) ? 95 : 130, 9, 15);
      if (boss(n) && q.p === 1) zamotej(g, n, 2.6);
      q.pau = 0.22;
      return true;
    },
  },
  // ---- a mouthful of rum and a lighter. Lights the dog's clouds
  drak: {
    i: '🔥', x: 0, rci: 'drak',
    start() {},
    krok(g, e, q, dt) {
      if (q.t > 5.5) return (g.panicek.rekni(g, e, 'podrak'), false);
      const n = zije(q.n) ? q.n : (q.n = dal(g, e, 20)),
        a = n ? k_(e, n) : e.yaw + 2 * dt,
        d = n ? hyp(n.pos.x - e.pos.x, n.pos.z - e.pos.z) : 9;
      if (d > 3.4) bez(g, e, a, 7.5, dt);
      else ((e.yaw = a), stuj(e));
      for (let i = 0; i < 3; i++) {
        const b = e.yaw + rnd(-0.24, 0.24);
        g.parts.add(e.pos.x + Math.sin(b) * 0.5, e.pos.y + 1.5, e.pos.z + Math.cos(b) * 0.5, Math.sin(b) * 12 + e.vx, rnd(-1.4, 0.8), Math.cos(b) * 12 + e.vz, { c: [1, rnd(0.35, 0.75), 0.08], s: 0.2, grow: 0.7, g: -1, d: 0.65, glow: 2.2 });
      }
      if ((q.h = (q.h || 0) - dt) < 0) {
        q.h = 0.15;
        bum('ohen', e.pos, 0.6);
        const m = { k: 'panicek:ohen', t: e.team.id };
        g.send(m);
        for (const n of g.npcs) {
          if (!zije(n) || n.type === 'vendor' || n.dk?.startsWith?.('vi_')) continue;
          const l = hyp(n.pos.x - e.pos.x, n.pos.z - e.pos.z);
          if (l > 7.5 || (l > 1 && Math.cos(k_(e, n) - e.yaw) < 0.86)) continue;
          rana(g, e, n, n.type === 'havet' ? 15 : 5, 2, 1, 'piti');
        }
      }
      return true;
    },
  },
  // ---- „Jsou všude!“: closes his eyes, turns round and holds the trigger
  naslepo: {
    i: '🌀', x: 0, rci: 'naslepo',
    start(g, e, q) {
      q.dojel = 0;
    },
    krok(g, e, q, dt) {
      const n = q.n;
      if (!q.dojel) {
        if (zije(n) && hyp(n.pos.x - e.pos.x, n.pos.z - e.pos.z) > 6 && q.t < 4) return (bez(g, e, k_(e, n), 9.5, dt), true);
        q.dojel = q.t || 0.01;
      }
      if (q.t - q.dojel > 4.2) {
        e.drunk = Math.max(e.drunk || 0, 0.4);
        return false;
      }
      stuj(e);
      e.yaw += 10 * dt;
      if ((q.h = (q.h || 0) - dt) > 0) return true;
      q.h = 0.07;
      const a = e.yaw;
      bum('parkomat', e.pos, 0.5);
      const m = { k: 'panicek:str', t: e.team.id, y: r2(a) };
      g.send(m);
      g.panicek.str(m);
      for (const n of g.npcs) {
        if (!zije(n) || n.type === 'vendor' || n.dk?.startsWith?.('vi_')) continue;
        const l = hyp(n.pos.x - e.pos.x, n.pos.z - e.pos.z);
        if (l > 17 || Math.cos(k_(e, n) - a) < 1 - 0.09 / Math.max(0.6, l / 5)) continue;
        rana(g, e, n, n.type === 'havet' ? 38 : 8, 5, 3, 'parkomat');
      }
      return true;
    },
  },
};
export const VSE = Object.keys(KOUSKY);
// the bottle decides what gets into his head
export const Z_LAHVE = { pivo: 'facky', rum: 'drak', slivka: 'facky', zelena: 'sekacka', vino: 'rodeo', absint: 'naslepo', vodka: 'sud' };

// ---------- what he has with him ----------
const sudG = () =>
  toGeo(q => {
    q.tube([[-0.42, 0, 0], [-0.2, 0, 0], [0, 0, 0], [0.2, 0, 0], [0.42, 0, 0]], [0.27, 0.33, 0.35, 0.33, 0.27], lin(0xd2281e), W1, { n: 11, ref: [0, 0, 1] });
    for (const x of [-0.25, 0.25]) q.tube([[x - 0.03, 0, 0], [x + 0.03, 0, 0]], 0.345, lin(0x2a2a30), W1, { n: 11, ref: [0, 0, 1] });
    q.tube([[0, 0.33, 0], [0.05, 0.5, 0], [0.16, 0.58, 0]], 0.025, lin(0xe9dcc0), W1, { n: 5 });
  }, 51);
const sekG = () =>
  toGeo(q => {
    const r = lin(0xd2281e),
      t = lin(0x1c1c20),
      z = lin(0xffd23e);
    q.box([0, 0.42, 0.45], [0.72, 0.4, 0.8], r, W1, { taper: [0.86, 0.86] });
    q.box([0, 0.3, -0.1], [0.62, 0.16, 1.5], r);
    q.box([0, 0.5, -0.42], [0.46, 0.12, 0.42], t);
    q.box([0, 0.74, -0.62], [0.46, 0.4, 0.08], t);
    q.box([0, 0.16, 0.1], [1.35, 0.13, 0.75], z);
    q.tube([[0, 0.6, 0.25], [0, 0.92, 0.02]], 0.03, t, W1);
    q.tube([[-0.2, 0.93, 0], [0.2, 0.93, 0]], 0.035, t, W1);
    for (const s of [-1, 1]) {
      q.tube([[s * 0.34, 0.3, -0.62], [s * 0.54, 0.3, -0.62]], 0.31, t, W1, { n: 11, ref: [0, 0, 1] });
      q.tube([[s * 0.32, 0.2, 0.62], [s * 0.46, 0.2, 0.62]], 0.2, t, W1, { n: 10, ref: [0, 0, 1] });
      q.ico([s * 0.22, 0.5, 0.87], 0.075, lin(0xfff3c9), W1, { m: [0, 0.8, 0] });
    }
    q.tube([[0.3, 0.6, 0.6], [0.3, 0.95, 0.6]], 0.04, t, W1);
  }, 52);
const geo = {};
export function vec(k) {
  const m = new T.Mesh((geo[k] ||= k === 1 ? sudG() : sekG()), flat());
  m.frustumCulled = false;
  return m;
}
