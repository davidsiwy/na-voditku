// VČELOMET: a hive flies over and the swarm settles on somebody. Whoever has it runs in panic to his own kind and brings it along; every
// one it kills makes it bigger and lets it live longer. A friend is a hot potato: touch somebody and it is his. The bear eats it.
// The host moves the swarms (S.r), every phone draws them after the one who carries them.
import * as T from 'three';
import { V3, damp } from '../actors.js';
import { toGeo, lin } from '../lp.js';
import { flat } from '../zbrane/modely.js';
import { fx, every } from '../audio.js';
import { refOf, byRef } from '../zbrane/jadro.js';
import { pridej, uroven, silaZb, NASOB, SMRT } from '../hony/arzenal.js';
import { bum, pridejZvuk } from '../hony/zvuk.js';
import { HAVET } from './hony.js';
const hyp = Math.hypot,
  r2 = v => Math.round(v * 100) / 100,
  W1 = [[0, 1]],
  ID = 'vcelomet';
const ZIVOT = 8, // seconds of one swarm
  TIK = 0.5,
  BODA = 20, // one sting
  SKOK = 6, // how far it jumps
  DAL = 15, // and how far when the last one is dead and the next is already awake
  DRZI = 2, // seconds on one body
  NAHRAC = 4, // seconds on players altogether
  MAX = 3,
  VC = 34; // bees of the biggest swarm
// the hive: a straw skep, lying along z
const ul = (q, z0, k, y = 0) => {
  const R = [0.13, 0.15, 0.13, 0.085],
    c = [0xe0a02e, 0xf2bc48];
  R.forEach((r, i) => q.tube([[0, y, z0 - i * 0.075 * k], [0, y, z0 - (i + 1) * 0.075 * k]], [r * k, r * 0.93 * k], lin(c[i % 2]), W1, { n: 9 }));
};
pridej(ID, {
  i: '🐝',
  n: 'Včelomet',
  kc: 12000,
  isl: 'vista',
  blizko: 22,
  daleko: 3,
  mesh: q => {
    const d = lin(0x9a6230);
    q.box([0, 0.03, 0.05], [0.13, 0.12, 0.56], d);
    for (const z of [-0.14, 0.24]) q.box([0, 0.03, z], [0.15, 0.14, 0.035], lin(0x3a2a20));
    q.box([0, -0.02, -0.3], [0.07, 0.15, 0.2], d);
    q.box([0, -0.12, -0.02], [0.05, 0.17, 0.07], lin(0x3a2a20));
    // the mouth of the horn
    q.tube([[0, 0.03, 0.3], [0, 0.03, 0.42], [0, 0.03, 0.56]], [0.06, 0.085, 0.15], lin(0xffd23e), W1, { n: 9 });
    q.tube([[0, 0.03, 0.555], [0, 0.03, 0.57]], 0.115, lin(0x1c120a), W1, { n: 9 });
    // and the hive standing on top of it
    [0.155, 0.17, 0.145, 0.095].forEach((r, i) => q.tube([[0, 0.09 + i * 0.075, 0.04], [0, 0.165 + i * 0.075, 0.04]], [r, r * 0.92], lin(i % 2 ? 0xf2bc48 : 0xe0a02e), W1, { n: 9 }));
    q.ico([0, 0.17, -0.12], [0.05, 0.045, 0.03], lin(0x1c120a), W1);
  },
});
pridejZvuk(ID, (g, t, { nz, to }) => (to(g, t, 0.16, 120, 420, 1, 'triangle'), nz(g, t, 0.12, 900, 300, 0.9), to(g, t + 0.05, 0.22, 200, 260, 0.2, 'sawtooth')));
pridejZvuk('bzz', (g, t, { to, R }) => {
  const f = 205 * R();
  to(g, t, 0.24, f, f * 1.12, 0.2, 'sawtooth');
  to(g, t, 0.24, f * 1.045, f * 1.2, 0.2, 'sawtooth');
});
pridejZvuk('ulprask', (g, t, { nz, to }) => (nz(g, t, 0.16, 2200, 260, 1.3), to(g, t, 0.14, 190, 60, 1, 'triangle'), to(g, t + 0.06, 0.4, 170, 420, 0.3, 'sawtooth')));
pridejZvuk('zihadlo', (g, t, { to, R }) => to(g, t, 0.05, 2400 * R(), 900, 0.22, 'square'));

let S;
const zije = n => n && n.a !== undefined && n.type === 'havet' && !n.mrt && !n.x.pryc && !n.x.pod && n.o.k;
const jeBoss = n => !!HAVET[n.o?.k]?.boss;
const platny = (g, n) => !!n && (n.team ? !!n.a && !n.x.ko && !n.team.hid : zije(n) && g.npcs.includes(n));
const rojNa = n => S.r.some(q => q.n === n);

// ---------- host: the life of a swarm ----------
const posli = (g, q) => g.send({ k: ID + ':s', i: q.i, r: q.n ? refOf(q.n) : 0, x: r2(q.x), z: r2(q.z), v: r2(q.v), l: r2(q.l), t: q.t });
function zaloz(g, m) {
  let n = m.r ? byRef(g, m.r) : null;
  if (!platny(g, n)) n = kam(g, m, null, 5.2);
  const nove = [novy(g, m, n)];
  if (m.s >= 3) nove.push(novy(g, m, kam(g, m, n, 7)));
  // three of one pair at most, the oldest goes
  const l = S.r.filter(q => q.t === m.t);
  for (let i = 0; i < l.length - MAX - (m.s >= 3 ? 1 : 0); i++) konec(g, l[i]);
  return nove;
}
function novy(g, m, n) {
  const q = { i: Math.random().toString(36).slice(2, 7), x: m.x, z: m.z, t: m.t, d: m.d, v: 1, l: ZIVOT, h: 0, tk: 0.25, lh: 0, n: null };
  S.r.push(q);
  usad(g, q, n);
  return q;
}
// the next body: near, without bees, and not the one it has just left
function kam(g, p, ne, R = SKOK) {
  let b = null,
    bs = R;
  for (const n of g.npcs) {
    if (n === ne || !zije(n) || HAVET[n.o.k].ai === 'nic' || rojNa(n)) continue;
    const d = hyp(n.pos.x - p.x, n.pos.z - p.z);
    if (d < (n.klid ? Math.min(R, SKOK) : R) && d + (g.time < (n.vcT || 0) ? 2 : 0) < bs) ((bs = d + (g.time < (n.vcT || 0) ? 2 : 0)), (b = n));
  }
  return b;
}
function usad(g, q, n) {
  pust(g, q);
  if (n) q.tk = Math.max(q.tk, 0.15 + hyp(n.pos.x - q.x, n.pos.z - q.z) / 15); // they have to get there first
  q.n = n || null;
  q.h = 0;
  if (n) {
    q.odkud = n;
    if (n.team) q.tk = Math.max(q.tk, 1.2);
    else {
      if (!jeBoss(n)) n.klid = null;
      if (n.o.k === 'medved' && g.time > (n.medT || 0)) {
        // honey! He sits down and nothing else interests him
        n.medT = g.time + 11;
        n.x.toc = 1;
        n.out = 3;
        n.run = 0;
        n.sk = null;
        n.v = 0;
        q.l = Math.min(q.l, 3);
        q.med = 1;
        const m = { k: ID + ':m', i: n.i };
        g.send(m);
        med(g, m);
      } else if (!jeBoss(n) && HAVET[n.o.k].ai !== 'nic' && HAVET[n.o.k].ai !== 'vrana' && n.ov && !n.vcO) {
        n.vcO = n.ov;
        n.ov = panika;
      }
    }
  }
  posli(g, q);
}
// the one it sat on is free again
function pust(g, q) {
  const n = q.n;
  if (!n) return;
  if (n.vcO) ((n.ov = n.vcO), (n.vcO = null));
  n.vcT = g.time + 3;
  n.vcJ = 0;
}
function konec(g, q) {
  pust(g, q);
  const i = S.r.indexOf(q);
  if (i >= 0) S.r.splice(i, 1);
  g.send({ k: ID + ':k', i: q.i });
}
// Bees behind the ears: he runs to the others as if they could help him, and there he runs around in circles
function panika(n, dt, g) {
  const H = HAVET[n.o.k];
  if (n.on) ((n.on = null), delete n.x.na);
  n.sk = null;
  n.run = 0;
  if (n.out > 0 || n.down > 0 || n.vPesT > g.time) return n.vcO(n, dt, g);
  if (g.time > (n.vcK || 0) || !zije(n.vcC)) {
    n.vcK = g.time + 0.6;
    n.vcC = kam(g, n.pos, n, 17);
  }
  const c = n.vcC,
    d = c ? hyp(c.pos.x - n.pos.x, c.pos.z - n.pos.z) : 0,
    w = Math.sin(n.t * 9 + n.i) * 0.9;
  let a = c && d > 1.3 ? Math.atan2(c.pos.x - n.pos.x, c.pos.z - n.pos.z) + w * 0.6 : n.yaw + 1.1 + w * 0.5;
  if (g.W.dist(n.pos.x, n.pos.z) < 1.5) a = n.yaw + 1.6;
  n.go(n.pos.x + Math.sin(a) * 4, n.pos.z + Math.cos(a) * 4, Math.max(6, H.v) * 1.08 * (n.x.kn ? Math.max(0.3, 1 - n.x.kn * 0.09) : 1), dt, 0.1);
  n.pos.x += Math.sin(n.yaw) * n.v * dt;
  n.pos.z += Math.cos(n.yaw) * n.v * dt;
  g.W.collide(n.pos, 0.24);
  return true;
}
function hostKrok(g, dt) {
  for (let i = S.r.length - 1; i >= 0; i--) {
    const q = S.r[i];
    if (!q) continue;
    if ((q.l -= dt * (q.n ? 1 : 2.5)) <= 0) {
      konec(g, q);
      continue;
    }
    q.h += dt;
    if (q.n && !platny(g, q.n)) usad(g, q, kam(g, q, q.n));
    const n = q.n;
    if (!n) {
      // nobody here: it hangs in the air and waits for the first one who comes
      if ((q.hl = (q.hl || 0) - dt) < 0) {
        q.hl = 0.25;
        const b = kam(g, q, null, DAL);
        if (b) usad(g, q, b);
      }
      continue;
    }
    q.x = n.pos.x;
    q.z = n.pos.z;
    if (n.team) {
      if ((q.lh += dt) > NAHRAC) {
        konec(g, q);
        continue;
      }
      // the hot potato
      if (q.h > 0.5) {
        let b = null;
        for (const e of g.npcs) if (zije(e) && !rojNa(e) && hyp(e.pos.x - n.pos.x, e.pos.z - n.pos.z) < (jeBoss(e) ? 2.6 : 1.7)) b = e;
        if (!b) for (const e of g.ents) if (e !== n && platny(g, e) && !rojNa(e) && !(g.time < (e.vcN || 0)) && hyp(e.pos.x - n.pos.x, e.pos.z - n.pos.z) < 1.25) b = e;
        if (b) {
          predej(g, q, b);
          continue;
        }
      }
      if ((q.tk -= dt) < 0) {
        q.tk = n.kind === 'dog' ? 2.4 : 2; // the dog has a fur
        g.hony.hurt(g, n, { vx: 0, vy: 0, vz: 0, w: 'kous' });
      }
      continue;
    }
    if ((q.tk -= dt) < 0) {
      q.tk = TIK;
      if (!q.med) g.hony.ublizit(g, { i: n.i, d: r2(BODA * q.d * q.v), vx: r2(Math.sin(n.yaw) * 3), vy: 3, vz: r2(Math.cos(n.yaw) * 3), t: q.t, a: 0, w: 0, id: ID });
      if (q.n !== n) continue; // dead, SMRT has already sent it on
    }
    if (q.h > DRZI && !q.med) {
      const b = kam(g, n.pos, n);
      if (b) usad(g, q, b);
      else q.h = DRZI - 0.3;
    }
  }
}
// from one hand into another: a fresh swarm for the enemy
function predej(g, q, b) {
  const z = q.n;
  if (z.team) z.vcN = g.time + 1.6;
  if (!b.team) ((q.l = ZIVOT), (q.lh = 0));
  q.tk = b.team ? 1.2 : 0.2;
  const m = { k: ID + ':p', r: refOf(b), x: r2(b.pos.x), z: r2(b.pos.z) };
  g.send(m);
  plac(g, m);
  usad(g, q, b);
}
NASOB.push((g, n, m) => (m.id === ID && n.x.toc ? 1 / 3 : 1)); // bees do not care that he is dizzy
SMRT.push((g, n) => {
  const q = S && S.r.find(q => q.n === n);
  if (!q) return;
  // they have won one: more of them, angrier, and on to the next
  q.l = Math.min(10, q.l + 3);
  q.v = Math.min(2, q.v + 0.25);
  q.x = n.pos.x;
  q.z = n.pos.z;
  q.tk = 0.45; // time to see them fly over
  usad(g, q, kam(g, n.pos, n, DAL));
});

// ---------- every phone: what is seen and heard ----------
function med(g, m) {
  const n = g.npcBy(m.i);
  if (!n || !n.a) return;
  n.a.do('sit', 3);
  g.pop('MŇAM!', V3(n.pos.x, n.pos.y + 2.8, n.pos.z), '#ffb52e');
  fx('hryz', { x: n.pos.x, z: n.pos.z });
}
function plac(g, m) {
  const P = V3(m.x, g.W.height(m.x, m.z) + 1, m.z);
  fx('facka', { x: m.x, z: m.z, vol: 0.7 });
  g.parts.burst(P, 12, [1, 0.78, 0.1], { v: 3, up: 3, s: 0.06 });
}
const vcelaGeo = () =>
  toGeo(q => {
    q.ico([0, 0, 0.045], [0.05, 0.048, 0.045], lin(0xffc414), W1);
    q.ico([0, 0, -0.005], [0.054, 0.052, 0.03], lin(0x1a1208), W1);
    q.ico([0, 0, -0.045], [0.045, 0.043, 0.045], lin(0xffc414), W1);
    q.ico([0, 0.005, 0.09], 0.032, lin(0x1a1208), W1);
    for (const s of [-1, 1]) q.box([s * 0.055, 0.055, 0], [0.09, 0.008, 0.05], lin(0xf4f8ff), W1, { x: [0.86, s * 0.5, 0], y: [-s * 0.5, 0.86, 0] });
  }, 4);
const M4 = new T.Matrix4(),
  P0 = V3(),
  Qt = new T.Quaternion(),
  UP = V3(0, 1, 0),
  Sc = V3();
function kresli(g, dt) {
  if (!S.m) {
    S.m = new T.InstancedMesh((S.vg ||= vcelaGeo()), flat(), 190);
    S.m.frustumCulled = false;
    S.m.instanceMatrix.setUsage(T.DynamicDrawUsage);
    g.scene.add(S.m);
  }
  let c = 0,
    nb = null,
    nd = 30;
  const vceli = (v, x, y, z, R, n, k) => {
    // every bee has its own way around and its own hurry, so the swarm stretches when it flies after somebody
    v.p ||= new Float32Array(VC * 3).fill(NaN);
    const A = v.p;
    for (let j = 0; j < n && c < 190; j++) {
      const s = j * 2.399 + (v.f || 0),
        w = (3.6 + (j % 5) * 1.1) * (j % 2 ? 1 : -1),
        a = s + g.time * w,
        b = Math.sin(g.time * (2.1 + (j % 3)) + s * 3),
        r = R * (0.75 + 0.35 * Math.sin(g.time * 3.3 + s)),
        X = x + Math.sin(a) * r,
        Y = y + b * R * 0.62,
        Z = z + Math.cos(a) * r,
        o = j * 3;
      if (!(A[o] === A[o])) ((A[o] = v.x0 ?? X), (A[o + 1] = Y), (A[o + 2] = v.z0 ?? Z));
      const l = hyp(X - A[o], Z - A[o + 2]),
        u = Math.min(1 - Math.exp(-(9 + (j % 4) * 4) * dt), ((14 + (j % 4) * 3) * dt) / (l || 1)), // a jump is a flight that can be seen
        dx = (X - A[o]) * u,
        dz = (Z - A[o + 2]) * u;
      A[o] += dx;
      A[o + 1] += (Y - A[o + 1]) * u;
      A[o + 2] += dz;
      S.m.setMatrixAt(c++, M4.compose(P0.set(A[o], A[o + 1], A[o + 2]), Qt.setFromAxisAngle(UP, Math.atan2(dx, dz)), Sc.setScalar(k * (1 + 0.18 * Math.sin(g.time * 40 + j)))));
    }
  };
  for (const q of S.r) {
    const n = q.n,
      d = hyp(q.x - g.cam.p.x, q.z - g.cam.p.z);
    if (n && n.pos && platny(g, n)) ((q.x = n.pos.x), (q.z = n.pos.z));
    if (d < nd) ((nd = d), (nb = q));
    if (d > 70) continue;
    const t = n && n.a && platny(g, n),
      D = t && !n.team && n.def?.o,
      vel = t ? (n.team ? (n.kind === 'dog' ? 0.62 : 0.6) : 0.42 + ((D && D.l) || 0.5) * 0.42) : 0.55,
      vy = t ? (n.air || 0) + (n.a.air || 0) + (n.team ? (n.kind === 'dog' ? 0.75 : 1.45) : ((D && D.h) || 0.3) + 0.28) : 1.1,
      R = vel * (0.85 + q.v * 0.2) * Math.min(1.5, Math.max(1, d * 0.07));
    vceli(q, q.x, g.W.height(q.x, q.z) + vy, q.z, R, Math.min(VC, Math.round(14 * q.v + 4)), Math.min(3, Math.max(1.15, d * 0.13)) * (0.8 + q.v * 0.2)); // drawn bigger far away, a swarm has to be seen
    if (!t) continue;
    // the poor thing: eyes out, mouth open, it hops
    const F = n.a.face;
    F.bulge = 1;
    F.jaw = Math.max(F.jaw || 0, 0.7);
    n.vcA = g.time + 0.1;
    if (!n.team) {
      if (!n.skT && !n.rag && !jeBoss(n)) n.a.air = Math.abs(Math.sin(g.time * 11 + n.i)) * 0.16;
      n.scared = 1;
    } else if (n.kind === 'dog') every('vcsh' + n.team.id, 1.1) && n.a.do('shake', 0.5);
    else n.a.wave = 0.3;
    if (d < 32 && every('vcb' + q.i, 0.5)) {
      bum('zihadlo', n.pos, 0.5);
      g.parts.burst(P0.set(n.pos.x, n.pos.y + vy, n.pos.z), 3, [1, 0.25, 0.12], { v: 1.8, up: 2.6, s: 0.05 });
      if (!n.team && every('vcp' + n.o.k, 0.9)) bum('pisk', n.pos, 0.5);
    }
  }
  // two or three are always around the gun in the hand
  for (const t of g.teams) {
    const m = t.gun === ID && t.zmesh?.[ID];
    if (!m || !m.visible || t.owner.dist(g.cam.p) > 25) continue;
    vceli((S.uz[t.id] ||= { f: 1.3 }), m.position.x, m.position.y + 0.2, m.position.z, 0.34, 4, 0.55);
  }
  S.m.count = c;
  S.m.visible = c > 0;
  if (c) S.m.instanceMatrix.needsUpdate = true;
  if (nb && every('bzz', 0.2)) bum('bzz', nb, 0.5 + nb.v * 0.2);
  // afterwards the faces go back
  for (const l of [g.npcs, g.ents])
    for (const n of l)
      if (n.vcA && g.time > n.vcA) {
        n.vcA = 0;
        n.scared = 0;
        if (n.a) ((n.a.face.bulge = 0), (n.a.face.jaw = 0), !n.team && !n.skT && !n.x.na && (n.a.air = 0));
      }
}
export default {
  id: ID,
  order: 61,
  init(g) {
    S = { r: [], uz: {} };
    g.vcely = { S, zaloz: m => zaloz(g, m) };
    const Z = g.zb;
    Z.WG[ID] = 1;
    Z.gun(ID, { i: '🐝', w: 'h_ul', range: 34, cd: 0.8, sp: 22, push: 0.8, up: 0.35, rec: 3, sh: 0.16, mag: 2, nab: 2.8 });
    g.defShot('h_ul', {
      mesh: () => {
        const m = new T.Mesh((S.ug ||= toGeo(q => (ul(q, 0.15, 1.15), q.ico([0, 0, 0.16], [0.07, 0.07, 0.02], lin(0x1c120a), W1)), 5)), flat());
        m.layers.enable(2);
        return m;
      },
      r: 0.28,
      g: 13,
      life: 4,
      hit(g, q, n) {
        if (n === q.by || (n.team && q.by?.ctl === 'bot')) return false;
        q.n = n;
        return true;
      },
      look(g, q, dt) {
        q.m.rotation.set(q.t * 7, Math.atan2(q.vx, q.vz), 0, 'YXZ');
        if (Math.random() < dt * 30) g.parts.add(q.x, q.y, q.z, (Math.random() - 0.5) * 2, 0.6, (Math.random() - 0.5) * 2, { c: [1, 0.75, 0.1], s: 0.05, g: 1, d: 0.5 });
      },
      end(g, q) {
        const P = V3(q.x, q.y + 0.1, q.z);
        g.parts.burst(P, 22, [0.9, 0.62, 0.15], { v: 4, up: 4, s: 0.1 });
        g.parts.burst(P, 10, [0.3, 0.18, 0.08], { v: 3, up: 3, s: 0.07 });
        bum('ulprask', P, 1);
        if (!q.mine) return;
        const n = q.n && platny(g, q.n) ? q.n : null,
          m = { k: ID + ':n', x: r2(q.x), z: r2(q.z), r: n ? refOf(n) : 0, t: q.by.team.id, d: r2(silaZb(g, ID)), s: uroven(g, ID) };
        if (n && !n.team) g.zb.whack(n, { id: ID, dmg: 20 * silaZb(g, ID), vx: q.vx * 0.2, vy: 1.5, vz: q.vz * 0.2, by: q.by });
        else if (n) g.shake(0.3, n);
        if (g.simHost()) zaloz(g, m);
        else g.send(m);
      },
    });
  },
  leave(g) {
    for (const q of S.r.slice()) pust(g, q);
    S.r.length = 0;
    if (S.m) S.m.visible = false;
  },
  host(g, dt) {
    if (g.ui.game) hostKrok(g, dt);
  },
  step(g, dt) {
    if (!g.ui.game) return;
    if (!g.simHost())
      for (let i = S.r.length - 1; i >= 0; i--) {
        const q = S.r[i];
        if ((q.l -= dt) < -3) S.r.splice(i, 1);
        else if (q.n && !platny(g, q.n)) q.n = null;
      }
    // my own legs under bees are much faster
    for (const q of S.r) {
      const e = q.n;
      if (!e || !e.team || !e.mine || e.down > 0 || !(e.in?.m > 0.1)) continue;
      e.pos.x += e.vx * 0.35 * dt;
      e.pos.z += e.vz * 0.35 * dt;
      g.W.collide(e.pos, 0.27);
    }
    kresli(g, dt);
  },
  sync(g) {
    if (g.simHost()) for (const q of S.r) posli(g, q);
  },
  msg: {
    n: (g, m) => g.simHost() && zaloz(g, m),
    s(g, m) {
      if (g.simHost()) return;
      let q = S.r.find(q => q.i === m.i);
      if (!q) S.r.push((q = { i: m.i, t: m.t, x: m.x, z: m.z }));
      q.n = m.r ? byRef(g, m.r) : null;
      q.v = m.v;
      q.l = m.l;
      if (!q.n) ((q.x = m.x), (q.z = m.z));
    },
    k(g, m) {
      const i = S.r.findIndex(q => q.i === m.i);
      if (i >= 0) S.r.splice(i, 1);
    },
    p: (g, m) => plac(g, m),
    m: (g, m) => med(g, m),
  },
};
