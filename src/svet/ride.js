// Travelling: a plank over a beer barrel, Karel jumps on the other end. The new island loads while the pair whirls above the clouds,
// then they fall into it for real. Everybody of the party flies together, nobody can be left behind.
import * as T from 'three';
import { flatMat } from '../gfx.js';
import { toGeo, lin } from '../lp.js';
import { fx, sample, every, ambience } from '../audio.js';
import { fetchMap } from './mapa.js';
import { BASE } from '../game.js';
const hyp = Math.hypot,
  cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)),
  SKY = 2000, // x of the place above the clouds
  UP = 1.25, // seconds from the kick to the clouds
  MIN = 6.5, // at least this long in the clouds, so that the mug can be caught
  DROP = 58; // metres of the fall
const T_ = {
  zpet: ['Krátký. Přidáme pytel.', 'Vítr. Zkusíme to po obědě.'],
};
let plankG, mat;
const M = () => (mat ||= flatMat({ ns: '12.' }));
export const plank = () => {
  plankG ||= toGeo(q => {
    const w = lin(0x9a6a3c),
      i = lin(0x3a3a40),
      b = lin(0x7a4a28);
    q.box([0, 0.62, 0], [0.42, 0.07, 3.6], w);
    for (const z of [-1.5, 1.5]) q.box([0, 0.665, z], [0.44, 0.02, 0.12], i);
    q.tube([[-0.34, 0.29, 0], [-0.12, 0.29, 0], [0.12, 0.29, 0], [0.34, 0.29, 0]], [0.25, 0.29, 0.29, 0.25], b, [[0, 1]], { n: 10, ref: [0, 0, 1] });
    for (const x of [-0.17, 0.17]) q.tube([[x - 0.03, 0.29, 0], [x + 0.03, 0.29, 0]], 0.298, i, [[0, 1]], { n: 10, ref: [0, 0, 1] });
  }, 4);
  const m = new T.Mesh(plankG, M());
  m.layers.enable(2);
  return m;
};

export const ride = {
  // everybody goes to another island. o.ride = 0: only a short black picture (tests, joining a party)
  travel(to, o = {}) {
    if (this.ride || to === this.isl || !to) return false;
    this.send({ k: 'svet:jedem', to, r: o.ride ?? 1 });
    return this.rideGo(to, o);
  },
  rideGo(to, o = {}) {
    if (this.ride) return false;
    const R = (this.ride = { to, from: this.isl, t: 0, ph: 'odpal', fast: o.ride === 0, quiet: o.quiet, top: null, mug: null, pack: null, err: null, a: 0, w: 2.4 });
    this.rideClear();
    fetchMap(to).then(
      p => (R.pack = p),
      e => {
        console.warn('travel', e);
        R.err = e;
      },
    );
    for (const t of this.teams) for (const e of [t.owner, t.dog]) if (e.mine && this.roomOf(e)) this.moveIn(e, this.roomOf(e), this.roomOf(e).exits().find(q => q.door), 0, 1, 0);
    const t = this.team0,
      o_ = t.owner;
    R.x = o_.pos.x;
    R.z = o_.pos.z;
    this.openMode({
      id: 'cesta',
      input: 'none',
      cam: (g, dt, c) => this.rideCam(dt, c),
      act: () => ({ i: '🍺', n: R.ph === 'pada' ? 'NAHORU' : 'CHYTIT', pri: 9, f: () => this.rideAct() }),
    });
    if (R.fast) {
      R.ph = 'nebe';
      this.fxv.fade = 0;
    } else {
      R.plank = plank();
      R.plank.position.set(R.x, this.W.height(R.x, R.z), R.z);
      R.plank.rotation.y = o_.yaw;
      this.scene.add(R.plank);
      fx('boing', { x: R.x, z: R.z });
    }
    return true;
  },
  // nothing half finished may fly along
  rideClear() {
    if (this.mode) this.closeMode();
    const t = this.team0;
    this.tug = null;
    t.sp = null;
    t.fl = undefined;
    if (t.cart) this.cartOff ? this.cartOff(t) : (t.cart = null);
    for (const e of [t.owner, t.dog]) {
      if (!e.mine) continue;
      e.thr = null;
      e.down = 0;
      e.run = 0;
      if (e.a.actn) e.a.actn = null;
    }
  },
  rideAct() {
    const R = this.ride,
      e = this.me;
    if (!R) return;
    if (R.ph === 'pada') {
      // who pulls last lies on top
      if ((e.tahT || 0) > this.time) return;
      e.tahT = this.time + 0.45;
      this.rideTop(e.kind);
      this.send({ k: 'svet:tah', id: this.team0.id, w: e.kind });
    } else if (R.ph === 'nebe' && !R.mug && R.near === e.kind) {
      this.rideMug(e.kind);
      this.send({ k: 'svet:mok', id: this.team0.id, w: e.kind });
    } else fx('svist', { vol: 0.3 });
  },
  rideTop(k) {
    const R = this.ride;
    if (!R || R.top === k) return;
    R.top = k;
    fx('napni', { vol: 0.7 });
    this.shake(0.12);
  },
  rideMug(k) {
    const R = this.ride,
      t = this.team0;
    if (!R || R.mug) return;
    R.mug = k;
    if (k === 'owner') {
      fx('cink');
      t.beer = 1;
    } else {
      sample('smichM', { vol: 0.3 });
      fx('kousnuti');
      if (t.dog.mine) t.dog.drunk = Math.min(1, t.dog.drunk + 0.12);
    }
  },
  // the game always wakes up in the park (every module can count on it), a moment later we are where the last evening ended
  rideHome(dt) {
    if (this.homeT === null || this.paused || this.ride) return;
    if ((this.homeT = (this.homeT || 0) + dt) < 0.5) return;
    this.homeT = null;
    const to = (new URLSearchParams(location.search).get('isl') || (/[?&]vista/.test(location.search) && 'vista')) || this.md('svet').isl;
    if (to && to !== this.isl && this.simHost()) this.travel(to, { ride: 0 });
  },
  // ---------- every frame ----------
  rideStep(dt) {
    const R = this.ride;
    this.rideHome(dt);
    if (!R) return;
    R.t += dt;
    const t = this.team0,
      W = this.W;
    if (R.ph === 'odpal') {
      const k = R.t / UP;
      if (R.plank) R.plank.rotation.x = -0.32 * cl(R.t * 9);
      this.ridePair(R.x, R.z, 0.3 + 46 * k * k + 9 * k, 0.55, R.t * 7);
      if (R.t > UP) {
        R.ph = 'nebe';
        R.t = 0;
        this.fxv.fade = 0.25;
        R.plank && R.plank.removeFromParent();
        R.plank = null;
      }
      return;
    }
    if (R.ph === 'nebe') {
      W.land.visible = false;
      if (this.isle) this.isle.visible = false;
      const I = this.ui.in,
        me = this.me === t.dog ? 1 : -1;
      R.w = cl(R.w + ((I.x || 0) * me * 3 - (R.w - 2.4) * 0.5) * dt, -5, 6);
      R.a += R.w * dt;
      const i = this.teams.indexOf(t);
      this.ridePair(SKY + (i < 0 ? 0 : i) * 7, 0, 30 + Math.sin(R.t * 1.3) * 0.7, 1.05, R.a);
      this.rideMugStep(R, dt);
      if (R.err && R.t > 2.5) return this.rideDown(R, 1);
      if (R.pack && !R.work) {
        // built in small pieces, so the picture keeps moving
        R.work = 1;
        const breath = () => new Promise(r => setTimeout(r, 12));
        this.isleStop();
        W.unload();
        W.build(R.pack, breath).then(
          () => (R.done = 1),
          e => {
            console.error(e);
            R.done = 1;
          },
        );
        W.land.visible = false;
      }
      if (R.done && R.t > (R.fast ? 0.2 : MIN)) this.rideDown(R);
      return;
    }
    // falling into the new place
    const k = R.t,
      y = Math.max(0, DROP - 4 * k - 6.2 * k * k),
      top = R.top || 'dog';
    this.ridePair(R.x, R.z, y, 0.42, R.a + k * (3 - cl(k, 0, 2.6)), top);
    if (every('vitr1', 0.35)) fx('svist', { vol: 0.25 });
    if (y <= 0) this.rideLand(R, top);
  },
  // places both of us at a height above a spot, whirling around the middle of the leash
  ridePair(x, z, air, r, a, top) {
    const t = this.team0;
    t.leash.init = false; // no rope trailing down to the ground
    for (const e of [t.owner, t.dog]) {
      if (!e.mine) continue;
      const s = e === t.owner ? 1 : -1;
      e.pos.x = x + Math.sin(a) * r * s;
      e.pos.z = z + Math.cos(a) * r * s;
      e.pos.y = this.W.height(e.pos.x, e.pos.z);
      e.vx = e.vz = e.v = e.vy = 0;
      e.air = air + (top ? (e.kind === top ? 0.75 : 0) : s * Math.sin(a * 0.7) * 0.3);
      e.yaw = Math.atan2(-Math.sin(a) * s, -Math.cos(a) * s);
      e.a.lastYaw = e.yaw;
      e.in.m = 0;
      if (e.kind === 'dog') e.a.spin = 1;
      else e.a.sit = 0;
    }
  },
  // the mug flew off as well and circles around them the other way
  rideMugStep(R, dt) {
    const t = this.team0;
    R.ma = (R.ma || 2) - 1.15 * dt;
    R.near = null;
    if (R.mug || R.fast) return;
    const c = t.owner.pos.clone().add(t.dog.pos).multiplyScalar(0.5),
      x = c.x + Math.sin(R.ma) * 1.15,
      z = c.z + Math.cos(R.ma) * 1.15;
    let bd = 0.75;
    for (const e of [t.owner, t.dog]) {
      const d = hyp(e.pos.x - x, e.pos.z - z);
      if (d < bd) ((bd = d), (R.near = e.kind));
    }
    R.mp = [x, c.y + Math.min(t.owner.air, t.dog.air) + 1.0 + Math.sin(R.t * 2.2) * 0.12, z];
    // nobody caught it: the robot has a go near the end, otherwise it comes back empty
    const bot = [t.owner, t.dog].find(e => e.ctl === 'bot');
    if (bot && R.near === bot.kind && R.t > 4.2 && every('botmok', 0.4)) {
      this.rideMug(bot.kind);
      this.send({ k: 'svet:mok', id: t.id, w: bot.kind });
    }
  },
  rideDown(R, back) {
    R.ph = 'pada';
    R.t = 0;
    R.back = back;
    if (!back) {
      this.isl = R.to;
      const m = this.md('svet');
      // a look through the direct link does not move the saved game
      if (!(R.fast && /[?&](vista|isl=)/.test(location.search))) {
        m.isl = R.to;
        m.isn = (m.isn || 0) + 1;
      }
      this.isleStart(R.from);
      if (!this.simHost()) this.send({ k: 'svet:jsem' });
      this.save();
    }
    this.W.land.visible = true;
    if (this.isle) this.isle.visible = true;
    const p = this.W.poi('start'),
      i = Math.max(0, this.teams.indexOf(this.team0));
    if (!back) {
      // they fall in front of the stall
      R.x = BASE.x + Math.sin(BASE.yaw) * 14.5 - i * 2.4;
      R.z = BASE.z + Math.cos(BASE.yaw) * 14.5;
      this.cam.yaw = BASE.yaw + Math.PI;
    }
    this.W.t = 0;
    this.lightNow();
    this.fxv.fade = 0.1;
    if (R.fast) this.rideLand(R, null);
  },
  rideLand(R, top) {
    const t = this.team0,
      p = { x: R.x, y: this.W.height(R.x, R.z), z: R.z };
    this.ride = null;
    this.closeMode();
    for (const e of [t.owner, t.dog]) {
      if (!e.mine) continue;
      e.air = 0;
      e.a.spin = 0;
      this.W.collide(e.pos, e.sizeR);
      e.pos.y = this.W.height(e.pos.x, e.pos.z);
      if (top && e.kind !== top) this.fall(e, 2.1, 0.4, 0.3);
      else if (top) ((e.vy = 3.4), (e.air = 0.4)); // bounced off the friend under him
    }
    if (!R.back) this.placeBase(t, Math.max(0, this.teams.indexOf(t)));
    this.cam.yaw = t.owner.yaw;
    this.snap = 1;
    t.leash.init = false;
    ambience(this.phase === 'noc');
    if (top) {
      this.parts.dust(p.x, p.z, 22, [0.55, 0.46, 0.33], 2.6);
      this.decals.add(p.x, p.z, 0.8, [0.2, 0.15, 0.1], 0.45, 60);
      fx('bum', { x: p.x, z: p.z, vol: 1 });
      fx('drzka', { x: p.x, z: p.z });
      this.shake(0.7);
    }
    if (R.back) setTimeout(() => this.bubble(t.owner, T_.zpet[0], { force: 1 }), 1200);
    if (R.next && R.next !== this.isl) this.rideGo(R.next, { ride: 0 });
  },
  // ---------- picture ----------
  rideCam(dt, c) {
    const R = this.ride,
      t = this.team0;
    if (!R) return false;
    const m = this.me,
      x = (t.owner.pos.x + t.dog.pos.x) / 2,
      z = (t.owner.pos.z + t.dog.pos.z) / 2,
      y = m.pos.y + (t.owner.air + t.dog.air) / 2 + 0.6,
      cy = this.cam.yaw + (R.ph === 'nebe' ? R.t * 0.12 : 0);
    let d = this.ui.portrait ? 6 : 4.4,
      up = 0.6;
    if (R.ph === 'odpal') up = -1.2 * cl(R.t * 2);
    if (R.ph === 'pada') {
      const h = t.owner.air;
      up = 1.4 + cl(h / 20) * 4.2; // from above: the whole island under them
      d = 3.6 + cl(h / 30) * 1.2;
    }
    c.position.set(x - Math.sin(cy) * d, y + up, z - Math.cos(cy) * d);
    const gy = this.W.height(c.position.x, c.position.z) + 0.5;
    if (c.position.y < gy) c.position.y = gy;
    c.up.set(0, 1, 0);
    c.lookAt(x, y, z);
    const f = this.gfx.baseFov + (R.ph === 'pada' ? 12 : 0);
    if (Math.abs(c.fov - f) > 0.1) {
      c.fov = f;
      c.updateProjectionMatrix();
    }
    this.cam.p.copy(c.position);
    this.cam.t.set(x, y, z);
    this.fxv.fade = Math.min(1, this.fxv.fade + dt * 1.6);
    // the mug
    const g = t.mug;
    if (R.ph === 'nebe' && R.mp && !R.mug) {
      g.visible = true;
      g.position.set(...R.mp);
      g.rotation.set(R.t * 1.1, R.t * 2, 0.5);
    }
    return true;
  },
};
