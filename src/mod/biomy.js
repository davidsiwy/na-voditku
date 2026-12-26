// The park is never empty: every part of it has its own beasts, nests to shoot to pieces and a boss that comes for the third nest.
// Host decides, others see. Fighting itself is in mod/hony.js.
import * as T from 'three';
import { V3 } from '../actors.js';
import { rng } from '../lp.js';
import { toGeo, lin } from '../lp.js';
import { fx } from '../audio.js';
import { flat } from '../zbrane/modely.js';
import { BASE } from '../game.js';
import { ZONY, TED } from '../ostrovy.js';
import { bum } from '../hony/zvuk.js';
const hyp = Math.hypot;
// centre, packs that live there, what crawls out of a nest, the boss, colour of the nest
const CAP = 18,
  BLIZ = 48,
  DAL = 64;
let B;
export const zona = (x, z) => ZONY.reduce((a, q) => (hyp(q.x - x, q.z - z) < hyp(a.x - x, a.z - z) ? q : a));

// the same places on every phone
function mista(g) {
  const W = g.W,
    r = rng(77),
    P = W.play,
    X = [],
    H = [],
    keep = [...(TED.id === 'park' ? ['start', 'parky2', 'hospoda', 'voditka'] : ['hrbitov', 'svatba']).map(k => W.poi(k)).filter(Boolean), BASE],
    ok = (x, z, R) => W.dist(x, z) > 3 && !W.near(x, z, R, []).length;
  for (let i = 0; i < 5000 && X.length < 95; i++) {
    const x = P.x0 + r() * (P.x1 - P.x0),
      z = P.z0 + r() * (P.z1 - P.z0);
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
  X.push({ x: BASE.x + Math.sin(BASE.yaw) * 7.5, z: BASE.z + Math.cos(BASE.yaw) * 7.5, s: TED.id === 'park' ? { krysa: 4 } : ZONY[0].s[0], kdy: 0, n: [], prvni: 1 });
  B.X = X;
  B.H = H;
  // the lair: free ground near the middle of the place, never close to the stall
  B.D = ZONY.map((Z, i) => {
    const s = Z.lx ? { x: Z.lx, z: Z.lz } : Z;
    let b = { x: s.x, z: s.z };
    out: for (let R = 0; R < 60; R += 4)
      for (let k = 0; k < 10; k++) {
        const x = s.x + Math.sin(k * 0.63) * R,
          z = s.z + Math.cos(k * 0.63) * R;
        if (ok(x, z, 4) && hyp(x - BASE.x, z - BASE.z) > 42) {
          b = { x, z };
          break out;
        }
      }
    return { ...b, Z, n: null };
  });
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

// a big inflatable beer over every lair: seen across the whole park, gone with the boss
const pullitr = () =>
  toGeo(q => {
    const W1 = [[0, 1]];
    q.tube([[0, -1.6, 0], [0, -1.5, 0], [0, 1.1, 0], [0, 1.2, 0]], [1.0, 1.15, 1.25, 1.2], lin(0xffab1c), W1, { n: 12 });
    q.tube([[0, -1.75, 0], [0, -1.5, 0]], 1.2, lin(0xfff3d6), W1, { n: 12 });
    for (let i = 0; i < 11; i++) q.ico([Math.sin(i * 2.4) * (i ? 0.85 : 0), 1.35 + (i % 3) * 0.12, Math.cos(i * 2.4) * (i ? 0.85 : 0)], 0.55, lin(0xffffff), W1, { s: i });
    q.tube([[1.15, 0.75, 0], [1.95, 0.7, 0], [2.1, 0, 0], [1.9, -0.75, 0], [1.1, -0.85, 0]], 0.2, lin(0xfff3d6), W1, { n: 7 });
    for (const s of [-1, 1]) {
      q.ico([s * 0.42, 0.25, 1.15], 0.27, lin(0xffffff), W1);
      q.ico([s * 0.4, 0.22, 1.36], 0.13, lin(0x24150d), W1);
    }
    q.tube([[-0.45, -0.45, 1.2], [0, -0.68, 1.28], [0.45, -0.45, 1.2]], 0.07, lin(0x24150d), W1, { n: 5 });
  }, 41);
// Vista: a bottle in a bucket. The hill: a sausage with a face
const lahev = () =>
  toGeo(q => {
    const W1 = [[0, 1]],
      z = lin(0xe9c66a),
      s = lin(0x1f5a38);
    q.tube([[0, -1.7, 0], [0, -1.55, 0], [0, 0.2, 0], [0, 0.75, 0], [0, 1.3, 0], [0, 1.9, 0]], [0.75, 0.85, 0.85, 0.6, 0.3, 0.28], s, W1, { n: 12 });
    q.tube([[0, 1.25, 0], [0, 2.05, 0]], 0.34, z, W1, { n: 10 });
    q.ico([0, 2.2, 0], [0.36, 0.26, 0.36], z, W1);
    q.tube([[0, -0.95, 0], [0, 0.05, 0]], 0.89, lin(0xfff8ea), W1, { n: 12 });
    q.box([0, -0.45, 0.88], [0.7, 0.12, 0.06], z);
    for (const k of [-1, 1]) {
      q.ico([k * 0.3, 0.32, 0.72], 0.2, lin(0xffffff), W1);
      q.ico([k * 0.29, 0.3, 0.88], 0.1, lin(0x24150d), W1);
    }
  }, 43);
const klobasa = () =>
  toGeo(q => {
    const W1 = [[0, 1]],
      k = lin(0xb0452a);
    q.tube([[-2.1, 0.75, 0], [-1.4, 0, 0], [0, -0.4, 0], [1.4, 0, 0], [2.1, 0.75, 0]], [0.5, 0.72, 0.78, 0.72, 0.5], k, W1, { n: 11 });
    for (const s of [-1, 1]) {
      q.ico([s * 2.2, 0.9, 0], 0.5, k, W1);
      q.ico([s * 2.45, 1.3, 0], 0.16, lin(0x7a2a18), W1);
      q.ico([s * 0.42, -0.1, 0.72], 0.27, lin(0xffffff), W1);
      q.ico([s * 0.4, -0.13, 0.93], 0.13, lin(0x24150d), W1);
    }
    for (let i = -2; i < 3; i++) q.box([i * 0.55, 0.32 - Math.abs(i) * -0.13, 0.2], [0.1, 0.1, 1.0], lin(0x5a1f12));
    q.tube([[-0.4, -0.72, 0.62], [0, -0.86, 0.62], [0.4, -0.72, 0.62]], 0.06, lin(0x24150d), W1, { n: 5 });
  }, 44);
const tvar = i => {
  const cv = document.createElement('canvas');
  cv.width = cv.height = 128;
  const c = cv.getContext('2d');
  c.beginPath();
  c.arc(64, 64, 60, 0, 7);
  c.fillStyle = '#fff3d6';
  c.fill();
  c.lineWidth = 8;
  c.strokeStyle = '#d2281e';
  c.stroke();
  c.font = '74px system-ui';
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.fillText(i, 64, 70);
  const t = new T.CanvasTexture(cv);
  t.colorSpace = T.SRGBColorSpace;
  return t;
};
const BALON = { park: pullitr, vista: lahev, vyhlidka: klobasa };
function balony(g, dt) {
  const D = g.md('hony').bos || {},
    vse = ZONY.every(z => D[z.b]);
  for (const d of B.D) {
    const zije = !D[d.Z.b] || vse;
    if (!d.m && zije) {
      d.m = new T.Mesh(((B.pg ||= {})[TED.id] ||= BALON[TED.id]()), flat());
      d.l = new T.Mesh((B.lg ||= toGeo(q => q.tube([[0, 0, 0], [0, 1, 0]], 0.05, lin(0xfff3d6), [[0, 1]], { n: 4 }), 42)), flat());
      d.m.frustumCulled = d.l.frustumCulled = false;
      g.scene.add(d.m, d.l);
    }
    if (!d.m) continue;
    if (!zije) {
      // it bursts
      d.m.removeFromParent();
      d.l.removeFromParent();
      d.f = null;
      g.parts.burst(d.m.position, 60, [1, 0.7, 0.15], { v: 9, up: 4, s: 0.3 });
      d.m = null;
      continue;
    }
    // The next one is always seen: drawn a few metres in front of the eye in the right direction and size, so that neither haze, nor blur,
    // nor a tree can take it away. The others wait until you are near them.
    const c = g.gfx.cam.position,
      r = hyp(c.x - d.x, c.z - d.z),
      ten = g.stopa && g.stopa.cil() === d,
      y0 = g.W.height(d.x, d.z),
      R = ten ? Math.min(r, 4) : r,
      k = R / (r || 1),
      vel = ten ? Math.max(1.1, r / 25) : 1.1, // real size in metres
      el = Math.max(ten && r > 24 ? 0.17 : 0, Math.atan2(y0 + 9 + Math.sin(g.time * 0.7 + d.x) * 0.5 - c.y, r)),
      x = c.x + (d.x - c.x) * k,
      z = c.z + (d.z - c.z) * k,
      s = vel * k,
      h = c.y + Math.tan(Math.min(1.2, el)) * R - y0;
    d.m.visible = ten || r < 90;
    d.m.position.set(x, y0 + h, z);
    d.m.scale.setScalar(s);
    d.m.rotation.set(0, Math.atan2(c.x - x, c.z - z), Math.sin(g.time * 0.6 + d.x) * 0.1);
    if (!d.f) {
      // whose lair it is
      d.f = new T.Mesh(new T.CircleGeometry(1.25, 24), new T.MeshBasicMaterial({ map: tvar((TED.b.find(q => q[0] === d.Z.b) || [0, '❓'])[1]), transparent: true, fog: false }));
      d.f.position.set(0, -3.1, 0.2);
      d.f.frustumCulled = false;
      d.m.add(d.f);
    }
    d.l.visible = d.m.visible && r < 90 && k === 1;
    d.l.position.set(d.x, y0, d.z);
    d.l.scale.set(1, h - 1.6 * s, 1);
  }
}
// where am I: a name across the screen and how bad it is there
function kde(g) {
  const o = g.me,
    Z = zona(o.pos.x, o.pos.z);
  if (Z === B.kde || g.time < (B.kdeT || 0) || (g.hony.S && g.hony.S.b)) return;
  const prvni = !B.kde;
  B.kde = Z;
  B.kdeT = g.time + 6;
  if (prvni) return;
  B.el ||= (g.ui.root || document.body).appendChild(Object.assign(document.createElement('div'), { id: 'kde' }));
  B.el.innerHTML = '<b></b><i></i>';
  B.el.firstChild.textContent = Z.n;
  B.el.lastChild.textContent = '💀'.repeat(ZONY.indexOf(Z) + 1);
  B.el.classList.remove('on');
  void B.el.offsetWidth;
  B.el.classList.add('on');
  bum('zem', null, 0.5);
}

export default {
  id: 'biomy',
  order: 62,
  msg: { pop: (g, m) => pop(g, m) },
  init(g) {
    B = { X: null, H: null, zb: {}, m: new Map(), t: 0 };
    g.biomy = { ZONY, B, zona };
  },
  // everything goes away with the place
  leave(g) {
    for (const d of B.D || []) (d.f && (d.f.material.map.dispose(), (d.f = null)), d.m && d.m.removeFromParent(), d.l && d.l.removeFromParent());
    for (const m of B.m.values()) m.removeFromParent();
    B.m.clear();
    B.X = B.H = B.D = null;
    B.kde = null;
    B.zb = {};
  },
  step(g, dt) {
    if (!g.ui.game || g.ride) return;
    if (!B.X) mista(g);
    if (!g.room) {
      balony(g, dt);
      kde(g);
    }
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
    if (!B.X || !g.ui.game || g.ride || (B.t -= dt) > 0) return;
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
    // the boss walks around his lair all the time, minds nobody until somebody shoots
    const M = g.md('hony').bos || {},
      vse = ZONY.every(z => M[z.b]);
    for (const q of B.D) {
      const D = d(q);
      if (q.n && (q.n.mrt || !g.npcs.includes(q.n))) {
        q.n = null;
        q.hp = 0;
        q.kdy = g.time + 420;
      }
      if (q.n && D > 95 && d(q.n.pos) > 80) {
        q.hp = q.n.hp;
        const n = q.n;
        q.n = null;
        g.despawn(n);
      } else if (!q.n && D < 78 && (!M[q.Z.b] || vse) && g.time > (q.kdy || 0) && !g.npcs.some(n => n.o && n.o.k === q.Z.b)) {
        q.n = g.hony.dej(g, q.Z.b, q.x, q.z, 1);
        if (q.n && q.hp) q.n.hp = q.hp;
        if (q.n) q.n.hpK = q.n.hp;
      }
    }
    // packs that simply live there
    const X = B.X.map(q => [d(q), q]).sort((a, b) => a[0] - b[0]);
    for (const [D, q] of X) {
      if (q.n.length) {
        const l = zive(q.n);
        if (!l.length) {
          q.n = [];
          q.kdy = g.time + (q.prvni ? 20 : TED.id === 'park' ? 170 : 300);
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
}
function pop(g, m) {
  const P = V3(m.x, g.W.height(m.x, m.z), m.z);
  bum('vybuch', P, 0.8);
  g.parts.burst(P, 46, [0.42, 0.27, 0.15], { v: 6, up: 8, s: 0.16 });
  g.shake(0.4, g.me);
}
