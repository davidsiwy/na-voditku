// EVERY BOSS LEAVES SOMETHING ON YOU. When he dies, a piece of him flies to the pair and stays on for good. Nothing to choose, nothing
// to switch: whoever wears it feels it the next time he runs, shoots, picks something up or falls. (Guns: arzenal.js drop, the train: triky.js.)
//   Bohouš: tusks, running into a beast throws it   Pan Mops: one pug stays with you   Volej: his ball jumps from the one you hit to the next
//   Kombajn: meat rolls to you by itself            Kocour: a second life, his tail is gone while it comes back
import * as T from 'three';
import { V3, Quad, damp, dampA } from '../actors.js';
import { toGeo, lin } from '../lp.js';
import { fx } from '../audio.js';
import { flat } from '../zbrane/modely.js';
import { bum } from '../hony/zvuk.js';
import { ARZ, porazen } from '../hony/arzenal.js';
import { wakeUp } from '../potvory/hraci.js';
import { HAVET } from './hony.js';
const hyp = Math.hypot,
  r2 = v => Math.round(v * 100) / 100,
  W1 = [[0, 1]],
  P = V3(),
  Q = V3();
let S;
const MODEL = {
  sef: q => {
    // around the jaws, up to the eyes
    for (const s of [-1, 1]) q.tube([[s * 0.075, -0.06, 0.14], [s * 0.15, -0.05, 0.25], [s * 0.185, 0.06, 0.31], [s * 0.165, 0.17, 0.31]], [0.036, 0.034, 0.024, 0.005], lin(0xf6eedd), W1, { n: 6 });
  },
  srnak: q => {
    q.tube([[0, -0.34, 0], [0, 0.02, 0]], 0.022, lin(0x2a2a30), W1, { n: 6 });
    for (let i = 0; i < 12; i++) {
      const a = i * 0.5236,
        b = a + 0.5236;
      q.tube([[Math.sin(a) * 0.14, 0.2 + Math.cos(a) * 0.18, 0], [Math.sin(b) * 0.14, 0.2 + Math.cos(b) * 0.18, 0]], 0.02, lin(0xe5402c), W1, { n: 5 });
    }
    for (let i = -2; i <= 2; i++) (q.box([i * 0.045, 0.2, 0], [0.007, 0.32, 0.007], lin(0xf4f2ec)), q.box([0, 0.2 + i * 0.055, 0], [0.26, 0.007, 0.007], lin(0xf4f2ec)));
  },
  hrabac: q => {
    // the reel of a combine harvester
    for (const s of [-1, 1]) q.tube([[s * 0.2, 0, 0], [s * 0.225, 0, 0]], 0.15, lin(0xd2281e), W1, { n: 9, ref: [0, 0, 1] });
    for (let i = 0; i < 6; i++) q.box([0, Math.sin(i * 1.047) * 0.15, Math.cos(i * 1.047) * 0.15], [0.44, 0.035, 0.035], lin(0xffd23e));
  },
  kocourak: q => {
    const a = lin(0xd98a3a),
      b = lin(0xf6ead6);
    q.tube([[0, 0, 0], [0, 0.03, -0.14], [0, 0.16, -0.25], [0, 0.33, -0.24]], [0.035, 0.045, 0.045, 0.042], a, W1, { n: 7 });
    q.tube([[0, 0.33, -0.24], [0, 0.45, -0.17]], [0.043, 0.02], b, W1, { n: 7 });
  },
  mopsak: q => q.ico([0, 0, 0], [0.2, 0.18, 0.1], lin(0xff5a8a), W1, { d: 1 }),
};
const KDE = { sef: 'od', srnak: 'o', hrabac: 'd', kocourak: 'od' }; // who wears it: o owner, d dog
const IKONA = { sef: '🐗', srnak: '🎾', hrabac: '🌾', kocourak: '🐈', mopsak: '🐶' };
const zije = n => n && n.type === 'havet' && n.a && !n.mrt && !n.x.pryc && n.o.k !== 'vrana' && n.o.k !== 'hnizdo';
const kus = k => {
  const m = new T.Mesh((S.g[k] ||= toGeo(MODEL[k], 21)), flat());
  m.frustumCulled = false;
  m.layers.enable(2);
  return m;
};
// ---------- on the body ----------
function nasad(g, e, k, m) {
  const a = e.a,
    s = Math.sin(a.yaw),
    c = Math.cos(a.yaw);
  if (k === 'sef') {
    const h = a.H.hs * (a.big || 1);
    m.position.copy(a.rig.wp[a.ix.Head]);
    m.rotation.set(0, a.yaw + (a.headY || 0), 0);
    m.scale.setScalar(h * (e.kind === 'dog' && !a.human ? 1.35 : 0.85));
    if (a.kind === 'biped' || a.human) m.position.y += 0.03 * h;
    return;
  }
  if (k === 'srnak') {
    g.zb.stick(m, a, 'Spine2', 0.08, 0.02, -0.17, [0, 0, -0.6], 1.15);
    return;
  }
  if (k === 'hrabac') {
    const b = a.human ? a.rig.wp[a.ix.Spine1] : P.set(e.pos.x, e.pos.y + (e.air || 0) + a.by + a.H.r, e.pos.z);
    m.position.set(b.x, b.y + 0.27, b.z);
    m.rotation.set(g.time * (S.sbira > g.time ? 16 : 1.5), a.yaw, 0, 'YXZ');
    return;
  }
  // the tail
  const z = e.kind === 'dog' ? a.rear(P) : P.copy(a.rig.wp[0]);
  m.position.set(z.x - (e.kind === 'dog' ? 0 : s * 0.12), z.y + (e.kind === 'dog' ? 0.06 : 0), z.z - (e.kind === 'dog' ? 0 : c * 0.12));
  m.rotation.set(0, a.yaw, Math.sin(g.time * 5) * 0.35, 'YXZ');
}
function obleceni(g) {
  for (const e of g.ents)
    for (const k in KDE) {
      const id = e.team.id + e.kind + k,
        ma = S.mam[k] === 2 && KDE[k].includes(e.kind === 'dog' ? 'd' : 'o') && e.a && !e.team.hid && !g.ride && !(k === 'kocourak' && e.x.koc) && hyp(e.pos.x - g.cam.p.x, e.pos.z - g.cam.p.z) < 45;
      let m = S.na.get(id);
      if (!ma) {
        if (m) (m.removeFromParent(), S.na.delete(id));
        continue;
      }
      if (!m) (S.na.set(id, (m = kus(k))), g.scene.add(m));
      m.visible = e.a.mesh.visible && !(e.a.mesh.material.uniforms.uFade?.value < 0.45);
      if (m.visible) nasad(g, e, k, m);
    }
}
// ---------- the piece on its way from the boss to the pair ----------
function sleduj(g, dt) {
  if (!S.mam) {
    S.mam = {};
    for (const k in IKONA) if (porazen(g, k)) S.mam[k] = 2;
  }
  for (const k in IKONA) {
    const ma = porazen(g, k);
    if (!ma || S.mam[k]) continue;
    S.mam[k] = 1;
    const n = g.npcs.find(n => n.o && n.o.k === k),
      p = n ? n.pos : S.kde[k] || g.me.pos;
    S.let.push({ k, t: -1.7, x: p.x, z: p.z, l: [...(KDE[k] || 'd')].map(q => ({ m: kus(k), e: q === 'd' ? g.team0.dog : g.team0.owner })) });
  }
  for (const n of g.npcs) if (n.o && IKONA[n.o.k]) (S.kde[n.o.k] ||= { x: 0, z: 0 }), (S.kde[n.o.k].x = n.pos.x), (S.kde[n.o.k].z = n.pos.z);
  for (let i = S.let.length - 1; i >= 0; i--) {
    const q = S.let[i],
      k = Math.min(1, (q.t += dt) / 1.1);
    if (k <= 0) continue;
    for (const { m, e } of q.l) {
      if (!m.parent) (g.scene.add(m), fx('svist', { x: q.x, z: q.z }));
      const y = g.W.height(q.x, q.z) + 1;
      m.position.set(q.x + (e.pos.x - q.x) * k, y + (e.pos.y + (e.kind === 'dog' ? 0.7 : 1.4) - y) * k + Math.sin(k * 3.14) * 3, q.z + (e.pos.z - q.z) * k);
      m.scale.setScalar(4.5 - 3 * k);
      m.rotation.set(k * 9, k * 14, 0);
      g.parts.add(m.position.x, m.position.y, m.position.z, 0, 0, 0, { c: [1, 0.8, 0.3], s: 0.12, d: 0.5, glow: 1.6 });
    }
    if (k < 1) continue;
    for (const { m, e } of q.l) {
      g.parts.burst(m.position, 26, [1, 0.8, 0.3], { v: 3, up: 4, s: 0.08, glow: 1.4 });
      m.removeFromParent();
      if (e.a) e.a.sq = 0.5;
    }
    S.mam[q.k] = 2;
    bum('nabito', null, 0.9);
    fx('start', { vol: 0.6 });
    g.pop(IKONA[q.k], V3(g.me.pos.x, g.me.pos.y + 2.4, g.me.pos.z), '#ffd23e');
    S.let.splice(i, 1);
  }
}
const mam = k => S.mam && S.mam[k] === 2;
// ---------- tusks: a running man is a boar ----------
function kly(g) {
  for (const e of g.ents) {
    if (!e.mine || !e.a || e.x.ko || e.down > 0 || e.rag || e.x.jed || e.x.nes || e.thr || g.room || g.mode) continue;
    const v = hyp(e.vx, e.vz);
    if (v < 4.6) continue;
    for (const n of g.npcs) {
      if (!zije(n) || n.rag || g.time < (n.klyT || 0) || HAVET[n.o.k].boss) continue;
      const x = n.pos.x - e.pos.x,
        z = n.pos.z - e.pos.z,
        d = hyp(x, z);
      if (d > 1.15 + (HAVET[n.o.k].o.r || 0.1) || (x * e.vx + z * e.vz) / (d * v || 1) < 0.3) continue;
      n.klyT = g.time + 1.4;
      const a = Math.atan2(e.vx, e.vz) + (Math.random() - 0.5) * 0.5;
      g.zb.whack(n, { id: 'kly', dmg: 45, vx: Math.sin(a) * 11, vy: 7, vz: Math.cos(a) * 11, by: e });
      fx('boing', { x: n.pos.x, z: n.pos.z });
      fx('facka', { x: n.pos.x, z: n.pos.z });
      g.parts.dust(e.pos.x, e.pos.z, 8);
      g.shake(0.3, e);
    }
  }
}
// ---------- the ball ----------
function odraz(g, n, o) {
  if (!zije(n) || o.odr || !o.by || !o.by.mine || !(ARZ[o.id] || o.id === 'zuby') || o.id === 'utopenec' || g.time < S.micT) return;
  let b = null,
    bd = 9;
  for (const q of g.npcs) {
    if (q === n || !zije(q) || q.klid) continue;
    const d = hyp(q.pos.x - n.pos.x, q.pos.z - n.pos.z);
    if (d < bd) ((bd = d), (b = q));
  }
  if (!b) return;
  S.micT = g.time + 0.3;
  const m = { k: 'korist:mic', a: n.i, b: b.i };
  g.send(m);
  mic(g, m);
  const l = S.mic[S.mic.length - 1];
  if (l) l.dopad = () => zije(b) && g.zb.whack(b, { ...o, dmg: Math.max(14, (o.dmg || 10) * 0.7), odr: 1 });
}
function mic(g, m) {
  const a = g.npcBy(m.a),
    b = g.npcBy(m.b);
  if (!a || !b) return;
  const q = new T.Mesh((S.g.mic ||= toGeo(w => w.ico([0, 0, 0], 0.15, lin(0xd8ff2e), W1, { d: 1, m: [0, 0.6, 0] }), 3)), flat());
  q.frustumCulled = false;
  g.scene.add(q);
  S.mic.push({ m: q, x: a.pos.x, y: a.pos.y + (a.air || 0) + 0.6, z: a.pos.z, b, t: 0 });
  fx('plop', { x: a.pos.x, z: a.pos.z, vol: 1 });
}
function mice(g, dt) {
  for (let i = S.mic.length - 1; i >= 0; i--) {
    const q = S.mic[i],
      k = Math.min(1, (q.t += dt) / 0.28),
      b = q.b.pos;
    q.m.position.set(q.x + (b.x - q.x) * k, q.y + (b.y + (q.b.air || 0) + 0.5 - q.y) * k + Math.sin(k * 3.14) * 1.1, q.z + (b.z - q.z) * k);
    g.parts.add(q.m.position.x, q.m.position.y, q.m.position.z, 0, 0, 0, { c: [0.8, 1, 0.2], s: 0.08, d: 0.25, glow: 1 });
    if (k < 1) continue;
    q.m.removeFromParent();
    S.mic.splice(i, 1);
    fx('facka', { x: b.x, z: b.z, vol: 0.6 });
    q.dopad && q.dopad();
  }
}
// ---------- meat rolls to them ----------
function magnet(g, dt) {
  for (const q of g.maso.M.m.values()) {
    if (q.t < 0.6) continue;
    let b = null,
      bd = 7;
    for (const e of g.ents) {
      if (!e.mine || e.x.ko || e.down > 0) continue;
      const d = hyp(e.pos.x - q.x, e.pos.z - q.z);
      if (d < bd) ((bd = d), (b = e));
    }
    if (!b || bd < 0.3) continue;
    const v = Math.min(bd, (13 - bd) * dt);
    q.x += ((b.pos.x - q.x) / bd) * v;
    q.z += ((b.pos.z - q.z) / bd) * v;
    S.sbira = g.time + 0.3;
  }
}
// ---------- the second life ----------
function zivot(g) {
  for (const e of g.ents) {
    if (!e.mine) continue;
    if (e.x.koc && g.time > e.kocT) {
      delete e.x.koc;
      if (e.a) g.parts.burst(P.set(e.pos.x, e.pos.y + 0.8, e.pos.z), 12, [1, 0.6, 0.2], { v: 1.6, up: 2.5, s: 0.07 });
    }
    if (!e.x.ko || e.x.koc || e.unos) {
      e.kocA = 0;
      continue;
    }
    e.kocA ||= g.time + 0.8;
    if (g.time < e.kocA) continue;
    e.kocA = 0;
    e.x.koc = 1;
    e.kocT = g.time + 60;
    wakeUp(g, e, { vy: 5.5, say: 0 });
    const m = { k: 'korist:vst', t: e.team.id, d: e.kind === 'dog' ? 1 : 0 };
    g.send(m);
    vstal(g, m);
  }
}
function vstal(g, m) {
  const t = g.teams.find(q => q.id === m.t),
    e = t && (m.d ? t.dog : t.owner);
  if (!e || !e.a) return;
  P.set(e.pos.x, e.pos.y + 0.8, e.pos.z);
  fx('kvik', { x: P.x, z: P.z, vol: 1 });
  fx('boing', { x: P.x, z: P.z });
  g.parts.burst(P, 34, [1, 0.6, 0.2], { v: 4, up: 6, s: 0.12, glow: 0.6 });
  g.pop('🐈', V3(P.x, P.y + 1.6, P.z), '#ffd23e');
}
// ---------- the pug that stayed ----------
function mopsik(g, dt) {
  for (const t of g.teams) {
    const o = t.owner,
      d = t.dog;
    let q = S.mop.get(t);
    if (!mam('mopsak') || t.hid || !d.a || g.room || g.ride || hyp(d.pos.x - g.cam.p.x, d.pos.z - g.cam.p.z) > 70) {
      if (q) (q.a.dispose(), S.mop.delete(t));
      continue;
    }
    if (!q) {
      S.mop.set(t, (q = { a: new Quad(g.defs.havet_mops), x: d.pos.x - 1, z: d.pos.z - 1, yaw: 0, v: 0, w: 0 }));
      q.a.big = 0.8;
      g.scene.add(q.a.mesh);
    }
    let n = null,
      bd = 10;
    for (const m of g.npcs) {
      if (!zije(m) || m.klid || m.rag) continue;
      const l = hyp(m.pos.x - q.x, m.pos.z - q.z);
      if (l < bd && hyp(m.pos.x - d.pos.x, m.pos.z - d.pos.z) < 14) ((bd = l), (n = m));
    }
    const c = n ? n.pos : o.x.ko ? o.pos : d.x.ko ? d.pos : d.pos,
      x = c.x - q.x,
      z = c.z - q.z,
      l = hyp(x, z) || 1,
      st = n ? 0.7 + (HAVET[n.o.k].boss ? 0.8 : 0) : 1.7;
    if (l > 30) ((q.x = d.pos.x - Math.sin(d.yaw)), (q.z = d.pos.z - Math.cos(d.yaw)));
    q.v = damp(q.v, l > st ? Math.min(n ? 8.5 : 9, 1.5 + l * 1.6) : 0, 8, dt);
    if (l > 0.3) q.yaw = dampA(q.yaw, Math.atan2(x, z), 10, dt);
    Q.set(q.x + Math.sin(q.yaw) * q.v * dt, 0, q.z + Math.cos(q.yaw) * q.v * dt);
    g.W.collide(Q, 0.18);
    q.x = Q.x;
    q.z = Q.z;
    q.w -= dt;
    if (n && l < st + 0.4 && q.w < 0) {
      q.w = 0.8;
      q.a.do('bark', 0.3);
      fx('hryz', { x: q.x, z: q.z, vol: 0.5 });
      if (g.simHost()) g.hony.ublizit(g, { i: n.i, d: r2(HAVET[n.o.k].boss ? 15 : Math.max(12, n.hpM * 0.15)), vx: r2((x / l) * 4), vy: 3, vz: r2((z / l) * 4), t: t.id, a: 0, id: 'mopsik' });
    } else if (!n && q.v < 0.2 && q.w < 0) {
      q.w = 3 + Math.random() * 4;
      q.a.do(Math.random() < 0.6 ? 'sit' : 'sniff', 2.5);
      if (Math.random() < 0.4) g.parts.add(q.x, g.W.height(q.x, q.z) + 0.8, q.z, 0, 0.7, 0, { c: [1, 0.3, 0.5], s: 0.09, g: 0, d: 1 });
    }
    const a = q.a;
    a.pos.set(q.x, g.W.height(q.x, q.z), q.z);
    a.yaw = q.yaw;
    a.v = q.v;
    a.update(Math.min(dt, 0.05));
  }
  for (const [t, q] of S.mop) if (!g.teams.includes(t)) (q.a.dispose(), S.mop.delete(t));
}
export default {
  id: 'korist',
  order: 95,
  init(g) {
    S = { g: {}, na: new Map(), let: [], mic: [], mop: new Map(), kde: {}, mam: null, micT: 0, sbira: 0 };
    g.korist = { S, mam };
  },
  leave(g) {
    for (const m of S.na.values()) m.removeFromParent();
    for (const q of S.let) (q.l.forEach(l => l.m.removeFromParent()), (S.mam[q.k] = 2));
    for (const q of S.mic) q.m.removeFromParent();
    for (const q of S.mop.values()) q.a.dispose();
    S.na.clear();
    S.mop.clear();
    S.let.length = S.mic.length = 0;
    S.kde = {};
  },
  step(g, dt) {
    if (!g.ui.game) return;
    if (!S.hot) {
      S.hot = 1;
      const wh = g.zb.whack;
      g.zb.whack = (n, o) => {
        const r = wh(n, o);
        if (mam('srnak')) odraz(g, n, o);
        return r;
      };
    }
    sleduj(g, dt);
    obleceni(g);
    if (mam('sef')) kly(g);
    if (mam('hrabac')) magnet(g, dt);
    if (mam('kocourak')) zivot(g);
    mice(g, dt);
    mopsik(g, dt);
  },
  msg: { mic: (g, m) => mic(g, m), vst: (g, m) => vstal(g, m) },
};
