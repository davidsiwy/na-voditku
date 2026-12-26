// THE GOLF CLUB: hold, swing, it flies. Whoever stands in front of him is the ball: a beast, a friend, the dog. It flies at the cross, hits
// whoever is in the way and gets its own when it comes down. Nobody there: a real ball. A charge met by the club ends right there, a boss's too.
// The phone of the owner says who was hit, every phone flies the same bodies, the host counts.
import * as T from 'three';
import { V3, clamp, wrap } from '../actors.js';
import { toGeo, lin } from '../lp.js';
import { fx, every } from '../audio.js';
import { flat } from '../zbrane/modely.js';
import { weapon, stOf, refOf, byRef } from '../zbrane/jadro.js';
import { pridej, silaZb, uroven } from '../hony/arzenal.js';
import { bum } from '../hony/zvuk.js';
import { koule } from '../hony/koule.js';
import { HAVET } from './hony.js';
const hyp = Math.hypot,
  r2 = v => Math.round(v * 100) / 100,
  W1 = [[0, 1]],
  ID = 'golfak',
  DOSAH = 2.6,
  NAPRAH = 0.85, // seconds to the full swing
  RANA = 0.09; // from letting go to the hit
let S;
const HUL = q => {
  q.tube([[0, 0, -0.22], [0, 0, 0.12]], 0.034, lin(0x2a2a30), W1, { n: 7 });
  q.tube([[0, 0, 0.1], [0, 0, 1.02]], 0.018, lin(0xdfe4ea), W1, { n: 6 });
  q.tube([[0, 0, 0.12], [0, 0, 0.17]], 0.036, lin(0xffd23e), W1, { n: 7 });
  q.ico([0, 0, 1.08], [0.17, 0.17, 0.12], lin(0xe5402c), W1, { d: 1 });
  q.tube([[0, 0, 1.06], [0, 0, 1.1]], 0.178, lin(0xf4f2ec), W1, { n: 12 });
};
const geo = (k, f) => ((S.geo ||= {})[k] ||= toGeo(f, 9));
const M = g => {
  const m = new T.Mesh(g, flat());
  m.frustumCulled = false;
  m.layers.enable(2);
  return m;
};
pridej(ID, { i: '⛳', n: 'Golfák', kc: 8000, drop: 'krtak', isl: 'vista', blizko: 14, mesh: q => {
  // on the crate it stands on its head
  q.tube([[0, 0.42, 0], [0, 0.2, 0]], 0.034, lin(0x2a2a30), W1, { n: 7 });
  q.tube([[0, 0.2, 0], [0, -0.3, 0]], 0.018, lin(0xdfe4ea), W1, { n: 6 });
  q.ico([0, -0.3, 0.05], [0.13, 0.08, 0.17], lin(0xe5402c), W1, { d: 1 });
  q.ico([0.2, -0.33, 0.1], 0.05, lin(0xf4f2ec), W1, { d: 1 });
} });

const boss = n => n.type === 'havet' && !!HAVET[n.o.k]?.boss,
  // the big ones and the nests stay where they are
  stoji = n => boss(n) || HAVET[n.o.k].ai === 'nic',
  zije = n => n.type === 'havet' && n.a && !n.mrt && !n.x.pryc;
const posli = m => (S.g.send(m), m);
const sil = v => clamp(0.3 + (0.7 * v) / NAPRAH, 0.3, 1);

// ---------- who is in front of him ----------
function vpredu(g, e, y, jenZver) {
  const l = [],
    hit = n => {
      if (n === e || !n.a || l.length > 7) return;
      const x = n.pos.x - e.pos.x,
        z = n.pos.z - e.pos.z,
        // whoever is coming at full speed is met a step earlier
        d = hyp(x, z) - (n.type === 'havet' ? (HAVET[n.o.k].o.r || 0.2) + (HAVET[n.o.k].o.l || 0.4) * 0.25 + (n.run > 0 || n.sk || n.v > 7 ? 0.9 : 0) : 0);
      if (d < DOSAH && (d < 0.5 || Math.cos(Math.atan2(x, z) - y) > 0.45)) l.push(n);
    };
  for (const n of g.npcs) if (zije(n) && !(n.o.k === 'vrana' && n.a.air > 2.5) && !(jenZver && boss(n))) hit(n);
  if (!jenZver) for (const n of g.ents) if (!(n.team.hid || n.thr || n.ovz || n.unos || n.x.jed || n.x.nes || n.team.sp)) hit(n);
  return l;
}
// ---------- the swing: first the picture, a moment later the hit ----------
function mav(g, e, st) {
  if (!st.na) return;
  const k = sil(g.time - st.na);
  st.na = 0;
  st.cd = g.time + 0.5;
  svih(g, posli({ k: ID + ':m', t: e.team.id, s: r2(k) }));
  st.ra = g.time + RANA;
}
function naprah(g, m) {
  const t = g.teams.find(q => q.id === m.t),
    st = t && stOf(t, ID);
  if (!st) return;
  st.nv = g.time;
  st.sv = 0;
  fx('napni', { x: t.owner.pos.x, z: t.owner.pos.z, vol: 0.5 });
}
function svih(g, m) {
  const t = g.teams.find(q => q.id === m.t),
    st = t && stOf(t, ID);
  if (!st) return;
  st.sv = g.time;
  st.sk = m.s;
  st.nv = 0;
  fx('svist', { x: t.owner.pos.x, z: t.owner.pos.z, vol: 1 });
}
// ---------- the hit, on the phone of the owner ----------
function rana(g, e, st) {
  const k = st.sk,
    A = st.bot ? st.A : g.zb.oko(e, 0, 0, 60),
    y = st.bot ? A.yaw : g.cam.yaw,
    l = vpredu(g, e, y);
  if (!l.length) {
    // nobody there: a ball
    bum('golf', e.pos, 0.5);
    g.shake(0.12, e);
    g.shootAt(e, 'h_micek', A, { sp: 34 + 26 * k, up: st.bot ? 0.4 : 0, d: { s: r2(k) } });
    return;
  }
  // it lands where the cross is, unless the swing is too weak for that
  const cil = A.n && !l.includes(A.n) ? hyp(A.n.pos.x - e.pos.x, A.n.pos.z - e.pos.z) - 1.2 : 99,
    D = clamp(Math.min(cil, 20 * k * k), 3, 20),
    a = cil < 99 ? Math.atan2(A.n.pos.x - e.pos.x, A.n.pos.z - e.pos.z) : y,
    vy = clamp(9 * Math.sqrt(D / 20), 3.6, 9),
    v = Math.min(13, D / ((2 * vy) / 11.5));
  dostal(g, posli({ k: ID + ':r', t: e.team.id, l: l.map(refOf), vx: r2(Math.sin(a) * v), vy: r2(vy), vz: r2(Math.cos(a) * v), s: r2(k), z: r2(silaZb(g, ID)), h: uroven(g, ID) >= 3 ? 1 : 0 }));
}
// ---------- on every phone ----------
function dostal(g, m) {
  const t = g.teams.find(q => q.id === m.t);
  if (!t || !t.owner.a) return;
  const e = t.owner,
    st = stOf(t, ID),
    h = g.simHost();
  st.fr = 0.08; // the club stops in him for a moment
  m.l.forEach((ref, i) => {
    const n = byRef(g, ref);
    if (!n || !n.a || n.mrt) return;
    const P = V3(n.pos.x, n.pos.y + (n.a.air || 0) + 0.5, n.pos.z),
      w = (i % 2 ? -1 : 1) * Math.ceil(i / 2) * 0.13, // more of them: a fan
      c = Math.cos(w),
      s = Math.sin(w),
      vx = m.vx * c + m.vz * s,
      vz = m.vz * c - m.vx * s;
    g.parts.burst(P, 14, [1, 0.9, 0.5], { v: 5, up: 3, s: 0.07, glow: 1.8 });
    if (n.team) {
      if (n === t.dog && t.on && e.mine) g.setLeash(t, false);
      if (n.mine) {
        // it costs him one, never more: the point is the flight
        n.zdr = Math.max(1, (g.time - (n.zdrT || -99) > 6 ? 10 : (n.zdr ?? 10)) - 1);
        n.zdrT = g.time;
        n.imu = Math.max(n.imu || 0, g.time + 2.6);
        n.hoS = Math.max(n.hoS || 0, g.time + 2.6);
        g.shake(0.5, n);
      }
      g.hony.S.smi = 1;
      const jo = g.launch(n, vx, m.vy, vz, { quiet: 1, by: e, spin: 7 });
      g.hony.S.smi = 0;
      if (jo) koule({ n, e, ven: 80 * m.z, dup: [210 * m.s * m.z, 3], skok: m.h, id: ID });
      bum('pisk', n.pos, 0.6);
    } else {
      const beh = n.run > 0 || n.sk;
      if (h) {
        n.run = 0;
        n.sk = n.klid = n.on = null;
        n.skT = 0;
        delete n.x.na;
        if (beh && boss(n) && g.time > (n.drT || 0)) ((n.drT = g.time + 7), (n.x.toc = 1), (n.out = 2.4), (n.v = 0));
      }
      if (stoji(n)) h && g.hony.ublizit(g, { i: n.i, d: r2(160 * m.s * m.z), vx, vy: 2, vz, t: t.id, a: 0, id: ID });
      else {
        n.bl = 0.1;
        n.skT = 0;
        if (g.launch(n, vx, m.vy, vz, { quiet: 1, by: e, spin: 9 })) koule({ n, e, ven: 80 * m.z, sam: 160 * m.s * m.z, skok: m.h, id: ID });
        bum(HAVET[n.o.k].zv, P, 0.7);
      }
    }
    g.juice('rana', P, 0.6 + m.s * 0.5, n, e);
    if (n.rag) n.rag.frz = Math.max(n.rag.frz, 0.09);
  });
  bum('golf', e.pos, 1);
  if (e === g.me) g.shake(0.2 + 0.35 * m.s, e);
}

export default {
  id: ID,
  order: 63,
  init(g) {
    S = { g };
    const Z = g.zb,
      Z1 = new T.Vector3(0, 0, 1),
      v1 = V3(),
      v2 = V3(),
      sm = V3();
    Z.WG[ID] = 1;
    g.defShot('h_micek', {
      mesh: () => M(geo('micek', q => q.ico([0, 0, 0], 0.09, lin(0xffffff), W1, { d: 1 }))),
      r: 0.16,
      g: 3,
      life: 2.2,
      bounce: 0.6,
      hit(g, q, n) {
        if (n === q.by || (n.team && (q.tg || q.by?.ctl === 'bot'))) return false;
        const s = hyp(q.vx, q.vz) || 1;
        g.zb.whack(n, { id: ID, dmg: 70 * (q.d?.s || 1) * silaZb(g, ID), vx: (q.vx / s) * 8, vy: 4, vz: (q.vz / s) * 8, by: q.by });
        fx('cink', { x: q.x, z: q.z, vol: 0.4 });
        return true;
      },
      end: (g, q) => g.parts.burst(V3(q.x, q.y, q.z), 5, [1, 1, 1], { v: 2, up: 2, s: 0.04 }),
    });
    weapon(ID, {
      i: '⛳',
      act: 'ODPAL',
      range: 40,
      cone: 30,
      cd: 0.1,
      hold: 1,
      stay: 1e9,
      price: 8000,
      back: [0.12, 0.35, -0.2, 1.45, 0, 0.4, 0.9],
      dogBack: [0, 0.1, -0.14, -1.45, 0, 0, 0.9],
      mesh: () => {
        const r = new T.Group();
        r.add(M(geo('hul', HUL)));
        return r;
      },
      show: () => ({ keep: 1, n: 'ODPAL' }),
      empty: (g, t, st) => !!(st.na || st.ra),
      fire(g, e, A, st, human) {
        st.na = g.time;
        st.bot = !human;
        st.A = A;
        naprah(g, posli({ k: ID + ':n', t: e.team.id }));
      },
      held(g, e, st) {
        if (!st.na) return void (g.time > (st.cd || 0) && !st.ra && g.zbFire(e.team, 1));
        // wound up and somebody walks right into it
        if (g.time - st.na > NAPRAH && every('golfs', 0.05) && vpredu(g, e, g.cam.yaw, 1).length) mav(g, e, st);
      },
      up: (g, e, st) => mav(g, e, st),
      away: (g, t, st) => (st.na = st.ra = st.nv = 0),
      step(g, t, st, dt) {
        const e = t.owner;
        if (st.fr > 0) ((st.fr -= dt), st.sv && (st.sv += dt));
        if (!e.mine) return;
        if ((st.na || st.ra) && (e.x.ko || e.down > 0 || e.rag || g.room || g.ride || t.gun !== ID)) return void (st.na = st.ra = st.nv = 0);
        if (st.ra && g.time >= st.ra) ((st.ra = 0), rana(g, e, st));
        if (st.na && st.bot && g.time - st.na > 0.6 && (g.time - st.na > 1.3 || vpredu(g, e, st.A.yaw, 1).length)) mav(g, e, st);
      },
      // one angle says it all: 0 = the club points at the ball, minus = back over the right shoulder, plus = finished over the left one
      pose(g, t, a, m, st) {
        let f = -0.7 + Math.sin(g.time * 1.7) * 0.05;
        if (st.nv) {
          const k = clamp((g.time - st.nv) / NAPRAH),
            u = 1 - (1 - k) * (1 - k);
          f = -0.7 - 2.1 * u + (k >= 1 ? Math.sin(g.time * 45) * 0.03 : 0);
        } else if (st.sv) {
          const s = g.time - st.sv,
            od = -0.7 - 2.1 * ((st.sk - 0.3) / 0.7);
          if (s < RANA) f = od * (1 - (s / RANA) ** 2);
          else if (s < 0.24) f = 2.5 * Math.sin(((s - RANA) / 0.15) * 1.57);
          else if (s < 0.6) f = 2.5;
          else if (s < 0.85) f = 2.5 + (-0.7 - 2.5) * ((s - 0.6) / 0.25);
          else st.sv = 0;
        }
        st.f = f;
        const s = Math.sin(f),
          c = Math.cos(f);
        Z.twist(a, clamp(f * 0.42, -1, 1), 0.12);
        const x = s * 0.3,
          y = 1.02 + (1 - c) * 0.2,
          z = 0.42 + c * 0.06 - Math.abs(s) * 0.12;
        m.position.copy(Z.at(a, x, y, z, v1));
        // direction of the club in the frame of the body, then in the world
        const dx = s,
          dy = -0.78 * c + 0.12 * Math.abs(s),
          dz = 0.62 * c,
          S0 = Math.sin(a.yaw),
          C0 = Math.cos(a.yaw);
        sm.set(C0 * dx + S0 * dz, dy, -S0 * dx + C0 * dz).normalize();
        m.quaternion.setFromUnitVectors(Z1, sm);
        m.scale.setScalar(1.15);
        Z.reach(a, 'L', v2.copy(v1).addScaledVector(sm, -0.08), 0.8);
        Z.reach(a, 'R', v2.copy(v1).addScaledVector(sm, 0.07), 0.8);
        // the head draws the arc
        if (st.sv && g.time - st.sv < 0.26) g.parts.add(v1.x + sm.x * 1.25, v1.y + sm.y * 1.25, v1.z + sm.z * 1.25, 0, 0, 0, { c: [1, 0.95, 0.8], s: 0.15, g: 0, d: 0.22, glow: 0.8 });
      },
    });
  },
  msg: {
    n: (g, m) => naprah(g, m),
    m: (g, m) => svih(g, m),
    r: (g, m) => dostal(g, m),
  },
};
