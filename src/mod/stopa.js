// WHERE TO GO, without a word and without an arrow: whoever stole it spilled it. A trail of foam runs from the stall to the lair of the next
// thief, the dog's nose points there and the very first thief runs away with the barrel in front of your eyes.
import * as T from 'three';
import { V3, wrap } from '../actors.js';
import { toGeo, lin } from '../lp.js';
import { flat } from '../zbrane/modely.js';
import { BASE } from '../game.js';
import { ZONY, TED } from '../ostrovy.js';
import { HAVET } from './hony.js';
import { bum } from '../hony/zvuk.js';
import { fx } from '../audio.js';
const hyp = Math.hypot,
  MAX = 260,
  M = new T.Matrix4(),
  Q = new T.Quaternion(),
  UP = new T.Vector3(0, 1, 0),
  P = new T.Vector3(),
  R = new T.Vector3();
let S;
// the next one in the order of the island, not the nearest: each is a bit tougher than the one before
const dalsi = g => {
  const D = g.md('hony').bos || {},
    l = g.biomy.B.D || [];
  return l.find(d => !D[d.Z.b]) || null;
};
// along the paths where it pays, straight over the grass where it does not
function cesta(g, a, b) {
  const W = g.W,
    p = [a];
  if (volno(W, a, b)) return [a, b];
  const r = W.route(W.nearest(a.x, a.z), W.nearest(b.x, b.z)).map(i => W.nodes[i]);
  for (let i = 0; i < r.length; ) {
    // the farthest node that can be seen from here
    let j = i;
    for (let k = i; k < r.length; k++) if (volno(W, p[p.length - 1], r[k])) j = k;
    p.push({ x: r[j].x, z: r[j].z });
    if (volno(W, r[j], b)) break;
    i = j + 1;
  }
  p.push(b);
  return p;
}
const volno = (W, a, b) => {
  const l = hyp(b.x - a.x, b.z - a.z);
  for (let s = 1; s < l; s += 1.5) if (W.dist(a.x + ((b.x - a.x) * s) / l, a.z + ((b.z - a.z) * s) / l) < 0.9) return false;
  return true;
};
function poloz(g, a, d) {
  S.l = [];
  const p = cesta(g, a, d);
  let zb = 3;
  for (let i = 1; i < p.length; i++) {
    const u = p[i - 1],
      v = p[i],
      l = hyp(v.x - u.x, v.z - u.z) || 1;
    let s = zb;
    for (; s < l && S.l.length < MAX; s += 1.9) {
      const w = Math.sin(S.l.length * 0.55) * 0.55,
        x = u.x + ((v.x - u.x) * s) / l + ((v.z - u.z) / l) * w,
        z = u.z + ((v.z - u.z) * s) / l - ((v.x - u.x) / l) * w;
      if (hyp(x - d.x, z - d.z) < 5) continue;
      S.l.push({ x, z, r: 0.16 + ((S.l.length * 7) % 5) * 0.055, y: g.W.height(x, z) });
    }
    zb = s - l;
  }
  S.t = 0;
  S.n = -1;
}
const kapka = () =>
  toGeo(q => {
    q.ico([0, 0.02, 0], [1, 0.1, 1], lin(TED.id === 'vyhlidka' ? 0xd2281e : 0xffc64a), [[0, 1]], { s: 4 });
    for (let i = 0; i < 9; i++) q.ico([Math.sin(i * 2.4) * (0.2 + i * 0.06), 0.1, Math.cos(i * 2.4) * (0.2 + i * 0.06)], 0.16 + (i % 3) * 0.05, lin(TED.id === 'vyhlidka' ? 0xff6a4a : 0xffffff), [[0, 1]], { s: i });
  }, 61);
const sud = () =>
  toGeo(q => {
    q.tube([[-0.5, 0, 0], [-0.25, 0, 0], [0, 0, 0], [0.25, 0, 0], [0.5, 0, 0]], [0.3, 0.38, 0.41, 0.38, 0.3], lin(0xb9762f), [[0, 1]], { n: 10 });
    for (const x of [-0.3, 0, 0.3]) q.tube([[x - 0.04, 0, 0], [x + 0.04, 0, 0]], x ? 0.4 : 0.43, lin(0xd9dde2), [[0, 1]], { n: 10 });
  }, 62);

// the opening: he has just taken the last one and is on his way home
function kradez(g) {
  const t = g.team0,
    d = g.biomy.B.D[0],
    a = Math.atan2(d.x - BASE.x, d.z - BASE.z),
    s = Math.sin(a),
    c = Math.cos(a);
  if (t.owner.mine && t.dog.mine) {
    // the stall at the edge of the picture, the thief in the middle of it
    let b = null;
    for (const [f, r] of [[-13, -10], [-12, -11], [-14, -9], [-12, -8], [-10, -8]]) {
      const x = BASE.x + s * f + c * r,
        z = BASE.z + c * f - s * r;
      if (g.W.dist(x, z) > 1.5 && !g.W.near(x, z, 1, []).length) {
        b = { x, z };
        break;
      }
    }
    if (b) {
      const w = Math.atan2(d.x - b.x, d.z - b.z);
      t.owner.pos.set(b.x, g.W.height(b.x, b.z), b.z);
      t.dog.pos.set(b.x + c * 1.4 + s * 0.9, g.W.height(b.x, b.z), b.z - s * 1.4 + c * 0.9);
      t.owner.yaw = t.dog.yaw = w;
      g.cam.yaw = w + 0.17; // he runs beside the hair, not behind it
      g.cam.pitch = 0.16;
      g.snap = 1;
      t.leash.init = false;
    }
  }
  if (!g.simHost() || d.n) return;
  const n = g.hony.dej(g, d.Z.b, BASE.x + s * 3 - c * 5.5, BASE.z + c * 3 + s * 5.5, 1);
  if (!n) return;
  d.n = n;
  n.hpK = n.hp;
  n.klid = { x: d.x, z: d.z, t: 0 };
  n.x.sud = 1;
  n.yaw = a;
  const mozek = n.ov;
  let ce = 1.1;
  n.ov = (n, dt, g) => {
    const D = hyp(n.pos.x - d.x, n.pos.z - d.z);
    if (!n.klid || n.hp < n.hpK || D < 4 || n.mrt) {
      delete n.x.sud;
      n.ov = mozek;
      return mozek(n, dt, g);
    }
    // a look over the shoulder first, then away
    if ((ce -= dt) > 0) return (n.v = 0), true;
    n.go(d.x, d.z, 6.4, dt, 0.5);
    n.pos.x += Math.sin(n.yaw) * n.v * dt;
    n.pos.z += Math.cos(n.yaw) * n.v * dt;
    g.W.collide(n.pos, 0.6);
    return true;
  };
}
export default {
  id: 'stopa',
  order: 63,
  init(g) {
    S = { l: [], n: -1, t: 0, k: null, m: null, sudy: new Map() };
    g.stopa = { cil: () => S.k && S.d, S };
  },
  step(g, dt) {
    if (!g.ui.game || g.ride || g.room || !g.isle || !g.biomy.B.D) return;
    const H = g.md('hony');
    if (!S.start) {
      S.start = 1;
      if (TED.id === 'park' && !H.zab && !Object.keys(H.bos || {}).length) kradez(g);
    }
    const d = dalsi(g),
      k = d ? TED.id + d.Z.b : '';
    if (k !== S.k) {
      const prvni = S.k === null;
      S.k = k;
      S.d = d;
      S.n = -1;
      S.l = [];
      if (d) {
        // from the stall at the beginning, later from where the last one fell
        const o = prvni || !g.me ? BASE : g.me.pos;
        poloz(g, { x: o.x, z: o.z }, d);
        if (prvni) S.t = 99;
        else S.ceka = g.time + 2.6;
      }
    }
    if (S.ceka && g.time > S.ceka) {
      // the next one lets himself be heard
      S.ceka = 0;
      S.t = 0;
      const e = g.me.pos,
        l = hyp(d.x - e.x, d.z - e.z) || 1;
      bum(HAVET[d.Z.b].zv, V3(e.x + ((d.x - e.x) / l) * 9, e.y, e.z + ((d.z - e.z) / l) * 9), 1.4);
    }
    if (!S.m && S.l.length) {
      S.m = new T.InstancedMesh(kapka(), flat(), MAX);
      S.m.frustumCulled = false;
      S.m.castShadow = false;
      (g.isle || g.scene).add(S.m);
    }
    if (S.m) {
      // it runs ahead of him when it is new
      S.t += dt;
      const n = S.ceka ? 0 : Math.min(S.l.length, Math.floor(S.t * 26));
      if (n !== S.n) {
        for (let i = Math.max(0, S.n); i < n; i++) {
          const q = S.l[i];
          M.compose(P.set(q.x, q.y + 0.02, q.z), Q.setFromAxisAngle(UP, i * 1.7), R.set(q.r * 1.7, q.r * 1.7, q.r * 1.7));
          S.m.setMatrixAt(i, M);
        }
        S.m.instanceMatrix.needsUpdate = true;
        S.m.count = n;
        S.n = n;
      }
    }
    // the barrel on his back
    for (const n of g.npcs) {
      if (n.type !== 'havet' || !n.x.sud || !n.a) continue;
      let m = S.sudy.get(n);
      if (!m) {
        S.sudy.set(n, (m = new T.Mesh((S.sg ||= sud()), flat())));
        m.frustumCulled = false;
        g.scene.add(m);
        fx('svist', { x: n.pos.x, z: n.pos.z, vol: 0.6 });
        bum(HAVET[n.o.k].zv, n.pos, 1);
      }
      const o = HAVET[n.o.k].o;
      m.position.set(n.pos.x, n.pos.y + o.h + o.r + 0.42 + Math.abs(Math.sin(g.time * 9)) * 0.12 * Math.min(1, n.v), n.pos.z);
      m.rotation.set(Math.sin(g.time * 9) * 0.12, n.yaw, 0);
      if (n.v > 2 && Math.random() < dt * 22) g.parts.add(n.pos.x, n.pos.y + 1.3, n.pos.z, (Math.random() - 0.5) * 1.6, 1.4, (Math.random() - 0.5) * 1.6, { c: [1, 0.93, 0.7], s: 0.13, d: 0.8, g: 6 });
    }
    for (const [n, m] of S.sudy)
      if (!n.x.sud || n.mrt || !g.npcs.includes(n)) {
        m.removeFromParent();
        S.sudy.delete(n);
        g.parts.burst(m.position, 26, [1, 0.93, 0.7], { v: 4, up: 4, s: 0.12 });
        fx('puk', { x: m.position.x, z: m.position.z, vol: 0.6 });
      }
    // a dog who has nothing to do points his nose there
    const e = g.team0.dog;
    if (d && e.mine && e.ctl === 'bot' && !e.in.m && !(e.v > 0.4) && !e.x.ko && !(e.down > 0) && !e.thr && !e.x.nes && !e.x.an) e.yaw += wrap(Math.atan2(d.x - e.pos.x, d.z - e.pos.z) - e.yaw) * Math.min(1, dt * 2.5);
  },
  leave() {
    S.k = null;
    S.d = null;
    S.l = [];
    S.n = -1;
    S.m && S.m.removeFromParent();
    S.m = null;
    for (const m of S.sudy.values()) m.removeFromParent();
    S.sudy.clear();
  },
};
