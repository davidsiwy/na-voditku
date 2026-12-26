// A game of eight-ball where the dog is the cue. State of the match, turns, network, bodies around the table.
// Every phone runs the same simulation from the same shot. The phone of the one who shot decides what it meant and sends the truth to the others.
import * as T from 'three';
import { audio as SND, fx, every } from '../audio.js';
import { mug as glass } from '../leash.js';
import { flatMat } from '../gfx.js';
import { toGeo, lin } from '../lp.js';
import { Sim, rack, ball, QUIRK, REST, FALL, OUT, HELD, TABLE } from './fyzika.js';
import { judge, think, onBlack, left, kind } from './pravidla.js';
import { Table, S, TOP, colOf } from './stul.js';
import { Plank, hands, V, clamp, lerp, damp, UP } from './prkno.js';
import { PoolUI } from './ovladani.js';

const BASE = [1, 2, 3, 4, 8, 9, 10, 11, 12],
  A = TABLE.a * S + 0.225, // outer size of the table
  B = TABLE.b * S + 0.225,
  RB = TABLE.R * S,
  r4 = v => Math.round(v * 1e4) / 1e4,
  SWING = 0.1, // from letting go to the hit
  STOP = 0.07; // the world stands still while the nose meets the ball
const dampA = (a, b, k, dt) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * (1 - Math.exp(-k * dt));

// ---------- little sounds of the table ----------
function tick(f0, f1, d, v, noise = 0) {
  const c = SND.ctx;
  if (!c || !SND.on || c.state !== 'running') return;
  const t = c.currentTime + 0.002,
    o = c.createOscillator(),
    g = c.createGain();
  o.frequency.setValueAtTime(f0, t);
  o.frequency.exponentialRampToValueAtTime(f1, t + d);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(v, t + 0.0015);
  g.gain.exponentialRampToValueAtTime(0.0006, t + d);
  o.connect(g);
  g.connect(SND.main);
  o.start(t);
  o.stop(t + d + 0.02);
  if (noise && SND.noise) {
    const n = c.createBufferSource(),
      h = c.createGain(),
      l = c.createBiquadFilter();
    n.buffer = SND.noise;
    l.type = 'lowpass';
    l.frequency.value = f0 * 1.6;
    h.gain.setValueAtTime(v * noise, t);
    h.gain.exponentialRampToValueAtTime(0.0006, t + d * 1.4);
    n.connect(l);
    l.connect(h);
    h.connect(SND.main);
    n.start(t, 0.1, d * 1.5);
  }
}
const SOUND = {
  bb: v => tick(2300, 1500, 0.045, clamp(v * 0.16, 0.012, 0.5), 0.5),
  cu: v => tick(210, 120, 0.08, clamp(v * 0.1, 0.01, 0.35), 0.8),
  po: v => {
    tick(260, 90, 0.16, 0.5, 1);
    setTimeout(() => tick(1500, 1100, 0.04, 0.12, 0.4), 150);
  },
  ven: () => {
    tick(900, 200, 0.2, 0.3, 1);
    setTimeout(() => tick(1700, 1200, 0.05, 0.3, 0.6), 420);
    setTimeout(() => tick(1600, 1200, 0.05, 0.16, 0.6), 640);
  },
};

export class Pool {
  // o: { id, x, z, yaw, house: { key: npc role, name, sigma, tough, lines }, T: texts }
  constructor(g, o) {
    Object.assign(this, o);
    this.g = g;
    this.yaw = o.yaw || 0;
    this.sim = new Sim();
    rack(this.sim, BASE, 7);
    this.M = null;
    this.ph = 'klid'; // klid, aim, swing, roll, wait, over
    this.t = 0;
    this.aim = { x: 1, y: 0 };
    this.pull = 0;
    this.spin = { x: 0, y: 0 };
    this.stiff = 1;
    this.eye = 0; // until when the one who should watch the table looks at somebody's glass
    this.clinks = 0;
    this.drunk = 0; // of the house player
    this.grab = null; // a ball in somebody's nose: { id, x, y, x0, y0, t }
    this.cam = 0;
    this.li = 0;
    this.np = {};
  }
  build() {
    const g = this.g;
    this.y = g.W.height(this.x, this.z);
    this.tab = new Table();
    this.tab.g.position.set(this.x, this.y, this.z);
    this.tab.g.rotation.y = this.yaw;
    g.scene.add(this.tab.g);
    this.tab.g.updateMatrixWorld(true);
    // the cue of the house, one metre long, stretched as needed
    this.cue = new T.Mesh(
      toGeo(q => {
        q.tube([[0, 0, 0], [0, 0, -0.012]], 0.0065, lin(0x3a7ac8), [[0, 1]], { n: 6 });
        q.tube([[0, 0, -0.012], [0, 0, -0.03]], 0.0068, lin(0xf3efe2), [[0, 1]], { n: 6 });
        q.tube([[0, 0, -0.03], [0, 0, -0.68]], [0.007, 0.012], lin(0xd9a860), [[0, 1]], { n: 6 });
        q.tube([[0, 0, -0.68], [0, 0, -1]], [0.012, 0.016], lin(0x5a1f1a), [[0, 1]], { n: 6 });
      }, 3, 0.04),
      flatMat({ ns: '30.' }),
    );
    this.cue.layers.enable(2);
    this.cue.frustumCulled = false;
    this.cue.rotation.order = 'YXZ';
    g.scene.add(this.cue);
    this.mug = glass();
    this.mug.scale.setScalar(1);
    g.scene.add(this.mug);
    this.dirty = 1;
  }
  // ---------- who is who ----------
  get cur() {
    const M = this.M;
    return M ? M.s[M.side][M.rot[M.side] % M.s[M.side].length] : null;
  }
  team(id) {
    return this.g.teams.find(t => t.id === id) || null;
  }
  get house_() {
    return this.cur && this.cur[0] === '@';
  }
  // this phone moves the owner of my pair, or his robot
  get lead() {
    const t = this.g.team0;
    return t.owner.ctl !== 'net';
  }
  get mine() {
    return !!this.M && this.cur === this.g.team0.id;
  }
  get aims() {
    return this.mine && this.lead;
  }
  get noses() {
    return this.mine && !this.lead;
  }
  get inGame() {
    return !!this.M && this.M.s.some(l => l.includes(this.g.team0.id));
  }
  get mySide() {
    return this.M ? this.M.s.findIndex(l => l.includes(this.g.team0.id)) : -1;
  }
  // this phone thinks for the house player
  get brain() {
    return !!this.M && this.M.h === this.g.team0.id && this.lead;
  }
  npc() {
    if (this._n && this.g.npcs.includes(this._n)) return this._n;
    return (this._n = this.g.npcs.find(n => n.o && n.o.kul === this.id && n.o.r === 'hrac') || null);
  }
  say(l) {
    const n = this.npc(),
      s = this.said || (this.said = {});
    if (!n || !l) return;
    // a joke once, the second time only a look
    const t = [].concat(l).find(x => !s[x]);
    if (!t) return;
    s[t] = 1;
    n.say([t], { force: 1 });
  }
  // ---------- start, join, end ----------
  start(vs) {
    const g = this.g,
      me = g.team0.id,
      seed = (Math.random() * 1e9) | 0;
    rack(this.sim, this.set || BASE, seed);
    this.M = { n: seed, h: me, s: [[me], vs || ['@']], side: 0, rot: [0, 0], grp: [null, null], brk: true, hand: false, sh: 0, over: null };
    this.fresh();
    this.sync();
  }
  // a pair that comes to a running game takes the balls of the house player, the next one joins the weaker side
  join() {
    const M = this.M,
      me = this.g.team0.id;
    this.want = 0;
    if (!M || M.over !== null) return this.start();
    if (this.inGame) return;
    if (this.ph !== 'aim') {
      // balls are rolling, wait until they stop
      this.want = 1;
      return;
    }
    const h = M.s.findIndex(l => l.includes('@'));
    if (h >= 0) M.s[h] = [me];
    else M.s[M.s[0].length > M.s[1].length ? 1 : 0].push(me);
    M.sh++;
    this.keep();
    this.sync();
  }
  // a change of players in the middle of a turn: whoever is aiming keeps what he has aimed
  keep(old = this.wasCur) {
    const { x, y } = this.aim,
      { spin, pull, stiff, t, eye, clinks } = this;
    this.fresh();
    if (old !== this.cur) return;
    this.setAim(x, y);
    Object.assign(this, { spin, pull, stiff, t, eye, clinks });
  }
  // again: whoever lost breaks
  rematch() {
    const M = this.M;
    if (!M || M.over === null || !this.inGame) return;
    const s = M.s,
      lost = 1 - M.over,
      seed = (Math.random() * 1e9) | 0;
    rack(this.sim, this.set || BASE, seed);
    this.M = { n: seed, h: this.g.team0.id, s, side: lost, rot: [0, 0], grp: [null, null], brk: true, hand: false, sh: 0, over: null };
    this.fresh();
    this.sync();
  }
  nameOf(id) {
    const t = this.team(id);
    return id === '@' ? this.house.name : t === this.g.team0 ? this.T.my : (t && t.name) || (t && t.owner.def.name) || '';
  }
  drop(id) {
    const M = this.M;
    if (!M) return;
    const i = M.s.findIndex(l => l.includes(id));
    if (i < 0) return;
    const was = this.cur;
    M.s[i] = M.s[i].filter(x => x !== id);
    if (!M.s[i].length) M.s[i] = ['@'];
    M.rot[i] = 0;
    if (M.h === id) M.h = (M.s[0].concat(M.s[1]).find(x => x !== '@' && this.team(x)) || '');
    if (!M.h) {
      this.M = null;
      this.ph = 'klid';
      return;
    }
    if (was === id) this.fresh();
  }
  leave() {
    if (this.inGame) {
      this.g.send({ k: 'vyhlidka:pryc', id: this.id, t: this.g.team0.id });
      this.drop(this.g.team0.id);
    }
  }
  // a new turn
  fresh() {
    const M = this.M;
    this.wasCur = this.cur;
    this.ph = M.over !== null ? 'over' : 'aim';
    this.t = 0;
    this.pull = 0;
    this.spin = { x: 0, y: 0 };
    this.stiff = this.house_ ? 1 : 0.2;
    this.it = null;
    this.plan = null;
    this.eye = 0;
    this.clinks = 0;
    this.grab = null;
    this.moved = 0;
    this.li = 0;
    this.sim.log = [];
    this.hit = null;
    this.acc = 0;
    // somebody left in the middle of a shot: let the balls come to rest first
    if (!this.sim.still) this.sim.run(20);
    if (M.over === null) {
      if (this.sim.get(0).s !== REST) this.sim.put(0, -0.6, 0);
      if (this.sim.get(8).s !== REST) this.sim.put(8, TABLE.a * 0.5, 0);
    }
    // look at the nearest ball first
    const c = this.sim.get(0),
      w = this.targets();
    let b = null,
      d = 1e9;
    for (const q of w) {
      const e = (q.x - c.x) ** 2 + (q.y - c.y) ** 2;
      if (e < d) {
        d = e;
        b = q;
      }
    }
    if (b && !M.brk) this.setAim(b.x - c.x, b.y - c.y);
    else this.setAim(1, 0);
  }
  targets() {
    const M = this.M,
      g = M.grp[M.side],
      bl = onBlack(this.sim, g);
    return this.sim.balls.filter(b => b.id && b.s === REST && (bl ? b.id === 8 : g ? kind(b.id) === g : b.id !== 8));
  }
  setAim(x, y) {
    const l = Math.sqrt(x * x + y * y) || 1;
    this.aim.x = x / l;
    this.aim.y = y / l;
  }
  // the hand shakes after a few beers: slow, visible, always the same way, so a patient drunk still hits
  get dir() {
    const t = this.team(this.cur),
      d = t ? clamp(t.owner.drunk || 0) : 0,
      k = this.hit ? 0 : (d * d * 0.09 + d * 0.012) * (Math.sin(this.g.time * 1.35) + Math.sin(this.g.time * 2.3) * 0.45);
    const { x, y } = this.aim;
    return { x: x - y * k, y: y + x * k };
  }
  // ---------- network ----------
  state() {
    return this.sim.balls.map(b => [b.id, b.x, b.y, b.s === OUT || b.s === FALL ? 1 : 0]);
  }
  load(l) {
    if (l.length !== this.sim.balls.length || l.some((v, i) => this.sim.balls[i].id !== v[0])) this.sim.balls = l.map(v => ball(v[0], v[1], v[2], { ...QUIRK[v[0]] }));
    l.forEach((v, i) => Object.assign(this.sim.balls[i], { x: v[1], y: v[2], z: 0, vx: 0, vy: 0, vz: 0, wx: 0, wy: 0, wz: 0, s: v[3] ? OUT : REST, po: -1, way: 0 }));
  }
  sync() {
    if (this.M) this.g.send({ k: 'vyhlidka:st', id: this.id, m: this.M, b: this.state() });
  }
  get(o, now = 0) {
    // the truth about the whole match from the phone that is responsible for it
    const old = this.M;
    // (a greeting for a newcomer reaches everybody: whoever already knows it goes on playing)
    if (old && old.n === o.m.n && o.m.sh <= old.sh) return;
    // my balls are still rolling (the message about the shot took a while): let them finish a bit faster, nobody likes a jump
    if (old && !now && old.n === o.m.n && o.m.sh === old.sh + 1 && (this.ph === 'roll' || this.ph === 'swing')) {
      this.later = { o, t: this.g.time };
      return;
    }
    this.later = null;
    const turn = this.ph === 'aim' && old && old.n === o.m.n && !o.m.last === !old.last && old.side === o.m.side;
    this.M = o.m;
    if (turn && !this.grab) this.keep();
    else {
      this.load(o.b);
      this.fresh();
    }
    if (this.M.over !== null && (!old || old.over === null)) this.ended();
  }
  shotMsg(o) {
    if (!this.M || o.n !== this.M.n) return;
    if (this.later) this.get(this.later.o, 1);
    this.setAim(o.dx, o.dy);
    this.go(o);
  }
  // ---------- the shot ----------
  shoot() {
    const p = this.pull,
      d = this.dir,
      sp = Math.sqrt(this.spin.x ** 2 + this.spin.y ** 2),
      limp = this.stiff < 0.5;
    let { x, y } = d,
      v = 0.35 + 6.5 * Math.pow(p, 1.55),
      side = this.spin.x,
      up = this.spin.y;
    if (limp) {
      // he was not holding himself: the nose folds under him and the ball just rolls aside
      v = 0.3 + v * 0.22;
      const k = side >= 0 ? 0.16 : -0.16;
      [x, y] = [x - y * k, y + x * k];
      up = 0;
    } else if (sp > 0.54) {
      // the nose slides off the edge of the ball
      v *= 0.3;
      const k = side >= 0 ? -0.45 : 0.45;
      [x, y] = [x - y * k, y + x * k];
    }
    const l = Math.sqrt(x * x + y * y);
    this.fire({ dx: x / l, dy: y / l, v, side, up, p, bad: limp ? 1 : sp > 0.54 ? 2 : 0 });
  }
  fire(o) {
    const m = { k: 'vyhlidka:rana', id: this.id, n: this.M.n, b: this.state(), ...o };
    this.g.send(m);
    this.go(m);
  }
  go(o) {
    // everybody starts from the same numbers, the shooter too
    this.load(o.b);
    this.grab = null;
    this.hit = o;
    this.ph = 'swing';
    this.t = 0;
    this.pull = Math.max(this.pull, o.p || 0.4);
    this.p0 = this.pull;
    this.sim.log = [];
    this.sim.n = 0;
    this.li = 0;
    this.acc = 0;
    this.was = { side: this.M.side, grp: this.M.grp.slice(), black: onBlack(this.sim, this.M.grp[this.M.side]), brk: this.M.brk };
    this.eye = 0;
    fx('svist', { x: this.x, z: this.z, vol: 0.2 });
  }
  impact() {
    const o = this.hit,
      g = this.g;
    this.sim.strike(0, o.dx, o.dy, o.v, o.side, o.up);
    this.ph = 'roll';
    this.t = 0;
    if (!this.tab) return;
    const p = this.tab.world(this.sim.get(0).x, this.sim.get(0).y, 0.02);
    if (this.house_) tick(700, 380, 0.05, 0.4, 0.8);
    else {
      // a nose is soft: a boop, not a click
      tick(o.bad ? 240 : 420 + 220 * o.p, o.bad ? 90 : 150, 0.13, 0.55, 0.35);
      if (o.p > 0.75) setTimeout(() => fx('kvik', { x: this.x, z: this.z, vol: 0.4 }), 120);
      for (let i = 0; i < 3 + o.p * 9; i++) g.parts.add(p.x, p.y, p.z, (Math.random() - 0.5) * 0.9, 0.4 + Math.random() * 0.8, (Math.random() - 0.5) * 0.9, { c: [0.28, 0.5, 0.9], s: 0.012, grow: 0.05, g: 0.6, d: 0.6 });
    }
    if (this.inMode) g.shake(0.05 + o.p * 0.12, g.me);
  }
  // the balls lie still: whoever shot says what it meant
  settle() {
    const M = this.M;
    const boss = this.house_ ? this.brain : this.aims;
    if (this.later) return this.get(this.later.o, 1);
    if (!boss) {
      this.ph = 'wait';
      this.t = 0;
      return;
    }
    const j = judge(this.sim, this.was);
    if (j.back) this.sim.put(8, TABLE.a * 0.5, 0);
    const id = this.cur;
    M.sh++;
    M.grp = j.grp;
    M.brk = false;
    M.hand = j.hand;
    if (j.win !== null) M.over = j.win;
    else {
      if (j.next !== M.side) M.rot[M.side]++;
      M.side = j.next;
    }
    M.last = { f: j.foul, p: j.pot, by: id };
    this.comment(j, id);
    this.sync();
    this.fresh();
    if (M.over !== null) this.ended();
  }
  comment(j, id) {
    if (!this.M.s.some(l => l.includes('@'))) return;
    const L = this.T,
      me = id !== '@';
    if (j.win !== null) return;
    if (me && j.foul) this.say(L.faul[j.foul]);
    else if (me && j.pot.length > 1) this.say(L.dve);
    else if (me && j.pot.length) this.say(L.trefa);
    else if (!me && j.foul) this.say(L.jejiFaul);
  }
  ended() {
    const M = this.M,
      g = this.g,
      w = M.s[M.over],
      won = w.includes(g.team0.id);
    if (M.s.some(l => l.includes('@'))) this.say(w.includes('@') ? this.T.prohra : this.T.vyhra);
    if (this.inGame) {
      const m = g.md('vyhlidka');
      if (won) {
        m.vyhry = (m.vyhry || 0) + 1;
        if (this.lead) g.earn(g.team0, this.bet || 80, 'Kulečník');
        fx('bod', { vol: 0.7 });
      } else m.prohry = (m.prohry || 0) + 1;
      g.save && g.save();
    }
    g.emit('kulecnik', { win: w.slice(), lose: M.s[1 - M.over].slice(), by: M.last && M.last.by, black: M.last && M.last.p.includes(8), clean: !(M.last && M.last.f) });
  }
  // ---------- dirty tricks ----------
  // clink with the one who is at the table: he has to look you in the eyes and does not see the balls
  clink() {
    const g = this.g,
      t = g.team0;
    if (!this.inGame || this.mine || this.ph !== 'aim' || this.clinks > 2 || this.eye > this.t) return false;
    if ((t.beer || 0) < 0.08) {
      if (this.house_) this.say(this.T.prazdna);
      return false;
    }
    const m = { k: 'vyhlidka:tuk', id: this.id, t: t.id };
    g.send(m);
    this.clinkMsg(m);
    if (t.owner.mine) t.owner.drunk = Math.min(1, (t.owner.drunk || 0) + 0.07);
    t.beer = Math.max(0, t.beer - 0.16);
    return true;
  }
  clinkMsg(o) {
    if (this.ph !== 'aim') return;
    const t = this.team(o.t);
    this.eye = this.t + 3 - this.clinks * 0.7;
    this.clinks++;
    this.eyeT = t;
    if (t) t.owner.a.clinkT = 0.9;
    if (this.house_) this.drunk = Math.min(1, this.drunk + 0.13 / (this.tough || 1));
    else {
      const c = this.team(this.cur);
      if (c && c.owner.mine) c.owner.drunk = Math.min(1, (c.owner.drunk || 0) + 0.09);
    }
    fx('cink', { x: this.x, z: this.z, vol: 0.7 });
  }
  // the dog takes a ball in his nose and moves it. Fine as long as nobody sees it.
  take(id) {
    const b = this.sim.get(id);
    if (this.grab || !this.inGame || this.mine || this.ph !== 'aim' || !b || b.s !== REST || id === 0) return false;
    this.grab = { id, x: b.x, y: b.y, x0: b.x, y0: b.y, t: 0, me: 1, team: this.g.team0.id };
    this.sendGrab(1);
    return true;
  }
  drag(x, y) {
    if (this.grab) {
      this.grab.x = x;
      this.grab.y = y;
    }
  }
  release() {
    if (!this.grab || !this.grab.me) return;
    const b = this.sim.get(this.grab.id);
    b.x = r4(b.x);
    b.y = r4(b.y);
    this.sendGrab(0);
    this.moved = 1;
    this.grab = null;
  }
  sendGrab(on) {
    const q = this.grab,
      b = this.sim.get(q.id);
    this.g.send({ k: 'vyhlidka:tah', id: this.id, b: q.id, x: r4(b.x), y: r4(b.y), on, t: q.team, x0: q.x0, y0: q.y0 });
  }
  grabMsg(o) {
    if (this.ph !== 'aim') return;
    const b = this.sim.get(o.b);
    if (!b) return;
    if (!this.grab || this.grab.id !== o.b) this.grab = { id: o.b, x0: o.x0, y0: o.y0, t: 0, team: o.t };
    this.grab.x = o.x;
    this.grab.y = o.y;
    if (!o.on) {
      b.x = o.x;
      b.y = o.y;
      this.grab = null;
      this.moved = 1;
    }
  }
  grabStep(dt) {
    const q = this.grab;
    if (!q) return;
    q.t += dt;
    const b = this.sim.get(q.id);
    // his nose is not fast, and another ball is in the way like for everybody else
    const dx = q.x - b.x,
      dy = q.y - b.y,
      l = Math.sqrt(dx * dx + dy * dy),
      s = Math.min(l, 0.55 * dt);
    if (l > 1e-4 && q.t > 0.3) {
      const nx = b.x + (dx / l) * s,
        ny = b.y + (dy / l) * s;
      if (this.sim.free(nx, ny, q.id)) {
        b.x = nx;
        b.y = ny;
        b.wx = (-dy / l) * 20;
        b.wy = (dx / l) * 20;
        this.sim.turn(b, dt * 0.8);
        b.wx = b.wy = 0;
      }
    }
    if (q.me && every('tah', 0.16)) this.sendGrab(1);
    // caught?
    if (q.me && q.t > 0.75 && this.eye < this.t) {
      const mv = Math.sqrt((b.x - q.x0) ** 2 + (b.y - q.y0) ** 2);
      this.g.send({ k: 'vyhlidka:chyt', id: this.id, b: q.id, x: q.x0, y: q.y0, t: q.team });
      this.caught({ b: q.id, x: q.x0, y: q.y0, t: q.team, mv });
    }
  }
  caught(o) {
    this.sim.put(o.b, o.x, o.y);
    this.grab = null;
    this.busted = this.t + 1.2;
    if (this.house_) this.say(this.T.chyceni);
    fx('drzka', { x: this.x, z: this.z, vol: 0.3 });
    this.M.hand = true;
    this.moved = 1;
    const t = this.team(o.t);
    if (t && t.dog.mine) this.g.fall(t.dog, 0.8, 0, 0);
  }
  // ---------- every frame ----------
  step(dt) {
    const g = this.g,
      near = Math.hypot(g.cam.p.x - this.x, g.cam.p.z - this.z);
    if (near > 110) {
      if (this.tab) this.tab.g.visible = this.cue.visible = this.mug.visible = false;
      if (!this.M) return;
    } else if (!this.tab) this.build();
    if (this.tab && near <= 110) this.tab.g.visible = true;
    this.t += dt;
    const M = this.M;
    if (M) {
      // somebody left the party
      for (const l of M.s) for (const id of l) if (id !== '@' && !this.team(id)) this.drop(id);
    }
    if (this.inMode) {
      if (this.want && (!this.M || this.ph === 'aim' || this.ph === 'over')) this.join();
      else if (!this.want && !this.inGame) this.close(); // my other half has put me down
    } else if (this.M && this.M.over === null && this.inGame && !g.busy() && Math.hypot(g.me.pos.x - this.x, g.me.pos.z - this.z) < 25) this.open(); // my friend sat down to play: I am the other half of the cue
    if (this.M) this.match(dt);
    this.people(dt);
    if (this.tab && near <= 110) this.picture(dt);
  }
  match(dt) {
    const s = this.sim,
      g = this.g;
    if (this.ph === 'aim') {
      this.grabStep(dt);
      if (this.house_) this.houseTurn(dt);
      else {
        // the robot holds himself, a man has to
        const t = this.team(this.cur),
          // nobody at the other end (a phone in a pocket) must not spoil the shot
          bot = t && t === this.g.team0 && (t.dog.ctl === 'bot' || (t.dog.ctl === 'net' && Math.min(this.t, g.time - (this.heard ?? -99)) > 2.5));
        if (bot || (t && t === this.g.team0 && this.g.role === 'both')) this.stiff = damp(this.stiff, 1, 6, dt);
        else if (this.aims && this.lead && t.dog.ctl === 'me') this.stiff = damp(this.stiff, 1, 6, dt);
        if (this.aims && every('mireni', 0.14)) {
          const c = s.get(0);
          const o = { k: 'vyhlidka:mir', id: this.id, x: r4(this.aim.x), y: r4(this.aim.y), p: r4(this.pull), ...(this.M.hand ? { w: [r4(c.x), r4(c.y)] } : {}) };
          const key = JSON.stringify(o);
          if (key !== this.lastAim) {
            this.lastAim = key;
            this.g.send(o);
          }
        }
        if (this.noses && this.inMode && every('nos2', 0.12)) {
          const k = r4(this.spin.x) + ' ' + r4(this.spin.y) + ' ' + (this.stiff > 0.5);
          if (k !== this.lastNose || every('nos3', 0.9)) {
            this.lastNose = k;
            this.g.send({ k: 'vyhlidka:cumak', id: this.id, x: r4(this.spin.x), y: r4(this.spin.y), s: this.stiff > 0.5 ? 1 : 0 });
          }
        }
      }
    } else if (this.ph === 'swing') {
      this.pull = lerp(this.p0, 0, clamp(this.t / SWING));
      if (this.t > SWING + STOP) this.impact();
    } else if (this.ph === 'roll') {
      // nobody wants to watch the last ball crawl
      this.acc += dt * (this.later ? 2.5 : 1) * (this.t > 3.5 ? Math.min(2.4, 1 + (this.t - 3.5) * 0.8) : 1);
      if (this.later && g.time - this.later.t > 1.5) return this.get(this.later.o, 1);
      let n = 0;
      while (this.acc >= s.h && n++ < 90) {
        s.tick();
        this.acc -= s.h;
      }
      if (n >= 90) this.acc = 0;
      for (; this.li < s.log.length; this.li++) {
        const e = s.log[this.li];
        if (e.v > 0.02 && SOUND[e.k] && every('kul' + e.k + (this.li % 4), 0.02)) SOUND[e.k](e.v);
        if (e.k === 'po' && e.i) this.cheer = 1;
      }
      if (s.still && this.t > 0.7) this.settle();
    } else if (this.ph === 'wait' && this.t > 5 && this.brain) {
      // the phone of the shooter fell silent, somebody has to go on
      const M = this.M;
      M.sh++;
      M.side = 1 - M.side;
      M.hand = true;
      this.sync();
      this.fresh();
    }
  }
  // the house player: thinks, walks to his place, aims, shoots. Whoever has his eyes elsewhere does not play.
  houseTurn(dt) {
    const M = this.M,
      busy = this.eye > this.t;
    if (!this.brain) return;
    if (this.moved) {
      this.moved = 0;
      this.it = this.plan = null;
      this.hw = 0;
    }
    if (busy || this.grab) return;
    if (!this.plan) {
      if (!this.it) {
        this.it = think(this.sim, M.side, M.grp, { sigma: (this.house.sigma || 0.012) * (1 + this.drunk * 5), seed: M.n + M.sh * 77 + this.clinks, hand: M.hand, brk: M.brk });
        this.hw = 0;
      }
      // about four milliseconds of thinking per frame
      const t0 = performance.now();
      let r;
      do r = this.it.next();
      while (!r.done && performance.now() - t0 < 4);
      if (r.done) {
        this.plan = r.value;
        this.setAim(this.plan.dx, this.plan.dy);
        const c = this.sim.get(0);
        this.g.send({ k: 'vyhlidka:mir', id: this.id, x: this.aim.x, y: this.aim.y, p: 0, w: [c.x, c.y] });
      }
      return;
    }
    this.hw += dt;
    const p = clamp(Math.pow((this.plan.v - 0.35) / 6.5, 0.645), 0.15, 1),
      n = this.npc(),
      there = !n || (n.at ?? this.atPlace(n)) || this.hw > 5;
    if (there) this.hp = (this.hp || 0) + dt;
    else this.hp = 0;
    // two short tries and then the real one
    this.pull = there ? p * (0.35 + 0.3 * Math.sin(this.hp * 5.5)) * clamp(this.hp) : 0;
    if (this.hp > 1.9) {
      this.hp = 0;
      this.pull = p;
      this.fire({ dx: this.plan.dx, dy: this.plan.dy, v: this.plan.v, side: 0, up: this.plan.up, p, bad: 0 });
    }
  }
  // ---------- bodies ----------
  // where somebody stands behind the white: d metres back, s to the side. up = he has to climb on the table
  place(d, s, back = 0) {
    const c = this.sim.get(0),
      { x, y } = this.aim,
      lx = c.x * S - x * d + y * s,
      lz = c.y * S - y * d - x * s;
    return { lx: lx - x * back, lz: lz - y * back };
  }
  inside(lx, lz, m = 0.12) {
    return Math.abs(lx) < A + m && Math.abs(lz) < B + m;
  }
  toWorld(lx, ly, lz, o = V()) {
    return this.tab ? this.tab.g.localToWorld(o.set(lx, ly, lz)) : o.set(this.x, this.y || 0, this.z);
  }
  // walk a body to a local place, around the table unless he is supposed to stand on it
  walk(e, lx, lz, dt, sp = 3.4) {
    const p = this.toWorld(lx, 0, lz, (this._w ||= V())),
      dx = p.x - e.pos.x,
      dz = p.z - e.pos.z,
      d = Math.hypot(dx, dz),
      s = Math.min(d, sp * dt * clamp(d * 4, 0.05, 1));
    if (d > 7) {
      e.pos.x = p.x;
      e.pos.z = p.z;
      return 0;
    }
    if (d > 1e-3) {
      e.pos.x += (dx / d) * s;
      e.pos.z += (dz / d) * s;
    }
    const v = s / Math.max(dt, 1e-3);
    e.v = v > 0.35 ? v : 0;
    e.vx = e.vz = 0;
    e.sp = e.v;
    return d;
  }
  // the players of the game, every phone moves only its own bodies
  people(dt) {
    const g = this.g,
      M = this.M;
    if (!M || !this.tab) return;
    const sh = this.ph === 'aim' || this.ph === 'swing' || this.ph === 'roll';
    M.s.forEach((l, si) =>
      l.forEach((id, i) => {
        const t = this.team(id);
        if (!t || (t === g.team0 && !this.inMode)) return;
        const on = sh && id === this.cur && !(this.ph === 'roll' && this.t > 0.6);
        for (const e of [t.owner, t.dog]) {
          if (!e.mine) continue;
          let lx,
            lz,
            face = 0;
          if (e.kind === 'owner' && on) {
            const q = this.place(1.0 + this.pull * 0.45, 0.34);
            this.walk(e, q.lx, q.lz, dt, 4.6);
            e.yaw = dampA(e.yaw, Math.atan2(this.aim.x, this.aim.y) + this.yaw + 0.35, 14, dt);
            continue;
          }
          // the others wait behind the far rail
          const k = (si ? 1 : -1) * (0.75 + i * 1.5);
          lx = k + (e.kind === 'dog' ? 0.62 : -0.1) * (si ? 1 : -1);
          lz = -B - 0.62;
          const d = this.walk(e, lx, lz, dt);
          if (d < 0.3) e.yaw = dampA(e.yaw, this.yaw + face, 9, dt);
          else e.yaw = dampA(e.yaw, Math.atan2(this._w.x - e.pos.x, this._w.z - e.pos.z), 9, dt);
        }
      }),
    );
  }
  // where she stands to shoot: she never climbs anywhere, her cue is long enough
  housePlace() {
    let d = 1.05,
      q = this.place(d, 0.16);
    while (this.inside(q.lx, q.lz, 0.3) && d < 4) q = this.place((d += 0.1), 0.16);
    return q;
  }
  // the same question on a phone that does not move her
  atPlace(n) {
    const q = this.housePlace(),
      w = this.toWorld(q.lx, 0, q.lz, (this._g ||= V()));
    return Math.hypot(w.x - n.pos.x, w.z - n.pos.z) < 0.3;
  }
  // host only: where the people of the house stand
  houseWalk(n, dt) {
    const M = this.M;
    if (!this.tab) return false;
    const act = M && this.house_ && (this.ph === 'aim' || this.ph === 'swing' || (this.ph === 'roll' && this.t < 0.5));
    let lx = -0.2,
      lz = -B - 0.75,
      yaw = this.yaw;
    if (act) {
      const q = this.housePlace();
      lx = q.lx;
      lz = q.lz;
      yaw = Math.atan2(this.aim.x, this.aim.y) + this.yaw + 0.2;
    } else if (!M || !M.s.some(l => l.includes('@'))) {
      lx = -A - 0.7;
      lz = 0.2;
      yaw = this.yaw + Math.PI / 2;
    }
    // around the corners of the table, not through it
    const p = this.tab.g.worldToLocal((this._h ||= V()).set(n.pos.x, 0, n.pos.z));
    let tx = lx,
      tz = lz;
    const out = 0.5;
    if (cross(p.x, p.z, lx, lz, A + 0.25, B + 0.25)) {
      let best = 1e9;
      for (const sx of [1, -1])
        for (const sz of [1, -1]) {
          const cx = sx * (A + out),
            cz = sz * (B + out);
          if (cross(p.x, p.z, cx, cz, A + 0.25, B + 0.25)) continue;
          const l = Math.hypot(cx - p.x, cz - p.z);
          if (l < 0.25) continue;
          const w = l + Math.hypot(cx - lx, cz - lz) + (cross(cx, cz, lx, lz, A + 0.25, B + 0.25) ? 2 : 0);
          if (w < best) {
            best = w;
            tx = cx;
            tz = cz;
          }
        }
    }
    const w = this.toWorld(tx, 0, tz, (this._g ||= V()));
    const last = tx === lx && tz === lz,
      d = Math.hypot(w.x - n.pos.x, w.z - n.pos.z);
    n.at = last && d < 0.14;
    if (d > 9) {
      n.pos.x = w.x;
      n.pos.z = w.z;
    }
    if (!n.at) {
      const v = Math.min(2.6, d * 5 + 0.2);
      n.v = damp(n.v, v, 8, dt);
      n.pos.x += ((w.x - n.pos.x) / (d || 1)) * Math.min(d, n.v * dt);
      n.pos.z += ((w.z - n.pos.z) / (d || 1)) * Math.min(d, n.v * dt);
      n.yaw = dampA(n.yaw, d > 0.4 ? Math.atan2(w.x - n.pos.x, w.z - n.pos.z) : yaw, 9, dt);
    } else {
      n.v = 0;
      const t = this.eyeT;
      if (this.eye > this.t && t && this.ph === 'aim') yaw = Math.atan2(t.owner.pos.x - n.pos.x, t.owner.pos.z - n.pos.z);
      n.yaw = dampA(n.yaw, yaw, 8, dt);
    }
    return true;
  }
  // after the game has posed the bodies of a pair: put the dog into his master's hands
  pose(t, dt) {
    const g = this.g;
    if (!this.tab || !this.M || !t.owner.a) return this.hide(t);
    const P = (this.pl ||= new Map());
    const sh = t.id === this.cur && this.ph !== 'over' && this.ph !== 'klid',
      nose = this.grab && this.grab.team === t.id;
    if (!sh && !nose) return this.hide(t);
    let p = P.get(t.id);
    if (p && p.def !== t.dog.def) {
      p.dispose();
      P.delete(t.id);
      p = null;
    }
    if (!p) P.set(t.id, (p = new Plank(t.dog.def, g.scene)));
    p.a.mesh.visible = true;
    t.dog.a.mesh.visible = false;
    if (t.leash && t.leash.mesh) t.leash.mesh.visible = false;
    p.a.fat = t.dog.fat || 0;
    const O = t.owner,
      c = this.sim.get(0),
      tipS = (this._tip ||= V());
    if (nose) {
      // alone on the table, his back feet on the rail, very careful
      const b = this.sim.get(this.grab.id),
        sx = Math.abs(b.x / TABLE.a) > Math.abs(b.y / TABLE.b),
        dx = sx ? Math.sign(b.x) : 0,
        dz = sx ? 0 : -1;
      const k = clamp(this.grab.t / 0.3),
        l = V(-dx, 0, -dz).applyAxisAngle(UP, this.yaw);
      this.toWorld(b.x * S + dx * (RB + 0.01 + (1 - k) * 0.7), TOP + RB * 1.3 + (1 - k) * 0.35, b.y * S + dz * (RB + 0.01 + (1 - k) * 0.7), tipS);
      p.stiff = 0.8;
      p.wag = 0.25;
      p.update(dt, tipS, l, 0.3, { bulge: 0.5, brow: -0.6, browUp: 1 });
      p.fade(1);
      return;
    }
    const rolling = this.ph === 'roll' || this.ph === 'wait',
      d = this.hit ? { x: this.hit.dx, y: this.hit.dy } : this.dir;
    // where his master is and whether he stands on the table
    const lo = this.tab.g.worldToLocal((this._o ||= V()).copy(O.pos));
    const on = this.inside(lo.x, lo.z, -0.05);
    O.kulY = damp(O.kulY || 0, on ? TOP : 0, 11, dt);
    const dir = (this._dir ||= V()).set(d.x, 0, d.y).applyAxisAngle(UP, this.yaw);
    p.stiff = this.ph === 'aim' || this.ph === 'swing' ? this.stiff : damp(p.stiff, this.t < 0.5 ? 1 : 0.35, 5, dt);
    p.wag = this.ph === 'aim' ? this.pull * 0.7 : 0;
    let face;
    if (!rolling || this.t < 0.45) {
      // the tip of his nose in front of the white, then through it
      const over = this.ph === 'roll' ? Math.sin(clamp(this.t / 0.45) * 3.1416) * (0.05 + 0.12 * (this.hit?.p || 0)) : 0;
      const off = RB + 0.022 + this.pull * 0.5 - over * (this.ph === 'roll' ? 1 : 0) - (this.ph === 'swing' ? 0.02 * clamp(this.t / SWING) : 0),
        sx = this.spin.x * RB,
        cx = this.ph === 'roll' ? this.c0x : c.x,
        cy = this.ph === 'roll' ? this.c0y : c.y;
      if (this.ph !== 'roll') {
        this.c0x = c.x;
        this.c0y = c.y;
      }
      this.toWorld(cx * S - d.x * off - d.y * sx, TOP + RB * (1.12 + this.spin.y * 0.9), cy * S - d.y * off + d.x * sx, tipS);
      const hold = 1.06 + O.kulY - TOP - (on ? 0.28 : 0);
      p.rise = damp(p.rise ?? 0.2, clamp(hold / 1.0 - 0.02, 0.14, 0.75), 9, dt);
      const hitNow = this.ph === 'swing' && this.t > SWING;
      face = hitNow
        ? { bulge: 1, jaw: 0.05, brow: -1, open: 0.05, blush: 1 }
        : this.ph === 'roll'
          ? { bulge: 0.8, dizzy: 0.8, jaw: 0.3, tongue: 0.4, blush: 1 }
          : { bulge: this.pull, brow: this.pull * 0.9 - 0.2, jaw: this.pull * 0.12, blush: this.pull * 0.6, look: this.tab.world(c.x, c.y, 0.03, (this._lk ||= V())) };
      p.held = 1;
    } else {
      // carried under the arm like a loaf of bread, both watch the balls
      const s = Math.sin(O.yaw),
        k = Math.cos(O.yaw);
      dir.set(s, 0, k);
      const q = V(O.pos.x - k * 0.3 + s * 0.95, O.pos.y + O.kulY + 0.82, O.pos.z + s * 0.3 + k * 0.95);
      tipS.lerp(q, 1 - Math.exp(-dt * 9));
      p.rise = damp(p.rise, 0.16, 6, dt);
      const w = this.sim.get(0);
      face = { look: this.tab.world(w.x, w.y, 0.03, (this._lk ||= V())), tongue: 0.4, jaw: 0.35 };
    }
    p.update(dt, tipS, dir, p.rise, face);
    // seen from above the bodies must not hide the balls
    const top = this.inMode && !rolling;
    p.vis = damp(p.vis ?? 1, top ? 0.3 + 0.7 * this.cam : 1, 9, dt);
    p.own = damp(p.own ?? 1, top ? (on || this.inside(lo.x, lo.z, 0.3) ? this.cam : 0.75 + 0.25 * this.cam) : 1, 9, dt);
    p.fade(this.nosy && this.cam < 1.5 && !rolling ? 0 : p.vis);
    O.kulFade = Math.max(p.own, 0.02);
    // owner: lifted to the table when he stands on it, both hands on the dog
    const a = O.a;
    if (O.kulY > 0.002) for (const v of a.rig.wp) v.y += O.kulY;
    const sd = (this._sd ||= V()).crossVectors(UP, dir);
    const L = V().copy(p.chest).addScaledVector(sd, 0.12).add(V(0, -0.06, 0)),
      R = V().copy(p.hip).addScaledVector(sd, 0.1).add(V(0, -0.04, 0));
    if (this.ph === 'roll' && this.t >= 0.45) hands(a, null, V().copy(p.hip).add(V(0, -0.12, 0)));
    else hands(a, L, R, { ax: V(Math.cos(O.yaw), 0, -Math.sin(O.yaw)), k: 0.22 + (on ? 0.5 : 0) });
    t.mug.visible = false;
  }
  hide(t) {
    const p = this.pl && this.pl.get(t.id);
    if (p && p.a.mesh.visible) {
      p.a.mesh.visible = false;
      t.dog.a.mesh.visible = true;
    }
    t.owner.kulFade = 0;
    if (t.owner.kulY > 0.002) {
      t.owner.kulY = damp(t.owner.kulY, 0, 9, 1 / 60);
      for (const v of t.owner.a.rig.wp) v.y += t.owner.kulY;
      t.owner.a.commit();
    }
  }
  picture(dt) {
    const tb = this.tab,
      s = this.sim,
      M = this.M;
    // the ball gives way for the moment of the hit
    const sq = this.hit && this.ph === 'swing' && this.t > SWING ? { id: 0, k: 0.28 * (0.4 + this.hit.p), dx: this.hit.dx, dy: this.hit.dy } : null;
    if (near(this.g, this) < 60) tb.draw(s, sq);
    // the line is only for the pair that plays, the house does not show what it wants
    this.lineK = damp(this.lineK || 0, this.inMode && this.mine && this.ph === 'aim' && !this.dragW ? 1 : 0, 12, dt);
    const d = this.dir;
    let bad = 0;
    if (this.lineK > 0.02) {
      const h = this.first(d.x, d.y),
        g = M && M.grp[M.side];
      if (h && M && !M.brk) bad = g ? (onBlack(s, g) ? h.id !== 8 : kind(h.id) !== g) : h.id === 8;
    }
    tb.aim(s, d.x, d.y, this.lineK > 0.02 ? this.lineK : 0, bad ? 0xff5a3a : 0xffffff);
    // the house and its cue
    const n = this.npc(),
      a = n && n.a,
      play = a && M && this.house_ && (this.ph === 'aim' || this.ph === 'swing' || (this.ph === 'roll' && this.t < 0.4));
    this.cue.visible = !!a;
    this.mug.visible = !!a;
    if (!a) return;
    const c = s.get(0),
      eye = this.eye > this.t && this.ph === 'aim';
    a.face.look = eye && this.eyeT ? this.eyeT.owner.a.headTop((this._el ||= V())) : M ? tb.world(c.x, c.y, 0.03, (this._el ||= V())) : null;
    if (play && !eye && (n.at || Math.hypot(...this.off(n)) < 2.6) && this.aimed()) {
      const { x, y } = this.aim,
        off = RB + 0.012 + this.pull * 0.34 - (this.ph === 'roll' ? 0.12 : 0),
        cx = this.ph === 'roll' ? this.n0x : c.x,
        cy = this.ph === 'roll' ? this.n0y : c.y;
      if (this.ph !== 'roll') {
        this.n0x = c.x;
        this.n0y = c.y;
      }
      const tip = tb.world(cx, cy, 0, V());
      tip.y += RB * 0.25;
      const dw = V(x, 0, y).applyAxisAngle(UP, this.yaw);
      tip.addScaledVector(dw, -off);
      const sh = a.rig.wp[a.ix.RUpperArm],
        reach = Math.max(0.8, (sh.x - tip.x) * -dw.x + (sh.z - tip.z) * -dw.z),
        end = V().copy(tip).addScaledVector(dw, -reach - 0.12);
      end.y = Math.max(tip.y + 0.12, sh.y - 0.42);
      const len = end.distanceTo(tip);
      this.cue.position.copy(tip);
      this.cue.lookAt(V().copy(tip).addScaledVector(V().copy(tip).sub(end), 1));
      this.cue.scale.set(1, 1, len);
      const R = V().lerpVectors(end, tip, 0.1 / len),
        L = V().lerpVectors(end, tip, Math.min(0.62, 0.62 / len) + 0.02);
      hands(a, L, R, { ax: V(Math.cos(n.yaw), 0, -Math.sin(n.yaw)), k: 0.4 });
    } else {
      // leaning on it like on a stick
      const s0 = Math.sin(n.yaw),
        k0 = Math.cos(n.yaw),
        bx = n.pos.x - k0 * 0.34 + s0 * 0.16,
        bz = n.pos.z + s0 * 0.34 + k0 * 0.16;
      this.cue.position.set(bx, n.pos.y + 1.42, bz);
      this.cue.rotation.set(-Math.PI / 2, 0, 0);
      this.cue.scale.set(1, 1, 1.42);
      hands(a, null, V(bx, n.pos.y + 1.12, bz));
    }
    // her glass stands on the rail, when somebody clinks she has it in her hand
    const up = eye ? 1 : 0;
    this.mk = damp(this.mk || 0, up, 10, dt);
    const rail = this.toWorld(-A + 0.5, TOP + 0.075, -B + 0.07, V());
    if (this.mk > 0.02) {
      const h = a.rig.wp[a.ix.Head],
        s0 = Math.sin(n.yaw),
        k0 = Math.cos(n.yaw),
        drink = clamp((this.t - (this.eye - 1.8)) * 3),
        q = V(h.x + s0 * lerp(0.42, 0.2, drink) + k0 * 0.12, h.y + lerp(-0.12, -0.02, drink), h.z + k0 * lerp(0.42, 0.2, drink) - s0 * 0.12);
      rail.lerp(q, this.mk);
      hands(a, V().copy(rail).add(V(0, 0.05, 0)), null);
    }
    this.mug.position.copy(rail);
    this.mug.rotation.set(0, n.yaw, 0);
    this.mug.level && this.mug.level(1 - this.drunk * 0.8);
  }
  off(n) {
    return [n.pos.x - this.x, n.pos.z - this.z];
  }
  aimed() {
    return !this.brain || !!this.plan || this.ph !== 'aim';
  }
  first(dx, dy) {
    const c = this.sim.get(0);
    let t = 9,
      b = null;
    for (const q of this.sim.balls) {
      if (!q.id || q.s !== REST) continue;
      const px = q.x - c.x,
        py = q.y - c.y,
        bb = px * dx + py * dy,
        d = bb * bb - (px * px + py * py - 4 * TABLE.R * TABLE.R);
      if (bb > 0 && d > 0 && bb - Math.sqrt(d) < t) {
        t = bb - Math.sqrt(d);
        b = q;
      }
    }
    return b;
  }
  get nosy() {
    return this.inMode && this.noses && (this.ph === 'aim' || this.ph === 'swing' || (this.ph === 'roll' && this.t < 0.35));
  }
  // ---------- going in and out ----------
  get inMode() {
    return !!this.mode && this.g.mode === this.mode;
  }
  open() {
    if (this.inMode) return;
    if (!this.tab) this.build();
    const g = this.g;
    if (document.pointerLockElement) document.exitPointerLock();
    this.mode = {
      id: 'kulecnik',
      input: 'none',
      look: 1,
      step: () => {},
      act: () => null,
      cam: (gg, dt, cam) => this.ui.camera(dt, cam),
      open: () => {
        this.ui = new PoolUI(this);
      },
      close: () => {
        this.ui.close();
        this.ui = null;
        this.leave();
        for (const e of [g.team0.owner, g.team0.dog]) {
          e.kulFade = 0;
          e.a.mesh.material.uniforms.uFade.value = 1;
        }
        g.fxv.shExt = 17;
      },
    };
    g.openMode(this.mode);
    if (!this.M || this.M.over !== null) this.start();
    else this.join();
  }
  close() {
    if (this.inMode) this.g.closeMode();
  }
  // the island goes away and the table with it
  remove() {
    this.close();
    const g = this.g;
    for (const p of this.pl ? this.pl.values() : []) {
      p.a.mesh.removeFromParent();
      p.dispose();
    }
    for (const t of g.teams) t.owner.kulFade = t.owner.kulY = 0;
    for (const o of [this.tab && this.tab.g, this.cue, this.mug])
      if (o) {
        o.removeFromParent();
        o.traverse(m => m.geometry && m.geometry.dispose());
      }
    this.tab = this.M = this.pl = null;
  }
}
const near = (g, o) => Math.hypot(g.cam.p.x - o.x, g.cam.p.z - o.z);
// does the way from one place to another cross the table?
function cross(x0, z0, x1, z1, a, b) {
  let t0 = 0,
    t1 = 1;
  for (const [p, d, m] of [
    [x0, x1 - x0, a],
    [z0, z1 - z0, b],
  ]) {
    if (Math.abs(d) < 1e-6) {
      if (Math.abs(p) > m) return false;
      continue;
    }
    const u = (-m - p) / d,
      v = (m - p) / d;
    t0 = Math.max(t0, Math.min(u, v));
    t1 = Math.min(t1, Math.max(u, v));
  }
  return t0 < t1 - 1e-3;
}
export { BASE, A as TA, B as TB, left, kind, colOf, HELD };
