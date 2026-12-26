// Creatures from the ground. Sometimes the other end of what you dig up is alive.
// This file only connects the parts: waking them up, buttons, robot partner, messages, reward. The fight is in src/potvory/.
import { V3, clamp, wrap, dampA } from '../actors.js';
import { fx, sample, every } from '../audio.js';
import { POT, def } from '../potvory/reg.js';
import { Fight, install, brain, tick, hitPot, gotHit, bodyOf, ref, other, r2, model } from '../potvory/boj.js';
import { installHands, handStep, koStep, swing, showSwing, kombo, biteOn, biteOff, holds, hurtPlayer, downed, wakeUp, countPoke, showPoke, poke, wakeAct, TEXT } from '../potvory/hraci.js';
import { ozdoby } from '../potvory/ozdoby.js';
import { Kusy, mat } from '../potvory/kusy.js';
import { Puppet } from '../potvory/kit.js';
import { zvuk } from '../potvory/zvuk.js';
import * as T from 'three';
import.meta.glob('../potvory/druhy/*.js', { eager: true });

const hyp = Math.hypot,
  has = (g, id) => (POT[id].isl || ['park']).includes(g.isl || 'park');

// ---------- offers to the others ----------
const api = {
  // wakes a creature anywhere; false when one is already up
  wake(key, x, z, o = {}) {
    if (!POT[key]) return false;
    const m = { key, x: r2(x), z: r2(z), gold: o.gold ? 1 : 0, big: o.big ? 1 : 0, suit: o.suit, by: o.by ? ref(o.by) : 0, hk: o.hk };
    if (!this.simHost()) {
      this.send({ k: 'potvory:ven', m });
      return true;
    }
    if (this.npcs.some(n => n.type === 'potvora')) return false;
    if (m.suit === undefined) m.suit = POT[key].suit && Math.random() < 1 / (POT[key].suit.one || 15) ? 1 : 0;
    const n = this.spawn('potvora', 'potvora', m.x, m.z, { key, gold: m.gold, big: m.big, suit: m.suit, hk: m.hk });
    n.x.t = m.by || undefined;
    n.F.go('ven');
    return n;
  },
  potSend(o) {
    this.send(o);
    M.msg[o.k.slice(8)](this, o);
  },
  // to the phone that thinks for the creature
  potHost(o) {
    o.by ||= ref(this.me);
    if (this.simHost()) M.msg[o.k.slice(8)](this, o);
    else this.send(o);
  },
  potGone(F) {
    const beer = F.p && F.p.beer ? 1 : 0;
    this.potSend({ k: 'potvory:pryc', key: F.S.key, beer, x: r2(F.hx), z: r2(F.hz) });
    this.despawn(F.n);
  },
  potSlow(s) {
    this.slowT = Math.max(this.slowT || 0, s);
  },
  // a beaten one as an ordinary mesh (cargo, trophy on the wall)
  potvoraMesh(key, o = {}) {
    if (!POT[key]) return null;
    const a = new Puppet(model(key, o), POT[key]),
      F = { s: 'konec', sT: 9, n: { x: { c: 0 }, o: {} }, o, biter: () => null, d: {}, big: 1, au: 0, S: POT[key] };
    for (let i = 0; i < 3; i++) a.update(0.4, m => (POT[key].pose(m, F, 0.4, this), (m.sink = 0)));
    const q = a.bake();
    q.translate(0, -q.boundingBox.min.y, 0); // stands on the floor
    const m = new T.Mesh(q, mat());
    a.dispose();
    m.layers.enable(2);
    if (o.big) m.scale.setScalar(1.6);
    return m;
  },
  isOut: e => !!e.x.ko,
  downed(e) {
    downed(this, e);
  },
  revive(e) {
    if (e.mine) wakeUp(this, e);
    else this.send({ k: 'potvory:bud', t: e.team.id, d: e.kind === 'dog' ? 1 : 0, all: 1 });
  },
  defPotvora: def,
  potReward(F) {
    reward(F, this);
  },
};

// ---------- which one lives here ----------
function choose(g, x, z) {
  const c = g.md('potvory').cnt || {},
    all = Object.values(c).reduce((a, b) => a + b, 0),
    rg = g.region(x, z),
    l = Object.values(POT).filter(p => has(g, p.key) && p.od <= all && !p.nedig),
    here = l.filter(p => p.reg.includes(rg)),
    L = here.length ? here : l,
    fresh = L.filter(p => !c[p.key]).sort((a, b) => a.od - b.od);
  if (fresh.length) return fresh[0].key;
  const o = L.filter(p => p.key !== g.potLast);
  return (o.length ? o : L)[Math.floor(Math.random() * (o.length || L.length))].key;
}
// after a find: nothing, or something that breathes
function alive(g, t) {
  if (g.npcs.some(n => n.type === 'potvora') || g.time < 60) return false;
  const D = g.md('potvory'),
    c = (g.potDig = (g.potDig || 0) + 1),
    first = !Object.keys(D.cnt || {}).length;
  if (first ? c < 2 : c < 3) return false;
  return first || c > 5 || Math.random() < 0.34;
}

const M = {
  id: 'potvory',
  order: 40,
  init(g) {
    g.defs.potvora = {};
    Object.assign(g, api);
    g.kusy = new Kusy(g);
    g.pot = null;
    install(g);
    installHands(g);
    // every creature gets its fight the moment it is born, on every phone
    const push = g.spawn;
    g.spawn = function (type, dk, x, z, o, i, quiet) {
      if (type !== 'potvora') return push.call(g, type, dk, x, z, o, i, quiet);
      const n = push.call(g, type, dk, x, z, o, i, quiet);
      n.F = new Fight(n, g);
      n.quad = false;
      return n;
    };
    // the thing in the hole is alive
    const f0 = g.found;
    g.found = function (e, u) {
      const s = u && u.spot;
      if (!s || e.team !== g.team0 || !alive(g, e.team)) return f0.call(g, e, u);
      const i = g.spots.indexOf(s);
      if (i >= 0) g.spots.splice(i, 1);
      g.send({ k: 'dug', id: s.id });
      setTimeout(() => g.newSpot(), 30000);
      g.potDig = 0;
      const key = choose(g, s.x, s.z),
        r = Math.random(),
        seen = (g.md('potvory').cnt || {})[key] || 0;
      g.potLast = key;
      // secret help: who lost two in a row gets a tired one, who wins all the time a heavy one
      const run = g.potRun || 0;
      g.wake(key, s.x, s.z, { by: e, gold: seen && r < 0.05, big: seen && (r > 0.92 || run >= 3), hk: run <= -2 ? 0.7 : 1 });
      if (run >= 3) g.potRun = 0;
      const o = e.team.owner;
      for (const q of [e, o]) if (q.mine && !q.x.ko) g.hurt(q, { id: 'vybuch', dmg: 0, vx: (q.pos.x - s.x) * 3, vz: (q.pos.z - s.z) * 3, vy: 3.5, dn: 0.9, by: null, soft: 1 });
    };
    const hb = g.hitBy;
    g.hitBy = function (n, q) {
      if (n.type !== 'potvora') return hb.call(g, n, q);
      g.hurt(n, { id: q.id, dmg: q.id === 'wapka' ? 1 : 14, x: q.x, z: q.z, vx: q.vx, vy: q.vy, vz: q.vz, by: q.by && q.by.team ? q.by : null });
    };
    // a blink of slow motion for hits in the air
    const up = g.update;
    g.update = function (dt) {
      if (g.slowT > 0) {
        g.slowT -= dt;
        dt *= 0.22;
      }
      return up.call(g, dt);
    };
    g.defHaul?.('potvora:', name => {
      const [key, v] = name.split(':'),
        S = POT[key];
      return S && { n: S.n, kg: S.kg, v: S.v, mesh: () => g.potvoraMesh(key, { gold: v === 'g', big: v === 'v' }) };
    });
  },
  leave(g) {
    g.kusy.clear();
    for (const e of g.ents) if (e.mine) biteOff(g, e);
  },
  step(g, dt) {
    const n = (g.pot = null) || g.npcs.find(q => q.type === 'potvora');
    if (n) {
      const F = n.F;
      if (g.simHost()) brain(F, dt, g);
      if (g.npcs.includes(n)) {
        tick(F, dt, g);
        g.pot = F;
        overShoulder(F, g, dt);
      }
    }
    handStep(g, dt);
    koStep(g, dt);
    g.kusy.step(dt);
    ozdoby(g, dt);
    slime(g, dt);
  },
  // ---------- the one button ----------
  act(g, e) {
    const w = wakeAct(g, e);
    if (w) return w;
    if (e.x.ko) return { i: '💫', n: '', idle: 1, pri: 9, f() {} };
    const F = g.pot;
    if (!F || !F.m || F.is('konec', 'dolu', 'ven') || e.down > 0) return null;
    const n = F.n,
      B = F.S.bite;
    if (e.x.kg) return { i: '🦷', n: '', hold: 1, pri: 8, f() {} };
    const own = F.S.act?.(F, e, g);
    if (own !== undefined) return own;
    const d = F.dist(e) - F.r,
      tired = B && B.carry && e.kind === 'owner' && F.S.open(F) && (F.n.x.k || 0) >= 5;
    // teeth and hands may be ready long before: hold the button and it closes when there is something to hold
    if (B && !tired && d < 4.5 && (e.kind === 'dog' || B.carry))
      return {
        i: B.carry ? '🤲' : '🦷',
        n: B.carry ? 'CHYTIT' : TEXT.bite,
        hold: 1,
        pri: 8,
        f: () => !e.x.kg && g.pot === F && g.time > (e.bc || 0) && B.can(F, e) && biteOn(g, e, n),
      };
    if (e.kind === 'owner' && !e.team.gun && d < 2.4) return { i: '✋', n: TEXT.hit, pri: 7, f: () => swing(g, e, n) };
    return null;
  },
  // ---------- robot partner: does his half, a bit late, and leaves the last blow to you ----------
  bot(g, e, dt) {
    const o = other(e),
      b = (e.pbot ||= { t: 0, w: 0 });
    b.t -= dt;
    if (o.x.ko && !e.x.ko && e.down <= 0) {
      b.w += dt;
      if (e.dist(o) > 1.2) g.steer(e, o.pos.x, o.pos.z, 1, dt, true, 1);
      else {
        e.in.m = 0;
        if (b.w > 1.6 && b.t < 0) {
          b.t = 0.75;
          poke(g, e, o);
        }
      }
      return true;
    }
    b.w = 0;
    const F = g.pot;
    if (!F || !F.m || F.is('konec', 'dolu', 'utek', 'krade') || F.dist(o) > 26 || F.dist(e) > 40) {
      e.pb = 0;
      return false;
    }
    if (e.down > 0 || e.x.ko || e.a.mode === 'drag' || e.team.sp || e.team.cart) {
      e.in.m = 0;
      return true;
    }
    if (F.S.bot && F.S.bot(F, e, dt, g, b)) return true;
    e.kind === 'dog' ? dogBot(F, e, dt, g, b) : ownerBot(F, e, dt, g, b);
    return true;
  },
  msg: {
    ven(g, o) {
      if (g.simHost()) g.wake(o.m.key, o.m.x, o.m.z, { ...o.m, by: bodyOf(g, o.m.by) });
    },
    h(g, o) {
      gotHit(g, o);
    },
    m(g, o) {
      const t = g.teams.find(q => q.id === o.t),
        n = g.npcBy(o.i);
      if (t && n && n.a) showSwing(t.owner, n, kombo(o.c));
    },
    au(g, o) {
      const e = bodyOf(g, [o.t, o.d]);
      if (e && e.mine) hurtPlayer(g, e, { ...o, by: bodyOf(g, o.by) });
    },
    bud(g, o) {
      const e = bodyOf(g, [o.t, o.d]),
        by = bodyOf(g, o.b);
      if (!e) return;
      if (by) showPoke(g, by, e);
      if (e.mine) o.all ? wakeUp(g, e) : countPoke(g, e);
    },
    kus(g, o) {
      const n = g.npcBy(o.i);
      if (n && n.F && g.simHost()) n.F.S.piece?.(n.F, o, bodyOf(g, o.by), g);
    },
    rekni(g, o) {
      const n = g.npcBy(o.i);
      if (n && n.F) n.F.say(o.s);
    },
    pivo(g, o) {
      const t = g.teams.find(q => q.id === o.t);
      if (!t) return;
      if (t.owner.mine) {
        t.beer = 0;
        g.save();
      }
      fx('svist', { x: t.owner.pos.x, z: t.owner.pos.z });
      g.parts.burst(t.mug.position, 8, [0.95, 0.7, 0.25], { v: 1.6, up: 2, s: 0.03 });
    },
    pryc(g, o) {
      g.potRun = Math.min(-1, (g.potRun || 0) - 1);
      g.emit('potvora_pryc', { k: o.key, beer: o.beer });
    },
  },
  on: {
    hurt(o, g) {
      if (o.done) return;
      if (o.n.type === 'potvora') hitPot(g, o.n, o);
      else if (o.n.team && !o.soft) hurtPlayer(g, o.n, o);
      else if (o.n.team) {
        // thrown back by the thing that jumped out of the hole
        o.done = 1;
        const e = o.n;
        if (g.launch.length > 3) g.launch(e, o.vx, o.vy, o.vz);
        else (e.vy = o.vy), (e.air = 0.05), g.fall(e, o.dn, o.vx, o.vz);
        e.imu = g.time + 2.4;
      }
    },
    bark(o, g) {
      if (o.e && o.e.mine && o.e.x.kg) biteOff(g, o.e);
    },
  },
  merge(a, b) {
    for (const k of ['cnt', 'max', 'zl', 'ob']) {
      const x = (a[k] ||= {});
      for (const i in (b && b[k]) || {}) x[i] = Math.max(x[i] || 0, b[k][i]);
    }
    return a;
  },
};
export default M;

// ---------- the last blow ----------
// called on every phone when a creature is beaten; the phone of the one who did it is paid
function reward(F, g) {
  const p = F.p || {},
    e = bodyOf(g, p.by),
    S = F.S,
    o = F.o;
  if (F.paid) return;
  F.paid = 1;
  g.potSlow(0.3);
  if (e && e.team === g.team0) g.potRun = Math.max(1, (g.potRun || 0) + 1);
  if (!e || !e.mine) return;
  const D = g.md('potvory'),
    k = S.key;
  (D.cnt ||= {})[k] = (D.cnt[k] || 0) + 1;
  (D.max ||= {})[k] = Math.max(D.max[k] || 0, p.kg);
  if (o.gold) (D.zl ||= {})[k] = ((D.zl || {})[k] || 0) + 1;
  if (o.suit) (D.ob ||= {})[k] = ((D.ob || {})[k] || 0) + 1;
  g.save();
  g.record?.('potvora', p.kg, e);
  g.emit('potvora', { n: F.n, k, kg: p.kg, v: p.v, gold: o.gold, big: o.big, suit: o.suit, air: (p.tr || []).includes('let'), mul: p.mul, t: e.team });
  const x = F.pos.x,
    z = F.pos.z;
  setTimeout(() => {
    const h = g.spawnHaul?.('potvora:' + k + (o.gold ? ':g' : o.big ? ':v' : ''), x, z, { kg: p.kg, v: p.v, mul: p.mul, tricks: p.tr });
    if (h) return;
    // nobody carries things to the pub yet: somebody buys it right here
    const v = Math.round(p.v * (p.mul || 1));
    g.earn(e.team, v, `${o.suit ? S.suit.n : S.n} ${String(p.kg).replace('.', ',')} kg`);
    g.sendTeam(e.team);
    g.parts.burst(V3(x, g.W.height(x, z) + 0.5, z), 16, [1, 0.8, 0.25], { v: 2, up: 4.5, s: 0.045, glow: 1.4 });
  }, 1150);
}

// ---------- robot halves ----------
function dogBot(F, e, dt, g, b) {
  const B = F.S.bite,
    o = e.team.owner;
  e.in.run = false;
  if (e.x.kg) {
    e.pb -= dt;
    // pulls away from it, and lets go when the friend stands ready
    const a = B.carry ? 0 : F.n.yaw;
    e.in.x = Math.sin(a);
    e.in.z = Math.cos(a);
    e.in.m = !B.carry && b.pul ? 1 : 0;
    if (!B.carry && b.pul && (e.x.sr || 0) > 0.72 && F.dist(o) < 4) e.pb = 0;
    if (e.pb <= 0) b.t = 1.3;
    return;
  }
  if (!B) return void around(F, e, dt, g, 3);
  if (B.carry) {
    // stands in the right distance and waits for the pass
    const flying = F.s === 'leti';
    if (B.can(F, e) && g.time > (e.bc || 0)) {
      if ((b.w2 = (b.w2 || 0) + dt) > (flying ? 0.05 : 0.5)) {
        b.w2 = 0;
        e.pb = 0.75 + Math.random() * 0.5;
        biteOn(g, e, F.n);
      }
      return;
    }
    if (flying && F.dist(e) < 6) return void g.steer(e, F.pos.x, F.pos.z, 1, dt, true, 0.3);
    return void around(F, e, dt, g, o.x.kg ? 4 : 2.2);
  }
  if (b.t < 0 && B.can(F, e) && !(F.is('utok'))) {
    if ((b.w2 = (b.w2 || 0) + dt) > 0.45) {
      b.w2 = 0;
      b.n = (b.n || 0) + 1;
      if (b.n % 5 === 3) return void (b.t = 1.1); // snaps at the air
      e.pb = 4.2;
      b.pul = b.n % 2 === 0;
      biteOn(g, e, F.n);
    }
    return;
  }
  if (b.t < 0 && F.dist(e) > F.r + 1) g.steer(e, F.pos.x, F.pos.z, 1, dt, F.dist(e) > 5, 0.6);
  else around(F, e, dt, g, 2.6);
}
function ownerBot(F, e, dt, g, b) {
  const B = F.S.bite;
  if (B && B.carry) {
    if (e.x.kg) {
      e.pb -= dt;
      e.in.m = 0;
      const d = e.team.dog;
      e.yaw = dampA(e.yaw, Math.atan2(d.pos.x - e.pos.x, d.pos.z - e.pos.z), 6, dt);
      return;
    }
    if (B.can(F, e) && g.time > (e.bc || 0)) {
      if ((b.w2 = (b.w2 || 0) + dt) > (F.s === 'leti' ? 0.05 : 0.6)) {
        b.w2 = 0;
        e.pb = 0.8 + Math.random() * 0.5;
        biteOn(g, e, F.n);
      }
      return;
    }
    if (F.s === 'leti' && F.dist(e) < 6 && (F.n.x.k || 0) < 5) return void g.steer(e, F.pos.x, F.pos.z, 1, dt, true, 0.3);
  }
  // hits only when it makes sense: the friend holds it, or it lies there
  if (F.open() || F.biter()) {
    if (F.dist(e) - F.r > 0.85) return void g.steer(e, F.pos.x, F.pos.z, 1, dt, true, 0.5);
    e.in.m = 0;
    e.yaw = dampA(e.yaw, F.ang(e) + Math.PI, 9, dt);
    if (b.t < 0) {
      b.t = 0.62;
      swing(g, e, F.n);
    }
    return;
  }
  around(F, e, dt, g, 3.2);
}
// keeps near and circles a little, so that nobody stands like a post
function around(F, e, dt, g, r) {
  const a = F.ang(e) + 0.5 * (e.kind === 'dog' ? 1 : -1),
    x = F.pos.x + Math.sin(a) * r,
    z = F.pos.z + Math.cos(a) * r,
    d = hyp(x - e.pos.x, z - e.pos.z);
  if (d > 0.7) g.steer(e, x, z, clamp(d / 2, 0.35, 1), dt, d > 6, 0.4);
  else {
    e.in.m = 0;
    e.yaw = dampA(e.yaw, F.ang(e) + Math.PI, 7, dt);
  }
}

// the creature must not hide behind your own back
function overShoulder(F, g, dt) {
  const e = g.me,
    c = g.cam,
    d = F.dist(e);
  if (c.free > 0 || d > 7 || e.x.kg || e.x.ko || F.is('konec', 'dolu')) return;
  const q = wrap(c.yaw - F.ang(e) - Math.PI);
  if (Math.abs(q) < 0.62) c.yaw += (q < 0 ? -1 : 1) * Math.min(0.62 - Math.abs(q), 1.5 * dt);
}

// ten seconds of slimy hands: the leash and the beer slip out of them
function slime(g, dt) {
  for (const e of g.ents) {
    if (!e.x.sliz) continue;
    if (every('sl' + e.team.id + e.kind, 0.25)) g.parts.add(e.pos.x + (Math.random() - 0.5) * 0.4, e.pos.y + 0.8, e.pos.z + (Math.random() - 0.5) * 0.4, 0, -0.3, 0, { c: [0.7, 0.9, 0.75], s: 0.03, g: 3, d: 0.6 });
    if (!e.mine) continue;
    if ((e.slT -= dt) <= 0) {
      delete e.x.sliz;
      continue;
    }
    const t = e.team;
    if (e.kind === 'owner' && t.on && t.tens > 0.45 && e.slT < 9.3) {
      g.setLeash(t, false);
      zvuk('cvach', { x: e.pos.x, z: e.pos.z });
    }
  }
}
