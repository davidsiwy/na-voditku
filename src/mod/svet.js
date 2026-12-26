// The world around the features: day and night, houses you can enter, several islands.
// Everybody else uses only the functions put on g here, the format is on the BOARD under svet.
import * as T from 'three';
import { flatMat } from '../gfx.js';
import { Geo, lin } from '../lp.js';
import { rooms, doorway } from '../svet/rooms.js';
import { day } from '../svet/day.js';
import { ride } from '../svet/ride.js';
import { pubInit } from '../svet/pub.js';
import { MODS } from '../mods.js';

let doorM;
// everything bound to the island I am on
const isle = {
  // the map and its people exist: build what belongs to this place. At the start of the game and after every journey (from = where we were).
  isleStart(from) {
    const P = this.park_;
    if (P && this.isl === 'park') {
      // the same people and holes as before, modules hold on to them
      this.npcs.push(...P.npcs);
      ({ hole: this.hole, pigeons: this.pigeons, jeh: this.jeh, spots: this.spots, traps: this.traps } = P);
      for (const m of P.m) m.visible = true;
      this.park_ = null;
    } else if (from) this.people();
    this.isle = new T.Group();
    this.scene.add(this.isle);
    this.isleOn = this.isl;
    for (const k in this.rooms_) if (this.rooms_[k].island === this.isl) this.roomDry(this.rooms_[k]);
    this.isleDoors();
    this.isleShow();
    if (from) this.lightNow();
    if (this.team0) this.isleIn(from);
    else this.isleWait = 1; // start of the game: the pair does not exist yet
    if (this.net && this.net.isHost && from) setTimeout(() => this.net && this.net.isHost && this.modSync(), 800);
  },
  isleIn(from) {
    this.isleWait = 0;
    this.isleHook('enter');
    this.emit('island', { id: this.isl, from: from || null });
  },
  // everything that stands on this island goes away
  isleStop() {
    this.isleHook('leave');
    for (const n of this.npcs) {
      n.kill();
      if (n.rope) n.rope.clear();
    }
    if (this.isl === 'park') {
      // the park only waits for us, creatures of the moment are gone
      const { hole, pigeons, jeh, spots, traps } = this,
        m = [pigeons && pigeons.m, ...jeh.map(q => q.m), ...traps.map(q => q.m)].filter(q => q && q.visible);
      for (const q of m) q.visible = false;
      this.park_ = { npcs: this.npcs.filter(n => n.type !== 'potvora'), hole, pigeons, jeh, spots, traps, m };
      this.jeh = [];
      this.traps = [];
      this.pigeons = null;
    }
    this.npcs.length = 0;
    for (const l of [this.foods, this.poops]) {
      for (const q of l) q.m && q.m.removeFromParent();
      l.length = 0;
    }
    for (const q of [...this.traps]) this.trapOff(q);
    for (const c of this.carts || []) c.m.removeFromParent();
    this.carts = this.pl_ = this.hole = this.goal = this.wp = this.gw_ = this.haresHunt = null;
    this.spots = [];
    this.marksI ||= {}; // whose tree is whose, every island remembers its own
    this.marksI[this.isl] = this.marks_;
    for (const k in this.rooms_) if (this.rooms_[k].dry) this.roomDrop(this.rooms_[k]);
    this.isle.traverse(m => m.geometry && m.geometry.dispose());
    this.isle.removeFromParent();
    this.isle = null;
  },
  isleHook(k) {
    for (const m of MODS)
      if (m !== me && m[k] && this.modOn(m))
        try {
          this.modRun = m;
          m[k](this, this.isl);
        } catch (e) {
          console.error('module ' + m.id, e);
        }
    this.modRun = null;
  },
  // meshes of a module that lives only on some islands are put away with it
  isleShow() {
    this.marks_ = (this.marksI && this.marksI[this.isl]) || undefined;
    const away = (this.away_ ||= []);
    for (const o of [...this.scene.children]) {
      const m = o.userData.mod;
      if (m && m.islands && !m.islands.includes(this.isl)) {
        this.scene.remove(o);
        away.push(o);
      }
    }
    for (let i = away.length - 1; i >= 0; i--) if (away[i].userData.mod.islands.includes(this.isl)) this.scene.children.push(...away.splice(i, 1).map(o => ((o.parent = this.scene), o)));
  },
  // remembers which module put a mesh into the scene
  isleTags() {
    const g = this,
      add = this.scene.add;
    this.scene.add = function (...l) {
      if (g.modRun && g.modRun.islands) for (const o of l) if (o) o.userData.mod = g.modRun;
      return add.apply(this, l);
    };
  },
  // doors of the houses, all in one mesh
  isleDoors() {
    const q = new Geo(5, 0.06),
      W = this.W;
    for (const k in this.rooms_) {
      const r = this.rooms_[k];
      if (!r.dry || r.def.look === 0) continue;
      for (const e of r.exits()) {
        if (!e.door || e.look === 0) continue;
        const { x, z, yaw } = e.door,
          s = Math.sin(yaw),
          c = Math.cos(yaw),
          y = W.height(x - s * 0.5, z - c * 0.5) - 0.02,
          i0 = q.p.length;
        doorway(q, x - s * 0.1, z - c * 0.1, yaw, { hole: 0xffa94a, glow: 0.3 });
        // two lanterns so that it is found at night
        for (const a of [-0.95, 0.95]) q.ico([x + c * a - s * 0.22, 1.9, z - s * a - c * 0.22], [0.09, 0.13, 0.09], lin(0xffd27a), [[0, 1]], { m: [0, 1.4, 0] });
        for (let i = i0 + 1; i < q.p.length; i += 3) q.p[i] += y;
      }
    }
    if (!q.p.length) return;
    const m = new T.Mesh(q.build(), (doorM ||= flatMat({ ns: '9.' })));
    m.layers.enable(2);
    this.isle.add(m);
  },
};

const me = {
  id: 'svet',
  order: 0, // first: the others call g.defRoom in their init
  init(g) {
    Object.assign(g, rooms, day, isle, ride);
    g.isleTags();
    g.isl = g.W.id || 'park';
    g.roomWorld();
    g.dayInit();
    pubInit(g);
  },
  step(g, dt) {
    if (g.isleWait) g.isleIn(null);
    g.dayStep(dt);
    g.rideStep(dt);
    g.roomStep(dt);
  },
  act(g, e) {
    if (!g.room || e.kind !== 'owner' || e.down > 0) return null;
    const h = g.thingHeld(e);
    if (h) return { i: '🪑', n: 'HODIT', pri: 6, f: () => g.thingThrow(e, h) };
    const th = g.thingNear(e);
    return th ? { i: th.kg < 1.5 ? '🍺' : '🪑', n: 'ZVEDNOUT', pri: 5, f: () => g.thingTake(e, th) } : null;
  },
  msg: {
    jedem(g, o) {
      if (g.ride && g.ride.to !== o.to) g.ride.next = o.to;
      else g.rideGo(o.to, { ride: o.r });
    },
    // somebody came later and is on another island than the host
    kde(g, o) {
      if (o.i === g.isl) return;
      if (g.ride) g.ride.next = o.i;
      else g.rideGo(o.i, { ride: 0 });
    },
    // he has just arrived where I am: tell him what is going on here
    jsem(g) {
      if (g.net && g.net.isHost) g.modSync();
    },
    tah(g, o) {
      if (o.id === g.team0.id) g.rideTop(o.w);
    },
    mok(g, o) {
      if (o.id === g.team0.id) g.rideMug(o.w);
    },
    cas(g, o) {
      g.dayIn(o);
    },
    // my partner went through a door and I hang on his leash
    dvere(g, o) {
      const t = g.teams.find(q => q.id === o.id),
        r = g.rooms_[o.r];
      if (!t || !r || !r.dry) return;
      const e = t[o.w];
      if (e.mine) g.moveIn(e, r, o.q ? r.exit(o.q) : null, o.i, 1, o.s);
    },
    veci(g, o) {
      g.thingsIn(o);
    },
    drz(g, o) {
      g.thingHoldIn(o);
    },
    zlom(g, o) {
      const th = g.thingBy(o.r, o.i);
      if (!th) return;
      th.x = o.x;
      th.z = o.z;
      g.thingBreak(th, 1);
    },
    pryc(g, o) {
      for (const i of o.a) {
        const th = g.thingBy(o.r, i);
        if (th) th.gone = th.far = th.dirty = true;
      }
    },
  },
  sync(g, send) {
    send({ k: 'svet:kde', i: g.ride ? g.ride.to : g.isl });
    g.daySend(send);
    g.thingsSync(send);
  },
  // where the party lives: the later journey wins
  merge(a, b) {
    const n = (b.isn || 0) > (a.isn || 0) ? b : a;
    return Object.assign(a, { den: Math.max(a.den || 1, b.den || 1), isl: n.isl, isn: n.isn });
  },
};
export default me;
