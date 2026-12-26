// The King's log: six people too polite to leave his performance. Every tree we take sets one of them free,
// after the sixth he is alone and calls. When the module alfy brings its own show for him (n.show), this one sleeps.
import * as T from 'three';
import { Npc } from '../npc.js';
import { fx } from '../audio.js';
import { toGeo, lin } from '../lp.js';
import { CALLS } from './data.js';
import { count, landOf } from './stromy.js';
import { mat } from './veci.js';
import { line } from './lide.js';

const hyp = Math.hypot;
const face = (seed, sex, skin, wide, hair, top, bot) => ({ id: 'npc', name: 'host', sex, seed, skin, wide, nose: 1.1, hair, top: { t: 'tee', c: top }, bot: { t: bot, c: 0x3f4a5a }, shoes: 0x2a2526 });
const LOOK = [
  face(21, 'f', 0xe8b795, 1, { t: 'bun', c: 0x8d8a86 }, 0x4f8a8b, 'skirt'),
  face(22, 'm', 0xd99a78, 1.2, { t: 'side', c: 0x6b5138 }, 0xc9a13b, 'pants'),
  face(23, 'm', 0xe6b08c, 0.9, { t: 'swept', c: 0x2f2620 }, 0x7a8f4a, 'shorts'),
  face(24, 'f', 0xf0c6a8, 0.9, { t: 'bun', c: 0x5c2f1e }, 0xd8693f, 'pants'),
  face(25, 'm', 0xe0a57e, 1.05, { t: 'side', c: 0xb8b2a8 }, 0x55608a, 'pants'),
  face(26, 'f', 0xeec4a6, 1.1, { t: 'bun', c: 0xc29a55 }, 0xb04a5a, 'skirt'),
];
let L = null, // { n the King, at centre, seats, m mesh, g guests }
  t0 = 0;

const king = g => g.npcs.find(n => n.type === 'boss' && n.b && n.b.id === 'krepelka');
// whoever left does not come back, even when a tree does
const taken = g => {
  const m = g.md('munice'),
    c = count(g, landOf('krepelka'));
  if (c > (m.hk || 0) && !done(g)) {
    m.hk = c;
    g.save();
  }
  return m.hk || 0;
};
const done = g => (g.team0.tags || []).includes('krepelka');
// the pair may play with him only when nobody else is left to listen
export const calls = (g, n) => n.b.id !== 'krepelka' || taken(g) >= CALLS;

// the flattest free place in front of him, the log bends with the ground
function place(g, n) {
  let best = null,
    bs = 1e9;
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * 6.283;
    let s = 0;
    const seats = [];
    for (let k = 0; k < 6; k++) {
      const b = a + (k - 2.5) * 0.2,
        x = n.home.x + Math.sin(b) * 3.7,
        z = n.home.z + Math.cos(b) * 3.7;
      s += Math.abs(g.W.height(x, z) - n.home.y) + (g.W.dist(x, z) < 1 || g.W.near(x, z, 0.8, []).length ? 5 : 0);
      seats.push({ x, z, yaw: b + Math.PI });
    }
    if (s < bs) {
      bs = s;
      best = seats;
    }
  }
  return best;
}
function build(g) {
  const n = king(g);
  if (!n || n.show) return;
  const seats = place(g, n),
    c = n.home,
    P = [];
  for (let i = -1; i <= 6; i++) {
    const p = seats[Math.max(0, Math.min(5, i))],
      a = p.yaw + Math.PI + (i < 0 ? -0.13 : i > 5 ? 0.13 : 0),
      x = c.x + Math.sin(a) * 3.88, // they sit on its front edge
      z = c.z + Math.cos(a) * 3.88;
    P.push([x - c.x, g.W.height(x, z) - c.y + 0.2, z - c.z]);
  }
  const bark = [lin(0x6b4a30), lin(0x5c3f29), lin(0x77553a)],
    m = new T.Mesh(
      toGeo(
        q => {
          q.tube(P, P.map((_, i) => 0.25 - i * 0.006), (i, k) => bark[(i + k * 2) % 3], [[0, 1]], { n: 7, ref: [0, 1, 0] });
          for (const e of [P[0], P[P.length - 1]]) q.ico(e, [0.21, 0.21, 0.21], lin(0xd9b47c));
        },
        31,
        0.05,
      ),
      mat(),
    );
  m.position.copy(c);
  m.layers.enable(2);
  g.scene.add(m);
  const left = done(g) ? 0 : 6 - taken(g);
  L = { n, seats, m, g: [] };
  seats.forEach((s, k) => {
    if (k >= left) return;
    const q = new Npc(g, 'sit', LOOK[k], s.x, s.z, { yaw: s.yaw });
    Object.assign(q, { i: 990101 + k, yaw: s.yaw, r: 0, k });
    g.npcs.push(q);
    L.g.push(q);
  });
}
// back to the seat after a fall or a fire
const back = (n, dt) => {
  if (n.down > 0) return false;
  if (n.go(n.home.x, n.home.z, 1.6, dt, 0.25)) {
    n.pos.copy(n.home);
    n.yaw = n.o.yaw;
    n.v = n.bk = 0;
    n.ov = null;
  } else walk(n, dt);
  return true;
};
const walk = (n, dt) => {
  n.pos.x += Math.sin(n.yaw) * n.v * dt;
  n.pos.z += Math.cos(n.yaw) * n.v * dt;
};
function away(n, dt, g) {
  if (n.down > 0) return false;
  const c = L.n.home;
  n.go(n.pos.x + (n.pos.x - c.x) * 3 + n.k - 2, n.pos.z + (n.pos.z - c.z) * 3, 5.4, dt, 0.5);
  walk(n, dt);
  g.W.collide(n.pos, 0.3);
  return true;
}
export function step(g) {
  if ((g.isl || 'park') !== 'park') return;
  if (!L) {
    if (landOf('krepelka')) build(g);
    return;
  }
  if (L.n.show) return clear(g);
  if (g.time < t0) return;
  t0 = g.time + 0.25;
  const left = done(g) ? 0 : 6 - taken(g);
  for (let i = L.g.length - 1; i >= 0; i--) {
    const n = L.g[i];
    if (n.k < left && !n.go0) {
      if (g.simHost() && n.down <= 0 && !n.mun && !n.ov && hyp(n.pos.x - n.home.x, n.pos.z - n.home.z) > 0.1) {
        n.bk = 1;
        n.ov = back;
      }
      if (n.a) n.a.face.brow = 0.7;
    } else if (!n.go0) {
      n.go0 = g.time;
      n.bk = 1;
      n.r = 0.3;
      n.mun = null;
      n.ov = away;
      if (n.a) fx('svist', { x: n.pos.x, z: n.pos.z, vol: 0.6 });
      line(g, n, 'hostJde', { force: 1, at: 700 });
    } else if (g.time - n.go0 > 13) {
      n.kill();
      L.g.splice(i, 1);
      g.npcs.splice(g.npcs.indexOf(n), 1);
    }
  }
  // the log is empty. He looks at it and says it once
  if (!L.g.length && !done(g) && !g.busy() && g.me.dist(L.n) < 24) line(g, L.n, 'kralVola');
}
function clear(g) {
  for (const n of L.g) {
    n.kill();
    g.npcs.splice(g.npcs.indexOf(n), 1);
  }
  L.g.length = 0;
  L.m.visible = false;
}
