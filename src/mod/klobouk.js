// HATS ARE NOT A DECORATION. One thing = one trick, the same one for the beast and for whoever knocks it off and puts it on:
// 1 glasses step aside, 2 top hat vanishes in smoke, 3 chain is full of meat, 4 crown is served by the small ones, 5 propeller flies.
// One thing on one head (e.x.kl, the same numbers as STYL). A friend's shot or bite takes it off again.
// The host leads the beasts, the phone of the wearer computes what it does for him, the picture is everywhere.
import * as T from 'three';
import { V3, damp, wrap } from '../actors.js';
import { toGeo, lin } from '../lp.js';
import { fx, every } from '../audio.js';
import { flat } from '../zbrane/modely.js';
import { bum } from '../hony/zvuk.js';
import { ARZ, SMRT } from '../hony/arzenal.js';
import { TED } from '../ostrovy.js';
import { HAVET } from './hony.js';
import { STYL, hlavaP } from './styl.js';
import { at } from './zakladna.js';
const hyp = Math.hypot,
  r2 = v => Math.round(v * 100) / 100,
  rnd = (a, b) => a + Math.random() * (b - a),
  uid = () => Math.random().toString(36).slice(2, 8);
const zije = n => n.type === 'havet' && !n.mrt;
const boss = n => !!HAVET[n.o.k].boss;
let S;
const nej = (g, p, r = 1e9) => {
  let b = null;
  for (const e of g.ents) {
    if (!e.a || e.x.ko || e.team.hid) continue;
    const d = hyp(e.pos.x - p.x, e.pos.z - p.z);
    if (d < r) ((r = d), (b = e));
  }
  return b;
};
const kdo = (g, m) => {
  const t = g.teams.find(q => q.id === m.t);
  return t && (m.d ? t.dog : t.owner);
};
const ref = e => ({ t: e.team.id, d: e.kind === 'dog' ? 1 : 0 });
const vsem = (g, m, f) => (g.send(m), f(g, m));
const volno = (g, x, z, r = 0.6) => g.W.dist(x, z) > 1 && !g.W.near(x, z, r, []).length;

// ==================== the beasts, host only ====================
const jdi = (g, n, x, z, v, dt, r = 0.3) => {
  n.go(x, z, v, dt, r);
  n.pos.x += Math.sin(n.yaw) * n.v * dt;
  n.pos.z += Math.cos(n.yaw) * n.v * dt;
  g.W.collide(n.pos, boss(n) ? 0.5 : 0.24);
};
// true = this is all he does now
function krok(g, n, dt, H) {
  const s = n.x.st;
  if (n.gar) {
    if (zije(n.gar) && g.npcs.includes(n.gar)) return true; // he carries, the king moves him
    // nobody to serve: home
    n.gar = null;
    n.utk = rnd(4, 6);
    return false;
  }
  if (!s) return S.kral ? klan(g, n, dt, H) : false;
  // dressed ones do not run away
  if (n.klid && !boss(n) && (n.hp < (n.hpK ?? n.hpM) || nej(g, n.pos, 4.5))) ((n.klid = null), bum(H.zv, n.pos, 0.6));
  return s === 4 ? kral(g, n, dt, H) : s === 5 ? vrtule(g, n, dt, H) : false;
}
// the four who carry: his own kind, a big one hires somebody small
const NOSIC = n => (boss(n) ? HAVET[n.o.k].rodi : HAVET[n.o.k].hp < 40 && n.o.k) || { park: 'krysa', vista: 'veverka', vyhlidka: 'hrabos' }[TED.id] || 'krysa';
function kral(g, n, dt, H) {
  if (!n.nos) {
    const k = NOSIC(n),
      o = HAVET[k].o;
    n.nos = [];
    for (let i = 0; i < 4; i++) {
      const q = g.hony.dej(g, k, n.pos.x + (i % 2 ? 0.5 : -0.5), n.pos.z + (i < 2 ? 0.5 : -0.5), 0);
      if (!q) continue;
      delete q.x.st;
      q.gar = n;
      n.nos.push(q);
    }
    n.x.no = r2((o.h || 0.24) + (o.r || 0.14) * 1.2);
  }
  if (!n.x.no) return false;
  n.nos = n.nos.filter(q => zije(q) && g.npcs.includes(q));
  const L = n.nos;
  if (L.length < 2) {
    // down from the throne
    delete n.x.no;
    n.x.toc = 1;
    n.out = 2.4;
    n.klid = null;
    for (const q of L) q.gar = null;
    vsem(g, { k: 'klobouk:bac', x: r2(n.pos.x), z: r2(n.pos.z) }, bac);
    return true;
  }
  if (n.klid && boss(n) && (n.hp < (n.hpK ?? n.hpM) || nej(g, n.pos, 9))) ((n.dom = { x: n.klid.x, z: n.klid.z }), (n.klid = null));
  const K = n.klid,
    e = !K && nej(g, n.pos, 70);
  let c = null;
  if (K) {
    if ((K.t -= dt) < 0 || !K.go) ((K.t = rnd(4, 8)), (K.go = { x: K.x + rnd(-6, 6), z: K.z + rnd(-6, 6) }));
    c = K.go;
  } else if (e) c = e.pos;
  n.v = 0;
  if (c) {
    const w = wrap(Math.atan2(c.x - n.pos.x, c.z - n.pos.z) - n.yaw),
      d = hyp(c.x - n.pos.x, c.z - n.pos.z);
    // a heavy load turns slowly: one step aside is enough
    if (d > 1.5 && (K || d > 5 || Math.abs(w) < 1)) n.yaw += Math.max(-1.7 * dt, Math.min(1.7 * dt, w));
    if (!K || d > 1.2) n.v = K ? 1.1 : H.v * (0.35 + 0.13 * L.length);
    const x = n.pos.x,
      z = n.pos.z;
    n.pos.x += Math.sin(n.yaw) * n.v * dt;
    n.pos.z += Math.cos(n.yaw) * n.v * dt;
    g.W.collide(n.pos, 0.6);
    if (n.v > 0.5 && hyp(n.pos.x - x, n.pos.z - z) < n.v * dt * 0.4) n.yaw += 1.5 * dt;
  }
  const s = Math.sin(n.yaw),
    k = Math.cos(n.yaw),
    w = boss(n) ? 0.55 : 0.2,
    l = Math.max(0.3, (H.o.l || 0.5) * 0.42);
  for (let i = 0; i < L.length; i++) {
    const q = L[i],
      a = i % 2 ? w : -w,
      b = i < 2 ? l : -l;
    q.pos.x = n.pos.x + s * b + k * a;
    q.pos.z = n.pos.z + k * b - s * a;
    q.yaw = n.yaw;
    q.v = n.v;
    q.klid = null;
  }
  if (!K)
    for (const q of g.ents) {
      if (!q.a || q.air > 0.9 || g.time < (q.krT || 0) || hyp(q.pos.x - n.pos.x, q.pos.z - n.pos.z) > (boss(n) ? 1.9 : 1.05)) continue;
      q.krT = g.time + 1.6;
      g.hony.hurt(g, q, { vx: s * 9 + k * 5, vz: k * 9 - s * 5, w: boss(n) ? 'beran' : 'kous', n });
    }
  return true;
}
// flies above everybody, comes down to bite. Shot hard enough it falls like a stone
function vrtule(g, n, dt, H) {
  const B = boss(n),
    V = B ? 4.6 : 3.4,
    vyska = v => n.x.vr !== v && (n.x.vr = v);
  if (n.klid) {
    vyska(1.8);
    return false;
  }
  const e = nej(g, n.pos, 70);
  if (!e) return false;
  const f = (n.fv ||= { t: rnd(1.5, 3), s: 0 }),
    d = hyp(e.pos.x - n.pos.x, e.pos.z - n.pos.z);
  f.t -= dt;
  if (f.s === 0) {
    vyska(V);
    const a = Math.atan2(n.pos.x - e.pos.x, n.pos.z - e.pos.z) + 0.9;
    jdi(g, n, e.pos.x + Math.sin(a) * 4.5, e.pos.z + Math.cos(a) * 4.5, H.v * 0.75, dt);
    if (f.t < 0 && d < 9) {
      // stops in the air: this is the moment to get away
      f.s = 1;
      f.t = 0.65;
      bum(H.zv, n.pos, 1);
      g.send({ k: 'hony:z', z: H.zv, x: r2(n.pos.x), z2: r2(n.pos.z) });
    }
  } else if (f.s === 1) {
    n.v = 0;
    n.face(e.pos.x, e.pos.z, dt, 8);
    if (f.t < 0) {
      f.s = 2;
      f.t = 0.5;
      f.x = e.pos.x;
      f.z = e.pos.z;
      vyska(0);
      if (B) g.cinkani.kruh(f.x, f.z, 2.4);
    }
  } else if (f.s === 2) {
    const k = Math.min(1, dt / Math.max(dt, f.t + dt));
    n.pos.x += (f.x - n.pos.x) * k;
    n.pos.z += (f.z - n.pos.z) * k;
    if (f.t < 0) {
      f.s = 3;
      f.t = B ? 1.6 : 1.1;
      if (B) vsem(g, { k: 'klobouk:bac', x: r2(n.pos.x), z: r2(n.pos.z) }, bac);
      for (const q of g.ents) {
        const x = q.pos.x - n.pos.x,
          z = q.pos.z - n.pos.z,
          l = hyp(x, z) || 1;
        if (q.a && l < (B ? 2.4 : 1.1) && !(q.air > 0.8)) g.hony.hurt(g, q, { vx: (x / l) * 5, vz: (z / l) * 5, w: B ? 'beran' : 'kous', n });
      }
    }
  } else if (f.t < 0) ((f.s = 0), (f.t = rnd(2.2, 3.6)));
  return true;
}
// a hit on somebody dressed: how much is left of it, -1 = nothing happened at all
function rana(g, n, m, D) {
  const s = n.x.st;
  if (s === 1 && ARZ[m.id] && !n.x.toc) {
    if (g.time < (n.uhT || 0)) return -1;
    if (g.time - (n.uhL || -99) > 4) n.x.uh = 0;
    n.uhL = g.time;
    // three times, then he is out of breath. Teeth never miss
    if ((n.x.uh || 0) >= 3) return D;
    n.x.uh = (n.x.uh || 0) + 1;
    n.uhT = g.time + 0.32;
    const a = Math.atan2(m.vx, m.vz) + (n.x.uh % 2 ? 1.57 : -1.57),
      l = boss(n) ? 2 : 1.5;
    n.pos.x += Math.sin(a) * l;
    n.pos.z += Math.cos(a) * l;
    g.W.collide(n.pos, 0.3);
    n.klid = null;
    vsem(g, { k: 'klobouk:uh', i: n.i }, uhB);
    return -1;
  }
  if (s === 2 && !n.cyB && n.hp - D < n.hpM * 0.5) {
    // the hit that should have broken him goes into smoke, he stands behind you
    const e = nej(g, n.pos, 40) || n;
    for (let i = 0; i < 12; i++) {
      const a = (e.yaw || 0) + Math.PI + (i % 2 ? 1 : -1) * i * 0.26,
        x = e.pos.x + Math.sin(a) * 5.5,
        z = e.pos.z + Math.cos(a) * 5.5;
      if (!volno(g, x, z)) continue;
      n.cyB = 1;
      n.hp = Math.min(n.hp, n.hpM * 0.5);
      n.x.hp = r2(n.hp / n.hpM);
      n.klid = n.sk = n.on = null;
      delete n.x.na;
      delete n.x.toc;
      n.run = 0;
      n.out = 0.8;
      vsem(g, { k: 'klobouk:zm', x: r2(n.pos.x), z: r2(n.pos.z), X: r2(x), Z: r2(z) }, zm);
      n.pos.set(x, g.W.height(x, z), z);
      n.a?.pos.copy(n.pos);
      return -1;
    }
    return D;
  }
  if (s === 3 && D > 0 && g.time > (n.reT || 0) && (n.reN = n.reN || 0) < 6) {
    // meat falls out of him with every hit
    n.reN++;
    n.reT = g.time + 0.12;
    const a = rnd(0, 6.28);
    vsem(g, { k: 'klobouk:dar', id: uid(), x: r2(n.pos.x + Math.sin(a) * 1.5), z: r2(n.pos.z + Math.cos(a) * 1.5), kc: Math.round(HAVET[n.o.k].kc * (n.x.f || 1) * (boss(n) ? 0.1 : 0.7)) }, dar);
  }
  if (s === 4 && n.x.no && (m.id === 'zuby' || m.id === 'pes')) {
    // no teeth reach up there: he bites the one below
    const q = (n.nos || []).find(zije);
    if (q) return ((n.klid = null), g.hony.ublizit(g, { ...m, i: q.i }), -1);
  }
  if (s === 5 && n.x.vr) {
    n.vrD = (n.vrD || 0) + D;
    if (n.vrD > n.hpM * (boss(n) ? 0.12 : 0.35)) {
      n.vrD = 0;
      n.x.vr = 0;
      n.fv = { s: 3, t: 0.4 };
      n.klid = null;
      n.x.toc = 1;
      n.tocD = 0;
      n.out = 2.4;
      vsem(g, { k: 'klobouk:bac', x: r2(n.pos.x), z: r2(n.pos.z) }, bac);
    }
  }
  return D;
}
// before a crown on somebody's head all the small fry sits down
function klan(g, n, dt, H) {
  if (H.hp > 30 || H.ai === 'nic' || H.ai === 'vrana') return false;
  if (n.hp < (n.hpS ?? n.hp)) n.zlT = g.time + 5; // whoever is hurt has no manners
  n.hpS = n.hp;
  if (g.time < (n.zlT || 0)) return false;
  for (const e of g.ents) {
    if (e.x.kl !== 4 || !e.a || e.x.ko || hyp(e.pos.x - n.pos.x, e.pos.z - n.pos.z) > 5) continue;
    n.v = 0;
    n.utk = 0;
    n.face(e.pos.x, e.pos.z, dt, 8);
    if (n.a.actn !== 'sit') n.a.do('sit', 2);
    return true;
  }
  return false;
}

// ==================== what everybody sees ====================
function bac(g, m) {
  const P = V3(m.x, g.W.height(m.x, m.z) + 0.1, m.z);
  bum('zem', P, 0.9);
  g.parts.burst(P, 22, [0.5, 0.4, 0.28], { v: 4, up: 3, s: 0.11 });
}
const blysk = (g, P) => {
  fx('svist', { x: P.x, z: P.z, vol: 1 });
  g.parts.burst(P, 12, [1, 1, 1], { v: 1.8, up: 1, s: 0.08, glow: 3 });
};
function uhB(g, m) {
  const n = g.npcBy(m.i);
  if (n && n.a) blysk(g, hlavaP(n, V3()));
}
function uhl(g, m) {
  const e = kdo(g, m);
  if (e && e.a) blysk(g, e.a.headTop(V3()));
}
const kour = (g, x, z) => g.parts.burst(V3(x, g.W.height(x, z) + 0.6, z), 38, [0.72, 0.6, 0.95], { v: 3.4, up: 2.6, s: 0.28 });
function zm(g, m) {
  kour(g, m.x, m.z);
  kour(g, m.X, m.Z);
  bum('vybuch', m, 0.4);
  fx('start', { x: m.X, z: m.Z });
}
function dar(g, m) {
  bum('krev', m, 0.5);
  g.maso.loz(g, m.id, m.x, m.z, m.kc);
}
const geo = s => (S.g[s] ||= toGeo(STYL[s][2], 60 + s));
const list = () =>
  (S.g.v ||= toGeo(q => {
    q.box([0, 0, 0], [0.62, 0.02, 0.07], lin(0x3aa8ff));
    q.box([0, 0, 0], [0.07, 0.02, 0.62], lin(0xffd23e));
  }, 66));
const mesh = (g, G) => {
  const m = new T.Mesh(G, flat());
  m.frustumCulled = false;
  g.scene.add(m);
  return m;
};
// ---------- a hat on the ground ----------
function pad(g, m) {
  if (S.zem.has(m.id)) return;
  S.zem.set(m.id, { id: m.id, s: m.s, x: m.x, z: m.z, X: m.x + m.vx, Z: m.z + m.vz, h: m.h || 0.6, t: 0, m: mesh(g, geo(m.s)), kdo: m.o });
  fx('svist', { x: m.x, z: m.z, vol: 0.7 });
}
const hod = (g, s, x, z, vx, vz, o, h) => {
  if (!volno(g, x + vx, z + vz, 0.4)) vx = vz = 0;
  vsem(g, { k: 'klobouk:pad', id: uid(), s, x: r2(x), z: r2(z), vx: r2(vx), vz: r2(vz), o, h: r2(h) }, pad);
};
const jmeno = e => e.team.id + (e.kind === 'dog' ? 'd' : 'o');
// whoever comes first has it, the host is the judge
function chci(g, m) {
  const q = S.zem.get(m.id),
    e = q && kdo(g, m);
  if (g.simHost() && e && e.a) vsem(g, { ...m, k: 'klobouk:vz', s: q.s }, vzal);
}
const zapis = (g, e, s) => {
  if (e.team !== g.team0) return;
  const D = g.md('klobouk'),
    k = e.kind === 'dog' ? 'd' : 'o';
  // the newest one wins when two saves meet: numbers keep the higher value
  D[k] = Math.max(Date.now(), Math.floor((D[k] || 0) / 10) + 1) * 10 + s;
  g.save();
};
function vzal(g, m) {
  const q = S.zem.get(m.id),
    e = kdo(g, m);
  if (q) (q.m.removeFromParent(), S.zem.delete(m.id));
  if (!e || !e.a) return;
  zapis(g, e, m.s);
  fx('start', { x: e.pos.x, z: e.pos.z });
  g.parts.burst(e.a.headTop(V3()), 18, [1, 0.85, 0.3], { v: 2, up: 2.6, s: 0.06, glow: 2 });
  if (!e.mine) return;
  const st = e.x.kl;
  e.x.kl = m.s;
  if (st) hod(g, st, e.pos.x, e.pos.z, -Math.sin(e.yaw) * 1.6, -Math.cos(e.yaw) * 1.6, jmeno(e), 1);
}
// a friend took it off his head. It flies a few steps away and both run
function srazit(g, e, o = {}) {
  if (!e.mine || !e.x.kl) return;
  const s = e.x.kl,
    a = o.vx || o.vz ? Math.atan2(o.vx, o.vz) + rnd(-0.6, 0.6) : rnd(0, 6.28);
  delete e.x.kl;
  zapis(g, e, 0);
  g.send({ k: 'klobouk:nic', ...ref(e) });
  hod(g, s, e.pos.x, e.pos.z, Math.sin(a) * 2.6, Math.cos(a) * 2.6, jmeno(e), e.kind === 'dog' ? 0.8 : 1.6);
  fx('facka', { x: e.pos.x, z: e.pos.z });
}

// ==================== what it does for the wearer ====================
// glasses: the first hit of every fight goes past
function uhne(g, e) {
  const prvni = e.x.kl === 1 && g.time - (e.klT ?? -99) > 8;
  e.klT = g.time;
  if (!prvni) return false;
  const s = Math.random() < 0.5 ? 7 : -7;
  e.vx += Math.cos(e.yaw) * s;
  e.vz -= Math.sin(e.yaw) * s;
  e.hoS = g.time + 0.6;
  vsem(g, { k: 'klobouk:uhl', ...ref(e) }, uhl);
  return true;
}
// top hat: instead of lying there he stands somewhere else
function zmiz(g, e) {
  if (e.x.kl !== 2 || g.time < (e.cylT || 0)) return false;
  for (let i = 0; i < 14; i++) {
    const a = e.yaw + Math.PI + (i % 2 ? 1 : -1) * i * 0.24,
      x = e.pos.x + Math.sin(a) * 5,
      z = e.pos.z + Math.cos(a) * 5;
    if (!volno(g, x, z)) continue;
    e.cylT = g.time + 60;
    vsem(g, { k: 'klobouk:zm', x: r2(e.pos.x), z: r2(e.pos.z), X: r2(x), Z: r2(z) }, zm);
    e.pos.set(x, g.W.height(x, z), z);
    e.vx = e.vz = e.vy = e.air = 0;
    e.down = 0;
    e.team.leash.init = false;
    e.hoS = e.imu = g.time + 2.2;
    return true;
  }
  return false;
}
// propeller: hold the jump and float
function vznas(g, e, dt) {
  if (!(e.air > 0)) e.klV = 5;
  if (e !== g.me || !(e.air > 0.05) || e.down > 0 || e.x.ko || !(e.klV > 0) || !S.skok) return;
  e.klV -= dt;
  e.vy = Math.max(-0.6, Math.min(2.6, (2.9 - e.air) * 2)) + 11 * dt;
  e.pos.x += e.vx * 0.45 * dt;
  e.pos.z += e.vz * 0.45 * dt;
  if (every('vrt', 0.13)) fx('svist', { x: e.pos.x, z: e.pos.z, vol: 0.25 });
}
// ---------- on the head, after the pose of this frame is ready ----------
const Q = new T.Quaternion(),
  O = V3();
function nasad(g, e, s) {
  const a = e.a,
    m = mesh(g, geo(s)),
    puv = Object.prototype.hasOwnProperty.call(a, 'commit') ? a.commit : null,
    zav = a.commit;
  m.layers.enable(2);
  const w = s === 5 && new T.Mesh(list(), flat());
  if (w) (m.add(w), w.position.set(0, 0.3, 0), (w.frustumCulled = false));
  const f = (a.commit = function () {
    zav.call(a);
    if (!a.faceQ) return;
    Q.copy(a.faceQ);
    const k = a.H.hs * (a.big || 1);
    m.position.copy(a.rig.wp[a.ix.Head]).add(O.set(0, (s === 3 ? 0.06 : s === 1 ? 0.09 : 0.12) * k, s === 1 ? -0.05 * k : 0).applyQuaternion(Q));
    m.quaternion.copy(Q);
    m.scale.setScalar(k * 1.12);
    m.visible = a.mesh.visible && !(a.mesh.material.uniforms.uFade?.value < 0.45);
  });
  return { s, a, w, off: () => (a.commit === f && (puv ? (a.commit = puv) : delete a.commit), m.removeFromParent()) };
}

// ==================== the collection under the roof: everybody you have caught, in everything he wore ====================
const DRUHY = () => Object.keys(HAVET).filter(k => !HAVET[k].boss && !/^(vrana|dvoj|hnizdo)/.test(k));
function hlavy(g) {
  const kdy = g.md('hony').kdo || {},
    A = g.md('styl').a || {},
    D = DRUHY(),
    W = [[0, 1]];
  return toGeo(q => {
    D.forEach((k, i) => {
      const o = HAVET[k].o,
        n = Math.ceil(D.length / 2),
        r = i < n ? 0 : 1,
        x = ((r ? i - n : i) - ((r ? D.length - n : n) - 1) / 2) * 0.53,
        y = -r * 0.56,
        zna = kdy[k] || [1, 2, 3, 4, 5].some(s => A[k + s]),
        B = c => lin(zna ? c : 0x17130f), // who has never been caught is only a shadow
        b = B(o.c ?? 0xd9b485),
        u = B(o.earc ?? 0x3a2a20),
        P = (a, b, c) => [x + a, y + b, c],
        sn = Math.min(1.5, o.sn ?? (k === 'mops' ? 0.4 : 1)),
        E = o.ear || (k === 'mops' ? 'fold' : 'point');
      q.tube([P(0, 0.14, 0), P(0, r ? 0.5 : 0.3, -0.02)], 0.008, lin(0xe8dcc0), W, { n: 3 });
      q.ico(P(0, 0, 0), [0.145, 0.135, 0.14], b, W, { s: i });
      q.ico(P(0, -0.045, 0.1 + 0.05 * sn), [0.075, 0.06, 0.05 + 0.05 * sn], B(o.mask ?? 0x3a2a20), W, { s: i + 3 });
      q.ico(P(0, -0.025, 0.155 + 0.1 * sn), 0.024, B(o.tail === 'thin' ? 0xe08a88 : 0x18130f), W);
      for (const s of [-1, 1]) {
        if (E === 'hare') q.tube([P(s * 0.06, 0.1, 0), P(s * 0.09, 0.32, -0.02)], [0.045, 0.02], u, W, { n: 5 });
        else if (E === 'point') q.tube([P(s * 0.09, 0.08, 0), P(s * 0.115, 0.22, -0.01)], [0.055, 0.006], u, W, { n: 4 });
        else q.ico(P(s * 0.15, E === 'flop' ? -0.01 : 0.075, 0), [0.03, E === 'flop' ? 0.1 : 0.05, 0.055], u, W, { s: i });
        if (o.rohy) q.tube([P(s * 0.05, 0.1, 0), P(s * 0.13, 0.24, -0.04), P(s * 0.1, 0.32, -0.1)], [0.026, 0.018, 0.006], B(0xd8c8a0), W, { n: 5 });
        if (o.kly) q.tube([P(s * 0.06, -0.07, 0.19), P(s * 0.085, 0.01, 0.23)], [0.018, 0.005], B(0xf6eedd), W, { n: 4 });
        q.ico(P(s * 0.06, 0.035, 0.125), 0.026, B(0xffffff), W);
        q.ico(P(s * 0.06, 0.035, 0.146), 0.013, B(0x18130f), W);
      }
      // all five fit on one head: on the eyes, round the neck and a tower on top
      let v = 0;
      for (const s of [1, 3, 2, 4, 5]) {
        if (!A[k + s]) continue;
        const c = s === 1 ? 0.86 : s === 3 ? 0.95 : 0.72,
          y0 = s === 1 ? 0.01 : s === 3 ? 0.02 : 0.115 - 0.15 * c + v,
          M = p => P(p[0] * c, p[1] * c + y0, p[2] * c),
          R = r => (Array.isArray(r) ? r.map(q => q * c) : r * c);
        STYL[s][2]({ box: (p, r, ...a) => q.box(M(p), R(r), ...a), ico: (p, r, ...a) => q.ico(M(p), R(r), ...a), tube: (p, r, ...a) => q.tube(p.map(M), R(r), ...a) });
        v += s === 2 ? 0.2 : s === 4 ? 0.12 : 0;
      }
    });
  }, 71);
}
function sbirka(g) {
  const h = Object.keys(g.md('styl').a || {}).length,
    s = h + '|' + Object.keys(g.md('hony').kdo || {}).length;
  if (S.sb && S.sbS === s) return;
  if (S.sb) {
    if (h > parseInt(S.sbS)) S.sbN = 1;
    S.sb.removeFromParent();
    S.sb.geometry.dispose();
  }
  S.sbS = s;
  const [x, z] = at(0, 1.55);
  S.sb = new T.Mesh(hlavy(g), flat());
  S.sb.frustumCulled = false;
  S.sb.scale.setScalar(1.3);
  S.sbY = g.W.height(...at(0, 1.35)) + 2.72;
  S.sb.position.set(x, S.sbY, z);
  (g.isle || g.scene).add(S.sb);
}

export default {
  id: 'klobouk',
  order: 98,
  init(g) {
    S = { g: {}, zem: new Map(), na: new Map(), kral: false, vr: new Map() };
    g.klob = {
      S,
      krok: (n, dt, H) => krok(g, n, dt, H),
      rana: (n, m, D) => rana(g, n, m, D),
      uhne: e => uhne(g, e),
      zmiz: e => zmiz(g, e),
      srazit: (e, o) => srazit(g, e, o),
      kral: () => S.kral,
      // it will certainly come after 40 plain ones. The counters only grow, so two saves can meet
      jiste: () => (g.md('hony').zab || 0) - (g.md('styl').od || 0) >= 40 && !g.npcs.some(n => n.x.st && !n.mrt),
      // this shot goes past him, no blood
      mimo: (n, o) => n.x.st === 1 && !!ARZ[o.id] && !n.x.toc && (n.x.uh || 0) < 3,
    };
    SMRT.push((g, n, m) => {
      if (n.x.st && !n.klZ) ((n.klZ = 1), hod(g, n.x.st, n.pos.x, n.pos.z, rnd(-1.6, 1.6), rnd(-1.6, 1.6), '', 0.6 + (n.a?.air || 0)));
      // a chain on somebody's neck: one more piece falls out of everything he brings down
      const t = !boss(n) && HAVET[n.o.k].v && n.o.k !== 'vrana' && g.teams.find(t => t.id === m.t);
      if (t && (t.owner.x.kl === 3 || t.dog.x.kl === 3)) vsem(g, { k: 'klobouk:dar', id: uid(), x: r2(n.pos.x + rnd(-1.2, 1.2)), z: r2(n.pos.z + rnd(-1.2, 1.2)), kc: Math.round(HAVET[n.o.k].kc * (n.x.f || 1)) }, dar);
    });
  },
  leave() {
    for (const q of S.zem.values()) q.m.removeFromParent();
    for (const m of S.vr.values()) m.removeFromParent();
    S.zem.clear();
    S.vr.clear();
    S.sb = null;
  },
  sync(g, send) {
    for (const q of S.zem.values()) send({ k: 'klobouk:pad', id: q.id, s: q.s, x: r2(q.X), z: r2(q.Z), vx: 0, vz: 0, o: '' });
  },
  step(g, dt) {
    if (!S.hot) {
      S.hot = 1;
      const u = g.ui,
        { press, release } = u;
      u.press = function (k, ...a) {
        if (k === 'jump') S.skok = 1;
        return press.call(this, k, ...a);
      };
      u.release = function (k, ...a) {
        if (k === 'jump') S.skok = 0;
        return release.call(this, k, ...a);
      };
      for (const f of ['moveOwner', 'moveDog']) {
        const p = g[f];
        g[f] = function (e, dt) {
          p.call(this, e, dt);
          if (e.x.kl === 5 && e.mine) vznas(g, e, dt);
        };
      }
    }
    if (!g.ui.game || g.ride) return;
    if (g.isle && every('sbirka', 1)) sbirka(g);
    if (S.sb) {
      // a new one has been added: the whole row dances when somebody comes
      const bl = S.sbN && hyp(g.me.pos.x - S.sb.position.x, g.me.pos.z - S.sb.position.z) < 9;
      if (bl) {
        if (S.sbN === 1) fx('start', { vol: 0.6 });
        if ((S.sbN += dt) > 4) S.sbN = 0;
      }
      S.sb.position.y = S.sbY + (bl ? Math.abs(Math.sin(g.time * 9)) * 0.12 : 0);
      S.sb.rotation.set(0, g.zaklB.yaw, Math.sin(g.time * 0.9) * 0.012);
    }
    S.kral = false;
    for (const e of g.ents) if (e.x.kl === 4 && !e.x.ko) S.kral = true;
    // ---- what is saved is on the head
    const D = g.md('klobouk'),
      t0 = g.team0;
    for (let i = 0; i < 2; i++) {
      const e = i ? t0.dog : t0.owner,
        s = (D[i ? 'd' : 'o'] || 0) % 10;
      if (e.mine && e.a && s !== (e.x.kl || 0)) s ? (e.x.kl = s) : delete e.x.kl;
    }
    for (const [e, q] of S.na)
      if (q.a !== e.a || q.s !== e.x.kl || !g.ents.includes(e) || e.team.hid) {
        q.off();
        S.na.delete(e);
      }
    for (const e of g.ents) {
      if (!STYL[e.x.kl] || !e.a || e.team.hid) continue;
      let q = S.na.get(e);
      if (!q) S.na.set(e, (q = nasad(g, e, e.x.kl)));
      if (q.w) q.w.rotation.y += dt * (e.air > 0.1 ? 34 : 2);
    }
    // ---- lying on the ground
    for (const q of S.zem.values()) {
      q.t += dt;
      const k = Math.min(1, q.t / 0.55),
        x = q.x + (q.X - q.x) * k,
        z = q.z + (q.Z - q.z) * k;
      q.m.position.set(x, g.W.height(x, z) + 0.12 + q.h * (1 - k) + Math.sin(k * 3.14) * 1.5 + (k === 1 ? 0.12 + Math.sin(q.t * 3) * 0.08 : 0), z);
      q.m.rotation.set(k < 1 ? q.t * 12 : 0.12, q.t * 1.8, 0);
      q.m.scale.setScalar(1.9);
      if (k === 1 && every('klz' + q.id, 0.3)) g.parts.add(x + rnd(-0.4, 0.4), q.m.position.y + rnd(0, 0.5), z + rnd(-0.4, 0.4), 0, 0.5, 0, { c: [1, 0.85, 0.3], s: 0.05, d: 0.6, glow: 2.4 });
      if (q.t < 0.7 || q.t < (q.ch || 0)) continue;
      if (q.t > 150) {
        q.m.removeFromParent();
        S.zem.delete(q.id);
        continue;
      }
      for (const e of g.ents) {
        if (!e.mine || !e.a || e.x.ko || e.down > 0 || e.air > 1.4 || e.x.jed) continue;
        const d = hyp(e.pos.x - x, e.pos.z - z);
        // who has just lost it or put it down has to step away first
        if (q.kdo === jmeno(e)) {
          if (d < 2.2 && (e.x.kl || q.t < 1.6)) continue;
          q.kdo = '';
        }
        if (d > (e.kind === 'dog' ? 1.5 : 1.15) || e.x.kl === q.s) continue;
        // a robot leaves it to the living ones for a while and never changes his own
        if (e.ctl === 'bot' && (e.x.kl || q.t < 5)) continue;
        q.ch = q.t + 0.8;
        const m = { k: 'klobouk:ch', id: q.id, ...ref(e) };
        g.simHost() ? chci(g, m) : g.send(m);
        break;
      }
    }
    // ---- carried and flying ones: how high the body is
    for (const n of g.npcs) {
      if (n.type !== 'havet' || !n.a) continue;
      const v = n.x.vr ?? n.x.no;
      if (v !== undefined || n.kv) {
        n.kv = damp(n.kv || 0, v || 0, v ? 3.5 : 9, dt);
        if (!v && n.kv < 0.03) n.kv = 0;
        if (!n.mrt) n.a.air = n.kv + (n.x.no ? Math.abs(Math.sin(g.time * 9)) * 0.05 : n.kv > 1 ? Math.sin(g.time * 4 + n.i) * 0.12 : 0);
      }
      if (n.x.st !== 5) continue;
      let m = S.vr.get(n);
      if (!m) S.vr.set(n, (m = mesh(g, list())));
      const h = hlavaP(n, m.position),
        k = n.a.H.hs * (n.a.big || 1) * 1.35;
      h.y += 0.29 * k;
      m.scale.setScalar(k * 1.5);
      m.rotation.y += dt * (n.kv > 0.4 ? 38 : 3);
      m.visible = !n.mrt && !n.x.pryc && !(n.a.mesh.material.uniforms.uFade?.value < 0.45);
      if (n.kv > 1 && every('vrtn', 0.17)) fx('svist', { x: n.pos.x, z: n.pos.z, vol: 0.18 });
    }
    for (const [n, m] of S.vr)
      if (!n.a || n.mrt || !g.npcs.includes(n)) {
        m.removeFromParent();
        S.vr.delete(n);
      }
  },
  msg: {
    pad: (g, m) => pad(g, m),
    ch: (g, m) => chci(g, m),
    vz: (g, m) => vzal(g, m),
    nic(g, m) {
      const e = kdo(g, m);
      if (e) zapis(g, e, 0);
    },
    uh: (g, m) => uhB(g, m),
    uhl: (g, m) => uhl(g, m),
    zm: (g, m) => zm(g, m),
    bac: (g, m) => bac(g, m),
    dar: (g, m) => dar(g, m),
  },
};
