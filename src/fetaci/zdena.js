// Aunt Zdena had everything the wrong way round. The owner is on all fours with the glass on his back,
// the dog walks upright and holds the leash. People talk to the dog. And then somebody throws a stick.
import { pal, dst, hyp, vlajka, damp, V3, fx, sample, dalsi } from './spol.js';
import { every } from '../audio.js';
import { item } from '../bits.js';
import { naCtyri, naDve, vymen, vrat } from './modely.js';
const LIDE = ['Krásnej pejsek. Poslouchá?', 'Kolik mu je? Sto osmdesát?', 'Máte pro něj sáček, že jo.', 'Ten je po mamince?', 'A na pivo ho pustíte?'];
const PES = ['Dobrej den.', 'Přejete si?', 'On vám nic neudělá.', 'Ke mně.', 'Já to slovo neznám. Haf.'];
const APORT = ['Aport!', 'No kdo to přinese?', 'Ještě jednou. Aport!'];
export default {
  D: [3, 26, 18, 5],
  konec(g, e) {
    vlajka(e, 'kx', 0);
    vlajka(e, 'kz', 0);
  },
  // the owner has to fetch. He knows it is beneath him
  hon(g, o, s, dt) {
    if (s.ph !== 3) return;
    if (!s.k) {
      s.kc = (s.kc ?? 0.6) - dt;
      if (s.kc > 0 || (s.kn || 0) >= 3) return;
      s.kn = (s.kn || 0) + 1;
      const n = g.npcs.filter(q => q.a && !q.quad && dst(q, o) < 16 && q.down <= 0 && q.type !== 'fet').sort((a, b) => dst(a, o) - dst(b, o))[0];
      const a = (n ? Math.atan2(o.pos.x - n.pos.x, o.pos.z - n.pos.z) : o.yaw) + 0.5;
      for (const d of [13, 9, 6]) {
        const x = o.pos.x + Math.sin(a) * d,
          z = o.pos.z + Math.cos(a) * d;
        if (g.W.dist(x, z) > 1.5) {
          s.k = { x, z };
          break;
        }
      }
      if (!s.k) return void (s.kc = 1);
      vlajka(o, 'kx', Math.round(s.k.x * 10) / 10);
      vlajka(o, 'kz', Math.round(s.k.z * 10) / 10);
      const l = APORT[s.kn - 1];
      if (n) {
        n.say([l], { force: 1 });
        g.send({ k: 'fetaci:rec', i: n.i, s: l });
      }
      g.tetaFx(o, 'svist');
      s.kt = 0;
    }
    s.kt += dt;
    if (s.kt < 0.5) return;
    const dx = s.k.x - o.pos.x,
      dz = s.k.z - o.pos.z,
      d = hyp(dx, dz) || 1;
    o.in.x = dx / d;
    o.in.z = dz / d;
    o.in.m = 1;
    o.in.run = true;
    if (d < 0.8 || s.kt > 6) {
      s.k = null;
      s.kc = 2.6;
      vlajka(o, 'kx', 0);
      vlajka(o, 'kz', 0);
      o.a.do?.('eat', 0.8);
    }
  },
  vstup(g, e, s, dt) {
    if (e.kind === 'owner') this.hon(g, e, s, dt);
  },
  // when the dog ate it, his owner still fetches
  vstupParta(g, p, e, tr, dt) {
    if (p.kind === 'owner') this.hon(g, p, Object.assign((p.zds ||= {}), { ph: tr.ph }), dt);
  },
  step() {},
  parta(g, p, e, tr) {
    if (tr.ph === 4) p.zds = null;
  },
  haf(g, e) {
    if (e.kind === 'dog') setTimeout(() => g.ui.bubble(e, dalsi(PES), { force: 1 }), 60);
  },
  vidi(g, e, tr, dt) {
    const t = e.team,
      o = t.owner,
      d = t.dog,
      on = tr.ph === 2 || tr.ph === 3;
    if (on && !o.telo0 && !d.telo0) {
      vymen(g, o, naCtyri);
      if (!d.def.breed) vymen(g, d, naDve);
      for (const q of [o, d]) g.parts.burst(q.telo0 ? q.telo0.neck((q.jv ||= V3())) : q.pos, 10, [1, 1, 1], { v: 1.6, up: 1.4, s: 0.05, g: 0, d: 0.5 });
      fx('skyt', { x: o.pos.x, z: o.pos.z });
    } else if (!on) this.zpet(g, t);
    if (!on) return;
    if (d.telo0) {
      const D = d.a;
      D.leashT = t.on ? o.a.neck((d.zl ||= V3())) : null;
      D.tension = 0.5;
      // whoever holds a fetching owner goes with him, on his belly
      const tah = t.on && Math.abs(o.v) > 4.4 && dst(o, d) > 2.4;
      if (tah && D.mode === 'stand') D.setMode('drag');
      else if (!tah && D.mode === 'drag' && hyp(d.vx, d.vz) < 2) D.setMode('stand');
    }
    if (o.telo0) {
      o.a.beer = false;
      o.a.fat = o.fat;
      o.a.face.tongue = damp(o.a.face.tongue || 0, Math.abs(o.v) > 3 ? 0.8 : 0.15, 4, dt);
      o.a.wag = 0.6;
    }
    // the stick
    const kx = o.x.kx;
    if (kx) {
      const m = (o.kl ||= item('klacek'));
      if (!m.parent) {
        g.scene.add(m);
        o.klT = 0;
      }
      o.klT += dt;
      const y = g.W.height(kx, o.x.kz);
      m.scale.setScalar(1.6);
      m.position.set(kx, y + Math.max(0.05, 3.2 * (1 - (o.klT / 0.8) ** 2)), o.x.kz);
      m.rotation.set(0, o.klT < 0.8 ? o.klT * 14 : 1, 0);
    } else if (o.kl && o.kl.parent) {
      const p = o.a.mouth((o.jv ||= V3()));
      o.kl.position.copy(p);
      o.kl.rotation.set(0, o.yaw, 0);
      o.klT += dt;
      if (o.klT > 9) o.kl.removeFromParent();
    }
    if (g.simHost() && every('zdl' + t.id, 9)) {
      const n = g.npcs.find(q => q.a && !q.quad && q.type !== 'fet' && dst(q, d) < 6 && q.down <= 0);
      if (n) {
        const l = dalsi(LIDE);
        n.face(d.pos.x, d.pos.z, 0.5);
        n.say([l], { force: 1 });
        g.send({ k: 'fetaci:rec', i: n.i, s: l });
      }
    }
  },
  zpet(g, t) {
    const o = t.owner;
    if (!o.telo0 && !t.dog.telo0) return;
    for (const q of [o, t.dog]) {
      if (q.telo0) g.parts.burst(q.a.neck((q.jv ||= V3())), 10, [1, 1, 1], { v: 1.6, up: 1.4, s: 0.05, g: 0, d: 0.5 });
      vrat(g, q);
    }
    o.a.beer = true;
    o.kl?.removeFromParent();
    vlajka(o, 'kx', 0);
    vlajka(o, 'kz', 0);
  },
};
