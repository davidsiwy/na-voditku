// Party play without a server of our own. Rooms meet on public MQTT relays, then phones talk directly over WebRTC when they can.
// What this file promises to the game:
//  * a person keeps the same id in a room, also after a reload or the next day (`ident`),
//  * a phone that goes quiet is ASLEEP, not gone: `awake(p)`, callbacks `sleep` and `wake`. Only 'bye' or fifteen minutes remove it,
//  * exactly one awake phone runs the world. When it goes quiet, the next in line takes over (`host`, callback `host`),
//  * an important message arrives once, even when the path under it dies (resent over the relay, thrown away when it comes twice).
import { get, set, session } from './save.js';
/* global __BUILD__ */
export const BUILD = typeof __BUILD__ === 'undefined' ? 0 : __BUILD__;
const te = new TextEncoder(),
  td = new TextDecoder();
const rnd = n =>
  Math.random()
    .toString(36)
    .slice(2, 2 + n)
    .padEnd(n, '7');
const now = () => Date.now();
const str = s => {
  const b = te.encode(s);
  return [b.length >> 8, b.length & 255, ...b];
};
const len = n => {
  const r = [];
  do {
    let d = n % 128;
    n = n >> 7;
    if (n) d |= 128;
    r.push(d);
  } while (n);
  return r;
};
const pkt = (h, body) => new Uint8Array([h, ...len(body.length), ...body]);
class Mqtt {
  // the few packets we need, QoS 0
  constructor(url, id, base, on) {
    this.url = url;
    this.id = id;
    this.base = base;
    this.on = on;
    this.subs = new Set();
    this.ok = false;
    this.dead = false;
    this.fails = 0;
    this.echo = 0; // when we last heard our own message come back: the only proof that the relay really delivers
    this.rtt = 400;
    this.open();
  }
  open() {
    if (this.dead) return;
    clearTimeout(this.rt);
    let w;
    try {
      w = new WebSocket(this.url, 'mqtt');
    } catch {
      return this.again();
    }
    this.w = w;
    this.ok = false;
    this.born = now();
    w.binaryType = 'arraybuffer';
    this.buf = new Uint8Array(0);
    // every handler checks that it belongs to the present socket: an iPhone can report an old one minutes later
    w.onopen = () => w === this.w && w.send(pkt(0x10, [...str('MQTT'), 4, 2, 0, 40, ...str(this.id + rnd(5))]));
    w.onmessage = e => w === this.w && this.data(new Uint8Array(e.data));
    w.onclose = () => w === this.w && this.again();
    w.onerror = () => {
      try {
        w.close();
      } catch {}
    };
  }
  again() {
    this.ok = false;
    this.w = null;
    clearInterval(this.pi);
    clearTimeout(this.rt);
    if (!this.dead) this.rt = setTimeout(() => this.open(), Math.min(this.calm && this.calm() ? 15000 : 1500, 400 * 2 ** this.fails++) * (0.7 + Math.random() * 0.6));
  }
  // throw the socket away and start a new one at once
  kick() {
    const w = this.w;
    this.w = null;
    this.ok = false;
    clearInterval(this.pi);
    try {
      w && w.close();
    } catch {}
    this.fails = Math.min(this.fails, 1);
    this.open();
  }
  data(d) {
    let b = d;
    if (this.buf.length) {
      b = new Uint8Array(this.buf.length + d.length);
      b.set(this.buf);
      b.set(d, this.buf.length);
    }
    let o = 0;
    while (o < b.length) {
      let m = 1,
        l = 0,
        i = o + 1,
        c;
      do {
        if (i >= b.length) {
          this.buf = b.slice(o);
          return;
        }
        c = b[i++];
        l += (c & 127) * m;
        m *= 128;
      } while (c & 128);
      if (i + l > b.length) {
        this.buf = b.slice(o);
        return;
      }
      this.packet(b[o], b.subarray(i, i + l));
      o = i + l;
    }
    this.buf = new Uint8Array(0);
  }
  packet(h, p) {
    const t = h >> 4;
    if (t === 2) {
      if (p[1]) return this.w.close();
      this.sid = 1;
      this.subs.forEach(s => this.sub_(s));
      clearInterval(this.pi);
      this.pi = setInterval(() => this.w && this.w.readyState === 1 && this.w.send(new Uint8Array([0xc0, 0])), 25000);
    } else if (t === 9) {
      if (this.ok) return;
      this.ok = true;
      this.fails = 0;
      this.echo = now();
      this.onok && this.onok();
    } else if (t === 3) {
      const n = (p[0] << 8) | p[1],
        q = h & 6 ? 2 : 0;
      this.on(td.decode(p.subarray(2, 2 + n)), p.subarray(2 + n + q), this);
    }
  }
  sub_(s) {
    const i = (this.sid = (this.sid % 60000) + 1);
    this.w.send(pkt(0x82, [i >> 8, i & 255, ...str(this.base + '/' + s), 0]));
  }
  sub(s) {
    if (this.subs.has(s)) return;
    this.subs.add(s);
    if (this.ok) this.sub_(s);
  }
  unsub(s) {
    if (!this.subs.delete(s) || !this.ok) return;
    const i = (this.sid = (this.sid % 60000) + 1);
    this.w.send(pkt(0xa2, [i >> 8, i & 255, ...str(this.base + '/' + s)]));
  }
  // connected and really delivering
  get good() {
    return this.ok && now() - this.echo < 6000;
  }
  pub(sub, bytes, fast) {
    if (!this.ok || !this.w || this.w.readyState !== 1 || (fast && this.w.bufferedAmount > 24000)) return 0;
    const t = str(this.base + '/' + sub),
      L = len(t.length + bytes.length),
      f = new Uint8Array(1 + L.length + t.length + bytes.length);
    f[0] = 0x30;
    f.set(L, 1);
    f.set(t, 1 + L.length);
    f.set(bytes, 1 + L.length + t.length);
    this.w.send(f);
    return f.length;
  }
  close() {
    this.dead = true;
    clearInterval(this.pi);
    clearTimeout(this.rt);
    try {
      this.w && this.w.close();
    } catch {}
  }
}
// the last one listens on port 443, for wifi that lets nothing else through
export const BROKERS = ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt', 'wss://test.mosquitto.org:8081/mqtt', 'wss://mqtt.eclipseprojects.io:443/mqtt'];
const QUIET = 2600, // ms without a word: asleep
  HOSTQ = 1700, // the one who runs the world is replaced sooner
  FORGET = 15 * 60e3,
  ICE = [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun.cloudflare.com:3478'] }];
// who am I in this room: the same person after a reload and tomorrow. Two windows on one computer get two people.
export const ident = room => {
  const k = 'navoditkuN',
    f = session.get('navoditkuF') || '';
  let all = {};
  try {
    all = JSON.parse(get(k)) || {};
  } catch {}
  const q = (all[room] ||= { id: rnd(6), t: now() });
  q.u = now();
  for (const r of Object.keys(all).sort((a, b) => (all[b].u || 0) - (all[a].u || 0)).slice(12)) delete all[r];
  set(k, JSON.stringify(all));
  return { id: q.id + f, t: f ? now() : q.t };
};
// this window is the second one with the same id
export const fork = () => session.set('navoditkuF', rnd(3));
export class Net {
  // cb: join(id,p) leave(id,p) update(id,p) sleep(id,p) wake(id,p) host(mine) msg(id,o,p) old(build) twin() nap(ms)
  constructor(room, me, cb, who = ident(room)) {
    this.room = room;
    this.id = who.id;
    this.t0 = who.t;
    this.boot = rnd(4);
    this.born = now();
    this.me = me;
    this.cb = cb;
    this.peers = new Map();
    this.gone = new Map();
    this.n = 0;
    this.nap = 0; // how many times this phone fell asleep
    this.off = false; // asleep right now
    this.term = 0; // election number: a higher one always wins
    this.hid = null;
    this.keep = [];
    this.st = { tx: 0, txb: 0, rx: 0, rxb: 0, dtx: 0, dtxb: 0, drx: 0, drxb: 0 };
    const q = new URLSearchParams(location.search).get('mq');
    this.m = (q ? q.split(',') : BROKERS).map(u => {
      const m = new Mqtt(u, 'nv' + this.id, 'parukarka-navoditku/' + room, (t, b, m) => this.recv(t, b, m));
      m.sub('a2');
      m.sub('u-' + this.id);
      m.sub('a'); // friends with an old version of the page talk here
      m.calm = () => this.m && this.m.some(q => q !== m && q.good); // hurry only when nothing else works
      m.onok = () => {
        this.onl ||= now();
        this.hello();
      };
      return m;
    });
    this.lt = this.lh = this.lp = now();
    this.iv = setInterval(() => this.tick(), 350);
    this.vis = () => (document.hidden ? this.sleep() : this.woke());
    this.hide = () => this.sleep();
    this.show = () => this.woke();
    this.wire = () => {
      // wifi changed to mobile data or back: nothing under us is worth anything any more
      for (const m of this.m) m.kick();
      for (const p of this.peers.values()) this.redial(p, 300);
    };
    document.addEventListener('visibilitychange', this.vis);
    addEventListener('pagehide', this.hide);
    addEventListener('pageshow', this.show);
    addEventListener('online', this.wire);
    this.nc = navigator.connection;
    this.ty = this.nc && this.nc.type;
    this.ncf = () => {
      if (this.nc.type !== this.ty) this.wire();
      this.ty = this.nc.type;
    };
    this.nc && this.nc.addEventListener && this.nc.addEventListener('change', this.ncf);
    if (document.hidden) this.off = true;
  }
  // ---------- who is here ----------
  get online() {
    if (this.m.some(m => m.good)) return true;
    for (const p of this.peers.values()) if (this.live(p)) return true;
    return false;
  }
  live(p) {
    return !!(p && p.dc && p.dc.readyState === 'open' && p.hears && now() - p.dcAt < 2400);
  }
  awake(p) {
    if (typeof p === 'string') p = p === this.id ? { zz: this.off } : this.peers.get(p);
    return !!p && !p.zz;
  }
  get others() {
    let n = 0;
    for (const p of this.peers.values()) if (!p.zz) n++;
    return n;
  }
  // ---------- my own sleep ----------
  sleep() {
    if (this.off || this.closed) return;
    const n = ++this.n,
      o = { k: 'zzz', nap: this.nap };
    for (const p of this.peers.values()) if (p.rc && p.rc.readyState === 'open') this.dcSend(p.rc, JSON.stringify([n, o]));
    this.raw(o, null, true, n);
    this.off = true;
    this.offAt = now();
    this.nap++;
  }
  woke(ms) {
    if (this.closed || (!this.off && !ms)) return;
    const d = ms || now() - this.offAt;
    if (!this.off) this.nap++;
    this.off = false;
    this.lt = now();
    if (d > 2500) {
      // whoever ran the world meanwhile keeps it
      if (this.hid === this.id && this.others) this.hid = null;
      if (this.others) this.term = 0;
      // a socket that slept may look open and be dead, do not wait for it
      if (d > 7000) for (const m of this.m) m.kick();
      else for (const m of this.m) m.test = now();
      // give everybody a moment to be heard again before calling them asleep
      for (const p of this.peers.values()) {
        if (!p.zx) p.last = now() + 1200;
        this.redial(p, 1500);
      }
    }
    this.hello();
    this.cb.nap && this.cb.nap(d);
  }
  // ---------- heartbeat ----------
  tick() {
    const t = now(),
      gap = t - this.lt;
    this.lt = t;
    if (this.off) {
      if (!document.hidden) this.woke();
      return;
    }
    if (gap > 4000 && !document.hidden) return this.woke(gap);
    if (t - this.lh > 2000) this.hello();
    let relay = 0;
    const far = [];
    for (const [id, p] of this.peers) {
      const l = this.live(p);
      if (p.was && !l && !p.zz) this.resend(p, 4500);
      p.was = l;
      if (!p.zz && t - p.last > QUIET) this.doze(p, 0);
      if (p.zz && t - p.zz > FORGET) {
        this.drop(id);
        continue;
      }
      this.far(p, !l);
      if (!p.zz) {
        if (!l) relay++;
        if (!l) far.push(p);
        if (!l && this.id < id && t > (p.dialAt || 0)) this.rtc(p, true);
        if (l) p.tries = 0;
      }
    }
    // no signal: the others kept playing without me, so coming back is the same as waking up
    if (this.onl && !this.online) this.cut ||= t;
    else if (this.cut) {
      const d = t - this.cut;
      this.cut = 0;
      if (this.others) this.term = 0;
      this.cb.nap && this.cb.nap(d + 4000);
    }
    if (t - this.lp > 600) {
      this.lp = t;
      this.ping(relay);
    }
    for (const m of this.m) {
      if (m.ok && t - m.echo > 7500) m.kick();
      else if (m.test && t - m.test > 1500) {
        if (m.echo < m.test) m.kick();
        m.test = 0;
      } else if (!m.ok && m.w && t - m.born > 7000) m.kick();
    }
    this.route(far);
    this.elect(t);
  }
  ping(relay) {
    const t = now(),
      r = {};
    for (const p of this.peers.values()) if (p.pt) r[p.id] = [p.pt, t - p.ptAt];
    for (const p of this.peers.values())
      if (p.dc && p.dc.readyState === 'open' && !p.zz) this.dcSend(p.dc, JSON.stringify([0, { k: 'p', t, r: r[p.id] && { [p.id]: r[p.id] }, h: t - (p.dcAt || 0) < 2400 ? 1 : 0 }]));
    if (relay) this.raw({ k: 'p', t, r });
  }
  hello() {
    if (this.off || this.closed) return;
    this.lh = now();
    const z = [];
    for (const p of this.peers.values()) if (p.zz) z.push([p.id, p.me, p.t, Math.round((this.lh - p.zz) / 1000)]);
    this.raw({ k: 'hi', v: BUILD, me: this.me, t: this.t0, up: this.lh - this.born, nap: this.nap, h: [this.term, this.hid], bk: this.m.map(m => (m.good ? Math.round(m.rtt) : -1)), at: this.lh, z: z.length ? z : undefined });
  }
  doze(p, told) {
    if (told) p.zx = 1;
    if (p.zz) return;
    p.zz = now();
    this.cb.sleep && this.cb.sleep(p.id, p);
  }
  heard(p) {
    p.last = Math.max(p.last, now());
    if (p.zz && !p.zx) {
      const d = now() - p.zz;
      p.zz = 0;
      this.resend(p, Math.min(9000, d + QUIET + 1000));
      this.cb.wake && this.cb.wake(p.id, p, d);
    }
  }
  drop(id) {
    const p = this.peers.get(id);
    if (!p) return;
    this.peers.delete(id);
    this.gone.set(id, now());
    this.hang(p);
    this.far(p, 0);
    this.cb.leave(id, p);
  }
  // ---------- one phone runs the world ----------
  get host() {
    return this.isHost ? this.id : this.hid;
  }
  get isHost() {
    if (this.off) return false;
    return this.hid === this.id || !this.others;
  }
  elect(t) {
    const h = this.hid;
    if (h === this.id) return;
    const p = h && this.peers.get(h);
    if (p && !p.zz && t - p.last < HOSTQ) {
      this.noH = 0;
      return;
    }
    this.noH ||= t;
    // everybody quiet at once may mean that I am the one without a signal: claim nothing before a relay answers
    if (!this.others && (t - (this.onl || t) < 2500 || !this.m.some(m => m.ok && m.echo > this.noH))) return;
    const L = [{ t: this.t0, id: this.id }];
    for (const q of this.peers.values()) if (!q.zz && t - q.last < HOSTQ) L.push(q);
    L.sort((a, b) => a.t - b.t || (a.id < b.id ? -1 : 1));
    // the next in line at once, the others only when he keeps silent too
    if (t - this.noH < L.findIndex(q => q.id === this.id) * 900) return;
    this.reign(this.term + 1, this.id);
    this.hello();
  }
  reign(term, id) {
    if (!id || term < this.term || (term === this.term && this.hid && id >= this.hid)) return;
    const was = this.hid;
    this.term = term;
    this.hid = id;
    this.noH = 0;
    if (was !== id && this.cb.host && (was === this.id || id === this.id)) this.cb.host(id === this.id);
  }
  // ---------- sending ----------
  // state of bodies and people goes out many times a second and may get lost, everything else must arrive
  send(o, to = null) {
    if (this.off || this.closed) return;
    const fast = o.k === 's' || o.k === 'n',
      n = ++this.n,
      far = [];
    let s;
    if (!fast) {
      this.keep.push([n, now(), o, to]);
      if (this.keep.length > 160) this.keep.splice(0, 60);
    }
    for (const p of this.peers.values()) {
      if (p.zz || (to && p.id !== to)) continue;
      if (!this.live(p)) {
        far.push(p.id);
        continue;
      }
      s ||= JSON.stringify([n, o]);
      const c = !fast && p.rc && p.rc.readyState === 'open' ? p.rc : p.dc;
      if (!fast || c.bufferedAmount < 24000) this.dcSend(c, s);
    }
    if (!far.length) return;
    if (fast) {
      const b = te.encode(JSON.stringify([this.id, this.boot, n, o])),
        m = this.best,
        k = m && m.pub('f-' + this.id, b, 1);
      if (k) this.count(k);
      else for (const q of this.m) this.count(q.pub('f-' + this.id, b, 1));
    } else this.raw(o, to, false, n, to || far.length === this.others ? undefined : far);
  }
  dcSend(c, s) {
    try {
      c.send(s);
      this.st.dtx++;
      this.st.dtxb += s.length;
    } catch {}
  }
  count(b) {
    if (b) {
      this.st.tx++;
      this.st.txb += b;
    }
  }
  // over every relay at once, the receivers throw the copies away
  raw(o, to, force, n = ++this.n, only) {
    if ((this.off && !force) || this.closed) return;
    const b = te.encode(JSON.stringify(only ? [this.id, this.boot, n, o, only] : [this.id, this.boot, n, o]));
    for (const m of this.m) this.count(m.pub(to ? 'u-' + to : 'a2', b));
  }
  resend(p, ms) {
    const t = now();
    for (const [n, at, o, to] of this.keep) if (t - at < ms && (!to || to === p.id)) this.raw(o, p.id, false, n);
  }
  // the relay that is quickest for me and for everybody who has to use it
  route(far) {
    if (!far.length) return;
    let b = null,
      bc = 1e9;
    this.m.forEach((m, i) => {
      if (!m.good || now() - m.echo > 4500) return;
      let c = m.rtt / 2;
      for (const p of far) c = Math.max(c, m.rtt / 2 + (p.bk && p.bk[i] >= 0 ? p.bk[i] / 2 : 5000));
      if (m === this.best) c *= 0.75;
      if (c < bc) {
        bc = c;
        b = m;
      }
    });
    this.best = bc < 5000 ? b : null; // none in common: use them all
  }
  // listen to the quick messages of this one over the relay only while there is no direct path
  far(p, on) {
    if (!!p.sub === !!on) return;
    p.sub = on ? 1 : 0;
    for (const m of this.m) on ? m.sub('f-' + p.id) : m.unsub('f-' + p.id);
  }
  // ---------- receiving ----------
  recv(t, b, m) {
    this.st.rx++;
    this.st.rxb += b.length + t.length + 4;
    let d;
    try {
      d = JSON.parse(td.decode(b));
    } catch {
      return;
    }
    if (!Array.isArray(d)) return;
    if (t.endsWith('/a')) return this.oldPage(d);
    const [id, boot, n, o, only] = d;
    if (!o || typeof id !== 'string') return;
    if (id === this.id) {
      if (boot === this.boot) {
        const at = o.at || (o.k === 'p' && o.t);
        if (at) {
          const r = now() - at;
          m.echo = now();
          m.rtt += (r - m.rtt) * 0.3;
        }
      } else if (o.k === 'hi' && now() - this.born > 2500 && !this.off) this.twin(o, boot);
      return;
    }
    if (only && !only.includes(this.id)) return;
    this.take(id, boot, n, o, 0);
  }
  // the same id twice: the younger window becomes somebody else
  twin(o, boot) {
    const up = now() - this.born;
    if (up < o.up || (up === o.up && this.boot < boot)) {
      this.closed = 1;
      this.cb.twin && this.cb.twin();
    }
  }
  take(id, boot, n, o, direct) {
    let p = this.peers.get(id);
    if (!p) return o.k === 'hi' ? this.hi(id, boot, o) : undefined;
    if (boot && boot !== p.boot) {
      if (o.k !== 'hi') return; // a late word from before his reload
      return this.hi(id, boot, o);
    }
    if (n) {
      if (o.k === 's' || o.k === 'n') {
        const k = o.k === 's' ? 'fs' : 'fn';
        if (n <= (p[k] || 0) - (o.k === 'n' ? 5 : 0)) return;
        p[k] = Math.max(p[k] || 0, n);
      } else {
        if (p.seen.has(n)) return;
        p.seen.add(n);
        if (p.seen.size > 500) for (const q of [...p.seen].slice(0, 250)) p.seen.delete(q);
      }
    }
    if (p.zx && o.k !== 'hi') return; // sent before he fell asleep
    if (o.k !== 'zzz') this.heard(p);
    this.msg(id, o, p, direct);
  }
  hi(id, boot, o) {
    let p = this.peers.get(id);
    if (o.v > BUILD && this.cb.old) this.cb.old(o.v);
    if (!p) {
      this.gone.delete(id);
      p = { id, me: o.me, raw: o.me, t: o.t, last: now(), zz: 0, ice: [], seen: new Set(), boot, nap: o.nap || 0, bk: o.bk, v: o.v };
      this.peers.set(id, p);
      this.known(o);
      this.hello();
      this.cb.join(id, p);
      this.redial(p, 0);
      return;
    }
    const again = p.boot !== boot;
    if (!again && p.zx && o.nap <= p.nap) return; // an old copy from a slow relay
    if (again) {
      // reloaded: same person, new page
      p.boot = boot;
      p.seen = new Set();
      p.fs = p.fn = 0;
      p.ice = [];
      p.pt = 0;
      this.hang(p);
      this.redial(p, 0);
      this.hello();
    }
    const slept = p.zz ? now() - p.zz : 0,
      c = JSON.stringify(p.raw) !== JSON.stringify(o.me);
    if (o.nap !== p.nap) this.redial(p, 1500);
    p.nap = o.nap || 0;
    p.zx = 0;
    p.zz = 0;
    p.last = Math.max(p.last, now());
    p.t = o.t;
    p.bk = o.bk;
    p.v = o.v;
    p.raw = o.me;
    // until he has found his place again, he keeps the old one
    if (o.me.set || !p.me.set) p.me = o.me;
    this.known(o);
    if (slept) this.cb.wake && this.cb.wake(id, p, slept);
    if (c || again) this.cb.update(id, p, again);
  }
  // what others know: who runs the world and who sleeps
  known(o) {
    if (o.h && o.h[1]) this.reign(o.h[0], o.h[1]);
    for (const [id, me, t, s] of o.z || []) {
      if (id === this.id || this.peers.has(id) || now() - (this.gone.get(id) || 0) < 9e4) continue;
      const p = { id, me, raw: me, t, last: 0, zz: now() - s * 1000, ice: [], seen: new Set(), boot: '', nap: 0 };
      this.peers.set(id, p);
      this.cb.join(id, p);
    }
  }
  msg(id, o, p, direct) {
    switch (o.k) {
      case 'hi':
        return this.hi(id, p.boot, o);
      case 'bye':
        return this.drop(id);
      case 'zzz':
        if (o.nap >= p.nap) this.doze(p, 1);
        return;
      case 'p': {
        p.pt = o.t;
        p.ptAt = now();
        if (direct) p.hears = o.h;
        const r = o.r && o.r[this.id];
        if (r) {
          const d = Math.max(1, now() - r[0] - r[1]);
          if (d < 5000) p.rtt = p.rtt ? p.rtt + (d - p.rtt) * 0.25 : d;
        }
        return;
      }
      case 'sdp':
        return void this.sdp(p, o.d, o.s);
      case 'ice':
        if (p.pc && p.s === o.s && p.pc.remoteDescription) p.pc.addIceCandidate(o.c).catch(() => {});
        else p.ice.push([o.s, o.c]);
        return;
    }
    this.cb.msg(id, o, p);
  }
  // a friend still has the page from before this file: his version only shows names, so the name tells him what to do
  oldPage(d) {
    if (typeof d[1] !== 'number' || !d[2] || d[2].k !== 'hi' || now() - (this.oldAt || 0) < 3000) return;
    this.oldAt = now();
    const b = te.encode(JSON.stringify(['zz' + this.id, this.oldAt, { k: 'hi', me: { ...this.me, n: 'Načti stránku znovu', mate: null, mt: null, set: 1 }, t: 1, c: [] }]));
    for (const m of this.m) m.pub('a', b);
  }
  // ---------- direct path ----------
  redial(p, ms) {
    p.tries = 0;
    p.dialAt = now() + ms;
  }
  hang(p) {
    p.dc = p.rc = null;
    p.hears = 0;
    const pc = p.pc;
    p.pc = null;
    try {
      if (pc) {
        pc.onicecandidate = pc.ondatachannel = null;
        pc.close();
      }
    } catch {}
  }
  rtc(p, caller, s) {
    if (typeof RTCPeerConnection === 'undefined') return;
    this.hang(p);
    p.tries = (p.tries || 0) + 1;
    p.dialAt = now() + Math.min(60000, 5000 * 1.6 ** p.tries);
    p.s = s = s || rnd(5);
    let pc;
    try {
      pc = p.pc = new RTCPeerConnection({ iceServers: ICE });
    } catch {
      return;
    }
    pc.onicecandidate = e => e.candidate && this.raw({ k: 'ice', c: e.candidate.toJSON(), s }, p.id);
    const dc = c => {
      if (c.label === 'r') p.rc = c;
      else p.dc = c;
      c.onopen = () => this.ping(0);
      c.onmessage = e => pc === p.pc && this.fromDc(p, e.data);
    };
    if (caller) {
      dc(pc.createDataChannel('g', { ordered: false, maxRetransmits: 0 }));
      dc(pc.createDataChannel('r'));
      pc.createOffer()
        .then(o => pc.setLocalDescription(o))
        .then(() => this.raw({ k: 'sdp', d: pc.localDescription, s }, p.id))
        .catch(() => {});
    } else pc.ondatachannel = e => dc(e.channel);
  }
  fromDc(p, s) {
    this.st.drx++;
    this.st.drxb += s.length;
    p.dcAt = now();
    let d;
    try {
      d = JSON.parse(s);
    } catch {
      return;
    }
    this.take(p.id, 0, d[0], d[1], 1);
  }
  async sdp(p, d, s) {
    try {
      if (d.type === 'offer') this.rtc(p, false, s);
      const pc = p.pc;
      if (!pc || p.s !== s) return;
      await pc.setRemoteDescription(d);
      p.ice.splice(0).forEach(([q, c]) => q === s && pc.addIceCandidate(c).catch(() => {}));
      if (d.type === 'offer') {
        await pc.setLocalDescription(await pc.createAnswer());
        this.raw({ k: 'sdp', d: pc.localDescription, s }, p.id);
      }
    } catch {}
  }
  setMe(m) {
    this.me = m;
    this.hello();
  }
  // leaving for good, on purpose
  close(quiet) {
    if (!quiet && !this.closed) this.raw({ k: 'bye' }, null, true);
    this.closed = 1;
    clearInterval(this.iv);
    document.removeEventListener('visibilitychange', this.vis);
    removeEventListener('pagehide', this.hide);
    removeEventListener('pageshow', this.show);
    removeEventListener('online', this.wire);
    this.nc && this.nc.removeEventListener && this.nc.removeEventListener('change', this.ncf);
    for (const p of this.peers.values()) this.hang(p);
    setTimeout(() => this.m.forEach(m => m.close()), 200);
  }
}
export const roomCode = () => {
  const w = ['pivo', 'parek', 'bobek', 'voditko', 'bourak', 'knedlik', 'rizek', 'gulas', 'zizkov', 'kopec', 'pena', 'tlapka', 'cumak', 'ocas', 'obojek', 'haf'];
  return w[Math.floor(Math.random() * w.length)] + '-' + w[Math.floor(Math.random() * w.length)] + '-' + Math.floor(10 + Math.random() * 90);
};
