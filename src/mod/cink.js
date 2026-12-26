// THE CLINK IS AN ORDER: whatever is under the cross, the dog goes for it. A boss in his teeth is dizzy and that is
// the moment to shoot. Five clinks in a glass, a new one from the pocket or at the stall.
import { V3 } from '../actors.js';
import { fx, sample, every } from '../audio.js';
import { bum } from '../hony/zvuk.js';
import { HAVET } from './hony.js';
import { BASE } from '../game.js';
const hyp = Math.hypot,
  r2 = (v) => Math.round(v * 100) / 100;
let S;
const zije = (n) => n && n.a && !n.mrt && !n.x.pryc;
const boss = (n) => n.type === 'havet' && HAVET[n.o.k]?.boss;
const od = V3();
// what is meant: under the cross, or near it, or whoever is on you
function koho(g, t) {
  const o = t.owner,
    A = g.zb.oko(o, 0, 0, 45);
  if (A.n && !A.n.team && A.n.type !== 'vendor' && !A.n.dk?.startsWith?.('vi_') && zije(A.n)) return A.n;
  const c = g.gfx.cam;
  c.getWorldDirection(od);
  let b = null,
    bw = 0.93;
  for (const n of g.npcs) {
    if (!zije(n) || (n.type !== 'havet' && n.type !== 'polda') || n.o?.k === 'vrana') continue;
    const x = n.pos.x - c.position.x,
      y = n.pos.y + 0.8 - c.position.y,
      z = n.pos.z - c.position.z,
      d = hyp(x, y, z),
      w = (x * od.x + y * od.y + z * od.z) / d + (boss(n) ? 0.03 : 0) - d * 0.0006;
    if (d < 45 && w > bw) ((b = n), (bw = w));
  }
  if (b) return b;
  let bd = 11;
  for (const n of g.npcs) {
    if (!zije(n) || n.type !== 'havet' || n.klid || n.o.k === 'hnizdo') continue;
    const d = hyp(n.pos.x - o.pos.x, n.pos.z - o.pos.z);
    if (d < bd) ((bd = d), (b = n));
  }
  return b;
}
function cinkni(g, t, puv) {
  if (g.time < (S.t || 0)) return;
  S.t = g.time + 0.8;
  const o = t.owner;
  if (o.x.ko || o.down > 0) return;
  if (t.beer < 0.15) {
    const v = g.piti.S.v;
    if (!(v.pivo > 0)) {
      fx('chyba');
      return g.pop('PRÁZDNÁ!', o.a.headTop(V3()), '#ff5a3c');
    }
    v.pivo--;
    t.beer = 1;
    sample('nalit', { vol: 0.8 });
    return g.pop('🍺', o.a.headTop(V3()), '#ffd23e');
  }
  puv.call(g, t);
  t.beer = Math.max(0, t.beer - 0.2);
  g.shake(0.12, o);
  const n = koho(g, t),
    m = { k: 'cink:vem', t: t.id, i: n ? n.i : -1 };
  if (n && t.on) g.setLeash(t, false);
  if (!n && t.dog.ctl === 'bot') t.dog.call = 20; // nobody to bite: he simply comes
  g.send(m);
  vem(g, m);
}
function vem(g, m) {
  const t = g.teams.find((q) => q.id === m.t),
    n = m.i >= 0 && g.npcBy(m.i),
    d = t && t.dog;
  if (!d || !d.a || d.x.ko) return;
  if (!zije(n)) return void (d.zur = null);
  d.zur = n;
  d.zurT = g.time + 7;
  d.call = 0;
  d.down = 0;
  d.a.do('bark', 0.5);
  fx('haf', { x: d.pos.x, z: d.pos.z });
  if (!boss(n)) g.pop('VEM HO!', t.owner.a.headTop(V3()), '#ffd23e');
}
// the teeth
function chnap(g, d, n) {
  d.zur = null;
  const a = Math.atan2(n.pos.x - d.pos.x, n.pos.z - d.pos.z);
  d.yaw = a;
  d.a.do('bark', 0.4);
  const m = { k: 'cink:chn', i: n.i, t: d.team.id, y: r2(a) };
  g.send(m);
  drz(g, m);
  if (n.type !== 'havet') g.zb.whack(n, { id: 'pes', dmg: 40, vx: Math.sin(a) * 7, vy: 5, vz: Math.cos(a) * 7, by: d });
  else if (boss(n)) ((d.vis = n), (d.visT = g.time + 2.6));
}
function drz(g, m) {
  const n = g.npcBy(m.i);
  const T = g.teams.find(q => q.id === m.t);
  if (T) T.dog.zur = null;
  if (!zije(n)) return;
  fx('hryz', { x: n.pos.x, z: n.pos.z, vol: 1 });
  bum('chcip', n.pos, 0.4);
  g.parts.burst(V3(n.pos.x, n.pos.y + 0.7, n.pos.z), 14, [0.7, 0.05, 0.04], { v: 3, up: 3, s: 0.07 });
  if (!g.simHost() || n.type !== 'havet') return;
  const B = boss(n);
  if (B && g.time > (n.ckT || 0) && !n.x.pod) {
    n.x.toc = 1;
    n.out = 3;
    n.run = 0;
    n.sk = null;
    n.klid = null;
    n.ckT = g.time + 6;
  }
  g.hony.ublizit(g, { i: n.i, d: B ? 30 : 90, vx: r2(Math.sin(m.y) * 8), vy: 5, vz: r2(Math.cos(m.y) * 8), t: m.t, a: 0, b: 1 });
}
// after everybody else has put his hands on it
function napoj(g) {
  S.hot = 1;
  const puv = g.cink,
    md = g.moveDog;
  g.cink = function (t) {
    return t.owner.mine && t.owner.ctl !== 'bot' ? cinkni(g, t, puv) : puv.call(this, t);
  };
  g.moveDog = function (e, dt) {
    const n = e.zur;
    if (!n) return md.call(this, e, dt);
    if (!zije(n) || g.time > e.zurT || e.x.ko || e.x.jed) {
      e.zur = null;
      return md.call(this, e, dt);
    }
    const x = n.pos.x - e.pos.x,
      z = n.pos.z - e.pos.z,
      d = hyp(x, z) || 1;
    if (e.ctl === 'bot') {
      // straight at him, faster than any dog
      const a = Math.atan2(x, z);
      e.yaw = a;
      e.vx = Math.sin(a) * 14;
      e.vz = Math.cos(a) * 14;
      e.v = e.sp = 14;
      e.run = 1;
      const k = Math.min(14 * dt, d);
      e.pos.x += (x / d) * k;
      e.pos.z += (z / d) * k;
      g.W.collide(e.pos, 0.2);
      e.pos.y = g.W.height(e.pos.x, e.pos.z);
      e.air = 0;
    } else {
      // a living dog runs by himself, only with wings
      md.call(this, e, dt);
      e.pos.x += e.vx * 0.6 * dt;
      e.pos.z += e.vz * 0.6 * dt;
      g.W.collide(e.pos, 0.2);
    }
    if (d < (boss(n) ? 2.4 : 1.5)) chnap(g, e, n);
  };
}
export default {
  id: 'cink',
  order: 97,
  init(g) {
    S = { t: 0 };
    g.cinkani = {
      stav() {
        const t = g.team0,
          p = Math.round(t.beer * 5) * 20;
        if (t.beer >= 0.15) return { i: '🍻', n: 'CINK', p, hl: g.npcs.some((n) => boss(n) && !n.mrt && hyp(n.pos.x - t.owner.pos.x, n.pos.z - t.owner.pos.z) < 25) };
        return g.piti.S.v.pivo > 0 ? { i: '🍺', n: 'NALÍT', p: 0, hl: 1 } : { i: '🫗', n: 'PRÁZDNÁ', p: 0, off: 1 };
      },
      rev(m) {
        const n = g.npcBy(m.i);
        if (!n || !n.a) return;
        n.a.do?.('bark', 1);
        bum(HAVET[n.o.k].zv, n.pos, 1.3);
        bum('zem', n.pos, 0.7);
        if (hyp(n.pos.x - g.me.pos.x, n.pos.z - g.me.pos.z) > 40) return;
        g.shake(0.6, g.me);
        const el = (S.el ||= (g.ui.root || document.body).appendChild(Object.assign(document.createElement('div'), { id: 'bossn' })));
        el.textContent = HAVET[n.o.k].n;
        el.classList.remove('on');
        void el.offsetWidth;
        el.classList.add('on');
      },
      // where he is going to land
      kruh: (x, z, R) => g.decals.add(x, z, R * 2, [1, 0.12, 0.05], 0.95, 0.9, { ring: 1 }),
    };
  },
  step(g) {
    if (!S.hot) napoj(g);
    if (!g.ui.game) return;
    const t = g.team0,
      o = t.owner;
    // fresh beer at the stall
    if (o.mine && t.beer < 0.99 && hyp(o.pos.x - BASE.x, o.pos.z - BASE.z) < 5.5) {
      t.beer = 1;
      sample('nalit', { vol: 0.6 });
      g.pop('🍺', o.a.headTop(V3()), '#ffd23e');
    }
    for (const q of g.teams) {
      const d = q.dog;
      if (!d.zur) continue;
      if (!zije(d.zur) || g.time > d.zurT) d.zur = null;
      // the one he is after
      else if (every('zurk' + q.id, 0.12)) g.decals.add(d.zur.pos.x, d.zur.pos.z, boss(d.zur) ? 3.4 : 1.7, [1, 0.78, 0.15], 0.9, 0.22, { ring: 1 });
    }
    for (const n of g.npcs) {
      if (!boss(n) || !n.a || n.mrt) continue;
      const T = !!n.x.toc;
      if (T && !n.ted) {
        g.pop('TEĎ!', V3(n.pos.x, n.pos.y + 3, n.pos.z), '#ffd23e');
        fx('start', { x: n.pos.x, z: n.pos.z, vol: 0.5 });
      }
      n.ted = T;
      if (T && every('hvezdy' + n.i, 0.07)) {
        const a = g.time * 7;
        for (const k of [0, 2.1, 4.2]) g.parts.add(n.pos.x + Math.sin(a + k) * 0.8, n.pos.y + 2.1, n.pos.z + Math.cos(a + k) * 0.8, 0, 0.1, 0, { c: [1, 0.85, 0.2], s: 0.17, d: 0.3, glow: 2.2 });
      }
    }
  },
  msg: {
    vem: (g, m) => vem(g, m),
    chn: (g, m) => drz(g, m),
    rev: (g, m) => g.cinkani.rev(m),
  },
};
