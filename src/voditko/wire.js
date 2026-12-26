// The taut leash as a wire across the path, and as a string for a parcel.
import * as T from 'three';
import { V3, clamp, dampA, wrap } from '../actors.js';
import { flatMat } from '../gfx.js';
import { toGeo, lin } from '../lp.js';
import { fx, every } from '../audio.js';
import { LEASHES } from '../leash.js';
import { sound } from './sound.js';
import { TXT, say } from './text.js';

const hyp = Math.hypot,
  LOOP = Math.PI * 2 * 1.05, // how far round after the first touch until he is a parcel
  TYPES = Object.keys(LEASHES),
  ON = ['vendor', 'sit', 'hare', 'boss', 'bookie'];

const up = V3(0, 1, 0),
  dir = V3();
const coilG = {};
function coilMesh(type) {
  coilG[type] ||= toGeo(
    q => {
      for (let i = 0; i < 4; i++) {
        const p = [];
        for (let k = 0; k <= 12; k++) {
          const a = (k / 12) * 6.283;
          p.push([Math.sin(a), (i - 1.5) * 0.12 + Math.sin(a + i * 2) * 0.03, Math.cos(a)]);
        }
        q.tube(p, 0.055, lin(LEASHES[type].c), [[0, 1]], { n: 5, ref: [0, 1, 0] });
      }
    },
    4,
    0.03,
  );
  const m = new T.Mesh(coilG[type], flatMat({ ns: '40.' }));
  m.layers.enable(2);
  m.frustumCulled = false;
  return m;
}

// a parcel hops towards wherever he was going, then goes over like a tree
function tiedOv(n, dt, g) {
  n.tiedT -= dt;
  if (n.tiedT <= 0) {
    g.untie(n);
    return false;
  }
  if (n.down > 0) return false;
  n.v = 0;
  n.pos.x += Math.sin(n.yaw) * 0.35 * dt;
  n.pos.z += Math.cos(n.yaw) * 0.35 * dt;
  g.W.collide(n.pos, n.r);
  if (n.tiedS - n.tiedT > 2.3 && !n.top) {
    n.top = 1;
    n.fall(Math.max(0.6, n.tiedT), Math.sin(n.yaw) * 1.4, Math.cos(n.yaw) * 1.4);
  }
  return true;
}
// somebody with a leash around him stops politely and waits what comes of it
function waitOv(n, dt, g) {
  if (g.time > n.waitT || n.down > 0) {
    n.ov = n.ovW || null;
    n.ovW = null;
    return false;
  }
  n.v = 0;
  return true;
}

export const wire = {
  // ---------- winding round somebody ----------
  tieable(n) {
    return n.a && n.down <= 0 && !n.x.tied && !n.latch && !(n.sunk > 0) && !n.carried && !ON.includes(n.type) && (!n.quad || n.type === 'potvora');
  },
  tieNear(o, r) {
    let b = null;
    for (const n of this.npcs) {
      const D = hyp(n.pos.x - o.pos.x, n.pos.z - o.pos.z);
      if (D < r && D > 0.5 && n.v < 1.1 && this.tieable(n)) {
        r = D;
        b = n;
      }
    }
    return b;
  },
  // follows the leash round one body; runs on every phone so that everybody sees the rope bend
  tieTrack(t, a, b, dt) {
    let g = t.tgt;
    if (!g) {
      t.tieK = 0;
      if (t.dog.x.hv || !(hyp(t.dog.vx, t.dog.vz) + hyp(t.owner.vx, t.owner.vz) > 0.7)) return;
      const dx = b.x - a.x,
        dz = b.z - a.z,
        L2 = dx * dx + dz * dz;
      if (L2 < 1) return;
      for (const n of this.npcs) {
        if (n.v > 1.1 || Math.abs(n.pos.x - a.x) > 9 || Math.abs(n.pos.z - a.z) > 9) continue;
        const q = ((n.pos.x - a.x) * dx + (n.pos.z - a.z) * dz) / L2;
        if (q < 0.08 || q > 0.92 || hyp(a.x + dx * q - n.pos.x, a.z + dz * q - n.pos.z) > 0.24 || !this.tieable(n)) continue;
        // a dog at full speed fells him, a trotting one winds him up
        if (t.dog.run === 2 && t.tens > 0) continue;
        const w = (e, p) => ((p.z - n.pos.z) * e.vx - (p.x - n.pos.x) * e.vz) / (hyp(p.x - n.pos.x, p.z - n.pos.z) ** 2 + 0.05),
          s = Math.sign(w(t.dog, b) - w(t.owner, a)) || 1;
        g = t.tgt = { n, s, w: 0, last: this.tieAng(n, a, b), ob: { x: n.pos.x, z: n.pos.z, r: 0.25 + (n.fat || 0) * 0.12, h: 2 } };
        break;
      }
      if (!g) return;
    }
    const n = g.n,
      an = this.tieAng(n, a, b);
    g.w += wrap(an - g.last) * g.s;
    g.last = an;
    g.ob.x = n.pos.x;
    g.ob.z = n.pos.z;
    if (g.w < -0.25 || !n.a || n.x.tied || n.down > 0 || hyp(n.pos.x - a.x, n.pos.z - a.z) > 12) {
      t.tgt = null;
      t.tieK = 0;
      t.leash.wraps.length = 0;
      return;
    }
    t.tieK = 3.14 + g.w;
    this.obs.push(g.ob);
    if (g.w > 0.7 && t.owner.mine && every('wait' + n.i, 0.5)) {
      if (this.simHost()) this.waitFor(n);
      else this.send({ k: 'voditko:wait', i: n.i });
    }
    const q = Math.floor(g.w / 1.6);
    if (q > (g.q || 0)) {
      g.q = q;
      sound.creak(clamp(g.w / LOOP), n.pos.x, n.pos.z);
    }
    if (g.w > LOOP && t.owner.mine) {
      t.tgt = null;
      t.leash.wraps.length = 0;
      this.tie(n, 6, t);
    }
  },
  tieAng(n, a, b) {
    return Math.atan2(b.x - n.pos.x, b.z - n.pos.z) - Math.atan2(a.x - n.pos.x, a.z - n.pos.z);
  },
  waitFor(n) {
    n.waitT = this.time + 0.9;
    if (n.ov === waitOv || n.type === 'potvora') return;
    n.ovW = n.ov;
    n.ov = waitOv;
  },
  // ---------- g.tie(target, seconds): anybody can be made into a parcel ----------
  tie(e, s = 6, t = this.team0) {
    if (!e || !e.x || e.x.tied) return false;
    const c = 1 + Math.max(0, TYPES.indexOf(t.lt));
    if (e.team) {
      if (!e.mine) this.send({ k: 'voditko:tiep', id: e.team.id, w: e.kind, s, c });
      else this.tiePlayer(e, s, c);
      return true;
    }
    if (this.simHost()) this.tieNpc(e, s, c);
    else {
      this.send({ k: 'voditko:tie', i: e.i, s, c });
      e.x.tied = c;
    }
    this.tieShow(e);
    if (t === this.team0) {
      this.earn(t, 20, null, 1);
      this.emit('tied', { n: e, t });
      say(this, e, TXT.tied, { chance: 0.7 });
    }
    return true;
  },
  tieShow(e) {
    sound.twang(0.6, e.pos.x, e.pos.z);
    fx('klik', { x: e.pos.x, z: e.pos.z });
    this.parts.dust(e.pos.x, e.pos.z, 8, this.dirt(e.pos), 1.3);
  },
  tieNpc(n, s, c) {
    n.x.tied = c;
    n.tiedT = n.tiedS = s;
    n.top = 0;
    if (n.ov === waitOv) n.ov = n.ovW || null;
    n.hon = null;
    // whoever was after you has other worries now
    if (n.type === 'cop') {
      this.wanted = null;
      n.st = 'walk';
    }
    if (n.type === 'potvora') return void setTimeout(() => this.untie(n), s * 1000);
    n.ovT = n.ov || null;
    n.ov = tiedOv;
  },
  untie(n) {
    delete n.x.tied;
    if (n.ov === tiedOv) n.ov = n.ovT || null;
    n.ovT = null;
  },
  // a friend lies there for three seconds at most and then has ten seconds of peace
  tiePlayer(e, s, c) {
    if (this.time < (e.tieIm || 0) || e.x.ko) return;
    s = Math.min(3, s);
    e.tieIm = this.time + s + 10;
    delete e.x.ski;
    if (e.a.mode === 'drag') e.a.setMode('stand');
    e.down = 0;
    this.fall(e, s, Math.sin(e.yaw) * 1.2, Math.cos(e.yaw) * 1.2);
    e.a.fallBack = false;
    e.x.tied = c;
    this.tieShow(e);
  },
  tiedStep(e) {
    if (e.down <= 0) delete e.x.tied;
  },
  // ---------- everybody sees the coils ----------
  coils() {
    const L = (this.vcoil ||= new Map()),
      show = e => {
        if (!e.x || !e.x.tied || !e.a) return;
        let m = L.get(e);
        if (!m) L.set(e, (m = coilMesh(TYPES[e.x.tied - 1] || 'klasika'))), this.scene.add(m);
        const r = e.a.rig,
          ix = e.a.ix,
          p = r.wp[0],
          q = r.wp[ix.Neck],
          k = 0.23 * (1 + (e.fat || 0) * 0.6);
        dir.subVectors(q, p);
        const l = dir.length() || 1;
        m.quaternion.setFromUnitVectors(up, dir.multiplyScalar(1 / l));
        m.position.copy(p).lerp(q, 0.58);
        m.scale.set(k, Math.max(0.5, l * 1.5), k * 0.85);
        m.on = this.frameN;
        if (!e.team && !e.quad) e.a.air = e.down > 0 ? 0 : Math.abs(Math.sin(this.time * 5.5 + e.i)) * 0.13;
      };
    for (const n of this.npcs) show(n);
    for (const e of this.ents) show(e);
    for (const [e, m] of L)
      if (m.on !== this.frameN) {
        m.removeFromParent();
        m.material.dispose();
        L.delete(e);
        if (e.a && !e.team) e.a.air = 0;
      }
  },

  // ---------- the wire ----------
  wire(t, r, a, b, dt) {
    const o = t.owner,
      d = t.dog,
      l = t.leash;
    if (!o.mine) return;
    // round his own master
    if (Math.abs(l.wind) > 7.4 && o.down <= 0 && !t.cart) {
      l.wind = 0;
      this.prog(t, 'zamotat');
      this.tie(o, 3, t);
    }
    if (r.stretch < -0.5 || r.P < 1.6 || d.x.hv) return;
    const W = l.wraps,
      so = hyp(o.vx, o.vz),
      sd = hyp(d.vx, d.vz);
    for (const n of this.npcs) {
      if (n.down > 0 || !n.a || n.latch || n.x.tied || (n.quad && n.type !== 'potvora') || ON.includes(n.type) || n.ov === waitOv || (n.wI || 0) > this.time) continue;
      if (Math.abs(n.pos.x - a.x) > 11 || Math.abs(n.pos.z - a.z) > 11) continue;
      const fast = n.v > 1.1,
        swept = (so > 3 || sd > 4.4) && r.stretch > -0.15;
      if (!fast && !swept) continue;
      let p = a;
      for (let i = 0; i <= W.length; i++) {
        const q = i < W.length ? W[i] : b,
          dx = q.x - p.x,
          dz = q.z - p.z,
          L = hyp(dx, dz) || 1,
          k = ((n.pos.x - p.x) * dx + (n.pos.z - p.z) * dz) / (L * L);
        // not right at the hand or at the collar
        if (k * L > (i ? 0 : 0.5) && (1 - k) * L > (i === W.length ? 0.5 : 0) && hyp(p.x + dx * k - n.pos.x, p.z + dz * k - n.pos.z) < 0.26 + n.v * 0.02) {
          this.wireHit(t, n);
          break;
        }
        p = q;
      }
    }
  },
  wireHit(t, n) {
    const o = t.owner,
      d = t.dog;
    n.wI = this.time + 1.4;
    // twice is enough, the third time he steps over it without a word
    if (n.type !== 'potvora' && (n.wN = (n.wN || 0) + 1) > 2 && n.type !== 'kuryr') {
      n.hopT = 0.5;
      n.wN = 1;
      return;
    }
    if (n.type === 'kuryr' && n.v > 4 && !this.grip(o) && !this.grip(d) && !t.tow) return this.towOn(t, n);
    const c = (t.ch = this.time - (t.chT ?? -99) < 5 ? (t.ch || 0) + 1 : 1);
    t.chT = this.time;
    sound.twang(0.8, n.pos.x, n.pos.z, t.lt === 'kotva');
    t.leash.pluck(1);
    const s = Math.sin(n.yaw) * n.v,
      k = Math.cos(n.yaw) * n.v;
    this.hurt(n, { id: 'voditko', leash: 1, dmg: 10 + n.v * 2, x: n.pos.x, z: n.pos.z, vx: s * 1.15, vy: 2.2, vz: k * 1.15, by: d });
    if (n.type === 'kuryr') this.crash(n);
    // both ends feel it, the one who does not hold is moved
    for (const e of [o, d])
      if (e.mine && !this.grip(e)) {
        e.vx += s * 0.35;
        e.vz += k * 0.35;
      }
    if (c > 1) this.earn(t, 10 * c, null, 1);
    this.record && this.record('domino', c, o);
    this.emit('trip', { n, t, k: c });
  },

  // ---------- nobody was holding: the scooter takes both of you along ----------
  towOn(t, n, quiet) {
    t.tow = { n, T: 3.4, t: 0 };
    sound.twang(1, n.pos.x, n.pos.z);
    fx('svist', { x: n.pos.x, z: n.pos.z });
    if (!quiet) this.send({ k: 'voditko:tow', i: n.i });
    this.emit('vlek', { t, e: t.owner, n });
  },
  towStep(t, dt) {
    const w = t.tow,
      n = w.n;
    w.t += dt;
    t.tens = 1.2;
    const held = this.grip(t.owner) || this.grip(t.dog);
    if (n.down > 0 || !n.a || w.t > w.T) return this.towOff(t);
    // somebody dug his heels in: the scooter stops, its rider does not
    if (held && w.t > 0.25 && (t.owner.mine ? 1 : 0)) {
      this.towOff(t);
      this.send({ k: 'voditko:tow0' });
      sound.twang(1, n.pos.x, n.pos.z);
      this.hurt(n, { id: 'voditko', leash: 1, dmg: 24, x: n.pos.x, z: n.pos.z, vx: Math.sin(n.yaw) * 8, vy: 3, vz: Math.cos(n.yaw) * 8, by: t.dog });
      this.crash(n);
      this.earn(t, 40, null, 1);
      this.emit('trip', { n, t, k: 1, tow: w.t });
    }
  },
  towOff(t) {
    t.tow = null;
    if (t.dog.mine) this.rugOff(t.dog);
  },
  towBody(e, side, dt) {
    const w = e.team.tow,
      n = w.n,
      s = Math.sin(n.yaw),
      c = Math.cos(n.yaw),
      x = n.pos.x - s * 2.1 + c * side * (0.55 + Math.sin(w.t * 5 + side) * 0.25),
      z = n.pos.z - c * 2.1 - s * side * (0.55 + Math.sin(w.t * 5 + side) * 0.25);
    let vx = (x - e.pos.x) * 6,
      vz = (z - e.pos.z) * 6;
    const S = hyp(vx, vz),
      m = Math.min(1, 11 / (S || 1));
    e.vx = vx *= m;
    e.vz = vz *= m;
    e.down = 0;
    e.run = 0;
    if (e.kind === 'owner') e.a.setMode('drag');
    else e.x.vl = e.x.lez = 1;
    e.pos.x += vx * dt;
    e.pos.z += vz * dt;
    if (e.air <= 0 && every('twh' + e.kind + e.team.id, 0.42)) {
      e.vy = 1.5;
      e.air = 0.02;
    }
    this.fly(e, dt);
    this.W.collide(e.pos, e.sizeR, 1);
    e.pos.y = this.W.height(e.pos.x, e.pos.z);
    e.yaw = dampA(e.yaw, n.yaw, 9, dt);
    e.sp = S * m;
    e.v = e.kind === 'owner' ? e.sp : 0;
    this.rideDust(e, Math.max(1.6, e.sp), 0);
    if (e.kind === 'owner') this.ramp(e, e.sp);
    return true;
  },
  // ---------- small things on every phone ----------
  hops(dt) {
    for (const n of this.npcs)
      if (n.hopT > 0 && n.a) {
        n.hopT -= dt;
        n.a.air = n.hopT > 0 ? Math.sin((n.hopT / 0.5) * Math.PI) * 0.4 : 0;
      }
  },
};
