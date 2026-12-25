// Everything you can do: sniffing, digging, shops, guns, needs, league, bosses, missions.
import * as T from 'three';
import { V3, clamp, lerp, damp, dampA, wrap, Quad } from './actors.js';
import { LEASHES } from './leash.js';
import { FINDS, FOOD, UPS, GUNS, LEAGUE, MISS, GOAL, TRIPS, L, RAR } from './data.js';
import { findMesh } from './finds.js';
import { item } from './bits.js';
import { BOSSES } from './roster.js';
import { Npc } from './npc.js';
import * as A from './audio.js';
import { rng, toGeo, lin } from './lp.js';
import { flatMat, U } from './gfx.js';
const hyp = Math.hypot,
  pick = a => a[Math.floor(Math.random() * a.length)],
  { fx, sample, every } = A;
export const play = {
  // ---------- talk, points, money ----------
  bubble(e, t, o = {}) {
    const p = e.pos;
    if (!e.a || hyp(p.x - this.cam.p.x, p.z - this.cam.p.z) > 26) return;
    this.ui.bubble(e, t, o);
    A.say(t, { x: p.x, z: p.z, pitch: o.pitch, force: o.force, vol: o.lang ? 0 : 0.9 });
  },
  pop(t, p, c) {
    if (hyp(p.x - this.cam.p.x, p.z - this.cam.p.z) < 40) this.ui.pop(t, p, c);
  },
  note(t, s) {
    if (t === this.team0) this.ui.toast(s);
  },
  earn(t, n, why, q) {
    if (!n) return;
    t.money = Math.max(0, t.money + n);
    if (n > 0) t.earned += n;
    if (t === this.team0) {
      this.ui.money(t.money, n, why);
      if (!q || n > 20) fx('mince', { vol: 0.5 });
      this.save();
    }
  },
  ev(t, o) {
    this.send({ k: 'ev', ...o });
  },
  // ---------- buried things ----------
  region(x, z) {
    const k = this.W.poi('kryt');
    if (hyp(x - k.x, z - k.z) < 42) return 'k';
    if (hyp(x + 130, z + 8) < 34 || hyp(x - 44, z - 38) < 20) return 'p';
    if (this.W.litter(x, z) > 0.38) return 's';
    if (this.W.height(x, z) > 91.5) return 'v';
    return 'l';
  },
  seed(s) {
    const r = rng(s);
    this.spots = [];
    this.sr = r;
    for (let i = 0; i < 70; i++) this.newSpot(i < 5 ? [395 - i * 13, 70 - (i % 3) * 9] : null);
  },
  newSpot(at) {
    const r = this.sr;
    for (let k = 0; k < 60; k++) {
      const x = at ? at[0] + r() * 6 : -270 + r() * 710,
        z = at ? at[1] + r() * 6 : -165 + r() * 290;
      if (this.W.dist(x, z) < 1.6 || this.W.surface(x, z) === 'asfalt' || this.W.near(x, z, 0.8, []).length) continue;
      this.spots.push({ x, z, q: r(), id: Math.floor(r() * 1e9) });
      return;
    }
  },
  rollFind(s, t) {
    const g = this.region(s.x, s.z),
      up = (t.ups.cumak || 0) * 0.05;
    let q = s.q;
    const R = t.m <= 1 ? 1 : q > 0.992 - up * 0.1 ? 4 : q > 0.955 - up * 0.4 ? 3 : q > 0.84 - up ? 2 : q > 0.52 - up ? 1 : 0;
    let l = FINDS.filter(f => f[3] === R && f[4].includes(g));
    if (!l.length) l = FINDS.filter(f => f[3] <= R && f[4].includes(g));
    return l[Math.floor(((s.q * 997) % 1) * l.length)] || FINDS[0];
  },
  nose(e) {
    let b = null,
      bd = 15 + (e.team.ups.cumak || 0) * 8;
    for (const s of this.spots) {
      const d = hyp(s.x - e.pos.x, s.z - e.pos.z);
      if (d < bd) {
        bd = d;
        b = s;
      }
    }
    return b && { s: b, d: bd, k: 1 - bd / (15 + (e.team.ups.cumak || 0) * 8) };
  },
  dig(e, dt) {
    const n = this.nose(e);
    if (!n || n.d > 1.5) return false;
    const s = n.s;
    if (e.team.bag.length >= this.bagCap(e.team)) {
      if (every('plno', 3)) {
        this.note(e.team, 'Batoh je plnej. Prodej to ve stánku');
        fx('spatne', { vol: 0.4 });
      }
      return false;
    }
    e.yaw = dampA(e.yaw, Math.atan2(s.x - e.pos.x, s.z - e.pos.z), 9, dt);
    if (e.a.actn !== 'dig') e.a.do('dig', 0.7);
    else e.a.actT = Math.min(e.a.actT, 0.35);
    s.p = (s.p || 0) + dt * (0.62 + (e.team.ups.drapy || 0) * 0.3);
    if (s.p > 0.4 && !s.al) {
      s.al = 1;
      this.poach(e);
    }
    if (every('dg' + e.team.id, 0.07)) {
      const p = e.fwd(0.6);
      this.parts.add(p.x, p.y + 0.1, p.z, -Math.sin(e.yaw) * 2.6 + Math.random() - 0.5, 2.4 + Math.random() * 1.4, -Math.cos(e.yaw) * 2.6 + Math.random() - 0.5, { c: [0.36, 0.24, 0.13], s: 0.05, g: 9, d: 0.9 });
    }
    if (every('dgs' + e.team.id, 0.2)) fx('krokT', { x: s.x, z: s.z, vol: 0.9 });
    if (s.p >= 1) {
      s.p = 0.5;
      this.startTug(e, { spot: s, f: this.rollFind(s, e.team) });
    }
    return true;
  },
  // ---------- pulling mini game: keep the marker in the zone ----------
  startTug(e, o) {
    if (this.tug) return;
    const t = e.team,
      D = LEASHES[t.lt],
      hard = o.f ? o.f[3] : o.hard;
    e.v = e.vx = e.vz = 0;
    e.run = 0;
    e.a.spin = 0;
    this.tug = { e, z: 0.3, v: 0, tg: 0.5, tv: 0, p: 0.28, t: 0, hard, w: clamp(0.15 + D.pull * 0.035 + e.fat * 0.055 + (t.owner.dist(e) < 7 ? 0.02 : 0) - hard * 0.013, 0.09, 0.3), ...o };
    if (t === this.team0) {
      this.ui.tug(this.tug);
      fx('kousnuti');
      this.pop('ZAKOUSNUTO!', e.a.headTop(V3()), '#ffd23e');
    }
  },
  tugStep(dt) {
    const g = this.tug;
    if (!g) return;
    const e = g.e,
      t = e.team;
    g.t += dt;
    const mineT = t === this.team0;
    const hold = mineT ? this.ui.in.act || this.ui.in.run : Math.random() < 0.5;
    g.v += (hold ? 2.5 : -2.2) * dt;
    g.v *= Math.exp(-1.5 * dt);
    g.z += g.v * dt;
    if (g.z < 0) {
      g.z = 0;
      g.v = Math.abs(g.v) * 0.3;
    }
    if (g.z > 1) {
      g.z = 1;
      g.v = -Math.abs(g.v) * 0.3;
    }
    g.nt = (g.nt || 0) - dt;
    if (g.nt < 0) {
      g.nt = 0.7 + Math.random() * (1.7 - g.hard * 0.16);
      g.to = 0.14 + Math.random() * 0.72;
    }
    g.tg = damp(g.tg, g.to ?? 0.5, 1.3 + g.hard * 0.55, dt);
    const ok = Math.abs(g.z - g.tg) < g.w;
    g.ok = ok;
    g.p += dt * (ok ? 0.31 - g.hard * 0.018 : g.t < 1.2 ? 0 : -0.13 - g.hard * 0.012);
    if (ok && every('tg', 0.16)) fx('bongo', { p: 0.8 + g.p, vol: 0.35 });
    if (every('tgp', 0.1)) {
      const p = e.fwd(0.6);
      this.parts.add(p.x, p.y + 0.08, p.z, (Math.random() - 0.5) * 2, 1.4 + Math.random(), (Math.random() - 0.5) * 2, { c: [0.36, 0.24, 0.13], s: 0.04, d: 0.6 });
    }
    e.a.do('eat', 0.5);
    e.a.actT = 0.25;
    e.yaw += Math.sin(this.time * 21) * 0.05;
    const b = g.foe;
    if (b && b.a) {
      b.a.do('eat', 0.5);
      b.a.actT = 0.25;
      const s = (g.p - 0.5) * 2.2,
        q = this.tugC;
      e.pos.x = q.x - q.sx * (1.15 + s * 0.8);
      e.pos.z = q.z - q.sz * (1.15 + s * 0.8);
      b.pos.x = q.x + q.sx * (1.15 - s * 0.8);
      b.pos.z = q.z + q.sz * (1.15 - s * 0.8);
      b.yaw = Math.atan2(-q.sx, -q.sz);
      e.yaw = Math.atan2(q.sx, q.sz) + Math.sin(this.time * 21) * 0.06;
    }
    if (g.p >= 1 || g.p <= 0) {
      this.tug = null;
      if (mineT) this.ui.tug(null);
      g.done ? g.done(g.p >= 1) : g.p >= 1 ? this.found(e, g) : (this.pop('UTRHLO SE TO', e.a.headTop(V3()), '#ff6a4d'), fx('spatne'), this.trip_(e), t.lt === 'papir' && this.setLeash(t, false));
    }
  },
  found(e, g) {
    const t = e.team,
      f = g.f,
      i = this.spots.indexOf(g.spot);
    if (i >= 0) this.spots.splice(i, 1);
    this.send({ k: 'dug', id: g.spot.id });
    setTimeout(() => this.newSpot(), 30000);
    const nw = !t.got[f[0]];
    t.got[f[0]] = (t.got[f[0]] || 0) + 1;
    const S = this.sizeUp(f, t),
      v = S.v;
    t.bag.push([f[0], v, S.gold ? 1 : 0]);
    this.emit('find', { e, f, v, gold: S.gold });
    const m = findMesh(f, S.gold);
    this.scene.add(m);
    const p = e.fwd(0.7);
    this.rev = this.rev || [];
    this.rev.push({ m, t: 0, x: p.x, y: p.y, z: p.z });
    this.parts.burst(p, 16, [0.36, 0.24, 0.13], { v: 2.4, up: 4, s: 0.06 });
    this.parts.burst(p, 10, lin(parseInt(RAR[f[3]][1].slice(1), 16)), { v: 2, up: 4.4, s: 0.04, glow: 1.6, d: 1.2 });
    fx('bod');
    if (f[3] > 1) {
      fx('ukol', { at: 0.2 });
      sample('tlesk', { vol: 0.4 });
      this.shake(0.25, e);
    }
    if (t === this.team0) this.ui.find(f, v, nw, S);
    this.trip_(e);
    this.prog(t, 'nalez');
    this.prog(t, 'find:' + f[0]);
    if (g.spot) this.prog(t, 'reg:' + this.region(g.spot.x, g.spot.z));
    if (f[3] >= 1) this.prog(t, 'rar1');
    if (f[3] >= 2) this.prog(t, 'rar2');
    if (f[3] >= 3) {
      t.q.rec._e = this.statOf('nalez');
      this.prog(t, 'rar3');
    }
    if (f[3] >= 4) this.prog(t, 'rar4');
    if (S.gold) {
      this.prog(t, 'gold');
      sample('zvony', { vol: 0.5, dur: 2 });
    }
    this.mis(e, 0.08);
    this.save();
    this.sendTeam(t);
  },
  // ---------- context: what the big button does ----------
  context(dt) {
    const m = this.me,
      t = m.team,
      u = this.ui;
    const both = this.role === 'both';
    if (0) {
      const d = t.dog,
        n = this.nose(d);
      u.nose(n && !this.tug ? { k: n.k, a: wrap(Math.atan2(n.s.x - d.pos.x, n.s.z - d.pos.z) - this.cam.yaw), near: n.d < 1.5 } : null);
      if (n && n.k > 0.15 && every('nos', lerp(0.55, 0.14, n.k)) && d.a.mesh.visible) {
        const p = d.a.mouth(V3()),
          k = 1 / Math.max(n.d, 0.5);
        this.parts.add(p.x, p.y, p.z, (n.s.x - p.x) * k * 2.4, 0.35, (n.s.z - p.z) * k * 2.4, { c: [0.35, 0.95, 0.25], glow: 0.8, s: 0.026, g: 0, d: 0.6 });
        if (n.k > 0.5) fx('krokT', { vol: 0.12 });
      }
    } else u.nose(null);
    if (!this.tug && u.in.act && this.actK && this.actK.hold) this.actK.f(dt);
    if (!every('ctx', 0.12)) return;
    this.actK = this.findAct(m) || (both ? this.findAct(t.dog) : null);
    const g = t.gun && GUNS.find(q => q.id === t.gun);
    u.act(this.actK, {
      leash: t.on ? 'Pustit' : t.owner.dist(t.dog) < 3 ? 'Připnout' : null,
      gun: g && (this.role !== 'dog' ? [g.n, t.ammo[g.id] || 0] : null),
      rocket: t.guns.raketa && this.role !== 'owner' ? t.ammo.raketa || 0 : null,
      call: t.dog.dist(t.owner) > 5,
    });
    u.stats(m, t, this);
  },
  findAct(e) {
    const t = e.team,
      W = this.W;
    if (this.duel) return this.duel.kind === 'eat' ? { i: '🥩', n: 'ŽER!', f: () => this.duelTap() } : null;
    if (this.tug) return { i: '💪', n: 'TÁHNI', hold: 1, f() {} };
    if (e.down > 0) return null;
    const nr = (type, r) => this.npcs.find(n => n.type === type && n.a && hyp(n.pos.x - e.pos.x, n.pos.z - e.pos.z) < r);
    const bs = this.npcs.find(n => n.type === 'boss' && !n.beat && hyp(n.pos.x - e.pos.x, n.pos.z - e.pos.z) < 3.6);
    if (bs) return { i: '👑', n: 'VYZVAT', f: () => this.challenge(bs) };
    const sh = this.shopAt(e);
    const bk = nr('bookie', 3.2);
    if (bk) return { i: '🌭', n: 'PSÍ LIGA', f: () => this.ui.league(this) };
    if (e.kind === 'owner') {
      const j = this.jeh.find(q => !q.gone && hyp(q.pos.x - e.pos.x, q.pos.z - e.pos.z) < 1.3);
      if (j) return { i: '🧤', n: 'SEBRAT', f: () => this.syringe(j, t) };
      const p = this.poops.find(q => e.dist(q) < 1.5);
      if (p) return { i: '🛍️', n: 'SEBRAT', f: () => this.bagPoop(p, t) };
      if (sh) return { i: '🛒', n: 'KRÁM', f: () => this.ui.shop(this, sh) };
      const fe = nr('fet', 3);
      if (fe && t.beer > 0.15)
        return {
          i: '🍺',
          n: 'DÁT PIVO',
          f: () => {
            fe.st = 'beer';
            fe.bt = 25;
            t.beer = Math.max(0, t.beer - 0.25);
            this.prog(t, 'fetbeer');
            fe.say(L.fetBeer, { force: 1 });
          },
        };
      if (this.latchedBy(e))
        return {
          i: '🦵',
          n: 'SETŘÁST',
          f: () => {
            e.shake = (e.shake || 0) + 1;
            fx('svist');
          },
        };
      if (this.fount(e)) return { i: '⛲', n: 'NAPÍT', f: () => this.drinkW(e) };
      const k = ['parek', 'rizek', 'psipivo', 'vodka'].find(q => t.inv[q] > 0);
      if (k && e.dist(t.dog) < 2.6 && t.dog.fat < 0.5) return { i: { parek: '🌭', rizek: '🥩', psipivo: '🥣', vodka: '🍸' }[k], n: 'NAKRMIT ' + t.inv[k], f: () => this.feedDog(t, k) };
      return { i: '🍺', n: 'NAPÍT SE', idle: 1, f: () => this.sip(e) };
    }
    const n = this.nose(e);
    if (n && n.d < 1.5) return { i: '🐾', n: 'KOPAT', hold: 1, f: dt => typeof dt === 'number' && this.dig(e, dt) };
    if (e.carry) {
      const pub = e.dist(W.poi('hospoda')) < 13;
      return { i: '🐇', n: pub ? 'PRODAT' : 'PUSTIT', f: () => this.dropHare(e, pub) };
    }
    const hr = nr('hare', 2.4);
    if (hr) return { i: '🐇', n: 'SKOK!', f: () => this.pounce(e, hr) };
    const f = this.foods.find(q => hyp(q.pos.x - e.pos.x, q.pos.z - e.pos.z) < 1.2);
    if (f) return { i: '🌭', n: 'SEŽRAT', f: () => this.eatFood(f, e) };
    const gr = nr('grill', 2.6);
    if (gr && gr.st === 'idle') return { i: '🥩', n: 'UKRÁST', f: () => this.steal(e, gr) };
    const ku = nr('kuryr', 2.2);
    if (ku && !ku.robbed) return { i: '🍕', n: 'UKRÁST', f: () => this.steal(e, ku) };
    if (t.on && t.lt === 'buty') {
      const o = t.owner;
      if (e.dist(o) < 5)
        return {
          i: '🌭',
          n: 'PŘEKOUSNOUT',
          f: () => {
            fx('kousnuti');
            this.eat(e, 0.1);
            this.setLeash(t, false);
            this.note(t, 'Pes sežral vodítko');
          },
        };
    }
    if (sh) return { i: '🥺', n: 'ŽEBRAT', f: () => this.beg(e, sh) };
    if (this.fount(e)) return { i: '⛲', n: 'CHLEMTAT', f: () => this.drinkW(e) };
    const tr = this.npcs.find(q => ['tour', 'walker', 'holub'].includes(q.type) && q.a && hyp(q.pos.x - e.pos.x, q.pos.z - e.pos.z) < 2.6);
    if (tr) return { i: '🎩', n: 'PŘEDVÉST SE', f: () => this.trick(e, tr) };
    const tw = e.pee > 0.14 && !e.peeing && W.near(e.pos.x, e.pos.z, 1.5, []).find(c => c.h > 0.4 && c.r > 0.05 && !(this.marks_ && this.marks_.get(c.x.toFixed(1) + ',' + c.z.toFixed(1)) === t.id));
    if (tw)
      return {
        i: '💦',
        n: 'POČŮRAT',
        f: () => {
          this.peeStart(e);
          e.peeA = 1.5;
        },
      };
    const O = t.owner;
    if (t.on && O.ctl === 'bot' && O.down <= 0 && !t.cart && !t.sp && e.dist(O) < 2.3 && (O.sp || 0) < 0.5 && Math.abs(e.v) < 0.5) return { i: '🌀', n: 'HOĎ MĚ', dn: () => this.spinDown(), up: () => this.spinUp() };
    return {
      i: '👃',
      n: 'ČMUCHAT',
      idle: 1,
      f: () => {
        e.a.do('sniff', 1.2);
        if (Math.random() < 0.3) this.bubble(e, pick(L.dogH), { pitch: 0.7 });
      },
    };
  },
  shopAt(e) {
    for (const n of this.npcs) if (n.type === 'vendor' && hyp(n.pos.x - e.pos.x, n.pos.z - e.pos.z) < 3.8) return n.o.shop;
    const h = this.W.poi('hospoda'),
      s = this.W.poi('stanek');
    if (e.dist(h) < 8 || e.dist(s) < 4) return 'hospoda';
    return null;
  },
  fount(e) {
    return this.W.info.fountains.some(f => hyp(f[0] - e.pos.x, -f[1] - e.pos.z) < 1.6);
  },
  act() {
    const k = this.actK;
    if (k && k.dn) {
      k.dn();
      this.actUp = k.up;
      return;
    }
    if (k && !k.hold) {
      k.f();
      this.ctxNow();
    }
  },
  wantPoo() {
    const t = this.team0,
      m = MISS[t.m];
    return !!(m && m.k === 'sacek') || (t.q && t.q.a.cop1 && !t.q.d.cop1);
  },
  ctxNow() {
    A.audio.cool.ctx = 0;
  },
  // ---------- owner actions ----------
  sip(e) {
    const t = e.team;
    if (t.beer < 0.06) {
      this.note(t, 'Prázdno. Hospoda volá.');
      fx('spatne', { vol: 0.4 });
      return;
    }
    if (e.a.act) return;
    e.a.play('drink', { from: 1.2, dur: 3.4 });
    t.beer = Math.max(0, t.beer - 0.12);
    e.drunk = Math.min(1, e.drunk + 0.06);
    [0, 0.35, 0.7].forEach(d => setTimeout(() => sample('lok', { vol: 0.5, x: e.pos.x, z: e.pos.z }), 700 + d * 1000));
    if (Math.random() < 0.45)
      setTimeout(() => {
        fx('krk', { x: e.pos.x, z: e.pos.z, vol: 0.8 });
        this.pop('KRK', e.a.headTop(V3()), '#ffe08a');
      }, 2600);
  },
  cink(t) {
    const o = t.owner;
    if (o.down > 0 || !every('cink' + t.id, 1.1)) return;
    const p = o.a.hand('L', V3());
    fx('cink', { x: p.x, z: p.z, vol: 1 });
    this.parts.burst(p, 7, [1, 0.82, 0.4], { v: 1.2, up: 2, s: 0.022, glow: 1.4 });
    o.a.clinkT = 0.5;
    this.emit('cink', { t });
    const R = 45 + (t.ups.tuplak || 0) * 14;
    this.decals.add(o.pos.x, o.pos.z, 0.5, [1, 0.78, 0.25], 0.8, 1.5, { grow: 24, ring: 1 });
    this.send({ k: 'ev', t: 'cink' });
    if (t.beer < 0.05) {
      this.note(t, 'Prázdnej půllitr nikoho nezajímá');
      return;
    }
    const d = t.dog;
    if (o.dist(d) < R) {
      d.call = 7;
      d.callT = this.time;
      if (d.ctl === 'me' && !t.on) this.ui.toast('🍺 Slyšíš pivo');
    }
    for (const n of this.npcs) {
      const q = hyp(n.pos.x - o.pos.x, n.pos.z - o.pos.z);
      if (n.type === 'dog' && q < R && !n.master) {
        n.call = 6;
        n.ce = o;
      }
      if (n.type === 'tour' && q < 16 && !n.lead) {
        n.lead = o;
        n.lt = 45;
        if (!n.o.k) {
          n.say(L.tour[3], { force: 1, lang: 'en' });
          this.earn(t, 40, 'Beer tour');
        }
      }
    }
    this.prog(t, 'cink');
    for (const q of this.teams)
      if (q !== t && q.owner.dist(o) < 4) {
        this.pop('NA ZDRAVÍ!', p, '#ffd23e');
        this.earn(t, 10);
      }
  },
  recall(t) {
    const o = t.owner,
      d = t.dog;
    if (t.on || !d.call || o.dist(d) > 2.3) return;
    const far = this.time - (t.freeT || 0) > 6;
    d.call = 0;
    this.setLeash(t, true);
    this.pop('HODNEJ KLUK!', d.a.headTop(V3()), '#7fe06b');
    d.a.do('beg', 1.4);
    d.drunk = Math.min(1, d.drunk + 0.05);
    t.beer = Math.max(0, t.beer - 0.05);
    sample('lok', { x: d.pos.x, z: d.pos.z });
    if (far) {
      this.earn(t, 25, 'Přivolání');
      this.prog(t, 'recall');
    }
  },
  toggle(t) {
    const o = t.owner,
      d = t.dog;
    if (t.on) {
      this.setLeash(t, false);
      this.bubble(o, pick(['Běž!', 'Volno!', 'Ale vrať se!']), { pitch: 1.2 });
    } else if (o.dist(d) < 3) {
      this.setLeash(t, true);
    } else this.note(t, 'Moc daleko. Cinkni pivem.');
  },
  feedDog(t, k) {
    const o = t.owner,
      d = t.dog;
    t.inv[k]--;
    o.a.play('wave', { dur: 1 });
    const p = o.fwd(1.1);
    this.addFood(k === 'psipivo' ? 'miska' : k === 'rizek' ? 'steak' : k === 'vodka' ? 'vodka' : 'parek', p.x, p.z, 1);
    fx('svist', { vol: 0.4 });
    this.save();
  },
  addFood(k, x, z, nt, id) {
    const m = item(k, this.scene);
    m.position.set(x, this.W.height(x, z) + 0.01, z);
    m.rotation.y = Math.random() * 6;
    m.scale.setScalar(k === 'miska' ? 1.2 : 1.5);
    const f = { k, pos: m.position, m, id: id || Math.random().toString(36).slice(2, 8), t: this.time };
    this.foods.push(f);
    if (this.foods.length > 40) this.foods.shift().m.removeFromParent();
    if (nt) this.send({ k: 'food', f: k, x, z, id: f.id });
    return f;
  },
  foodNear(p, r) {
    let b = null,
      bd = r;
    for (const f of this.foods) {
      if (f.k === 'vodka') continue;
      const d = hyp(f.pos.x - p.x, f.pos.z - p.z);
      if (d < bd) {
        bd = d;
        b = f;
      }
    }
    return b;
  },
  eatFood(f, e, q) {
    const i = this.foods.indexOf(f);
    if (i < 0) return;
    this.foods.splice(i, 1);
    f.m.removeFromParent();
    if (!q) this.send({ k: 'gone', id: f.id });
    sample('mlask', { x: f.pos.x, z: f.pos.z });
    sample('mlask', { x: f.pos.x, z: f.pos.z, at: 0.3 });
    this.parts.burst(f.pos, 5, [0.7, 0.4, 0.2], { s: 0.025 });
    if (e.kind !== 'dog' || !e.team) return;
    this.emit('eat', { e, k: f.k });
    e.a.do('eat', 1.1);
    if (f.k === 'vodka') {
      e.drunk = Math.min(1, e.drunk + 0.42);
      this.bubble(e, 'Cha! Ještě jednu.', { pitch: 0.7 });
      fx('krk', { at: 0.8, x: e.pos.x, z: e.pos.z });
    } else if (f.k === 'miska') {
      e.drunk = Math.min(1, e.drunk + 0.2);
      e.pee = Math.min(1, e.pee + 0.4);
      [0, 0.2, 0.4].forEach(d => sample('lok', { at: d, x: e.pos.x, z: e.pos.z }));
    } else this.eat(e, f.k === 'steak' ? 0.22 : 0.13);
  },
  eat(e, k) {
    const b = e.fat;
    e.fat = Math.min(1.7, e.fat + k);
    e.poo = Math.min(1, e.poo + 0.28);
    this.pop('+' + Math.round(k * 60) + ' kg', e.a.headTop(V3()), '#ffb0c0');
    fx('boing', { vol: 0.5, x: e.pos.x, z: e.pos.z });
    if (b < 0.9 && e.fat >= 0.9) {
      this.prog(e.team, 'fat');
      this.note(e.team, 'Táhne jak traktor, běhá jak gauč');
      sample('chro', { x: e.pos.x, z: e.pos.z, vol: 0.6 });
    }
  },
  drinkW(e) {
    this.emit('water', { e });
    e.drunk = Math.max(0, e.drunk - 0.35);
    if (e.trip) e.trip.t = Math.min(e.trip.t, 0.2);
    e.kind === 'dog' ? e.a.do('eat', 1.2) : e.a.play('drink', { from: 1, dur: 1.6 });
    [0, 0.25, 0.5].forEach(d => sample('lok', { at: d }));
    this.pop('VODA. FUJ.', e.a.headTop(V3()), '#8fd4ff');
  },
  bagPoop(p, t) {
    this.poops.splice(this.poops.indexOf(p), 1);
    p.m.removeFromParent();
    this.send({ k: 'gone', id: p.id });
    t.ammo.hovno = (t.ammo.hovno || 0) + 1;
    fx('bobek', { vol: 0.6 });
    this.earn(t, 20, 'Zelená hlídka');
    this.prog(t, 'sacek');
    if (this.wanted && this.wanted.p === p) this.wanted = null;
  },
  syringe(j, t) {
    j.gone = 1;
    j.m.visible = false;
    fx('klik');
    this.earn(t, 50, 'Čistej park');
    this.prog(t, 'jehla');
    setTimeout(() => {
      j.gone = 0;
      j.m.visible = true;
    }, 90000);
  },
  // ---------- dog actions ----------
  bark(e) {
    if (!every('hf' + e.team.id, 0.28)) return;
    this.packHit(e);
    this.emit('bark', { e });
    e.a.do('bark', 0.55);
    this.barkAt(e);
    this.send({ k: 'ev', t: 'haf' });
    e.a.face.talk = 0;
    for (const n of this.npcs) {
      const d = hyp(n.pos.x - e.pos.x, n.pos.z - e.pos.z);
      if (n.type === 'fet' && d < 7) {
        n.hafu = (n.hafu || 0) + 1; // not n.sc, that is the scooter
        if (n.hafu >= 3) {
          n.hafu = 0;
          this.prog(e.team, 'fetrun');
          n.st = 'flee';
          n.ft = 7;
          n.fx = e.pos.x;
          n.fz = e.pos.z;
          n.say(L.fetRun, { force: 1 });
          this.earn(e.team, 15, 'Hlídač');
        }
      }
      if (n.type === 'joga' && d < 13 && !n.pack && n.down <= 0 && this.npcs.some(q => q.type === 'joga' && hyp(q.pos.x - e.pos.x, q.pos.z - e.pos.z) < 6)) {
        setTimeout(() => {
          n.fall(1.6);
          setTimeout(() => {
            n.pack = e;
            n.packT = 60;
            this.prog(e.team, 'joga');
            n.say(['Haf?', 'Haf haf!', 'Konečně jsem to pochopila. Haf.'], { force: 1 });
          }, 2000);
        }, d * 130);
      }
      if (n.type === 'dog' && d < 9 && !n.master && !n.latch && Math.random() < 0.4) {
        n.pack = e;
        n.packT = 35;
      }
    }
  },
  barkAt(e) {
    const a = e.a,
      hm = a && !a.human,
      br = hm ? a.H.B.bark : 0.66;
    sample(hm && br > 1.15 ? 'stek' : 'haf', { x: e.pos.x, z: e.pos.z, rate: (hm ? br : 0.72) * (0.94 + Math.random() * 0.12), vol: 0.85 });
    if (e.team && !hm && Math.random() < 0.25) A.say('Haf!', { pitch: 0.5, rate: 1.3 });
    this.parts.burst(a ? a.mouth(V3()) : e.pos, 3, [1, 1, 1], { v: 1.4, up: 0.8, s: 0.02 });
    this.bubbleQ(e, hm ? pick(['HAF!', 'VRR!', 'HAF HAF!']) : pick(['HAF!', 'HAF HAF!', 'VRRR!']));
  },
  bubbleQ(e, t) {
    if (e.a && hyp(e.pos.x - this.cam.p.x, e.pos.z - this.cam.p.z) < 22) this.ui.bubble(e, t, { q: 1 });
  },
  peeStart(e) {
    if (e.down > 0 || e.run || e.pee < 0.04) return;
    e.peeing = 1;
    e.a.peeS = this.peeSide(e);
    e.a.do('pee', 9);
  },
  peeStep(e, dt) {
    if (!e.peeing) return;
    if (e.pee <= 0 || e.v > 0.8 || e.down > 0 || (e.peeA && e.peeT > e.peeA)) return this.peeEnd(e);
    e.pee = Math.max(0, e.pee - dt * 0.16);
    e.peeT = (e.peeT || 0) + dt;
    const s = e.a.peeS,
      r = e.a.rear(V3()),
      x = Math.cos(e.yaw) * s,
      z = -Math.sin(e.yaw) * s;
    if (e.a.actT > 0.2) {
      A.stream(e.team === this.team0 ? 0.9 : 0);
      for (let i = 0; i < 2; i++)
        this.parts.add(r.x + x * 0.16 + Math.sin(e.yaw) * 0.12, r.y + 0.02, r.z + z * 0.16 + Math.cos(e.yaw) * 0.12, x * 1.9 + (Math.random() - 0.5) * 0.3, 0.9, z * 1.9 + (Math.random() - 0.5) * 0.3, {
          c: [1, 0.86, 0.18],
          s: 0.017,
          g: 8,
          d: 0.8,
          glow: 0.3,
        });
      if (every('pl' + e.team.id, 0.35)) this.decals.add(r.x + x * 0.85, r.z + z * 0.85, 0.16 + Math.random() * 0.16, [0.72, 0.6, 0.1], 0.42, 60);
      this.censor(e);
    }
    if (e.peeT > 0.9 && !e.mk) {
      e.mk = 1;
      this.mark(e, r.x + x * 0.8, r.z + z * 0.8);
    }
  },
  peeEnd(e) {
    if (!e.peeing) return;
    e.peeing = 0;
    e.peeA = 0;
    e.peeT = 0;
    e.mk = 0;
    e.a.actn = null;
    A.stream(0);
    this.censorOff(e);
  },
  peeSide(e) {
    let b = Math.random() < 0.5 ? 1 : -1,
      bd = 2.6;
    const l = [...this.W.near(e.pos.x, e.pos.z, 2.4, []).filter(c => c.h > 0.4), ...this.npcs.filter(n => n.a && !n.quad && hyp(n.pos.x - e.pos.x, n.pos.z - e.pos.z) < 2.4).map(n => n.pos)];
    for (const c of l) {
      const dx = c.x - e.pos.x,
        dz = c.z - e.pos.z,
        d = hyp(dx, dz) - (c.r || 0.2);
      if (d < bd) {
        bd = d;
        b = dx * Math.cos(e.yaw) - dz * Math.sin(e.yaw) > 0 ? 1 : -1;
      }
    }
    return b;
  },
  censor(e) {
    if (e.def.breed) return;
    e.cz ||= (() => {
      const m = new T.InstancedMesh(
        new T.BoxGeometry(0.055, 0.055, 0.02),
        new T.ShaderMaterial({
          glslVersion: T.GLSL3,
          vertexShader: 'flat out float c; void main(){ c=float(gl_InstanceID); gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.); }',
          fragmentShader: 'precision highp float; flat in float c; uniform float t; out vec4 o; void main(){ float r=fract(sin(c*12.9+floor(t*7.))*437.5); o=vec4(mix(vec3(.62,.42,.30),vec3(.95,.72,.55),r),.6); }',
          uniforms: { t: U.uTime },
        }),
        20,
      );
      m.frustumCulled = false;
      this.scene.add(m);
      return m;
    })();
    const r = e.a.rear(V3()),
      g = this.gfx.cam,
      q = g.quaternion,
      M = new T.Matrix4(),
      X = V3(1, 0, 0).applyQuaternion(q),
      Yv = V3(0, 1, 0).applyQuaternion(q),
      F = V3(0, 0, 1).applyQuaternion(q);
    e.cz.visible = true;
    r.addScaledVector(F, 0.3);
    for (let i = 0; i < 20; i++) {
      M.compose(
        V3()
          .copy(r)
          .addScaledVector(X, ((i % 5) - 2) * 0.056)
          .addScaledVector(Yv, (Math.floor(i / 5) - 1.8) * 0.056),
        q,
        V3(1, 1, 1),
      );
      e.cz.setMatrixAt(i, M);
    }
    e.cz.instanceMatrix.needsUpdate = true;
  },
  censorOff(e) {
    if (e.cz) e.cz.visible = false;
  },
  mark(e, x, z) {
    this.emit('pee', { e, x, z });
    const t = e.team,
      st = this.npcs.find(n => n.type === 'statue' && Math.min(hyp(n.pos.x - x, n.pos.z - z), hyp(n.pos.x - e.pos.x, n.pos.z - e.pos.z)) < 1.8);
    if (st && st.st === 'idle') {
      st.st = 'run';
      this.prog(t, 'socha');
      st.say(L.statue, { force: 1 });
      this.earn(t, 60, 'Umělecká kritika');
      sample('smichF', { vol: 0.3 });
      return;
    }
    for (const n of this.npcs)
      if (n.a && !n.quad && hyp(n.pos.x - x, n.pos.z - z) < 0.9) {
        n.say(['On na mě…!', 'Teplý. Proč je to teplý?'], { force: 1 });
        this.earn(t, 15, 'Přesnej zásah');
        return;
      }
    const o = this.W.near(x, z, 1.1, []).find(c => c.h > 0.4);
    if (!o) return;
    this.marks_ ||= new Map();
    const k = o.x.toFixed(1) + ',' + o.z.toFixed(1);
    if (this.marks_.get(k) === t.id) return;
    this.marks_.set(k, t.id);
    t.marks++;
    this.pop('MOJE!', V3(o.x, this.W.height(o.x, o.z) + 1.4, o.z), '#ffe14a');
    this.earn(t, 5, null, 1);
    this.prog(t, 'mark');
    this.send({ k: 'ev', t: 'mark', m: k });
    for (const b of this.npcs)
      if (b.type === 'boss' && !b.beat && hyp(b.home.x - x, b.home.z - z) < 40 && !this.duel) {
        b.mad = 9;
        b.tg = e;
        b.say(['To byl můj strom!', 'Tady čůrám já!'], { force: 1 });
        break;
      }
  },
  poop(e) {
    if (e.down > 0 || e.run || e.poo < 0.12 || e.a.actn === 'poop') return;
    e.a.do('poop', 2.3);
    fx('prd', { x: e.pos.x, z: e.pos.z, at: 0.4 });
    setTimeout(() => {
      if (e.down > 0) return;
      const r = e.a.rear(V3());
      const pp = this.addPoop(r.x - Math.sin(e.yaw) * 0.1, r.z - Math.cos(e.yaw) * 0.1, 0.8 + e.fat * 0.7, 1, e.team.id);
      this.emit('poop', { e, p: pp });
      e.poo = Math.max(0, e.poo - 0.6);
      e.fat = Math.max(0, e.fat - 0.1);
      fx('bobek', { x: r.x, z: r.z });
      this.pop(pick(['UF.', 'O KILO LEHČÍ', 'MISTROVSKÝ DÍLO']), e.a.headTop(V3()), '#d9a06a');
      this.prog(e.team, 'poop');
    }, 1500);
    this.censor(e);
    setTimeout(() => this.censorOff(e), 2200);
  },
  addPoop(x, z, s, nt, tid, id) {
    const m = item('hovno', this.scene);
    m.position.set(x, this.W.height(x, z), z);
    m.scale.setScalar(s * 1.25);
    m.rotation.y = Math.random() * 6;
    const p = { pos: m.position, m, id: id || Math.random().toString(36).slice(2, 8), t: this.time, tid };
    this.poops.push(p);
    if (this.poops.length > 24) this.poops.shift().m.removeFromParent();
    if (nt) this.send({ k: 'poop', x, z, s, id: p.id, tid });
    return p;
  },
  pounce(e, h) {
    e.vy = 3.4;
    e.v = Math.max(e.v, 6);
    const a = Math.atan2(h.pos.x - e.pos.x, h.pos.z - e.pos.z);
    e.yaw = a;
    e.vx = Math.sin(a) * 7;
    e.vz = Math.cos(a) * 7;
    fx('svist');
    setTimeout(() => {
      if (hyp(h.pos.x - e.pos.x, h.pos.z - e.pos.z) < 1.35) this.catchHare(e, h);
      else {
        this.trip_(e);
        this.pop('VEDLE!', e.a.headTop(V3()), '#ff6a4d');
      }
    }, 260);
  },
  catchHare(e, h) {
    fx('kvik', { x: h.pos.x, z: h.pos.z });
    e.carry = h;
    h.carried = e;
    this.pop('MÁM HO!', e.a.headTop(V3()), '#7fe06b');
    fx('bod');
    this.parts.burst(h.pos, 12, [0.8, 0.7, 0.55], { s: 0.04 });
    this.note(e.team, 'Zanes ho do hospody');
    this.send({ k: 'x', t: 'hare', i: h.i });
  },
  dropHare(e, pub) {
    const h = e.carry;
    e.carry = null;
    h.carried = null;
    if (pub) {
      this.earn(e.team, h.gold ? 1000 : 150, h.gold ? 'Zlatej zajíc!' : 'Zajíc na smetaně');
      this.prog(e.team, 'zajic');
      if (h.gold) this.prog(e.team, 'zlatyzajic');
      h.pos.copy(h.home);
    } else h.fl = 3;
  },
  haresHunt: null,
  hareBite(h, e) {
    this.pop('KOUS!', e.a.headTop(V3()), '#ff6a4d');
    fx('kousnuti');
    this.fall(e, 0.8, Math.sin(h.yaw) * 4, Math.cos(h.yaw) * 4);
  },
  steal(e, n) {
    n.thief = e;
    this.mis(e, 0.25);
    this.prog(e.team, 'krade');
    this.prog(e.team, n.type === 'grill' ? 'steak' : 'pizza');
    if (n.type === 'grill') {
      n.st = 'chase';
      n.ct = 13;
      n.say(L.grill[1], { force: 1 });
      this.eat(e, 0.24);
      sample('mlask');
      this.earn(e.team, 30, 'Loupež steaku');
    } else {
      n.robbed = 1;
      n.st = 'foot';
      n.ft = 14;
      n.say(L.pizza[2], { force: 1 });
      this.eat(e, 0.3);
      sample('mlask');
      this.earn(e.team, 45, 'Pizza zdarma');
    }
    e.a.do('eat', 0.7);
  },
  tongs(n, e) {
    fx('klik');
    fx('cink', { vol: 0.4 });
    this.fall(e, 1.1, Math.sin(n.yaw) * 5, Math.cos(n.yaw) * 5);
    this.pop('ŠTÍP!', e.a.headTop(V3()), '#ff6a4d');
    n.st = 'back';
  },
  beg(e, sh) {
    if (e.a.actn === 'beg') return;
    e.a.do('beg', 1.8);
    this.bubble(e, pick(['Prosím smutně.', 'Já od rána nejed.', 'Haf. Párek. Haf.']), { pitch: 0.7 });
    const k = 'zeb' + e.team.id;
    if (every(k, 20))
      setTimeout(() => {
        const n = this.npcs.find(q => q.type === 'vendor' && q.o.shop === sh);
        const p = e.fwd(1);
        this.addFood('parek', p.x, p.z, 1);
        fx('svist');
        n && n.say(['Na, ty chudáku.', 'Ale jen jeden.', 'To máš z té hubené.'], { force: 1 });
      }, 1300);
  },
  trick(e, n) {
    if (e.a.actn === 'beg' || e.a.tumble > 0) return;
    const c = Math.random();
    if (c < 0.4) e.a.do('beg', 1.6);
    else if (c < 0.7) {
      e.a.tumD = 0.9;
      e.a.tumble = 0.9;
      e.a.tumN = 1;
    } else e.a.do('howl', 1.3);
    const k = 'tr' + n.i;
    setTimeout(() => {
      if (every(k, 25)) {
        const m = 10 + Math.floor(Math.random() * 25);
        this.earn(e.team, m, 'Pouliční umění');
        n.a && n.a.play && n.a.play('clap');
        sample('tlesk', { vol: 0.4, x: n.pos.x, z: n.pos.z });
        n.say(n.type === 'tour' ? L.tour[4] : ['Jé, ten je šikovnej!', 'Podívej, on umí sednout!'], { force: 1, lang: n.type === 'tour' ? 'en' : null });
      } else this.pop('UŽ TO VIDĚLI', e.a.headTop(V3()), '#c9c2b2');
    }, 1300);
  },
  sniffed(n, e) {
    if (e.team === this.team0) {
      this.pop(pick(['ČMUCH', 'NOVEJ KÁMOŠ', 'ZNÁ TĚ']), n.a ? n.a.headTop(V3()) : n.pos, '#a6e3ff');
    }
  },
  // ---------- trouble ----------
  prick(n, e) {
    if (e.trip || !every('pr' + n.i, 6)) return;
    const tr = pick(TRIPS);
    e.trip = { id: tr.id, t: tr.d };
    this.prog(e.team, 'trip');
    fx('jehla');
    n.st = 'flee';
    n.ft = 8;
    n.fx = e.pos.x;
    n.fz = e.pos.z;
    for (const q of this.npcs) if (q.type === 'fet') q.calm = 150;
    this.fall(e, 1);
    sample('smichF', { x: n.pos.x, z: n.pos.z, vol: 0.6 });
    if (tr.id === 'zajici') this.haresHunt = e;
    if (e.team === this.team0) this.ui.trip(tr.n);
  },
  latchedBy(e) {
    return this.npcs.find(n => n.latch === e);
  },
  legNear(n, r) {
    const l = this.npcs.filter(q => q !== n && q.a && (q.type === 'joga' ? !q.pack : ['walker', 'cop', 'holub', 'grill', 'tour', 'runner'].includes(q.type)) && q.down <= 0 && hyp(q.pos.x - n.pos.x, q.pos.z - n.pos.z) < r);
    const o = this.ents.find(e => e.kind === 'owner' && hyp(e.pos.x - n.pos.x, e.pos.z - n.pos.z) < r * 0.6);
    return o && Math.random() < 0.5 ? o : l.find(q => q.type === 'joga') || pick(l) || null;
  },
  want(e, k, p) {
    if (this.wanted) return;
    const c = this.npcs.find(n => n.type === 'cop');
    if (!c) return;
    if (hyp(c.pos.x - e.pos.x, c.pos.z - e.pos.z) > 45) {
      const s = this.hideSpot(c, e);
      if (s) {
        c.pos.x = s.x;
        c.pos.z = s.z;
        c.st = 'hide';
      }
    }
    this.wanted = { e, p };
    this.note(e.team, 'Ten keř se pohnul');
  },
  hideSpot(n, e) {
    const m = e || this.me;
    for (let i = 0; i < 24; i++) {
      const a = Math.random() * 6.28,
        d = 13 + Math.random() * 10,
        x = m.pos.x + Math.sin(a) * d,
        z = m.pos.z + Math.cos(a) * d;
      if (this.W.dist(x, z) > 1.5 && !this.W.near(x, z, 1, []).length) return { x, z };
    }
    return null;
  },
  fine(n, e) {
    const t = e.team;
    this.prog(t, 'pokuta');
    if (t.money >= 40) {
      const f = Math.min(t.money, 100);
      this.earn(t, -f, 'Pokuta');
      n.say(L.cop[2], { force: 1 });
      fx('spatne');
    } else {
      n.say(['Tak domluva. Ale přísná.'], { force: 1 });
    }
    this.wanted = null;
    if (n.a) n.a.play('angry');
  },
  crash(n) {
    fx('bowling', { x: n.pos.x, z: n.pos.z });
    sample('strep', { x: n.pos.x, z: n.pos.z, vol: 0.4 });
    this.parts.burst(n.pos, 14, [0.9, 0.5, 0.2], { v: 3, up: 4, s: 0.06 });
    const p = n.pos;
    this.addFood('steak', p.x + 1, p.z + 0.5);
  },
  scooterHit(n, e) {
    this.prog(e.team, 'skutr');
    this.fall(e, 1.5, Math.sin(n.yaw) * 6, Math.cos(n.yaw) * 6);
  },
  pigeonsUp(e) {
    this.prog(e.team, 'holub');
    this.note(e.team, 'Holubi si tě pamatujou');
    const h = this.npcs.find(n => n.type === 'holub');
    h && h.say(L.holub[1], { force: 1 });
  },
  bomb(x, y, z) {
    this.parts.add(x, y, z, 0, -2, 0, {
      c: [0.95, 0.95, 0.92],
      s: 0.035,
      g: 9,
      d: 2.2,
      land: q => {
        if (q.hit) return;
        q.hit = 1;
        this.decals.add(q.p.x, q.p.z, 0.14, [0.93, 0.93, 0.9], 0.85, 40);
        fx('plesk', { x: q.p.x, z: q.p.z, vol: 0.5 });
        for (const e of this.ents)
          if (e.mine && hyp(e.pos.x - q.p.x, e.pos.z - q.p.z) < 0.7) {
            this.pop('PLESK', e.a.headTop(V3()), '#ffffff');
            e.slow = 0.5;
            this.shake(0.15, e);
          }
      },
    });
  },
  // ---------- guns ----------
  gunPose(e) {
    const t = e.team,
      G = t.gun;
    if (e.gk !== G) {
      e.gm && e.gm.removeFromParent();
      e.gk = G;
      e.gm = new T.Mesh(gunGeo(G), flatMat({ ns: '20.' }));
      e.gm.layers.enable(2);
      e.gm.frustumCulled = false;
      this.scene.add(e.gm);
    }
    const a = e.a,
      p = a.pos,
      s = Math.sin(e.yaw),
      c = Math.cos(e.yaw);
    e.gm.visible = a.mode === 'stand';
    e.rc = Math.max(0, (e.rc || 0) - 0.02);
    e.gm.position.set(p.x + c * 0.2 + s * (0.18 - e.rc), p.y + 1.02 + (e.air || 0), p.z - s * 0.2 + c * (0.18 - e.rc));
    e.gm.rotation.set(-(e.aim || 0), e.yaw, 0, 'YXZ');
    a.beer = true;
    a.clink = -0.1;
  },
  shoot(e, held) {
    const t = e.team,
      G = GUNS.find(g => g.id === t.gun);
    if (!G || e.down > 0 || e.a.mode !== 'stand') return;
    const am = t.ammo[G.id] || 0;
    if (am <= 0) {
      if (every('emp', 0.7)) {
        fx('klik');
        this.note(t, G.id === 'hovno' ? 'Nejdřív musí pes' : 'Došla munice. Zajdi do krámu.');
      }
      return;
    }
    if (!every('gun' + t.id, G.cd)) return;
    t.ammo[G.id] = am - (G.id === 'wapka' ? 0.5 : 1);
    let yaw = this.cam.yaw,
      best = null,
      bd = 30;
    for (const n of [...this.npcs, ...this.ents]) {
      if (n === e || n === t.dog || !n.a) continue;
      const dx = n.pos.x - e.pos.x,
        dz = n.pos.z - e.pos.z,
        d = hyp(dx, dz);
      if (d < 1 || d > (G.id === 'wapka' ? 9 : 30)) continue;
      const w = Math.abs(wrap(Math.atan2(dx, dz) - yaw));
      if (w < 0.38 && d + w * 25 < bd) {
        bd = d + w * 25;
        best = n;
      }
    }
    if (best) yaw = Math.atan2(best.pos.x - e.pos.x, best.pos.z - e.pos.z);
    e.yaw = yaw;
    e.rc = G.id === 'burt' ? 0.22 : 0.06;
    const s = Math.sin(yaw),
      c = Math.cos(yaw),
      d = best ? hyp(best.pos.x - e.pos.x, best.pos.z - e.pos.z) : 12;
    const y0 = e.pos.y + 1.05,
      y1 = best ? best.pos.y + (best.quad || best.kind === 'dog' ? 0.4 : 0.95) : e.pos.y + 1,
      tm = d / G.sp,
      gr = G.id === 'wapka' ? 7 : 9;
    const vy = (y1 - y0) / tm + (gr * tm) / 2,
      sp = G.id === 'knedlik' ? 0.05 : G.id === 'wapka' ? 0.06 : 0.01;
    const o = {
      id: G.id,
      x: e.pos.x + c * 0.2 + s * 0.8,
      y: y0 + 0.03,
      z: e.pos.z - s * 0.2 + c * 0.8,
      vx: (s + (Math.random() - 0.5) * sp) * G.sp,
      vy: vy + (Math.random() - 0.5) * sp * 20,
      vz: (c + (Math.random() - 0.5) * sp) * G.sp,
      g: gr,
      by: e,
    };
    this.shot(o);
    this.send({ k: 'shot', o: { ...o, by: 0 } });
  },
  shot(o) {
    fx(o.id === 'burt' ? 'prask' : o.id === 'knedlik' ? 'skyt' : o.id === 'hovno' ? 'bobek' : 'svist', { x: o.x, z: o.z, vol: o.id === 'wapka' ? 0.15 : 0.6 });
    if (o.id === 'burt') {
      fx('start', { x: o.x, z: o.z, vol: 0.6 });
      this.shake(0.2, o.by || null);
    }
    const m = o.id === 'wapka' ? null : o.id === 'knedlik' ? new T.Mesh(kned(), (flatMat.k ||= flatMat({ ns: '20.' }))) : item(o.id === 'burt' ? 'parek' : 'hovno', this.scene);
    if (m) {
      m.scale.setScalar(o.id === 'burt' ? 3 : 1.5);
      m.frustumCulled = false;
      if (o.id === 'knedlik') this.scene.add(m);
    }
    this.shots.push({ ...o, m, t: 0 });
  },
  shotStep(dt) {
    for (let i = this.shots.length - 1; i >= 0; i--) {
      const q = this.shots[i];
      q.t += dt;
      q.vy -= q.g * dt;
      q.x += q.vx * dt;
      q.y += q.vy * dt;
      q.z += q.vz * dt;
      let end = q.t > 3;
      const gy = this.W.height(q.x, q.z);
      if (q.m) {
        q.m.position.set(q.x, q.y, q.z);
        q.m.rotation.set(q.t * 9, Math.atan2(q.vx, q.vz) + 1.57, 0);
      } else this.parts.add(q.x, q.y, q.z, q.vx * 0.3, q.vy * 0.3, q.vz * 0.3, { c: [0.98, 0.78, 0.3], s: 0.035, g: 6, d: 0.3 });
      if (q.by !== 0)
        for (const n of [...this.npcs, ...this.ents]) {
          if (n === q.by || !n.a) continue;
          const r = n.quad || n.kind === 'dog' ? 0.5 : 0.42;
          if (hyp(n.pos.x - q.x, n.pos.z - q.z) < r + (n.fat || 0) * 0.2 && q.y > n.pos.y - 0.1 && q.y < n.pos.y + (n.quad || n.kind === 'dog' ? 1.1 : 1.8)) {
            this.hitBy(n, q);
            end = true;
            break;
          }
        }
      if (q.y < gy) end = true;
      if (end) {
        if (q.id === 'burt') {
          this.parts.burst(q, 12, [0.75, 0.3, 0.15], { v: 3, up: 4, s: 0.05 });
          this.addFood('parek', q.x, q.z, q.by ? 1 : 0);
          for (const n of this.npcs)
            if (n.type === 'dog' && !n.master && hyp(n.pos.x - q.x, n.pos.z - q.z) < 60) {
              n.pack = null;
              n.call = 0;
            }
          fx('plesk', { x: q.x, z: q.z });
        }
        if (q.id === 'hovno') {
          this.decals.add(q.x, q.z, 0.45, [0.22, 0.13, 0.06], 0.85, 50);
          this.parts.burst(q, 14, [0.3, 0.18, 0.08], { v: 2.6, up: 3, s: 0.05 });
          fx('plesk', { x: q.x, z: q.z });
        }
        if (q.m) q.m.removeFromParent();
        this.shots.splice(i, 1);
      }
    }
    if (this.rev)
      for (let i = this.rev.length - 1; i >= 0; i--) {
        const r = this.rev[i];
        r.t += dt;
        const k = Math.min(1, r.t * 2.2);
        r.m.position.set(r.x, r.y + 0.2 + 1.25 * (1 - (1 - k) ** 3) + Math.sin(r.t * 4) * 0.03, r.z);
        r.m.rotation.y = r.t * 3.4;
        r.m.scale.setScalar(1.7 * Math.min(1, r.t * 4) * Math.min(1, (2.6 - r.t) * 4));
        if (r.t > 2.6) {
          r.m.removeFromParent();
          this.rev.splice(i, 1);
        }
      }
  },
  hitBy(n, q) {
    const by = q.by && q.by.team ? q.by : null,
      k = 1 / hyp(q.vx, q.vz);
    if (n.team) {
      if (n.mine) {
        if (q.id === 'knedlik') {
          n.fat = Math.min(1.7, (n.fat || 0) + 0.07);
          this.pop('GLO', n.a.headTop(V3()), '#fff3d0');
        } else if (q.id === 'wapka') {
          n.vx += q.vx * 0.12;
          n.vz += q.vz * 0.12;
          n.drunk = Math.min(1, n.drunk + 0.01);
        } else this.fall(n, 1.4, q.vx * k * 6, q.vz * k * 6);
      }
      return;
    }
    if (by) this.prog(by.team, 'hit:' + q.id);
    if (q.id === 'knedlik') {
      const wb = n.ballT;
      n.feed(0.075);
      if (by && wb === undefined && n.ballT !== undefined) this.prog(by.team, 'ball');
      fx('mlask');
      sample('mlask', { x: n.pos.x, z: n.pos.z, vol: 0.4 });
      this.parts.burst(q, 2, [0.95, 0.92, 0.82], { s: 0.025 });
      if (by && every('kn', 0.8)) this.earn(by.team, 5, null, 1);
    } else if (q.id === 'wapka') {
      n.vx = q.vx * 0.25;
      n.vz = q.vz * 0.25;
      n.pos.x += q.vx * 0.012;
      n.pos.z += q.vz * 0.012;
      n.drunk = Math.min(1, (n.drunk || 0) + 0.03);
      if (n.type === 'fet') {
        n.st = 'flee';
        n.ft = 5;
        n.fx = n.pos.x - q.vx;
        n.fz = n.pos.z - q.vz;
        if (every('wf' + n.i, 3)) n.say(L.fetRun, { force: 1 });
      }
    } else {
      if (n.type === 'hare') {
        n.fall(5);
        n.fl = 0;
      } else this.knock(n, q.vx * k * 5, q.vz * k * 5, by);
      if (q.id === 'hovno') {
        n.say(['To je HOVNO!', 'Kdo to… ono to smrdí!'], { force: 1 });
        if (by) {
          this.earn(by.team, 35, 'Přímej zásah');
          this.want(by.team.owner, 1);
        }
      }
    }
    this.send({ k: 'x', t: 'hit', i: n.i, w: q.id, vx: q.vx, vz: q.vz });
  },
  rocket(e) {
    const t = e.team;
    if (!t.guns.raketa) return;
    if (!(t.ammo.raketa > 0)) {
      this.note(t, 'Raketa je prázdná');
      return;
    }
    if (e.rocket > 0 || e.down > 0) return;
    t.ammo.raketa--;
    this.prog(t, 'rocket');
    e.rocket = 2.6;
    e.run = 0;
    if (!e.rk) {
      e.rk = new T.Mesh(gunGeo('raketa'), flatMat({ ns: '20.' }));
      e.rk.frustumCulled = false;
      e.rk.layers.enable(2);
      this.scene.add(e.rk);
    }
    fx('start');
    fx('jehla', { vol: 0.3 });
    this.pop('3, 2, HAF!', e.a.headTop(V3()), '#ffb347');
    this.shake(0.5, e);
  },
  // ---------- shop ----------
  buy(k, id) {
    const t = this.team0,
      o = t.owner,
      d = t.dog;
    const pay = p => {
      if (t.money < p) {
        this.ui.toast('Na to nemáš');
        fx('spatne', { vol: 0.5 });
        return false;
      }
      this.earn(t, -p);
      return true;
    };
    if (k === 'food') {
      const f = FOOD.find(q => q.id === id);
      if (!pay(this.foodP(f))) return;
      if (id === 'pivo') {
        t.beer = 1;
        sample('nalit', { vol: 0.6 });
        this.prog(t, 'beer');
      } else if (id === 'kafe') {
        o.drunk = d.drunk = 0;
        sample('lok');
      } else t.inv[id] = (t.inv[id] || 0) + 1;
    }
    if (k === 'leash') {
      const l = LEASHES[id];
      t.own ||= { klasika: 1 };
      if (!t.own[id]) {
        if (this.lock('leash', id)) return this.ui.toast('Až od levelu ' + this.lock('leash', id));
        if (!pay(l.price)) return;
        t.own[id] = 1;
        this.prog(t, 'leash');
      }
      t.lt = id;
      const was = t.on;
      t.leash.set(id);
      t.leash.on = was;
      t.leash.init = false;
      fx(id === 'bluetooth' ? 'bt' : id === 'kotva' ? 'retez' : 'klik');
    }
    if (k === 'up') {
      const u = UPS.find(q => q.id === id),
        n = t.ups[id] || 0;
      const ul = [1, 6, 12][n] || 1;
      if (this.lvl < ul) return this.ui.toast('Až od levelu ' + ul);
      if (n >= u.p.length || !pay(u.p[n])) return;
      t.ups[id] = n + 1;
      fx('bod');
    }
    if (k === 'gun') {
      const g = GUNS.find(q => q.id === id);
      if (!t.guns[id]) {
        if (this.lock('gun', id)) return this.ui.toast('Až od levelu ' + this.lock('gun', id));
        if (!pay(g.p)) return;
        this.prog(t, 'gun');
        t.guns[id] = 1;
        t.ammo[id] = (t.ammo[id] || 0) + g.a;
        if (g.w === 'o') t.gun = id;
        fx('ukol');
      } else if (g.ap && pay(g.ap)) {
        t.ammo[id] = (t.ammo[id] || 0) + g.a;
        fx('klik');
      }
    }
    if (k === 'eq') {
      t.gun = t.gun === id ? null : id;
      if (!t.gun) {
        t.owner.a.clink = 0;
      }
      fx('klik');
    }
    if (k === 'sell') {
      const s0 = this.bagSum(t),
        ct = this.cut(),
        s = Math.round(s0 * (1 - ct));
      if (s0) {
        this.earn(t, s, t.bag.length + '× nález');
        if (ct) this.note(t, `30 % si nechal ${this.cutName()}`);
        this.prog(t, 'sell');
        this.emit('sell', { t, sum: s, n: t.bag.length });
        t.bag = [];
        fx('ukol');
      }
    }
    if (k === 'biz') this.buyBiz(id);
    this.save();
    this.sendTeam(t);
  },
  win() {
    const t = this.team0;
    this.ui.win(t);
    fx('ukol');
    sample('tlesk', { vol: 0.8 });
    sample('smichM');
    for (let i = 0; i < 60; i++)
      setTimeout(
        () =>
          this.parts.burst(V3(t.owner.pos.x + (Math.random() - 0.5) * 6, t.owner.pos.y + 2.5, t.owner.pos.z + (Math.random() - 0.5) * 6), 5, [Math.random(), Math.random(), Math.random()], { v: 2, up: 3, s: 0.05, glow: 0.5, g: 3, d: 2 }),
        i * 70,
      );
  },
  // ---------- league and alphas ----------
  league(i, bet) {
    const t = this.team0,
      l = LEAGUE[i],
      bk = this.npcs.find(n => n.type === 'bookie');
    if (this.tug || this.duel || t.money < bet) {
      this.ui.toast('Sázka nesedí');
      return;
    }
    this.earn(t, -bet);
    const d = t.dog,
      n = new Npc(this, 'dog', { breed: l[0] }, bk.pos.x + 4, bk.pos.z - 2, {});
    n.make();
    this.tugC = { x: bk.pos.x - 3, z: bk.pos.z + 2.5, sx: 1, sz: 0 };
    if (!t.on) this.setLeash(t, true);
    this.setSpot(t, this.tugC.x - 2.6, this.tugC.z);
    bk.say(L.book, { force: 1 });
    const rope = item('parek', this.scene);
    rope.scale.setScalar(4.2);
    rope.position.set(this.tugC.x, this.W.height(this.tugC.x, this.tugC.z) + 0.22, this.tugC.z);
    const rn = {
      update: () => {
        if (this.tug && this.tug.foe === n) {
          rope.position.x = (d.pos.x + n.pos.x) / 2;
          rope.position.z = (d.pos.z + n.pos.z) / 2;
          n.pos.y = this.W.height(n.pos.x, n.pos.z);
          n.render(0.016, true);
        }
      },
    };
    this.extra = rn;
    this.startTug(d, {
      foe: n,
      hard: 1 + i * 0.55,
      done: ok => {
        rope.removeFromParent();
        this.extra = null;
        if (ok) {
          const w = bet * 2 + l[2];
          this.earn(t, w, 'Výhra v lize');
          t.lg = Math.max(t.lg || 0, i + 1);
          if (bet >= 250) this.prog(t, 'liga250');
          fx('ukol');
          sample('tlesk', { vol: 0.7 });
          this.prog(t, 'liga');
          this.pop('VÍTĚZ!', d.a.headTop(V3()), '#ffd23e');
          n.fall(1.2, 3, 0);
        } else {
          fx('spatne');
          this.pop('PROHRA', d.a.headTop(V3()), '#ff6a4d');
          this.trip_(d);
        }
        setTimeout(() => n.kill(), 1400);
        this.save();
      },
    });
  },
  setSpot(t, x, z) {
    t.dog.pos.set(x, this.W.height(x, z), z);
    t.owner.pos.set(x - 1.6, this.W.height(x - 1.6, z), z + 0.4);
    for (const e of [t.dog, t.owner]) {
      e.vx = e.vz = e.v = 0;
      e.run = 0;
    }
    t.leash.init = false;
    t.leash.wraps.length = 0;
  },
  addBosses() {
    for (const b of BOSSES) {
      const n = new Npc(this, 'boss', b, b.at[0], b.at[1], { quad: 1, yaw: 2 });
      n.fat = b.fat || 0;
      n.b = b;
      n.r = 0.4;
      this.npcs.push(n);
    }
  },
  bossStep(n, dt) {
    const b = n.b;
    n.fat = b.fat || n.fat;
    if (n.beat) {
      const t = this.team0;
      n.pack = t.dog;
      n.v = damp(n.v, 0, 6, dt);
      n.yaw = dampA(n.yaw, Math.atan2(this.me.pos.x - n.pos.x, this.me.pos.z - n.pos.z), 2, dt);
      if (n.cool < 0 && hyp(this.me.pos.x - n.pos.x, this.me.pos.z - n.pos.z) < 12) {
        n.cool = 14;
        n.say(['Šampión. Klobouk dolů.', 'Čůrej, kde chceš.']);
      }
      return;
    }
    if (this.duel && this.duel.n === n) return;
    if (n.mad > 0) {
      n.mad -= dt;
      const e = n.tg;
      if (n.go(e.pos.x, e.pos.z, n.rob ? 7.4 : 6.4, dt, 0.9)) {
        n.mad = 0;
        if (n.rob) {
          n.rob = 0;
          this.robbed(e);
        }
        this.fall(e, 1.5, Math.sin(n.yaw) * 7, Math.cos(n.yaw) * 7);
        this.pop('MŮJ REVÍR!', n.a ? n.a.headTop(V3()) : n.pos, '#ff6a4d');
      }
      return;
    }
    if (hyp(n.pos.x - n.home.x, n.pos.z - n.home.z) > 1.4) {
      n.go(n.home.x, n.home.z, 2.4, dt);
      return;
    }
    n.v = damp(n.v, 0, 8, dt);
    const m = this.me;
    if (hyp(m.pos.x - n.pos.x, m.pos.z - n.pos.z) < 11) {
      n.yaw = dampA(n.yaw, Math.atan2(m.pos.x - n.pos.x, m.pos.z - n.pos.z), 3, dt);
      if (n.cool < 0) {
        n.cool = 13;
        n.say(b.line);
      }
    }
    if (n.a && !n.a.actn && Math.random() < dt * 0.15) n.a.do(pick(['sit', 'shake', 'howl']), 2);
  },
  challenge(n) {
    const t = this.team0,
      b = n.b,
      d = t.dog;
    if (this.duel) return;
    if (!t.on && b.fight !== 'race') this.setLeash(t, true, 1);
    const D = (this.duel = { n, kind: b.fight, t: 0, a: 0, b: 0, cd: 3 });
    n.mad = 0;
    if (b.fight === 'race') {
      const s = this.W.poi('start');
      this.setLeash(t, false, 1);
      this.setSpot(t, s.x - 2, s.z);
      n.pos.set(s.x - 2, 0, s.z + 1.7);
      n.yaw = d.yaw = -1.57;
      const h = this.W.poi('hospoda');
      D.path = this.W.route(this.W.nearest(s.x, s.z), this.W.nearest(h.x, h.z));
      D.i = 0;
      D.goal = h;
      this.snap = 1;
      t.owner.b.skip = 1;
      this.raceSet(D);
    } else {
      this.setSpot(t, n.home.x + 3.2, n.home.z);
      n.pos.set(n.home.x, 0, n.home.z);
      D.c = { x: n.home.x, z: n.home.z };
      if (b.fight === 'sumo') {
        this.setLeash(t, false, 1);
        D.ring = this.decals.add(D.c.x, D.c.z, 5.2, [1, 0.8, 0.2], 0.9, 300, { ring: 1 });
      }
    }
    this.ui.duel(D, b);
    fx('ukol');
    this.me === t.owner && this.role === 'owner' && this.ui.toast('Povzbuzuj cinkáním');
  },
  duelTap() {
    const D = this.duel;
    if (!D || D.cd > 0) return;
    const now = this.time,
      g = now - (D.lt || 0);
    D.lt = now;
    if (g < 0.1) return;
    D.a += 0.03;
    const d = this.team0.dog;
    d.a.do('eat', 0.4);
    sample('mlask', { vol: 0.5, rate: 0.9 + Math.random() * 0.3 });
    this.parts.burst(d.a.mouth(V3()), 3, [0.55, 0.2, 0.12], { s: 0.025 });
    d.fat = Math.min(1.6, d.fat + 0.012);
  },
  duelStep(dt) {
    const D = this.duel;
    if (!D) return;
    const t = this.team0,
      d = t.dog,
      n = D.n;
    if (D.cd > 0) {
      const c = Math.ceil(D.cd);
      D.cd -= dt;
      if (Math.ceil(D.cd) !== c || (c === 3 && !D.s)) {
        D.s = 1;
        this.ui.count(Math.ceil(D.cd) || 'HAF!');
        fx('bongo', { p: D.cd > 0 ? 1 : 2 });
      }
      d.v = d.vx = d.vz = 0;
      d.run = 0;
      n.v = 0;
      return;
    }
    D.t += dt;
    const end = ok => {
      this.duel = null;
      this.ui.duel(null);
      if (D.ring) D.ring.t = 0.01;
      if (D.bon) for (const q of D.bon) q.m.removeFromParent();
      if (D.min) for (const q of D.min) q.m.removeFromParent();
      t.owner.b.skip = 0;
      if (ok) {
        n.beat = 1;
        this.emit('alfa', { id: n.b.id });
        t.tags = [...new Set([...(t.tags || []), n.b.id])];
        this.earn(t, 500, 'Alfa poražen');
        this.ui.tag(n.b, t.tags.length);
        fx('ukol');
        sample('tlesk', { vol: 0.8 });
        n.say(['No dobře. Ber.', 'Tohle nikomu neříkej.'], { force: 1 });
      } else {
        fx('spatne');
        this.ui.toast(n.b.name + ' vyhrál. Zkus to znova.');
        n.say(['Haha! Domů!', 'Trénuj, štěně.'], { force: 1 });
      }
      if (D.kind === 'race' && ok) n.pos.copy(n.home);
      this.save();
      this.sendTeam(t);
    };
    if (D.kind === 'eat') {
      D.b += dt * (0.128 + Math.sin(D.t * 1.7) * 0.03);
      if (t.dog.ctl !== 'me' && this.role === 'owner' ? false : t.dog.ctl === 'bot') D.a += dt * 0.12;
      if (n.a) {
        n.a.do('eat', 0.5);
        n.a.actT = 0.25;
      }
      n.yaw = Math.atan2(d.pos.x - n.pos.x, d.pos.z - n.pos.z);
      this.ui.duelBar(D.a, D.b);
      if (every('zr', 0.5)) sample('mlask', { x: n.pos.x, z: n.pos.z, vol: 0.5, rate: 0.7 });
      if (D.a >= 1 || D.b >= 1) end(D.a >= D.b);
    }
    if (D.kind === 'sumo') {
      const c = D.c,
        R = 5.2,
        dx = d.pos.x - n.pos.x,
        dz = d.pos.z - n.pos.z,
        q = hyp(dx, dz);
      n.chg = (n.chg ?? 1.6) - dt;
      if (n.down > 0) {
      } else if (n.chg > 0) {
        n.yaw = dampA(n.yaw, Math.atan2(dx, dz), 5, dt);
        n.v = damp(n.v, 0, 5, dt);
        if (n.a) n.a.spin = n.chg < 0.8 ? 1 : 0;
      } else {
        if (n.a) n.a.spin = 0;
        if (n.chg > -0.9) n.v = damp(n.v, 7.4, 9, dt);
        else {
          n.chg = 1.3 + Math.random() * 0.9;
        }
      }
      const nd = hyp(n.pos.x - c.x, n.pos.z - c.z);
      if (q < 0.95 && every('bum', 0.35)) {
        const vd = hyp(d.vx, d.vz),
          vn = n.v,
          ux = dx / q,
          uz = dz / q;
        fx('bum');
        fx('boing', { vol: 0.6 });
        this.shake(0.3, d);
        this.parts.dust((d.pos.x + n.pos.x) / 2, (d.pos.z + n.pos.z) / 2, 10, [0.8, 0.75, 0.6], 1.6);
        const kd = clamp((vn * 0.9) / (1 + d.fat * 0.6), 1, 9);
        d.vx = ux * kd;
        d.vz = uz * kd;
        d.v = 0;
        d.run = 0;
        if (vn > 4) {
          d.down = 0.5;
          d.a.tumD = d.a.tumble = 0.5;
          d.a.tumN = 1;
        }
        if (D.pw > 0) D.pw = 0;
        const pw = D.pw === 0 ? 1.35 : 1;
        D.pw = undefined;
        D.px = -ux * vd * (0.62 + d.fat * 0.3) * pw;
        D.pz = -uz * vd * (0.62 + d.fat * 0.3) * pw;
        n.v *= 0.2;
        n.chg = Math.max(n.chg, 0.8);
      }
      D.px = (D.px || 0) * Math.exp(-2.6 * dt);
      D.pz = (D.pz || 0) * Math.exp(-2.6 * dt);
      n.pos.x += D.px * dt;
      n.pos.z += D.pz * dt;
      if (nd > R - 1.2 && n.chg < 0) {
        n.v *= 0.8;
      }
      const dd = hyp(d.pos.x - c.x, d.pos.z - c.z);
      this.ui.duelBar(clamp(nd / R), clamp(dd / R));
      if (nd > R) {
        n.fall(2, D.px, D.pz);
        end(true);
      } else if (dd > R + 0.1 || D.t > 75) {
        this.fall(d, 1.6);
        end(false);
      }
    }
    if (D.kind === 'race') {
      const N = this.W.nodes,
        p = N[D.path[Math.min(D.i, D.path.length - 1)]];
      const sp = 10.1 + Math.sin(D.t * 0.6) * 0.7 + clamp((D.lead || 0) * 0.035, -2.6, 1.1);
      this.raceStep(D, d, n, dt);
      if (n.down <= 0) {
        if (n.go(p.x + 0.5, p.z + 0.5, sp, dt, 2.2)) D.i++;
        if (Math.random() < dt * 0.035) {
          n.fall(1.4);
          this.bubbleQ(n, 'Sakra!');
        }
      }
      const G = D.goal,
        L0 = 610,
        left = e => hyp(e.pos.x - G.x, e.pos.z - G.z);
      D.lead = left(n) - left(d);
      this.goal = N[D.path[Math.min(this.W.nearest(d.pos.x, d.pos.z) === D.path[0] ? 2 : this.raceNext(D, d), D.path.length - 1)]];
      this.ui.duelBar(clamp(1 - left(d) / L0), clamp(1 - left(n) / L0));
      if (left(d) < 11) end(true);
      else if (left(n) < 11) end(false);
    }
    if (n.a) n.pos.y = this.W.height(n.pos.x, n.pos.z);
  },
  raceNext(D, d) {
    let b = D.k || 0,
      bd = 1e9;
    const N = this.W.nodes;
    for (let i = Math.max(0, b - 3); i < Math.min(D.path.length, b + 14); i++) {
      const p = N[D.path[i]],
        q = hyp(p.x - d.pos.x, p.z - d.pos.z);
      if (q < bd) {
        bd = q;
        D.k = i;
      }
    }
    return (D.k || 0) + 3;
  },
  save() {
    const t = this.team0;
    if (!t) return;
    clearTimeout(this.sv);
    this.sv = setTimeout(() => {
      try {
        if (this.solo_) localStorage.setItem('navoditku1', JSON.stringify(this.soloState()));
      } catch {}
    }, 400);
  },
  load() {
    try {
      return JSON.parse(localStorage.getItem('navoditku1') || 'null');
    } catch {
      return null;
    }
  },
};
const GG = {};
const kned = () => (GG.kned ||= toGeo(g => g.ico([0, 0, 0], [0.075, 0.055, 0.055], lin(0xf6eed8), [[0, 1]], { d: 1, wob: 0.08 }), 3));
export const gunGeo = k =>
  (GG[k] ||= toGeo(
    g => {
      const W = [[0, 1]],
        Z = [0, 0, 1],
        X = [1, 0, 0],
        ring = (z, r, c, m) => ({ p: [0, 0, z], r: [r, r] });
      const tube = (a, col, m, o = {}) =>
        g.loft(
          a.map(([z, r]) => ring(z, r)),
          { n: 8, x: X, z: [0, 1, 0], col, m, cap0: true, cap1: true, wob: 0.01, ...o },
        );
      if (k === 'burt') {
        tube(
          [
            [-0.35, 0.085],
            [0.45, 0.085],
          ],
          lin(0xc9302c),
          [0.5, 0, 0],
        );
        tube(
          [
            [0.44, 0.085],
            [0.52, 0.13],
            [0.55, 0.13],
          ],
          lin(0xf2c21c),
          [0.6, 0, 0],
          { c1: [0.02, 0.02, 0.02] },
        );
        tube(
          [
            [-0.42, 0.11],
            [-0.35, 0.1],
          ],
          lin(0xf2c21c),
        );
        g.box([0, -0.13, -0.05], [0.045, 0.15, 0.06], lin(0x2a2a2e));
        g.box([0, 0.11, 0.1], [0.03, 0.05, 0.12], lin(0x2a2a2e));
      } else if (k === 'knedlik') {
        for (let i = 0; i < 6; i++) {
          const a = i * 1.047;
          g.tube(
            [
              [Math.sin(a) * 0.045, Math.cos(a) * 0.045, 0.05],
              [Math.sin(a) * 0.045, Math.cos(a) * 0.045, 0.58],
            ],
            0.022,
            lin(0x9aa0a6),
            W,
            { n: 5, m: [1.2, 0, 0] },
          );
        }
        tube(
          [
            [-0.22, 0.09],
            [0.1, 0.1],
          ],
          lin(0x3b4048),
          [0.6, 0, 0],
        );
        tube(
          [
            [0.5, 0.078],
            [0.54, 0.078],
          ],
          lin(0x5b6068),
          [1, 0, 0],
        );
        g.ico([0, 0.17, -0.06], [0.12, 0.11, 0.12], lin(0xe9e2d0), W, { d: 1 });
        g.box([0, -0.14, -0.12], [0.045, 0.15, 0.06], lin(0x7a4a28));
      } else if (k === 'hovno') {
        tube(
          [
            [-0.25, 0.1],
            [0.3, 0.075],
          ],
          lin(0x7a4a28),
        );
        tube(
          [
            [0.29, 0.075],
            [0.4, 0.14],
            [0.42, 0.14],
          ],
          lin(0x5a3418),
          undefined,
          { c1: [0.03, 0.02, 0.01] },
        );
        g.box([0, -0.13, -0.08], [0.045, 0.15, 0.06], lin(0x2a2a2e));
        g.box([0, 0.13, -0.1], [0.13, 0.1, 0.16], lin(0x2f9a4a));
      } else if (k === 'wapka') {
        tube(
          [
            [-0.1, 0.03],
            [0.65, 0.018],
          ],
          lin(0x2a2a2e),
          [0.8, 0, 0],
        );
        tube(
          [
            [0.64, 0.018],
            [0.7, 0.034],
          ],
          lin(0xf2c21c),
        );
        g.box([0, -0.02, -0.1], [0.07, 0.13, 0.2], lin(0xf2c21c), W, { m: [0.6, 0, 0] });
        g.box([0, -0.15, -0.14], [0.045, 0.14, 0.06], lin(0x2a2a2e));
      } else {
        for (const s of [1, -1]) {
          g.loft(
            [
              [-0.3, 0.055],
              [0.18, 0.06],
              [0.34, 0.008],
            ].map(([z, r]) => ({ p: [s * 0.075, 0, z], r: [r, r] })),
            { n: 7, x: X, z: [0, 1, 0], col: i => (i ? lin(0xc9302c) : lin(0xf4f2ec)), cap0: true, c0: lin(0x2a2a2e), m: [0.6, 0, 0] },
          );
          g.tri([s * 0.12, 0, -0.3], [s * 0.22, 0, -0.34], [s * 0.13, 0, -0.1], lin(0xc9302c));
        }
        g.box([0, -0.05, 0], [0.2, 0.03, 0.16], lin(0x5a3f2c));
      }
    },
    11,
    0.05,
  ));
