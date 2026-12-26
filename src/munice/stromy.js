// Trees are territory: ten of them per alpha, a ribbon shows whose they are. A dog changes that in a second and a half.
import * as T from 'three';
import { AI } from '../npc.js';
import { clamp, wrap } from '../actors.js';
import { fx } from '../audio.js';
import { lin } from '../lp.js';
import { LANDS, OURS, TREES } from './data.js';
import { geo, inst, bandMat, bowMat, tintMat } from './veci.js';
import { line } from './lide.js';

const hyp = Math.hypot,
  Q = [], // { l land, i, x, z, y, r, key, c coins, f time of the last change, was }
  M4 = new T.Matrix4(),
  P = new T.Vector3(),
  R = new T.Quaternion(),
  S = new T.Vector3(),
  UP = new T.Vector3(0, 1, 0),
  hex = c => '#' + c.toString(16).padStart(6, '0');
let IM = null,
  isl = null,
  poT = 60;

const on = g => (g.isl || 'park') === 'park';
export const landOf = boss => Q.length && LANDS.find(l => l.boss === boss);
export const landAt = x => LANDS.find(l => x >= l.x0) || LANDS[LANDS.length - 1];
const beaten = (g, l) => (g.team0.tags || []).includes(l.boss);
const val = (g, q) => ((g.md('munice').st || {})[q.key] || 0) & 1;
export const ours = (g, q) => beaten(g, q.l) || !!val(g, q);
export const count = (g, l) => Q.reduce((a, q) => a + (q.l === l && ours(g, q) ? 1 : 0), 0);

// ten trees around the alpha, next to the paths, far enough from each other. Same map = same trees on every phone
function choose(g) {
  const W = g.W;
  Q.length = 0;
  for (const l of LANDS) {
    const b = g.npcs.find(n => n.type === 'boss' && n.b && n.b.id === l.boss),
      at = b ? b.home : { x: (l.x0 + l.x1) / 2, z: 0 };
    const C = (W.tr || []).filter(t => {
      if (t.k === 5 || t.k === 7 || t.h < 5 || t.h > 17 || t.x < l.x0 + 4 || t.x > l.x1 - 4 || hyp(t.x - at.x, t.z - at.z) > 120 || W.dist(t.x, t.z) < 0.8) return false;
      const n = W.nodes[W.nearest(t.x, t.z)],
        d = hyp(n.x - t.x, n.z - t.z);
      return d > 1.4 && d < 9;
    });
    const got = [];
    while (got.length < TREES && C.length) {
      let best = null,
        bs = -1e9;
      for (const t of C) {
        let m = 26;
        for (const o of got) m = Math.min(m, hyp(o.x - t.x, o.z - t.z));
        const s = m - hyp(t.x - at.x, t.z - at.z) * 0.45; // close to him, so that you see the guest leave
        if (s > bs) {
          bs = s;
          best = t;
        }
      }
      got.push(best);
      C.splice(C.indexOf(best), 1);
    }
    got.forEach((t, i) => {
      const f = clamp((1 / t.h + 0.03) / 0.195),
        r = Math.max(0.1, t.r * 0.062 * (1.7 - 0.6 * f) * 1.16);
      Q.push({ l, i, x: t.x, z: t.z, y: W.height(t.x, t.z), r, key: l.id + i, c: 0, f: -99, was: 0 });
    });
  }
}
function build(g) {
  isl = g.isl || 'park';
  choose(g);
  if (!IM) {
    IM = [inst(geo.band(), bandMat(), 30), inst(geo.bow(), bowMat(), 30), inst(geo.tin(), tintMat(), 30), inst(geo.coins(), tintMat(), 30)];
    IM.forEach(m => g.scene.add(m));
  }
  paint(g);
}
// ribbon i: colour of the ruler, tins only under ours
function paint(g) {
  if (!IM) return;
  Q.forEach((q, j) => {
    const mine = ours(g, q),
      age = g.time - q.f,
      half = age < 0.55, // the old one is sliding down
      col = lin((half ? !mine : mine) ? OURS : q.l.c),
      drop = half ? age / 0.55 : 0,
      grow = half ? 1 : Math.min(1, 0.4 + (age - 0.55) * 3) * (age < 1.1 ? 1 + 0.25 * Math.sin((age - 0.55) * 18) * (1.1 - age) : 1);
    // the bow looks to the path
    if (q.a === undefined) {
      const n = g.W.nodes[g.W.nearest(q.x, q.z)];
      q.a = Math.atan2(n.x - q.x, n.z - q.z);
    }
    const y = q.y + 0.98 - drop * drop * 0.95,
      k = 1 + drop * 0.5;
    R.setFromAxisAngle(UP, q.a);
    IM[0].setMatrixAt(j, M4.compose(P.set(q.x, y, q.z), R, S.set(q.r * k * grow, 1.15, q.r * k * grow)));
    IM[1].setMatrixAt(j, M4.compose(P.set(q.x + Math.sin(q.a) * q.r * k, y, q.z + Math.cos(q.a) * q.r * k), R, S.setScalar(1.35 * grow)));
    const tx = q.x + Math.sin(q.a + 0.5) * (q.r + 0.32),
      tz = q.z + Math.cos(q.a + 0.5) * (q.r + 0.32),
      ty = g.W.height(tx, tz),
      s = mine && !half ? 1.25 : 0,
      c = Math.min(1, q.c / cap(q));
    IM[2].setMatrixAt(j, M4.compose(P.set(tx, ty, tz), R, S.setScalar(s)));
    IM[3].setMatrixAt(j, M4.compose(P.set(tx, ty + 0.03 + c * 0.15, tz), R, S.setScalar(c > 0.05 ? s * (0.8 + c * 0.6) : 0)));
    IM[0].tint.setXYZ(j, ...col);
    IM[1].tint.setXYZ(j, ...col);
  });
  for (const m of IM) m.instanceMatrix.needsUpdate = true;
  IM[0].tint.needsUpdate = IM[1].tint.needsUpdate = true;
}
const cap = q => 6 * q.l.k;

// somebody's leg went up here
function set(g, q, v, e, net) {
  const m = g.md('munice');
  m.st ||= {};
  if ((m.st[q.key] || 0) >= v) return;
  m.st[q.key] = v;
  q.f = g.time;
  q.c = 0;
  const mine = v & 1,
    n = count(g, q.l);
  if (!net) {
    g.send({ k: 'munice:strom', i: Q.indexOf(q), v });
    g.save();
  }
  const near = hyp(g.me.pos.x - q.x, g.me.pos.z - q.z) < 40,
    c = lin(mine ? q.l.c : OURS);
  g.parts.burst({ x: q.x, y: q.y + 1, z: q.z }, 12, c, { v: 1.8, up: 2.2, s: 0.05 });
  if (near) {
    // ten trees = ten notes of one tune
    if (mine) for (let i = 0; i < 3; i++) fx('bongo', { x: q.x, z: q.z, p: 0.8 * 2 ** ((n + i * 2) / 12) * 1.4, at: 0.55 + i * 0.09, vol: 0.7 });
    else fx('spatne', { x: q.x, z: q.z, vol: 0.4 });
  }
  g.emit('strom', { id: q.l.id, n, of: TREES, mine: !!mine, by: e || null });
  if (mine && n === TREES) {
    fx('ukol', { at: 1 });
    g.emit('revir', { id: q.l.id });
  }
}
export const near = (g, x, z, r, f) => {
  let b = null,
    bd = r;
  for (const q of Q) {
    const d = hyp(q.x - x, q.z - z) - q.r;
    if (d < bd && (!f || f(q))) {
      bd = d;
      b = q;
    }
  }
  return b;
};
export function pee(g, e, x, z) {
  if (!on(g) || !e.mine) return;
  const q = near(g, e.pos.x, e.pos.z, 2.2) || near(g, x, z, 1.2);
  if (q && !ours(g, q)) set(g, q, ((g.md('munice').st || {})[q.key] || 0) + 1, e);
}
export function act(g, e) {
  if (!on(g) || e.kind !== 'dog' || e.down > 0 || e.peeing || e.str || e.run || g.tug || g.duel) return null;
  const q = near(g, e.pos.x, e.pos.z, 1.7, w => !ours(g, w));
  if (!q) return null;
  return {
    i: '💦',
    n: 'POČŮRAT',
    pee: 1,
    pri: e.in.m < 0.2 && Math.abs(e.v) < 0.6 ? 8 : 5, // he stands at it: more urgent than a tight leash
    f() {
      if (e.pee < 0.12) {
        // empty. The leg goes up, nothing comes, he looks at the beer
        e.a.do('pee', 1);
        fx('skyt', { x: e.pos.x, z: e.pos.z, vol: 0.3 });
        return;
      }
      // his side to the tree, whichever is nearer
      const a = Math.atan2(q.x - e.pos.x, q.z - e.pos.z),
        l = wrap(a - Math.PI / 2 - e.yaw),
        r = wrap(a + Math.PI / 2 - e.yaw);
      e.yaw += Math.abs(l) < Math.abs(r) ? l : r;
      g.peeStart(e);
      if (e.peeing) e.a.peeS = Math.abs(l) < Math.abs(r) ? 1 : -1;
      e.peeA = 1.5;
    },
  };
}
// robot dog: every now and then he notices a ribbon
export function bot(g, e, dt) {
  const b = e.b;
  if (!on(g) || !b || b.pt || e.peeing || e.down > 0 || e.pee < 0.35) return;
  b.trT = (b.trT ?? 5) - dt;
  if (b.trT > 0) return;
  b.trT = 4;
  const q = near(g, e.pos.x, e.pos.z, 8, w => !ours(g, w));
  if (q) {
    b.pt = { x: q.x, z: q.z, r: Math.max(q.r, 0.2) };
    b.ptT = 5;
    b.trT = 16;
  }
}

export function step(g, dt) {
  if (!on(g)) {
    if (IM) IM.forEach(m => (m.visible = false));
    return;
  }
  if (!IM || isl !== (g.isl || 'park')) build(g);
  let live = !IM[0].visible;
  IM.forEach(m => (m.visible = true));
  const w = g.wind();
  bowMat().uniforms.uW2.value.set(w.x, w.z);
  const t = g.team0;
  for (const q of Q) {
    if (g.time - q.f < 1.3) live = true;
    if (!ours(g, q)) continue;
    q.c = Math.min(cap(q), q.c + (dt * q.l.k) / 25);
    if (q.c < q.l.k * 1.5) continue;
    for (const e of [t.owner, t.dog])
      if (e.mine && e.down <= 0 && hyp(e.pos.x - q.x, e.pos.z - q.z) < q.r + 1.5) {
        const v = Math.floor(q.c);
        q.c = 0;
        live = true;
        g.earn(t, v, null);
        g.send({ k: 'munice:mince', i: Q.indexOf(q) });
        fx('mince', { x: q.x, z: q.z });
        g.parts.burst({ x: q.x, y: q.y + 0.3, z: q.z }, 6, [1, 0.78, 0.2], { v: 1, up: 3, s: 0.03, glow: 0.8 });
        break;
      }
  }
  step.t = (step.t || 0) - dt;
  if (live || step.t < 0) {
    step.t = 1.5;
    paint(g);
  }
}

// ---------- the alpha's man: he comes to pee it back and he is sorry about it ----------
export function defs(g) {
  const base = { sex: 'm', skin: 0xe0a07c, iris: 0x4a3a2a, nose: 1.2 };
  g.defs.poskok_louka = { ...base, id: 'poskok_louka', belly: 0.6, hair: { t: 'side', c: 0x6a4a2a }, beard: 'must', top: { t: 'shirt', c: 0xf4f2ec }, bot: { t: 'pants', c: 0x3b3b40 }, shoes: 0x2a2a2a, hat: { t: 'cap', c: 0xf4f2ec, c2: 0xe0402c } };
  g.defs.poskok_les = { ...base, id: 'poskok_les', wide: 0.9, hair: { t: 'swept', c: 0xd9b45a }, top: { t: 'tee', c: 0x8a3fd0 }, bot: { t: 'shorts', c: 0x5a2a90 }, shoes: 0xf0c040, socks: 0xf4f2ec };
  g.defs.poskok_kopec = { ...base, id: 'poskok_kopec', belly: 0.4, hair: { t: 'side', c: 0x3a3a3a }, glasses: 'oval', top: { t: 'shirt', c: 0x9ab0c8 }, bot: { t: 'pants', c: 0x23232b }, shoes: 0x18181c };
}
AI.poskok = (n, dt, g) => {
  const q = Q[n.o.q],
    s = (n.ps ||= { k: 'jde', t: 0, h: 0 });
  s.t += dt;
  if (!q) return g.despawn(n);
  if (s.k === 'jde') {
    if (!ours(g, q) || s.t > 40) return leave(g, n);
    if (!s.said && g.ents.some(e => e.dist(n) < 9)) {
      s.said = 1;
      line(g, n, 'poskok', { force: 1, at: 200 });
    }
    if (n.go(q.x + Math.sin(q.a + 2.6) * (q.r + 0.62), q.z + Math.cos(q.a + 2.6) * (q.r + 0.62), 3.1, dt, 0.45)) {
      s.k = 'cura';
      s.t = 0;
      n.v = 0;
      if (n.a) {
        n.a.peeS = 1;
        n.a.do('pee', 3.4);
      }
    }
  } else if (s.k === 'cura') {
    n.v = 0;
    if (n.a && (s.d = (s.d || 0) - dt) < 0) {
      s.d = 0.05;
      g.parts.add(n.pos.x, n.pos.y + 0.4, n.pos.z, (q.x - n.pos.x) * 1.6, 0.8, (q.z - n.pos.z) * 1.6, { c: [1, 0.86, 0.18], s: 0.018, g: 8, d: 0.7, glow: 0.3 });
    }
    if (s.t > 3.2) {
      if (ours(g, q)) set(g, q, g.md('munice').st[q.key] + 1, null);
      leave(g, n);
    }
  } else {
    const e = g.ents.reduce((a, b) => (b.dist(n) < a.dist(n) ? b : a)),
      a = Math.atan2(n.pos.x - e.pos.x, n.pos.z - e.pos.z);
    n.go(n.pos.x + Math.sin(a) * 6, n.pos.z + Math.cos(a) * 6, 5, dt, 0.1);
    if (e.dist(n) > 55 || s.t > 45) g.despawn(n);
  }
};
const leave = (g, n, say) => {
  if (!n.ps || n.ps.k === 'pryc') return;
  n.ps.k = 'pryc';
  n.ps.t = 0;
  if (n.a) n.a.actn = null;
  if (say) line(g, n, 'poskokJde', { force: 1 });
};
// bark twice or hit him once, he does not get paid for this
export function scare(g, e) {
  if (!g.simHost()) return;
  for (const n of g.npcs)
    if (n.type === 'poskok' && e.dist(n) < 8 && n.ps && n.ps.k !== 'pryc') {
      n.yaw = Math.atan2(e.pos.x - n.pos.x, e.pos.z - n.pos.z);
      if (++n.ps.h > 1) leave(g, n, 1);
    }
}
export const down = (g, n) => n.type === 'poskok' && g.simHost() && leave(g, n, 1);
export function host(g, dt) {
  if (!on(g) || !IM || (poT -= dt) > 0) return;
  poT = 12;
  if (g.npcs.some(n => n.type === 'poskok')) return;
  for (const l of LANDS) {
    if (beaten(g, l) || count(g, l) < 2) continue;
    for (const e of g.ents) {
      const q = near(g, e.pos.x, e.pos.z, 45, w => w.l === l && val(g, w) && g.time - w.f > 40);
      if (!q || !g.bother('poskok', 90)) continue;
      const s = g.spotNear(e, 24, 38);
      if (!s) return;
      g.spawn('poskok', 'poskok_' + l.id, s.x, s.z, { quad: 1, q: Q.indexOf(q) });
      poT = 100;
      return;
    }
  }
}

// ---------- for the others ----------
export function terrOf(g, x) {
  const l = landAt(x);
  return { id: l.id, n: Q.length ? count(g, l) : 0, boss: l.boss, mine: beaten(g, l), of: TREES, k: l.k, c: hex(l.c) };
}
export const dots = g => (on(g) ? Q.map(q => ({ x: q.x, z: q.z, c: hex(ours(g, q) ? OURS : q.l.c) })) : []);
export const list = Q;
export const net = {
  strom: (g, o) => Q[o.i] && set(g, Q[o.i], o.v, null, 1),
  mince: (g, o) => Q[o.i] && (Q[o.i].c = 0),
};
