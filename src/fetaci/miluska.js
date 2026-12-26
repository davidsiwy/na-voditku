// Aunt Miluška, a tiny woman. You are 35 centimetres tall.
// A tiny dog fits into the owner's beer, a tiny owner rides on his dog. A pigeon thinks you are lunch.
import { pal, dst, hyp, vlajka, zvuk, damp, V3, fx } from './spol.js';
import { every } from '../audio.js';
import { holub } from './veci.js';
const ROST = [0.7, 0.32, 1.35, 0.6, 1.15, 1]; // growing back is not a straight line
const maly = e => e.trip && e.trip.id === 'miluska' && (e.size || 1) < 0.5;
const jeMaly = e => !!e && (e.x.sz || 100) < 50;
const hop = (g, e, vx, vy, vz) => {
  e.vx = vx;
  e.vz = vz;
  e.vy = vy;
  e.air = Math.max(e.air, 0.05);
};
export default {
  D: [3, 26, 18, 9],
  start(g, e, s) {
    s.vel = e.kind === 'dog' ? 26 : 21;
  },
  konec(g, e) {
    for (const k of ['sz', 'bi', 'se', 'ven']) vlajka(e, k, 0);
  },
  step(g, e, s, dt) {
    const p = pal(e),
      vez = p.x.ve && e.kind === 'dog', // sitting in the glass
      se = e.x.se; // sitting on the dog
    if (s.ph === 1) {
      if (s.t > 0.4 && !s.s1) {
        s.s1 = 1;
        zvuk(g, 'dech', e.pos, { rate: 1.6, vol: 0.7 });
      }
      vlajka(e, 'sz', Math.round(100 - (100 - s.vel) * Math.min(1, (s.t / 3) ** 2)));
    } else if (s.ph < 4) vlajka(e, 'sz', s.vel);
    else {
      const i = Math.floor(s.t / 1.35);
      if (i !== s.ri && i < ROST.length) {
        s.ri = i;
        vlajka(e, 'sz', Math.round(ROST[i] * 100));
        g.tetaFx(e, 'skyt');
        e.vy = 2.6 * ROST[i] + 0.6;
        if (ROST[i] > 1.1 && dst(e, p) < 1.3 && p.mine) g.fall(p, 1, (p.pos.x - e.pos.x) * 4, (p.pos.z - e.pos.z) * 4);
      }
      if (se) {
        // too heavy for a saddle all of a sudden
        vlajka(e, 'se', 0);
        hop(g, e, Math.sin(e.yaw) * -2, 2.5, Math.cos(e.yaw) * -2);
        g.fall(e, 1.2);
        if (p.mine) g.fall(p, 1.2);
      }
    }
    if (s.ph < 4) e.slow = 0.5;
    if (e.x.ven && !vez) vlajka(e, 'ven', 0);
    if (vez) {
      e.drunk = Math.min(1, e.drunk + dt * 0.02);
      if (e.vy > 2) vlajka(e, 'ven', 1);
      return this.ptak(g, e, s, dt, 1);
    }
    if (se) this.jezdec(g, e, p, dt);
    this.ptak(g, e, s, dt, se);
  },
  // the small owner on the back of the dog: hold on, or fall off when he runs
  jezdec(g, e, p, dt) {
    const v = Math.abs(p.v || 0),
      b = e.b;
    if (e.ctl === 'bot') vlajka(e, 'dr', 1);
    b.pad = v > 4.6 && !e.x.dr ? (b.pad || 0) + dt : 0;
    if (p.down > 0 || b.pad > 0.7) {
      b.pad = 0;
      vlajka(e, 'se', 0);
      hop(g, e, Math.sin(p.yaw) * 4, 3, Math.cos(p.yaw) * 4);
      g.fall(e, 1.4);
    }
  },
  // the bird: a shadow for two seconds, then he takes you. On a leash you are a kite, a bark or a clink makes him drop you
  ptak(g, e, s, dt, kryt) {
    if (s.ph !== 3) {
      if (e.x.bi) vlajka(e, 'bi', 0);
      return;
    }
    if (s.pryc) return;
    const t = e.team,
      p = pal(e);
    if (!e.x.bi) {
      vlajka(e, 'bi', 1);
      s.b = 0;
      zvuk(g, 'tlesk', e.pos, { vol: 0.25, rate: 2.2 });
      return;
    }
    s.b += dt;
    if (e.x.bi === 1 && s.b > 2.3) {
      s.b = 0;
      vlajka(e, 'bi', kryt ? 3 : 2);
      s.ba = e.yaw;
      if (!kryt) zvuk(g, 'haf', e.pos, { rate: 2, vol: 0.5 });
      return;
    }
    if (e.x.bi === 3) {
      // he sits down next to you and waits. Nothing happens, unless you climb out
      if (!kryt) {
        s.b = 0;
        vlajka(e, 'bi', 2);
      } else if (s.b > 6) this.pust(g, e);
      return;
    }
    if (e.x.bi === 2) {
      e.down = Math.min(e.down, 0.1);
      e.run = 0;
      e.slow = 0.5;
      const tz = t.on ? Math.min(2.7, t.leash.L * 0.62) : 4.2;
      e.air = Math.max(0.05, damp(e.air, tz, 1.5, dt));
      e.vy = 0.36;
      let tx, tzz, sp;
      if (t.on) {
        s.ba += dt * 1.5;
        tx = p.pos.x + Math.sin(s.ba) * t.leash.L * 0.66;
        tzz = p.pos.z + Math.cos(s.ba) * t.leash.L * 0.66;
        sp = 5;
      } else {
        tx = 352;
        tzz = 74;
        if (hyp(tx - e.pos.x, tzz - e.pos.z) > 90) {
          tx = e.pos.x + Math.sin(s.ba) * 20;
          tzz = e.pos.z + Math.cos(s.ba) * 20;
        }
        sp = 4.6;
      }
      const dx = tx - e.pos.x,
        dz = tzz - e.pos.z,
        l = hyp(dx, dz) || 1,
        v = Math.min(sp, l * 3) * dt;
      e.pos.x += (dx / l) * v;
      e.pos.z += (dz / l) * v;
      e.yaw = Math.atan2(dx, dz);
      g.W.collide(e.pos, 0.3, 2);
      e.pos.y = g.W.height(e.pos.x, e.pos.z);
      if (s.b > (t.on ? 13 : 10)) this.pust(g, e);
    }
  },
  pust(g, e) {
    const s = e.te;
    if (!s || !e.x.bi) return;
    if (e.x.bi === 2) hop(g, e, Math.sin(e.yaw) * 3, 1, Math.cos(e.yaw) * 3);
    s.pryc = 1;
    vlajka(e, 'bi', 0);
  },
  parta(g, p, e, tr, dt) {
    const t = p.team;
    if (p.kind === 'owner' && p.x.ve) {
      p.b.ve = (p.b.ve || 0) + dt;
      const pryc = !jeMaly(e) || p.down > 0 || e.x.ven;
      if (pryc) {
        vlajka(p, 've', 0);
        if (!jeMaly(e)) {
          // he grew up in the glass
          t.beer = Math.min(t.beer, 0.05);
          g.parts.burst(t.mug.position, 26, [0.95, 0.7, 0.25], { v: 3, up: 4, s: 0.04 });
          g.fall(p, 1.2);
        }
      }
    }
    if (p.ctl !== 'bot') return;
    const d = dst(p, e);
    // the robot picks a small dog up, that is all he decides
    if (p.kind === 'owner' && jeMaly(e) && !p.x.ve && d < 1.5 && tr.ph === 2 && tr.t > 4 && !p.b.nab && p.down <= 0) {
      p.b.nab = 1;
      this.naber(g, p);
    }
    if (tr.ph === 4) p.b.nab = 0;
    if (e.x.bi === 2) {
      p.b.pt = (p.b.pt || 0) + dt;
      if (p.b.pt > 4.5) {
        p.b.pt = 0;
        p.kind === 'dog' ? g.bark(p) : g.cink(t);
      }
    } else p.b.pt = 0;
  },
  naber(g, o) {
    vlajka(o, 've', 1);
    o.b.ve = 0;
    o.team.beer = Math.max(0.3, o.team.beer);
    g.tetaFx(o, 'lok');
  },
  vypij(g, o) {
    // one sip and the dog is spat out again
    vlajka(o, 've', 0);
    g.sip(o);
    g.tetaFx(o, 'hrk');
  },
  act(g, me, p) {
    if (me.kind === 'owner') {
      if (me.x.ve) return { i: '🍺', n: 'NAPÍT SE', pri: 5, f: () => this.vypij(g, me) };
      if (jeMaly(p) && dst(me, p) < 1.7 && !p.x.bi && p.trip && p.trip.ph < 4 && !me.team.gun) return { i: '🍺', n: 'NABRAT', pri: 6, f: () => this.naber(g, me) };
    }
    return null;
  },
  // buttons of the tiny one himself
  actJa(g, me, p) {
    if (me.kind !== 'owner' || !maly(me) || me.x.bi === 2) return null;
    if (me.x.se) {
      if (Math.abs(p.v || 0) < 1.2)
        return {
          i: '👞',
          n: 'SLÉZT',
          pri: 5,
          f: () => {
            vlajka(me, 'se', 0);
            hop(g, me, Math.cos(p.yaw) * 1.6, 1.6, -Math.sin(p.yaw) * 1.6);
          },
        };
      return { i: '✊', n: 'DRŽET SE', pri: 7, hold: 1, f: () => (me.dr = g.time) };
    }
    if (dst(me, p) < 1.3 && p.down <= 0)
      return {
        i: '🐎',
        n: 'NASEDNOUT',
        pri: 6,
        f: () => {
          vlajka(me, 'se', 1);
          me.b.pad = 0;
          g.tetaFx(me, 'skyt');
        },
      };
    return null;
  },
  vidi(g, e, tr, dt) {
    if (tr.ph === 2 && !e.zmens) {
      e.zmens = 1;
      g.parts.burst(e.a.neck((e.jv ||= V3())), 8, [1, 1, 1], { v: 1.4, up: 1, s: 0.03, g: 0 });
    }
    if (tr.ph === 4) e.zmens = 0;
    this.kde(g, e);
    const bi = e.x.bi;
    if (bi) {
      const m = (e.hb ||= holub());
      if (!m.parent) g.scene.add(m);
      e.hbT = e.hbB === bi ? (e.hbT || 0) + dt : 0;
      e.hbB = bi;
      const y = e.pos.y + e.air,
        s = (e.size || 1) * 1.7;
      if (bi === 1) {
        // he comes down in a spiral, his shadow first
        const k = Math.max(0, 1 - e.hbT / 2.3),
          a = e.hbT * 4;
        m.position.set(e.pos.x + Math.sin(a) * 4 * k, y + 0.4 + 6 * k * k, e.pos.z + Math.cos(a) * 4 * k);
        m.rotation.y = a + 1.57;
        if (every('hst', 0.16)) g.decals.add(m.position.x, m.position.z, 0.32, [0.02, 0.03, 0.05], 0.4, 0.4);
      } else if (bi === 2) {
        m.position.set(e.pos.x, y + 1.05 * s + 0.12, e.pos.z);
        m.rotation.y = e.yaw;
        if (every('hkr', 0.42)) fx('svist', { x: e.pos.x, z: e.pos.z, vol: 0.35 });
        if (every('hpe', 0.35)) g.parts.add(m.position.x, m.position.y, m.position.z, (Math.random() - 0.5) * 2, 0, (Math.random() - 0.5) * 2, { c: [0.45, 0.48, 0.55], s: 0.03, g: 0.7, d: 1.4 });
      } else {
        const p = pal(e);
        p.a.headTop(m.position);
        m.position.y += 0.02;
        m.rotation.y = p.yaw + Math.sin(e.hbT * 2) * 0.7;
      }
      m.mavej(bi === 3 ? 0 : e.hbT);
    } else if (e.hb && e.hb.parent) {
      // off he goes
      e.hbT = e.hbB ? 0 : e.hbT + dt;
      e.hbB = 0;
      e.hb.position.y += dt * 5;
      e.hb.position.x += dt * 4;
      e.hb.mavej(e.hbT);
      if (e.hbT > 2.5) e.hb.removeFromParent();
    }
  },
  // in the glass or in the saddle: every phone puts him there itself, so nothing shakes
  kde(g, e) {
    const p = pal(e);
    if (e.kind === 'dog' && p.x.ve) {
      const m = p.team.mug.position;
      e.pos.x = m.x;
      e.pos.z = m.z;
      e.pos.y = g.W.height(m.x, m.z);
      e.air = Math.max(0.01, m.y - e.pos.y - 0.02);
      e.yaw = p.yaw;
      e.v = 0;
      e.run = 0;
      if (e.mine) e.vy = 0.36;
      e.vsk = 1;
      if (Math.abs(p.v) > 1 && every('cak' + p.team.id, 0.3)) g.parts.burst(m, 2, [0.95, 0.7, 0.25], { v: 0.8, up: 1.4, s: 0.016 });
    } else if (e.vsk) {
      e.vsk = 0;
      if (e.mine) hop(g, e, Math.sin(p.yaw) * 6, 3.6, Math.cos(p.yaw) * 6);
      fx('skyt', { x: e.pos.x, z: e.pos.z });
    }
    if (e.kind === 'owner' && e.x.se) {
      const n = p.a.neck((e.sv ||= V3())),
        k = p.a.human ? 0.24 : 0.16;
      e.pos.x = n.x - Math.sin(p.yaw) * k;
      e.pos.z = n.z - Math.cos(p.yaw) * k;
      e.pos.y = g.W.height(e.pos.x, e.pos.z);
      e.yaw = p.yaw;
      e.vx = e.vz = e.v = 0;
      e.air = Math.max(0.02, n.y - e.pos.y - 0.02 + (p.a.human ? 0.06 : 0));
      if (e.mine) e.vy = 0.36;
    }
  },
};
