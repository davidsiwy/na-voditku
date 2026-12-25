// The robot half of a pair, and everything that travels over the network.
import * as T from 'three';
import { V3, clamp, lerp, damp, dampA, wrap } from './actors.js';
import { LEASHES } from './leash.js';
import { L, MISS } from './data.js';
import { fx, sample, every, say } from './audio.js';
const hyp = Math.hypot,
  pick = a => a[Math.floor(Math.random() * a.length)];
const r2 = v => Math.round(v * 100) / 100;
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
    const p = this.poops.find(q => q.tid === t.id && e.dist(q) < 14);
    if (p && this.time - p.t > 3) {
      if (this.steer(e, p.pos.x, p.pos.z, 0.75, dt, false, 1)) {
        this.bagPoop(p, t);
        this.bubble(e, 'Fuj. Ještě teplý.', { pitch: 1.3 });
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
      const k = ['parek', 'rizek'].find(q => t.inv[q] > 0);
      if (k && d.fat < 0.9) this.feedDog(t, k);
      else {
        const s = this.shopAt(e);
        if (s && t.money >= 60) {
          this.earn(t, -30);
          t.inv.parek = (t.inv.parek || 0) + 1;
          this.bubble(e, 'Jeden párek pro toho na zemi.', { pitch: 1.3 });
        }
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
    if (n && b.dg < 0 && n.d < (t.on ? 9 : 14)) {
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
    if (b.t < 0) {
      b.t = 13 + Math.random() * 14;
      const q = Math.random();
      const hr = this.npcs.find(h => h.type === 'hare' && !h.carried && e.dist(h) < 22);
      const tree = W.near(e.pos.x, e.pos.z, 7, []).filter(c => c.r > 0.1 && c.h > 0.8)[0];
      if (hr && q < 0.6) {
        b.hare = hr;
        b.zoom = 3.2;
        this.bubbleQ(e, 'ZAJÍC!');
        b.t += 14;
      } else if (e.poo > 0.55 && q < 0.8) this.poop(e);
      else if (tree && e.pee > 0.3) {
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
      tx = o.pos.x + s * L0 * 0.85 + c * sd,
      tz = o.pos.z + c * L0 * 0.85 - s * sd,
      q = hyp(tx - e.pos.x, tz - e.pos.z);
    if (o.sp > 0.3 || q > 2.4) this.steer(e, tx, tz, clamp(0.12 + (o.sp || 0) / 3.5 + (q - 0.6) * 0.3, 0.15, 1), dt, o.in.run && q > 2.5, 0.45);
    else e.in.m = 0;
  },
  // ---------- network ----------
  send(o) {
    if (this.net && this.net.peers.size) this.net.send(o);
  },
  sendTeam(t) {
    if (!this.net || (t && t !== this.team0)) return;
    const q = this.team0;
    this.send({ k: 't', id: q.id, d: { money: q.money, lt: q.lt, on: q.on, beer: r2(q.beer), inv: q.inv, ups: q.ups, guns: q.guns, ammo: q.ammo, gun: q.gun, bag: q.bag, m: q.m, mc: q.mc, tags: q.tags, own: q.own } });
  },
  netStep(dt) {
    const n = this.net;
    if (!n || !n.peers.size) return;
    if (every('ns', [...n.peers.values()].every(p => n.live(p)) ? 0.08 : 0.15)) {
      const a = [];
      for (const e of this.ents)
        if (e.mine)
          a.push([
            e.kind === 'dog' ? 1 : 0,
            r2(e.pos.x),
            r2(e.pos.z),
            r2(e.yaw),
            r2(e.v),
            r2(e.air),
            r2(e.drunk),
            r2(e.fat),
            r2(e.tired || 0),
            e.run | 0,
            r2(Math.max(0, e.down)),
            e.a.mode === 'drag' ? 1 : 0,
            e.a.actn || '',
            e.trip ? e.trip.id : 0,
            e.brace > 0 ? 1 : 0,
            e.rocket > 0 ? 1 : 0,
            e.combo | 0,
            Object.keys(e.x).length ? e.x : 0,
          ]);
      this.send({ k: 's', id: this.team0.id, e: a, b: r2(this.team0.beer) });
    }
    if (n.isHost && every('nn', 0.17)) {
      const a = [],
        P = this.ents.filter(e => !e.mine);
      if (P.length) {
        for (const q of this.npcs) if (P.some(e => e.dist(q) < 78)) a.push([q.i, r2(q.pos.x), r2(q.pos.z), r2(q.yaw), r2(q.v), r2(q.down), r2(q.fat), q.st === 'idle' ? 0 : q.st, q.ballT !== undefined ? 1 : 0, (q.a && q.a.actn) || '', Object.keys(q.x).length ? q.x : 0]);
        for (let i = 0; i < a.length; i += 16) this.send({ k: 'n', a: a.slice(i, i + 16) });
      }
    }
  },
  netMove(e, dt) {
    const N = e.net;
    if (!N) return;
    N.t += dt;
    const px = N.x + Math.sin(N.yaw) * N.v * Math.min(N.t, 0.25),
      pz = N.z + Math.cos(N.yaw) * N.v * Math.min(N.t, 0.25),
      d = hyp(px - e.pos.x, pz - e.pos.z),
      k = d > 6 ? 1 : 1 - Math.exp(-11 * dt),
      ox = e.pos.x,
      oz = e.pos.z;
    e.pos.x += (px - e.pos.x) * k;
    e.pos.z += (pz - e.pos.z) * k;
    e.vx = (e.pos.x - ox) / dt;
    e.vz = (e.pos.z - oz) / dt;
    e.yaw = dampA(e.yaw, N.yaw, 13, dt);
    e.v = damp(e.v, N.v, 12, dt);
    e.sp = Math.abs(e.v);
    e.air = damp(e.air, N.air, 14, dt);
    e.pos.y = this.W.height(e.pos.x, e.pos.z);
    if (e.down > 0) e.down -= dt;
    e.a.spin = e.run === 1 ? 1 : 0;
  },
  npcNet(n, dt) {
    const N = n.net;
    n.t += dt;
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
      const s = Math.min(N.t, 0.3),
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
    if (n.type === 'cop' && this.wanted && hyp(n.pos.x - this.wanted.e.pos.x, n.pos.z - this.wanted.e.pos.z) < 1.4) this.fine(n, this.wanted.e);
    if (n.type === 'fet') for (const e of this.ents) if (e.mine && !e.trip && e.dist(n) < 1) this.prick(n, e);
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
        if (e.ctl !== 'net') continue;
        e.net = { x: q[1], z: q[2], yaw: q[3], v: q[4], air: q[5], t: 0 };
        e.drunk = q[6];
        e.fat = q[7];
        e.tired = q[8];
        e.run = q[9];
        e.combo = q[16];
        e.x = q[17] || {};
        if (q[10] > 0.2 && e.down <= 0) {
          e.down = q[10];
          if (q[0]) {
            e.a.tumD = e.a.tumble = q[10];
            e.a.tumN = 1;
          } else {
            e.a.fallT = q[10] + 0.4;
            e.a.setMode('stand');
            e.a.setMode('fall');
          }
        }
        if (!q[0]) {
          if (q[11]) e.a.setMode('drag');
          else if (e.a.mode === 'drag') e.a.setMode('stand');
          e.brace = q[14] ? 0.3 : 0;
        }
        if (q[12] !== (e.lact || '')) {
          e.lact = q[12];
          if (q[12]) e.a.do(q[12], q[12] === 'pee' ? 5 : 2.2);
          else e.a.actn = null;
          if (q[12] === 'pee') e.pee = 1;
        }
        e.trip = q[13] ? { id: q[13], t: 1 } : null;
        e.rocket = q[15] ? 0.3 : 0;
      }
      return;
    }
    if (o.k === 't') {
      const t = T0;
      if (!t) return;
      const d = o.d,
        lt = d.lt !== t.lt;
      const on = d.on !== t.on;
      if (t === this.team0 || who === t) {
        Object.assign(t, { ...d, on: t.on });
        if (lt) {
          t.leash.set(d.lt);
          t.leash.init = false;
        }
        if (on) this.setLeash(t, d.on, 1);
        if (t === this.team0) {
          this.ui.money(t.money, 0);
          if (this.lm !== t.m) {
            this.lm = t.m;
            this.ui.mission(this.mText(), 0, '');
          }
        }
      }
      return;
    }
    if (o.k === 'n') {
      for (const q of o.a) {
        const n = this.npcBy(q[0]);
        if (!n) continue;
        n.net = { x: q[1], z: q[2], yaw: q[3], v: q[4], t: 0 };
        if (q[5] > 0.3 && n.down <= 0) n.fall(q[5], 0, 0);
        n.fat = q[6];
        n.st = q[7] || 'idle';
        if (q[8] && n.ballT === undefined) n.ballT = 9;
        if (!q[8]) {
          n.ballT = undefined;
          n.ball = 0;
        }
        n.x = q[10] || {};
        if (n.quad && n.a && q[9] && n.a.actn !== q[9]) n.a.do(q[9], q[9] === 'yoga' ? 99 : 2);
      }
      return;
    }
    if (o.k === 'x') {
      const n = this.npcBy(o.i);
      if (!n) return;
      if (o.t === 'fall') n.fall(2.2, o.vx, o.vz);
      if (o.t === 'hit' && this.net.isHost) this.hitBy(n, { id: o.w, vx: o.vx, vz: o.vz, x: n.pos.x, y: n.pos.y + 1, z: n.pos.z, by: null });
      if (o.t === 'hare' && who) {
        n.carried = who.dog;
        setTimeout(() => {
          n.carried = null;
          n.pos.copy(n.home);
        }, 60000);
      }
      return;
    }
    if (o.k === 'shot') {
      this.shot({ ...o.o, by: 0 });
      if (o.o.id !== 'burt') {
        const q = this.shots[this.shots.length - 1];
        q.by = { rem: 1 };
      }
      return;
    }
    if (o.k === 'poop') return this.addPoop(o.x, o.z, o.s, 0, o.tid, o.id);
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
        if (who === this.team0) {
          d.call = 7;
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
  swapSeats() {
    const t = this.team0,
      me = this.me === t.owner ? 'dog' : 'owner';
    t.owner.ctl = me === 'owner' ? 'me' : 'net';
    t.dog.ctl = me === 'dog' ? 'me' : 'net';
    this.setRole(me);
    this.info.r = me;
    this.net.setMe(this.info);
    this.ui.toast('Role prohozeny');
  },
  // room membership: players pair up in the order they arrive
  joinRoom(net, info) {
    this.net = net;
    this.info = info;
    const t = this.team0;
    t.id = net.id;
    this.syncAt = this.time + 2.4;
  },
  syncTeams() {
    const n = this.net;
    if (!n) return;
    const I = this.info,
      P = [...n.peers.values()];
    if (!I.mate && !I.mt && !I.set) {
      const l = P.filter(p => !p.me.mate && (!p.me.mt || p.me.mt === n.id) && p.t < n.t0 && p.me.set).sort((a, b) => a.t - b.t)[0];
      if (l) {
        I.mate = l.id;
        I.r = l.me.r === 'dog' ? 'owner' : 'dog';
      }
      I.set = 1;
      n.setMe(I);
    }
    if (I.mate) {
      const l = n.peers.get(I.mate);
      if (!l) {
        I.mate = null;
        this.team0.id = n.id;
        for (const e of [this.team0.owner, this.team0.dog]) if (e.ctl === 'net') e.ctl = 'bot';
        n.setMe(I);
        this.ui.toast('Partner odešel, hraje robot');
      } else if (l.me.mt && l.me.mt !== n.id) {
        I.mate = null;
        n.setMe(I);
        this.fresh();
      } else if (this.team0.id !== l.id) {
        this.adopt(l);
      }
    } else {
      const c = P.filter(p => p.me.mate === n.id).sort((a, b) => a.t - b.t || (a.id < b.id ? -1 : 1));
      const m = I.mt && n.peers.has(I.mt) && n.peers.get(I.mt).me.mate === n.id ? I.mt : (c[0] && c[0].id) || null;
      if (m !== (I.mt || null)) {
        I.mt = m;
        n.setMe(I);
        const t = this.team0;
        if (m) {
          if (this.role === 'both') this.setRole('owner');
          const o = this.me === t.owner ? t.dog : t.owner;
          o.ctl = 'net';
          t.mate = m;
          I.r = this.role;
          n.setMe(I);
          this.ui.toast(n.peers.get(m).me.n + ' hraje s tebou');
        } else {
          for (const e of [t.owner, t.dog]) if (e.ctl === 'net') e.ctl = 'bot';
          t.mate = null;
          this.ui.toast('Partner odešel, hraje robot');
        }
      }
    }
    for (const p of P)
      if (!p.me.mate && p.me.set && p.id !== I.mate) {
        let t = this.teams.find(q => q.id === p.id);
        if (!t) {
          t = this.addTeam({ id: p.id, owner: p.me.od, dog: p.me.dd, ol: p.me.ol, dl: p.me.dl });
          t.owner.ctl = t.dog.ctl = 'net';
        }
        t.mate = p.me.mt || null;
        t.name = p.me.n;
      }
    for (const t of [...this.teams]) if (t !== this.team0 && !n.peers.has(t.id)) this.removeTeam(t);
    this.ui.party(this);
  },
  adopt(l) {
    const old = this.team0;
    this.removeTeam(old);
    let t = this.teams.find(q => q.id === l.id);
    if (!t) t = this.addTeam({ id: l.id, owner: l.me.od, dog: l.me.dd, ol: l.me.ol, dl: l.me.dl });
    this.team0 = t;
    const r = this.info.r;
    t.owner.ctl = r === 'owner' ? 'me' : 'net';
    t.dog.ctl = r === 'dog' ? 'me' : 'net';
    this.setRole(r);
    this.snap = 1;
    this.ui.toast('Hraješ s: ' + l.me.n);
  },
  fresh() {
    const I = this.info,
      n = this.net;
    const t = this.addTeam({ id: n.id, owner: I.od, dog: I.dd, ol: I.ol, dl: I.dl });
    this.team0 = t;
    this.setRole(I.r === 'dog' ? 'dog' : 'owner');
    this.snap = 1;
  },
};
