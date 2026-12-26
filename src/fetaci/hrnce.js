// What Pepa and Ruda borrowed while you were busy: your best find stands in their camp under one of three pots.
// They mix them, only the dog smells the right one, only the owner has hands. Nothing is ever lost.
import { hyp, V3, dst, dalsi, rekni, fx, sample } from './spol.js';
import { every } from '../audio.js';
import { toGeo, lin } from '../lp.js';
import * as T from 'three';
import { latka } from './veci.js';
import { FINDS } from '../data.js';
import { findMesh } from '../finds.js';
export const TAB = { x: 106.5, z: 46.5 };
const TX = {
  vedle: ['Vedle. To je náš oběd.', 'Tam nic nebylo. Ani včera.', 'Ještě jednou, pane. Pomalu.'],
  dobre: ['Slušnej nos má váš pes.', 'No jo. Teta by měla radost.'],
};
const VYM = 6, // swaps
  TV = 0.55; // seconds for one
let G = null;
const hrnec = () =>
  (G ||= toGeo(q => {
    const c = lin(0xb8432e);
    q.loft([{ p: [0, 0, 0], r: [0.2, 0.2] }, { p: [0, 0.2, 0], r: [0.17, 0.17] }, { p: [0, 0.235, 0], r: [0.12, 0.12] }], { n: 9, col: c, cap1: true, wob: 0.02, m: [0.8, 0, 0] });
    q.loft([{ p: [0, 0.0, 0], r: [0.215, 0.215] }, { p: [0, 0.025, 0], r: [0.215, 0.215] }], { n: 9, col: lin(0x2a2320), wob: 0 });
    for (const s of [1, -1]) q.tube([[s * 0.18, 0.09, -0.05], [s * 0.25, 0.1, -0.03], [s * 0.25, 0.1, 0.03], [s * 0.18, 0.09, 0.05]], 0.012, lin(0x2a2320), [[0, 1]], { n: 4 });
  }, 31));
// saved: za = { n: how many times they borrowed, v: how many times it was given back, w: [id, value, gold] }
export const stavPujcky = g => {
  const m = g.md('fetaci');
  return m.za && m.za.n > (m.za.v || 0) ? m.za : null;
};
export const slouciPujcku = (a, b) => {
  if (!b) return a;
  if (!a) return b;
  return { n: Math.max(a.n, b.n), v: Math.max(a.v || 0, b.v || 0), w: b.n > a.n ? b.w : a.w };
};
export function pujci(g, t) {
  if (t !== g.team0 || stavPujcky(g) || !t.bag.length) return null;
  let i = 0;
  t.bag.forEach((q, k) => q[1] > t.bag[i][1] && (i = k));
  const w = t.bag.splice(i, 1)[0],
    m = g.md('fetaci');
  m.za = { n: (m.za?.n || 0) + 1, v: m.za?.v || 0, w };
  g.sendTeam(t);
  g.save();
  return w;
}
export const hry = {
  m: null,
  st: 0, // 0 the thing is shown, 1 covered and mixed, 2 choose, 3 one is lifted
  t: 0,
  seed: 1,
  kde: [0, 1, 2],
  zved: -1,
  postav(g) {
    if (this.m) return;
    this.m = [0, 1, 2].map(() => {
      const m = new T.Mesh(hrnec(), latka());
      m.layers.enable(2);
      m.frustumCulled = false;
      g.scene.add(m);
      return m;
    });
  },
  uklid() {
    this.m?.forEach(m => m.removeFromParent());
    this.vec?.removeFromParent();
    this.m = this.vec = null;
    this.st = this.t = 0;
  },
  misto(i, o = V3()) {
    return o.set(TAB.x + (i - 1) * 0.78, 0, TAB.z);
  },
  michej(g, seed, q) {
    this.seed = seed;
    this.st = 1;
    this.t = 0;
    this.kde = [0, 1, 2]; // kde[pot] = place, the thing is always under pot 1
    this.zved = -1;
    if (!q) g.send({ k: 'fetaci:mich', s: seed });
  },
  step(g, dt) {
    const za = stavPujcky(g),
      o = g.team0.owner,
      blizko = Math.min(hyp(o.pos.x - TAB.x, o.pos.z - TAB.z), hyp(g.team0.dog.pos.x - TAB.x, g.team0.dog.pos.z - TAB.z));
    if (!za || blizko > 70) return this.m && this.zved < 0 ? this.uklid() : void 0;
    this.postav(g);
    if (!this.vec) {
      const f = FINDS.find(q => q[0] === za.w[0]) || FINDS[0];
      this.vec = findMesh(f, za.w[2]);
      this.vec.isMesh || (this.vec = new T.Mesh(this.vec, latka()));
      g.scene.add(this.vec);
    }
    this.t += dt;
    const M = this.m,
      a = (this.va ||= V3()),
      b = (this.vb ||= V3());
    if (this.st === 0 && hyp(o.pos.x - TAB.x, o.pos.z - TAB.z) < 5 && o.mine) this.michej(g, (za.n * 7 + Math.floor(g.time)) % 97);
    if (this.st === 3 && this.t > 2.6) {
      this.zved = -1;
      if (o.mine) this.michej(g, this.seed + 5);
    }
    let vy = 1;
    for (let i = 0; i < 3; i++) {
      this.misto(this.kde[i], a);
      let y = 0;
      if (this.st === 0) y = i === 1 ? 0.55 + Math.sin(g.time * 2) * 0.03 : 0;
      if (this.st === 1) y = i === 1 ? Math.max(0, 0.55 * (1 - this.t * 2.2)) : 0;
      if (this.st === 3 && this.zved === i) y = 0.5 * Math.min(1, this.t * 5);
      if (y > 0.05 && i === 1) vy = 1;
      M[i].position.set(a.x, g.W.height(a.x, a.z) + y, a.z);
      M[i].rotation.set(y * 0.5, i, 0);
    }
    if (this.st === 1) {
      const k = (this.t - 0.7) / TV,
        n = Math.floor(k);
      if (k > 0) {
        // same number, same swaps on every phone
        const krok = j => (this.seed * 31 + j * 17) % 3;
        const pl = [0, 1, 2];
        for (let j = 0; j < Math.min(n, VYM); j++) {
          const x = krok(j),
            y = (x + 1 + ((this.seed + j) % 2)) % 3;
          [pl[x], pl[y]] = [pl[y], pl[x]];
        }
        this.kde = pl;
        if (n < VYM) {
          const x = krok(n),
            y = (x + 1 + ((this.seed + n) % 2)) % 3,
            u = k - n,
            s = u * u * (3 - 2 * u);
          for (const [p, q, d] of [[x, y, 1], [y, x, -1]]) {
            this.misto(pl[p], a);
            this.misto(pl[q], b);
            a.lerp(b, s);
            a.z += Math.sin(u * Math.PI) * 0.4 * d;
            M[p].position.set(a.x, g.W.height(a.x, a.z), a.z);
          }
          if (every('hrn', TV)) fx('krokT', { x: TAB.x, z: TAB.z, vol: 0.9 });
        } else {
          this.st = 2;
          this.t = 0;
        }
      }
    }
    this.vec.position.copy(M[1].position);
    this.vec.position.y = g.W.height(M[1].position.x, M[1].position.z) + 0.05;
    this.vec.rotation.y = 0.6;
    this.vec.visible = this.st === 0 || (this.st === 1 && this.t < 0.45) || (this.st === 3 && this.zved === 1);
    // the smell, only for the nose of a dog
    const d = g.team0.dog;
    if (this.st === 2 && (g.role !== 'owner' || d.ctl === 'bot') && dst(d, { pos: M[1].position }) < 2.2 && g.role !== 'owner' && every('hrs', 0.16))
      g.parts.add(M[1].position.x, M[1].position.y + 0.25, M[1].position.z, (Math.random() - 0.5) * 0.2, 0.5, (Math.random() - 0.5) * 0.2, { c: [0.35, 0.95, 0.25], glow: 0.8, s: 0.03, g: 0, d: 1 });
  },
  // the robot dog sits down by the right one
  robotPes(g, d, dt) {
    if (!this.m || this.st !== 2 || hyp(d.pos.x - TAB.x, d.pos.z - TAB.z) > 9) return false;
    const p = this.m[1].position;
    if (g.steer(d, p.x, p.z + 0.75, 0.7, dt, false, 0.35)) {
      d.yaw += Math.atan2(Math.sin(Math.PI - d.yaw), Math.cos(Math.PI - d.yaw)) * Math.min(1, dt * 6);
      if (every('hrp', 2.2)) d.a.do('sniff', 1.4);
    }
    return true;
  },
  act(g, e) {
    if (!this.m || this.st !== 2 || e.kind !== 'owner') return null;
    const i = this.m.findIndex(m => hyp(m.position.x - e.pos.x, m.position.z - e.pos.z) < 0.95);
    if (i < 0) return null;
    // the nearest one of them
    let b = i;
    this.m.forEach((m, k) => hyp(m.position.x - e.pos.x, m.position.z - e.pos.z) < hyp(this.m[b].position.x - e.pos.x, this.m[b].position.z - e.pos.z) && (b = k));
    return { i: '🍲', n: 'ZVEDNOUT', pri: 6, f: () => this.zvedni(g, e, b) };
  },
  zvedni(g, e, i, q) {
    this.st = 3;
    this.t = 0;
    this.zved = i;
    fx('plech');
    sample('plech', { x: TAB.x, z: TAB.z, vol: 0.7 });
    if (q) {
      // the phone of the friend: same picture, no reward
      if (i === 1)
        setTimeout(() => {
          const m = g.md('fetaci').za;
          if (m) m.v = m.n;
          this.uklid();
        }, 1500);
      return;
    }
    g.send({ k: 'fetaci:zved', i });
    const n = g.npcs.filter(z => z.type === 'fet').sort((a, b) => dst(a, e) - dst(b, e))[0];
    if (i !== 1) {
      setTimeout(() => n && rekni(g, n, dalsi(TX.vedle)), 600);
      g.emit('skorapky', { t: e.team, ok: 0 });
      return;
    }
    const m = g.md('fetaci').za;
    setTimeout(() => {
      const w = m.w;
      m.v = m.n;
      g.team0.bag.push(w);
      g.sendTeam(g.team0);
      g.save();
      fx('bod');
      this.zved = -1;
      this.uklid();
      n && rekni(g, n, dalsi(TX.dobre));
    }, 1500);
    g.emit('skorapky', { t: e.team, ok: 1 });
  },
};
