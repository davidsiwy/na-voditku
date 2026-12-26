// HEJ RUP. One beat for both, no bar on the screen: a ring closes on ACT, a drum, two bodies and a growing mound.
// The dog's teeth alone get a find worth having to 60 %, the rest moves only when both heave on the same beat.
// The phone of the dog computes it (g.tug), the owner sends his heaves. Everybody sees d.x.hv = how far out it is.
import * as T from 'three';
import { V3, clamp } from '../actors.js';
import { flatMat } from '../gfx.js';
import { toGeo, lin } from '../lp.js';
import { fx, every, audio } from '../audio.js';
import { findMesh } from '../finds.js';
import { FINDS } from '../data.js';
import { sound } from './sound.js';

const BEAT = 0.86, // seconds
  WIN = 0.17, // how far off the beat is still good
  CAP = 0.6;
const hyp = Math.hypot;

let moundG, moundM;
function moundMesh() {
  moundG ||= toGeo(
    q => {
      for (let i = 0; i < 9; i++) {
        const a = i * 2.4,
          r = i ? 0.24 + (i % 3) * 0.06 : 0;
        q.ico([Math.sin(a) * r, 0.02 + (i ? 0 : 0.1), Math.cos(a) * r], [0.2, 0.15, 0.2], lin(i % 3 ? 0x5a3f24 : 0x6d7f35), [[0, 1]], { d: 1, wob: 0.25, s: i });
      }
    },
    5,
    0.06,
  );
  const m = new T.Mesh(moundG, (moundM ||= flatMat({ ns: '30.' })));
  m.layers.enable(2);
  m.frustumCulled = false;
  return m;
}

export const heave = {
  // ---------- start ----------
  startTug(e, o) {
    if (this.tug) return;
    if (o.foe || !(o.spot || o.haul || o.big)) return this.v0_startTug(e, o);
    const t = e.team,
      hard = o.f ? o.f[3] : o.hard || 0;
    e.v = e.vx = e.vz = 0;
    e.run = 0;
    e.a.spin = 0;
    // junk comes out by itself, a find worth having needs two
    this.tug = { e, z: 0.5, v: 0, tg: 0.5, tv: 0, w: 0.2, p: 0.24, t: 0, idle: 0, miss: 0, last: {}, hard, solo: !o.big && !o.haul && hard < 1, x0: e.pos.x, z0: e.pos.z, ...o, hv: 1 };
    e.x.hv = 0.24;
    t.hv0 = this.time;
    this.send({ k: 'voditko:h0', p: 0 });
    fx('kousnuti', { x: e.pos.x, z: e.pos.z });
    audio.cool.ctx = 0;
  },
  // where in the beat we are, 0 = RUP
  beatOf(t) {
    return (((this.time - (t.hv0 ?? 0)) / BEAT) % 1 + 1) % 1;
  },
  // may this body heave now? The owner needs the leash in his hand, or his hands on the dog
  canHeave(e) {
    const t = e.team,
      d = t.dog;
    if (!d.x.hv || e.down > 0 || e.x.ko || e.x.tied) return false;
    return e === d || (e.a.mode === 'stand' && (t.on || e.dist(d) < 2.4));
  },

  // ---------- one press ----------
  heaveTap(e) {
    const t = e.team;
    if (!this.canHeave(e) || this.time - (e.hvL ?? -9) < 0.3) return;
    e.hvL = this.time;
    const p = this.beatOf(t),
      ok = Math.min(p, 1 - p) * BEAT < WIN;
    this.heaveBody(e, ok);
    this.send({ k: 'voditko:h', w: e.kind, ok: ok ? 1 : 0 });
    this.heaveDo(t, e.kind, ok);
  },
  // the body answers at once, on both phones
  heaveBody(e, ok) {
    const t = e.team,
      d = t.dog,
      o = t.owner,
      s = Math.sin(d.yaw),
      c = Math.cos(d.yaw);
    if (ok) {
      e.hvT = 0.34;
      sound.creak(clamp(d.x.hv || 0), d.pos.x, d.pos.z);
      if (e === o && o.mine) {
        const D = o.dist(d) || 1;
        o.brace = 0.4;
        o.vx += ((o.pos.x - d.pos.x) / D) * 1.5;
        o.vz += ((o.pos.z - d.pos.z) / D) * 1.5;
        o.yaw = Math.atan2(d.pos.x - o.pos.x, d.pos.z - o.pos.z);
      }
      e.a.do && e.a.do('tahni', 0.42);
      const p = d.fwd(0.62);
      this.parts.burst(p, 5, [0.36, 0.24, 0.13], { v: 1.4, up: 2.4, s: 0.05 });
      return;
    }
    fx('spatne', { x: e.pos.x, z: e.pos.z, vol: 0.35 });
    if (e === o) {
      // pulled into nothing: he flies over his own heels
      if (!o.mine) return;
      const D = o.dist(d) || 1,
        ux = (o.pos.x - d.pos.x) / D,
        uz = (o.pos.z - d.pos.z) / D;
      this.fall(o, 0.95, ux * 2.6, uz * 2.6);
      o.a.fallBack = true;
      o.yaw = Math.atan2(-ux, -uz);
      o.air = 0.08;
      o.vy = 2.3;
    } else {
      d.yk = 0.35;
      if (d.mine) d.pos.x -= s * 0.12, (d.pos.z -= c * 0.12);
    }
  },
  // the phone that owns the tug counts
  heaveDo(t, w, ok) {
    const g = this.tug;
    if (!g || !g.hv || g.e.team !== t) return;
    g.idle = 0;
    if (!ok) {
      g.p -= w === 'dog' ? 0.06 : 0.04;
      if (w === 'dog' && ++g.miss > 3) g.p = 0;
      return;
    }
    if (w === 'dog') g.miss = 0;
    const k = g.haul || g.big ? 0.075 : 0.14 - g.hard * 0.012,
      two = this.time - (g.last[w === 'dog' ? 'owner' : 'dog'] ?? -9) < 0.5,
      cap = g.solo ? 1 : CAP;
    g.last[w] = this.time;
    if (two) {
      g.p += k * 1.3;
      g.duo = (g.duo || 0) + 1;
      this.shake(0.12, g.e);
    } else if (g.p < cap) g.p = Math.min(cap, g.p + (w === 'dog' ? k : k * 0.5));
    else if (w === 'dog') {
      // it only creaks. A robot dog gives up after a while
      g.wait = (g.wait || 0) + 1;
      if (g.wait > 14 && g.e.ctl === 'bot') this.heaveEnd(g, 0, 1);
    }
  },

  // ---------- every frame on the dog's phone ----------
  tugStep(dt) {
    const g = this.tug;
    if (!g) return;
    if (!g.hv) return this.v0_tugStep(dt);
    const e = g.e,
      t = e.team;
    g.t += dt;
    g.idle += dt;
    if (g.idle > 2) g.p -= dt * 0.08;
    // hanging by the teeth: he shakes, and every heave throws him back a little
    e.v = e.vx = e.vz = 0;
    const j = e.hvT > 0 ? Math.sin((e.hvT / 0.34) * Math.PI) * 0.22 : 0;
    e.pos.x = g.x0 - Math.sin(e.yaw) * j;
    e.pos.z = g.z0 - Math.cos(e.yaw) * j;
    if (!e.a.actn || e.a.actn === 'eat') {
      e.a.do('eat', 0.5);
      e.a.actT = 0.25;
    }
    e.yaw += Math.sin(this.time * 23) * 0.03 * (1 + g.p);
    // the stick for a while without ACT = he lets go and leaves
    const I = this.ui.in,
      m = e === this.me && !I.act ? hyp(I.x, I.y) : 0;
    g.away = m > 0.5 ? (g.away || 0) + dt : 0;
    if (every('hvs', 5)) this.send({ k: 'voditko:h0', p: this.beatOf(t) });
    if (g.away > 0.6) return this.heaveEnd(g, 0, 1);
    if (g.p >= 1) return this.heaveEnd(g, 1);
    if (g.p <= 0) return this.heaveEnd(g, 0);
    e.x.hv = Math.max(0.05, Math.round(g.p * 50) / 50);
  },
  heaveEnd(g, won, left) {
    const e = g.e,
      t = e.team,
      p = e.fwd(0.62);
    this.tug = null;
    delete e.x.hv;
    audio.cool.ctx = 0;
    if (!won) {
      if (g.done) g.done(false);
      if (left) return;
      fx('spatne');
      this.trip_(e);
      return;
    }
    const yaw = e.yaw;
    g.done ? g.done(true) : this.found(e, g);
    // out it goes: both fly backwards, the thing lands on somebody
    const q = { x: p.x, z: p.z, yaw, big: g.big || g.haul ? 1 : 0, f: g.f && !g.haul ? g.f[0] : 0, i: 0 };
    const n = g.f && g.hard > 0 && this.npcs.filter(n => n.a && n.down <= 0 && !n.x.tied && n.type !== 'potvora' && hyp(n.pos.x - p.x, n.pos.z - p.z) < 11 && hyp(n.pos.x - p.x, n.pos.z - p.z) > 1.6).sort((a, b) => hyp(a.pos.x - p.x, a.pos.z - p.z) - hyp(b.pos.x - p.x, b.pos.z - p.z))[0];
    if (n) q.i = n.i;
    this.send({ k: 'voditko:pop', ...q });
    this.popShow(t, q);
    this.emit('pop', { t, e, f: g.f, big: q.big, haul: g.haul, x: p.x, z: p.z });
  },
  popShow(t, q) {
    const o = t.owner,
      d = t.dog,
      s = Math.sin(q.yaw),
      c = Math.cos(q.yaw),
      y = this.W.height(q.x, q.z);
    sound.cork(q.big, q.x, q.z);
    this.parts.burst(V3(q.x, y + 0.1, q.z), 22, [0.36, 0.24, 0.13], { v: 3, up: 5, s: 0.07 });
    this.decals.add(q.x, q.z, 0.5, [0.2, 0.13, 0.08], 0.8, 40);
    this.shake(0.4, d);
    if (d.mine) {
      if (d.down <= 0) this.trip_(d);
      d.a.tumN = -2;
      d.vx = -s * 4.6;
      d.vz = -c * 4.6;
      d.vy = 4;
      d.air = 0.1;
    }
    if (o.mine && o.down <= 0 && o.dist(d) < 8) {
      const D = o.dist(d) || 1,
        ux = (o.pos.x - d.pos.x) / D,
        uz = (o.pos.z - d.pos.z) / D;
      this.fall(o, 1.35, ux * 5, uz * 5);
      o.a.fallBack = true;
      o.yaw = Math.atan2(-ux, -uz);
      o.air = 0.1;
      o.vy = 3.9;
    }
    const n = q.i && this.npcBy(q.i);
    if (n && q.f) this.popThing(q, n, t);
  },
  // the find flies in an arc and hits a bystander on the head, then it lies in the bag as always
  popThing(q, n, t) {
    const f = FINDS.find(f => f[0] === q.f);
    if (!f) return;
    const m = findMesh(f, 0);
    this.scene.add(m);
    (this.vfly ||= []).push({ m, x: q.x, z: q.z, y: this.W.height(q.x, q.z) + 0.3, n, t: 0, T: 0.55 + hyp(n.pos.x - q.x, n.pos.z - q.z) * 0.055, team: t, pays: t.dog.mine });
  },
  flyThings(dt) {
    const L = this.vfly;
    if (!L || !L.length) return;
    for (const f of [...L]) {
      f.t += dt;
      const k = f.t / f.T,
        n = f.n;
      if (!f.hit) {
        const hy = n.pos.y + (n.quad ? 0.6 : 1.55);
        f.m.position.set(f.x + (n.pos.x - f.x) * k, f.y + (hy - f.y) * k + Math.sin(Math.min(1, k) * Math.PI) * (1.2 + f.T), f.z + (n.pos.z - f.z) * k);
        f.m.rotation.set(f.t * 9, f.t * 5, 0);
        if (k < 1) continue;
        f.hit = 1;
        f.vy = 2.2;
        const D = hyp(n.pos.x - f.x, n.pos.z - f.z) || 1;
        f.vx = (n.pos.x - f.x) / D;
        f.vz = (n.pos.z - f.z) / D;
        if (f.pays) this.hurt(n, { id: 'nalez', dmg: 12, x: f.x, z: f.z, vx: f.vx * 3, vy: 2, vz: f.vz * 3, by: f.team.dog });
        fx('bowling', { x: n.pos.x, z: n.pos.z });
      } else {
        f.vy -= 11 * dt;
        f.m.position.x += f.vx * dt;
        f.m.position.z += f.vz * dt;
        f.m.position.y = Math.max(this.W.height(f.m.position.x, f.m.position.z) + 0.05, f.m.position.y + f.vy * dt);
        if (f.t < f.T + 1.6) continue;
        f.m.removeFromParent();
        L.splice(L.indexOf(f), 1);
      }
    }
  },

  // ---------- every frame on every phone: drum, ring, mound ----------
  heaveShow(t, dt) {
    const d = t.dog,
      hv = d.x.hv;
    for (const e of [t.owner, d]) e.hvT = Math.max(0, (e.hvT || 0) - dt);
    if (!hv) {
      if (t.mound) t.mound.visible = false;
      if (t.hvR) {
        t.hvR = 0;
        this.ui.hej(null);
      }
      t.hvP = undefined;
      return;
    }
    if (t.hvP === undefined && !d.mine && t !== this.team0) t.hv0 = this.time;
    const p = this.beatOf(t),
      o = t.hvP ?? p;
    t.hvP = p;
    const b = d.fwd(0.62);
    if (p < o) sound.beat(1, b.x, b.z, hv);
    else if (o < 0.5 && p >= 0.5) sound.beat(0, b.x, b.z, hv);
    if (!t.mound) this.scene.add((t.mound = moundMesh()));
    const m = t.mound,
      k = 0.45 + hv * 0.95 + (p < 0.16 ? 0.12 : 0);
    m.visible = hyp(b.x - this.cam.p.x, b.z - this.cam.p.z) < 60;
    m.position.set(b.x, this.W.height(b.x, b.z) - 0.06, b.z);
    m.scale.set(k, k * (0.5 + hv), k);
    m.rotation.y = Math.sin(this.time * 31) * 0.05 * hv;
    // the ring closes on the button of whoever can heave
    if (t !== this.team0) return;
    const can = this.canHeave(this.me);
    if (can) this.ui.hej(p);
    else if (t.hvR) this.ui.hej(null);
    t.hvR = can;
  },
};
