// Characters of the dogs. Every dog has his own file in src/povahy, here they only plug into the game.
import * as Z from '../povahy/zblebe.js';
import { SLOVA } from '../povahy/slova.js';
import { DEFS, spawnPets, frogHost, frogDraw } from '../povahy/zviratka.js';
import { wearStep } from '../povahy/wear.js';
import { zbl } from '../povahy/zbl.js';
import { say as voice } from '../audio.js';

export default {
  id: 'povahy',
  order: 45,
  init(g) {
    Object.assign(g.defs, DEFS);
    Z.S.voice = voice;
    g.zbl = zbl;
    g.pov = e => Z.isZ(e) ? { id: 'zblebe', p: Z.prom(e), st: Z.stage(e), haf: ['ŽBLEBE', 'ŽBLEBE', 'ŽBLEBE', 'ŽBLEBE', 'KRK', 'PRAVIT'][Z.stage(e)] } : { id: e?.def?.id, p: (e?.drunk || 0) * 5, st: 0 };
    // whatever he says by any other module comes out in žblebština, until he is enlightened
    const bubble = g.bubble;
    g.bubble = function (e, t, o) {
      return bubble.call(this, e, Z.isZ(e) && Z.stage(e) < 5 ? zbl(t) : t, o);
    };
    const barkAt = g.barkAt;
    g.barkAt = function (e) {
      if (!Z.isZ(e)) return barkAt.call(this, e);
      if (e.mine) Z.speak(this, e); // the others get the word by message
    };
    // plastered: a tree is a bumper, not a wall
    const trip = g.trip_;
    g.trip_ = function (e) {
      if (!Z.isZ(e) || Z.stage(e) < 3 || Z.stage(e) > 4 || this.tug || !this.headOn(e)) return trip.call(this, e);
      e.yaw += Math.PI * .8;
      e.vx *= 3;
      e.vz *= 3; // moveDog turns this round and takes a third
      e.vy = 2.8;
      this.shake(.2, e);
    };
  },
  step(g, dt) {
    Z.step(g, dt);
    wearStep(g);
    frogDraw(g);
  },
  host(g, dt) {
    if (g.npcs.length > 5 && g.time > 1) spawnPets(g);
    frogHost(g, dt);
  },
  act: (g, e) => (Z.isZ(e) ? Z.act(g, e) : null),
  bot: (g, e, dt) => (Z.isZ(e) ? Z.bot(g, e, dt) : false),
  on: {
    eat({ e, k }, g) {
      if (Z.isZ(e) && e.mine && (k === 'vodka' || k === 'miska') && e.drunk >= .92) Z.okno(g, e);
    },
    water({ e }) { e.koc = 0; },
    bark({ e }, g) { Z.loud(g, e.pos); },
    cink({ t }, g) { Z.loud(g, t.owner.pos); },
  },
  msg: {
    slovo(g, o, who) {
      if (!who) return;
      const w = SLOVA[o.w] || { id: 'zblebe', cz: '', z: 'Žblebe.', long: 1 };
      Z.say(g, who.dog, w);
      Z.use(g, who.dog, w, o.i && g.npcBy(o.i), false);
    },
    krk(g, o, who) { who && Z.burpFx(g, who.dog); },
    lahev(g, o) { const b = Z.S.nap[o.i]; if (b) b.t = 150; },
    vypil(g, o) { const n = g.npcBy(o.i); n && Z.empty(n); },
    moudro(g, o, who) { who && Z.wise(g, who.dog, String(o.m).slice(0, 60)); },
    panovo(g, o, who) { if (who === g.team0 && who.owner.mine) Z.drain(who); },
    okno(g, o, who) {
      if (who === g.team0) Z.startOkno(g, o.i);
      else if (g.simHost()) Z.oknoHost(g, o.i, who);
    },
  },
};
