// The most retold thing of all in the reviews of How to Fish: a bird carries the knocked out friend away. He sees the world from above,
// the other one runs under him and shoots. Whoever is not shot down in time is dropped far away and wakes up there.
import { V3, damp } from '../actors.js';
import { fx } from '../audio.js';
import { bum } from '../hony/zvuk.js';
const hyp = Math.hypot,
  r2 = v => Math.round(v * 100) / 100;
let S;
const kdo = (g, n) => {
  const t = g.teams.find(q => q.id === n.x.nt);
  return t && (n.x.nd ? t.dog : t.owner);
};
function vem(g, m) {
  if (!g.simHost() || g.npcs.some(n => n.x.vel && !n.mrt)) return;
  const n = g.hony.dej(g, 'vrana', m.x, m.z);
  if (!n) return;
  n.hp = n.hpM = 70;
  Object.assign(n.x, { vel: 1, nt: m.t, nd: m.d, al: 17 });
  // to somebody's lair, so that there is trouble waiting
  const D = (g.biomy.B.D || []).map(d => [hyp(d.x - m.x, d.z - m.z), d]).filter(q => q[0] > 25 && q[0] < 170).sort((a, b) => a[0] - b[0])[0];
  n.f = { ph: 0, t: 0, y: D ? Math.atan2(D[1].x - m.x, D[1].z - m.z) : Math.random() * 6.28 };
}
export default {
  id: 'ptak',
  order: 72,
  init(g) {
    S = { q: null };
    g.ptak = {
      ai(n, dt, g) {
        const f = n.f,
          e = kdo(g, n);
        n.v = 0;
        f.t += dt;
        if (f.ph === 0) {
          if (!e || !e.x.ko) f.ph = 2;
          else {
            n.pos.x = damp(n.pos.x, e.pos.x, 9, dt);
            n.pos.z = damp(n.pos.z, e.pos.z, 9, dt);
            n.x.al = r2(Math.max(1.3, 17 - f.t * 14));
            if (f.t > 1.25) {
              f.ph = 1;
              f.t = 0;
              n.x.ne = 1;
            }
          }
        } else if (f.ph === 1) {
          n.yaw = f.y + Math.sin(f.t * 1.4) * 0.35;
          const v = Math.min(6.5, f.t * 5),
            x = n.pos.x + Math.sin(n.yaw) * v * dt,
            z = n.pos.z + Math.cos(n.yaw) * v * dt;
          // never over the edge of the map
          if (g.W.dist(x, z) > 3 || g.W.dist(x, z) > g.W.dist(n.pos.x, n.pos.z)) ((n.pos.x = x), (n.pos.z = z));
          else f.y += 2 * dt;
          n.x.al = r2(Math.min(9.5, 1.3 + f.t * 3.2) + Math.sin(f.t * 5) * 0.35);
          if (f.t > 9 || !e || !e.x.ko) {
            f.ph = 2;
            f.t = 0;
            delete n.x.ne;
          }
        } else {
          n.pos.x += Math.sin(n.yaw) * 8 * dt;
          n.pos.z += Math.cos(n.yaw) * 8 * dt;
          n.x.al = r2(Math.min(22, (n.x.al || 0) + 5 * dt));
          if (f.t > 4) f.pryc = 1;
        }
        return true;
      },
    };
  },
  leave() {
    S.q = null;
  },
  step(g, dt) {
    if (!g.ui.game || g.ride) return;
    if (S.q && g.time > S.q.t) {
      const e = S.q.e;
      S.q = null;
      if (e.x.ko && e.mine && !g.room) {
        e.kt = 4;
        const m = { k: 'ptak:vem', t: e.team.id, d: e.kind === 'dog' ? 1 : 0, x: r2(e.pos.x), z: r2(e.pos.z) };
        g.send(m);
        vem(g, m);
        bum('kra', e.pos, 1.4);
      }
    }
    for (const e of g.ents) {
      if (!e.mine) continue;
      const n = e.x.ko && g.npcs.find(n => n.x.ne && n.a && !n.mrt && n.x.nt === e.team.id && !!n.x.nd === (e.kind === 'dog'));
      if (n) {
        if (!e.unos) {
          e.unos = 1;
          g.pop('KRÁÁÁ!', V3(e.pos.x, e.pos.y + 2.4, e.pos.z), '#ffd23e');
          bum('kra', e.pos, 1.5);
          g.shake(0.4, e);
          e.padv = 0;
        }
        e.kt = 9;
        e.down = 0.6;
        e.pos.x = n.pos.x;
        e.pos.z = n.pos.z;
        e.pos.y = g.W.height(e.pos.x, e.pos.z);
        e.air = Math.max(0, (n.al ?? n.x.al ?? 0) - 1.1);
        e.vx = e.vz = e.vy = e.v = 0;
        e.yaw = n.yaw + Math.sin(g.time * 3) * 0.5;
        e.team.leash.init = false;
      } else if (e.unos) {
        // nobody holds him any more
        e.padv = (e.padv || 0) + 20 * dt;
        e.air = Math.max(0, e.air - e.padv * dt);
        e.down = 0.6;
        e.vy = 0;
        e.kt = 9;
        if (e.air > 0 && e.x.ko) continue;
        e.unos = 0;
        e.air = 0;
        e.kt = 0; // the ground wakes him
        g.parts.dust(e.pos.x, e.pos.z, 24, [0.55, 0.46, 0.33], 2.6);
        g.decals.add(e.pos.x, e.pos.z, 0.8, [0.2, 0.15, 0.1], 0.5, 40);
        bum('zem', e.pos, 1);
        fx('drzka', { x: e.pos.x, z: e.pos.z });
        g.shake(0.6, e);
      }
    }
  },
  msg: { vem: (g, m) => vem(g, m) },
  on: {
    ko({ e }, g) {
      // only when somebody is left to run after him
      const o = e.kind === 'dog' ? e.team.owner : e.team.dog;
      if (!e.mine || g.room || g.ride || o.x.ko || g.time < (S.kdy || 0) || Math.random() > 0.6) return;
      S.kdy = g.time + 45;
      S.q = { e, t: g.time + 1.1 };
      e.kt = Math.max(e.kt, 8);
    },
  },
};
