// The locals. Everybody has a job and nobody does it well.
import { plate, wine } from './props2.js';
import * as T from 'three';
import { Biped, Quad, V3, clamp, lerp, damp, dampA, wrap, G } from './actors.js';
import { NPCS, randomWalker } from './roster.js';
import { L } from './data.js';
import { rng, toGeo, lin, mulc, Geo } from './lp.js';
import { flatMat, U } from './gfx.js';
import { item, ITEMS } from './bits.js';
import { fx, sample, every } from './audio.js';
import { mug } from './leash.js';
const pick = a => a[Math.floor(Math.random() * a.length)],
  hyp = Math.hypot;
let NID = 0;
const W = o => ({ skin: 0xe6b08c, hair: { t: 'buzz', c: 0x3a2a1c }, top: { t: 'tee', c: 0xffffff }, bot: { t: 'pants', c: 0x333a48 }, shoes: 0x2a2a2e, ...o });
export const CAST = {
  vendor: W({ sex: 'm', skin: 0xe0a080, belly: 1.2, nose: 1.4, beard: 'must', hair: { t: 'side', c: 0x4a3524 }, top: { t: 'shirt', c: 0xf4f2ec }, bot: { t: 'pants', c: 0x3b3b40 }, hat: { t: 'cap', c: 0xd13a2b, c2: 0xf4f2ec } }),
  punk: W({ sex: 'f', skin: 0xeec4a6, iris: 0x4e8a5a, hair: { t: 'pony', c: 0x2fb8a8, c2: 0x1f8f86 }, top: { t: 'tee', c: 0x1c1c22 }, bot: { t: 'pants', c: 0x5a2f7a }, shoes: 0x1c1c22, earring: 1 }),
  bookie: W({
    sex: 'm',
    skin: 0xd99a78,
    belly: 0.8,
    nose: 1.6,
    gap: 1,
    beard: 'stubble',
    hair: { t: 'swept', c: 0x18130f },
    glasses: 'oval',
    top: { t: 'blazer', c: 0x7a2bd0, shirt: 0xf2c21c },
    bot: { t: 'pants', c: 0x7a2bd0 },
    shoes: 0xf4f2ec,
    bag: 'fanny',
    bagc: 0xf2b71c,
  }),
  joga: [0xe0357a, 0x2fa8b8, 0x7a4fd0].map((c, i) =>
    W({
      sex: 'f',
      skin: [0xeec4a6, 0xd2946c, 0xe8b592][i],
      iris: 0x4e7d4a,
      hair: { t: ['pony', 'bun', 'pony'][i], c: [0x8a5a2a, 0x18130f, 0xc29a55][i], c2: 0xe0bd7a },
      top: { t: 'tee', c },
      bot: { t: 'pants', c: mulh(c) },
      shoes: 0xf0eeea,
    }),
  ),
  statue: W({
    sex: 'm',
    skin: 0xe2a21c,
    iris: 0xe2a21c,
    hair: { t: 'swept', c: 0xd9971a },
    beard: 'full',
    beardc: 0xd9971a,
    top: { t: 'coat', c: 0xdc9d1e, shirt: 0xe8ae2c },
    bot: { t: 'pants', c: 0xd4951a },
    shoes: 0xcf9018,
    sole: 0xcf9018,
    hat: { t: 'hat', c: 0xe2a21c, c2: 0xcf9018 },
  }),
  work: [0, 1, 2, 3, 4].map(i =>
    W({
      sex: 'm',
      skin: [0xd98d70, 0xe0a57e, 0xc98d66, 0xe2a684, 0xd99a78][i],
      belly: [1.6, 0.2, 1.1, 0.6, 1.9][i],
      wide: [1.15, 0.85, 1.1, 0.95, 1.25][i],
      nose: 1.3,
      beard: ['must', 'stubble', 'full', null, 'goat'][i],
      hair: { t: 'buzz', c: 0x4a3524 },
      top: { t: 'vest', c: 0xf07a1e, shirt: 0x4a4f58 },
      bot: { t: 'pants', c: 0x2f4a78 },
      shoes: 0x6a4a2a,
      hat: { t: 'cap', c: i ? 0xf4d21c : 0xf4f2ec, c2: i ? 0xf4d21c : 0xf4f2ec },
    }),
  ),
  runner: W({ sex: 'm', skin: 0xe0a57e, wide: 0.9, jaw: 1.08, hair: { t: 'swept', c: 0xd9b45a }, top: { t: 'tee', c: 0x35e0a0 }, bot: { t: 'shorts', c: 0x18181c }, shoes: 0xff3a7a, headphones: 0xf4f4f4, glasses: 'oval' }),
  kuryr: W({
    sex: 'm',
    skin: 0xd2946c,
    wide: 0.85,
    hair: { t: 'short', c: 0x18130f },
    beard: 'goat',
    top: { t: 'jacket', c: 0xff5a1e, shirt: 0xf4f2ec },
    bot: { t: 'pants', c: 0x1c1c22 },
    shoes: 0xf4f2ec,
    hat: { t: 'cap', c: 0xff5a1e, c2: 0x1c1c22 },
  }),
  grill: W({ sex: 'm', skin: 0xdc8468, belly: 1.7, wide: 1.2, nose: 1.3, hair: { t: 'side', c: 0x8a5a2a }, beard: 'full', top: { t: 'tee', c: 0xc9302c }, bot: { t: 'shorts', c: 0x6b7a4a }, shoes: 0x5a4632, socks: 0xf0eeea }),
  holub: W({
    sex: 'f',
    skin: 0xe6b394,
    wide: 1.2,
    belly: 0.6,
    nose: 1.6,
    hair: { t: 'perm', c: 0xb9b9b5, c2: 0xe8e8e4 },
    glasses: 'round',
    top: { t: 'coat', c: 0x5a6b8a, shirt: 0xd9c9a2 },
    bot: { t: 'skirt', c: 0x3a3a44 },
    socks: 0xd8b89a,
  }),
  tour: [0, 1, 2, 3, 4].map(i =>
    W({
      sex: i % 2 ? 'f' : 'm',
      skin: [0xf2b8a0, 0xeec4a6, 0xe8a890, 0x9a6442, 0xf0c0a8][i],
      belly: [1.3, 0, 0.8, 0.2, 0.5][i],
      hair: { t: ['side', 'bun', 'short', 'curly', 'short'][i], c: [0xd9b45a, 0xc29a55, 0x8a5a2a, 0x18130f, 0xb9b9b5][i] },
      top: { t: ['polo', 'tee', 'shirt', 'tee', 'polo'][i], c: [0x5ab4e0, 0xf2e05a, 0xe0572f, 0xf4f2ec, 0x7fc95a][i] },
      bot: { t: 'shorts', c: 0xcbb78a },
      shoes: 0x7a5a3a,
      socks: 0xf0eeea,
      hat: { t: ['hat', 'cap', 'cap', 'hat', 'cap'][i], c: [0xe6d3a2, 0xf4f2ec, 0xc9302c, 0xe6d3a2, 0x2f6f9f][i], c2: 0xc9302c },
      bag: i % 2 ? 'fanny' : 'back',
      bagc: [0x7a2bd0, 0x1f8f86, 0xe0572f, 0x3e6b4a, 0xf2b71c][i],
    }),
  ),
};
function mulh(h) {
  return ((((h >> 16) & 255) * 0.55) << 16) | ((((h >> 8) & 255) * 0.55) << 8) | ((h & 255) * 0.55);
}
let bushG, scooterG;
const flat = () => (flat.m ||= flatMat({ ns: '8.' }));
const bush = () => {
  bushG ||= toGeo(g => {
    for (let i = 0; i < 11; i++) {
      const a = i * 2.4,
        r = i ? 0.3 : 0,
        y = 0.55 + (i % 4) * 0.3;
      g.ico([Math.sin(a) * r, y, Math.cos(a) * r], [0.36, 0.34, 0.36], v => mulc(lin(0x4f8f3e), 0.75 + 0.4 * v[1]), [[0, 1]], { d: 1, wob: 0.2, s: i });
    }
  }, 7);
  const m = new T.Mesh(bushG, flat());
  m.layers.enable(2);
  m.frustumCulled = false;
  return m;
};
const scooter = () => {
  scooterG ||= toGeo(g => {
    g.box([0, 0.1, 0], [0.13, 0.035, 0.78], lin(0x2a2a2e));
    g.tube(
      [
        [0, 0.1, 0.36],
        [0, 0.55, 0.33],
        [0, 1.02, 0.27],
      ],
      0.022,
      lin(0x9aa0a6),
      [[0, 1]],
      { n: 6 },
    );
    g.tube(
      [
        [-0.24, 1.02, 0.25],
        [0.24, 1.02, 0.25],
      ],
      0.018,
      lin(0x2a2a2e),
      [[0, 1]],
      { n: 5 },
    );
    for (const z of [0.4, -0.38])
      g.tube(
        [
          [-0.022, 0.09, z],
          [0.022, 0.09, z],
        ],
        0.09,
        lin(0x18181c),
        [[0, 1]],
        { n: 9, ref: [0, 0, 1] },
      );
  }, 8);
  const m = new T.Mesh(scooterG, flat());
  m.layers.enable(2);
  m.frustumCulled = false;
  return m;
};
export class Npc {
  constructor(g, type, def, x, z, o = {}) {
    this.g = g;
    this.i = NID++;
    this.x = {}; // extra state sent to the other phones
    this.type = type;
    this.def = def;
    this.quad = !!(o.quad || def.breed);
    this.pos = V3(x, g.W.height(x, z), z);
    this.home = this.pos.clone();
    this.yaw = o.yaw ?? Math.random() * 6.28;
    this.v = 0;
    this.st = o.st || 'idle';
    this.t = Math.random() * 5;
    this.o = o;
    this.fat = 0;
    this.mode = 'stand';
    this.cool = 2 + Math.random() * 8;
    this.a = null;
    this.r = this.quad ? 0.28 : 0.27;
    this.vx = this.vz = 0;
    this.drunk = 0;
    this.down = 0;
  }
  make() {
    const a = (this.a = this.quad ? new Quad(this.def) : new Biped(this.def));
    a.pos.copy(this.pos);
    a.yaw = a.lastYaw = this.yaw;
    this.g.scene.add(a.mesh);
    if (this.type === 'cop') {
      this.bush = bush();
      this.g.scene.add(this.bush);
    }
    if (this.type === 'kuryr') {
      this.sc = scooter();
      this.g.scene.add(this.sc);
      this.box = item('krabicka', this.g.scene);
    }
    if (this.o.beer) {
      this.mug = mug();
      this.g.scene.add(this.mug);
      a.beer = true;
    }
    if (this.def.plate) {
      this.pl = plate(this.def.plate);
      this.g.scene.add(this.pl);
    }
    if (this.def.glass) {
      this.gl = wine();
      this.gl.scale.setScalar(1.25);
      this.g.scene.add(this.gl);
    }
    if (this.type === 'fet') {
      this.jeh = item('jehla', this.g.scene);
      this.jeh.scale.setScalar(1.7);
    }
  }
  kill() {
    if (!this.a) return;
    this.a.dispose();
    [this.bush, this.sc, this.box, this.mug, this.jeh, this.pl, this.gl].forEach(m => m && m.removeFromParent());
    this.a = null;
  }
  say(l, o = {}) {
    const t = Array.isArray(l) ? pick(l) : l;
    this.g.bubble(this, t, { pitch: this.def.sex === 'f' ? 1.35 : 0.8, ...o });
    if (this.a) this.a.face.talk = 1.2;
  }
  face(x, z, dt, k = 8) {
    this.yaw = dampA(this.yaw, Math.atan2(x - this.pos.x, z - this.pos.z), k, dt);
  }
  go(x, z, sp, dt, stop = 0.4) {
    const dx = x - this.pos.x,
      dz = z - this.pos.z,
      d = hyp(dx, dz);
    if (d < stop) {
      this.v = damp(this.v, 0, 10, dt);
      return true;
    }
    this.yaw = dampA(this.yaw, Math.atan2(dx, dz), sp > 4 ? 5 : 7, dt);
    this.v = damp(this.v, sp * clamp(d / 1.2, 0.35, 1), 5, dt);
    return false;
  }
  walk(sp, dt) {
    const N = this.g.W.nodes;
    if (this.pth) {
      const q = N[this.pth[0]];
      if (this.go(q.x, q.z, sp, dt, 1.2)) {
        this.n = this.pth.shift();
        if (!this.pth.length) {
          this.pth = null;
          this.pn = -1;
        }
      }
      if (this.v < sp * 0.7) this.v = damp(this.v, sp, 4, dt);
      return;
    }
    if (this.n === undefined) {
      this.n = this.g.W.nearest(this.pos.x, this.pos.z);
      this.pn = -1;
    }
    const q = N[this.n];
    if (this.go(q.x + (this.off ||= (Math.random() - 0.5) * 1.2), q.z + this.off, sp, dt, 1.1)) {
      const e = q.e.filter(l => l[0] !== this.pn);
      const nx = (e.length ? pick(e) : q.e[0])[0];
      this.pn = this.n;
      this.n = nx;
    }
    if (this.v < sp * 0.7) this.v = damp(this.v, sp, 4, dt);
  }
  fall(t = 2.2, vx = 0, vz = 0) {
    if (this.down > 0) return;
    this.down = t;
    this.vx = vx;
    this.vz = vz;
    if (this.a) {
      if (this.quad) {
        this.a.tumD = Math.min(t, 1.3);
        this.a.tumble = this.a.tumD;
      } else {
        this.a.fallT = t;
        this.a.fallBack = vx * Math.sin(this.yaw) + vz * Math.cos(this.yaw) < 0;
        this.a.setMode('stand');
        this.a.setMode('fall');
      }
    }
    fx('bum', { x: this.pos.x, z: this.pos.z, vol: 0.6 });
    if (!this.quad) this.say(L.hit);
    this.g.parts.dust(this.pos.x, this.pos.z, 6);
  }
  feed(k) {
    this.fat = Math.min(1.7, this.fat + k);
    if (this.fat > 1.35 && !this.quad && this.ballT === undefined) {
      this.ballT = 6;
      this.say(['Nemůžu dejchat! Valím se!', 'Kutálím se!'], { force: 1 });
      fx('boing', { x: this.pos.x, z: this.pos.z });
    }
  }
  update(dt) {
    const g = this.g;
    if (g.dlg && g.dlg.n === this) {
      this.t += dt;
      this.v = 0;
      this.face(g.me.pos.x, g.me.pos.z, dt, 6);
      this.pos.y = g.W.height(this.pos.x, this.pos.z);
      return;
    }
    this.t += dt;
    this.cool -= dt;
    this.down = Math.max(0, this.down - dt);
    this.fat = Math.max(0, this.fat - dt * 0.018);
    if (this.ov && this.ov(this, dt, g)) {
      // a module moves this one right now
      this.pos.y = g.W.height(this.pos.x, this.pos.z);
      return;
    }
    if (this.sunk > 0) {
      this.sunk -= dt;
      this.v = 0;
      this.yaw += Math.sin(this.t * 5) * dt * 1.6;
      this.pos.y = g.W.height(this.pos.x, this.pos.z);
      if (this.sunk <= 0) {
        this.fall(0.9, Math.sin(this.yaw) * 1.6, Math.cos(this.yaw) * 1.6);
        if (this.home0) {
          this.hon = null;
          this.bk = 1;
          this.home0 = null;
        }
      }
      return;
    }
    if (this.ballT !== undefined) {
      // dumpling ball rolling downhill
      const W = g.W,
        e = 1.2,
        gx = W.height(this.pos.x - e, this.pos.z) - W.height(this.pos.x + e, this.pos.z),
        gz = W.height(this.pos.x, this.pos.z - e) - W.height(this.pos.x, this.pos.z + e);
      this.vx += gx * 9 * dt + Math.sin(this.yaw) * dt;
      this.vz += gz * 9 * dt + Math.cos(this.yaw) * dt;
      const s = hyp(this.vx, this.vz);
      if (s > 9) {
        this.vx *= 9 / s;
        this.vz *= 9 / s;
      }
      this.pos.x += this.vx * dt;
      this.pos.z += this.vz * dt;
      if (s > 0.4) this.yaw = Math.atan2(this.vx, this.vz);
      this.ball = (this.ball || 0) + (s * dt) / 0.45;
      g.bowl(this, s);
      this.ballT -= dt;
      if (this.ballT < 0) {
        this.ballT = undefined;
        this.ball = 0;
        this.fat = 0.7;
        this.fall(1.4);
      }
    } else if (this.carried) {
      const c = this.carried,
        p = c.a.mouth(V3());
      this.pos.set(p.x, p.y - 0.12, p.z);
      this.yaw = c.yaw + 1.57;
      this.v = 0;
      return;
    } else if (this.down > 0) {
      this.pos.x += this.vx * dt;
      this.pos.z += this.vz * dt;
      this.vx *= Math.exp(-3 * dt);
      this.vz *= Math.exp(-3 * dt);
      this.v = 0;
    } else {
      if (this.hon) g.huntStep(this, dt);
      else if (this.bk && ['walker', 'runner', 'kuryr', 'cop'].includes(this.type)) this.bk = 0;
      else if (this.bk) {
        if (this.go(this.home.x, this.home.z, 2.6, dt, 0.35)) {
          this.bk = 0;
          this.v = 0;
        }
      } else AI[this.type]?.(this, dt, g);
      this.pos.x += Math.sin(this.yaw) * this.v * dt;
      this.pos.z += Math.cos(this.yaw) * this.v * dt;
    }
    if ((this.type !== 'sit' && this.type !== 'vendor') || this.hon || this.bk) {
      const h = g.W.collide(this.pos, this.r);
      if (h > 0.4 && this.v > 5.5 && this.type === 'kuryr') {
        this.fall(3, 0, 0);
        g.crash(this);
      }
    }
    this.pos.y = g.W.height(this.pos.x, this.pos.z);
  }
  render(dt, near) {
    const a = this.a,
      g = this.g;
    a.pos.copy(this.pos);
    if (this.sunk > 0) {
      const k = Math.min(1, (5.2 - this.sunk) * 5, this.sunk * 2.4);
      a.pos.y -= 1.12 * k * (a.H.s || 1) - Math.abs(Math.sin(this.t * 6)) * 0.07 * k;
      a.face.jaw = 0.8;
      a.face.bulge = 1;
    }
    a.yaw = this.yaw;
    a.v = this.v;
    a.fat = this.fat;
    if (!this.quad) {
      a.ball = this.ball || 0;
      if (this.ballT !== undefined && a.mode !== 'fall') {
        a.fallT = 99;
        a.setMode('fall');
      } else if (this.ballT === undefined && a.mode === 'fall' && a.fallT === 99) a.setMode('stand');
      a.drunk = this.drunk;
      a.sit = this.type === 'sit' && !this.hon && !this.bk ? 1 : 0;
      if (this.type === 'sit') a.pos.y -= 0.02;
    }
    a.face.look = near ? g.lookFor(this) : null;
    if (this.quad) {
      a.scared = this.scared || 0;
      a.wag = this.wag ?? 0.5;
      if (this.type !== 'joga') a.face.tongue = damp(a.face.tongue, clamp(this.v / 6) * 0.8, 3, dt);
      a.slope = g.W.slope(this.pos.x, this.pos.z, this.yaw) * 0.8;
    }
    a.update(dt);
    if (this.mug) {
      const h = a.hand('L', V3());
      this.mug.position.copy(h).y -= 0.055;
      this.mug.rotation.y = this.yaw - 1.2;
    }
    if (this.bush) {
      const h = this.st === 'hide' ? 1 : 0.55;
      this.bushK = damp(this.bushK ?? 1, h, 6, dt);
      this.bush.position.set(this.pos.x, this.pos.y - (1 - this.bushK) * 0.1 + (this.st === 'hide' ? 0 : 0.34 + Math.abs(Math.sin(this.t * 9)) * 0.04 * Math.min(1, this.v)), this.pos.z);
      this.bush.scale.set(1, this.bushK * 0.92, 1);
      this.bush.rotation.y = this.yaw;
    }
    if (this.sc) {
      const on = this.down <= 0 && this.st !== 'foot';
      if (on) {
        this.sc.position.copy(this.pos);
        this.sc.rotation.set(0, this.yaw, 0);
      } else this.sc.rotation.z = 1.4;
      this.box.visible = !this.robbed;
      this.box.position.copy(this.pos).add(V3(0, on ? 1.12 : 0.1, 0));
      this.box.rotation.y = this.yaw;
      a.pos.y += on ? 0.11 : 0;
    }
    if (this.def.open) a.face.open = this.def.open;
    if (this.def.grin && !(a.face.talk > 0) && !this.a.actn) a.face.jaw = Math.max(a.face.jaw, this.def.grin);
    if (this.pl) {
      const n = a.neck(V3()),
        s = Math.sin(this.yaw),
        c = Math.cos(this.yaw),
        k = 0.17 + (this.def.neck || 1) * 0.035 + (this.def.chin2 || 0) * 0.05,
        sw = Math.sin(this.t * 2.3) * 0.1 + Math.min(0.5, this.v * 0.09) * Math.sin(this.t * 11);
      this.pl.position.set(n.x + s * k, n.y - 0.135 - (this.def.chin2 || 0) * 0.035, n.z + c * k);
      this.pl.scale.setScalar(1.22);
      this.pl.rotation.set(-0.1 + this.v * 0.03, this.yaw, sw, 'YXZ');
      this.pl.visible = a.mesh.visible;
    }
    if (this.gl) {
      const b = a.rig.wp[a.ix.Spine1] || a.pos;
      this.gl.position.set(b.x, b.y + 0.145 + (this.fat || 0) * 0.05, b.z);
      this.gl.rotation.z = Math.sin(this.t * 3.1) * 0.05;
      this.gl.visible = a.mesh.visible && this.down <= 0;
    }
    if (this.jeh) {
      const h = a.hand('R', V3());
      this.jeh.position.copy(h);
      this.jeh.rotation.set(1.3, this.yaw, 0, 'YXZ');
      this.jeh.visible = this.st !== 'beer';
    }
  }
}
const nearT = (n, g, r, dogs = 1, owners = 1) => {
  let b = null,
    bd = r;
  for (const e of g.ents) {
    if (e.kind === 'dog' ? !dogs : !owners) continue;
    const d = hyp(e.pos.x - n.pos.x, e.pos.z - n.pos.z);
    if (d < bd) {
      bd = d;
      b = e;
    }
  }
  return b && { e: b, d: bd };
};
export const AI = {
  boss(n, dt, g) {
    g.bossStep(n, dt);
  },
  walker(n, dt, g) {
    const q = nearT(n, g, 3.2);
    if (q && n.cool < 0) {
      n.cool = 16 + Math.random() * 14;
      n.say(L.walk);
      n.stop = 1.8;
    }
    if (n.stop > 0) {
      n.stop -= dt;
      n.v = damp(n.v, 0, 8, dt);
      if (q) n.face(q.e.pos.x, q.e.pos.z, dt);
    } else n.walk(n.o.sp || 1.15, dt);
  },
  sit(n, dt, g) {
    n.v = 0;
    n.yaw = n.o.yaw;
    if (n.cool < 0 && n.a) {
      n.cool = 7 + Math.random() * 12;
      const c = pick(['drink', 'sitg', 'laugh']);
      n.a.play(c === 'laugh' ? 'sitg' : c);
      if (c === 'laugh') sample(n.def.sex === 'f' ? 'smichZ' : 'smichM', { x: n.pos.x, z: n.pos.z, vol: 0.35 });
    }
  },
  vendor(n, dt, g) {
    n.v = 0;
    const q = nearT(n, g, 7);
    if (q) n.face(q.e.pos.x, q.e.pos.z, dt, 4);
    else n.yaw = dampA(n.yaw, n.o.yaw, 3, dt);
  },
  bookie(n, dt, g) {
    AI.vendor(n, dt, g);
    if (n.cool < 0 && nearT(n, g, 14)) {
      n.cool = 14;
      n.say(L.book);
    }
  },
  dog(n, dt, g) {
    // strays play, follow the pack leader and love sausages
    if (n.latch) return AI.latch(n, dt, g);
    if (n.rush) {
      const e = n.rush;
      n.rT = (n.rT || 0) + dt;
      if (!e.a || n.rT > 8) {
        n.rush = null;
        n.rT = 0;
      } else {
        if (n.go(e.pos.x, e.pos.z, 6.2, dt, 0.8)) {
          n.rush = null;
          n.rT = 0;
          n.latch = e;
          n.lt = 8 + Math.random() * 4;
          fx('kvik', { x: n.pos.x, z: n.pos.z });
          g.bubble(e, pick(L.mops));
          if (e.team && n.o.mops) g.note(e.team, 'Mops Přísavka se chytil nohy');
        }
        return;
      }
    }
    const f = g.foodNear(n.pos, 26);
    if (f) {
      if (n.go(f.pos.x, f.pos.z, 7.5, dt, 0.5)) {
        n.eat = (n.eat || 0) + dt;
        if (n.a && n.a.actn !== 'eat') n.a.do('eat', 1.2);
        if (n.eat > 1.1) {
          n.eat = 0;
          g.eatFood(f, n);
          n.fat = Math.min(1.3, n.fat + 0.18);
        }
      }
      return;
    }
    n.call = Math.max(0, (n.call || 0) - dt);
    if (n.call > 0 && n.ce) {
      n.go(n.ce.pos.x, n.ce.pos.z, 6.5, dt, 1.8);
      return;
    }
    if (n.pack) {
      const l = n.pack;
      n.packT -= dt;
      if (n.packT < 0) n.pack = null;
      const a = n.i * 2.4;
      if (n.go(l.pos.x + Math.sin(a) * 1.5, l.pos.z + Math.cos(a) * 1.5, Math.max(3, Math.min(9, hyp(l.pos.x - n.pos.x, l.pos.z - n.pos.z) * 1.6)), dt, 0.7)) {
        if (n.cool < 0) {
          n.cool = 4 + Math.random() * 6;
          n.a && n.a.do(pick(['sniff', 'bark', 'shake', 'sit']), 1.4);
          if (Math.random() < 0.4) g.barkAt(n);
        }
      }
      return;
    }
    if (n.wt === undefined || n.wt < 0) {
      n.wt = 2 + Math.random() * 5;
      const R = n.o.R || 16;
      n.tx = n.home.x + (Math.random() - 0.5) * R * 2;
      n.tz = n.home.z + (Math.random() - 0.5) * R * 2;
      n.ts = pick([1.2, 2.4, 6]);
      if (Math.random() < 0.35 && n.a) {
        n.a.do(pick(['pee', 'sniff', 'bark', 'sit', 'dig']), 1.8);
        if (n.a.actn === 'bark') g.barkAt(n);
        n.wt = 2;
        n.ts = 0;
      }
    }
    n.wt -= dt;
    if (n.ts) n.go(n.tx, n.tz, n.ts, dt);
    else n.v = damp(n.v, 0, 9, dt);
    const p = nearT(n, g, 5, 1, 0);
    if (p && p.d < 2.2 && !n.met) {
      n.met = 1;
      n.wag = 1;
      g.sniffed(n, p.e);
    }
    if (n.o.mops && n.cool < 0) {
      const t = g.legNear(n, 7);
      if (t) {
        n.latch = t;
        n.lt = 7 + Math.random() * 5;
        n.cool = 14;
        fx('kvik', { x: n.pos.x, z: n.pos.z });
        if (t.say) t.say(t.type === 'joga' ? ['Nádech… mám mopse… výdech.', 'Přijímám toho mopse.'] : L.mops, { force: 1 });
        else g.bubble(t, pick(L.mops));
      }
    }
  },
  latch(n, dt, g) {
    const t = n.latch;
    n.lt -= dt;
    const s = Math.sin(t.yaw),
      c = Math.cos(t.yaw),
      k = t.type === 'joga' ? -0.62 : 0.05;
    n.pos.x = t.pos.x + c * 0.17 + s * k;
    n.pos.z = t.pos.z - s * 0.17 + c * k;
    n.yaw = t.yaw + (t.type === 'joga' ? 0 : -1.3);
    n.v = 0;
    if (n.a) {
      if (n.a.actn !== 'beg') n.a.do('beg', 30);
      n.a.face.tongue = 0.8;
      n.a.face.jaw = 0.5;
      n.a.wag = 1;
    }
    t.slow = 0.5;
    if (every('mops' + n.i, 1.1)) g.parts.add(n.pos.x, n.pos.y + 0.7, n.pos.z, 0, 0.8, 0, { c: [1, 0.15, 0.3], s: 0.05, g: -0.4, d: 1.1 });
    if (n.lt < 0 || t.shake > 3) {
      if (t.shake > 3 && t.team) g.prog(t.team, 'mops');
      t.shake = 0;
      t.slow = 1;
      n.latch = null;
      if (n.a) n.a.actn = null;
      n.pos.x -= s * 0.8;
      n.pos.z -= c * 0.8;
      n.fall(1.2, -s * 3, -c * 3);
      n.cool = 12;
    }
  },
  hare(n, dt, g) {
    const q = nearT(n, g, n.hunt ? 40 : 13),
      H = g.haresHunt;
    if (H) {
      const d = hyp(H.pos.x - n.pos.x, H.pos.z - n.pos.z);
      if (d < 45) {
        n.big = 1;
        if (n.go(H.pos.x, H.pos.z, 6.2, dt, 0.9) && every('hb' + n.i, 1.2)) g.hareBite(n, H);
        return;
      }
    }
    if (q && q.e.kind === 'owner' && q.d > 7) {
    } else if (q) {
      n.hunt = 1;
      n.fl = 1.6;
      const a = Math.atan2(n.pos.x - q.e.pos.x, n.pos.z - q.e.pos.z);
      n.zz = (n.zz || 0) - dt;
      if (n.zz < 0) {
        n.zz = 0.35 + Math.random() * 0.6;
        n.za = (Math.random() - 0.5) * 2.3;
      }
      n.yaw = dampA(n.yaw, a + n.za * clamp(q.d / 5, 0.35, 1), 9, dt);
      n.v = damp(n.v, q.d < 6 ? 8.0 : 6.2, 6, dt);
      if (n.a) n.a.face.bulge = 1;
      if (g.W.dist(n.pos.x, n.pos.z) < 2.5) n.yaw = dampA(n.yaw, Math.atan2(n.home.x - n.pos.x, n.home.z - n.pos.z), 12, dt);
      return;
    }
    if (n.fl > 0) {
      n.fl -= dt;
      return;
    }
    n.hunt = 0;
    if (n.a) n.a.face.bulge = 0;
    n.wt = (n.wt || 0) - dt;
    if (n.wt < 0) {
      n.wt = 1 + Math.random() * 3;
      n.ts = Math.random() < 0.5 ? 1.6 : 0;
      n.ya = Math.random() * 6.28;
      if (hyp(n.pos.x - n.home.x, n.pos.z - n.home.z) > 18) n.ya = Math.atan2(n.home.x - n.pos.x, n.home.z - n.pos.z);
    }
    n.yaw = dampA(n.yaw, n.ya || 0, 3, dt);
    n.v = damp(n.v, n.ts || 0, 8, dt);
  },
  joga(n, dt, g) {
    if (n.pack) {
      n.a && n.a.actn === 'yoga' && (n.a.actn = null);
      return AI.dog(n, dt, g);
    }
    n.v = 0;
    n.yaw = dampA(n.yaw, n.o.yaw, 3, dt);
    if (n.slow === 0.5) {
      n.v = 0.7;
      n.slow = 1;
    } else if (hyp(n.pos.x - n.home.x, n.pos.z - n.home.z) > 1 && n.cool > 0) n.go(n.home.x, n.home.z, 1, dt);
    if (n.a && n.a.actn !== 'yoga' && n.v < 0.8) n.a.do('yoga', 9999);
    if (n.cool < 0 && nearT(n, g, 12)) {
      n.cool = 11 + Math.random() * 10;
      n.say(L.joga);
    }
  },
  statue(n, dt, g) {
    if (n.st === 'run') {
      n.walk(5.6, dt);
      n.rt = (n.rt || 14) - dt;
      if (n.rt < 0) {
        n.rt = 14;
        n.st = 'back';
      }
      if (n.a) {
        n.a.face.jaw = 0.7;
        n.a.face.bulge = 1;
      }
      return;
    }
    if (n.st === 'back') {
      if (n.go(n.home.x, n.home.z, 1.6, dt)) n.st = 'idle';
      if (n.a) {
        n.a.face.jaw = 0;
        n.a.face.bulge = 0;
      }
      return;
    }
    n.v = 0;
    n.yaw = n.o.yaw;
    if (n.a) {
      n.a.t = 1;
      n.a.face.bl = 9;
      if (!n.a.act) n.a.play('wave', { from: 1.4, loop: 0, sp: 0 });
    }
  },
  work(n, dt, g) {
    n.v = 0;
    n.face(n.o.hx, n.o.hz, dt, 3);
    if (n.o.k === 0 && n.a) {
      n.a.crouch = 0.55 + Math.sin(n.t * 1.6) * 0.35;
      if (every('kopa', 2.2) && nearT(n, g, 18)) {
        g.parts.dust(n.o.hx, n.o.hz, 4, [0.42, 0.28, 0.16]);
      }
    }
    if (n.cool < 0 && nearT(n, g, 13)) {
      n.cool = 9 + Math.random() * 14;
      n.say(L.work);
      if (n.a && n.o.k) n.a.play(pick(['laugh', 'drink', 'angry']));
    }
  },
  runner(n, dt, g) {
    const q = nearT(n, g, 9, 1, 0);
    n.walk(q ? 6.4 : 3.6, dt);
    if (n.a) {
      n.a.wave = 1;
      n.a.face.jaw = q ? 0.8 : 0.15;
      n.a.face.bulge = q ? 1 : 0;
    }
    if (n.cool < 0 && nearT(n, g, 14)) {
      n.cool = 10 + Math.random() * 8;
      n.say(q ? L.run[2] : L.run);
    }
  },
  kuryr(n, dt, g) {
    if (n.st === 'foot') {
      const q = n.thief;
      if (q && n.ft > 0) {
        n.ft -= dt;
        n.go(q.pos.x, q.pos.z, 5.2, dt, 1);
        if (n.cool < 0) {
          n.cool = 4;
          n.say(L.pizza[2]);
        }
      } else {
        n.st = 'idle';
        n.robbed = false;
      }
      return;
    }
    n.walk(6.6, dt);
    n.yaw += Math.sin(n.t * 1.3) * 0.012;
    const q = nearT(n, g, 1.0);
    if (q) {
      g.scooterHit(n, q.e);
      n.fall(3, Math.sin(n.yaw) * 5, Math.cos(n.yaw) * 5);
      g.crash(n);
    }
    if (n.cool < 0 && nearT(n, g, 16)) {
      n.cool = 12;
      n.say(L.pizza.slice(0, 2));
    }
  },
  grill(n, dt, g) {
    if (n.st === 'chase') {
      const q = n.thief;
      n.ct -= dt;
      if (!q || n.ct < 0) {
        n.st = 'back';
        return;
      }
      n.go(q.pos.x, q.pos.z, 5.4, dt, 0.8);
      if (n.a) n.a.face.brow = 1;
      if (n.cool < 0) {
        n.cool = 3.5;
        n.say(L.grill.slice(1));
      }
      if (hyp(q.pos.x - n.pos.x, q.pos.z - n.pos.z) < 1.1 && every('kleste', 2.5)) g.tongs(n, q);
      return;
    }
    if (n.st === 'back') {
      if (n.go(n.home.x, n.home.z, 1.5, dt)) n.st = 'idle';
      return;
    }
    n.v = 0;
    n.face(n.o.hx, n.o.hz, dt, 4);
    if (n.a) n.a.face.brow = 0;
    if (every('kour' + n.i, 0.35)) g.parts.add(n.o.hx, n.pos.y + 1.05, n.o.hz, 0.1, 0.7, 0, { c: [0.75, 0.74, 0.72], s: 0.07, grow: 0.25, g: -0.3, d: 1.8 });
    if (n.cool < 0 && nearT(n, g, 12)) {
      n.cool = 13;
      n.say(L.grill[0]);
    }
  },
  holub(n, dt, g) {
    n.v = 0;
    n.yaw = dampA(n.yaw, n.o.yaw, 3, dt);
    if (n.cool < 0 && nearT(n, g, 11)) {
      n.cool = 12;
      n.say(L.holub);
    }
  },
  tour(n, dt, g) {
    const l = n.lead;
    if (l) {
      if (!n.pub) {
        const h = g.W.poi('hospoda');
        if (hyp(n.pos.x - h.x, n.pos.z - h.z) < 17) {
          n.pub = 1;
          if (l.team) {
            g.earn(l.team, 60, 'Turista v hospodě');
            g.prog(l.team, 'tourpub');
          }
          n.say(['One beer please! Four beers!', 'Finally! The castle!'], { force: 1, lang: 'en' });
        }
      }
      n.lt -= dt;
      if (n.lt < 0) {
        n.lead = null;
        n.pub = 0;
        return;
      }
      const t = n.o.k ? g.npcs[n.o.first + n.o.k - 1] : l;
      const d = hyp(t.pos.x - n.pos.x, t.pos.z - n.pos.z);
      if (d > 1.15) n.go(t.pos.x, t.pos.z, clamp(d * 1.5, 1, 5.5), dt, 1.0);
      else n.v = damp(n.v, 0, 9, dt);
      if (n.cool < 0) {
        n.cool = 8 + Math.random() * 12;
        n.say(L.tour, { lang: 'en' });
        if (n.a) n.a.play('cheer');
      }
      return;
    }
    if (hyp(n.pos.x - n.home.x, n.pos.z - n.home.z) > 2) {
      n.go(n.home.x, n.home.z, 1.4, dt);
      return;
    }
    n.v = damp(n.v, 0, 8, dt);
    n.yaw = dampA(n.yaw, n.o.yaw + Math.sin(n.t * 0.3 + n.o.k) * 1.2, 2, dt);
    if (n.cool < 0 && nearT(n, g, 14)) {
      n.cool = 9 + Math.random() * 14;
      n.say(L.tour, { lang: 'en' });
      if (n.a) n.a.play(pick(['wave', 'phone', 'clap']));
    }
  },
  cop(n, dt, g) {
    const w = g.wanted;
    if (n.st === 'hide') {
      n.v = 0;
      const q = nearT(n, g, 16);
      if (q && n.cool < 0 && Math.random() < dt * 0.3) {
        n.cool = 18;
        n.say(L.cop.slice(3));
      }
      if (w) {
        n.st = 'chase';
        n.tg = w.e;
        n.ct = 16;
        fx('boing', { x: n.pos.x, z: n.pos.z });
        n.say(L.cop[0], { force: 1 });
        sample('sirena', { x: n.pos.x, z: n.pos.z, vol: 0.4 });
      } else if (n.t > 40 && !nearT(n, g, 30)) {
        n.t = 0;
        const s = g.hideSpot(n);
        if (s) {
          n.pos.x = s.x;
          n.pos.z = s.z;
        }
      }
      return;
    }
    if (n.st === 'chase') {
      n.ct -= dt;
      const e = n.tg;
      if (n.ct < 0 || !e) {
        n.st = 'walk';
        n.t = 0;
        g.wanted = null;
        return;
      }
      if (n.go(e.pos.x, e.pos.z, n.slow === 0.5 ? 2 : 5.0, dt, 1.2)) {
        g.fine(n, e);
        n.st = 'walk';
        n.t = 0;
      }
      n.slow = 1;
      return;
    }
    n.walk(1.5, dt);
    if (w) {
      n.st = 'hide';
      return;
    }
    if (n.t > 14 && !nearT(n, g, 9)) {
      n.st = 'hide';
      n.t = 0;
    }
  },
  fet(n, dt, g) {
    let q = nearT(n, g, n.st === 'go' ? 19 : 11);
    if (!q && n.hT > 0 && n.tgt && n.tgt.a) {
      n.hT -= dt;
      q = { e: n.tgt, d: hyp(n.tgt.pos.x - n.pos.x, n.tgt.pos.z - n.pos.z) };
      if (q.d > 60) {
        n.hT = 0;
        q = null;
      } else n.home.set(n.pos.x, 0, n.pos.z);
    }
    n.drunk = 0.7;
    if (n.a) {
      n.a.face.open = 0.62;
      n.a.face.dizzy = 0.18;
    }
    if (n.st === 'beer') {
      n.bt -= dt;
      n.v = damp(n.v, 0, 8, dt);
      if (n.a && !n.a.act) n.a.play('drink');
      if (n.bt < 0) n.st = 'idle';
      return;
    }
    if (n.st === 'flee') {
      n.ft -= dt;
      n.yaw = dampA(n.yaw, Math.atan2(n.pos.x - n.fx, n.pos.z - n.fz), 8, dt);
      n.v = damp(n.v, 5.2, 5, dt);
      if (n.ft < 0) n.st = 'idle';
      return;
    }
    if (n.calm > 0) {
      n.calm -= dt;
      q = null;
    }
    if (q && hyp(n.pos.x - n.home.x, n.pos.z - n.home.z) < 30 && !q.e.trip && g.W.litter(q.e.pos.x, q.e.pos.z) > 0.2) {
      if (n.st !== 'go') {
        n.st = 'go';
        n.say(L.fet);
        sample('kasel', { x: n.pos.x, z: n.pos.z, vol: 0.4 });
      }
      if (n.cool < 0) {
        n.cool = 6 + Math.random() * 5;
        n.say(L.fet);
      }
      const wob = Math.sin(n.t * 1.7) * 0.8;
      if (n.go(q.e.pos.x + wob, q.e.pos.z - wob, 3.1 + Math.sin(n.t * 0.9) * 1.3, dt, 0.9) || q.d < 1.1) g.prick(n, q.e);
      return;
    }
    n.st = 'idle';
    if (hyp(n.pos.x - n.home.x, n.pos.z - n.home.z) > 7) n.go(n.home.x, n.home.z, 1.2, dt);
    else {
      n.v = damp(n.v, 0, 6, dt);
      if (n.cool < 0 && n.a) {
        n.cool = 9;
        n.a.play('drunkg');
      }
    }
  },
};
// pigeons: peck, scatter, regroup and bomb
export class Pigeons {
  constructor(g, x, z, n = 16) {
    this.g = g;
    this.c = V3(x, 0, z);
    this.n = n;
    this.b = Array.from({ length: n }, (_, i) => ({ p: V3(x + (Math.random() - 0.5) * 5, 0, z + (Math.random() - 0.5) * 5), y: Math.random() * 6, h: 0, t: Math.random() * 3, i }));
    const geo = toGeo(q => {
      const c = lin(0x7d8594),
        d = lin(0x4b5563);
      q.ico([0, 0.1, 0], [0.055, 0.055, 0.095], c);
      q.ico([0, 0.175, 0.07], [0.032, 0.036, 0.034], d);
      q.tri([-0.01, 0.172, 0.1], [0.01, 0.172, 0.1], [0, 0.165, 0.13], lin(0xe0a53a));
      q.tri([-0.035, 0.1, -0.08], [0.035, 0.1, -0.08], [0, 0.085, -0.18], d);
      for (const s of [1, -1]) {
        q.ico([s * 0.024, 0.186, 0.088], 0.012, [0.95, 0.95, 0.95]);
        q.ico([s * 0.03, 0.186, 0.096], 0.006, [0.02, 0.02, 0.02]);
        q.tri([s * 0.035, 0.13, 0.05], [s * 0.035, 0.13, -0.06], [s * 0.22, 0.13, -0.03], c, undefined, [0, 0, 1]);
        q.box([s * 0.018, 0.03, 0], [0.006, 0.06, 0.006], lin(0xd9604a));
      }
    }, 6);
    const m = flatMat({ ns: '30.', vp: 'in float iFly;', v: 'if(aM.z>.5&&abs(position.x)>.1){ transformed.y+=sin(uTime*26.+instanceMatrix[3].x*9.)*.13*iFly; transformed.x*=mix(.32,1.,iFly); }' });
    this.fly = new T.InstancedBufferAttribute(new Float32Array(n), 1);
    geo.setAttribute('iFly', this.fly);
    this.m = new T.InstancedMesh(geo, m, n);
    this.m.frustumCulled = false;
    this.m.layers.enable(2);
    g.scene.add(this.m);
    this.st = 'peck';
    this.t = 0;
  }
  scare(e) {
    if (this.st !== 'peck') return;
    this.st = 'up';
    this.t = 0;
    this.e = e;
    sample('tlesk', { x: this.c.x, z: this.c.z, vol: 0.5, rate: 1.7, dur: 1.4 });
    this.g.pigeonsUp(e);
  }
  update(dt) {
    this.t += dt;
    const g = this.g,
      M = new T.Matrix4(),
      Q = new T.Quaternion(),
      E = new T.Euler();
    if (this.st === 'peck') {
      for (const e of g.ents)
        if (hyp(e.pos.x - this.c.x, e.pos.z - this.c.z) < (e.kind === 'dog' ? 5.5 : 2.6) && (e.v || 0) > 1.2) {
          this.scare(e);
          break;
        }
    }
    if (this.st === 'up' && this.t > 3.5) {
      this.st = 'bomb';
      this.t = 0;
      this.nb = 0;
    }
    if (this.st === 'bomb' && this.t > 9) {
      this.st = 'land';
      this.t = 0;
    }
    if (this.st === 'land' && this.t > 5) this.st = 'peck';
    const e = this.e;
    this.lead ||= V3();
    if (this.st === 'bomb' && e) {
      const a = this.t * 0.75,
        R = 15 * Math.cos(a * 2);
      this.lead.set(e.pos.x + Math.sin(a) * R, e.pos.y + 6.5, e.pos.z + Math.cos(a) * R);
      this.ly = Math.atan2(this.lead.x - (this.px ?? 0), this.lead.z - (this.pz ?? 0));
      this.px = this.lead.x;
      this.pz = this.lead.z;
      if (Math.abs(R) < 3 && every('bomba', 0.16)) {
        const q = this.b[Math.floor(Math.random() * this.n)].p;
        g.bomb(q.x, q.y, q.z);
      }
    }
    this.b.forEach((b, i) => {
      let f = 1;
      if (this.st === 'peck') {
        f = 0;
        b.t -= dt;
        if (b.t < 0) {
          b.t = 0.4 + Math.random() * 2;
          b.y += (Math.random() - 0.5) * 2;
          b.w = Math.random() < 0.4 ? 0.5 : 0;
          if (hyp(b.p.x - this.c.x, b.p.z - this.c.z) > 4) b.y = Math.atan2(this.c.x - b.p.x, this.c.z - b.p.z);
        }
        b.p.x += Math.sin(b.y) * (b.w || 0) * dt;
        b.p.z += Math.cos(b.y) * (b.w || 0) * dt;
        b.p.y = damp(b.p.y, g.W.height(b.p.x, b.p.z), 10, dt);
      } else {
        const row = Math.ceil(i / 2),
          s = i % 2 ? 1 : -1;
        if (this.st === 'up') v.set(this.c.x + Math.sin(this.t + i) * 9, this.c.y + 7 + (i % 4), this.c.z + Math.cos(this.t + i) * 9);
        else if (this.st === 'bomb')
          v.set(this.lead.x - Math.sin(this.ly) * row * 0.8 + Math.cos(this.ly) * s * row * 0.7, this.lead.y + Math.sin(this.t * 3 + i) * 0.15, this.lead.z - Math.cos(this.ly) * row * 0.8 - Math.sin(this.ly) * s * row * 0.7);
        else {
          const a = i * 2.4;
          v.set(this.c.x + Math.sin(a) * (1 + i * 0.16), g.W.height(this.c.x, this.c.z), this.c.z + Math.cos(a) * (1 + i * 0.16));
        }
        const o = b.p.x,
          oz = b.p.z;
        b.p.lerp(v, 1 - Math.exp(-dt * 2.6));
        if (hyp(b.p.x - o, b.p.z - oz) > 0.01) b.y = dampA(b.y, Math.atan2(b.p.x - o, b.p.z - oz), 8, dt);
      }
      this.fly.setX(i, f);
      const pk = this.st === 'peck' && !b.w && Math.sin(b.t * 14) > 0.3 ? 0.8 : 0;
      M.compose(b.p, Q.setFromEuler(E.set(pk, b.y, 0, 'YXZ')), v.set(1.25, 1.25, 1.25));
      this.m.setMatrixAt(i, M);
    });
    this.fly.needsUpdate = true;
    this.m.instanceMatrix.needsUpdate = true;
  }
}
const v = V3();
export function populate(g) {
  // fixed cast around the real places
  const W = g.W,
    P = k => W.poi(k),
    I = W.info,
    N = [];
  const add = (t, d, x, z, o) => {
    const n = new Npc(g, t, d, x, z, o);
    N.push(n);
    return n;
  };
  const r = rng(12);
  const ven = Object.fromEntries(I.vendors.map(q => [q[0], q]));
  for (const k of ['parky2', 'voditka', 'parky']) {
    const q = ven[k];
    if (q) add('vendor', k === 'voditka' ? CAST.punk : CAST.vendor, q[1], -q[2], { yaw: Math.PI / 2 + q[3], shop: k }).r = 0;
  }
  const nodes = W.nodes.filter(n => W.dist(n.x, n.z) > 2);
  for (let i = 0; i < 9; i++) {
    const n = nodes[Math.floor(r() * nodes.length)];
    const w = add('walker', randomWalker(r), n.x, n.z, { sp: 0.9 + r() * 0.6 });
    if (i % 2) {
      const b = ['jezevcik', 'corgi', 'labrador', 'jack', 'pudl'][(i >> 1) % 5];
      const d = add('dog', { breed: b }, n.x + 1, n.z, { R: 3 });
      d.master = w;
      w.pet = d;
    }
  }
  const seats = I.seats.filter(s => hyp(s[0] + 178, s[1] + 67) < 13);
  for (let i = 0; i < 6; i++) {
    const s = seats[Math.floor(((i + 0.5) / 6) * seats.length)];
    if (s) add('sit', randomWalker(r), s[0], -s[1], { yaw: Math.PI / 2 + s[2] + Math.PI / 2, beer: 1 }).r = 0;
  }
  const cop = add('cop', NPCS.policajt, 392, 62, { st: 'hide' });
  const F = [
    [112, 47],
    [119, 60],
  ];
  add('fet', NPCS.fet1, F[0][0], F[0][1]);
  add('fet', NPCS.fet2, F[1][0], F[1][1]);
  CAST.joga.forEach((d, i) => add('joga', d, 300 + i * 2.6, 78 - i * 0.8, { quad: 1, yaw: 2.4 }));
  add('statue', CAST.statue, 8.5, -10, { yaw: 2.2 });
  const wx = 246,
    wz = 86;
  CAST.work.forEach((d, i) => add('work', d, wx + Math.sin(i * 1.26) * (i ? 1.9 : 1.1), wz + Math.cos(i * 1.26) * (i ? 1.9 : 1.1), { k: i, hx: wx, hz: wz }));
  g.hole = { x: wx, z: wz, r: 0.95 };
  const n1 = nodes[Math.floor(r() * nodes.length)],
    n2 = W.nodes[W.nearest(60, -30)];
  add('runner', CAST.runner, n1.x, n1.z);
  add('kuryr', CAST.kuryr, n2.x, n2.z);
  const gr = I.grills[0];
  add('grill', CAST.grill, gr[0] - 1, -gr[1] + 0.3, { hx: gr[0], hz: -gr[1] });
  add('holub', CAST.holub, 352, 74, { yaw: 1.0 });
  const b = P('brana');
  const first = N.length;
  CAST.tour.forEach((d, i) => add('tour', d, b.x - 5 + i * 1.1, b.z + 4 + (i % 2), { k: i, first, yaw: -2 }));
  add('bookie', CAST.bookie, 398, 34, { yaw: 0.6 });
  [
    ['husky', 409, 40],
    ['vlcak', 412, 46],
    ['pudl', 405, 36],
    ['mops', 330, 74],
    ['corgi', 186, -114],
    ['jack', 196, -108],
    ['labrador', 170, -100],
  ].forEach(([k, x, z]) => add('dog', { breed: k }, x, z, { R: k === 'mops' ? 26 : 12, mops: k === 'mops' }));
  [
    [290, 60],
    [232, 40],
    [120, -90],
    [60, -60],
    [-20, 60],
    [-110, 60],
    [250, -80],
    [150, 20],
  ].forEach(([x, z], i) => (add('hare', { breed: 'hare', gold: i === 5 }, x, z).gold = i === 5));
  g.pigeons = new Pigeons(g, 349, 76);
  return N;
}
