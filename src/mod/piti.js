// Booze. Every one does something else, and every one is found somewhere else: in the nests of that part of the park.
// It works for a while, then it takes its price.
import { V3 } from '../actors.js';
import { fx, sample } from '../audio.js';
import { bum } from '../hony/zvuk.js';
const hyp = Math.hypot,
  r2 = v => Math.round(v * 100) / 100;
export const PITI = {
  pivo: { i: '🍺', n: 'ŘÍHNUTÍ', t: 0.1, o: 0.12, c: [1, 0.75, 0.2] },
  rum: { i: '🔥', n: 'DRAČÍ DECH', t: 4.5, o: 0.25, c: [1, 0.4, 0.1] },
  slivka: { i: '👊', n: 'DĚDOVA SÍLA', t: 7, o: 0.25, c: [0.75, 0.55, 1] },
  zelena: { i: '🍃', n: 'ZPOMALENÍ', t: 6, o: 0.2, c: [0.3, 1, 0.5] },
  vino: { i: '🍷', n: 'VŠICHNI TĚ MILUJOU', t: 12, o: 0.2, c: [1, 0.3, 0.55] },
  absint: { i: '👀', n: 'VIDÍŠ DVOJMO', t: 9, o: 0.45, c: [0.55, 1, 0.2] },
  vodka: { i: '🧊', n: 'NIC NECÍTÍŠ', t: 8, o: 0.3, c: [0.7, 0.9, 1] },
};
let S;
const jede = (e, k) => e.x.pi === k;
const pred = (g, e, R, uhel) =>
  g.npcs.filter(n => {
    if (!n.a || n.mrt || n.type === 'vendor' || (n.type !== 'havet' && n.quad)) return false;
    const dx = n.pos.x - e.pos.x,
      dz = n.pos.z - e.pos.z,
      d = hyp(dx, dz);
    const w = Math.atan2(dx, dz) - smer(g, e);
    return d < R && (d < 1.2 || Math.cos(w) > uhel);
  });
const smer = (g, e) => (e === g.me ? g.cam.yaw : e.yaw);
const rana = (g, e, n, dmg, k, up) => {
  const a = Math.atan2(n.pos.x - e.pos.x, n.pos.z - e.pos.z);
  g.zb.whack(n, { id: 'piti', dmg, vx: Math.sin(a) * k, vy: up, vz: Math.cos(a) * k, by: e });
};
// what he buys or finds goes into the pocket and does nothing until he drinks it
function dej(g, k, n, tise) {
  S.v[k] = Math.min(5, (S.v[k] || 0) + n);
  if (!S.k || !S.v[S.k]) S.k = k;
  S.s = null;
  if (tise) return;
  fx('mince', { vol: 0.4 });
  S.el.classList.remove('up');
  void S.el.offsetWidth;
  S.el.classList.add('up');
}
function vypij(g) {
  const e = g.me,
    k = S.k;
  if (!k || !(S.v[k] > 0) || e.x.pi || e.x.ko || e.down > 0 || g.mode) return;
  if (g.role === 'dog' && g.panicek && g.panicek.napoj(k)) {
    S.v[k]--;
    if (!S.v[k]) S.k = Object.keys(PITI).find(q => S.v[q] > 0) || k;
    S.s = null;
    return;
  }
  S.v[k]--;
  if (!S.v[k]) S.k = Object.keys(PITI).find(q => S.v[q] > 0) || k;
  const D = PITI[k];
  e.drunk = Math.min(0.9, (e.drunk || 0) + D.o);
  if (e.kind === 'owner') e.a.play?.('drink', { from: 1.2, dur: 0.8 });
  sample('lok', { x: e.pos.x, z: e.pos.z });
  e.x.pi = k;
  S.t = D.t + 0.45;
  S.max = S.t;
  S.kd = 0.45;
  const m = { k: 'piti:z', t: e.team.id, d: e.kind === 'dog' ? 1 : 0, p: k, y: r2(smer(g, e)) };
  g.send(m);
  zacni(g, m);
}
// seen and heard by everybody
function zacni(g, m) {
  const t = g.teams.find(q => q.id === m.t),
    e = t && (m.d ? t.dog : t.owner);
  if (!e || !e.a) return;
  const D = PITI[m.p];
  g.pop(D.i + ' ' + D.n, V3(e.pos.x, e.pos.y + 2.2, e.pos.z), '#ffd23e');
  if (m.p === 'zelena') S.zpom = g.time + D.t;
  if (m.p === 'vino') S.vino = { t: g.time + D.t, e };
  if (m.p !== 'pivo') return;
  setTimeout(() => {
    fx('krk', { x: e.pos.x, z: e.pos.z, vol: 1 });
    bum('vybuch', e.pos, 0.35);
    for (let r = 1; r < 9; r += 0.55)
      for (let i = -3; i <= 3; i++) {
        const a = m.y + i * 0.16;
        g.parts.add(e.pos.x + Math.sin(a) * r * 0.4, e.pos.y + (e.kind === 'dog' ? 0.6 : 1.5), e.pos.z + Math.cos(a) * r * 0.4, Math.sin(a) * 11, 0.4, Math.cos(a) * 11, { c: [0.85, 0.95, 0.35], s: 0.2, d: 0.7 });
      }
    g.shake(0.4, e);
  }, 450);
}
export default {
  id: 'piti',
  order: 66,
  init(g) {
    S = { k: 'pivo', v: { pivo: 1 }, t: 0, zpom: 0, vino: null, q: [] };
    g.piti = { dej: (k, n, q) => dej(g, k, n, q), vypij: () => vypij(g), zacni: m => zacni(g, m), dva: e => jede(e, 'absint'), zpomal: () => g.time < S.zpom, laska: () => (S.vino && g.time < S.vino.t ? S.vino.e : null), S };
    const r = g.ui.root || document.body;
    S.el = document.createElement('button');
    S.el.id = 'pit';
    S.el.innerHTML = '<e></e><b></b><i></i>';
    r.appendChild(S.el);
    S.el.addEventListener('pointerdown', ev => {
      ev.preventDefault();
      ev.stopPropagation();
      g.flaska.dolu(ev.pointerId); // a tap drinks, holding it pours it into the gun
    });
    addEventListener('keydown', ev => ev.code === 'KeyX' && !ev.repeat && ev.target.tagName !== 'INPUT' && g.ui.game && g.flaska.dolu('KeyX'));
    // the other bottles in the pocket: a tap takes one into the hand
    S.rada = document.createElement('div');
    S.rada.id = 'pitr';
    r.appendChild(S.rada);
    S.rada.addEventListener('pointerdown', ev => {
      const q = ev.target.closest('button');
      if (!q) return;
      ev.preventDefault();
      ev.stopPropagation();
      S.k = q.dataset.k;
      S.s = null;
    });
    S.two = document.createElement('div');
    S.two.id = 'kriz2';
    r.appendChild(S.two);
  },
  step(g, dt) {
    if (!g.ui.game) return;
    const e = g.me,
      k = e.x.pi,
      D = PITI[k];
    // the button: what I have, how many, how long it still works
    const mam = Object.keys(PITI).filter(q => S.v[q] > 0),
      vid = !g.mode && !g.paused && (mam.length || k),
      s = vid ? [k || S.k, mam.map(q => q + S.v[q]).join(), g.role].join('|') : '';
    if (s !== S.s) {
      S.s = s;
      const u = k || S.k;
      S.el.style.display = s ? 'block' : 'none';
      S.el.className = '' + (k ? 'on' : '');
      S.el.children[0].textContent = PITI[u].i;
      S.el.children[1].textContent = S.v[u] || '';
      if (!k) S.el.children[2].style.transform = 'scaleY(0)';
      S.rada.className = '';
      S.rada.innerHTML = s ? mam.filter(q => q !== u).map(q => `<button data-k=${q}>${PITI[q].i}</button>`).join('') : '';
    }
    if (k) S.el.children[2].style.transform = `scaleY(${Math.max(0, S.t / S.max).toFixed(2)})`;
    S.two.style.display = k === 'absint' && g.role === 'owner' ? 'block' : 'none';
    if (e.x.ko && k) S.t = 0;
    if (!k) return;
    const byl = S.kd > 0;
    S.kd -= dt;
    S.t -= dt;
    if (S.kd > 0) return;
    if (k === 'pivo' && byl) for (const n of pred(g, e, 8, 0.55)) rana(g, e, n, 45, 12, 6);
    if (k === 'rum') {
      const y = smer(g, e),
        P = V3(e.pos.x + Math.sin(y) * 0.4, e.pos.y + (e.kind === 'dog' ? 0.65 : 1.55), e.pos.z + Math.cos(y) * 0.4);
      for (let i = 0; i < 3; i++) {
        const a = y + (Math.random() - 0.5) * 0.4;
        g.parts.add(P.x, P.y, P.z, Math.sin(a) * 11 + e.vx, (Math.random() - 0.35) * 2, Math.cos(a) * 11 + e.vz, { c: [1, 0.35 + Math.random() * 0.4, 0.08], s: 0.16, grow: 0.5, g: -1, d: 0.6, glow: 2 });
      }
      if ((S.oh = (S.oh || 0) - dt) < 0) {
        S.oh = 0.14;
        bum('ohen', e.pos, 0.5);
        g.send({ k: 'piti:o', t: e.team.id, d: e.kind === 'dog' ? 1 : 0, y: r2(y) });
        for (const n of pred(g, e, 6.5, 0.86)) rana(g, e, n, 15, 2.5, 1.2);
      }
    }
    if (k === 'slivka') {
      // whatever he runs into flies
      e.zt = Math.max(e.zt || 0, 0.1);
      for (const n of pred(g, e, 1.7, -1)) {
        if (g.time < (n.slT || 0)) continue;
        n.slT = g.time + 0.5;
        rana(g, e, n, 90, 13, 7);
        fx('facka', { x: n.pos.x, z: n.pos.z });
        g.shake(0.35, e);
      }
    }
    if (S.t <= 0) {
      delete e.x.pi;
      // the price: numb legs after vodka, a head like a barrel after the rest
      if (k === 'vodka') S.po = 2.5;
      fx('skyt', { x: e.pos.x, z: e.pos.z });
    }
  },
  msg: {
    z: (g, m) => zacni(g, m),
    o(g, m) {
      const t = g.teams.find(q => q.id === m.t),
        e = t && (m.d ? t.dog : t.owner);
      if (!e || !e.a) return;
      for (let i = 0; i < 6; i++) {
        const a = m.y + (Math.random() - 0.5) * 0.4;
        g.parts.add(e.pos.x + Math.sin(a) * 0.4, e.pos.y + (m.d ? 0.65 : 1.55), e.pos.z + Math.cos(a) * 0.4, Math.sin(a) * 11, (Math.random() - 0.35) * 2, Math.cos(a) * 11, { c: [1, 0.35 + Math.random() * 0.4, 0.08], s: 0.16, grow: 0.5, g: -1, d: 0.6, glow: 2 });
      }
    },
    dej: (g, m) => m.t === g.team0.id && dej(g, m.p, m.n),
  },
  on: {
    panak: (o, g) => o.t === g.team0 && dej(g, 'pivo', 1),
  },
};
