// Weapons: what is thrown and shot, who is aimed at, and how the pair comes to it.
// Core in ../zbrane/jadro.js, weapons in park.js, how they are found in zisk.js, models in modely.js.
import { core, WEAPONS, byRef, stOf } from '../zbrane/jadro.js';
import { park, TX } from '../zbrane/park.js';
import { park2 } from '../zbrane/park2.js';
import { zisk } from '../zbrane/zisk.js';

let Z;
export default {
  id: 'zbrane',
  order: 20,
  init(g) {
    Z = core(g);
    g.zbT = TX;
    Z.acts = [];
    park(g, Z);
    zisk(g, Z);
    park2(g, Z);
    Z.holesOn();
    Z.ziskOn();
    Z.park2On();
  },
  // another island (svet): the places are different
  enter() {
    Z.holesOn();
    Z.ziskOn();
    Z.park2On();
  },
  leave() {
    while (Z.items.length) Z.take(Z.items[0], 1);
    while (Z.shots.length) {
      Z.shots[0].mine = 0;
      Z.shots.shift().m?.removeFromParent();
    }
  },
  step(g, dt) {
    Z.step(dt);
    Z.parkStep(dt);
    Z.giveStep(dt);
    Z.ziskStep(dt);
    Z.park2Step(dt);
  },
  act(g, e) {
    let b = null;
    for (const f of Z.acts) {
      const a = f(g, e);
      if (a && (!b || (a.pri ?? 5) > (b.pri ?? 5))) b = a;
    }
    return b;
  },
  bot(g, e, dt) {
    if (Z.botZisk(g, e, dt) || Z.botPark2(g, e, dt)) return true;
    return e.kind === 'dog' ? Z.botDog(g, e, dt) : Z.botOwner(g, e, dt);
  },
  on: {
    bark(o) {
      if (!o.e || !o.e.mine) return;
      Z.barkBirds(o.e);
      Z.botBark(o.e);
    },
    fall: o => Z.onFall(o.e),
    potvora: o => Z.onPotvora(o),
    sell: o => Z.onSell(o),
  },
  msg: {
    s: (g, o) => Z.onShot(o.q),
    e: (g, o) => Z.onEnd(o),
    h: (g, o) => Z.onHit(o),
    f: (g, o) => Z.onEff(o),
    w(g, o) {
      const t = g.teams.find(q => q.id === o.t),
        f = WEAPONS[o.w]?.msg?.[o.n];
      if (t && f) f(g, t, o, stOf(t, o.w));
    },
    i: (g, o) => Z.put(o.w, o.x, o.z, o.d, o.i, 1),
    j(g, o) {
      const q = Z.items.find(q => q.id === o.i);
      q && Z.take(q, 1);
    },
    h2: (g, o) => Z.hole(o.i, o.o, 1),
    h3: (g, o) => Z.onBurp(o),
    py: () => Z.pytT(30),
    // another pair of the party found something, it belongs to everybody
    n(g, o) {
      ((g.md('zbrane').own ||= {})[o.id] = 1), g.prog(g.team0, 'gun');
    },
  },
  sync(g, send) {
    for (const q of Z.items) send({ k: 'zbrane:i', i: q.id, w: q.k, x: q.x, z: q.z, d: q.d });
    for (const h of Z.holes) if (h.open) send({ k: 'zbrane:h2', i: h.i, o: 1 });
  },
};
export { byRef };
