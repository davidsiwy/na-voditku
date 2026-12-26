// Aunt Jarmila, light as a feather. You blow up and hang on the leash like a balloon, your friend holds the string.
// Then the wind comes: he holds on and you both fly, or he lets go and you fly alone. At the end the air goes out of you.
import { pal, dst, hyp, vlajka, drzi, zvuk, damp, V3, fx, sample } from './spol.js';
import { every } from '../audio.js';
import { TX } from './texty.js';
const MISTA = [[300, 78], [246, 86], [124, -64], [45, 22], [349, 76], [398, 34], [-150, 71], [8, -10], [344, 61]];
// the wind always carries you into the middle of something
const cil = (g, e) => {
  let b = null,
    bd = 80;
  for (const [x, z] of MISTA) {
    const d = hyp(x - e.pos.x, z - e.pos.z);
    if (d > 28 && d < bd) {
      bd = d;
      b = { x, z };
    }
  }
  if (!b)
    for (const n of g.npcs) {
      const d = dst(n, e);
      if (n.type !== 'fet' && !n.quad && d > 18 && d < bd) {
        bd = d;
        b = { x: n.pos.x, z: n.pos.z };
      }
    }
  const w = g.wind?.() || { x: Math.sin(g.time * 0.01), z: Math.cos(g.time * 0.01) };
  return b || { x: e.pos.x + w.x * 50, z: e.pos.z + w.z * 50 };
};
const posun = (g, e, x, z) => {
  e.pos.x += x;
  e.pos.z += z;
  g.W.collide(e.pos, e.sizeR, e.air > 0.6 ? 1.6 : 0);
  e.pos.y = g.W.height(e.pos.x, e.pos.z);
};
export default {
  D: [4, 28, 14, 5],
  start(g, e, s) {
    s.kx = s.kz = 0;
  },
  konec(g, e) {
    vlajka(e, 'gu', 0);
  },
  // my own body, every frame
  step(g, e, s, dt) {
    const t = e.team,
      p = pal(e),
      L = t.leash.L;
    if (e.a.mode === 'drag') e.a.setMode('stand');
    if (s.ph === 1) {
      // every step lifts him a little more than it should
      if (e.in.m > 0.3 && e.air <= 0 && !e.down) {
        e.vy = 1.2 + s.t * 0.55;
        fx('boing', { x: e.pos.x, z: e.pos.z, vol: 0.12 + s.t * 0.05 });
      } else if (e.air > 0) e.vy += 6 * dt;
      return;
    }
    if (s.ph === 4) return this.vyfuk(g, e, s, dt);
    if (e.down > 0) e.down = Math.min(e.down, 0.2);
    if (s.ph === 2 && !s.piv) {
      // beer is lighter than air too now
      s.piv = 1;
      if (e.kind === 'owner') t.beer *= 0.45;
      zvuk(g, 'dech', e.pos, { vol: 0.8, rate: 0.7 });
    }
    e.slow = 0.5;
    if (e.run === 2) {
      e.run = 0;
      e.pant = 0.5;
    }
    let vx = s.kx,
      vz = s.kz,
      h = 0;
    s.kx *= Math.exp(-1.1 * dt);
    s.kz *= Math.exp(-1.1 * dt);
    const d = dst(e, p),
      top = t.on ? Math.sqrt(Math.max(0.3, L * L - Math.min(d, L * 0.92) ** 2)) * 0.86 + (p.air || 0) : 6;
    h = Math.min(top, 5.2);
    if (s.ph === 3) {
      s.to ||= cil(g, e);
      const dx = s.to.x - e.pos.x,
        dz = s.to.z - e.pos.z,
        l = hyp(dx, dz) || 1;
      if (s.t < 2.2) vlajka(e, 'gu', 1);
      else {
        vlajka(e, 'gu', 2);
        const v = Math.min(1, (s.t - 2.2) * 0.8) * (t.on ? 5.4 : 6.6);
        vx += (dx / l) * v;
        vz += (dz / l) * v;
        h = 5.4;
        if (l < 2.5) g.tetaFaze(e, 4);
      }
      s.wx = dx / l;
      s.wz = dz / l;
    }
    if (g.tug && g.tug.e === e) h = 0;
    h += Math.sin(g.time * 1.7) * 0.16;
    e.air = Math.max(0.02, damp(e.air, h, s.ph === 3 ? 1.6 : 1.1, dt));
    e.vy = 0.36; // cancels one frame of gravity
    // the string
    if (t.on) {
      const D3 = hyp(d, e.air - (p.air || 0) - 0.9),
        k = Math.max(0, D3 - L * 0.95) * 5;
      vx += ((p.pos.x - e.pos.x) / (d || 1)) * k;
      vz += ((p.pos.z - e.pos.z) / (d || 1)) * k;
    }
    posun(g, e, vx * dt, vz * dt);
  },
  vyfuk(g, e, s, dt) {
    vlajka(e, 'gu', 0);
    const T = 2.5;
    if (s.t < T) {
      s.h0 ??= Math.max(1.4, e.air);
      s.a0 ??= Math.atan2(s.wx || 1, s.wz || 0);
      const k = s.t / T,
        a = s.a0 + Math.sin(s.t * 6) * 1.5 + s.t * 2.6,
        v = 8 * (1 - k * 0.5);
      e.yaw = a;
      e.v = e.kind === 'dog' ? 9 : 5;
      e.air = Math.max(0.05, s.h0 * (1 - k * k) + Math.sin(s.t * 9) * 0.6 * (1 - k));
      e.vy = 0.36;
      posun(g, e, Math.sin(a) * v * dt, Math.cos(a) * v * dt);
      s.va = a;
    } else if (!s.dole) {
      s.dole = 1;
      e.air = e.vy = 0;
      e.naf = 0;
      g.fall(e, 1.5, Math.sin(s.va || 0) * 3.5, Math.cos(s.va || 0) * 3.5);
      g.bowl(e, 7);
      if (e.kind === 'owner') e.v = 6;
    }
  },
  // the friend with the string, on his phone
  parta(g, p, e, tr, dt) {
    const t = p.team,
      gu = e.x.gu;
    if (t.on && p.a.mode === 'drag') p.a.setMode('stand');
    if (p.ctl === 'bot') {
      // the robot grabs the leash half a second later
      p.b.dl = gu ? (p.b.dl || 0) + dt : 0;
      vlajka(p, 'dr', p.b.dl > 0.5 ? 1 : 0);
    }
    if (tr.ph === 3 && gu === 2 && t.on && p.down <= 0) {
      if (drzi(g, p)) {
        p.b.pu = 0;
        p.b.vz = 1;
        const dx = e.pos.x - p.pos.x,
          dz = e.pos.z - p.pos.z,
          d = hyp(dx, dz) || 1,
          k = Math.max(0, d - 1.1) * 3.2;
        p.air = damp(Math.max(0.03, p.air), Math.max(0.7, e.air - t.leash.L * 0.8), 2.2, dt);
        p.vy = 0.36;
        p.run = 0;
        p.slow = 0.5;
        posun(g, p, (dx / d) * k * dt, (dz / d) * k * dt);
        p.yaw = Math.atan2(dx, dz);
      } else {
        p.b.pu = (p.b.pu || 0) + dt;
        if (p.b.pu > (p.b.vz ? 0.25 : 1.1)) {
          p.b.pu = 0;
          g.setLeash(t, false);
          g.emit('pop', { t });
        }
      }
    }
    if (p.b.vz && p.air <= 0) {
      p.b.vz = 0;
      g.fall(p, 1.3, Math.sin(p.yaw) * 3, Math.cos(p.yaw) * 3);
      g.bowl(p, 6);
    }
  },
  act(g, me, p) {
    // my friend is the balloon and the wind is coming
    if (p.x.gu && me.team.on) return { i: '✊', n: 'DRŽET', pri: 9, hold: 1, f: () => (me.dr = g.time) };
    return null;
  },
  // what everybody sees and hears
  vidi(g, e, tr, dt) {
    const near = e.dist(g.cam.p) < 45;
    e.naf = damp(e.naf || 0, [0, 0.35, 1.45, 1.6, 0][tr.ph], tr.ph === 4 ? 2 : 1.5, dt);
    e.a.face.bulge = Math.max(e.a.face.bulge, tr.ph > 1 ? 0.5 : 0.2);
    if (!near) return;
    if (tr.ph === 2 && e.kind === 'owner' && tr.t < 2.6 && every('jpiv' + e.team.id, 0.07)) {
      const m = e.team.mug.position;
      g.parts.add(m.x, m.y + 0.12, m.z, (Math.random() - 0.5) * 0.3, 0.9, (Math.random() - 0.5) * 0.3, { c: [0.95, 0.62, 0.12], glow: 0.3, s: 0.03, g: -0.8, d: 2.6 });
    }
    const gu = e.x.gu;
    if (gu) {
      if (every('jvit', 1.1)) sample('vitr', { x: e.pos.x, z: e.pos.z, vol: gu === 2 ? 1 : 0.6, rate: 1.5 });
      if (every('jlis', gu === 2 ? 0.05 : 0.12)) {
        // leaves show where it blows
        const c = g.cam.p,
          to = tr.to || { x: e.pos.x + Math.sin(e.yaw), z: e.pos.z + Math.cos(e.yaw) },
          a = Math.atan2(to.x - e.pos.x, to.z - e.pos.z),
          r = (Math.random() - 0.5) * 9;
        const x = (c.x + e.pos.x) / 2 - Math.sin(a) * 4 + Math.cos(a) * r,
          z = (c.z + e.pos.z) / 2 - Math.cos(a) * 4 - Math.sin(a) * r;
        g.parts.add(x, g.W.height(x, z) + 0.3 + Math.random() * 3.5, z, Math.sin(a) * 9, 0.6, Math.cos(a) * 9, { c: [0.62, 0.42, 0.1], s: 0.045, g: 0.3, d: 1, spin: 12 });
      }
      if (gu === 1 && !e.vl) {
        e.vl = 1;
        const n = g.npcs.find(q => q.a && !q.quad && q.type !== 'fet' && dst(q, e) < 14);
        n && n.say(TX.leti);
      }
    } else e.vl = 0;
    if (tr.ph === 4 && tr.t < 2.5) {
      if (every('jprd' + e.team.id + e.kind, 0.3)) fx('prd', { x: e.pos.x, z: e.pos.z, vol: 1 });
      if (every('jprp', 0.03)) {
        const r = e.a.neck((e.jv ||= V3()));
        g.parts.add(r.x, r.y - 0.2, r.z, -Math.sin(e.yaw) * 4, 0, -Math.cos(e.yaw) * 4, { c: [0.95, 0.93, 0.88], s: 0.08, grow: 0.4, g: -0.2, d: 0.6 });
      }
    }
  },
  // bark in the air and you are a rocket for a moment
  haf(g, e, s) {
    if (s.ph !== 2 && s.ph !== 3) return;
    s.kx -= Math.sin(e.yaw) * 3.6;
    s.kz -= Math.cos(e.yaw) * 3.6;
  },
};
