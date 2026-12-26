// Everybody in the park can be shot. It pays a little, and then the cops come. They can be shot too, and more of them come.
import { V3 } from '../actors.js';
import { NPCS } from '../roster.js';
import { fx, every } from '../audio.js';
import { bum } from '../hony/zvuk.js';
const hyp = Math.hypot,
  r2 = v => Math.round(v * 100) / 100,
  NE = ['vendor', 'potvora', 'havet', 'boss', 'statue', 'vi_sofer', 'holub'];
const HLASKY = ['Stát!', 'Kde má pes košík?', 'Občanku!', 'K zemi!', 'To bude na pokutu.', 'Volám posily!'];
let S;
const jde = n => n && !n.team && !n.quad && !NE.includes(n.type);
function rana(g, m) {
  const n = g.npcBy(m.i);
  if (!n || !jde(n) || n.zem > 0) return;
  const P = n.type === 'polda';
  n.zi = (n.zi ?? (P ? 70 : 45)) - m.d;
  if (n.zi > 0) {
    if (P) n.brz = 0.25;
    else {
      // runs for his life
      n.utek = { t: 7, x: m.x, z: m.z };
      n.ov ||= utika;
    }
    return;
  }
  const q = { ...m, k: 'lidi:k', x: r2(n.pos.x), z: r2(n.pos.z), p: P ? 1 : 0 };
  g.send(q);
  konec(g, q);
  S.hl = Math.min(6, S.hl + (P ? 0.5 : 1));
  S.t = 55;
  S.kdo = m.t;
}
function utika(n, dt, g) {
  if (n.zem > 0) {
    n.zem -= dt;
    n.down = Math.max(n.down, 0.6);
    n.v = 0;
    if (n.zem <= 0) {
      n.zi = undefined;
      n.ov = null;
      if (n.type === 'polda') n.x.pryc = 1;
    }
    return true;
  }
  const u = n.utek;
  if (!u || n.down > 0) return n.down > 0;
  if ((u.t -= dt) <= 0) {
    n.utek = n.ov = null;
    return false;
  }
  const a = Math.atan2(n.pos.x - u.x, n.pos.z - u.z);
  n.go(n.pos.x + Math.sin(a) * 8, n.pos.z + Math.cos(a) * 8, 5.4, dt, 0.4);
  n.pos.x += Math.sin(n.yaw) * n.v * dt;
  n.pos.z += Math.cos(n.yaw) * n.v * dt;
  g.W.collide(n.pos, 0.3);
  return true;
}
function konec(g, m) {
  const n = g.npcBy(m.i);
  if (!n) return;
  const P = V3(m.x, g.W.height(m.x, m.z) + 0.5, m.z);
  g.maso.masakr(g, P, m.vx, m.vz, 1.7);
  bum('chcip', P, 0.7);
  g.launch(n, m.vx * 1.3, Math.max(4.5, m.vy * 1.5), m.vz * 1.3);
  n.zem = m.p ? 6 : 50;
  n.utek = null;
  if (g.simHost()) n.ov = utika;
  if (m.t === g.team0.id) g.earn(g.team0, m.p ? 90 : 25 + ((m.i * 7) % 40), m.p ? 'Policajt' : 'Peněženka');
}
// ---------- a cop ----------
function polda(n, dt, g) {
  if (n.zem > 0) return utika(n, dt, g);
  if (n.down > 0) return (n.v = 0), true;
  n.brz = Math.max(0, (n.brz || 0) - dt);
  let e = null,
    d = 60;
  for (const q of g.ents) {
    if (!q.a || q.x.ko || q.team.hid) continue;
    const w = hyp(q.pos.x - n.pos.x, q.pos.z - n.pos.z) - (q.team.id === S.kdo ? 12 : 0) + (q.kind === 'dog' ? 3 : 0);
    if (w < d) ((d = w), (e = q));
  }
  if (!e || S.hl <= 0) {
    // nothing more to do here
    n.go(n.pos.x + Math.sin(n.yaw) * 6, n.pos.z + Math.cos(n.yaw) * 6, 2.5, dt, 0.4);
    if ((n.ven = (n.ven || 0) + dt) > 7) n.x.pryc = 1;
  } else {
    n.ven = 0;
    d = hyp(e.pos.x - n.pos.x, e.pos.z - n.pos.z);
    n.go(e.pos.x, e.pos.z, n.brz ? 0.5 : 5.3, dt, 0.6);
    if (d < 1.15) {
      n.v = 0;
      if (g.time > (n.uz || 0)) {
        n.uz = g.time + 1.3;
        g.hony.hurt(g, e, { vx: Math.sin(n.yaw) * 4, vz: Math.cos(n.yaw) * 4, w: 'kous', n });
        const m = { k: 'lidi:o', i: n.i };
        g.send(m);
        obusek(g, m);
      }
    }
    if (every('pol' + n.i, 5 + (n.i % 4)) && d < 18) n.say?.([HLASKY[Math.floor(Math.random() * HLASKY.length)]], { force: 1 });
  }
  n.pos.x += Math.sin(n.yaw) * n.v * dt;
  n.pos.z += Math.cos(n.yaw) * n.v * dt;
  g.W.collide(n.pos, 0.3);
  return true;
}
function obusek(g, m) {
  const n = g.npcBy(m.i);
  if (!n || !n.a) return;
  n.a.do?.('hod', 0.35);
  fx('facka', { x: n.pos.x, z: n.pos.z });
}
export default {
  id: 'lidi',
  order: 64,
  init(g) {
    S = { hl: 0, t: 0, n: 0 };
    g.defs.polda_a = { ...NPCS.policajt, id: 'polda_a' };
    g.defs.polda_b = { ...NPCS.policajt, id: 'polda_b', gloves: 0x24324f, wide: 1.25 };
    S.el = document.createElement('div');
    S.el.id = 'hledan';
    (g.ui.root || document.body).appendChild(S.el);
  },
  step(g, dt) {
    if (!g.ui.game) return;
    const l = g.npcs.filter(n => n.type === 'polda' && !(n.zem > 0)),
      k = l.length;
    if (k !== S.n) {
      S.n = k;
      S.el.textContent = '🚨'.repeat(Math.min(6, k));
    }
    if (k && every('sirena', 2.4)) bum('sir', l[0].pos, 0.6);
  },
  host(g, dt) {
    for (const n of g.npcs.filter(n => n.type === 'polda')) {
      if (n.x.pryc) g.despawn(n);
      else if (!n.ov) n.ov = polda;
    }
    if (S.hl <= 0 || (g.isl || 'park') !== 'park') return;
    if ((S.t -= dt) <= 0) return void (S.hl = 0);
    const t = g.teams.find(q => q.id === S.kdo),
      o = t && t.owner;
    if (!o || o.x.ko) return void (S.hl = o ? 0 : S.hl);
    const l = g.npcs.filter(n => n.type === 'polda' && !(n.zem > 0));
    if (l.length >= Math.min(6, 1 + Math.floor(S.hl)) || (S.sp = (S.sp ?? 2.5) - dt) > 0) return;
    S.sp = 1.6;
    const a = Math.random() * 6.28;
    for (let r = 27; r > 14; r -= 3) {
      const x = o.pos.x + Math.sin(a) * r,
        z = o.pos.z + Math.cos(a) * r;
      if (g.W.dist(x, z) < 1 || g.W.near(x, z, 0.8, []).length) continue;
      const n = g.spawn('polda', Math.random() < 0.5 ? 'polda_a' : 'polda_b', x, z, {});
      n.ov = polda;
      return;
    }
  },
  on: {
    hurt(o, g) {
      if (!jde(o.n) || !o.by || !o.by.team || (g.isl || 'park') !== 'park') return;
      o.done = 1;
      const n = o.n;
      g.parts.burst(V3(n.pos.x, n.pos.y + 1, n.pos.z), 6, [0.75, 0.04, 0.04], { v: 2.2, up: 2.4, s: 0.045 });
      const m = { k: 'lidi:h', i: n.i, d: r2((o.dmg || 8) * g.hony.sila(o.by)), vx: r2(o.vx || 0), vy: r2(o.vy || 0), vz: r2(o.vz || 0), x: r2(o.by.pos.x), z: r2(o.by.pos.z), t: o.by.team.id };
      if (g.simHost()) rana(g, m);
      else g.send(m);
    },
  },
  msg: {
    h: (g, m) => g.simHost() && rana(g, m),
    k: (g, m) => konec(g, m),
    o: (g, m) => obusek(g, m),
  },
};
