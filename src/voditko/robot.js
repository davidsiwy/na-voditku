// The robot half of the grip. It never decides: it joins half a second after you, fails one time in five and never twice running.
import { clamp, dampA, wrap } from '../actors.js';
import { every } from '../audio.js';
import { LEASHES } from '../leash.js';

const hyp = Math.hypot;
// one in five goes wrong, never two in a row, and the same for everybody watching
function fails(b) {
  b.fl = b.fl ? 0 : Math.random() < 0.22 ? 1 : 0;
  return b.fl;
}

export const robot = {
  robotStep(e, dt) {
    const b = e.b,
      t = e.team,
      other = e.kind === 'owner' ? t.dog : t.owner;
    b.hold = 0;
    if (e.x.ko || e.x.tied) {
      e.in.m = 0;
      return true;
    }
    if (t.dog.x.hv) return this.robotHeave(e, dt);
    b.hvOn = 0;
    b.anchor = Math.max(0, (b.anchor || 0) - dt);
    if (!t.on || t.sp || t.cart || this.duel) return false;
    // hanging behind somebody: half a second of surprise, then he grabs on. Sometimes he does not
    const flying = e.a.mode === 'drag' || e.x.ski || e.x.vl || t.tow;
    if (flying) {
      if (!b.fly) b.miss = fails(b);
      b.fly = (b.fly || 0) + dt;
      b.hold = b.fly > 0.5 && !b.miss ? 1 : 0;
      e.in.m = 0;
      return true;
    }
    b.fly = 0;
    // you dig in, he digs in too and stays there a while: that makes a wire, a sling, a post
    if (this.grip(other)) {
      b.mir = (b.mir || 0) + dt;
      if (b.mir > 0.5) b.anchor = Math.max(b.anchor, other.kind === 'dog' ? 6 : 0.4);
    } else b.mir = 0;
    if (t.tieK > 3) b.anchor = Math.max(b.anchor, 0.8);
    if (e.kind === 'owner') return this.robotOwner(e, b, t, dt);
    return this.robotDog(e, b, t, dt);
  },
  robotOwner(e, b, t, dt) {
    const d = t.dog;
    if (b.anchor <= 0 || e.down > 0) return false;
    // led away for two seconds, he understands and goes
    if (!this.grip(d) && t.taut > 2.2 && d.in.m > 0.3 && !(t.tieK > 3)) b.anchor = 0;
    b.hold = 1;
    e.in.m = 0;
    e.yaw = dampA(e.yaw, Math.atan2(d.pos.x - e.pos.x, d.pos.z - e.pos.z), 6, dt);
    return true;
  },
  // the owner holds: the dog walks to the far end and makes a wire, or walks round whoever stands there
  robotDog(e, b, t, dt) {
    const o = t.owner,
      L = LEASHES[t.lt].len * (t.leash.left || 1);
    if (e.down > 0) return false;
    // a run is announced: he goes stiff, looks there and only then takes off
    if (b.zoom > 0 && !b.told) {
      b.tell = (b.tell ?? 0.9) - dt;
      e.in.m = 0;
      e.yaw = dampA(e.yaw, b.za ?? e.yaw, 9, dt);
      if (every('tell' + t.id, 0.8)) this.bark(e);
      if (b.tell > 0) return true;
      b.told = 1;
    }
    if (!(b.zoom > 0)) {
      b.told = 0;
      b.tell = undefined;
    }
    if (!this.grip(o) || b.mir < 0.5 || o.a.mode !== 'stand' || o.down > 0) return false;
    b.zoom = 0;
    const n = this.tieNear(o, Math.min(2.7, L - 1.8));
    if (n) {
      // round and round, at arm's length
      const a = Math.atan2(e.pos.x - n.pos.x, e.pos.z - n.pos.z),
        s = (b.dir ||= wrap(a - Math.atan2(o.pos.x - n.pos.x, o.pos.z - n.pos.z)) > 0 ? 1 : -1),
        q = a + s * 0.75;
      this.steer(e, n.pos.x + Math.sin(q) * 1.15, n.pos.z + Math.cos(q) * 1.15, 1, dt, false, 0.1);
      return true;
    }
    b.dir = 0;
    const x = o.pos.x + Math.sin(o.yaw) * (L + 0.1),
      z = o.pos.z + Math.cos(o.yaw) * (L + 0.1),
      D = e.dist(o);
    b.out = D > L * 0.88 ? (b.out || 0) + dt : 0;
    if (b.out > 0.1 && (b.out > 1.2 || hyp(x - e.pos.x, z - e.pos.z) < 0.9)) {
      b.hold = 1;
      e.in.m = 0;
    } else this.steer(e, x, z, 0.95, dt, false, 0.25);
    return true;
  },
  // on the beat, clumsily
  robotHeave(e, dt) {
    const b = e.b,
      t = e.team,
      d = t.dog;
    e.in.m = 0;
    e.in.run = false;
    if (e.kind === 'owner') {
      if (e.down > 0) return true;
      const D = e.dist(d),
        R = Math.min(2.6, LEASHES[t.lt].len * 0.7);
      if (D > R + 0.5 || (!t.on && D > 2.2)) {
        this.steer(e, d.pos.x, d.pos.z, clamp(D / 4, 0.6, 1), dt, D > 7, R);
        return true;
      }
      if (!t.on && D < 3) this.setLeash(t, true);
      e.yaw = dampA(e.yaw, Math.atan2(d.pos.x - e.pos.x, d.pos.z - e.pos.z), 8, dt);
      b.hold = 1;
    }
    b.hvOn = (b.hvOn || 0) + dt;
    if (b.hvOn < 0.9) return true;
    // one try in every beat: good ones land just after RUP, the bad one half a beat late
    const p = this.beatOf(t),
      n = Math.floor((this.time - (t.hv0 || 0)) / 0.86 + 0.5);
    if (n === b.hvN) return true;
    if (b.hvM !== n) {
      b.hvM = n;
      b.bad = fails(b);
      b.late = 0.03 + Math.random() * 0.1;
    }
    const s = p > 0.5 ? p - 1 : p;
    if (b.bad ? s > 0.32 : s > b.late && s < 0.18) {
      b.hvN = n;
      this.heaveTap(e);
    }
    return true;
  },
};
