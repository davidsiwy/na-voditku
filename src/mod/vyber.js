// The guns he owns, in a row above the thumb: a tap takes one.
import { WEAPONS } from '../zbrane/jadro.js';
const RADA = ['parkomat', 'okurkovnice', 'knedlomet', 'utopenec'];
let S;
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
      l = g.role === 'owner' && !g.mode && !g.ui.pc ? RADA.filter(k => k === t.guns.$a || k === t.guns.$b || g.hasWeapon(k)) : [],
      s = l.length > 1 ? l.join() + '|' + (t.gun || t.guns.$a) : '';
    if (s === S.s) return;
    S.s = s;
    S.el.innerHTML = s ? l.map(k => `<button data-k=${k} class="${k === (t.gun || t.guns.$a) ? 'on' : ''}">${WEAPONS[k].i}</button>`).join('') : '';
  },
};
