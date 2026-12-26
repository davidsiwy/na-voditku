// The park is never empty: every part of it has its own beasts, nests to shoot to pieces and a boss that comes for the third nest.
// Host decides, others see. Fighting itself is in mod/hony.js.
import * as T from 'three';
import { V3 } from '../actors.js';
import { rng } from '../lp.js';
import { toGeo, lin } from '../lp.js';
import { fx } from '../audio.js';
import { flat } from '../zbrane/modely.js';
import { BASE } from '../game.js';
import { bum } from '../hony/zvuk.js';
const hyp = Math.hypot;
// centre, packs that live there, what crawls out of a nest, the boss, colour of the nest
export const ZONY = [
  { id: 'louka', f: 1, x: 395, z: 60, s: [{ krysa: 4 }, { mops: 3 }, { krysa: 3, mops: 1 }], h: { krysa: 3 }, b: 'sef', c: 0x7a4f2c, d: 0xe5402c },
  { id: 'hriste', f: 1.4, x: 205, z: -105, s: [{ jezevec: 4 }, { jezevec: 3, mops: 1 }], h: { jezevec: 3 }, b: 'vlak', c: 0x9a5a2a, d: 0xff9a1f },
  { id: 'grily', f: 1.6, x: 128, z: -60, s: [{ koza: 2 }, { koza: 1, krysa: 3 }], h: { koza: 1, krysa: 2 }, b: 'kozel', c: 0x8d8578, d: 0xf4f0e4 },
  { id: 'les', f: 1.9, x: 95, z: 45, s: [{ zajda: 4 }, { zajda: 3 }, { kanec: 1 }], h: { zajda: 3 }, b: 'usak', c: 0x5d6b2e, d: 0x7fd03b },
  { id: 'kopec', f: 2.3, x: -60, z: 5, s: [{ vlk: 2 }, { vlk: 3 }, { koza: 2 }], h: { vlk: 2 }, b: 'vlcice', c: 0x5a5f68, d: 0x5aa8ff },
  { id: 'hospoda', f: 2.7, x: -150, z: 65, s: [{ mops: 4 }, { mops: 5 }], h: { mops: 3 }, b: 'mopsak', c: 0xb89a6a, d: 0xff7fc0 },
  { id: 'kryt', f: 3.2, x: -190, z: 125, s: [{ krysa: 6 }, { krysa: 7 }], h: { krysa: 5 }, b: 'kral', c: 0x4a4650, d: 0x9b5cff },
];
const CAP = 24,
  BLIZ = 48,
  DAL = 64;
let B;
export const zona = (x, z) => ZONY.reduce((a, q) => (hyp(q.x - x, q.z - z) < hyp(a.x - x, a.z - z) ? q : a));

// the same places on every phone
function mista(g) {
  const W = g.W,
    r = rng(77),
    X = [],
    H = [],
    keep = ['start', 'parky2', 'hospoda', 'voditka'].map(k => W.poi(k)).filter(Boolean),
    ok = (x, z, R) => W.dist(x, z) > 3 && !W.near(x, z, R, []).length;
  for (let i = 0; i < 5000 && X.length < 95; i++) {
    const x = -355 + r() * 850,
      z = -235 + r() * 470;
    if (!ok(x, z, 1.4) || keep.some(p => hyp(p.x - x, p.z - z) < 17) || X.some(q => hyp(q.x - x, q.z - z) < 27)) continue;
    const Z = zona(x, z);
    X.push({ x, z, s: Z.s[Math.floor(r() * Z.s.length)], kdy: 0, n: [] });
  }
  for (const Z of ZONY) {
    let k = 0;
    for (let i = 0; i < 900 && k < 3; i++) {
      const R = 12 + (i / 900) * 60,
        a = r() * 6.28,
        x = Z.x + Math.sin(a) * R,
        z = Z.z + Math.cos(a) * R;
      if (!ok(x, z, 2.6) || zona(x, z) !== Z || H.some(q => hyp(q.x - x, q.z - z) < 20) || keep.some(p => hyp(p.x - x, p.z - z) < 14)) continue;
      H.push({ x, z, Z, i: H.length, kdy: 0, n: null });
      k++;
    }
  }
  // always some rats in front of the stall, they are the first thing anybody sees
  X.push({ x: BASE.x + Math.sin(BASE.yaw) * 7.5, z: BASE.z + Math.cos(BASE.yaw) * 7.5, s: { krysa: 5 }, kdy: 0, n: [], prvni: 1 });
  B.X = X;
  B.H = H;
}
// ---------- the nest: a heap with a hole, things sticking out of it ----------
const kupa = c =>
  toGeo(q => {
    const W1 = [[0, 1]];
    for (let i = 0; i < 16; i++) {
      const a = i * 2.4,
        r = 1.15 - (i / 16) * 0.55;
      q.ico([Math.sin(a) * r, 0.12 + (i / 16) * 0.95, Math.cos(a) * r], 0.52 - (i / 16) * 0.12, lin(i % 3 ? c : 0x3a2618), W1, { wob: 0.16, s: i });
    }
    q.ico([0, 1.28, 0], [0.42, 0.1, 0.42], lin(0x120a08), W1, { s: 3 });
    for (let i = 0; i < 6; i++) {
      const a = i * 1.05 + 0.4;
      q.tube([[Math.sin(a) * 0.9, 0.7, Math.cos(a) * 0.9], [Math.sin(a) * 1.45, 1.05 + (i % 2) * 0.3, Math.cos(a) * 1.45]], [0.05, 0.035], lin(0xf1e8d2), W1, { n: 5 });
      q.ico([Math.sin(a) * 1.48, 1.08 + (i % 2) * 0.3, Math.cos(a) * 1.48], 0.085, lin(0xf1e8d2), W1, { s: i });
    }
  }, 31);
function hnizdoMesh(g, n) {
  const c = zona(n.pos.x, n.pos.z).c,
    m = new T.Mesh(((B.geo ||= {})[c] ||= kupa(c)), flat());
  m.frustumCulled = false;
  m.position.set(n.pos.x, g.W.height(n.pos.x, n.pos.z), n.pos.z);
  g.scene.add(m);
  return m;
}
const smecka = (g, k, x, z, r, klid) => {
  const l = [];
  for (const q in k)
    for (let i = 0; i < k[q]; i++) {
      if (g.hony.pocet(g) >= CAP) return l;
      const a = Math.random() * 6.28,
        R = 0.8 + Math.random() * r;
      l.push(g.hony.dej(g, q, x + Math.sin(a) * R, z + Math.cos(a) * R, klid));
    }
  return l.filter(Boolean);
};

export default {
  id: 'biomy',
  order: 62,
  msg: { pop: (g, m) => pop(g, m) },
  init(g) {
    B = { X: null, H: null, zb: {}, m: new Map(), t: 0 };
    g.biomy = { ZONY, B, zona };
  },
  step(g, dt) {
    if (!g.ui.game) return;
    if (!B.X) mista(g);
    // heaps: the body of the npc itself is not drawn
    for (const n of g.npcs) {
      if (n.type !== 'havet' || n.o.k !== 'hnizdo' || !n.a) continue;
      n.a.mesh.geometry.setDrawRange(0, 0);
      let m = B.m.get(n);
      if (!m) B.m.set(n, (m = hnizdoMesh(g, n)));
      const hp = n.x.hp ?? 1;
      if (hp !== n.hpv) {
        n.tr = n.hpv === undefined ? 0 : 1;
        n.hpv = hp;
      }
      n.tr = Math.max(0, (n.tr || 0) - dt * 4);
      const s = 1.05 + hp * 0.45;
      m.scale.set(s * (1 + n.tr * 0.16), s * (1 - n.tr * 0.2 + Math.sin(g.time * 2.4 + n.i) * 0.03), s * (1 + n.tr * 0.16));
      m.rotation.z = Math.sin(g.time * 50) * 0.07 * n.tr;
      m.visible = !n.mrt;
      // smoke that can be seen from far away: there is something over there
      n.kr = (n.kr || 0) - dt;
      if (n.kr < 0 && !n.mrt) {
        n.kr = 0.16;
        const q = (n.barva ||= new T.Color(zona(n.pos.x, n.pos.z).d));
        g.parts.add(n.pos.x + (Math.random() - 0.5) * 0.5, m.position.y + 1.9 * s, n.pos.z + (Math.random() - 0.5) * 0.5, 0.25, 2.6 + Math.random(), 0.1, { c: [q.r, q.g, q.b], s: 0.34, grow: 0.55, g: -0.4, drag: 0.25, d: 3.2 });
      }
    }
    for (const [n, m] of B.m)
      if (!n.a || !g.npcs.includes(n)) {
        m.removeFromParent();
        B.m.delete(n);
      }
  },
  host(g, dt) {
    if (!B.X || !g.ui.game || (g.isl || 'park') !== 'park' || (B.t -= dt) > 0) return;
    B.t = 0.4;
    const P = g.ents.filter(e => e.kind === 'owner' && !e.team.hid),
      d = q => Math.min(...P.map(e => hyp(e.pos.x - q.x, e.pos.z - q.z))),
      zive = l => l.filter(n => g.npcs.includes(n) && !n.mrt);
    if (!P.length) return;
    // nests first, they are the reason to go somewhere
    for (const h of B.H) {
      const D = d(h);
      if (h.n && !g.npcs.includes(h.n)) {
        if (!h.pryc) znicene(g, h);
        h.n = null;
        h.pryc = 0;
      }
      if (h.n && D > 80) {
        h.pryc = 1;
        h.hp = h.n.hp;
        g.despawn(h.n);
        h.n = null;
        h.pryc = 0;
      } else if (!h.n && D < 62 && g.time > h.kdy) {
        h.n = g.hony.dej(g, 'hnizdo', h.x, h.z);
        if (h.hp && h.n) {
          h.n.hp = h.hp;
          h.n.x.hp = h.hp / h.n.hpM;
        }
        h.st = Math.ceil((h.n?.x.hp ?? 1) * 4);
      } else if (h.n) {
        const st = Math.ceil((h.n.x.hp ?? 1) * 4);
        if (st < h.st) {
          h.st = st;
          if (!h.n.mrt) g.hony.vyhrni(g, h.x, h.z, h.Z.h);
        }
      }
    }
    // packs that simply live there
    const X = B.X.map(q => [d(q), q]).sort((a, b) => a[0] - b[0]);
    for (const [D, q] of X) {
      if (q.n.length) {
        const l = zive(q.n);
        if (!l.length) {
          q.n = [];
          q.kdy = g.time + (q.prvni ? 28 : 110);
        } else if (D > DAL && l.every(n => d(n.pos) > DAL - 8)) {
          l.forEach(n => g.despawn(n));
          q.n = [];
          q.kdy = 0;
        } else q.n = l;
      } else if (D < BLIZ && (D > 20 || q.prvni) && g.time > q.kdy && g.hony.pocet(g) < CAP - 6) q.n = smecka(g, q.s, q.x, q.z, 3, 1);
    }
  },
};
// the third one brings the boss of the place, by himself and angry
function znicene(g, h) {
  h.hp = 0;
  h.kdy = g.time + 240;
  const k = h.Z.id,
    c = (B.zb[k] = (B.zb[k] || 0) + 1);
  const m = { k: 'biomy:pop', x: h.x, z: h.z, c };
  g.send(m);
  pop(g, m);
  if (c < 3) return;
  B.zb[k] = 0;
  for (const q of B.H) if (q.Z === h.Z) q.kdy = g.time + 300;
  g.hony.vyhrni(g, h.x, h.z, { [h.Z.b]: 1 }, 1.4);
}
function pop(g, m) {
  const P = V3(m.x, g.W.height(m.x, m.z), m.z);
  bum('vybuch', P, 0.8);
  g.parts.burst(P, 46, [0.42, 0.27, 0.15], { v: 6, up: 8, s: 0.16 });
  g.pop(m.c + ' / 3', V3(P.x, P.y + 2.2, P.z), '#ffd23e');
  g.shake(0.4, g.me);
  if (m.c >= 3) fx('start', { vol: 0.7 });
}
