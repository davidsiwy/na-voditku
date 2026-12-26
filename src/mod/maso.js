// THE POINT OF THE GAME: shoot it, the dog brings the meat before the crows take it, sell it at a stall, buy a bigger gun.
// Everybody sees the same meat. The phone whose body touches it takes it for the pair.
import * as T from 'three';
import { V3, damp } from '../actors.js';
import { toGeo, lin } from '../lp.js';
import { flatMat } from '../gfx.js';
import { fx, every } from '../audio.js';
import { bum } from '../hony/zvuk.js';
const hyp = Math.hypot,
  W1 = [[0, 1]],
  r2 = v => Math.round(v * 100) / 100;
let M;
const O = new T.Object3D();
const inst = (g, geo, n) => {
  const m = new T.InstancedMesh(geo, M.mat, n);
  m.frustumCulled = false;
  m.layers.enable(2);
  O.position.set(0, -500, 0);
  O.scale.setScalar(0.001);
  O.updateMatrix();
  for (let i = 0; i < n; i++) m.setMatrixAt(i, O.matrix);
  g.scene.add(m);
  return m;
};
const put = (m, i, x, y, z, s, rx = 0, ry = 0, rz = 0, sy = s) => {
  O.position.set(x, y, z);
  O.rotation.set(rx, ry, rz);
  O.scale.set(s, sy, s);
  O.updateMatrix();
  m.setMatrixAt(i, O.matrix);
  m.instanceMatrix.needsUpdate = true;
};
const NG = 110,
  NK = 90,
  NM = 70,
  NZ = 48;
// ---------- blood and pieces ----------
function kus(x, y, z, vx, vy, vz, s = 1) {
  const q = (M.g[(M.gi = (M.gi + 1) % NG)] = { x, y, z, vx, vy, vz, s: s * (0.7 + Math.random() * 0.7), t: 0, r: Math.random() * 6, w: 6 + Math.random() * 12, i: M.gi });
  return q;
}
function kaluz(g, x, z, s) {
  if (g.W.dist(x, z) < 0.2) return;
  M.k[(M.ki = (M.ki + 1) % NK)] = { x, z, s, t: 0, r: Math.random() * 6, i: M.ki };
}
export function masakr(g, P, vx, vz, k = 1) {
  const n = Math.round(6 * k);
  for (let i = 0; i < n; i++) {
    const a = Math.random() * 6.28,
      v = 1.5 + Math.random() * 4;
    kus(P.x, P.y + 0.3, P.z, vx * 0.45 + Math.sin(a) * v, 3 + Math.random() * 5, vz * 0.45 + Math.cos(a) * v, 0.8 + k * 0.25);
  }
  g.parts.burst(V3(P.x, P.y + 0.4, P.z), Math.min(60, 22 * k), [0.42, 0.015, 0.015], { v: 4.5, up: 5.5, s: 0.07 });
  g.parts.burst(V3(P.x, P.y + 0.4, P.z), 10, [0.62, 0.06, 0.05], { v: 2.5, up: 3, s: 0.12 });
  kaluz(g, P.x, P.z, 0.5 + 0.3 * k);
  const d = hyp(g.me.pos.x - P.x, g.me.pos.z - P.z);
  if (d < 16) g.shake(0.12 * k * (1 - d / 16), g.me);
  bum('krev', P, 0.8);
}
// ---------- meat on the ground ----------
export function loz(g, id, x, z, kc, s = 1) {
  if (M.m.has(id)) return;
  if (M.m.size >= NM) M.m.delete(M.m.keys().next().value);
  M.m.set(id, { id, x, z, kc: Math.round(kc), s, t: 0, r: Math.random() * 6 });
}
const maso = t => (t.maso ||= { n: 0, kc: 0 });
function vzal(g, o) {
  const q = M.m.get(o.id),
    t = g.teams.find(q => q.id === o.t);
  M.m.delete(o.id);
  if (!t) return;
  const b = maso(t);
  b.n++;
  b.kc += o.kc;
  if (/^noha/.test(o.id)) (b.nohy ||= []).push(o.id.split('_')[1]);
  if (q) g.parts.burst(V3(q.x, g.W.height(q.x, q.z) + 0.4, q.z), 5, [1, 0.8, 0.5], { v: 1.4, up: 2.5, s: 0.04 });
  if (t === g.team0) {
    fx('mince', { vol: 0.35 });
    g.pop('+' + o.kc, V3(q ? q.x : t.owner.pos.x, (q ? g.W.height(q.x, q.z) : t.owner.pos.y) + 0.9, q ? q.z : t.owner.pos.z), '#ffd23e');
  }
}
// he has weighed stranger things today
function rezniku(g, o, t, cizi) {
  const v = g.npcs.filter(n => n.type === 'vendor' && n.a).sort((a, b) => hyp(a.pos.x - o.x, a.pos.z - o.z) - hyp(b.pos.x - o.x, b.pos.z - o.z))[0];
  if (!v || hyp(v.pos.x - o.x, v.pos.z - o.z) > 8) return;
  const L = cizi === String(t.id) ? ['Čerstvý. To beru.', 'Příště bez boty.', 'Druhou taky, nebo si ji necháte?'] : ['Hezký stehno. Koho je?', 'Vážím to i s botou.', 'On ji už nepotřebuje?'];
  M.rz = ((M.rz ?? -1) + 1) % 3;
  setTimeout(() => v.a && v.say?.(L[M.rz], { force: 1 }), 500);
}
function prodal(g, o) {
  const t = g.teams.find(q => q.id === o.t);
  if (!t) return;
  const n = maso(t).n,
    noha = maso(t).nohy;
  t.maso = { n: 0, kc: 0 };
  if (noha) rezniku(g, o, t, noha[0]);
  const p = t.owner.pos;
  for (let i = 0; i < Math.min(14, n); i++) M.let.push({ x: p.x, y: p.y + 1.2, z: p.z, X: o.x, Z: o.z, t: -i * 0.05 });
  bum('kasa', o, 0.9);
}
// knocked out: everything falls out
function vysyp(g, o) {
  const t = g.teams.find(q => q.id === o.t);
  if (!t) return;
  const b = maso(t),
    n = Math.min(12, b.n);
  for (let i = 0; i < n; i++) {
    const a = (i / n) * 6.28;
    loz(g, o.t + o.u + i, o.x + Math.sin(a) * (1.4 + (i % 3) * 0.7), o.z + Math.cos(a) * (1.4 + (i % 3) * 0.7), b.kc / n);
  }
  t.maso = { n: 0, kc: 0 };
}
// ---------- a crow (host): sees meat that nobody has taken, lands, takes it, flies away ----------
function vranaAI(n, dt, g) {
  if (n.x.vel) return g.ptak.ai(n, dt, g);
  const f = (n.f ||= { s: 0, t: 0 });
  f.t += dt;
  n.v = 0;
  const q = M.m.get(f.id);
  if (f.s === 0) {
    if (!q) f.s = 3;
    else {
      const dx = q.x - n.pos.x,
        dz = q.z - n.pos.z,
        d = hyp(dx, dz);
      n.yaw = Math.atan2(dx, dz);
      n.pos.x += (dx / (d || 1)) * Math.min(d, 7.5 * dt);
      n.pos.z += (dz / (d || 1)) * Math.min(d, 7.5 * dt);
      n.x.al = r2(Math.min(9, 0.1 + Math.max(0, d - 0.6) * 0.5));
      if (d < 0.3) ((f.s = 1), (f.t = 0));
    }
  } else if (f.s === 1) {
    n.x.al = 0;
    if (f.t > 1.7) {
      if (q) {
        n.x.ma = q.kc;
        const m = { k: 'maso:u', id: q.id };
        g.send(m);
        M.m.delete(q.id);
        bum('kra', n.pos, 0.8);
      }
      f.s = 3;
      f.t = 0;
      f.y = Math.random() * 6.28;
    }
  } else {
    n.yaw = f.y ?? n.yaw;
    n.pos.x += Math.sin(n.yaw) * 6.5 * dt;
    n.pos.z += Math.cos(n.yaw) * 6.5 * dt;
    n.x.al = r2(Math.min(14, (n.x.al || 0) + dt * 2.4));
    if (f.t > 6.5) f.pryc = 1;
  }
  return true;
}
const vranaGeo = () => [
  toGeo(q => {
    const c = lin(0x1c1d26),
      d = lin(0x2b2d3a);
    q.ico([0, 0.2, 0], [0.13, 0.13, 0.24], c, W1, { s: 2 });
    q.ico([0, 0.36, 0.2], 0.1, d, W1, { s: 3 });
    q.tube([[0, 0.35, 0.27], [0, 0.32, 0.45]], [0.045, 0.008], lin(0xe0a53a), W1, { n: 4 });
    q.box([0, 0.2, -0.3], [0.14, 0.03, 0.22], c);
    for (const s of [1, -1]) {
      q.ico([s * 0.06, 0.4, 0.26], 0.034, [0.95, 0.95, 0.95], W1);
      q.ico([s * 0.068, 0.4, 0.287], 0.016, [0.7, 0.05, 0.03], W1);
      q.box([s * 0.05, 0.05, 0], [0.02, 0.12, 0.02], lin(0xd9604a));
    }
  }, 4),
  toGeo(q => q.box([0.27, 0, 0], [0.52, 0.03, 0.24], lin(0x23242f)), 5),
  toGeo(q => q.box([-0.27, 0, 0], [0.52, 0.03, 0.24], lin(0x23242f)), 6),
];
function vranaMesh(g) {
  M.vg ||= vranaGeo();
  const r = new T.Group(),
    [b, l, p] = M.vg.map(q => new T.Mesh(q, M.mat));
  l.position.set(0.09, 0.26, 0.02);
  p.position.set(-0.09, 0.26, 0.02);
  r.add(b, l, p);
  r.traverse(q => {
    q.frustumCulled = false;
    q.layers.enable(2);
  });
  r.wing = [l, p];
  g.scene.add(r);
  return r;
}

export default {
  id: 'maso',
  order: 61,
  init(g) {
    M = { g: [], gi: 0, k: [], ki: 0, m: new Map(), let: [], v: new Map(), t: 0, mat: flatMat({ ns: '30.' }) };
    const gib = toGeo(q => {
      q.ico([0, 0, 0], [0.085, 0.06, 0.07], lin(0x7d1310), W1, { wob: 0.25, s: 3 });
      q.ico([0.05, 0.02, 0], 0.03, lin(0xf0d9c0), W1, { s: 4 });
    }, 3);
    const flak = toGeo(q => {
      q.ico([0, 0.12, 0], [0.17, 0.13, 0.13], lin(0xc23a2e), W1, { wob: 0.1, s: 2 });
      q.ico([0.03, 0.13, 0.06], [0.11, 0.08, 0.08], lin(0xe8837a), W1, { wob: 0.1, s: 5 });
      q.tube([[-0.13, 0.12, 0], [-0.3, 0.14, 0]], 0.03, lin(0xf6eedd), W1, { n: 5 });
      q.ico([-0.32, 0.17, 0], 0.045, lin(0xf6eedd), W1);
      q.ico([-0.32, 0.11, 0], 0.045, lin(0xf6eedd), W1);
    }, 4);
    const krev = toGeo(q => {
      for (let i = 0; i < 7; i++) q.ico([Math.sin(i * 2.4) * 0.16 * i * 0.6, 0, Math.cos(i * 2.4) * 0.16 * i * 0.6], [0.42 - i * 0.045, 0.02, 0.42 - i * 0.045], lin(0x5e0807), W1, { s: i });
    }, 5);
    M.iG = inst(g, gib, NG);
    M.iK = inst(g, krev, NK);
    M.iM = inst(g, flak, NM + NZ);
    g.maso = { masakr, loz, vranaAI, M, of: maso };
  },
  step(g, dt) {
    const H = (x, z) => g.W.height(x, z);
    // pieces fly, bounce and leave a stain
    for (const q of M.g) {
      if (!q || q.off) continue;
      q.t += dt;
      if (!q.lezi) {
        q.vy -= 15 * dt;
        q.x += q.vx * dt;
        q.y += q.vy * dt;
        q.z += q.vz * dt;
        q.r += q.w * dt;
        const h = H(q.x, q.z) + 0.05;
        if (q.y < h) {
          q.y = h;
          if (q.vy < -3) {
            if (Math.random() < 0.45) kaluz(g, q.x, q.z, 0.22 + Math.random() * 0.2);
            q.vy *= -0.35;
            q.vx *= 0.55;
            q.vz *= 0.55;
          } else q.lezi = 1;
        }
      }
      const s = q.s * Math.min(1, (14 - q.t) * 1.5);
      if (q.t > 14) q.off = 1;
      if (!q.lezi || q.t > 13 || q.off) put(M.iG, q.i, q.x, q.off ? -500 : q.y, q.z, Math.max(0.001, s), q.r, q.r * 0.7, 0);
    }
    for (const q of M.k) {
      if (!q || q.off) continue;
      const a = q.t;
      q.t += dt;
      if (q.t > 34) q.off = 1;
      if (a < 0.4 || q.t > 31) {
        const s = q.s * Math.min(1, q.t * 4 + 0.2) * Math.min(1, (34 - q.t) / 3);
        const e = 0.4,
          nx = (H(q.x + e, q.z) - H(q.x - e, q.z)) / (2 * e),
          nz = (H(q.x, q.z + e) - H(q.x, q.z - e)) / (2 * e);
        put(M.iK, q.i, q.x, q.off ? -500 : H(q.x, q.z) + 0.035, q.z, Math.max(0.001, s), Math.atan(nz), 0, -Math.atan(nx), 1);
      }
    }
    // meat: bobs so that it can be seen in the grass
    let j = 0;
    for (const q of M.m.values()) {
      q.t += dt;
      const k = Math.min(1, q.t * 3);
      put(M.iM, j++, q.x, H(q.x, q.z) + 0.12 + Math.sin(q.t * 3 + q.r) * 0.06 + Math.sin(k * 3.14) * 0.7, q.z, q.s * 1.5 * k, 0, q.r + q.t * 1.6, 0);
      if (q.t < 0.35) continue;
      for (const e of g.ents) {
        if (!e.mine || e.x.ko || e.down > 0 || hyp(e.pos.x - q.x, e.pos.z - q.z) > (e.kind === 'dog' ? 2 : 1)) continue;
        const m = { k: 'maso:v', id: q.id, t: e.team.id, kc: q.kc };
        g.send(m);
        vzal(g, m);
        if (e.kind === 'dog') e.a.do?.('eat', 0.3);
        break;
      }
    }
    // the tower on his back
    for (const t of g.teams) {
      const o = t.owner,
        n = Math.min(5, maso(t).n); // more would be in the way of the view
      if (!o.a || t.hid || o.down > 0 || o.rag) continue;
      const s = Math.sin(o.yaw),
        c = Math.cos(o.yaw);
      for (let i = 0; i < n && j < NM + NZ; i++) {
        const w = Math.sin(g.time * 3 + i * 0.4) * 0.012 * i;
        put(M.iM, j++, o.pos.x - s * 0.3 + c * w, o.pos.y + (o.air || 0) + 0.85 + i * 0.14, o.pos.z - c * 0.3 - s * w, 0.85, 0, o.yaw + i * 1.9, 0);
      }
    }
    for (let i = M.let.length - 1; i >= 0; i--) {
      const q = M.let[i],
        k = Math.min(1, Math.max(0, (q.t += dt) / 0.6));
      if (k >= 1) M.let.splice(i, 1);
      else if (j < NM + NZ && k > 0) put(M.iM, j++, q.x + (q.X - q.x) * k, q.y + Math.sin(k * 3.14) * 1.6, q.z + (q.Z - q.z) * k, 1.1, k * 9, 0, 0);
    }
    for (let i = j; i < (M.jn || 0); i++) put(M.iM, i, 0, -500, 0, 0.001);
    M.jn = j;
    // a stall takes it all by itself
    const t0 = g.team0;
    if (maso(t0).n && g.time > (M.pt || 0))
      for (const e of [t0.owner, t0.dog]) {
        if (!e.mine || e.ctl === 'bot' || e.x.ko) continue;
        const v = g.npcs.find(n => n.type === 'vendor' && hyp(n.pos.x - e.pos.x, n.pos.z - e.pos.z) < 5);
        if (!v && !g.shopAt(e)) continue;
        M.pt = g.time + 0.5;
        const b = maso(t0),
          m = { k: 'maso:p', t: t0.id, x: r2(v ? v.pos.x : e.pos.x + 1), z: r2(v ? v.pos.z : e.pos.z + 1) },
          kc = b.kc,
          n = b.n;
        g.send(m);
        prodal(g, m);
        g.earn(t0, kc, n + '× maso');
        g.save();
        break;
      }
    // what the pair carries, next to the money
    if (every('masoH', 0.25)) {
      const m = g.ui.el && g.ui.el.mon,
        b = maso(t0),
        s = b.n ? `🍖 ${Math.round(b.kc)} Kč` : '';
      if (m && s !== M.hs) {
        M.hs = s;
        let q = document.getElementById('masoh');
        if (!q) {
          q = document.createElement('div');
          q.id = 'masoh';
          m.parentNode.appendChild(q);
        }
        const r = m.getBoundingClientRect();
        q.style.left = r.left + 'px';
        q.style.top = r.bottom + 5 + 'px';
        q.textContent = s;
        q.style.display = s ? '' : 'none';
      }
    }
    // crows
    for (const n of g.npcs) {
      if (n.type !== 'havet' || n.o.k !== 'vrana' || !n.a) continue;
      n.a.mesh.geometry.setDrawRange(0, 0);
      let m = M.v.get(n);
      if (!m) M.v.set(n, (m = vranaMesh(g)));
      n.al = damp(n.al ?? (n.x.al || 0), n.x.al || 0, 6, dt);
      n.a.air = n.al;
      m.position.set(n.pos.x, H(n.pos.x, n.pos.z) + n.al, n.pos.z);
      m.rotation.set(n.mrt ? g.time * 14 : 0, n.yaw, 0);
      const f = n.al > 0.15 ? Math.sin(g.time * (n.x.vel ? 9 : 17) + n.i) * 0.9 : 1.35;
      m.wing[0].rotation.z = f;
      m.wing[1].rotation.z = -f;
      m.scale.setScalar(n.x.vel ? 5 : 1.5);
      if (every('kra' + (n.i % 7), 3.5)) bum('kra', n.pos, 0.35);
    }
    for (const [n, m] of M.v)
      if (!n.a || !g.npcs.includes(n)) {
        m.removeFromParent();
        M.v.delete(n);
      }
  },
  host(g, dt) {
    for (const n of g.npcs.filter(n => n.f && n.f.pryc)) g.despawn(n);
    if (!g.ui.game || (M.t -= dt) > 0 || g.ride) return;
    M.t = 1.1;
    const v = g.npcs.filter(n => n.o && n.o.k === 'vrana' && !n.x.vel && !n.mrt);
    if (v.length >= 3) return;
    const taken = v.map(n => n.f && n.f.id);
    for (const q of M.m.values()) {
      if (q.t < 6 || taken.includes(q.id)) continue;
      const a = Math.random() * 6.28;
      let n = null;
      for (let r = 22; r > 8 && !n; r -= 4) n = g.hony.dej(g, 'vrana', q.x + Math.sin(a) * r, q.z + Math.cos(a) * r);
      if (n) {
        n.f = { s: 0, t: 0, id: q.id };
        n.x.al = 9;
      }
      return;
    }
  },
  // a robot dog is a hunting dog: brings what lies around
  bot(g, e) {
    if (e.call > 0 && !e.team.on) return false;
    if (e.kind !== 'dog' || e.x.ko || e.down > 0 || !M.m.size) return false;
    const o = e.team.owner,
      R = e.team.on ? 5 : 20;
    let b = null,
      bd = 30;
    for (const q of M.m.values()) {
      if (q.t < 0.5 || hyp(q.x - o.pos.x, q.z - o.pos.z) > R) continue;
      const d = hyp(q.x - e.pos.x, q.z - e.pos.z);
      if (d < bd) ((bd = d), (b = q));
    }
    if (!b) return false;
    e.in.m = 1;
    {
      const w = Math.atan2(b.x - e.pos.x, b.z - e.pos.z);
      e.in.x = Math.sin(w);
      e.in.z = Math.cos(w);
    }
    e.in.run = !e.team.on;
    return true;
  },
  msg: {
    v: (g, m) => vzal(g, m),
    p: (g, m) => prodal(g, m),
    z: (g, m) => vysyp(g, m),
    u: (g, m) => M.m.delete(m.id),
  },
  on: {
    slozen({ e }, g) {
      if (!maso(e.team).n) return;
      const m = { k: 'maso:z', t: e.team.id, x: r2(e.pos.x), z: r2(e.pos.z), u: Math.random().toString(36).slice(2, 6) };
      g.send(m);
      vysyp(g, m);
    },
  },
};
