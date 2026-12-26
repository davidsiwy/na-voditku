// What the ammunition does to people. Runs on the phone that moves them (the host), others ask by message.
import { damp, dampA, wrap } from '../actors.js';
import { fx } from '../audio.js';
import { TXT } from './data.js';
import { has } from './veci.js';

const hyp = Math.hypot;
// they stay where they are whatever happens, only the line is theirs
const STAND = ['vendor', 'bookie', 'boss', 'statue', 'potvora'];
export const free = n => n.a && !STAND.includes(n.type) && !n.carried && !n.master && !n.hon && !n.latch && !n.ballT && n.type !== 'hare';

// ---------- lines: nothing twice within ten minutes, at most one voice every few seconds ----------
const said = {};
let quiet = 0;
export function line(g, who, key, o = {}) {
  const l = TXT[key];
  if (!l || !who || (!o.force && g.time < quiet)) return;
  const f = who.def && who.def.sex === 'f';
  const free_ = l.map(q => (Array.isArray(q) ? q[f ? 1 : 0] : q)).filter(q => !(g.time - said[q] < 600));
  if (!free_.length) return;
  const t = free_[Math.floor(Math.random() * free_.length)];
  said[t] = g.time;
  quiet = g.time + 3.5;
  setTimeout(() => {
    if (who.say) who.say([t], { force: 1 });
    else g.bubble(who, t, { force: 1, pitch: who.kind === 'dog' ? 0.7 : f ? 1.3 : 0.9 });
  }, o.at ?? 600);
}

// ---------- effects: n.ov takes the legs over for a while ----------
const walk = (g, n, dt) => {
  n.pos.x += Math.sin(n.yaw) * n.v * dt;
  n.pos.z += Math.cos(n.yaw) * n.v * dt;
  g.W.collide(n.pos, n.r || 0.27);
};
const away = (n, q, dt, sp) => {
  n.yaw = dampA(n.yaw, Math.atan2(n.pos.x - q.x, n.pos.z - q.z) + Math.sin(n.i) * 0.5, 5, dt);
  n.v = damp(n.v, sp, 5, dt);
};
const EF = {
  // trousers on fire: he runs in eights and thinks about it
  ohen(g, n, q, dt) {
    n.yaw += Math.sin(q.t * 3.1 + n.i) * dt * 4.2;
    n.v = damp(n.v, 6.4, 6, dt);
    n.x.ho = 1;
    walk(g, n, dt);
    const z = g.zoneAt(n.pos.x, n.pos.z);
    if (z === 'mokro') q.t = q.s;
  },
  // a bag on the head: small steps, hands forward, sooner or later a tree
  hlava(g, n, q, dt) {
    n.x.sc = q.fl || 1;
    n.yaw += Math.sin(q.t * 1.7 + n.i * 2) * dt * 1.8;
    n.v = damp(n.v, 1.5, 4, dt);
    const x = n.pos.x,
      z = n.pos.z;
    walk(g, n, dt);
    const moved = hyp(n.pos.x - x, n.pos.z - z);
    if (q.t > 0.8 && moved < n.v * dt * 0.35 && !q.bang) {
      q.bang = 1;
      n.fall(1.2, -Math.sin(n.yaw) * 2, -Math.cos(n.yaw) * 2);
      g.send({ k: 'x', t: 'fall', i: n.i, vx: 0, vz: 0 });
    }
  },
  // politely, but quickly
  smrad(g, n, q, dt) {
    away(n, q, dt, q.t < 0.7 ? 0.2 : 3.1);
    walk(g, n, dt);
  },
  // peas: the legs run, the man does not move
  hrach(g, n, q, dt) {
    n.v = damp(n.v, 7.5, 8, dt);
    n.yaw += Math.sin(q.t * 9) * dt * 3;
    if (q.t > q.s - dt * 1.5) {
      n.v = 0;
      n.fall(1.6, Math.sin(n.yaw) * 2.6, Math.cos(n.yaw) * 2.6);
      g.send({ k: 'x', t: 'fall', i: n.i, vx: Math.sin(n.yaw) * 2.6, vz: Math.cos(n.yaw) * 2.6 });
    }
  },
  // dough: he pulls, then walks on without shoes
  testo(g, n, q, dt) {
    if (q.t < q.s * 0.45) {
      n.v = damp(n.v, 0.25, 9, dt);
      n.yaw += Math.sin(q.t * 11) * dt * 1.4;
      return;
    }
    if (!q.sh) {
      q.sh = 1;
      g.mun.shoes(n.pos.x, n.pos.z, n.yaw);
      line(g, n, 'testo');
    }
    away(n, q, dt, 2.2);
    walk(g, n, dt);
  },
  // everybody wants to see it: q.id = the thing they follow
  za(g, n, q, dt) {
    const k = g.mun.K.find(o => o.id === q.id);
    if (!k) return void (q.t = q.s);
    const dx = k.pos.x - n.pos.x,
      dz = k.pos.z - n.pos.z,
      d = hyp(dx, dz),
      stop = 1.1 + (n.i % 4) * 0.35,
      far = hyp(n.home.x - n.pos.x, n.home.z - n.pos.z) > 38;
    if (far) q.t = q.s;
    n.yaw = dampA(n.yaw, Math.atan2(dx, dz), 6, dt);
    n.v = damp(n.v, d > stop ? (has(k.fl, 'g') ? 4.6 : 2.3) : 0, 5, dt);
    walk(g, n, dt);
    if (d <= stop + 0.1 && !q.said) {
      q.said = 1;
      line(g, n, has(k.fl, 'g') ? 'zlato' : has(k.fl, 'v') ? 'vuni' : 'zivy');
    }
  },
};
const LAST = { ohen: 4.6, hlava: 4.5, smrad: 8, hrach: 1.7, testo: 5, za: 14 };
const WALKERS = ['walker', 'runner', 'kuryr', 'cop'];

export function effect(g, n, k, o = {}) {
  if (!n || n.kind) return;
  if (!g.simHost()) return g.send({ k: 'munice:ef', i: n.i, e: k, o });
  if (!free(n) || (n.ov && !n.mun)) return;
  const was = n.mun && n.mun.k;
  if (was === 'ohen' || (was === k && k !== 'za')) return;
  n.x.sc = n.x.ho = 0;
  const q = (n.mun = { k, t: 0, s: LAST[k], x: n.pos.x, z: n.pos.z, ...o });
  if (k === 'hlava') n.x.sc = o.fl || 1; // it is on his head before he hits the ground
  n.ov = (n_, dt) => {
    if (n.down > 0) return false; // the fall comes first
    q.t += dt;
    if (n.a) n.a.face.bulge = 1;
    if (q.t < q.s) EF[q.k](g, n, q, dt);
    if (q.t >= q.s) {
      n.ov = n.mun = null;
      if (q.k === 'ohen') line(g, n, 'uhasen');
      if (q.k === 'hlava') line(g, n, 'hlava');
      delete n.x.sc;
      delete n.x.ho;
      if (!WALKERS.includes(n.type)) n.bk = 1;
    }
    return true;
  };
}
// a cloud arrived: everybody around politely remembers something
export function stink(g, x, z, r) {
  let first = 1;
  for (const n of g.npcs) {
    if (!n.a || n.quad || hyp(n.pos.x - x, n.pos.z - z) > r) continue;
    if (free(n)) effect(g, n, 'smrad', { x, z });
    if (first) line(g, n, n.type === 'joga' ? 'smradJoga' : n.type === 'vendor' ? 'smradKram' : n.type === 'work' ? 'smradPrace' : n.type === 'cop' ? 'smradPolicie' : 'smrad');
    first = 0;
  }
}
// who else is close enough to be hit next, straight ahead first (rubber ball, soft aim)
export function nearestTo(g, x, z, yaw, cone, r, skip) {
  let b = null,
    best = 1e9;
  for (const l of [g.npcs, g.ents])
    for (const n of l) {
      if (!n.a || skip(n)) continue;
      const dx = n.pos.x - x,
        dz = n.pos.z - z,
        d = hyp(dx, dz);
      if (d > r || d < 0.4) continue;
      const w = Math.abs(wrap(Math.atan2(dx, dz) - yaw));
      if (w > cone) continue;
      const s = (w / cone) * 0.6 + (d / r) * 0.4 + (n.quad && n.type === 'dog' ? 0.4 : 0); // people before pets
      if (s < best) {
        best = s;
        b = n;
      }
    }
  return b;
}
// smoke and bags on heads, on every phone
export function dress(g, dt, bagMesh) {
  for (const n of g.npcs) {
    const a = n.a,
      s = n.x.sc;
    if (a && s) {
      const fl = typeof s === 'string' ? s : '';
      if (!n.scM || n.scF !== fl) {
        n.scM && n.scM.removeFromParent();
        n.scF = fl;
        n.scM = bagMesh(fl);
        g.scene.add(n.scM);
      }
      a.headTop(n.scM.position);
      n.scM.position.y += 0.02;
      n.scM.rotation.set(Math.PI, n.yaw, 0);
      n.scM.scale.setScalar(1.75);
      n.scM.visible = a.mesh.visible;
    } else if (n.scM) {
      n.scM.removeFromParent();
      n.scM = null;
    }
    if (a && n.x.ho) burn(g, a, n, dt);
  }
  for (const e of g.ents) if (e.x.ho) burn(g, e.a, e, dt);
}
function burn(g, a, n, dt) {
  n.hoT = (n.hoT || 0) - dt;
  if (n.hoT > 0) return;
  n.hoT = 0.06;
  const p = n.pos,
    y = p.y + (n.quad || n.kind === 'dog' ? 0.45 : 0.85),
    x = p.x - Math.sin(n.yaw) * 0.18,
    z = p.z - Math.cos(n.yaw) * 0.18;
  g.parts.add(x, y, z, 0, 1.3, 0, { c: [1, 0.45, 0.08], glow: 1.6, s: 0.085, g: -2, d: 0.4 });
  g.parts.add(x, y + 0.2, z, 0, 0.9, 0, { c: [0.2, 0.2, 0.2], s: 0.05, grow: 0.16, g: -1, d: 1 });
  if ((n.hoS = (n.hoS || 0) + 1) % 14 === 0) fx('skyt', { x: p.x, z: p.z, vol: 0.2 });
}
