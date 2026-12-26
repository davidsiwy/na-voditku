// They turned round. You stay exactly as you were, in the middle of a step, and the body wants to fall over.
// The stick does not walk now, it leans you. Standing calmly is safe, whoever ran has to balance. No dice anywhere.
import { clamp } from '../actors.js';
const hyp = Math.hypot,
  GRACE = 0.35;
export function begin(g, box) {
  for (const e of g.ents) {
    if (!e.mine || e.down > 0 || e.thr || e.team.sp || e.team.cart || e.x.kl || e.air > 0.25 || g.hidden(e) === 1) continue;
    if (hyp(e.pos.x - box.x, e.pos.z - box.z) > 45) continue;
    const v = Math.min(7, hyp(e.vx, e.vz)),
      ux = v > 0.2 ? e.vx / hyp(e.vx, e.vz) : 0,
      uz = v > 0.2 ? e.vz / hyp(e.vx, e.vz) : 0;
    e.nk = { t: 0, v: e.v, x: ux * v * 0.045, z: uz * v * 0.045, a: ux * v * 0.13, b: uz * v * 0.13 };
  }
}
export function end(g) {
  for (const e of g.ents) {
    e.nk = null;
    if (e.mine && e.x.nx !== undefined) {
      delete e.x.nx;
      delete e.x.nz;
      delete e.x.nv;
    }
  }
}
// before the bodies move: the stick belongs to the balance
export function hold(g, e, dt) {
  {
    const I = e.in;
    e.kin = null;
    if (e.x.kr || e.held > g.time) {
      e.kin = { x: I.x, z: I.z, m: I.m };
      I.m = 0;
      I.run = false;
    }
    const n = e.nk;
    if (!n || !e.mine) return;
    if (e.x.kr) {
      // sitting in a bush is fine, walking with it is not
      if (e.kin && e.kin.m > 0.45 && (n.t += dt) > GRACE + 0.15 && e.ctl === 'me') fail(g, e, 'ker');
      e.kin && (e.kin.m = 0);
      return;
    }
    n.t += dt;
    let px = I.x * I.m,
      pz = I.z * I.m;
    if (e.ctl === 'bot') {
      px = clamp(-n.x * 5 - n.a * 1.5, -1, 1);
      pz = clamp(-n.z * 5 - n.b * 1.5, -1, 1);
    } else if (n.t < GRACE) px = pz = 0;
    I.m = 0;
    I.run = false;
    const mate = e.kind === 'owner' ? e.team.dog : e.team.owner,
      w = (e.kind === 'owner' ? 5 : 2.8) * (1 + 1.6 * (e.drunk || 0)) * (e.dist(mate) < 1.1 && !(mate.down > 0) ? 0.45 : 1);
    n.a += (w * n.x + 9 * px - 2.5 * n.a) * dt;
    n.b += (w * n.z + 9 * pz - 2.5 * n.b) * dt;
    n.x += n.a * dt;
    n.z += n.b * dt;
    e.x.nx = Math.round(n.x * 20) / 20;
    e.x.nz = Math.round(n.z * 20) / 20;
    e.x.nv = Math.round(n.v * 10) / 10;
    const l = hyp(n.x, n.z);
    if (l > 1) {
      e.nk = null;
      delete e.x.nx;
      g.fall(e, 0.9, (n.x / l) * 2, (n.z / l) * 2);
      fail(g, e, 'hnul');
    }
  }
}
function fail(g, e, how) {
  e.nk = null;
  g.pol.up('hnul', { d: e.kind === 'dog' ? 1 : 0, how });
}
// the pose: time stands still, only the lean goes on
export function wrapPose(g) {
  const p0 = g.pose;
  g.pose = function (e, dt) {
    const a = e.a,
      n = e.nk && e.nk.x !== undefined ? e.nk : e.x.nx !== undefined ? { x: e.x.nx, z: e.x.nz, v: e.x.nv, t: 1 } : null;
    if (!n || e.x.kr) {
      return p0.call(this, e, dt);
    }
    const own = Object.hasOwn(a, 'update'),
      u = a.update;
    a.update = d => {
      a.v = n.v;
      const j = Math.sin(this.time * 31) * 0.03 * Math.min(1, hyp(n.x, n.z) * 2);
      if (a.kind === 'biped') a.lean.set(n.x * 0.62 + j, a.lean.y || 0, n.z * 0.62 - j);
      else {
        const c = Math.cos(e.yaw),
          s = Math.sin(e.yaw);
        a.rollA = clamp((n.x * c - n.z * s) * -0.7 + j, -0.8, 0.8);
        a.pitch = clamp(-(n.x * s + n.z * c) * 0.5, -0.6, 0.6);
      }
      a.face.bulge = 1;
      a.face.jaw = 0.02;
      u.call(a, n.t < 0.12 ? d : 0.0001);
    };
    p0.call(this, e, dt);
    if (own) a.update = u;
    else delete a.update;
  };
}
