import { fx } from '../audio.js';
// The shooters. The first one is in the owner's hand from the very first second, the others stand on crates by the stalls with a price tag.
import * as T from 'three';
import { V3 } from '../actors.js';
import { toGeo, lin } from '../lp.js';
import { WEAPONS, weapon, stOf } from '../zbrane/jadro.js';
import { flat } from '../zbrane/modely.js';
import { bum } from './zvuk.js';

const hyp = Math.hypot,
  G = {},
  geo = (k, f) => (G[k] ||= toGeo(f, 9)),
  M = g => {
    const m = new T.Mesh(g, flat());
    m.frustumCulled = false;
    m.layers.enable(2);
    return m;
  };
const c = lin,
  tube = (q, z0, z1, r, col, y = 0, x = 0, n = 9) => q.tube([[x, y, z0], [x, y, z1]], r, col, [[0, 1]], { n });
// the barrel points along +z, the grip is at the origin
export const MODEL = {
  parkomat: q => {
    tube(q, -0.1, 0.36, 0.055, c(0xe5402c), 0.06);
    tube(q, 0.3, 0.42, 0.068, c(0xf4f2ec), 0.06);
    tube(q, 0.2, 0.47, 0.03, c(0xb5532c), 0.06);
    q.box([0, 0.15, 0.08], [0.05, 0.05, 0.2], c(0xffd23e));
    q.box([0, -0.05, 0], [0.045, 0.17, 0.07], c(0x3a2a20));
    q.box([0, -0.02, 0.16], [0.03, 0.1, 0.05], c(0x3a2a20));
  },
  okurkovnice: q => {
    for (const x of [-0.04, 0.04]) tube(q, -0.02, 0.62, 0.042, c(0x6d757d), 0.07, x);
    q.box([0, 0.03, 0.26], [0.13, 0.07, 0.3], c(0x8a5230));
    q.box([0, 0.0, -0.18], [0.07, 0.13, 0.34], c(0x8a5230));
    tube(q, -0.06, 0.12, 0.075, c(0x8fc95a), 0.19);
    tube(q, 0.12, 0.15, 0.08, c(0xf4f2ec), 0.19);
    for (const z of [-0.03, 0.03, 0.08]) q.ico([0.03, 0.2, z], 0.045, c(0x3f7a2a), [[0, 1]]);
  },
  knedlomet: q => {
    for (let i = 0; i < 6; i++) tube(q, 0.05, 0.72, 0.022, c(0x565b63), 0.06 + Math.cos(i * 1.047) * 0.055, Math.sin(i * 1.047) * 0.055, 6);
    tube(q, 0.3, 0.35, 0.09, c(0xffd23e), 0.06);
    tube(q, 0.64, 0.69, 0.09, c(0xffd23e), 0.06);
    q.box([0, 0.06, -0.08], [0.2, 0.2, 0.3], c(0x2f6f9f));
    tube(q, -0.18, 0.04, 0.13, c(0xcfd3d6), 0.27);
    for (let i = 0; i < 5; i++) q.ico([Math.sin(i * 2) * 0.06, 0.36 + (i % 2) * 0.04, -0.07 + Math.cos(i * 2) * 0.06], 0.06, c(0xf3ead2), [[0, 1]]);
    q.box([0, -0.1, 0], [0.05, 0.16, 0.07], c(0x24252a));
  },
  utopenec: q => {
    tube(q, -0.45, 0.6, 0.105, c(0x4c6b3a), 0.12);
    tube(q, 0.52, 0.62, 0.14, c(0xe5402c), 0.12);
    tube(q, -0.5, -0.42, 0.135, c(0xe5402c), 0.12);
    tube(q, 0.4, 0.78, 0.075, c(0xd98a80), 0.12);
    q.ico([0, 0.12, 0.8], 0.08, c(0xd98a80), [[0, 1]]);
    q.box([0, 0.27, 0.05], [0.04, 0.1, 0.14], c(0xffd23e));
    q.box([0, -0.05, 0.04], [0.05, 0.18, 0.07], c(0x24252a));
  },
};
const AMMO = {
  parek: q => {
    tube(q, -0.1, 0.1, 0.035, c(0xc9532c));
    q.ico([0, 0, 0.1], 0.036, c(0xc9532c), [[0, 1]]);
    q.ico([0, 0, -0.1], 0.036, c(0xc9532c), [[0, 1]]);
  },
  okurka: q => tube(q, -0.05, 0.05, 0.03, c(0x5f9a35)),
  knedlik: q => q.ico([0, 0, 0], 0.075, c(0xf6eeda), [[0, 1]]),
  raketa: q => {
    tube(q, -0.2, 0.2, 0.08, c(0xd98a80));
    q.ico([0, 0, 0.2], 0.085, c(0xd98a80), [[0, 1]]);
    for (const x of [-0.1, 0.1]) q.box([x, 0, -0.17], [0.09, 0.015, 0.12], c(0xf4f2ec));
  },
};
export const PRICE = { okurkovnice: 400, knedlomet: 2000, utopenec: 7000 };
export const NAME = { parkomat: 'Párkomat', okurkovnice: 'Okurkovnice', knedlomet: 'Knedlomet', utopenec: 'Utopenec' };

// every gun can be made better three times, that is where the big money goes
export const uroven = (g, k) => (g.md('hony').up || {})[k] || 0;
export const cenaUp = (g, k) => (uroven(g, k) < 3 ? PRICE[k] * [1, 2, 4][uroven(g, k)] : 0);
const sila = (g, k) => 1 + uroven(g, k) * 0.45,
  mag = (g, k, m) => Math.round(m * (1 + uroven(g, k) * 0.35));
export function guns(g, Z) {
  Z.WG = { parkomat: 1, okurkovnice: 1, knedlomet: 1, utopenec: 1 };
  // o.dmg, o.k knock, o.up. Anything alive that is hit
  const hit = (dmg, k, up, id) => (g, q, n) => {
    // meant for a beast: flies past friends. Meant for a friend: hits him
    if (n === q.by || (n.team && (q.tg || q.by?.ctl === 'bot'))) return false;
    const s = hyp(q.vx, q.vz) || 1;
    Z.whack(n, { id, dmg: dmg * sila(g, id), vx: (q.vx / s) * k, vy: up, vz: (q.vz / s) * k, by: q.by });
    g.parts.burst(V3(q.x, q.y, q.z), 5, id === 'okurkovnice' ? [0.45, 0.75, 0.25] : [0.95, 0.55, 0.3], { v: 2, up: 2.4, s: 0.03 });
    return true;
  };
  const sp = (k, a, dmg, kn, up, id, o = {}) => g.defShot(k, { mesh: () => M(geo('a' + a, AMMO[a])), r: 0.16, g: 2, life: 1.6, spin: 0, hit: hit(dmg, kn, up, id), ...o });
  sp('h_parek', 'parek', 22, 5, 2.6, 'parkomat');
  sp('h_okurka', 'okurka', 17, 10, 3.2, 'okurkovnice', { life: 0.5 });
  sp('h_knedlik', 'knedlik', 18, 4.5, 2.4, 'knedlomet', { bounce: 0.5, g: 4 });
  const boom = (g, q) => {
    const P = V3(q.x, g.W.height(q.x, q.z) + 0.4, q.z);
    bum('vybuch', P);
    g.parts.burst(P, 34, [1, 0.62, 0.15], { v: 7, up: 6, s: 0.09, glow: 2 });
    g.parts.burst(P, 20, [0.35, 0.3, 0.28], { v: 4, up: 4, s: 0.16 });
    const d = hyp(g.me.pos.x - q.x, g.me.pos.z - q.z);
    if (d < 26) g.shake(0.75 * (1 - d / 26), g.me);
    if (!q.mine) return;
    for (const l of [g.npcs.slice(), g.ents])
      for (const n of l) {
        if (!n.a || n.type === 'vendor' || n === q.by) continue;
        const dx = n.pos.x - q.x,
          dz = n.pos.z - q.z,
          r = hyp(dx, dz);
        if (r > 5) continue;
        const k = 1 - r / 6.5;
        Z.whack(n, { id: 'utopenec', dmg: 190 * k * sila(g, 'utopenec'), vx: (dx / (r || 1)) * 11 * k, vy: 8 * k, vz: (dz / (r || 1)) * 11 * k, by: q.by });
      }
  };
  g.defShot('h_raketa', {
    mesh: () => M(geo('araketa', AMMO.raketa)),
    r: 0.25,
    g: 0.6,
    life: 2.4,
    spin: 0,
    hit: (g, q, n) => n !== q.by && !(n.team && (q.tg || q.t < 0.08)),
    look(g, q, dt) {
      q.m.rotation.set(-Math.atan2(q.vy, hyp(q.vx, q.vz)), Math.atan2(q.vx, q.vz), q.t * 9, 'YXZ');
      if ((q.pf = (q.pf || 0) - dt) < 0) {
        q.pf = 0.03;
        g.parts.burst(V3(q.x, q.y, q.z), 2, [0.9, 0.88, 0.85], { v: 0.6, up: 0.6, s: 0.08 });
      }
    },
    end: boom,
  });
  const look = (g, q) => q.m.rotation.set(-Math.atan2(q.vy, hyp(q.vx, q.vz)), Math.atan2(q.vx, q.vz), 0, 'YXZ');
  for (const k of ['h_parek', 'h_okurka']) Z.kinds[k].look = look;

  // a shooter: hold = fires on
  const gun = (id, o) => {
    const def = {
      i: o.i,
      act: 'STŘÍLEJ',
      range: o.range,
      cone: o.cone || 30,
      cd: o.cd,
      hold: 1, // the thumb that aims is the thumb that shoots, so a held trigger goes on
      stay: 1e9,
      price: PRICE[id] || 0,
      back: [0.1, 0.1, -0.2, 1.35, 0, 0.55, 1],
      dogBack: [0, 0.1, -0.14, -1.45, 0, 0, 0.95],
      mesh: () => {
        const r = new T.Group();
        r.add(M(geo(id, MODEL[id])));
        return r;
      },
      // rounds left are written on the trigger
      show: (g, t, st) => ({ keep: 1, n: st.nab > 0 ? 'NABÍJÍ' : 'STŘÍLEJ', c: st.nab > 0 ? 0 : (st.r ?? mag(g, id, o.mag)), off: st.nab > 0 }),
      empty(g, t, st) {
        if (t.owner.ctl === 'bot') return false;
        if (st.nab > 0) return true;
        st.r ??= mag(g, id, o.mag);
        if (st.r > 0) return false;
        st.nab = o.nab;
        return true;
      },
      fire(g, e, A, st) {
        shot(g, e, A, st);
        st.last = g.time;
        st.r = (st.r ?? mag(g, id, o.mag)) - 1;
        if (st.r <= 0) ((st.nab = o.nab), fx('cvak', { vol: 0.4 }));
        Z.sayW(e.team, id, 'b', {});
      },
      held: (g, e, st) => (o.auto || g.time > (st.last || 0) + o.cd * 1.5) && g.zbFire(e.team, 1),
      step(g, t, st, dt) {
        st.kick = Math.max(0, (st.kick || 0) - dt * (o.rec || 7));
        // a pause is enough, he puts in what is missing by himself
        if (!(st.nab > 0) && st.r < mag(g, id, o.mag) && g.time - (st.last || 0) > 2.2) st.nab = o.nab * 0.6;
        if (st.nab > 0 && (st.nab -= dt) <= 0) {
          st.r = mag(g, id, o.mag);
          if (t === g.team0) bum('nabito', null, 0.5);
        }
      },
      msg: {
        b(g, t) {
          stOf(t, id).kick = 1;
          flash(g, t.owner);
        },
      },
      // both hands on the thing, in front of the chest, it jumps up with every shot
      pose(g, t, a, m, st) {
        const k = st.kick || 0,
          big = id === 'utopenec';
        Z.twist(a, 0.25);
        const p = Z.at(a, big ? -0.24 : -0.14, (big ? 1.42 : 1.12) + k * 0.05, 0.36 - k * 0.13, V3());
        m.position.copy(p);
        m.scale.setScalar(1);
        const A = Z.A,
          pit = A && A.n && t === g.team0 ? -Math.atan2(A.y - p.y, Math.max(1, A.d)) : 0;
        Z.turn(a, m, pit - k * (o.up || 0.3), 0, 0);
        Z.reach(a, 'R', Z.at(a, big ? -0.24 : -0.14, (big ? 1.36 : 1.06) + k * 0.05, 0.34 - k * 0.13, V3()), 0.9);
        Z.reach(a, 'L', Z.at(a, big ? -0.1 : -0.08, (big ? 1.38 : 1.12) + k * 0.05, 0.62 - k * 0.13, V3()), 0.9);
      },
    };
    const flash = (g, e) => {
      const s = Math.sin(e.yaw),
        c = Math.cos(e.yaw),
        P = V3(e.pos.x + s * 1.0 - c * 0.14, e.pos.y + 1.2, e.pos.z + c * 1.0 + s * 0.14);
      bum(id, P);
      g.parts.burst(P, 4, [1, 0.85, 0.35], { v: 1.6, up: 1.2, s: 0.05, glow: 2.4 });
    };
    const shot = (g, e, A, st) => {
      const s = Math.sin(A.yaw),
        c = Math.cos(A.yaw);
      st.kick = 1;
      // two of everything after absinth: two barrels, two shots
      const dva = g.piti && g.piti.dva(e) ? [-0.045, 0.045] : [0];
      for (const u of dva)
        for (let i = 0; i < (o.n || 1); i++) {
          const w = (o.spread || 0) * 0.0125,
            B = A.oko ? (u || (w && !(A.n && A.d < 3.2)) ? Z.oko(e, u + (Math.random() - 0.5) * 2 * w, (Math.random() - 0.5) * 2 * w, id === 'okurkovnice' ? 26 : 70) : A) : A;
          g.shootAt(e, o.w, B, { sp: o.sp, spread: A.oko ? 0 : o.spread || 0, up: o.lift || 0, from: [e.pos.x + s * 0.95 - c * 0.12, e.pos.y + (id === 'utopenec' ? 1.45 : 1.2), e.pos.z + c * 0.95 + s * 0.12] });
        }
      flash(g, e);
      if (o.push) {
        e.vx -= s * o.push;
        e.vz -= c * o.push;
      }
      if (o.sh) g.shake(o.sh, e);
    };
    weapon(id, def);
  };
  gun('parkomat', { i: '🌭', w: 'h_parek', range: 40, cd: 0.22, sp: 62, spread: 0, push: 0, sh: 0.05, mag: 8, nab: 1.2 });
  gun('okurkovnice', { i: '🥒', w: 'h_okurka', range: 22, cone: 38, cd: 0.7, sp: 55, spread: 3.2, n: 8, push: 1.6, up: 0.75, rec: 3.4, sh: 0.28, mag: 5, nab: 1.9 });
  gun('knedlomet', { i: '🥟', w: 'h_knedlik', range: 40, cd: 0.085, sp: 58, spread: 1.6, push: 0, up: 0.12, rec: 14, sh: 0.07, mag: 60, nab: 2.4, auto: 1 });
  gun('utopenec', { i: '🚀', w: 'h_raketa', range: 60, cd: 0.9, sp: 30, push: 1.2, up: 0.4, rec: 2.2, sh: 0.3, mag: 2, nab: 2.2 });
}
export { WEAPONS };
