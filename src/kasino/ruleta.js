// One roulette table: stakes lying on the ground, the spin that every phone plays the same way, and the view of whoever sits at it.
// Who computes what: the phone that presses "throw" draws the pocket and tells everybody. The phone of each owner settles his own pair.
import * as T from 'three';
import { fx, sample, every } from '../audio.js';
import { V3, clamp, damp, dampA, wrap } from '../actors.js';
import { PAY, KICK, STEP, POCKETS, makeSpin, beside } from './kolo.js';
import { draw, chance, seed } from './nahoda.js';
import { build, stakeMesh, solid, FIELD, BARROW, R } from './kolotoc.js';
import { pocket, worth, mulOf, noteOf, cashFor, cashIn, settle, sameStake, pawned, backPrice, giveBack, nameOf } from './veci.js';
import { toGeo, lin } from '../lp.js';
import { KASTXT } from './texty.js';

const hyp = Math.hypot,
  kc = n => Math.round(n).toLocaleString('cs-CZ') + ' Kč',
  $ = h => {
    const t = document.createElement('template');
    t.innerHTML = h.trim();
    return t.content.firstChild;
  };
const v = V3(),
  ray = new T.Raycaster(),
  ground = new T.Plane(V3(0, 1, 0), 0);

export class Ruleta {
  constructor(g, o) {
    Object.assign(this, { g, id: o.id, theme: o.theme, x: o.x, z: o.z, yaw: o.yaw || 0 });
    this.y = Math.max(...[0, 1, 2, 3, 4, 5, 6, 7].map(i => g.W.height(o.x + Math.sin(i * 0.785) * 3, o.z + Math.cos(i * 0.785) * 3))) + 0.01;
    // the board with the three colours stands level above the highest blade of grass under it
    this.deck = 0;
    for (let u = -3; u <= 3; u += 0.75) for (let w = 4.5; w <= 6.6; w += 0.5) this.deck = Math.max(this.deck, this.ground(u, w) + 0.07);
    this.bets = new Map(); // team id -> stakes on the tarp
    this.viz = new Map(); // key -> mesh with its flight
    this.rest = 0; // how far the wheel is turned when nothing happens
    this.barrow = [];
    this.spin = null;
    this.open = false;
  }
  // frame of the table: u to the right of the players, w towards them
  at(u, w, h = 0, out = V3()) {
    const s = Math.sin(this.yaw),
      c = Math.cos(this.yaw);
    return out.set(this.x + u * c + w * s, this.y + h, this.z - u * s + w * c);
  }
  // height of the grass above the zero of the table, and a point lying on whatever is there
  ground(u, w) {
    const p = this.at(u, w, 0, v);
    return this.g.W.height(p.x, p.z) - this.y;
  }
  lie(u, w, h = 0, out = V3()) {
    const board = Math.abs(u) < 3.1 && w > 4.5 && w < 6.6;
    return this.at(u, w, h + (board ? this.deck : this.ground(u, w)), out);
  }
  dist(e) {
    const p = this.at(0, FIELD.z.w, 0, v);
    return hyp(e.pos.x - p.x, e.pos.z - p.z);
  }
  mine() {
    const t = this.g.team0.id;
    if (!this.bets.has(t)) this.bets.set(t, []);
    return this.bets.get(t);
  }
  // the phone of the owner keeps the wallet of the pair at the table
  leader() {
    return this.g.team0.owner.ctl !== 'net';
  }

  // ---------- stakes ----------
  put(s, c) {
    const g = this.g,
      t = g.team0,
      B = this.mine();
    if (this.spin && this.spin.t > this.spin.pre) return false;
    if (s.t === 'kc') {
      const left = cashFor(g, t) - cashIn(B),
        n = Math.min(s.n, left);
      if (n <= 0) return false;
      const b = B.find(q => q.t === 'kc' && q.c === c);
      if (b) b.n += n;
      else B.push({ t: 'kc', n, c });
    } else {
      const i = B.findIndex(q => sameStake(q, s));
      if (i >= 0 && B[i].c === c) return false;
      if (i >= 0) B[i].c = c;
      else B.push({ ...s, c });
    }
    this.changed();
    return true;
  }
  take(s) {
    const B = this.mine(),
      i = B.findIndex(q => q === s || (sameStake(q, s) && q.c === s.c));
    if (i < 0 || (this.spin && this.spin.t > this.spin.pre)) return;
    B.splice(i, 1);
    this.changed();
  }
  changed() {
    fx('klik', { vol: 0.5 });
    this.g.send({ k: 'kasino:saz', b: this.id, l: this.mine() });
  }
  heard(t, l) {
    // once the ball flies the stakes stay as they are, a late message must not bring paid ones back
    const S = this.spin;
    if (S && S.t > S.pre + 0.6) return;
    if (t && Array.isArray(l)) this.bets.set(t.id, l);
  }

  // ---------- the spin ----------
  // the ball is a dog that is close enough, otherwise the bookmaker takes a football
  dogFor(t) {
    const d = t.dog;
    return d.trip || t.cart || this.dist(d) > 16 ? null : d;
  }
  throwIn() {
    const g = this.g,
      t = g.team0;
    if (this.spin) return;
    const others = this.guests().length > 0;
    const o = { k: 'kasino:toc', b: this.id, r: draw(22), s: seed(), d: this.dogFor(t) ? t.id : 0, pre: others ? 2.6 : 0.7, by: g.net ? g.net.id : 'a' };
    g.send(o);
    this.start(o);
  }
  // phones of other players that look at this table right now
  guests() {
    return this.seen ? [...this.seen.values()].filter(t => this.g.time - t < 5) : [];
  }
  start(o) {
    const g = this.g,
      S = this.spin;
    // two people threw at the same moment: everybody keeps the one with the lower id
    if (S && (S.t > 2 || S.by <= o.by)) return;
    if (S && S.mesh) S.mesh.removeFromParent();
    const t = o.d ? g.teams.find(q => q.id === o.d) : null;
    this.spin = {
      ...makeSpin({ r: o.r, seed: o.s, from: this.yaw + 0.5, front: this.yaw }),
      t: -0.0001,
      pre: o.pre,
      by: o.by,
      dog: t ? t.dog : null,
      owner: t ? t.owner : null,
      team: t,
      was: t ? t.on : false,
      paid: 0,
      side: 0,
    };
    if (!t) this.spin.mesh = solid(ballGeo(), g.scene);
    else if (t.dog === g.me && this.dist(g.me) < 30 && !g.busy()) this.sit();
    if (t && t.owner.a) t.owner.a.play('cheer', { dur: o.pre + 0.8 });
    fx('start', { x: this.x, z: this.z });
    if (this.open) this.draw();
  }
  // a losing dog next to a pocket of the colour his pair has bet on
  temptation() {
    const S = this.spin;
    if (!S || !S.team) return null;
    const B = this.bets.get(S.team.id) || [],
      c = POCKETS[S.r].c;
    if (!B.length || B.some(b => b.c === c)) return null;
    let best = null;
    for (const k of ['r', 'b', 'z']) {
      const i = beside(S.r, k),
        sum = B.filter(b => b.c === k).reduce((a, b) => a + worth(this.g, b), 0);
      if (i >= 0 && sum > 0 && (!best || sum * PAY[k] > best.sum * PAY[best.c])) best = { i, c: k, sum };
    }
    if (best) best.fine = Math.max(20, Math.round(best.sum));
    return best;
  }
  // clink = Fanda looks at the glass. Then the dog may shuffle one pocket over.
  clink(sent) {
    const S = this.spin,
      g = this.g;
    if (!S || S.cink || S.kick) return;
    S.cink = S.t;
    const o = S.owner;
    if (!sent) {
      g.send({ k: 'kasino:cin', b: this.id });
      o.team.beer = Math.max(0, o.team.beer - 0.1);
    }
    o.a.clinkT = 0.5;
    fx('cink', { x: o.pos.x, z: o.pos.z });
  }
  kick() {
    const S = this.spin,
      T_ = this.temptation(),
      g = this.g;
    if (!T_ || S.kick) return;
    const t = S.team;
    if (!S.cink && t.owner.ctl === 'bot' && t.beer > 0.1) this.clink();
    const o = { k: 'kasino:kop', b: this.id, ok: S.cink && chance(KICK[T_.c]) ? 1 : 0, i: T_.i, f: T_.fine };
    g.send(o);
    this.kicked(o);
  }
  kicked(o) {
    const S = this.spin;
    if (!S || S.kick) return;
    S.kick = { t: S.t, ok: o.ok, i: o.i, f: o.f };
    fx('skyt', { x: this.x, z: this.z });
  }
  canCheat() {
    const S = this.spin,
      g = this.g;
    if (!S || S.team !== g.team0 || S.kick || S.t < S.pre + S.T + 0.45 || S.t > S.pre + S.T + this.hold() - 1.2) return null;
    const T_ = this.temptation();
    return T_ && cashFor(g, g.team0) - cashIn(this.mine()) >= T_.fine ? T_ : null;
  }
  hold() {
    const S = this.spin;
    if (S.t - S.pre < S.T) return 1.9;
    return S.holdT ?? (S.holdT = this.temptation() ? 4.4 : 1.9);
  }

  step(dt) {
    const g = this.g,
      far = hyp(g.cam.p.x - this.x, g.cam.p.z - this.z) > 85;
    if (!this.m && !far) this.m = build(g.scene, this.x, this.y - 0.01, this.z, this.yaw, this.deck, this.ground(BARROW.u, BARROW.w));
    if (this.m) this.m.G.visible = !far;
    if (this.seen) for (const [k, t] of this.seen) if (g.time - t > 9) this.seen.delete(k);
    if (g.net && every('kas' + this.id, 2) && (this.open || this.mine().length)) g.send({ k: 'kasino:saz', b: this.id, l: this.mine(), o: this.open ? 1 : 0 });
    if (this.spin) this.spinStep(dt);
    if (!far) this.vizStep(dt);
    if (this.m) this.m.wheel.rotation.y = this.rest - this.yaw;
  }
  spinStep(dt) {
    const S = this.spin,
      g = this.g;
    S.t += dt;
    const t = S.t - S.pre;
    this.rest = S.rotor(Math.max(0, t));
    // ratchet of the wheel
    const click = Math.floor((this.rest / STEP) * 0.5);
    if (click !== S.click) {
      S.click = click;
      if (t > 0 && t < S.stop - 0.05) fx('krokT', { x: this.x, z: this.z, vol: 0.35 });
    }
    // the owner really lets go, otherwise the leash would drag him over the wheel after his dog
    if (t > 0 && !S.free) {
      S.free = 1;
      const T_ = S.team;
      S.was = !!T_ && T_.on;
      if (S.was) g.setLeash(T_, false, T_ === g.team0 && this.leader() ? 0 : 1);
    }
    const q = t > 0 ? S.ball(t) : null,
      h = this.where(q, t);
    if (S.dog) this.dogStep(S.dog, q, h, t, dt);
    else {
      S.mesh.position.set(h.x, h.y + S.hh + 0.2, h.z);
      if (t < S.T) S.mesh.rotation.x += dt * 9;
    }
    if (q && q.land) {
      fx(q.land === 2 ? 'bowling' : 'bum', { x: h.x, z: h.z, vol: q.st === 'lezi' ? 1 : 0.7 });
      g.parts.dust(h.x, h.z, 5, [0.85, 0.7, 0.45], 1);
      if (this.open) g.shake(0.16);
      if (S.dog && S.dog.def.breed) g.barkAt(S.dog);
    }
    const end = S.T + this.hold();
    if (S.kick && !S.kick.done) this.kickStep(t);
    if (t > S.T + 0.5 && !S.told) {
      S.told = 1;
      this.say('c' + POCKETS[S.r].c, 1);
    }
    if (t > end && !S.paid) this.pay();
    if (t > end + 1.1 && !S.off) {
      S.off = 1;
      this.release();
    }
    if (t > end + 1.9) {
      if (S.mesh) S.mesh.removeFromParent();
      this.spin = null;
      if (this.open) this.draw();
    }
    if (this.open) this.button();
  }
  // where the ball is in the world
  where(q, t) {
    const S = this.spin,
      o = (S.p ||= V3()),
      from = this.at(2.9, 3.3, 0, v);
    if (!q) {
      // paws are already running, nobody lets go yet
      o.copy(from);
      o.y = this.y;
      S.a = this.yaw + Math.PI * 0.8;
      S.hh = 0.35;
      return o;
    }
    // lying on his back he needs the whole pocket, not its inner end
    let r = R.pocket + (R.track - R.pocket) * q.q + (q.st === 'lezi' ? 0.3 * q.u : 0),
      a = q.a + S.side * STEP;
    S.a = a;
    S.hh = q.h * 1.15 + (1 - q.q) * R.h;
    const px = this.x + Math.sin(a) * r,
      pz = this.z + Math.cos(a) * r;
    if (q.st === 'let') {
      const u = q.u;
      o.set(from.x + (px - from.x) * u, this.y, from.z + (pz - from.z) * u);
      S.hh = 0.35 * (1 - u) + 4 * u * (1 - u) * 1.3;
    } else o.set(px, this.y, pz);
    return o;
  }
  dogStep(e, q, h, t, dt) {
    const g = this.g,
      S = this.spin,
      a = e.a,
      W = g.W;
    if (S.off) return;
    e.pos.set(h.x, W.height(h.x, h.z), h.z);
    e.air = Math.max(0, S.hh + this.y - e.pos.y);
    e.vx = e.vz = e.vy = 0;
    e.down = 0;
    e.run = 0;
    e.thr = null;
    a.actn = null;
    a.spin = 0;
    a.tumble = 0;
    if (!q) {
      a.spin = 1;
      e.v = 0;
      e.yaw = dampA(e.yaw, this.yaw - 2.2, 8, dt);
      if (every('kasb', 0.08)) fx('bongo', { p: 0.9 + S.t * 0.5, vol: 0.5, x: h.x, z: h.z });
      return;
    }
    if (q.st === 'let') {
      e.yaw = S.a - Math.PI / 2;
      e.v = 6;
      a.spin = 1;
      if (!S.wh) {
        S.wh = 1;
        fx('svist', { x: h.x, z: h.z });
        if (e.a.human) g.bubble(e, KASTXT.let, { force: 1, q: 1, pitch: 1.3 });
      }
    } else if (q.st === 'beh') {
      e.yaw = S.a - Math.PI / 2;
      e.v = 10.5 * q.v;
      e.air = 0;
      a.face.tongue = 1;
      if (every('kasd', 0.07)) g.parts.dust(h.x, h.z, 2, [0.85, 0.7, 0.45], 1.3);
      if (every('kasz', 0.26)) fx('smyk', { x: h.x, z: h.z, vol: 0.35 });
    } else if (q.st === 'skok') {
      // head over heels
      e.yaw = S.a;
      e.v = 0;
      a.tumD = 1;
      a.tumN = 1;
      a.tumble = clamp(1 - q.u, 0.02, 0.98);
    } else if (q.st === 'sedi') {
      // it is over, thank god. It is not.
      e.yaw = S.a;
      e.v = 0;
      a.actn = 'sit';
      a.actT = Math.max(0.3, a.actT);
      a.actD = 9;
    } else {
      e.yaw = S.a;
      e.v = 0;
      const k = S.kick,
        kt = k ? t - (k.t - S.pre) : -1;
      if (k && kt >= 0 && kt < 0.5) a.spin = 1;
      // on his back, four legs up
      a.tumD = 1;
      a.tumN = 1;
      a.tumble = 0.5 + Math.sin(t * 2.2) * 0.02;
      if (every('kass', 0.5) && t < S.stop + 1) g.stars(e);
    }
    if (e.mine) e.drunk = Math.min(0.4, Math.max(e.drunk, t > S.T ? 0.4 : e.drunk));
  }
  kickStep(t) {
    const S = this.spin,
      k = S.kick,
      d = t - (k.t - S.pre),
      one = wrap((k.i - S.r) * STEP) / STEP;
    // over the bar and back when he was seen
    const u = clamp(d / 0.45);
    S.side = one * (k.ok ? u : d < 0.45 ? u * 0.7 : 0.7);
    if (d > 0.6 && !k.told) {
      k.told = 1;
      if (!k.ok) this.say('kop');
    }
    if (d > 0.9) k.done = 1;
  }
  // everybody is paid by the honest pocket; only the pair of a dog who got away with a kick by the next one
  pay() {
    const S = this.spin,
      g = this.g,
      honest = POCKETS[S.r].c;
    S.paid = 1;
    for (const [id, B] of this.bets) {
      if (!B.length) continue;
      const t = g.teams.find(q => q.id === id);
      const own = t && t === S.team && S.kick,
        c = own && S.kick.ok ? POCKETS[S.kick.i].c : honest;
      this.show(id, B, c);
      if (t === g.team0) {
        S.res = { win: B.some(b => b.c === c), c, B };
        if (this.leader()) {
          const r = settle(g, t, B, c);
          if (own && !S.kick.ok) g.earn(t, -Math.min(S.kick.f, t.money), 'Pokuta od Fandy');
          g.emit('ruleta', { t, c, won: r.won, lost: r.lost });
          if (own) g.emit('svindl', { t, ok: S.kick.ok });
          this.lastC = c;
        }
        if (B.some(b => b.t === 'lt' && b.c !== c)) this.say('vodi');
      }
    }
    this.bets.clear();
    if (S.res) g.send({ k: 'kasino:saz', b: this.id, l: [] });
    if (honest === 'z' && S.res && S.res.win) sample('tlesk', { vol: 0.7, x: this.x, z: this.z });
  }
  release() {
    const S = this.spin,
      g = this.g,
      e = S.dog;
    if (!e) return;
    const t = S.team,
      caught = S.kick && !S.kick.ok;
    e.a.tumble = 0;
    if (e.mine) {
      const p = caught ? this.at(4.6, -1, 0) : this.at(2.9, 3.6, 0);
      e.pos.set(p.x, g.W.height(p.x, p.z), p.z);
      e.air = 0;
      e.vy = 0;
      e.yaw = this.yaw + 0.4;
      if (!caught && !g.net) g.fall(e, 0.7);
    }
    if (t === g.team0 && this.leader() && S.was && t.dog.dist(t.owner) < 9) g.setLeash(t, true);
    if (caught && t === g.team0) this.out();
  }
  // caught: both fly out over the tyres and the table is closed for them for a while
  out() {
    const g = this.g,
      t = g.team0;
    this.ban = g.time + 40;
    if (this.open) g.closeMode();
    for (const e of [t.owner, t.dog])
      if (e.mine) {
        const a = Math.atan2(e.pos.x - this.x, e.pos.z - this.z);
        e.air = 0.4;
        e.vy = 5.5;
        g.fall(e, 2.2, Math.sin(a) * 7, Math.cos(a) * 7);
      }
    fx('bowling', { x: this.x, z: this.z });
  }
  fanda() {
    return this.g.npcs.find(n => n.type === 'bookie');
  }
  say(k, always) {
    const n = this.fanda(),
      l = KASTXT[k];
    if (!n || !l || !n.a || (!always && !every('kast' + k, 900))) return;
    if (this.g.cam.p.distanceTo(n.pos) < 30) n.say(l, { force: 1 });
  }

  // ---------- meshes of stakes, shared by everybody around ----------
  // the list of what should lie where; anything that changed its place flies there
  layout() {
    const g = this.g,
      L = [],
      me = g.team0.id,
      cnt = { r: 0, z: 0, b: 0 },
      dup = {};
    const key = (t, s) => {
      const k = t + '|' + s.t + '|' + (s.t === 'vec' ? s.d[0] + '|' + s.d[1] + '|' + mulOf(s.d) + '|' + (s.d[2] || 0) : s.t === 'kc' ? s.c || 'tray' : s.d);
      dup[k] = (dup[k] || 0) + 1;
      return k + '|' + dup[k];
    };
    for (const [id, B] of this.bets)
      for (const s of B) {
        const f = FIELD[s.c],
          i = cnt[s.c]++,
          col = i % 3,
          row = Math.floor(i / 3) % 3;
        L.push({ k: key(id, s), s, u: f.u + (col - 1) * f.a * 0.58, w: f.w + 0.42 - row * 0.4, mine: id === me, on: 1 });
      }
    if (this.open && !(this.spin && this.spin.t > this.spin.pre)) {
      const B = this.mine(),
        left = cashFor(g, g.team0) - cashIn(B),
        items = pocket(g, g.team0, B, g.ui.portrait ? 7 : 8),
        note = noteOf(cashFor(g, g.team0));
      if (left > 0) items.unshift({ t: 'kc', n: Math.min(note, left) });
      const per = g.ui.portrait ? 4 : 9,
        gap = g.ui.portrait ? 0.92 : 0.86;
      items.forEach((s, i) => {
        const row = Math.floor(i / per),
          n = Math.min(per, items.length - row * per);
        L.push({ k: key(me, s), s, u: ((i % per) - (n - 1) / 2) * gap, w: 7.35 + row * 0.95, mine: true, tray: 1 });
      });
      pawned(g.team0).forEach((p, i) => L.push({ k: 'zast|' + p.key, s: p, u: BARROW.u - 0.1 + i * 0.75, w: BARROW.w + 1.5, mine: true, pawn: 1 }));
    }
    return L;
  }
  vizStep(dt) {
    const g = this.g;
    // two phones and things in the bag can change at any time, so simply compare ten times a second
    if (every('kasv' + this.id, 0.1)) {
      const L = this.layout(),
        has = new Set();
      for (const o of L) {
        has.add(o.k);
        let q = this.viz.get(o.k);
        const n = o.s.t === 'kc' ? o.s.n : 0;
        if (q && q.n !== n) {
          q.m.removeFromParent();
          const p = q.p;
          q = null;
          this.viz.delete(o.k);
          this.make(o, n).p.copy(p);
          q = this.viz.get(o.k);
        }
        if (!q) q = this.make(o, n);
        if (q.u !== o.u || q.w !== o.w) {
          q.from = q.p.clone();
          q.u = o.u;
          q.w = o.w;
          q.f = q.born ? 0 : 1;
          q.born = 1;
        }
        q.o = o;
      }
      for (const [k, q] of this.viz)
        if (!has.has(k) && !q.fly) {
          q.m.removeFromParent();
          this.dropTag(q);
          this.viz.delete(k);
        }
    }
    for (const [k, q] of this.viz) {
      if (q.fly) {
        // lost to the wheelbarrow or won and coming back
        q.fly.t += dt;
        const u = clamp((q.fly.t - q.fly.d) / 0.6);
        q.p.lerpVectors(q.fly.a, q.fly.b, u);
        q.p.y += Math.sin(u * Math.PI) * 1.5;
        q.m.rotation.x = u * 6;
        if (u >= 1) {
          q.m.rotation.x = 0;
          if (q.fly.keep) {
            this.barrow.push(q.m);
            fx('bum', { x: q.p.x, z: q.p.z, vol: 0.4 });
            q.m.position.copy(q.p);
            if (this.barrow.length > 7) this.barrow.shift().removeFromParent();
          } else q.m.removeFromParent();
          this.dropTag(q);
          this.viz.delete(k);
          continue;
        }
      } else if (this.drag && this.drag.k === k && this.drag.moved) {
        q.p.lerp(this.drag.p, 1 - Math.exp(-dt * 22));
        q.f = 1;
        q.from = null;
      } else {
        this.lie(q.u, q.w, 0.04 + (q.o.tray && this.sel === k ? 0.22 + Math.sin(g.time * 6) * 0.05 : 0), v);
        if (q.f < 1 && q.from) {
          q.f = Math.min(1, q.f + dt / 0.38);
          q.p.lerpVectors(q.from, v, q.f);
          q.p.y += Math.sin(q.f * Math.PI) * 0.9;
          if (q.f >= 1 && q.o.on) {
            fx(q.o.s.t === 'kc' ? 'mince' : 'bum', { x: q.p.x, z: q.p.z, vol: 0.35 });
            q.hit = 0.25;
          }
        } else q.p.lerp(v, 1 - Math.exp(-dt * 14));
      }
      q.hit = Math.max(0, (q.hit || 0) - dt);
      const m = q.o && q.o.s.t === 'vec' ? mulOf(q.o.s.d) : 1,
        s = q.m.userData.k * Math.min(2, 1 + Math.log2(Math.max(1, m)) * 0.13);
      q.m.position.copy(q.p);
      q.m.position.y += q.m.userData.y0;
      q.m.rotation.y = this.yaw + q.r;
      q.m.scale.set(s * (1 + q.hit), s * (1 - q.hit), s * (1 + q.hit));
    }
    if (this.open) this.tags();
  }
  make(o, n) {
    const note = noteOf(cashFor(this.g, this.g.team0)),
      m = stakeMesh(o.s, o.s.t === 'kc' ? Math.min(note, noteOf(Math.max(40, o.s.n * 4))) : 0);
    this.g.scene.add(m);
    const q = { m, n, p: this.lie(o.u, o.w + (o.tray ? 0.8 : 1.5)), u: null, w: null, f: 1, r: Math.sin(o.k.length * 7 + (o.u || 0) * 3) * 0.5, o };
    this.viz.set(o.k, q);
    return q;
  }
  // stakes leave the tarp: lost ones into the wheelbarrow, won ones hop back to their owner
  show(id, B, c) {
    let i = 0;
    for (const [k, q] of [...this.viz]) {
      if (!k.startsWith(id + '|') || !q.o || !q.o.on) continue;
      const ok = q.o.s.c === c;
      this.viz.delete(k);
      this.viz.set('x' + Math.random(), q);
      q.fly = { t: 0, d: i++ * 0.09, a: q.p.clone(), b: ok ? this.lie(q.u * 0.4, 8.6) : this.lie(BARROW.u + (Math.random() - 0.5) * 0.5, BARROW.w + (Math.random() - 0.5) * 0.4, 0.5 + Math.min(0.35, this.barrow.length * 0.05)), keep: !ok };
      if (ok && id === this.g.team0.id) {
        this.g.pop('×' + PAY[c], q.p, '#ffd23e');
        this.g.parts.burst(q.p, 10, [1, 0.8, 0.25], { v: 2, up: 3, s: 0.05, glow: 1 });
      }
    }
    if (i && id === this.g.team0.id) {
      const win = B.some(b => b.c === c);
      if (win) {
        fx('ukol');
        fx('mince');
      } else fx('smyk', { vol: 0.6 });
    }
  }

  // ---------- sitting at the table ----------
  sit() {
    const g = this.g,
      T_ = this;
    if (this.ban > g.time) {
      this.say('ban', 1);
      return;
    }
    g.openMode({
      id: 'ruleta',
      nofade: 1,
      input: 'none',
      open: () => T_.enter(),
      close: () => T_.exit(),
      cam: (g_, dt, c) => T_.camera(dt, c),
      step() {},
      act: () => {
        const a = T_.deed();
        return a ? { ...a, pri: 99 } : { i: '', n: '', idle: 1, pri: 99, f() {} };
      },
    });
  }
  enter() {
    const g = this.g,
      u = g.ui,
      t = g.team0;
    this.open = true;
    this.sel = this.drag = null;
    this.back = { yaw: g.cam.yaw, pitch: g.cam.pitch };
    this.cp = null;
    document.documentElement.classList.add('kas');
    u.wasL = 0;
    if (document.pointerLockElement) document.exitPointerLock();
    // bodies next to the tarp, robots come along
    const k = Math.max(0, g.teams.indexOf(t)) * 1.1;
    for (const [e, du, dw] of [
      [t.owner, 3.75, 5.9 + k],
      [t.dog, 3.3, 4.9 + k],
    ])
      if (e.mine && (e === g.me || e.ctl === 'bot') && !(this.spin && this.spin.dog === e) && e.dist(this.at(0, 5)) < 45) {
        const p = this.at(du, dw);
        e.pos.set(p.x, g.W.height(p.x, p.z), p.z);
        e.vx = e.vz = e.v = 0;
        e.yaw = this.yaw - Math.PI / 2 - 0.3;
      }
    t.leash.init = false;
    const d = (this.dom = $('<div id=kas><div class=kl></div><button class=kx aria-label="Odejít">✕</button><button class="bt big kg"><e></e><s></s></button></div>'));
    u.root.append(d);
    this.lab = d.querySelector('.kl');
    this.btn = d.querySelector('.kg');
    const stop = (e, f) => {
      e.preventDefault();
      e.stopPropagation();
      f && f();
    };
    d.querySelector('.kx').addEventListener('pointerdown', e => stop(e, () => g.closeMode()));
    this.btn.addEventListener('pointerdown', e =>
      stop(e, () => {
        const a = this.deed();
        a && a.f();
      }),
    );
    d.addEventListener('pointerdown', e => this.down(e));
    d.addEventListener('pointermove', e => this.move(e));
    for (const n of ['pointerup', 'pointercancel']) d.addEventListener(n, e => this.up(e));
    this.say('vitej');
    this.draw();
  }
  exit() {
    const g = this.g;
    this.open = false;
    // what is not in play yet goes home; a running spin keeps the stakes
    if (!this.spin) {
      this.bets.set(g.team0.id, []);
      g.send({ k: 'kasino:saz', b: this.id, l: [] });
    }
    this.dom.remove();
    this.dom = null;
    for (const q of this.viz.values()) q.tag = null;
    document.documentElement.classList.remove('kas');
    if (this.back) Object.assign(g.cam, this.back);
  }
  draw() {
    this.sel = null;
    this.button();
  }
  // the one big button: throw him in, clink, kick
  deed() {
    const g = this.g,
      S = this.spin,
      dog = g.role === 'dog';
    if (!S) return { i: this.dogFor(g.team0) ? '🐕' : '⚽', n: this.dogFor(g.team0) ? (dog ? 'NASKOČIT' : 'HODIT PSA') : 'HODIT BALON', f: () => this.throwIn() };
    if (!this.canCheat()) return null;
    if (dog || g.role === 'both') return { i: '🦵', n: 'KOPNOUT', f: () => this.kick() };
    if (S.cink || g.team0.beer < 0.1) return null;
    return {
      i: '🍺',
      n: 'CINKNOUT',
      f: () => {
        this.clink();
        // a robot dog takes the hint
        if (g.team0.dog.ctl === 'bot') setTimeout(() => this.spin === S && this.kick(), 450);
      },
    };
  }
  button() {
    const a = this.deed(),
      b = this.btn;
    if (!b) return;
    b.classList.toggle('hide', !a);
    if (!a) return;
    if (b._i !== a.i) b.children[0].textContent = b._i = a.i;
    if (b._n !== a.n) b.children[1].textContent = b._n = a.n;
    b.classList.toggle('hl', !!this.spin || this.mine().length > 0);
  }

  // ---------- fingers ----------
  hit(x, y) {
    const c = this.g.gfx.cam,
      u = this.g.ui;
    ray.setFromCamera({ x: (x / u.W) * 2 - 1, y: 1 - (y / u.H) * 2 }, c);
    ground.constant = -(this.y + this.deck + 0.05);
    return ray.ray.intersectPlane(ground, V3());
  }
  field(p) {
    if (!p) return null;
    const s = Math.sin(this.yaw),
      c = Math.cos(this.yaw),
      dx = p.x - this.x,
      dz = p.z - this.z,
      u = dx * c - dz * s,
      w = dx * s + dz * c;
    for (const k in FIELD) {
      const f = FIELD[k];
      if (Math.abs(u - f.u) < f.a + 0.06 && Math.abs(w - f.w) < f.b + 0.3) return k;
    }
    return null;
  }
  pick(x, y) {
    const u = this.g.ui,
      c = this.g.gfx.cam;
    let b = null,
      bd = 58;
    for (const [k, q] of this.viz) {
      if (q.fly || !q.o || !q.o.mine) continue;
      v.copy(q.p);
      v.y += 0.15;
      v.project(c);
      const d = hyp((v.x * 0.5 + 0.5) * u.W - x, (-v.y * 0.5 + 0.5) * u.H - y);
      if (d < bd) {
        bd = d;
        b = k;
      }
    }
    return b;
  }
  down(e) {
    if (this.drag) return;
    e.preventDefault();
    if (this.spin && this.spin.t > this.spin.pre) return;
    const k = this.pick(e.clientX, e.clientY);
    this.drag = { id: e.pointerId, k, x: e.clientX, y: e.clientY, p: null, moved: false };
    try {
      this.dom.setPointerCapture(e.pointerId);
    } catch {}
  }
  move(e) {
    const d = this.drag;
    if (!d || d.id !== e.pointerId || !d.k) return;
    const q = this.viz.get(d.k);
    if (!q || q.o.pawn) return;
    if (!d.moved && hyp(e.clientX - d.x, e.clientY - d.y) < 9) return;
    d.moved = true;
    const p = this.hit(e.clientX, e.clientY - 26); // above the thumb, not under it
    if (!p) return;
    d.p = p.setY(p.y + 0.35);
    d.c = this.field(p);
  }
  up(e) {
    const d = this.drag;
    if (!d || d.id !== e.pointerId) return;
    this.drag = null;
    const q = d.k && this.viz.get(d.k);
    if (d.moved && q) {
      if (q.o.tray && d.c) this.put(q.o.s, d.c);
      else if (q.o.on) {
        if (!d.c) this.take(q.o.s);
        else if (d.c !== q.o.s.c) {
          const s = { ...q.o.s };
          this.take(q.o.s);
          delete s.c;
          this.put(s, d.c);
        }
      }
      q.u = null; // fly from where the finger let go
      this.sel = null;
      this.button();
      return;
    }
    if (e.type === 'pointercancel') return;
    // a plain tap: thing first, colour second; a colour alone gets a banknote
    const c = this.field(this.hit(d.x, d.y));
    if (q && q.o.pawn) return this.buyBack(q.o.s);
    if (q && q.o.tray && !c) {
      this.sel = this.sel === d.k ? null : d.k;
      fx('klik', { vol: 0.4 });
      return;
    }
    if (c) {
      const s = this.sel && this.viz.get(this.sel);
      if (s && s.o.tray) this.put(s.o.s, c);
      else {
        const n = [...this.viz.values()].find(z => z.o && z.o.tray && z.o.s.t === 'kc');
        n && this.put(n.o.s, c);
      }
      if (!s || s.o.s.t !== 'kc') this.sel = null;
      this.button();
    }
  }
  buyBack(p) {
    const g = this.g,
      t = g.team0,
      n = backPrice(g, p);
    if (t.money < n) return fx('spatne', { vol: 0.4 });
    if (n) g.earn(t, -n, nameOf(p));
    giveBack(g, t, p);
    fx('mince');
  }

  // ---------- small paper tags ----------
  dropTag(q) {
    if (q.tag) q.tag.remove();
    q.tag = null;
  }
  tags() {
    const g = this.g,
      u = g.ui,
      c = g.gfx.cam;
    for (const q of this.viz.values()) {
      const o = q.o,
        show = o && !q.fly && o.mine && !o.on && !(this.spin && this.spin.t > this.spin.pre + this.spin.air);
      if (!show) {
        this.dropTag(q);
        continue;
      }
      if (!q.tag) {
        q.tag = $('<span></span>');
        this.lab.append(q.tag);
      }
      const m = o.s.t === 'vec' ? mulOf(o.s.d) : 1,
        txt = o.s.t === 'jid' ? o.s.n + ' ks' : kc(o.pawn ? backPrice(g, o.s) : worth(g, o.s));
      const h = (m > 1 ? `<b>×${m}</b> ` : '') + txt;
      if (q.tag._h !== h) q.tag.innerHTML = q.tag._h = h;
      v.copy(q.p).project(c);
      q.tag.style.transform = `translate(${((v.x * 0.5 + 0.5) * u.W).toFixed(1)}px,${((-v.y * 0.5 + 0.5) * u.H + 13).toFixed(1)}px) translate(-50%,0)`;
    }
    // on the tarp one sum per colour is enough, single tags would lie over each other
    const B = this.spin && this.spin.t > this.spin.pre + this.spin.air ? [] : this.mine();
    this.sums ||= {};
    for (const k in FIELD) {
      const n = B.filter(b => b.c === k).reduce((a, b) => a + worth(g, b), 0);
      let q = this.sums[k];
      if (!q || !q.isConnected) this.lab.append((q = this.sums[k] = $('<span class=sum></span>')));
      if (q._n !== n) {
        q._n = n;
        q.textContent = kc(n);
        q.classList.toggle('hide', !n);
      }
      if (!n) continue;
      this.lie(FIELD[k].u, FIELD[k].w + FIELD[k].b, 0, v).project(c);
      q.style.transform = `translate(${((v.x * 0.5 + 0.5) * u.W).toFixed(1)}px,${((-v.y * 0.5 + 0.5) * u.H).toFixed(1)}px) translate(-50%,-30%)`;
    }
  }

  // ---------- the film ----------
  camera(dt, c) {
    const g = this.g,
      S = this.spin,
      pt = g.ui.portrait,
      t = S ? S.t - S.pre : -1,
      p = (this._p ||= V3()),
      l = (this._l ||= V3());
    let fov = pt ? 62 : 50,
      k = 4;
    if (!S || t < 0.25 || S.paid) {
      this.at(0, pt ? 13.6 : 10.9, pt ? 6.6 : 4.9, p);
      this.at(0, pt ? 4.6 : 3.75, 0, l);
      if (S && S.paid) k = 6;
    } else if (t < S.td) {
      if (S.dog === g.me) {
        // the dog sees his own face with the park flying behind it
        const a = S.a - 0.5;
        p.set(this.x + Math.sin(a) * 2.9, this.y + 0.95, this.z + Math.cos(a) * 2.9);
        l.set(S.p.x, this.y + 0.62, S.p.z);
        k = 30;
        fov = 64;
      } else {
        this.at(-1.2, pt ? 9.4 : 7.4, 2.1, p);
        l.set(this.x + (S.p.x - this.x) * 0.45, this.y + 0.5, this.z + (S.p.z - this.z) * 0.45);
        k = 5;
      }
    } else {
      // close to the wheel from the front, the pocket stops right here
      const u = clamp((t - S.td) / (S.T - S.td));
      this.at(-0.5, (pt ? 8.4 : 6.6) - u * (pt ? 1.6 : 1.3), 2.5 - u * 0.3, p);
      l.set(this.x + (S.p.x - this.x) * 0.8, this.y + 0.35 + S.hh * 0.3, this.z + (S.p.z - this.z) * 0.8);
      k = 6;
      fov = (pt ? 58 : 46) - u * 8;
    }
    const e = 1 - Math.exp(-dt * k);
    if (!this.cp) {
      this.cp = p.clone();
      this.cl = l.clone();
      this.cf = fov;
    } else {
      this.cp.lerp(p, e);
      this.cl.lerp(l, 1 - Math.exp(-dt * Math.max(k, 9)));
      this.cf = damp(this.cf, fov, 5, dt);
    }
    c.position.copy(this.cp);
    g.cam.sh = Math.max(0, g.cam.sh - dt * 0.8);
    if (g.cam.sh > 0) c.position.y += Math.sin(g.time * 53) * g.cam.sh * g.cam.sh;
    c.up.set(0, 1, 0);
    c.lookAt(this.cl);
    if (Math.abs(c.fov - this.cf) > 0.02) {
      c.fov = this.cf;
      c.updateProjectionMatrix();
    }
    g.fov = this.cf;
    g.cam.t.copy(this.cl);
    g.cam.yaw = Math.atan2(this.cl.x - c.position.x, this.cl.z - c.position.z);
    g.fxv.dof = [c.position.distanceTo(this.cl) + 5, 60, 0.7];
    g.fxv.fade = damp(g.fxv.fade, 1, 3, dt);
    g.fxv.drunk = damp(g.fxv.drunk, 0, 3, dt);
    return true;
  }
}
let bg;
const ballGeo = () => (bg ||= toGeo(q => q.ico([0, 0, 0], 0.2, n => (Math.sin(n[0] * 9 + n[1] * 7) > 0.35 ? lin(0x25222b) : lin(0xf4f2ec)), [[0, 1]], { d: 1 }), 3, 0.02));
