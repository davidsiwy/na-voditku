// How the ammunition flies, rolls, bounces, walks and what it leaves behind.
// The phone of the shooter decides about hits, the others only watch the same physics.
import * as T from 'three';
import { fx, sample } from '../audio.js';
import { geo, mat, lumpMesh, bagMesh, cloudMat, has, isBall, radius, inst } from './veci.js';
import { GOLD_PRICE } from './data.js';
import { effect, stink, nearestTo, line, free } from './lide.js';

const hyp = Math.hypot,
  GR = 10,
  tmp = [];
const BROWN = [0.22, 0.13, 0.06],
  PEE = [0.72, 0.6, 0.1],
  DOUGH = [0.93, 0.87, 0.7];
let N = 1;

export const refOf = n => (n.kind ? { t: n.team.id, k: n.kind } : { n: n.i });
export const byRef = (g, r) => {
  if (!r) return null;
  if (r.n !== undefined) return g.npcBy(r.n);
  const t = g.teams.find(q => q.id === r.t);
  return t ? t[r.k] : null;
};
const newId = g => ((g.net && g.net.id) || 's').slice(-5) + (N++).toString(36);
// gentle breeze that turns slowly, the same on all phones of a party
export function wind(g) {
  const s = Date.now() / 1000,
    a = s / 97,
    k = (0.55 + 0.45 * Math.sin(s / 41)) * (g.vitrK || 1);
  return { x: Math.sin(a) * k, z: Math.cos(a) * k };
}

// ==================== one piece ====================
// o: { x,y,z, vx,vy,vz, by, bag, id, far } st: 'let' in the air or rolling, 'lezi' lies, 'jde' walks
export function shot(g, fl, o, net) {
  const M = g.mun,
    m = o.pea ? new T.Mesh(geo.crumb(), mat()) : o.bag ? bagMesh(fl) : lumpMesh(fl);
  if (o.pea) {
    m.scale.setScalar(0.045);
    m.frustumCulled = false;
    m.layers.enable(2);
  }
  g.scene.add(m);
  const k = { id: o.id || newId(g), fl, m, pos: m.position, vx: o.vx || 0, vy: o.vy || 0, vz: o.vz || 0, by: o.by || null, bag: o.bag ? 1 : 0, pea: o.pea ? 1 : 0, r: o.pea ? 0.05 : o.bag ? 0.13 * (has(fl, 'x') ? 2.4 : 1) : radius(fl), t: 0, st: 'let', mine: !net, hit: new Map(), bn: 0, tid: o.tid, soft: o.soft ? 1 : 0 };
  k.pos.set(o.x, o.y, o.z);
  k.sc = o.pea ? 0.045 : o.bag ? 1.25 * (has(fl, 'x') ? 2.4 : 1) : 1.6 * (has(fl, 'x') ? 2.4 : 1);
  m.scale.setScalar(k.sc);
  M.K.push(k);
  if (!net) g.send({ k: 'munice:let', f: fl, id: k.id, p: [o.x, o.y, o.z, k.vx, k.vy, k.vz].map(v => Math.round(v * 100) / 100), b: k.bag, a: k.pea, by: k.by && refOf(k.by), td: o.tid, s: k.soft });
  return k;
}
export function drop(g, k) {
  const M = g.mun;
  k.m.removeFromParent();
  k.dead = 1;
  let i = M.K.indexOf(k);
  if (i >= 0) M.K.splice(i, 1);
  i = g.poops.indexOf(k);
  if (i >= 0) g.poops.splice(i, 1);
}
function rest(g, k) {
  k.st = has(k.fl, 'a') && !isBall(k.fl) ? 'jde' : 'lezi';
  k.vx = k.vy = k.vz = 0;
  k.lt = 0;
  k.pos.y = g.W.height(k.pos.x, k.pos.z) + (isBall(k.fl) && !k.bag ? k.r * 0.95 : 0);
  if (!g.poops.includes(k)) g.poops.push(k);
  if (g.poops.length > 24) drop(g, g.poops[0]);
}
// everybody sees it land at the same place
export function land(g, k, net) {
  if (k.dead || k.landed) return;
  k.landed = 1;
  if (!net && k.mine) g.send({ k: 'munice:zem', id: k.id, p: [k.pos.x, k.pos.y, k.pos.z].map(v => Math.round(v * 100) / 100) });
  const { x, z } = k.pos,
    h = q => has(k.fl, q),
    big = h('x') ? 1.7 : 1,
    id = k.id;
  if (k.pea) {
    if (!(k.bn % 3)) g.parts.burst(k.pos, 2, [0.5, 0.7, 0.2], { s: 0.02 });
    return drop(g, k);
  }
  fx('plesk', { x, z, vol: 0.8 });
  g.parts.burst(k.pos, 8, h('g') ? [1, 0.75, 0.15] : [0.3, 0.18, 0.08], { v: 2.2, up: 2.6, s: 0.045 });
  if (h('x')) {
    fx('bum', { x, z });
    g.parts.dust(x, z, 14, [0.5, 0.42, 0.3], 2.4);
    if (hyp(x - g.me.pos.x, z - g.me.pos.z) < 16) g.shake(0.35);
  }
  if (h('f') && h('s')) {
    boom(g, x, z, 4.4 * big, k.mine ? k.by : 0);
    return drop(g, k);
  }
  if (h('l')) {
    zone(g, h('h') ? 'testo' : 'mokro', x, z, 1.7 * big, h('h') ? 22 : 16, id + 'l');
    return drop(g, k);
  }
  if (h('f')) zone(g, 'ohen', x, z, 0.85 * big, 7, id + 'f');
  if (h('m')) zone(g, 'hrach', x, z, 1.9 * big, 18, id + 'm');
  if (h('s')) zone(g, 'gas', x, z, (k.soft ? 2.8 : 4) * big, k.soft ? 14 : 9, id + 's');
  if (h('m') && !h('a')) return drop(g, k);
  if (!k.soft && !isBall(k.fl) && !h('a') && !h('g') && !h('x') && !h('v')) {
    g.decals.add(x, z, 0.5, BROWN, 0.85, 50);
    return drop(g, k);
  }
  if (k.bag) {
    // the bag tore open, the thing inside does not mind
    k.m.removeFromParent();
    k.bag = 0;
    k.r = radius(k.fl);
    const m = lumpMesh(k.fl);
    m.position.copy(k.pos);
    m.scale.setScalar((k.sc = 1.6 * (h('x') ? 2.4 : 1)));
    g.scene.add(m);
    k.m = m;
    k.pos = m.position;
  }
  rest(g, k);
  if (h('a') && h('m') && k.mine && !k.kid)
    for (let i = 1; i < 4; i++) {
      const q = shot(g, k.fl.replace('m', ''), { x: x - i * 0.35, y: k.pos.y + 0.3, z, vy: 1.5, by: k.by });
      q.kid = k.kid = 1;
      q.soft = 1;
    }
}
export function boom(g, x, z, r, by) {
  const y = g.W.height(x, z);
  fx('bum', { x, z, vol: 1 });
  fx('prask', { x, z, vol: 1 });
  fx('bowling', { x, z, at: 0.12, vol: 0.6 });
  g.parts.burst({ x, y: y + 0.3, z }, 26, [1, 0.6, 0.12], { v: 6, up: 6, s: 0.1, glow: 1.8, d: 0.7 });
  g.parts.dust(x, z, 16, [0.45, 0.48, 0.2], 3.4);
  g.decals.add(x, z, r * 0.45, [0.05, 0.05, 0.04], 0.75, 60);
  const dm = hyp(x - g.me.pos.x, z - g.me.pos.z);
  if (dm < 26) g.shake(0.7 * (1 - dm / 30));
  if (by === 0) return;
  let first = 1;
  for (const l of [g.npcs, g.ents])
    for (const n of [...l]) {
      const dx = n.pos.x - x,
        dz = n.pos.z - z,
        d = hyp(dx, dz) || 0.1;
      if (!n.a || d > r) continue;
      const s = 9 * (1.15 - d / r);
      hit(g, n, { fl: 'fs', by, x, z, vx: (dx / d) * s, vz: (dz / d) * s, vy: 5.5 * (1.2 - d / r), dmg: 30 });
      if (first && !n.kind && !n.quad) line(g, n, 'bum', { at: 1700 });
      first = 0;
    }
}

// ==================== somebody was hit ====================
export function hit(g, n, o) {
  if (n.kind && !n.mine) return g.send({ k: 'munice:rana', r: refOf(n), o: { ...o, by: o.by && o.by.kind ? refOf(o.by) : 0 } });
  const q = { id: 'sacek', dmg: 10, x: n.pos.x, z: n.pos.z, vy: 2.5, ...o };
  g.emit('zasah', { by: o.by, n, fl: o.fl });
  if (n.kind && !g.isOut) {
    // the creatures' module handles players later, until then they simply fall
    if (n.down <= 0) g.fall(n, 1.25, q.vx, q.vz);
    if (n.air <= 0.05) n.vy = Math.max(n.vy || 0, q.vy * 0.8);
    q.done = 1;
  }
  g.hurt(n, q);
}
function touch(g, k, n) {
  const h = q => has(k.fl, q),
    s = hyp(k.vx, k.vz) || 1,
    ux = k.vx / s,
    uz = k.vz / s,
    by = k.by,
    t = by && by.team;
  k.hit.set(n, k.t);
  if (n.type === 'vendor' && !k.pea) return sell(g, k, n);
  if (n.type === 'boss' && !g.md('alfy').on) {
    // the big ones take it personally later, in the show
    g.parts.burst(k.pos, 8, [0.3, 0.18, 0.08], { v: 2, up: 3, s: 0.04 });
    n.say(['Tohle si pamatuju.'], { force: 1 });
    return land(g, k);
  }
  if (k.pea) {
    g.parts.burst(k.pos, 2, [0.5, 0.7, 0.2], { s: 0.02 });
    fx('bongo', { x: k.pos.x, z: k.pos.z, p: 1.6, vol: 0.4 });
    n.peas = (g.time - (n.peaT || -9) < 1.6 ? n.peas || 0 : 0) + 1;
    n.peaT = g.time;
    if (h('f')) n.kind ? hit(g, n, { fl: 'f', by, vx: ux * 3, vz: uz * 3 }) : effect(g, n, 'ohen');
    else if (n.kind || !free(n)) n.peas > 2 && hit(g, n, { fl: 'm', by, vx: ux * 4, vz: uz * 4, dmg: 8 });
    else if (n.peas === 1) effect(g, n, 'hrach');
    else if (n.peas > 5) hit(g, n, { fl: 'm', by, vx: ux * 5, vz: uz * 5, dmg: 8 });
    return drop(g, k);
  }
  const force = (h('h') ? 7.5 : h('b') ? 4 : 5) * (h('x') ? 1.5 : 1);
  if (t) g.prog(t, 'hit:hovno');
  // whoever falls is reported by policajti (event knock), here is only the one who burns and stays on his feet
  if (t === g.team0 && !n.kind && !n.quad) g.crime?.(h('f') && free(n) ? (n.type === 'cop' ? 1 : 0.35) : n.type === 'cop' ? 0 : 0.2, 'sacek', n.pos);
  if (h('f') && !n.kind && free(n)) {
    // no fall, he has other worries
    effect(g, n, 'ohen');
    g.emit('zasah', { by, n, fl: k.fl });
    const w = nearestTo(g, n.pos.x, n.pos.z, 0, 9, 9, q => q === n || q.kind || q.quad || q.down > 0);
    if (w) line(g, w, 'hori1', { at: 1100 });
  } else hit(g, n, { fl: k.fl, by, vx: ux * force, vz: uz * force, vy: h('h') ? 4.2 : 2.6, dmg: h('h') ? 18 : 10 });
  if (h('f') && n.kind) g.mun.burn(n);
  fx(h('h') ? 'bowling' : 'bobek', { x: n.pos.x, z: n.pos.z, vol: 0.9 });
  if (h('b')) {
    // from head to head, at most six of them
    const to = k.hit.size < 7 && nearestTo(g, n.pos.x, n.pos.z, Math.atan2(k.vx, k.vz), 3.2, 8, q => k.hit.has(q) || q === by || q.down > 0 || q.type === 'vendor');
    const T_ = 0.62;
    fx('boing', { x: n.pos.x, z: n.pos.z, vol: 0.6 });
    if (to) {
      const y1 = to.pos.y + (to.quad || to.kind === 'dog' ? 0.6 : 1.5);
      k.vx = (to.pos.x + (to.kind ? 0 : Math.sin(to.yaw) * (to.v || 0) * T_) - k.pos.x) / T_;
      k.vz = (to.pos.z + (to.kind ? 0 : Math.cos(to.yaw) * (to.v || 0) * T_) - k.pos.z) / T_;
      k.vy = (y1 - k.pos.y) / T_ + (GR * T_) / 2;
      k.tx = to;
    } else {
      k.vx *= -0.35;
      k.vz *= -0.35;
      k.vy = 4;
    }
    if (k.hit.size === 2) line(g, n, 'guma', { at: 1500 });
    return resend(g, k);
  }
  if (h('h')) {
    k.vx *= 0.86;
    k.vz *= 0.86;
    if (!n.kind && !n.quad && (k.hit.size === 1 || k.hit.size === 3)) line(g, n, k.hit.size === 1 ? 'kuzel' : 'koule', { at: 1500, force: k.hit.size === 3 });
    return resend(g, k);
  }
  if (k.bag && !n.kind && !n.quad && free(n) && !h('f') && !h('s') && !h('a') && !h('g')) effect(g, n, 'hlava', { fl: k.fl });
  if (k.bag && !h('f') && !h('s') && !h('a') && !h('g') && !h('l') && !h('m') && !h('x') && !h('v')) {
    g.parts.burst(k.pos, 10, [0.3, 0.18, 0.08], { v: 2, up: 2.5, s: 0.045 });
    g.send({ k: 'munice:pryc', id: k.id });
    return drop(g, k);
  }
  land(g, k);
}
// he takes anything, and looks into it only afterwards
function sell(g, k, n) {
  const t = k.by && k.by.team,
    gold = has(k.fl, 'g');
  g.send({ k: 'munice:pryc', id: k.id });
  if (t === g.team0) {
    const v = gold ? Math.round(GOLD_PRICE * (has(k.fl, 'x') ? 5 : 1) * (k.mul || 1)) : 2;
    g.earn(t, v, gold ? 'Poctivá ruční práce' : null);
    fx('mince', { at: 0.3 });
  }
  if (has(k.fl, 's')) stink(g, n.pos.x, n.pos.z, 5);
  if (has(k.fl, 'f')) zone(g, 'ohen', k.pos.x, k.pos.z, 0.8, 5);
  line(g, n, gold ? 'prodejZlato' : 'kramHovno', { force: 1 });
  drop(g, k);
}
const resend = (g, k) => g.send({ k: 'munice:kor', id: k.id, p: [k.pos.x, k.pos.y, k.pos.z, k.vx, k.vy, k.vz].map(v => Math.round(v * 100) / 100) });

// ==================== every frame ====================
export function step(g, dt) {
  const M = g.mun,
    W = g.W,
    w = wind(g);
  for (let i = M.K.length - 1; i >= 0; i--) {
    const k = M.K[i];
    if (!k) continue;
    if (!k.m.parent) {
      M.K.splice(i, 1); // somebody else took it from the ground
      continue;
    }
    k.t += dt;
    if (k.st === 'let') fly(g, k, dt, w);
    else if (k.st === 'jde') stroll(g, k, dt);
    else lie(g, k, dt);
  }
  zones(g, dt);
}
function fly(g, k, dt, w) {
  const W = g.W,
    p = k.pos,
    h = q => has(k.fl, q),
    ball = isBall(k.fl) || (h('x') && !k.bag);
  if (k.wait > 0) {
    // this phone only watches: lie still until the shooter says where it ended
    if ((k.wait -= dt) <= 0) k.mine ? land(g, k) : land(g, k, 1);
    return;
  }
  k.vy -= GR * dt;
  if (!ball && !k.pea && !k.soft) {
    k.vx += w.x * 1.1 * dt;
    k.vz += w.z * 1.1 * dt;
  }
  p.x += k.vx * dt;
  p.y += k.vy * dt;
  p.z += k.vz * dt;
  const s = hyp(k.vx, k.vz);
  k.m.rotation.x += s * dt * (ball ? 1 / Math.max(k.r, 0.15) : 2.4);
  if (s > 0.5) k.m.rotation.y = Math.atan2(k.vx, k.vz);
  k.m.rotation.order = 'YXZ';
  trail(g, k, dt);
  // trees and lamps
  if (!k.soft)
    for (const c of W.near(p.x, p.z, k.r + 0.05, tmp)) {
      if (!(c.r > 0.05) || W.height(c.x, c.z) + (c.h || 0) < p.y) continue;
      const dx = p.x - c.x,
        dz = p.z - c.z,
        d = hyp(dx, dz) || 0.1,
        vn = (k.vx * dx + k.vz * dz) / d;
      if (vn >= 0) continue;
      const e = ball ? 1.6 : 1.15;
      k.vx -= (e * vn * dx) / d;
      k.vz -= (e * vn * dz) / d;
      fx(ball ? 'bum' : 'plesk', { x: p.x, z: p.z, vol: 0.5 });
      g.parts.burst(p, 4, [0.3, 0.45, 0.15], { s: 0.03 });
      break;
    }
  const gy = W.height(p.x, p.z) + (ball ? k.r * 0.95 : 0);
  if (p.y <= gy) {
    p.y = gy;
    if (!ball || h('l')) {
      if (k.mine || k.soft) land(g, k);
      else k.wait = 0.5;
      return;
    }
    roll(g, k, dt, gy);
    if (k.st !== 'let') return;
  }
  if (k.t > 16) return k.mine ? land(g, k) : land(g, k, 1);
  if (k.mine && !k.soft) hits(g, k);
}
// balls: rubber jumps, iron rolls, and what goes up the hill comes back down
function roll(g, k, dt, gy) {
  const W = g.W,
    p = k.pos,
    b = has(k.fl, 'b'),
    im = -k.vy;
  if (im > (b ? 1.6 : 3)) {
    k.vy = im * (b ? 0.74 : 0.22);
    k.vx *= 0.9;
    k.vz *= 0.9;
    fx(b ? 'boing' : 'bum', { x: p.x, z: p.z, vol: Math.min(0.8, im / 8) });
    if (!b) g.parts.dust(p.x, p.z, 5, [0.5, 0.42, 0.3], 1.4);
    return;
  }
  k.vy = 0;
  p.y = gy;
  const e = 0.7,
    gx = (W.height(p.x - e, p.z) - W.height(p.x + e, p.z)) / (2 * e),
    gz = (W.height(p.x, p.z - e) - W.height(p.x, p.z + e)) / (2 * e),
    f = Math.exp(-(b ? 0.8 : 0.34) * dt);
  k.vx = (k.vx + gx * 6.5 * dt) * f;
  k.vz = (k.vz + gz * 6.5 * dt) * f;
  const s = hyp(k.vx, k.vz);
  if (s > 11) {
    k.vx *= 11 / s;
    k.vz *= 11 / s;
  }
  k.rum = (k.rum || 0) - s * dt;
  if (k.rum < 0 && s > 1) {
    k.rum = 1.1;
    fx('bongo', { x: p.x, z: p.z, p: 0.45, vol: 0.3 });
  }
  if ((s < 0.45 && hyp(gx, gz) < 0.07) || k.t > 15) k.mine ? land(g, k) : (k.wait = 0.5);
}
function hits(g, k) {
  const p = k.pos,
    s = hyp(k.vx, k.vz);
  if (s < 1.3 && k.vy > -2) return;
  for (const l of [g.npcs, g.ents])
    for (const n of l) {
      if (!n.a || n.carried || (n === k.by && k.t < 0.9)) continue;
      const lowT = k.hit.get(n);
      if (lowT !== undefined && k.t - lowT < 2.5) continue;
      if (n.down > 0 && !k.pea) continue;
      const q = n.quad || n.kind === 'dog',
        dy = p.y - n.pos.y - (n.air || 0);
      if (dy < -0.3 || dy - k.r > (q ? 0.95 : 1.8)) continue;
      if (hyp(n.pos.x - p.x, n.pos.z - p.z) > (q ? 0.42 : 0.32) + (n.fat || 0) * 0.15 + k.r) continue;
      touch(g, k, n);
      if (k.dead || k.landed) return;
    }
}
function trail(g, k, dt) {
  k.tr = (k.tr || 0) - dt;
  if (k.tr > 0 || k.pea) return;
  k.tr = 0.05;
  const p = k.pos;
  if (has(k.fl, 'f')) g.parts.add(p.x, p.y + 0.1, p.z, 0, 0.6, 0, { c: [1, 0.5, 0.1], glow: 1.6, s: 0.07, g: -1, d: 0.35 });
  else if (has(k.fl, 's')) g.parts.add(p.x, p.y + 0.1, p.z, 0, 0.3, 0, { c: [0.6, 0.66, 0.2], s: 0.06, grow: 0.2, g: -0.3, d: 0.7 });
  else if (has(k.fl, 'g')) g.parts.add(p.x, p.y + 0.1, p.z, 0, 0.3, 0, { c: [1, 0.8, 0.2], glow: 1.5, s: 0.025, g: 1, d: 0.5 });
  else if (k.vy !== 0) g.parts.add(p.x, p.y, p.z, 0, 0, 0, { c: [0.42, 0.3, 0.18], s: 0.04, g: 1, d: 0.45 });
}
// lies on the ground: people slip on it, gold and nice smells call them, fire goes on
function lie(g, k, dt) {
  k.lt += dt;
  if (k.lt < 60) {
    k.m.scale.set(k.sc, k.sc * (k.lt < 0.25 ? 0.7 + k.lt * 1.2 : 1), k.sc);
  }
  if (has(k.fl, 'g')) {
    k.gl = (k.gl || 0) - dt;
    if (k.gl < 0) {
      k.gl = 0.35;
      g.parts.add(k.pos.x + (Math.random() - 0.5) * 0.3, k.pos.y + 0.2, k.pos.z + (Math.random() - 0.5) * 0.3, 0, 0.5, 0, { c: [1, 0.85, 0.3], glow: 2, s: 0.022, g: 0, d: 0.8 });
    }
  }
  if (!g.simHost()) return;
  if (has(k.fl, 'g') || has(k.fl, 'v')) crowd(g, k, dt);
  // a thing that is not a ball has one victim, then it is gone
  if (k.lt < 1.3) return;
  for (const n of g.npcs) {
    if (!n.a || n.quad || n.down > 0 || n.v < 0.5 || hyp(n.pos.x - k.pos.x, n.pos.z - k.pos.z) > 0.24 + k.r) continue;
    if (n.mun && n.mun.k === 'za') continue;
    g.knock(n, Math.sin(n.yaw) * n.v * 1.5, Math.cos(n.yaw) * n.v * 1.5, null);
    fx('plesk', { x: k.pos.x, z: k.pos.z });
    line(g, n, 'skluz', { at: 1500 });
    if (k.tid === g.team0.id) g.prog(g.team0, 'uklouz');
    if (isBall(k.fl) || has(k.fl, 'x')) return;
    g.decals.add(k.pos.x, k.pos.z, 0.4, BROWN, 0.85, 50);
    g.send({ k: 'gone', id: k.id });
    return drop(g, k);
  }
}
// small legs, big plans. People come after it as after a piper
function stroll(g, k, dt) {
  const p = k.pos,
    W = g.W;
  k.lt += dt;
  if (k.yaw === undefined) k.yaw = (parseInt(k.id, 36) % 628) / 100 || 1;
  if (k.lt > 26) {
    k.st = 'lezi'; // went to sleep
    k.lt = 0;
    k.m.rotation.z = 1.35;
    return;
  }
  if (W.dist(p.x + Math.sin(k.yaw) * 1.4, p.z + Math.cos(k.yaw) * 1.4) < 0.7) k.yaw += 1.9;
  const y = k.yaw + Math.sin(k.lt * 0.9) * 0.7;
  p.x += Math.sin(y) * 1.5 * dt;
  p.z += Math.cos(y) * 1.5 * dt;
  p.y = W.height(p.x, p.z);
  k.m.rotation.set(0, y, Math.sin(k.lt * 9) * 0.1);
  if (has(k.fl, 'f') || has(k.fl, 's')) trail(g, k, dt);
  if (!g.simHost()) return;
  if (has(k.fl, 's')) {
    if ((k.pf = (k.pf || 0) - dt) < 0) {
      k.pf = 1.2;
      stink(g, p.x, p.z, 4);
    }
  } else if (has(k.fl, 'f')) {
    for (const n of g.npcs) if (n.a && !n.mun && hyp(n.pos.x - p.x, n.pos.z - p.z) < 0.7) effect(g, n, 'ohen');
  } else crowd(g, k, dt);
}
function crowd(g, k, dt) {
  if ((k.cw = (k.cw || 0.5) - dt) > 0) return;
  k.cw = 0.8;
  const gold = has(k.fl, 'g');
  let c = 0,
    on = null;
  for (const n of g.npcs) {
    if (!n.a || n.quad || n.down > 0) continue;
    const d = hyp(n.pos.x - k.pos.x, n.pos.z - k.pos.z);
    if (d > (gold ? 18 : 14)) continue;
    if (free(n) && !n.mun && c < 7) effect(g, n, 'za', { id: k.id, s: gold ? 9 : 12 });
    if (d < 1.9) {
      c++;
      on ||= n;
    }
  }
  // three people around one golden thing: they dive for it and the first one leaves with it
  if (gold && k.st === 'lezi' && c >= 3 && (k.cr = (k.cr || 0) + 0.8) > 2) {
    for (const n of g.npcs) {
      const dx = k.pos.x - n.pos.x,
        dz = k.pos.z - n.pos.z,
        d = hyp(dx, dz);
      if (n.a && !n.quad && d < 2.2 && n !== on) g.knock(n, (dx / d) * 3, (dz / d) * 3, null);
    }
    fx('bowling', { x: k.pos.x, z: k.pos.z });
    if (on) {
      on.mun = on.ov = null;
      effect(g, on, 'smrad', { x: k.pos.x, z: k.pos.z });
      line(g, on, 'zlatoMa', { force: 1 });
    }
    g.send({ k: 'gone', id: k.id });
    drop(g, k);
  }
}

// ==================== places on the ground ====================
export function zone(g, k, x, z, r, s, id) {
  const M = g.mun;
  if (id && M.Z.some(q => q.id === id)) return;
  // water puts out fire, fire in a cloud is a bang
  if (k === 'mokro') for (const q of M.Z) if (q.k === 'ohen' && hyp(q.x - x, q.z - z) < r + q.r) fizz(g, q);
  const q = { k, x, z, r, s, t: 0, id, y: g.W.height(x, z), hit: new Map() };
  M.Z.push(q);
  if (M.Z.length > 12) end(g, M.Z[0]);
  if (k === 'mokro') g.decals.add(x, z, r, PEE, 0.55, s);
  if (k === 'testo') g.decals.add(x, z, r, DOUGH, 0.95, s);
  if (k === 'gas') {
    q.m = new T.Group();
    for (let i = 0; i < 5; i++) {
      const c = new T.Mesh(geo.cloud(), cloudMat());
      const a = i * 1.26;
      c.position.set(Math.sin(a) * r * 0.45, 0.7 + (i % 3) * 0.45, Math.cos(a) * r * 0.45);
      c.scale.setScalar(0.01);
      c.frustumCulled = false;
      q.m.add(c);
    }
    q.m.position.set(x, q.y, z);
    g.scene.add(q.m);
    fx('prd', { x, z, vol: 0.5 });
    if (g.simHost()) stink(g, x, z, r + 1.5);
  }
  if (k === 'hrach') {
    q.m = inst(geo.crumb(), mat(), 26);
    const m4 = new T.Matrix4(),
      a3 = new T.Vector3(),
      qt = new T.Quaternion(),
      sc = new T.Vector3(0.05, 0.05, 0.05);
    for (let i = 0; i < 26; i++) {
      const a = i * 2.4,
        d = r * Math.sqrt((i + 0.5) / 26);
      a3.set(x + Math.sin(a) * d, 0, z + Math.cos(a) * d);
      a3.y = g.W.height(a3.x, a3.z) + 0.045;
      q.m.setMatrixAt(i, m4.compose(a3, qt, sc));
    }
    q.m.instanceMatrix.needsUpdate = true;
    q.m.material = peaMat();
    g.scene.add(q.m);
  }
  if (k === 'gas' || k === 'ohen') {
    const o = M.Z.find(w => w !== q && ((k === 'gas' && w.k === 'ohen') || (k === 'ohen' && w.k === 'gas')) && hyp(w.x - x, w.z - z) < w.r + r);
    if (o) {
      const c = k === 'gas' ? q : o;
      end(g, q);
      end(g, o);
      boom(g, c.x, c.z, 4.6, 0);
      // only one phone may throw people around
      if (g.simHost()) boomPeople(g, c.x, c.z, 4.6);
    }
  }
}
const boomPeople = (g, x, z, r) => {
  for (const l of [g.npcs, g.ents])
    for (const n of [...l]) {
      const dx = n.pos.x - x,
        dz = n.pos.z - z,
        d = hyp(dx, dz) || 0.1;
      if (n.a && d < r) hit(g, n, { fl: 'fs', vx: (dx / d) * 8 * (1.15 - d / r), vz: (dz / d) * 8 * (1.15 - d / r), vy: 5, dmg: 30 });
    }
};
let pm;
const peaMat = () => {
  if (!pm) {
    pm = mat().clone();
    pm.uniforms = { ...mat().uniforms };
    pm.fragmentShader = pm.fragmentShader.replace('vec3 c=vC;', 'vec3 c=vec3(.24,.46,.05);');
  }
  return pm;
};
function fizz(g, q) {
  fx('skyt', { x: q.x, z: q.z });
  g.parts.dust(q.x, q.z, 10, [0.85, 0.85, 0.85], 1.6);
  q.t = q.s;
}
function end(g, q) {
  const i = g.mun.Z.indexOf(q);
  if (i >= 0) g.mun.Z.splice(i, 1);
  if (q.m) q.m.removeFromParent();
}
function zones(g, dt) {
  const M = g.mun,
    host = g.simHost();
  for (let i = M.Z.length - 1; i >= 0; i--) {
    const q = M.Z[i];
    if (!q) continue;
    q.t += dt;
    if (q.t >= q.s) {
      end(g, q);
      continue;
    }
    if (q.k === 'gas') {
      const e = Math.min(1, q.t * 1.6) * Math.min(1, (q.s - q.t) / 1.5);
      q.m.children.forEach((c, j) => {
        c.scale.setScalar(Math.max(0.01, q.r * 0.42 * e * (1 + Math.sin(q.t * 1.3 + j) * 0.1)));
        c.rotation.y = q.t * 0.2 + j;
      });
    } else if (q.k === 'ohen' && (q.em = (q.em || 0) - dt) < 0) {
      q.em = 0.05;
      const a = Math.random() * 6.28,
        d = q.r * Math.sqrt(Math.random());
      g.parts.add(q.x + Math.sin(a) * d, q.y + 0.08, q.z + Math.cos(a) * d, 0, 1.5, 0, { c: [1, 0.4 + Math.random() * 0.25, 0.06], glow: 1.5, s: 0.1, g: -1.5, d: 0.45 });
    }
    // people belong to the host, players to themselves
    if (host)
      for (const n of g.npcs) {
        if (!n.a || n.down > 0 || n.mun || hyp(n.pos.x - q.x, n.pos.z - q.z) > q.r + 0.2) continue;
        if (g.time - (q.hit.get(n) ?? -99) < 6) continue;
        q.hit.set(n, g.time);
        if (q.k === 'mokro') {
          if (n.v < 0.4) {
            q.hit.delete(n);
            continue;
          }
          g.knock(n, Math.sin(n.yaw) * 5.5, Math.cos(n.yaw) * 5.5, null);
          line(g, n, 'skluz', { at: 1400 });
        } else if (q.k === 'hrach') {
          effect(g, n, 'hrach');
          line(g, n, 'hrach', { at: 900 });
        } else if (q.k === 'testo') effect(g, n, 'testo');
        else if (q.k === 'ohen') effect(g, n, 'ohen');
        else if (q.k === 'gas') effect(g, n, 'smrad', { x: q.x, z: q.z });
      }
    for (const e of g.ents) {
      if (!e.mine || e.down > 0 || e.air > 0.15 || hyp(e.pos.x - q.x, e.pos.z - q.z) > q.r) continue;
      if (q.k === 'mokro') M.wet(e);
      if (q.k === 'testo') e.slow = 0.5;
      if (g.time - (q.hit.get(e) ?? -99) < 2.2) continue;
      const s = hyp(e.vx, e.vz);
      if ((q.k === 'mokro' && s > 4.2) || (q.k === 'hrach' && s > 2.6)) {
        q.hit.set(e, g.time);
        g.fall(e, 1.1, e.vx * 1.25, e.vz * 1.25);
      } else if (q.k === 'ohen') {
        q.hit.set(e, g.time);
        M.burn(e);
      }
    }
  }
}
export const zoneAt = (g, x, z) => {
  const q = g.mun.Z.find(o => hyp(o.x - x, o.z - z) < o.r);
  return q ? q.k : null;
};
