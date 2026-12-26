// THE LEASH AS THE THIRD PLAYER. The rules live in src/voditko/: law (who holds on), heave (hej rup), wire (tripwire, parcel),
// fly (hammer throw, slingshot), loose (a dog who ran away), robot (the partner's half of the grip).
import { LEASHES, fixLeashes } from '../leash.js';
import { V3 } from '../actors.js';
import { fx } from '../audio.js';
import { law } from '../voditko/law.js';
import { heave } from '../voditko/heave.js';
import { wire } from '../voditko/wire.js';
import { flying } from '../voditko/fly.js';
import { loose } from '../voditko/loose.js';
import { robot } from '../voditko/robot.js';
import { TXT } from '../voditko/text.js';

const hyp = Math.hypot;

// my rules replace or wrap methods of the game, the old ones stay reachable under v0_<name>
function install(g) {
  const keep = n => (g['v0_' + n] = g[n]);
  // (own prefix: cink0 and others already mean something in the core)
  for (const n of ['startTug', 'tugStep', 'jump', 'airDog', 'cink']) keep(n);
  Object.assign(g, law, heave, wire, flying, loose, robot);

  const wrap = (n, f) => {
    const old = g[n].bind(g);
    g[n] = (...a) => f(old, ...a);
  };
  wrap('moveOwner', (old, e, dt) => {
    if (!g.ownerOv(e, dt)) old(e, dt);
  });
  wrap('moveDog', (old, e, dt) => {
    if (e.team.sp || e.thr || !g.dogOv(e, dt)) old(e, dt);
  });
  // which action the finger pressed ACT for
  wrap('act', old => {
    g.actLock = g.actK;
    g.actT0 = g.time;
    old();
  });
  // a tap on LEASH never drops a partner who hangs, tugs or is dragged; a padlocked chain never opens at all
  wrap('toggle', (old, t) => {
    if (g.leashBusy(t)) return;
    if (t.on && LEASHES[t.lt].lock) return void g.padlock(t);
    old(t);
  });
  wrap('spinDown', old => {
    if (!g.leashBusy(g.team0)) old();
  });
  wrap('setLeash', (old, t, on, q) => {
    old(t, on, q);
    if (on) {
      t.tl = undefined;
      t.bonk = 0;
      // a new day, a whole sausage
      if (t.leash.left < 1 && g.time - (t.eaten || 0) > 60) t.leash.cut(1);
    }
  });
  wrap('pose', (old, e, dt) => {
    if (e.hvT > 0) e.team.tens = 1.2;
    old(e, dt);
  });
  // the body you leave keeps its grip, so every trick works alone
  wrap('setRole', (old, r) => {
    const m = g.me,
      held = m && g.grip(m);
    old(r);
    if (held && m !== g.me) m.b.anchor = 9;
  });
  for (const n of ['soloIn', 'gearSet', 'crewIn'])
    if (g[n])
      wrap(n, (old, ...a) => {
        const r = old(...a);
        for (const t of g.teams) fixLeashes(t);
        return r;
      });
}

export default {
  id: 'voditko',
  order: 40,
  init(g) {
    install(g);
    g.padlock = t => {
      t.leash.pluck(0.6);
      g.parts.burst(t.owner.a.hand('R', V3()), 5, [0.7, 0.72, 0.75], { v: 1, up: 1.4, s: 0.02 });
      fx('retez', { x: t.owner.pos.x, z: t.owner.pos.z });
    };
    g.drawLeash = drawLeash;
  },
  step(g, dt) {
    for (const t of g.teams) {
      g.heaveShow(t, dt);
      if (t.on && t.dog.mine && t.dog.x.tail) delete t.dog.x.tail;
      g.sausages(t, dt);
    }
    g.hops(dt);
    g.coils();
    g.flyThings(dt);
  },
  bot(g, e, dt) {
    if (g.robotStep(e, dt)) return true;
    return e.kind === 'dog' && g.robotLoose(e, dt);
  },
  act(g, e) {
    const t = e.team,
      d = t.dog,
      o = t.owner;
    if (d.x.hv) return g.canHeave(e) ? { i: '💪', n: TXT.heave, pri: 9, dn: () => g.heaveTap(e), up() {} } : e === d ? { i: '💪', n: TXT.heave, pri: 9, f() {} } : null;
    if (g.wantsGrip(e)) return { i: '✊', n: TXT.hold, pri: 7, grip: 1, dn() {}, up() {} };
    if (e === o && !t.on && d.x.tail && t.hx !== undefined && e.down <= 0 && e.a.mode === 'stand' && hyp(t.hx - o.pos.x, t.hz - o.pos.z) < 3.4) return { i: '🤲', n: TXT.dive, pri: 6, f: () => g.dive(o) };
    if (e === o && !t.on) {
      const n = g.queueNear(o);
      if (n) return { i: '🤷', n: TXT.denyB, pri: 6, f: () => g.deny(n) };
    }
    if (e === d && t.on && t.lt === 'buty' && e.dist(o) < 5 && e.in.m < 0.1) return { i: '🌭', n: TXT.bite, pri: 3, f: () => g.nibble(t, d) };
    return null;
  },
  on: {
    // whoever a loose dog knocked over will want to talk to somebody
    knock({ n, by }, g) {
      const t = by && by.kind === 'dog' && by.team;
      if (t && t === g.team0 && !t.on && by.mine && g.time - (t.freeT || 0) > 1.5) g.wronged(n, t);
    },
    // a bark tells the robot owner to move again
    bark({ e }) {
      if (e.team) e.team.owner.b.anchor = 0;
    },
  },
  msg: {
    h0(g, o, t) {
      if (t) t.hv0 = g.time - o.p * 0.86;
    },
    h(g, o, t) {
      if (!t) return;
      g.heaveBody(o.w === 'dog' ? t.dog : t.owner, !!o.ok);
      if (g.tug) g.heaveDo(t, o.w, !!o.ok);
    },
    pop(g, o, t) {
      if (t) g.popShow(t, o);
    },
    wait(g, o) {
      const n = g.npcBy(o.i);
      if (n && g.simHost()) g.waitFor(n);
    },
    tie(g, o) {
      const n = g.npcBy(o.i);
      if (!n) return;
      if (g.simHost()) g.tieNpc(n, o.s, o.c);
      g.tieShow(n);
    },
    tiep(g, o) {
      const t = g.teams.find(q => q.id === o.id),
        e = t && (o.w === 'dog' ? t.dog : t.owner);
      if (e && e.mine) g.tiePlayer(e, o.s, o.c);
    },
    tow(g, o, t) {
      const n = g.npcBy(o.i);
      if (t && n) g.towOn(t, n, 1);
    },
    tow0(g, o, t) {
      if (t && t.tow) g.towOff(t);
    },
    bola(g, o, t) {
      if (t && t.dog.mine) {
        t.sp = null;
        g.bolaDog(t.dog, o.dir, o.p);
      }
    },
    sling(g, o, t) {
      if (t) g.slingGo(t, o.w === 'dog' ? t.dog : t.owner, o.x, o.z, o.q);
    },
    tail(g, o) {
      const t = g.teams.find(q => q.id === o.id);
      if (t && t.dog.mine) t.dog.x.tail = 1;
    },
    stiz(g, o, t) {
      const n = g.npcBy(o.i);
      if (n && t && g.simHost()) g.wronged(n, t);
    },
    den(g, o) {
      const n = g.npcBy(o.i);
      if (n && g.simHost()) g.queueEnd(n, 'deny');
    },
    plat(g, o) {
      if (g.team0.id === o.id && g.team0.owner.mine) g.queuePay(g.team0, null, o.v, o.b);
    },
    burt(g, o, t) {
      if (t) t.leash.cut(o.l < 0.35 ? 1 : o.l);
    },
  },
};

// the rope you see: from the hand to the collar, or from the handle in the grass when it slipped
function drawLeash(t, dt) {
  const g = this,
    o = t.owner,
    d = t.dog,
    l = t.leash,
    m = t.mug;
  if (Math.min(o.dist(g.cam.p), d.dist(g.cam.p)) > 90) {
    l.on = false;
    l.update(dt, (g._z0 ||= V3()), g._z0, []);
    l.on = t.on;
    m.visible = false;
    return;
  }
  const tail = !t.on && d.x.tail && t.hx !== undefined,
    n = d.a.neck((g._n ||= V3())),
    r = d.a.rear((g._r ||= V3())),
    h = tail ? (g._h ||= V3()).set(t.hx, g.W.height(t.hx, t.hz) + 0.03, t.hz) : o.a.hand('R', (g._h ||= V3()));
  l.on = t.on || !!tail;
  if (l.on) {
    g.W.near((h.x + n.x) / 2, (h.z + n.z) / 2, 7, g.obs);
    if (t.tgt) g.obs.push(t.tgt.ob);
  }
  if (tail) l.eff = t.tl;
  l.update(dt, h, n, g.obs, { ax: r.x, az: r.z, bx: n.x, bz: n.z, r: 0.24 + d.fat * 0.1, top: d.pos.y + d.air + (d.a.human ? 0.7 : d.a.by + d.a.H.r) + d.fat * 0.1 }, tail);
  l.on = t.on;
  m.visible = !t.gun || !!t.owner.x.ve;
  if (t.gun) {
    o.a.headTop(m.position).y -= 0.06;
    m.rotation.set(0, g.time, Math.sin(g.time * 5) * 0.06);
  } else {
    const p = o.a.hand('L', (g._m ||= V3()));
    m.position.set(p.x, p.y - 0.055, p.z);
    m.rotation.set(0, o.yaw - 1.2, o.a.act && o.a.act.name === 'drink' ? -0.5 : 0);
  }
  m.scale.setScalar(o.a.big * (t.ups.tuplak ? 1.3 + t.ups.tuplak * 0.15 : 1));
  m.level(t.beer);
}
