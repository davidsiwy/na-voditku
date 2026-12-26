// Bags: the owner picks it up, it hangs on his belt, he throws it. Soft aim, readable arc, wind not included.
import * as T from 'three';
import { V3, clamp, wrap } from '../actors.js';
import { fx } from '../audio.js';
import { toGeo, lin } from '../lp.js';
import { FOODS, foodKey, ICON } from './data.js';
import { has, bagMesh, mat } from './veci.js';
import { shot, drop } from './let.js';
import { lob, lead, FULL } from './brich.js';

export const MAXB = 3;
const CONE = 0.384, // 22 degrees
  RANGE = 18;
const sac = t => (Array.isArray(t.sac) ? t.sac : (t.sac = []));

export function pick(g, t, p) {
  const l = sac(t);
  if (l.length >= MAXB) return false;
  drop(g, p);
  g.send({ k: 'gone', id: p.id });
  l.push({ fl: p.fl || '', t: Math.round(g.time) });
  fx('bobek', { vol: 0.6 });
  t.owner.a.play('crouch', { dur: 0.7 });
  g.prog(t, 'sacek');
  g.emit('sacek', { t, fl: p.fl || '' });
  if (g.wanted && g.wanted.p === p) g.wanted = null;
  g.sendTeam(t);
  return true;
}
export function pop(g, t) {
  const b = sac(t).pop() || null;
  if (b) g.sendTeam(t);
  return b;
}
// ---------- soft aim: 60 % angle, 40 % distance, clear view, the choice is held for a moment ----------
const clear = (g, a, b, y0, y1) => {
  const dx = b.x - a.x,
    dz = b.z - a.z,
    n = Math.ceil(Math.hypot(dx, dz) / 2);
  for (let i = 1; i < n; i++) {
    const f = i / n,
      y = y0 + (y1 - y0) * f + 0.9 * Math.sin(f * 3.14);
    if (g.W.height(a.x + dx * f, a.z + dz * f) > y) return false;
  }
  return true;
};
export function aim(g, o, dt) {
  const t = o.team,
    yaw = o.ctl === 'me' ? g.cam.yaw : o.yaw;
  t.aimT = (t.aimT || 0) - dt;
  const score = n => {
    const dx = n.pos.x - o.pos.x,
      dz = n.pos.z - o.pos.z,
      d = Math.hypot(dx, dz),
      w = Math.abs(wrap(Math.atan2(dx, dz) - yaw));
    if (!n.a || n.down > 0 || d < 1.4 || d > RANGE || w > CONE) return 9;
    return (w / CONE) * 0.6 + (d / RANGE) * 0.4 + (n.type === 'dog' ? 0.4 : 0);
  };
  const cur = t.aimN && score(t.aimN);
  if (cur !== undefined && cur !== null && cur < 9 && t.aimT > 0) return t.aimN;
  let b = null,
    bs = 9;
  for (const l of [g.npcs, g.ents])
    for (const n of l) {
      if (n === o || n === t.dog || n.carried) continue;
      const s = score(n) - (n === t.aimN ? 0.1 : 0);
      if (s < bs && clear(g, o.pos, n.pos, o.pos.y + 1.4, n.pos.y + 1)) {
        bs = s;
        b = n;
      }
    }
  if (b !== t.aimN) t.aimT = 0.6;
  return (t.aimN = b);
}
export function throwBag(g, o, A) {
  const t = o.team;
  if (o.down > 0 || o.a.mode !== 'stand' || !sac(t).length || o.thB > 0) return false;
  const n = A && 'n' in A ? A.n : aim(g, o, 0),
    b = pop(g, t);
  o.thB = 0.45;
  let tx, ty, tz;
  if (n) {
    tx = n.pos.x;
    tz = n.pos.z;
    ty = n.pos.y + (n.air || 0) + (n.quad || n.kind === 'dog' ? 0.45 : 1.15);
  } else {
    const a = A && A.x !== undefined ? Math.atan2(A.x - o.pos.x, A.z - o.pos.z) : o.ctl === 'me' ? g.cam.yaw : o.yaw,
      d = (A && A.d) || 10;
    tx = o.pos.x + Math.sin(a) * d;
    tz = o.pos.z + Math.cos(a) * d;
    ty = g.W.height(tx, tz) + 0.2;
  }
  let yaw = Math.atan2(tx - o.pos.x, tz - o.pos.z);
  o.yaw = yaw;
  const s = Math.sin(yaw),
    c = Math.cos(yaw),
    x = o.pos.x + s * 0.45 + c * 0.15,
    z = o.pos.z + c * 0.45 - s * 0.15,
    y = o.pos.y + 1.45;
  let d = Math.hypot(tx - x, tz - z);
  const slow = has(b.fl, 'x') ? 0.62 : 1,
    sp = 13 * slow;
  if (n) {
    const q = lead(n, { x, z }, sp);
    tx = q.x;
    tz = q.z;
    d = Math.hypot(tx - x, tz - z);
    yaw = Math.atan2(tx - x, tz - z);
  }
  const off = (A && A.off) || 0,
    [vh, vv] = lob(d, ty - y, sp);
  o.a.play('wave', { dur: 0.55, from: 0.2 });
  o.a.do?.('hod', 0.5);
  fx('svist', { x, z });
  shot(g, b.fl, { x, y, z, vx: Math.sin(yaw + off) * vh, vy: vv, vz: Math.cos(yaw + off) * vh, by: o, bag: 1 });
  return true;
}
// ---------- feeding ----------
export const foodIn = t => (t.hand && t.inv[t.hand] > 0 ? t.hand : Object.keys(t.inv).find(k => t.inv[k] > 0 && FOODS[foodKey(k)]));
export function feed(g, t, k) {
  const o = t.owner;
  if (!(t.inv[k] > 0)) return;
  t.inv[k]--;
  if (t.hand === k && !t.inv[k]) t.hand = null;
  o.a.play('wave', { dur: 1 });
  const p = o.fwd(1.1);
  g.addFood({ psipivo: 'miska', rizek: 'steak' }[k] || k, p.x, p.z, 1);
  fx('svist', { vol: 0.4 });
  g.save();
  g.sendTeam(t);
}
// ---------- context button of the owner ----------
export function act(g, e) {
  const t = e.team,
    d = t.dog;
  if (e.kind !== 'owner' || e.down > 0 || g.tug || g.duel) return null;
  if (d.x.ho && e.dist(d) < 2.4 && t.beer > 0.15)
    return {
      i: '🍺',
      n: 'POLÍT',
      pri: 7,
      f() {
        t.beer = Math.max(0, t.beer - 0.35);
        e.a.play('drink', { from: 1.2, dur: 0.6 });
        g.mun.wetFar(d);
        g.parts.burst(d.a.headTop(V3()), 14, [0.95, 0.7, 0.25], { v: 1.5, up: 1.5, s: 0.04 });
        fx('plesk', { x: d.pos.x, z: d.pos.z });
      },
    };
  const l = sac(t);
  if (l.length < MAXB) {
    const p = g.poops.find(q => e.dist(q) < (q.st === 'jde' ? 1.7 : 1.5));
    if (p) return { i: '🛍️', n: 'SEBRAT', pri: 6, f: () => pick(g, t, p) };
  }
  const k = foodIn(t);
  if (k && e.dist(d) < 2.6 && d.down <= 0 && !d.str && (d.gut || []).length < FULL && !g.shopAt(e)) return { i: FOODS[foodKey(k)].i, n: 'NAKRMIT', pri: 4, f: () => feed(g, t, k) };
  return null;
}
// ---------- the throw button ----------
export const button = g => {
  const t = g.team0,
    l = sac(t);
  if (g.role === 'dog' || !l.length || t.owner.down > 0) return null;
  return { i: ICON(l[l.length - 1].fl), n: 'HOĎ', c: l.length };
};
// ---------- what hangs on the belt, and the ring under the one who gets it ----------
let ringM = null;
export function belts(g, dt) {
  for (const t of g.teams) {
    const l = sac(t),
      o = t.owner;
    t.sacM ||= [];
    for (let i = 0; i < Math.max(l.length, t.sacM.length); i++) {
      const b = l[i],
        q = t.sacM[i];
      if (q && (!b || q.fl !== b.fl)) {
        q.m.removeFromParent();
        t.sacM[i] = null;
      }
      if (!b) continue;
      const w = (t.sacM[i] ||= { fl: b.fl, m: bagMesh(b.fl) });
      if (!w.m.parent) g.scene.add(w.m);
      const a = o.yaw + [2.1, -2.1, 3.14][i],
        up = o.a.mode === 'stand' && o.down <= 0,
        sw = Math.sin(o.a.ph * 6.28 + i * 2) * clamp((o.sp || 0) / 5) * 0.25;
      w.m.visible = o.a.mesh.visible && o.dist(g.cam.p) < 45;
      const x = has(b.fl, 'x') ? 1.7 : 1;
      w.m.scale.setScalar(0.95 * x);
      w.m.position.set(o.pos.x + Math.sin(a) * 0.21 * x, o.pos.y + (o.air || 0) + (up ? 0.62 - (x - 1) * 0.2 : 0.06), o.pos.z + Math.cos(a) * 0.21 * x);
      w.m.rotation.set(sw, o.yaw, sw * 0.6);
    }
    t.sacM.length = l.length;
    o.thB = Math.max(0, (o.thB || 0) - dt);
  }
  const t = g.team0,
    o = t.owner,
    show = g.role !== 'dog' && sac(t).length && o.down <= 0 && !g.arm && !g.busy();
  const n = show ? aim(g, o, dt) : null;
  if (!ringM && n) {
    ringM = new T.Mesh(
      toGeo(q => {
        const N = 20,
          p = (a, r) => [Math.sin(a) * r, 0, Math.cos(a) * r];
        for (let i = 0; i < N; i++) {
          if (i % 5 === 4) continue;
          const a = (i / N) * 6.2832,
            b = ((i + 1) / N) * 6.2832;
          q.quad(p(a, 0.4), p(b, 0.4), p(b, 0.5), p(a, 0.5), lin(0xffd23e), [[0, 1]], [0, 0.5, 0]);
        }
      }, 2, 0.02),
      mat(),
    );
    ringM.frustumCulled = false;
    g.scene.add(ringM);
  }
  if (ringM) {
    ringM.visible = !!n;
    if (n) {
      ringM.position.set(n.pos.x, g.W.height(n.pos.x, n.pos.z) + 0.06, n.pos.z);
      ringM.rotation.y = g.time * 1.6;
    }
  }
}
// ---------- robot owner: throws where the dog barks, and misses every fifth ----------
let nth = 0;
export function botThrow(g, o, dog) {
  if (!sac(o.team).length || o.down > 0 || o.dist(dog) > 9) return;
  let b = null,
    bd = 1e9;
  for (const n of g.npcs) {
    if (!n.a || n.down > 0) continue;
    const dx = n.pos.x - dog.pos.x,
      dz = n.pos.z - dog.pos.z,
      d = Math.hypot(dx, dz),
      w = Math.abs(wrap(Math.atan2(dx, dz) - dog.yaw));
    if (d < 11 && w < 0.7 && d + w * 5 < bd && o.dist(n) > 1.2 && o.dist(n) < 17) {
      bd = d + w * 5;
      b = n;
    }
  }
  if (b) setTimeout(() => throwBag(g, o, { n: b, off: ++nth % 5 === 0 ? 0.13 : 0 }), 500);
}
