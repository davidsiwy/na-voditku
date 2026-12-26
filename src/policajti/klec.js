// The cage on wheels. Whoever is in it is still playing: he runs in it like a hamster and steers it.
// The phone of the dog moves the cage (cage = his body while e.x.kl is set), so nothing more has to be sent.
// It opens when it hits something hard, or after enough small bumps. A push from a friend is what makes it fast.
import { clamp } from '../actors.js';
import { zvuk } from './zvuky.js';
import { cage, net } from './vzhled.js';
const hyp = Math.hypot,
  R = 0.72,
  BREAK = 4.3, // m/s against something solid
  ENOUGH = 5; // small bumps
export const caged = g => g.ents.find(e => e.x.kl);

export function lock(g, e) {
  if (!e.mine || e.x.kl) return;
  e.x.kl = 1;
  e.kc = { yaw: e.yaw, hits: 0, t: 0, hT: 0, px: e.pos.x, pz: e.pos.z, sn: 0 };
  e.vx = Math.sin(e.yaw) * 1.5;
  e.vz = Math.cos(e.yaw) * 1.5;
  e.run = e.down = 0;
  if (e.a) e.a.spin = 0;
  zvuk('klec', { x: e.pos.x, z: e.pos.z });
  g.shake(0.3, e);
  g.emit('klec', { e, on: 1 });
}
export function unlock(g, e, vx = 0, vz = 0) {
  if (!e.mine || !e.x.kl) return;
  delete e.x.kl;
  delete e.x.ky;
  e.kc = null;
  e.air = 0;
  e.vy = 3.4;
  g.fall(e, 0.9, vx * 0.5, vz * 0.5);
  g.prog(e.team, 'klec');
  g.emit('klec', { e, on: 0 });
}
// instead of g.moveDog while he is inside
export function move(g, e, dt) {
  const C = (e.kc ||= { yaw: e.yaw, hits: 0, t: 0, hT: 0, px: e.pos.x, pz: e.pos.z, sn: 0 }),
    I = e.in,
    W = g.W,
    m = Math.min(1, I.m || 0);
  if (hyp(e.pos.x - C.px, e.pos.z - C.pz) > 7) return unlock(g, e); // somebody carried him elsewhere (story, travel)
  C.t += dt;
  C.hT -= dt;
  const A = I.run ? 4 : 2.8,
    x = e.pos.x,
    z = e.pos.z,
    gx = (W.height(x - 0.8, z) - W.height(x + 0.8, z)) / 1.6,
    gz = (W.height(x, z - 0.8) - W.height(x, z + 0.8)) / 1.6,
    f = Math.exp(-0.85 * dt);
  e.vx = (e.vx + ((m ? I.x * m * A : 0) + gx * 7) * dt) * f;
  e.vz = (e.vz + ((m ? I.z * m * A : 0) + gz * 7) * dt) * f;
  let s = hyp(e.vx, e.vz);
  if (s > 10) {
    e.vx *= 10 / s;
    e.vz *= 10 / s;
    s = 10;
  }
  e.pos.x += e.vx * dt;
  e.pos.z += e.vz * dt;
  const bx = e.pos.x,
    bz = e.pos.z;
  W.collide(e.pos, R);
  const dx = e.pos.x - bx,
    dz = e.pos.z - bz,
    l = hyp(dx, dz);
  if (l > 1e-4) {
    const v = -(e.vx * dx + e.vz * dz) / l;
    if (v > 0) {
      e.vx += (dx / l) * v * 1.45;
      e.vz += (dz / l) * v * 1.45;
      if (v > 0.7 && C.hT <= 0) bump(g, e, C, v);
    }
  }
  if (!e.x.kl) return;
  g.bowl(e, s);
  // he runs, whether the cage does or not
  e.v = m > 0.1 ? 3 + 4 * m * (I.run ? 1 : 0.4) : 0;
  e.sp = s;
  const turn = (to, k) => Math.atan2(Math.sin(to), Math.cos(to)) * Math.min(1, dt * k);
  if (m > 0.1) e.yaw += turn(Math.atan2(I.x, I.z) - e.yaw, 9);
  if (s > 0.5) C.yaw += turn(Math.atan2(e.vx, e.vz) - C.yaw, 1 + s * 0.9);
  e.x.ky = Math.round(C.yaw * 10) / 10;
  e.pos.y = W.height(e.pos.x, e.pos.z);
  e.air = 0.25; // the floor of the cage
  e.vy = 0;
  e.run = 0;
  C.px = e.pos.x;
  C.pz = e.pos.z;
  if ((C.sn -= dt * s) < 0) {
    C.sn = 1.1;
    zvuk('kolecko', { x: e.pos.x, z: e.pos.z, vol: 0.4 });
  }
  if (C.t > 75) unlock(g, e, e.vx, e.vz); // nobody stays locked for ever
}
function bump(g, e, C, v) {
  C.hT = 0.5;
  C.hits += v > 2 ? 1.5 : 1;
  zvuk('klec', { x: e.pos.x, z: e.pos.z, vol: clamp(v / 5, 0.3, 1) });
  g.shake(0.1 + v * 0.03, e);
  g.parts.dust(e.pos.x, e.pos.z, 4);
  if (v > BREAK || C.hits >= ENOUGH) unlock(g, e, e.vx, e.vz);
}
// a push from outside, or the one inside throws himself against the bars
export function push(g, e, x, z) {
  if (!e.mine || !e.x.kl) return;
  e.vx += x;
  e.vz += z;
  zvuk('klec', { x: e.pos.x, z: e.pos.z, vol: 0.4 });
}
export function shove(g, by, e) {
  const dx = e.pos.x - by.pos.x,
    dz = e.pos.z - by.pos.z,
    l = hyp(dx, dz) || 1,
    x = Math.round((dx / l) * 52) / 10,
    z = Math.round((dz / l) * 52) / 10;
  by.klT = g.time + 0.55;
  if (by.kind === 'dog') by.a.do('bark', 0.4);
  if (e.mine) push(g, e, x, z);
  else g.send({ k: 'policajti:strk', id: e.team.id, x, z });
}
export function act(g, e) {
  if (e.x.kl)
    return {
      i: '🐹',
      n: 'NARAZIT',
      pri: 9,
      f() {
        // alone it goes slowly, but it goes
        const C = e.kc;
        if (!C || g.time < (e.klT || 0)) return;
        e.klT = g.time + 0.45;
        push(g, e, Math.sin(e.yaw) * 1.3, Math.cos(e.yaw) * 1.3);
        g.shake(0.08, e);
        if ((C.hits += 0.3) >= ENOUGH) unlock(g, e, e.vx, e.vz);
      },
    };
  const c = g.ents.find(q => q.x.kl && q !== e && q.dist(e) < 2);
  return c ? { i: '🛒', n: 'STRČIT', pri: 8, f: () => g.time > (e.klT || 0) && shove(g, e, c) } : null;
}
// the robot: inside he runs away from his friend, outside he comes and pushes
export function bot(g, e, dt) {
  const mate = e.kind === 'dog' ? e.team.owner : e.team.dog;
  if (e.x.kl) {
    const near = e.dist(mate) < 5,
      dx = (e.pos.x - mate.pos.x) * (near ? 1 : -1),
      dz = (e.pos.z - mate.pos.z) * (near ? 1 : -1),
      l = hyp(dx, dz) || 1;
    Object.assign(e.in, { x: dx / l, z: dz / l, m: 1, run: near });
    return true;
  }
  if (e.kind !== 'owner' || !mate.x.kl) return false;
  const dx = mate.pos.x - e.pos.x,
    dz = mate.pos.z - e.pos.z,
    l = hyp(dx, dz) || 1;
  Object.assign(e.in, { x: dx / l, z: dz / l, m: l > 1.3 ? 1 : 0, run: l > 3 });
  if (l < 1.8 && g.time > (e.klB || 0)) {
    e.klB = g.time + 1.3;
    shove(g, e, mate);
  }
  return true;
}

// ---------- what one sees, on every phone ----------
const empty = [];
export function draw(g, dt) {
  for (const e of g.ents) {
    const on = !!e.x.kl;
    if (on && !e.klm) {
      g.scene.add((e.klm = cage()));
      e.klY = e.x.ky ?? e.yaw;
      e.klS = 0;
    }
    if (!on && e.klm) {
      // it stays behind with the door open
      empty.push({ m: e.klm, t: 0 });
      e.klm = null;
      zvuk('prask', { x: e.pos.x, z: e.pos.z, vol: 0.8 });
      g.parts.burst(e.klxyz || e.pos, 8, [0.9, 0.8, 0.3], { v: 3, up: 3, s: 0.03 });
    }
    if (!e.klm) continue;
    const m = e.klm,
      to = e.x.ky ?? e.klY;
    e.klY += Math.atan2(Math.sin(to - e.klY), Math.cos(to - e.klY)) * Math.min(1, dt * 12);
    e.klS = Math.min(1, e.klS + dt * 5);
    const x = e.pos.x,
      z = e.pos.z,
      y = g.W.height(x, z),
      s = Math.sin(e.klY),
      c = Math.cos(e.klY);
    m.position.set(x, y, z);
    m.rotation.set(-Math.atan2(g.W.height(x + s * 0.7, z + c * 0.7) - g.W.height(x - s * 0.7, z - c * 0.7), 1.4), e.klY, 0, 'YXZ');
    m.scale.setScalar(1.12 * (0.4 + 0.6 * e.klS));
    m.visible = e.dist({ pos: g.cam.p }) < 80;
    e.klxyz = m.position;
  }
  for (const q of [...empty]) {
    q.t += dt;
    q.m.door.rotation.y = -Math.min(2.2, q.t * 9) + Math.sin(q.t * 7) * 0.4 * Math.exp(-q.t * 2);
    if (q.t > 30 && (q.t > 60 || hyp(q.m.position.x - g.cam.p.x, q.m.position.z - g.cam.p.z) > 30)) {
      q.m.removeFromParent();
      empty.splice(empty.indexOf(q), 1);
    }
  }
}
// Hynek's net: upright on his shoulder, down when he strikes
export function netLook(g, n, D, gone, dt, v) {
  const on = !!n.a && !gone;
  if (on && !D.net) g.scene.add((D.net = net()));
  if (!D.net) return;
  D.net.visible = on;
  if (!on) return;
  D.nk = (D.nk ?? -1.15) + ((n.x.sw ? 0.35 : -1.15) - (D.nk ?? -1.15)) * Math.min(1, dt * (n.x.sw ? 14 : 5));
  D.net.position.copy(n.a.hand('R', v));
  D.net.rotation.set(D.nk, n.yaw, 0, 'YXZ');
}

// ---------- Odchytář Hynek, on the host. He may only take dogs without a leash ----------
export const KDO_CHYT = { k: 'chyt', i: 1954, def: 'cop_chyt', od: 99 };
// counts how long the wanted dog runs loose, then Hynek comes. Once per chase
export function loose(g, H, op, T, dt, join) {
  const d = T.find(e => e.kind === 'dog');
  if (!d || op.on.includes('chyt')) return;
  op.loose = d.team.on ? Math.max(0, (op.loose || 0) - dt * 2) : (op.loose || 0) + dt;
  if (op.loose > 3.5) join(g, H, KDO_CHYT, d);
}
export const roleChyt = A => (n, dt, g, op) => {
  const T = A.wantedBodies(g, op),
    d = T.find(e => e.kind === 'dog');
  if (!d || g.time < (n.dech || 0)) return void (n.v = 0);
  if (d.team.on) {
    // the rules. He walks along and waits
    delete n.x.sw;
    n.sw = 0;
    const l = d.dist(n);
    if (l > 5.5) A.steer(g, n, d.pos.x, d.pos.z, 3.6, dt, 4.5);
    else {
      n.v = 0;
      n.face(d.pos.x, d.pos.z, dt);
      A.line(g, n, 'chytVod', { gap: 40 });
    }
    return;
  }
  const see = A.canSee(g, n, d, 22);
  A.steer(g, n, see ? d.pos.x : op.lx, see ? d.pos.z : op.lz, 5.1, dt, 1.1);
  if (d.dist(n) < 2.1 && !g.hidden(d) && d.air < 1 && !d.thr) {
    n.v *= 0.9;
    n.x.sw = 1;
    n.sw = (n.sw || 0) + dt;
    if (n.sw > 0.32) {
      n.sw = 0;
      A.line(g, n, 'chytSit', { always: 1 });
      A.toCage(g, d);
    }
  } else if (n.sw) {
    // missed, the net is on the grass for a moment
    n.sw = 0;
    delete n.x.sw;
    n.dech = g.time + 0.9;
  }
};
// after the catch he only looks after the inventory
export function guard(g, n, dt, A) {
  const c = caged(g);
  delete n.x.sw;
  if (c) {
    n.had = 1;
    n.gone = g.time + 5;
    if (c.dist(n) > 4) A.steer(g, n, c.pos.x, c.pos.z, 3.4, dt, 3.2);
    else {
      n.v = 0;
      n.face(c.pos.x, c.pos.z, dt);
    }
    if ((n.klL = (n.klL || 0) + dt) > 5) A.line(g, n, 'chytKlec', { gap: 14 });
    return true;
  }
  if (n.had) {
    n.had = n.klL = 0;
    A.line(g, n, 'chytDone', { always: 1 });
  }
  return false;
}
