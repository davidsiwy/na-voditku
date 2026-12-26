// A dog without his owner. The leash that slipped trails behind him, his victims queue politely in front of the owner,
// and he comes back only for something better than what he is doing.
import { V3, clamp, dampA } from '../actors.js';
import { fx, every } from '../audio.js';
import { LEASHES } from '../leash.js';
import { sound } from './sound.js';
import { TXT, line } from './text.js';

const hyp = Math.hypot;

// a wronged person walks to the owner and waits in the queue
function queueOv(n, dt, g) {
  const v = n.vic,
    t = v.t,
    o = t.owner;
  if (n.down > 0 || n.x.tied) return false;
  v.T += dt;
  if (!g.teams.includes(t) || v.T > 60 || o.dist(n) > 70) return g.queueOff(n);
  const Q = g.npcs.filter(q => q.vic && q.vic.t === t),
    i = Q.indexOf(n),
    h = (t.qa ??= Math.atan2(n.pos.x - o.pos.x, n.pos.z - o.pos.z)),
    R = 1.45 + i * 0.85,
    there = n.go(o.pos.x + Math.sin(h) * R, o.pos.z + Math.cos(h) * R, 3, dt, 0.35);
  n.pos.x += Math.sin(n.yaw) * n.v * dt;
  n.pos.z += Math.cos(n.yaw) * n.v * dt;
  g.W.collide(n.pos, n.r);
  if (!there && hyp(o.pos.x - n.pos.x, o.pos.z - n.pos.z) > R + 1) return true;
  n.face(o.pos.x, o.pos.z, dt);
  n.x.fr = i + 1;
  if (i > 0) return true;
  v.W = (v.W || 0) + dt;
  if (!v.said && v.W > 0.6) {
    v.said = 1;
    const l = line(g, TXT.queue);
    if (l) n.say(l, { force: 1 });
  }
  // the dog comes running happily: nothing to deny any more
  if (v.W > 1.2 && t.dog.dist(o) < 3.6) return g.queueEnd(n, 'dog');
  // nobody answers: he drinks up and goes
  if (v.W > 12) return g.queueEnd(n, 'beer');
  return true;
}

export const loose = {
  // ---------- it slipped ----------
  letGo(t) {
    if (!t.on) return;
    const h = t.owner.a.hand('R', V3());
    this.setLeash(t, false);
    t.hx = h.x;
    t.hz = h.z;
    t.dropT = this.time;
    if (t.dog.mine) t.dog.x.tail = 1;
    this.send({ k: 'voditko:tail', id: t.id });
    fx('svist', { x: h.x, z: h.z });
    this.emit('utek', { t });
  },
  // the handle hops behind the dog over the grass, whoever catches it has him again
  tailStep(t, dt) {
    const d = t.dog,
      o = t.owner;
    if (!d.x.tail) {
      t.hx = undefined;
      return;
    }
    const D = LEASHES[t.lt];
    if (t.hx === undefined) {
      t.hx = o.pos.x;
      t.hz = o.pos.z;
      t.dropT = this.time;
    }
    // the reel winds itself up and arrives at the dog's head
    t.tl = Math.min(t.tl ?? 9, Math.min(4, D.len) * (t.leash.left || 1));
    if (D.reel) {
      t.tl = Math.max(0.7, t.tl - dt * 5);
      if (t.tl <= 0.7 && !t.bonk) {
        t.bonk = 1;
        fx('cink', { x: d.pos.x, z: d.pos.z });
        if (d.mine && d.down <= 0) this.trip_(d);
      }
      if (d.v > 1 && every('rach' + t.id, 0.16)) sound.scrape(0.4, t.hx, t.hz, 1);
    }
    const dx = t.hx - d.pos.x,
      dz = t.hz - d.pos.z,
      q = hyp(dx, dz) || 1;
    if (q > t.tl) {
      const k = 1 - Math.exp(-14 * dt);
      t.hx -= (dx / q) * (q - t.tl) * k;
      t.hz -= (dz / q) * (q - t.tl) * k;
      if (every('tl_' + t.id, 0.15)) this.parts.dust(t.hx, t.hz, 1, this.dirt({ x: t.hx, z: t.hz }), 0.5);
    }
    // the owner steps on it
    if (o.mine && this.time - t.dropT > 1 && (o.down <= 0 || o.a.mode === 'drag') && hyp(o.pos.x - t.hx, o.pos.z - t.hz) < 0.75) this.catchTail(t);
  },
  catchTail(t) {
    t.tl = undefined;
    t.bonk = 0;
    sound.twang(0.7, t.hx, t.hz, t.lt === 'kotva');
    this.setLeash(t, true);
    if (t.dog.mine) delete t.dog.x.tail;
    this.emit('chycen', { t });
  },
  // a dive for the handle
  dive(o) {
    const t = o.team,
      dx = t.hx - o.pos.x,
      dz = t.hz - o.pos.z,
      q = hyp(dx, dz) || 1;
    o.a.setMode('drag');
    o.yaw = Math.atan2(dx, dz);
    o.vx = (dx / q) * 7.5;
    o.vz = (dz / q) * 7.5;
    o.vy = 2.3;
    o.air = 0.2;
    o.rideD = 0;
    o.upT = 0;
    fx('svist', { x: o.pos.x, z: o.pos.z });
  },

  // ---------- the queue ----------
  wronged(n, t) {
    if (!n || !n.a || n.quad || n.vic || n.hon || ['vendor', 'sit', 'cop', 'fet', 'boss', 'bookie', 'statue', 'potvora', 'kuryr', 'grill'].includes(n.type)) return;
    if (!this.simHost()) return void this.send({ k: 'voditko:stiz', i: n.i, id: t.id });
    if (this.npcs.filter(q => q.vic && q.vic.t === t).length >= 3 || (n.ov && !n.vic)) return;
    if (this.time - (n.vicT ?? -999) < 90) return;
    n.vicT = this.time;
    if (!this.npcs.some(q => q.vic && q.vic.t === t)) t.qa = undefined;
    n.vic = { t, T: 0 };
    n.ov = queueOv;
  },
  queueOff(n) {
    n.vic = null;
    if (n.ov === queueOv) n.ov = null;
    delete n.x.fr;
    n.bk = ['walker', 'runner'].includes(n.type) ? 0 : 1;
    n.v = 1;
    n.n = undefined;
    return false;
  },
  // how: deny = "I do not know that man", dog = he came running, beer = nobody answered
  queueEnd(n, how) {
    const v = n.vic;
    if (!v) return false;
    const t = v.t,
      known = how === 'dog' || (how === 'deny' && t.dog.dist(t.owner) < 7);
    if (known) this.queuePay(t, n, 60, 0);
    else if (how === 'beer') this.queuePay(t, n, 0, 0.45);
    const l = line(this, known ? TXT.known : how === 'deny' ? TXT.sorry : []);
    if (l) setTimeout(() => n.a && n.say(l, { force: 1 }), 600);
    if (n.a && n.a.play && how === 'beer') n.a.play('drink', { dur: 1.6 });
    return this.queueOff(n);
  },
  queuePay(t, n, v, beer) {
    if (t !== this.team0 || !t.owner.mine) return void this.send({ k: 'voditko:plat', id: t.id, v, b: beer });
    if (v) this.earn(t, -Math.min(v, Math.ceil(t.money * 0.3)), null);
    if (beer) t.beer = Math.max(0, t.beer - beer);
    fx(beer ? 'cink' : 'spatne', { x: n ? n.pos.x : t.owner.pos.x, z: n ? n.pos.z : t.owner.pos.z });
  },
  queueNear(o) {
    return this.npcs.find(n => n.x.fr === 1 && n.a && hyp(n.pos.x - o.pos.x, n.pos.z - o.pos.z) < 2.6);
  },
  deny(n) {
    const o = this.team0.owner;
    o.a.play && o.a.play('wave', { dur: 1 });
    this.bubble(o, TXT.deny[(this.denN = (this.denN || 0) + 1) % TXT.deny.length], { force: 1, pitch: o.def.sex === 'f' ? 1.35 : 0.9 });
    if (this.simHost()) setTimeout(() => this.queueEnd(n, 'deny'), 900);
    else this.send({ k: 'voditko:den', i: n.i });
  },

  // ---------- calling him back ----------
  // what he is doing right now is worth this much of a beer
  busyDog(d) {
    const b = d.b;
    if (d.loot) return 0.85;
    if (b.hare && b.zoom > 0) return 0.7;
    if (d.a.actn === 'eat') return 0.6;
    return 0.12 + d.drunk * 0.3;
  },
  cink(t) {
    const c0 = t.dog.call;
    this.v0_cink(t);
    const d = t.dog,
      o = t.owner;
    if (t.on || d.ctl !== 'bot' || !(d.call > 0) || d.call === c0) return;
    if (t.beer > this.busyDog(d)) return;
    // not worth it. He looks, thinks about it and goes on. A sausage changes his mind
    d.call = 0;
    d.b.look = 1.3;
    if (o.mine && t.inv.parek > 0 && d.dist(o) < 40) {
      t.inv.parek--;
      const p = o.fwd(0.9);
      this.addFood('parek', p.x, p.z, 1);
      d.b.lure = { x: p.x, z: p.z, t: 14 };
      this.save();
    }
  },
  // loose robot dog: runs, robs, and does not ask
  robotLoose(e, dt) {
    const b = e.b,
      t = e.team;
    if (t.on || t.sp || e.thr || e.down > 0 || this.duel || e.x.hv) {
      b.prey = null;
      return false;
    }
    if (b.look > 0) {
      b.look -= dt;
      e.in.m = 0;
      e.yaw = dampA(e.yaw, Math.atan2(t.owner.pos.x - e.pos.x, t.owner.pos.z - e.pos.z), 9, dt);
      return true;
    }
    if (b.lure) {
      b.lure.t -= dt;
      if (b.lure.t < 0 || this.steer(e, b.lure.x, b.lure.z, 1, dt, e.dist(t.owner) > 7, 0.7)) {
        b.lure = null;
        e.call = 5;
      }
      return !!b.lure;
    }
    if (e.call > 0) return false;
    b.rob = (b.rob ?? 5) - dt;
    if (b.rob > 0) return false;
    if (!b.prey) {
      const L = this.npcs.filter(n => n.a && !n.quad && n.down <= 0 && !n.vic && !n.x.tied && ['grill', 'tour', 'walker', 'joga', 'holub', 'runner'].includes(n.type) && e.dist(n) < 28);
      b.prey = L.sort((x, y) => e.dist(x) - e.dist(y))[0] || null;
      b.preyT = 7;
      if (!b.prey) {
        b.rob = 4;
        return false;
      }
    }
    const n = b.prey;
    b.preyT -= dt;
    if (b.preyT < 0 || n.down > 0 || !n.a) {
      b.prey = null;
      b.rob = 9 + Math.random() * 6;
      return false;
    }
    if (e.dist(n) < 1.5 && n.type === 'grill' && n.st === 'idle') this.steal(e, n), (b.preyT = 0);
    else if (e.dist(n) < 1.5 && !e.loot && this.lootOf(n)) this.grab(e, n), (b.preyT = 0);
    this.steer(e, n.pos.x, n.pos.z, 1, dt, e.tired < 0.8, 0.1);
    return true;
  },

  // ---------- what each leash does by itself ----------
  leashSpecial(t, dt, D, r, s, pd, po, hold, dug) {
    const o = t.owner,
      d = t.dog,
      l = t.leash;
    // rubber: singing while it stretches. The one who stops pulling flies
    if (D.el > 0.5) {
      if (s > 0.5 && every('rub' + t.id, 0.16)) sound.rubber(clamp(s / 3.5), (o.pos.x + d.pos.x) / 2, (o.pos.z + d.pos.z) / 2);
      if (o.mine && s > 1.3 && dug && !hold && o.a.mode === 'stand' && o.down <= 0) {
        if (o.in.m > 0.3) t.back = 0.25;
        else if ((t.back = (t.back || 0) - dt) < 0.12 && t.back > 0) (t.back = 0), this.sling(t, o);
      }
      // he flew past his owner and nobody holds the other end
      if (o.mine && d.thr && d.thr.sling && !hold && this.time - (t.slT || 0) > 0.35) this.letGo(t);
    }
    // beer runs downhill, whoever stands lower drinks
    if (t.lt === 'hadice') {
      const h = this.W.height(o.pos.x, o.pos.z) - this.W.height(d.pos.x, d.pos.z);
      l.flow = h > 0.35 && t.beer > 0.02 ? 1 : h < -0.35 && d.drunk > 0.05 ? -1 : 0;
      if (l.flow > 0) {
        if (o.mine) t.beer = Math.max(0, t.beer - dt * 0.03);
        if (d.mine) d.drunk = Math.min(1, d.drunk + dt * 0.018);
      } else if (l.flow < 0) {
        if (o.mine) t.beer = Math.min(1, t.beer + dt * 0.02);
        if (d.mine) d.drunk = Math.max(0, d.drunk - dt * 0.018);
      }
    }
  },
  // strays love the sausage leash, every bite makes it shorter
  sausages(t, dt) {
    if (t.lt !== 'buty' || !t.on || !t.owner.mine || !every('bur' + t.id, 0.6)) return;
    const l = t.leash,
      m = l.p[8];
    for (const n of this.npcs)
      if (n.type === 'dog' && !n.master && n.a && hyp(n.pos.x - m.x, n.pos.z - m.z) < 1.3 && every('bus' + n.i, 5)) {
        n.a.do('eat', 0.8);
        this.nibble(t);
        return;
      }
  },
  nibble(t, by) {
    const l = t.leash,
      k = Math.round(((l.left || 1) - 0.2) * 10) / 10;
    fx('kousnuti', { x: t.dog.pos.x, z: t.dog.pos.z });
    this.send({ k: 'voditko:burt', l: k });
    if (by) this.eat(by, 0.1);
    if (k < 0.35) {
      t.eaten = this.time;
      this.setLeash(t, false);
      l.cut(1);
      return;
    }
    l.cut(k);
  },
};
