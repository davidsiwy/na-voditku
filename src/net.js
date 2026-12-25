// Party play without a server: rooms meet on public MQTT relays, then talk directly over WebRTC when possible.
const te = new TextEncoder(),
  td = new TextDecoder();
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
  constructor(url, id, topic, on) {
    this.url = url;
    this.id = id;
    this.topic = topic;
    this.on = on;
    this.ok = false;
    this.dead = false;
    this.open();
  }
  open() {
    if (this.dead) return;
    let w;
    try {
      w = new WebSocket(this.url, 'mqtt');
    } catch {
      return;
    }
    this.w = w;
    w.binaryType = 'arraybuffer';
    this.buf = new Uint8Array(0);
    w.onopen = () => w.send(pkt(0x10, [...str('MQTT'), 4, 2, 0, 40, ...str(this.id + Math.random().toString(36).slice(2, 6))]));
    w.onmessage = e => this.data(new Uint8Array(e.data));
    w.onclose = () => {
      this.ok = false;
      clearInterval(this.pi);
      if (!this.dead) setTimeout(() => this.open(), 2500 + Math.random() * 2500);
    };
    w.onerror = () => {
      try {
        w.close();
      } catch {}
    };
  }
  data(d) {
    const b = new Uint8Array(this.buf.length + d.length);
    b.set(this.buf);
    b.set(d, this.buf.length);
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
      this.w.send(pkt(0x82, [0, 1, ...str(this.topic + '/#'), 0]));
      this.pi = setInterval(() => {
        if (this.w.readyState === 1) this.w.send(new Uint8Array([0xc0, 0]));
      }, 25000);
    } else if (t === 9) {
      this.ok = true;
      this.onok && this.onok();
    } else if (t === 3) {
      const n = (p[0] << 8) | p[1];
      this.on(td.decode(p.subarray(2, 2 + n)), p.subarray(2 + n));
    }
  }
  pub(sub, bytes) {
    if (this.ok && this.w.readyState === 1) {
      const t = str(this.topic + '/' + sub),
        b = new Uint8Array(t.length + bytes.length);
      b.set(t);
      b.set(bytes, t.length);
      const L = len(b.length),
        f = new Uint8Array(1 + L.length + b.length);
      f[0] = 0x30;
      f.set(L, 1);
      f.set(b, 1 + L.length);
      this.w.send(f);
    }
  }
  close() {
    this.dead = true;
    clearInterval(this.pi);
    try {
      this.w.close();
    } catch {}
  }
}
export const BROKERS = ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt', 'wss://test.mosquitto.org:8081/mqtt'];
export class Net {
  constructor(room, me, cb) {
    this.room = room;
    this.id = Math.random().toString(36).slice(2, 8);
    this.me = me;
    this.cb = cb;
    this.peers = new Map();
    this.seen = new Map();
    this.n = 0;
    this.t0 = Date.now();
    const q = new URLSearchParams(location.search).get('mq');
    this.m = (q ? [q] : BROKERS).map(u => {
      const m = new Mqtt(u, 'pvk' + this.id, 'parukarka-navoditku/' + room, (t, b) => this.recv(t, b));
      m.onok = () => this.hello();
      return m;
    });
    this.iv = setInterval(() => this.beat(), 2000);
    addEventListener('pagehide', (this.bye = () => this.send({ k: 'bye' }, null, true)));
  }
  get online() {
    return this.m.some(m => m.ok);
  }
  raw(o, to, only) {
    this.n++;
    const b = te.encode(JSON.stringify(only ? [this.id, this.n, o, only] : [this.id, this.n, o]));
    const s = to || 'a';
    for (const m of this.m) m.pub(s, b);
  }
  live(p) {
    return !!(p && p.dc && p.dc.readyState === 'open');
  }
  hello() {
    this.raw({ k: 'hi', me: this.me, t: this.t0, c: [...this.peers.values()].filter(p => this.live(p)).map(p => p.id) });
  }
  beat() {
    this.hello();
    const now = Date.now();
    for (const [id, p] of this.peers) {
      if (now - p.last > 9000) {
        this.drop(id);
        continue;
      }
      if (this.id > id) continue;
      if (this.live(p) && (p.c || []).includes(this.id)) p.bad = 0;
      else if ((p.bad = (p.bad || 0) + 1) > 4 && (p.tries = p.tries || 0) < 5) {
        p.bad = 0;
        p.tries++;
        this.rtc(p, true);
      }
    }
  }
  drop(id) {
    const p = this.peers.get(id);
    if (!p) return;
    this.peers.delete(id);
    try {
      p.pc && p.pc.close();
    } catch {}
    this.cb.leave(id, p);
  }
  // state and events: direct channel when open, relay otherwise
  send(o, to = null, relay = false) {
    const l = to ? [to] : [...this.peers.keys()];
    const r = [];
    const s = JSON.stringify(o);
    const fast = o.k === 's' || o.k === 'n';
    for (const id of l) {
      const p = this.peers.get(id);
      if (p && p.dc && p.dc.readyState === 'open' && !relay) {
        const c = !fast && p.rc && p.rc.readyState === 'open' ? p.rc : p.dc;
        if (c.bufferedAmount < (fast ? 60000 : 1e6)) c.send(s);
      } else if (to) this.raw(o, to);
      else r.push(id);
    }
    if (r.length) this.raw(o, null, r.length === l.length ? undefined : r);
  }
  recv(t, b) {
    const sub = t.slice(t.lastIndexOf('/') + 1);
    if (sub !== 'a' && sub !== this.id) return;
    let d;
    try {
      d = JSON.parse(td.decode(b));
    } catch {
      return;
    }
    const [id, n, o, only] = d;
    if (id === this.id || (only && !only.includes(this.id))) return;
    const s = this.seen.get(id) || this.seen.set(id, []).get(id);
    if (s.includes(n)) return;
    s.push(n);
    if (s.length > 80) s.splice(0, 40);
    const p = this.peers.get(id);
    if (p) p.last = Date.now();
    this.msg(id, o);
  }
  msg(id, o) {
    let p = this.peers.get(id);
    if (o.k === 'hi') {
      if (!p) {
        p = { id, me: o.me, t: o.t, c: o.c, last: Date.now(), ice: [] };
        this.peers.set(id, p);
        this.hello();
        this.cb.join(id, p);
        if (this.id < id) this.rtc(p, true);
      } else {
        const c = JSON.stringify(p.me) !== JSON.stringify(o.me);
        p.me = o.me;
        p.c = o.c;
        if (c) this.cb.update(id, p);
      }
      return;
    }
    if (!p) return;
    if (o.k === 'bye') return this.drop(id);
    if (o.k === 'sdp') return this.sdp(p, o.d, o.s);
    if (o.k === 'ice') {
      if (p.pc && p.s === o.s && p.pc.remoteDescription) p.pc.addIceCandidate(o.c).catch(() => {});
      else p.ice.push([o.s, o.c]);
      return;
    }
    this.cb.msg(id, o, p);
  }
  rtc(p, caller, s) {
    if (typeof RTCPeerConnection === 'undefined') return;
    if (p.pc)
      try {
        p.pc.onicecandidate = p.pc.ondatachannel = null;
        p.pc.close();
      } catch {}
    p.dc = p.rc = null;
    p.s = s = s || Math.random().toString(36).slice(2, 7);
    const pc = (p.pc = new RTCPeerConnection({ iceServers: [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun.cloudflare.com:3478'] }] }));
    pc.onicecandidate = e => e.candidate && this.raw({ k: 'ice', c: e.candidate.toJSON(), s }, p.id);
    const dc = c => {
      if (c.label === 'r') p.rc = c;
      else p.dc = c;
      c.onmessage = e => {
        p.last = Date.now();
        try {
          this.msg(p.id, JSON.parse(e.data));
        } catch {}
      };
    };
    if (caller) {
      dc(pc.createDataChannel('g', { ordered: false, maxRetransmits: 1 }));
      dc(pc.createDataChannel('r'));
      pc.createOffer()
        .then(o => pc.setLocalDescription(o))
        .then(() => this.raw({ k: 'sdp', d: pc.localDescription, s }, p.id))
        .catch(() => {});
    } else pc.ondatachannel = e => dc(e.channel);
  }
  async sdp(p, d, s) {
    try {
      if (d.type === 'offer') this.rtc(p, false, s);
      if (!p.pc || p.s !== s) return;
      await p.pc.setRemoteDescription(d);
      p.ice.splice(0).forEach(([q, c]) => q === s && p.pc.addIceCandidate(c).catch(() => {}));
      if (d.type === 'offer') {
        await p.pc.setLocalDescription(await p.pc.createAnswer());
        this.raw({ k: 'sdp', d: p.pc.localDescription, s }, p.id);
      }
    } catch {}
  }
  get host() {
    let b = [this.t0, this.id];
    for (const p of this.peers.values()) if (p.t < b[0] || (p.t === b[0] && p.id < b[1])) b = [p.t, p.id];
    return b[1];
  }
  get isHost() {
    return this.host === this.id;
  }
  setMe(m) {
    this.me = m;
    this.hello();
  }
  close() {
    this.bye();
    clearInterval(this.iv);
    removeEventListener('pagehide', this.bye);
    for (const p of this.peers.values())
      try {
        p.pc && p.pc.close();
      } catch {}
    setTimeout(() => this.m.forEach(m => m.close()), 200);
  }
}
export const roomCode = () => {
  const w = ['pivo', 'parek', 'bobek', 'voditko', 'bourak', 'knedlik', 'rizek', 'gulas', 'zizkov', 'kopec', 'pena', 'tlapka', 'cumak', 'ocas', 'obojek', 'haf'];
  return w[Math.floor(Math.random() * w.length)] + '-' + w[Math.floor(Math.random() * w.length)] + '-' + Math.floor(10 + Math.random() * 90);
};
