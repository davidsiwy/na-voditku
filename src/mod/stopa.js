// SIGNS, NOT DIRECTIONS. The creator: "you must not lead him to the next boss, he has to come to it himself, as in How to Fish".
// The very first thief runs away with the barrel in front of your eyes and spills it, so everybody learns what spilled foam means.
// The others are found by whoever looks around: splashes near the lair, more of them the closer you are, a growl from the bushes, a dog
// who suddenly stares somewhere. On the map a thief appears only after he has been seen (md('hony').vid).
import * as T from 'three';
import { V3, wrap } from '../actors.js';
import { toGeo, lin } from '../lp.js';
import { flat } from '../zbrane/modely.js';
import { BASE } from '../game.js';
import { TED } from '../ostrovy.js';
import { rng } from '../lp.js';
import { HAVET } from './hony.js';
import { bum } from '../hony/zvuk.js';
import { fx, every } from '../audio.js';
const hyp = Math.hypot,
  MAX = 320,
  M = new T.Matrix4(),
  Q = new T.Quaternion(),
  UP = new T.Vector3(0, 1, 0),
  P = new T.Vector3(),
  R = new T.Vector3();
let S;
const skvrna = (g, x, z, i) => S.l.push({ x, z, r: 0.15 + ((i * 7) % 5) * 0.05, y: g.W.height(x, z) });
function skvrny(g) {
  const D = g.md('hony').bos || {},
    r = rng(5);
  S.l = [];
  for (const d of g.biomy.B.D) {
    if (D[d.Z.b]) continue;
    // three of the ways he comes home by, broken off after some forty metres
    const a0 = r() * 6.28;
    for (let k = 0; k < 3; k++) {
      const a = a0 + k * 2.1 + r() * 0.7;
      for (let s = 7, i = 0; s < 42 && S.l.length < MAX; s += 1.6 + s * 0.09 + r() * 1.5, i++) {
        const w = a + Math.sin(s * 0.16 + k) * 0.22,
          x = d.x + Math.sin(w) * s,
          z = d.z + Math.cos(w) * s;
        if (g.W.dist(x, z) > 0.6) skvrna(g, x, z, i);
      }
    }
  }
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
    S = { l: [], k: null, m: null, d: null, sudy: new Map(), g };
    g.stopa = { cil: () => S.d, S };
  },
  step(g, dt) {
    if (!g.ui.game || g.ride || g.room || !g.isle || !g.biomy.B.D) return;
    const H = g.md('hony');
    if (!S.start) {
      S.start = 1;
      if (TED.id === 'park' && !H.zab && !Object.keys(H.bos || {}).length) kradez(g);
    }
    // splashes around those who still have something
    const k = TED.id + Object.keys(H.bos || {}).length;
    if (k !== S.k) {
      S.k = k;
      skvrny(g);
      S.m ||= new T.InstancedMesh(kapka(), flat(), MAX);
      S.m.frustumCulled = false;
      S.m.castShadow = false;
      S.l.forEach((q, i) => S.m.setMatrixAt(i, M.compose(P.set(q.x, q.y + 0.02, q.z), Q.setFromAxisAngle(UP, i * 1.7), R.setScalar(q.r * 1.7))));
      S.m.count = S.l.length;
      S.m.instanceMatrix.needsUpdate = true;
      (g.isle || g.scene).add(S.m);
    }
    // whoever has been seen is known
    const me = g.me.pos,
      c = g.gfx.cam;
    if (every('stvid', 0.4))
      for (const n of g.npcs) {
        if (n.type !== 'havet' || !HAVET[n.o.k].boss || !n.a || (H.vid && H.vid[n.o.k])) continue;
        const D = hyp(n.pos.x - me.x, n.pos.z - me.z),
          f = c.getWorldDirection(P);
        if (D < 14 || (D < 42 && ((n.pos.x - me.x) * f.x + (n.pos.z - me.z) * f.z) / D > 0.8 && g.zb.volno(me.x, me.z, n.pos.x, n.pos.z))) ((H.vid ||= {})[n.o.k] = 1), g.save();
      }
    // a big one close by: the camera steps back, even more when he has you in his paws
    if (every('stodst', 0.2)) {
      let o = 0;
      for (const n of g.npcs) {
        if (n.type !== 'havet' || n.klid || !n.a || !HAVET[n.o.k].boss) continue;
        const D = hyp(n.pos.x - me.x, n.pos.z - me.z);
        if (D < 14) o = Math.max(o, D < 3 ? 4.2 : D < 7 ? 3 : 1.6);
      }
      g.odst = o;
    }
    // something growls in the bushes and the dog knows about it
    let d = null,
      bd = 52;
    for (const q of g.biomy.B.D) {
      const D = hyp(q.x - me.x, q.z - me.z);
      if (D < bd && !(H.bos || {})[q.Z.b]) ((bd = D), (d = q));
    }
    S.d = d;
    if (d && bd > 16 && every('stbruc', 11)) bum(HAVET[d.Z.b].zv, V3(me.x + ((d.x - me.x) / bd) * 14, g.me.pos.y, me.z + ((d.z - me.z) / bd) * 14), 0.55);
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
      if (n.v > 2 && S.l.length < MAX && hyp(n.pos.x - (S.px || 0), n.pos.z - (S.pz || 0)) > 2) {
        S.px = n.pos.x;
        S.pz = n.pos.z;
        skvrna(g, n.pos.x, n.pos.z, S.l.length);
        const q = S.l[S.l.length - 1];
        S.m.setMatrixAt(S.l.length - 1, M.compose(P.set(q.x, q.y + 0.02, q.z), Q.setFromAxisAngle(UP, S.l.length), R.setScalar(q.r * 1.7)));
        S.m.count = S.l.length;
        S.m.instanceMatrix.needsUpdate = true;
      }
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
    S.g && (S.g.odst = 0);
    S.l = [];
    S.m && S.m.removeFromParent();
    S.m = null;
    for (const m of S.sudy.values()) m.removeFromParent();
    S.sudy.clear();
  },
};
