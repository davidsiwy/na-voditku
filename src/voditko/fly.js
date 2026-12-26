// Flying: the hammer throw with the dog, both of you as a bola when you hold too long, and the bungee slingshot.
import { clamp, wrap, damp } from '../actors.js';
import { fx, every } from '../audio.js';
import { LEASHES } from '../leash.js';
import { sound } from './sound.js';

const hyp = Math.hypot,
  LATE = 3.2, // seconds of spinning until the owner's feet start to leave the ground
  BOLA = 4.2;
// how far a throw of strength k goes
const reach = k => ((8 + 15 * k) * 2 * (4.5 + 6.8 * k)) / 11;

export const flying = {
  // ---------- hammer ----------
  spinStep(t, dt) {
    const s = t.sp,
      o = t.owner;
    if (!s || s.rem) return;
    if (o.x.ko || o.down > 0) {
      t.sp = null;
      if (t === this.team0) this.ui.power(null);
      return;
    }
    // the stick aims, the camera only when nobody touches the stick
    if (o.ctl === 'me' && o.in.m > 0.3) s.aim = Math.atan2(o.in.x, o.in.z);
    s.t += dt;
    s.w = Math.min(13, s.w + dt * 5.2);
    const a0 = s.a;
    s.a += s.w * dt;
    s.R = damp(s.R, 2.3 + (s.w - 2.4) * 0.05, 4, dt);
    o.yaw = s.a;
    o.v = o.vx = o.vz = 0;
    o.in.m = 0;
    const k = clamp((s.w - 2.4) / 10.6),
      late = clamp((s.t - LATE) / (BOLA - LATE));
    if (t === this.team0) this.ui.power(s.k0 ?? k);
    if (every('whs' + t.id, Math.max(0.14, 2.6 / s.w))) fx('svist', { x: o.pos.x, z: o.pos.z, vol: 0.3 + k * 0.5 });
    if (every('whd' + t.id, 0.1)) this.parts.dust(o.pos.x, o.pos.z, 2, this.dirt(o.pos), 1);
    // his shoes leave the grass: last moment to let go
    if (late > 0) {
      o.air = late * 0.34 + Math.abs(Math.sin(s.t * 11)) * 0.1 * late;
      if (every('late' + t.id, 0.2)) sound.creak(0.5 + late * 0.5, o.pos.x, o.pos.z);
    }
    const lock = LEASHES[t.lt].lock;
    if (s.t > BOLA || (lock && s.rel)) return this.bola(t, s.a + Math.PI / 2, lock ? (s.k0 ?? k) : 0.8);
    if (!s.rel) return;
    const want = (s.aim ?? this.cam.yaw) - Math.PI / 2,
      x = wrap(a0 - want),
      y = wrap(s.a - want);
    if (s.rel > 1 || (x <= 0 && y >= 0 && y - x < 2)) {
      t.sp = null;
      this.ui.power(null);
      o.air = 0;
      this.launch_(t, s.aim ?? this.cam.yaw, s.k0 ?? k);
    } else if ((s.rt = (s.rt || 0) + dt) > 1.6) s.rel = 2;
  },
  // soft help: somebody close to the line gets the dog, the bend and the power stay small
  aimDog(t, dir, k) {
    const p = t.dog.pos,
      R = reach(k);
    let b = null,
      bs = 1;
    for (const n of this.npcs) {
      if (!n.a || n.down > 0 || n.type === 'hare' || n.type === 'vendor') continue;
      const dx = n.pos.x - p.x,
        dz = n.pos.z - p.z,
        D = hyp(dx, dz);
      if (D < 5 || D > R * 1.3) continue;
      const a = Math.abs(wrap(Math.atan2(dx, dz) - dir)),
        q = (a / 0.26) * 0.6 + (Math.abs(D - R) / (R * 0.5)) * 0.4;
      if (a < 0.26 && q < bs) {
        bs = q;
        b = { a: Math.atan2(dx, dz), D };
      }
    }
    if (!b) return [dir, k];
    dir += clamp(wrap(b.a - dir), -0.21, 0.21);
    for (let i = 0, k0 = k; i < 8; i++) if (Math.abs(reach(k) - b.D) > 0.6) k = clamp(k + (reach(k) < b.D ? 0.02 : -0.02), k0 - 0.12, k0 + 0.12);
    return [dir, clamp(k)];
  },
  launch_(t, dir, k) {
    const d = t.dog;
    [dir, k] = this.aimDog(t, dir, k);
    this.setLeash(t, false);
    t.fl = this.time;
    if (d.ctl === 'net') {
      this.send({ k: 'ev', t: 'hod', dir, p: k });
      this.predThrow(d, dir, 8 + k * 15, 4.5 + k * 6.8);
    }
    else this.thrown(d, dir, k);
    fx('start', { x: d.pos.x, z: d.pos.z });
    this.shake(0.2 + k * 0.2, d);
  },
  thrown(e, dir, k, sling) {
    const S = 8 + k * 15;
    e.thr = { x: e.pos.x, z: e.pos.z, k, b: 3, t: 0, hit: 0, sling };
    e.vx = Math.sin(dir) * S;
    e.vz = Math.cos(dir) * S;
    e.vy = 4.5 + k * 6.8;
    e.air = Math.max(e.air, 0.8);
    e.yaw = dir;
    e.v = e.run = e.down = e.pant = 0;
    delete e.x.vl;
    delete e.x.lez;
    if (e.a.human) this.speak?.(e, 'Áááááááá!', { force: 1 });
    else this.barkAt(e);
    this.emit('hozen', { t: e.team, e, k });
  },
  // held too long: the hammer takes the hammer thrower along, the leash stays between them
  bola(t, dir, k) {
    const o = t.owner,
      d = t.dog,
      S = 7 + k * 6;
    t.sp = null;
    this.ui.power(null);
    t.fl = this.time;
    if (d.ctl === 'net') this.send({ k: 'voditko:bola', dir, p: k });
    else this.bolaDog(d, dir, k);
    o.a.setMode('drag');
    o.yaw = dir;
    o.vx = Math.sin(dir) * S;
    o.vz = Math.cos(dir) * S;
    o.vy = 5.4;
    o.air = Math.max(0.7, o.air);
    o.rideD = 0;
    this.shake(0.5, o);
    fx('start', { x: o.pos.x, z: o.pos.z });
    sound.twang(1, o.pos.x, o.pos.z);
    this.emit('bola', { t });
  },
  bolaDog(d, dir, k) {
    this.thrown(d, dir, 0.3);
    const S = 7.6 + k * 6;
    d.vx = Math.sin(dir) * S;
    d.vz = Math.cos(dir) * S;
    d.vy = 5.6;
    d.thr.bola = 1;
  },

  // ---------- the dog in the air: he steers and bites the first thing he hits ----------
  airDog(e, dt) {
    const T_ = e.thr;
    if (!T_ || e.team.sp) return this.v0_airDog(e, dt);
    const S = hyp(e.vx, e.vz),
      t = e.team;
    // a robot dog leans towards the nearest victim
    if (e.ctl === 'bot' && S > 3) {
      const n = this.npcs.find(n => n.a && n.down <= 0 && n.type !== 'vendor' && hyp(n.pos.x - e.pos.x, n.pos.z - e.pos.z) < 14 && Math.abs(wrap(Math.atan2(n.pos.x - e.pos.x, n.pos.z - e.pos.z) - Math.atan2(e.vx, e.vz))) < 0.5);
      if (n) {
        const D = hyp(n.pos.x - e.pos.x, n.pos.z - e.pos.z) || 1;
        e.in.x = (n.pos.x - e.pos.x) / D;
        e.in.z = (n.pos.z - e.pos.z) / D;
        e.in.m = 1;
      }
    }
    if (!T_.bit && S > 3.5 && e.air < 2) {
      for (const n of this.npcs) {
        if (!n.a || n.down > 0 || n.carried || n.x.tied) continue;
        if (hyp(n.pos.x - e.pos.x, n.pos.z - e.pos.z) > 0.62 + (n.fat || 0) * 0.2 + S * dt) continue;
        this.flyBite(e, n, S);
        break;
      }
    }
    this.v0_airDog(e, dt);
    // he lands without a leash or with it, but he always lands somewhere
    if (!e.thr && T_.bola) e.down = Math.max(e.down, 1);
    if (!e.thr) this.emit('dopad', { t, e, m: hyp(e.pos.x - T_.x, e.pos.z - T_.z), bit: T_.bit ? 1 : 0 });
  },
  flyBite(e, n, S) {
    const T_ = e.thr;
    T_.bit = n;
    fx('kousnuti', { x: n.pos.x, z: n.pos.z });
    this.shake(0.4, e);
    this.juice && this.juice('hit', n.pos, 1);
    // whatever the victim had is in his teeth now
    if (n.type === 'grill' && n.st === 'idle') this.steal(e, n);
    else if (n.type === 'kuryr' && !n.robbed) this.steal(e, n);
    else if (!e.loot && this.lootOf(n)) this.grab(e, n);
    e.a.do('eat', 0.6);
    if (n.type !== 'vendor') this.hurt(n, { id: 'pes', dmg: 14 + S, x: e.pos.x, z: e.pos.z, vx: e.vx * 0.55, vy: 3, vz: e.vz * 0.55, by: e, air: 1, k: T_.k });
    T_.hit++;
    e.vx *= 0.34;
    e.vz *= 0.34;
    e.vy = Math.max(e.vy, 1.6);
    this.emit('zakous', { t: e.team, e, n });
  },

  // ---------- slingshot with the rubber leash ----------
  jump(e) {
    const t = e && e.team;
    if (e && this.slingOk(t, e)) return this.sling(t, e);
    return this.v0_jump(e);
  },
  slingOk(t, e) {
    return !!(t && t.on && !t.sp && !t.tow && t.r && LEASHES[t.lt].el > 0.5 && t.r.stretch > 0.8 && e.down <= 0 && e.air <= 0.05 && !e.thr && !t.dog.x.hv);
  },
  // e lets go of the ground. When the other one is not holding on, it is him who flies
  sling(t, e) {
    const other = e === t.owner ? t.dog : t.owner,
      who = this.grip(other) || other.x.nal ? e : other,
      q = Math.min(3.6, t.r.stretch),
      ow = who === t.owner,
      x = ow ? t.r.ax : t.r.bx,
      z = ow ? t.r.az : t.r.bz;
    this.send({ k: 'voditko:sling', w: who.kind, x, z, q });
    this.slingGo(t, who, x, z, q);
  },
  slingGo(t, e, x, z, q) {
    const S = 8 + q * 4.4;
    sound.shot(q / 3.6, e.pos.x, e.pos.z);
    t.leash.pluck(1);
    t.slT = this.time;
    if (!e.mine) return;
    this.parts.dust(e.pos.x, e.pos.z, 14, this.dirt(e.pos), 1.8);
    this.shake(0.35, e);
    if (e.kind === 'dog') {
      this.thrown(e, Math.atan2(x, z), 0.4, 1);
      e.vy = 1.9 + q * 0.55;
      e.air = 0.35;
      t.fl = this.time;
    } else {
      e.a.setMode('drag');
      e.yaw = Math.atan2(x, z);
      e.vy = 2.4 + q * 0.6;
      e.air = 0.4;
      e.rideD = 0;
    }
    e.vx = x * S;
    e.vz = z * S;
    this.emit('prak', { t, e, k: q });
  },
};
