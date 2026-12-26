// The counter: what is sold out, and what a dog can take when the seller turns to his pot.
import { wrap, dampA } from '../actors.js';
import { fx, sample } from '../audio.js';
import { COUNTER, FOODS, GOLD_PAUSE, foodKey } from './data.js';
import { line } from './lide.js';

let gold = -1e9;
export const bought = (g, k) => {
  if (k === 'zlatyparek') gold = g.time;
};
export const sold = (g, k) => k === 'zlatyparek' && g.time - gold < GOLD_PAUSE;

// he turns away for a moment, but not when he knows you
export function host(g, dt) {
  for (const n of g.npcs) {
    if (n.type !== 'vendor' || !n.a || !COUNTER[n.o.shop]) continue;
    n.potY ??= n.o.yaw ?? n.yaw;
    n.pot = (n.pot ?? 5) - dt;
    if (n.pot < 0) {
      n.pot = 11;
      n.ov = null;
      delete n.x.zad;
    } else if (n.pot < 3.2 && !(g.time < (n.guard || 0)) && !n.ov) {
      n.x.zad = 1;
      n.ov = (q, d) => {
        q.v = 0;
        q.yaw = dampA(q.yaw, q.potY + Math.PI, 9, d);
        return true;
      };
    }
  }
}
export function caught(g, n) {
  if (!n) return;
  n.pot = 11;
  n.guard = g.time + 75;
  if (n.x.zad && g.simHost()) {
    n.ov = null;
    delete n.x.zad;
  }
  if (n.a && !n.quad) n.a.play('angry', { dur: 1.6 });
}
export function act(g, e) {
  if (e.kind !== 'dog' || e.down > 0 || g.tug || g.duel || e.str) return null;
  const n = g.npcs.find(q => q.type === 'vendor' && q.x.zad && q.a && e.dist(q) < 3.4 && COUNTER[q.o.shop]);
  if (!n || Math.abs(wrap(Math.atan2(e.pos.x - n.pos.x, e.pos.z - n.pos.z) - n.yaw)) < 1.2) return null;
  const l = COUNTER[n.o.shop].filter(k => k !== 'pivo' && k !== 'kafe' && !sold(g, k)),
    i = (g.md('munice').kr || 0) % l.length,
    k = foodKey(l[i]);
  return {
    i: FOODS[k].i,
    n: 'UKRÁST',
    pri: 6,
    f() {
      const m = g.md('munice');
      m.kr = (m.kr || 0) + 1;
      bought(g, l[i]);
      e.a.do('eat', 1);
      sample('mlask', { x: e.pos.x, z: e.pos.z });
      g.eat(e, 0.13);
      if (k === 'vodka' || k === 'pivo') e.drunk = Math.min(1, e.drunk + FOODS[k].a);
      g.emit('eat', { e, k });
      g.prog(e.team, 'krade');
      g.crime?.(0.3, 'steal', n.pos);
      fx('klik');
      caught(g, n);
      g.send({ k: 'munice:kradl', i: n.i });
      line(g, n, 'krade', { force: 1, at: 900 });
      g.save();
    },
  };
}
