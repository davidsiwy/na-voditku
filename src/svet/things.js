// Loose things in rooms: chairs, tables, glasses. Pushed, kicked, swept by a taut leash, picked up, thrown, broken.
// Whoever touched a thing last computes it (th.mine) and tells the others, so nobody argues about a flying chair.
import * as T from 'three';
import { flatMat } from '../gfx.js';
import { toGeo } from '../lp.js';
import { fx, every } from '../audio.js';
const hyp = Math.hypot,
  cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)),
  r2 = v => Math.round(v * 100) / 100,
  G9 = 11;
let mat;
const shapes = new Map(); // one geometry per make(), however many chairs there are
const Mx = new T.Matrix4(),
  Q1 = new T.Quaternion(),
  Q2 = new T.Quaternion(),
  UP = new T.Vector3(0, 1, 0),
  AX = new T.Vector3(),
  P = new T.Vector3(),
  ONE = new T.Vector3(1, 1, 1),
  NIL = new T.Vector3(0, 0, 0);
const body = e => (e ? e.team.id + e.kind : '');

export const things = {
  thingsMake(r) {
    const c = r.items;
    r.things = c.map((o, i) => {
      const th = { i, room: r, def: o, id: o.id, kg: o.kg ?? 6, r: o.r ?? 0.25, h: o.h ?? 0.8, pos: { x: 0, y: 0, z: 0 } };
      this.thingReset(th);
      return th;
    });
    // what stands on what
    for (const a of r.things)
      if (a.y0 > 0.2) a.on = r.things.find(b => b !== a && Math.abs(b.y0 + b.h - a.y0) < 0.12 && hyp(a.def.x - b.def.x, a.def.z - b.def.z) < b.r + 0.1) || null;
    for (const a of r.things) a.on0 = a.on;
  },
  thingReset(th) {
    const o = th.def,
      r = th.room;
    th.y0 = o.y || 0;
    th.x = o.x + r.ox;
    th.z = o.z + r.oz;
    th.y = th.y0;
    th.yaw = o.yaw || 0;
    th.vx = th.vz = th.vy = th.w = 0;
    th.tip = th.tipT = 0; // 0 stands, 1 lies on its side
    th.ax = 1;
    th.az = 0;
    th.hp = o.hp ?? 30;
    th.gone = false;
    th.held = null;
    th.mine = false;
    th.by = '';
    th.on = th.on0 || null;
    th.net = null;
    th.dirty = true;
    th.far = false; // moved from its place
  },
  thingsDrop(r) {
    for (const m of r.inst || []) {
      m.removeFromParent();
      m.dispose();
    }
    r.inst = null;
    r.things = [];
  },
  thingsShow(r) {
    mat ||= flatMat({ ns: '14.' });
    const by = new Map();
    for (const th of r.things) {
      const k = th.def.look || th.def.make;
      by.has(k) ? by.get(k).push(th) : by.set(k, [th]);
    }
    r.inst = [];
    for (const [k, l] of by) {
      if (!shapes.has(k)) shapes.set(k, toGeo(q => l[0].def.make(q), 11, 0.08));
      const m = new T.InstancedMesh(shapes.get(k), mat, l.length);
      m.layers.enable(2);
      m.frustumCulled = false;
      l.forEach((th, i) => {
        th.slot = [m, i];
        th.dirty = true;
      });
      this.scene.add(m);
      r.inst.push(m);
    }
  },
  things(id) {
    const r = id ? this.rooms_ && this.rooms_[id] : this.room;
    return (r && r.things) || [];
  },
  thingBy(r, i) {
    const q = this.rooms_ && this.rooms_[r];
    return q && q.things && q.things[i];
  },
  thingHeld(e) {
    const r = this.roomOf(e);
    return r ? r.things.find(t => t.held === e) : null;
  },
  // ---------- pushing ----------
  // a push from anywhere: adds speed, the thing tips over when it is quick enough
  kick(th, vx, vz, by, vy = 0) {
    if (!th || th.gone) return;
    if (th.held) th.held = null;
    th.mine = true;
    th.net = null;
    th.by = body(by && by.team ? by : null) || th.by;
    th.byE = by || th.byE;
    th.byT = this.time;
    th.on = null;
    th.vx += vx;
    th.vz += vz;
    if (vy) th.vy = Math.max(th.vy, vy);
    const s = hyp(th.vx, th.vz);
    if (s > 1.7 && th.def.tip !== 0) {
      th.tipT = 1;
      th.ax = -th.vz / s;
      th.az = th.vx / s;
      th.w = (th.kg < 12 ? 5 : 1.6) * (th.i % 2 ? 1 : -1) * Math.min(1, s / 6);
    }
    this.spill(th);
    th.far = th.dirty = true;
  },
  // what stood on it flies off
  spill(th) {
    for (const o of th.room.things)
      if (o.on === th && !o.gone) {
        o.on = null;
        o.mine = true;
        o.byE = th.byE;
        o.by = th.by;
        o.vx = th.vx * 0.8 + (o.i % 3 - 1) * 0.5;
        o.vz = th.vz * 0.8 + (o.i % 2 - 0.5);
        o.vy = 1.2 + hyp(th.vx, th.vz) * 0.25;
        o.tipT = 1;
        o.ax = 1;
        o.w = 6;
        o.far = o.dirty = true;
      }
  },
  thingHit(th, dmg, quiet) {
    if (th.gone || dmg <= 0) return;
    th.hp -= dmg;
    if (th.hp <= 0) return this.thingBreak(th);
    if (!quiet && every('thb' + th.i, 0.15)) fx(th.kg < 1.5 ? 'cink' : 'bowling', { x: th.x, z: th.z, vol: cl(dmg / 20, 0.15, 0.7), p: 1.3 });
  },
  thingBreak(th, net) {
    if (th.gone) return;
    const d = th.def,
      p = { x: th.x, y: th.y + (th.tip > 0.5 ? th.r : th.h * 0.5), z: th.z },
      glass = th.kg < 1.5;
    this.spill(th);
    th.gone = true;
    th.held = null;
    th.mine = false;
    th.far = th.dirty = true;
    const c = d.bits || (glass ? [0.85, 0.7, 0.35] : [0.5, 0.31, 0.16]);
    if (this.room === th.room) {
      this.parts.burst(p, glass ? 8 : 16, c, { v: glass ? 1.4 : 2.6, up: glass ? 1.6 : 3, s: glass ? 0.022 : 0.06, d: 1.1 });
      if (glass) this.decals.add(th.x, th.z, 0.28, [0.55, 0.36, 0.1], 0.35, 60);
      fx(glass ? 'cink' : 'bum', { x: th.x, z: th.z, vol: 0.8 });
      fx('bowling', { x: th.x, z: th.z, vol: glass ? 0.25 : 0.6 });
    }
    const mine = !net;
    if (mine) this.send({ k: 'svet:zlom', r: th.room.id, i: th.i, x: r2(th.x), z: r2(th.z), t: this.team0.id });
    // mine = 1 only on the phone whose player did it, so it is paid once
    this.emit('rozbito', { room: th.room.id, id: th.id, th, name: d.name || 'Něco', price: d.price || 0, by: th.byE || null, mine });
  },
  // ---------- arms of the owner ----------
  thingNear(e, R = 1.05) {
    const r = this.roomOf(e);
    if (!r) return null;
    let b = null,
      bd = 9;
    const s = Math.sin(e.yaw),
      c = Math.cos(e.yaw);
    for (const th of r.things) {
      if (th.gone || th.held || th.kg > 30 || th.y > 1.3 || th.def.take === 0) continue;
      const dx = th.x - e.pos.x,
        dz = th.z - e.pos.z,
        d = hyp(dx, dz) - th.r;
      if (d > R - 0.25 || dx * s + dz * c < -0.1) continue;
      const q = d - (th.y > 0.4 ? 0.2 : 0);
      if (q < bd) ((bd = q), (b = th));
    }
    return b;
  },
  thingTake(e, th) {
    this.spill(th);
    th.mine = true;
    th.net = null;
    th.on = null;
    th.byE = e;
    th.by = body(e);
    th.held = e;
    e.x.nes = 1; // arms above the head (telo)
    th.tipT = 0;
    th.vx = th.vz = th.vy = 0;
    th.far = true;
    fx('svist', { x: e.pos.x, z: e.pos.z, vol: 0.4 });
    this.send({ k: 'svet:drz', r: th.room.id, i: th.i, t: e.team.id, on: 1 });
  },
  thingPut(e, th = this.thingHeld(e)) {
    if (!th) return;
    th.held = null;
    delete e.x.nes;
    th.y = 0.9;
    this.kick(th, Math.sin(e.yaw) * 1.2, Math.cos(e.yaw) * 1.2, e);
  },
  // straight ahead; whoever stands in that direction gets it a little more exactly
  thingThrow(e, th = this.thingHeld(e)) {
    if (!th) return;
    let yaw = e.yaw,
      bd = 0.42;
    for (const o of [...this.npcs, ...this.ents]) {
      if (o === e || o.pos === e.pos) continue;
      const dx = o.pos.x - e.pos.x,
        dz = o.pos.z - e.pos.z,
        d = hyp(dx, dz);
      if (d < 0.8 || d > 8) continue;
      let w = Math.atan2(dx, dz) - e.yaw;
      w = Math.atan2(Math.sin(w), Math.cos(w));
      if (Math.abs(w) < bd) ((bd = Math.abs(w)), (yaw = e.yaw + w));
    }
    const v = cl(10.5 - th.kg * 0.14, 6, 10.5);
    th.held = null;
    delete e.x.nes;
    th.x = e.pos.x + Math.sin(yaw) * 0.55;
    th.z = e.pos.z + Math.cos(yaw) * 0.55;
    th.y = 1.45;
    e.yaw = yaw;
    this.kick(th, Math.sin(yaw) * v + e.vx * 0.4, Math.cos(yaw) * v + e.vz * 0.4, e, 1.6);
    fx('svist', { x: e.pos.x, z: e.pos.z });
    e.a.play && e.a.play('angry', { dur: 0.5 });
    this.shake(0.08, e);
  },
  // ---------- every frame ----------
  thingsStep(dt) {
    for (const k in this.rooms_) {
      const r = this.rooms_[k];
      if (!r.dry || !r.things.length) continue;
      const seen = this.room === r;
      if (seen || r.things.some(t => t.mine)) this.thingsRoom(r, dt, seen);
      if (r.inst) for (const m of r.inst) m.visible = seen;
      if (seen) this.thingsDraw(r);
    }
  },
  thingsRoom(r, dt, seen) {
    const W = this.W,
      out = [];
    for (const e of this.ents) if (e.mine && r.has(e.pos.x, e.pos.z)) this.thingsBody(r, e, dt);
    if (seen) this.thingsLeash(r);
    for (const th of r.things) {
      if (th.gone) continue;
      if (th.held) {
        const e = th.held;
        th.x = e.pos.x + Math.sin(e.yaw) * 0.12;
        th.z = e.pos.z + Math.cos(e.yaw) * 0.12;
        th.y = 1.82 + Math.sin(this.time * 9) * 0.02 * Math.min(1, Math.abs(e.v));
        th.yaw = e.yaw;
        th.tip += (0 - th.tip) * Math.min(1, dt * 12);
        th.dirty = true;
        if (th.mine && (e.down > 0 || !r.has(e.pos.x, e.pos.z))) this.thingPut(e, th);
        continue;
      }
      if (!th.mine) {
        if (th.net) this.thingNet(th, dt);
        this.thingsHurtMe(r, th);
        continue;
      }
      if (this.thingMove(r, th, dt, W)) out.push(th);
    }
    // loud news: everything of mine that moves, six times a second
    if (out.length && every('things', 0.16)) this.thingsSend(r, out.slice(0, 12));
    const rest = r.things.filter(t => t.still === 1);
    if (rest.length) {
      this.thingsSend(r, rest);
      for (const t of rest) t.still = 2;
    }
  },
  thingsSend(r, l) {
    if (!this.net) return;
    this.send({ k: 'svet:veci', r: r.id, a: l.map(t => [t.i, r2(t.x), r2(t.y), r2(t.z), r2(t.yaw), t.tipT, r2(t.ax), r2(t.az), r2(t.vx), r2(t.vz), t.by]) });
  },
  // bodies push things, heavy things push back
  thingsBody(r, e, dt) {
    if (e.air > 1.6) return;
    const held = this.thingHeld(e),
      me = 62 + (e.fat || 0) * 40,
      top = e.pos.y + e.air;
    for (const th of r.things) {
      if (th.gone || th === held || th.held) continue;
      if (th.y > 0.35 && !(top > 0.25 && top < th.y + th.h)) continue; // it stands on a table and I am on the floor
      if (th.y < 0.3 && top > (th.tip > 0.5 ? th.r * 1.4 : th.h)) continue; // I am above it
      const dx = th.x - e.pos.x,
        dz = th.z - e.pos.z,
        d = hyp(dx, dz) || 0.001,
        R = th.r + e.sizeR * 0.9;
      if (d >= R || (th.byE === e && this.time - (th.byT || 0) < 0.25)) continue;
      const nx = dx / d,
        nz = dz / d,
        rel = (e.vx - th.vx) * nx + (e.vz - th.vz) * nz,
        k = me / (me + th.kg);
      if (rel > 0.05) {
        const j = rel * k * (rel > 3 ? 1.25 : 1);
        if (rel > 3.4) {
          this.kick(th, nx * j, nz * j, e, th.kg < 20 ? rel * 0.22 : 0);
          this.thingHit(th, (rel - 3) * 7);
          if (e.team === this.team0) this.shake(Math.min(0.25, rel * 0.02), e);
          // a full run into something heavy takes the legs
          if (th.kg > 26 && rel > 6 && e.down <= 0) this.fall(e, 1.2, nx * 1.5, nz * 1.5);
        } else {
          th.vx += nx * j;
          th.vz += nz * j;
          if (!th.mine) ((th.mine = true), (th.net = null));
          th.byE = e;
          th.by = body(e);
          th.far = true;
          this.slideOn(th);
          if (rel > 0.8 && every('vrz' + th.i, 0.5)) fx('smyk', { x: th.x, z: th.z, vol: 0.18 });
        }
        e.vx -= nx * rel * (1 - k);
        e.vz -= nz * rel * (1 - k);
      }
      const p = R - d;
      th.x += nx * p * k;
      th.z += nz * p * k;
      e.pos.x -= nx * p * (1 - k);
      e.pos.z -= nz * p * (1 - k);
      th.dirty = true;
    }
  },
  // glasses ride on a table that is pushed slowly
  slideOn(th) {
    th.carry = 1;
  },
  // a taut leash sweeps chairs over and glasses off the tables
  thingsLeash(r) {
    for (const t of this.teams) {
      const o = t.owner,
        d = t.dog;
      if (!d.mine || !t.on || !(t.tens > 0.12) || t.sp || !r.has(o.pos.x, o.pos.z) || !r.has(d.pos.x, d.pos.z)) continue;
      const ax = o.pos.x,
        az = o.pos.z,
        dx = d.pos.x - ax,
        dz = d.pos.z - az,
        l2 = dx * dx + dz * dz;
      if (l2 < 0.6) continue;
      for (const th of r.things) {
        if (th.gone || th.held) continue;
        const q = ((th.x - ax) * dx + (th.z - az) * dz) / l2;
        if (q < 0.12 || q > 0.9) continue;
        const h = 1 - q * 0.42;
        if (h < th.y || h > th.y + th.h + 0.12) continue;
        if (hyp(th.x - ax - dx * q, th.z - az - dz * q) > th.r + 0.04) continue;
        const vx = o.vx * (1 - q) + d.vx * q,
          vz = o.vz * (1 - q) + d.vz * q,
          s = hyp(vx, vz);
        if (s < 1.1) continue;
        const k = 45 / (45 + th.kg);
        if ((vx - th.vx) * vx + (vz - th.vz) * vz <= 0) continue;
        this.kick(th, (vx * 1.1 - th.vx) * k, (vz * 1.1 - th.vz) * k, d, th.kg < 3 ? 1.4 : 0.6);
        if (every('smet', 0.12)) fx('napni', { x: th.x, z: th.z, vol: 0.4 });
      }
    }
  },
  // returns true while it moves
  thingMove(r, th, dt, W) {
    if (th.on) return false;
    const s0 = hyp(th.vx, th.vz),
      lift = th.tip > 0.5 ? Math.min(th.r, 0.32) : 0;
    let sup = 0; // what is under it: the floor or a table that still stands
    if (th.y > 0.3)
      for (const o of r.things) {
        if (o === th || o.gone || o.held || o.tipT || o.r < 0.3) continue;
        const top = o.y + o.h;
        if (th.y >= top - 0.1 && hyp(o.x - th.x, o.z - th.z) < o.r) sup = Math.max(sup, top);
      }
    const flying = th.y > sup + 0.005 || th.vy > 0;
    if (flying) {
      th.vy -= G9 * dt;
      th.y += th.vy * dt;
      if (th.y <= sup) {
        const hit = -th.vy;
        th.y = sup;
        th.vy = hit > 2.5 && th.kg < 30 ? hit * 0.28 : 0;
        if (hit > 1.4) this.thingHit(th, th.kg < 1.5 ? hit * 3 : (hit - 2) * 5);
        if (th.gone) return false;
      }
    }
    if (!flying && s0 < 0.04 && Math.abs(th.w) < 0.2 && Math.abs(th.tip - th.tipT) < 0.02) {
      if (th.still !== 2) {
        th.vx = th.vz = th.w = 0;
        th.still = th.still === 1 ? 2 : 1;
      }
      return false;
    }
    th.still = 0;
    const f = flying ? 0.15 : th.tipT ? 3.2 : 5.5,
      k = Math.max(0, 1 - (f * dt * (1 + 0.6 / Math.max(0.3, s0))) / 1);
    th.vx *= k;
    th.vz *= k;
    th.w *= flying ? 1 : Math.exp(-4 * dt);
    const ox = th.x,
      oz = th.z;
    th.x += th.vx * dt;
    th.z += th.vz * dt;
    th.yaw += th.w * dt;
    th.tip += (th.tipT - th.tip) * Math.min(1, dt * 9);
    // walls and counters
    const wx = th.x,
      wz = th.z;
    W.collide(th, th.r * 0.8, th.y + 0.05);
    const px = th.x - wx,
      pz = th.z - wz,
      pl = hyp(px, pz);
    if (pl > 0.001) {
      const nx = px / pl,
        nz = pz / pl,
        v = -(th.vx * nx + th.vz * nz);
      if (v > 0) {
        th.vx += nx * v * 1.35;
        th.vz += nz * v * 1.35;
        if (v > 2.6) this.thingHit(th, (v - 2) * (th.kg < 1.5 ? 6 : 4.5));
      }
    }
    if (th.gone) return false;
    // glasses standing on it come along
    if (th.carry) {
      for (const o of r.things)
        if (o.on === th) {
          o.x += th.x - ox;
          o.z += th.z - oz;
          o.dirty = o.far = true;
          if (!o.mine) o.mine = true;
        }
      if (s0 > 1.6) this.spill(th);
    }
    if (s0 > 1.2) {
      for (const o of r.things) {
        if (o === th || o.gone || o.held || (o.byT && this.time - o.byT < 0.12 && o.by === th.by)) continue;
        if (Math.abs(o.y - th.y) > Math.max(o.h, th.h) * 0.9) continue;
        const dx = o.x - th.x,
          dz = o.z - th.z,
          d = hyp(dx, dz) || 0.001;
        if (d > (o.r + th.r) * 0.85) continue;
        const v = (th.vx * dx + th.vz * dz) / d;
        if (v < 0.8) continue;
        const m = th.kg / (th.kg + o.kg);
        this.kick(o, (dx / d) * v * m * 1.4, (dz / d) * v * m * 1.4, th.byE, v > 3 ? 0.8 : 0);
        if (v > 3) this.thingHit(o, (v - 2) * 6 * m, 1);
        th.vx -= (dx / d) * v * (1 - m) * 1.3;
        th.vz -= (dz / d) * v * (1 - m) * 1.3;
        if (v > 3) this.thingHit(th, (v - 2) * 5 * (1 - m));
        if (th.gone) return false;
      }
      if (s0 > 3.6 && th.kg > 0.3) {
        for (const n of this.npcs) {
          if (n.down > 0 || !n.a || n.pos.y + 1.8 < th.y || hyp(n.pos.x - th.x, n.pos.z - th.z) > th.r + 0.28) continue;
          const by = th.byE && th.byE.team ? th.byE : null;
          this.hurt(n, { id: 'vec', dmg: th.kg > 2 ? 15 : 5, x: th.x, z: th.z, vx: th.vx * 0.6, vz: th.vz * 0.6, by, th });
          this.thingHit(th, th.kg < 1.5 ? 99 : 14);
          th.vx *= -0.2;
          th.vz *= -0.2;
          if (th.gone) return false;
          break;
        }
      }
    }
    this.thingsHurtMe(r, th);
    th.lift = lift;
    th.dirty = true;
    return !th.gone;
  },
  // a flying chair takes down any player except the one who threw it. Every phone looks after its own bodies.
  thingsHurtMe(r, th) {
    const v = hyp(th.vx, th.vz);
    if (v < 4.2 || th.kg < 1.2 || th.y > 1.9) return;
    for (const e of this.ents) {
      if (!e.mine || e.down > 0 || body(e) === th.by || e.air > th.y + th.h) continue;
      if (hyp(e.pos.x - th.x, e.pos.z - th.z) > th.r + e.sizeR) continue;
      this.fall(e, 1.5, th.vx * 0.55, th.vz * 0.55);
      if (th.mine) {
        this.thingHit(th, 12);
        th.vx *= -0.2;
        th.vz *= -0.2;
      }
    }
  },
  thingNet(th, dt) {
    const N = th.net,
      k = Math.min(1, dt * 12);
    N.t += dt;
    const q = Math.min(N.t, 0.2);
    th.x += (N.x + N.vx * q - th.x) * k;
    th.z += (N.z + N.vz * q - th.z) * k;
    th.y += (N.y - th.y) * k;
    th.yaw += (N.yaw - th.yaw) * k;
    th.tip += (th.tipT - th.tip) * k;
    th.vx = N.t < 0.4 ? N.vx : 0;
    th.vz = N.t < 0.4 ? N.vz : 0;
    th.dirty = true;
    if (N.t > 1.2) {
      th.net = null;
      th.vx = th.vz = 0;
    }
  },
  thingsDraw(r) {
    for (const th of r.things) {
      if (!th.dirty || !th.slot) continue;
      th.dirty = false;
      const [m, i] = th.slot;
      if (th.gone) Mx.compose(NIL, Q1.identity(), NIL);
      else {
        const a = (th.tip * Math.PI) / 2;
        Q1.setFromAxisAngle(AX.set(th.ax, 0, th.az).normalize(), a);
        Q1.multiply(Q2.setFromAxisAngle(UP, th.yaw));
        // lying on its side: the middle of the thing stays where it was, the side touches the floor
        const mid = th.h / 2,
          up = th.y + mid * (1 - th.tip) + Math.min(th.r, 0.4) * th.tip;
        P.set(0, -mid, 0).applyQuaternion(Q1);
        P.x += th.x;
        P.y += up;
        P.z += th.z;
        Mx.compose(P, Q1, ONE);
      }
      m.setMatrixAt(i, Mx);
      m.instanceMatrix.needsUpdate = true;
    }
  },
  // everything back in its place, every morning
  thingsRepair() {
    for (const k in this.rooms_) for (const th of this.rooms_[k].things || []) this.thingReset(th);
  },
  // ---------- network ----------
  thingsIn(o) {
    const r = this.rooms_ && this.rooms_[o.r];
    if (!r || !r.dry) return;
    for (const q of o.a) {
      const th = r.things[q[0]];
      if (!th || th.gone) continue;
      if (th.mine && hyp(th.vx, th.vz) > 0.5 && th.by !== q[10]) continue; // I am moving it right now
      th.mine = false;
      th.held = null;
      th.on = null;
      th.far = true;
      th.net = { x: q[1], y: q[2], z: q[3], yaw: q[4], vx: q[8], vz: q[9], t: 0 };
      th.tipT = q[5];
      th.ax = q[6];
      th.az = q[7];
      th.by = q[10];
    }
  },
  thingHoldIn(o) {
    const th = this.thingBy(o.r, o.i),
      t = this.teams.find(q => q.id === o.t);
    if (!th || !t) return;
    this.spill(th);
    th.mine = false;
    th.net = null;
    th.held = t.owner;
    th.by = body(t.owner);
    th.tipT = 0;
    th.far = th.dirty = true;
  },
  thingsSync(send) {
    for (const k in this.rooms_) {
      const l = (this.rooms_[k].things || []).filter(t => t.far && !t.gone && !t.held),
        z = (this.rooms_[k].things || []).filter(t => t.gone).map(t => t.i);
      for (let i = 0; i < l.length; i += 12) send({ k: 'svet:veci', r: k, a: l.slice(i, i + 12).map(t => [t.i, r2(t.x), r2(t.y), r2(t.z), r2(t.yaw), t.tipT, r2(t.ax), r2(t.az), 0, 0, t.by]) });
      if (z.length) send({ k: 'svet:pryc', r: k, a: z });
    }
  },
};
