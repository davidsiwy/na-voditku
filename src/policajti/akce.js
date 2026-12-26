// What the police decide. Runs only on the phone that moves the people (H = g.pol.H).
// One operation at a time: hon (they are after you) -> jde (lost you, they put the box down) -> pocita (backs turned)
// -> kouka (they look) -> ji (one kobliha less) -> pocita ... -> nothing. Or pise: they caught somebody and write.
import { AI } from '../npc.js';
import { clamp } from '../actors.js';
import { TX, DUVOD } from './texty.js';
import { near as nearBush } from './kere.js';
import { zvuk } from './zvuky.js';
import * as KL from './klec.js';
import * as CP from './cepice.js';
import { KDO_REK, hasScent, smell, water, roleRek, towed } from './rek.js';
const hyp = Math.hypot,
  pick = a => a[Math.floor(Math.random() * a.length)],
  AWAY = [-352, 232];
// who comes with which kobliha; the later ones are added by the next files through g.pol.kdo
// ids 1951 to 1959 are ours, the cleaners have 1901 and 1902
export const KDO = [
  { k: 'ker', i: 1951, def: 'cop_ker', od: 1 },
  { k: 'kub', i: 1952, def: 'cop_kub', od: 2 },
  KDO_REK,
  KL.KDO_CHYT,
];
export const SPEED = { ker: 5.3, kub: 4.4 };
export const sees = { ker: 15, kub: 30, rek: 9, chyt: 22 };

export function newHost() {
  return { h: new Map(), op: null, wit: [], seen: {}, sq: 0 };
}
const fem = (s, n) => s.replace(/\{(\w+)\}/g, n.def.sex === 'f' ? '$1' : '');
// the same line never twice in a row; a second time within a while there is only a look
const said = new Map();
export function line(g, n, key, o = {}) {
  const l = TX[key],
    q = said.get(key) || { i: Math.floor(Math.random() * l.length), t: -999 };
  if (!o.always && g.time - q.t < (o.gap ?? 25)) return false;
  q.i = (q.i + 1) % l.length;
  q.t = g.time;
  said.set(key, q);
  tell(g, n, fem(l[q.i], n), o);
  return true;
}
// people talk on the host, the others only hear it when we send it
export function tell(g, n, t, o = {}) {
  n.say(t, { force: 1, ...o });
  g.send({ k: 'policajti:rek', i: n.i, t, l: o.lang });
}
export const snd = (g, n, p, o = {}) => {
  zvuk(n, { x: p.x, z: p.z, vol: o.vol, p: o.p });
  g.send({ k: 'policajti:zv', n, x: Math.round(p.x), z: Math.round(p.z), p: o.p, v: o.vol });
};
export const cop = (g, k) => g.npcs.find(n => n.type === 'cop' && n.o.k === k);
const team = (H, id) => H.h.get(id) || (H.h.set(id, { h: 0, l: {}, peace: 0 }), H.h.get(id));
export const kobOf = q => (q ? Math.min(5, Math.floor(q.h + 0.001)) : 0);

// ---------- somebody did something ----------
export function crime(g, H, id, p, why, x, z) {
  const q = team(H, id);
  if (g.time < q.peace || g.time < 100) return;
  const at = { x, z },
    op = H.op;
  let c = null;
  for (const n of g.npcs) if (n.type === 'cop' && !n.x.off && n.down <= 0 && hyp(n.pos.x - x, n.pos.z - z) < 14) c = n;
  const add = () => {
    q.h = Math.min(5.4, q.h + p);
    q.l[why] = (q.l[why] || 0) + 1;
  };
  if (c || why === 'cop' || (op && op.t === id && op.f === 'hon' && op.lost < 2)) {
    const was = kobOf(q);
    add();
    if (c || why === 'cop') q.h = Math.max(q.h, 1);
    if (kobOf(q) > was) wake(g, H, id, at);
    return;
  }
  // a witness has to see it. People remember, but they only ring when it is worth it
  const w = witness(g, H, at);
  if (!w) return;
  if (Math.floor(q.h + p + 0.001) <= kobOf(q)) return add();
  if (H.wit.some(v => v.id === id)) return add();
  H.wit.push({ n: w, id, p, why, t: 3.4, x, z, s: 0 });
  const V = H.wit[H.wit.length - 1];
  w.x.tel = 1;
  g.emit('svedek', { n: w, t: id });
  snd(g, 'telefon', w.pos);
  setTimeout(() => V.n.x.tel && line(g, w, w.type === 'tour' ? 'svedekEn' : 'svedek', { always: 1, lang: w.type === 'tour' ? 'en' : undefined }), 500);
  w.ov = (n, dt) => {
    n.v = 0;
    n.face(V.x, V.z, dt, 5);
    n.pos.y = g.W.height(n.pos.x, n.pos.z);
    return true;
  };
}
const SEE = ['walker', 'tour', 'runner', 'holub', 'grill', 'joga', 'sit', 'vendor', 'bookie', 'punk'];
function witness(g, H, p) {
  let b = null,
    d = 19;
  for (const n of g.npcs) {
    if (!SEE.includes(n.type) || n.quad || n.down > 0 || n.ov || n.hon || n.sunk > 0 || n.carried) continue;
    const k = hyp(n.pos.x - p.x, n.pos.z - p.z) + (n.type === 'walker' || n.type === 'tour' ? 0 : 4);
    if (k < d && k > 1) {
      d = k;
      b = n;
    }
  }
  return b;
}
function stopRing(H, v) {
  delete v.n.x.tel;
  v.n.ov = null;
  H.wit.splice(H.wit.indexOf(v), 1);
}
function ringStep(g, H, dt) {
  for (const v of [...H.wit]) {
    if (v.n.down > 0) {
      const n = v.n;
      stopRing(H, v);
      setTimeout(() => line(g, n, 'svedekPad'), 1500);
      continue;
    }
    if ((v.t -= dt) > 0) continue;
    stopRing(H, v);
    const q = team(H, v.id);
    if (g.time < q.peace) continue;
    q.h = Math.min(5.4, q.h + v.p);
    q.l[v.why] = (q.l[v.why] || 0) + 1;
    wake(g, H, v.id, v);
  }
}
// a noise: bark or clink. It makes witnesses drop the phone and policemen count faster
export function noise(g, H, id, c, x, z) {
  for (const v of [...H.wit]) {
    const d = hyp(v.n.pos.x - x, v.n.pos.z - z);
    if (c === 'haf' && d < 6) {
      stopRing(H, v);
      line(g, v.n, 'svedekLek', { always: 1 });
      snd(g, 'dusot', v.n.pos);
      const q = team(H, v.id);
      q.h = Math.min(q.h + 0.1, kobOf(q) + 0.9);
    } else if (c === 'cink' && d < 14) {
      stopRing(H, v);
      line(g, v.n, 'svedekPivo', { always: 1 });
      const o = g.teams.find(t => t.id === id)?.owner,
        n = v.n;
      let T = 6;
      if (o)
        n.ov = (m, dt) => {
          if ((T -= dt) < 0) return void (n.ov = null);
          m.go(o.pos.x, o.pos.z, 2.4, dt, 1.3);
          m.pos.x += Math.sin(m.yaw) * m.v * dt;
          m.pos.z += Math.cos(m.yaw) * m.v * dt;
          g.W.collide(m.pos, 0.27);
          return true;
        };
    }
  }
  const op = H.op;
  if (op && op.f === 'pocita' && hyp(op.x - x, op.z - z) < 30) {
    op.fast = 0.45;
    if (c === 'haf') op.T = Math.min(op.T, 0.12);
  }
}

// ---------- the operation ----------
export function wake(g, H, id, at) {
  const q = team(H, id),
    lv = kobOf(q);
  if (!lv) return;
  let op = H.op;
  if (!op) {
    op = H.op = { t: id, f: 'hon', T: 0, lost: 0, on: [], lx: at.x, lz: at.z, x: at.x, z: at.z, w: 0, n: 0 };
    said.delete('bezKoblih');
    H.tr = [];
  }
  if (op.t !== id) return;
  const T = g.teams.find(t => t.id === id),
    e = T ? T.owner : { pos: at };
  for (const c of g.pol.kdo) if (c.od <= lv && !op.on.includes(c.k) && !cop(g, c.k)?.x.nc) join(g, H, c, e);
  // everybody without a cap at home? Then Vomáčka has found a spare one
  if (!op.on.length) {
    delete cop(g, 'ker').x.nc;
    join(g, H, g.pol.kdo[0], e);
  }
  push(g, H);
}
function join(g, H, c, e) {
  const op = H.op,
    n = cop(g, c.k);
  if (!n) return;
  op.on.push(c.k);
  if (n.x.off || hyp(n.pos.x - e.pos.x, n.pos.z - e.pos.z) > 34) arrive(g, n, e);
  delete n.x.off;
  n.bk = 0;
  n.lost = 0;
  n.dech = 0;
  if (c.k === 'rek') setTimeout(() => line(g, n, 'rek', { always: 1 }), 900);
  else snd(g, c.k === 'ker' ? 'susti' : 'pistalka', n.pos, { vol: c.k === 'ker' ? 1 : 0.8 });
  c.come && c.come(g, H, n, op);
}
// somewhere nobody is looking, behind the back of whoever they come for
function arrive(g, n, e) {
  const W = g.W;
  let best = null,
    bs = -1e9;
  const test = (x, z) => {
    const d = hyp(x - e.pos.x, z - e.pos.z);
    if (d < 19 || d > 46 || W.dist(x, z) < 1.2) return;
    let s = -Math.abs(d - 27);
    for (const q of g.ents) {
      const k = hyp(x - q.pos.x, z - q.pos.z);
      if (k < 16) s -= 60;
      const f = ((x - q.pos.x) * Math.sin(q.yaw) + (z - q.pos.z) * Math.cos(q.yaw)) / (k || 1);
      if (k < 60) s -= f * 14;
    }
    if (s > bs) {
      bs = s;
      best = { x, z };
    }
  };
  if (n.o.k === 'kub') for (const q of W.nodes) test(q.x, q.z);
  else
    for (let i = 0; i < 40; i++) {
      const a = i * 2.399,
        d = 21 + (i % 5) * 4;
      test(e.pos.x + Math.sin(a) * d, e.pos.z + Math.cos(a) * d);
    }
  if (!best) for (const q of W.nodes) if (hyp(q.x - e.pos.x, q.z - e.pos.z) > 22 && (!best || hyp(q.x - e.pos.x, q.z - e.pos.z) < hyp(best.x - e.pos.x, best.z - e.pos.z))) best = q;
  if (best) n.pos.set(best.x, W.height(best.x, best.z), best.z);
  n.pth = null;
  n.net = null;
}
export function endOp(g, H, how) {
  const op = H.op;
  if (!op) return;
  const q = team(H, op.t);
  q.h = 0;
  q.l = {};
  q.peace = g.time + (how === 'chycen' || how === 'klec' ? 120 : 60); // calm most of the time
  H.op = null;
  for (const n of g.npcs) if (n.type === 'cop') n.gone = g.time + 4;
  push(g, H);
  g.send({ k: 'policajti:konec', id: op.t, how });
  g.emit(how === 'chycen' || how === 'klec' ? 'konec' : 'unik', { t: op.t, how });
}
// everybody has to know the same: who is wanted, what they do now, where the box is
export function push(g, H) {
  const o = { k: 'policajti:st', h: {} };
  for (const [id, q] of H.h) if (kobOf(q)) o.h[id] = kobOf(q);
  const p = H.op;
  if (p) Object.assign(o, { t: p.t, f: p.f, w: p.w, x: Math.round(p.x * 10) / 10, z: Math.round(p.z * 10) / 10, c: p.c || 0, s: ++H.sq });
  H.sent = g.time;
  g.pol.state(g, o);
  g.send(o);
}
const to = (g, H, f, T) => {
  H.op.f = f;
  H.op.T = T;
  push(g, H);
};
const wantedBodies = (g, op) => {
  const t = g.teams.find(q => q.id === op.t);
  return t ? [t.owner, t.dog] : [];
};
export function canSee(g, n, e, r = sees[n.o.k] || 15) {
  const d = hyp(e.pos.x - n.pos.x, e.pos.z - n.pos.z);
  if (d > r || n.down > 0) return false;
  const hid = g.hidden(e);
  // Kubátová may not step on the grass, so a bush she knows about must not keep them all waiting for ever
  if (hid && !(e.known === 1 && d < 14 && n.o.k !== 'kub')) return false;
  // walls and thick trunks
  for (let i = 1.2; i < d - 0.8; i += 1.4) {
    const x = n.pos.x + ((e.pos.x - n.pos.x) * i) / d,
      z = n.pos.z + ((e.pos.z - n.pos.z) * i) / d;
    if (g.W.dist(x, z) < 0.05 && g.W.near(x, z, 0.1, g.pol.tmp).some(o => o.r > 0.35)) return false;
  }
  return true;
}

export function host(g, H, dt) {
  // the crews that left
  for (const id of [...H.h.keys()]) if (!g.teams.some(t => t.id === id)) H.h.delete(id);
  ringStep(g, H, dt);
  const op = H.op;
  for (const [id, q] of H.h) if (!op || op.t !== id) q.h = Math.max(kobOf(q), q.h - dt * 0.006);
  if (!op) {
    for (const [id, q] of H.h)
      if (kobOf(q)) {
        const t = g.teams.find(x => x.id === id);
        wake(g, H, id, t.owner.pos);
        break;
      }
    leaveStep(g, dt);
    if (H.sent === undefined || g.time - H.sent > 4) push(g, H);
    return;
  }
  const T = wantedBodies(g, op);
  if (!T.length) return endOp(g, H, 'pryc');
  op.n += dt;
  op.T -= dt;
  const C = op.on.map(k => cop(g, k)).filter(Boolean);
  for (const e of T) {
    // jumped into a bush under their eyes: that one does not count (1 = they know, 2 = they do not)
    if (!e.x.kr) e.known = 0;
    else if (!e.known) e.known = op.f === 'hon' && op.lost < 0.6 && C.some(n => hyp(n.pos.x - e.pos.x, n.pos.z - e.pos.z) < 13) ? 1 : 2;
  }
  if (g.time - H.sent > 2.5) push(g, H);
  if (op.f === 'hon' || op.f === 'jde') {
    let s = null;
    for (const n of C) for (const e of T) if (canSee(g, n, e, op.f === 'jde' ? 9 : undefined) && !(n.o.k === 'ker' && n.x.b === 2)) s = e;
    if (s && !(op.f === 'jde' && op.T > 5)) {
      if (op.lost > 1.5 || op.f === 'jde') {
        const k = C.find(n => n.o.k === 'kub' && canSee(g, n, s));
        if (k) snd(g, 'pistalka', k.pos, { p: 2 });
      }
      op.lost = 0;
      op.lx = s.pos.x;
      op.lz = s.pos.z;
      if (op.f === 'jde') to(g, H, 'hon', 0);
    } else op.lost += dt;
  }
  if (op.f === 'hon') {
    smell(g, H, T);
    KL.loose(g, H, op, T, dt, join);
    // nobody is chased for ever: after a while they are out of breath
    if (op.lost > (hasScent(g, H) ? 15 : op.on.length > 1 ? 6 : 5) || op.n > 75) {
      if (op.n > 75) line(g, C[0], 'dech');
      op.n = 0;
      const p = spot(g, op, C[0]);
      op.x = p.x;
      op.z = p.z;
      to(g, H, 'jde', 8);
    }
  } else if (op.f === 'jde') {
    const n = C[0];
    if (op.T < 0 || hyp(n.pos.x - op.x, n.pos.z - op.z) < 1.5) {
      op.x = n.pos.x + Math.sin(n.yaw) * 0.8;
      op.z = n.pos.z + Math.cos(n.yaw) * 0.8;
      op.w = 0;
      op.fast = 0.8;
      op.rnd = 0;
      to(g, H, 'pocita', 1.3);
    }
  } else if (op.f === 'pocita') {
    if (op.T < 0) {
      op.w++;
      if (op.w > 5) to(g, H, 'kouka', 1.9);
      else to(g, H, 'pocita', op.fast);
    }
  } else if (op.f === 'kouka') {
    if (op.T < 0) {
      if (g.ents.some(e => !g.hidden(e) && hyp(e.pos.x - op.x, e.pos.z - op.z) < 13)) line(g, C[op.rnd % C.length], 'socha', { gap: 40 });
      to(g, H, 'ji', 1.5);
    }
  } else if (op.f === 'ji') {
    if (op.T < 0) {
      const q = team(H, op.t);
      q.h = Math.max(0, kobOf(q) - 1);
      snd(g, 'susti', op, { vol: 0.2 });
      if (!kobOf(q)) {
        line(g, C[0], 'konec', { gap: 5 });
        return endOp(g, H, 'koblihy');
      }
      if (op.rnd < 1) line(g, C[C.length - 1], 'sousto', { gap: 60 });
      op.rnd++;
      op.w = 0;
      op.fast = Math.max(0.42, 0.8 - op.rnd * 0.1);
      to(g, H, 'pocita', 0.9);
    }
  } else if (op.f === 'pise') writeStep(g, H, dt);
}
// a flat free place near where they saw you last
function spot(g, op, n) {
  for (let i = 0; i < 30; i++) {
    const a = i * 2.4,
      d = i * 0.35,
      x = op.lx + Math.sin(a) * d,
      z = op.lz + Math.cos(a) * d;
    if (g.W.dist(x, z) > 1.4 && !g.W.near(x, z, 1, []).length) return { x, z };
  }
  return { x: n.pos.x, z: n.pos.z };
}
// somebody moved
export function moved(g, H, id, d, how) {
  const op = H.op,
    t = g.teams.find(q => q.id === id);
  if (!op || !t || op.f !== 'kouka') return;
  const e = d ? t.dog : t.owner,
    n = op.on.map(k => cop(g, k)).sort((a, b) => hyp(a.pos.x - e.pos.x, a.pos.z - e.pos.z) - hyp(b.pos.x - e.pos.x, b.pos.z - e.pos.z))[0],
    q = team(H, id);
  line(g, n, how === 'ker' ? 'hnulKer' : d ? 'hnulPes' : 'hnul', { always: 1 });
  q.l.ticho = (q.l.ticho || 0) + 1;
  if (op.t !== id) {
    // the friend who only came to look: now he is in it too, and they take him first
    const o = team(H, op.t);
    q.h = Math.max(q.h, 1);
    o.h = Math.max(o.h, 1);
    op.t = id;
  }
  op.lx = e.pos.x;
  op.lz = e.pos.z;
  op.lost = 0;
  op.n = 20;
  e.known = 1;
  to(g, H, 'hon', 0);
}
// the box is gone, and without koblihy there is no search
export function box(g, H, id) {
  const op = H.op;
  if (!op || !['jde', 'pocita', 'ji', 'kouka'].includes(op.f)) return;
  const n = cop(g, op.on[0]);
  setTimeout(() => line(g, n, 'bezKoblih', { always: 1 }), 900);
  setTimeout(() => op.on[1] && tell(g, cop(g, op.on[1]), TX.bezKoblih[1]), 2600);
  endOp(g, H, 'krabice');
}

// ---------- caught ----------
function grabbed(g, H, n, e) {
  const op = H.op,
    q = team(H, op.t);
  if (op.f !== 'hon' || g.time < (q.free || 0) || e.air > 0.7 || e.thr) return;
  const l = Object.entries(q.l)
    .map(([k, c]) => [k, c, (DUVOD[k] || DUVOD.jine)[1] * Math.min(c, 4)])
    .sort((a, b) => b[2] - a[2])
    .slice(0, 3);
  if (!l.length) l.push(['jine', 1, 20]);
  op.c = [op.t, e.kind === 'dog' ? 1 : 0, n.i, Math.round(e.pos.x * 10) / 10, Math.round(e.pos.z * 10) / 10];
  op.l = l;
  op.w = 0;
  op.who = n;
  g.emit('chycen', { t: op.t, e, how: n.o.k });
  line(g, n, { kub: 'kubChyt', rek: 'rekChyt' }[n.o.k] || 'kerChyt', { always: 1 });
  to(g, H, 'pise', 1.5);
}
function writeStep(g, H) {
  const op = H.op,
    q = team(H, op.t);
  if (op.who.down > 0) return pulled(g, H, op.t); // somebody helped him with a flying bag
  if (op.T > 0) return;
  if (op.w < op.l.length) {
    const [k, c] = op.l[op.w++];
    tell(g, op.who, c > 1 ? `${(DUVOD[k] || DUVOD.jine)[0]} ${c}×.` : (DUVOD[k] || DUVOD.jine)[0]);
    snd(g, 'pero', op.who.pos);
    op.T = 1.15;
    return;
  }
  const kc = Math.round(Math.min(op.l.reduce((s, x) => s + x[2], 0), 40 + kobOf(q) * 60) / 5) * 5;
  g.pol.pay(g, op.t, kc);
  g.send({ k: 'policajti:plat', id: op.t, kc });
  line(g, op.who, 'hotovo', { always: 1 });
  endOp(g, H, 'chycen');
}
// the partner dragged him away
export function pulled(g, H, id) {
  const op = H.op;
  if (!op || op.f !== 'pise' || op.t !== id) return;
  const q = team(H, id);
  q.free = g.time + 5;
  q.h = Math.min(5.4, q.h + 0.5);
  op.c = 0;
  op.lost = 0;
  op.n = 20;
  op.who.dech = g.time + 2.2;
  line(g, op.who, 'ujel', { always: 1 });
  to(g, H, 'hon', 0);
}

// ---------- how they walk ----------
function leaveStep(g) {
  for (const n of g.npcs) {
    if (n.type !== 'cop' || n.x.off || n.o.k === 'ker') continue;
    if (g.time > (n.gone || 0) + 3 && !g.ents.some(e => e.dist(n) < 42)) {
      n.x.off = 1;
      n.pos.set(AWAY[0] + (n.i % 10) * 2, 0, AWAY[1]);
    }
  }
}
// Kubátová and the grass: she may only go where there is a path
function onPath(g, n, tx, tz, sp, dt) {
  const W = g.W;
  if (!n.pth2 || (n.ptT = (n.ptT || 0) - dt) < 0) {
    n.ptT = 1.6;
    const b = W.nearest(tx, tz);
    n.pth2 = W.route(W.nearest(n.pos.x, n.pos.z), b);
    if (n.pth2.length > 1) {
      const a = W.nodes[n.pth2[0]],
        c = W.nodes[n.pth2[1]];
      if (hyp(n.pos.x - c.x, n.pos.z - c.z) < hyp(a.x - c.x, a.z - c.z) + 0.5) n.pth2.shift();
    }
  }
  const d = hyp(tx - n.pos.x, tz - n.pos.z),
    k = Math.min(1, 0.9 / (d || 1)),
    hard = (x, z) => W.surface(x, z) !== 'trava' && W.surface(x, z) !== 'listi';
  if (d < 9 && hard(n.pos.x + (tx - n.pos.x) * k, n.pos.z + (tz - n.pos.z) * k) && hard(tx, tz)) return n.go(tx, tz, sp, dt, 0.9);
  const q = n.pth2[0] !== undefined && W.nodes[n.pth2[0]];
  if (!q) {
    n.v *= Math.exp(-8 * dt);
    n.face(tx, tz, dt);
    return true;
  }
  if (n.go(q.x, q.z, sp, dt, 0.9)) n.pth2.shift();
  else if (n.v < sp * 0.7) n.v += (sp - n.v) * Math.min(1, dt * 4);
  return false;
}
// a way round the trees for everybody else. Whoever does not get on for a moment tries it sideways,
// n.stuck counts how many times in a row (Rek then gives up that crumb or sausage)
export function steer(g, n, x, z, sp, dt, stop) {
  const S = (n.sk ||= { t: 0, x: n.pos.x, z: n.pos.z, side: 1, to: 0 }),
    dx = x - n.pos.x,
    dz = z - n.pos.z,
    d = hyp(dx, dz) || 1;
  if (d < stop) {
    S.t = n.stuck = 0;
    return n.go(x, z, sp, dt, stop);
  }
  if ((S.t += dt) > 0.7) {
    if (hyp(n.pos.x - S.x, n.pos.z - S.z) < sp * 0.15) {
      n.stuck = (n.stuck || 0) + 1;
      S.side = -S.side;
      S.to = g.time + 0.5;
    } else if (g.time > S.to) n.stuck = 0;
    S.t = 0;
    S.x = n.pos.x;
    S.z = n.pos.z;
  }
  if (g.time < S.to) {
    n.go(n.pos.x + (dz / d) * 3 * S.side - dx / d, n.pos.z - (dx / d) * 3 * S.side - dz / d, sp * 0.8, dt, 0.1);
    return false;
  }
  const r = n.go(x, z, sp, dt, stop);
  if (n.v > 1) {
    const l = g.W.near(n.pos.x + Math.sin(n.yaw) * 1.1, n.pos.z + Math.cos(n.yaw) * 1.1, 0.35, g.pol.tmp);
    if (l.length) n.yaw += ((l[0].x - n.pos.x) * Math.cos(n.yaw) - (l[0].z - n.pos.z) * Math.sin(n.yaw) > 0 ? -1 : 1) * dt * 7;
  }
  return r;
}
function catchNear(n, g, op, r) {
  for (const e of wantedBodies(g, op))
    if (e.dist(n) < r && (!g.hidden(e) || e.known === 1)) {
      grabbed(g, g.pol.H, n, e);
      return true;
    }
  return false;
}
export const ROLE = {
  ker(n, dt, g, op) {
    if (towed(n, dt, g, op, API)) return catchNear(n, g, op, 1.2);
    const watched = g.pol.watched(g);
    // on nobody's screen he runs, bush and all. Seen, he is a bush
    if (watched || g.time < (n.dech || 0)) {
      if (n.x.b === 2) snd(g, 'susti', n.pos, { vol: 0.7 });
      n.x.b = 1;
      n.v = 0;
      n.stT = (n.stT || 0) + dt;
      if (n.stT > 5 && g.ents.some(e => e.ctl !== 'bot' && e.dist(n) < 6)) line(g, n, 'ker', { gap: 50 });
    } else {
      n.stT = 0;
      n.x.b = 2;
      steer(g, n, op.lx, op.lz, SPEED.ker, dt, 0.7);
    }
    if (catchNear(n, g, op, 1.35)) return;
    // a colleague! He stands next to your bush and has no idea
    const b = nearBush(g, n.pos, 2.2);
    if (b >= 0 && g.ents.some(e => e.x.kr === b + 1)) line(g, n, 'kerKolega', { gap: 60 });
  },
  kub(n, dt, g, op) {
    if (g.time < (n.dech || 0)) return void (n.v = 0);
    const at = onPath(g, n, op.lx, op.lz, SPEED.kub, dt);
    if (at && op.lost < 1 && hyp(op.lx - n.pos.x, op.lz - n.pos.z) < 14) line(g, n, 'kubTrava', { gap: 40 });
    catchNear(n, g, op, 1.4);
  },
};
// into the cage: the phone of the dog does it, and for the others it is over
function toCage(g, d) {
  g.send({ k: 'policajti:chyt', id: d.team.id });
  KL.lock(g, d);
  endOp(g, g.pol.H, 'klec');
}
// the one who was writing has no cap, so nobody holds you any more
function freed(g, H) {
  const op = H.op;
  team(H, op.t).free = g.time + 4;
  op.c = 0;
  op.lost = 0;
  to(g, H, 'hon', 0);
}
export const API = { line, steer, cop, canSee, wantedBodies, grabbed, toCage, freed, endOp, crime, team, snd };
ROLE.chyt = KL.roleChyt(API);
ROLE.rek = roleRek(API);
// round the box, backs to the park
function atBox(g, n, op, dt) {
  const i = Math.max(0, op.on.indexOf(n.o.k)),
    a = 0.6 + i * 1.9,
    sx = op.x + Math.sin(a) * 1.05,
    sz = op.z + Math.cos(a) * 1.05,
    d = hyp(sx - n.pos.x, sz - n.pos.z);
  n.x.b = n.o.k === 'ker' ? 3 : 0;
  if (d > 0.4 && op.f !== 'kouka') {
    steer(g, n, sx, sz, d > 3 ? 4.6 : 2, dt, 0.35);
    return;
  }
  n.v = 0;
  if (n.o.k === 'rek') n.x.zr = 3;
  // counting: nose to nose over the box. BUM: everybody turns round
  const out = op.f === 'kouka' ? a + Math.sin((1.9 - op.T) * 2.6 + i) * 0.75 : a + Math.PI;
  n.yaw += Math.atan2(Math.sin(out - n.yaw), Math.cos(out - n.yaw)) * Math.min(1, dt * (op.f === 'kouka' ? 14 : 7));
}
AI.cop = (n, dt, g) => {
  const H = g.pol.H,
    op = H.op;
  if (n.x.nc && g.time > (n.ncT || 0)) delete n.x.nc;
  if (n.x.off) return void (n.v = 0);
  if (!op || op.f !== 'hon') {
    delete n.x.vl;
    delete n.x.sw;
    n.x.zr = 0;
  }
  if (!op || !op.on.includes(n.o.k)) {
    delete n.x.pad;
    if (n.o.k === 'chyt' && KL.guard(g, n, dt, API)) return;
    if (n.o.k === 'ker') {
      // on duty for ever
      if (n.gone && g.time < n.gone) return void (n.v = 0);
      n.x.b = 1;
      n.v = 0;
      return;
    }
    if (n.o.k === 'kub') return void n.walk(1.5, dt);
    if (g.time > (n.gone || 0)) n.walk(2, dt);
    else n.v = 0;
    return;
  }
  if (op.f === 'pise') {
    if (n === op.who) {
      n.x.b = n.o.k === 'ker' ? 3 : 0;
      n.v = 0;
      n.face(op.c[3], op.c[4], dt);
      n.x.pad = 1;
    } else steer(g, n, op.c[3] + 1.6, op.c[4] + 1.2, n.o.k === 'kub' ? 0 : 3, dt, 1);
    return;
  }
  delete n.x.pad;
  if (op.f === 'hon') return (g.pol.role[n.o.k] || ROLE.ker)(n, dt, g, op);
  if (n.o.k === 'kub' && hyp(n.pos.x - op.x, n.pos.z - op.z) > 4 && op.f === 'jde') return void onPath(g, n, op.x, op.z, 4.4, dt);
  atBox(g, n, op, dt);
};
export { water, clamp, team, wantedBodies, grabbed };
