// Whoever is away (locked phone, a call, no signal) sleeps in the park. His partner drags him along or waits;
// after a while the body gets up and walks in its sleep. Who does what and when is decided in crew.js, this is only how it looks.
import { SLEEPWALK } from '../crew.js';
import { V3 } from '../actors.js';
const v = V3();
export default {
  id: 'sit',
  order: 1,
  bot(g, e) {
    if (e.slp === undefined) return false;
    const lie = g.time - e.slp < SLEEPWALK,
      a = e.a,
      own = e.kind === 'owner';
    if (!lie) {
      if (e.x.spi) {
        delete e.x.spi;
        e.x.nam = 1;
        if (own && a.mode === 'drag') a.setMode('stand');
      }
      return false; // the robot walks him
    }
    e.in.m = 0;
    e.in.run = false;
    e.x.spi = 1;
    if (own) {
      if (e.team.cart) return true; // asleep on his feet, both hands on the cart
      if (a.mode !== 'drag' && !(e.down > 0)) a.setMode('drag');
    } else if (!a.actn && !(e.down > 0) && e.air <= 0) a.do('sit', 3);
    return true;
  },
  step(g, dt) {
    for (const e of g.ents) {
      if (!e.x.spi && !e.x.nam) continue;
      e.a.face.open = 0; // eyes shut, also when he walks
      e.zT = (e.zT || 0) - dt;
      if (e.zT > 0 || e.dist(g.me) > 25 || e === g.me) continue;
      e.zT = 1.5;
      e.a.headTop(v);
      g.parts.add(v.x, v.y + 0.05, v.z, 0.12, 0.35, 0, { c: [1, 1, 1], s: 0.035, grow: 0.05, g: -0.1, d: 1.4 });
    }
  },
};
