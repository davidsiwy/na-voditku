// Mops Přísavka: a two-stroke engine that is a hot potato. He grabs a leg, the revs climb by themselves, and at the red line your trousers are gone.
// The host moves him (state S), every phone draws him from n.x = { m: state, h: who has him, r: revs, y: height, k: colour of the trousers he wears }.
import { drkni } from '../lide/drkni.js';
import { AI } from '../npc.js';
import { Biped, Quad, clamp, wrap, V3 } from '../actors.js';
import { ik2 } from '../rig.js';
import { fx, sample, every } from '../audio.js';
import { inShorts, SHORTS } from '../lide/kalhoty.js';
import { motor, cord, seize, bang } from '../lide/motor.js';

// every text of the affair; one line once, then silence
const T = {
  drncani: {
    cop: ['Tady je naprostý klid.'],
    joga: ['Nádech. A dlouhý výdech.'],
    vendor: ['S hořčicí, nebo bez?'],
    kuryr: ['Vezu to ještě teplý.'],
    statue: ['Já tu nejsem.'],
    work: ['Konečně nám dali stroj.'],
    boss: ['Tohle je tvoje.'],
    jiny: ['Dobrej den. Hezky dneska.', 'Nevíte, kolik je hodin?', 'Jdu jen pro rohlíky.', 'Tady to dřív byla louka.'],
  },
  bez: ['Tak já půjdu. Na shledanou.', 'Ještě že mám ponožky.', 'Stejně mi byly velký.'],
  dik: ['Děkuju. Už jsem necítil kolena.', 'Jste hodnej člověk.', 'Děkuju. A odkud jste?'],
  pan: ['Dobrý den, pane inženýre.', 'Má úcta, pane rado.', 'Pozdravujte doma.', 'Dneska vám to sluší.'],
  pardon: ['Pardon. Nic jsem neviděl.', 'Já se dívám na stromy.'],
  stanek: ['Jako obvykle, pane?'],
  sazka: ['Na trojku? Jak si přejete, pane.'],
  novy: ['Ty byly vaše? Dal jsem osmdesát.'],
};
const HEAT = 14, // seconds from the first bite to the bang
  REACH = 2.3,
  G = 11,
  hyp = Math.hypot,
  pick = a => a[Math.floor(Math.random() * a.length)],
  r2 = v => Math.round(v * 100) / 100;

// ---------- names of bodies that mean the same on every phone ----------
const key = o => (o.team ? o.team.id + ':' + o.kind[0] : 'n' + o.i);
const find = (g, k) => {
  if (!k) return null;
  if (k[0] === 'n' && !k.includes(':')) return g.npcBy(+k.slice(1)) || null;
  const [id, q] = k.split(':'),
    t = g.teams.find(z => String(z.id) === id);
  return t ? (q === 'o' ? t.owner : t.dog) : null;
};
const pug = g => (g.mopsN && g.npcs.includes(g.mopsN) ? g.mopsN : (g.mopsN = g.npcs.find(n => n.o.mops) || null));
const legs = o => (o.team ? !o.def.breed : !o.quad || o.type === 'joga') && o.type !== 'sit' && !o.gone;
const dist = (a, b) => hyp(a.pos.x - b.pos.x, a.pos.z - b.pos.z);
// ---------- the host's side ----------
const S = { m: 'klid', t: 0, r: 0, who: null, cool: {}, next: 95 };
function set(n, m, o = {}) {
  S.m = m;
  S.t = 0;
  Object.assign(S, o);
  n.x = m === 'klid' ? {} : { m, r: r2(S.r) };
  if (S.who && ['noha', 'tlama', 'ruka', 'drzen'].includes(m)) n.x.h = key(S.who);
  if (S.pan && ['oblika', 'pan', 'padl', 'drzen'].includes(m)) n.x.k = S.pan.c;
  n.down = 0;
}
function calm(n, after) {
  S.who = S.pan = null;
  S.r = 0;
  S.next = after;
  n.home.copy(n.pos);
  n.wt = -1;
  set(n, 'klid');
}
function ride(n, o, r = S.r) {
  if (S.who && S.who !== o) S.cool[key(S.who)] = S.time + 2.5;
  S.r = r;
  set(n, 'noha', { who: o, said: 0 });
}
const free = o => !(S.cool[key(o)] > S.time);
// next pair of legs that runs past
function neighbour(g, n, r, not) {
  let b = null,
    bd = r;
  for (const l of [g.ents, g.npcs])
    for (const o of l) {
      if (o === not || o === n || !o.a || !legs(o) || o.down > 0 || !free(o)) continue;
      const d = dist(o, n);
      if (d < bd) {
        bd = d;
        b = o;
      }
    }
  return b;
}
const vel = o => (o.team ? [o.vx, o.vz] : [Math.sin(o.yaw) * o.v, Math.cos(o.yaw) * o.v]);
function step(n, dt, g) {
  const W = g.W;
  n.pos.x += Math.sin(n.yaw) * n.v * dt;
  n.pos.z += Math.cos(n.yaw) * n.v * dt;
  W.collide(n.pos, 0.24);
}
const shoot = (n, dir, D, r, by, up = 0.92) => {
  const v = Math.sqrt((D * G) / Math.sin(2 * up));
  S.r = r;
  S.who = null;
  set(n, 'let', { vx: Math.sin(dir) * v * Math.cos(up), vz: Math.cos(dir) * v * Math.cos(up), vy: v * Math.sin(up), y: 0.35, x0: n.pos.x, z0: n.pos.z, by, b: 0 });
  n.yaw = dir;
};
const power = (r, volley) => (4 + 32 * r ** 1.2) * (volley ? 1.5 : 1);

const HOST = {
  // he stands, stares at your calf and starts himself
  start(n, dt, g) {
    const o = S.who;
    if (!o || !o.a) return calm(n, 40);
    n.v = 0;
    n.face(o.pos.x, o.pos.z, dt, 9);
    S.r = S.t < 1.7 ? 0 : 0.12;
    if (S.t > 2.4) set(n, 'honi');
  },
  honi(n, dt, g) {
    const o = S.who;
    if (!o || !o.a || S.t > 8) return calm(n, 45);
    S.r = 0.15;
    const near = neighbour(g, n, 0.85, o);
    if (near) return ride(n, near, 0.05);
    if (n.go(o.pos.x, o.pos.z, 6.6, dt, 0.8) || dist(o, n) < 0.8) return ride(n, o, 0.05);
    step(n, dt, g);
  },
  noha(n, dt, g) {
    const o = S.who;
    if (!o || !o.a) return calm(n, 45);
    n.pos.x = o.pos.x;
    n.pos.z = o.pos.z;
    n.v = 0;
    S.r = Math.min(1, S.r + dt / HEAT);
    // hot potato: whoever is passed at a run gets him
    if (S.t > 0.45) {
      const q = neighbour(g, n, 1.15, o);
      if (q) {
        const [ax, az] = vel(o),
          [bx, bz] = vel(q);
        if (hyp(ax - bx, az - bz) > 2.3) return ride(n, q);
      }
    }
    if (!o.team) {
      if (o.type === 'boss' && S.t > 1.1) {
        // the alphas do not put up with it and send him back
        const e = g.ents.filter(legs).sort((a, b) => dist(a, o) - dist(b, o))[0];
        o.say?.(T.drncani.boss, { force: 1 });
        return shoot(n, Math.atan2(e.pos.x - o.pos.x, e.pos.z - o.pos.z), Math.min(24, dist(e, o)), Math.min(0.8, S.r + 0.1), o);
      }
      if (!S.said && S.r > 0.3) {
        S.said = 1;
        const l = T.drncani[o.type] || T.drncani.jiny;
        if (every('mopsL' + o.i, 400)) o.say(drkni(pick(l)), { force: 1 });
      }
    }
    if (S.r >= 1) {
      if (o.x.kal) {
        // nothing left to take, the engine seizes up
        cast(g, 'zadrel', {});
        S.r = 0;
        return set(n, 'omr', { who: null });
      }
      return trousers(g, n, o);
    }
  },
  tlama(n, dt, g) {
    const o = S.who;
    if (!o || !o.a) return calm(n, 45);
    n.pos.x = o.pos.x;
    n.pos.z = o.pos.z;
    n.v = 0;
    S.r = Math.min(1, S.r + dt / (HEAT * 1.6));
    if (S.r >= 1 || o.down > 0) ride(n, o, Math.min(S.r, 0.8));
  },
  ruka(n, dt, g) {
    const o = S.who;
    if (!o || !o.a) return calm(n, 45);
    n.pos.x = o.pos.x;
    n.pos.z = o.pos.z;
    n.v = 0;
    // under the arm he rests for three seconds, then the engine catches
    if (S.t > 3) S.r = Math.min(1, S.r + dt / HEAT);
    if (S.r > 0.62 || o.down > 0) ride(n, o, 0.3);
  },
  let(n, dt, g) {
    S.vy -= G * dt;
    S.y += S.vy * dt;
    n.pos.x += S.vx * dt;
    n.pos.z += S.vz * dt;
    n.v = 0;
    const s = hyp(S.vx, S.vz),
      px = n.pos.x,
      pz = n.pos.z,
      h = g.W.collide(n.pos, 0.2);
    if (h > S.y + 0.2 && s > 3 && hyp(px - n.pos.x, pz - n.pos.z) > 0.01) {
      const l = hyp(n.pos.x - px, n.pos.z - pz),
        ax = (n.pos.x - px) / l,
        az = (n.pos.z - pz) / l,
        d = S.vx * ax + S.vz * az;
      if (d < 0) {
        S.vx -= 1.6 * d * ax;
        S.vz -= 1.6 * d * az;
        cast(g, 'tuk', { x: n.pos.x, z: n.pos.z });
      }
    } else if (h > S.y + 0.2) {
      // it was only a push of the ground clutter
    } else {
      n.pos.x = px;
      n.pos.z = pz;
    }
    if (S.y < 1.9 && S.t > 0.08) {
      const o = neighbour(g, n, 0.85, S.t < 0.5 ? S.by : null);
      if (o) {
        // he bowls him over and stays on him, still running
        cast(g, 'dal', { m: Math.round(hyp(n.pos.x - S.x0, n.pos.z - S.z0)), by: S.by && S.by.team ? key(S.by) : 0, x: n.pos.x, z: n.pos.z, hit: key(o) });
        const vx = S.vx * 0.35,
          vz = S.vz * 0.35;
        ride(n, o, Math.max(0.25, S.r * 0.75));
        if (o.team) tell(g, 'pad', { h: key(o), vx, vz });
        else if (o.type !== 'boss' && o.type !== 'vendor') g.knock(o, vx, vz, S.by && S.by.team ? S.by : null);
        return;
      }
    }
    if (S.y <= 0) {
      S.y = 0;
      if (!S.b) cast(g, 'dal', { m: Math.round(hyp(n.pos.x - S.x0, n.pos.z - S.z0)), by: S.by && S.by.team ? key(S.by) : 0, x: n.pos.x, z: n.pos.z });
      if (S.vy < -2.2 && S.b < 4) {
        S.vy *= -0.45;
        S.vx *= 0.62;
        S.vz *= 0.62;
        S.b++;
      } else {
        S.vy = 0;
        const f = Math.exp(-2.6 * dt);
        S.vx *= f;
        S.vz *= f;
        if (s < 0.8) return set(n, 'omr', { who: null });
      }
    }
  },
  // dizzy: the moment to pick him up. Otherwise he takes the nearest calf, but only twice.
  omr(n, dt, g) {
    n.v = 0;
    S.r = 0;
    if (S.t < 4.5) return;
    const o = S.znovu < 1 && neighbour(g, n, 13);
    S.znovu = (S.znovu || 0) + 1;
    if (o) return set(n, 'start', { who: o });
    S.znovu = 0;
    calm(n, 70 + Math.random() * 50);
  },
  // ---------- the gentleman ----------
  oblika(n, dt, g) {
    n.v = 0;
    if (S.t > 1.2) {
      S.pan.go = null;
      set(n, 'pan');
    }
  },
  pan(n, dt, g) {
    const P = S.pan;
    P.t = (P.t || 0) + dt;
    S.r = 0;
    for (const o of g.npcs) {
      if (o.a && !o.quad && o.down <= 0 && o.type !== 'boss' && !P.met[o.i] && dist(o, n) < 3.2) {
        P.met[o.i] = 1;
        o.face(n.pos.x, n.pos.z, 1);
        o.a.play('wave', { dur: 1.4 });
        if (!P.hi || P.t - P.hi > 9) {
          P.hi = P.t;
          o.say?.(T.pan, { force: 1 });
        }
        if (P.shop && P.t > 40 && o.type === 'walker' && !o.x.kal && !o.x.kalh) return sold(g, n, o);
      }
    }
    // away from anybody who wants them back; the trousers are long, so he trips over them in a rhythm you can learn
    let e = null,
      ed = 6;
    for (const q of g.ents)
      if (q.down <= 0 && dist(q, n) < ed) {
        ed = dist(q, n);
        e = q;
      }
    if (e) {
      let a = Math.atan2(n.pos.x - e.pos.x, n.pos.z - e.pos.z);
      if (g.W.dist(n.pos.x, n.pos.z) < 3) a = Math.atan2(n.home.x - n.pos.x, n.home.z - n.pos.z);
      n.yaw += wrap(a - n.yaw) * Math.min(1, dt * 5);
      n.v += (4.7 - n.v) * Math.min(1, dt * 5);
      P.run = (P.run || 0) + n.v * dt;
      n.pth = null;
      P.go = null;
      if (P.run > 17) {
        P.run = 0;
        n.v = 0;
        return set(n, 'padl');
      }
      return step(n, dt, g);
    }
    if (P.stop > 0) {
      P.stop -= dt;
      n.v = 0;
      return;
    }
    const v = (P.goal ||= stall(g, n));
    if (P.t > 150 || !v) return sold(g, n, g.npcs.filter(o => o.type === 'walker' && !o.x.kal && !o.x.kalh).sort((a, b) => dist(a, n) - dist(b, n))[0]);
    if (dist(v, n) < 2.4) {
      n.face(v.pos.x, v.pos.z, dt);
      P.stop = 3;
      P.goal = null;
      if (v.type === 'bookie') {
        P.w = Math.random() < 0.6 ? P.w * 2 : Math.ceil(P.w / 2);
        P.bet = 1;
        v.say?.(T.sazka, { force: 1 });
      } else {
        if (P.w >= 30) P.w -= 30;
        P.shop = 1;
        v.say?.(T.stanek, { force: 1 });
        if (v.a) v.a.play('wave', { dur: 1.2 });
      }
      if (P.shop && P.bet) P.goal = { pos: n.home };
      return;
    }
    if (!P.go) {
      P.go = 1;
      const N = g.W.nearest;
      n.pth = dist(v, n) > 9 ? g.W.route(N.call(g.W, n.pos.x, n.pos.z), N.call(g.W, v.pos.x, v.pos.z)).slice(1) : null;
      if (n.pth && !n.pth.length) n.pth = null;
    }
    if (n.pth) n.walk(1.75, dt);
    else n.go(v.pos.x, v.pos.z, 1.75, dt, 1.5);
    step(n, dt, g);
  },
  padl(n) {
    n.v = 0;
    if (S.t > 1.7) set(n, 'pan');
  },
  // somebody has him by the trouser leg and waits for the other one to pull
  drzen(n, dt, g) {
    const o = S.who;
    if (!o || o.down > 0 || S.t > 7) {
      S.pan.run = 0;
      return set(n, 'pan', { who: null });
    }
    n.pos.x = o.pos.x + Math.sin(o.yaw) * 0.75;
    n.pos.z = o.pos.z + Math.cos(o.yaw) * 0.75;
    n.yaw = o.yaw;
    n.v = 3;
  },
};
const stall = (g, n) => {
  const P = S.pan,
    l = g.npcs.filter(o => (o.type === 'vendor' && !P.shop) || (o.type === 'bookie' && !P.bet)).sort((a, b) => dist(a, n) - dist(b, n))[0];
  return l && dist(l, n) < 220 ? l : null;
};
// the red line
function trousers(g, n, o) {
  const c = o.def.bot.c,
    v = 1 + ((o.team ? (o.kind === 'dog' ? 1 : 0) : o.i) % SHORTS);
  S.cool[key(o)] = S.time + 60;
  S.pan = { own: key(o), c, w: 0, met: {}, t: 0 };
  S.r = 0;
  S.who = null;
  n.pos.x += Math.sin(o.yaw + 2) * 1.1;
  n.pos.z += Math.cos(o.yaw + 2) * 1.1;
  if (!o.team) {
    o.x.kal = v;
    setTimeout(() => o.a && o.say?.(T.bez, { force: 1 }), 1500);
  }
  set(n, 'oblika');
  tell(g, 'pryc', { h: key(o), v, x: o.pos.x, z: o.pos.z });
}
// he has seen the world, somebody else wears them now
function sold(g, n, o) {
  if (o) {
    o.x.kalh = S.pan.c;
    o.x.pen = S.pan.w;
    o.x.maj = S.pan.own;
  }
  cast(g, 'pukl', { x: n.pos.x, z: n.pos.z });
  calm(n, 90);
}
function returned(g, own, w) {
  const o = find(g, own);
  if (o && !o.team) {
    delete o.x.kal;
    if (o.a) o.say?.(T.dik, { force: 1 });
  }
  tell(g, 'zpet', { h: own, w });
}

// orders of the players, always carried out by the host
const CMD = {
  kop(g, n, e, o) {
    const has = n.x.h && find(g, n.x.h),
      volley = S.m === 'tlama' && has !== e;
    if (!['noha', 'tlama', 'ruka', 'omr', 'klid', 'start', 'honi'].includes(S.m)) return;
    if (has && !has.team && every('mopsD' + has.i, 300)) has.say?.(T.dik, { force: 1 });
    if (has) S.cool[key(has)] = S.time + 4;
    S.cool[key(e)] = S.time + 4;
    n.pos.x = e.pos.x + Math.sin(o.d) * 0.5;
    n.pos.z = e.pos.z + Math.cos(o.d) * 0.5;
    const r = Math.max(S.r, 0.12);
    shoot(n, o.d, o.D ? Math.min(o.D, power(r, volley)) : power(r, volley), r, e, o.D && o.D < 9 ? 0.45 : 0.85);
    S.znovu = 0;
  },
  vem(g, n, e) {
    if (e.kind === 'dog' ? !['noha', 'omr', 'klid', 'ruka'].includes(S.m) : !['omr', 'klid'].includes(S.m)) return;
    if (S.who && S.who.team === undefined && every('mopsD' + S.who.i, 300)) S.who.say?.(T.dik, { force: 1 });
    set(n, e.kind === 'dog' ? 'tlama' : 'ruka', { who: e });
  },
  hod(g, n, e, o) {
    if (S.who !== e || (S.m !== 'ruka' && S.m !== 'tlama')) return;
    S.cool[key(e)] = S.time + 3;
    n.pos.x = e.pos.x + Math.sin(o.d) * 0.6;
    n.pos.z = e.pos.z + Math.cos(o.d) * 0.6;
    shoot(n, o.d, o.D || (S.m === 'ruka' ? 13 : 4.5), Math.max(S.r, 0.2), e, 0.6);
  },
  chyt(g, n, e) {
    if (S.m === 'pan' || S.m === 'padl') set(n, 'drzen', { who: e });
  },
  tahni(g, n, e) {
    if (S.m !== 'drzen' || S.who === e) return;
    const P = S.pan,
      d = Math.atan2(n.pos.x - e.pos.x, n.pos.z - e.pos.z);
    S.pan = null;
    S.cool[key(e)] = S.cool[key(S.who)] = S.time + 6;
    returned(g, P.own, P.w);
    cast(g, 'pukl', { x: n.pos.x, z: n.pos.z });
    shoot(n, d + 0.6, 10, 0.3, e, 1.25);
  },
  pen(g, n, e, o) {
    if (S.pan) S.pan.w = o.w;
  },
};
const order = (g, e, c, o = {}) => {
  if (g.simHost()) {
    const n = pug(g);
    n && CMD[c](g, n, e, o);
  } else g.send({ k: 'mops:cmd', c, e: key(e), ...o });
  if (c === 'kop') {
    e.mopsKop = 0.5;
    g.send({ k: 'mops:noha', e: key(e) });
  }
};

// ---------- what everybody sees and hears ----------
const SHOW = {
  dal(g, o) {
    const p = V3(o.x, g.W.height(o.x, o.z), o.z),
      e = o.by && find(g, o.by);
    fx(o.hit ? 'bowling' : 'boing', p);
    g.parts.dust(o.x, o.z, 8);
    if (!e || o.m < 3) return;
    let c = '#fff';
    if (e.team === g.team0) {
      const M = g.md('mops');
      if (o.m > (M.rek || 0)) {
        if (M.rek && o.m > 12) {
          c = '#ffd23e';
          sample('tlesk', { ...p, vol: 0.7 });
        }
        M.rek = o.m;
        if (e.mine) g.save();
      }
      if (e.mine) {
        g.prog(e.team, 'mops');
        g.record?.('mops', o.m, e);
      }
    }
    g.pop(o.m + ' m', p.setY(p.y + 1.1), c);
  },
  tuk(g, o) {
    fx('boing', o);
  },
  zadrel(g) {
    const n = pug(g);
    if (n) seize(n.pos.x, n.pos.z);
  },
  // trousers off, wallet in them
  pryc(g, o) {
    bang(o.x, o.z);
    const p = V3(o.x, g.W.height(o.x, o.z) + 0.7, o.z);
    g.parts.burst(p, 16, [0.85, 0.83, 0.8], { v: 2.6, up: 2.2, s: 0.07, g: -0.3, d: 1.1 });
    const e = find(g, o.h);
    if (!e || !e.team || !e.mine) return;
    e.x.kal = o.v;
    g.shake(0.35, e);
    const w = Math.min(300, Math.floor(Math.max(0, e.team.money) * 0.25));
    if (w && e.team === g.team0) {
      g.earn(e.team, -w, 'Peněženka byla v kalhotách');
      order(g, e, 'pen', { w });
    }
  },
  zpet(g, o) {
    const e = find(g, o.h);
    if (!e || !e.team || !e.mine) return;
    delete e.x.kal;
    if (o.w && e.team === g.team0) g.earn(e.team, o.w, 'Peněženka');
    fx('mince', e.pos);
  },
  pukl(g, o) {
    fx('boing', o);
    fx('hrk', o);
    g.parts.burst(V3(o.x, g.W.height(o.x, o.z) + 0.8, o.z), 8, [0.8, 0.78, 0.74], { v: 1.6, up: 2, s: 0.07, d: 0.7 });
  },
  pad(g, o) {
    const e = find(g, o.h);
    if (e && e.mine && !(e.down > 0)) g.fall(e, 0.9, o.vx, o.vz);
  },
};
const cast = (g, w, o) => {
  g.send({ k: 'mops:vid', w, ...o, k2: 0 });
  SHOW[w](g, o);
};
const tell = cast;

// ---------- bodies ----------
// move all bones of a finished pose; h: how much more the top shakes than the feet
function shiver(a, y0, f) {
  const r = a.rig;
  for (let i = 0; i < r.n; i++) f(r.wp[i], clamp((r.wp[i].y - y0) / 1.5), i);
  r.write();
  r.skel.update();
}
let phase = 0;
function rattle(a, y0, r) {
  const A = 0.008 + 0.034 * r,
    c = Math.cos(a.yaw),
    s = Math.sin(a.yaw);
  shiver(a, y0, (p, h, i) => {
    const w = phase - h * 2.2,
      d = Math.sin(w) * A * (0.35 + h * 1.3);
    p.x += c * d;
    p.z -= s * d;
    p.y += Math.abs(Math.sin(w + 0.7)) * A * 0.55 * (i > 0 ? 1 : 0.6);
  });
}
const tv = V3(),
  hv = V3();
function kickLeg(a, k) {
  // back swing, then the toe goes up to the belt
  const ix = a.ix,
    r = a.rig;
  if (ix.RThigh === undefined || a.kind !== 'biped') return;
  const q = k < 0.35 ? -(k / 0.35) * 0.45 : -0.45 + Math.min(1, (k - 0.35) / 0.2) * 1.35,
    w = k > 0.75 ? (1 - k) / 0.25 : Math.min(1, k * 8),
    s = Math.sin(a.yaw),
    c = Math.cos(a.yaw),
    h = r.wp[ix.RThigh];
  tv.set(h.x + s * q * 0.8, h.y - 0.72 + Math.max(0, q) * 0.62 + (q < 0 ? 0.2 : 0), h.z + c * q * 0.8);
  ik2(r, ix.RThigh, ix.RCalf, ix.RFoot, tv, hv.set(s, 0.2, c), w);
  for (const n of ['RToe0', 'RToe']) if (ix[n]) r.fkOne(ix[n]);
  r.write();
  r.skel.update();
}
// shorts or somebody else's trousers: the model is built again whenever the flags change
function dress(g, o) {
  if (o.telo0) return; // aunt Zdena has him on all fours, his own model waits (src/fetaci/modely.js)
  const v = (o.x.kal || 0) + '/' + (o.x.kalh || 0);
  if (o.mopsV === v && (!o.team || o.mopsA === o.a)) return;
  if (o.mopsV === undefined && v === '0/0') {
    o.mopsV = v;
    o.mopsA = o.a;
    return;
  }
  // recast() gives a body a fresh model: take that as the original
  const base = o.mopsA === o.a && o.mopsD ? o.mopsD : o.def;
  o.mopsD = base;
  o.mopsV = v;
  o.def = o.x.kal ? inShorts(base, o.x.kal) : o.x.kalh ? { ...base, bot: { ...base.bot, t: 'pants', c: o.x.kalh } } : base;
  if (!o.team) return o.kill();
  const old = o.a;
  o.a = o.kind === 'owner' ? new Biped(o.def) : new Quad(o.def);
  o.a.beer = old.beer;
  o.a.onStep = old.onStep;
  o.a.pos.copy(o.pos);
  o.a.yaw = o.a.lastYaw = o.yaw;
  o.a.t = old.t;
  g.scene.add(o.a.mesh);
  old.dispose();
  o.mopsA = o.a;
}
const PUG = { breed: 'mops' };
let shown = '';
function look(g, n, dt) {
  const x = n.x,
    a0 = n.a,
    pants = x.k !== undefined && x.m !== 'oblika';
  if (!!n.mopsP !== pants) {
    n.mopsP = pants;
    n.def = pants ? { mk: 'kalhoty', c: x.k } : PUG;
    n.quad = !pants;
    n.kill();
    return;
  }
  const m = x.m || 'klid',
    h = find(g, x.h);
  // sounds follow the state, so nobody has to send them
  if (m !== shown) {
    if (m === 'start') n.cordT = 0;
    if (m === 'noha') fx('kvik', n.pos);
    if (m === 'padl') fx('drzka', { x: n.pos.x, z: n.pos.z, vol: 0.5 });
    if (m === 'omr') sample('chro', { x: n.pos.x, z: n.pos.z, vol: 0.4, rate: 1.6 });
    shown = m;
    n.mT = 0;
  }
  n.mT = (n.mT || 0) + dt;
  const run = ['honi', 'noha', 'tlama', 'let'].includes(m) || (m === 'ruka' && x.r > 0.02) || (m === 'start' && n.mT > 1.7);
  n.rv = (n.rv ?? 0) + ((x.r || 0) - (n.rv ?? 0)) * Math.min(1, dt * 6);
  motor(n.rv, run ? 1 : 0, n.pos.x, n.pos.z);
  if (m === 'start') {
    const c = n.mT > 1.5 ? 3 : n.mT > 0.85 ? 2 : n.mT > 0.15 ? 1 : 0;
    if (c > n.cordT) {
      n.cordT = c;
      cord(n.pos.x, n.pos.z, c === 3);
      g.parts.dust(n.pos.x - Math.sin(n.yaw) * 0.3, n.pos.z - Math.cos(n.yaw) * 0.3, 3, [0.6, 0.6, 0.62], 0.7);
    }
  }
  if (!a0) return;
  phase += dt * (26 + 58 * n.rv);
  const F = a0.face;
  if (pants) {
    F.tongue = 0.4;
    a0.wag = 0;
    if (m === 'padl') {
      if (a0.mode !== 'fall') {
        a0.fallT = 1.5;
        a0.fallBack = false;
        a0.setMode('fall');
      }
    }
    return;
  }
  // engine colour: he glows red before the bang
  const fl = a0.mesh.material.uniforms.uFlash.value;
  fl.set(1, 0.16, 0.08, run && n.rv > 0.55 ? (n.rv - 0.55) * (1 + 0.5 * Math.sin(phase * 0.4)) : 0);
  F.bulge = run ? 0.4 + n.rv * 0.6 : F.bulge * 0.95;
  F.jaw = run ? 0.35 + 0.3 * Math.abs(Math.sin(phase * 0.5)) : F.jaw;
  F.tongue = run ? 0.9 : F.tongue;
  F.dizzy = m === 'omr' ? 1 : 0;
  a0.air = x.y || 0;
  if (m === 'let' && a0.tumble < 0.1) {
    a0.tumD = a0.tumble = 0.7;
    a0.tumN = 2;
  }
  if (m === 'omr' && a0.actn !== 'sit') a0.do('sit', 5);
  if (m === 'noha' && a0.actn !== 'beg') a0.do('beg', 60);
  if ((m === 'let' || m === 'honi' || m === 'tlama' || m === 'ruka') && a0.actn) a0.actn = null;
  if (run && Math.random() < dt * (5 + 22 * n.rv)) {
    const k = n.rv,
      s = Math.sin(n.yaw),
      c = Math.cos(n.yaw);
    g.parts.add(n.pos.x - s * 0.22, n.pos.y + (x.y || 0) + 0.24, n.pos.z - c * 0.22, -s * (0.8 + 2 * k), 0.5 + k, -c * (0.8 + 2 * k), { c: k > 0.75 ? [0.12, 0.11, 0.1] : [0.62, 0.62, 0.64], s: 0.02 + 0.03 * k, grow: 0.09, g: -0.5, drag: 2, d: 0.6 });
  }
  if (a0.t === n.mopsT) return; // not drawn anew this frame
  n.mopsT = a0.t;
  const bx = a0.pos.x,
    by = a0.pos.y,
    bz = a0.pos.z;
  if (h && h.a && (m === 'noha' || m === 'tlama' || m === 'ruka')) place(n, h, m);
  const px = n.pos.x - bx,
    pz = n.pos.z - bz,
    py = (n.mopsY ?? n.pos.y) - by,
    f = Math.sin(phase) * (m === 'noha' ? 0.035 + 0.05 * n.rv : run ? 0.012 : m === 'start' ? 0.006 : 0),
    s = Math.sin(n.yaw) * f,
    c = Math.cos(n.yaw) * f,
    hip = a0.ix.Hips;
  shiver(a0, by, (p, q, i) => {
    const k = i === hip || i === a0.ix.Tail || i === a0.ix.Tail2 ? 1.6 : 0.5;
    p.x += px + s * k;
    p.z += pz + c * k;
    p.y += py;
  });
  n.mopsY = undefined;
}
// where he sticks: calf, teeth, or under the arm
function place(n, h, m) {
  const a = h.a,
    r = a.rig,
    ix = a.ix,
    s = Math.sin(h.yaw),
    c = Math.cos(h.yaw),
    up = (h.air || 0) + h.pos.y;
  if (m === 'noha') {
    const q = r.wp[ix.LCalf],
      f = r.wp[ix.LFoot],
      hum = a.kind === 'biped',
      x = q.x * 0.35 + f.x * 0.65 - a.pos.x + h.pos.x,
      z = q.z * 0.35 + f.z * 0.65 - a.pos.z + h.pos.z,
      side = hum ? 0.2 : 0.12,
      back = hum ? 0.06 : -0.16;
    n.pos.x = x + c * side + s * back;
    n.pos.z = z - s * side + c * back;
    n.yaw = Math.atan2(x - n.pos.x, z - n.pos.z);
    n.mopsY = up;
  } else if (m === 'tlama') {
    const p = a.mouth(tv);
    n.pos.x = p.x - a.pos.x + h.pos.x + s * 0.06;
    n.pos.z = p.z - a.pos.z + h.pos.z + c * 0.06;
    n.yaw = h.yaw + 1.57;
    n.mopsY = p.y - a.pos.y + h.pos.y - 0.34;
  } else {
    n.pos.x = h.pos.x - c * 0.3 + s * 0.12;
    n.pos.z = h.pos.z + s * 0.3 + c * 0.12;
    n.yaw = h.yaw;
    n.mopsY = up + 0.68;
  }
}

// ---------- players ----------
// somebody in front of the foot is the target, otherwise he flies where you look
function aimAt(g, e, back) {
  const d0 = back ? e.yaw + Math.PI : e.yaw,
    n = pug(g);
  let b = null,
    bs = 0.3;
  for (const l of [g.npcs, g.ents])
    for (const o of l) {
      if (o === e || o === n || !o.a || !legs(o) || (n.x.h && find(g, n.x.h) === o)) continue;
      const D = dist(o, e);
      if (D < 2.5 || D > 34) continue;
      const w = Math.abs(wrap(Math.atan2(o.pos.x - e.pos.x, o.pos.z - e.pos.z) - d0)) + D * 0.004;
      if (w < bs) {
        bs = w;
        b = o;
      }
    }
  if (!b) return { d: d0 };
  const [vx, vz] = vel(b),
    D = dist(b, e),
    t = D / 13;
  return { d: Math.atan2(b.pos.x + vx * t - e.pos.x, b.pos.z + vz * t - e.pos.z), D: D + 0.5 };
}
const act = (g, e) => {
  const n = pug(g);
  if (!n || !n.a || e.down > 0) return null;
  const m = n.x.m || 'klid',
    D = dist(n, e),
    h = n.x.h,
    me = key(e);
  if (D > REACH + 0.8) return null;
  const own = e.kind === 'owner',
    kick = { i: '🦶', n: 'KOPNOUT', pri: 7, f: () => order(g, e, 'kop', aimAt(g, e, !own)) };
  if (m === 'noha') {
    if (h === me) return kick;
    if (D < REACH) return own ? kick : { i: '🦷', n: 'VZÍT', pri: 7, dn: () => order(g, e, 'vem'), up: () => order(g, e, 'hod', aimAt(g, e)) };
  }
  if (m === 'tlama') {
    if (h === me) return { i: '🦷', n: 'PUSTIT', pri: 7, dn() {}, up: () => order(g, e, 'hod', aimAt(g, e)) };
    if (own && D < REACH + 0.6) return kick;
  }
  if (m === 'ruka' && h === me) return { i: '🐶', n: 'HODIT', pri: 7, f: () => order(g, e, 'hod', aimAt(g, e)) };
  if ((m === 'omr' || m === 'klid') && D < 1.7) return own ? { i: '🐶', n: 'VZÍT', pri: m === 'omr' ? 6 : 5, f: () => order(g, e, 'vem') } : { i: '🦷', n: 'VZÍT', pri: m === 'omr' ? 6 : 5, dn: () => order(g, e, 'vem'), up: () => order(g, e, 'hod', aimAt(g, e)) };
  if ((m === 'pan' || m === 'padl') && D < 1.9) return { i: '👖', n: 'CHYTIT', pri: 7, f: () => order(g, e, 'chyt') };
  if (m === 'drzen') return h === me ? { i: '👖', n: 'DRŽÍŠ', pri: 7, f() {} } : { i: '👖', n: 'ZATÁHNOUT', pri: 7, f: () => order(g, e, 'tahni') };
  return null;
};
// the partner played by the phone: helps half a second late and clumsily, never decides
const bot = (g, e, dt) => {
  const n = pug(g);
  if (!n || !n.a || e.down > 0) return false;
  const m = n.x.m || 'klid',
    b = (e.b.mops ||= { t: 0, m: '' }),
    me = key(e),
    D = dist(n, e),
    p = e.kind === 'dog' ? e.team.owner : e.team.dog,
    mine = n.x.h === me,
    its = n.x.h === key(p),
    go = (x, z, r) => {
      const d = hyp(x - e.pos.x, z - e.pos.z);
      e.in.x = (x - e.pos.x) / (d || 1);
      e.in.z = (z - e.pos.z) / (d || 1);
      e.in.m = d > r ? 1 : 0;
      e.in.run = d > 5;
      return d <= r;
    };
  if (b.m !== m + n.x.h) {
    b.m = m + n.x.h;
    b.t = 0;
    b.ok = Math.random() < 0.8;
  }
  b.t += dt;
  if (m === 'noha' && mine && n.x.r > 0.5 && b.t > 1) {
    order(g, e, 'kop', aimAt(g, e, e.kind === 'dog'));
    b.t = -9;
    return true;
  }
  if (m === 'noha' && its && e.kind === 'dog' && b.ok && n.x.r > 0.35 && D < 7) {
    if (go(p.pos.x, p.pos.z, 1.6) && b.t > 0.5) order(g, e, 'vem');
    return true;
  }
  if (m === 'tlama' && mine) {
    // he brings him in front of your boot
    go(p.pos.x + Math.sin(p.yaw) * 1.5, p.pos.z + Math.cos(p.yaw) * 1.5, 0.5);
    if (b.t > 6) order(g, e, 'hod', { d: e.yaw });
    return true;
  }
  if (m === 'tlama' && its && e.kind === 'owner' && D < 6) {
    if (go(p.pos.x, p.pos.z, 1.8) && b.t > 0.9) {
      e.yaw = Math.atan2(n.pos.x - e.pos.x, n.pos.z - e.pos.z);
      order(g, e, 'kop', aimAt(g, e));
      b.t = -9;
    }
    return true;
  }
  if ((m === 'pan' || m === 'padl') && D < 9 && p.x.kal && dist(p, n) < 9 && e.kind === 'dog' && b.ok) {
    if (go(n.pos.x, n.pos.z, 1.3) && b.t > 0.5) order(g, e, 'chyt');
    return true;
  }
  if (m === 'drzen' && its && D < 9) {
    if (go(n.pos.x, n.pos.z, 1.5) && b.t > 0.7) order(g, e, 'tahni');
    return true;
  }
  return false;
};

export default {
  id: 'mops',
  order: 20,
  islands: ['park'],
  init(g) {
    const pose = g.pose.bind(g);
    // the drill works on finished poses
    g.pose = (e, dt) => {
      dress(g, e);
      pose(e, dt);
      const n = pug(g),
        x = n && n.x;
      if (e.mopsKop > 0) {
        e.mopsKop -= dt;
        kickLeg(e.a, 1 - e.mopsKop / 0.5);
      }
      if (x && x.m && x.h === key(e) && x.m !== 'drzen') {
        const r = x.m === 'noha' ? n.rv : n.rv * 0.4;
        e.a.face.jaw = Math.max(e.a.face.jaw, r * Math.abs(Math.sin(phase * 0.5)));
        e.a.face.bulge = Math.max(e.a.face.bulge, r);
        if (r > 0.02) rattle(e.a, e.pos.y, r);
      }
    };
    if (g.simHost()) S.next = 95;
  },
  host(g, dt) {
    const n = pug(g);
    if (!n) return;
    S.time = g.time;
    if (!n.ov)
      n.ov = (q, d) => {
        if (S.m === 'klid') return false;
        S.t += d;
        HOST[S.m](q, d, g);
        if (S.m !== 'klid') {
          q.x.r = r2(S.r);
          if (S.m === 'let') q.x.y = r2(S.y);
        }
        return true;
      };
    // another phone took over the park: forget what it did
    if ((n.x.m || 'klid') !== S.m) calm(n, 40);
    if (S.m !== 'klid') return;
    S.next -= dt;
    if (S.next > 0 || g.paused || n.down > 0) return;
    S.next = 12;
    const e = pick(g.ents.filter(legs));
    if (!e || e.down > 0 || e.team.sp || e.team.cart) return;
    const place_ = o => {
      if (dist(n, o) < 40) return true;
      const s = g.spotNear(o, 13, 17);
      if (!s) return false;
      n.pos.set(s.x, g.W.height(s.x, s.z), s.z);
      return true;
    };
    // sooner or later somebody else has him first, so you hear it coming
    const o = g.npcs.filter(q => q !== n && q.a && legs(q) && q.type !== 'boss' && q.down <= 0 && dist(q, e) < 24 && !q.x.kal)[0];
    if (o && Math.random() < 0.45) {
      if (place_(o)) set(n, 'start', { who: o, znovu: 0 });
    } else if (g.bother('mops', 70) && place_(e)) set(n, 'start', { who: e, znovu: 0 });
  },
  step(g, dt) {
    const n = pug(g);
    if (!n) return;
    look(g, n, dt);
    const x = n.x,
      h = x.h && find(g, x.h);
    for (const q of g.npcs) if (q.x.kal || q.x.kalh || q.mopsV) dress(g, q);
    if (h && !h.team && h.a && x.m === 'noha' && h.a.t !== h.mopsT) {
      h.mopsT = h.a.t;
      h.a.face.bulge = n.rv;
      h.a.face.jaw = n.rv * Math.abs(Math.sin(phase * 0.5));
      rattle(h.a, h.pos.y, n.rv);
    }
    // the one who has him: first he limps, then the engine drives him
    if (h && h.team && h.mine && (x.m === 'noha' || x.m === 'tlama') && !(h.down > 0)) {
      const r = x.m === 'noha' ? n.rv : n.rv * 0.7,
        s = Math.sin(h.yaw),
        c = Math.cos(h.yaw),
        w = Math.sin(g.time * 7.3) * (2 + 9 * r) * dt;
      if (r < 0.4 && x.m === 'noha') h.slow = 0.5;
      const push = h.in.m > 0.1 ? 46 * r * r * dt : 0;
      h.vx += c * w + s * push;
      h.vz += -s * w + c * push;
      if (h === g.me && every('mopsS', 0.12)) g.shake(0.03 + 0.05 * r, h);
    }
    // polite people: whoever meets a man in shorts turns to the trees
    if (g.simHost() && every('mopsP', 0.25))
      for (const e of g.ents)
        if (e.x.kal)
          for (const q of g.npcs)
            if (q.a && !q.quad && ['walker', 'tour', 'holub', 'work'].includes(q.type) && q.down <= 0 && dist(q, e) < 4.5) {
              if (q.type === 'walker') q.stop = Math.max(q.stop || 0, 0.6);
              q.cool = 9;
              q.yaw = Math.atan2(q.pos.x - e.pos.x, q.pos.z - e.pos.z);
              if (!q.pardon && every('mopsPar', 45)) {
                q.pardon = 1;
                q.say?.(T.pardon, { force: 1 });
              }
            }
  },
  act,
  bot,
  msg: {
    cmd(g, o) {
      const n = pug(g),
        e = find(g, o.e);
      if (g.simHost() && n && e) CMD[o.c](g, n, e, o);
    },
    vid(g, o) {
      SHOW[o.w](g, o);
    },
    noha(g, o) {
      const e = find(g, o.e);
      if (e) e.mopsKop = 0.5;
    },
  },
  on: {
    // anything that hits him makes him fly
    hurt(o, g) {
      const n = pug(g);
      if (!n || o.n !== n) return;
      o.done = 1;
      order(g, o.by && o.by.team ? o.by : g.team0.owner, 'kop', { d: Math.atan2(o.vx || 0, o.vz || 1) });
    },
    knock({ n, by }, g) {
      if (!g.simHost()) return;
      if (n.o.mops) {
        n.down = 0;
        if (by && by.team && S.m === 'klid') CMD.kop(g, n, by, { d: Math.atan2(by.vx, by.vz) });
        return;
      }
      // the new owner of your trousers falls over, and you know that belt
      if (n.x.kalh && by && by.team) {
        const own = n.x.maj,
          w = n.x.pen || 0;
        delete n.x.kalh;
        delete n.x.pen;
        delete n.x.maj;
        n.x.kal = 2;
        setTimeout(() => n.a && n.say?.(T.novy, { force: 1 }), 1400);
        returned(g, own, w);
      }
    },
  },
  S: (typeof window !== "undefined" && (window.MS = S), S), // tests
};
