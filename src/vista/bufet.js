// BREAKFAST. The owner stuffs the buffet into the dog's bathrobe, the dog carries it on two legs through the lobby
// and three guests who have paid a fortune for celery juice buy it in secret. The waiter is so kind that he keeps adding things.
import * as T from 'three';
import { V3, clamp, damp, wrap } from '../actors.js';
import { AI } from '../npc.js';
import { fx, sample, every } from '../audio.js';
import { HALA } from './hala.js';
import { J, kila, kus, tacek } from './jidlo.js';
const hyp = Math.hypot,
  B = HALA.bufet;
// what lies where, from the kitchen to the piano. The heavy and expensive things are at the far end
const MISTO = ['r', 'v', 'p', 'r', 'm', 's', 'h', 'd'].map((k, i) => ({ k, x: B.x - B.w / 2 + 0.5 + i * ((B.w - 1) / 7), z: B.z + 0.12 }));
const IKONA = { r: '🥐', v: '🥚', p: '🌭', m: '🍉', s: '🍖', h: '🦞', d: '🎂' };
const NOVE = 7, // seconds before the cook puts a new one there
  SYT = 3, // so many things and a guest has had enough
  HLAD = 70; // seconds until he is hungry again
let S, H;
const mam = e => e.x.v_nk || '';
const Z = v => Math.round(v * 100) / 100;
// ---------- the robe ----------
const hala = p => ({ x: p.x, z: p.z });
function vloz(g, e, k) {
  if (mam(e).length > 13) return;
  e.x.v_nk = mam(e) + k;
  e.vKv = (e.vKv || 0) + (g.time % 2 > 1 ? 0.8 : -0.8) * (0.25 + J[k].kg * 0.18); // the thing lands in and tips him
}
// somebody hands thing k to dog e: only the phone of the dog changes his robe
function podej(g, e, k, od, d = 0.42) {
  const kon = e.mine ? () => vloz(g, e, k) : null;
  S.kusy.let_(k, od, () => hrud(e), d, 0.45, kon);
  fx('svist', { x: e.pos.x, z: e.pos.z, vol: 0.3 });
}
const hrud = e => {
  const n = e.a.neck(V3());
  n.y -= 0.12;
  return n;
};
function vysyp(g, e, vse) {
  const l = [...mam(e)];
  if (!l.length) return;
  const ven = vse ? l : [l.pop()],
    a = [],
    n = hrud(e);
  e.x.v_nk = vse ? '' : l.join('');
  ven.forEach((k, i) => {
    const u = e.yaw + (vse ? (i / ven.length) * 6.283 + 0.4 : Math.PI + (e.leakS = -(e.leakS || 1)) * 0.5),
      s = vse ? 1.3 + (i % 3) * 0.55 : 0.8;
    a.push([(((Date.now() % 1e7) * 10 + i) * 100 + (g.id % 100)) | 0 || Date.now() + i, k, Z(n.x), Z(n.y), Z(n.z), Z(Math.sin(u) * s + e.vx * 0.4), Z(1.6 + (i % 4) * 0.5), Z(Math.cos(u) * s + e.vz * 0.4)]);
  });
  sype(g, a);
  g.send({ k: 'vista:sype', a });
}
const sype = (g, a) => a.forEach(q => S.kusy.add(...q));
const PRYC = (g, id) => {
  S.kusy.del(id);
  g.send({ k: 'vista:pryc', id });
};

// ---------- which place of the buffet is in reach ----------
function misto(g, e, r = 1.55) {
  let b = -1;
  for (let i = 0; i < MISTO.length; i++) {
    if (S.sl[i] > g.time) continue;
    const p = S.mp[i],
      d = hyp(p.x - e.pos.x, p.z - e.pos.z);
    if (d < r) {
      r = d;
      b = i;
    }
  }
  return b;
}
function vezmi(g, t, i) {
  const k = MISTO[i].k;
  S.sl[i] = g.time + NOVE;
  g.send({ k: 'vista:vzal', i, t: t.id });
  vzal(g, t, i, k);
}
function vzal(g, t, i, k) {
  const p = S.mp[i];
  podej(g, t.dog, k, { x: p.x, y: B.h + 0.1, z: p.z });
  if (t.owner.a.play && every('sah' + t.id, 0.5)) t.owner.a.play('cheer', { dur: 0.5 });
}
// ---------- selling to the fasting guests ----------
function host_(g, e, r = 2.5) {
  let b = null;
  for (const n of g.npcs) {
    if (!n.o.vi || !n.o.vi.startsWith('ocista')) continue;
    if (S.syt[n.o.k] > g.time) continue;
    const d = hyp(n.pos.x - e.pos.x, n.pos.z - e.pos.z);
    if (d < r) {
      r = d;
      b = n;
    }
  }
  return b;
}
function prodej(g, t, n) {
  if (!every('prod' + t.id, 0.42)) return;
  const d = t.dog,
    k = mam(d).slice(-1);
  if (!k) return;
  g.send({ k: 'vista:prodej', t: t.id, i: n.o.k, z: k });
  prodano(g, t, n, k);
  const kc = J[k].kc;
  g.earn(t, kc, J[k].n);
  t.vydel = (t.vydel || 0) + kc;
  const m = g.md('vista');
  m.snidane = (m.snidane || 0) + 1;
  g.emit('aktivita', { id: 'bufet', t, score: kc });
}
function prodano(g, t, n, k) {
  const d = t.dog;
  if (d.mine) d.x.v_nk = mam(d).slice(0, -1);
  const i = n.o.k,
    od = hrud(d);
  S.kusy.let_(k, od, () => (n.a ? n.a.mouth(V3()) : n.pos), 0.38, 0.5, () => snez(g, n, k));
  S.ks[i] = (S.ks[i] || 0) + 1;
  if (S.ks[i] >= SYT) {
    S.ks[i] = 0;
    S.syt[i] = g.time + HLAD;
  }
}
function snez(g, n, k) {
  if (!n.a) return;
  sample('mlask', { x: n.pos.x, z: n.pos.z, vol: 0.7 });
  n.a.play('drink', { dur: 0.9 });
  n.fat = Math.min(1.3, n.fat + 0.12 * J[k].kg ** 0.7);
  n.a.face.bulge = 1;
  const p = n.a.mouth(V3());
  g.parts.burst(p, 9, [0.9, 0.7, 0.4], { v: 1, up: 1.4, s: 0.018 });
  fx('mince', { x: n.pos.x, z: n.pos.z, vol: 0.4 });
  if (S.syt[n.o.k] > g.time) {
    setTimeout(() => H.rekni(g, n, 'plny'), 900);
    n.a.play('sitg', { dur: 3 });
  } else if (every('oc', 5)) setTimeout(() => H.rekni(g, n, 'ocista'), 700);
}

// ---------- the waiter: kindness as a natural disaster ----------
AI.vi_oskar = (n, dt, g) => {
  const c = H.cil(g, -1.4, -5);
  n.ex = (n.ex || 9) - dt;
  if (n.pise > 0) {
    // takes an order
    n.pise -= dt;
    n.v = 0;
    const e = n.pro;
    e && n.face(e.pos.x, e.pos.z, dt);
    if (n.pise <= 0) {
      n.obj = { e, t: 7 };
      n.pro = null;
    }
    return;
  }
  if (n.obj && (n.obj.t -= dt) < 0 && !n.x.tac) {
    // through the kitchen door and back with a lobster
    const k = H.cil(g, HALA.kuchyne.x + 1.9, HALA.kuchyne.z);
    if (n.go(k.x, k.z, 2.4, dt, 0.5)) {
      n.x.tac = 'h';
      n.pro = n.obj.e;
      n.hum = 1;
      n.obj = null;
    }
    return;
  }
  if (n.x.tac) {
    // brings what is on the tray to the guest, wherever he is
    const e = n.pro && H.vHale(g, n.pro) ? n.pro : nejPes(g, n);
    if (!e || !e.x.v_zu) {
      n.v = damp(n.v, 0, 6, dt);
      if ((n.cek = (n.cek || 0) + dt) > 6) {
        n.x.tac = '';
        n.cek = 0;
      }
      return;
    }
    n.cek = 0;
    if (n.go(e.pos.x, e.pos.z, n.hum ? 2.7 : 2.35, dt, 0.95) && e.down <= 0) {
      const k = n.x.tac;
      n.x.tac = '';
      const od = { x: n.pos.x, y: 1.15, z: n.pos.z };
      g.send({ k: 'vista:dej', t: e.team.id, z: k, o: od });
      podej(g, e, k, od, 0.35);
      H.rekni(g, n, n.hum ? 'nesu' : n.vrat ? 'vratit' : 'pridat');
      n.a && n.a.play('wave', { dur: 0.9 });
      n.hum = n.vrat = 0;
      n.pro = null;
      n.ex = 11;
      n.odd = 1.6;
    }
    return;
  }
  if (n.odd > 0) {
    n.odd -= dt;
    n.v = 0;
    return;
  }
  // tidies up what has fallen: and gives it back
  const q = S.kusy && S.kusy.l.find(q => q.lezi && q.t > 3.5);
  if (q) {
    if (n.go(q.pos.x, q.pos.z, 2.2, dt, 0.6)) {
      n.x.tac = q.k;
      n.vrat = 1;
      n.pro = null;
      PRYC(g, q.id);
      n.a && n.a.play('crouch', { dur: 0.8 });
    }
    return;
  }
  // somebody is leaving with only a few things? He surely forgot something
  if (n.ex < 0) {
    const e = nejPes(g, n);
    if (e && mam(e).length > 2 && hyp(e.pos.x - S.mp[3].x, e.pos.z - S.mp[3].z) > 4.5) {
      const p = S.mp[n.vv ? 0 : 1];
      if (n.go(p.x, p.z + 0.95, 2.4, dt, 0.4)) {
        n.x.tac = MISTO[n.vv ? 0 : 1].k;
        n.vv = !n.vv;
        n.pro = e;
      }
      return;
    }
    n.ex = 3;
  }
  if (n.go(c.x + Math.sin(n.t * 0.13) * 3.2, c.z, 1.1, dt, 0.5)) n.v = 0;
};
const nejPes = (g, n) => {
  let b = null,
    d = 60;
  for (const e of g.ents)
    if (e.kind === 'dog' && e.x.v_zu && H.vHale(g, e) && e.dist(n) < d) {
      d = e.dist(n);
      b = e;
    }
  return b;
};
function objednej(g, t, quiet) {
  if (!quiet) g.send({ k: 'vista:objednal', t: t.id });
  const n = H.najdi(g, 'vi_oskar');
  if (!n) return;
  if (!quiet) H.naPokoj(g, t, 1900, 'humr');
  if (g.simHost() && !n.obj && !(n.pise > 0)) {
    n.pise = 2.2;
    n.pro = t.dog;
  }
  H.rekni(g, n, 'objednat');
}

// ---------- the dog as a guest ----------
// balance: an upside down pendulum. Weight makes it slower and nastier, a friend close behind him holds him up
function rovnovaha(g, e, dt) {
  const kg = kila(mam(e)),
    t = e.team,
    o = t.owner,
    w = clamp(wrap(e.yaw - (e.vLy_ ?? e.yaw)) / Math.max(dt, 0.004), -5, 5);
  e.vLy_ = e.yaw;
  e.vPodp = H.vHale(g, o) && o.dist(e) < 1.55 && o.down <= 0 ? 1 : 0;
  const k = 34 - kg * 1.25 + e.vPodp * 15,
    c = 3.4 + e.vPodp * 2.6,
    v = hyp(e.vx, e.vz);
  let f = w * v * (0.32 + kg * 0.055) + Math.sin(g.time * 3.1) * v * kg * 0.05;
  if (t.on && t.r && t.tens > 0.15) f += (t.r.bx * Math.cos(e.yaw) - t.r.bz * Math.sin(e.yaw)) * t.tens * (2 + kg * 0.35);
  if (!isFinite(f)) f = 0;
  e.vKo = e.vKo || 0;
  e.vKv = e.vKv || 0;
  e.vKv += (f - k * e.vKo - c * e.vKv) * dt;
  e.vKo += e.vKv * dt;
  if (Math.abs(e.vKo) > 0.62) {
    const s = Math.sign(e.vKo);
    e.vKo = e.vKv = 0;
    g.fall(e, 1.5, Math.cos(e.yaw) * s * 2.2, -Math.sin(e.yaw) * s * 2.2);
  }
  e.x.v_ko = Z(e.vKo);
}
// the cat walks by
function pokuseni(g, e, dt) {
  e.vPkT = Math.max(0, (e.vPkT || 0) - dt);
  const n = H.najdi(g, 'vi_kocka');
  if (e.vPk) {
    const q = e.vPk;
    q.t -= dt;
    e.x.v_dr = 1;
    if (q.t <= 0) {
      e.x.v_dr = 0;
      e.vPk = null;
      e.vPkT = 24;
      S.pkN = (S.pkN || 0) + 1;
      const ok = e.ctl === 'bot' ? S.pkN % 4 !== 0 : q.d > 0.75;
      if (ok) return void g.emit('zadrzel', { e });
      // he is a dog again
      e.x.v_st = 0;
      e.vLov = 1.5;
      e.vLovc = n;
      g.barkAt(e);
      g.send({ k: 'vista:kocka' });
      if (g.simHost() && n) {
        n.x.u = 3;
        n.kf = 0;
      }
      fx('start', { x: e.pos.x, z: e.pos.z });
      g.shake(0.15, e);
    }
    return;
  }
  if (n && e.vPkT <= 0 && e.x.v_st && e.down <= 0 && !(n.x.u > 0) && e.dist(n) < 3.4) {
    e.vPk = { t: 1.7, d: 0 };
    fx('napni', { x: e.pos.x, z: e.pos.z, vol: 0.6 });
  }
}

export const bufet = {
  init(g, st, h) {
    S = st;
    H = h;
    S.sl = MISTO.map(() => 0);
    S.ks = [];
    S.syt = [];
    // two legs: slower. JUMP changes between two legs and four
    const m0 = g.moveDog,
      j0 = g.jump;
    g.moveDog = function (e, dt) {
      if (e.x.v_zu && e.mine && !e.thr && !e.team.sp) {
        const I = e.in;
        if (e.vLov > 0) {
          if ((e.vLov -= dt) <= 0) {
            e.x.v_st = 1; // and nothing has happened
            e.run = 0;
            fx('svist', { x: e.pos.x, z: e.pos.z, vol: 0.4 });
          }
          const n = e.vLovc;
          if (n) {
            const dx = n.pos.x - e.pos.x,
              dz = n.pos.z - e.pos.z,
              d = hyp(dx, dz) || 1;
            I.x = dx / d;
            I.z = dz / d;
          }
          I.m = 1;
          I.run = true;
          if (e.run < 2 && e.down <= 0) {
            e.run = 2;
            e.v = Math.max(e.v, 6.6);
            e.lastTap = this.time;
          }
        } else if (e.x.v_st) {
          // hurrying is allowed, it only wobbles more. Down on all fours: JUMP, a fall, or the cat
          const kl = I.run && I.m > 0.2 ? 0.86 : 0.62;
          I.run = false;
          I.m *= (e.vPk ? 0.25 : kl) / (1 + kila(mam(e)) * 0.022);
        }
      }
      m0.call(this, e, dt);
    };
    g.jump = function (e) {
      if (e && e.kind === 'dog' && e.x.v_zu && !e.thr && !e.team.sp && e.down <= 0) {
        e.x.v_st = e.x.v_st ? 0 : 1;
        fx('svist', { x: e.pos.x, z: e.pos.z, vol: 0.5 });
        if (e.x.v_st) e.run = 0;
        return;
      }
      j0.call(this, e);
    };
  },
  // the room exists: dishes on the table, tray for the waiter
  vybav(g) {
    S.mp = MISTO.map(q => H.cil(g, q.x, q.z));
    S.mm = MISTO.map((q, i) => {
      const m = kus(q.k),
        p = S.mp[i];
      m.position.set(p.x, B.h + 0.03, p.z);
      m.rotation.y = i * 1.3 + 0.4;
      S.w.add(m);
      return m;
    });
    S.tac = tacek();
    S.w.add(S.tac);
    S.nat = new Map();
    S.vr = [];
  },
  host() {},
  // every phone, every dog
  pes(g, e, dt, tu) {
    if (e.a && e.a.nak !== undefined) {
      e.a.nak = damp(e.a.nak, Math.min(1.5, kila(mam(e)) * 0.075), 6, dt);
      e.a.kol = damp(e.a.kol, e.x.v_ko || 0, 14, dt);
      e.a.drz = e.x.v_dr || 0;
    }
    if (!e.mine) return;
    if (!tu) {
      if (e.x.v_zu) {
        // out of the house: the robe stays, the breakfast is in the bag
        const n = mam(e).length;
        if (n) e.team.inv.parek = (e.team.inv.parek || 0) + Math.min(6, n);
        for (const k of ['v_zu', 'v_st', 'v_nk', 'v_ko', 'v_dr']) delete e.x[k];
        e.vPk = null;
        e.vLov = 0;
      }
      e.vVt = 0;
      return;
    }
    if (!e.x.v_zu) {
      e.vVt = (e.vVt || 0) + dt;
      const a = H.najdi(g, 'vi_alfred');
      if (e.vVt > 1.3 && !e.vV1 && a) {
        e.vV1 = 1;
        if (!H.rekni(g, a, 'vitej')) H.rekni(g, a, 'znovu');
      }
      if (e.vVt > 3.4 || (e.vVt > 1.6 && S.byl)) {
        H.rekni(g, a, 'zupan');
        S.byl = 1;
        e.vV1 = 0;
        e.x.v_zu = 1 + (g.teams.indexOf(e.team) % 4);
        e.x.v_st = 1;
        e.run = 0;
        fx('svist', { x: e.pos.x, z: e.pos.z });
        g.parts.burst(hrud(e), 14, [0.96, 0.95, 0.92], { v: 1.6, up: 1.4, s: 0.05 });
        g.emit('zupan', { e, on: 1 });
      }
      return;
    }
    if (e.thr || e.team.sp) {
      if (mam(e)) vysyp(g, e, 1);
      e.x.v_st = 0;
      return;
    }
    if (e.down > 0) {
      if (!e.vVdn) {
        e.vVdn = 1;
        vysyp(g, e, 1);
        e.vPk = null;
        e.x.v_dr = 0;
      }
      e.x.v_ko = 0;
      return;
    }
    if (e.vVdn) {
      e.vVdn = 0;
      e.x.v_st = 1; // a guest gets up like a guest
    }
    if (e.x.v_st) {
      rovnovaha(g, e, dt);
      pokuseni(g, e, dt);
    } else {
      e.x.v_ko = 0;
      e.vKo = e.vKv = 0;
      // on all fours the robe is open: it loses one thing after another
      if (mam(e) && hyp(e.vx, e.vz) > 1.2 && (e.vLk_ = (e.vLk_ || 0) + dt) > 0.55) {
        e.vLk_ = 0;
        vysyp(g, e, 0);
      }
    }
  },
  step(g, dt) {
    // dishes grow back
    S.mm.forEach((m, i) => {
      const k = S.sl[i] > g.time ? 0 : 1;
      const s = (m.sk = damp(m.sk ?? 1, k, 12, dt));
      m.visible = s > 0.03;
      m.scale.setScalar(s * 1.7);
    });
    // what looks out of the robes
    for (const e of g.ents) {
      if (e.kind !== 'dog') continue;
      const s = e.x.v_zu && e.a.nak !== undefined && H.vHale(g, e) ? mam(e) : '';
      let q = S.nat.get(e);
      if (!q) S.nat.set(e, (q = { s: '', m: [] }));
      if (q.s !== s) {
        q.m.forEach(m => m.removeFromParent());
        q.s = s;
        q.m = [...s].slice(-6).map(k => {
          const m = kus(k);
          S.w.add(m);
          return m;
        });
      }
      if (!q.m.length) continue;
      const n = hrud(e),
        sy = Math.sin(e.yaw),
        cy = Math.cos(e.yaw);
      q.m.forEach((m, i) => {
        // collar left, right, middle, then under both arms and one on the head for luck
        const [a, b, c] = [[0.15, -0.1, 0.13], [-0.15, -0.1, 0.13], [0, -0.16, 0.2], [0.3, -0.28, 0.06], [-0.3, -0.28, 0.06], [0, 0.4, 0.0]][i];
        const w = Math.sin(g.time * 9 + i * 2) * 0.012 * Math.min(3, hyp(e.vx, e.vz));
        m.position.set(n.x + cy * a + sy * (c + (e.a.nak || 0) * 0.06), n.y + b + w, n.z - sy * a + cy * (c + (e.a.nak || 0) * 0.06));
        m.rotation.set(i < 3 ? -1.1 : 0.2, e.yaw + i, i < 3 ? 0.4 * (i - 1) : 0, 'YXZ');
        m.scale.setScalar(1.2);
        m.visible = e.a.mesh.visible;
      });
    }
    // the tray in the waiter's hand
    const o = H.najdi(g, 'vi_oskar');
    S.tac.visible = !!(o && o.a);
    if (o && o.a) {
      const h = o.a.hand('L', V3());
      const y = Math.max(h.y, o.pos.y + 1.12),
        px = o.pos.x + Math.sin(o.yaw + 0.75) * 0.4,
        pz = o.pos.z + Math.cos(o.yaw + 0.75) * 0.4;
      S.tac.position.set(px, y, pz);
      const k = o.x.tac || '';
      if (S.tk !== k) {
        S.tk = k;
        S.tm && S.tm.removeFromParent();
        S.tm = k ? kus(k) : null;
        if (S.tm) S.tac.add(S.tm);
      }
    }
    if (g.team0.vydel && !mam(g.team0.dog)) {
      const v = g.team0.vydel,
        m = g.md('vista');
      g.team0.vydel = 0;
      if (v > (m.best || 0)) m.best = v;
      g.record && g.record('snidane', v, g.team0.owner);
    }
  },
  act(g, e) {
    const t = e.team,
      d = t.dog;
    if (e.kind === 'dog') {
      if (e.vPk) return { i: '🐈', n: 'DRŽ SE', pri: 9, hold: 1, f: dt => e.vPk && (e.vPk.d += dt) };
      if (!e.x.v_zu) return null;
      const q = S.kusy.near(e.pos, 1.2);
      if (q)
        return {
          i: IKONA[q.k],
          n: 'SNÍST',
          pri: 5,
          f() {
            PRYC(g, q.id);
            snist(g, e, q.k);
          },
        };
      const i = misto(g, e, 1.35);
      if (i >= 0)
        return {
          i: IKONA[MISTO[i].k],
          n: 'SNÍST',
          pri: 5,
          f() {
            if (S.sl[i] > g.time) return;
            S.sl[i] = g.time + NOVE;
            g.send({ k: 'vista:vzal', i });
            snist(g, e, MISTO[i].k);
          },
        };
      return { i: '🐾', n: '', idle: 1, pri: 5, f() {} };
    }
    const mamPsa = d.x.v_zu && H.vHale(g, d) && d.dist(e) < 3.2 && d.down <= 0;
    const n = mam(d) && d.dist(e) < 4 && host_(g, e, 2.7);
    if (n) return { i: IKONA[mam(d).slice(-1)], n: 'PRODAT', pri: 7, f: () => prodej(g, t, n) };
    if (mamPsa) {
      const q = S.kusy.near(e.pos, 1.3);
      if (q)
        return {
          i: IKONA[q.k],
          n: 'DO ŽUPANU',
          pri: 6,
          f() {
            PRYC(g, q.id);
            dej(g, d, q.k, { x: q.pos.x, y: 0.3, z: q.pos.z });
          },
        };
      const i = misto(g, e);
      if (i >= 0) return { i: IKONA[MISTO[i].k], n: 'DO ŽUPANU', pri: 6, f: () => S.sl[i] <= g.time && vezmi(g, t, i) };
      // the other pair carries something as well
      const c = g.ents.find(q => q.kind === 'dog' && q.team !== t && mam(q) && q.dist(e) < 1.5);
      if (c) return { i: '🫳', n: 'VYTÁHNOUT', pri: 6, f: () => vytahni(g, t, c) };
    }
    const o = H.najdi(g, 'vi_oskar');
    if (o && e.dist(o) < 2 && !(o.pise > 0) && !o.x.tac) return { i: '🦞', n: 'OBJEDNAT', pri: 5, f: () => every('obj', 3) && objednej(g, t) };
    return { i: '🍺', n: '', idle: 1, pri: 3, f() {} };
  },
  stek(g, e) {
    // every bark is an order
    const o = H.najdi(g, 'vi_oskar');
    if (e.x.v_zu && o && e.dist(o) < 11 && every('obj', 3)) objednej(g, e.team);
  },
  bot(g, e, dt) {
    const t = e.team,
      o = t.owner,
      d = t.dog;
    if (e.down > 0) return true;
    if (e.kind === 'dog') {
      if (!e.x.v_zu || e.vLov > 0) {
        if (!(e.vLov > 0)) e.in.m = 0;
        return true;
      }
      e.x.v_st = 1;
      // stays close in front of the owner so that he can be held up
      const s = Math.sin(o.yaw),
        c = Math.cos(o.yaw),
        x = o.pos.x + s * 1.0 + c * 0.45,
        z = o.pos.z + c * 1.0 - s * 0.45,
        q = hyp(x - e.pos.x, z - e.pos.z);
      if (q > 0.55) g.steer(e, x, z, clamp(q * 0.9, 0.35, 1), dt, false, 0.4);
      else {
        e.in.m = 0;
      }
      return true;
    }
    // the robot owner: behind the dog, stuffs whatever is in reach, sells to whoever is hungry
    const s = Math.sin(d.yaw),
      c = Math.cos(d.yaw),
      n = d.x.v_zu && mam(d) && host_(g, d, 2.6),
      i = d.x.v_st && !n ? misto(g, d, 1.7) : -1,
      l = !n && d.x.v_st && e.dist(d) < 3 ? S.kusy.near(e.pos, 2.6) : null, // what has fallen goes back in
      x = l ? l.pos.x : d.pos.x - s * 1.05 - c * 0.35,
      z = l ? l.pos.z : d.pos.z - c * 1.05 + s * 0.35,
      q = hyp(x - e.pos.x, z - e.pos.z);
    if (l && q < 0.8 && (e.vBT || 0) > 0.9) {
      e.vBT = 0;
      PRYC(g, l.id);
      dej(g, d, l.k, { x: l.pos.x, y: 0.3, z: l.pos.z });
    }
    if (q > 0.5) g.steer(e, x, z, clamp(q * 0.8, 0.3, 1), dt, q > 5, 0.4);
    else e.in.m = 0;
    e.vBT = (e.vBT || 0) + dt;
    if (n && e.vBT > 0.75 && e.dist(d) < 3.5) {
      e.vBT = 0;
      prodej(g, t, n);
    } else if (i >= 0 && e.vBT > 1.15 && e.dist(d) < 2.6) {
      e.vBT = 0;
      vezmi(g, t, i);
    }
    return true;
  },
  msg: {
    vzal(g, o) {
      if (!S.w) return;
      S.sl[o.i] = g.time + NOVE;
      const t = o.t && g.teams.find(q => q.id === o.t);
      if (t) vzal(g, t, o.i, MISTO[o.i].k);
    },
    dej(g, o) {
      const t = g.teams.find(q => q.id === o.t);
      if (!t) return;
      if (S.w) podej(g, t.dog, o.z, o.o, 0.35);
      else if (t.dog.mine) vloz(g, t.dog, o.z);
    },
    sype(g, o) {
      if (S.w) sype(g, o.a);
    },
    pryc(g, o) {
      if (S.w) S.kusy.del(o.id);
    },
    prodej(g, o) {
      const t = g.teams.find(q => q.id === o.t),
        n = g.npcs.find(q => q.o.vi === 'ocista' + o.i);
      if (!t || !n) return;
      if (S.w) prodano(g, t, n, o.z);
    },
    objednal(g, o) {
      const t = g.teams.find(q => q.id === o.t);
      if (t) objednej(g, t, 1);
    },
    krad(g, o) {
      const t = g.teams.find(q => q.id === o.t);
      if (t && t.dog.mine) {
        t.dog.x.v_nk = mam(t.dog).slice(0, -1);
        t.dog.vKv = (t.dog.vKv || 0) + 1.6;
      }
    },
    kocka(g) {
      const n = H.najdi(g, 'vi_kocka');
      if (n && g.simHost()) {
        n.x.u = 3;
        n.kf = 0;
      }
    },
  },
};
function dej(g, d, k, od) {
  g.send({ k: 'vista:dej', t: d.team.id, z: k, o: od });
  podej(g, d, k, od, 0.35);
}
function vytahni(g, t, c) {
  const k = mam(c).slice(-1);
  if (!k || !every('krad', 0.7)) return;
  g.send({ k: 'vista:krad', t: c.team.id });
  if (c.mine) c.x.v_nk = mam(c).slice(0, -1);
  dej(g, t.dog, k, hrud(c));
}
function snist(g, e, k) {
  e.a.do('eat', 0.7);
  sample('mlask', { x: e.pos.x, z: e.pos.z, vol: 0.9 });
  e.fat = Math.min(1.7, (e.fat || 0) + J[k].kg * 0.07);
  e.poo = Math.min(1, e.poo + J[k].kg * 0.05);
  g.parts.burst(e.a.mouth(V3()), 8, [0.9, 0.7, 0.4], { v: 1, up: 1.3, s: 0.018 });
  g.emit('eat', { e, k: 'parek' });
}
