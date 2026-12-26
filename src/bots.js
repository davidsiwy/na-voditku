// The robot half of a pair, and everything that travels over the network.
import * as T from 'three';
import { V3, clamp, lerp, damp, dampA, wrap } from './actors.js';
import { LEASHES } from './leash.js';
import { L, MISS } from './data.js';
import { fx, sample, every } from './audio.js';
import { DUR } from './telo/poses.js';
const hyp = Math.hypot,
  pick = a => a[Math.floor(Math.random() * a.length)];
const r2 = v => Math.round(v * 100) / 100;
// zeros at the end of a list say nothing
const trim = a => {
  while (a.length && !a[a.length - 1]) a.pop();
  return a;
};
const packBody = e =>
  trim([
    e.kind === 'dog' ? 1 : 0,
    r2(e.pos.x),
    r2(e.pos.z),
    r2(e.yaw),
    r2(e.v),
    r2(e.vx),
    r2(e.vz),
    r2(e.air),
    e.air > 0.03 ? r2(e.vy) : 0,
    e.run | 0,
    r2(Math.max(0, e.down)),
    (e.a.mode === 'drag' ? 1 : 0) + (e.thr ? 2 : 0),
    e.a.actn || '',
    e.brace > 0 ? 1 : 0,
    e.rocket > 0 ? 1 : 0,
    e.combo | 0,
    0, // substances travel in e.x.te (fetaci)
    r2(e.drunk),
    r2(e.fat),
    r2(e.tired || 0),
    Object.keys(e.x).length ? e.x : 0,
  ]);
export const bots = {
  steer(e, x, z, sp, dt, run = false, stop = 0.5) {
    const dx = x - e.pos.x,
      dz = z - e.pos.z,
      d = hyp(dx, dz);
    if (d < stop) {
      e.in.m = 0;
      e.in.run = false;
      return true;
    }
    let ax = dx / d,
      az = dz / d;
    const o = this.W.near(e.pos.x + ax * 1.1, e.pos.z + az * 1.1, 0.55, (this._st ||= []));
    for (const c of o) {
      const cx = c.x - e.pos.x,
        cz = c.z - e.pos.z,
        s = Math.sign(ax * cz - az * cx) || 1;
      ax += az * s * 0.9;
      az -= ax * s * 0.9;
      const l = hyp(ax, az) || 1;
      ax /= l;
      az /= l;
    }
    if (this.W.dist(e.pos.x + ax * 1.2, e.pos.z + az * 1.2) < 0.5) {
      const N = this.W.nodes[this.W.nearest(e.pos.x, e.pos.z)],
        l = hyp(N.x - e.pos.x, N.z - e.pos.z) || 1;
      ax = (N.x - e.pos.x) / l;
      az = (N.z - e.pos.z) / l;
    }
    e.in.x = ax;
    e.in.z = az;
    e.in.m = sp;
    e.in.run = run;
    return false;
  },
  think(e, dt) {
    if (this.modBot(e, dt)) return;
    e.kind === 'owner' ? this.botOwner(e, dt) : this.botDog(e, dt);
  },
  // the owner bot: wants beer, holds the leash, calls you back
  botOwner(e, dt) {
    const b = e.b,
      t = e.team,
      d = t.dog,
      D = e.dist(d);
    e.in.run = false;
    if (e.a.mode === 'drag' || e.down > 0 || t.cart || t.sp) {
      e.in.m = 0;
      return;
    }
    if (this.tug && this.tug.e === d) {
      if (D > 3.4) this.steer(e, d.pos.x, d.pos.z, 0.7, dt);
      else e.in.m = 0;
      e.brace = 0.2;
      e.yaw = dampA(e.yaw, Math.atan2(d.pos.x - e.pos.x, d.pos.z - e.pos.z), 6, dt);
      return;
    }
    if (this.duel) {
      const n = this.duel.n;
      if (this.duel.kind === 'race') {
        this.steer(e, d.pos.x, d.pos.z, 1, dt, true, 4);
        return;
      }
      e.in.m = 0;
      e.yaw = dampA(e.yaw, Math.atan2(n.pos.x - e.pos.x, n.pos.z - e.pos.z), 5, dt);
      if (every('pov', 3.4)) {
        this.cink(t);
        this.bubble(e, pick(['Dělej! Dělej!', 'Za pivo!', 'To dáš!', 'Kousni ho! Ne doopravdy!']), { pitch: e.def.sex === 'f' ? 1.4 : 0.9 });
      }
      return;
    }
    b.talk = (b.talk ?? 6) - dt;
    if (b.talk < 0) {
      b.talk = 14 + Math.random() * 14;
      this.bubble(e, pick(L.owner), { pitch: e.def.sex === 'f' ? 1.35 : 0.85 });
    }
    if (e.shake === undefined && this.latchedBy(e)) e.shake = 0;
    if (this.latchedBy(e) && every('shk', 0.9)) e.shake++;
    const p = (t.sac || []).length < 3 && this.poops.find(q => q.tid === t.id && e.dist(q) < 14);
    if (p && (p.lt ?? 9) > 2) {
      if (this.steer(e, p.pos.x, p.pos.z, 0.75, dt, false, 1)) {
        this.bagPoop(p, t);
      }
      return;
    }
    if ((MISS[t.m] && MISS[t.m].k === 'jehla') || this.pin === 'cop2' || this.jeh.some(q => !q.gone && e.dist(q) < 2.5)) {
      const j = this.jeh.filter(q => !q.gone && Math.min(e.dist(q), d.dist(q)) < 9).sort((x, y) => e.dist(x) - e.dist(y))[0];
      if (j) {
        if (this.steer(e, j.pos.x, j.pos.z, 0.8, dt, false, 0.9)) {
          this.syringe(j, t);
          this.bubble(e, pick(['Fuj, do sáčku s tím.', 'Další jehla. Krásná rodinná procházka.']), { pitch: e.def.sex === 'f' ? 1.3 : 0.9 });
        }
        return;
      }
    }
    if (!t.on) {
      b.fr = (b.fr || 0) + dt;
      if (D < 3 && b.fr > 9 && !d.run) {
        e.in.m = 0;
        this.setLeash(t, true);
        b.fr = 0;
        return;
      }
      if (b.fr > 9 && every('bc' + t.id, 6.5)) {
        this.cink(t);
        this.bubble(e, pick(['Ke mně!', 'Kde seš?! Mám pivo!', 'Ty jeden toulavej!']), { pitch: e.def.sex === 'f' ? 1.4 : 0.9 });
      }
      if (D > 13) this.steer(e, d.pos.x, d.pos.z, 0.8, dt, D > 30, 9);
      else e.in.m = 0;
      e.b.bk = 0;
      return;
    }
    b.fr = 0;
    if (b.bk > 0) {
      b.bkT = (b.bkT || 0) - dt;
      if (b.bkT < 0) b.bk = 0;
      if (b.bk >= 3) {
        b.bk = 0;
        this.bubble(e, 'No tak běž, ty jeden!', { force: 1, pitch: e.def.sex === 'f' ? 1.4 : 0.9 });
        this.setLeash(t, false);
        return;
      }
    }
    if (every('nk' + t.id, 9) && D < 5) {
      // munice: he gives what he has, but he never buys anything by himself
      const k = Object.keys(t.inv).find(q => t.inv[q] > 0);
      if (k && !d.x.fl && !(d.gut || []).length) this.feedDog(t, k);
      else {
        const s = this.shopAt(e);
        if (s === 'hospoda' && t.beer < 0.5) {
          t.beer = 1;
          sample('nalit', { vol: 0.5 });
        }
      }
    }
    if (every('si' + t.id, 24) && t.beer > 0.2 && e.v < 2) this.sip(e);
    if (t.tens > 0.15 && t.r) {
      const px = t.r.ax,
        pz = t.r.az;
      e.in.x = px;
      e.in.z = pz;
      e.in.m = clamp(0.35 + t.tens * 0.5);
      b.wait = 0.8;
      if (d.ctl === 'me' && d.run === 2 && Math.random() < dt * 0.1) {
        e.brace = 0.6;
      }
      return;
    }
    b.wait = (b.wait || 0) - dt;
    if (b.wait > 0) {
      e.in.m = 0;
      return;
    }
    if (D > 3.2) {
      this.steer(e, d.pos.x, d.pos.z, 0.55, dt, false, 2.4);
      return;
    }
    b.idle = (b.idle || 0) + dt;
    if (b.idle < 5) {
      e.in.m = 0;
      return;
    } // slow stroll along the path towards the goal
    const g = this.goal || this.W.poi('hospoda');
    if (!b.path || b.g !== g) {
      b.g = g;
      b.path = this.W.route(this.W.nearest(e.pos.x, e.pos.z), this.W.nearest(g.x, g.z));
      b.i = 0;
    }
    const n = this.W.nodes[b.path[Math.min(b.i, b.path.length - 1)]];
    if (e.dist(g) < 9) {
      e.in.m = 0;
      return;
    }
    if (this.steer(e, n.x, n.z, 0.42, dt, false, 1.6)) b.i++;
    if (b.idle > 14) b.idle = 0;
  },
  // the dog bot: a good boy with a short attention span
  botDog(e, dt) {
    const b = e.b,
      t = e.team,
      o = t.owner,
      D = e.dist(o),
      W = this.W;
    e.in.run = false;
    if (e.down > 0 || t.sp || e.thr || (this.tug && this.tug.e === e)) {
      e.in.m = 0;
      return;
    }
    if (e.carry) {
      const h = W.poi('hospoda');
      if (e.dist(h) < 12) this.dropHare(e, true);
    }
    if (this.duel) {
      const Q = this.duel;
      if (Q.cd > 0 || Q.kind === 'eat') {
        e.in.m = 0;
        if (Q.kind === 'eat') e.yaw = dampA(e.yaw, Math.atan2(Q.n.pos.x - e.pos.x, Q.n.pos.z - e.pos.z), 6, dt);
        return;
      }
      if (Q.kind === 'race') {
        const N = W.nodes[Q.path[Math.min(this.raceNext(Q, e), Q.path.length - 1)]];
        this.steer(e, N.x, N.z, 1, dt, e.tired < 0.85, 0.2);
        if (e.run === 2 && every('rt', 0.42) && Math.random() < 0.55) {
          e.combo = Math.min(4, e.combo + 1);
        }
        return;
      }
      b.sm = (b.sm || 1) - dt;
      const n = Q.n,
        c = Q.c;
      if (n.chg < 0.55 || b.sm > 0.8) this.steer(e, e.pos.x + (n.pos.z - e.pos.z), e.pos.z - (n.pos.x - e.pos.x), 0.8, dt);
      else this.steer(e, n.pos.x, n.pos.z, 1, dt, true, 0.1);
      if (b.sm < 0) b.sm = 1.8;
      if (hyp(e.pos.x - c.x, e.pos.z - c.z) > 3.9) this.steer(e, c.x, c.z, 1, dt);
      return;
    }
    const f = this.foodNear(e.pos, t.on ? 6 : 12);
    if (f && !b.zoom) {
      if (this.steer(e, f.pos.x, f.pos.z, 1, dt, false, 0.75)) this.eatFood(f, e);
      return;
    }
    if (e.call > 0 && !t.on) {
      this.steer(e, o.pos.x, o.pos.z, 1, dt, D > 7, 1.7);
      b.free = 0;
      return;
    }
    b.t = (b.t ?? 8) - dt;
    b.dg = (b.dg ?? 5) - dt;
    if (e.peeing) {
      e.in.m = 0;
      if (e.peeT > 1.7) this.peeEnd(e);
      return;
    }
    if (b.pt) {
      if (this.steer(e, b.pt.x, b.pt.z, 0.7, dt, false, b.pt.r + 0.62) || (b.ptT -= dt) < 0) {
        b.pt = null;
        if (e.pee > 0.15) this.peeStart(e);
      }
      return;
    }
    if (e.a.actn === 'poop') {
      e.in.m = 0;
      return;
    }
    if (b.zoom > 0) {
      b.zoom -= dt;
      const h = b.hare && !b.hare.carried ? b.hare : null;
      if (h) {
        b.za = Math.atan2(h.pos.x - e.pos.x, h.pos.z - e.pos.z);
        if (e.dist(h) < 2 && !t.on) {
          this.pounce(e, h);
          b.zoom = 0;
        }
      }
      e.in.x = Math.sin(b.za);
      e.in.z = Math.cos(b.za);
      e.in.m = 1;
      e.in.run = true;
      if (W.dist(e.pos.x + e.in.x * 5, e.pos.z + e.in.z * 5) < 1) b.za += dt * 5;
      return;
    }
    // smell of treasure
    const n = this.nose(e);
    if (n && !t.on && b.dg < 0 && n.d < 14) {
      if (b.sp !== n.s) {
        b.sp = n.s;
        b.dgT = 0;
        this.bubbleQ(e, 'ČMUCH!');
      }
      b.dgT += dt;
      if (b.dgT > 14) {
        b.dg = 12;
        return;
      }
      if (n.d < 1.2) {
        e.in.m = 0;
        if (D < 8) this.dig(e, dt);
        else {
          if (every('vol', 1.6)) this.bark(e);
        }
      } else this.steer(e, n.s.x, n.s.z, 0.62, dt, false, 0.8);
      return;
    }
    if (b.t < 0 && !t.on) {
      b.t = 13 + Math.random() * 14;
      const q = Math.random();
      const hr = this.npcs.find(h => h.type === 'hare' && !h.carried && e.dist(h) < 22);
      const tree = W.near(e.pos.x, e.pos.z, 7, []).filter(c => c.r > 0.1 && c.h > 0.8)[0];
      if (hr && q < 0.6) {
        b.hare = hr;
        b.zoom = 3.2;
        this.bubbleQ(e, 'ZAJÍC!');
        b.t += 14;
      } else if (tree && e.pee > 0.3) {
        b.pt = tree;
        b.ptT = 5;
      } else if (q < 0.5 && this.time > 40) {
        b.hare = null;
        b.zoom = 2.2 + Math.random();
        b.za = o.yaw + (Math.random() - 0.5) * 1.6;
        b.t += 16;
      } else if (q < 0.75) this.bark(e);
      else {
        e.a.do(pick(['shake', 'sniff', 'sit', 'howl']), 1.8);
        if (e.a.human && Math.random() < 0.5) this.bubble(e, pick(L.dogH), { pitch: 0.65 });
      }
    }
    if (!t.on) {
      b.wt = (b.wt || 0) - dt;
      if (b.wt < 0) {
        b.wt = 2.4 + Math.random() * 3;
        const R = Math.min(34, 8 + (this.time - (t.freeT || 0)) * 0.9);
        b.wx = o.pos.x + (Math.random() - 0.5) * 2 * R;
        b.wz = o.pos.z + (Math.random() - 0.5) * 2 * R;
        b.wr = Math.random() < 0.4;
      }
      this.steer(e, b.wx, b.wz, 0.9, dt, b.wr && e.tired < 0.7, 1);
      return;
    }
    const s = Math.sin(o.yaw),
      c = Math.cos(o.yaw),
      sd = Math.sin(this.time * 0.43 + e.ph) * 1.5,
      L0 = Math.min(3.2, LEASHES[t.lt].len * 0.62),
      sd1 = 1.5 + sd * 0.2,
      tx = o.pos.x + s * L0 * 0.35 + c * sd1,
      tz = o.pos.z + c * L0 * 0.35 - s * sd1,
      q = hyp(tx - e.pos.x, tz - e.pos.z);
    if (o.sp > 0.3 || q > 2.4) this.steer(e, tx, tz, clamp(0.12 + (o.sp || 0) / 3.5 + (q - 0.6) * 0.3, 0.15, 1), dt, o.in.run && q > 2.5, 0.45);
    else e.in.m = 0;
  },
  // ---------- network ----------
  send(o) {
    if (this.net && this.net.peers.size) this.net.send(o);
  },
  // my bodies, a few times a second. Zeros at the end are cut off, a body that does nothing is sent twice a second
  netStep(dt) {
    const n = this.net;
    if (!n || !n.others || !this.info.set) return;
    let far = 0;
    for (const p of n.peers.values()) if (!p.zz && !n.live(p)) far = 1;
    if (every('ns', far ? 0.125 : 0.075)) {
      const a = [];
      for (const e of this.ents) if (e.mine && !(this.waking && e === this.me)) a.push(packBody(e));
      const s = JSON.stringify(a);
      if (a.length && (s !== this.lastS || this.time - (this.lastSt || 0) > 0.45)) {
        this.lastS = s;
        this.lastSt = this.time;
        this.send({ k: 's', id: this.team0.id, e: a, b: r2(this.team0.beer) });
      }
    }
    if (n.isHost && every('nn', 0.16)) this.netPeople();
  },
  // people of the park: everybody guesses where they walk, only those who do something else are sent
  netPeople() {
    const P = this.ents.filter(e => !e.mine && !e.team.hid),
      T_ = this.time,
      a = [];
    if (!P.length) return;
    for (const q of this.npcs) {
      let d = 99;
      for (const e of P) d = Math.min(d, e.dist(q));
      if (d > 78) continue;
      const s = q.sent,
        st = q.st === 'idle' ? 0 : q.st,
        key = st + '|' + ((q.a && q.a.actn) || '') + (q.ballT !== undefined ? 'b' : '') + (q.down > 0 ? 'd' : '') + (Object.keys(q.x).length ? JSON.stringify(q.x) : '');
      if (s && s.key === key) {
        const t = T_ - s.t,
          k = d > 40 ? 3 : 1,
          m = Math.min(t, 1) * s.v;
        if (t < (q.v > 0.1 || s.v > 0.1 ? 1.1 : 2.6) && hyp(s.x + Math.sin(s.yaw) * m - q.pos.x, s.z + Math.cos(s.yaw) * m - q.pos.z) < 0.14 * k && Math.abs(wrap(s.yaw - q.yaw)) < 0.22 * k && Math.abs(s.v - q.v) < 0.45 * k) continue;
      }
      q.sent = { x: q.pos.x, z: q.pos.z, yaw: q.yaw, v: q.v, t: T_, key };
      a.push(trim([q.i, r2(q.pos.x), r2(q.pos.z), r2(q.yaw), r2(q.v), r2(Math.max(0, q.down)), r2(q.fat), st, q.ballT !== undefined ? 1 : 0, (q.a && q.a.actn) || '', Object.keys(q.x).length ? q.x : 0]));
    }
    for (let i = 0; i < a.length; i += 18) this.send({ k: 'n', a: a.slice(i, i + 18) });
  },
  // a body from another phone: keep it going the way it went, and slide towards the truth. Never stand still between two messages
  netMove(e, dt) {
    const N = e.net,
      t = e.team;
    if (!N) return;
    N.t += dt;
    if (e.rag) {
      // he flies here on his own, late news only correct him a little
      const k = e.rag.t < 0.9 ? 0 : 1 - Math.exp(-3 * dt);
      e.pos.x += (N.x - e.pos.x) * k;
      e.pos.z += (N.z - e.pos.z) * k;
      return;
    }
    const fly = N.vy || N.air > 0.05,
      s = Math.min(N.t, fly ? 1.2 : 0.35);
    // the dog my own owner spins hangs on my leash, not on the message
    if (t.sp && e.kind === 'dog' && t.owner.mine) {
      const S = t.sp;
      e.pos.x = t.owner.pos.x + Math.sin(S.a) * S.R;
      e.pos.z = t.owner.pos.z + Math.cos(S.a) * S.R;
      e.air = damp(e.air, 0.35 + Math.min(0.75, (S.w - 2.4) * 0.09), 7, dt);
      e.yaw = S.a + Math.PI;
      e.pos.y = this.W.height(e.pos.x, e.pos.z);
      e.sp = S.w * S.R;
      return;
    }
    let px = N.x + N.vx * s,
      pz = N.z + N.vz * s;
    // both ends of a taut leash belong to different phones: do not guess him farther than the leash allows
    if (t === this.team0 && t.on && !fly && !t.leash.wraps.length) {
      const o = this.me,
        L = t.leash.L + 0.45 + t.leash.d.el * 2.5,
        D = hyp(px - o.pos.x, pz - o.pos.z),
        D0 = hyp(N.x - o.pos.x, N.z - o.pos.z),
        M = Math.max(L, D0);
      if (o !== e && D > M) {
        px = o.pos.x + ((px - o.pos.x) / D) * M;
        pz = o.pos.z + ((pz - o.pos.z) / D) * M;
      }
    }
    const ox = e.pos.x,
      oz = e.pos.z;
    let x = ox,
      z = oz;
    if (N.t < 0.35) {
      x += N.vx * dt;
      z += N.vz * dt;
    }
    const d = hyp(px - x, pz - z),
      k = d > 7 ? 1 : 1 - Math.exp(-(d > 1.5 ? 12 : 8) * dt);
    // a wrong guess (he was jerked back by the leash) is walked back quickly, never jumped
    const c = d > 7 ? 1 : Math.min(k, ((3 + 4 * d) * dt) / (d || 1));
    e.pos.x = x + (px - x) * c;
    e.pos.z = z + (pz - z) * c;
    e.vx = d > 7 ? N.vx : (e.pos.x - ox) / dt;
    e.vz = d > 7 ? N.vz : (e.pos.z - oz) / dt;
    if (d > 7) t.leash.init = false;
    e.yaw = dampA(e.yaw, N.yaw, 13, dt);
    e.v = damp(e.v, N.v, 12, dt);
    e.sp = Math.max(Math.abs(e.v), e.down > 0 || fly ? hyp(e.vx, e.vz) : 0);
    e.vy = N.vy - 11 * s;
    e.air = damp(e.air, fly ? Math.max(0, N.air + N.vy * s - 5.5 * s * s) : N.air, fly ? 22 : 14, dt);
    e.pos.y = this.W.height(e.pos.x, e.pos.z);
    if (e.down > 0) e.down -= dt;
    e.a.spin = e.run === 1 || N.thr ? 1 : 0;
  },
  npcNet(n, dt) {
    const N = n.net;
    n.t += dt;
    if (n.rag) {
      if (!N) return;
      const k = n.rag.t < 0.9 ? 0 : 1 - Math.exp(-3 * dt);
      n.pos.x += (N.x - n.pos.x) * k;
      n.pos.z += (N.z - n.pos.z) * k;
      return;
    }
    if (n.sunk > 0) {
      n.sunk -= dt;
      n.v = 0;
      n.yaw += Math.sin(n.t * 5) * dt * 1.6;
      n.pos.y = this.W.height(n.pos.x, n.pos.z);
      if (n.sunk <= 0) n.fall(0.9, 1, 1);
      return;
    }
    if (N) {
      N.t += dt;
      const s = Math.min(N.t, 1),
        px = N.x + Math.sin(N.yaw) * N.v * s,
        pz = N.z + Math.cos(N.yaw) * N.v * s,
        d = hyp(px - n.pos.x, pz - n.pos.z),
        k = d > 8 ? 1 : 1 - Math.exp(-7 * dt);
      n.pos.x += (px - n.pos.x) * k;
      n.pos.z += (pz - n.pos.z) * k;
      n.yaw = dampA(n.yaw, N.yaw, 9, dt);
      n.v = damp(n.v, N.v, 9, dt);
    }
    if (n.down > 0) n.down -= dt;
    if (n.ballT !== undefined) n.ball = (n.ball || 0) + n.v * dt * 2;
    if (n.carried) {
      const p = n.carried.a.mouth(V3());
      n.pos.copy(p);
    } else n.pos.y = this.W.height(n.pos.x, n.pos.z);
  },
  onMsg(id, o, p) {
    const T0 = o.id && this.teams.find(t => t.id === o.id);
    const who = this.teams.find(t => t.id === id || t.mate === id);
    if (o.k === 's') {
      const t = T0;
      if (!t) return;
      if (t.owner.ctl === 'net' && o.e.some(q => !q[0])) t.beer = o.b;
      for (const q of o.e) {
        const e = q[0] ? t.dog : t.owner;
        if (e.ctl === 'net') this.unpackBody(e, q, p);
      }
      if (t.hid) {
        t.hid = 0;
        t.owner.a.mesh.visible = t.dog.a.mesh.visible = true;
        t.leash.init = false;
      }
      return;
    }
    if (o.k === 'n') {
      if (id !== this.net.hid) return; // two may run the world for a moment, one of them is right
      for (const q of o.a) {
        const n = this.npcBy(q[0]);
        if (!n) continue;
        n.net = { x: q[1], z: q[2], yaw: q[3] || 0, v: q[4] || 0, t: 0 };
        if (n.rag && !q[5] && n.rag.t > 1.2) n.rag.done = 1; // the host already sees him standing
        if (q[5] > 0.3 && n.down <= 0 && !(this.time - n.ragEnd < 2.5)) n.fall(q[5], 0, 0);
        n.fat = q[6] || 0;
        n.st = q[7] || 'idle';
        if (q[8] && n.ballT === undefined) n.ballT = 9;
        if (!q[8]) {
          n.ballT = undefined;
          n.ball = 0;
        }
        n.x = q[10] || {};
        if (n.a && q[9] && n.a.actn !== q[9]) n.a.do(q[9], DUR[q[9]] || 2);
      }
      return;
    }
    if (o.k === 'x') {
      const n = this.npcBy(o.i);
      if (!n) return;
      if (o.t === 'fall') n.fall(2.2, o.vx, o.vz);
      if (o.t === 'hare' && who) {
        n.carried = who.dog;
        setTimeout(() => {
          n.carried = null;
          n.pos.copy(n.home);
        }, 60000);
      }
      return;
    }
    if (o.k === 'food') return void this.addFood(o.f, o.x, o.z, 0, o.id);
    if (o.k === 'gone') {
      const f = this.foods.find(q => q.id === o.id);
      if (f) this.eatFood(f, {}, 1);
      const q = this.poops.find(z => z.id === o.id);
      if (q) {
        q.m.removeFromParent();
        this.poops.splice(this.poops.indexOf(q), 1);
      }
      return;
    }
    if (o.k === 'dug') {
      const i = this.spots.findIndex(s => s.id === o.id);
      if (i >= 0) this.spots.splice(i, 1);
      return;
    }
    if (o.k === 'ev' && who) {
      const d = who.dog,
        w = who.owner;
      if (o.t === 'haf') {
        d.a.do('bark', 0.55);
        this.barkAt(d);
        if (d.ctl === 'net' && w.ctl === 'bot') {
          w.b.bk = (w.b.bk || 0) + 1;
          w.b.bkT = 4;
        }
      }
      if (o.t === 'cink') {
        const h = w.a.hand('L', V3());
        fx('cink', { x: h.x, z: h.z });
        w.a.clinkT = 0.5;
        this.decals.add(w.pos.x, w.pos.z, 0.5, [1, 0.78, 0.25], 0.8, 1.5, { grow: 24, ring: 1 });
        if (who === this.team0 && !o.p) {
          d.call = 20;
          if (d.ctl === 'me' && !who.on) this.ui.toast('🍺 Slyšíš pivo');
        }
      }
      if (o.t === 'mark') {
        this.marks_ ||= new Map();
        this.marks_.set(o.m, who.id);
        who.marks++;
      }
      if (o.t === 'drag') this.pop('TAŽNEJ PES', w.pos, '#ffd23e');
      if (o.t === 'swap' && who === this.team0) this.ui.askSwap(p.me.n);
      if (o.t === 'swapok' && who === this.team0) this.swapSeats();
      if (o.t === 'duel') this.ui.toast('Partner vyzval alfu');
    }
  },
  // I threw him: he flies on my screen at once, his own phone hears of it a moment later
  predThrow(e, dir, S, vy) {
    e.net = { x: e.pos.x, z: e.pos.z, yaw: dir, v: 0, vx: Math.sin(dir) * S, vz: Math.cos(dir) * S, air: Math.max(e.air, 0.8), vy, thr: 2, t: 0 };
    e.predT = this.time + 0.7;
  },
  unpackBody(e, q, p) {
    const [, x, z, yaw = 0, v = 0, vx = 0, vz = 0, air = 0, vy = 0, run = 0, down = 0, m = 0, act = '', brace, rocket, combo = 0, trip, drunk = 0, fat = 0, tired = 0, ex] = q;
    // I threw him and see him fly already, his own phone does not know yet
    if (e.predT > this.time && !(m & 2)) return;
    e.predT = 0;
    e.net = { x, z, yaw, v, vx, vz, air, vy, thr: m & 2, t: Math.min(0.12, ((p && p.rtt) || 0) / 2500) };
    e.drunk = drunk;
    e.fat = fat;
    e.tired = tired;
    e.run = run;
    e.combo = combo;
    e.x = ex || {};
    const dog = e.kind === 'dog';
    if (e.rag && !down && e.rag.t > 1.2) e.rag.done = 1; // he already stands on his own phone
    if (down > 0.2 && e.down <= 0 && !(this.time - e.ragEnd < 2.5)) {
      e.down = down;
      if (dog) {
        e.a.tumD = e.a.tumble = down;
        e.a.tumN = 1;
      } else {
        e.a.fallT = down + 0.4;
        e.a.setMode('stand');
        e.a.setMode('fall');
      }
    }
    if (!dog) {
      if (m & 1) e.a.setMode('drag');
      else if (e.a.mode === 'drag') e.a.setMode('stand');
      e.brace = brace ? 0.3 : 0;
    }
    if (act !== (e.lact || '')) {
      e.lact = act;
      if (act) e.a.do(act, DUR[act] || 2.2);
      else e.a.actn = null;
      if (act === 'pee') e.pee = 1;
    }
    e.rocket = rocket ? 0.3 : 0;
  },
};
