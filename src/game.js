// Core loop: bodies, leash forces, camera, needs, missions, networking.
import * as T from 'three';
import { U, Q } from './gfx.js';
import { Biped, Quad, V3, G, clamp, lerp, damp, dampA, wrap, smooth } from './actors.js';
import { Leash, LEASHES, mug } from './leash.js';
import { Particles, Decals, item } from './bits.js';
import { OWNERS, DOGMEN, REALDOGS, dress } from './roster.js';
import { L, MISS, GOAL, FINDS } from './data.js';
import { populate, Npc } from './npc.js';
import * as A from './audio.js';
import { play } from './play.js';
import { bots } from './bots.js';
import { crew } from './crew.js';
import { guide } from './guide.js';
import { dogfun } from './dogfun.js';
import { quest, newQ } from './quest.js';
import { coop } from './coop.js';
import { mods } from './mods.js';
import { rng } from './lp.js';
const hyp = Math.hypot,
  pick = a => a[Math.floor(Math.random() * a.length)];
const { fx, sample, every } = A;
export const ownerDef = (id, l) => dress(OWNERS.find(o => o.id === id) || OWNERS[0], l);
export const dogDef = (id, l) => {
  const h = DOGMEN.find(o => o.id === id);
  if (h) return dress(h, l);
  const r = REALDOGS.find(o => o.id === id) || REALDOGS[0];
  return { breed: r.breed, name: r.name };
};
class Ent {
  constructor(g, kind, def, team) {
    this.g = g;
    this.kind = kind;
    this.def = def;
    this.team = team;
    this.pos = V3();
    this.yaw = 0;
    this.v = 0;
    this.vx = this.vz = 0;
    this.in = { x: 0, z: 0, m: 0, run: false };
    this.drunk = 0;
    this.fat = 0;
    this.tired = 0;
    this.combo = 0;
    this.run = 0;
    this.down = 0;
    this.ctl = 'bot';
    this.ph = Math.random() * 9;
    this.pee = 0.35;
    this.poo = 0.2;
    this.air = 0;
    this.vy = 0;
    this.trip = null;
    this.x = {}; // extra state shared with the other phones: small flags and numbers only
    this.b = {};
    this.a = kind === 'owner' ? new Biped(def) : new Quad(def);
    this.a.beer = kind === 'owner';
    g.scene.add(this.a.mesh);
    this.a.onStep = (i, p) => g.step(this, i, p);
    this.sizeR = kind === 'owner' ? 0.27 : def.breed ? 0.26 : 0.34;
  }
  fwd(d = 1) {
    return V3(this.pos.x + Math.sin(this.yaw) * d, this.pos.y, this.pos.z + Math.cos(this.yaw) * d);
  }
  dist(o) {
    const p = o.pos || o;
    return hyp(this.pos.x - p.x, this.pos.z - p.z);
  }
  get mine() {
    return this.ctl !== 'net';
  }
}
// the red and white stall in the meadow: here everything starts
export const BASE = { x: 342.9, z: 59.4, yaw: 0.37 };
export class Game {
  constructor(gfx, W, ui) {
    this.gfx = gfx;
    this.W = W;
    this.ui = ui;
    this.scene = gfx.scene;
    this.teams = [];
    this.ents = [];
    this.npcs = [];
    this.time = 0;
    this.parts = new Particles(this.scene, Q.level ? 260 : 140);
    this.decals = new Decals(this.scene);
    this.foods = [];
    this.poops = [];
    this.traps = [];
    this.jeh = [];
    this.cam = { yaw: 0, pitch: 0.16, d: 4.4, p: V3(), t: V3(), free: 0, sh: 0, k: 0 };
    this.fxv = { drunk: 0, trip: 0, fade: 0, rays: 1 };
    this.obs = [];
    this.hits = 0;
    this.paused = true;
    this.frameN = 0;
    this.id = 1;
    G.height = (x, z) => W.height(x, z);
  }
  get lt() {
    return this.me && this.me.team;
  }
  // ---------- set-up ----------
  addTeam(o) {
    const t = {
      id: o.id,
      od: o.owner,
      dd: o.dog,
      ol: o.ol || 0,
      dl: o.dl || 0,
      q: newQ(),
      xp: 0,
      lt: o.lt || 'klasika',
      on: true,
      beer: 1,
      money: o.money ?? 100,
      inv: { parek: 1 },
      ups: {},
      bag: [],
      got: {},
      guns: {},
      ammo: {},
      gun: null,
      m: 0,
      mc: 0,
      marks: 0,
      L: null,
      tens: 0,
      earned: 0,
    };
    t.owner = new Ent(this, 'owner', ownerDef(o.owner, t.ol), t);
    t.dog = new Ent(this, 'dog', dogDef(o.dog, t.dl), t);
    t.leash = new Leash(this.scene, t.lt);
    t.mug = mug();
    this.scene.add(t.mug);
    this.teams.push(t);
    this.ents.push(t.owner, t.dog);
    this.place(t);
    return t;
  }
  place(t, p, i = this.teams.indexOf(t)) {
    if (!p) return this.placeBase(t, i);
    t.owner.pos.set(p.x - i * 1.6, 0, p.z - (i % 2) * 1.2);
    t.dog.pos.set(p.x - 1.6 - i * 1.6, 0, p.z - 0.6 - (i % 2) * 1.2);
    for (const e of [t.owner, t.dog]) {
      e.yaw = -Math.PI / 2 + 0.1;
      e.pos.y = this.W.height(e.pos.x, e.pos.z);
      e.v = e.vx = e.vz = 0;
      e.a.lastYaw = e.yaw;
    }
    t.leash.init = false;
  }
  // everybody begins in front of the stall that buys meat, face to it, with the first rats in between
  placeBase(t, i) {
    const B = BASE,
      s = Math.sin(B.yaw),
      c = Math.cos(B.yaw),
      k = (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 2.6;
    t.owner.pos.set(B.x + s * 14.5 + c * k, 0, B.z + c * 14.5 - s * k);
    t.dog.pos.set(B.x + s * 13.6 + c * (k + 1.5), 0, B.z + c * 13.6 - s * (k + 1.5));
    for (const e of [t.owner, t.dog]) {
      e.yaw = B.yaw + Math.PI;
      e.pos.y = this.W.height(e.pos.x, e.pos.z);
      e.v = e.vx = e.vz = 0;
      e.a.lastYaw = e.yaw;
    }
    t.leash.init = false;
  }
  removeTeam(t) {
    for (const e of [t.owner, t.dog]) {
      e.a.dispose();
      this.ents.splice(this.ents.indexOf(e), 1);
    }
    t.leash.clear();
    t.mug.removeFromParent();
    this.teams.splice(this.teams.indexOf(t), 1);
  }
  recast(t) {
    for (const k of ['owner', 'dog']) {
      const e = t[k];
      e.a.dispose();
      e.def = k === 'owner' ? ownerDef(t.od, t.ol) : dogDef(t.dd, t.dl);
      e.a = k === 'owner' ? new Biped(e.def) : new Quad(e.def);
      e.a.beer = k === 'owner';
      this.scene.add(e.a.mesh);
      e.a.onStep = (i, p) => this.step(e, i, p);
      e.a.pos.copy(e.pos);
      e.a.yaw = e.a.lastYaw = e.yaw;
      e.sizeR = k === 'owner' ? 0.27 : e.def.breed ? 0.26 : 0.34;
    }
  }
  world() {
    this.people();
    this.modInit();
  }
  // everything of the core game that is bound to a place; again after every return to the park (svet: isleStart)
  people() {
    if ((this.W.id || 'park') !== 'park') {
      this.npcs = [];
      this.seed(77);
      return;
    }
    this.npcs = populate(this);
    this.addBosses();
    this.seed(77);
    const r = rng(5),
      b = [115, 56];
    for (let i = 0; i < 7; i++) {
      const m = item('jehla', this.scene),
        a = r() * 6.28,
        d = 5 + r() * 14;
      m.position.set(b[0] + Math.sin(a) * d, 0, b[1] + Math.cos(a) * d);
      if (this.W.dist(m.position.x, m.position.z) < 1) m.position.set(b[0] + 6 + i, 0, b[1] - 9);
      m.position.y = this.W.height(m.position.x, m.position.z) + 0.03;
      m.rotation.set(1.5, a, 0);
      m.scale.setScalar(1.8);
      this.jeh.push({ pos: m.position, m });
    }
  }
  setRole(r) {
    const t = this.team0;
    this.role = r;
    if (t.owner.ctl !== 'net') t.owner.ctl = r === 'dog' ? 'bot' : 'me';
    if (t.dog.ctl !== 'net') t.dog.ctl = r === 'owner' ? 'bot' : 'me';
    this.me = r === 'dog' ? t.dog : t.owner;
    for (const e of [t.owner, t.dog]) {
      e.in.m = 0;
      e.in.run = false;
      e.run = 0;
    }
    this.ui.role(r);
    this.tug = null;
    this.cam.free = 0;
    this.cam.yaw = this.me.yaw;
    this.sendTeam();
  }
  // ---------- frame ----------
  update(dt) {
    dt = Math.min(dt, 0.05);
    this.time += dt;
    this.frameN++;
    const u = this.ui;
    if (!this.paused) {
      this.input(dt);
      for (const e of this.ents) {
        if (e.ctl === 'bot') this.think(e, dt);
        else if (e.ctl === 'net') this.netMove(e, dt);
      }
    }
    for (const e of this.ents) {
      if (e.mine) e.kind === 'owner' ? this.moveOwner(e, dt) : this.moveDog(e, dt);
      this.needs(e, dt);
    }
    for (const t of this.teams) this.leashStep(t, dt);
    this.npcStep(dt);
    this.shotStep(dt);
    this.tugStep(dt);
    this.duelStep(dt);
    this.extra && this.extra.update(dt);
    for (const t of this.teams) {
      if (t.dog.mine) this.peeStep(t.dog, dt);
      t.dog.call = Math.max(0, (t.dog.call || 0) - dt);
      if (t.owner.mine) this.recall(t);
    }
    this.pigeons && this.pigeons.update(dt);
    if (!this.paused) {
      this.missions(dt);
      this.context(dt);
    }
    this.director(dt);
    this.guideStep(dt);
    this.dogStep(dt);
    this.coopStep(dt);
    this.modStep(dt);
    this.questStep(dt);
    this.netStep(dt);
    // poses
    const me = this.me;
    for (const e of this.ents) this.pose(e, dt);
    for (const t of this.teams) this.drawLeash(t, dt);
    this.camera(dt);
    this.seeThrough(dt);
    let n = 0;
    const P = U.uPush.value;
    for (const e of this.ents) if (n < 6 && e.dist(me) < 24) P[n++].set(e.pos.x, e.pos.y, e.pos.z, e.kind === 'dog' ? 0.75 : 0.45);
    while (n < 6) P[n++].set(0, -999, 0, 0);
    this.parts.update(dt);
    this.decals.update(dt);
    this.ambient(dt);
  }
  input(dt) {
    const u = this.ui.in,
      c = this.cam,
      s = Math.sin(c.yaw),
      k = Math.cos(c.yaw);
    const set = (e, x, y, run) => {
      const m = Math.min(1, hyp(x, y));
      e.in.m = m < 0.12 ? 0 : m;
      const fx_ = s * y - k * x,
        fz = k * y + s * x;
      const l = hyp(fx_, fz) || 1;
      e.in.x = fx_ / l;
      e.in.z = fz / l;
      e.in.run = run;
    };
    if (this.role === 'both') {
      const t = this.team0;
      set(t.owner, u.x, u.y, false);
      if (u.m1 > 0.97) t.owner.in.run = u.edge1;
      set(t.dog, u.x2, u.y2, u.run);
    } else set(this.me, u.x, u.y, u.run);
    // the view follows the finger 1:1 and stands still the moment he stops. 0.9 of a degree for a point, two thirds of it up and down
    c.yaw -= u.tx * 0.0157 + u.dx * 0.0052;
    c.pitch = clamp(c.pitch + u.ty * 0.0104 + u.dy * 0.004, -0.5, 1.1);
    u.tx = u.ty = 0;
    if (Math.abs(u.dx) + Math.abs(u.dy) > 0.4) c.free = 1.6;
    u.dx = u.dy = 0;
  }
  // ---------- owner ----------
  moveOwner(e, dt) {
    if (e.rag || e.a.frz > 0) return; // telo moves him now
    e.stl = e.in.m > 0.05 || e.down > 0 ? 0 : (e.stl || 0) + dt;
    if (e.team.cart && e.down <= 0) return this.cartStep(e, dt);
    const t = e.team,
      I = e.in,
      a = e.a,
      W = this.W;
    e.brace = Math.max(0, (e.brace || 0) - dt);
    if (e.down > 0) {
      e.down -= dt;
      const f = Math.exp(-3.4 * dt);
      e.vx *= f;
      e.vz *= f;
    } else if (a.mode === 'drag') {
      const s = hyp(e.vx, e.vz);
      if (e.x.spi) e.upT = 0; // asleep: he slides where the dog pulls him and does not get up
      else if (s < 1.0 || !t.on) {
        if ((e.upT = (e.upT || 0) + dt) > 0.35) {
          a.setMode('stand');
          e.upT = 0;
          e.down = 0;
          fx('svist', { x: e.pos.x, z: e.pos.z, vol: 0.4 });
        }
      } else e.upT = 0;
      const f = Math.exp(-(e.x.spi ? 4 : 1.5) * dt);
      e.vx *= f;
      e.vz *= f;
      if (s > 0.8) e.yaw = dampA(e.yaw, Math.atan2(e.vx, e.vz), 9, dt);
      if (s > 0.5 && every('dr' + t.id, 0.09)) this.parts.dust(e.pos.x, e.pos.z, 1, this.dirt(e.pos), 1.3);
      if (s > 0.5 && every('drs' + t.id, 0.5)) fx('smyk', { x: e.pos.x, z: e.pos.z, vol: 0.5 });
    } else {
      let d = Math.atan2(I.x, I.z);
      if (e.drunk > 0.1) d += Math.sin(this.time * 1.1 + e.ph) * 0.8 * e.drunk;
      const run = I.run && !e.brace,
        sp = ((e.brace ? 0.9 : run ? 6.1 : 3.15) * I.m * (e.slow === 0.5 ? 0.45 : 1) * (1 - e.drunk * 0.15)) / (1 + (e.fat || 0) * 0.3);
      if (I.m > 0) e.yaw = dampA(e.yaw, d, run ? 10 : 14, dt);
      const k = 1 - Math.exp(-(I.m > 0 ? 12 : 14) * dt);
      e.vx += (Math.sin(e.yaw) * sp - e.vx) * k;
      e.vz += (Math.cos(e.yaw) * sp - e.vz) * k;
      if (run && I.m > 0.5) {
        if (every('sp' + t.id, 0.5) && t.beer > 0.05) this.parts.burst(t.mug.position.clone().add(V3(0, 0.15, 0)), 2, [0.95, 0.7, 0.25], { v: 0.8, up: 1.4, s: 0.016 });
      }
    }
    e.slow = 1;
    e.pos.x += e.vx * dt;
    e.pos.z += e.vz * dt;
    this.fly(e, dt);
    W.collide(e.pos, e.sizeR, e.air > 0.6 ? 1 : 0);
    this.hole && this.holeStep(e, dt);
    e.pos.y = W.height(e.pos.x, e.pos.z);
    e.v = e.vx * Math.sin(e.yaw) + e.vz * Math.cos(e.yaw);
    const sx = hyp(e.vx, e.vz);
    e.sp = sx;
  }
  fly(e, dt) {
    const g = 11;
    if (e.air > 0 || e.vy > 0) {
      e.vy -= g * dt;
      e.air += e.vy * dt;
      if (e.air <= 0) {
        const h = -e.vy;
        e.air = 0;
        e.vy = 0;
        if (h > 3.5) {
          this.parts.dust(e.pos.x, e.pos.z, 8, this.dirt(e.pos), 1.5);
          fx('bum', { x: e.pos.x, z: e.pos.z, vol: 0.6 });
          this.shake(0.25, e);
        }
      }
    }
  }
  holeStep(e) {
    const h = this.hole;
    const d = hyp(e.pos.x - h.x, e.pos.z - h.z);
    if (d < h.r * 0.7 && e.air < 0.2 && !e.inH) {
      e.inH = 1;
      this.prog(e.team, 'dira');
      this.fall(e, 1.6);
      fx('boing', { x: h.x, z: h.z });
      this.pop('Do díry!', e.pos, '#ffb347');
      const w = this.npcs.find(n => n.type === 'work' && n.o.k === 1);
      w && w.say(['Karle, máme nabídku!', 'Obsazeno!'], { force: 1 });
      this.earn(e.team, 15, 'Pojišťovna vyplatila');
    } else if (d > h.r * 1.6) e.inH = 0;
  }
  // ---------- dog: the silly running ----------
  dash(e) {
    const k = clamp(e.spT / 0.55),
      t = e.team;
    e.run = 2;
    e.combo = 0;
    e.lastTap = this.time;
    const s = (6.6 + k * 4.4) / (1 + e.fat * 0.42);
    e.v = s;
    e.vx = Math.sin(e.yaw) * s;
    e.vz = Math.cos(e.yaw) * s;
    e.boost = 1.1;
    e.a.spin = 0;
    fx('start', { x: e.pos.x, z: e.pos.z });
    this.parts.dust(e.pos.x - Math.sin(e.yaw) * 0.4, e.pos.z - Math.cos(e.yaw) * 0.4, 12, this.dirt(e.pos), 1.8);
    this.shake(0.12, e);
  }
  tap(e) {
    // rhythm
    if (e.run !== 2 || e.down > 0) return;
    const p = (((e.a.ph - 0.05) % 1) + 1) % 1,
      er = Math.min(p, 1 - p);
    if (this.time - e.lastTap < 0.16) return;
    e.lastTap = this.time;
    if (er < 0.2) {
      e.combo = Math.min(6, e.combo + 1);
      e.v += 1.15 / (1 + e.fat * 0.4);
      e.boost = 0.6;
      fx('bongo', { p: 1 + e.combo * 0.16, vol: 0.8 });
      this.pop(['JO!', 'JEDEŠ!', 'TLAPKY!', 'CVAL!', 'ŘÍZEK!', 'NADZVUKOVEJ ŘÍZEK!'][e.combo - 1], e.a.headTop(V3()), '#ffd23e');
      if (e.combo === 6) this.prog(e.team, 'sonic');
    } else if (er > 0.33) {
      if (e.v > 6.6) this.trip_(e);
      else {
        e.combo = 0;
        fx('spatne', { vol: 0.3 });
      }
    }
  }
  trip_(e) {
    e.combo = 0;
    e.run = 0;
    if (this.launch?.(e, e.vx * 0.85, 1.6 + e.v * 0.28, e.vz * 0.85)) return;
    const d = 1.15 + (e.fat || 0) * 0.5;
    e.down = d;
    e.a.tumD = d;
    e.a.tumble = d;
    e.a.tumN = Math.max(1, Math.round(e.v / 3.4));
    fx('drzka', { x: e.pos.x, z: e.pos.z });
    this.pop('NA DRŽKU!', e.a.headTop(V3()), '#ff6a4d');
    this.shake(0.35, e);
    this.stars(e);
  }
  moveDog(e, dt) {
    if (e.rag || e.a.frz > 0) return; // telo moves him now
    if (e.team.sp || e.thr) return this.airDog(e, dt);
    const t = e.team,
      I = e.in,
      a = e.a,
      W = this.W;
    e.pant = Math.max(0, (e.pant || 0) - dt);
    if (e.down > 0) {
      e.down -= dt;
      const f = Math.exp(-1.7 * dt);
      e.vx *= f;
      e.vz *= f;
      e.v = hyp(e.vx, e.vz);
      this.bowl(e, e.v);
    } else {
      let d = Math.atan2(I.x, I.z);
      if (e.drunk > 0.1) d += Math.sin(this.time * 1.3 + e.ph) * 0.95 * e.drunk;
      const turbo = e.rocket > 0,
        want = (I.run && I.m > 0.1) || turbo;
      const busy = this.tug && this.tug.e === e;
      if (busy) {
        I.m = 0;
      }
      if (want && !busy && e.pant <= 0) {
        if (e.run === 0) {
          e.run = 1;
          e.spT = 0;
          e.sf = 0;
          if (e.rocket > 0) {
            e.spT = 0.55;
            this.dash(e);
          }
        } else if (e.run === 1) {
          e.spT += dt;
          a.spin = 1;
          e.sf -= dt;
          if (e.sf < 0) {
            e.sf = 0.075;
            fx('bongo', { p: 0.9 + e.spT * 0.9, vol: 0.55, x: e.pos.x, z: e.pos.z });
            this.parts.dust(e.pos.x - Math.sin(e.yaw) * 0.5, e.pos.z - Math.cos(e.yaw) * 0.5, 3, this.dirt(e.pos), 1.2);
          }
          if (e.spT > 0.62) this.dash(e);
        }
      } else if (e.run === 1) {
        if (e.spT > 0.16 && I.m > 0.1) this.dash(e);
        else {
          e.run = 0;
          a.spin = 0;
        }
      } else if (e.run === 2 && this.time - e.lastTap > 0.75 && !I.run) e.run = 0;
      if (I.m > 0.1 && !(e.run === 1 && e.spT > 0.3)) {
        const rate = lerp(13, 3.6, clamp(e.v / 11)) * (e.run === 1 ? 0.7 : 1);
        e.yaw += clamp(wrap(d - e.yaw), -rate * dt, rate * dt) * (Math.abs(wrap(d - e.yaw)) > 0.02 ? 1 : 0) || 0;
        const w = wrap(d - e.yaw);
        if (Math.abs(w) < rate * dt) e.yaw = d;
      }
      const hv = 1 / (1 + e.fat * 0.4);
      let sp;
      if (e.run === 1) sp = 0;
      else if (e.run === 2) {
        e.boost = Math.max(0, (e.boost || 0) - dt);
        sp = (6.6 + e.combo * 0.85) * hv * (1 - e.drunk * 0.12) * (e.rocket > 0 ? 2.1 : 1) * (e.zt > 0 ? 1.5 : 1);
        if (I.run && e.combo < 6 && (e.cT = (e.cT || 0) + dt) > 1.35) {
          e.cT = 0;
          e.combo++;
          if (e.combo === 6) {
            this.prog(t, 'sonic');
            this.shake(0.15, e);
          }
        }
        if (e.boost > 0) sp = Math.max(sp, e.v);
        const pl = 1 + (t.ups.plice || 0) * 0.4;
        const rc = this.duel && this.duel.kind === 'race';
        e.tired = Math.min(rc ? 0.97 : 1, e.tired + ((dt * (0.052 + e.combo * 0.012 + e.fat * 0.05)) / pl) * (rc ? 0.55 : 1));
        if (rc) sp *= 1 - 0.3 * e.tired * e.tired;
        if (e.fat > 0) e.fat = Math.max(0, e.fat - dt * 0.01);
        if (e.tired >= 1 && !turbo) {
          e.run = 0;
          e.pant = 3.2;
          a.do('sit', 3.2);
          e.combo = 0;
          this.pop('DOŠEL DECH', a.headTop(V3()), '#ff8fa8');
        }
      } else {
        sp = I.m * 3.9 * hv * (e.pant > 0 ? 0.25 : 1);
        if (a.actn && ['pee', 'poop', 'dig', 'eat', 'sit', 'beg', 'bark'].includes(a.actn) && a.actT < a.actD - 0.15) sp *= a.actn === 'bark' ? 0.8 : 0;
      }
      if (e.run !== 2) {
        e.combo = 0;
        e.tired = Math.max(0, e.tired - dt * (e.v < 0.6 ? 0.16 : 0.06));
      }
      e.v = damp(e.v, sp * (e.slow === 0.5 ? 0.5 : 1), sp > e.v ? 5 : e.run === 2 ? 1.6 : 7, dt);
      e.slow = 1;
      const gr = 1 - Math.exp(-lerp(13, 3.1, clamp(e.v / 10)) * dt);
      e.vx += (Math.sin(e.yaw) * e.v - e.vx) * gr;
      e.vz += (Math.cos(e.yaw) * e.v - e.vz) * gr;
      const side = Math.abs(e.vx * Math.cos(e.yaw) - e.vz * Math.sin(e.yaw));
      if (side > 2.2 && every('sm' + t.id, 0.08)) {
        this.parts.dust(e.a.rear(V3()).x, e.a.rear(V3()).z, 2, this.dirt(e.pos), 1.3);
        if (every('smz' + t.id, 0.35)) fx('smyk', { x: e.pos.x, z: e.pos.z, vol: 0.4 });
      }
      if (e.run === 2) this.bowl(e, e.v);
    }
    if (e.rocket > 0) {
      e.rocket -= dt;
      e.vy = Math.max(e.vy, Math.sin(this.time * 5) * 2 + 1.2);
      if (e.air < 1.6) e.vy += 20 * dt;
      const r = a.rear(V3());
      for (let i = 0; i < 3; i++)
        this.parts.add(r.x, e.pos.y + e.air + 0.7, r.z, (Math.random() - 0.5) * 2 - Math.sin(e.yaw) * 5, -1 - Math.random() * 2, (Math.random() - 0.5) * 2 - Math.cos(e.yaw) * 5, {
          c: i ? [1, 0.45, 0.08] : [0.8, 0.8, 0.8],
          glow: i ? 2.2 : 0,
          s: 0.09,
          grow: 0.25,
          g: 0,
          d: 0.5,
        });
      if (e.rocket <= 0) {
        e.run = 0;
        this.fall(e, 1.4);
      }
    }
    e.pos.x += e.vx * dt;
    e.pos.z += e.vz * dt;
    this.fly(e, dt);
    const h = W.collide(e.pos, e.sizeR, e.air > 0.6 || e.run === 2 ? 0.75 : 0);
    if (h > 0.32 && hyp(e.vx, e.vz) > 6.2 && e.down <= 0 && e.zt > 0 && this.headOn(e)) {
      e.yaw += Math.PI * 0.8;
      e.vx *= -0.7;
      e.vz *= -0.7;
      fx('boing', { x: e.pos.x, z: e.pos.z });
      this.shake(0.2, e);
    } else if (h > 0.32 && hyp(e.vx, e.vz) > 6.2 && e.down <= 0 && this.headOn(e)) {
      this.trip_(e);
      e.vx *= -0.35;
      e.vz *= -0.35;
      this.prog(t, 'strom');
    }
    this.hole && this.holeStep(e, dt);
    e.pos.y = W.height(e.pos.x, e.pos.z);
    e.sp = hyp(e.vx, e.vz);
  }
  headOn(e) {
    const p = e.fwd(0.45),
      l = this.W.near(p.x, p.z, 0.35, []);
    return l.length > 0;
  }
  fall(e, d = 1.4, vx = 0, vz = 0) {
    if (e.down > 0) return;
    this.emit('fall', { e });
    e.down = d;
    e.vx += vx;
    e.vz += vz;
    e.run = 0;
    e.a.spin = 0;
    const s = hyp(e.vx, e.vz);
    if (this.launch?.(e, e.vx, 0.8 + s * 0.35, e.vz, { hold: d * 0.45 })) return;
    if (e.kind === 'owner') {
      e.a.fallT = d + 0.4;
      e.a.fallBack = Math.random() < 0.4;
      e.a.setMode('stand');
      e.a.setMode('fall');
    } else {
      e.a.tumD = d;
      e.a.tumble = d;
      e.a.tumN = 1;
    }
    fx('drzka', { x: e.pos.x, z: e.pos.z, vol: 0.8 });
    this.shake(0.25, e);
    this.stars(e);
  }
  stars(e) {
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * 6.28;
      this.parts.add(e.pos.x + Math.sin(a) * 0.3, e.pos.y + 0.9, e.pos.z + Math.cos(a) * 0.3, Math.sin(a + 1.2) * 1.1, 0.9, Math.cos(a + 1.2) * 1.1, { c: [1, 0.85, 0.2], glow: 1.4, s: 0.045, g: 0.6, d: 1.1 });
    }
  }
  bowl(e, s) {
    if (s < 4.2) return;
    for (const n of this.npcs) {
      if (n === e || n.down > 0 || n.type === 'vendor' || n.type === 'hare' || n.latch || !n.a) continue;
      const d = hyp(n.pos.x - e.pos.x, n.pos.z - e.pos.z);
      if (d < (e.zt > 0 ? 1.25 : e.fat > 0.8 ? 0.95 : 0.72)) {
        this.knock(n, e.vx * 0.8, e.vz * 0.8, e.team ? e : null);
        fx('bowling', { x: n.pos.x, z: n.pos.z });
      }
    }
    if (e.team) for (const o of this.ents) if (o !== e && o.team !== e.team && o.mine && o.down <= 0 && o.dist(e) < 0.7) this.fall(o, 1.3, e.vx * 0.6, e.vz * 0.6);
  }
  knock(n, vx, vz, by, vy) {
    if (n.down > 0) return;
    // who is hit low, by a dog, goes over him backwards; anything else tips him forward
    const s = hyp(vx, vz),
      low = by && by.kind === 'dog' && by.air < 0.5;
    if (!this.launch?.(n, vx, vy || 1.1 + Math.min(s, 11) * 0.42, vz, { by, spin: low ? -1.5 - s * 0.5 : undefined })) {
      n.fall(2 + Math.random(), vx, vz);
      this.send({ k: 'x', t: 'fall', i: n.i, vx, vz });
    }
    if (n.team) return; // hitting a friend is free, but nobody pays for it
    this.emit('knock', { n, by });
    if (n.type === 'statue') n.st = 'run';
    if (by && by.team === this.team0) {
      this.hits++;
      this.combo_ = this.time - (this.lastHit || -9) < 4 ? (this.combo_ || 1) + 1 : 1;
      this.lastHit = this.time;
      const c = this.combo_;
      if (c > 1) this.pop('KUŽELKY ×' + c, n.pos, '#ffd23e');
      this.earn(by.team, 5 * c, c > 2 ? 'Domino' : null, 1);
      this.prog(by.team, 'hit');
      if (c === 3) this.prog(by.team, 'domino');
      this.mis(by, 0.07);
    }
  }
  // ---------- leash ----------
  leashStep(t, dt) {
    const o = t.owner,
      d = t.dog,
      l = t.leash,
      D = LEASHES[t.lt];
    if (!t.on || t.sp || (this.apart && this.apart(t))) {
      // apart = one of them has just gone through a door and the other is on his way
      if (!t.sp) t.leash.init = false;
      t.tens = 0;
      return;
    }
    const a = (this._a ||= V3()),
      b = (this._b ||= V3());
    a.set(o.pos.x, 0, o.pos.z);
    b.set(d.pos.x + Math.sin(d.yaw) * 0.25, 0, d.pos.z + Math.cos(d.yaw) * 0.25);
    const mx = (a.x + b.x) / 2,
      mz = (a.z + b.z) / 2;
    this.W.near(mx, mz, Math.min(14, l.L * 0.7 + 1.5), this.obs);
    if (D.none || o.a.mode === 'drag' || d.rocket > 0) {
      this.obs.length = 0;
      l.wraps.length = 0;
    }
    const r = l.solve(a, b, this.obs, dt),
      s = r.stretch;
    t.tens = clamp(s / 0.35 + 0.001 * 0, 0, 2);
    t.r = r;
    if (D.none) {
      if (s > 0) {
        t.bt = (t.bt || 0) + dt;
        if (every('btx' + t.id, 1)) fx('btx', { vol: 0.4 });
        if (t.bt > 2.4) {
          t.bt = 0;
          this.setLeash(t, false);
          this.note(t, 'Ztraceno spojení s psem');
        }
      } else t.bt = 0;
    }
    if (s <= 0) return;
    const br = o.brace > 0 || (o.ctl !== 'net' && (o.stl || 0) > 0.35 && o.a.mode === 'stand'),
      boots = 1 + (t.ups.boty || 0) * 0.4,
      drag = o.a.mode === 'drag',
      Mo = t.cart ? (br ? 120 : 20) : drag ? 26 : (br ? 190 : 72) * boots * (1 + (o.fat || 0) * 0.4),
      Md = (44 + d.fat * 46) * (1 + D.kg) + (d.run === 2 ? 34 + d.v * 5 : 0) + (d.rocket > 0 ? 400 : 0),
      so = Md / (Mo + Md),
      sd = Mo / (Mo + Md);
    const el = D.el > 0.5,
      k = (el ? 24 : 70) * D.pull;
    const pull = (e, dx, dz, sh) => {
      if (!e.mine) return;
      const vr = e.vx * dx + e.vz * dz;
      let f = s * k * sh;
      if (vr < 0) f += -vr * sh * (el ? 2 : 13);
      e.vx += dx * f * dt;
      e.vz += dz * f * dt;
      if (!el) {
        const c = Math.min(s, 0.5) * sh * Math.min(1, dt * 11);
        e.pos.x += dx * c;
        e.pos.z += dz * c;
      }
    };
    pull(o, r.ax, r.az, so);
    pull(d, r.bx, r.bz, sd);
    if (d.run !== 2 && d.mine) d.v = Math.max(0, Math.min(d.v, hyp(d.vx, d.vz) + 0.3));
    const pace = -(d.vx * r.bx + d.vz * r.bz);
    if (o.mine && !drag && !t.cart && o.down <= 0 && pace > (br ? 8.4 : 4.4) && so > 0.44 && s > 0.12) {
      o.a.setMode('drag');
      o.vx = -r.bx * pace * 0.9;
      o.vz = -r.bz * pace * 0.9;
      this.shake(0.3, o);
      fx('drzka', { x: o.pos.x, z: o.pos.z });
      sample(o.def.sex === 'f' ? 'smichZ' : 'smichM', { x: o.pos.x, z: o.pos.z, vol: 0.4, rate: 1.25 });
      this.bubble(o, pick(L.drag), { pitch: o.def.sex === 'f' ? 1.5 : 1, force: 1 });
      this.prog(t, 'drag');
      this.earn(t, 20, 'Tažnej pes');
      this.ev(t, { t: 'drag' });
    }
    if (br && !drag && !t.cart && d.mine && pace > 3.2 && pace < 8.4 && every('yank' + t.id, 1.2)) {
      d.run = 0;
      d.v = 0;
      d.vx *= 0.1;
      d.vz *= 0.1;
      d.yk = 0.7;
      fx('hrk', { x: d.pos.x, z: d.pos.z });
      this.pop('HRK!', d.a.headTop(V3()), '#ff6a4d');
      this.trip_(d);
    }
    if (s > D.brk * 0.012 && D.brk < 50 && (pace > (t.lt === 'papir' ? 3.4 : 7.5) || br)) {
      if (t.lt === 'svetylka') {
        if (l.lit) {
          l.lit = 0;
          fx('prask', { x: d.pos.x, z: d.pos.z });
          this.note(t, 'Zhasly pojistky');
          setTimeout(() => (l.lit = 1), 9000);
        }
      } else {
        this.setLeash(t, false);
        fx('prask', { x: d.pos.x, z: d.pos.z });
        this.note(t, 'Toaleťák praskl');
      }
    }
    if (s > 0.05 && every('nap' + t.id, 0.8)) fx(t.lt === 'kotva' ? 'retez' : t.lt === 'guma' ? 'boing' : 'napni', { x: o.pos.x, z: o.pos.z, vol: 0.35 });
    if (Math.abs(l.wind) > 8.4 && o.mine && o.down <= 0) {
      l.wind = 0;
      this.fall(o, 2);
      this.pop('ZAMOTÁNO!', o.a.headTop(V3()), '#ffd23e');
      this.prog(t, 'zamotat');
      this.earn(t, 25, 'Mumie');
    }
    if (o.mine && t.on && s > -0.4 && r.P > 1.6)
      for (const n of this.npcs) {
        if (n.down > 0 || n.latch || n.quad || ['vendor', 'sit'].includes(n.type) || !n.a) continue;
        const dx = b.x - a.x,
          dz = b.z - a.z,
          q = clamp(((n.pos.x - a.x) * dx + (n.pos.z - a.z) * dz) / (dx * dx + dz * dz), 0.12, 0.88);
        if (hyp(n.pos.x - a.x - dx * q, n.pos.z - a.z - dz * q) < 0.3 && (hyp(o.vx, o.vz) > 1.5 || hyp(d.vx, d.vz) > 2 || n.v > 1.5)) {
          this.knock(n, Math.sin(n.yaw) * n.v, Math.cos(n.yaw) * n.v, d);
          fx('napni', { x: n.pos.x, z: n.pos.z });
        }
      }
  }
  setLeash(t, on, q) {
    if (t.on === on) return;
    t.on = on;
    t.leash.on = on;
    t.leash.init = false;
    t.leash.wraps.length = 0;
    t.leash.wind = 0;
    fx(on ? 'klik' : 'svist', { vol: 0.7 });
    if (!on) {
      t.freeT = this.time;
      if (t.dog.ctl === 'bot') t.dog.b.free = 1;
    }
    if (!q) this.sendTeam(t);
  }
  drawLeash(t, dt) {
    const o = t.owner,
      d = t.dog;
    if (o.dist(this.cam.p) > 90 || (this.apart && this.apart(t))) {
      t.leash.on = false;
      t.leash.update(dt, V3(), V3(), []);
      t.leash.on = t.on;
      t.mug.visible = false;
      return;
    }
    const h = o.a.hand('R', (this._h ||= V3())),
      n = d.a.neck((this._n ||= V3())),
      r = d.a.rear((this._r ||= V3()));
    t.leash.on = t.on;
    if (t.on) this.W.near((h.x + n.x) / 2, (h.z + n.z) / 2, 7, this.obs);
    t.leash.update(dt, h, n, this.obs, { ax: r.x, az: r.z, bx: n.x, bz: n.z, r: 0.24 + d.fat * 0.1, top: d.pos.y + d.air + (d.a.human ? 0.7 : d.a.by + d.a.H.r) + d.fat * 0.1 });
    const m = t.mug;
    m.visible = !t.gun || !!o.x.ve;
    if (t.gun || o.x.ve) {
      // ve: the dog sits in the glass, so it is carried on the head
      o.a.headTop(m.position).y -= 0.06;
      m.rotation.set(0, this.time, Math.sin(this.time * 5) * 0.06);
    } else {
      const p = o.a.hand('L', (this._m ||= V3()));
      m.position.set(p.x, p.y - 0.055, p.z);
      m.rotation.set(0, o.yaw - 1.2, o.a.act && o.a.act.name === 'drink' ? -0.5 : 0);
    }
    m.scale.setScalar(o.a.big * (t.ups.tuplak ? 1.3 + t.ups.tuplak * 0.15 : 1) * (o.mugS || 1));
    m.level(t.beer);
  }
  // ---------- body looks ----------
  pose(e, dt) {
    const a = e.a,
      t = e.team,
      F = a.face;
    a.pos.copy(e.pos);
    a.yaw = e.yaw;
    a.air = e.air / (a.big || 1); // the whole model is scaled around the ground
    a.x = e.x; // held poses travel in the shared flags
    if (e.kind === 'owner') {
      const c = (t.cart || e.x.se || e.x.jed || e.x.nes || e.x.an === 's' || e.x.kn || e.x.kk === 2) && e.down <= 0;
      if (e.x.jed) a.pos.y += 0.72;
      if (e.x.nes) a.pos.y += 0.42;
      if (e.x.kk === 2) a.pos.y += 0.12;
      if (e.x.an === 's') a.pos.y -= 0.4 * (a.sit || 0); // on the grass
      a.sit = damp(a.sit || 0, c ? 1 : 0, 9, dt);
      if (c && t.cart) a.pos.y += 0.2;
    }
    if (e.kind === 'dog' && t.owner.x.jed) a.pos.y += 0.86;
    if (e.kind === 'owner' && (e.x.jed || e.x.nes || e.x.kn || e.x.kk === 2)) a.sit = 1;
    a.v = e.kind === 'dog' ? (e.run === 1 ? 0 : e.v) : a.mode === 'drag' ? e.sp : e.v;
    a.fat = Math.max((e.fat || 0) + (e.x.br || 0), e.naf || 0); // munice: belly full of ammo, fetaci: blown up like a balloon
    a.drunk = e.drunk;
    const big = e.size || 1;
    a.big = damp(a.big, big, 4, dt);
    if (Math.abs(a.big - big) < 0.004) a.big = big;
    const far = e !== this.me && e.dist(this.cam.p) > 70;
    if (far && (this.frameN + t.id) % 4) return;
    F.dizzy = damp(F.dizzy, e.trip ? 0.5 : clamp(e.drunk * 0.9), 3, dt);
    F.blush = clamp(e.drunk * 1.2 + (e.tired || 0) * 0.4);
    if (e.x.na) F.blush = Math.max(F.blush, e.x.na);
    F.open = damp(F.open, e.drunk > 0.5 ? 0.62 : 1, 3, dt);
    e.yk = Math.max(0, (e.yk || 0) - dt);
    if (e.kind === 'owner') {
      const dg = t.dog,
        tn = t.sp ? 1.2 : t.on ? clamp(t.tens, 0, 1.2) : 0;
      a.tension = tn;
      a.leashT = t.on && !LEASHES[t.lt].none ? dg.a.neck((e.lt ||= V3())) : null;
      if (t.on && t.r && tn > 0.1 && a.mode === 'stand') a.leanT.set(-t.r.ax * 0.26 * tn * (e.brace ? 1.7 : 1), 0, -t.r.az * 0.26 * tn * (e.brace ? 1.7 : 1));
      else if (t.sp) a.leanT.set(-Math.sin(t.sp.a) * 0.5, 0, -Math.cos(t.sp.a) * 0.5);
      else a.leanT.set(0, 0, 0);
      a.clinkT = Math.max(0, (a.clinkT || 0) - dt);
      a.clink = a.clinkT > 0 ? Math.sin((a.clinkT / 0.5) * Math.PI) : 0;
      a.beer = !t.gun;
      const sc = a.mode === 'drag' || e.down > 0;
      F.jaw = damp(F.jaw, sc ? 0.9 : 0.04, 10, dt);
      F.bulge = damp(F.bulge, sc ? 1 : 0, 10, dt);
      F.browUp = damp(F.browUp, sc ? 1 : 0.15, 8, dt);
      F.brow = damp(F.brow, e.brace ? 1 : 0, 6, dt);
      F.look = this.lookFor(e);
    } else {
      const spin = e.run === 1;
      a.tired = e.tired;
      F.tongue = damp(F.tongue, Math.max(clamp(e.tired * 1.15), e.pant > 0 ? 1 : 0, e.drunk * 0.5, spin ? 0.6 : 0, e.run === 2 ? 0.35 : 0.04), 5, dt);
      const fl = e.thr || t.sp ? 1 : 0;
      F.jaw = damp(F.jaw, Math.max(fl, F.tongue * 0.75, e.yk > 0 ? 1 : 0, a.actn === 'bark' ? Math.max(0, Math.sin(a.actT * 18)) : 0, a.actn === 'eat' ? 0.5 + 0.5 * Math.sin(this.time * 22) : 0, e.down > 0 ? 0.8 : 0), 18, dt);
      F.bulge = damp(F.bulge, fl || e.yk > 0 || e.down > 0 ? 1 : spin ? 0.8 : e.run === 2 && e.combo > 3 ? 0.7 : 0, 12, dt);
      F.brow = damp(F.brow, spin ? 0.9 : e.run === 2 ? 0.5 : 0, 8, dt);
      F.look = e.run === 2 ? null : this.lookFor(e);
      a.slope = damp(a.slope || 0, e.thr ? clamp(e.vy * 0.075, -0.8, 0.8) : t.sp ? -0.15 : this.W.slope(e.pos.x, e.pos.z, e.yaw) * 0.75, 8, dt);
      a.wag = 0.3 + (e.run === 2 ? 0.7 : 0) + clamp(1 - e.dist(t.owner) / 4) * 0.5;
      a.headD = damp(a.headD, clamp(e.sniff || 0) * 0.55 + (e.yk > 0 ? -0.5 : 0), 6, dt);
      a.headY = damp(a.headY, clamp(wrap(Math.atan2(e.in.x, e.in.z) - e.yaw), -0.6, 0.6) * (e.in.m > 0.1 ? 0.6 : 0), 6, dt);
      if (e.rk) {
        e.rk.visible = e.rocket > 0;
        const r = a.rear((this._r ||= V3()));
        e.rk.position.set(e.pos.x, e.pos.y + e.air + 0.82, e.pos.z);
        e.rk.rotation.set(0, e.yaw, 0);
      }
    }
    a.update(dt);
  }
  lookFor(e) {
    const p = e.pos;
    let b = null,
      bd = 9;
    const c = o => {
      if (o === e || !o.a) return;
      const d = hyp(o.pos.x - p.x, o.pos.z - p.z);
      if (d < bd && d > 0.5) {
        bd = d;
        b = o;
      }
    };
    if (e.team) c(e.kind === 'owner' ? e.team.dog : e.team.owner);
    if (!b || bd > 3) for (const o of this.ents) c(o);
    return b ? b.a.headTop((e.lk ||= V3())).setY(b.a.rig.wp[b.a.ix.Head].y + 0.15) : null;
  }
  dirt(p) {
    const s = this.W.surface(p.x, p.z);
    return s === 'asfalt' ? [0.45, 0.44, 0.46] : s === 'trava' ? [0.36, 0.42, 0.17] : s === 'listi' ? [0.4, 0.28, 0.13] : [0.62, 0.47, 0.29];
  }
  step(e, i, p) {
    const d = hyp(p.x - this.cam.p.x, p.z - this.cam.p.z);
    if (d > 24) return;
    if (e.kind === 'dog') {
      const s = this.W.surface(e.pos.x, e.pos.z);
      if (i % 2 === 0) sample(s === 'asfalt' ? 'krokA' : 'krokH', { vol: 0.16 + clamp(e.v / 10) * 0.25, rate: 1.25, x: e.pos.x, z: e.pos.z });
      if (e.v > 5) this.parts.dust(p.x, p.z, 1, this.dirt(e.pos), 0.9);
    }
  }
  shake(k, e) {
    if (!e || e.team === this.team0) this.cam.sh = Math.max(this.cam.sh, k);
  }
  // ---------- needs, drink, trips ----------
  needs(e, dt) {
    e.drunk = Math.max(0, e.drunk - dt * 0.012);
    if (e.kind === 'dog') {
      e.pee = Math.min(1, e.pee + dt * 0.01);
      e.poo = Math.min(1, e.poo + dt * 0.004);
    } else if (e.kind === 'owner' && e.v > 0.5 && e.mine) {
      const p = (e.a.ph * 2) | 0;
      if (p !== e.lp && e.a.mode === 'stand') {
        e.lp = p;
        const s = this.W.surface(e.pos.x, e.pos.z);
        if (e.dist(this.cam.p) < 20) {
          if (s === 'trava' || s === 'listi') fx('krokT', { x: e.pos.x, z: e.pos.z, vol: 0.5 });
          else sample(s === 'asfalt' ? 'krokA' : 'krokH', { vol: 0.28, x: e.pos.x, z: e.pos.z });
        }
      }
    }
  }
  // ---------- camera ----------
  camera(dt) {
    const c = this.cam,
      m = this.me,
      g = this.gfx.cam;
    if (!m) return;
    const both = this.role === 'both',
      rc = this.room && (this.room.def.cam || {}), // indoors: near, from above, no wall in the way
      t = m.team;
    const drag = m.a.mode === 'drag';
    c.free = Math.max(0, c.free - dt);
    if (document.pointerLockElement) c.free = 0.3;
    const f = both ? hyp(m.vx, m.vz) : m.sp || 0;
    // walking never turns the view, that is what the right thumb (or the mouse) is for. Only with two bodies on two thumbs nobody is left to do it
    if (both && c.free <= 0 && !this.paused && f > 0.7) {
      const ty = both ? Math.atan2(t.owner.vx + t.dog.vx, t.owner.vz + t.dog.vz) : Math.atan2(m.vx, m.vz);
      const w = wrap(ty - c.yaw);
      if (Math.abs(w) < 2.5) c.yaw += w * (1 - Math.exp(-dt * clamp(f / 3, 0.25, 1.6) * (m.kind === 'dog' && m.run === 2 ? 1.9 : 1.05)));
      c.pitch = damp(c.pitch, rc ? (rc.pitch ?? 0.34) : 0.17, 0.5, dt);
    }
    const big = m.a.big;
    let D = (m.kind === 'dog' ? (m.def.breed ? 2.7 : 3.4) : 3.9) * lerp(1, 1.55, clamp((big - 1) / 1.5)) + (m.thr ? 2.6 : m.run === 2 ? 0.9 : 0) + (drag ? 0.8 : 0) + (t.cart ? 0.7 : 0),
      H = (m.kind === 'dog' ? (m.def.breed ? 0.55 : 0.85) : 1.32) * big;
    if (big < 1) D *= 0.3 + 0.7 * big; // a tiny body wants a close camera
    if (rc) D = Math.min(D + 0.3, (rc.d ?? 3.6) * (m.kind === 'dog' ? 0.92 : 1));
    if (this.ui.portrait) D *= 1.22;
    if (t.owner.x.jed) D *= 1.5;
    D *= c.zoom || 1;
    const tg = (this._t ||= V3());
    // a little over his shoulder: the middle of the screen stays free for what he shoots at
    const sh = (m.kind === 'owner' && m.team.gun) || (m.kind === 'dog' && !both) ? (m.kind === 'dog' ? 0.5 : 0.62) : 0;
    this._sh = damp(this._sh || 0, sh, 5, dt);
    tg.set(m.pos.x - Math.cos(c.yaw) * this._sh, m.pos.y + H + m.air * 0.9, m.pos.z + Math.sin(c.yaw) * this._sh);
    if (both) {
      const s = t.owner.dist(t.dog);
      tg.set((t.owner.pos.x + t.dog.pos.x) / 2, (t.owner.pos.y + t.dog.pos.y) / 2 + 1.0, (t.owner.pos.z + t.dog.pos.z) / 2);
      D = clamp(4.8 + s * 0.75, 4.8, 15);
    }
    if (this.tug) {
      D *= 0.82;
    }
    if (t.sp) {
      tg.set(t.owner.pos.x, t.owner.pos.y + 1.15, t.owner.pos.z);
      D = Math.max(D, 5.6);
    } else if (t.fl !== undefined && m === t.owner && !both) {
      const d = t.dog,
        up = d.thr || d.air > 0.15 || this.time - t.fl < 0.4;
      if (up) t.fe = this.time;
      if (this.time - (t.fe ?? t.fl) < 0.9 && this.time - t.fl < 7) {
        tg.set(d.pos.x, d.pos.y + 0.7 + d.air * 0.9, d.pos.z);
        D = 6.4;
      } else t.fl = undefined;
    }
    c.t.lerp(tg, 1 - Math.exp(-dt * (this.snap ? 999 : 13)));
    c.d = damp(c.d, D + (this.odst || 0), this.snap ? 99 : 4, dt); // odst: a boss needs room in the picture (mod/stopa.js)
    this.snap = 0;
    const cp = Math.cos(c.pitch),
      v = (this._v ||= V3());
    let d = c.d;
    v.set(-Math.sin(c.yaw) * cp, Math.sin(c.pitch), -Math.cos(c.yaw) * cp);
    for (let i = 1; i <= 6 && !rc; i++) {
      const q = (d * i) / 6,
        x = c.t.x + v.x * q,
        z = c.t.z + v.z * q;
      const l = this.W.near(x, z, 0.18, (this._cl ||= []));
      if (l.some(o => o.r > 0.16) || (!this.room && c.t.y + v.y * q < BASE.y0 + 3.2 && hyp(x - BASE.x, z - BASE.z) < 2.1)) {
        d = Math.max(1.2, q - (d / 6) * 1.1);
        break;
      }
    }
    c.dd = damp(c.dd || d, d, d < (c.dd || d) ? 18 : 3, dt);
    g.position.copy(c.t).addScaledVector(v, c.dd * (c.jz || 1));
    const gy = this.W.height(g.position.x, g.position.z) + 0.32;
    if (g.position.y < gy) g.position.y = gy;
    c.sh = Math.max(0, c.sh - dt * 2);
    this.camJuice && this.camJuice(dt, g);
    if (c.sh > 0) {
      const k = Math.min(0.08, c.sh * c.sh * 0.32); // never more than 8 cm and a quarter of a second
      g.position.x += Math.sin(this.time * 61) * k;
      g.position.y += Math.sin(this.time * 53) * k;
      g.position.z += Math.cos(this.time * 57) * k;
    }
    g.up.set(0, 1, 0);
    g.lookAt(c.t);
    if (m.drunk > 0.15) g.rotateZ(Math.sin(this.time * 0.9) * 0.03 * m.drunk);
    c.p.copy(g.position);
    const fv = (rc && rc.fov ? rc.fov + this.gfx.baseFov - 52 : this.gfx.baseFov) + clamp((m.run === 2 ? m.v - 5 : 0) / 7) * 13 + (m.run === 1 ? -5 : 0) + (drag ? 6 : 0);
    this.fov = damp(this.fov || fv, fv, 6, dt);
    if (Math.abs(g.fov - this.fov) > 0.05) {
      g.fov = this.fov;
      g.updateProjectionMatrix();
    }
    A.listener(g.position.x, g.position.z, c.yaw);
    this.fxv.drunk = damp(this.fxv.drunk, m.x.pi === 'absint' ? 0.8 : clamp(m.drunk * 0.3), 2, dt);
    this.fxv.trip = damp(this.fxv.trip, m.trip && m.trip.ph < 4 ? 0.22 : 0, 1, dt);
    this.fxv.dof = [22 + c.dd * 1.5, 130, 0.82];
    this.fxv.shExt = 17 * (big > 1.2 ? 1.6 : 1);
    this.fxv.fade = damp(this.fxv.fade, 1, 3, dt);
  }
  seeThrough(dt) {
    // people standing between the camera and you turn into a mist of dots
    const c = this.cam,
      m = this.me,
      q = this.gfx.cam.position,
      tx = c.t.x - q.x,
      tz = c.t.z - q.z,
      l2 = tx * tx + tz * tz || 1;
    const f = e => {
      const a = e.a;
      if (!a) return;
      let k = 1;
      const velky = e.type === 'havet' && e.def.o && e.def.o.h > 0.45;
      // a mode with its own film camera (nofade) wants to see everybody
      if (e !== m && !(m.x.se && e.team === m.team) && this.ui.game && !(this.mode && this.mode.nofade) && !this.ride) {
        const dx = e.pos.x - q.x,
          dz = e.pos.z - q.z,
          t = (dx * tx + dz * tz) / l2,
          d = hyp(dx - tx * clamp(t), dz - tz * clamp(t));
        if (t > -0.25 && t < 0.93) k = clamp((d - 0.45) / 0.55, 0.1, 1);
        if (velky) k = 1; // a boss is what he wants to see
        if (hyp(dx, dz) < (velky ? 0.9 : 1.1)) k = Math.min(k, 0.1);
      }
      const u = a.mesh.material.uniforms.uFade;
      u.value = damp(u.value, k, 10, dt);
      if (e.team && e.kind === 'owner') e.team.mug.visible = e.team.mug.visible && u.value > 0.4;
    };
    for (const e of this.ents) f(e);
    for (const n of this.npcs) if (n.a) f(n);
  }
  ambient(dt) {
    const m = this.me;
    if (!every('amb', 0.4)) return;
    const h = this.W.poi('hospoda');
    A.music(this.paused && !this.net ? 0.42 : this.room ? (this.room.def.sound || {}).music || 0 : h ? clamp(1 - (m.dist(h) - 8) / 46) : 0);
    A.layer('dech', m.kind === 'dog' ? clamp(m.tired * 1.1 - 0.25) * 0.8 : 0, { rate: 1.15 });
    const p = this.poops.find(q => m.dist(q) < 5);
    A.layer('mouchy', p ? 0.28 : 0);
  }
  // ---------- people of the park ----------
  npcStep(dt) {
    const c = this.cam.p,
      host = !this.net || this.net.isHost;
    for (const n of this.npcs) {
      let d = hyp(n.pos.x - c.x, n.pos.z - c.z);
      if (host) {
        if (d < 130 || (this.frameN + n.i) % 5 === 0) {
          if (n.master) this.petStep(n, dt * (d < 130 ? 1 : 5));
          else n.update(dt * (d < 130 ? 1 : 5));
        }
      } else if (!(this.duel && this.duel.n === n)) this.npcNet(n, dt);
      const vis = d < (n.a ? 88 : 80);
      if (vis && !n.a && (n.type === 'havet' || every('mk', 0.05))) n.make();
      else if (!vis && n.a) n.kill();
      if (n.a) {
        const beh = (n.pos.x - c.x) * Math.sin(this.cam.yaw) + (n.pos.z - c.z) * Math.cos(this.cam.yaw) < -4;
        const st = beh || d > 45 ? 4 : d > 22 ? 2 : 1;
        n.a.mesh.visible = !beh || d < 14;
        if (n.type === 'hare') n.a.big = damp(n.a.big, this.haresHunt && n.big ? 3.4 : 1, 3, dt);
        n.acc = (n.acc || 0) + dt;
        if ((this.frameN + n.i) % st === 0) {
          try {
            n.render(Math.min(n.acc, 0.12), d < 12);
          } catch (e) {
            if (!n.rE) console.error('render ' + n.type, e);
            n.rE = 1;
          }
          n.acc = 0;
        }
      }
    }
    for (const w of this.npcs)
      if (w.pet && w.a && w.pet.a) {
        w.rope ||= new Leash(this.scene, 'klasika');
        w.a.leashT = w.pet.a.neck((w.lh ||= V3()));
        w.a.tension = 0.2;
        if (hyp(w.pos.x - c.x, w.pos.z - c.z) < 40) {
          w.rope.on = w.down <= 0;
          w.rope.update(dt, w.a.hand('R', (w.rh ||= V3())), w.lh, []);
        }
      } else if (w.rope && !(w.a && w.pet.a)) {
        w.rope.clear();
        w.rope = null;
      }
  }
  petStep(n, dt) {
    if (n.rag) return;
    const m = n.master,
      s = Math.sin(m.yaw),
      c = Math.cos(m.yaw),
      sd = Math.sin(this.time * 0.4 + n.i) * 0.9;
    n.t += dt;
    if (n.down > 0) {
      n.down -= dt;
      return;
    }
    const d = hyp(n.pos.x - m.pos.x, n.pos.z - m.pos.z);
    n.go(m.pos.x + s * 1.3 + c * sd, m.pos.z + c * 1.3 - s * sd, clamp(m.v + d * 0.9 - 0.6, 0.3, 5), dt, 0.35);
    n.pos.x += Math.sin(n.yaw) * n.v * dt;
    n.pos.z += Math.cos(n.yaw) * n.v * dt;
    if (d > 9) n.pos.set(m.pos.x - s, 0, m.pos.z - c);
    this.W.collide(n.pos, 0.22);
    n.pos.y = this.W.height(n.pos.x, n.pos.z);
  }
}
const leash0 = Game.prototype.setLeash;
Object.assign(Game.prototype, play, bots, crew, guide, { crewAct: crew.findAct }, dogfun, { dogAct: dogfun.findAct, challenge1: crew.challenge, cink0: play.cink });
const cam0 = Game.prototype.camera,
  in0 = Game.prototype.input;
Object.defineProperties(Game.prototype, Object.getOwnPropertyDescriptors(quest));
Object.assign(Game.prototype, { camera0: cam0, input0: in0 }, coop, mods);
Object.assign(Game.prototype, {
  leash0,
  // the context button: modules first when they matter more than what the core offers
  findAct(e) {
    const m = this.modAct(e);
    if (m && (this.mode || (m.pri ?? 5) >= 5)) return m;
    const c = this.talkTo(e) || this.coopAct(e) || this.dogAct(e);
    return m && (!c || c.idle) ? m : c;
  },
});
