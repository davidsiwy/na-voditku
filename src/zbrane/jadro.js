// The core of everything that is thrown and shot: who is aimed at, what flies, what the owner holds and the one THROW button.
// Weapons themselves live in park.js, vista.js and vyhlidka.js, the places where they are found in zisk.js.
import * as T from 'three';
import { V3, clamp, wrap } from '../actors.js';
import { ik2 } from '../rig.js';
import { fx, every } from '../audio.js';
import { U, withU } from '../gfx.js';
import { G } from '../actors.js';

export const hyp = Math.hypot;
export const pick = a => a[Math.floor(Math.random() * a.length)];
export const rnd = (a, b) => a + Math.random() * (b - a);
export const UP = V3(0, 1, 0);
const r2 = v => Math.round(v * 100) / 100;
const CONE = (22 * Math.PI) / 180; // half of the cone in which a tap finds a target
const q1 = new T.Quaternion(),
  q2 = new T.Quaternion(),
  q3 = new T.Quaternion(),
  e1 = new T.Euler(),
  v1 = V3(),
  v2 = V3(),
  v3 = V3();

// ---------- the list of weapons ----------
export const WEAPONS = {};
export const weapon = (id, def) => {
  WEAPONS[id] = { id, ...def };
};

// ---------- who is who over the network ----------
export const refOf = n => (n.team ? `${n.team.id}:${n.kind === 'dog' ? 'd' : 'o'}` : n.i);
export const byRef = (g, r) => {
  if (typeof r !== 'string') return g.npcBy(r) || null;
  const [id, k] = r.split(':'),
    t = g.teams.find(q => q.id === id);
  return t ? (k === 'd' ? t.dog : t.owner) : null;
};
// this phone computes the body (a player on his own phone, people on the host)
export const mineToMove = (g, n) => (n.team ? n.mine : g.simHost());
export const isPerson = n => !n.team && !n.quad && n.type !== 'potvora';
export const small = n => n.quad || n.kind === 'dog' || n.def?.breed;

// ---------- the pair and its weapons ----------
// t.guns (saved and shared by the pair) = { $a: what the owner carries, $b: the spare one on the dog }, t.gun = drawn right now
export const own = g => (g.md('zbrane').own ||= {});
export const upg = (g, id) => (g.md('zbrane').up || {})[id] || 0;
export const stOf = (t, id) => ((t.zst ||= {})[id] ||= {});
export const drawn = t => (t.gun && WEAPONS[t.gun] ? WEAPONS[t.gun] : null);
export const ammoOf = (t, w) => (w.ammo ? (t.ammo[w.id] ?? 0) : Infinity);

const RING_V = 'in vec4 iCol; out vec4 c; void main(){ c=iCol; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }';

export function core(g) {
  const Z = (g.zb = { arms: [], kinds: {}, shots: [], eff: {}, sel: 'own', fire: 0, hold: null, holdT: 0, idle: 0 });

  // ==================== aiming ====================
  // clear view: no trunk or wall between the hand and the target
  const clear = (x0, z0, x1, z1) => {
    const d = hyp(x1 - x0, z1 - z0),
      n = Math.ceil(d / 1.6);
    for (let i = 1; i < n; i++) {
      const x = x0 + ((x1 - x0) * i) / n,
        z = z0 + ((z1 - z0) * i) / n;
      if (g.W.dist(x, z) < 0.05) return false;
      for (const c of g.W.near(x, z, 0.1, (Z.ob ||= []))) if (c.h > 1.1 && c.r > 0.14) return false;
    }
    return true;
  };
  Z.volno = clear;
  // Always returns { n, x, y, z, d, yaw }. n = person, creature or player, or null and then the point is 10 m ahead.
  g.aim = (e, range = 18, o = {}) => {
    const yaw = o.yaw ?? (e === g.me || g.role === 'both' ? g.cam.yaw : e.yaw),
      cone = o.cone ? (o.cone * Math.PI) / 180 : CONE;
    let best = null,
      bs = -9;
    if (e === g.me && e.kind === 'owner' && o.yaw === undefined && !o.lidi && Z.WG?.[e.team.gun]) return Z.oko(e, 0, 0);
    const yaw1 = o.yaw ?? yaw;
    const look = n => {
      // from the hip nobody is hit by mistake: a person has to be right under the cross
      if (e === g.me && e.kind === 'owner' && o.yaw === undefined && !o.lidi && n.a) {
        const c = g.gfx.cam.position;
        if (Math.abs(wrap(Math.atan2(n.pos.x - c.x, n.pos.z - c.z) - g.cam.yaw)) > (n.team ? 0.09 : 0.13)) return;
      }
      if (n === e || !n.a || (n === e.team?.dog && !o.dog && !(e === g.me && e.kind === 'owner' && g.zb.WG?.[e.team.gun])) || n.carried || n.x.pryc || (o.skip && o.skip(n))) return;
      const dx = n.pos.x - e.pos.x,
        dz = n.pos.z - e.pos.z,
        d = hyp(dx, dz);
      if (d > range || d < 0.2) return;
      const w = Math.abs(wrap(Math.atan2(dx, dz) - yaw1)),
        c = d < 3 ? cone * 2.2 : cone; // somebody at arm's length is never missed by angle
      if (w > c) return;
      let s = 0.6 * (1 - w / c) + 0.4 * (1 - d / range);
      if (n.type === 'havet') s += n.mrt ? -9 : 0.9;
      else if (n.type === 'potvora') s += 0.4;
      else if (n.team) s -= 0; // your own dog only when nobody else is there
      else if (n.type === 'vendor' || n.type === 'sit') s -= 0.25;
      if (n.down > 0 && n.type !== 'potvora' && n.type !== 'havet') s -= 0.3;
      if (n.x.zlodej || (g.duel && g.duel.n === n)) s += 0.25;
      if (n === Z.hold && g.time < Z.holdT) s += 0.35; // the target is held for a moment, it must not jump around
      if (s > bs && clear(e.pos.x, e.pos.z, n.pos.x, n.pos.z)) {
        bs = s;
        best = n;
      }
    };
    for (const n of g.npcs) look(n);
    for (const n of g.ents) look(n);
    if (best && best !== Z.hold && e.team === g.team0) {
      Z.hold = best;
      Z.holdT = g.time + 0.6;
    }
    if (best) {
      const p = best.pos,
        y = p.y + (best.air || 0) + (best.a.air || 0) + (small(best) ? 0.42 : best.down > 0 ? 0.3 : 1.05);
      return { n: best, x: p.x, y, z: p.z, d: hyp(p.x - e.pos.x, p.z - e.pos.z), yaw: Math.atan2(p.x - e.pos.x, p.z - e.pos.z) };
    }
    const D = Math.min(10, range),
      oko = e === g.me && e.kind === 'owner' && o.yaw === undefined, // from the eye through the middle of the screen
      x = oko ? g.gfx.cam.position.x + Math.sin(yaw1) * (D + 5) : e.pos.x + Math.sin(yaw1) * D,
      z = oko ? g.gfx.cam.position.z + Math.cos(yaw1) * (D + 5) : e.pos.z + Math.cos(yaw1) * D;
    if (oko) return { n: null, x, y: g.W.height(x, z) + 0.5, z, d: D, yaw: Math.atan2(x - e.pos.x, z - e.pos.z) };
    return { n: null, x, y: g.W.height(x, z) + 0.3, z, d: D, yaw: yaw1 };
  };

  // The ray from the eye through the middle of the screen (ky, kp = a pellet beside it). What it meets first is hit, nothing helps
  const od = V3(),
    oc = V3(),
    KDE = [0, -0.36, 0.36];
  Z.oko = (e, ky = 0, kp = 0, max = 70) => {
    const cam = g.gfx.cam;
    oc.copy(cam.position);
    const cy = Math.cos(g.cam.yaw + ky);
    cam.getWorldDirection(od);
    const up = Math.asin(clamp(od.y, -1, 1)) + kp,
      ya = Math.atan2(od.x, od.z) + ky;
    od.set(Math.sin(ya) * Math.cos(up), Math.sin(up), Math.cos(ya) * Math.cos(up));
    const t0 = hyp(e.pos.x - oc.x, e.pos.z - oc.z) * 0.8;
    let best = null,
      bt = max,
      druh = null,
      dt_ = max,
      bl = null,
      bu = 9;
    const zkus = n => {
      if (n === e || !n.a || n.mrt || n.x.pryc || n.team?.hid) return;
      let D = n.def && n.def.o,
        q = !!n.quad || n.type === 'havet' || n.kind === 'dog',
        h = n.type === 'havet' && n.o.k === 'hnizdo' ? 1.6 : n.o?.k === 'vrana' ? (n.x.vel ? 2.2 : 0.7) : q ? (D && D.h ? D.h + (D.r || 0.1) * 1.5 : 0.95 * (n.a.size || 1)) : n.down > 0 ? 0.5 : 1.8,
        l = D && D.l ? D.l : q ? 0.6 : 0,
        r0 = n.type === 'havet' && n.o.k === 'hnizdo' ? 1.3 : n.o?.k === 'vrana' ? (n.x.vel ? 1.3 : 0.5) : q ? Math.max(0.2, D && D.r ? D.r * 1.35 : 0.3) : 0.32,
        y = n.pos.y + (n.air || 0) + (n.a.air || 0);
      if (n.type === 'havet' && n.a.big > 1.05) ((h *= n.a.big), (r0 *= n.a.big));
      for (const k of q && l > 0.5 ? KDE : [0]) {
        const x = n.pos.x + Math.sin(n.yaw) * l * k,
          z = n.pos.z + Math.cos(n.yaw) * l * k,
          t = (x - oc.x) * od.x + (z - oc.z) * od.z + (y + h / 2 - oc.y) * od.y;
        if (t < t0 || t > max) continue;
        const f = 0.05 + t * (g.ui.pc ? 0.002 : 0.006), // a thumb is thicker than a mouse
          dx = oc.x + od.x * t - x,
          dz = oc.z + od.z * t - z,
          dy = oc.y + od.y * t - y;
        // a thumb: close to the cross is enough, the nearest to it wins
        if (!g.ui.pc && !n.team && t < 55 && (n.type === 'havet' || n.type === 'polda')) {
          const u = hyp(dx, dz, dy < 0 ? dy : dy > h ? dy - h : 0) - r0,
            w = u / (0.22 + t * 0.035); // only a little help here, the picture itself is pulled to him (mod/mireni.js)
          if (w < 1 && w < bu && clear(e.pos.x, e.pos.z, x, z)) ((bu = w), (bl = { n, x, y: y + h * 0.55, z }));
        }
        if (dx * dx + dz * dz > (r0 + f) * (r0 + f) || dy < -f || dy > h + f) continue;
        if (n.team) {
          if (t < dt_) ((dt_ = t), (druh = n));
        } else if (t < bt && clear(e.pos.x, e.pos.z, x, z)) ((bt = t), (best = n));
        return;
      }
    };
    for (const n of g.npcs) if (hyp(n.pos.x - oc.x, n.pos.z - oc.z) < max) zkus(n);
    for (const n of g.ents) zkus(n);
    if (!best && bl) return { ...bl, d: hyp(bl.x - e.pos.x, bl.z - e.pos.z), yaw: Math.atan2(bl.x - e.pos.x, bl.z - e.pos.z), oko: 1 };
    // somebody hanging on you, beside the cross and under it: at arm's length you cannot miss
    if (!best) {
      let bd = 2.3;
      for (const n of g.npcs) {
        if (!n.a || n.mrt || n.x.pryc || n.zem > 0 || (n.type !== 'havet' && n.type !== 'polda') || n.klid || n.o?.k === 'hnizdo') continue;
        const d = hyp(n.pos.x - e.pos.x, n.pos.z - e.pos.z);
        if (d < bd && (d < 1 || Math.cos(Math.atan2(n.pos.x - e.pos.x, n.pos.z - e.pos.z) - g.cam.yaw) > -0.3)) ((bd = d), (best = n));
      }
      if (best) return { n: best, x: best.pos.x, y: best.pos.y + (best.a.air || 0) + 0.5, z: best.pos.z, d: bd, yaw: Math.atan2(best.pos.x - e.pos.x, best.pos.z - e.pos.z), oko: 1 };
    }
    // a friend gets it only when nobody else was meant
    if (!best && druh) ((best = druh), (bt = dt_));
    let t = bt;
    if (!best) for (t = Math.max(3, t0 + 1); t < max; t += 0.6) if (oc.y + od.y * t < g.W.height(oc.x + od.x * t, oc.z + od.z * t) + 0.05) break;
    const x = oc.x + od.x * t,
      y = oc.y + od.y * t,
      z = oc.z + od.z * t;
    return { n: best, x, y, z, d: hyp(x - e.pos.x, z - e.pos.z), yaw: Math.atan2(x - e.pos.x, z - e.pos.z), oko: 1 };
  };

  // ==================== things that fly ====================
  // kind: { mesh(data), r, g, life, spin, bounce, thru, step(g,q,dt), hit(g,q,n), wall(g,q,c), land(g,q), end(g,q) }
  g.defShot = (k, d) => {
    Z.kinds[k] = { r: 0.12, g: 9, life: 5, spin: 8, ...d };
  };
  const launchShot = (o, mine) => {
    const K = Z.kinds[o.w];
    if (!K) return null;
    const q = { ...o, K, mine, t: 0, hits: [], by: byRef(g, o.e) };
    if (K.mesh) {
      q.m = K.mesh(q.d || {}, g);
      q.m.frustumCulled = false;
      g.scene.add(q.m);
      q.m.position.set(q.x, q.y, q.z);
    }
    K.start && K.start(g, q);
    Z.shots.push(q);
    return q;
  };
  // A = result of g.aim. o: { sp speed, t flight time (a lob), up extra height, from [x,y,z], spread, d plain data }
  g.shootAt = (e, kind, A, o = {}) => {
    const K = Z.kinds[kind],
      s = Math.sin(A.yaw),
      c = Math.cos(A.yaw),
      f = o.from || [e.pos.x + s * 0.55 - c * 0.1, e.pos.y + (e.air || 0) + (small(e) ? 0.6 : 1.35), e.pos.z + c * 0.55 + s * 0.1];
    let tx = A.x,
      tz = A.z;
    const d0 = hyp(tx - f[0], tz - f[2]),
      tm = Math.max(0.08, o.t || d0 / (o.sp || 15));
    if (!A.oko && A.n && A.n.v > 0.4 && !(A.n.down > 0)) {
      // lead a walking target
      const v = A.n.v * tm * 0.85;
      tx += Math.sin(A.n.yaw) * v;
      tz += Math.cos(A.n.yaw) * v;
    }
    const sp = o.spread || 0,
      q = {
        i: Math.random().toString(36).slice(2, 8),
        w: kind,
        e: refOf(e),
        x: r2(f[0]),
        y: r2(f[1]),
        z: r2(f[2]),
        vx: r2((tx - f[0]) / tm + rnd(-sp, sp)),
        vy: r2((A.y + (A.oko ? 0 : o.up || 0) - f[1]) / tm + (K.g * tm) / 2 + rnd(-sp, sp) * 0.5),
        vz: r2((tz - f[2]) / tm + rnd(-sp, sp)),
        d: o.d,
      };
    g.send({ k: 'zbrane:s', q });
    g.emit('vystrel', { e, id: kind });
    const L = launchShot(q, 1);
    if (A.oko && L && kind !== 'h_raketa') {
      L.cil = A.n; // decided when the trigger was pulled, it only has to get there
      L.tc = A.n ? tm : 9;
      L.jen = 1;
    } else if (A.n && A.n.type === 'havet' && L) L.tg = A.n; // robots
    return L;
  };
  g.dropShot = (q, quiet) => {
    const i = Z.shots.indexOf(q);
    if (i < 0) return;
    Z.shots.splice(i, 1);
    q.m && q.m.removeFromParent();
    if (q.mine && !quiet) g.send({ k: 'zbrane:e', i: q.i, p: [r2(q.x), r2(q.y), r2(q.z)] });
    q.K.end && q.K.end(g, q);
  };
  const touch = (q, n) => {
    if (!n.a || q.hits.includes(n) || n.x.pryc || (n === q.by && q.t < 0.5)) return false;
    const s = small(n),
      r = (s ? 0.42 : 0.34) + (n.r || 0) * 0.25 + (n.fat || 0) * 0.15 + q.K.r,
      y = n.pos.y + (n.air || 0) + (n.a.air || 0);
    return hyp(n.pos.x - q.x, n.pos.z - q.z) < r && q.y > y - 0.15 - q.K.r && q.y < y + (s ? 1.0 : n.down > 0 ? 0.6 : 1.85) + q.K.r;
  };
  const flyStep = (q, dt) => {
    const K = q.K;
    q.t += dt;
    if (K.step && K.step(g, q, dt)) return; // the kind moves itself
    if (q.tg) {
      // helps the thumb: the shot bends after the one it was meant for
      const n = q.tg;
      if (!n.a || n.mrt) q.tg = null;
      else {
        const s0 = Math.max(12, hyp(q.vx, q.vy, q.vz)),
          dx = n.pos.x - q.x,
          dy = n.pos.y + (n.air || 0) + (n.a.air || 0) + 0.35 * (n.a.size || 1) - q.y,
          dz = n.pos.z - q.z,
          l = hyp(dx, dy, dz) || 1,
          k = 1 - Math.exp(-(q.w === 'h_okurka' ? 5 : 16) * dt);
        q.vx += ((dx / l) * s0 - q.vx) * k;
        q.vy += ((dy / l) * s0 - q.vy) * k;
        q.vz += ((dz / l) * s0 - q.vz) * k;
      }
    }
    if (q.cil && q.t >= q.tc) {
      const n = q.cil;
      q.cil = null;
      if (n.a && !n.mrt) K.hit(g, q, n);
      return g.dropShot(q);
    }
    q.vy -= K.g * dt;
    const sp = hyp(q.vx, q.vy, q.vz),
      n = Math.max(1, Math.ceil((sp * dt) / 0.3)),
      h = dt / n;
    for (let i = 0; i < n; i++) {
      q.x += q.vx * h;
      q.y += q.vy * h;
      q.z += q.vz * h;
      if (q.mine && K.hit && !q.jen) {
        for (const l of [g.npcs, g.ents])
          for (const b of l)
            if (touch(q, b)) {
              q.hits.push(b);
              if (K.hit(g, q, b)) return g.dropShot(q);
              if (!Z.shots.includes(q)) return;
            }
      }
      // trunks and walls
      const c = g.W.near(q.x, q.z, K.r, (Z.ob2 ||= [])).find(c => c.r > 0.12 && q.y < g.W.height(c.x, c.z) + Math.min(c.h, 5));
      if (c && q.wall !== c) {
        q.wall = c;
        if (K.wall ? K.wall(g, q, c) : !K.bounce) return g.dropShot(q);
        if (!Z.shots.includes(q)) return;
        const nx = (q.x - c.x) / (hyp(q.x - c.x, q.z - c.z) || 1),
          nz = (q.z - c.z) / (hyp(q.x - c.x, q.z - c.z) || 1),
          vn = q.vx * nx + q.vz * nz;
        if (vn < 0) {
          q.vx -= 1.7 * vn * nx;
          q.vz -= 1.7 * vn * nz;
        }
      }
      if (g.W.dist(q.x, q.z) < 0 && q.y < g.W.height(q.x, q.z) + 4 && !q.out) {
        q.out = 1;
        q.vx *= -0.4;
        q.vz *= -0.4;
      }
      const gy = g.W.height(q.x, q.z) + (K.low ?? 0.04);
      if (q.y < gy) {
        q.y = gy;
        if (K.bounce && Math.abs(q.vy) > 1.6 && (q.bn = (q.bn || 0) + 1) < 9) {
          q.vy = Math.abs(q.vy) * K.bounce;
          q.vx *= 0.8;
          q.vz *= 0.8;
          K.bump && K.bump(g, q);
        } else {
          if (!K.land || K.land(g, q) !== false) return g.dropShot(q);
          return;
        }
      }
    }
    if (q.t > K.life) return g.dropShot(q);
  };
  Z.shotStep = dt => {
    for (let i = Z.shots.length - 1; i >= 0; i--) {
      const q = Z.shots[i];
      if (!q) continue;
      flyStep(q, dt);
      if (q.m) {
        q.m.position.set(q.x, q.y, q.z);
        if (q.K.look) q.K.look(g, q, dt);
        else {
          q.m.rotation.set(q.t * q.K.spin, Math.atan2(q.vx, q.vz), 0, 'YXZ');
        }
      }
    }
  };
  Z.onShot = q => launchShot(q, 0);
  Z.onEnd = o => {
    const q = Z.shots.find(z => z.i === o.i);
    if (!q) return;
    [q.x, q.y, q.z] = o.p;
    g.dropShot(q, 1);
  };

  // ==================== one door for every hit ====================
  // o: { id, dmg, vx, vy, vz, by, noDown }. Creatures and people through g.hurt, players on their own phone.
  Z.whack = (n, o) => {
    if (!n || !n.a) return;
    const h = { dmg: 10, x: n.pos.x, z: n.pos.z, vx: 0, vy: 0, vz: 0, ...o };
    g.emit('trefa', { by: o.by, n, id: o.id });
    if (o.by && o.by.team === g.team0 && o.by.mine) g.prog(g.team0, 'trefa');
    if (n.team && !n.mine) {
      g.send({ k: 'zbrane:h', r: refOf(n), h: { id: h.id, stav: h.stav, dmg: h.dmg, vx: r2(h.vx), vy: r2(h.vy), vz: r2(h.vz) }, b: o.by ? refOf(o.by) : 0 });
      return h;
    }
    if (n.team && g.hony && o.by && o.by.team && g.hony.pritel(g, n, h)) return h;
    if (n.team) {
      // a player who has been hit is left alone for a while, pranks must stay funny
      if (g.time < (n.zbSafe || 0)) return h;
      n.zbSafe = g.time + 2.2;
      g.emit('hurt', Object.assign(h, { n }));
      if (!h.done) h.vy > 1 ? Z.fly(n, h.vx, h.vy, h.vz) : g.fall(n, 1.3, h.vx, h.vz);
      return h;
    }
    const was = n.down > 0;
    // hitting people with things is worse than bumping into them (policajti)
    if (!was && isPerson(n) && o.by && o.by.team === g.team0) g.crime?.(0.35, 'zbran', n.pos);
    g.hurt(n, h);
    if (!h.done && n.type !== 'potvora' && !was && h.vy > 2) Z.apply(n, 'fly', { x: r2(h.vx), y: r2(h.vy), z: r2(h.vz) });
    return h;
  };
  Z.onHit = o => {
    const n = byRef(g, o.r);
    if (n && n.mine) Z.whack(n, { ...o.h, by: byRef(g, o.b) });
  };

  // ==================== long effects on somebody (statue, carried away, in a bale…) ====================
  // Z.defEff('zlato', (g, n, a) => {}) runs only on the phone that moves the target. Z.apply(n, 'zlato', args) from anywhere.
  Z.defEff = (k, f) => (Z.eff[k] = f);
  Z.apply = (n, k, a = {}) => {
    if (!n) return;
    if (mineToMove(g, n)) Z.eff[k](g, n, a);
    else g.send({ k: 'zbrane:f', r: refOf(n), f: k, a });
  };
  Z.onEff = o => {
    const n = byRef(g, o.r);
    if (n && mineToMove(g, n) && Z.eff[o.f]) Z.eff[o.f](g, n, o.a || {});
  };

  // A body in the air. telo has the real one (g.launch with four arguments), until then a plain arc.
  Z.fly = (n, vx, vy, vz) => {
    if (g.launch && g.launch.length > 1) return g.launch(n, vx, vy, vz);
    const T = (vy * 2) / 11 + 1.5;
    if (n.team) {
      if (!(n.down > 0)) g.fall(n, T, 0, 0);
      n.vx = vx;
      n.vz = vz;
      n.vy = vy;
      n.air = Math.max(n.air || 0, 0.05);
      return;
    }
    if (!(n.down > 0)) {
      n.fall(T, vx, vz);
      g.send({ k: 'x', t: 'fall', i: n.i, vx, vz });
    }
    n.down = T;
    if (n.a) n.a.fallT = T;
    n.ballT = undefined;
    const f = { y: 0.02, vx, vy, vz };
    n.ov = (n, dt) => {
      if (n.carried || n.x.zs) return false;
      f.vy -= 11 * dt;
      f.y += f.vy * dt;
      n.pos.x += f.vx * dt;
      n.pos.z += f.vz * dt;
      g.W.collide(n.pos, n.r, f.y > 1.2 ? 1 : 0);
      n.v = 0;
      if (f.y <= 0) {
        delete n.x.za;
        n.ov = null;
        n.vx = f.vx * 0.5;
        n.vz = f.vz * 0.5;
        fx('bum', { x: n.pos.x, z: n.pos.z, vol: 0.6 });
        g.parts.dust(n.pos.x, n.pos.z, 9);
        return false;
      }
      n.x.za = r2(f.y);
      return true;
    };
  };
  Z.defEff('fly', (g, n, a) => Z.fly(n, a.x, a.y, a.z));
  // height of people in the air, and people and players who are down in the sewer, the same on every phone
  Z.airStep = () => {
    for (const n of g.npcs)
      if (n.a) {
        if (n.x.za || n.a.zbA) {
          n.a.air = n.x.za || 0;
          n.a.zbA = n.x.za ? 1 : 0;
        }
        if (n.x.zs || n.a.zbS) {
          n.a.mesh.visible = !n.x.zs;
          n.a.zbS = n.x.zs;
        }
      }
    for (const e of g.ents)
      if (e.x.zs || e.a.zbS) {
        e.a.mesh.visible = !e.x.zs;
        if (e.x.zs && e.kind === 'owner') e.team.mug.visible = false;
        e.a.zbS = e.x.zs;
      }
  };

  // ==================== the deck: what is in the owner's hands ====================
  g.defArm = d => {
    Z.arms = Z.arms.filter(a => a.id !== d.id);
    Z.arms.push({ order: 10, range: 18, ...d });
    Z.arms.sort((a, b) => a.order - b.order);
  };
  const deck = t => {
    const l = [];
    if (WEAPONS[t.guns.$a]) l.push('own');
    for (const a of Z.arms) if (a.has(t)) l.push(a.id);
    if (WEAPONS[t.guns.$b]) l.push('dog');
    return l;
  };
  // what the button does now: { arm } a thing of a colleague, { w } own weapon, or null
  g.arm = (t = g.team0) => {
    const l = deck(t);
    if (!l.length) return null;
    if (!l.includes(Z.sel) || Z.sel === 'dog') Z.sel = l.includes('own') ? 'own' : l[0];
    if (Z.sel === 'own') return { w: WEAPONS[t.guns.$a] };
    if (Z.sel === 'dog') return { w: WEAPONS[t.guns.$b], far: 1 };
    return { arm: Z.arms.find(a => a.id === Z.sel) };
  };
  // the dog carries the spare one, so it can be taken only when he stands next to you
  const dogNear = t => t.owner.dist(t.dog) < 3.4 && !t.dog.thr;
  g.armNext = (d = 1) => {
    const t = g.team0;
    if (g.role === 'dog' || t.owner.down > 0) return;
    const l = deck(t);
    if (!l.length) return;
    if (l.length === 1) {
      if (l[0] === 'own') g.setGun(t.gun ? null : t.guns.$a);
      return;
    }
    const i = l.indexOf(Z.sel),
      to = l[(i + d + l.length) % l.length];
    if (to === 'dog') {
      if (!dogNear(t)) {
        Z.pat = 0.9; // he reaches for the dog's back and there is nobody
        fx('svist', { vol: 0.4 });
        if (every('zbdog', 25)) g.bubble(t.owner, g.zbT.unesl, { force: 1 });
        // skip it, so that the wheel does not get stuck
        const nx = l[(i + 2 * d + l.length * 2) % l.length];
        if (nx !== 'dog') Z.sel = nx;
        g.setGun(Z.sel === 'own' ? t.guns.$a : null);
        return;
      }
      [t.guns.$a, t.guns.$b] = [t.guns.$b, t.guns.$a];
      Z.sel = 'own';
      g.setGun(t.guns.$a);
      fx('klik');
      g.sendTeam(t);
      g.save();
      return;
    }
    Z.sel = to;
    g.setGun(to === 'own' ? t.guns.$a : null);
  };
  g.armMany = () => g.role !== 'dog' && deck(g.team0).length > 1;
  g.armPick = i => {
    const l = deck(g.team0);
    if (!l[i] || l[i] === Z.sel) return;
    if (l[i] === 'dog') Z.sel = l[(i - 1 + l.length) % l.length];
    else Z.sel = l[(i - 1 + l.length) % l.length];
    g.armNext(1);
  };
  // draw it or put it on the back
  g.setGun = id => {
    const t = g.team0;
    if (t.gun === id) return;
    const w = WEAPONS[t.gun];
    if (w && w.away) w.away(g, t, stOf(t, w.id));
    t.gun = id || null;
    Z.idle = 0;
    Z.fire = 0;
    fx(id ? 'klik' : 'svist', { vol: 0.4 });
    const n = WEAPONS[id];
    if (n && n.out) n.out(g, t, stOf(t, id));
    g.sendTeam(t);
    g.save();
  };
  // a fresh bag jumps into the hands when no weapon is drawn (called by its owner, or by itself when it is the only thing)
  g.armTake = id => {
    if (!g.team0.gun) Z.sel = id;
  };
  // what the button shows. off = nothing to do with it now, the phone does not draw it at all
  g.armHud = t => {
    if (g.role === 'dog') return null;
    const c = g.arm(t);
    if (!c) return null;
    const o = c.arm ? c.arm.show(t) : { i: c.w.i, n: c.w.act || 'BUM', ...(c.w.show ? c.w.show(g, t, stOf(t, c.w.id)) : {}) };
    o.off = !Z.fire && Z.idle > 3 && !(Z.A && Z.A.n) && !o.keep;
    return o;
  };
  // on a PC the left mouse button throws only what is really in the hands
  g.armOut = () => {
    const t = g.team0;
    if (g.role === 'dog' || g.tug || g.duel || g.mode) return false;
    const c = g.arm(t);
    return !!c && (c.arm ? !!(Z.A && Z.A.n) : !!t.gun);
  };
  const ready = e => e.down <= 0 && !g.paused && !g.tug && !g.dlg && !e.team.sp && (e.a.mode === 'stand' || !e.a.mode);
  g.fireDown = () => {
    const t = g.team0,
      e = t.owner,
      c = g.arm(t);
    if (!c || g.role === 'dog') return;
    Z.idle = 0;
    if (c.arm) {
      if (!ready(e)) return;
      const A = g.aim(e, c.arm.range);
      e.yaw = A.yaw;
      Z.fire = c.arm.hold ? 1 : 0;
      c.arm.fire(g, e, A);
      return;
    }
    g.zbFire(t, 1);
    // pressed while it was being loaded: goes on by itself when it is ready
    if (WEAPONS[t.guns.$a]?.hold && t.gun) Z.fire = 1;
  };
  g.fireUp = () => {
    const t = g.team0;
    if (!Z.fire) return;
    Z.fire = 0;
    const c = g.arm(t);
    if (!c) return;
    if (c.arm) c.arm.up && c.arm.up(g, t.owner);
    else if (c.w.up) c.w.up(g, t.owner, stOf(t, c.w.id));
  };
  // fire the drawn weapon of a pair whose owner lives on this phone; a robot owner calls it too, with his own direction
  g.zbFire = (t, human, o = {}) => {
    const e = t.owner,
      id = t.guns.$a,
      w = WEAPONS[id];
    if (!w || !e.mine) return false;
    const st = stOf(t, id);
    if (!ready(e) && !(w.lying && e.down <= 0 && !e.team.sp)) return false;
    if (t.gun !== id) {
      if (human) g.setGun(id);
      else {
        t.gun = id;
        g.sendTeam(t);
      }
    }
    Z.idle = 0;
    if (g.time < (st.cd || 0)) return false;
    if (w.empty && w.empty(g, t, st)) return false;
    const A = g.aim(e, w.range || 18, { cone: w.cone, ...(w.aim || {}), ...o });
    if (w.turn !== 0) e.yaw = A.yaw;
    st.cd = g.time + (w.cd || 0.6);
    if (w.hold && human) Z.fire = 1;
    w.fire(g, e, A, st, human);
    return true;
  };
  // message of one weapon to the other phones: lands in def.msg[name](g, team, o)
  Z.say = (t, name, o = {}) => g.send({ k: 'zbrane:w', t: t.id, w: t.gun || t.guns.$a, n: name, ...o });
  Z.sayW = (t, w, name, o = {}) => g.send({ k: 'zbrane:w', t: t.id, w, n: name, ...o });

  // ==================== the ring under the target ====================
  const N = 26,
    ringG = new T.BufferGeometry(),
    P = new Float32Array(N * 6 * 3),
    C = new Float32Array(N * 6 * 4);
  ringG.setAttribute('position', new T.BufferAttribute(P, 3));
  ringG.setAttribute('iCol', new T.BufferAttribute(C, 4));
  const ring = (Z.ring = new T.Mesh(
    ringG,
    new T.ShaderMaterial({
      glslVersion: T.GLSL3,
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide,
      blending: T.CustomBlending,
      blendSrc: T.SrcAlphaFactor,
      blendDst: T.OneMinusSrcAlphaFactor,
      blendSrcAlpha: T.ZeroFactor,
      blendDstAlpha: T.OneFactor,
      polygonOffset: true,
      polygonOffsetFactor: -3,
      polygonOffsetUnits: -6,
      uniforms: withU({}),
      vertexShader: RING_V,
      fragmentShader: 'precision highp float; in vec4 c; out vec4 o; void main(){ o=c; }',
    }),
  ));
  ring.frustumCulled = false;
  ring.renderOrder = 61;
  ring.visible = false;
  g.scene.add(ring);
  const ringAt = (x, z, r, k) => {
    let j = 0,
      m = 0;
    const put = (a, q) => {
      const px = x + Math.sin(a) * q,
        pz = z + Math.cos(a) * q;
      P[j++] = px;
      P[j++] = G.height(px, pz) + 0.04;
      P[j++] = pz;
      C[m++] = 1.6;
      C[m++] = 1.35;
      C[m++] = 0.75;
      C[m++] = k;
    };
    for (let i = 0; i < N; i++) {
      const a = (i / N) * 6.2832,
        b = ((i + 0.62) / N) * 6.2832;
      put(a, r);
      put(b, r);
      put(b, r + 0.07);
      put(a, r);
      put(b, r + 0.07);
      put(a, r + 0.07);
    }
    ringG.attributes.position.needsUpdate = ringG.attributes.iCol.needsUpdate = true;
  };
  Z.markStep = dt => {
    const t = g.team0,
      c = g.role !== 'dog' && !g.paused && g.arm(t),
      on = c && !c.far && (c.arm || c.w.mark !== 0);
    if (!on || t.owner.down > 0) {
      ring.visible = false;
      Z.A = null;
      return;
    }
    if (every('zbaim', 0.09)) Z.A = g.aim(t.owner, c.arm ? c.arm.range : c.w.range || 18, c.arm ? {} : { cone: c.w.cone, ...(c.w.aim || {}) });
    const n = Z.A && Z.A.n;
    ring.visible = !!(n && n.a) && (Z.idle < 9 || !!t.gun);
    if (n) ringAt(n.pos.x, n.pos.z, (small(n) ? 0.5 : 0.42) + (n.r || 0) * 0.4 + Math.sin(g.time * 7) * 0.03, 0.85);
  };

  // ==================== holding things ====================
  // place a mesh relative to a bone: offset and rotation are given in the pose of the standing figure (z forward, y up)
  Z.stick = (m, a, bone, ox, oy, oz, rot, k = 1) => {
    const r = a.rig,
      i = a.ix[bone];
    q1.copy(r.wq[i]).multiply(q2.copy(r.bq[i]).invert());
    m.position.set(ox, oy, oz).applyQuaternion(q1).add(r.wp[i]);
    m.quaternion.copy(q1).multiply(q2.setFromEuler(e1.set(rot[0], rot[1], rot[2], 'YXZ')));
    m.scale.setScalar(k);
    if (a.big !== 1) {
      // giant after a pill
      m.position.sub(a.pos).multiplyScalar(a.big).add(a.pos);
      m.scale.multiplyScalar(a.big);
    }
  };
  // The hook into the skeleton: arms are bent after the walk was computed and before the face, so nothing trembles or lags.
  const hookArms = a => {
    if (a.zbHook) return;
    a.zbHook = 1;
    const f = a.doFace;
    a.doFace = function (dt) {
      if (this.zbArms) this.zbArms(this, dt);
      f.call(this, dt);
    };
  };
  Z.hookArms = hookArms;
  // twist of the upper body, then both hands reach for points in the world
  Z.twist = (a, y, x = 0) => {
    const r = a.rig;
    if (Math.abs(y) + Math.abs(x) < 0.01) return;
    q3.setFromAxisAngle(UP, a.yaw);
    for (const b of ['Spine', 'Spine1', 'Spine2']) {
      const i = a.ix[b];
      r.fkOne(i);
      q1.setFromEuler(e1.set(x / 3, y / 3, 0, 'YXZ'));
      q1.premultiply(q3).multiply(q2.copy(q3).invert());
      r.setWorldQ(i, q1.multiply(r.wq[i]).clone());
    }
    r.fk(4);
  };
  Z.reach = (a, side, p, out = 0.8) => {
    const r = a.rig,
      ix = a.ix,
      s = side === 'L' ? 1 : -1;
    q1.setFromAxisAngle(UP, a.yaw);
    v3.copy(p);
    // the palm, not the wrist, should touch the point
    v2.copy(p).sub(r.wp[ix[side + 'UpperArm']]);
    const l = v2.length() || 1;
    v3.addScaledVector(v2, -0.06 / l);
    ik2(r, ix[side + 'UpperArm'], ix[side + 'Forearm'], ix[side + 'Hand'], v3, v1.set(s * out, -0.7, -0.35).applyQuaternion(q1));
  };
  // point in the frame of the body: x to his left, y up from the ground, z forward
  Z.at = (a, x, y, z, o = V3()) => {
    const s = Math.sin(a.yaw),
      c = Math.cos(a.yaw);
    return o.set(a.pos.x + c * x + s * z, a.pos.y + (a.air || 0) + y * (a.H.leg || 1), a.pos.z - s * x + c * z);
  };
  Z.turn = (a, m, pitch, yaw, roll) => m.quaternion.setFromAxisAngle(UP, a.yaw).multiply(q2.setFromEuler(e1.set(pitch, yaw, roll, 'YXZ')));

  const mesh = (t, id) => {
    const M = (t.zmesh ||= {});
    if (!M[id]) {
      const m = (M[id] = WEAPONS[id].mesh(g, upg(g, id)));
      m.userData.keep = 1;
      m.traverse(q => (q.frustumCulled = false));
      g.scene.add(m);
    }
    return M[id];
  };
  Z.meshOf = mesh;
  // after all poses are done: the weapon on the back, the spare one on the dog
  const drawAll = (t, dt) => {
    const o = t.owner,
      d = t.dog,
      A = t.guns.$a,
      B = t.guns.$b,
      far = o.dist(g.cam.p) > 60 && d.dist(g.cam.p) > 60;
    for (const id in t.zmesh || {}) if ((id !== A && id !== B) || far) t.zmesh[id].visible = false;
    if (far) return;
    hookArms(o.a);
    const w = WEAPONS[A];
    if (w) {
      const m = mesh(t, A),
        up = t.gun === A && o.down <= 0 && o.a.mode === 'stand';
      // a gun fades with the body that holds it
      m.visible = o.a.mesh.visible && !(o.a.mesh.material.uniforms.uFade?.value < 0.45) && !(w.gone && w.gone(g, t, stOf(t, A)));
      if (!up) {
        o.a.zbArms = null;
        const b = w.back || [0, 0.02, -0.2, 0, 0, 0.6, 0.9];
        Z.stick(m, o.a, 'Spine2', b[0], b[1] - 0.12, b[2] - (o.fat || 0) * 0.1, [b[3], b[4], b[5]], b[6]);
        w.carry && w.carry(g, t, m, stOf(t, A), dt);
      }
    } else o.a.zbArms = null;
    const s = WEAPONS[B];
    if (s) {
      const m = mesh(t, B),
        b = s.dogBack || s.back || [0, 0.02, -0.2, 0, 0, 0.6, 0.9];
      m.visible = !Z.WG?.[B] && d.a.mesh.visible && !(s.gone && s.gone(g, t, stOf(t, B)));
      // a man on all fours has his back up, a real dog has a chest bone
      if (d.a.human) Z.stick(m, d.a, 'Spine1', b[0], b[1] + 0.05, b[2] - 0.02 - (d.fat || 0) * 0.12, [b[3], b[4], b[5]], b[6]);
      else {
        m.position.set(d.pos.x, d.pos.y + d.air + d.a.by + d.a.H.r + 0.06, d.pos.z);
        m.quaternion.setFromAxisAngle(UP, d.yaw).multiply(q2.setFromEuler(e1.set(-1.57 + b[3], b[4], b[5], 'YXZ')));
        m.scale.setScalar(b[6] * 0.7);
      }
      s.carry && s.carry(g, t, m, stOf(t, B), dt, 1);
    }
  };
  // arms of the drawn weapon are bent inside the pose of the owner
  Z.poseStep = () => {
    for (const t of g.teams) {
      const w = drawn(t),
        a = t.owner.a;
      // only the drawn one is seen: the others would stay hanging in the air where he last held them
      for (const id in t.zmesh || {}) t.zmesh[id].visible = !!w && id === w.id && a.mode === 'stand' && !(t.owner.down > 0) && a.mesh.visible && !(a.mesh.material.uniforms.uFade?.value < 0.45);
      if (!w || t.guns.$a !== w.id) {
        if (a.zbArms) a.zbArms = null;
        continue;
      }
      hookArms(a);
      a.zbArms = (a, dt) => {
        if (a.mode !== 'stand' || t.owner.down > 0) return;
        const m = mesh(t, w.id);
        w.pose(g, t, a, m, stOf(t, w.id), dt);
        if (a.big !== 1) {
          m.position.sub(a.pos).multiplyScalar(a.big).add(a.pos);
          m.scale.setScalar(a.big);
        }
      };
    }
  };
  const dl = g.drawLeash;
  g.drawLeash = function (t, dt) {
    dl.call(this, t, dt);
    drawAll(t, dt);
    if (t === this.teams[0]) Z.airStep();
  };
  const rt = g.removeTeam;
  g.removeTeam = function (t) {
    for (const id in t.zmesh || {}) t.zmesh[id].removeFromParent();
    t.zmesh = {};
    rt.call(this, t);
  };

  // ==================== moving a player somewhere he does not walk by himself ====================
  // e.ovz = (e, dt, g) => true: a hole, a bale, pigeons… takes him over. Only on the phone where he lives.
  for (const k of ['moveOwner', 'moveDog']) {
    const f = g[k];
    g[k] = function (e, dt) {
      if (e.ovz) {
        if (e.ovz(e, dt, g)) {
          e.sp = 0;
          return;
        }
        e.ovz = null;
      }
      f.call(this, e, dt);
    };
  }

  // ==================== own ground objects seen by everybody (covers, rakes, bells…) ====================
  // kind: { mesh(d), step(g, q, dt), place(g, q) }
  Z.items = [];
  Z.ik = {};
  Z.defItem = (k, d) => (Z.ik[k] = d);
  Z.put = (k, x, z, d = {}, id, quiet) => {
    if (id && Z.items.some(q => q.id === id)) return;
    const K = Z.ik[k],
      q = { id: id || Math.random().toString(36).slice(2, 8), k, K, x, z, pos: V3(x, g.W.height(x, z), z), d, t: 0 };
    if (K.mesh) {
      q.m = K.mesh(d, g);
      q.m.traverse(m => (m.frustumCulled = false));
      g.scene.add(q.m);
      q.m.position.copy(q.pos);
      q.m.rotation.y = d.yaw || 0;
    }
    Z.items.push(q);
    K.place && K.place(g, q);
    if (!quiet) g.send({ k: 'zbrane:i', i: q.id, w: k, x: r2(x), z: r2(z), d });
    return q;
  };
  Z.take = (q, quiet) => {
    const i = Z.items.indexOf(q);
    if (i < 0) return false;
    Z.items.splice(i, 1);
    q.m && q.m.removeFromParent();
    q.K.gone && q.K.gone(g, q);
    if (!quiet) g.send({ k: 'zbrane:j', i: q.id });
    return true;
  };
  Z.itemNear = (e, k, r) => {
    let b = null,
      bd = r;
    for (const q of Z.items) {
      if (q.k !== k || q.lock > 0) continue;
      const d = hyp(q.x - e.pos.x, q.z - e.pos.z);
      if (d < bd) {
        bd = d;
        b = q;
      }
    }
    return b;
  };

  // ==================== a thing in the dog's mouth, for all phones: e.x.zt = key ====================
  Z.mouth = {};
  const inMouth = (t, dt) => {
    const e = t.dog,
      k = e.x.zt;
    if (e.ztk !== k) {
      e.ztk = k;
      e.ztm && e.ztm.removeFromParent();
      e.ztm = null;
      if (k && Z.mouth[k]) {
        e.ztm = Z.mouth[k].mesh(g);
        e.ztm.traverse(m => (m.frustumCulled = false));
        g.scene.add(e.ztm);
      }
    }
    if (!e.ztm) return;
    const K = Z.mouth[k],
      p = e.a.mouth(v1),
      s = Math.sin(e.yaw + (e.a.headY || 0)),
      c = Math.cos(e.yaw + (e.a.headY || 0)),
      f = K.f ?? 0.05;
    e.ztm.position.set(p.x + s * f, p.y + (K.y ?? -0.02), p.z + c * f);
    const R = K.rot || [0, 0, 0];
    e.ztm.rotation.set(R[0] + Math.sin(g.time * 9) * 0.1 * Math.min(1, e.v || 0), e.yaw + R[1], R[2], 'YXZ');
    e.ztm.visible = e.a.mesh.visible;
  };
  Z.mouthStep = dt => {
    for (const t of g.teams) inMouth(t, dt);
  };

  // ==================== later, in the time of the game ====================
  Z.lt = [];
  Z.later = (s, f) => Z.lt.push({ t: g.time + s, f });

  // ==================== every frame ====================
  Z.step = dt => {
    for (let i = Z.lt.length - 1; i >= 0; i--) if (g.time >= Z.lt[i].t) Z.lt.splice(i, 1)[0].f();
    const t = g.team0;
    Z.idle += dt;
    // a fresh bag from the dog is on top as long as no weapon is drawn
    for (const a of Z.arms) {
      const c = a.has(t) ? a.show(t).c || 1 : 0;
      if (c > (a.c0 || 0)) g.armTake(a.id);
      a.c0 = c;
    }
    if (Z.pat > 0) Z.pat -= dt;
    // the owner lets go of the weapon when he does not need it, so that he has a hand for his beer
    if (t.gun && !Z.fire && t.owner.ctl === 'me' && Z.idle > (WEAPONS[t.gun]?.stay || 22)) g.setGun(null);
    if (t.gun && (t.sp || g.tug) && t.owner.mine) g.setGun(null);
    if (Z.fire) {
      const c = g.arm(t),
        e = t.owner;
      if (!c || g.role === 'dog' || g.paused) Z.fire = 0;
      else if (c.arm) c.arm.hold && c.arm.held && c.arm.held(g, e, dt);
      else if (c.w.held) {
        Z.idle = 0;
        c.w.held(g, e, stOf(t, c.w.id), dt);
      }
    }
    for (const q of g.teams) for (const id of [q.guns.$a, q.guns.$b]) if (WEAPONS[id] && WEAPONS[id].step) WEAPONS[id].step(g, q, stOf(q, id), dt, id === q.guns.$b);
    Z.shotStep(dt);
    for (let i = Z.items.length - 1; i >= 0; i--) {
      const q = Z.items[i];
      q.t += dt;
      if (q.lock > 0) q.lock -= dt;
      q.K.step && q.K.step(g, q, dt);
    }
    Z.poseStep();
    Z.mouthStep(dt);
    Z.markStep(dt);
  };
  return Z;
}
export { r2, U };
