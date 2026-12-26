// The dog is an ammunition factory: food in, ammunition out, the owner bags it and throws it. See src/munice/*.
import { fx } from '../audio.js';
import { ITEMS } from '../bits.js';
import { toGeo } from '../lp.js';
import { FOODM, bagMesh, shoesMesh, has } from '../munice/veci.js';
import * as F from '../munice/let.js';
import * as B from '../munice/brich.js';
import * as V from '../munice/vrh.js';
import * as R from '../munice/stromy.js';
import * as S from '../munice/stanek.js';
import * as H from '../munice/hoste.js';
import { effect, dress, line } from '../munice/lide.js';
import { foodKey, ICON, TREES_ON } from '../munice/data.js';

const wetNow = (g, e) => {
  if (!e.x.ho) return;
  delete e.x.ho;
  e.hoE = 0;
  fx('skyt', { x: e.pos.x, z: e.pos.z });
  g.parts.dust(e.pos.x, e.pos.z, 8, [0.85, 0.85, 0.85], 1.5);
};

export default {
  id: 'munice',
  order: 40,
  init(g) {
    for (const k in FOODM) if (FOODM[k] && !ITEMS[k]) ITEMS[k] = () => toGeo(FOODM[k], 10, 0.08);
    const M = (g.mun = {
      K: [], // everything that flies, lies or walks
      Z: [], // puddles, clouds, fires, peas, dough
      sh: [],
      shoes(x, z, yaw, net) {
        const m = shoesMesh();
        m.position.set(x, g.W.height(x, z), z);
        m.rotation.y = yaw;
        g.scene.add(m);
        M.sh.push(m);
        if (M.sh.length > 8) M.sh.shift().removeFromParent();
        if (!net) g.send({ k: 'munice:boty', p: [x, z, yaw] });
      },
      // a player caught fire: he runs where he wants, he just hops while doing it
      burn(e) {
        if (!e.mine || e.x.ho) return;
        e.x.ho = 1;
        e.hoE = 5;
        fx('start', { x: e.pos.x, z: e.pos.z, vol: 0.5 });
        if (e.kind === 'owner') line(g, e, 'ruce');
      },
      wet: e => wetNow(g, e),
      wetFar(e) {
        e.mine ? wetNow(g, e) : g.send({ k: 'munice:has', r: F.refOf(e) });
      },
    });
    // the old names keep working for everybody who calls them
    g.poop = e => B.begin(g, e, 1);
    g.strain = on => (on ? B.begin(g, g.team0.dog, 0) : B.release(g, g.team0.dog));
    g.addPoop = (x, z, s, nt, tid) => F.shot(g, '', { x, y: g.W.height(x, z) + 0.2, z, soft: 1, tid }, !nt);
    g.bagPoop = (p, t) => V.pick(g, t, p);
    g.feedDog = (t, k) => V.feed(g, t, k);
    // offers to colleagues
    g.throwBag = (o, A) => V.throwBag(g, o, A);
    g.popBag = t => V.pop(g, t);
    g.munShot = (fl, o) => F.shot(g, fl, o);
    g.munZone = (k, x, z, r = 1.6, s = 12) => {
      F.zone(g, k, x, z, r, s);
      g.send({ k: 'munice:zona', z: [k, x, z, r, s] });
    };
    g.zoneAt = (x, z) => F.zoneAt(g, x, z);
    g.wind = () => F.wind(g);
    g.feed = (d, k) => (d.mine ? g.emit('eat', { e: d, k }) : g.send({ k: 'munice:krm', r: F.refOf(d), f: k }));
    g.gut = d => ({ fl: d.mine ? B.inside(d) : d.x.fl || '', ready: !!d.x.fl });
    g.gutIcon = d => B.icon(d);
    g.sold = k => S.sold(g, k);
    if (TREES_ON) {
      g.terrOf = x => R.terrOf(g, x);
      g.terrDots = () => R.dots(g);
      g.alfaCalls = n => H.calls(g, n);
      R.defs(g);
    }
    // the throw button until the deck of the weapons is here
    g.thrBtn = () => (g.arm ? null : V.button(g));
    g.thrTap = () => V.throwBag(g, g.team0.owner);
  },
  step(g, dt) {
    if (g.defArm && !this.arm) {
      this.arm = 1;
      g.defArm({
        id: 'sacek',
        order: 20,
        range: 18,
        has: t => (t.sac || []).length > 0,
        show: t => ({ i: ICON((t.sac[t.sac.length - 1] || {}).fl || ''), n: 'HOĎ', c: t.sac.length }),
        fire: (q, e, A) => V.throwBag(q, e, A),
      });
    }
    this.old(g);
    for (const t of g.teams) B.step(g, t.dog, dt);
    F.step(g, dt);
    dress(g, dt, bagMesh);
    V.belts(g, dt);
    if (TREES_ON) {
      R.step(g, dt);
      H.step(g);
    }
    for (const e of g.ents)
      if (e.mine && e.x.ho) {
        e.hoE -= dt;
        if (e.air <= 0 && e.down <= 0) e.vy = 1.9;
        const pissed = g.ents.some(d => d !== e && d.kind === 'dog' && d.a.actn === 'pee' && d.dist(e) < 1.7);
        if (e.hoE <= 0 || pissed || g.fount(e)) wetNow(g, e);
      }
  },
  // saves from the time of the poop gun
  old(g) {
    const t = g.team0;
    if (t.guns && t.guns.hovno) {
      delete t.guns.hovno;
      if (t.gun === 'hovno') t.gun = null;
      g.earn(t, 650);
    }
    if (t.ammo && t.ammo.hovno) {
      t.sac = Array.from({ length: Math.min(V.MAXB, t.ammo.hovno) }, () => ({ fl: '' }));
      delete t.ammo.hovno;
    }
  },
  act(g, e) {
    return V.act(g, e) || S.act(g, e) || (TREES_ON && R.act(g, e)) || null;
  },
  host(g, dt) {
    S.host(g, dt);
    if (TREES_ON) R.host(g, dt);
  },
  bot(g, e, dt) {
    if (e.kind !== 'dog') return false;
    if (TREES_ON) R.bot(g, e, dt);
    return B.bot(g, e, dt);
  },
  on: {
    koupeno({ k }, g) {
      S.bought(g, k);
      g.send({ k: 'munice:koup', f: k });
    },
    eat({ e, k }, g) {
      if (e.mine && e.kind === 'dog') B.eat(g, e, foodKey(k));
    },
    pee({ e, x, z }, g) {
      if (TREES_ON) R.pee(g, e, x, z);
    },
    knock({ n }, g) {
      R.down(g, n);
    },
    bark({ e }, g) {
      R.scare(g, e);
      if (!g.simHost()) g.send({ k: 'munice:stek' });
      const o = e.team && e.team.owner;
      if (o && e.mine && o.ctl === 'bot') V.botThrow(g, o, e);
    },
  },
  msg: {
    strom: R.net.strom,
    mince: R.net.mince,
    stek(g, o, who) {
      if (who) R.scare(g, who.dog);
    },
    koup(g, o) {
      S.bought(g, o.f);
    },
    kradl(g, o) {
      S.caught(g, g.npcBy(o.i));
    },
    let(g, o) {
      const [x, y, z, vx, vy, vz] = o.p;
      F.shot(g, o.f, { id: o.id, x, y, z, vx, vy, vz, bag: o.b, pea: o.a, by: F.byRef(g, o.by), tid: o.td, soft: o.s }, 1);
    },
    kor(g, o) {
      const k = g.mun.K.find(q => q.id === o.id);
      if (!k) return;
      [k.pos.x, k.pos.y, k.pos.z, k.vx, k.vy, k.vz] = o.p;
      k.wait = 0;
    },
    zem(g, o) {
      const k = g.mun.K.find(q => q.id === o.id);
      if (!k) return;
      k.pos.set(...o.p);
      F.land(g, k, 1);
    },
    pryc(g, o) {
      const k = g.mun.K.find(q => q.id === o.id);
      if (!k) return;
      g.parts.burst(k.pos, 9, has(k.fl, 'g') ? [1, 0.75, 0.15] : [0.3, 0.18, 0.08], { v: 2, up: 2.5, s: 0.045 });
      fx('bobek', { x: k.pos.x, z: k.pos.z });
      F.drop(g, k);
    },
    zona(g, o) {
      F.zone(g, ...o.z);
    },
    boty(g, o) {
      g.mun.shoes(...o.p, 1);
    },
    ef(g, o) {
      if (g.simHost()) effect(g, g.npcBy(o.i), o.e, o.o);
    },
    rana(g, o) {
      const n = F.byRef(g, o.r);
      if (n && n.mine) {
        F.hit(g, n, { ...o.o, by: F.byRef(g, o.o.by) });
        if (has(o.o.fl, 'f') && !has(o.o.fl, 's')) g.mun.burn(n);
      }
    },
    has(g, o) {
      const e = F.byRef(g, o.r);
      if (e && e.mine) wetNow(g, e);
    },
    krm(g, o) {
      const e = F.byRef(g, o.r);
      if (e && e.mine) g.emit('eat', { e, k: o.f });
    },
  },
  sync(g, send) {
    for (const k of g.poops) if (k.id) send({ k: 'munice:let', f: k.fl || '', id: k.id, p: [k.pos.x, k.pos.y + 0.1, k.pos.z, 0, 0, 0], b: 0, a: 0, by: 0, td: k.tid, s: 1 });
  },
};
