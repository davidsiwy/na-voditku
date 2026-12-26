// Characters of the dogs. Every dog has his own file in src/povahy, here they only plug into the game.
import * as Z from '../povahy/zblebe.js';
import * as K from '../povahy/kratom.js';
import * as LO from '../povahy/lojda.js';
import * as SP from '../povahy/spunt.js';
import { SLOVA } from '../povahy/slova.js';
import { DEFS, spawnPets, frogHost, frogDraw } from '../povahy/zviratka.js';
import { wearStep } from '../povahy/wear.js';
import { zbl } from '../povahy/zbl.js';
import { speak as voice } from '../hlasy/hlas.js';

export default {
  id: 'povahy',
  order: 45,
  init(g) {
    Object.assign(g.defs, DEFS);
    Z.S.voice = voice;
    g.zbl = zbl;
    g.pov = e => Z.isZ(e) ? { id: 'zblebe', p: Z.prom(e), st: Z.stage(e), haf: ['ŽBLEBE', 'ŽBLEBE', 'ŽBLEBE', 'ŽBLEBE', 'KRK', 'PRAVIT'][Z.stage(e)] } : K.isK(e) ? { id: 'kratom', p: Z.prom(e), st: 0, vztek: e.x.vz || 0, haf: K.haf(e) } : LO.isL(e) ? { id: 'lojda', p: Z.prom(e), st: 0, haf: 'KŇŮ' } : SP.isS(e) ? { id: 'spunt', p: Z.prom(e), st: 0, haf: 'ZÍV' } : { id: e?.def?.id, p: (e?.drunk || 0) * 5, st: 0 };
    // whatever he says by any other module comes out in žblebština, until he is enlightened
    const bubble = g.bubble;
    g.bubble = function (e, t, o) {
      return bubble.call(this, e, Z.isZ(e) && Z.stage(e) < 5 ? zbl(t) : t, o);
    };
    const barkAt = g.barkAt;
    g.barkAt = function (e) {
      if (e.team && K.isK(e)) return e.mine ? K.bark(this, e) : K.growl(this, e);
      if (e.team && LO.isL(e)) return void (e.mine && LO.bark(this, e));
      if (e.team && SP.isS(e)) return void (e.mine && SP.bark(this, e));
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
    for (const e of g.ents) {
      if (K.isK(e)) {
        e.mine && K.step(g, e, dt);
        K.look(g, e);
      }
      if (e.mine && LO.isL(e)) LO.step(g, e, dt);
      if (e.mine && SP.isS(e)) SP.step(g, e, dt);
      if (e.mine && e.kind === 'owner') SP.cold(g, e, dt);
    }
    LO.draw(g);
    SP.draw(g);
    SP.snore(g);
    wearStep(g);
    frogDraw(g);
  },
  host(g, dt) {
    if (g.npcs.length > 5 && g.time > 1) spawnPets(g);
    frogHost(g, dt);
    LO.host(g, dt);
  },
  act: (g, e) => (Z.isZ(e) ? Z.act(g, e) : LO.isL(e) ? LO.act(g, e) : SP.isS(e) ? SP.act(g, e) : null),
  bot: (g, e, dt) => (Z.isZ(e) ? Z.bot(g, e, dt) : K.isK(e) ? K.bot(g, e, dt) : LO.isL(e) ? LO.bot(g, e, dt) : SP.isS(e) ? SP.bot(g, e, dt) : false),
  on: {
    eat({ e, k }, g) {
      if (Z.isZ(e) && e.mine && (k === 'vodka' || k === 'miska') && e.drunk >= .92) Z.okno(g, e);
    },
    water({ e }) { e.koc = 0; },
    bark({ e }, g) { Z.loud(g, e.pos); },
    cink({ t }, g) {
      Z.loud(g, t.owner.pos);
      LO.cink(g, t);
      SP.cink(g, t);
      SP.wake(g, t.owner.pos, 20); // a clink wakes everybody
    },
  },
  msg: {
    slovo(g, o, who) {
      if (!who) return;
      const w = SLOVA[o.w] || { id: 'zblebe', cz: '', z: 'Žblebe.', long: 1 };
      Z.say(g, who.dog, w);
      Z.use(g, who.dog, w, o.i && g.npcBy(o.i), false);
    },
    ziv(g, o, who) { who && SP.yawn(g, who.dog); },
    kych(g, o, who) { who && SP.wake(g, who.owner.pos, 20); },
    bos(g, o, who) {
      const n = o.i !== undefined && g.npcBy(o.i);
      if (n) SP.bos(g, n);
      else if (who && who === g.team0) SP.ownerBos(who.owner);
    },
    vrr(g, o, who) { const n = g.npcBy(o.i); who && n && K.back(g, n, who.dog); },
    oci(g, o, who) { who && LO.eyes(g, who.dog); },
    noha(g, o) { const n = g.npcBy(o.i); n && LO.drag(g, n); },
    vzal(g, o) { const n = g.npcBy(o.i); n && LO.taken(g, n); },
    dones(g, o, who) { if (who === g.team0 && who.owner.mine) LO.pour(who, o.v); },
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
