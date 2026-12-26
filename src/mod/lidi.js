// Everybody in the park can be shot. It pays a little, and whoever is seen doing it has the law behind him.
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
  if (m.me) zlocin(g, m, P ? 2 : 1);
}
// STARS. The law walks its beat in pairs and minds its own business. What it sees, it chases: one star is a ticket, a dead cop is two,
// a dead patrol is three. Out of their sight for a few seconds and it is over
const vidi = (g, m) => g.npcs.some(n => n.type === 'polda' && n.a && !(n.zem > 0) && hyp(n.pos.x - m.x, n.pos.z - m.z) < 30);
function zlocin(g, m, tezky) {
  S.zl = g.time - (S.zlT || -99) > 45 ? 1 : (S.zl || 0) + 1;
  S.zlT = g.time;
  S.kdo = m.t;
  if (tezky > 1) S.hv = Math.min(3, Math.max(2, S.hv + 1));
  else if (!S.hv && (vidi(g, m) || S.zl >= 3)) S.hv = 1;
  if (S.hv) S.ztr = 0;
  hvezdy(g);
}
const hvezdy = g => {
  if (S.hvp === S.hv) return;
  S.hvp = S.hv;
  const m = { k: 'lidi:hv', n: S.hv };
  g.send(m);
  ukaz(g, m);
};
function ukaz(g, m) {
  if (m.n > (S.uk || 0)) bum('sir', null, 0.7);
  S.uk = m.n;
  S.el.textContent = '🚨'.repeat(m.n);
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
  const t = g.teams.find(q => q.id === S.kdo),
    e = t && t.owner,
    d = e ? hyp(e.pos.x - n.pos.x, e.pos.z - n.pos.z) : 99;
  if (!S.hv || !e || d > 60) {
    // on the beat, the second one follows the first
    const k = n.o.v && g.npcBy(n.o.v);
    if (k && k.a && !(k.zem > 0) && !k.x.pryc) {
      const dk = hyp(k.pos.x - n.pos.x, k.pos.z - n.pos.z);
      n.go(k.pos.x + Math.cos(k.yaw) * 0.9, k.pos.z - Math.sin(k.yaw) * 0.9, dk > 3 ? 3 : 1.35, dt, 0.4);
    } else n.walk(1.2, dt);
  } else if (g.time < (n.pau || 0)) n.v = 0;
  else {
    const R = S.hv > 2 ? 5.7 : 5.1;
    n.go(e.pos.x, e.pos.z, n.brz ? 0.8 : R, dt, 0.8);
    if (d < 1.4 && !e.x.ko) {
      n.pau = g.time + 1.3;
      n.v = 0;
      n.a?.do?.('hod', 0.35);
      if (S.hv < 2) {
        // a ticket, a salute, and off they go
        const m = { k: 'lidi:pok', t: t.id };
        g.send(m);
        pokuta(g, m);
        n.say?.(['A příště to bude dražší.', 'Hezkej den.'], { force: 1 });
        S.hv = S.zl = 0;
        hvezdy(g);
      } else {
        const m = { k: 'lidi:o', i: n.i };
        g.send(m);
        obusek(g, m);
        g.hony.hurt(g, e, { vx: Math.sin(n.yaw) * 3, vz: Math.cos(n.yaw) * 3, w: 'kous', n });
      }
    }
    if (every('pol' + n.i, 6 + (n.i % 4)) && d < 18) n.say?.([HLASKY[Math.floor(Math.random() * HLASKY.length)]], { force: 1 });
  }
  n.pos.x += Math.sin(n.yaw) * n.v * dt;
  n.pos.z += Math.cos(n.yaw) * n.v * dt;
  g.W.collide(n.pos, 0.3);
  return true;
}
// comes from somewhere he does not see
function prijed(g, o, R, v, u) {
  for (let i = 0; i < 24; i++) {
    const a = (R > 40 ? Math.random() * 6.28 : o.yaw + Math.PI + (Math.random() - 0.5) * 2.4),
      r = R - (i % 4) * 3,
      x = u ? u.pos.x + 1 + (i % 5) * 0.4 : o.pos.x + Math.sin(a) * r,
      z = u ? u.pos.z + (i % 3) * 0.5 : o.pos.z + Math.cos(a) * r;
    if (g.W.dist(x, z) < 1 || g.W.near(x, z, 0.7, []).length) continue;
    const n = g.spawn('polda', S.cp++ % 2 ? 'polda_a' : 'polda_b', x, z, { v });
    n.ov = polda;
    return n;
  }
  return null;
}
function pokuta(g, m) {
  const t = g.team0;
  if (t.id !== m.t) return;
  if (!t.owner.mine) return; // two phones, one purse: he pays once
  const c = Math.min(800, Math.round(t.money * 0.08 / 10) * 10);
  g.pop('POKUTA', V3(t.owner.pos.x, t.owner.pos.y + 2.2, t.owner.pos.z), '#ff5a3c');
  if (c) g.earn(t, -c, 'Pokuta');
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
    S = { hv: 0, zl: 0, cp: 0 };
    g.defs.polda_a = { ...NPCS.policajt, id: 'polda_a' };
    g.defs.polda_b = { ...NPCS.policajt, id: 'polda_b', gloves: 0x24324f, wide: 1.25 };
    S.el = document.createElement('div');
    S.el.id = 'hledan';
    (g.ui.root || document.body).appendChild(S.el);
  },
  leave() {
    S.hv = S.zl = S.uk = S.hvp = 0;
    S.el.textContent = '';
    S.par = [];
  },
  step(g) {
    if (!g.ui.game || !S.uk) return;
    if (every('sirena', 2.6)) {
      const n = g.npcs.find(n => n.type === 'polda' && n.a && !(n.zem > 0));
      if (n) bum('sir', n.pos, 0.55);
    }
  },
  host(g, dt) {
    if (!g.ui.game || g.ride || g.isl === 'vista') return;
    const P = g.npcs.filter(n => n.type === 'polda');
    for (const n of P) {
      if (n.x.pryc) g.despawn(n);
      else if (!n.ov) n.ov = polda;
    }
    const zivi = P.filter(n => !(n.zem > 0) && !n.x.pryc),
      L = g.ents.filter(e => e.kind === 'owner' && !e.team.hid);
    // far from everybody they are not needed
    for (const n of zivi) if (!L.some(e => hyp(e.pos.x - n.pos.x, e.pos.z - n.pos.z) < 120)) g.despawn(n);
    if (S.hv) {
      const t = g.teams.find(q => q.id === S.kdo),
        e = t && t.owner;
      if (!e || e.x.ko) S.hv = 0;
      else {
        const bl = Math.min(99, ...zivi.map(n => hyp(n.pos.x - e.pos.x, n.pos.z - e.pos.z)));
        S.ztr = bl > (S.hv > 1 ? 30 : 24) ? (S.ztr || 0) + dt : 0;
        if (S.ztr > 4 + S.hv) {
          S.hv = S.zl = 0;
          zivi[0]?.say?.(['Kam zmizel?', 'Ten je rychlej.', 'Jdem na kafe.'], { force: 1 });
        } else if (zivi.length < S.hv + 1 && g.time > (S.pos || 0)) {
          S.pos = g.time + 5;
          prijed(g, e, 34, 0);
        }
      }
      hvezdy(g);
      return;
    }
    // the beat: one pair in this part of the park, a new one a while after the old one is gone
    if (zivi.length) S.kdy = g.time + 35;
    else if (g.time > (S.kdy ?? 25) && L.length) {
      const e = L[Math.floor(Math.random() * L.length)],
        a = prijed(g, e, 46, 0);
      if (a) prijed(g, e, 46, a.i, a);
    }
  },
  on: {
    hurt(o, g) {
      if (!jde(o.n)) return;
      // nobody touches the guests of the hotel, nor the people inside a house
      if (g.isl === 'vista' || g.room) return void (o.done = 1);
      if (!o.by || !o.by.team) return;
      o.done = 1;
      const n = o.n;
      g.parts.burst(V3(n.pos.x, n.pos.y + 1, n.pos.z), 6, [0.75, 0.04, 0.04], { v: 2.2, up: 2.4, s: 0.045 });
      const m = { k: 'lidi:h', i: n.i, d: r2((o.dmg || 8) * g.hony.sila(o.by)), vx: r2(o.vx || 0), vy: r2(o.vy || 0), vz: r2(o.vz || 0), x: r2(o.by.pos.x), z: r2(o.by.pos.z), t: o.by.team.id, me: o.by.ctl === 'bot' ? 0 : 1 };
      if (g.simHost()) rana(g, m);
      else g.send(m);
    },
  },
  msg: {
    h: (g, m) => g.simHost() && rana(g, m),
    k: (g, m) => konec(g, m),
    o: (g, m) => obusek(g, m),
    pok: (g, m) => pokuta(g, m),
    hv: (g, m) => ukaz(g, m),
  },
};
