// What a pair can do together: throwing the dog, riding a shopping cart, heaving in rhythm, and whose territory you dig in.
import * as T from 'three';
import { V3, clamp, damp, dampA, wrap } from './actors.js';
import { toGeo, lin, mulc } from './lp.js';
import { flatMat } from './gfx.js';
import { fx, sample, every } from './audio.js';
import { speak } from './hlasy/hlas.js';
import { LEASHES } from './leash.js';
const hyp = Math.hypot,
  pick = a => a[Math.floor(Math.random() * a.length)],
  W1 = [[0, 1]];
export const TERR = [
  { id: 'louka', n: 'Louka', i: '🌼', boss: 'gril', k: 1 },
  { id: 'les', n: 'Les', i: '🌲', boss: 'krepelka', k: 1.5 },
  { id: 'kopec', n: 'Kopec', i: '⛰️', boss: 'sef', k: 2.2 },
];
const BN = { gril: 'Grilmistr', krepelka: 'King Křepelka', sef: 'Šéf' },
  BN3 = { gril: 'Grilmistrovi', krepelka: 'Kingovi Křepelkovi', sef: 'Šéfovi' };
export const BAG = [6, 10, 16, 30];
let cartG;
const cartMesh = () => {
  cartG ||= toGeo(
    q => {
      const m = lin(0xaeb6bd),
        r = lin(0xe5402c),
        M = [1.1, 0, 0],
        b = (a, c, w = 0.013, col = m) => q.tube([a, c], w, col, W1, { n: 4, m: M });
      const y0 = 0.42,
        y1 = 0.92,
        z0 = -0.4,
        z1 = 0.46,
        x0 = 0.24,
        x1 = 0.3;
      for (const s of [1, -1]) {
        b([s * x0, y0, z0], [s * x0 * 0.8, y0 + 0.06, z1 - 0.06]);
        b([s * x1, y1, z0], [s * x1 * 0.86, y1 - 0.08, z1]);
        for (let i = 0; i <= 6; i++) {
          const t = i / 6;
          b([s * (x0 - x0 * 0.2 * t), y0 + 0.06 * t, z0 + (z1 - 0.06 - z0) * t], [s * (x1 - x1 * 0.14 * t), y1 - 0.08 * t, z0 + (z1 - z0) * t], 0.008);
        }
        b([(s * (x0 + x1)) / 2, (y0 + y1) / 2, z0], [(s * (x0 * 0.8 + x1 * 0.86)) / 2, (y0 + y1) / 2 - 0.01, z1 - 0.03], 0.008);
        b([s * 0.22, 0.13, z0 - 0.02], [s * 0.22, y1 + 0.1, z0 - 0.05], 0.016);
        b([s * 0.22, 0.13, z0 - 0.02], [s * 0.17, 0.13, z1 - 0.02], 0.016);
      }
      for (let i = 0; i <= 4; i++) {
        const x = (i / 4 - 0.5) * 2;
        b([x * x0 * 0.8, y0 + 0.06, z1 - 0.06], [x * x1 * 0.86, y1 - 0.08, z1], 0.008);
        b([x * x0, y0, z0], [x * x1, y1, z0], 0.008);
        b([x * x0, y0, z0], [x * x0 * 0.8, y0 + 0.06, z1 - 0.06], 0.008);
      }
      for (let i = 0; i < 5; i++) {
        const t = i / 4;
        b([-x0, y0 + 0.06 * t, z0 + (z1 - 0.06 - z0) * t], [x0, y0 + 0.06 * t, z0 + (z1 - 0.06 - z0) * t], 0.008);
      }
      b([-x1 * 0.86, y1 - 0.08, z1], [x1 * 0.86, y1 - 0.08, z1]);
      b([-0.24, y1 + 0.1, z0 - 0.06], [0.24, y1 + 0.1, z0 - 0.06], 0.022, r);
      for (const [x, z] of [
        [0.22, z0],
        [-0.22, z0],
        [0.17, z1 - 0.04],
        [-0.17, z1 - 0.04],
      ]) {
        q.tube(
          [
            [x - 0.016, 0.065, z],
            [x + 0.016, 0.065, z],
          ],
          0.065,
          lin(0x222226),
          W1,
          { n: 8, ref: [0, 0, 1] },
        );
        b([x, 0.07, z], [x, 0.15, z], 0.012);
      }
    },
    9,
    0.05,
  );
  const m = new T.Mesh(cartG, flatMat({ ns: '30.' }));
  m.layers.enable(2);
  m.frustumCulled = false;
  return m;
};
export const coop = {
  // ---------- territories ----------
  terr(x) {
    return TERR[x > 205 ? 0 : x > -40 ? 1 : 2];
  },
  mine_(q) {
    return (this.team0.tags || []).includes(q.boss);
  },
  open_(i) {
    return i === 0 || (this.team0.tags || []).includes(TERR[i - 1].boss);
  },
  cut() {
    const q = this.terr(this.team0.owner.pos.x);
    return this.mine_(q) ? 0 : 0.3;
  },
  cutName() {
    return BN[this.terr(this.team0.owner.pos.x).boss];
  },
  cutName3() {
    return BN3[this.terr(this.team0.owner.pos.x).boss];
  },
  bagCap(t = this.team0) {
    return BAG[t.ups.batoh || 0];
  },
  bagSum(t = this.team0) {
    return t.bag.reduce((a, b) => a + b[1], 0);
  },
  // digging where another alpha still rules brings him running
  poach(e) {
    const q = this.terr(e.pos.x),
      i = TERR.indexOf(q);
    if (this.open_(i) || this.mine_(q)) return false;
    const b = this.npcs.find(n => n.type === 'boss' && n.b.id === q.boss);
    if (!b || b.beat || b.mad > 0 || !every('poach', 9)) return false;
    if (e.dist(b) > 46) {
      const s = this.spotNear(e, 34, 42);
      if (s) {
        b.pos.set(s.x, this.W.height(s.x, s.z), s.z);
        if (b.a) b.a.pos.copy(b.pos);
      }
    }
    b.mad = 13;
    b.tg = e;
    b.rob = 1;
    this.ui.toast(`POPLACH! ${q.n} patří ${BN3[q.boss]}`);
    fx('spatne');
    b.say(['Hej! Tady kopu jen já!', 'Kdo to hrabe v mým revíru?!', 'Stůj, krtku!'], { force: 1 });
    return true;
  },
  robbed(e) {
    const t = e.team;
    if (t !== this.team0 || !t.bag.length) return;
    let k = 0;
    t.bag.forEach((b, i) => {
      if (b[1] > t.bag[k][1]) k = i;
    });
    const [b] = t.bag.splice(k, 1);
    this.ui.card('👑', 'Sebral ti nález', `Zpátky ho nedá. Přišels o ${b[1].toLocaleString('cs-CZ')} Kč.`);
    this.save();
    this.sendTeam(t);
  },
  // ---------- throwing the dog like a hammer ----------
  spinDown() {
    const t = this.team0,
      o = t.owner,
      d = t.dog;
    if (this.paused || t.sp || d.thr || this.tug || this.duel || this.dlg) return;
    if (this.role === 'dog' && o.ctl !== 'bot') {
      this.send({ k: 'ev', t: 'hodme' });
      this.bubble(d, 'Hoď mě!', { pitch: 0.7, force: 1 });
      return;
    }
    if (t.cart) return this.note(t, 'Z vozejku to nejde');
    if (o.down > 0 || d.down > 0 || o.air > 0) return;
    const D = o.dist(d);
    if (D > 5.5) return this.note(t, 'Pes je moc daleko');
    if (!t.on) {
      if (D < 3) this.setLeash(t, true);
      else return this.note(t, 'Napřed psa připni');
    }
    t.sp = { a: Math.atan2(d.pos.x - o.pos.x, d.pos.z - o.pos.z), w: 2.4, t: 0, R: clamp(D, 1.2, 2.5) };
    d.run = 0;
    d.a.spin = 0;
    fx('svist');
    this.bubble(o, pick(['Drž se!', 'Podržte mi pivo!', 'Kam to bude, šéfe?']), { force: 1, pitch: o.def.sex === 'f' ? 1.35 : 0.9 });
    if (this.net) this.send({ k: 'ev', t: 'spin', a: t.sp.a, w: 2.4, R: t.sp.R });
  },
  spinUp() {
    const s = this.team0.sp;
    if (s && !s.rem && !s.rel) {
      s.rel = 1;
      s.k0 = clamp((s.w - 2.4) / 10.6);
    }
  },
  spinStep(t, dt) {
    const s = t.sp,
      o = t.owner,
      d = t.dog;
    if (!s || s.rem) return;
    s.t += dt;
    s.w = Math.min(13, s.w + dt * 5.2);
    const a0 = s.a;
    s.a += s.w * dt;
    s.R = damp(s.R, 2.3 + (s.w - 2.4) * 0.05, 4, dt);
    o.yaw = s.a;
    o.v = o.vx = o.vz = 0;
    o.in.m = 0;
    const k = clamp((s.w - 2.4) / 10.6);
    if (t === this.team0) this.ui.power(s.k0 ?? k);
    if (every('whs' + t.id, Math.max(0.16, 2.6 / s.w))) fx('svist', { x: o.pos.x, z: o.pos.z, vol: 0.3 + k * 0.5 });
    if (every('whd' + t.id, 0.1)) this.parts.dust(o.pos.x, o.pos.z, 2, this.dirt(o.pos), 1);
    if (s.t > 4.2) {
      t.sp = null;
      this.ui.power(null);
      this.pop('HLAVA SE MI TOČÍ', o.a.headTop(V3()), '#ffd23e');
      this.fall(o, 1.6);
      o.drunk = Math.min(1, o.drunk + 0.25);
      this.launch_(t, s.a + Math.PI / 2, 0.22);
      return;
    }
    if (s.rel) {
      const want = this.cam.yaw - Math.PI / 2,
        x = wrap(a0 - want),
        y = wrap(s.a - want);
      if (s.rel > 1 || (x <= 0 && y >= 0 && y - x < 2)) {
        t.sp = null;
        this.ui.power(null);
        o.a.play && o.a.play('cheer', { dur: 1.2 });
        this.launch_(t, this.cam.yaw, s.k0 ?? k);
      } else if ((s.rt = (s.rt || 0) + dt) > 1.6) s.rel = 2;
    }
  },
  launch_(t, dir, k) {
    const d = t.dog;
    this.setLeash(t, false);
    t.fl = this.time;
    if (d.ctl === 'net') {
      this.send({ k: 'ev', t: 'hod', dir, p: k });
      // he flies on my screen at once, his phone hears of it a moment later
      const S = 8 + k * 15;
      d.net = { x: d.pos.x, z: d.pos.z, yaw: dir, v: 0, vx: Math.sin(dir) * S, vz: Math.cos(dir) * S, air: Math.max(d.air, 0.8), vy: 4.5 + k * 6.8, thr: 2, t: 0 };
      d.predT = this.time + 0.7;
    }
    else this.thrown(d, dir, k);
    this.pop(k > 0.85 ? 'LETÍ, LETÍ PES!' : 'HOD PSEM!', t.owner.a.headTop(V3()), '#ffd23e');
    fx('start', { x: d.pos.x, z: d.pos.z });
    this.shake(0.2 + k * 0.2, d);
  },
  thrown(e, dir, k) {
    const S = 8 + k * 15;
    e.thr = { x: e.pos.x, z: e.pos.z, k, b: 3, t: 0, hit: 0 };
    e.vx = Math.sin(dir) * S;
    e.vz = Math.cos(dir) * S;
    e.vy = 4.5 + k * 6.8;
    e.air = Math.max(e.air, 0.8);
    e.yaw = dir;
    e.v = 0;
    e.run = 0;
    e.down = 0;
    e.pant = 0;
    if (e.a.human) {
      this.ui.bubble(e, 'ÁÁÁÁÁÁÁ!', { q: 1 });
      speak(e, 'Áááááááá!', { force: 1 });
    } else this.barkAt(e);
    for (const n of this.npcs)
      if (n.a && !n.quad && e.dist(n) < 22 && every('letí', 3)) {
        n.say(['Letí pes!', 'Je to pták? Je to letadlo?', 'Mami, ten pán lítá!', 'Tohle v řádu parku nemáme.'], { force: 1 });
        break;
      }
    if (e === this.me) this.ui.toast(this.ui.pc ? 'Mezerník: postrč se prdem, až třikrát' : 'SKOK: postrč se prdem, až třikrát');
  },
  airDog(e, dt) {
    const t = e.team,
      s = t.sp,
      a = e.a,
      W = this.W;
    e.run = 0;
    e.v = 0;
    a.spin = 1;
    a.actn = null;
    if (s) {
      const o = t.owner;
      if (s.rem) {
        s.t += dt;
        s.w = Math.min(13, s.w + dt * 5.2);
        s.a += s.w * dt;
        s.R = damp(s.R, 2.3 + (s.w - 2.4) * 0.05, 4, dt);
        if (s.t > 6) t.sp = null;
      }
      const q = Math.sin(s.a),
        c = Math.cos(s.a),
        V = s.w * s.R;
      e.pos.set(o.pos.x + q * s.R, 0, o.pos.z + c * s.R);
      e.air = damp(e.air, 0.35 + Math.min(0.75, (s.w - 2.4) * 0.09), 7, dt);
      e.vy = 0;
      e.vx = c * V * 0.4;
      e.vz = -q * V * 0.4;
      e.yaw = s.a + Math.PI;
      e.down = 0;
      e.pos.y = W.height(e.pos.x, e.pos.z);
      e.sp = V;
      if (V > 7) this.bowl(e, V * 0.5);
      return;
    }
    const T_ = e.thr,
      I = e.in;
    T_.t += dt;
    let S = hyp(e.vx, e.vz);
    if (I.m > 0.1 && S > 1) {
      const h = Math.atan2(e.vx, e.vz),
        q = h + clamp(wrap(Math.atan2(I.x, I.z) - h), -0.95 * dt, 0.95 * dt);
      e.vx = Math.sin(q) * S;
      e.vz = Math.cos(q) * S;
    }
    e.pos.x += e.vx * dt;
    e.pos.z += e.vz * dt;
    this.fly(e, dt);
    const h = W.collide(e.pos, e.sizeR, e.air > 0.7 ? Math.min(6, e.air) : 0);
    e.pos.y = W.height(e.pos.x, e.pos.z);
    e.yaw = dampA(e.yaw, Math.atan2(e.vx, e.vz), 9, dt);
    e.sp = S;
    if (every('vzd' + t.id, 0.05)) this.parts.add(e.pos.x, e.pos.y + e.air + 0.5, e.pos.z, 0, 0, 0, { c: [1, 1, 1], s: 0.05, grow: 0.1, g: 0, d: 0.5 });
    if (e.air < 1.5 && S > 4) {
      const n0 = this.hits;
      this.bowl(e, S);
      T_.hit += this.hits - n0;
    }
    if (h > 0.3 && S > 5 && e.air > 0.3) {
      this.pop('PLESK!', a.headTop(V3()), '#ff6a4d');
      fx('bowling', { x: e.pos.x, z: e.pos.z });
      this.shake(0.5, e);
      this.parts.burst(e.a.headTop(V3()), 16, [0.35, 0.6, 0.2], { v: 2.4, up: 1.5, s: 0.06 });
      e.vx *= -0.12;
      e.vz *= -0.12;
      e.vy = Math.min(0, e.vy);
      this.prog(t, 'strom');
      T_.wall = 1;
    }
    if (e.air <= 0 && e.vy <= 0) {
      const D = hyp(e.pos.x - T_.x, e.pos.z - T_.z),
        q = t.q,
        best = q.rec._hod || 0;
      e.thr = null;
      a.spin = 0;
      e.down = 1.35;
      a.tumD = a.tumble = 1.35;
      a.tumN = Math.max(1, Math.round(S / 6));
      e.vx *= 0.5;
      e.vz *= 0.5;
      fx('drzka', { x: e.pos.x, z: e.pos.z });
      this.stars(e);
      this.shake(0.45, e);
      this.parts.dust(e.pos.x, e.pos.z, 14, this.dirt(e.pos), 2);
      this.pop(`${D.toFixed(1).replace('.', ',')} m`, a.headTop(V3()), '#ffd23e');
      if (t === this.team0) {
        if (D > best && D > 6) {
          q.rec._hod = +D.toFixed(1);
          // the chalk board and Václav's photo (module ceny) say it better
          if (!this.record) this.ui.toast(`Rekord v hodu psem, ${D.toFixed(1).replace('.', ',')} m`);
          fx('ukol');
        }
        this.earn(t, Math.round(D * 1.5) + T_.hit * 15, 'Hod psem');
        if (D > 8) this.prog(t, 'hod');
        if (D >= 25) this.prog(t, 'hod25');
        this.mis(e, 0.18);
      }
    }
  },
  // ---------- shopping carts ----------
  cartsInit() {
    const N = this.W.nodes,
      at = [
        [404, 66],
        [112, 40],
        [-118, 62],
        [286, -20],
      ];
    this.carts = at.map(([x, z], i) => {
      const n = N[this.W.nearest(x, z)];
      const p = V3(n.x + 1.3, 0, n.z + 0.8);
      this.W.collide(p, 0.5);
      const m = cartMesh();
      this.scene.add(m);
      return { i, x: p.x, z: p.z, x0: p.x, z0: p.z, yaw: i * 1.9, r: 0, m, by: null };
    });
  },
  cartNear(e, r) {
    return (this.carts || []).find(c => !c.by && hyp(c.x - e.pos.x, c.z - e.pos.z) < r);
  },
  cartOn(t, c) {
    if (t.cart || c.by) return;
    const o = t.owner;
    t.cart = c;
    c.by = t;
    c.r = 0;
    o.pos.x = c.x;
    o.pos.z = c.z;
    o.v = o.vx = o.vz = 0;
    o.yaw = c.yaw;
    o.idle = 0;
    if (!t.on && o.dist(t.dog) < 6) this.setLeash(t, true);
    fx('retez', { x: c.x, z: c.z });
    fx('klik');
    this.bubble(o, pick(['Kočí, jeďte!', 'Hyjé!', 'Do hospody, prosím!']), { force: 1, pitch: o.def.sex === 'f' ? 1.35 : 0.9 });
    if (t === this.team0) {
      this.ui.toast(this.role === 'dog' ? 'Páníček sedí. Táhni!' : 'Pes tě táhne. Drž VODÍTKO a brzdíš');
      this.send({ k: 'ev', t: 'cart', i: c.i, on: 1 });
    }
  },
  cartOff(t, crash) {
    const c = t.cart,
      o = t.owner;
    if (!c) return;
    t.cart = null;
    c.by = null;
    c.x = o.pos.x;
    c.z = o.pos.z;
    if (crash) {
      const s = hyp(o.vx, o.vz);
      c.r = 1;
      o.air = 0.5;
      o.vy = 4.6;
      o.vx *= 0.55;
      o.vz *= 0.55;
      this.fall(o, 1.9);
      fx('bowling', { x: c.x, z: c.z });
      fx('retez', { x: c.x, z: c.z });
      this.shake(0.5, o);
      this.pop('VYSYPÁNO!', o.a.headTop(V3()), '#ff6a4d');
      this.parts.burst(o.pos, 14, [0.7, 0.72, 0.75], { v: 3, up: 4, s: 0.05 });
      if (t === this.team0) {
        this.prog(t, 'cartcrash');
        if (s > 6) this.earn(t, 25, 'Havárka');
      }
    } else {
      const p = V3(o.pos.x + Math.cos(c.yaw) * 0.9, 0, o.pos.z - Math.sin(c.yaw) * 0.9);
      this.W.collide(p, 0.3);
      o.pos.copy(p);
      o.vx = o.vz = 0;
    }
    if (t === this.team0) this.send({ k: 'ev', t: 'cart', i: c.i, on: 0, x: c.x, z: c.z, yaw: c.yaw, r: c.r });
  },
  cartStep(e, dt) {
    const t = e.team,
      c = t.cart,
      W = this.W,
      I = e.in;
    e.brace = Math.max(0, (e.brace || 0) - dt);
    const g = 0.6,
      gx = W.height(e.pos.x - g, e.pos.z) - W.height(e.pos.x + g, e.pos.z),
      gz = W.height(e.pos.x, e.pos.z - g) - W.height(e.pos.x, e.pos.z + g);
    if (e.air <= 0) {
      e.vx += gx * 7.2 * dt;
      e.vz += gz * 7.2 * dt;
    }
    let S = hyp(e.vx, e.vz);
    const s = Math.sin(c.yaw),
      k = Math.cos(c.yaw);
    if (S > 0.4) {
      const f = e.vx * s + e.vz * k,
        to = f < -1.2 && !t.on ? Math.atan2(-e.vx, -e.vz) : Math.atan2(e.vx, e.vz);
      c.yaw = dampA(c.yaw, to, 2 + S * 0.45, dt);
    }
    if (I.m > 0.1) {
      const px = Math.cos(c.yaw),
        pz = -Math.sin(c.yaw),
        q = (I.x * px + I.z * pz) * 5.5;
      e.vx += px * q * dt;
      e.vz += pz * q * dt;
      if (S < 1.6 && !t.on) {
        e.vx += I.x * 3 * dt;
        e.vz += I.z * 3 * dt;
      }
    }
    const lat = e.vx * Math.cos(c.yaw) - e.vz * Math.sin(c.yaw),
      q = 1 - Math.exp(-2.6 * dt);
    e.vx -= Math.cos(c.yaw) * lat * q;
    e.vz += Math.sin(c.yaw) * lat * q;
    const fr = Math.exp(-(e.brace > 0 ? 3.4 : 0.3) * dt);
    e.vx *= fr;
    e.vz *= fr;
    S = hyp(e.vx, e.vz);
    if (S > 18) {
      e.vx *= 18 / S;
      e.vz *= 18 / S;
    }
    if (e.brace > 0 && S > 2 && every('jis' + t.id, 0.04)) {
      this.parts.add(e.pos.x - s * 0.4, e.pos.y + 0.06, e.pos.z - k * 0.4, -s * 2 + (Math.random() - 0.5) * 2, 1.4 * Math.random(), -k * 2 + (Math.random() - 0.5) * 2, { c: [1, 0.7, 0.2], glow: 2.4, s: 0.022, g: 7, d: 0.4 });
      if (every('jsz' + t.id, 0.3)) fx('smyk', { x: e.pos.x, z: e.pos.z, vol: 0.5 });
    }
    e.pos.x += e.vx * dt;
    e.pos.z += e.vz * dt;
    this.fly(e, dt);
    const h = W.collide(e.pos, 0.42, e.air > 0.6 ? 1 : 0);
    e.pos.y = W.height(e.pos.x, e.pos.z);
    e.v = 0;
    e.sp = S;
    e.yaw = c.yaw;
    c.x = e.pos.x;
    c.z = e.pos.z;
    if (S > 1 && every('cr' + t.id, Math.max(0.09, 0.5 / S))) fx('retez', { x: e.pos.x, z: e.pos.z, vol: Math.min(0.35, S * 0.03) });
    if (S > 3.4) {
      const n0 = this.hits;
      this.bowl(e, Math.max(4.3, S));
      if (this.hits > n0 && t === this.team0) {
        this.prog(t, 'cart', this.hits - n0);
        this.mis(t.dog, 0.06);
      }
    }
    if (S > (this.top_ || 0) && t === this.team0) this.top_ = S;
    if (h > 0.3 && S > 5.4) return this.cartOff(t, 1);
    if (S < 0.5) {
      e.idle = (e.idle || 0) + dt;
      if (e.ctl === 'bot' && e.idle > 9) this.cartOff(t);
    } else e.idle = 0;
  },
  // ---------- every frame ----------
  coopStep(dt) {
    if (!this.carts) this.cartsInit();
    for (const t of this.teams) if (t.sp && t.owner.mine) this.spinStep(t, dt);
    for (const c of this.carts) {
      const t = c.by,
        e = t && t.owner;
      if (t && !this.teams.includes(t)) c.by = null;
      if (e) {
        c.x = e.pos.x;
        c.z = e.pos.z;
        if (!e.mine) c.yaw = e.yaw;
      }
      c.wob = damp(c.wob || 0, e ? Math.min(1, (e.sp || 0) / 9) : 0, 5, dt);
      c.m.position.set(c.x, this.W.height(c.x, c.z) + (e ? e.air : 0) + (c.r ? 0.24 : 0) + Math.abs(Math.sin(this.time * 31)) * 0.018 * c.wob, c.z);
      c.m.rotation.set(this.W.slope(c.x, c.z, c.yaw) * -0.9, c.yaw, c.r ? 1.45 : Math.sin(this.time * 23) * 0.035 * c.wob, 'YXZ');
      c.m.visible = hyp(c.x - this.cam.p.x, c.z - this.cam.p.z) < 90;
      if (!e && c.r && (!this.net || this.net.isHost) && (c.rt = (c.rt || 0) + dt) > 20) {
        c.r = 0;
        c.rt = 0;
      }
    }
    if (this.hejT > this.time) {
      const p = ((this.time - this.hej0) % 0.9) / 0.9;
      this.ui.hej(p);
    } else if (this.hejOn) {
      this.hejOn = 0;
      this.ui.hej(null);
    }
  },
  // ---------- heave-ho: the owner pulls in rhythm with the ring ----------
  hejStart() {
    this.hej0 = this.time;
    this.hejT = this.time + 30;
    this.hejOn = 1;
    this.ui.toast('Pes táhne! Ťukni, když se kroužek zavře');
  },
  hejTap(e) {
    const p = ((this.time - this.hej0) % 0.9) / 0.9,
      er = Math.min(p, 1 - p) * 0.9,
      ok = er < 0.17;
    if (this.time - (this.hejL || -9) < 0.25) return;
    this.hejL = this.time;
    this.hejT = Math.max(this.hejT, this.time + 3);
    this.send({ k: 'ev', t: 'pull', ok: ok ? 1 : 0 });
    if (ok) {
      this.hejN = (this.hejN || 0) + 1;
      fx('bongo', { p: 1 + Math.min(6, this.hejN) * 0.12, vol: 0.9 });
      this.pop(this.hejN > 2 ? `HEJ RUP ×${this.hejN}` : 'HEJ RUP!', e.a.headTop(V3()), '#7fe06b');
      e.brace = 0.35;
    } else {
      this.hejN = 0;
      fx('spatne', { vol: 0.3 });
    }
  },
  coopAct(e) {
    const t = e.team;
    if (this.duel || this.tug || this.dlg || e.down > 0 || t.sp) return null;
    if (e.kind === 'owner') {
      if (t.cart) return { i: '🛒', n: 'VYLÍZT', f: () => this.cartOff(t) };
      const c = this.cartNear(e, 1.7);
      return c ? { i: '🛒', n: 'NASEDNOUT', f: () => this.cartOn(t, c) } : null;
    }
    if (t.owner.ctl === 'bot' && !t.cart && !e.loot) {
      const c = this.cartNear(e, 2.2);
      if (c && e.dist(t.owner) < 7)
        return {
          i: '🛒',
          n: 'NALOŽIT PÁNÍČKA',
          f: () => {
            t.owner.down = 0;
            this.cartOn(t, c);
          },
        };
    }
    return null;
  },
};
