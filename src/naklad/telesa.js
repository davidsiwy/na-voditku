// Physics of big things and the bodies that push, pull, carry and ride them.
// One phone computes a thing (o.au), the others follow its messages. Holding is written on the body (e.x.hl), never sent on its own.
import * as T from 'three';
import { clamp, damp, wrap, V3 } from '../actors.js';
import { Leash } from '../leash.js';
import { fx, every } from '../audio.js';
import { KINDS, thingGeo, thingMat } from './veci.js';
import { snd } from './zvuky.js';
import { SPECIAL } from './zvyky.js';

const hyp = Math.hypot,
  GR = 22, // hills in the park are gentle, so gravity along them is stronger than real
  F_OWNER = 410,
  F_DOG = 400,
  ROPE = 1.9,
  RIDE = 4.1, // from this speed nobody can keep up on foot
  r2 = v => Math.round(v * 100) / 100;
const prefixes = [];
export const defHaul = (key, fn) => prefixes.push([key, fn]);
const made = {};
export function kindOf(kind) {
  if (KINDS[kind]) return KINDS[kind];
  if (made[kind]) return made[kind];
  for (const [p, fn] of prefixes)
    if (kind === p || (p.endsWith(':') && kind.startsWith(p))) {
      const d = typeof fn === 'function' ? fn(kind.slice(p.length)) : fn;
      if (d) return (made[kind] = { size: [0.9, 0.9, 0.9], mu: d.move === 'roll' ? [0.07, 0.035, 0.6] : [0.46, 0.2], roll: d.move === 'roll' ? (d.size ? d.size[1] / 2 : 0.45) : 0, carry: d.move === 'carry' || (d.kg || 99) < 60 ? 1 : 0, frag: 0.8, kg: 90, v: 500, n: 'Něco', ...d });
    }
  return KINDS.vana;
}
const qT = new T.Quaternion(),
  qY = new T.Quaternion(),
  qL = new T.Quaternion(),
  UP = new T.Vector3(0, 1, 0),
  XX = new T.Vector3(1, 0, 0),
  ZZ = new T.Vector3(0, 0, 1),
  nv = new T.Vector3(),
  p3 = new T.Vector3(),
  p4 = new T.Vector3();

export class Haul {
  constructor(g, o) {
    const D = (this.D = kindOf(o.kind));
    Object.assign(this, { g, id: o.id, kind: o.kind, x: o.x, z: o.z, y: 0, yaw: o.yaw || 0, vx: o.vx || 0, vz: o.vz || 0, w: 0, rot: 0, up: 0, vy: 0, kg: o.kg ?? D.kg, v: o.v ?? D.v, mul: o.mul ?? 1, why: o.why || [], ok: o.ok ?? 1, by: 0, au: o.au || 0, sp: o.sp, xs: o.xs || {}, lx: 0, lz: 0, lvx: 0, lvz: 0, pos: V3(), guests: [], hold: [], ride: [], rest: 0 });
    this.obj = new T.Group();
    if (D.mesh) this.inner = D.mesh();
    else {
      this.inner = new T.Mesh(thingGeo(o.kind, this.stage()), thingMat());
      this.inner.layers.enable(2);
    }
    this.obj.add(this.inner);
    g.scene.add(this.obj);
    // three or fewer circles along the longer side stand for its body
    const [w, , l] = D.size,
      a = Math.max(w, l),
      b = Math.min(w, l),
      n = a / b > 2.6 ? 4 : a / b > 1.35 ? 2 : 1,
      r = b / 2;
    this.cs = Array.from({ length: n }, (_, i) => {
      const q = n === 1 ? 0 : -(a / 2 - r) + (i / (n - 1)) * (a - 2 * r);
      return w > l ? [q, 0, r] : [0, q, r];
    });
    this.I = ((w * w + l * l) / 12) * 1.5; // per kilogram
    this.place();
  }
  stage() {
    return this.ok > 0.8 ? 0 : this.ok > 0.55 ? 1 : this.ok > 0.3 ? 2 : 3;
  }
  restage() {
    const s = this.stage();
    if (s === this.st || this.D.mesh) return;
    this.st = s;
    this.inner.geometry = thingGeo(this.kind, s);
  }
  // local x (right), z (front) -> world
  wx(a, b) {
    return this.x + Math.cos(this.yaw) * a + Math.sin(this.yaw) * b;
  }
  wz(a, b) {
    return this.z - Math.sin(this.yaw) * a + Math.cos(this.yaw) * b;
  }
  local(x, z) {
    const dx = x - this.x,
      dz = z - this.z,
      s = Math.sin(this.yaw),
      c = Math.cos(this.yaw);
    return [dx * c - dz * s, dx * s + dz * c];
  }
  speed() {
    return hyp(this.vx, this.vz);
  }
  // distance of a point from the edge of the thing, minus inside
  gap(x, z) {
    const [a, b] = this.local(x, z),
      [w, , l] = this.D.size,
      qx = Math.abs(a) - w / 2,
      qz = Math.abs(b) - l / 2;
    return hyp(Math.max(qx, 0), Math.max(qz, 0)) + Math.min(Math.max(qx, qz), 0);
  }
  handle(side, o = p3) {
    const D = this.D,
      l = D.roll ? 0.1 : D.size[2] / 2;
    o.set(this.wx(0, side * l), 0, this.wz(0, side * l));
    o.y = this.y + this.up + Math.min(0.5, D.size[1] * 0.45);
    return o;
  }
  place() {
    const W = this.g.W,
      D = this.D,
      e = 0.6;
    this.y = W.height(this.x, this.z);
    this.pos.set(this.x, this.y + this.up, this.z);
    const o = this.obj;
    o.position.copy(this.pos);
    nv.set(W.height(this.x - e, this.z) - W.height(this.x + e, this.z), 2 * e, W.height(this.x, this.z - e) - W.height(this.x, this.z + e)).normalize();
    if (this.up > 0.6) nv.set(0, 1, 0);
    qT.setFromUnitVectors(UP, nv);
    qY.setFromAxisAngle(UP, this.yaw);
    o.quaternion.copy(qT).multiply(qY);
    // lean: the body sways against its own acceleration
    o.quaternion.multiply(qL.setFromAxisAngle(ZZ, -this.lx)).multiply(qL.setFromAxisAngle(XX, this.lz));
    const i = this.inner;
    if (D.roll) {
      const r = D.roll;
      i.position.set(0, r, 0).applyAxisAngle(XX, 0);
      i.quaternion.setFromAxisAngle(XX, this.rot);
      p4.set(0, -r, 0).applyQuaternion(i.quaternion);
      i.position.add(p4);
    }
    const shake = this.shake || 0;
    if (shake) i.rotation.z = Math.sin(this.g.time * 47) * 0.035 * shake;
  }
  kill() {
    this.obj.removeFromParent();
    if (this.extra) for (const m of this.extra) m.removeFromParent();
    if (this.D.mesh) this.inner.traverse?.(m => m.geometry && !m.geometry.shared && m.geometry.dispose());
  }
}

const load = o => o.kg + o.guests.length * 28;
export const hauls = {
  mineId(g) {
    return g.net ? g.net.id : 0;
  },
  // does this phone compute the thing? the host looks after things whose phone went away
  auth(g, o) {
    const me = this.mineId(g);
    if (!g.net) return true;
    if (o.au === me) return true;
    if (g.simHost() && !g.net.peers.has(o.au)) {
      o.au = me;
      return true;
    }
    return false;
  },
  find(g, id) {
    return id ? g.hauls.find(o => o.id === id) : null;
  },
  // ---------- hands and teeth ----------
  near(g, e, r = 0.95) {
    let b = null,
      bd = r;
    for (const o of g.hauls) {
      if (o.done || o.car || Math.abs(o.x - e.pos.x) > 4 || Math.abs(o.z - e.pos.z) > 4) continue;
      const d = o.gap(e.pos.x, e.pos.z);
      if (d < bd) {
        bd = d;
        b = o;
      }
    }
    return b;
  },
  grab(g, e, o) {
    if (e.x.hl || o.done) return;
    e.x.hl = o.id;
    e.x.hx = e.x.hz = 0;
    e.hT = g.time;
    const [a, b] = o.local(e.pos.x, e.pos.z),
      [w, , l] = o.D.size;
    if (e.kind === 'dog') {
      e.x.hs = b >= 0 ? 1 : -1;
      fx('kousnuti', { x: e.pos.x, z: e.pos.z, vol: 0.6 });
      e.run = 0;
      e.a.spin = 0;
    } else {
      if (o.D.carry && !o.hold.some(q => q.kind === 'owner')) {
        e.x.hc = 1; // lifted above the head
        fx('svist', { x: e.pos.x, z: e.pos.z, vol: 0.5 });
      } else {
        // the nearest spot on the edge: that is where the hands stay
        const qx = Math.abs(a) - w / 2,
          qz = Math.abs(b) - l / 2;
        if (qx > qz) e.hg = [(Math.sign(a) * w) / 2, clamp(b, -l / 2 + 0.2, l / 2 - 0.2), Math.sign(a) || 1, 0];
        else e.hg = [clamp(a, -w / 2 + 0.2, w / 2 - 0.2), (Math.sign(b) * l) / 2, 0, Math.sign(b) || 1];
      }
      fx('klik', { x: e.pos.x, z: e.pos.z, vol: 0.5 });
    }
    // whoever comes first computes it; while somebody already holds it, it stays where it is
    if (!o.hold.some(q => q !== e && q.x.hl === o.id)) this.claim(g, o);
    if (e.team === g.team0) o.by = e.team.id;
  },
  claim(g, o) {
    const me = this.mineId(g);
    if (!g.net || o.au === me) return;
    o.au = me;
    g.send({ k: 'naklad:au', id: o.id, x: r2(o.x), z: r2(o.z), yaw: r2(o.yaw), vx: r2(o.vx), vz: r2(o.vz) });
  },
  drop(g, e, thrown) {
    const o = this.find(g, e.x.hl);
    if (o && e.x.hc) {
      o.car = null;
      if (this.auth(g, o)) {
        const s = thrown ? 3.2 : 0.4;
        o.vx = e.vx + Math.sin(e.yaw) * s;
        o.vz = e.vz + Math.cos(e.yaw) * s;
        o.vy = thrown ? 1.6 : 0;
        o.by = e.team.id;
      } else g.send({ k: 'naklad:hod', id: o.id, vx: r2(e.vx + Math.sin(e.yaw) * 3), vz: r2(e.vz + Math.cos(e.yaw) * 3) });
    }
    if (e.x.rd && o) {
      e.vx = o.vx * 0.7;
      e.vz = o.vz * 0.7;
      e.pos.x += Math.cos(o.yaw) * 0.8;
      e.pos.z -= Math.sin(o.yaw) * 0.8;
      if (o.speed() > 3.2 && !(e.down > 0)) {
        e.air = 0.3;
        g.fall(e, 1.2, 0, 0);
      }
    }
    for (const k of ['hl', 'hx', 'hz', 'hs', 'hc', 'rd', 'nes']) delete e.x[k];
    e.hg = null;
    e.ctxT = 0;
  },
  // ---------- one body that holds something, on its own phone ----------
  body(g, e, dt) {
    const o = this.find(g, e.x.hl);
    if (!o || o.done || e.down > 0 || e.thr || e.team.sp || e.team.cart || g.duel || g.tug) return this.drop(g, e);
    const I = e.in,
      m = I.m > 0.1 ? I.m : 0,
      S = o.speed();
    e.x.hx = Math.round(I.x * m * 10) / 10 || 0;
    e.x.hz = Math.round(I.z * m * 10) / 10 || 0;
    if (e.howl > g.time) e.x.hx = e.x.hz = 0;
    if (e.x.rd) return this.riding(g, e, o, dt, S);
    if (e.kind === 'owner') {
      if (e.x.hc) {
        e.x.nes = 1;
        return;
      }
      const G = e.hg || (e.hg = [0, -o.D.size[2] / 2, 0, -1]);
      if (S > RIDE) {
        if (o.D.roll || !o.D.seats) {
          // it ran away from his hands
          e.v = 0;
          this.drop(g, e);
          g.fall(e, 1, o.vx * 0.4, o.vz * 0.4);
          return;
        }
        if (this.board(g, e, o)) return;
      }
      const s = Math.sin(o.yaw),
        c = Math.cos(o.yaw),
        nx = c * G[2] + s * G[3],
        nz = -s * G[2] + c * G[3],
        d = 0.36,
        x = o.wx(G[0], G[1]) + nx * d,
        z = o.wz(G[0], G[1]) + nz * d;
      e.pos.x = damp(e.pos.x, x, 22, dt);
      e.pos.z = damp(e.pos.z, z, 22, dt);
      if (hyp(e.pos.x - x, e.pos.z - z) > 1.6) {
        e.pos.x = x;
        e.pos.z = z;
      }
      e.pos.y = g.W.height(e.pos.x, e.pos.z);
      const f = Math.atan2(-nx, -nz);
      e.yaw += wrap(f - e.yaw) * (1 - Math.exp(-14 * dt));
      e.vx = o.vx;
      e.vz = o.vz;
      const fw = -(o.vx * nx + o.vz * nz),
        want = -(e.x.hx * nx + e.x.hz * nz);
      e.v = Math.abs(want) > 0.2 && Math.abs(fw) < 0.9 ? Math.sign(want) * 0.9 : fw;
      e.sp = S;
      e.brace = 0;
      if (m && S < 0.6 && every('hek' + e.team.id, 0.32)) g.parts.dust(e.pos.x, e.pos.z, 1, g.dirt(e.pos), 1.1);
      return;
    }
    // dog: harnessed to a handle by the leash
    const h = o.handle(e.x.hs || 1),
      dx = e.pos.x - h.x,
      dz = e.pos.z - h.z,
      D = hyp(dx, dz) || 1e-3;
    if (S > RIDE - 0.4) {
      const to = (o.vx * dx + o.vz * dz) / D;
      if ((D < 1.15 && to > 2) || o.gap(e.pos.x, e.pos.z) < 0.2) {
        if (o.D.seats && this.board(g, e, o)) return;
        this.drop(g, e);
        g.fall(e, 1.3, o.vx * 0.8, o.vz * 0.8);
        g.emit('prejel', { o, n: e });
        return;
      }
    }
    if (D > ROPE) {
      const ux = dx / D,
        uz = dz / D;
      e.pos.x = h.x + ux * ROPE;
      e.pos.z = h.z + uz * ROPE;
      e.pos.y = g.W.height(e.pos.x, e.pos.z);
      const out = (e.vx - o.vx) * ux + (e.vz - o.vz) * uz;
      if (out > 0) {
        e.vx -= ux * out;
        e.vz -= uz * out;
      }
      if (e.run === 2) {
        // full gallop into a taut strap
        if (e.v > 7 && S < 1.5) {
          o.kick = [ux * 1.3, uz * 1.3];
          g.trip_(e);
          e.vx *= -0.2;
          e.vz *= -0.2;
        } else e.v = Math.min(e.v, S + 1.6);
      } else e.v = Math.min(e.v, Math.max(1.5, S + 0.7));
      if (m && S < 0.8 && every('dek' + e.team.id, 0.22)) g.parts.dust(e.pos.x - ux * 0.3, e.pos.z - uz * 0.3, 2, g.dirt(e.pos), 1.1);
    }
  },
  board(g, e, o) {
    const S = o.D.seats;
    if (!S) return false;
    const used = o.ride.filter(q => q !== e).map(q => q.x.rs || 0),
      i = S.findIndex((_, k) => !used.includes(k) && !o.guests.some(q => q.s === k));
    if (i < 0) return false;
    e.x.rd = o.id;
    e.x.rs = i;
    e.run = 0;
    e.a.spin = 0;
    e.slowT = 0;
    fx('boing', { x: e.pos.x, z: e.pos.z, vol: 0.5 });
    g.emit('veze', { o, e });
    return true;
  },
  // again after the thing has moved, otherwise the rider trails a frame behind it
  seat(g, e, o) {
    const s = o.D.seats[e.x.rs || 0] || o.D.seats[0];
    e.pos.x = o.wx(s[0], s[2]);
    e.pos.z = o.wz(s[0], s[2]);
    e.pos.y = g.W.height(o.x, o.z) + o.up + s[1] - (e.kind === 'owner' ? 0.2 : 0);
  },
  riding(g, e, o, dt, S) {
    const fw = o.vx * Math.sin(o.yaw) + o.vz * Math.cos(o.yaw);
    this.seat(g, e, o);
    if (S > 1.2) e.yaw = fw >= 0 ? o.yaw : o.yaw + Math.PI;
    e.vx = o.vx;
    e.vz = o.vz;
    e.v = 0;
    e.air = 0;
    e.vy = 0;
    e.sp = S;
    e.slowT = S < 1 ? (e.slowT || 0) + dt : 0;
    if (e.slowT > 0.7) {
      // the ride is over, back to pushing
      delete e.x.rd;
      delete e.x.rs;
      e.pos.y = g.W.height(e.pos.x, e.pos.z);
      if (e.kind === 'owner') {
        const l = o.D.size[2] / 2;
        e.hg = [0, -l, 0, -1];
      } else {
        e.x.hs = 1;
        e.pos.x = o.wx(0, o.D.size[2] / 2 + 0.7);
        e.pos.z = o.wz(0, o.D.size[2] / 2 + 0.7);
      }
    }
  },
  // ---------- the thing itself, on the phone that computes it ----------
  sim(g, o, dt) {
    const W = g.W,
      D = o.D,
      M = load(o),
      R = SPECIAL[o.kind] || {};
    if (o.car) {
      // above somebody's head
      const e = o.car;
      o.vx = e.vx;
      o.vz = e.vz;
      o.x = e.pos.x + Math.sin(e.yaw) * 0.1;
      o.z = e.pos.z + Math.cos(e.yaw) * 0.1;
      o.up = damp(o.up, 1.72 + e.air, 9, dt);
      o.vy = 0;
      const w0 = o.yaw;
      o.yaw += wrap(e.yaw - o.yaw) * (1 - Math.exp(-7 * dt));
      o.w = wrap(o.yaw - w0) / dt;
      R.tick && R.tick(o, g, dt);
      return;
    }
    if (o.up > 0 || o.vy > 0) {
      o.vy -= 11 * dt;
      o.up += o.vy * dt;
      if (o.up <= 0) {
        o.up = 0;
        const v = -o.vy;
        o.vy = 0;
        if (v > 1.5) this.bump(g, o, v * 0.75, o.x, o.z, 1);
      }
    }
    let ax = 0,
      az = 0,
      tq = 0,
      push = 0;
    const s = Math.sin(o.yaw),
      c = Math.cos(o.yaw),
      S0 = o.speed();
    if (o.kick) {
      o.vx += (o.kick[0] * 60) / M;
      o.vz += (o.kick[1] * 60) / M;
      o.kick = null;
    }
    // hands and straps
    for (const e of o.hold) {
      if (e.x.rd === o.id || e.x.hc) continue;
      let fx_ = 0,
        fz = 0,
        px,
        pz;
      const hx = e.x.hx || 0,
        hz = e.x.hz || 0;
      if (!hx && !hz) continue;
      if (e.kind === 'owner') {
        const k = F_OWNER * clamp(1 - ((o.vx * hx + o.vz * hz) / hyp(hx, hz) - 1.7) / 1.5);
        fx_ = hx * k;
        fz = hz * k;
        px = e.pos.x;
        pz = e.pos.z;
      } else {
        const h = o.handle(e.x.hs || 1);
        px = h.x;
        pz = h.z;
        const dx = e.pos.x - px,
          dz = e.pos.z - pz,
          d = hyp(dx, dz) || 1,
          along = (hx * dx + hz * dz) / d;
        if (d < ROPE - 0.3 || along <= 0) continue;
        const k = F_DOG * (1 + (e.fat || 0) * 0.5) * along * clamp(1 - ((o.vx * dx + o.vz * dz) / d - 1.9) / 1.7);
        fx_ = (dx / d) * k;
        fz = (dz / d) * k;
      }
      ax += fx_ / M;
      az += fz / M;
      tq += ((pz - o.z) * fx_ - (px - o.x) * fz) / M / o.I;
      push++;
    }
    // riders lean
    for (const e of o.ride) {
      const hx = e.x.hx || 0,
        hz = e.x.hz || 0;
      if (S0 > 1 && (hx || hz)) {
        const lat = (hx * -o.vz + hz * o.vx) / S0; // across the movement
        ax += ((-o.vz * lat) / S0) * 4.2;
        az += ((o.vx * lat) / S0) * 4.2;
        const back = -(hx * o.vx + hz * o.vz) / S0;
        if (back > 0.4) {
          ax -= (o.vx / S0) * 2.4;
          az -= (o.vz / S0) * 2.4;
        }
      }
    }
    if (o.ext) {
      ax += o.ext[0] / M;
      az += o.ext[1] / M;
      o.ext = null;
    }
    R.force && R.force(o, g, dt, (x, z) => ((ax += x), (az += z)));
    const e_ = 0.5,
      gx = W.height(o.x - e_, o.z) - W.height(o.x + e_, o.z),
      gz = W.height(o.x, o.z - e_) - W.height(o.x, o.z + e_);
    if (!o.up) {
      ax += gx * GR;
      az += gz * GR;
    }
    // grip on the ground: things on wheels and barrels only roll one way
    const hard = W.surface(o.x, o.z) === 'asfalt',
      k = clamp((S0 - 1.3) / 2),
      A = o.up ? 0 : 9.8 * (hard && !D.roll && !D.wheels ? 1.05 : 1),
      mu = (D.mu[0] + (D.mu[1] - D.mu[0]) * k) * A,
      free = D.roll || D.wheels;
    let vx = o.vx + ax * dt,
      vz = o.vz + az * dt;
    if (free) {
      let vf = vx * s + vz * c,
        vl = vx * c - vz * s;
      const muL = D.mu[2] * A;
      vf = Math.abs(vf) < mu * dt ? 0 : vf - Math.sign(vf) * mu * dt;
      vl = Math.abs(vl) < muL * dt ? 0 : vl - Math.sign(vl) * muL * dt;
      vx = vf * s + vl * c;
      vz = vf * c - vl * s;
      if (D.roll) o.rot += (vf / D.roll) * dt;
      // what rolls turns its nose downhill by itself
      if (Math.abs(vf) > 1) tq += clamp((ax * c - az * s) * Math.sign(vf) * 0.5, -1.6, 1.6);
    } else {
      const v = hyp(vx, vz);
      const q = v < mu * dt ? 0 : 1 - (mu * dt) / v;
      vx *= q;
      vz *= q;
      // a sledge turns its length into the wind
      if (v > 2.4 && D.size[2] > D.size[0]) {
        const f = vx * s + vz * c,
          to = Math.atan2(f >= 0 ? vx : -vx, f >= 0 ? vz : -vz);
        tq += wrap(to - o.yaw) * v * 0.8;
      }
    }
    const dr = Math.exp(-0.12 * dt);
    o.vx = vx * dr;
    o.vz = vz * dr;
    const V = o.speed();
    if (V > 9.5) {
      o.vx *= 9.5 / V;
      o.vz *= 9.5 / V;
    }
    o.w = (o.w + clamp(tq, -9, 9) * dt) * Math.exp(-(o.up ? 0.5 : free ? 4.5 : 3.8) * dt);
    if (Math.abs(o.w) < 0.02 && !push) o.w = 0;
    // lean spring, wobbly things sway more
    const k2 = 90,
      al = (o.vx - (o.ovx || 0)) / dt,
      bl = (o.vz - (o.ovz || 0)) / dt;
    o.ovx = o.vx;
    o.ovz = o.vz;
    o.lvx += (-o.lx * k2 - o.lvx * 7 + clamp(al * c - bl * s, -30, 30) * 0.5) * dt;
    o.lvz += (-o.lz * k2 - o.lvz * 7 - clamp(al * s + bl * c, -30, 30) * 0.4) * dt;
    o.lx = clamp(o.lx + o.lvx * dt, -0.5, 0.5);
    o.lz = clamp(o.lz + o.lvz * dt, -0.5, 0.5);
    if (D.roll) o.lz = 0;
    if (V < 0.02 && !push && !o.up) {
      o.vx = o.vz = 0;
      o.rest += dt;
    } else o.rest = 0;
    if (o.rest < 0.5) {
      o.x += o.vx * dt;
      o.z += o.vz * dt;
      o.yaw += o.w * dt;
      this.walls(g, o, dt, push);
    }
    R.tick && R.tick(o, g, dt);
    this.lost(g, o, dt, push);
  },
  // trunks, walls, the border of the park, other big things
  walls(g, o, dt, push) {
    const W = g.W;
    let mx = 0,
      mz = 0,
      hit = 0,
      hx = 0,
      hz = 0;
    for (const [a, b, r] of o.cs) {
      const x = o.wx(a, b),
        z = o.wz(a, b);
      p3.set(x, 0, z);
      W.collide(p3, r, o.up);
      for (const q of g.hauls) {
        if (q === o || q.done || q.car || o.car || Math.abs(q.x - x) > 3.5 || Math.abs(q.z - z) > 3.5) continue;
        for (const [u, v, rr] of q.cs) {
          const ex = p3.x - q.wx(u, v),
            ez = p3.z - q.wz(u, v),
            d = hyp(ex, ez),
            m = r + rr;
          if (d < m && d > 1e-3) {
            p3.x += (ex / d) * (m - d);
            p3.z += (ez / d) * (m - d);
            if (this.auth(g, q)) {
              const vn = ((o.vx - q.vx) * -ex) / d + ((o.vz - q.vz) * -ez) / d;
              if (vn > 0) {
                q.vx -= (ex / d) * vn * 0.7;
                q.vz -= (ez / d) * vn * 0.7;
                q.rest = 0;
              }
            }
          }
        }
      }
      const dx = p3.x - x,
        dz = p3.z - z,
        d = hyp(dx, dz);
      if (d < 1e-4) continue;
      mx = Math.abs(dx) > Math.abs(mx) ? dx : mx;
      mz = Math.abs(dz) > Math.abs(mz) ? dz : mz;
      const nx = dx / d,
        nz = dz / d,
        lx = x - o.x,
        lz = z - o.z,
        vn = (o.vx + o.w * lz) * nx + (o.vz - o.w * lx) * nz;
      if (vn < 0) {
        const rn = lz * nx - lx * nz,
          j = (-vn * 1.25) / (1 + (rn * rn) / o.I);
        o.vx += nx * j;
        o.vz += nz * j;
        o.w += (rn * j) / o.I;
        if (-vn > hit) {
          hit = -vn;
          hx = p3.x - nx * r;
          hz = p3.z - nz * r;
        }
      }
    }
    o.x += mx;
    o.z += mz;
    o.touch = mx || mz ? 1 : damp(o.touch || 0, 0, 1, dt);
    if (hit > 1.5) this.bump(g, o, hit, hx, hz);
  },
  bump(g, o, s, x, z, land) {
    if (g.time - (o.bT || -9) < 0.3) return;
    o.bT = g.time;
    const m = { id: o.id, s: r2(s), x: r2(x), z: r2(z), l: land ? 1 : 0 };
    o.ok = Math.max(0.12, o.ok - Math.max(0, s - (land ? 2.4 : 1.6)) * 0.032 * (o.D.frag ?? 1));
    m.ok = r2(o.ok);
    g.send({ k: 'naklad:b', ...m });
    this.bumped(g, o, m);
  },
  // the same on every phone: noise, splinters, who falls off
  bumped(g, o, m) {
    const s = m.s,
      k = clamp((s - 1) / 6, 0.12, 1),
      R = SPECIAL[o.kind] || {},
      y = g.W.height(m.x, m.z);
    o.ok = m.ok;
    o.restage();
    snd.rana(m.x, m.z, 0.35 + k * 0.65, R.hollow);
    if (s > 2.4) {
      p3.set(m.x, y + 0.4, m.z);
      g.parts.burst(p3, Math.round(4 + k * 12), R.chips || [0.75, 0.72, 0.66], { v: 2 + k * 2, up: 2 + k * 2.5, s: 0.045 });
      g.parts.dust(m.x, m.z, Math.round(3 + k * 7), g.dirt({ x: m.x, z: m.z }), 1.4);
      if (g.me && g.me.dist(o) < 9) g.shake(0.1 + k * 0.3);
    }
    o.lvx += (Math.random() < 0.5 ? -1 : 1) * k * 4;
    R.hit && R.hit(o, g, s, m);
    g.emit('naraz', { o, s });
    if (s > 5.6)
      for (const e of [...o.ride])
        if (e.mine) {
          const vx = o.vx * 0.3 + (e.pos.x - m.x),
            vz = o.vz * 0.3 + (e.pos.z - m.z);
          this.drop(g, e);
          e.air = 0.5;
          e.vy = 3 + k * 2.4;
          e.down = 0;
          g.fall(e, 1.6, vx * -1.4, vz * -1.4);
        }
  },
  // stuck or out of the world: it stands a little farther as if nothing happened
  lost(g, o, dt, push) {
    const W = g.W,
      bad = !(Math.abs(o.x) < 2e4 && Math.abs(o.z) < 2e4) || W.dist(o.x, o.z) < -0.6;
    o.stk = push && o.touch > 0.4 && o.speed() < 0.12 ? (o.stk || 0) + dt : Math.max(0, (o.stk || 0) - dt);
    if (!bad) {
      if (W.dist(o.x, o.z) > 0.8 && !(o.touch > 0.3)) {
        o.sx = o.x;
        o.sz = o.z;
      }
      o.badT = 0;
      if (o.stk < 4) return;
    } else if ((o.badT = (o.badT || 0) + dt) < 1.5) return;
    o.stk = o.badT = 0;
    const n = W.nodes[W.nearest(o.sx ?? o.x ?? 0, o.sz ?? o.z ?? 0)],
      x = bad ? o.sx ?? n.x : o.x,
      z = bad ? o.sz ?? n.z : o.z,
      l = hyp(n.x - x, n.z - z) || 1,
      q = Math.min(1.8, l);
    o.x = x + ((n.x - x) / l) * q;
    o.z = z + ((n.z - z) / l) * q;
    o.vx = o.vz = o.w = 0;
    o.up = 0.5;
  },
  // ---------- everybody who stands in the way ----------
  people(g, o, dt) {
    const S = o.speed(),
      R = SPECIAL[o.kind] || {},
      rr = Math.max(o.D.size[0], o.D.size[2]) / 2 + 0.6;
    if (o.car) return;
    if (S > 1.9 && this.auth(g, o))
      for (const n of g.npcs) {
        if (n.down > 0 || !n.a || n.carried || n.ov || n.type === 'dedek' || n.type === 'vendor' || n.type === 'milan') continue;
        if (Math.abs(n.pos.x - o.x) > rr || Math.abs(n.pos.z - o.z) > rr || o.gap(n.pos.x, n.pos.z) > 0.26) continue;
        if (R.scoop && S > 3 && R.scoop(o, g, n)) continue;
        const e = o.ride.concat(o.hold).find(q => q.team === g.team0) || null;
        g.knock(n, o.vx * 0.9, o.vz * 0.9, e);
        o.vx *= 0.94;
        o.vz *= 0.94;
        fx('bowling', { x: n.pos.x, z: n.pos.z });
        o.ran = (o.ran || 0) + 1;
        g.emit('prejel', { o, n });
        if (o.ran === 3) g.mulUp(o, 1.15, 'kuželky');
      }
    // slow: it is simply an obstacle
    if (g.simHost() && g.frameN % 2 === 0)
      for (const n of g.npcs) {
        if (Math.abs(n.pos.x - o.x) > rr || Math.abs(n.pos.z - o.z) > rr || n.down > 0 || n.ov) continue;
        this.outOf(o, n.pos, 0.24);
      }
    for (const e of g.ents) {
      if (!e.mine || e.x.hl === o.id || e.air > o.D.size[1] * 0.8 || Math.abs(e.pos.x - o.x) > rr || Math.abs(e.pos.z - o.z) > rr) continue;
      const d = o.gap(e.pos.x, e.pos.z);
      if (d > e.sizeR) continue;
      const to = (e.pos.x - o.x) * o.vx + (e.pos.z - o.z) * o.vz;
      if (S > 2.6 && to > 0 && !(e.down > 0)) {
        g.fall(e, 1.5, o.vx * 0.9, o.vz * 0.9);
        fx('bowling', { x: e.pos.x, z: e.pos.z });
        g.emit('prejel', { o, n: e });
      }
      if (e.thr && S < 1) {
        // a thrown dog moves furniture too
        this.kick(g, o, e.vx * 0.25, e.vz * 0.25);
      }
      this.outOf(o, e.pos, e.sizeR);
    }
  },
  outOf(o, p, r) {
    const [a, b] = o.local(p.x, p.z),
      w = o.D.size[0] / 2 + r,
      l = o.D.size[2] / 2 + r;
    if (Math.abs(a) >= w || Math.abs(b) >= l) return;
    let x = a,
      z = b;
    if (w - Math.abs(a) < l - Math.abs(b)) x = (Math.sign(a) || 1) * w;
    else z = (Math.sign(b) || 1) * l;
    p.x = o.wx(x, z);
    p.z = o.wz(x, z);
  },
  kick(g, o, vx, vz) {
    if (this.auth(g, o)) {
      o.vx += vx;
      o.vz += vz;
      o.rest = 0;
    } else g.send({ k: 'naklad:kop', id: o.id, vx: r2(vx), vz: r2(vz) });
  },
  // ---------- on the phones that only watch ----------
  follow(g, o, dt) {
    const N = o.net;
    if (o.car) {
      const e = o.car;
      o.x = e.pos.x + Math.sin(e.yaw) * 0.1;
      o.z = e.pos.z + Math.cos(e.yaw) * 0.1;
      o.up = damp(o.up, 1.72 + e.air, 9, dt);
      o.yaw += wrap(e.yaw - o.yaw) * (1 - Math.exp(-7 * dt));
      o.vx = e.vx;
      o.vz = e.vz;
      o.net = null;
      return;
    }
    if (!N) {
      o.up = damp(o.up, 0, 8, dt);
      return;
    }
    N.t += dt;
    const q = Math.min(N.t, 0.3),
      x = N.x + N.vx * q,
      z = N.z + N.vz * q,
      k = hyp(x - o.x, z - o.z) > 5 ? 1 : 1 - Math.exp(-10 * dt);
    o.x += (x - o.x) * k;
    o.z += (z - o.z) * k;
    o.yaw += wrap(N.yaw - o.yaw) * (1 - Math.exp(-10 * dt));
    o.up = damp(o.up, N.up, 12, dt);
    o.vx = damp(o.vx, N.t > 0.8 ? 0 : N.vx, 12, dt);
    o.vz = damp(o.vz, N.t > 0.8 ? 0 : N.vz, 12, dt);
    if (o.D.roll) o.rot += ((o.vx * Math.sin(o.yaw) + o.vz * Math.cos(o.yaw)) / o.D.roll) * dt;
    const R = SPECIAL[o.kind];
    R && R.show && R.show(o, g, dt);
  },
  // scraping, rolling, sparks
  noise(g, o, dt) {
    const S = o.speed();
    if (S < 0.35 || o.up > 0.2 || o.car) return;
    const hard = g.W.surface(o.x, o.z) === 'asfalt',
      D = o.D;
    if (every('nkz' + o.id, D.roll || D.wheels ? 0.16 : 0.2)) D.roll || D.wheels ? snd.kutali(o.x, o.z, clamp(S / 5, 0.15, 1)) : snd.skrip(o.x, o.z, clamp(S / 4, 0.25, 1), hard);
    if (!D.roll && S > 0.8 && every('nkd' + o.id, Math.max(0.05, 0.22 - S * 0.02))) {
      const x = o.wx((Math.random() - 0.5) * D.size[0], (Math.random() - 0.5) * D.size[2]),
        z = o.wz(0, (Math.random() - 0.5) * D.size[2]);
      if (hard && S > 1.6 && !D.wheels)
        g.parts.add(x, o.y + 0.05, z, -o.vx * 0.3 + Math.random() - 0.5, 1.2 + Math.random(), -o.vz * 0.3 + Math.random() - 0.5, { c: [1, 0.7, 0.2], glow: 2.4, s: 0.022, g: 7, d: 0.4 });
      else g.parts.dust(x, z, 1 + (S > 4 ? 1 : 0), g.dirt(o), 1.2);
    }
  },
  rope(g, t, dt) {
    const d = t.dog,
      o = this.find(g, d.x.hl);
    if (!o || d.x.rd) {
      if (t.hr) {
        t.hr.clear();
        t.hr = null;
      }
      return;
    }
    if (!t.hr || t.hr.type !== (t.lt === 'bluetooth' ? 'klasika' : t.lt)) {
      if (t.hr) t.hr.clear();
      t.hr = new Leash(g.scene, t.lt === 'bluetooth' ? 'klasika' : t.lt);
    }
    t.hr.on = true;
    t.hr.update(dt, o.handle(d.x.hs || 1, (t.hrA ||= V3())), d.a.neck((t.hrB ||= V3())), []);
  },
};
