// The stomach: what he eats, when it is ready, and how it gets out.
// Everything here runs on the phone that computes the dog. Others see e.x: br belly, na strain, fl what is ready.
import { V3, clamp, damp, dampA, wrap } from '../actors.js';
import { fx } from '../audio.js';
import { FOODS, foodKey, ICON, mix, prop } from './data.js';
import { has } from './veci.js';
import { shot, zone } from './let.js';
import { nearestTo, line } from './lide.js';

const GR = 10;
export const FULL = 3; // foods at once
export const ready = e => e.poo > 0.55 && !(e.gut && e.gut.length);
export const inside = e => mix(...(e.gut || []).map(q => q.f), e.fl || '');
export const icon = e => ICON(ready(e) ? e.fl || '' : inside(e));

export function eat(g, e, k0) {
  const k = foodKey(k0),
    F = FOODS[k] || FOODS.parek;
  e.gut ||= [];
  if (F.d) e.pee = Math.min(1, e.pee + F.d * 0.4);
  if (F.a && k !== 'pivo' && k !== 'vodka') e.drunk = Math.min(1, e.drunk + F.a);
  if (e.gut.length >= FULL) e.gut.shift();
  e.gut.push({ k, f: prop(k) });
  // what was already waiting inside mixes with the new one
  e.gutT = Math.max(e.gutT || 0, F.s * (e.fl !== undefined && e.fl !== null ? 0.7 : 1));
  e.poo = Math.min(e.poo, 0.5);
}

export function step(g, e, dt) {
  if (!e.mine || e.kind !== 'dog') return;
  const x = e.x,
    n = (e.gut || []).length;
  if (n) {
    e.poo = Math.min(e.poo, 0.5);
    e.gutT -= dt;
    // rumbling gets faster
    e.rmb = (e.rmb || 0) - dt;
    if (e.rmb < 0) {
      e.rmb = clamp(e.gutT * 0.28, 0.5, 3);
      fx('krk', { x: e.pos.x, z: e.pos.z, vol: 0.16 });
      e.wob = 0.5;
    }
    if (e.gutT <= 0) {
      e.fl = mix(...e.gut.map(q => q.f), e.fl || '');
      e.gut = [];
      e.poo = 1;
      e.due = 0;
      e.yk = 0.5;
      fx('prd', { x: e.pos.x, z: e.pos.z, vol: 0.5 });
    }
  } else if (e.poo > 0.55) {
    // he can hold it for a while, but not for ever
    e.due = (e.due || 0) + dt;
    if (e.due > (e.fl ? 50 : 150) && !e.str && e.down <= 0 && !e.run && !e.thr) begin(g, e, 1);
  }
  e.wob = Math.max(0, (e.wob || 0) - dt);
  const late = e.poo > 0.55 && e.fl ? clamp((e.due - 25) / 25) : 0,
    want = n * 0.13 + (e.poo > 0.55 && e.fl ? 0.3 : 0);
  e.brS = damp(e.brS || 0, want, 3, dt);
  const br = e.brS + Math.sin(g.time * 24) * 0.05 * Math.min(1, e.wob * 3 + late);
  if (br > 0.01) x.br = Math.round(br * 100) / 100;
  else delete x.br;
  const fl = ready(e) ? e.fl || '-' : 0;
  if (fl) x.fl = fl;
  else delete x.fl;
  strain(g, e, dt);
  peas(g, e, dt);
}

// ---------- strain ----------
export function begin(g, e, gentle, dir) {
  if (e.str || e.mg || e.poo < 0.12 || (e.gut && e.gut.length)) return false;
  const t = e.team;
  if (e.thr || t.sp || (e.run === 2 && !gentle)) return bomb(g, e);
  if (e.down > 0 || e.run || e.peeing) return false;
  e.str = { t: 0, on: !gentle, dir, gentle };
  e.a.do('poop', 9);
  g.censor(e);
  return true;
}
export function release(g, e) {
  if (e.str) e.str.on = false;
}
// where it will go: the leash decides first, then the stick, then whoever stands in front of the camera
function aim(g, e, s) {
  const t = e.team,
    o = t.owner;
  if (t.on && (t.tens || 0) > 0.3 && o.dist(e) > 1.6) return Math.atan2(e.pos.x - o.pos.x, e.pos.z - o.pos.z);
  if (s.dir !== undefined) return s.dir;
  if (e.ctl === 'me' && e.in.m > 0.3) return Math.atan2(e.in.x, e.in.z);
  if (s.yaw === undefined) {
    const c = e.ctl === 'me' ? g.cam.yaw : e.yaw + Math.PI,
      b = nearestTo(g, e.pos.x, e.pos.z, c, 0.6, 15, q => q === e || q === o || q.down > 0);
    s.yaw = b ? Math.atan2(b.pos.x - e.pos.x, b.pos.z - e.pos.z) : c;
  }
  return s.yaw;
}
function strain(g, e, dt) {
  const s = e.str;
  if (!s) return;
  if (e.down > 0 || e.thr) return stop(g, e);
  s.t += dt;
  if (e.a.actn !== 'poop') e.a.do('poop', 9);
  e.a.actT = Math.min(e.a.actT, 1);
  if (e.a.mesh.visible) g.censor(e);
  const p = clamp((s.t - 0.4) / 1.5);
  if (!s.gentle && s.t > 0.3) {
    e.yaw = dampA(e.yaw, aim(g, e, s) + Math.PI, 8, dt);
    e.x.na = Math.round(p * 20) / 20;
    e.yk = p > 0.35 ? 0.1 : e.yk;
    s.snd = (s.snd || 0) - dt;
    if (s.snd < 0) {
      s.snd = 0.16;
      fx('napni', { x: e.pos.x, z: e.pos.z, vol: 0.25 + p * 0.4 });
      if (p > 0.6) g.parts.dust(e.pos.x, e.pos.z, 1, g.dirt(e.pos), 0.8);
    }
    e.pos.x += Math.sin(g.time * 70) * 0.006 * p;
  }
  if (s.on && s.t < 3.4) return;
  if (s.t < 0.4) s.gentle = 1;
  if (s.gentle && s.t < 1.4) return;
  // held too long: it goes off by itself, twice as hard
  out(g, e, s.gentle ? 0 : p, s.t >= 3.4);
  stop(g, e);
}
function stop(g, e) {
  e.str = null;
  delete e.x.na;
  if (e.a.actn === 'poop') e.a.actn = null;
  g.censorOff(e);
}
function spent(g, e) {
  const fl = e.fl || '';
  e.fl = null;
  e.due = 0;
  e.poo = 0;
  e.fat = Math.max(0, e.fat - 0.18);
  g.prog(e.team, 'poop');
  return fl;
}
// velocity that lands d metres away, dy higher
export const lob = (d, dy, sp = 12) => {
  const T = clamp(d / sp, 0.36, 1.35);
  return [d / T, dy / T + (GR * T) / 2, T];
};
// where somebody who walks will be when it arrives
export const lead = (n, from, sp) => {
  const T = clamp(Math.hypot(n.pos.x - from.x, n.pos.z - from.z) / sp, 0.36, 1.35),
    still = n.down > 0 ? 0 : T;
  return { x: n.pos.x + (n.kind ? n.vx || 0 : Math.sin(n.yaw) * (n.v || 0)) * still, z: n.pos.z + (n.kind ? n.vz || 0 : Math.cos(n.yaw) * (n.v || 0)) * still };
};
function out(g, e, p, over) {
  const fl = spent(g, e),
    h = q => has(fl, q),
    r = e.a.rear(V3()),
    o = e.team.owner;
  const pt = { x: r.x, y: r.y + 0.05, z: r.z };
  fx('prd', { x: r.x, z: r.z, vol: 0.6 + p * 0.4 });
  let k = null;
  if (p < 0.12) {
    // gently: it stays right there, warm and ready for the bag
    if (has(fl, 'l') && !has(fl, 'h')) {
      zone(g, 'mokro', r.x, r.z, 1.2, 16, 'p' + g.time);
      g.send({ k: 'munice:zona', z: ['mokro', r.x, r.z, 1.2, 16] });
    } else k = shot(g, fl, { ...pt, y: g.W.height(r.x, r.z) + 0.2, by: e, soft: 1, tid: e.team.id });
    fx('bobek', { x: r.x, z: r.z, at: 0.15 });
  } else {
    const front = h('a') && h('f'); // chilli and vodka went the other way
    if (front) {
      const m = e.a.mouth(V3());
      pt.x = m.x;
      pt.y = m.y;
      pt.z = m.z;
    }
    const yaw = front ? e.yaw : e.yaw + Math.PI,
      range = (4 + 11 * p) * (h('h') ? 0.8 : 1) * (h('x') ? 0.75 : 1);
    const n = nearestTo(g, e.pos.x, e.pos.z, yaw, 0.4, range + 1, q => q === e || q.down > 0 || q === o);
    const go = (dist, y1, a, o2 = {}) => {
      const [vh, vv] = lob(dist, y1 - pt.y);
      return shot(g, o2.fl ?? fl, { ...pt, vx: Math.sin(a) * vh, vy: vv, vz: Math.cos(a) * vh, by: e, tid: e.team.id, ...o2 });
    };
    if (front) {
      for (let i = 0; i < 3; i++) go(2 + i * 1.7, g.W.height(pt.x, pt.z), yaw + (i - 1) * 0.12, { fl: 'f' });
      fx('start', { x: pt.x, z: pt.z });
      fx('krk', { x: pt.x, z: pt.z });
      for (let i = 0; i < 26; i++) {
        const v = 4 + (i % 9),
          b = yaw + Math.sin(i * 7) * 0.22;
        g.parts.add(pt.x, pt.y, pt.z, Math.sin(b) * v, 1 + (i % 3), Math.cos(b) * v, { c: [1, 0.35 + (i % 4) * 0.12, 0.05], glow: 1.8, s: 0.1, grow: 0.25, g: 1, drag: 1.5, d: 0.8 });
      }
      e.yk = 0.8;
      line(g, e, 'drak');
    } else if (h('m') && !h('a')) {
      e.mg = { n: h('x') ? 26 : 15, t: 0, fl, n0: n };
      e.a.do('poop', 9);
    } else if (h('l') && !h('h')) for (const f of [0.35, 0.68, 1]) go(range * 0.7 * f, g.W.height(pt.x, pt.z), yaw, {});
    else {
      const q = n && lead(n, pt, 12),
        d = q ? Math.hypot(q.x - pt.x, q.z - pt.z) : range,
        a = q ? Math.atan2(q.x - pt.x, q.z - pt.z) : yaw;
      k = go(d, n ? n.pos.y + (n.quad || n.kind === 'dog' ? 0.45 : 1.1) : g.W.height(pt.x + Math.sin(a) * d, pt.z + Math.cos(a) * d), a);
    }
    // every shot has its other side
    const kick = 6.5 * p * (h('x') || h('h') ? 1.5 : 1) * (over ? 1.6 : 1) * (front ? -1 : 1);
    e.vx = Math.sin(e.yaw) * kick;
    e.vz = Math.cos(e.yaw) * kick;
    e.v = Math.max(0, kick);
    e.vy = 1.4 + 1.6 * p;
    g.shake(0.15 + p * 0.25, e);
    g.parts.dust(r.x, r.z, 9, g.dirt(e.pos), 1.7);
    fx('start', { x: r.x, z: r.z, vol: 0.5 });
    if (over) g.fall(e, 1.1, e.vx, e.vz);
  }
  g.emit('poop', { e, p: k, fl });
}
function peas(g, e, dt) {
  const m = e.mg;
  if (!m) return;
  if (e.down > 0) return void ((e.mg = null), stop(g, e));
  if (e.a.actn !== 'poop') e.a.do('poop', 9);
  e.a.actT = Math.min(e.a.actT, 1);
  if (e.ctl === 'me' && e.in.m > 0.3) e.yaw = dampA(e.yaw, Math.atan2(e.in.x, e.in.z) + Math.PI, 5, dt);
  else if (m.n0 && m.n0.a && m.n0.down <= 0) e.yaw = dampA(e.yaw, Math.atan2(m.n0.pos.x - e.pos.x, m.n0.pos.z - e.pos.z) + Math.PI, 6, dt);
  if ((m.t -= dt) > 0) return;
  m.t = 0.085;
  const r = e.a.rear(V3()),
    a = e.yaw + Math.PI + Math.sin(m.n * 1.3) * 0.07;
  shot(g, m.fl, { x: r.x, y: r.y + 0.12, z: r.z, vx: Math.sin(a) * 15, vy: 1.7, vz: Math.cos(a) * 15, by: e, pea: 1 });
  fx('skyt', { x: r.x, z: r.z, vol: 0.45 });
  e.vx += Math.sin(e.yaw) * 0.9;
  e.vz += Math.cos(e.yaw) * 0.9;
  e.yk = 0.15;
  if (--m.n <= 0) {
    e.mg = null;
    stop(g, e);
  }
}
// in the air he is a bomber, on a spinning leash a sprinkler
function bomb(g, e) {
  if (!ready(e)) return false;
  const fl = spent(g, e),
    r = e.a.rear(V3()),
    sp = e.team.sp;
  const a = e.yaw + Math.PI,
    k = sp ? 9 : 0;
  shot(g, fl, { x: r.x, y: Math.max(r.y, g.W.height(r.x, r.z) + (e.air || 0) + 0.3), z: r.z, vx: (sp ? 0 : e.vx * 0.55) + Math.sin(a) * k, vy: sp ? 3 : -1, vz: (sp ? 0 : e.vz * 0.55) + Math.cos(a) * k, by: e, tid: e.team.id, soft: e.run === 2 && !e.thr ? 1 : 0 });
  fx('prd', { x: r.x, z: r.z });
  g.emit('poop', { e, p: null, fl });
  return true;
}

// ---------- robot dog ----------
export function bot(g, e, dt) {
  const b = e.b || (e.b = {}),
    t = e.team;
  if (e.str) {
    e.in.m = 0;
    const s = e.str;
    // the owner's leash is the sight: he lets go when somebody is behind him
    if (s.on && s.t > 1.5) {
      const n = nearestTo(g, e.pos.x, e.pos.z, e.yaw + Math.PI, 0.3, 14, q => q === e || q === t.owner || q.down > 0);
      if (n || s.t > 2.6) release(g, e);
    }
    return true;
  }
  if (e.mg) {
    e.in.m = 0;
    return true;
  }
  if (!ready(e) || e.down > 0 || e.run || e.thr || t.sp || e.peeing || t.cart) return false;
  b.rd = (b.rd || 0) + dt;
  if (b.rd < 2.5) return false;
  const taut = t.on && (t.tens || 0) > 0.3,
    a = taut ? Math.atan2(e.pos.x - t.owner.pos.x, e.pos.z - t.owner.pos.z) : 0,
    n = taut && e.fl && nearestTo(g, e.pos.x, e.pos.z, a, 0.35, 13, q => q === e || q === t.owner || q.down > 0);
  if (n) {
    b.rd = 0;
    begin(g, e, 0, a);
    return true;
  }
  if (b.rd > 6 && e.dist(t.owner) < 6) {
    b.rd = 0;
    begin(g, e, 1);
    return true;
  }
  return false;
}
