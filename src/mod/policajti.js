// The police: only a basic factor, like the stars in GTA. The koblihy on the screen are the ones in their box.
// g.crime(points, why, pos) · g.kob 0..5 · g.hidden(e) · g.bush(x, z) · g.isCop(n)
import * as vz from '../policajti/vzhled.js';
import * as K from '../policajti/kere.js';
import * as S from '../policajti/socha.js';
import * as A from '../policajti/akce.js';
import * as KL from '../policajti/klec.js';
import * as CP from '../policajti/cepice.js';
import { POSTAVY } from '../policajti/postavy.js';
import { TX } from '../policajti/texty.js';
import { panel } from '../policajti/panel.js';
import { zvuk } from '../policajti/zvuky.js';
import { V3, damp } from '../actors.js';
import { Leash } from '../leash.js';
const hyp = Math.hypot,
  v = V3();

// what a phone asks the host for: name -> what the host does. id = team that asks
const ASK = {
  crime: (g, H, id, o) => A.crime(g, H, id, o.p, o.w, o.x, o.z),
  ruch: (g, H, id, o) => A.noise(g, H, id, o.c, o.x, o.z),
  hnul: (g, H, id, o) => A.moved(g, H, id, o.d, o.how),
  krab: (g, H, id) => A.box(g, H, id),
  ujel: (g, H, id) => A.pulled(g, H, id),
  vidi: (g, H, id, o, from) => (g.pol.wt.set(from, o.v ? g.time + 1.6 : 0), 0),
  plno: (g, H, id) => {
    const n = A.cop(g, 'ker'),
      op = H.op,
      t = g.teams.find(q => q.id === id);
    A.line(g, n, 'kerPlno', { always: 1 });
    n.x.sh = (n.x.sh || 0) + 1;
    if (op && op.t === id && op.f === 'hon' && t) setTimeout(() => H.op === op && op.f === 'hon' && A.grabbed(g, H, n, t.owner.dist(n) < t.dog.dist(n) ? t.owner : t.dog), 900);
  },
  voda: (g, H, id) => H.op && H.op.t === id && A.water(g, H),
  cepice: (g, H, id, o) => {
    const n = g.npcBy(o.i);
    n && CP.taken(g, H, id, n, A.API);
  },
  pokuta: (g, H, id, o) => CP.fined(g, H, id, o, A.API),
  vratil: g => g.npcs.forEach(n => n.type === 'cop' && delete n.x.nc),
  mokro: g => {
    const n = A.cop(g, 'ker');
    A.line(g, n, 'kerMokro', { gap: 12 });
  },
};
const msg = {
  st: (g, o) => g.pol.state(g, o),
  rek: (g, o) => {
    const n = g.npcBy(o.i);
    n && n.say(o.t, { force: 1, lang: o.l });
  },
  zv: (g, o) => zvuk(o.n, { x: o.x, z: o.z, vol: o.v, p: o.p }),
  ker: (g, o) => {
    const b = g.bushes[o.i];
    if (!b) g.bushes[o.i] = K.newBush(o.x, o.z);
    else {
      b.tx = o.x;
      b.tz = o.z;
    }
  },
  plat: (g, o) => g.pol.pay(g, o.id, o.kc),
  chyt: (g, o) => {
    const t = g.teams.find(q => q.id === o.id);
    t && KL.lock(g, t.dog);
  },
  strk: (g, o) => {
    const t = g.teams.find(q => q.id === o.id);
    t && KL.push(g, t.dog, o.x, o.z);
  },
  cepz: (g, o) => g.pol.capBack(g, o.id),
  pok: (g, o, who) => {
    const n = g.npcBy(o.i);
    n && who && CP.show(g, o.d ? who.dog : who.owner, n, o.l, o.v);
  },
  konec: (g, o) => over(g, o.id, o.how),
};
for (const k in ASK) msg[k] = (g, o, who, p) => g.simHost() && who && ASK[k](g, g.pol.H, who.id, o, p ? p.id : who.id);

function up(g, k, o = {}) {
  if (g.simHost()) ASK[k](g, g.pol.H, g.team0.id, o, 'me');
  else g.send({ k: 'policajti:' + k, ...o });
}
// a new state from the host, on every phone
function state(g, o) {
  const P = g.pol,
    was = P.st || {};
  if (o.s && was.s && o.s < was.s && was.s - o.s < 50) return;
  P.st = o;
  const mine = o.h[g.team0.id] || 0;
  if (mine !== g.kob) {
    g.emit('koblihy', { t: g.team0.id, n: mine, was: g.kob });
    if (mine > g.kob) zvuk('slovo', { p: 4 + mine * 2 });
    g.kob = mine;
  }
  const c = o.t !== undefined && g.npcBy(P.kdo[0].i);
  if (o.f !== was.f || o.w !== was.w) {
    if (o.f === 'pocita' && o.w > 0) {
      zvuk('slovo', { x: o.x, z: o.z, p: o.w * 2, vol: 0.9 });
      c && c.say(TX.slova[o.w - 1], { force: 1 });
    }
    if (o.f === 'kouka' && was.f !== 'kouka') {
      zvuk('bum', { x: o.x, z: o.z, vol: 1 });
      c && c.say(TX.slova[5], { force: 1 });
      S.begin(g, o);
    }
  }
  if (o.f !== 'kouka' && was.f === 'kouka') S.end(g);
}
function over(g, id, how) {
  if (id !== g.team0.id) return;
  S.end(g);
}
// the fine: small, never more than a third of what you have
function pay(g, id, kc) {
  const t = g.team0;
  if (t.id !== id || !t.owner.mine) return;
  const n = Math.min(kc, Math.floor(t.money / 3));
  if (n > 4) g.earn(t, -n, 'Pokuta');
  g.prog(t, 'pokuta');
}
// the partner pulls: the one who is being written down leaves on his belly
function smyk(g, e, by) {
  const l = hyp(by.pos.x - e.pos.x, by.pos.z - e.pos.z) || 1,
    x = (by.pos.x - e.pos.x) / l,
    z = (by.pos.z - e.pos.z) / l;
  e.held = 0;
  e.vx = x * 6;
  e.vz = z * 6;
  if (e.kind === 'owner' && e.team.on) e.a.setMode('drag');
}
function heldStep(g, dt) {
  const P = g.pol,
    c = P.st && P.st.f === 'pise' && P.st.c,
    t = g.team0;
  if (!c || c[0] !== t.id) {
    if (P.heldBy) {
      // still wanted right after = the partner did it
      const e = P.heldBy;
      P.heldBy = null;
      if (e.mine && P.st && P.st.f === 'hon') smyk(g, e, e.kind === 'owner' ? t.dog : t.owner);
    }
    P.pull = 0;
    return;
  }
  const e = c[1] ? t.dog : t.owner,
    f = c[1] ? t.owner : t.dog;
  P.heldBy = e;
  if (e.mine) {
    if (CP.wears(e)) {
      CP.drop(g, e);
      up(g, 'vratil');
    }
    if (e.x.kr) K.leave(g, e, 0, 1); // written down standing in the open, not from inside a bush
    e.held = g.time + 0.2;
    const d = hyp(e.pos.x - c[3], e.pos.z - c[4]);
    if (d > 0.5) {
      e.pos.x = c[3] + ((e.pos.x - c[3]) / d) * 0.5;
      e.pos.z = c[4] + ((e.pos.z - c[4]) / d) * 0.5;
      e.vx = e.vz = 0;
    }
    const n = g.npcBy(c[2]);
    if (n) e.yaw = Math.atan2(n.pos.x - e.pos.x, n.pos.z - e.pos.z);
  }
  if (f.ctl === 'me' && t.on) {
    const x = f.pos.x - c[3],
      z = f.pos.z - c[4],
      l = hyp(x, z) || 1,
      I = f.in;
    if (I.m > 0.5 && (I.x * x + I.z * z) / l > 0.3 && l > 1) P.pull = (P.pull || 0) + dt;
    else P.pull = Math.max(0, (P.pull || 0) - dt);
    if (P.pull > 1.3) {
      P.pull = 0;
      up(g, 'ujel');
    }
  }
}
// is anybody looking? Only then a bush is a bush
function look(g) {
  const P = g.pol,
    n = A.cop(g, 'ker'),
    c = g.cam.p;
  let s = 0;
  if (n && !n.x.off && (P.st && P.st.f === 'hon' || g.ents.some(CP.wears))) {
    const dx = n.pos.x - c.x,
      dz = n.pos.z - c.z,
      d = hyp(dx, dz);
    if (d < 45 && (dx * Math.sin(g.cam.yaw) + dz * Math.cos(g.cam.yaw)) / (d || 1) > (d < 5 ? 0.55 : P.cos)) s = 1;
  }
  if (g.simHost()) P.wt.set('me', s ? g.time + 0.2 : 0);
  else if (s !== P.wasV || (s && g.time > (P.vT || 0))) {
    P.wasV = s;
    P.vT = g.time + 0.8;
    up(g, 'vidi', { v: s });
  }
}
// Rek's nose, his sausage, and the leash with Vomáčka at the other end
const la = V3(),
  lb = V3();
function rekLook(g, n, D, gone, dt) {
  if (n.a && n.x.zr && (D.zr !== n.x.zr || g.time > D.zt)) {
    D.zt = g.time + 1;
    n.a.do([0, 'sniff', 'eat', 'sit'][n.x.zr], 1.1);
  }
  D.zr = n.x.zr;
  const b = A.cop(g, 'ker'),
    on = !!(n.a && b && b.a && b.x.vl && !gone);
  if (on && !D.le) {
    D.le = new Leash(g.scene, 'klasika');
    D.le.L = 2.6;
  }
  if (!D.le) return;
  if (on && !D.le.on) D.le.init = false;
  D.le.on = on;
  if (on) {
    la.set(b.pos.x + Math.sin(b.yaw) * 0.6, b.pos.y + 0.85, b.pos.z + Math.cos(b.yaw) * 0.6);
    n.a.neck(lb);
  }
  D.le.update(dt, la, lb, []);
}
// what they carry and what they hide in
function dress(g, dt) {
  const P = g.pol,
    o = P.st || {},
    me = g.me;
  for (const n of g.npcs) {
    if (n.x.tel && n.a && !n.quad && !(n.a.act && n.a.act.name === 'phone')) n.a.play('phone', { dur: 3.4 });
    if (n.type !== 'cop') continue;
    const D = (n.dr ||= {}),
      gone = n.x.off || (!g.simHost() && n.net && n.net.t > 2.5);
    if (n.a && gone) n.a.mesh.visible = false;
    // without the cap he looks like anybody's uncle
    if (!!n.x.nc !== !!D.nc) {
      D.nc = !!n.x.nc;
      n.def = D.nc ? { ...g.defs[n.def.id], hat: null } : g.defs[n.def.id];
      n.kill();
    }
    if (n.o.k === 'chyt') KL.netLook(g, n, D, gone, dt, v);
    if (n.o.k === 'ker') {
      const b = gone ? 0 : n.x.b || 0;
      if (!D.b) {
        g.scene.add((D.b = vz.bush()), (D.e = vz.eyes()));
        D.y = 0;
        D.s = 1;
      }
      D.b.visible = !!n.a && b > 0;
      D.e.visible = D.b.visible && b === 1 && g.time % 4.3 > 0.14 && me.dist(n) < 16;
      if (D.b.visible) {
        const mv = b === 2 ? Math.abs(Math.sin(g.time * 13)) * 0.07 : 0;
        D.y = damp(D.y, b === 2 ? 0.36 : b === 3 ? 0.34 : 0, b === 1 ? 22 : 9, dt);
        D.s = damp(D.s, b === 3 ? 0.6 : 1, 9, dt);
        if (b === 1 && D.was === 2) {
          D.sh = 1;
          g.parts.dust(n.pos.x, n.pos.z, 5);
        }
        if ((n.x.sh || 0) !== (D.xs || 0)) {
          D.xs = n.x.sh;
          D.sh = 1;
        }
        D.was = b;
        D.sh = Math.max(0, (D.sh || 0) - dt * 2);
        const w = Math.sin(g.time * 27) * 0.12 * D.sh;
        D.b.position.set(n.pos.x, n.pos.y + D.y + mv - 0.03, n.pos.z);
        D.b.scale.set(1.02, D.s, 1.02);
        // on Rek's leash the bush leans back and ploughs
        const vl = n.x.vl === 2;
        D.tl = damp(D.tl || 0, vl ? -0.6 : 0, 8, dt);
        if (vl && Math.random() < dt * 14) g.parts.dust(n.pos.x, n.pos.z, 1);
        D.b.rotation.set(D.tl + w + (vl ? Math.sin(g.time * 19) * 0.09 : 0), n.yaw, w + (vl ? Math.sin(g.time * 13) * 0.12 : 0), 'YXZ');
        if (n.a && b === 1) n.a.mesh.visible = false;
        const y = Math.atan2(me.pos.x - n.pos.x, me.pos.z - n.pos.z);
        D.e.position.set(n.pos.x + Math.sin(y) * 0.72, n.pos.y + 1.02, n.pos.z + Math.cos(y) * 0.72);
        D.e.rotation.set(0, y, 0);
        D.e.scale.setScalar(1.25);
      }
    }
    if (n.o.k === 'rek') rekLook(g, n, D, gone, dt);
    // writing the list
    const pad = !!(n.x.pad && n.a && !gone && !n.quad);
    if (pad && !D.pad) g.scene.add((D.pad = vz.pad()), (D.pen = vz.pen()));
    if (D.pad) D.pad.visible = D.pen.visible = pad;
    if (pad && !n.quad) {
      vz.reach(n.a, 'L', [-0.06, -0.24, 0.32]);
      vz.reach(n.a, 'R', [-0.12 + Math.sin(g.time * 17) * 0.025, -0.16 + Math.sin(g.time * 23) * 0.015, 0.3]);
      vz.armsDone(n.a);
      D.pad.position.copy(n.a.hand('L', v));
      D.pad.position.y += 0.03;
      D.pad.rotation.set(-0.5, n.yaw, 0, 'YXZ');
      D.pen.position.copy(n.a.hand('R', v));
      D.pen.rotation.set(0.5, n.yaw, 0.3, 'YXZ');
    }
  }
  // the box on the ground
  const on = ['pocita', 'kouka', 'ji'].includes(o.f),
    k = o.h ? o.h[o.t] || 0 : 0;
  if (on && !P.box) g.scene.add((P.box = vz.box()));
  if (P.box) {
    P.box.visible = on;
    if (on) {
      P.box.position.set(o.x, g.W.height(o.x, o.z) + 0.01, o.z);
      P.box.scale.setScalar(1.25);
      P.box.fill(k);
    }
  }
  // and in the teeth of whoever stole it
  for (const e of g.ents) {
    const has = e.x.bx > 0;
    if (has && !e.bxm) g.scene.add((e.bxm = vz.box()));
    if (e.bxm) {
      e.bxm.visible = has;
      if (has) {
        e.bxm.position.copy(e.a.mouth(v));
        e.bxm.position.y -= 0.03;
        e.bxm.rotation.set(0.15, e.yaw, 0, 'YXZ');
        e.bxm.fill(e.x.bx);
      }
    }
    if (e.x.glz && !e.glm) g.scene.add((e.glm = vz.glaze()));
    if (e.glm) {
      e.glm.visible = !!e.x.glz && e.a.mesh.visible;
      if (e.glm.visible) {
        e.glm.position.copy(e.a.mouth(v));
        e.glm.rotation.set(0, e.yaw, 0);
      }
    }
    if (!e.mine) continue;
    if (e.bxT && g.time > e.bxT) {
      // eats them one by one while he runs
      e.bxT = g.time + 0.9;
      e.x.bx--;
      e.x.glz = 1;
      e.glT = g.time + 150;
      e.fat = Math.min(1.7, (e.fat || 0) + 0.12);
      zvuk('dusot', { x: e.pos.x, z: e.pos.z, vol: 0.3 });
      g.emit('eat', { e, k: 'kobliha' });
      if (e.x.bx <= 0) {
        delete e.x.bx;
        e.bxT = 0;
      }
    }
    if (e.glT && (g.time > e.glT || e.wet)) {
      e.glT = 0;
      delete e.x.glz;
    }
  }
}

function capBack(g, id) {
  const t = g.teams.find(q => q.id === id);
  if (t) for (const e of [t.owner, t.dog]) CP.drop(g, e);
  if (g.simHost()) ASK.vratil(g);
}

export default {
  id: 'policajti',
  order: 40,
  islands: ['park', 'vyhlidka'],
  init(g) {
    Object.assign(g.defs, POSTAVY);
    const P = (g.pol = { capBack, vz, H: A.newHost(), kdo: A.KDO, role: A.ROLE, st: null, wt: new Map(), tmp: [], state, pay, cos: 0.8, up: (k, o) => up(g, k, o) });
    P.watched = () => {
      for (const t of P.wt.values()) if (t > g.time) return true;
      return false;
    };
    g.kob = 0;
    P.ui = panel(g);
    K.plant(g);
    for (const c of P.kdo) {
      const n = g.spawn('cop', c.def, c.k === 'ker' ? 392 : -352 + (c.i % 10) * 2, c.k === 'ker' ? 62 : 232, c.k === 'rek' ? { k: c.k, quad: 1 } : { k: c.k }, c.i, 1);
      n.dk = null; // the same on every phone from the beginning, nobody has to send it
      if (c.k === 'ker') n.x.b = 1;
      else n.x.off = 1;
    }
    g.crime = (p, why = 'jine', pos = g.me.pos) => up(g, 'crime', { p, w: why, x: Math.round(pos.x * 10) / 10, z: Math.round(pos.z * 10) / 10 });
    g.isCop = n => !!n && n.type === 'cop';
    // 2 = in a bush, 1 = he belongs there (yoga, the hole, the statue)
    g.hidden = e => {
      if (e.x.kr) return 2;
      if (hyp(e.vx || 0, e.vz || 0) > 0.6 || e.down > 0) return 0;
      if (g.hole && e.kind === 'owner' && e.dist({ pos: g.hole.pos || (g.hole.pos = V3(g.hole.x, 0, g.hole.z)) }) < 3.6) return 1;
      for (const n of g.npcs) if (((n.type === 'joga' && !n.pack) || n.type === 'statue') && n.down <= 0 && e.dist(n) < (n.type === 'joga' ? 2.6 : 1.5)) return 1;
      return 0;
    };
    g.bush = (x, z) => {
      const i = g.bushes.push(K.newBush(x, z)) - 1;
      g.send({ k: 'policajti:ker', i, x, z });
      return i;
    };
    // while they want you, everything pays a bit more (not the casino)
    const e0 = g.earn;
    g.earn = function (t, n, why, q) {
      if (n > 9 && t === g.team0 && g.kob > 0 && !/rulet|poker|sázk|výhr|kasin|vklad/i.test(why || '')) n += Math.min(150, Math.round(n * 0.06 * g.kob));
      return e0.call(this, t, n, why, q);
    };
    // the robots decide after the input, so the stick is taken just before the bodies move
    for (const k of ['moveOwner', 'moveDog']) {
      const m0 = g[k];
      g[k] = function (e, dt) {
        if (e.x.kl && k === 'moveDog') return KL.move(this, e, dt);
        if (e.nk || e.x.kr || e.held > this.time) S.hold(this, e, dt);
        else e.kin = null;
        return m0.call(this, e, dt);
      };
    }
    S.wrapPose(g);
  },
  host(g, dt) {
    A.host(g, g.pol.H, dt);
  },
  step(g, dt) {
    const P = g.pol,
      o = P.st || {},
      c = g.gfx && g.gfx.cam;
    if (c && c.fov) P.cos = Math.cos(Math.min(1.2, Math.atan(Math.tan((c.fov * Math.PI) / 360) * c.aspect) + 0.06));
    look(g);
    K.step(g, dt);
    KL.draw(g, dt);
    CP.step(g, dt);
    heldStep(g, dt);
    dress(g, dt);
    const at = o.t !== undefined && hyp(g.me.pos.x - o.x, g.me.pos.z - o.z) < 60;
    P.ui.set(g.kob, at && o.f === 'pocita' && o.w ? TX.slova[o.w - 1] : at && o.f === 'kouka' ? 'BUM!' : '', g.kob && o.f === 'hon');
  },
  act(g, e) {
    const P = g.pol,
      o = P.st || {};
    if (e.down > 0 || e.team.sp || e.thr) return null;
    const kl = KL.act(g, e);
    if (kl) return kl;
    if (e.x.kr) return { i: '🌿', n: 'VEN', pri: 6, f: () => K.leave(g, e, Math.sin(g.cam.yaw), Math.cos(g.cam.yaw)) };
    if (e.kind === 'dog' && ['pocita', 'kouka', 'ji'].includes(o.f) && !e.x.bx && !e.nk && hyp(e.pos.x - o.x, e.pos.z - o.z) < 1.7)
      return {
        i: '🍩',
        n: 'KOBLIHY',
        pri: 7,
        f() {
          e.a.do('eat', 0.5);
          e.x.bx = o.h[o.t] || 1;
          e.bxT = g.time + 2.5;
          up(g, 'krab');
        },
      };
    if (e.loot || e.krOut > 0 || g.tug) return null;
    const cp = CP.act(g, e, o);
    if (cp) return cp;
    // an ordinary bush and the other one look the same
    const n = A.cop(g, 'ker'),
      i = K.near(g, e.pos, 1.6),
      pri = g.kob ? 6 : 3;
    if (n && n.x.b === 1 && !n.x.off && e.dist(n) < 1.6) return { i: '🌿', n: 'SCHOVAT', pri, idle: !g.kob, f: () => up(g, 'plno') };
    if (i >= 0) return { i: '🌿', n: 'SCHOVAT', pri, idle: !g.kob, f: () => K.enter(g, e, i) };
    return null;
  },
  bot: (g, e, dt) => KL.bot(g, e, dt),
  msg,
  on: {
    knock({ n, by }, g) {
      if (!by || by.team !== g.team0) return;
      if (n.type === 'cop') g.crime(1, 'cop', n.pos);
      else if (!n.quad && n.type !== 'work' && n.type !== 'fet') g.crime(0.15, 'srazka', n.pos);
    },
    steal({ e, n }, g) {
      e.team === g.team0 && g.crime(0.5, 'kradez', n.pos);
    },
    bark({ e }, g) {
      e.mine && up(g, 'ruch', { c: 'haf', x: e.pos.x, z: e.pos.z });
    },
    cink({ t }, g) {
      if (!t.owner.mine) return;
      up(g, 'ruch', { c: 'cink', x: t.owner.pos.x, z: t.owner.pos.z });
      const c = g.pol.st && g.pol.st.f === 'pise' && g.pol.st.c;
      if (c && c[0] === t.id && c[1]) up(g, 'ujel');
    },
    water({ e }, g) {
      e.mine && g.kob && up(g, 'voda');
    },
    pee({ e }, g) {
      const n = A.cop(g, 'ker');
      if (e.mine && n && n.x.b === 1 && !n.x.off && e.dist(n) < 1.9) up(g, 'mokro');
    },
  },
  sync(g, send) {
    g.pol.st && send(g.pol.st);
    g.bushes.forEach((b, i) => (b.tx !== b.x0 || b.tz !== b.z0) && send({ k: 'policajti:ker', i, x: b.tx, z: b.tz }));
  },
};
