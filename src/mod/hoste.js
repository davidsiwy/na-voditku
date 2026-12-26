// Who lives on the other two islands: guests on the paths, people in the chairs, tennis on the courts, golf on the green.
import * as T from 'three';
import { AI } from '../npc.js';
import { randomWalker } from '../roster.js';
import { rng, toGeo, lin } from '../lp.js';
import { flat } from '../zbrane/modely.js';
import { fx } from '../audio.js';
const hyp = Math.hypot;
let S;
// two on a court, the ball flies by the clock, so it is the same on every phone
const TAKT = 1.5;
AI.tenista = (n, dt, g) => {
  const o = n.o,
    k = g.time / TAKT + o.c * 0.37,
    i = Math.floor(k),
    muj = (i + o.s) % 2 === 0, // the ball flies to me
    kam = Math.sin(i * 12.9 + o.c) * 3,
    c = Math.cos(o.yaw),
    s = Math.sin(o.yaw),
    x = o.x + c * (muj ? kam : 0),
    z = o.z - s * (muj ? kam : 0);
  if (hyp(x - n.pos.x, z - n.pos.z) > 0.25) n.go(x, z, muj ? 4 : 2, dt, 0.2);
  else {
    n.v = 0;
    n.yaw = o.yaw;
  }
  n.pos.x += Math.sin(n.yaw) * n.v * dt;
  n.pos.z += Math.cos(n.yaw) * n.v * dt;
  if (muj && k - i > 0.86 && n.uder !== i && n.a) {
    n.uder = i;
    n.a.do?.('hod', 0.35);
  }
};
AI.golfista = (n, dt, g) => {
  n.v = 0;
  n.yaw = n.o.yaw;
  if (n.cool < 0 && n.a) {
    n.cool = 5 + Math.random() * 6;
    n.a.do?.('hod', 0.6);
    fx('klik', { x: n.pos.x, z: n.pos.z });
  }
};
AI.party = (n, dt, g) => {
  n.v = 0;
  n.yaw = n.o.yaw + Math.sin(g.time * 1.3 + n.pos.x) * 0.5;
  if (n.a && !n.a.act) n.a.play(['dance', 'clap', 'dance', 'laugh'][Math.floor(Math.random() * 4)]);
};
const kurty = g => {
  const h = g.W.info.spots?.hrac || [],
    l = [];
  // the first three courts are being played on, the rest is free
  for (let i = 0; i + 1 < h.length && l.length < 3; i += 2) l.push([h[i], h[i + 1]]);
  return l;
};
export default {
  id: 'hoste',
  order: 46,
  init(g) {
    S = { m: null };
    const r = rng(4242);
    for (let i = 0; i < 14; i++) g.defs['ho_' + i] = { ...randomWalker(r), id: 'ho_' + i };
    // at Vista everybody is dressed for it
    for (let i = 0; i < 8; i++) {
      const d = randomWalker(r),
        bily = i < 4;
      g.defs['hv_' + i] = { ...d, id: 'hv_' + i, bag: null, hat: bily ? { t: 'cap', c: 0xf6f4ee, c2: 0x1d3f3c } : null, top: bily ? { t: 'polo', c: [0xf6f4ee, 0x1d3f3c][i % 2], shirt: 0xf6f4ee } : { t: d.sex === 'f' ? 'dress' : 'blazer', c: [0x7a1f3a, 0x24304a, 0xc9b48a, 0x2f4f46][i % 4], shirt: 0xf6f4ee }, bot: bily ? { t: 'shorts', c: 0xf6f4ee } : d.sex === 'f' ? { t: 'skirt', c: 0x24304a } : { t: 'pants', c: 0x2a2d36 } };
    }
  },
  enter(g) {
    S.m = null;
    if (g.isl === 'park' || !g.simHost()) return;
    const V = g.isl === 'vista',
      W = g.W,
      r = rng(9),
      I = W.info,
      nodes = W.nodes.filter(n => W.dist(n.x, n.z) > 1.5),
      // born one after another, people of one millisecond would share a number
      F = [];
    for (let i = 0; i < (V ? 12 : 8); i++) {
      const n = nodes[Math.floor(r() * nodes.length)];
      F.push(() => g.spawn('walker', V ? 'hv_' + (4 + (i % 4)) : 'ho_' + i, n.x, n.z, { sp: 0.8 + r() * 0.5 }));
    }
    const seats = I.seats.map((s, i) => [s, i]).filter(([s]) => (V ? s[0] < 30 && s[1] > 0 : true));
    for (let i = 0; i < (V ? 9 : 6) && seats.length; i++) {
      const [s] = seats[Math.floor(((i + 0.5) / (V ? 9 : 6)) * seats.length)];
      F.push(() => (g.spawn('sit', (V ? 'hv_' : 'ho_') + (V ? 4 + (i % 4) : 8 + (i % 6)), s[0], -s[1], { yaw: Math.PI + s[2], beer: 1 }).r = 0));
    }
    if (V) {
      kurty(g).forEach((c, k) => c.forEach((p, s) => F.push(() => g.spawn('tenista', 'hv_' + ((k * 2 + s) % 4), p[0], -p[1], { c: k, s, x: p[0], z: -p[1], yaw: p[2] }))));
      (I.spots.odpal || []).slice(0, 2).forEach((p, i) => F.push(() => g.spawn('golfista', 'hv_' + i, p[0], -p[1], { yaw: p[2] })));
      (I.spots.golf || []).forEach(p => F.push(() => g.spawn('golfista', 'hv_2', p[0], -p[1], { yaw: p[2] })));
    }
    S.F = F;
  },
  leave() {
    S.F = null;
    for (const m of S.m || []) m.removeFromParent();
    S.m = null;
  },
  host(g) {
    if (S.F && S.F.length && !g.ride) S.F.shift()();
  },
  step(g) {
    if (g.isl !== 'vista' || g.ride) return;
    const K = kurty(g);
    S.m ||= K.map(() => {
      const m = new T.Mesh((S.geo ||= toGeo(q => q.ico([0, 0, 0], 0.09, lin(0xd8f03a), [[0, 1]]), 3)), flat());
      m.frustumCulled = false;
      g.scene.add(m);
      return m;
    });
    S.m.forEach((m, c) => {
      const k = g.time / TAKT + c * 0.37,
        i = Math.floor(k),
        t = k - i,
        b = i % 2,
        A = K[c][1 - b],
        B = K[c][b];
      const p = (P, j) => {
        const s = Math.sin(j * 12.9 + c) * 3;
        return [P[0] + Math.cos(P[2]) * s, -P[1] - Math.sin(P[2]) * s];
      };
      const [ax, az] = p(A, i - 1),
        [bx, bz] = p(B, i),
        x = ax + (bx - ax) * t,
        z = az + (bz - az) * t;
      m.visible = hyp(x - g.cam.p.x, z - g.cam.p.z) < 70 && !g.room;
      m.position.set(x, g.W.height(x, z) + 1 + (t < 0.7 ? Math.sin((t / 0.7) * 3.14) * 1.5 - (t / 0.7) * 0.9 : Math.sin(((t - 0.7) / 0.3) * 1.57) * 0.9 - 0.9 + 0.0), z);
    });
  },
};
