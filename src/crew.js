// Co-op: one crew per room, up to three pairs. Money, missions, finds and tags belong to everyone.
// Every phone keeps its own counter and sends the whole ledger, so nothing is lost or counted twice when messages drop.
import { fx, every } from './audio.js';
import { newQ, mergeQ, deviceId, stepId, stepOf, fixQ } from './quest.js';
import { play } from './play.js';
import { bots } from './bots.js';
import { lootMesh } from './dogfun.js';
import { mergeMd } from './mods.js';
export const PAIRS = 3,
  KEY = 'navoditkuR',
  START = 100;
const max = Math.max,
  other = r => (r === 'dog' ? 'owner' : 'dog');
const fresh = () => ({ led: {}, got: {}, m: 0, mc: 0, tags: [], lg: 0, pub: 0, q: newQ(), md: {} });
export const rooms = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '{}') || {};
  } catch {
    return {};
  }
};
export const lastRoom = () => {
  const l = Object.entries(rooms()).sort((a, b) => b[1].t - a[1].t)[0];
  return l && Date.now() - l[1].t < 90 * 864e5 ? { room: l[0], ...l[1] } : null;
};
export const crewSum = c => max(0, START + Object.values(c.led).reduce((a, e) => a + e[1], 0));
const GEAR = ['lt', 'own', 'ups', 'guns', 'ammo', 'gun', 'inv', 'bag'];
const gear = t => Object.fromEntries(GEAR.map(k => [k, t[k]]));
export const crew = {
  // ---------- ledger ----------
  crewStart(room, seed) {
    const s = rooms()[room],
      t = this.team0;
    this.cr = s && s.cr ? { ...fresh(), ...s.cr, m: stepOf(s.cr) } : fresh();
    if (!this.cr.q.c) this.cr.q = newQ();
    fixQ(this.cr.q);
    if (!s && seed) {
      this.cr = { led: { ['s' + this.net.id]: [1, t.money - START, t.earned || 0, t.xp || 0] }, got: { ...t.got }, q: JSON.parse(JSON.stringify(t.q)), m: t.m, mc: 0, tags: [...(t.tags || [])], lg: t.lg || 0, pub: t.pub ? 1 : 0 };
    }
    this.crRoom = room;
    t.ver = 0;
    for (const n of this.npcs) if (n.type === 'boss') n.beat = 0;
    if (!s && seed) {
      this.crewOut(true);
      this.store();
      return;
    }
    if (s && s.gear) {
      this.gearSet(t, s.gear);
      t.ver = s.ver || 1;
    } else (Object.assign(t, { lt: 'klasika', own: { klasika: 1 }, ups: {}, guns: {}, ammo: {}, gun: null, inv: { parek: 1 }, bag: [] }), t.leash.set('klasika'));
    t.mc = 0;
    this.crewOut(true);
  },
  gearSet(t, d) {
    const lt = d.lt && d.lt !== t.lt;
    for (const k of GEAR) if (d[k] !== undefined) t[k] = d[k];
    if (lt) {
      t.leash.set(t.lt);
      t.leash.init = false;
    }
  },
  crewOut(first) {
    const c = this.cr,
      t = this.team0;
    t.money = crewSum(c);
    t.earned = Object.values(c.led).reduce((a, e) => a + e[2], 0);
    t.xp = Object.values(c.led).reduce((a, e) => a + (e[3] || 0), 0);
    t.q = c.q;
    if (this.ui.xpBar && !this.paused) this.ui.xpBar(this);
    t.got = c.got;
    t.m = c.m;
    t.mc = c.mc;
    t.tags = c.tags;
    t.lg = c.lg;
    t.pub = c.pub;
    t.md = c.md ||= {};
    for (const n of this.npcs) if (n.type === 'boss' && c.tags.includes(n.b.id)) n.beat = 1;
    if (first) {
      this.ui.money(t.money, 0);
      this.qT = null;
    }
  },
  crewIn() {
    const c = this.cr,
      t = this.team0;
    for (const k in t.got) c.got[k] = max(c.got[k] || 0, t.got[k]);
    if (t.m > c.m || (t.m === c.m && t.mc > c.mc)) {
      c.m = t.m;
      c.mc = t.mc;
    }
    c.tags = [...new Set([...c.tags, ...(t.tags || [])])];
    c.lg = max(c.lg, t.lg || 0);
    c.pub = t.pub || c.pub ? 1 : 0;
    t.tags = c.tags;
    t.got = c.got;
    c.md = t.md ||= c.md || {};
    c.mid = stepId(c.m);
  },
  crewMerge(o, who) {
    const c = this.cr,
      t = this.team0;
    if (!c || !o || !o.led) return;
    this.crewIn();
    if (o.mid) o.m = stepOf(o);
    if (o.q) fixQ(o.q);
    const was = crewSum(c),
      wp = c.pub,
      wm = c.m,
      wt = c.tags.length;
    for (const id in o.led) {
      const e = o.led[id];
      if (Array.isArray(e) && (!c.led[id] || c.led[id][0] < e[0])) c.led[id] = e;
    }
    mergeQ(c.q, o.q);
    if (o.md) mergeMd((c.md ||= {}), o.md);
    for (const k in o.got || {}) c.got[k] = max(c.got[k] || 0, o.got[k]);
    if (o.m > c.m || (o.m === c.m && o.mc > c.mc)) {
      c.m = o.m;
      c.mc = o.mc;
    }
    c.tags = [...new Set([...c.tags, ...(o.tags || [])])];
    c.lg = max(c.lg, o.lg || 0);
    c.pub = c.pub || o.pub ? 1 : 0;
    this.crewOut();
    const d = t.money - was;
    if (d) {
      this.ui.money(t.money, d, d > 0 && Math.abs(d) >= 10 ? who : null);
      if (d >= 25) fx('mince', { vol: 0.3 });
    }
    if (c.tags.length > wt) this.ui.toast(`${who} porazil alfu. Známek ${c.tags.length} ze 3`);
    if (c.pub && !wp) this.win();
    if (d || c.m > wm || c.tags.length > wt || c.pub !== wp) this.store();
  },
  // ---------- hooks over the solo rules ----------
  earn(t, n, why, q) {
    if (!this.cr) return play.earn.call(this, t, n, why, q);
    if (!n || t !== this.team0) return;
    this.crewIn();
    const c = this.cr,
      e = (c.led[deviceId()] ||= [0, 0, 0, 0]),
      d = n < 0 ? -Math.min(-n, crewSum(c)) : n;
    e[0]++;
    e[1] += d;
    if (n > 0) e[2] += n;
    this.crewOut();
    this.ui.money(t.money, d, why);
    if (!q || n > 20) fx('mince', { vol: 0.5 });
    this.save();
  },
  save() {
    if (!this.cr) return play.save.call(this);
    const t = this.team0;
    t.ver = (t.ver || 0) + 1;
    this.crewIn();
    this.crDirty ??= this.time + 0.35;
    this.store();
  },
  store() {
    clearTimeout(this.sr_);
    this.sr_ = setTimeout(() => {
      if (!this.cr) return;
      try {
        const R = rooms(),
          t = this.team0,
          n = this.net;
        R[this.crRoom] = { t: Date.now(), n: n ? [...n.peers.values()].map(p => p.me.n).slice(0, 5) : [], cr: this.cr, ver: t.ver || 0, gear: gear(t) };
        const old = Object.entries(R)
          .sort((a, b) => b[1].t - a[1].t)
          .slice(6);
        for (const [k] of old) delete R[k];
        localStorage.setItem(KEY, JSON.stringify(R));
      } catch {}
    }, 500);
  },
  // gear of a pair is shared by its two players: the higher version wins
  sendTeam(t) {
    if (!this.net || (t && t !== this.team0)) return;
    const q = this.team0;
    this.send({ k: 't', id: q.id, d: { ...gear(q), on: q.on, beer: Math.round(q.beer * 100) / 100, ver: q.ver || 0 } });
  },
  setLeash(t, on, q) {
    const was = t.on;
    this.leash0(t, on, 1);
    if (!q && t === this.team0 && t.on !== was) {
      t.ver = (t.ver || 0) + 1;
      this.sendTeam(t);
    }
  },
  netStep(dt) {
    bots.netStep.call(this, dt);
    this.crewStep();
  },
  crewStep() {
    if (!this.cr || !this.net || !this.net.peers.size) return;
    if ((this.crDirty !== undefined && this.time > this.crDirty) || every('crw', 4)) {
      this.crDirty = undefined;
      this.crewIn();
      this.send({ k: 'c', c: this.cr });
      this.sendTeam();
    }
  },
  // ---------- seats: three pairs, six people ----------
  joinRoom(net, info) {
    this.net = net;
    this.info = info;
    const t = this.team0;
    t.id = net.id;
    this.syncAt = this.time + (info.set ? 0.2 : 1.2);
    this.seatT = this.time;
    this.soloOut();
    this.crewStart(net.room, info.seed);
  },
  // the solo save stays untouched while a party runs
  soloState() {
    const t = this.team0;
    return { money: t.money, ups: t.ups, own: t.own, lt: t.lt, bag: t.bag, got: t.got, guns: t.guns, ammo: t.ammo, m: t.m, mid: stepId(t.m), tags: t.tags, lg: t.lg, pub: t.pub, inv: t.inv, earned: t.earned, q: t.q, xp: t.xp, md: t.md || {} };
  },
  soloOut() {
    clearTimeout(this.sv);
    if (this.solo_)
      try {
        localStorage.setItem('navoditku1', JSON.stringify(this.soloState()));
      } catch {}
    this.solo_ = 0;
  },
  soloIn() {
    const t = this.team0,
      s = this.load() || {};
    Object.assign(t, {
      money: s.money ?? 100,
      ups: s.ups || {},
      own: s.own || { klasika: 1 },
      bag: s.bag || [],
      got: s.got || {},
      guns: s.guns || {},
      ammo: s.ammo || {},
      gun: null,
      m: s.q ? stepOf(s) : 0,
      mc: 0,
      q: fixQ({ ...newQ(), ...(s.q || {}) }),
      xp: s.xp || 0,
      tags: s.tags || [],
      lg: s.lg || 0,
      pub: s.pub || 0,
      inv: s.inv || { parek: 1 },
      earned: s.earned || 0,
      lt: s.lt || 'klasika',
      md: s.md || {},
    });
    t.leash.set(t.lt);
    t.leash.init = false;
    this.qT = null;
    this.ui.xpBar && this.ui.xpBar(this);
    for (const b of this.npcs) if (b.type === 'boss') b.beat = t.tags.includes(b.b.id) ? 1 : 0;
    this.solo_ = 1;
  },
  seats() {
    const n = this.net,
      I = this.info;
    return [...n.peers.values()]
      .filter(p => p.me.set && !p.me.mate)
      .sort((a, b) => a.t - b.t || (a.id < b.id ? -1 : 1))
      .map(p => ({ p, id: p.id, t: p.t, free: p.me.mt && p.me.mt !== n.id && n.peers.has(p.me.mt) ? null : other(p.me.r === 'both' ? 'owner' : p.me.r) }));
  },
  syncTeams() {
    const n = this.net;
    if (!n) return;
    const I = this.info,
      again = s => {
        this.syncAt = this.time + s;
      };
    const L = this.seats();
    if (!I.set) {
      if (!n.online && this.time - this.seatT < 12) return again(0.4);
      if (!L.length && this.time - this.seatT < 4) return again(0.4); // wait until the relay answers
      const w = I.w || 'any',
        room = L.length < PAIRS,
        find = s => L.find(q => q.free && (!s || q.free === s));
      let q = null;
      if (w === 'any') q = find();
      else if (w === 'dog') q = find('dog') || (room ? null : find());
      else q = room ? null : find('owner') || find();
      if (q) {
        I.mate = q.id;
        I.r = q.free;
        if (w !== 'any' && w !== 'both' && w !== q.free) this.ui.toast(q.free === 'dog' ? 'Páníčci jsou plný, jsi pes' : 'Volný je jen páníček');
      } else if (room) {
        I.mate = null;
        I.r = w === 'any' ? 'owner' : w;
        if (this.role !== I.r) this.setRole(I.r);
      } else return this.full();
      I.set = 1;
      n.setMe(I);
      again(0.6);
    }
    if (I.mate) {
      const l = n.peers.get(I.mate);
      if (!l) {
        this.takeOver();
      } else if (!l.me.set || l.me.mate || (l.me.mt && l.me.mt !== n.id)) {
        I.mate = null;
        I.set = 0;
        n.setMe(I);
        if (this.team0.id !== n.id) this.fresh();
        return again(0.3);
      } else {
        if (this.team0.id !== l.id) this.adopt(l);
        if (l.me.r !== 'both' && I.r !== other(l.me.r)) {
          I.r = other(l.me.r);
          this.seat(I.r);
          n.setMe(I);
        }
      }
    } else if (this.lost && !I.mt && L.some(q => q.id === this.lost && q.free)) {
      const q = L.find(z => z.id === this.lost);
      this.lost = null;
      I.mate = q.id;
      I.r = q.free;
      n.setMe(I);
      return again(0.1);
    } else {
      const me = { t: n.t0, id: n.id },
        rank = L.filter(q => q.t < me.t || (q.t === me.t && q.id < me.id)).length;
      if (rank >= PAIRS) {
        I.set = 0;
        I.mt = null;
        n.setMe(I);
        return again(0.3);
      }
      const c = [...n.peers.values()].filter(p => p.me.mate === n.id).sort((a, b) => a.t - b.t || (a.id < b.id ? -1 : 1)),
        m = I.mt && c.some(p => p.id === I.mt) ? I.mt : c[0] ? c[0].id : null;
      if (m !== (I.mt || null)) {
        I.mt = m;
        const t = this.team0;
        if (m) {
          if (this.role === 'both') this.setRole('owner');
          (this.me === t.owner ? t.dog : t.owner).ctl = 'net';
          I.r = this.role;
          this.ui.toast(n.peers.get(m).me.n + ' hraje s tebou');
          fx('ukol');
          this.crDirty = this.time;
        } else {
          for (const e of [t.owner, t.dog]) if (e.ctl === 'net') e.ctl = 'bot';
          this.ui.toast('Parťák odešel, hraje robot');
        }
        n.setMe(I);
      }
    }
    // the other pairs
    const on = new Set();
    for (const q of this.seats().slice(0, PAIRS)) {
      on.add(q.id);
      if (q.id === I.mate) continue;
      let t = this.teams.find(z => z.id === q.id);
      if (!t) {
        t = this.addTeam({ id: q.id, owner: q.p.me.od, dog: q.p.me.dd, ol: q.p.me.ol, dl: q.p.me.dl });
        t.owner.ctl = t.dog.ctl = 'net';
        this.sendTeam();
      }
    }
    for (const t of [...this.teams]) if (t !== this.team0 && !on.has(t.id)) this.removeTeam(t);
    for (const t of this.teams) {
      t.mate = t.id === n.id ? I.mt : t === this.team0 ? null : n.peers.get(t.id)?.me.mt || null;
      this.cast(t);
    }
    this.ui.party(this);
  },
  // who sits where, so everybody keeps the character they picked
  pair(t) {
    const n = this.net;
    if (!n) return null;
    const mine = t === this.team0,
      I = this.info,
      lead = t.id === n.id ? I : n.peers.get(t.id)?.me;
    if (!lead) return null;
    const mid = mine && I.mate ? n.id : lead.mt,
      mate = mid === n.id ? I : mid ? n.peers.get(mid)?.me : null,
      lr = lead.r === 'dog' ? 'dog' : 'owner';
    return { lead, mate: mate && mate.mate === t.id ? mate : null, lr };
  },
  cast(t) {
    const p = this.pair(t);
    if (!p) return;
    const o = p.mate && p.lr === 'dog' ? p.mate : p.lead,
      d = p.mate && p.lr !== 'dog' ? p.mate : p.lead;
    if (t.od !== o.od || t.ol !== o.ol || t.dd !== d.dd || t.dl !== d.dl) {
      Object.assign(t, { od: o.od, ol: o.ol, dd: d.dd, dl: d.dl });
      this.recast(t);
    }
  },
  nameOf(e) {
    const p = this.net && this.pair(e.team);
    if (!p || e === this.me) return null;
    const me = e.kind === p.lr ? p.lead : p.mate;
    return me && me !== this.info ? me.n : null;
  },
  seat(r) {
    const t = this.team0;
    t.owner.ctl = r === 'owner' ? 'me' : 'net';
    t.dog.ctl = r === 'dog' ? 'me' : 'net';
    this.setRole(r);
  },
  adopt(l) {
    const at = this.team0;
    this.removeTeam(at);
    let t = this.teams.find(q => q.id === l.id);
    if (!t) t = this.addTeam({ id: l.id, owner: l.me.od, dog: l.me.dd, ol: l.me.ol, dl: l.me.dl });
    this.team0 = t;
    t.ver = -1;
    this.crewOut(true);
    this.seat(this.info.r);
    this.snap = 1;
    this.ui.toast('Hraješ s: ' + l.me.n);
    fx('ukol');
  },
  fresh() {
    const I = this.info,
      n = this.net,
      old = this.team0;
    const t = this.addTeam({ id: n.id, owner: I.od, dog: I.dd, ol: I.ol, dl: I.dl });
    if (old && old.id !== n.id) this.gearSet(t, gear(old));
    this.team0 = t;
    t.ver = 0;
    this.crewOut(true);
    this.setRole(I.r === 'dog' ? 'dog' : 'owner');
    this.snap = 1;
  },
  takeOver() {
    const I = this.info,
      n = this.net,
      t = this.team0;
    this.lost = I.mate;
    I.mate = null;
    I.mt = null;
    I.set = 1;
    t.id = n.id;
    for (const e of [t.owner, t.dog]) if (e.ctl === 'net') e.ctl = 'bot';
    n.setMe(I);
    this.ui.toast('Parťák odešel, hraje robot');
  },
  full() {
    this.ui.toast('Park je plnej: 3 dvojice, 6 lidí. Hraješ sám.');
    this.leave();
  },
  leave() {
    const n = this.net;
    this.net = null;
    this.cr = null;
    this.info = null;
    n && n.close();
    for (const t of [...this.teams]) if (t !== this.team0) this.removeTeam(t);
    const t = this.team0;
    t.id = 'me';
    for (const e of [t.owner, t.dog]) if (e.ctl === 'net') e.ctl = 'bot';
    this.soloIn();
    this.ui.money(t.money, 0);
    this.setRole(this.role);
    this.qT = null;
    this.onLeave && this.onLeave();
  },
  // duels and the league run on the phone of whoever plays the dog
  challenge(n) {
    if (this.net && this.team0.dog.ctl === 'net') {
      this.send({ k: 'ev', t: 'duelgo', i: n.i });
      this.ui.toast('Pes jde do toho. Povzbuzuj cinkáním!');
      return;
    }
    play.challenge.call(this, n);
  },
  league(i, bet) {
    if (this.net && this.team0.dog.ctl === 'net') {
      this.send({ k: 'ev', t: 'liga', i, bet });
      this.ui.toast('Pes nastupuje');
      return;
    }
    play.league.call(this, i, bet);
  },
  setSpot(t, x, z) {
    play.setSpot.call(this, t, x, z);
    if (this.net && t === this.team0 && t.owner.ctl === 'net') this.send({ k: 'ev', t: 'spot', x, z });
  },
  swapSeats(r) {
    const me = r || other(this.role);
    if (this.info.r === me && this.role === me) return;
    this.info.r = me;
    this.seat(me);
    this.net.setMe(this.info);
    this.ui.toast('Role prohozený');
  },
  // ---------- messages ----------
  onMsg(id, o, p) {
    if (this.modMsg(id, o, p)) return;
    if (o.k === 'sp') {
      if (!this.npcs.some(n => n.i === o.i) && this.defs[o.d]) this.spawn(o.t, o.d, o.x, o.z, o.o, o.i, 1);
      return;
    }
    if (o.k === 'sp0') {
      const n = this.npcs.find(q => q.i === o.i);
      if (n) this.despawn(n, 1);
      return;
    }
    const t0 = this.team0;
    if (o.k === 'c') return this.crewMerge(o.c, p.me.n);
    if (o.k === 't') {
      const t = this.teams.find(q => q.id === o.id);
      if (!t) return;
      const d = o.d;
      if (t === t0) {
        if ((d.ver || 0) <= (t.ver ?? -1)) return;
        t.ver = d.ver;
      }
      this.gearSet(t, d);
      if (d.on !== undefined && d.on !== t.on) this.leash0(t, d.on, 1);
      if (t.owner.ctl === 'net' && d.beer !== undefined) t.beer = d.beer;
      if (t === t0) this.store();
      return;
    }
    if (o.k === 'ev' && o.t === 'swapok') {
      if ((this.info.mate || this.info.mt) === id) this.swapSeats(o.r);
      return;
    }
    if (o.k === 'ev' && o.t === 'tug') {
      if ((this.info.mate || this.info.mt) === id) {
        this.helpT = o.on ? this.time + 30 : 0;
        this.hejN = 0;
        if (o.on) this.hejStart();
        else this.hejT = 0;
      }
      return;
    }
    if (o.k === 'ev' && ['spin', 'hod', 'hodme', 'cart'].includes(o.t)) {
      const t = this.teams.find(q => q.id === id || q.mate === id || (q === t0 && (this.info.mate || this.info.mt) === id));
      if (!t) return;
      if (o.t === 'spin') {
        if (t.dog.mine) t.sp = { a: o.a, w: o.w, R: o.R, t: 0, rem: 1 };
      } else if (o.t === 'hod') {
        if (t.dog.mine) {
          t.sp = null;
          this.leash0(t, false, 1);
          this.thrown(t.dog, o.dir, o.p);
        }
      } else if (o.t === 'hodme') {
        if (t === t0 && this.role !== 'dog') this.ui.toast(this.ui.pc ? 'Pes chce hodit! Drž G' : 'Pes chce hodit! Drž HODIT');
      } else {
        const c = this.carts && this.carts[o.i];
        if (!c) return;
        if (o.on) {
          t.cart = c;
          c.by = t;
          c.r = 0;
        } else {
          t.cart = null;
          c.by = null;
          c.x = o.x;
          c.z = o.z;
          c.yaw = o.yaw;
          c.r = o.r;
        }
      }
      return;
    }
    if (o.k === 'ev' && o.t === 'pull') {
      const g = this.tug;
      if (g && (this.info.mate || this.info.mt) === id) {
        if (o.ok) {
          g.p = Math.min(1, g.p + 0.085);
          g.w = Math.min(0.36, g.w + 0.01);
          g.hej = (g.hej || 0) + 1;
          fx('bongo', { p: 0.7 + g.p, vol: 0.8 });
          this.pop('HEJ RUP!', g.e.a.headTop(g.e.pos.clone()), '#7fe06b');
        } else g.p = Math.max(0.02, g.p - 0.02);
      }
      return;
    }
    if (o.k === 'ev' && o.t === 'loot') {
      const t = this.teams.find(q => q.id === id || q.mate === id || (q === t0 && (this.info.mate || this.info.mt) === id));
      if (!t) return;
      const d = t.dog;
      if (d.loot) {
        d.loot.m.removeFromParent();
        d.loot = null;
      }
      if (o.v) {
        d.loot = { m: lootMesh(o.v), rem: 1, t: 0, i: -1 };
        this.scene.add(d.loot.m);
      }
      return;
    }
    if (o.k === 'x' && ['hon', 'hon0', 'howl'].includes(o.t) && this.net.isHost) {
      const t = this.teams.find(q => q.id === id || q.mate === id || (q === t0 && (this.info.mate || this.info.mt) === id)),
        n = this.npcBy(o.i);
      if (!t) return;
      if (o.t === 'hon' && n) {
        n.lost = 75;
        this.hunt(n, t.dog);
      } else if (o.t === 'hon0') {
        for (const q of this.npcs)
          if (q.hon && q.hon.e === t.dog) {
            q.hon = null;
            q.bk = 1;
          }
      } else
        for (const q of this.npcs.filter(z => z.type === 'dog' && !z.pet && !z.master && !z.latch && !z.o.mops).slice(0, 4)) {
          q.pack = t.dog;
          q.packT = 45;
        }
      return;
    }
    if (o.k === 'trap') return void (this.traps.some(q => q.id === o.id) || this.addTrap(o.x, o.z, o.id, o.by));
    if (o.k === 'trap0') {
      const q = this.traps.find(z => z.id === o.id);
      return void (q && this.trapOff(q));
    }
    if (o.k === 'x' && o.t === 'sink') {
      const n = this.npcBy(o.i);
      if (n) this.sink(n, o);
      return;
    }
    if (o.k === 'ev' && ['duelgo', 'liga', 'spot'].includes(o.t)) {
      if ((this.info.mate || this.info.mt) !== id) return;
      if (o.t === 'duelgo') {
        const b = this.npcBy(o.i);
        if (b && !b.beat && t0.dog.ctl === 'me') play.challenge.call(this, b);
      } else if (o.t === 'liga') {
        if (t0.dog.ctl === 'me') play.league.call(this, o.i, o.bet);
      } else {
        play.setSpot.call(this, t0, o.x, o.z);
        this.snap = 1;
      }
      return;
    }
    return bots.onMsg.call(this, id, o, p);
  },
  // the human owner helps the human dog to pull
  startTug(e, o) {
    const had = this.tug;
    play.startTug.call(this, e, o);
    if (!had && this.tug && this.net && e.team === this.team0 && e.team.owner.ctl === 'net') this.send({ k: 'ev', t: 'tug', on: 1 });
  },
  tugStep(dt) {
    const had = this.tug;
    play.tugStep.call(this, dt);
    if (had && !this.tug && this.net && had.e.team === this.team0) this.send({ k: 'ev', t: 'tug', on: 0 });
  },
  findAct(e) {
    if (this.net && this.helpT > this.time && e === this.team0.owner && this.team0.dog.ctl === 'net')
      return {
        i: '💪',
        n: 'HEJ RUP',
        f: () => {
          this.hejTap(e);
          this.helpT = Math.max(this.helpT, this.time + 3);
        },
      };
    return play.findAct.call(this, e);
  },
};
