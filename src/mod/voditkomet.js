// THE LEASH GUN: grab, dangle, throw. A collar flies out, whatever it closes on is his dog now: reeled in, it dangles in front of him and
// knocks over whoever it touches, letting go throws it at the cross. A boss is heavier than he is, so the rope pulls him, behind the boss's back.
// A friend is simply dragged over the lawn (and wakes up at his feet). A dog that bites the same prey tears it in half: two pieces of meat.
// The phone of the shooter decides who is caught and when he throws, the host owns the beasts, everybody draws the same rope from the same messages.
import * as T from 'three';
import { V3, clamp, wrap } from '../actors.js';
import { toGeo, lin } from '../lp.js';
import { fx, every } from '../audio.js';
import { flat } from '../zbrane/modely.js';
import { weapon, stOf, refOf, byRef } from '../zbrane/jadro.js';
import { pridej, NASOB, silaZb, uroven } from '../hony/arzenal.js';
import { bum } from '../hony/zvuk.js';
import { koule, kouleStep, uklidKoule, naraz, narazil } from '../hony/koule.js';
import { wakeUp } from '../potvory/hraci.js';
import { HAVET } from './hony.js';
const hyp = Math.hypot,
  r2 = v => Math.round(v * 100) / 100,
  W1 = [[0, 1]],
  ID = 'voditkomet',
  DOSAH = 16,
  VPRED = 2.5, // how far in front of him it dangles
  DRZI = 4;
let S;
const RED = 0xe5262a,
  GOLD = 0xffd23e;
const kruh = (r, n = 12) => Array.from({ length: n + 1 }, (_, i) => [Math.sin((i / n) * 6.2832) * r, 0, Math.cos((i / n) * 6.2832) * r]);
// ---------- how it looks ----------
const TELO = q => {
  q.box([0, 0.08, 0.05], [0.17, 0.2, 0.42], lin(RED));
  q.box([0, 0.2, 0.05], [0.1, 0.05, 0.3], lin(0x8f1418));
  q.box([0, -0.09, -0.02], [0.055, 0.18, 0.08], lin(0x2a2a30));
  q.box([0, -0.05, 0.17], [0.045, 0.1, 0.06], lin(0x2a2a30));
  q.tube([[0, 0.08, 0.24], [0, 0.08, 0.4]], [0.075, 0.095], lin(0xf4f2ec), W1, { n: 9 });
};
const CIVKA = q => {
  q.tube([[0.09, 0, 0], [0.12, 0, 0]], 0.17, lin(0xf4f2ec), W1, { n: 12, ref: [0, 1, 0] });
  q.tube([[0.12, 0, 0], [0.17, 0, 0]], 0.1, lin(RED), W1, { n: 10, ref: [0, 1, 0] });
  q.box([0.185, 0.07, 0], [0.03, 0.05, 0.05], lin(GOLD));
  q.box([0.15, -0.12, 0.02], [0.02, 0.05, 0.05], lin(GOLD));
};
const OBOJEK = q => {
  q.tube(kruh(0.17), 0.04, lin(RED), W1, { n: 5, ref: [0, 1, 0], cap0: false, cap1: false });
  for (let i = 0; i < 6; i++) q.box([Math.sin(i * 1.05 + 0.5) * 0.205, 0, Math.cos(i * 1.05 + 0.5) * 0.205], [0.035, 0.035, 0.035], lin(0xf4f2ec));
  q.ico([0, -0.055, 0.2], [0.055, 0.055, 0.02], lin(GOLD), W1);
};
const NS = 14;
const LANO = q => {
  for (let i = 0; i < NS; i++) q.tube([[0, 0, i / NS], [0, 0, (i + 1) / NS]], 0.034, lin(i % 2 ? 0xf4f2ec : RED), W1, { n: 5, wob: 0, cap0: !i, cap1: i === NS - 1 });
};
const geo = (k, f) => ((S.geo ||= {})[k] ||= toGeo(f, 9));
const M = g => {
  const m = new T.Mesh(g, flat());
  m.frustumCulled = false;
  m.layers.enable(2);
  return m;
};
pridej(ID, { i: '🪢', n: 'Vodítkomet', kc: 2000, drop: 'kozel', blizko: 15, daleko: 3, mesh: q => (TELO(q), q.tube([[0.09, 0.08, 0.05], [0.13, 0.08, 0.05]], 0.17, lin(0xf4f2ec), W1, { n: 12, ref: [0, 1, 0] }), q.tube(kruh(0.13).map(p => [p[0], p[2] + 0.08, 0.46]), 0.035, lin(RED), W1, { n: 5, ref: [0, 0, 1] })) });

// ---------- helpers ----------
const boss = n => n.type === 'havet' && !!HAVET[n.o.k]?.boss,
  kotva = n => boss(n) || HAVET[n.o.k].ai === 'nic',
  zije = n => n && n.a && !n.mrt && !n.x.pryc,
  lze = n => n && n.a && (n.team || (n.type === 'havet' && zije(n)));
const v0 = V3(),
  v1 = V3(),
  v2 = V3();
// the mouth of the barrel
function usti(q, o) {
  const m = q.t.gun === ID && q.t.zmesh && q.t.zmesh[ID],
    e = q.e;
  if (m && m.visible) return o.set(0, 0.08, 0.44).multiplyScalar(m.scale.x).applyQuaternion(m.quaternion).add(m.position);
  return o.set(e.pos.x + Math.sin(e.yaw) * 0.7, e.pos.y + (e.air || 0) + 1.2, e.pos.z + Math.cos(e.yaw) * 0.7);
}
// where the collar sits on him
function krk(n, o) {
  if (n.rag) return o.copy(n.rag.c);
  if (n.o?.k !== 'vrana' && n.o?.k !== 'hnizdo') return n.a.neck(o);
  return o.set(n.pos.x, n.pos.y + (n.a.air || 0) + 0.7, n.pos.z);
}
// beside the cross, not under it and not behind his own back
const kam = q => (q.muj && !q.bot ? S.g.cam.yaw : (q.e.x.vd ?? q.e.yaw)) - 0.46;
const posli = m => (S.g.send(m), m);

// ---------- the shot ----------
function strel(g, e, A, human) {
  let n = A.n;
  if (!lze(n) || (n.team && !human) || hyp(n.pos.x - e.pos.x, n.pos.z - e.pos.z) > DOSAH + 1) n = null;
  // somebody lying on the ground is a thin target: roughly at him is enough
  if (!n && human)
    for (const k of g.ents) {
      const x = k.pos.x - e.pos.x,
        z = k.pos.z - e.pos.z;
      if (k !== e && k.a && k.x.ko && hyp(x, z) < DOSAH && Math.abs(wrap(Math.atan2(x, z) - A.yaw)) < 0.2) n = k;
    }
  const q = nove(g, posli({ k: ID + ':v', t: e.team.id, r: n ? refOf(n) : 0, x: r2(A.x), y: r2(A.y), z: r2(A.z) }));
  q.muj = 1;
  q.bot = !human;
  q.drz = !!human;
  e.vx -= Math.sin(A.yaw) * 0.8;
  e.vz -= Math.cos(A.yaw) * 0.8;
  if (human) g.shake(0.12, e);
}
function nove(g, m) {
  const t = g.teams.find(q => q.id === m.t);
  if (!t || !t.owner.a) return null;
  if (S.l.has(t.id)) uklid(S.l.get(t.id));
  const P = t.owner.pos,
    q = { t, e: t.owner, ph: 'ven', T: 0, s: 0, n: m.r ? byRef(g, m.r) : null, p: V3(), h: V3(m.x, m.y, m.z), d: 0, a: 0, va: 0, y: 0, nap: 0, l: M(geo('lano', LANO).clone()), o: M(geo('obojek', OBOJEK)), zak: geo('lano', LANO).attributes.position.array };
  g.scene.add(q.l, q.o);
  S.l.set(t.id, q);
  stOf(t, ID).kick = 1;
  bum('knedlomet', P, 0.6);
  fx('svist', { x: P.x, z: P.z, vol: 0.7 });
  fx('retez', { x: P.x, z: P.z, vol: 0.5, at: 0.05 });
  usti(q, q.p);
  return q;
}
// nobody holds it any more
function pust(q) {
  const n = q.n;
  q.n = null;
  if (q.muj) delete q.e.x.vd;
  if (!n || n.team || n.vodi !== q) return;
  n.vodi = null;
  n.zem = 0;
  if (n.a && !n.rag) n.a.air = n.a.spin = 0;
}
function uklid(q) {
  pust(q);
  S.l.delete(q.t.id);
  q.l.removeFromParent();
  q.l.geometry.dispose();
  q.o.removeFromParent();
}
function zpet(g, q, cd) {
  pust(q);
  q.ph = 'zpet';
  q.T = 0;
  stOf(q.t, ID).cd = g.time + cd;
}
const konec = (g, q, cd = 0.35) => (posli({ k: ID + ':z', t: q.t.id }), zpet(g, q, cd));

// ---------- it has him ----------
function chytil(g, q, n) {
  // whoever is being carried, thrown or has just been dragged slips out
  if (n.team && (g.time < (n.vodT || 0) || n.thr || n.team.sp || n.ovz || n.unos || n.x.jed || n.x.nes)) {
    fx('boing', { x: n.pos.x, z: n.pos.z });
    return konec(g, q);
  }
  chyt(g, posli({ k: ID + ':c', t: q.t.id, r: refOf(n) }));
  if (!n.team) g.hony.zasah(n, { id: ID, dmg: 10, vx: 0, vy: 0, vz: 0, by: q.e });
}
function chyt(g, m) {
  const q = S.l.get(m.t),
    n = byRef(g, m.r);
  if (!q || !n || !n.a) return;
  const e = q.e,
    P = krk(n, V3());
  q.n = n;
  q.T = 0;
  q.p.copy(P);
  q.d = hyp(n.pos.x - e.pos.x, n.pos.z - e.pos.z);
  q.a = Math.atan2(n.pos.x - e.pos.x, n.pos.z - e.pos.z);
  q.nap = 1;
  fx('chnap', { x: P.x, z: P.z, vol: 1 });
  fx('napni', { x: e.pos.x, z: e.pos.z, vol: 1 });
  fx('kvik', { x: P.x, z: P.z, vol: 0.7 });
  g.parts.burst(P, 10, [1, 0.85, 0.3], { v: 3, up: 2.5, s: 0.05, glow: 1.6 });
  g.juice('chyt', P, 1, n, e);
  if (n.team) {
    q.ph = 'kamos';
    n.vodT = g.time + 10;
    if (n.mine) vlec(g, q, n);
    return;
  }
  if (kotva(n)) {
    // too heavy: it is him who flies
    q.ph = 'boss';
    if (g.simHost() && boss(n) && g.time > (n.vodB || 0)) ((n.vodB = g.time + 6), (n.out = Math.max(n.out || 0, 0.6)), (n.run = 0));
    if (e.mine) letim(g, q, n);
    return;
  }
  q.ph = 'tah';
  if (n.rag) g.ragOff(n);
  n.down = 0;
  n.vodi = q;
  if (g.simHost()) {
    n.on = null;
    delete n.x.na;
    n.skT = 0;
    if (n.vPesT > g.time) natrhni(g, n);
  }
}
// ---------- a boss pulls him: around his side and down behind his tail ----------
function letim(g, q, n) {
  const e = q.e;
  if (e.team.on) g.setLeash(e.team, false);
  const x0 = e.pos.x,
    z0 = e.pos.z,
    hn = !boss(n),
    L = hn ? 2.3 : (HAVET[n.o.k].o.l || 1) * 0.5 + 1.7,
    sd = Math.cos(n.yaw) * (x0 - n.pos.x) - Math.sin(n.yaw) * (z0 - n.pos.z) > 0 ? 1 : -1,
    TT = 0.22 + q.d / 17;
  let t = -0.1;
  e.hoS = Math.max(e.hoS || 0, g.time + TT + 0.6);
  e.ovz = (e, dt) => {
    if (S.l.get(e.team.id) !== q || q.ph !== 'boss' || !zije(n) || e.x.ko || e.rag) return (e.air = 0), false;
    t += dt;
    const k = clamp(t / TT),
      u = k * k * (3 - 2 * k),
      i = 1 - u,
      a = hn ? Math.atan2(x0 - n.pos.x, z0 - n.pos.z) : n.yaw + Math.PI,
      X = n.pos.x + Math.sin(a) * L,
      Z = n.pos.z + Math.cos(a) * L,
      bx = hn ? X : n.pos.x + Math.cos(n.yaw) * sd * 3.4,
      bz = hn ? Z : n.pos.z - Math.sin(n.yaw) * sd * 3.4,
      px = e.pos.x,
      pz = e.pos.z;
    e.pos.x = i * i * x0 + 2 * i * u * bx + u * u * X;
    e.pos.z = i * i * z0 + 2 * i * u * bz + u * u * Z;
    if (g.W.dist(e.pos.x, e.pos.z) < 0.5) ((e.pos.x = px), (e.pos.z = pz));
    e.pos.y = g.W.height(e.pos.x, e.pos.z);
    e.air = Math.sin(k * 3.14) * 1.5;
    e.vx = e.vz = e.vy = e.v = 0;
    e.yaw = Math.atan2(n.pos.x - e.pos.x, n.pos.z - e.pos.z);
    // he looks at what he has just flown past
    if (e === g.me && k > 0.35) g.cam.yaw += wrap(e.yaw - g.cam.yaw) * (1 - Math.exp(-9 * dt));
    if (k < 1) return true;
    e.air = 0;
    g.W.collide(e.pos, 0.3);
    g.parts.dust(e.pos.x, e.pos.z, 10, g.dirt(e.pos), 1.6);
    fx('bouch', { x: e.pos.x, z: e.pos.z, vol: 0.6 });
    konec(g, q, 0.9);
    return false;
  };
}
// ---------- a friend on the rope: his own phone drags him ----------
function vlec(g, q, n) {
  const e = q.e,
    d = q.d || 1;
  q.vl = 1;
  g.shake(0.35, n);
  g.hony.S.smi = 1;
  g.launch(n, ((e.pos.x - n.pos.x) / d) * 8, 3.4, ((e.pos.z - n.pos.z) / d) * 8, { by: e, spin: 3 });
  g.hony.S.smi = 0;
}
function vlecStep(g, q, n, dt) {
  const e = q.e,
    dx = e.pos.x - n.pos.x,
    dz = e.pos.z - n.pos.z,
    d = hyp(dx, dz) || 1,
    v = n.rag ? (n.rag.cv.x * dx + n.rag.cv.z * dz) / d : (n.vx * dx + n.vz * dz) / d,
    k = Math.max(0, 12.5 - v) * Math.min(1, dt * 9);
  if (d > 2.4) ((n.vx += (dx / d) * k), (n.vz += (dz / d) * k));
  if (every('vlc', 0.05)) g.parts.dust(n.pos.x, n.pos.z, 1, g.dirt(n.pos), 1.2);
  if (d > 2.4 && q.T < 1.5) return;
  if (d < 3.4 && n.x.ko) wakeUp(g, n);
  q.vl = 0;
  konec(g, q, 1);
}

// ---------- letting go: at the cross ----------
function hod(g, q) {
  const e = q.e,
    n = q.n;
  let A;
  if (q.bot) {
    let b = null,
      bd = 14;
    for (const k of g.npcs) {
      if (k === n || k.type !== 'havet' || !zije(k) || k.klid || k.o.k === 'vrana') continue;
      const d = hyp(k.pos.x - e.pos.x, k.pos.z - e.pos.z);
      if (d < bd) ((bd = d), (b = k));
    }
    A = b ? { x: b.pos.x, y: b.pos.y + 0.6, z: b.pos.z, d: bd } : { x: e.pos.x + Math.sin(e.yaw) * 12, y: e.pos.y + 0.6, z: e.pos.z + Math.cos(e.yaw) * 12, d: 12 };
  } else {
    n.x.pryc = 1; // he must not aim at what he is holding
    A = g.zb.oko(e, 0, 0, 40);
    delete n.x.pryc;
  }
  const w = A.d < 3.6, // nearer than the prey itself: simply forward
    y = Math.atan2(A.x - e.pos.x, A.z - e.pos.z),
    dx = w ? Math.sin(y) * 4 : A.x - n.pos.x,
    dz = w ? Math.cos(y) * 4 : A.z - n.pos.z,
    l = hyp(dx, dz) || 1,
    TT = clamp(l, 3, 15) / 13,
    vy = clamp(5.75 * TT + (w ? 0 : (clamp(A.y - n.pos.y - 0.9, -4, 4) / TT) * 0.8), 1.4, 7);
  leti(g, posli({ k: ID + ':h', t: q.t.id, i: n.i, vx: r2((dx / l) * 13), vy: r2(vy), vz: r2((dz / l) * 13), s: r2(silaZb(g, ID)), l: uroven(g, ID) >= 3 ? 1 : 0 }));
  if (e === g.me) g.shake(0.3, e);
}
// on every phone
function leti(g, m) {
  const q = S.l.get(m.t),
    n = g.npcBy(m.i),
    t = g.teams.find(k => k.id === m.t);
  if (q) zpet(g, q, 1.2);
  if (!t || !n || !n.a || n.mrt) return;
  stOf(t, ID).kick = 1;
  bum('okurkovnice', n.pos, 0.35);
  fx('svist', { x: n.pos.x, z: n.pos.z, vol: 1 });
  fx('boing', { x: n.pos.x, z: n.pos.z, vol: 0.8 });
  g.launch(n, m.vx, m.vy, m.vz, { quiet: 1, by: t.owner, spin: 9 });
  koule({ n, e: t.owner, ven: 60 * m.s, sam: 60 * m.s, id: ID, po: m.l ? n => zamiluj(g, n, t.owner) : null });
}
// ---------- star three: he has been on a leash, so he is a dog now, for six seconds ----------
function zamiluj(g, n, e) {
  const ov = n.ov,
    Tk = g.time + 6;
  n.x.vl = 1;
  n.out = 0.3;
  n.ov = (n, dt, g) => {
    if (g.time > Tk || n.mrt) return delete n.x.vl, (n.ov = ov), ov ? ov(n, dt, g) : false;
    if ((n.out -= dt) > 0 || n.vodi) return (n.v = 0), true;
    let b = null,
      bd = 15;
    for (const k of g.npcs) {
      if (k === n || k.type !== 'havet' || !zije(k) || k.x.vl || k.o.k === 'vrana') continue;
      const d = hyp(k.pos.x - n.pos.x, k.pos.z - n.pos.z) - (HAVET[k.o.k].o.r || 0.2);
      if (d < bd) ((bd = d), (b = k));
    }
    const c = b || e;
    if (!b || bd > 0.95) n.go(c.pos.x, c.pos.z, b ? 9 : 5, dt, b ? 0.3 : 2);
    else {
      n.v = 0;
      if (every('vodl' + n.i, 0.4)) {
        n.a?.do('bark', 0.25);
        g.hony.ublizit(g, { i: b.i, d: 30, vx: r2(Math.sin(n.yaw) * 3), vy: 2, vz: r2(Math.cos(n.yaw) * 3), t: e.team.id, a: 0, id: ID });
      }
    }
    n.pos.x += Math.sin(n.yaw) * n.v * dt;
    n.pos.z += Math.cos(n.yaw) * n.v * dt;
    g.W.collide(n.pos, 0.24);
    return true;
  };
}
// ---------- the dog has the other end ----------
function natrhni(g, n) {
  if (n.vodR || n.mrt) return;
  n.vodR = g.time + 0.34;
  napni(g, posli({ k: ID + ':n', i: n.i }));
}
function napni(g, m) {
  const n = g.npcBy(m.i);
  if (!n || !n.a) return;
  n.vodN = 0.4;
  for (const at of [0, 0.14]) fx('napni', { x: n.pos.x, z: n.pos.z, vol: 1, at });
  fx('kvik', { x: n.pos.x, z: n.pos.z, vol: 0.9 });
}
function pul(g, m) {
  const P = V3(m.x, g.W.height(m.x, m.z) + 0.8, m.z),
    s = Math.sin(m.a),
    c = Math.cos(m.a);
  g.maso.masakr(g, P, s * 9, c * 9, 2);
  g.maso.masakr(g, P, -s * 9, -c * 9, 2);
  bum('okurkovnice', P, 0.6);
  g.juice('pes', P, 0.9, g.team0.dog, g.team0.owner);
  // the other half, worth as much as the first
  g.maso.loz(g, 'vp' + m.i, m.x - s * 1.8, m.z - c * 1.8, m.kc);
}
// ---------- the rope itself ----------
function kresli(g, q, dt) {
  const A = usti(q, v0),
    B = q.p,
    P = q.l.geometry.attributes.position,
    a = P.array,
    z = q.zak,
    d = Math.max(0.01, A.distanceTo(B)),
    ux = (B.x - A.x) / d,
    uy = (B.y - A.y) / d,
    uz = (B.z - A.z) / d,
    h = hyp(ux, uz) || 0.001,
    sx = uz / h,
    sz = -ux / h,
    tx = (-uy * ux) / h,
    tz = (-uy * uz) / h,
    volne = q.ph === 'ven' || q.ph === 'zpet',
    vln = volne ? Math.min(0.3, d * 0.045) : q.nap * 0.13,
    pr = q.ph === 'drz' ? 0.16 : volne ? 0.1 : 0;
  q.nap = Math.max(0, q.nap - dt * 3);
  for (let i = 0; i < a.length; i += 3) {
    const k = z[i + 2],
      b = k * (1 - k) * 4,
      x = z[i] + Math.sin(k * 15 - g.time * 38) * vln * b,
      y = z[i + 1] + Math.cos(k * 11 - g.time * 31) * vln * b * 0.7 - b * pr * Math.min(1.5, d * 0.3);
    a[i] = A.x + ux * d * k + sx * x + tx * y;
    a[i + 1] = A.y + uy * d * k + h * y;
    a[i + 2] = A.z + uz * d * k + sz * x + tz * y;
  }
  P.needsUpdate = true;
  q.l.visible = q.o.visible = !q.t.hid;
  const n = q.n;
  q.o.position.copy(B);
  q.o.scale.setScalar((n && n.type === 'havet' ? clamp((HAVET[n.o.k].o.r || 0.16) * 5.6 + 0.3, 0.8, 3.6) : 1) * (1 + q.nap * 0.35));
  q.o.rotation.set(n ? 0.5 : 0.25, n ? n.yaw : g.time * 16, 0, 'YXZ');
}
// ---------- one rope, every frame ----------
function krok(g, q, dt) {
  const e = q.e,
    t = q.t,
    st = stOf(t, ID),
    n = q.n;
  q.T += dt;
  if (!e.a || (q.muj && (g.room || g.ride || g.mode)) || q.T > 7) return uklid(q);
  if (q.muj && q.ph !== 'zpet' && (t.gun !== ID || e.x.ko || (e.down > 0 && !e.ovz) || t.sp)) return konec(g, q, 0.8);
  if (q.ph === 'ven') {
    if (n && n.a) krk(n, q.h);
    const A = usti(q, v0),
      k = (q.s += 34 * dt) / Math.max(0.01, A.distanceTo(q.h));
    q.p.copy(A).lerp(q.h, Math.min(1, k));
    if (!q.muj) return;
    if (n) return !lze(n) ? konec(g, q) : k >= 1 ? chytil(g, q, n) : undefined;
    // whoever happens to be in the way of the collar
    for (const b of g.npcs) if (b.type === 'havet' && zije(b) && hyp(b.pos.x - q.p.x, b.pos.z - q.p.z) < 0.5 + (HAVET[b.o.k].o.r || 0.2) && Math.abs(b.pos.y + (b.a.air || 0) + 0.4 - q.p.y) < 1.2) return chytil(g, q, b);
    if (q.s > DOSAH || k >= 1) konec(g, q);
    return;
  }
  if (q.ph === 'zpet') {
    const A = usti(q, v0),
      d = A.distanceTo(q.p);
    if (d > 40 * dt + 0.15 && q.T < 0.7) return void q.p.lerp(A, (40 * dt) / d);
    fx('klik', { x: e.pos.x, z: e.pos.z, vol: 0.6 });
    st.kick = Math.max(st.kick || 0, 0.4);
    return uklid(q);
  }
  if (!n || !n.a || n.mrt) return q.muj ? konec(g, q, 0.6) : zpet(g, q, 0.6);
  if (q.ph === 'boss') return krk(n, q.p), q.muj && q.T > 2.5 && konec(g, q, 0.6);
  if (q.ph === 'kamos') {
    krk(n, q.p);
    if (every('vodr' + t.id, 0.16)) fx('retez', { x: e.pos.x, z: e.pos.z, vol: 0.4 });
    if (n.mine) q.vl && vlecStep(g, q, n, dt);
    else if (q.T > 2.4 && q.muj) konec(g, q, 1);
    return;
  }
  // ---- a beast: reeled in, then it dangles
  if (q.muj) e.x.vd = Math.round((q.bot ? e.yaw : g.cam.yaw) * 25) / 25;
  const H = HAVET[n.o.k],
    cil = VPRED + (H.o.l || 0.4) * 0.25;
  if (q.ph === 'tah') {
    // the rope goes tight first, that is the moment it knows
    if (q.T > 0.1) {
      q.d = Math.max(cil, q.d - 14 * dt);
      q.a += wrap(kam(q) - q.a) * (1 - Math.exp(-dt * 7 * (1 - clamp((q.d - cil) / 9))));
      q.y = 0.25 + Math.abs(Math.sin(q.d * 1.5)) * 0.5 * clamp(q.d / 5);
      if (every('vodt' + t.id, 0.05)) g.parts.dust(n.pos.x, n.pos.z, 1, g.dirt(n.pos), 1.3);
      if (every('vodr' + t.id, 0.15)) fx('retez', { x: e.pos.x, z: e.pos.z, vol: 0.55 });
    }
    if (q.d <= cil) {
      q.ph = 'drz';
      q.T = 0;
      q.nap = 0.6;
      st.kick = 0.7;
      fx('boing', { x: n.pos.x, z: n.pos.z, vol: 0.6 });
      if (e === g.me) g.shake(0.2, e);
    }
  } else {
    // a weight on a rope: it swings past the point where he looks and comes back
    q.va = clamp(q.va + (wrap(kam(q) - q.a) * 75 - q.va * 7) * dt, -9, 9);
    q.a += q.va * dt;
    q.d = cil + Math.min(0.7, Math.abs(q.va) * 0.1);
    // the last second it struggles, that is how he knows it is about to go
    q.y = 0.62 + Math.sin(g.time * 7) * 0.05 + Math.min(0.5, Math.abs(q.va) * 0.07) + (q.T > DRZI - 1 ? Math.sin(g.time * 50) * 0.05 : 0);
    if (Math.abs(q.va) > 5 && every('vods' + t.id, 0.3)) fx('svist', { x: n.pos.x, z: n.pos.z, vol: 0.6 });
    if (every('vodk' + t.id, 0.9)) bum(H.zv, n.pos, 0.35);
  }
  n.pos.x = e.pos.x + Math.sin(q.a) * q.d;
  n.pos.z = e.pos.z + Math.cos(q.a) * q.d;
  g.W.collide(n.pos, 0.24);
  n.pos.y = g.W.height(n.pos.x, n.pos.z);
  n.yaw = q.a + (q.ph === 'tah' ? Math.PI : Math.PI / 2 + Math.sin(g.time * 5) * 0.5);
  n.v = 0;
  n.a.air = q.y;
  n.a.spin = 1; // the legs still run
  if (n.net) ((n.net.x = n.pos.x), (n.net.z = n.pos.z), (n.net.v = 0), (n.net.yaw = n.yaw));
  if (e === g.me) n.zem = 1; // the picture is not pulled to what he already has
  krk(n, q.p);
  q.p.x += n.pos.x - n.a.pos.x;
  q.p.z += n.pos.z - n.a.pos.z;
  if (g.simHost()) stit(g, q, n);
  if (q.muj && q.n && q.ph === 'drz' && !(n.vodN > 0) && (q.bot ? q.T > 0.8 : !q.drz || q.T > DRZI)) hod(g, q);
}
// host: it cannot do anything, and whoever touches it goes down
function stit(g, q, n) {
  n.out = Math.max(n.out || 0, 0.3);
  n.run = 0;
  n.sk = n.klid = null;
  if (n.vodR && g.time > n.vodR) {
    n.vodR = 0;
    const kc = Math.round(HAVET[n.o.k].kc * (n.x.f || 1) * (n.x.cn || 1) * (n.x.zl ? 8 : 1) * (n.x.st ? 4 : 1)),
      a = q.a;
    pul(g, posli({ k: ID + ':p', i: n.i, x: r2(n.pos.x), z: r2(n.pos.z), a: r2(a), kc }));
    return g.hony.ublizit(g, { i: n.i, d: 99999, vx: r2(Math.sin(a) * 8), vy: 5, vz: r2(Math.cos(a) * 8), t: q.t.id, a: 0 });
  }
  for (const k of g.npcs) {
    if (k === n || k.type !== 'havet' || g.time < (k.vodH || 0) || !zije(k) || kotva(k) || k.o.k === 'vrana') continue;
    const dx = k.pos.x - n.pos.x,
      dz = k.pos.z - n.pos.z;
    if (hyp(dx, dz) > 0.8 + (HAVET[k.o.k].o.r || 0.2) + (HAVET[n.o.k].o.r || 0.2)) continue;
    const a = Math.atan2(dx, dz);
    k.vodH = g.time + 0.6;
    k.run = 0;
    k.sk = k.klid = null;
    k.out = Math.max(k.out || 0, 0.8);
    g.hony.ublizit(g, { i: k.i, d: r2(30 * silaZb(g, ID)), vx: r2(Math.sin(a) * 9), vy: 5, vz: r2(Math.cos(a) * 9), t: q.t.id, a: 0, w: 2, id: ID });
    narazil(g, k);
  }
}

export default {
  id: ID,
  order: 62,
  init(g) {
    S = { g, l: new Map() };
    g.voditkomet = S;
    const Z = g.zb;
    Z.WG[ID] = 1;
    weapon(ID, {
      i: '🪢',
      act: 'CHYŤ',
      range: DOSAH,
      cone: 30,
      cd: 0.3,
      hold: 1,
      stay: 1e9,
      price: 2000,
      back: [0.1, 0.1, -0.2, 1.35, 0, 0.55, 1],
      dogBack: [0, 0.1, -0.14, -1.45, 0, 0, 0.95],
      mesh: () => {
        const r = new T.Group(),
          c = (r.civka = M(geo('civka', CIVKA))),
          o = (r.obojek = M(geo('obojek', OBOJEK)));
        c.position.set(0, 0.08, 0.05);
        o.position.set(0, 0.08, 0.5);
        o.rotation.x = 1.57;
        o.scale.setScalar(0.85);
        r.add(M(geo('telo', TELO)), c, o);
        return r;
      },
      show: (g, t, st) => {
        const q = S.l.get(t.id);
        return { keep: 1, n: q && (q.ph === 'tah' || q.ph === 'drz') ? 'HOĎ' : 'CHYŤ', off: !q && g.time < (st.cd || 0) };
      },
      empty: (g, t) => S.l.has(t.id),
      fire: (g, e, A, st, human) => strel(g, e, A, human),
      held: (g, e, st) => !S.l.has(e.team.id) && g.time > (st.cd || 0) && g.zbFire(e.team, 1),
      up(g, e) {
        const q = S.l.get(e.team.id);
        if (q) q.drz = false;
      },
      step: (g, t, st, dt) => void (st.kick = Math.max(0, (st.kick || 0) - dt * 4.5)),
      // both arms on it. With a weight on the other end he leans back and the thing shakes in his hands
      pose(g, t, a, m, st) {
        const q = S.l.get(t.id),
          tah = q && (q.ph === 'tah' || q.ph === 'drz' || q.ph === 'kamos') ? 1 : 0,
          k = st.kick || 0,
          y = 1.14 + k * 0.06 + tah * (0.12 + Math.sin(g.time * 41) * 0.012),
          f = 0.38 - k * 0.16 - tah * 0.06;
        Z.twist(a, 0.25, tah * -0.22);
        m.position.copy(Z.at(a, -0.13, y, f, v1));
        m.scale.setScalar(1.3);
        const w = q && q.ph !== 'zpet' ? wrap(Math.atan2(q.p.x - v1.x, q.p.z - v1.z) - a.yaw) : 0;
        Z.turn(a, m, -k * 0.35 - tah * 0.12, clamp(w, -1.1, 1.1), 0);
        Z.reach(a, 'R', Z.at(a, -0.13, y - 0.08, f - 0.02, v2), 0.9);
        Z.reach(a, 'L', Z.at(a, -0.07, y - 0.03, f + 0.2, v2), 0.9);
        m.obojek.visible = !q;
        if (q) m.civka.rotation.x += q.ph === 'ven' ? 0.9 : q.ph === 'drz' ? 0 : -0.55;
      },
    });
    // teeth in something that is on the leash. A robot dog only finishes what is nearly done, a living one does it always
    NASOB.push((g, n, m) => {
      if (!n.vodi || !(m.id === 'zuby' || m.b)) return 1;
      if (g.teams.find(k => k.id === m.t)?.dog.ctl === 'bot' && n.hp > Math.max(45, n.hpM * 0.4)) return 1;
      natrhni(g, n);
      return 0.1;
    });
  },
  leave() {
    for (const q of S.l.values()) uklid(q);
    uklidKoule();
  },
  step(g, dt) {
    if (!g.ui.game) return;
    for (const q of S.l.values()) {
      krok(g, q, dt);
      if (S.l.get(q.t.id) === q) kresli(g, q, dt);
    }
    kouleStep(g, dt);
    for (const n of g.npcs) {
      if (n.type !== 'havet' || !n.a) continue;
      if (n.x.vl && every('vodh' + n.i, 0.35)) g.parts.add(n.pos.x, n.pos.y + (HAVET[n.o.k].o.h || 0.3) + 0.6, n.pos.z, 0, 0.9, 0, { c: [1, 0.25, 0.45], s: 0.13, d: 0.8, g: 0 });
      if (n.vodN > 0) {
        // two ends, one prey
        n.vodN -= dt;
        const k = n.vodN > 0 ? Math.sin((1 - n.vodN / 0.4) * 1.57) : 0;
        n.a.mesh.scale.set(1 + k * 0.45, 1 - k * 0.3, 1 + k * 0.45);
      }
    }
  },
  msg: {
    v: (g, m) => nove(g, m),
    c: (g, m) => chyt(g, m),
    h: (g, m) => leti(g, m),
    n: (g, m) => napni(g, m),
    p: (g, m) => pul(g, m),
    b: (g, m) => naraz(g, m),
    z(g, m) {
      const q = S.l.get(m.t);
      if (q && q.ph !== 'zpet') zpet(g, q, 0.35);
    },
  },
};
