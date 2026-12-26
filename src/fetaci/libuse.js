// Aunt Libuše loved dogs. Only you see it: every person is a dog and every dog is a person. Ask your friend who is who.
// And you obey: somebody tells his dog to sit, and you sit.
import { pal, dst, hyp } from './spol.js';
import { every } from '../audio.js';
import { CAST } from '../npc.js';
import { naCtyri, naDve } from './modely.js';
const RASY = ['labrador', 'pudl', 'husky', 'corgi', 'vlcak', 'jack', 'jezevcik'];
const POVELY = [
  ['Sedni!', 'sed'],
  ['Zůstaň.', 'stuj'],
  ['Ke mně!', 'sem'],
  ['Lehni!', 'sed'],
];
const vrat1 = n => {
  if (!n.lib) return;
  n.lib = 0;
  n.kill(); // he comes back in his own skin by himself
};
export default {
  D: [3, 28, 20, 5],
  konec(g, e) {
    if (e === g.me) for (const n of g.npcs) vrat1(n);
  },
  // only my eyes: other models for the people around me
  oci(g, e, on) {
    for (const n of g.npcs) {
      if (!on) {
        vrat1(n);
        continue;
      }
      if (!n.a || n.lib || dst(n, e) > 45 || n.type === 'hare' || n.type === 'fet' || !every('libm', 0.04)) continue;
      const a = n.quad ? naDve(CAST.tour[n.i % CAST.tour.length]) : naCtyri({ breed: RASY[n.i % RASY.length] });
      a.pos.copy(n.pos);
      a.yaw = a.lastYaw = n.yaw;
      n.a.dispose();
      n.a = a;
      n.lib = 1;
      g.scene.add(a.mesh);
    }
  },
  step(g, e, s, dt) {
    const on = s.ph === 2 || s.ph === 3;
    if (e === g.me) this.oci(g, e, on);
    if (!on) return;
    s.pc = (s.pc ?? 3) - dt;
    if (s.pc > 0) return;
    s.pc = s.ph === 3 ? 4.2 : 7;
    // somebody near says it to his own dog
    const p = pal(e),
      n = g.npcs.find(q => q.def && q.def.sex && !['fet', 'boss'].includes(q.type) && q.down <= 0 && dst(q, e) < 13),
      kdo = n || (p.ctl === 'bot' ? p : null);
    if (!kdo) return;
    const c = POVELY[(s.pi = ((s.pi ?? -1) + 1) % POVELY.length)];
    if (n) {
      n.say([c[0]], { force: 1 });
      g.send({ k: 'fetaci:rec', i: n.i, s: c[0] });
    } else g.bubble(p, c[0], { force: 1 });
    this.povel(e, s, c[1], kdo);
  },
  povel(e, s, c, kdo) {
    s.c = { c, kdo, t: c === 'sem' ? 2.6 : 2.1 };
    if (c === 'sed') e.kind === 'dog' ? e.a.do('sit', 2.1) : e.a.play('crouch', { dur: 2.1, full: 1 });
  },
  vstup(g, e, s, dt) {
    const c = s.c;
    if (!c) return;
    c.t -= dt;
    if (c.t < 0) return void (s.c = null);
    if (c.c === 'sem') {
      const dx = c.kdo.pos.x - e.pos.x,
        dz = c.kdo.pos.z - e.pos.z,
        d = hyp(dx, dz) || 1;
      e.in.x = dx / d;
      e.in.z = dz / d;
      e.in.m = d < 1 ? 0 : 1;
      e.in.run = d > 5;
      if (d < 1) c.t = Math.min(c.t, 0.5);
    } else {
      e.in.m = 0;
      e.in.run = false;
      e.run = 0;
    }
  },
  // my friend finds out quickly: his clink or bark is a command
  slysi(e, p) {
    const s = e.te;
    if (s && (s.ph === 2 || s.ph === 3)) this.povel(e, s, p.kind === 'owner' ? 'sem' : 'sed', p);
  },
  vidi() {},
};
