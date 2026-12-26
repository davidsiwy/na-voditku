// People of the park with one rule they never break.
// Yoga: the class copies whoever stands in front of it on four legs. The queue: who stands still long enough gets a queue behind him.
// The runner: his legs never stop, not even when he lies on the ground.
import { V3, clamp, damp, dampA } from '../actors.js';
import { CAST } from '../npc.js';
import { L } from '../data.js';
import { fx, sample, every } from '../audio.js';
import { lay } from '../lide/vozik.js';

const TX = {
  vzdat: ['Prosím. Ať si to zkusí on.'],
  rada: ['Nevíte, co dávají?', 'Vy jste poslední?', 'Stojím tu správně?'],
  konec: ['Došlo to.', 'Zítra přijdu dřív.'],
};
const hyp = Math.hypot,
  sin = Math.sin,
  cos = Math.cos,
  dist = (a, b) => hyp(a.pos.x - b.pos.x, a.pos.z - b.pos.z);
const integrate = (g, n, dt) => {
  n.pos.x += sin(n.yaw) * n.v * dt;
  n.pos.z += cos(n.yaw) * n.v * dt;
  g.W.collide(n.pos, n.r);
};

// ================= yoga =================
const F = 2.4, // where the class looks
  NEW = [1911, 1912],
  SPOT = V3(), // the place of the teacher
  Y = { e: null, t: 0, cool: 0, buf: [], T: null, zaci: [] };
const dogBy = (g, id) => {
  const t = g.teams.find(q => String(q.id) === String(id));
  return t ? t.dog : null;
};
function yogaInit(g) {
  const old = g.npcs.filter(n => n.type === 'joga').slice(0, 3);
  if (old.length < 3) return;
  Object.assign(g.defs, { jogaA: { ...CAST.joga[1], top: { t: 'tee', c: 0xe0a52f }, bot: { t: 'pants', c: 0x6a4a18 } }, jogaB: { ...CAST.joga[2], top: { t: 'tee', c: 0x4fa84a }, bot: { t: 'pants', c: 0x24502a } } });
  const c = old[1].home.clone(),
    s = sin(F),
    k = cos(F),
    // three metres back from where they used to be: the teacher must not stand in the bush
    at = (side, back) => [c.x + k * side - s * (back + 3), c.z - s * side - k * (back + 3)];
  Y.T = old[0];
  Y.zaci = [old[1], old[2]];
  NEW.forEach((i, j) => Y.zaci.push(g.spawn('joga', 'joga' + 'AB'[j], c.x, c.z, { quad: 1, yaw: F }, i, 1)));
  const put = (n, [x, z], yaw) => {
    n.pos.set(x, g.W.height(x, z), z);
    n.home.copy(n.pos);
    n.o.yaw = n.yaw = yaw;
  };
  Y.zaci.forEach((n, i) => {
    put(n, at(i % 2 ? 1.25 : -1.25, i < 2 ? 0 : 2.3), F);
    // four people crying out at once is one noise too many
    const say = n.say;
    n.say = (l, o) => (Y.e && l === L.hit ? 0 : say.call(n, l, o));
  });
  put(Y.T, at(0, -3.2), F + Math.PI);
  SPOT.copy(Y.T.home);
  g.trida = Y;
}
// the leader as he was a moment ago
function past(d) {
  const b = Y.buf;
  let i = b.length - 1;
  if (i < 0) return null;
  const T = b[i].t - d;
  while (i > 0 && b[i].t > T) i--;
  return b[i];
}
const late = i => 0.12 + i * 0.13;
function kopie(q, dt, g) {
  if (q.down > 0 || q.pack || q.x.nal || !Y.e) return false;
  const i = q === Y.T ? 5 : Y.zaci.indexOf(q),
    a = past(late(i)),
    b = q.kopP;
  q.kopP = a;
  if (!a || !b) return true;
  const dx = a.x - b.x,
    dz = a.z - b.z,
    s = hyp(dx, dz),
    ox = q.pos.x,
    oz = q.pos.z;
  if (s < 1.6) {
    q.pos.x += dx;
    q.pos.z += dz;
    g.W.collide(q.pos, q.r);
  }
  q.yaw = dampA(q.yaw, a.yaw, 14, dt);
  q.v = damp(q.v, a.air > 0.15 ? 0 : hyp(q.pos.x - ox, q.pos.z - oz) / Math.max(dt, 0.004), 12, dt);
  // he falls, they fall
  if (a.dn > 0.3 && !(q.kopF > 0)) {
    q.kopF = 1;
    q.fall(Math.min(1.3, a.dn), dx / dt / 3, dz / dt / 3);
    return true;
  }
  if (a.dn <= 0) q.kopF = 0;
  if (s / dt > 4)
    for (const o of g.npcs)
      if (o.a && o.type !== 'joga' && o.down <= 0 && !o.x.nal && !o.latch && !['vendor', 'boss', 'hare'].includes(o.type) && dist(o, q) < 0.7) g.knock(o, (dx / dt) * 0.6, (dz / dt) * 0.6, Y.e);
  return true;
}
function yogaStart(g, e) {
  Y.e = e;
  Y.t = 0;
  Y.dal = 0;
  Y.T.x.v = String(e.team.id);
  for (const q of Y.zaci) {
    q.kopP = null;
    q.kopF = 0;
    q.ov = kopie;
  }
  // she looks at it for a while, then she joins in
  Y.T.ov = (q, dt, h) => {
    if (q.down > 0 || q.x.nal || q.pack) return false;
    if (Y.t > 11) {
      q.x.u = 1;
      return kopie(q, dt, h);
    }
    q.v = 0;
    q.face(e.pos.x, e.pos.z, dt, 5);
    if (q.a && q.a.actn !== 'sit') q.a.do('sit', 30);
    if (Y.t > 3.5 && every('jogV', 600)) q.say(TX.vzdat, { force: 1 });
    return true;
  };
}
function yogaEnd() {
  Y.e = null;
  Y.cool = 14;
  delete Y.T.x.v;
  delete Y.T.x.u;
  for (const q of [Y.T, ...Y.zaci]) {
    if (q.ov) delete q.ov;
    if (q.a && q.a.actn) q.a.actn = null;
    q.v = 0;
    if (hyp(q.pos.x - q.home.x, q.pos.z - q.home.z) > 0.8) q.bk = 1;
  }
}
const can = e => !e.x.nal && !e.x.ko && !e.x.tied && !e.x.spi;
function yogaHost(g, dt) {
  const T = Y.T;
  Y.cool -= dt;
  if (!Y.e) {
    // the place in front of the class is empty
    if (Y.cool > 0 || !(T.down > 0 || T.x.nal || T.x.tied || T.pack) || !Y.zaci.some(q => !q.pack && !q.x.nal && q.down <= 0 && !q.ov && dist(q, SP) < 9)) return;
    const e = g.ents.filter(q => q.kind === 'dog' && can(q) && dist(q, SP) < 7).sort((a, b) => dist(a, SP) - dist(b, SP))[0];
    if (e) yogaStart(g, e);
    return;
  }
  const e = Y.e,
    up = Y.zaci.filter(q => q.ov === kopie && !(q.down > 0)),
    n = up.length || 1,
    cx = up.reduce((s, q) => s + q.pos.x, 0) / n,
    cz = up.reduce((s, q) => s + q.pos.z, 0) / n;
  Y.t += dt;
  // too far from him, too far from home, or enough for today
  const lost = up.length && hyp(cx - e.pos.x, cz - e.pos.z) > 17;
  Y.dal = lost ? Y.dal + dt : 0;
  if (Y.dal > 1 || Y.t > 55 || !can(e) || !g.ents.includes(e) || hyp(cx - SPOT.x, cz - SPOT.z) > 85) yogaEnd();
}
const SP = { pos: SPOT };
// on every phone: what the leader does, the class does a moment later
function yogaShow(g, dt) {
  const id = Y.T.x.v,
    e = id === undefined ? null : dogBy(g, id);
  if (!e) {
    if (Y.buf.length) {
      Y.buf.length = 0;
      for (const q of Y.zaci) if (q.a) q.a.air = 0;
    }
    Y.haf = 0;
    return;
  }
  Y.buf.push({ t: g.time, x: e.pos.x, z: e.pos.z, yaw: e.yaw, air: e.air || 0, act: e.a.actn, dn: Math.max(0, e.down), w: e.a.spin });
  if (Y.buf.length > 90) Y.buf.shift();
  [...Y.zaci, Y.T].forEach((q, i) => {
    const a = q.a;
    if (!a || q.pack || q.x.nal || q.down > 0) return;
    if (q === Y.T && !q.x.u) return;
    const s = past(late(i));
    if (!s) return;
    a.air = s.air;
    a.spin = s.w || 0;
    if (a.actn === 'yoga' || (a.actn && !s.act)) a.actn = null;
    if (s.act && a.actn !== s.act) {
      a.do(s.act, 9);
      if (s.act === 'bark') {
        sample('haf', { x: q.pos.x, z: q.pos.z, rate: 1.05 + i * 0.09, vol: 0.55 });
        if (e.mine && !(Y.haf & (1 << i))) {
          Y.haf = (Y.haf || 0) | (1 << i);
          g.prog(e.team, 'joga');
        }
      }
    }
    a.face.jaw = s.act === 'bark' ? 0.7 : 0.05;
  });
}

// ================= the queue =================
const R = new Map(), // team -> { q: people, w: those who fell and will come back, t, st }
  LIDI = ['walker', 'tour', 'holub', 'runner', 'fet'],
  MAX = 6;
const gone = (n, quiet) => {
  if (n.fronta) {
    delete n.fronta;
    delete n.ov;
  }
  n.n = undefined;
  n.pth = null;
  if (!['walker', 'runner'].includes(n.type)) n.bk = 1;
  if (!quiet) n.v = 0.8;
};
// everybody keeps his place: he follows the back of the one in front
function stoji(n, dt, g) {
  const f = n.fronta;
  if (!f || n.down > 0 || n.x.nal || n.x.tied) return false;
  const i = f.q.indexOf(n),
    p = i > 0 ? f.q[i - 1] : f.e,
    d = dist(p, n),
    gap = i > 0 ? 0.85 : 1.15;
  // the first one stops behind his back, not in front of his nose
  let x = p.pos.x,
    z = p.pos.z;
  if (i === 0 && p.sp < 0.5) {
    x -= sin(p.yaw) * 1.2;
    z -= cos(p.yaw) * 1.2;
  }
  const at = i === 0 && p.sp < 0.5 ? n.go(x, z, clamp(d * 1.5, 1.3, 4.6), dt, 0.3) : n.go(x, z, clamp((d - gap) * 2.4, 0.5, 5.2), dt, gap + 0.12);
  if (at) n.face(p.pos.x, p.pos.z, dt, 6);
  integrate(g, n, dt);
  // nobody pushes in
  for (const o of f.q) {
    if (o === n) break;
    const q = dist(o, n);
    if (q < 0.55 && q > 0.01) {
      n.pos.x += ((n.pos.x - o.pos.x) / q) * (0.55 - q) * 0.4;
      n.pos.z += ((n.pos.z - o.pos.z) / q) * (0.55 - q) * 0.4;
    }
  }
  return true;
}
function queueHost(g, dt) {
  for (const t of g.teams) {
    const e = t.owner;
    let f = R.get(t);
    const quiet = (e.sp || 0) < 0.25 && !(e.down > 0) && !e.x.nal && !t.cart && !t.sp && e.a.mode === 'stand' && !(t === g.team0 && (g.mode || g.duel || g.tug));
    e.stojT = quiet ? (e.stojT || 0) + dt : 0;
    if (!f) {
      if (e.stojT < 9 || (e.radaN || 0) > g.time) continue;
      if (g.npcs.some(n => n.vic && n.vic.t === t) || !free(g, e, []).length) continue;
      e.radaN = g.time + 8;
      if (!g.bother('fronta', 45)) continue;
      f = { e, q: [], w: [], t: 0, nx: 0, st: 0 };
      R.set(t, f);
    }
    f.t += dt;
    // knocked over? then to the end, that is what a queue is
    for (const n of f.q.slice()) {
      if (n.ov !== stoji || !g.npcs.includes(n)) {
        f.q.splice(f.q.indexOf(n), 1);
        delete n.fronta;
      } else if (n.down > 0 || n.x.nal || n.x.tied) {
        f.q.splice(f.q.indexOf(n), 1);
        gone(n, 1);
        n.bk = 0;
        f.w.push(n);
      }
    }
    for (const n of f.w.slice())
      if (n.x.nal || n.x.tied || n.ov) f.w.splice(f.w.indexOf(n), 1);
      else if (!(n.down > 0)) {
        f.w.splice(f.w.indexOf(n), 1);
        if (dist(n, e) < 25) join(f, n);
      }
    if (f.t < 70 && e.stojT > 1 && f.q.length + f.w.length < MAX && (f.nx -= dt) < 0) {
      f.nx = 1.6 + Math.random() * 1.6;
      const n = free(g, e, f.w)[0];
      if (n) {
        join(f, n);
        const k = f.q.length;
        if (k === 2 || k === 4) setTimeout(() => n.fronta === f && every('radaL' + k, 240) && n.say(TX.rada[k === 2 ? 1 : 0], { force: 1 }), 2600);
      }
    }
    const last = f.q[f.q.length - 1];
    // he walked for too long or ran away: from the back they give up one by one
    f.st = (e.sp || 0) > 0.6 ? f.st + dt : Math.max(0, f.st - dt);
    if (last && (dist(last, e) > 16 + f.q.length * 1.5 || ((f.t > 80 || f.st > 40) && (f.off = (f.off || 0) + dt) > 1.3))) {
      f.off = 0;
      f.q.pop();
      if (!f.q.length && every('radaK', 200)) last.say(TX.konec, { force: 1 });
      gone(last);
      last.radaN = g.time + 90;
    }
    if (!f.q.length && !f.w.length && f.t > 6) {
      R.delete(t);
      e.radaN = g.time + 100;
      e.stojT = 0;
    }
  }
}
const join = (f, n) => {
  n.fronta = f;
  n.ov = stoji;
  n.pth = null;
  n.stop = 0;
  n.bk = 0;
  f.q.push(n);
};
const free = (g, e, w) => g.npcs.filter(n => n.a && LIDI.includes(n.type) && !n.quad && n.down <= 0 && !n.ov && !n.bk && !n.hon && !n.vic && !n.le && !n.latch && !n.x.nal && !n.x.tied && !(n.sunk > 0) && !w.includes(n) && !(n.radaN > g.time) && dist(n, e) < 32).sort((a, b) => dist(a, e) - dist(b, e));

// ================= the runner =================
const pv = V3();
function runnerShow(g, n) {
  const a = n.a;
  if (!a || a.bezi) return;
  a.bezi = 1;
  const u = a.update;
  a.update = function (dt) {
    // talking, standing in a queue, stuck in a hole or tied to a tree: the legs run
    const lies = n.down > 0 && !n.x.nal && !n.rag && !(a.mode === 'fall' && a.modeT < 0.28);
    if (lies || n.x.nal) {
      a.v = 5.2;
      if (a.mode !== 'stand') a.setMode('stand');
    } else if (a.mode === 'stand') a.v = Math.max(a.v, 3);
    u.call(a, dt);
    if (!lies) return;
    // on his side he runs round and round like a clock
    n.toc = (n.toc ?? n.yaw) + dt * 4.6;
    lay(a, pv.set(n.pos.x, g.W.height(n.pos.x, n.pos.z), n.pos.z), n.toc, 0, 1);
    if (every('beh' + n.i, 0.16)) {
      g.parts.dust(n.pos.x - sin(n.toc) * 0.8, n.pos.z - cos(n.toc) * 0.8, 1, undefined, 0.8);
      fx('krokT', { x: n.pos.x, z: n.pos.z, vol: 0.4 });
    }
  };
}

export default {
  id: 'pravidla',
  order: 18,
  islands: ['park'],
  init(g) {
    yogaInit(g);
  },
  host(g, dt) {
    if (g.paused) return;
    if (Y.T) yogaHost(g, dt);
    queueHost(g, dt);
  },
  step(g, dt) {
    if (Y.T) {
      // the park went to another phone in the middle of a lesson
      if (g.simHost() && !Y.e && Y.T.x.v !== undefined) yogaEnd();
      if (!g.simHost()) Y.e = null;
      yogaShow(g, dt);
    }
    if (!g.simHost() && R.size) {
      for (const f of R.values()) for (const n of f.q) gone(n, 1);
      R.clear();
    }
    for (const n of g.npcs)
      if (n.type === 'runner') {
        runnerShow(g, n);
        if (!(n.down > 0)) n.toc = undefined;
      }
  },
  msg: {
    haf(g) {
      if (g.simHost()) haf(g);
    },
  },
  on: {
    // a loud bark next to her and the teacher sits down on the grass. Now there is nobody in front of the class
    bark({ e }, g) {
      if (!Y.T || !e || e.kind !== 'dog' || dist(e, SP) > 6) return;
      g.simHost() ? haf(g) : g.send({ k: 'pravidla:haf' });
    },
  },
};
function haf(g) {
  if (!Y.e && Y.cool < 0 && !(Y.T.down > 0) && !Y.T.pack && !Y.T.x.nal) g.knock(Y.T, 1.2, 1.2, null);
}
if (typeof window !== 'undefined') window.PR = { Y, R };
