// BIG THINGS: bathtubs, pianos and sofas as real objects, the way to the pub, the scale, the wall and the debt.
// Physics and holding: src/naklad/telesa.js · looks and prices: veci.js · habits: zvyky.js · the place in front of the pub: hospoda.js
import * as T from 'three';
import { ik2 } from '../rig.js';
import { clamp, wrap, V3 } from '../actors.js';
import { GOAL } from '../data.js';
import { fx, every } from '../audio.js';
import { Haul, hauls as H, defHaul, kindOf } from '../naklad/telesa.js';
import { KINDS } from '../naklad/veci.js';
import { SPECIAL, ring, line } from '../naklad/zvyky.js';
import { Pub, SCALE, MILAN_SAY, milanDefs } from '../naklad/hospoda.js';
import { snd } from '../naklad/zvuky.js';

const hyp = Math.hypot,
  r2 = v => Math.round(v * 100) / 100,
  cz = n => Math.round(n).toLocaleString('cs-CZ');
const PART = 20000, // the debt has four parts: three alphas and one for things brought to Milan
  CASH = 0.25, // the pub writes the whole price off the debt and gives a quarter in hand
  STALL = 0.5; // a stall pays half and writes nothing off
const SAY = {
  stall: ['Ještě to dejchá. Beru.', 'Vejde se to. Všechno se vejde.', 'Manželka mě zabije.', 'Tak ukaž. Jo, tohle má kliku.', 'Zejtra to tu stojí dvojnásobek.'],
};
// things somebody left in the park: [x, z, yaw, what lies there one after another]
const JUNK = [
  [366, 62, 0.4, ['pracka', 'kanoe', 'pracka', 'pneu']],
  [304, 71, 1.2, ['gauc', 'sud', 'vana', 'gauc']],
  [57, 62, 0.6, ['pneu', 'sud', 'kanoe', 'zvon']],
  [8, 55, 2.2, ['vana', 'gauc', 'klavir', 'vana']],
  [-58, 91, 1.4, ['sud', 'pracka', 'pneu', 'klavir']],
  [-104, 87, 1.6, ['kanoe', 'zvon', 'vana', 'sud']],
];
const DIG = { l: ['pracka', 'gauc', 'pneu', 'kanoe', 'vana'], s: ['sud', 'zvon', 'vana', 'kanoe'], v: ['klavir', 'zvon', 'vana', 'gauc'], k: ['zvon', 'klavir'], p: ['kanoe', 'vana'] };
let key = '';
try {
  key = localStorage.getItem('navoditkuK') || '';
  if (!key) localStorage.setItem('navoditkuK', (key = Math.random().toString(36).slice(2, 8)));
} catch {}
key ||= Math.random().toString(36).slice(2, 8);

const yq = new T.Quaternion(),
  UP = V3(0, 1, 0),
  t1 = V3(),
  t2 = V3();
const total = q => Object.values(q || {}).reduce((a, b) => a + b, 0);
const M = {
  id: 'naklad',
  order: 38,
  H,
  // ---------- set up ----------
  init(g) {
    g.naklad = M;
    g.hauls = [];
    g.defs.nk_dedek ||= { id: 'dedek', name: 'Děda Oldřich', sex: 'm', skin: 0xdc9f7c, iris: 0x6a8aa0, belly: 1.2, nose: 1.8, eye: [0.044, 0.036], hair: { t: 'side', c: 0xd9d9d6 }, beard: 'must', glasses: 'rect', top: { t: 'sweater', c: 0x7a8a5a }, bot: { t: 'pants', c: 0x6b5a48 }, shoes: 0xa86a4a, socks: 0xf0eeea };
    milanDefs(g);
    // API for the others, contract on BOARD.md
    g.spawnHaul = (kind, x, z, o = {}) => M.spawn(g, kind, x, z, o);
    g.defHaul = defHaul;
    g.val = x => M.val(x);
    g.mulUp = (x, k, why) => M.mulUp(g, x, k, why);
    g.haulMul = (o, mul) => M.setMul(g, o, mul);
    g.haulKick = (o, vx, vz) => H.kick(g, o, vx, vz);
    g.haulPull = (o, x, z, fx_, fz) => {
      if (H.auth(g, o)) {
        o.ext = [(o.ext ? o.ext[0] : 0) + fx_, (o.ext ? o.ext[1] : 0) + fz];
        o.rest = 0;
      }
    };
    g.haulTake = o => {
      const r = { kind: o.kind, kg: o.kg, v: o.v, mul: o.mul, why: o.why, ok: o.ok, xs: o.xs };
      M.remove(g, o);
      g.send({ k: 'naklad:pryc', id: o.id });
      return r;
    };
    g.haulPut = (r, x, z) => M.spawn(g, r.kind, x, z, r);
    g.debt = () => M.debt(g);
    g.debtAdd = (n, why) => {
      const d = g.md('naklad');
      (d.owe ||= {})[key] = (d.owe[key] || 0) + n;
      g.save();
    };
    g.ui.dluh = n => M.hud(g, n);
  },
  // wrapped after every other module has put in its own version, otherwise theirs would replace mine
  late(g) {
    M.inn = 1;
    // a harnessed dog pulls the thing, not his friend
    const ls = g.leashStep,
      dl = g.drawLeash,
      po = g.pose,
      tg = g.toggle,
      st = g.startTug,
      fo = g.found;
    g.leashStep = function (t, dt) {
      if (t.dog.x.hl || t.owner.x.rd || t.owner.x.hl) {
        t.tens = 0;
        return;
      }
      return ls.call(this, t, dt);
    };
    g.drawLeash = function (t, dt) {
      const on = t.on;
      if (t.dog.x.hl) t.on = false;
      dl.call(this, t, dt);
      t.on = on;
      H.rope(this, t, dt);
    };
    // who rides sits
    const SEAT = {};
    g.pose = function (e, dt) {
      const t = e.team,
        c = t.cart;
      if (e.x.rd && e.kind === 'owner' && !c) t.cart = SEAT;
      po.call(this, e, dt);
      t.cart = c;
      if (e.kind === 'owner' && e.x.hl && !(e.down > 0) && e.dist(this.cam.p) < 40) M.hands(e);
    };
    // the leash button must never drop a friend by accident
    g.toggle = function (t) {
      if (t.dog.x.hl || t.owner.x.hl) return;
      return tg.call(this, t);
    };
    // some holes hide something bigger
    g.startTug = function (e, o) {
      const k = o.spot && o.f && !o.haul && M.bigInside(this, o.spot);
      if (k) Object.assign(o, { haul: k, big: 1 });
      return st.call(this, e, o);
    };
    g.found = function (e, o) {
      if (o.haul) return M.dugOut(this, e, o);
      const d = this.md('naklad');
      d.n = (d.n || 0) + 1;
      return fo.call(this, e, o);
    };
  },
  // both hands on the thing: above the head, in front of the chest, or up in the air when riding
  hands(e) {
    const a = e.a,
      r = a.rig,
      ix = a.ix;
    if (a.mode !== 'stand') return;
    yq.setFromAxisAngle(UP, e.yaw);
    for (const [n, s] of [['L', 1], ['R', -1]]) {
      t1.set(...(e.x.hc ? [s * 0.1, 0.5, 0.06] : e.x.rd ? [s * 0.28, 0.42, 0.06] : [s * 0.04, -0.1, 0.44])).applyQuaternion(yq).add(r.wp[ix[n + 'UpperArm']]);
      t2.set(s * 0.8, e.x.hc || e.x.rd ? 0.2 : -0.6, -0.2).applyQuaternion(yq);
      ik2(r, ix[n + 'UpperArm'], ix[n + 'Forearm'], ix[n + 'Hand'], t1, t2);
    }
    a.commit();
  },
  hud(g, n) {
    return; // the debt is gone
    const m = g.ui.el && g.ui.el.mon;
    if (!m) return;
    let q = m.querySelector('i');
    if (!q) {
      q = document.createElement('i');
      q.style.cssText = 'display:block;font-style:normal;font-size:.62em;font-weight:700;opacity:.72;margin-top:2px;white-space:nowrap';
      m.appendChild(q);
    }
    q.remove(); // no debt any more, money is money
  },
  // ---------- prices ----------
  val(x) {
    if (Array.isArray(x)) return Math.round(x[1] * (x[3] || 1));
    const R = SPECIAL[x.kind];
    return Math.round((x.v * x.mul * (0.3 + 0.7 * x.ok) * (R && R.worth ? R.worth(x) : 1)) / 10) * 10;
  },
  mulUp(g, x, k, why) {
    if (!x) return;
    if (Array.isArray(x)) {
      const w = (x[4] ||= []);
      if (w.includes(why)) return;
      w.push(why);
      x[3] = Math.min(8, (x[3] || 1) * k);
      g.sendTeam(g.team0);
      return;
    }
    if (x.why.includes(why)) return;
    x.why.push(why);
    M.setMul(g, x, Math.min(8, x.mul * k));
  },
  setMul(g, o, mul, quiet) {
    o.mul = mul;
    if (o.obj) {
      g.pop(`× ${mul.toFixed(2).replace(/0$/, '').replace('.', ',')}`, V3(o.x, o.y + o.D.size[1] + 0.5, o.z), '#ffd23e');
      if (!quiet) g.send({ k: 'naklad:mul', id: o.id, m: r2(mul), w: o.why });
    }
  },
  debt(g) {
    const d = g.md('naklad');
    if (d) return 0; // there is no debt, he found it silly (26 Dec)
    return Math.max(0, GOAL + total(d.owe) - Math.min(PART, total(d.pay)) - Math.min(3, (g.team0.tags || []).length) * PART);
  },
  // how much of Milan's quarter is paid, 0..1. The chair at Šéf's table hangs by it
  quarter: g => clamp(total(g.md('naklad').pay) / PART),
  paid(g, n) {
    const d = g.md('naklad');
    (d.pay ||= {})[key] = (d.pay[key] || 0) + Math.round(n);
    return { [key]: d.pay[key] };
  },
  // ---------- coming and going ----------
  spawn(g, kind, x, z, o = {}) {
    const q = { ...o, id: 1 + Math.floor(Math.random() * 9e6), kind, x, z, au: H.mineId(g) };
    delete q.mesh;
    const h = M.make(g, q);
    g.send({ k: 'naklad:nov', o: M.pack(h) });
    if (kind === 'gauc') M.dedek(g, h);
    return h;
  },
  pack: o => ({ id: o.id, kind: o.kind, x: r2(o.x), z: r2(o.z), yaw: r2(o.yaw), vx: r2(o.vx), vz: r2(o.vz), kg: o.kg, v: o.v, mul: r2(o.mul), why: o.why, ok: r2(o.ok), au: o.au, sp: o.sp, xs: o.xs, gu: o.guests }),
  make(g, q) {
    const old = H.find(g, q.id);
    if (old) return old;
    const h = new Haul(g, q);
    if (q.gu) h.guests = q.gu;
    if (q.vy) h.vy = q.vy;
    if (q.up) h.up = q.up;
    g.hauls.push(h);
    return h;
  },
  remove(g, o) {
    const i = g.hauls.indexOf(o);
    if (i < 0) return;
    o.done = 1;
    for (const e of g.ents) if (e.mine && e.x.hl === o.id) H.drop(g, e);
    for (const q of o.guests) M.letOut(g, o, q);
    o.kill();
    g.hauls.splice(i, 1);
  },
  // the pensioner: asked for by whoever made the sofa, created by the phone that moves people
  dedek(g, o) {
    if (g.simHost()) {
      const n = g.spawn('dedek', 'nk_dedek', o.x, o.z, {});
      M.takeIn(g, o, n, 2);
      g.send({ k: 'naklad:nab', id: o.id, i: n.i, s: 2 });
    } else g.send({ k: 'naklad:ded', id: o.id });
  },
  takeIn(g, o, n, s) {
    if (o.guests.some(q => q.i === n.i)) return;
    o.guests.push({ i: n.i, s });
    n.down = 0;
    if (s < 2) {
      snd.rana(o.x, o.z, 0.5, 1);
      setTimeout(() => n.a && n.say([line('vana')], { force: 1 }), 900);
    }
  },
  letOut(g, o, q) {
    const n = g.npcBy(q.i);
    if (!n) return;
    n.ov = null;
    if (n.a) n.a.sit = 0;
    n.pos.x = o.wx(o.D.size[0] / 2 + 0.6, (q.s - 1) * 0.5);
    n.pos.z = o.wz(o.D.size[0] / 2 + 0.6, (q.s - 1) * 0.5);
    if (n.type === 'dedek') {
      n.say([line('gaucKonec')], { force: 1 });
      if (g.simHost()) setTimeout(() => g.npcs.includes(n) && g.despawn(n), 25000);
    }
  },
  guests(g, o, dt) {
    for (const q of [...o.guests]) {
      const n = g.npcBy(q.i);
      if (!n) continue;
      const D = o.D,
        s = q.s === 2 ? [-0.58, 0.12, 0.05] : (D.seats || [[0, 0, 0]])[q.s] || [0, 0, 0];
      n.pos.x = o.wx(s[0], s[2]);
      n.pos.z = o.wz(s[0], s[2]);
      n.yaw = o.yaw;
      n.v = 0;
      n.net = null;
      n.down = 0;
      if (g.simHost() && !n.ov) n.ov = () => true;
      if (n.a) {
        n.a.sit = 1;
        n.a.setMode('stand');
        n.a.yaw = n.yaw;
        n.a.v = 0;
        n.a.pos.set(n.pos.x, o.y + o.up + s[1], n.pos.z);
        n.a.update(0);
      }
      // a passenger gets off where it stands still
      if (q.s !== 2) {
        q.t = o.speed() < 0.2 && !o.hold.length ? (q.t || 0) + dt : 0;
        if (q.t > 4 && g.simHost()) {
          o.guests.splice(o.guests.indexOf(q), 1);
          M.letOut(g, o, q);
          g.send({ k: 'naklad:ven', id: o.id, i: q.i });
        }
      }
    }
  },
  // ---------- out of the ground ----------
  bigInside(g, s) {
    const d = g.md('naklad'),
      near = g.hauls.filter(o => hyp(o.x - s.x, o.z - s.z) < 45).length;
    if (near || g.hauls.length > 9 || (d.n || 0) < 1) return null;
    const a = (s.q * 7919) % 1,
      deep = clamp((430 - s.x) / 700);
    // the third find at the latest is a big one, later about every fourth
    if (a > 0.16 + deep * 0.2 && (d.n || 0) - (d.nb || 0) < 3) return null;
    const l = DIG[g.region(s.x, s.z)] || DIG.l,
      w = d.w || {},
      miss = l.filter(k => !w[k]);
    return (miss.length ? miss : l)[Math.floor(((s.q * 131) % 1) * (miss.length || l.length))];
  },
  dugOut(g, e, t) {
    const i = g.spots.indexOf(t.spot),
      d = g.md('naklad');
    if (i >= 0) g.spots.splice(i, 1);
    g.send({ k: 'dug', id: t.spot.id });
    setTimeout(() => g.newSpot(), 30000);
    d.nb = d.n = (d.n || 0) + 1;
    const p = e.fwd(1.1),
      o = M.spawn(g, t.haul, p.x, p.z, { yaw: e.yaw + 1.2, vx: Math.sin(e.yaw) * 1.6, vz: Math.cos(e.yaw) * 1.6 });
    o.vy = 6.2;
    o.up = 0.2;
    o.lvx = 9;
    o.by = e.team.id;
    g.parts.burst(V3(p.x, p.y + 0.3, p.z), 26, [0.36, 0.24, 0.13], { v: 3.4, up: 6, s: 0.09 });
    fx('start', { x: p.x, z: p.z });
    g.shake(0.4, e);
    if (!t.hv) g.trip_(e);
    const w = e.team.owner;
    if (!t.hv && w.mine && w.dist(e) < 6 && !(w.down > 0)) g.fall(w, 1.5, -Math.sin(e.yaw) * 3, -Math.cos(e.yaw) * 3);
    g.prog(e.team, 'nalez');
    g.emit('vykopano', { e, o });
    g.save();
  },
  // ---------- selling ----------
  shops(g, o) {
    if (o.done || o.up > 1.2 || !H.auth(g, o)) return;
    if ((g.isl || 'park') === 'park' && !o.car && !g.pubN.job) {
      if (hyp(o.x - SCALE.x, o.z - SCALE.z) < SCALE.r && o.speed() < 3.4) return M.deliver(g, o);
      // thrown at Milan is as good as weighed
      const q = o.by && g.npcs.find(n => n.type === 'milan');
      if (q && o.gap(q.pos.x, q.pos.z) < 0.45) {
        if (o.speed() > 2) g.knock(q, o.vx, o.vz, null);
        return M.deliver(g, o);
      }
    }
    if (o.hold.length || o.ride.length || o.rest < 0.5 || !o.by || o.car) return;
    const n = g.npcs.find(q => q.type === 'vendor' && hyp(q.pos.x - o.x, q.pos.z - o.z) < 3.4 + Math.max(o.D.size[0], o.D.size[2]) / 2);
    if (n) M.stall(g, o, n);
  },
  deliver(g, o) {
    const v = M.val(o),
      d = g.md('naklad'),
      left = Math.min(v, Math.max(0, PART - total(d.pay))), // what still goes off the debt, the rest is money
      cash = Math.round(v / 5) * 5,
      kg = o.kg + o.guests.length * 70;
    const pay = M.paid(g, v),
      w = (d.w ||= {});
    w[o.kind] = Math.max(w[o.kind] || 0, r2(o.ok));
    d.kg = Math.max(d.kg || 0, kg);
    (d.ks ||= {})[key] = (d.ks[key] || 0) + 1;
    const e = o.hold[0] || o.ride[0] || null,
      m = { id: o.id, v, kg, cash, line: MILAN_SAY.sold[total(d.ks) % MILAN_SAY.sold.length], pay, w: o.kind, ok: w[o.kind], t: g.team0.id };
    g.send({ k: 'naklad:dod', m });
    M.delivered(g, o, { ...m, mine: 1 });
    g.prog(g.team0, 'sell');
    g.emit('ulov', { t: g.team0, k: o.kind, kg, v, o, e });
    g.emit('prodej', { t: g.team0, x: o, v, n: null });
    g.save();
  },
  delivered(g, o, m) {
    for (const e of g.ents) if (e.mine && e.x.hl === o.id) H.drop(g, e);
    g.pubN.weigh(o, m);
    for (const q of o.guests) M.letOut(g, o, q);
    o.guests = [];
  },
  stall(g, o, n) {
    const v = Math.round((M.val(o) * STALL) / 5) * 5;
    g.send({ k: 'naklad:prod', id: o.id, i: n.i, v });
    M.sold(g, o, n, v);
    g.earn(g.team0, v, o.D.n);
    g.prog(g.team0, 'sell');
    g.emit('prodej', { t: g.team0, x: o, v, n });
    g.save();
  },
  // he pulls it in through a window half its size
  sold(g, o, n, v) {
    o.done = 1;
    for (const e of g.ents) if (e.mine && e.x.hl === o.id) H.drop(g, e);
    o.sell = { t: 0, n, x: o.x, z: o.z };
    fx('smyk', { x: o.x, z: o.z });
    g.pop(`${cz(v)} Kč`, V3(o.x, o.y + 1.8, o.z), '#ffd23e');
    n.say([SAY.stall[(M.sl = (M.sl ?? -1) + 1) % SAY.stall.length]], { force: 1 });
  },
  selling(g, o, dt) {
    const S = o.sell,
      k = clamp((S.t += dt) / 1.1),
      q = k * k;
    o.free = 1;
    o.obj.position.set(S.x + (S.n.pos.x - S.x) * q, o.y + Math.sin(k * 3.14) * 0.9 + q * 0.9, S.z + (S.n.pos.z - S.z) * q);
    const w = k < 0.6 ? 1 : 1 - (k - 0.6) * 2.3;
    o.obj.scale.set(w, k < 0.6 ? 1 : 1 + (k - 0.6) * 0.9, w);
    o.obj.rotation.set(0, o.yaw + k * 5, Math.sin(k * 26) * 0.12);
    if (k >= 1) {
      fx('boing', { x: S.n.pos.x, z: S.n.pos.z });
      M.remove(g, o);
    }
  },
  // ---------- every frame ----------
  enter(g) {
    M.place(g);
  },
  place(g) {
    if ((g.isl || 'park') !== 'park' || g.pubN) return;
    g.pubN = new Pub(g);
    M.hud(g, M.debt(g));
  },
  leave(g) {
    for (const o of [...g.hauls]) M.remove(g, o);
    g.pubN = null;
  },
  step(g, dt) {
    if (!M.inn) M.late(g);
    if (!g.pubN) M.place(g);
    for (const o of g.hauls) {
      o.hold.length = o.ride.length = 0;
      o.car = null;
    }
    for (const e of g.ents)
      if (e.x.hl) {
        const o = H.find(g, e.x.hl);
        if (!o) continue;
        o.hold.push(e);
        if (e.x.rd) o.ride.push(e);
        if (e.x.hc) o.car = e;
      }
    for (const e of g.ents) if (e.mine && e.x.hl) H.body(g, e, dt);
    const out = [];
    for (const o of [...g.hauls]) {
      if (o.sell) {
        M.selling(g, o, dt);
        continue;
      }
      if (o.done) {
        if (!o.free) o.place();
        continue;
      }
      if (H.auth(g, o)) {
        o.net = null;
        // nothing happens to a thing at rest that nobody touches
        const idle = o.rest > 1 && !o.hold.length && !o.kick && !o.ext && !(SPECIAL[o.kind] && SPECIAL[o.kind].force);
        if (!idle) {
          H.sim(g, o, dt);
          if (o.rest < 1.2) out.push(o);
        }
        M.shops(g, o);
      } else H.follow(g, o, dt);
      for (const e of o.ride) H.seat(g, e, o);
      if (o.guests.length) M.guests(g, o, dt);
      H.people(g, o, dt);
      H.noise(g, o, dt);
      o.place();
      o.obj.visible = hyp(o.x - g.cam.p.x, o.z - g.cam.p.z) < 105;
    }
    if (out.length && g.net && every('nks', 0.12)) g.send({ k: 'naklad:s', a: out.map(o => [o.id, r2(o.x), r2(o.z), r2(o.yaw), r2(o.vx), r2(o.vz), r2(o.up), Object.keys(o.xs).length ? o.xs : 0]) });
    if (g.pubN) g.pubN.step(dt);
    M.camera(g, dt);
  },
  camera(g) {
    const e = g.me,
      o = e && H.find(g, e.x.hl),
      c = g.cam;
    if (!o) {
      if (M.z0 !== undefined) {
        c.zoom = M.z0;
        M.z0 = undefined;
      }
      return;
    }
    if (M.z0 === undefined) M.z0 = c.zoom || 1;
    const k = (e.x.rd ? 1.6 : 1.3) + Math.max(0, Math.max(o.D.size[0], o.D.size[2]) - 1.6) * 0.12;
    c.zoom = (c.zoom || 1) + (M.z0 * k - (c.zoom || 1)) * 0.05;
    if (c.free <= 0) c.pitch += (0.3 - c.pitch) * 0.03;
  },
  host(g) {
    if ((g.isl || 'park') !== 'park' || !every('nkhost', 1)) return;
    if (g.net && !g.hostT) g.hostT = g.time;
    if (g.time < 0.5) return;
    if (g.pubN) g.pubN.milan();
    // junk in the park: when it is gone, something else lies there a while later
    M.junk ||= JUNK.map(() => ({ i: 0, t: 0 }));
    JUNK.forEach(([x, z, yaw, l], i) => {
      const J = M.junk[i];
      const o = g.hauls.find(q => q.sp === i);
      if (o && hyp(o.x - x, o.z - z) < 30) {
        J.t = g.time + 100;
        return;
      }
      if (g.time < J.t || g.hauls.length > 11 || g.ents.some(e => hyp(e.pos.x - x, e.pos.z - z) < (g.time < 8 ? 0 : 45))) return;
      M.spawn(g, l[J.i++ % l.length], x, z, { yaw, sp: i });
      J.t = g.time + 100;
    });
    // rolled away where nobody goes: after a while it stands by the path again
    for (const o of g.hauls) {
      if (o.done || o.rest < 1 || o.hold.length || !H.auth(g, o)) {
        o.alone = 0;
        continue;
      }
      const n = g.W.nodes[g.W.nearest(o.x, o.z)];
      if (hyp(n.x - o.x, n.z - o.z) < 28 || g.ents.some(e => e.dist(o) < 40)) o.alone = 0;
      else if ((o.alone = (o.alone || 0) + 1) > 25) {
        const p = V3(n.x + 2, 0, n.z + 1);
        g.W.collide(p, 1);
        Object.assign(o, { x: p.x, z: p.z, up: 0.4, rest: 0, alone: 0 });
      }
    }
    for (const o of g.hauls) if (o.kind === 'gauc' && !o.done && !o.guests.length) M.dedek(g, o);
  },
  // ---------- one button ----------
  act(g, e) {
    if (e.down > 0 || g.tug || g.duel || e.team.cart || e.team.sp || e.thr) return null;
    const o = H.find(g, e.x.hl);
    if (o) {
      const up = e.x.hc;
      return { i: '✋', n: up ? 'HODIT' : 'PUSTIT', pri: 8, dn: () => H.drop(g, e, 1), up() {} };
    }
    const q = H.near(g, e, e.kind === 'dog' ? 1.05 : 0.95);
    if (!q) return null;
    const lift = e.kind === 'owner' && q.D.carry;
    return {
      i: e.kind === 'dog' ? '🦷' : '✊',
      n: lift ? 'ZVEDNOUT' : e.kind === 'dog' ? 'ZAPŘÁHNOUT' : 'TLAČIT',
      pri: 5.5,
      dn: () => {
        if (H.find(g, q.id)) H.grab(g, e, q);
      },
      // a tap = he holds until the next tap, a long press = he holds as long as you do
      up: () => {
        if (e.x.hl === q.id && g.time - (e.hT || 0) > 0.4 && !e.x.rd) H.drop(g, e, 1);
      },
    };
  },
  // ---------- the robot half: takes the other end, never decides where ----------
  bot(g, e, dt) {
    const t = e.team,
      m = e === t.owner ? t.dog : t.owner,
      o = H.find(g, m.x.hl);
    if (!o || m.ctl === 'bot') {
      if (e.x.hl) H.drop(g, e);
      e.b.nk = 0;
      return false;
    }
    if (e.x.rd) {
      e.in.x = m.in.x;
      e.in.z = m.in.z;
      e.in.m = m.in.m;
      e.in.run = false;
      return true;
    }
    if (o.car) return false;
    e.b.nk = (e.b.nk || 0) + dt;
    let dx = m.in.x,
      dz = m.in.z,
      go = m.in.m > 0.1;
    if (m.ctl === 'net') {
      dx = m.x.hx || 0;
      dz = m.x.hz || 0;
      const l = hyp(dx, dz);
      go = l > 0.1;
      if (go) {
        dx /= l;
        dz /= l;
      }
    }
    if (go) e.b.nd = [dx, dz];
    const d = e.b.nd || (m === t.dog ? [Math.sin(m.yaw), Math.cos(m.yaw)] : [Math.sin(m.yaw), Math.cos(m.yaw)]);
    if (e.x.hl) {
      e.in.x = d[0];
      e.in.z = d[1];
      e.in.m = go ? 1 : 0;
      e.in.run = false;
      if (e.kind === 'dog' && e.dist(o) < 1.4 + o.D.size[2] / 2) e.in.m = 0.8;
      // he pushes on the wrong side now: walk around
      if (e.kind === 'owner' && go) {
        const q = ((e.pos.x - o.x) * d[0] + (e.pos.z - o.z) * d[1]) / Math.max(0.5, e.dist(o));
        e.b.wr = q > 0.35 ? (e.b.wr || 0) + dt : 0;
        if (e.b.wr > 1.6) {
          e.b.wr = 0;
          H.drop(g, e);
        }
      }
      return true;
    }
    if (e.b.nk < 0.5) {
      e.in.m = 0;
      return true;
    }
    // owner behind it, dog in front
    const s = e.kind === 'dog' ? 1 : -1,
      r = Math.max(o.D.size[0], o.D.size[2]) / 2 + 0.35,
      x = o.x + d[0] * s * r,
      z = o.z + d[1] * s * r;
    const dd = hyp(x - e.pos.x, z - e.pos.z);
    if ((dd < 1 || e.b.nk > 6) && o.gap(e.pos.x, e.pos.z) < 1.1) {
      H.grab(g, e, o);
      e.b.nk = 0;
      return true;
    }
    // not through it
    const a = Math.atan2(e.pos.x - o.x, e.pos.z - o.z),
      b = Math.atan2(d[0] * s, d[1] * s),
      w = wrap(b - a);
    if (Math.abs(w) > 0.9 && e.dist(o) < r + 1.2) {
      const q = a + Math.sign(w) * 0.8;
      g.steer(e, o.x + Math.sin(q) * (r + 0.7), o.z + Math.cos(q) * (r + 0.7), 1, dt, false, 0.1);
    } else g.steer(e, x, z, 1, dt, dd > 4, 0.3);
    return true;
  },
  // ---------- network ----------
  msg: {
    nov(g, m) {
      const o = M.make(g, m.o);
      if (o.kind === 'gauc' && !o.guests.length && g.simHost()) M.dedek(g, o);
    },
    ded(g, m) {
      const o = H.find(g, m.id);
      if (o && g.simHost() && !o.guests.length) M.dedek(g, o);
    },
    s(g, m) {
      for (const q of m.a) {
        const o = H.find(g, q[0]);
        if (!o || o.done || H.auth(g, o)) continue;
        o.net = { x: q[1], z: q[2], yaw: q[3], vx: q[4], vz: q[5], up: q[6], t: 0 };
        if (q[7]) o.xs = q[7];
      }
    },
    au(g, m, who, p) {
      const o = H.find(g, m.id);
      if (!o) return;
      o.au = p ? p.id : 0;
      o.net = { x: m.x, z: m.z, yaw: m.yaw, vx: m.vx, vz: m.vz, up: o.up, t: 0 };
      if (who) o.by = who.id;
    },
    hod(g, m) {
      const o = H.find(g, m.id);
      if (o && H.auth(g, o)) {
        o.vx = m.vx;
        o.vz = m.vz;
        o.vy = 1.6;
        o.rest = 0;
      }
    },
    kop(g, m) {
      const o = H.find(g, m.id);
      if (o && H.auth(g, o)) H.kick(g, o, m.vx, m.vz);
    },
    b(g, m) {
      const o = H.find(g, m.id);
      if (o && !o.done) H.bumped(g, o, m);
    },
    zv(g, m) {
      const o = H.find(g, m.id);
      if (o) ring(o, g, 0.4);
    },
    nab(g, m) {
      const o = H.find(g, m.id),
        n = g.npcBy(m.i);
      if (o && n) M.takeIn(g, o, n, m.s);
    },
    ven(g, m) {
      const o = H.find(g, m.id),
        q = o && o.guests.find(z => z.i === m.i);
      if (q) {
        o.guests.splice(o.guests.indexOf(q), 1);
        M.letOut(g, o, q);
      }
    },
    mul(g, m) {
      const o = H.find(g, m.id);
      if (!o) return;
      o.why = m.w || o.why;
      M.setMul(g, o, m.m, 1);
    },
    dod(g, { m }) {
      const o = H.find(g, m.id),
        d = g.md('naklad');
      for (const k in m.pay) (d.pay ||= {})[k] = Math.max(d.pay[k] || 0, m.pay[k]);
      (d.w ||= {})[m.w] = Math.max(d.w[m.w] || 0, m.ok);
      g.save();
      if (o && !o.done) M.delivered(g, o, m);
    },
    prod(g, m) {
      const o = H.find(g, m.id),
        n = g.npcBy(m.i);
      if (!o || o.done) return;
      if (n) M.sold(g, o, n, m.v);
      else M.remove(g, o);
    },
    pryc(g, m) {
      const o = H.find(g, m.id);
      if (o) M.remove(g, o);
    },
  },
  sync(g, send) {
    for (const o of g.hauls) if (!o.done) send({ k: 'naklad:nov', o: M.pack(o) });
  },
  on: {
    // small finds sold at the pub go off the debt as well
    sell(o, g) {
      const e = g.team0.owner;
      if (o.t !== g.team0 || hyp(e.pos.x - SCALE.x, e.pos.z - SCALE.z) > 26) return;
      const pay = M.paid(g, o.sum);
      g.send({ k: 'naklad:pl', pay });
      g.save();
    },
  },
};
M.msg.pl = (g, m) => {
  const d = g.md('naklad');
  for (const k in m.pay) (d.pay ||= {})[k] = Math.max(d.pay[k] || 0, m.pay[k]);
  g.save();
};
export { kindOf, KINDS };
export default M;
