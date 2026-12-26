// The guns he owns, in a row above the thumb: a tap takes one.
import { WEAPONS } from '../zbrane/jadro.js';
import { PSI } from './zuby.js';
import { RADA } from '../hony/arzenal.js';
let S;
// more than five do not fit over the thumb: the ones used last stay, always in the same order
function posledni(g, t) {
  const m = RADA().filter(k => WEAPONS[k] && (k === t.guns.$a || k === t.guns.$b || g.hasWeapon(k)));
  if (m.length < 6) return m;
  const U = (S.u ||= []),
    k = t.gun || t.guns.$a;
  if (U[0] !== k) S.u = [k, ...U.filter(q => q !== k)];
  const r = [...S.u, ...m.slice().reverse()].filter((q, i, a) => m.includes(q) && a.indexOf(q) === i).slice(0, 5);
  return m.filter(q => r.includes(q));
}
export default {
  id: 'vyber',
  order: 98,
  init(g) {
    S = { s: '', };
    S.el = document.createElement('div');
    S.el.id = 'zbr';
    (g.ui.root || document.body).appendChild(S.el);
    S.el.addEventListener('pointerdown', ev => {
      const q = ev.target.closest('button');
      if (!q) return;
      ev.preventDefault();
      ev.stopPropagation();
      const o = g.me;
      if (o.x.ko || o.down > 0) return;
      if (g.role === 'dog') return g.zuby.vezmi(q.dataset.k);
      g.zb.sel = 'own';
      g.hony.vzit(q.dataset.k);
    });
  },
  step(g, dt) {
    if (!g.ui.game) return;
    if (!S.hot) {
      // nobody shoots in the hotel
      S.hot = 1;
      const f = g.zbFire;
      g.zbFire = (t, ...a) => (g.room || g.ride ? undefined : f(t, ...a));
    }
    const t = g.team0,
      pes = g.role === 'dog',
      l = pes ? (g.mode || g.ui.pc ? [] : Object.keys(PSI).filter(g.zuby.mam)) : g.role === 'owner' && !g.mode && !g.ui.pc ? posledni(g, t) : [],
      s = l.length > 1 ? l.join() + '|' + (pes ? g.zuby.S.k : t.gun || t.guns.$a) : '';
    if (s === S.s) return;
    S.s = s;
    S.el.innerHTML = s ? l.map(k => `<button data-k=${k} class="${k === (pes ? g.zuby.S.k : t.gun || t.guns.$a) ? 'on' : ''}">${(pes ? PSI : WEAPONS)[k].i}</button>`).join('') : '';
  },
};
