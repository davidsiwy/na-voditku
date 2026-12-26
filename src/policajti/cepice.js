// The cap. Whoever wears it (e.x.hlava, drawn by povahy/wear.js) may fine people. The cop without it is a private person.
import { TX } from './texty.js';
import { zvuk } from './zvuky.js';
const hyp = Math.hypot,
  LIDI = ['walker', 'tour', 'runner', 'holub', 'grill', 'work', 'influ', 'guide'],
  FINES = 5; // after that many somebody with a real one stands behind you
export const wears = e => e.x.hlava === 'cepice';
const key = i => (Math.imul(i ^ 0x5bd1, 2654435761) >>> 8) % 997;
export const guilty = n => key(n.i) % 4 === 0;
const fits = {
  hat: n => !!n.def.hat,
  bag: n => !!(n.def.bag || n.def.pack),
  glasses: n => !!n.def.glasses,
  pet: () => false,
};
// from behind, or when he lies there, or counts with his face to the box
export function canTake(e, n, op) {
  if (n.x.off || n.x.nc || e.x.hlava || !['ker', 'kub'].includes(n.o.k) || e.dist(n) > 1.5) return false;
  if (n.down > 0 || ['pocita', 'ji'].includes(op.f)) return true;
  if (n.o.k === 'ker' && n.x.b !== 3 && n.x.b !== 0) return false;
  if (n.x.pad) return true;
  return (e.pos.x - n.pos.x) * Math.sin(n.yaw) + (e.pos.z - n.pos.z) * Math.cos(n.yaw) < 0.2;
}
export function take(g, e, n) {
  e.x.hlava = 'cepice';
  e.cpN = 0;
  e.cpT = g.time + 170;
  if (e.kind === 'dog') e.a.do('beg', 0.5);
  zvuk('dusot', { x: e.pos.x, z: e.pos.z, vol: 0.5 });
  g.emit('cepice', { e, on: 1 });
  g.pol.up('cepice', { i: n.i });
}
export function drop(g, e) {
  if (!e.mine || !wears(e)) return;
  delete e.x.hlava;
  g.emit('cepice', { e, on: 0 });
}
const target = (g, e) => {
  let b = null,
    d = 2;
  for (const n of g.npcs) {
    if (!LIDI.includes(n.type) || n.quad || n.down > 0 || !n.a || n.carried || n.x.tel || g.time < (n.pokT || 0)) continue;
    const k = e.dist(n);
    if (k < d) {
      d = k;
      b = n;
    }
  }
  return b;
};
export function act(g, e, op) {
  for (const n of g.npcs) if (n.type === 'cop' && canTake(e, n, op)) return { i: '🧢', n: 'ČEPICE', pri: e.kind === 'owner' ? 8 : 6, f: () => take(g, e, n) };
  if (!wears(e) || g.time < (e.pkT || 0)) return null;
  const n = target(g, e);
  return n && { i: '📝', n: 'POKUTA', pri: 6, f: () => fine(g, e, n) };
}
function fine(g, e, n) {
  const mate = e.kind === 'owner' ? e.team.dog : e.team.owner,
    L = TX.pokuta.map((p, i) => i).filter(i => !TX.pokuta[i][2] || fits[TX.pokuta[i][2]](n)),
    i = L[key(n.i + (e.cpN || 0)) % L.length],
    v = guilty(n) && mate.dist(n) < 4.5 ? 1 : 0;
  e.cpN = (e.cpN || 0) + 1;
  e.pkT = g.time + 1.6;
  show(g, e, n, i, v);
  g.send({ k: 'policajti:pok', d: e.kind === 'dog' ? 1 : 0, i: n.i, l: i, v });
  g.pol.up('pokuta', { i: n.i, c: e.cpN, d: e.kind === 'dog' ? 1 : 0 });
  const kc = TX.pokuta[i][1] * (v ? 5 : 1);
  setTimeout(() => {
    g.earn(e.team, kc, 'Pokuta');
    g.emit('pokuta', { t: e.team.id, n, sum: kc });
  }, 1700);
}
// on every phone: he writes, says what for, and the other one answers
export function show(g, e, n, i, v) {
  n.pokT = g.time + 240;
  e.pdT = g.time + 1.8;
  g.bubble(e, (e.kind === 'dog' ? 'Haf. ' : '') + TX.pokuta[i][0], { force: 1 });
  zvuk('pero', { x: e.pos.x, z: e.pos.z });
  const say = l => n.say(l[key(n.i) % l.length].replace(/\{(\w+)\}/g, n.def.sex === 'f' ? '$1' : ''), { force: 1 });
  if (v) setTimeout(() => g.bubble(e, TX.pokutaVina[key(n.i + 1) % TX.pokutaVina.length], { force: 1 }), 1500);
  setTimeout(() => n.a && say(v ? TX.vinny : TX.nevinny), v ? 2800 : 1500);
}
// the dog smells a bad conscience and does not say it, he only stops and sniffs
export function step(g, dt) {
  const t = g.team0,
    w = [t.owner, t.dog].find(wears);
  if (!w) return;
  if (w.mine && w.cpT && g.time > w.cpT) drop(g, w);
  const d = t.dog;
  if (!d.mine || g.time < (d.smT || 0) || d.v > 5) return;
  const n = g.npcs.find(q => LIDI.includes(q.type) && !q.quad && q.a && guilty(q) && g.time > (q.pokT || 0) && d.dist(q) < 5);
  d.smT = g.time + (n ? 3.5 : 0.4);
  if (n) d.a.do('sniff', 1.2);
}

// ---------- host ----------
export function taken(g, H, id, n, A) {
  const op = H.op;
  n.x.nc = 1;
  n.ncT = g.time + 180;
  n.gone = g.time + 6;
  delete n.x.pad;
  setTimeout(() => A.line(g, n, 'bezCepice', { always: 1 }), 700);
  if (!op) return;
  // a private person chases nobody and his writing does not count
  const wrote = op.f === 'pise' && op.who === n;
  op.on = op.on.filter(k => k !== n.o.k);
  if (!op.on.some(k => k !== 'chyt')) return A.endOp(g, H, 'cepice');
  if (wrote) A.freed(g, H);
}
export function fined(g, H, id, o, A) {
  const t = g.teams.find(q => q.id === id),
    e = t && (o.d ? t.dog : t.owner),
    n = g.npcs.find(q => q.i === o.i);
  if (!e || !n) return;
  if (!n.ov) {
    let T = 3.4;
    n.ov = (m, dt) => {
      if ((T -= dt) < 0) {
        m.ov = null;
        return false;
      }
      m.v = 0;
      m.face(e.pos.x, e.pos.z, dt, 6);
      return true;
    };
  }
  // the bush comes nearer with every fine. Only while nobody looks, as always
  const b = A.cop(g, 'ker');
  if (H.op || !b || b.x.nc) return;
  const want = Math.max(5, 34 - o.c * 6);
  if (!g.pol.watched() && e.dist(b) > want) {
    let best = null,
      s = 1e9;
    for (let i = 0; i < 24; i++) {
      const a = i * 0.2618,
        x = e.pos.x + Math.sin(a) * want,
        z = e.pos.z + Math.cos(a) * want,
        front = Math.cos(a - e.yaw);
      if (g.W.dist(x, z) > 1 && !g.W.near(x, z, 0.9, []).length && front < s) {
        s = front;
        best = [x, z];
      }
    }
    if (best) {
      b.pos.set(best[0], g.W.height(best[0], best[1]), best[1]);
      b.net = null;
      A.snd(g, 'susti', b.pos, { vol: 0.6 });
    }
  }
  if (o.c < FINES) return;
  A.line(g, b, 'kolega', { always: 1 });
  setTimeout(() => {
    if (H.op) return;
    g.send({ k: 'policajti:cepz', id });
    g.pol.capBack(g, id);
    A.team(H, id).peace = 0;
    A.crime(g, H, id, 1, 'cepice', b.pos.x, b.pos.z);
  }, 2200);
}
