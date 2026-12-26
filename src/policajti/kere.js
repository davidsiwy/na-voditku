// Ordinary bushes by the paths. One can sit in them, and two can walk away with one.
// A body inside is e.x.kr = number of the bush + 1, so every phone knows it.
import * as T from 'three';
import { rng } from '../lp.js';
import { clamp, damp } from '../actors.js';
import { every } from '../audio.js';
import { bushGeo, material, eyes } from './vzhled.js';
import { zvuk } from './zvuky.js';
const hyp = Math.hypot,
  MAX = 40,
  M = new T.Matrix4(),
  Q = new T.Quaternion(),
  Eu = new T.Euler(),
  A = new T.Vector3(),
  B = new T.Vector3();

export function plant(g) {
  const W = g.W,
    r = rng(771),
    L = [],
    P = W.nodes;
  for (let i = 0; i < 900 && L.length < 110; i++) {
    const n = P[Math.floor(r() * P.length)],
      a = r() * 6.283,
      d = 3 + r() * 7,
      x = n.x + Math.sin(a) * d,
      z = n.z + Math.cos(a) * d;
    if (W.dist(x, z) < 1.6 || W.surface(x, z) === 'asfalt' || W.near(x, z, 1.1, []).length) continue;
    if (L.some(b => hyp(b.x - x, b.z - z) < 11)) continue;
    L.push(newBush(x, z, r() * 6.28, 0.92 + r() * 0.2));
  }
  g.bushes = L;
  const m = (g.pol.bm = new T.InstancedMesh(bushGeo(), material(), MAX));
  m.layers.enable(2);
  m.frustumCulled = false;
  m.count = 0;
  g.scene.add(m);
}
export const newBush = (x, z, yaw = 0, s = 1) => ({ x, z, yaw, s, y: 0, sh: 0, up: 0, tx: x, tz: z, x0: x, z0: z });
export const near = (g, p, r) => {
  let b = -1,
    d = r;
  g.bushes.forEach((q, i) => {
    const k = hyp(q.x - p.x, q.z - p.z);
    if (k < d) {
      d = k;
      b = i;
    }
  });
  return b;
};
export const inside = (g, i) => g.ents.filter(e => e.x.kr === i + 1);

export function enter(g, e, i) {
  if (e.x.kr || e.down > 0 || e.thr || e.air > 0.3) return;
  e.x.kr = i + 1;
  e.krT = 0;
  shake(g, i, 1);
}
export function leave(g, e, dx = 0, dz = 0) {
  const i = e.x.kr - 1,
    b = g.bushes[i];
  if (!b) return;
  delete e.x.kr;
  delete e.x.kx;
  delete e.x.kz;
  const l = hyp(dx, dz) || 1;
  e.pos.x = b.x + (dx / l) * 1.05;
  e.pos.z = b.z + (dz / l) * 1.05;
  e.krOut = 0.8;
  shake(g, i, 1);
}
export function shake(g, i, k) {
  const b = g.bushes[i];
  if (!b) return;
  b.sh = Math.max(b.sh, k);
  zvuk('susti', { x: b.x, z: b.z, vol: 0.5 * k });
  for (let j = 0; j < 5; j++)
    g.parts.add(b.x + (Math.random() - 0.5), g.W.height(b.x, b.z) + 0.6 + Math.random() * 0.6, b.z + (Math.random() - 0.5), (Math.random() - 0.5) * 1.6, 1.2, (Math.random() - 0.5) * 1.6, { c: [0.3, 0.55, 0.18], s: 0.03, g: 2.5, d: 1.1 });
}

// every frame on every phone, after the bodies moved
export function step(g, dt) {
  const P = g.pol,
    W = g.W;
  for (const e of g.ents) {
    e.krOut = Math.max(0, (e.krOut || 0) - dt);
    if (!e.x.kr) {
      if (e.krEy) e.krEy.visible = false;
      if (e.mine && e.ctl === 'bot') botJoin(g, e, dt);
      continue;
    }
    const i = e.x.kr - 1,
      b = g.bushes[i];
    if (!b) {
      e.mine && delete e.x.kr;
      continue;
    }
    if (e.mine) sit(g, e, b, i, dt);
    if (!e.x.kr) continue;
    // what one sees: leaves, two eyes, and the beer
    e.pos.set(b.x, W.height(b.x, b.z), b.z);
    e.a.mesh.visible = false;
    if (!e.krEy) g.scene.add((e.krEy = eyes()));
    const ey = e.krEy;
    ey.visible = (g.time + (e.kind === 'dog' ? 1.3 : 0)) % 3.7 > 0.13;
    const h = e.kind === 'dog' ? 0.52 : 1.02,
      yaw = g.cam.yaw + Math.PI + clamp(Math.sin(g.time * 0.7 + (e.kind === 'dog' ? 2 : 0)) * 0.5, -0.4, 0.4),
      k = 0.86 * Math.sqrt(1 - (h / 1.6) ** 2) + 0.05;
    ey.position.set(b.x + Math.sin(yaw) * k, e.pos.y + b.y + h, b.z + Math.cos(yaw) * k);
    ey.rotation.set(0, yaw, 0);
    ey.scale.setScalar(1.25);
  }
  // the bush itself
  const c = g.cam.p,
    m = P.bm;
  let n = 0;
  g.bushes.forEach((b, i) => {
    b.sh = Math.max(0, b.sh - dt * 1.5);
    const dx = b.tx - b.x,
      dz = b.tz - b.z,
      d = hyp(dx, dz);
    if (d > 0.01) {
      const s = d > 4 ? 1 : Math.min(1, dt * 9);
      b.x += dx * s;
      b.z += dz * s;
      b.mv = 0.25;
    }
    b.mv = Math.max(0, (b.mv || 0) - dt);
    b.y = damp(b.y, b.mv > 0 ? 0.2 + Math.abs(Math.sin(g.time * 9)) * 0.05 : 0, 12, dt);
    if (n >= MAX || hyp(b.x - c.x, b.z - c.z) > 78) return;
    const w = Math.sin(g.time * 26) * 0.12 * b.sh + (b.mv > 0 ? Math.sin(g.time * 9) * 0.06 : 0);
    M.compose(A.set(b.x, W.height(b.x, b.z) + b.y - 0.03, b.z), Q.setFromEuler(Eu.set(w, b.yaw, w * 0.7)), B.set(b.s, b.s * (1 - 0.1 * b.sh * Math.abs(Math.sin(g.time * 20))), b.s));
    m.setMatrixAt(n++, M);
  });
  m.count = n;
  m.instanceMatrix.needsUpdate = true;
}

function sit(g, e, b, i, dt) {
  e.krT += dt;
  e.vx = e.vz = e.v = e.sp = 0;
  if (e.down > 0) return leave(g, e, Math.sin(e.yaw), Math.cos(e.yaw));
  const mate = e.kind === 'owner' ? e.team.dog : e.team.owner,
    both = mate.x.kr === e.x.kr;
  let mx = e.kin ? e.kin.x * e.kin.m : 0,
    mz = e.kin ? e.kin.z * e.kin.m : 0;
  if (e.ctl === 'bot') {
    // the robot does what his friend does, a moment later
    const k = 1 - Math.exp(-3 * dt);
    e.bx = (e.bx || 0) + ((mate.x.kx || 0) - (e.bx || 0)) * k;
    e.bz = (e.bz || 0) + ((mate.x.kz || 0) - (e.bz || 0)) * k;
    mx = e.bx;
    mz = e.bz;
    if (!both) return leave(g, e, mate.pos.x - b.x, mate.pos.z - b.z);
  }
  e.x.kx = Math.round(mx * 10) / 10;
  e.x.kz = Math.round(mz * 10) / 10;
  const m = hyp(mx, mz),
    o = both ? hyp(mate.x.kx || 0, mate.x.kz || 0) : 0,
    same = both && m > 0.3 && o > 0.3 ? (mx * mate.x.kx + mz * mate.x.kz) / (m * o) : 0;
  if (same > 0.4) {
    e.krP = 0;
    // one phone moves it: the owner's
    if (e.kind === 'owner') {
      const s = 1.5 * dt;
      A.set(b.tx + ((mx / m + mate.x.kx / o) / 2) * s, 0, b.tz + ((mz / m + mate.x.kz / o) / 2) * s);
      g.W.collide(A, 0.5);
      b.tx = A.x;
      b.tz = A.z;
      if (g.time > (b.snd || 0)) {
        b.snd = g.time + 0.2;
        g.send({ k: 'policajti:ker', i, x: +b.tx.toFixed(2), z: +b.tz.toFixed(2) });
      }
      if (every('krs', 0.45)) zvuk('susti', { x: b.x, z: b.z, vol: 0.18 });
    }
  } else if (m > 0.5 && e.ctl !== 'bot' && e.krT > 0.5) {
    // pushing against each other, or alone: the bush leans, then he is out
    b.sh = Math.max(b.sh, 0.25);
    e.krP = (e.krP || 0) + dt;
    if (e.krP > (both ? 0.9 : 0.25)) {
      e.krP = 0;
      leave(g, e, mx, mz);
    }
  } else e.krP = 0;
}
function botJoin(g, e, dt) {
  const m = e.kind === 'owner' ? e.team.dog : e.team.owner,
    i = (m.x.kr || 0) - 1;
  if (i < 0 || m.krT < 0.2) return void (e.bjT = 0);
  const b = g.bushes[i];
  if (b && hyp(b.x - e.pos.x, b.z - e.pos.z) < 2.2 && (e.bjT = (e.bjT || 0) + dt) > 0.4) enter(g, e, i);
}
