// The players in a fight: hands, teeth, falls, being out cold and being woken up.
import { V3, clamp, damp, wrap } from '../actors.js';
import { fx, sample, every } from '../audio.js';
import { zvuk } from './zvuk.js';
import { wear } from './ozdoby.js';
import { BASE } from '../game.js';
import { ref, bodyOf, other, r2 } from './boj.js';
const hyp = Math.hypot,
  A = V3(),
  B = V3();

export const TEXT = {
  hit: 'PRAŠTIT',
  bite: 'KOUSNOUT',
  wake: 'VZBUDIT',
  ko: ['Ještě dvě minutky.', 'Kdo zhasnul?', 'Já jen ležím.'],
  up: ['Kolik je?', 'O nic jsem nepřišel?', 'Nespal jsem.'],
  cart: ['Kdo nás sem dovezl?', 'Neptej se.'],
};

// ---------- hooks into the bodies ----------
export function installHands(g) {
  // a body moved by something else (jaws, a stork): e.ov(e, dt, g) returns true = done
  for (const k of ['moveDog', 'moveOwner']) {
    const f = g[k];
    g[k] = function (e, dt) {
      if (e.ov && e.ov(e, dt, g)) return;
      return f.call(g, e, dt);
    };
  }
  const jp = g.jump;
  g.jump = function (e) {
    if (e && e.x.kg) return void (e.jerk = 1);
    if (e && e.x.ko) return;
    return jp.call(g, e);
  };
  const ps = g.pose;
  g.pose = function (e, dt) {
    const a = e.a;
    if (!a.potv) {
      a.potv = 1;
      const u = a.update;
      a.update = function (d) {
        before(g, e, a, d);
        u.call(a, d);
        learn(e, a);
      };
    }
    return ps.call(g, e, dt);
  };
}
// right before the skeleton is computed: the swinging arm, hanging on teeth, lying cold
function before(g, e, a, dt) {
  if (e.swT > 0) {
    e.swT -= dt;
    const k = Math.sin(clamp(1 - e.swT / 0.34) * Math.PI);
    if (e.kind === 'owner' && !a.do && e.swP) {
      a.leashT = A.copy(e.swP);
      a.hold = 1;
      a.tension = 1.2 * k;
      a.leanT.set(Math.sin(e.yaw) * 0.5 * k, 0, Math.cos(e.yaw) * 0.5 * k);
      a.lean.copy(a.leanT);
    }
  }
  if (e.x.kg && e.ov) {
    a.slope = e.hs || 0;
    a.slopeN = 1;
    a.face.jaw = 0.25;
    a.face.brow = 1;
    a.face.bulge = 0.7;
  }
  if (e.x.ko && !a.do) {
    // without the pose from telo: flat on the belly, or on the back with the paws up
    if (a.kind === 'biped') {
      a.fallT = 99;
      if (a.mode !== 'fall') a.setMode('fall');
      if (!e.koF) a.modeT = 0;
    } else {
      a.tumD = 1;
      a.tumN = 1;
      a.tumble = 0.5 + dt;
    }
    a.face.dizzy = 1;
    a.face.jaw = 0.5;
    a.face.tongue = 0.9;
    e.koF = 1;
  } else if (e.koF) {
    e.koF = 0;
    if (a.kind === 'biped') a.fallT = a.modeT + 0.6;
    else a.tumble = 0.12;
  }
}
// where the mouth of this very body is, so that any dog hangs exactly by his teeth
function learn(e, a) {
  if (!e.x.kg) return;
  const m = a.mouth(B),
    s = Math.sin(e.yaw),
    c = Math.cos(e.yaw),
    dx = m.x - e.pos.x,
    dz = m.z - e.pos.z;
  e.mf = damp(e.mf ?? 0.5, clamp(dx * s + dz * c, 0.1, 1.4), 14, 0.03);
  e.mu = damp(e.mu ?? 0.6, clamp(m.y - e.pos.y - e.air, 0.05, 1.3), 14, 0.03);
}

// ---------- hands ----------
const COMBO = [
  { n: 'facka', dmg: 5, r: 1.15 },
  { n: 'facka', dmg: 5, r: 1.15 },
  { n: 'kopanec', dmg: 10, r: 1.3 },
];
export function swing(g, e, n) {
  if (g.time < (e.swN || 0) || e.down > 0 || e.x.ko || !n) return;
  e.swK = g.time - (e.swL || -9) < 1.1 ? ((e.swK || 0) + 1) % 3 : 0;
  e.swL = g.time;
  e.swN = g.time + 0.36;
  const c = COMBO[e.swK];
  e.sw = { n, c, t: 0.13 };
  showSwing(e, n, c);
  fx('svist', { x: e.pos.x, z: e.pos.z, vol: 0.5 });
  g.send({ k: 'potvory:m', t: e.team.id, i: n.i, c: e.swK });
}
export function showSwing(e, n, c = COMBO[0]) {
  e.yaw = Math.atan2(n.pos.x - e.pos.x, n.pos.z - e.pos.z);
  e.swT = 0.34;
  e.swP = (e.swP || V3()).copy(n.pos).add(A.set(0, Math.min(1.3, (n.F ? n.F.S.h * n.F.big * 0.8 + n.F.air : 1.2)), 0));
  if (e.a.do) e.a.do(c.n === 'kopanec' ? 'kop' : 'hod', c.n === 'kopanec' ? 0.6 : 0.42);
}
export const kombo = i => COMBO[i] || COMBO[0];
export function handStep(g, dt) {
  for (const e of g.ents) {
    // something alive in the arms: released button = thrown away
    if (e.mine && e.x.kg && !e.ov) {
      const n = g.npcBy(e.x.kg),
        F = n && n.F;
      if (!F || F.is('konec', 'dolu', 'vyklouz') || e.x.ko || e.down > 0.2 || !holds(g, e)) biteOff(g, e);
    }
    const s = e.sw;
    if (!s || !e.mine) continue;
    if ((s.t -= dt) > 0) continue;
    e.sw = null;
    if (e.down > 0) continue;
    const n = s.n,
      F = n.F,
      d = F ? hyp(n.pos.x - e.pos.x, n.pos.z - e.pos.z) - F.r : 9,
      ux = Math.sin(e.yaw),
      uz = Math.cos(e.yaw),
      hit = { id: s.c.n, dmg: s.c.dmg, x: e.pos.x, z: e.pos.z, vx: ux * 5, vz: uz * 5, by: e };
    if (F && d < s.c.r && F.air < 2.1) {
      g.hurt(n, hit);
      if (hit.res === 'clang') e.vx -= ux * 2.2, (e.vz -= uz * 2.2);
      continue;
    }
    // missed: whoever stands there gets it
    const v = g.ents.find(q => q !== e && q.dist(e) < 1.35 && !(q.down > 0) && Math.abs(wrap(Math.atan2(q.pos.x - e.pos.x, q.pos.z - e.pos.z) - e.yaw)) < 0.9);
    if (v) g.hurt(v, { ...hit, vx: ux * 4, vz: uz * 4 });
  }
}

// ---------- teeth ----------
export const holds = (g, e) => (e.ctl === 'bot' ? e.pb > 0 : e.ctl === 'me' ? g.ui.in.act : false);
export function biteOn(g, e, n) {
  if (e.x.kg || e.x.ko || e.down > 0) return;
  e.x.kg = n.i;
  e.x.sr = 0;
  e.a.actn = null;
  e.run = 0;
  e.a.spin = 0;
  e.kt0 = g.time;
  e.mf = e.mu = undefined;
  const c = n.F.S.bite.carry;
  e.ov = c ? null : hang;
  n.F.S.bite.on?.(n.F, e, g);
  fx('kousnuti', { x: e.pos.x, z: e.pos.z, vol: 1 });
}
export function biteOff(g, e, o = {}) {
  if (!e.x.kg) return;
  const n = g.npcBy(e.x.kg);
  o.sr = e.x.sr || 0;
  delete e.x.kg;
  delete e.x.sr;
  e.ov = null;
  e.hs = 0;
  e.bc = g.time + 0.5;
  if (n && n.F && !n.F.S.bite?.carry) {
    e.vy = o.vy ?? 1.5;
    e.vx = o.vx || 0;
    e.vz = o.vz || 0;
  }
  if (n && n.F) n.F.S.bite?.off?.(n.F, e, g, o);
}
function hang(e, dt, g) {
  const n = g.npcBy(e.x.kg),
    F = n && n.F;
  if (!F || !n.a || F.is('konec', 'dolu', 'leti') || e.x.ko) {
    biteOff(g, e);
    return false;
  }
  if (!holds(g, e)) {
    biteOff(g, e);
    return false;
  }
  if (e.jerk) {
    e.jerk = 0;
    F.S.bite.jerk?.(F, e, g);
  }
  F.S.bite.pull?.(F, e, dt, g);
  if (!e.x.kg) return false;
  e.v = 0;
  e.vx = e.vz = 0;
  e.vy = 0;
  e.down = 0;
  place(g, e, dt);
  return true;
}
// puts the dog behind his own teeth; the same on every phone
export function place(g, e, dt) {
  const n = g.npcBy(e.x.kg),
    F = n && n.F;
  if (!F || !n.a || !F.S.bite || F.S.bite.carry) return;
  const p = F.S.bite.at(F, A),
    o = F.S.bite.out ? F.S.bite.out(F, e) : { a: Math.atan2(p.x - n.pos.x, p.z - n.pos.z) },
    mf = e.mf ?? 0.5,
    mu = e.mu ?? 0.6;
  e.yaw = o.a + Math.PI;
  e.pos.x = p.x + Math.sin(o.a) * mf;
  e.pos.z = p.z + Math.cos(o.a) * mf;
  e.pos.y = g.W.height(e.pos.x, e.pos.z);
  e.air = Math.max(0, p.y - mu - e.pos.y + (o.up || 0));
  e.hs = damp(e.hs || 0, o.sl || 0, 12, dt || 0.03);
}

// ---------- blows that players get ----------
export function hurtPlayer(g, e, o) {
  o.done = 1;
  const by = o.by;
  if (!e.mine) {
    g.send({ k: 'potvory:au', t: e.team.id, d: e.kind === 'dog' ? 1 : 0, vx: r2(o.vx || 0), vz: r2(o.vz || 0), vy: r2(o.vy || 0), dmg: o.dmg, id: o.id, by: by && by.team ? ref(by) : 0 });
    return;
  }
  if (e.x.ko) {
    e.vx += (o.vx || 0) * 0.6;
    e.vz += (o.vz || 0) * 0.6;
    return;
  }
  if (e.down > 0.2 || g.time < (e.imu || 0) || (e.team.cart && e.kind === 'owner')) return;
  const friend = by && by.team === e.team;
  if (friend && g.time < (e.prT || 0)) return;
  if (friend) e.prT = g.time + 10;
  biteOff(g, e);
  const d = o.dn || 1.1;
  if (g.launch.length > 3) g.launch(e, o.vx || 0, o.vy || 3, o.vz || 0);
  else {
    e.vy = o.vy || 2.6;
    e.air = Math.max(e.air, 0.05);
    g.fall(e, d, o.vx || 0, o.vz || 0);
  }
  zvuk('facka', { x: e.pos.x, z: e.pos.z, vol: 0.9 });
  e.imu = g.time + d + 1.1;
  if (!g.pot || !o.dmg) return;
  // three in one fight is enough for anybody
  e.hc = g.time - (e.hcT || -99) < 25 ? (e.hc || 0) + 1 : 1;
  e.hcT = g.time;
  if (e.hc >= 3) downed(g, e);
}

// ---------- out cold ----------
export const PRESS = 6; // so many licks or gulps
export function downed(g, e) {
  if (!e.mine || e.x.ko) return;
  biteOff(g, e);
  e.x.ko = 1;
  e.kt = 30;
  e.kn = 0;
  // one more press for every repeat, forgotten after a minute
  e.kr = PRESS;
  e.koL = g.time;
  e.hc = 0;
  e.run = 0;
  e.a.spin = 0;
  e.down = Math.max(e.down, 0.6);
  zvuk('hvezdy', { x: e.pos.x, z: e.pos.z, vol: 0.8 });
  g.juice?.('ko', e.pos, 1);
  g.emit('ko', { e });
  g.save();
}
export function wakeUp(g, e, o = {}) {
  if (!e.mine || !e.x.ko) return;
  delete e.x.ko;
  e.down = 0.35;
  e.imu = g.time + 2.6;
  e.vy = o.vy ?? 3;
  if (e.kind === 'dog') {
    e.a.do('bark', 0.6);
    fx('kvik', { x: e.pos.x, z: e.pos.z });
  }
  if (o.say !== 0) setTimeout(() => g.bubble(e, TEXT.up[(e.upN = (e.upN || 0) + 1) % 3], { pitch: e.kind === 'dog' ? 0.7 : 1 }), 700);
  g.emit('vzhuru', { e });
}
// one press of the friend
export function poke(g, by, e) {
  if (g.time < (by.pkT || 0)) return;
  by.pkT = g.time + 0.2;
  showPoke(g, by, e);
  g.send({ k: 'potvory:bud', t: e.team.id, d: e.kind === 'dog' ? 1 : 0, b: ref(by) });
  if (e.mine) countPoke(g, e);
}
export function countPoke(g, e) {
  if (!e.x.ko) return;
  e.kn = (e.kn || 0) + 1;
  if (e.kn >= (e.kr || 3)) wakeUp(g, e);
}
export function showPoke(g, by, e) {
  by.yaw = Math.atan2(e.pos.x - by.pos.x, e.pos.z - by.pos.z);
  e.pkn = g.time - (e.pkL || -9) < 5 ? (e.pkn || 0) + 1 : 1;
  e.pkL = g.time;
  const h = e.a.headTop ? e.a.headTop(V3()) : A.copy(e.pos).add(B.set(0, 0.4, 0)).clone();
  h.y -= 0.12;
  g.pop?.(Math.min(PRESS, e.pkn) + ' / ' + PRESS, V3(h.x, h.y + 0.9, h.z), '#ffd23e');
  e.a.jelly?.(1.5);
  if (by.kind === 'owner') {
    // beer straight into the dog's face
    by.a.clinkT = 0.4;
    by.a.do?.('hod', 0.3);
    zvuk('dup', { x: e.pos.x, z: e.pos.z, vol: 0.4 });
    sample('lok', { x: e.pos.x, z: e.pos.z, vol: 0.5 });
    const p = by.a.hand ? by.a.hand('R', V3()) : V3(by.pos.x, by.pos.y + 1.1, by.pos.z);
    for (let i = 0; i < 9; i++) {
      const k = i / 9;
      g.parts.add(p.x + (h.x - p.x) * k, p.y + (h.y - p.y) * k + Math.sin(k * 3.14) * 0.15, p.z + (h.z - p.z) * k, (h.x - p.x) * 0.8, -0.8, (h.z - p.z) * 0.8, { c: [1, 0.72, 0.16], s: 0.07, d: 0.45 });
    }
    g.parts.burst(h, 12, [1, 0.95, 0.8], { v: 1.6, up: 2.4, s: 0.045 });
  } else {
    // a tongue across the whole face
    by.a.do?.('eat', 0.22);
    sample('mlask', { x: e.pos.x, z: e.pos.z, vol: 0.9 });
    g.parts.burst(h, 10, [0.65, 0.85, 1], { v: 1.8, up: 2.2, s: 0.04 });
    if (by.mine) {
      by.vx += (e.pos.x - by.pos.x) * 1.2;
      by.vz += (e.pos.z - by.pos.z) * 1.2;
    }
  }
}
export function koStep(g, dt) {
  for (const e of g.ents) {
    if (e.x.kg && !e.mine) place(g, e, dt);
    if (!e.x.ko) continue;
    if (every('kohv' + e.team.id + e.kind, 0.5)) {
      const a = g.time * 4;
      for (let i = 0; i < 3; i++) g.parts.add(e.pos.x + Math.sin(a + i * 2.1) * 0.35, e.pos.y + e.air + 0.65, e.pos.z + Math.cos(a + i * 2.1) * 0.35, 0, 0.35, 0, { c: [1, 0.85, 0.2], glow: 1.4, s: 0.04, g: 0, d: 0.6 });
    }
    if (!e.mine) continue;
    e.down = Math.max(e.down, 0.5);
    if (e.ov) continue;
    // whoever is out still rolls about
    e.vx += e.in.x * e.in.m * 7 * dt;
    e.vz += e.in.z * e.in.m * 7 * dt;
    if ((e.kt -= dt) <= 0) wakeUp(g, e);
    else if (e.air < 0.3) {
      // a thrown friend lands on him
      const o = other(e);
      if (o.thr && o.air < 0.7 && o.dist(e) < 1) wakeUp(g, e);
    }
  }
  // nobody left standing: both wake up in front of the pub
  const t = g.team0;
  if (t.owner.x.ko && t.dog.x.ko && !t.owner.ov && !t.dog.ov) {
    g.bothT = (g.bothT || 0) + dt;
    if (g.bothT > 2.4) {
      g.bothT = 0;
      cartRide(g, t);
    }
  } else g.bothT = 0;
}
function cartRide(g, t) {
  // in front of the stall, where it all began
  const q = { x: BASE.x + Math.sin(BASE.yaw) * 6, z: BASE.z + Math.cos(BASE.yaw) * 6 },
    c = (g.carts || []).filter(k => !k.by).sort((a, b) => hyp(a.x - q.x, a.z - q.z) - hyp(b.x - q.x, b.z - q.z))[0];
  for (const e of [t.owner, t.dog]) {
    if (!e.mine) continue;
    delete e.x.ko;
    wear(e, 'kuzel', 150);
    e.pos.set(q.x + (e.kind === 'dog' ? 1.2 : 0), 0, q.z + (e.kind === 'dog' ? 0.6 : 0));
    g.W.collide(e.pos, 0.4);
    e.vx = e.vz = e.v = e.air = e.vy = 0;
    e.down = 0.4;
    e.imu = g.time + 4;
  }
  t.leash.init = false;
  g.snap = 1;
  if (0 && c) {
    c.x = q.x;
    c.z = q.z;
    g.cartOn(t, c);
  }
  if (t.owner.mine) setTimeout(() => g.bubble(t.owner, TEXT.cart[0], { force: 1 }), 1500);
}
export function wakeAct(g, e) {
  if (e.x.ko || e.down > 0) return null;
  let b = null,
    d = 2.1;
  for (const q of g.ents) if (q !== e && q.x.ko && q.a && q.dist(e) < d) ((d = q.dist(e)), (b = q));
  return b && { i: e.kind === 'owner' ? '🍺' : '👅', n: e.kind === 'owner' ? 'LEJ!' : 'LÍZEJ!', pri: 12, f: () => poke(g, e, b) };
}
