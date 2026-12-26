// Body and game feel: everybody who gets hit really flies (g.launch), and every blow is felt (g.juice, in telo/juice.js).
// The joke is the fall. The line comes only when he sits again, calmly, about something else, and most of the time not at all.
import { fx, sample, every } from '../audio.js';
import { G, clamp } from '../actors.js';
import { take, give } from '../telo/rag.js';
import { juiceInit, juiceStep, juiceOn } from '../telo/juice.js';
import { TEXT } from '../telo/text.js';
const { sin, cos, abs, min, max, hypot, atan2 } = Math;
const CALM = { cop: 1, statue: 1, vendor: 1, joga: 1 };
const P = { x: 0, y: 0, z: 0 };
const flying = [],
  rising = [];
const mineIs = (g, b) => (b.team ? b.mine : g.simHost());
const human = b => !b.a.H.B;
// ---------- the flight ----------
const api = {
  // n = person, animal or player. Metres per second. o: spin (forward turns, radians per second), by, hold (stays down at least), style, quiet (do not tell the others)
  launch(n, vx, vy, vz, o = {}) {
    if (!isFinite(vx + vy + vz)) return 0;
    if (!n || n.type === 'hare' || n.carried || n.ballT !== undefined || n.sunk > 0 || n.latch) return false;
    if (n.x && (n.x.nal || n.x.tied)) return false; // lies in the cart, or is tied up
    // a bullet is faster than a body
    const q0 = hypot(vx, vz);
    if (q0 > 13) {
      vx *= 13 / q0;
      vz *= 13 / q0;
    }
    vy = min(vy, 9);
    if (n.rag) {
      // hit again in the air: he flies on
      const r = n.rag;
      if (r.t < 0.12 || r.mode !== 'let') return false;
      r.push(vx * 0.8, max(vy, 1.5), vz * 0.8);
      r.bn = 0;
      r.rest = 0;
      if (!o.quiet) this.tellLaunch(n, vx, vy, vz, o);
      return true;
    }
    if (!o.quiet) this.tellLaunch(n, vx, vy, vz, o);
    if (n.team) {
      n.run = 0;
      n.thr = null;
      n.pant = 0;
      n.a.spin = 0;
      n.a.tumble = 0;
      n.a.actn = null;
      if (n.a.mode && n.a.mode !== 'stand') n.a.setMode('stand');
    }
    n.v = n.vx = n.vz = 0;
    n.down = 1;
    const k = rising.indexOf(n);
    if (k >= 0) rising.splice(k, 1);
    if (!n.a) {
      // too far to be drawn here, only his place matters
      const s = hypot(vx, vz),
        D = (s * 2 * max(vy, 0)) / 11.5 + (s * s) / 18;
      n.down = 3;
      if (s > 0.1) {
        n.vx = (vx / s) * D * 3;
        n.vz = (vz / s) * D * 3;
      }
      return true;
    }
    n.a.stage = null;
    if (n.a.act !== undefined) n.a.act = null;
    const id = n.i ?? n.team.id.length + (n.kind === 'dog' ? 1 : 3);
    const r = take().start(this, n, vx, vy, vz, {
      ...o,
      quick: !!n.team,
      style: o.style ?? (CALM[n.type] ? 3 : n.team ? 0 : [0, 2, 1, 0, 3, 0, 2][abs(id | 0) % 7]),
    });
    if (flying.length > 24) this.ragOff(flying[0]);
    flying.push(n);
    r.boss = !!mineIs(this, n);
    // the glass of a bystander is gone for a moment, his voice is not
    if (human(n) && r.style !== 3) fx('au', { x: n.pos.x, z: n.pos.z, vol: 0.32, p: n.def.sex === 'f' ? 1.7 : 0.9 + (abs(id | 0) % 5) * 0.08 });
    this.emit('letí', { n, by: o.by });
    return true;
  },
  tellLaunch(n, vx, vy, vz, o) {
    if (!this.net) return;
    const r = v => Math.round(v * 100) / 100;
    this.send({ k: 'telo:launch', i: n.team ? [n.team.id, n.kind] : n.i, v: [r(vx), r(vy), r(vz)], p: [r(n.pos.x), r(n.pos.z), r(n.yaw)], s: o.spin === undefined ? null : r(o.spin), h: o.hold || 0, y: o.style });
  },
  // stops the flight where it is (he was removed, carried away, moved to another island)
  ragOff(b) {
    const i = flying.indexOf(b),
      r = b.rag;
    if (i >= 0) flying.splice(i, 1);
    if (!r) return;
    b.rag = null;
    b.ragEnd = this.time;
    if (b.a && b.a.rag === r) b.a.rag = null;
    b.air = 0;
    b.vy = 0;
    give(r);
  },
  bushAt(x, z) {
    for (const b of bushes(this.W)) if (hypot(b.x - x, b.z - z) < b.r * 0.85) return b;
    return null;
  },
  // ---------- what the ground, the tree and the bush say to it ----------
  thud(r, s, wall) {
    const p = r.c,
      k = clamp(s / 9);
    P.x = p.x;
    P.y = r.gy + (wall ? 0.8 : 0.05);
    P.z = p.z;
    this.juice(r.bn || wall ? 'odraz' : 'dopad', P, 0.35 + k * 0.65, r.b, r.by);
    if (!wall && r.surf === 'trava' && s > 5) this.decals.add(p.x, p.z, 0.24 + k * 0.2, [0.32, 0.24, 0.13], 0.5, 25);
  },
  scrape(r, s) {
    const id = r.b.i ?? r.b.team.id + r.b.kind;
    if (every('sc' + id, 0.07)) this.parts.dust(r.c.x, r.c.z, 1, this.dirt(r.b.pos), 0.7 + s * 0.09);
    if (s > 3 && every('scs' + id, 0.42)) fx('smyk', { x: r.c.x, z: r.c.z, vol: 0.35 });
  },
  squeak(r, u) {
    fx('vrz', { x: r.c.x, z: r.c.z, vol: 0.5, p: 0.8 + u * 0.35 });
  },
  plop(r) {
    P.x = r.hx;
    P.y = r.gy + 0.1;
    P.z = r.hz;
    fx('plop', { x: r.hx, z: r.hz, vol: 0.8 });
    this.parts.burst(P, 10, this.dirt(r.b.pos), { v: 1.6, up: 3, s: 0.05 });
    this.decals.add(r.hx, r.hz, 0.2, [0.2, 0.14, 0.08], 0.75, 60);
  },
  rustle(q, n, x = q.x, y = q.y + q.h * 0.5, z = q.z) {
    P.x = x;
    P.y = y;
    P.z = z;
    fx('sust', { x: q.x, z: q.z, vol: 0.5 });
    this.parts.burst(P, n, [0.3, 0.52, 0.18], { v: 2.2, up: 2, s: 0.055, g: 4 });
  },
  stuck(r, m, c) {
    const q = r.q;
    if (m === 'splat') {
      P.x = q.x + q.nx * (q.r + 0.1);
      P.y = r.gy + q.y;
      P.z = q.z + q.nz * (q.r + 0.1);
      this.juice('placka', P, 1, r.b, r.by);
      // the tree answers with leaves, they keep falling while he slides
      if (q.tree)
        for (let i = 0; i < 14; i++) {
          const a = i * 2.4,
            d = 0.4 + (i % 5) * 0.3;
          this.parts.add(q.x + sin(a) * d, r.gy + 3.2 + (i % 4) * 0.35, q.z + cos(a) * d, sin(a) * 0.4, -0.2, cos(a) * 0.4, { c: [0.36 + (i % 3) * 0.08, 0.58, 0.16], s: 0.055, g: 1.1, drag: 0.6, d: 2.4 + (i % 4) * 0.3, spin: 6 });
        }
      if (r.b.team === this.team0) this.prog(r.b.team, 'strom');
    } else if (m === 'ker') {
      this.rustle(q, 14, c.x, c.y, c.z);
      this.juice('ker', c, 0.6, r.b, r.by);
    } else {
      P.x = r.hx;
      P.y = r.gy;
      P.z = r.hz;
      fx('zapich', { x: r.hx, z: r.hz, vol: 0.9 });
      this.juice('dopad', P, 0.9, r.b, r.by);
    }
  },
};
// every bush of the island, found once
let bW = null,
  bL = [];
const bO = [];
function bushes(W) {
  if (bW === W) return bL;
  bW = W;
  bL = (W.tr || []).filter(t => t.k === 7);
  for (const b of bL) for (const o of W.near(b.x, b.z, 0.02, bO)) if (abs(o.x - b.x) + abs(o.z - b.z) < 0.01) o.bush = 1;
  return bL;
}
// ---------- after the fall ----------
function land(g, b) {
  const r = b.rag,
    a = b.a,
    hum = human(b),
    quad = a.kind === 'quad',
    back = r.fw.y > 0.1,
    sat = r.sat;
  r.sat = 0;
  let ux = r.up.x,
    uz = r.up.z;
  if (!hum) {
    // a real dog looks where his chest is
    ux = r.fw.x;
    uz = r.fw.z;
  } else if (sat) {
    ux = r.fw.x;
    uz = r.fw.z;
  } else if (back) {
    ux = -ux;
    uz = -uz;
  }
  const yaw = hypot(ux, uz) > 0.05 ? atan2(ux, uz) : b.yaw,
    k = hum && quad ? 0.3 : 0,
    leaves = r.leaves;
  b.pos.x = r.c.x + sin(yaw) * k;
  b.pos.z = r.c.z + cos(yaw) * k;
  const by = r.by,
    D = hypot(r.slide, r.top);
  g.W.collide(b.pos, 0.26);
  b.pos.y = g.W.height(b.pos.x, b.pos.z);
  b.yaw = yaw;
  b.v = b.vx = b.vz = 0;
  r.leaves = 0;
  g.ragOff(b);
  a.yaw = a.lastYaw = yaw;
  a.air = 0;
  a.pos.copy(b.pos);
  const pl = !!b.team,
    x = b.x || {};
  if (!mineIs(g, b)) b.net && (b.net.t = 0);
  if (x.ko || x.mrtvej) {
    b.down = max(b.down, 0.3);
    return;
  }
  b.up = !hum ? [0.28, 0] : quad ? [back || sat ? 0.5 : 0.12, 0.2] : sat ? [pl ? 0.55 : 1.5, pl ? 0.35 : 0.5] : back ? [pl ? 0.45 : 1.25, pl ? 0.35 : 0.5] : [0.02, pl ? 0.5 : 0.7];
  b.upT = 0;
  b.upN = 0;
  b.say_ = pl ? 0 : 0.6;
  b.by_ = by;
  b.D_ = D;
  a.stage = b.up[0] > 0.1 ? 'dazed' : 'zvedni';
  b.down = b.up[0] + b.up[1];
  if (leaves) b.leaves = 60;
  if (b.type === 'statue') b.st = 'run';
  rising.push(b);
}
const said = new Map();
function rise(g, dt) {
  for (let i = rising.length - 1; i >= 0; i--) {
    const b = rising[i],
      a = b.a;
    if (!a || b.rag) {
      rising.splice(i, 1);
      continue;
    }
    b.upT += dt;
    b.down = max(0.01, b.up[0] + b.up[1] - b.upT);
    a.stage = b.upT < b.up[0] ? 'dazed' : b.upT < b.up[0] + b.up[1] && a.kind === 'biped' ? 'zvedni' : null;
    if (b.say_ > 0 && (b.say_ -= dt) <= 0) speak(g, b);
    if (b.upT < b.up[0] + b.up[1]) continue;
    b.down = 0;
    a.stage = null;
    if (a.H.B) a.do('shake', 0.7);
    rising.splice(i, 1);
  }
}
// one calm sentence. Every line once in twenty minutes, one at a time, and mostly silence
function speak(g, b) {
  const o = { n: b, by: b.by_, m: b.D_ };
  g.emit('vstal', o);
  if (o.done || !human(b) || !g.simHost() || (b.i || 0) % 5 > 2) return;
  if (g.me.dist?.(b) > 14 || !every('telorec', 5)) return;
  const own = TEXT[b.type] || [],
    all = [...own, ...TEXT.vsichni];
  const l = all.find((t, i) => !(said.get(t) > g.time) && (i + (b.i || 0)) % 2 === 0) || all.find(t => !(said.get(t) > g.time));
  if (!l) return;
  said.set(l, g.time + 1200);
  b.say(l, { force: 1 });
}
// ---------- domino ----------
function domino(g, b, r) {
  const s = hypot(r.cv.x, r.cv.z);
  if (s < 2.3 || r.mode !== 'let' || r.c.y - r.gy > 1.7) return;
  const hit = n => {
    if (n === b || n.rag || n.down > 0 || n.latch || n.carried || !n.a || n.type === 'hare' || n.type === 'vendor') return false;
    const dx = n.pos.x - r.c.x,
      dz = n.pos.z - r.c.z,
      d = hypot(dx, dz);
    // the length of a falling man reaches further than his belly
    return d < 0.68 && dx * r.cv.x + dz * r.cv.z > -0.1;
  };
  for (const n of g.npcs)
    if (hit(n)) {
      const k = max(3.2, s * 0.78) / s;
      g.knock(n, r.cv.x * k, r.cv.z * k, r.by);
      fx('bouch', { x: n.pos.x, z: n.pos.z, vol: 0.5 });
      r.slowed = 1;
    }
  for (const e of g.ents)
    if (e !== r.by && hit(e) && !e.thr && !e.team.sp && r.t > 0.05) {
      g.launch(e, r.cv.x * 0.7, 1.4 + s * 0.2, r.cv.z * 0.7, { by: b.team ? b : null });
      r.slowed = 1;
    }
  if (r.slowed) {
    r.slowed = 0;
    r.slow(0.86);
  }
}
export default {
  id: 'telo',
  order: 10,
  init(g) {
    Object.assign(g, api);
    juiceInit(g);
    bushes(g.W);
  },
  step(g, dt) {
    if (g.W !== bW) bushes(g.W);
    for (let i = flying.length - 1; i >= 0; i--) {
      const b = flying[i];
      if (!b) continue;
      const r = b.rag;
      if (!r || !b.a || b.a.rag !== r) {
        g.ragOff(b);
        flying.splice(i, 1);
        continue;
      }
      if (b.thr || (b.kind === 'dog' && b.team && b.team.sp)) {
        // the owner has already swung him again
        g.ragOff(b);
        b.down = 0;
        continue;
      }
      // the thumb is obeyed even in the air
      if (b.team && b.mine && b.in.m > 0.1 && r.mode === 'let') r.push(b.in.x * dt * (r.gr > 0 ? 3 : 5), 0, b.in.z * dt * (r.gr > 0 ? 3 : 5));
      // the leash pulls
      if (b.vx || b.vz) {
        const s = hypot(b.vx, b.vz),
          k = min(1, 6 / s);
        r.push(b.vx * k, 0, b.vz * k);
        b.vx = b.vz = 0;
      }
      r.step(dt);
      b.down = max(0.4, r.hold - r.t);
      if (b.type === 'havet') b.air = max(0, r.c.y - r.gy - 0.3); // so that a beast in the air can be aimed at where it is seen
      if (b.team) {
        b.air = max(0, r.c.y - r.gy - 0.5);
        b.sp = hypot(r.cv.x, r.cv.z);
      }
      if (r.boss) domino(g, b, r);
      if (r.done) land(g, b);
    }
    rise(g, dt);
    juiceStep(g, dt);
  },
  msg: {
    launch(g, o) {
      const n = Array.isArray(o.i) ? g.teams.find(t => t.id === o.i[0])?.[o.i[1]] : g.npcBy(o.i);
      if (!n) return;
      if (!n.rag && n.a && hypot(o.p[0] - n.pos.x, o.p[1] - n.pos.z) < 5 && !(n.team && n.mine)) {
        n.pos.x = o.p[0];
        n.pos.z = o.p[1];
        n.yaw = o.p[2];
      }
      if (n.type === 'statue') n.st = 'run';
      g.launch(n, o.v[0], o.v[1], o.v[2], { quiet: 1, spin: o.s ?? undefined, hold: o.h, style: o.y ?? undefined });
    },
  },
  on: juiceOn,
};
