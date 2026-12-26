// THE GRIP LAW. ACT held = I hold on, released = I let go. One rule for the owner's feet and for the dog's paws.
// The leash hands every mistake of one over to the other: whoever holds on to the ground throws the other one.
// These methods are mixed into Game by src/mod/voditko.js. Every phone moves only its own bodies (e.mine).
import { V3, clamp, damp, dampA, wrap } from '../actors.js';
import { LEASHES } from '../leash.js';
import { fx, sample, every } from '../audio.js';
import { sound } from './sound.js';
import { say } from './text.js';

const hyp = Math.hypot;

// numbers to tune by feel, speeds in metres per second
export const TUNE = {
  flip: 4.6, // a dog running away faster than this is turned over when the owner holds
  ski: 9.2, // faster than this and the owner goes along on his heels
  fly: 4.4, // a soft owner is pulled off his feet
  slip: 1.3, // seconds to grab on before the leash slips out of the hand
  dig: 2.3, // an owner walking away faster than this from a dug in dog lands on his back
  rug: 0.7, // a dog who does nothing and is pulled faster than this lies down and is dragged
};

// speed of a body; one that is computed on another phone moves in small jumps, so its reported speed is used
const V1 = { x: 0, z: 0 },
  V2 = { x: 0, z: 0 };
function speed(e, out) {
  if (e.ctl === 'net') {
    out.x = Math.sin(e.yaw) * e.v;
    out.z = Math.cos(e.yaw) * e.v;
  } else {
    out.x = e.vx;
    out.z = e.vz;
  }
  return out;
}

export const law = {
  // ---------- who holds on ----------
  grip(e) {
    return !!(e && e.x.hold);
  },
  // LEASH does nothing while somebody hangs, tugs or is dragged: a tap must never drop a partner by accident
  leashBusy(t = this.team0) {
    const o = t.owner,
      d = t.dog;
    return !!(this.tug || d.x.hv || o.a.mode === 'drag' || o.x.ski || d.x.vl || t.hang || t.tow || o.x.tied || d.x.tied || o.x.nal || d.x.nal || (t.on && this.grip(o) && this.grip(d)));
  },
  gripStep(t) {
    for (const e of [t.owner, t.dog]) {
      if (!e.mine) continue;
      const can = !(e.x.ko || e.x.tied || e.x.nal) && (e.down <= 0 || e.a.mode === 'drag'),
        h = can && (e.ctl === 'me' ? this.wantHold(e) : e.b.hold);
      if (h) {
        if (!e.x.hold) e.gripT = this.time;
        e.x.hold = 1;
        if (e.kind === 'owner') e.brace = Math.max(e.brace || 0, 0.2);
      } else if (e.x.hold) delete e.x.hold;
    }
  },
  weightO(t, o) {
    if (o.x.nal) return 1e6;
    if (t.cart) return this.grip(o) ? 130 : 24;
    if (o.x.ko || o.x.tied || (o.down > 0 && o.a.mode !== 'drag')) return 26;
    if (o.a.mode === 'drag') return 30;
    if (o.air > 0.3) return 40;
    const boots = (1 + (t.ups.boty || 0) * 0.3) * (1 + (o.fat || 0) * 0.4);
    return (o.x.ski ? 95 : this.grip(o) ? 280 : 64) * boots;
  },
  weightD(t, d, D) {
    if (d.x.nal) return 1e6;
    if (d.x.hv) return 420; // his teeth are in the ground
    if (d.x.ko || d.x.tied || d.down > 0) return 24;
    if (d.x.vl) return 26;
    if (this.grip(d) && d.air <= 0.1) return 230 + d.fat * 110;
    return (44 + d.fat * 46) * (1 + D.kg) + (d.run === 2 ? 34 + d.v * 5 : 0) + (d.rocket > 0 ? 400 : 0);
  },

  // ---------- the button ----------
  // ACT is one button: it holds on when it was not pressed for something else
  wantHold(e) {
    if (!this.ui.in.act || this.mode || this.dlg || this.duel) return false;
    if (e !== this.me && !(this.role === 'both' && e.kind === 'owner')) return false;
    const k = this.actLock;
    // whatever he pressed it for, a finger that stays there means: hold on
    return !k || !!(k.grip || k.idle || k.hold) || (!k.dn && this.time - (this.actT0 || 0) > 0.5);
  },
  // offer DRŽET when the leash is about to matter, and keep the button still for a moment
  wantsGrip(e) {
    const t = e.team,
      o = t.owner,
      d = t.dog;
    if (!t.on || t.sp || this.duel || d.x.hv || e.down > 0 && e.a.mode !== 'drag') return false;
    const L = t.leash.L,
      D = o.dist(d);
    let w;
    if (t.tow) w = true;
    else if (e === o) w = o.a.mode === 'drag' || !!o.x.ski || (d.run > 0 && D > L * 0.3) || (t.taut && (t.pd > 2.6 || this.grip(d)));
    else {
      const n = this.nose(d);
      if (n && n.d < 1.5) return false;
      w = !!d.x.vl || (t.taut && (t.po > 1.2 || (this.grip(o) && d.in.m > 0.3))) || (hyp(o.vx, o.vz) > 4 && D > L * 0.45);
    }
    if (w || (this.ui.in.act && this.actLock && this.actLock.grip)) e.offT = this.time + 0.7;
    return (e.offT || 0) > this.time;
  },

  // ---------- the leash itself ----------
  leashStep(t, dt) {
    const o = t.owner,
      d = t.dog,
      l = t.leash,
      D = LEASHES[t.lt] || LEASHES.klasika,
      T = TUNE;
    this.gripStep(t);
    if (!t.on || t.sp || t.tow || (this.apart && this.apart(t))) {
      t.tens = t.en = t.po = t.pd = t.lead = 0;
      t.r = null;
      t.tgt = null;
      t.tieK = 0;
      if (!t.on) this.tailStep(t, dt);
      if (t.tow) this.towStep(t, dt);
      return;
    }
    const a = (this._a ||= V3()).set(o.pos.x, 0, o.pos.z),
      b = (this._b ||= V3()).set(d.pos.x + Math.sin(d.yaw) * 0.25, 0, d.pos.z + Math.cos(d.yaw) * 0.25),
      low = o.a.mode === 'drag';
    this.W.near((a.x + b.x) / 2, (a.z + b.z) / 2, Math.min(14, l.L * 0.7 + 1.5), this.obs);
    // somebody in the air or behind a running dog flies over the bushes, his leash does too
    if (low || d.rocket > 0 || d.thr || o.air > 0.8 || d.air > 0.8) {
      this.obs.length = 0;
      l.wraps.length = 0;
    }
    this.tieTrack(t, a, b, dt);
    const r = l.solve(a, b, this.obs, dt),
      s = r.stretch;
    t.r = r;
    t.tens = clamp(s / 0.35, 0, 2);
    // how fast each end runs away from the rope
    speed(o, V1);
    speed(d, V2);
    const po = (t.po = -(V1.x * r.ax + V1.z * r.az)),
      pd = (t.pd = -(V2.x * r.bx + V2.z * r.bz)),
      hold = this.grip(o),
      dug = this.grip(d);
    t.lead = 0;
    if (s <= 0) {
      t.taut = 0;
      t.en = Math.max(0, (t.en || 0) - dt * 2);
      if (o.mine && t.on) this.slipStep(t, dt, D, hold, low);
      this.wire(t, r, a, b, dt);
      return;
    }
    if (!t.taut && po + pd > 2.5 && every('twg' + t.id, 0.25)) {
      sound.twang(clamp((po + pd - 2) / 9), b.x, b.z, t.lt === 'kotva');
      l.pluck && l.pluck(clamp((po + pd) / 11));
    }
    t.taut = (t.taut || 0) + dt;
    const el = D.el > 0.5,
      Mo = this.weightO(t, o),
      Md = this.weightD(t, d, D),
      so = Md / (Mo + Md),
      sd = 1 - so,
      boots = 1 + (t.ups.boty || 0) * 0.15,
      // a fat or well wound up dog pulls harder than his speed says
      pow = pd * (1 + d.fat * 0.45) * (d.run === 2 && d.combo > 3 ? 1.1 : 1) * (d.rocket > 0 ? 3 : 1),
      rest = this.time - (t.jk || -9);

    // ---------- what the jerk does to the owner ----------
    if (o.mine && o.down <= 0 && !low && !t.cart && !o.x.nal && !el) {
      if (!hold && pd > T.fly && so > 0.44 && s > 0.06) this.flagOff(t, r, pd);
      else if (hold && !o.x.ski && s > 0.06 && pow > T.ski * boots) this.skiOn(t, r, pd);
      else if (dug && po > T.dig && rest > 1.2) this.feetUp(t, r, po);
    }
    // ---------- and to the dog ----------
    if (d.mine && d.down <= 0 && !d.x.nal && !d.thr && !el) {
      if (hold && !o.x.ski && pd > T.flip && pow <= T.ski * boots && rest > 1.2) this.flipDog(t, r, pd);
      else if (!dug && !d.x.vl && po > T.rug && d.in.m < 0.1 && d.air <= 0 && d.ctl !== 'bot' && (t.pullT = (t.pullT || 0) + dt) > 0.22) this.rugOn(t);
    }
    if (po <= T.rug) t.pullT = 0;

    // ---------- the pull, shared by weight ----------
    const k = (el ? 9 : 70) * D.pull;
    const pull = (e, dx, dz, sh, mine, other) => {
      if (!e.mine || e.x.nal) return;
      const sep = mine + other;
      // a leash that suddenly lies round a tree must not fire anybody into orbit
      let j = Math.min(s, el ? 5 : 1.2) * k * sh * dt;
      if (el) j += Math.max(0, mine) * sh * 2 * dt;
      else if (sep > 0) j += sep * sh * Math.min(1, dt * 20);
      e.vx += dx * j;
      e.vz += dz * j;
      if (!el) {
        const c = Math.min(s, 0.6) * sh * Math.min(1, dt * 11);
        e.pos.x += dx * c;
        e.pos.z += dz * c;
      }
    };
    pull(o, r.ax, r.az, so, po, pd);
    pull(d, r.bx, r.bz, sd, pd, po);
    if (d.run !== 2 && d.mine && !el) d.v = Math.max(0, Math.min(d.v, hyp(d.vx, d.vz) + 0.3));
    // a soft owner who does nothing is led for a walk by his dog
    if (!hold && !low && pd > 0.3) t.lead = Math.min(3.3, pd + s * 2);
    if (o.x.ski && d.mine && d.run === 2) d.tired = Math.min(1, d.tired + dt * 0.09);

    // ---------- both hold: the strap sings, whoever lets go first decides who falls ----------
    if (hold && dug) {
      const push = (o.in.m > 0.3 && o.in.x * r.ax + o.in.z * r.az < -0.2) || (d.in.m > 0.3 && d.in.x * r.bx + d.in.z * r.bz < -0.2) || s > 0.12;
      if (push) t.en = Math.min(1, (t.en || 0) + dt * 0.55);
      if (every('crk' + t.id, 0.36 - t.en * 0.2)) sound.creak(t.en, (a.x + b.x) / 2, (a.z + b.z) / 2);
      l.shiver = t.en;
    } else {
      if (t.en > 0.25) this.someoneLetGo(t, r, hold, dug);
      t.en = 0;
      l.shiver = 0;
    }
    if (o.mine) this.slipStep(t, dt, D, hold, low);
    this.leashSpecial(t, dt, D, r, s, pd, po, hold, dug);
    this.wire(t, r, a, b, dt);
  },

  // ---------- outcomes ----------
  // the dog reached the end and the owner stands like a rock
  flipDog(t, r, pd) {
    const d = t.dog,
      A = d.a;
    t.jk = this.time;
    d.run = 0;
    d.combo = 0;
    d.v = 0;
    A.spin = 0;
    d.vx = r.bx * pd * 0.3;
    d.vz = r.bz * pd * 0.3;
    d.vy = 2.4 + Math.min(2.6, pd * 0.26);
    d.air = Math.max(d.air, 0.12);
    d.yk = 0.7;
    d.down = 1.05 + d.fat * 0.45;
    A.actn = null;
    A.tumD = A.tumble = d.down * 0.8;
    A.tumN = -1;
    fx('hrk', { x: d.pos.x, z: d.pos.z });
    this.shake(0.22, d);
    this.emit('fall', { e: d });
    this.emit('trhnuti', { t, e: d, v: pd });
  },
  // a soft owner is pulled off his feet: he waves behind the dog like a flag and lands on his belly
  flagOff(t, r, pd) {
    const o = t.owner;
    t.jk = this.time;
    t.slip = 0;
    delete o.x.ski;
    o.a.setMode('drag');
    o.vx = r.ax * pd * 0.95;
    o.vz = r.az * pd * 0.95;
    o.yaw = Math.atan2(r.ax, r.az);
    o.air = Math.max(o.air, 0.3);
    o.vy = 1.7 + Math.min(3.2, (pd - 4) * 0.5);
    o.rideX = o.pos.x;
    o.rideZ = o.pos.z;
    o.rideD = 0;
    t.beer = Math.max(0, t.beer - 0.08);
    this.shake(0.3, o);
    fx('svist', { x: o.pos.x, z: o.pos.z, vol: 0.8 });
    sample(o.def.sex === 'f' ? 'smichZ' : 'smichM', { x: o.pos.x, z: o.pos.z, vol: 0.35, rate: 1.25 });
    this.prog(t, 'drag');
    this.emit('vlek', { t, e: o });
  },
  // the dog is stronger than a planted owner: heels in the ground and off we go
  skiOn(t, r, pd) {
    const o = t.owner;
    t.jk = this.time;
    o.x.ski = 1;
    o.vx = r.ax * pd * 0.7;
    o.vz = r.az * pd * 0.7;
    o.rideD = 0;
    this.shake(0.2, o);
    this.prog(t, 'drag');
    this.emit('vlek', { t, e: o, ski: 1 });
  },
  // the owner wanted to go, the dog did not: legs fly forward and he lands on his back
  feetUp(t, r, po) {
    const o = t.owner;
    t.jk = this.time;
    this.fall(o, 1.15, -r.ax * po * 0.35, -r.az * po * 0.35);
    o.a.fallBack = true;
    o.yaw = Math.atan2(-r.ax, -r.az);
    o.air = 0.08;
    o.vy = 1.5 + Math.min(2, po * 0.3);
    delete o.x.ski;
    sound.twang(0.7, o.pos.x, o.pos.z, t.lt === 'kotva');
    this.emit('trhnuti', { t, e: o, v: po });
  },
  // two mules were pulling and one of them stopped: the other one lands on his bum, the first one is snatched after him
  someoneLetGo(t, r, hold, dug) {
    const o = t.owner,
      d = t.dog,
      e = t.en;
    t.jk = this.time;
    sound.twang(0.5 + e * 0.5, (o.pos.x + d.pos.x) / 2, (o.pos.z + d.pos.z) / 2, t.lt === 'kotva');
    if (hold && !dug) {
      if (o.mine) {
        this.fall(o, 0.9 + e * 0.5, -r.ax * (1.5 + e * 3), -r.az * (1.5 + e * 3));
        o.a.fallBack = true;
        o.yaw = Math.atan2(r.ax, r.az);
        o.vy = 1.2 + e * 1.4;
        o.air = 0.06;
      }
      if (d.mine) this.snatch(d, r.bx, r.bz, e);
    } else if (dug && !hold) {
      if (d.mine) {
        d.vx = -r.bx * (1.5 + e * 3);
        d.vz = -r.bz * (1.5 + e * 3);
        d.vy = 1.2 + e * 1.6;
        d.air = 0.06;
        d.run = 0;
        d.down = 0.8 + e * 0.4;
        d.a.tumD = d.a.tumble = d.down;
        d.a.tumN = -1;
      }
      if (o.mine) this.snatch(o, r.ax, r.az, e);
    }
    this.emit('povolil', { t, by: hold ? d : o, k: e });
  },
  snatch(e, dx, dz, k) {
    const S = 2.5 + k * 5;
    e.vx = dx * S;
    e.vz = dz * S;
    if (k < 0.5) return;
    if (e.kind === 'owner') this.fall(e, 0.9, 0, 0), (e.a.fallBack = false);
    else {
      e.down = 0.8;
      e.a.tumD = e.a.tumble = 0.8;
      e.a.tumN = 1;
      e.run = 0;
    }
    e.yaw = Math.atan2(dx, dz);
    e.vy = 1.5 + k * 2;
    e.air = Math.max(e.air, 0.1);
  },
  // not holding while you fly behind the dog: it runs through your fingers
  slipStep(t, dt, D, hold, low) {
    if (!low || hold || D.lock || t.tow) {
      if (t.slip && this.me === t.owner) this.ui.hej(null);
      t.slip = 0;
      return;
    }
    t.slip = (t.slip || 0) + dt;
    if (this.me === t.owner) this.ui.hej(clamp(t.slip / TUNE.slip));
    if (t.slip > TUNE.slip) {
      if (this.me === t.owner) this.ui.hej(null);
      t.slip = 0;
      this.letGo(t);
    }
  },

  // ---------- bodies that are moved by the leash ----------
  // hook at the top of moveOwner: true = I moved him
  ownerOv(o, dt) {
    const t = o.team,
      A = o.a;
    if (o.x.tied) this.tiedStep(o, dt);
    if (t.tow) return this.towBody(o, 1, dt);
    if (t.cart) return false;
    if (o.x.ski && (!t.on || !this.grip(o) || o.down > 0)) {
      delete o.x.ski;
      if (o.down <= 0 && hyp(o.vx, o.vz) > 2.5) {
        // let go of the ground: over the toes and onto the belly
        A.setMode('drag');
        o.air = Math.max(o.air, 0.2);
        o.vy = 1.6;
        t.slip = 0;
      }
    }
    if (o.x.ski || (A.mode === 'drag' && o.down <= 0)) {
      this.slideStep(o, dt);
      return true;
    }
    // hands off the stick: the dog leads
    if (t.lead > 0.3 && t.r && o.in.m < 0.1 && !this.grip(o) && o.down <= 0) {
      o.in.x = t.r.ax;
      o.in.z = t.r.az;
      o.in.m = clamp(t.lead / 3.15);
      o.in.run = false;
    }
    return false;
  },
  // hook in moveDog
  dogOv(d, dt) {
    if (d.x.tied) this.tiedStep(d, dt);
    if (d.team.tow) return this.towBody(d, -1, dt);
    if (d.x.vl) {
      this.rugStep(d, dt);
      return true;
    }
    if (this.grip(d) && d.down <= 0 && d.team.on && !this.tug) {
      d.in.m *= 0.2;
      d.in.run = false;
      if (d.run === 1) d.run = 0;
      // sits down and leans back
      if (d.team.tens > 0.02 || d.team.taut) {
        const A = d.a;
        if (A.actn === 'dig' || d.x.hv) return false;
        if (A.actn !== 'sit') A.do('sit', 0.8);
        else A.actT = Math.min(A.actT, 0.4);
        if (d.team.r) d.yaw = dampA(d.yaw, Math.atan2(d.team.r.bx, d.team.r.bz), 10, dt);
      }
    }
    return false;
  },
  // on the belly or on the heels behind the dog. The stick carves to the sides like on water skis
  slideStep(o, dt) {
    const t = o.team,
      A = o.a,
      W = this.W,
      I = o.in,
      ski = !!o.x.ski;
    let S = hyp(o.vx, o.vz);
    if (o.air <= 0) {
      const f = Math.exp(-(ski ? 0.75 : t.on ? 0.9 : 2.4) * dt);
      o.vx *= f;
      o.vz *= f;
    }
    if (I.m > 0.1 && S > 1.5) {
      const ux = o.vx / S,
        uz = o.vz / S,
        q = (I.x * uz - I.z * ux) * (ski ? 11 : 8) * dt;
      o.vx += uz * q;
      o.vz -= ux * q;
      const n = S / (hyp(o.vx, o.vz) || 1);
      o.vx *= n;
      o.vz *= n;
      o.carve = damp(o.carve || 0, clamp(q / dt / 9, -1, 1), 8, dt);
    } else o.carve = damp(o.carve || 0, 0, 8, dt);
    const hx = o.pos.x,
      hz = o.pos.z;
    if (o.air <= 0 && S > 5.5) this.crest(o, S);
    o.pos.x += o.vx * dt;
    o.pos.z += o.vz * dt;
    this.fly(o, dt);
    const hit = W.collide(o.pos, o.sizeR, o.air > 0.6 ? 1 : 0);
    this.hole && this.holeStep(o, dt);
    o.pos.y = W.height(o.pos.x, o.pos.z);
    S = hyp(o.vx, o.vz);
    o.sp = S;
    o.rideD = (o.rideD || 0) + hyp(o.pos.x - hx, o.pos.z - hz);
    if (S > 0.8) {
      const to = ski && t.r ? Math.atan2(t.r.ax, t.r.az) : Math.atan2(o.vx, o.vz);
      o.yaw = dampA(o.yaw, to, 9, dt);
    }
    A.roll = ski ? 0 : damp(A.roll || 0, (o.carve || 0) * 0.7, 8, dt);
    o.v = ski ? 0 : S;
    if (hit > 0.3 && S > 4.8 && o.air < 1) return this.bonk(o, S);
    this.rideDust(o, S, ski);
    if (S > 4.2) this.ramp(o, S);
    // the glass is held high, but not that high
    if (!ski && o.air <= 0 && S > 2) t.beer = Math.max(0, t.beer - dt * 0.035);
    if (ski) {
      A.crouch = damp(A.crouch || 0, 0.62, 8, dt);
      o.brace = 0.3;
      t.tens = Math.max(t.tens, 1.2);
      if (S < 2.2) delete o.x.ski;
    } else if (S < 1 || !t.on) {
      if ((o.upT = (o.upT || 0) + dt) > (t.on ? 0.35 : 0.75) && o.air <= 0) this.standUp(o);
    } else o.upT = 0;
  },
  standUp(o) {
    o.a.setMode('stand');
    o.a.roll = 0;
    o.upT = 0;
    o.down = 0;
    this.emit('dojel', { t: o.team, e: o, m: o.rideD || 0 });
    o.rideD = 0;
  },
  // over the crest of a hill he leaves the ground
  crest(e, S) {
    const W = this.W,
      ux = (e.vx / S) * 0.7,
      uz = (e.vz / S) * 0.7,
      h = W.height(e.pos.x, e.pos.z),
      up = h - W.height(e.pos.x - ux, e.pos.z - uz),
      on = W.height(e.pos.x + ux, e.pos.z + uz) - h;
    if (((up - on) * S * S) / 0.49 > 15 && up > 0.02) {
      e.vy = Math.min(4.6, (up / 0.7) * S * 0.9 + 0.8);
      e.air = 0.02;
    }
  },
  rideDust(o, S, ski) {
    if (o.air > 0.1 || S < 1.5) return;
    const c = this.dirt(o.pos),
      hard = this.W.surface(o.pos.x, o.pos.z) === 'asfalt';
    if (every('dr' + o.team.id, ski ? 0.05 : 0.08)) {
      const x = o.pos.x + (o.vx / S) * (ski ? 0.3 : -0.2),
        z = o.pos.z + (o.vz / S) * (ski ? 0.3 : -0.2);
      if (ski && hard)
        this.parts.add(x, o.pos.y + 0.05, z, -o.vx * 0.3 + Math.random() - 0.5, 1.2 * Math.random(), -o.vz * 0.3 + Math.random() - 0.5, { c: [1, 0.7, 0.2], glow: 2.2, s: 0.02, g: 7, d: 0.35 });
      else this.parts.dust(x, z, 1, c, ski ? 1.5 : 1.2);
      // two furrows, or one wide stripe of a belly
      if (!hard && every('ry' + o.team.id, 0.07)) {
        const px = (o.vz / S) * 0.1,
          pz = (-o.vx / S) * 0.1;
        if (ski) for (const q of [1, -1]) this.decals.add(x + px * q, z + pz * q, 0.07, [0.3, 0.21, 0.12], 0.6, 14);
        else this.decals.add(o.pos.x, o.pos.z, 0.2, [0.34, 0.3, 0.14], 0.35, 10);
      }
    }
    if (every('drs' + o.team.id, 0.24)) sound.scrape(clamp(S / 11), o.pos.x, o.pos.z, hard);
  },
  // a rider is a bowling ball
  ramp(e, S) {
    for (const n of this.npcs) {
      if (n.down > 0 || n.type === 'vendor' || n.latch || !n.a || n.x.tied) continue;
      if (hyp(n.pos.x - e.pos.x, n.pos.z - e.pos.z) > 0.72 || e.air > 1.3) continue;
      this.hurt(n, { id: 'jizda', dmg: 6 + S, x: e.pos.x, z: e.pos.z, vx: e.vx * 0.75, vy: 2 + S * 0.25, vz: e.vz * 0.75, by: e });
      fx('bowling', { x: n.pos.x, z: n.pos.z });
      e.vx *= 0.93;
      e.vz *= 0.93;
    }
    for (const q of this.ents) if (q.team !== e.team && q.mine && q.down <= 0 && q.dist(e) < 0.7) this.fall(q, 1.2, e.vx * 0.6, e.vz * 0.6);
  },
  // a tree. If he held on, the dog finds out too
  bonk(o, S) {
    const t = o.team;
    o.vx *= -0.18;
    o.vz *= -0.18;
    delete o.x.ski;
    fx('drzka', { x: o.pos.x, z: o.pos.z });
    this.shake(0.4, o);
    this.parts.burst(o.a.headTop(V3()), 12, [0.35, 0.6, 0.2], { v: 2, up: 1.4, s: 0.05 });
    this.stars(o);
    o.a.setMode('stand');
    this.fall(o, 1.3, 0, 0);
    this.emit('strom_bum', { t, e: o, v: S });
    if (!t.on) return;
    if (this.grip(o)) t.jk = -9;
    else this.letGo(t);
  },

  // ---------- the dog as a rug ----------
  rugOn(t) {
    const d = t.dog;
    d.x.vl = d.x.lez = 1;
    d.run = 0;
    d.combo = 0;
    d.a.spin = 0;
    d.a.actn = null;
    d.rugT = 0;
    this.emit('koberec', { t, e: d });
  },
  rugOff(d) {
    delete d.x.vl;
    delete d.x.lez;
    d.v = 0;
  },
  rugStep(d, dt) {
    const t = d.team,
      W = this.W;
    if (d.in.m > 0.1 || this.grip(d) || !t.on || d.down > 0) return this.rugOff(d);
    const f = Math.exp(-3.4 * dt);
    d.vx *= f;
    d.vz *= f;
    d.pos.x += d.vx * dt;
    d.pos.z += d.vz * dt;
    this.fly(d, dt);
    W.collide(d.pos, d.sizeR, 0);
    d.pos.y = W.height(d.pos.x, d.pos.z);
    const S = (d.sp = hyp(d.vx, d.vz));
    d.v = 0;
    if (t.r && S > 0.3) d.yaw = dampA(d.yaw, Math.atan2(t.r.bx, t.r.bz), 6, dt);
    d.tired = Math.max(0, d.tired - dt * 0.2);
    if (S > 0.8) {
      d.rugT = 0;
      if (every('rg' + t.id, 0.13)) this.parts.dust(d.pos.x, d.pos.z, 1, this.dirt(d.pos), 0.9);
      if (every('rgs' + t.id, 0.4)) sound.scrape(0.25, d.pos.x, d.pos.z);
    } else if ((d.rugT += dt) > 1.6) this.rugOff(d);
  },
};
