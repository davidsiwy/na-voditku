// Rek, the police dog: another man on all fours. He does not look, he follows the smell of where you walked,
// and Vomáčka hangs on his leash, bush and all. Runs only on the phone that moves the people.
// What ends the smell: a sausage (he gets a cold), water, something left on the grass, and being carried in a bush.
const hyp = Math.hypot,
  SPEED = 5.5,
  ROPE = 2.4,
  FOOD = ['parek', 'steak', 'miska', 'burt', 'klobasa'];
export const KDO_REK = {
  k: 'rek',
  i: 1903,
  def: 'cop_rek',
  od: 3,
  // Vomáčka comes with him, unless somebody is just looking at that bush
  come(g, H, n, op) {
    n.tt = 0;
    n.cold = 0;
    const b = g.npcs.find(q => q.type === 'cop' && q.o.k === 'ker');
    if (b && !g.pol.watched() && op.on.includes('ker')) b.pos.set(n.pos.x - Math.sin(n.yaw) * 1.6, n.pos.y, n.pos.z - Math.cos(n.yaw) * 1.6);
  },
};
export const hasScent = (g, H) => {
  const n = g.npcs.find(q => q.type === 'cop' && q.o.k === 'rek');
  return !!n && !n.x.off && H.op.on.includes('rek') && g.time > (n.cold || 0) && n.down <= 0 && !!H.tr && H.tr.length > 0;
};
// crumbs of smell behind both of them. In a carried bush the feet do not smell
export function smell(g, H, T) {
  const L = (H.tr ||= []);
  if (g.time < (H.noSmell || 0)) return;
  for (const e of T) {
    if (e.x.kr || e.thr || e.air > 0.6) continue;
    const c = e.crumb;
    if (c && c.op === H.op && hyp(c.x - e.pos.x, c.z - e.pos.z) < 1.3) continue;
    L.push((e.crumb = { x: e.pos.x, z: e.pos.z, t: g.time, op: H.op }));
    if (L.length > 90) L.shift();
  }
}
export function water(g, H) {
  if (!H.op) return;
  H.tr = [];
  H.noSmell = g.time + 12;
  H.dry = 1;
}
// the next crumb he has to run to
function next(n, L) {
  if (!n.tt) {
    // he picks the trail up where it is closest
    let b = null,
      d = 1e9;
    for (const c of L) {
      const k = hyp(c.x - n.pos.x, c.z - n.pos.z);
      if (k < d) {
        d = k;
        b = c;
      }
    }
    if (b) n.tt = b.t - 0.01;
  }
  for (let i = L.length - 1; i >= 0; i--)
    if (L[i].t > n.tt && hyp(L[i].x - n.pos.x, L[i].z - n.pos.z) < 1.5) {
      n.tt = L[i].t;
      break;
    }
  return L.find(c => c.t > n.tt);
}
export const roleRek = A => (n, dt, g, op) => {
  const H = g.pol.H;
  n.x.zr = 0;
  if (g.time < (n.dech || 0) || g.time < (n.cold || 0)) {
    // a cold: he sits, blows his nose and confirms that nobody is here
    n.v = 0;
    n.x.zr = 3;
    if (n.cold - g.time < 10) A.line(g, n, 'rekParek', { gap: 20 });
    return;
  }
  // a sausage is a sausage
  const f = g.foods.find(q => !q.no && FOOD.includes(q.k) && hyp(q.pos.x - n.pos.x, q.pos.z - n.pos.z) < 7);
  if (f) {
    if (n.stuck > 3) f.no = 1; // it lies where he cannot get
    if (A.steer(g, n, f.pos.x, f.pos.z, SPEED, dt, 0.7)) {
      g.eatFood(f, n);
      n.x.zr = 2;
      n.cold = g.time + 13;
      n.tt = 0;
      H.tr = [];
    }
    return;
  }
  // and something left on the grass is an important document, each one once
  const p = g.poops.find(q => !q.rek && hyp(q.pos.x - n.pos.x, q.pos.z - n.pos.z) < 4.5);
  if (p) {
    if (n.stuck > 3) p.rek = 1;
    if (A.steer(g, n, p.pos.x, p.pos.z, SPEED, dt, 0.8)) {
      n.v = 0;
      n.x.zr = 1;
      A.line(g, n, 'rekBobek', { gap: 20 });
      if ((n.cte = (n.cte || 0) + dt) > 3.2) {
        n.cte = 0;
        p.rek = 1;
      }
    }
    return;
  }
  if (H.dry) {
    H.dry = 0;
    A.line(g, n, 'rekStopa', { gap: 15 });
  }
  const T = A.wantedBodies(g, op);
  for (const e of T) if (e.dist(n) < 1.35 && g.hidden(e) !== 1 && (!e.x.kr || e.known === 1 || !next(n, H.tr || []))) return A.grabbed(g, H, n, e);
  // nose first; eyes only when they stand right in front of him
  const e = T.find(q => q.dist(n) < 9 && A.canSee(g, n, q, 9)),
    c = !e && next(n, H.tr || []);
  if (e || c) {
    n.end = 0;
    const [x, z] = e ? [e.pos.x, e.pos.z] : [c.x, c.z];
    if (e) n.tt = g.time - 0.3;
    else if (n.stuck > 1) n.tt = c.t; // over a fence, the next crumb then
    A.steer(g, n, x, z, SPEED, dt, 0.5);
    if (n.v < SPEED * 0.8) n.v += (SPEED - n.v) * Math.min(1, dt * 4); // crumbs are close together, he must not brake at each
    return;
  }
  // the smell ends here. A bush right next to it is no secret
  n.end = (n.end || 0) + dt;
  const h = T.find(q => q.x.kr && q.dist(n) < 3.2);
  if (h && n.end > 1) return void A.steer(g, n, h.pos.x, h.pos.z, 1.6, dt, 0.9);
  n.v = 0;
  n.x.zr = 1;
  n.yaw += Math.sin(g.time * 2) * dt;
};
// Vomáčka on the other end. Returns true while he is being dragged
export function towed(n, dt, g, op, A) {
  const r = op.on.includes('rek') && A.cop(g, 'rek');
  if (!r || r.x.off || r.down > 0) return void delete n.x.vl;
  const dx = n.pos.x - r.pos.x,
    dz = n.pos.z - r.pos.z,
    d = hyp(dx, dz) || 1;
  if (!n.x.vl) {
    if (d > 4.5) return;
    n.x.vl = 1;
  } else if (d > 9) return void delete n.x.vl;
  n.v = 0;
  n.x.b = 1;
  const pull = d > ROPE && r.v > 0.5;
  if (d > ROPE) {
    const k = Math.min(d - ROPE, 9 * dt);
    n.pos.x -= (dx / d) * k;
    n.pos.z -= (dz / d) * k;
    n.face(r.pos.x, r.pos.z, dt, 6);
  }
  if (d < 1.7) {
    n.pos.x += (dx / d) * 3 * dt;
    n.pos.z += (dz / d) * 3 * dt;
  }
  n.x.vl = pull && r.v > 2.5 ? 2 : 1;
  if (n.x.vl === 2) {
    n.vx = Math.sin(r.yaw) * r.v;
    n.vz = Math.cos(r.yaw) * r.v;
    // whoever stands in the way of the bush goes down
    for (const q of g.npcs) if (q !== r && q !== n && q.type !== 'cop' && q.type !== 'vendor' && q.type !== 'hare' && q.a && !q.latch && q.down <= 0 && !q.carried && hyp(q.pos.x - n.pos.x, q.pos.z - n.pos.z) < 0.8) g.knock(q, n.vx * 0.7, n.vz * 0.7, null);
    A.line(g, n, 'kerSmyk', { gap: 22 });
  }
  return true;
}
