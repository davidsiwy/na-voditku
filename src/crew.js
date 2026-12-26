// Co-op: one crew per room, up to three pairs. Money, missions, finds and tags belong to everyone.
// Every phone keeps its own counter and sends the whole ledger, so nothing is lost or counted twice when messages drop.
import { fx, every } from './audio.js';
import { newQ, mergeQ, deviceId, stepId, stepOf, fixQ } from './quest.js';
import { play } from './play.js';
import { bots } from './bots.js';
import { lootMesh } from './dogfun.js';
import { mergeMd } from './mods.js';
import { set, load } from './save.js';
// ms: a sleeping leader is replaced, a sleeper's seat may be given away. s: from lying to walking in his sleep
const SWAP = 5000,
  FREE = 40000,
  WALK = 30,
  OWNST = ['cop', 'grill', 'kuryr', 'fet', 'statue'];
const POSE = ['ko', 'mrtvej', 'drz', 'valet', 'lez', 'nes', 'tahni', 'modli', 'zvraci', 'stoj', 'nabidni', 'dazed', 'hold', 'fl', 'vl'];
const r3 = v => Math.round((v || 0) * 1000) / 1000;
// everything about a body that its player needs to continue
const body = e => [e.kind === 'dog' ? 1 : 0, r3(e.pos.x), r3(e.pos.z), r3(e.yaw), r3(e.drunk), r3(e.fat), r3(e.tired), r3(e.pee), r3(e.poo)];
export const PAIRS = 3,
  KEY = 'navoditkuR',
  START = 100;
const max = Math.max,
  other = r => (r === 'dog' ? 'owner' : 'dog');
const fresh = () => ({ led: {}, got: {}, m: 0, mc: 0, tags: [], lg: 0, pub: 0, q: newQ(), md: {} });
export const rooms = () => {
  try {
    return load(KEY) || {};
  } catch {
    return {};
  }
};
export const lastRoom = () => {
  const l = Object.entries(rooms()).sort((a, b) => b[1].t - a[1].t)[0];
  return l && Date.now() - l[1].t < 90 * 864e5 ? { room: l[0], ...l[1] } : null;
};
export const crewSum = c => max(0, START + Object.values(c.led).reduce((a, e) => a + e[1], 0));
const GEAR = ['lt', 'own', 'ups', 'guns', 'ammo', 'gun', 'inv', 'bag', 'sac'];
const gear = t => Object.fromEntries(GEAR.map(k => [k, t[k]]));
export const SLEEPWALK = WALK;
export const crew = {
  // ---------- ledger ----------
  crewStart(room, seed) {
    const s = rooms()[room],
      t = this.team0;
    this.cr = s && s.cr ? { ...fresh(), ...s.cr, m: stepOf(s.cr) } : fresh();
    if (!this.cr.q.c) this.cr.q = newQ();
    fixQ(this.cr.q);
    if (!s && seed) {
      this.cr = { led: { ['s' + this.net.id]: [1, t.money - START, t.earned || 0, t.xp || 0] }, got: { ...t.got }, q: JSON.parse(JSON.stringify(t.q)), m: t.m, mc: 0, tags: [...(t.tags || [])], lg: t.lg || 0, pub: t.pub ? 1 : 0, md: JSON.parse(JSON.stringify(t.md || {})) };
    }
    this.crRoom = room;
    this.led0 = [...(this.cr.led[deviceId()] || [0, 0, 0, 0])];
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
    } else (Object.assign(t, { lt: 'klasika', own: { klasika: 1 }, ups: {}, guns: {}, ammo: {}, gun: null, inv: { parek: 1 }, bag: [], sac: [] }), t.leash.set('klasika'));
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
      const e = o.led[id],
        a = c.led[id];
      if (!Array.isArray(e) || (a && a[0] >= e[0])) continue;
      // the others remember more of my own earnings than I do (my last save was lost): take theirs and add what I earned since
      const b = this.led0 || [0, 0, 0, 0];
      c.led[id] = id === deviceId() && a ? e.map((v, i) => (v || 0) + Math.max(i ? -1e12 : 0, (a[i] || 0) - (b[i] || 0))) : e;
      if (id === deviceId()) this.led0 = [...c.led[id]];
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
    this.sr_ = setTimeout(() => this.flush(), 400);
  },
  // write everything now: the phone may be gone in a moment
  flush() {
    clearTimeout(this.sr_);
    if (!this.cr) {
      if (this.solo_) this.soloSave();
      return;
    }
    const R = rooms(),
      t = this.team0,
      n = this.net,
      I = this.info || {},
      q = R[this.crRoom];
    if (n && I.set) this.crewIn();
    R[this.crRoom] = {
      t: Date.now(),
      n: n ? [...n.peers.values()].filter(p => p.me.set).map(p => p.me.n).slice(0, 5) : [],
      cr: this.cr,
      ver: t.ver || 0,
      gear: gear(t),
      home: I.set && !this.waking ? { o: body(t.owner), d: body(t.dog), r: this.role, was: I.mate || I.mt || this.lost || null, isl: this.isl || 'park' } : q && q.home,
    };
    for (const [k] of Object.entries(R)
      .sort((a, b) => b[1].t - a[1].t)
      .slice(6))
      delete R[k];
    set(KEY, JSON.stringify(R));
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
    if (this.net) this.crewSleep();
    if (this.cr && every('home', 9)) this.store();
  },
  crewStep() {
    if (!this.cr || !this.net || !this.net.others || !this.info.set) return;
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
    const t = this.team0,
      s = rooms()[net.room];
    t.id = net.id;
    this.syncAt = this.time + 0.1;
    this.seatT = this.time;
    this.home_ = (s && s.home) || null; // where I was the last time and who with
    this.soloOut();
    this.crewStart(net.room, info.seed);
    if (!info.set) {
      this.waking = this.time + 20;
      this.lost = (this.home_ && this.home_.was) || null;
    } else if (this.home_) this.homeIn();
  },
  // the solo save stays untouched while a party runs
  soloState() {
    const t = this.team0;
    return { money: t.money, ups: t.ups, own: t.own, lt: t.lt, bag: t.bag, got: t.got, guns: t.guns, ammo: t.ammo, m: t.m, mid: stepId(t.m), tags: t.tags, lg: t.lg, pub: t.pub, inv: t.inv, sac: t.sac || [], earned: t.earned, q: t.q, xp: t.xp, md: t.md || {} };
  },
  soloOut() {
    clearTimeout(this.sv);
    if (this.solo_)
      try {
        this.soloSave();
      } catch {}
    this.solo_ = 0;
  },
  soloSave() {
    set('navoditku1', JSON.stringify(this.soloState()));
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
      sac: s.sac || [], // munice: bags on the belt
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
  // somebody else counts this one as the other half of his pair and his word is newer
  isMate(p) {
    if (p.me.mate) return true;
    for (const q of [...this.net.peers.values(), { id: this.net.id, me: this.info }]) if (q !== p && q.me.set && !q.me.mate && q.me.mt === p.id && ((q.me.sw || 0) > (p.me.sw || 0) || ((q.me.sw || 0) === (p.me.sw || 0) && q.id < p.id))) return true;
    return false;
  },
  // all pairs but mine by their leaders. free: the role nobody plays, soft: its player has been asleep for long
  seats() {
    const n = this.net;
    return [...n.peers.values()]
      .filter(p => p.me.set && !this.isMate(p))
      .map(p => {
        const m = p.me.mt && p.me.mt !== n.id ? p.me.mt : null,
          up = n.awake(p),
          q = m && n.peers.get(m);
        return { p, id: p.id, t: p.t, up: up || (q && n.awake(q)), free: !up || (m && !p.me.fr) ? null : other(p.me.r === 'both' ? 'owner' : p.me.r), soft: m ? 1 : 0 };
      })
      .sort((a, b) => !a.up - !b.up || a.t - b.t || (a.id < b.id ? -1 : 1));
  },
  // the others remember where I sat
  mySeat() {
    let b = null;
    for (const p of this.net.peers.values()) {
      const m = p.me;
      if (!m.set || !(m.mate === this.net.id || (!m.mate && m.mt === this.net.id))) continue;
      const k = (this.net.awake(p) ? 1e6 : 0) + (m.sw || 0);
      if (!b || k > b.k) b = { k, p, mate: m.mate ? null : p.id, mt: m.mate ? p.id : null, r: other(m.r === 'both' ? 'owner' : m.r) };
    }
    return b;
  },
  // is the one I play with here and playing
  mateUp() {
    const I = this.info,
      p = this.net && this.net.peers.get(I.mate || I.mt);
    return !!(p && this.net.awake(p) && p.raw.set);
  },
  syncTeams() {
    const n = this.net;
    if (!n) return;
    const I = this.info,
      again = s => {
        this.syncAt = this.time + s;
      };
    const L = this.seats(),
      wait = this.time - this.seatT;
    if (!I.set) {
      const q0 = this.mySeat();
      if (q0) {
        I.mate = q0.mate;
        I.mt = q0.mt;
        I.r = q0.r;
        if (q0.mt) I.sw = (q0.p.me.sw || 0) + 1;
      } else {
        if (!n.online && wait < 12) return again(0.2);
        // wait until the relay answers. Two who come at the same moment: the elder sits down first
        const all = [...n.peers.values()].filter(p => n.awake(p)),
          first = all.every(p => n.t0 < p.t || (n.t0 === p.t && n.id < p.id));
        if (!L.length && wait < (all.length ? (first ? 0.8 : 3) : 3)) return again(0.2);
        const w = I.w || 'any',
          room = L.filter(q => q.up).length < PAIRS,
          find = (s, soft) => L.find(q => q.free && q.soft === soft && (!s || q.free === s));
        let q = L.find(z => z.id === this.lost && z.free && (w === 'any' || w === z.free));
        if (!q) {
          if (w === 'any') q = find(0, 0);
          else if (w === 'dog') q = find('dog', 0) || (room ? null : find(0, 0));
          else q = room ? null : find('owner', 0) || find(0, 0);
          if (!q && !room) q = find(w === 'any' ? 0 : w, 1) || find(0, 1);
        }
        if (q) {
          I.mate = q.id;
          I.r = q.free;
          if (w !== 'any' && w !== 'both' && w !== q.free) this.ui.toast(q.free === 'dog' ? 'Páníčci jsou plný, jsi pes' : 'Volný je jen páníček');
        } else if (room) {
          I.mate = null;
          I.r = w === 'any' ? (this.home_ && this.home_.r === 'dog' ? 'dog' : 'owner') : w;
        } else return this.full();
      }
      if (!I.mate && this.role !== I.r) this.setRole(I.r);
      I.set = 1;
      this.lost = null;
      // stay hidden until somebody says where my body is; alone I know it myself
      this.waking = this.time + (I.mate || I.mt || n.others ? 2.2 : 0);
      this.come = q0 ? 'back' : I.mate ? 'mate' : 'new';
      n.setMe(I);
    }
    if (I.mate) {
      const l = n.peers.get(I.mate),
        up = l && n.awake(l);
      if (!l) this.takeOver();
      else if (!up && Date.now() - l.zz > SWAP) this.lead(l);
      else if (up && l.me.mate === n.id) {
        // both think the other one leads
        if (n.t0 < l.t || (n.t0 === l.t && n.id < l.id)) this.lead(l);
      } else if (up && (!l.me.set || l.me.mate || (l.me.mt && l.me.mt !== n.id && !(l.me.sw < (I.sw || 0))))) {
        I.mate = null;
        I.set = 0;
        this.seatT = this.time;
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
    }
    if (!I.mate) {
      // I slept, meanwhile my partner became the leader
      const A = [...n.peers.values()].find(p => n.awake(p) && p.me.set && !p.me.mate && p.me.mt === n.id && ((p.me.sw || 0) > (I.sw || 0) || ((p.me.sw || 0) === (I.sw || 0) && p.id < n.id)));
      const was = !A && this.lost && !I.mt && L.find(q => q.id === this.lost && q.free && (q.t < n.t0 || (q.t === n.t0 && q.id < n.id)));
      if (A || was) {
        const l = A || was.p;
        this.lost = null;
        I.mate = l.id;
        I.mt = null;
        I.r = other(l.me.r === 'both' ? 'owner' : l.me.r);
        if (!A) this.waking = this.time + 2.2;
        this.adopt(l);
        n.setMe(I);
        return again(0.1);
      }
      const me = { t: n.t0, id: n.id },
        rank = L.filter(q => q.up && (q.t < me.t || (q.t === me.t && q.id < me.id))).length;
      if (rank >= PAIRS && !I.mt) {
        I.set = 0;
        this.seatT = this.time;
        n.setMe(I);
        return again(0.3);
      }
      const cur = I.mt && n.peers.get(I.mt),
        slept = cur && !n.awake(cur) ? Date.now() - cur.zz : 0,
        c = [...n.peers.values()].filter(p => n.awake(p) && p.id !== I.mt && p.me.mate === n.id).sort((a, b) => a.t - b.t || (a.id < b.id ? -1 : 1));
      let m = I.mt || null;
      if (m && (!cur || (slept > FREE && c[0]) || (!slept && cur.me.mate !== n.id && Date.now() - (cur.up || 0) > 6000))) m = null;
      if (!m && c[0]) m = c[0].id;
      const fr = m && m === I.mt && slept > FREE ? 1 : 0;
      if (m !== (I.mt || null) || fr !== (I.fr || 0)) {
        if (m !== (I.mt || null)) {
          const old = I.mt;
          I.mt = m;
          for (const e of [this.team0.owner, this.team0.dog]) if (e.ctl === 'net') e.ctl = 'bot';
          if (m) {
            this.lost = null;
            if (this.role === 'both') this.setRole('owner');
            I.r = this.role;
            this.ui.toast(n.peers.get(m).me.n + ' hraje s tebou');
            fx('ukol');
            this.crDirty = this.time;
          } else {
            this.lost = old;
            this.ui.toast('Parťák odešel, hraje robot');
          }
        }
        I.fr = fr;
        n.setMe(I);
      }
    }
    // the other pairs
    const on = new Set();
    for (const q of this.seats().slice(0, PAIRS)) {
      on.add(q.id);
      if (q.id === I.mate || q.id === I.mt) continue;
      // the same pair may get another leader, its bodies stay where they are
      let t = this.teams.find(z => z.id === q.id) || this.teams.find(z => z !== this.team0 && !n.peers.has(z.id) && z.mate === q.id) || this.teams.find(z => z !== this.team0 && z.id === q.p.me.mt);
      if (t) t.id = q.id;
      else {
        t = this.addTeam({ id: q.id, owner: q.p.me.od, dog: q.p.me.dd, ol: q.p.me.ol, dl: q.p.me.dl });
        t.owner.ctl = t.dog.ctl = 'net';
        t.owner.a.mesh.visible = t.dog.a.mesh.visible = false;
        t.hid = 1; // nobody has said yet where they are
        this.sendTeam();
      }
    }
    for (const t of [...this.teams]) if (t !== this.team0 && !on.has(t.id)) this.removeTeam(t);
    for (const t of this.teams) {
      t.mate = t.id === n.id ? I.mt : t === this.team0 ? n.id : n.peers.get(t.id)?.me.mt || null;
      this.cast(t);
    }
    this.ui.party(this);
  },
  // my leader sleeps: I lead the pair now, he keeps his seat
  lead(l) {
    const I = this.info;
    I.mate = null;
    I.mt = l.id;
    I.sw = Math.max(I.sw || 0, l.me.sw || 0) + 1;
    this.team0.id = this.net.id;
    this.net.setMe(I);
    this.syncAt = this.time + 0.1;
  },
  // ---------- whoever is away sleeps in the park ----------
  // his body lies where he left it, the partner can drag it; after a while it walks in its sleep (the robot), so nobody is ever stuck
  nod(e) {
    e.ctl = 'bot';
    e.slp = this.time;
    e.net = null;
    e.in.m = 0;
    e.in.run = false;
    e.run = 0;
    e.x = { ...e.x, spi: 1 };
    for (const k of POSE) delete e.x[k]; // what he was just doing ended with him, clothes stay
    e.b = {};
  },
  // hand the body over to its player, with everything it went through meanwhile
  hand(e, id) {
    const t = e.team;
    e.slp = undefined;
    delete e.x.spi;
    delete e.x.nam;
    this.send({ k: 'tu', q: [body(e)], on: t.on ? 1 : 0, b: t.beer }, id);
    e.ctl = 'net';
    e.net = null;
  },
  wakeUp(o) {
    const t = this.team0;
    for (const q of (o && o.q) || []) {
      const e = q[0] ? t.dog : t.owner;
      if (!e.mine) continue;
      [, e.pos.x, e.pos.z, e.yaw, e.drunk, e.fat, e.tired, e.pee, e.poo] = q;
      e.pos.y = this.W.height(e.pos.x, e.pos.z);
      e.v = e.vx = e.vz = e.air = e.vy = 0;
      e.a.lastYaw = e.yaw;
    }
    if (o && o.on !== undefined && !!o.on !== t.on) this.leash0(t, !!o.on, 1);
    if (o && o.b !== undefined) t.beer = o.b;
    t.leash.init = false;
    this.waking = 0;
    this.snap = 1;
    this.fxv.fade = 0;
    const me = this.me;
    me.slp = undefined;
    delete me.x.spi;
    if (me.kind === 'dog') me.a.do('shake', 1.3);
    this.cam.yaw = me.yaw;
  },
  // both bodies where I left them the last time
  homeIn() {
    const h = this.home_;
    if (!h || !h.o || h.isl !== (this.isl || 'park') || this.W.dist(h.o[1], h.o[2]) < 0.2) return this.wakeUp();
    this.wakeUp({ q: [h.o, h.d] });
  },
  // somebody new: his pair wakes up under a tree near the others
  arrive() {
    const t = this.team0,
      f = this.ents.find(e => e.team !== t && !e.mine && e.net && !e.team.hid);
    if (!f) return this.homeIn();
    const W = this.W,
      free = (x, z) => W.dist(x, z) > 0.8,
      c = W.near(f.pos.x, f.pos.z, 16, []).filter(q => q.r > 0.08 && q.r < 0.8 && q.h > 1 && f.dist(q) > 4 && free(q.x + q.r + 0.7, q.z) && free(q.x - q.r - 0.8, q.z + 0.4))[0],
      s = c || (this.spotNear && this.spotNear(f, 4, 10)) || { x: f.pos.x + 3, z: f.pos.z + 2, r: 0 },
      d = (s.r || 0) + 0.7,
      y = Math.atan2(f.pos.x - s.x, f.pos.z - s.z);
    this.wakeUp({ q: [[0, s.x + d, s.z, y, 0, 0, 0, 0.35, 0.2], [1, s.x - d, s.z + 0.4, y, 0, 0, 0, 0.35, 0.2]] });
  },
  // every frame: who fell asleep, who is back
  crewSleep() {
    const n = this.net,
      I = this.info,
      t = this.team0;
    if (!I.set) return;
    const id = I.mate || I.mt,
      p = id && n.peers.get(id);
    if (p) {
      const up = n.awake(p) && p.raw.set;
      if (up && this.role === 'both') this.setRole('owner');
      const e = this.me === t.owner ? t.dog : t.owner;
      if (!up && e.ctl === 'net') this.nod(e);
      else if (up && e.ctl === 'bot' && !this.waking) this.hand(e, id);
    }
    // leaders change and seats get free with time, not with messages
    if (every('slpS', 1.5) && this.syncAt === undefined) this.syncAt = this.time;
    for (const q of this.teams) {
      if (q === t) continue;
      const ids = [q.id, q.mate].filter(Boolean),
        up = ids.find(i => n.awake(i) && n.peers.get(i)?.raw.set);
      if (!up) {
        if (!q.zz) {
          q.zz = 1;
          for (const e of [q.owner, q.dog]) {
            e.x = { ...e.x, spi: 1 };
            if (e.net) e.net.v = e.net.vx = e.net.vz = 0;
          }
        }
      } else if (q.zz) {
        // nobody of that pair was here to remember it for him
        q.zz = 0;
        if (n.isHost) this.send({ k: 'tu', q: [body(q.owner), body(q.dog)], on: q.on ? 1 : 0, b: q.beer }, up);
      }
    }
    if (this.waking && this.time > this.waking) {
      if (this.come === 'back') this.homeIn();
      else if (this.come === 'new') this.arrive();
      else this.wakeUp();
    } else if (this.waking && this.come === 'new' && !I.mt && this.ents.some(e => e.team !== t && e.net)) this.arrive();
    if (this.waking) this.fxv.fade = 0;
  },
  // a new phone runs the people of the park: what only the old one knew ends, everybody carries on from where he stands
  onHost(mine) {
    this.emit('host', { mine });
    if (mine) for (const n of this.npcs) if (OWNST.includes(n.type) && ['chase', 'foot', 'beer', 'flee', 'run', 'go'].includes(n.st)) n.st = n.type === 'cop' ? 'walk' : n.type === 'grill' || n.type === 'statue' ? 'back' : 'idle';
  },
  // this phone was away for a while
  onNap(ms) {
    if (!this.net || !this.info.set || ms < 2500) return;
    if (this.mateUp() || this.net.others) {
      this.waking = this.time + 1.8;
      this.come = 'nap';
    }
    this.syncAt = this.time + 0.3;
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
    return { lead, mate: mate && (mate.mate === t.id || !n.awake(mid) || lead.mt === mid) ? mate : null, lr };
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
    if (!me || me === this.info) return null;
    return me.n + (e.x.spi || e.x.nam ? ' 💤' : '');
  },
  seat(r) {
    const t = this.team0;
    t.owner.ctl = r === 'owner' ? 'me' : 'net';
    t.dog.ctl = r === 'dog' ? 'me' : 'net';
    this.setRole(r);
  },
  adopt(l) {
    const at = this.team0,
      p = this.pairId;
    this.pairId = l.id;
    if (p === l.id || l.me.mt === this.net.id && at.mate === l.id) {
      // the same pair as before my nap, only the leader changed
      const x = this.teams.find(q => q.id === l.id && q !== at);
      if (x) this.removeTeam(x);
      at.id = l.id;
      if (this.role !== this.info.r) this.seat(this.info.r);
      return;
    }
    this.removeTeam(at);
    let t = this.teams.find(q => q.id === l.id);
    if (!t) t = this.addTeam({ id: l.id, owner: l.me.od, dog: l.me.dd, ol: l.me.ol, dl: l.me.dl });
    this.team0 = t;
    t.ver = -1;
    this.crewOut(true);
    this.seat(this.info.r);
    this.snap = 1;
    t.owner.a.mesh.visible = t.dog.a.mesh.visible = true;
    t.hid = 0;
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
    this.pairId = null;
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
    I.sw = (I.sw || 0) + 1;
    t.id = n.id;
    for (const e of [t.owner, t.dog]) if (e.ctl === 'net') e.ctl = 'bot';
    n.setMe(I);
    this.ui.toast('Parťák odešel, hraje robot');
  },
  full() {
    this.ui.toast('Park je plnej: 3 dvojice, 6 lidí. Hraješ sám.');
    this.leaveParty();
  },
  leaveParty() {
    const n = this.net;
    this.flush();
    this.waking = 0;
    this.lost = null;
    this.net = null;
    this.cr = null;
    this.info = null;
    n && n.close();
    for (const t of [...this.teams]) if (t !== this.team0) this.removeTeam(t);
    const t = this.team0;
    t.id = 'me';
    for (const e of [t.owner, t.dog]) {
      if (e.ctl === 'net') e.ctl = 'bot';
      e.slp = undefined;
      e.x = {};
    }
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
    if (o.k === 'spa') {
      for (const n of this.npcs.filter(q => q.dk && !o.l.includes(q.i))) this.despawn(n, 1);
      return;
    }
    if (o.k === 'sp0') {
      const n = this.npcs.find(q => q.i === o.i);
      if (n) this.despawn(n, 1);
      return;
    }
    const t0 = this.team0;
    if (o.k === 'tu') {
      // where my body is and what happened to it while I was away. Not for somebody who never left
      if (this.waking && this.info.set) this.wakeUp(o);
      return;
    }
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
