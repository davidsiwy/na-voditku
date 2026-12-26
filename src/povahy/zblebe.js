// Žblebe, the drunkard. He talks to everybody in žblebština, drinks what stands around, and the more he has the wilder his body gets.
// Everything that moves a body runs only on the phone that computes it (e.mine). Numbers: e.drunk 0..1 = 0..5 promile.
import * as T from 'three';
import { toGeo, lin } from '../lp.js';
import { ITEMS, item } from '../bits.js';
import { fx, sample, every } from '../audio.js';
import { zbl } from './zbl.js';
import { SLOVA, DLOUHE, MOUDRA, PANICEK, ZBLEBE } from './slova.js';
import { NOCI, oknoMode, zlatoStep } from './okno.js';
import { frogOn, croak } from './zviratka.js';

const hyp = Math.hypot, V3 = (x, y, z) => new T.Vector3(x, y, z);
const TXT = {
  prazdno: ['To jsem už vypil?', 'Kdo dopil, ten platí.', 'Asi se to vypařilo.'],
  nalej: ['Na. Ale jenom misku.', 'Ty máš taky suchej den?'],
  dost: ['Tomu už netočím.'],
  dostal: ['Už jsi měl.'],
  cop0: ['Dobrý den, občane.'],
  prsi: ['Hlásili déšť?', 'To je teplej déšť.'],
};
export const isZ = e => !!e && e.kind === 'dog' && e.def && e.def.id === 'david';
export const S = { nap: [], lok: 0 };
export const prom = e => Math.min(5, (e.drunk || 0) * 5);
// 0 sober, 1 merry, 2 hiccups, 3 pinball, 4 burps, 5 enlightened
export const stage = e => { const p = prom(e); return p < .3 ? 0 : p < 1.5 ? 1 : p < 2.5 ? 2 : p < 3.5 ? 3 : p < 4.6 ? 4 : 5; };

// the meter of the police goes by halves, so that every number has its recording
const vykon = p => `${String(Math.max(.5, Math.round(p * 2) / 2)).replace('.', ',')} promile. To už je výkon.`;
const D = (a, b) => hyp(a.pos.x - b.pos.x, a.pos.z - b.pos.z);
const rot = (k, a) => a[(S[k] = ((S[k] ?? -1) + 1) % a.length)];
// a joke once, the second time only a look
function reply(g, n, id, lines, o = {}) {
  const m = (n.zbm ||= {});
  if (!lines || !lines.length || g.time - (m[id] ?? -999) < 600) return;
  m[id] = g.time;
  setTimeout(() => n.a && n.say(rot('r_' + id, lines), { force: 1, ...o }), 650);
}

// ---------- drinking ----------
ITEMS.lahev = () => toGeo(q => {
  const c = lin(0x5a3412);
  q.loft([[0, .036], [.13, .036], [.17, .015], [.225, .014]].map(([y, r]) => ({ p: [0, y, 0], r: [r, r] })), { n: 8, col: c, cap0: true, cap1: true, m: [1.3, .15, 0], wob: 0 });
  q.loft([[.04, .0375], [.105, .0375]].map(([y, r]) => ({ p: [0, y, 0], r: [r, r] })), { n: 8, col: lin(0xe9dfc4), wob: 0 });
}, 41);
function bottles(g) {
  if (S.W === g.W.info) return;
  S.W = g.W.info;
  for (const b of S.nap) b.m.removeFromParent();
  S.nap = [];
  const seats = g.W.info.seats || [];
  // somebody left a beer at every seventh bench, the same ones on every phone
  for (let i = 3; i < seats.length && S.nap.length < 16; i += Math.max(1, Math.floor(seats.length / 16))) {
    const s = seats[i], x = s[0] + .55, z = -s[1] + .45, m = item('lahev', g.scene);
    m.position.set(x, g.W.height(x, z), z);
    m.scale.setScalar(1.5);
    S.nap.push({ i: S.nap.length, x, z, pos: m.position, m, t: 0 });
  }
}
const bottleAt = (e, r) => S.nap.filter(b => b.t <= 0).map(b => [hyp(b.x - e.pos.x, b.z - e.pos.z), b]).filter(q => q[0] < r).sort((a, b) => a[0] - b[0]).map(q => q[1])[0];
const guestAt = (g, e, r) => g.npcs.filter(n => n.type === 'sit' && n.mug && !(n.vyp > 0) && D(n, e) < r).sort((a, b) => D(a, e) - D(b, e))[0];
export const empty = n => { n.vyp = 120; n.mug && n.mug.level(0); reply(S.g, n, 'vyp', TXT.prazdno); };

function drink(g, e, k) {
  e.a.do('eat', 1);
  [0, .25, .5].forEach(at => sample('lok', { at, x: e.pos.x, z: e.pos.z }));
  e.pee = Math.min(1, e.pee + .2);
  e.koc = 0;
  if (e.drunk >= .92) return void okno(g, e);
  e.drunk = Math.min(1, e.drunk + k);
}
function drinkBottle(g, e, b) {
  b.t = 150;
  drink(g, e, .14);
  g.send({ k: 'povahy:lahev', i: b.i });
}
function drinkGuest(g, e, n) {
  empty(n);
  drink(g, e, .14);
  g.send({ k: 'povahy:vypil', i: n.i });
}
// nobody announces it: the owner finds out when he clinks an empty glass
export const drain = t => { t.beer = Math.max(0, t.beer - .4); };
function drinkOwner(g, e) {
  drain(e.team);
  drink(g, e, .1);
  g.send({ k: 'povahy:panovo' });
}

// ---------- BARK = žblebština ----------
function pick(g, e) {
  let best = null, bs = 1;
  for (const n of g.npcs) {
    if (!n.a || n.down > 0 || (n.x && n.x.na)) continue;
    for (const w of SLOVA) {
      if (w.to !== n.type) continue;
      const s = D(n, e) / (w.r * (e.x.hlava === 'kuzel' ? 2 : 1)); // a cone on the head is a megaphone
      if (s < bs) [best, bs] = [[w, n], s];
    }
  }
  return best;
}
export function speak(g, e) {
  const st = stage(e);
  if (st === 4) return burp(g, e);
  if (st === 5) {
    const m = rot('moudro', MOUDRA);
    wise(g, e, m);
    g.send({ k: 'povahy:moudro', m });
    const n = g.npcs.filter(q => q.type === 'walker' && q.a && !(q.down > 0) && D(q, e) < 9).sort((a, b) => D(a, e) - D(b, e))[0];
    if (n) {
      // the dog talks like a philosopher, so the one on the other end of the leash must be the dog
      n.stop = 4;
      reply(g, n, 'pan', PANICEK);
    }
    return;
  }
  const q = pick(g, e), w = q ? q[0] : { id: 'zblebe', cz: '', z: 'Žblebe.', long: 1 };
  say(g, e, w);
  if (every('zbw', .8)) {
    use(g, e, w, q && q[1], true);
    g.send({ k: 'povahy:slovo', w: SLOVA.indexOf(w), i: q ? q[1].i : 0 });
  }
  const M = g.md('povahy');
  if (!(M.slova ||= []).includes(w.id)) {
    M.slova.push(w.id);
    g.save();
  }
  g.emit('slovo', { e, w: w.id });
}
export function wise(g, e, m) {
  if (hyp(e.pos.x - g.cam.p.x, e.pos.z - g.cam.p.z) > 24) return;
  g.ui.bubble(e, m, {});
  S.voice(e, m, { v: 'moudry', force: 1 });
}
export function say(g, e, w) {
  const z = w.long ? rot('zb', ZBLEBE) : w.z || zbl(w.cz), sub = w.long ? rot('dl', DLOUHE) : w.cz.replace(/[.!]$/, '');
  if (hyp(e.pos.x - g.cam.p.x, e.pos.z - g.cam.p.z) > 24) return;
  g.ui.bubble(e, `${z} (${sub})`, { dur: S.voice(e, z, { force: 1, now: 1 }) });
}
export function use(g, e, w, n, mine) {
  if (!n) return;
  if (g.simHost()) w.host && w.host(g, e, n);
  w.all && w.all(g, e, n);
  if (n.type === 'cop') return reply(g, n, prom(e) < .3 ? 'cop0' : 'cop1', prom(e) < .3 ? TXT.cop0 : [vykon(prom(e))]);
  if (w.pivo) {
    if (stage(e) >= 3) return reply(g, n, 'dost', TXT.dost);
    if (g.time - (n.nalil ?? -999) < 90) return reply(g, n, 'dostal', TXT.dostal);
    n.nalil = g.time;
    reply(g, n, 'nalej', TXT.nalej);
    if (mine) {
      const a = Math.atan2(n.pos.x - e.pos.x, n.pos.z - e.pos.z);
      setTimeout(() => g.addFood('miska', e.pos.x + Math.sin(a) * .9, e.pos.z + Math.cos(a) * .9, 1), 700);
    }
    return;
  }
  reply(g, n, w.id, w.rep, w.lang ? { lang: w.lang } : {});
}

// ---------- burp cannon ----------
export function burpFx(g, e) {
  const s = Math.sin(e.yaw), c = Math.cos(e.yaw), p = e.a.mouth(V3());
  fx('krk', { x: p.x, z: p.z, vol: 1 });
  fx('krk', { x: p.x, z: p.z, vol: 1, at: .1 });
  for (let i = 0; i < 16; i++) {
    const a = (Math.random() - .5) * 1.1, v = 5 + Math.random() * 6;
    g.parts.add(p.x, p.y, p.z, Math.sin(e.yaw + a) * v, .4 + Math.random(), Math.cos(e.yaw + a) * v, { c: [.72, .86, .36], s: .05, grow: .14, g: -.2, drag: 3, d: .6 });
  }
  if (hyp(p.x - g.cam.p.x, p.z - g.cam.p.z) < 24) g.ui.bubble(e, 'ŽBLÉÉÉ', { q: 1 });
  // friends stand in the wind as well
  for (const o of g.ents) if (o !== e && o.mine && o.down <= 0 && inCone(e, o)) g.fall(o, 1.6, s * 7, c * 7);
}
const inCone = (e, o) => {
  const d = D(o, e);
  return d < 5.5 && (d < .5 || Math.cos(Math.atan2(o.pos.x - e.pos.x, o.pos.z - e.pos.z) - e.yaw) > .72);
};
function burp(g, e) {
  if (!every('krk' + e.team.id, 1.5)) return;
  burpFx(g, e);
  g.send({ k: 'povahy:krk' });
  const s = Math.sin(e.yaw), c = Math.cos(e.yaw);
  for (const n of g.npcs) if (n.a && n.type !== 'vendor' && !n.latch && inCone(e, n)) g.knock(n, s * 8, c * 8, e);
  // recoil: the leash decides who else goes for a ride
  e.vx -= s * 9;
  e.vz -= c * 9;
  e.v = 0;
  if (e.air <= 0) e.vy = 2.8;
  g.shake(.35, e);
  g.emit('krk', { e });
}

// ---------- body ----------
function hiccup(g, e, dt) {
  if (e.down > 0 || e.team.sp || e.thr || g.tug || g.duel || g.mode || e.team.cart) return;
  e.sk = (e.sk ?? 4.6) - dt; // always the same rhythm, so it can be learned
  if (e.sk < .45) {
    e.a.face.bulge = 1;
    e.a.face.jaw = 0;
    if (!e.skN) {
      e.skN = 1;
      fx('svist', { x: e.pos.x, z: e.pos.z, vol: .5 });
    }
    if (e.air > .03) e.skD = 1; // he jumped = he holds his breath
  }
  if (e.sk > 0) return;
  e.sk = 4.6;
  e.skN = 0;
  if (e.skD) {
    e.skD = 0;
    e.skK = Math.min(2.6, (e.skK || 1) + .7);
    return;
  }
  const k = e.skK || 1, s = Math.sin(e.yaw), c = Math.cos(e.yaw);
  e.skK = 1;
  e.vx += s * 6 * k;
  e.vz += c * 6 * k;
  e.v += 4 * k;
  e.vy = Math.max(e.vy, 2.6 * Math.sqrt(k));
  fx('boing', { x: e.pos.x, z: e.pos.z, vol: .6 });
  const z = k > 1 ? 'ŽBLIK!' : 'Žblik.';
  g.ui.bubble(e, z, { q: 1 });
  S.voice(e, z, { now: 1 });
  g.shake(.12 * k, e);
  g.emit('skyt', { e, k });
}
function sprinkler(g, e, dt) {
  if (e.run !== 2 || e.pee < .05 || e.air > 1) return;
  e.pee = Math.max(0, e.pee - dt * .1);
  const r = e.a.rear(V3()), a = g.time * 9, x = Math.cos(e.yaw), z = -Math.sin(e.yaw);
  const s = Math.sin(a) * 3.2;
  g.parts.add(r.x, r.y, r.z, x * s, 1.4, z * s, { c: [1, .86, .18], s: .02, g: 8, d: .8, glow: .3 });
  if (every('zbkr', .3)) {
    for (const n of g.npcs) if (n.a && !n.quad && D(n, e) < 1.9) reply(g, n, 'prsi', TXT.prsi);
    // a tree within reach is taken while running
    const c = g.W.near(e.pos.x, e.pos.z, 2, []).find(q => q.h > .8 && q.r > .1);
    if (c && c !== S.tree) {
      S.tree = c;
      g.mark(e, c.x, c.z);
    }
  }
}
function body(g, e, dt) {
  const st = stage(e);
  if (e.drunk > 0) e.drunk = Math.min(1, e.drunk + dt * .0042); // a professional sobers up three times slower
  if (st !== e.zst) {
    if (st > (e.zst ?? 0)) {
      g.pop(prom(e).toFixed(1).replace('.', ',') + ' ‰', e.a.headTop(V3()), '#ffd23e');
      g.emit('promile', { e, p: prom(e), st });
    }
    e.zst = st;
    e.x.stoj = st === 5 ? 1 : 0;
  }
  if (st === 1 && e.v > 1.2 && e.air <= 0 && e.down <= 0 && every('hop' + e.team.id, .55)) e.vy = 1.7;
  if (st >= 2 && st < 5) hiccup(g, e, dt);
  if (st === 3 || st === 4) sprinkler(g, e, dt);
  // the frog on his head knows how to jump
  const fr = frogOn(g, e);
  if (fr && e.vy > 3 && !e.fj) {
    e.fj = 1;
    e.vy *= 1.55;
    croak(e);
  } else if (e.air <= 0 && e.vy <= 0) e.fj = 0;
}
function hangover(g, e, dt) {
  if (!(e.koc > 0)) return;
  e.koc -= dt;
  if (e.koc > 24) e.slow = .5;
  if (e.koc <= 0) e.koc = 0;
}
// every sound hurts
export function loud(g, p) {
  for (const e of g.ents)
    if (e.koc > 0 && e.mine && hyp(p.x - e.pos.x, p.z - e.pos.z) < 14) {
      g.shake(.55, e);
      g.stars(e);
      if (e === g.me) g.fxv.trip = 1;
    }
}

// ---------- OKNO ----------
export function okno(g, e) {
  const t = e.team;
  if (g.duel || g.tug || g.dlg || t.cart || t.sp || g.mode) return;
  const M = g.md('povahy'), i = M.okno || 0;
  M.okno = i + 1;
  g.save();
  g.send({ k: 'povahy:okno', i });
  startOkno(g, i);
}
export function startOkno(g, i) {
  const t = g.team0;
  S.lastOkno = g.time;
  g.openMode(oknoMode(g, t, i, N => {
    for (const e of [t.dog, t.owner]) {
      e.drunk = 0;
      e.koc = 40;
      e.dk = 75;
    }
    g.emit('okno', { t, id: N.id });
  }));
}
// partners of other pairs: their people follow them too
export const oknoHost = (g, i, t) => { const N = NOCI[i % NOCI.length]; t && setTimeout(() => N.host && N.host(g, t), 6000); };

// ---------- robot: a drunkard with four legs ----------
export function bot(g, e, dt) {
  const b = e.b, t = e.team, o = t.owner;
  if (e.down > 0 || t.sp || e.thr || t.cart || g.duel || g.tug || g.mode || e.peeing || e.carry || b.pt || b.zoom > 0 || (e.call > 0 && !t.on)) return false;
  const full = e.drunk >= .92 && g.time - (S.lastOkno ?? -999) < 420;
  b.z = (b.z ?? 6) - dt;
  if (b.zc) {
    b.zcT -= dt;
    const c = b.zc, p = c.pos, r = c.k === 'pee' ? .95 : .9;
    if (b.zcT < 0 || (c.k === 'pan' && t.beer < .2)) b.zc = null;
    else if (g.steer(e, p.x, p.z, 1, dt, false, r)) {
      b.zc = null;
      if (c.k === 'lahev') drinkBottle(g, e, c.b);
      if (c.k === 'host') drinkGuest(g, e, c.n);
      if (c.k === 'pan') drinkOwner(g, e);
      if (c.k === 'slovo') { e.yaw = Math.atan2(p.x - e.pos.x, p.z - e.pos.z); g.bark(e); }
      if (c.k === 'pee') {
        // aims at the trousers, then runs for it
        g.peeStart(e);
        e.peeA = 1.3;
        b.zoomIn = 1.6;
      }
    }
    return true;
  }
  if (b.zoomIn > 0 && (b.zoomIn -= dt) <= 0) {
    b.zoom = 1.8;
    b.hare = null;
    b.za = e.yaw + 2.4;
    return false;
  }
  if (b.z > 0) return false;
  b.z = 3;
  const R = t.on ? 9 : 18, go = (k, pos, x) => { b.zc = { k, pos, ...x }; b.zcT = 8; };
  if (!full) {
    const l = bottleAt(e, R), n = guestAt(g, e, R);
    if (l) return go('lahev', l.pos, { b: l }), true;
    if (n) return go('host', n.pos, { n }), true;
    if (t.beer > .45 && g.time - (b.pan ?? 0) > 80 && e.dist(o) < 6 && g.time > 60) {
      b.pan = g.time;
      return go('pan', o.pos), true;
    }
  }
  if (e.pee > .3 && g.time - (b.cur ?? 20) > 50) {
    const w = g.npcs.find(n => n.type === 'walker' && n.a && !(n.down > 0) && D(n, e) < R);
    if (w) {
      b.cur = g.time;
      return go('pee', w.pos), true;
    }
  }
  if (g.time - (b.sl ?? 0) > 22) {
    const q = pick(g, e);
    if (q) {
      b.sl = g.time;
      return go('slovo', q[1].pos), true;
    }
  }
  return false;
}

// ---------- what the module calls ----------
export function act(g, e) {
  const b = bottleAt(e, 1.4);
  if (b) return { i: '🍺', n: 'LOK', pri: 6, f: () => b.t <= 0 && drinkBottle(g, e, b) };
  const n = guestAt(g, e, 1.7);
  if (n) return { i: '🍺', n: 'UPÍT', pri: 5, f: () => !(n.vyp > 0) && drinkGuest(g, e, n) };
  if (e.team.beer > .15 && e.dist(e.team.owner) < 1.5) return { i: '🍺', n: 'UPÍT', pri: 3, f: () => every('upit', 1.2) && e.team.beer > .15 && drinkOwner(g, e) };
  return null;
}
export function step(g, dt) {
  S.g = g;
  bottles(g);
  for (const b of S.nap) {
    if (b.t > 0) b.t -= dt;
    b.m.visible = b.t <= 0 && hyp(b.x - g.cam.p.x, b.z - g.cam.p.z) < 60;
  }
  for (const n of g.npcs)
    if (n.vyp > 0) {
      n.vyp -= dt;
      if (n.vyp <= 0 && n.mug) n.mug.level(1);
    }
  for (const e of g.ents) {
    if (e.kind === 'dog' && e.mine && isZ(e)) body(g, e, dt);
    if (e.mine) {
      hangover(g, e, dt);
      // the evidence stays on for a while
      if (e.dk > 0 && (e.dk -= dt) <= 0) {
        delete e.x.hlava;
        delete e.x.zlato;
      }
    }
  }
  zlatoStep(g, g.team0, S, dt);
}
