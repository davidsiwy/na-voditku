// The fight. One creature at a time, its brain runs on the phone that simulates the park, everything else is decided
// by the phone of the player who does it: he hit, he was hit, he bites. Nothing here knows any creature by name.
import { V3, clamp, damp, dampA, wrap } from '../actors.js';
import { Npc } from '../npc.js';
import { fx, every } from '../audio.js';
import { Puppet, Builder } from './kit.js';
import { POT } from './reg.js';
import { zvuk } from './zvuk.js';

const hyp = Math.hypot,
  GR = 11,
  P = V3(),
  Q = V3(),
  models = {};
export const r2 = v => Math.round(v * 100) / 100;
export const ref = e => [e.team.id, e.kind === 'dog' ? 1 : 0];
export const bodyOf = (g, r) => {
  const t = r && g.teams.find(q => q.id === r[0]);
  return t ? (r[1] ? t.dog : t.owner) : null;
};
export const other = e => (e.kind === 'dog' ? e.team.owner : e.team.dog);

// the look, built once per variant
export function model(key, o = {}) {
  const k = key + (o.gold ? 'g' : '') + (o.suit ? 's' : '');
  return (models[k] ||= (() => {
    const b = new Builder({ gold: o.gold, suit: o.suit, seed: 7 });
    POT[key].build(b);
    return b.done();
  })());
}

// ---------- one creature in a fight ----------
export class Fight {
  constructor(n, g) {
    this.n = n;
    this.g = g;
    this.S = POT[n.o.key];
    this.o = n.o;
    this.big = n.o.big ? 1.6 : 1;
    this.r = this.S.r * this.big;
    this.hp0 = this.hp = this.S.hp * (n.o.big ? 1.6 : 1) * (n.o.hk || 1);
    this.s = '';
    this.q = -1;
    this.sT = 0;
    this.t = 0;
    this.air = 0;
    this.mul = 1;
    this.tr = [];
    this.p = null;
    this.hx = n.pos.x;
    this.hz = n.pos.z; // the hole
    this.d = {}; // private notes of the kind
  }
  get m() {
    return this.n.a;
  }
  get pos() {
    return this.n.pos;
  }
  is(...l) {
    return l.includes(this.s);
  }
  go(s, p) {
    const x = this.n.x;
    this.n.st = s;
    x.q = ((x.q || 0) + 1) % 9;
    if (p === undefined) delete x.p;
    else x.p = p;
    if (s !== 'leti') delete x.v;
    this.sync();
  }
  // notices a new state, on every phone
  sync() {
    const n = this.n,
      q = n.x.q || 0;
    if (n.st === this.s && q === this.q) return;
    const old = this.s;
    this.s = n.st;
    this.q = q;
    this.sT = 0;
    this.p = n.x.p;
    this.f1 = this.f2 = 0; // "already done in this state"
    COMMON.enter[this.s]?.(this, this.g, old);
    this.S.enter?.[this.s]?.(this, this.g, old);
  }
  target() {
    return bodyOf(this.g, this.n.x.t);
  }
  setTarget(e) {
    if (e) this.n.x.t = ref(e);
  }
  // whose teeth are in it
  biter() {
    for (const e of this.g.ents) if (e.x.kg === this.n.i && !e.x.ko) return e;
    return null;
  }
  dist(e) {
    return hyp(e.pos.x - this.n.pos.x, e.pos.z - this.n.pos.z);
  }
  ang(e) {
    return Math.atan2(e.pos.x - this.n.pos.x, e.pos.z - this.n.pos.z);
  }
  face(e, dt, k = 8) {
    this.n.yaw = dampA(this.n.yaw, this.ang(e), k, dt);
  }
  // moves along the ground, slides around obstacles; returns how hard it bumped
  move(yaw, sp, dt) {
    const p = this.n.pos;
    p.x += Math.sin(yaw) * sp * dt;
    p.z += Math.cos(yaw) * sp * dt;
    this.n.v = sp;
    return this.g.W.collide(p, Math.min(0.55, this.r));
  }
  snd(n, o = {}) {
    zvuk(n, { x: this.n.pos.x, z: this.n.pos.z, ...o });
  }
  dust(k = 8, v = 1.4) {
    this.g.parts.dust(this.n.pos.x, this.n.pos.z, Math.ceil(k * 0.7), this.g.dirt(this.n.pos), v * 0.5);
  }
  // the same line on all phones, never the same one twice in a row
  say(kind, o = {}) {
    const l = this.S.lines[kind];
    if (!l || !l.length || !this.n.a) return;
    const i = (this.li ||= {});
    i[kind] = (i[kind] ?? this.n.i % l.length) + 1;
    if (i[kind] - (this.n.i % l.length) > l.length) return; // everything was said, silence is funnier
    this.n.say(l[i[kind] % l.length], { force: 1, pitch: this.S.pitch, ...o });
  }
  // everybody within reach on his own phone
  mine() {
    return this.g.ents.filter(e => e.mine && !e.x.ko);
  }
  nearest(r = 40) {
    let b = null;
    for (const e of this.g.ents) {
      const d = this.dist(e);
      if (!e.x.ko && d < r) {
        r = d;
        b = e;
      }
    }
    return b;
  }
  open() {
    return this.is('leti', 'plac', 'toc') || !!(this.S.open && this.S.open(this));
  }
  // throws it up, v = [vx, vy, vz]
  fling(vx, vy, vz) {
    this.n.x.v = [r2(vy), r2(this.air)];
    this.vx = vx;
    this.vz = vz;
    this.go('leti');
  }
}

// ---------- states that every creature has ----------
const COMMON = {
  enter: {
    ven(F, g) {
      F.snd('ven');
      F.dust(16, 2.2);
      g.shake(0.25, g.me && F.dist(g.me) < 14 ? g.me : null);
      g.parts.burst(P.copy(F.pos), 18, [0.36, 0.24, 0.13], { v: 2.6, up: 5, s: 0.08 });
      g.decals.add(F.pos.x, F.pos.z, 0.55 * F.big, [0.16, 0.1, 0.05], 0.9, 90);
      g.emit('potvora_ven', { n: F.n, k: F.S.key, x: F.pos.x, z: F.pos.z });
    },
    zlost(F) {
      F.say('zlost');
    },
    toc(F) {
      F.snd('hvezdy');
    },
    leti(F) {
      F.snd('let_');
    },
    plac(F, g) {
      F.snd('rana', { p: 0.7 });
      F.dust(12, 2);
      F.m && F.m.jelly(6);
      g.shake(0.15, g.me && F.dist(g.me) < 10 ? g.me : null);
    },
    utek(F) {
      F.say('utek');
    },
    konec(F, g) {
      g.potReward(F);
    },
    dolu(F, g) {
      F.snd('dolu');
      F.dust(10, 1.6);
      F.pivo = !!(F.p && F.p.beer);
      if (F.pivo) setTimeout(() => fx('krk', { x: F.hx, z: F.hz, vol: 1 }), 1100);
    },
  },
  host: {
    ven(F) {
      if (F.sT > (F.S.venT || 1.1)) F.go('zlost');
    },
    zlost(F, dt) {
      const e = F.target() || F.nearest();
      if (e) F.face(e, dt, 10);
      F.n.v = damp(F.n.v, 0, 9, dt);
      if (F.sT > 0.75) F.go(F.S.main);
    },
    leti(F, dt) {
      const p = F.n.pos;
      p.x += F.vx * dt;
      p.z += F.vz * dt;
      F.g.W.collide(p, 0.3, Math.max(1, F.air));
      F.n.yaw += dt * 5;
      if (F.sT > 0.12 && F.air <= 0) {
        F.air = 0;
        // whoever threw it may finish it with the ground
        const e = F.thrower;
        F.thrower = null;
        if (e && F.S.fallDmg && (F.hp -= F.S.fallDmg) <= 0) return finish(F.g, F, {}, e);
        if (!F.S.land?.(F)) F.go('plac');
      }
    },
    plac(F, dt) {
      F.n.v = 0;
      if (F.sT > 0.8) F.go('toc', 1.6);
    },
    toc(F, dt) {
      F.n.v = damp(F.n.v, 0, 6, dt);
      if (F.sT > (typeof F.p === 'number' ? F.p : 1.8)) F.go(F.S.main);
    },
    // one last thing before it leaves: your beer
    krade(F, dt) {
      const e = F.target(),
        o = e && e.team.owner;
      if (!o || F.sT > 6 || o.team.beer < 0.1) return F.go('utek');
      F.n.yaw = dampA(F.n.yaw, F.ang(o), 9, dt);
      F.move(F.n.yaw, 5.2, dt);
      if (F.dist(o) < F.r + 0.7) {
        F.g.potSend({ k: 'potvory:pivo', t: o.team.id });
        F.go('utek', { beer: 1 });
      }
    },
    utek(F, dt) {
      const dx = F.hx - F.n.pos.x,
        dz = F.hz - F.n.pos.z,
        d = hyp(dx, dz);
      F.n.yaw = dampA(F.n.yaw, Math.atan2(dx, dz), 10, dt);
      if (d > 0.35 && F.sT < 9) return void F.move(F.n.yaw, Math.min(5.4, 1.5 + d * 3), dt);
      // somebody stands on the hole
      const e = F.g.ents.find(q => hyp(q.pos.x - F.hx, q.pos.z - F.hz) < 0.55 && q.air < 0.3);
      if (e && F.sT < 9 && !F.f1) {
        F.f1 = 1;
        F.wait = 1.3;
        F.g.potSend({ k: 'potvory:rekni', i: F.n.i, s: 'dovol' });
      }
      F.n.v = 0;
      if ((F.wait = (F.wait || 0) - dt) > 0) return;
      if (e) F.g.hurt(e, { id: 'krtina', dmg: 0, vx: 1.4, vz: 1.2, vy: 6, by: F.n });
      F.go('dolu', F.p);
    },
    dolu(F) {
      F.n.v = 0;
      if (F.sT > 1.1) F.g.potGone(F);
    },
    konec(F, dt) {
      F.n.v = 0;
      if (F.sT > (F.S.konecT || 1.4)) F.g.despawn(F.n);
    },
  },
};

// ---------- what a frame means for a creature ----------
export function brain(F, dt, g) {
  const n = F.n,
    S = F.S;
  F.t += dt;
  const f = S.host?.[F.s] || COMMON.host[F.s];
  if (f) f(F, dt, g);
  else F.go(S.main);
  n.x.h = r2(clamp(F.hp / F.hp0));
  if (F.is('utek', 'dolu', 'konec', 'krade', 'ven', 'leti')) return;
  // everybody left, or it simply had enough
  const near = F.nearest(38);
  if (!near) F.go('utek');
  else if (F.t > S.time && !F.biter() && F.is(S.main)) {
    const o = near.team.owner;
    F.setTarget(o);
    F.go(o.team.beer > 0.3 && F.dist(o) < 16 && !o.x.ko ? 'krade' : 'utek');
  }
}
export function tick(F, dt, g) {
  F.sync();
  F.sT += dt;
  const v = F.n.x.v;
  F.air = v && F.s === 'leti' ? Math.max(0, v[1] + v[0] * F.sT - (GR / 2) * F.sT * F.sT) : 0;
  F.S.tick?.(F, dt, g);
  if (F.S.strike && F.s !== 'konec')
    for (const e of g.ents)
      if (e.mine && !e.x.ko && !(e.down > 0.2) && e.x.kg !== F.n.i) {
        const h = F.S.strike(F, e, g);
        if (h) g.hurt(e, { id: F.S.key, dmg: 10, by: F.n, x: F.pos.x, z: F.pos.z, ...h });
      }
}

// ---------- blows ----------
// on the phone of the one who hit. o = the common hurt object
export function hitPot(g, n, o) {
  const F = n.F;
  o.done = 1;
  if (!F || F.is('ven', 'konec', 'dolu', '')) return;
  const e = o.by && o.by.team ? o.by : null,
    ox = e ? e.pos.x : (o.x ?? n.pos.x),
    oz = e ? e.pos.z : (o.z ?? n.pos.z),
    front = Math.abs(wrap(Math.atan2(ox - n.pos.x, oz - n.pos.z) - n.yaw)) < 1.15;
  let r = F.S.hit?.(F, o, g, front);
  if (!r) r = F.open() ? { w: 'pink', d: o.dmg * 1.4 } : front ? { w: 'clang', d: 0 } : { w: 'back', d: o.dmg * 0.6 };
  const tr = [];
  if (F.air > 0.35 && r.d) {
    r.d *= 2;
    tr.push('let');
    g.potSlow(0.22);
  }
  const vl = hyp(o.vx || 0, o.vz || 0) || 1,
    m = { k: 'potvory:h', i: n.i, d: r2(r.d), w: r.w, by: e ? ref(e) : 0, vx: r2((o.vx || 0) / vl), vz: r2((o.vz || 0) / vl), p: o.dmg, tr, id: o.id, ...(r.m ? { m: r.m } : {}) };
  o.res = r.w;
  g.send(m);
  gotHit(g, m, e);
}
// on every phone: how it looks; on the host: what it does
export function gotHit(g, m, e) {
  const n = g.npcBy(m.i),
    F = n && n.F;
  if (!F) return;
  e ||= bodyOf(g, m.by);
  const a = n.a,
    pw = clamp((m.p || 5) / 14, 0.4, 2);
  if (a) {
    const h = a.at(a.has('pink') && m.w === 'pink' ? 'pink' : a.head, pinkAt(a), Q);
    if (m.w === 'pink') {
      a.flash(0.85, 1, 0.75, 0.85);
      a.jelly(4 + 3 * pw);
      a.wobble(m.vz * 5 * pw, -m.vx * 5 * pw);
      F.snd('rana', { p: 1.15 - pw * 0.25, vol: 0.95 });
      g.parts.burst(h, 9, [1, 0.35, 0.6], { v: 2.2, up: 3, s: 0.05, glow: 0.6 });
    } else if (m.w === 'clang') {
      a.wobble(m.vz * 1.5, -m.vx * 1.5);
      F.snd(F.S.clang || 'cvak');
      g.parts.burst(h, 5, [1, 0.85, 0.35], { v: 2.6, up: 2, s: 0.03, glow: 2 });
    } else if (m.w !== 'nic') {
      a.flash(0.4);
      a.jelly(3 * pw);
      a.wobble(m.vz * 4 * pw, -m.vx * 4 * pw);
      F.snd('rana', { p: 0.9, vol: 0.7 });
    }
    F.au = 0.35;
  }
  if (e && e.team === g.team0) {
    g.shake(m.w === 'clang' ? 0.1 : 0.12 + 0.12 * pw, e);
    g.juice?.(m.w === 'pink' ? 'uder' : 'cink', n.pos, pw);
  }
  if (g.simHost()) applyHit(g, F, m, e);
}
const pinkAt = a => (a.pinkP ||= a.has('pink') ? new Float32Array([a.K.B[a.K.ix.pink].rest.elements[12], a.K.B[a.K.ix.pink].rest.elements[13], a.K.B[a.K.ix.pink].rest.elements[14]]) : [a.K.B[a.K.ix[a.head]].rest.elements[12], a.K.B[a.K.ix[a.head]].rest.elements[13], a.K.B[a.K.ix[a.head]].rest.elements[14]]);

function applyHit(g, F, m, e) {
  if (F.is('konec', 'dolu')) return;
  // the clumsy partner never lands the last blow, unless the human waits too long
  if (e && e.ctl === 'bot' && F.hp - m.d <= 0) {
    F.lowT ??= F.t;
    if (F.t - F.lowT < 6) m.d = Math.max(0, F.hp - 1);
    else e = other(e);
  }
  F.hp -= m.d;
  F.n.x.h = r2(clamp(F.hp / F.hp0));
  if (e && m.w !== 'nic') F.setTarget(e);
  for (const t of m.tr || [])
    if (!F.tr.includes(t)) {
      F.tr.push(t);
      F.mul = Math.min(8, F.mul * (t === 'let' ? 2 : 1.5));
    }
  if (F.hp <= 0) return finish(g, F, m, e);
  if (F.S.onHit?.(F, m, e, g)) return;
  if (F.s === 'leti' && m.d) F.fling(m.vx * 3.5, 5.2, m.vz * 3.5);
}
export function finish(g, F, m, e) {
  F.hp = 0;
  F.n.x.h = 0;
  const S = F.S,
    o = F.o,
    kg = Math.round(S.kg * (o.big ? 2.6 : 1) * (0.85 + ((F.n.i * 37) % 31) / 100) * 10) / 10,
    v = Math.round((S.v * (o.gold ? 5 : 1) * (o.big ? 2.5 : 1) * (o.suit ? 4 : 1) * (F.vk ?? 1)) / 5) * 5;
  e ||= F.target() || F.nearest();
  F.go('konec', { by: e ? ref(e) : 0, kg, v, mul: F.mul, tr: F.tr });
}

// ---------- the creature is one of g.npcs, but it moves and looks in its own way ----------
export function install(g) {
  const Pp = Npc.prototype,
    own = f => function (...a) {
      return this.type === 'potvora' ? f.apply(this, a) : f.old.apply(this, a);
    },
    patch = (name, f) => {
      f.old = Pp[name];
      Pp[name] = own(f);
    };
  patch('make', function () {
    const K = model(this.o.key, this.o),
      a = (this.a = new Puppet(K, POT[this.o.key]));
    a.pos.copy(this.pos);
    a.yaw = a.lastYaw = this.yaw;
    a.big = this.F.big;
    this.g.scene.add(a.mesh);
  });
  patch('update', function (dt) {
    this.t += dt;
    this.pos.y = this.g.W.height(this.pos.x, this.pos.z);
  });
  patch('fall', function () {});
  patch('render', function (dt, near) {
    const a = this.a,
      F = this.F,
      h = this.x.h ?? 1;
    a.pos.copy(this.pos);
    a.yaw = this.yaw;
    a.v = this.v;
    a.air = F.air;
    a.sink = 0;
    a.dmg = h < 0.28 ? 3 : h < 0.55 ? 2 : h < 0.85 ? 1 : 0;
    a.weak = F.open() ? 1 : 0;
    F.au = Math.max(0, (F.au || 0) - dt);
    const e = near && F.target();
    a.face.look = e && e.a ? e.a.headTop((F.lk ||= V3())) : null;
    a.face.dizzy = damp(a.face.dizzy, F.is('toc', 'plac') ? 1 : 0, 8, dt);
    a.salto = 0;
    a.rx = a.rz = 0;
    a.update(dt, (m, d) => F.S.pose(m, F, d, this.g));
  });
}
export { COMMON };
