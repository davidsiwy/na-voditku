// Václav, a pigeon with a camera round his neck. He watches my pair and takes a picture at the peak of every disgrace.
import * as T from 'three';
import { toGeo, lin } from '../lp.js';
import { flatMat } from '../gfx.js';
import { uhel, vyfot, priprav } from './foto.js';
import { veta, HOD, HODSTROM } from './texty.js';
import { jmeno } from './rekordy.js';
import { zvuk } from './zvuk.js';
const hyp = Math.hypot,
  MAX = 8;
let geo = null;
const model = () => {
  geo ||= {
    b: toGeo(q => {
      const s = lin(0x7f8794),
        d = lin(0x59606d);
      q.ico([0, 0, 0], [0.09, 0.085, 0.16], s);
      q.ico([0, 0.1, 0.13], 0.058, lin(0x4d6a66));
      q.box([0, 0.095, 0.2], [0.02, 0.018, 0.05], lin(0xe0a13a));
      q.box([0, -0.01, -0.2], [0.09, 0.02, 0.14], d);
      q.box([0, -0.03, 0.17], [0.1, 0.07, 0.05], lin(0x1b1b1f));
      q.ico([0, -0.03, 0.2], 0.026, lin(0x9fd0ff), undefined, { m: [1, 0.2, 0] });
      for (const e of [-1, 1]) q.ico([e * 0.045, 0.12, 0.155], 0.014, lin(0xffffff));
    }, 4),
    w: toGeo(q => q.box([0.14, 0, 0], [0.26, 0.015, 0.14], lin(0x6b7280)), 4),
    m: flatMat({ ns: '30.' }),
  };
  const g = new T.Group(),
    b = new T.Mesh(geo.b, geo.m),
    r = new T.Mesh(geo.w, geo.m),
    l = new T.Mesh(geo.w, geo.m);
  l.rotation.y = Math.PI;
  const L = new T.Group();
  L.add(l);
  g.add(b, r, L);
  g.traverse(o => o.layers.enable(2));
  g.r = r;
  g.l = L;
  g.scale.setScalar(1.35);
  return g;
};
export class Vaclav {
  constructor(g) {
    this.g = g;
    this.l = []; // tonight's photos of my pair: { id, k, s, a, tid, t, u }
    this.n = {}; // how many times which kind was used, so no sentence repeats
    this.last = -99;
    this.w = new Map(); // what every body is doing
    this.v = 0;
  }
  ready() {
    if (!this.m) {
      priprav(this.g);
      this.m = model();
      this.m.visible = false;
      this.g.scene.add(this.m);
    }
  }
  // take it only when it can still make tonight's board
  chce(k, s, e) {
    const g = this.g;
    if (g.ceny.jenHod && k !== 'hod') return false;
    if (g.vecer || g.paused || g.mode || this.busy || g.time - this.last < (s >= 60 ? 2.5 : 6)) return false;
    if (g.ceny.jenHod) return true; // whether it is worth a picture was decided from the flight
    const same = this.l.find(p => p.k === k && p.e === e);
    if (same) return s > same.s + 4;
    return this.l.length < MAX || s > Math.min(...this.l.map(p => p.s));
  }
  // now: the exact peak. Returns the photo; its text and score may still grow until it is over.
  foto(k, e, o = {}) {
    const s = o.s ?? 40,
      g = this.g;
    if (!e || !e.a || !this.chce(k, s, e)) return null;
    this.last = g.time;
    const b = o.b || (e.team && (e === e.team.dog ? e.team.owner : e.team.dog)) || null,
      p = { id: Math.random().toString(36).slice(2, 9), k, s, e, b, v: o.v, own: o.t, tid: e.team && e.team.id, i: (this.n[k] = (this.n[k] || 0) + 1) - 1, u: null };
    this.popis(p);
    this.vem(p, e, b, o);
    const i = this.l.findIndex(q => q.k === k && q.e === e);
    if (i >= 0) this.l.splice(i, 1);
    this.l.push(p);
    if (this.l.length > MAX) this.l.sort((a, c) => c.s - a.s).pop();
    g.emit('cvak', { e, kind: k });
    return p;
  }
  popis(p) {
    const g = this.g,
      o = { a: jmeno(g, p.e), b: p.b && jmeno(g, p.b), v: p.v };
    p.a = o.a;
    if (p.own) {
      const t = p.own[p.i % p.own.length];
      p.t = t.replace('{a}', o.a).replace('{b}', o.b || 'Druhý').replace('{v}', Math.round(p.v || 0));
    } else p.t = veta(p.k, p.i, o);
  }
  vem(p, e, b, o = {}) {
    const g = this.g,
      V = o.V || uhel(g, e, b, o);
    this.busy = 1;
    V.hide = [this.m, ...(g.ceny.schovej || [])];
    p.hotovo = vyfot(g, V)
      .then(u => (p.u = u))
      .catch(er => console.warn('foto', er))
      .finally(() => (this.busy = 0));
    if (o.ticho) return;
    zvuk('cvak', { x: V.eye.x, z: V.eye.z, vol: 0.8 });
    g.parts.add(V.eye.x, V.eye.y, V.eye.z, 0, 0, 0, { c: [1, 1, 1], glow: 5, s: 0.16, grow: 0.5, g: 0, d: 0.12 });
    this.let = { t: 0, p, x: V.eye.x, y: V.eye.y, z: V.eye.z, a: Math.atan2(V.at.x - V.eye.x, V.at.z - V.eye.z) + 1.4, e };
  }
  // he flies low past the pair for a moment. A jumping dog gets him, and the evidence is gone.
  letej(dt) {
    const L = this.let,
      m = this.m,
      g = this.g;
    if (!L || !m) return;
    L.t += dt;
    const low = L.t < 5,
      gy = g.W.height(L.x, L.z);
    if (low) {
      const p = L.e.pos,
        w = Math.atan2(p.x - L.x, p.z - L.z) + (hyp(p.x - L.x, p.z - L.z) < 2.6 ? 1.5 : 0.35);
      L.a += Math.atan2(Math.sin(w - L.a), Math.cos(w - L.a)) * Math.min(1, dt * 2.6);
    }
    const sp = low ? 4.4 : 7;
    L.x += Math.sin(L.a) * sp * dt;
    L.z += Math.cos(L.a) * sp * dt;
    L.y += ((low ? gy + 1.35 + Math.sin(L.t * 3) * 0.2 : L.y + 6) - L.y) * Math.min(1, dt * 2);
    m.visible = true;
    m.position.set(L.x, L.y, L.z);
    m.rotation.set(0, L.a, 0);
    const f = Math.sin(L.t * 26) * 0.9;
    m.r.rotation.z = f;
    m.l.rotation.z = -f;
    if (low && L.p.u && !g.ceny.jenHod)
      for (const e of g.ents)
        if (e.mine && e.kind === 'dog' && e.air > 0.12 && !e.thr && hyp(e.pos.x - L.x, e.pos.z - L.z) < 1.15) {
          this.zuby(e, L);
          return;
        }
    if (L.t > 9) {
      this.let = null;
      m.visible = false;
    }
  }
  zuby(e, L) {
    const g = this.g,
      p = L.p,
      a = e.yaw;
    g.parts.burst(new T.Vector3(L.x, L.y, L.z), 14, [0.6, 0.63, 0.7], { v: 2, up: 1.4, s: 0.05, g: 1.5, d: 1.2 });
    this.last = -99;
    p.k = 'usta';
    p.own = null;
    p.e = e;
    p.s = 52;
    p.i = this.n.usta = (this.n.usta || 0) + 1;
    this.popis(p);
    const h = e.a.mouth ? e.a.mouth(new T.Vector3()) : e.pos.clone().setY(e.pos.y + e.air + 0.7);
    // the last thing he saw
    this.vem(p, e, null, { V: { eye: new T.Vector3(h.x + Math.sin(a) * 0.42, h.y + 0.02, h.z + Math.cos(a) * 0.42), at: h, fov: 62 }, ticho: 1 });
    zvuk('cvak', { x: h.x, z: h.z });
    L.t = 5;
    L.y += 0.6;
  }
  // ---------- watching ----------
  step(dt) {
    const g = this.g;
    this.letej(dt);
    if (g.vecer || g.paused) return;
    for (const e of [g.team0.owner, g.team0.dog]) if (e.mine) this.hlidej(e, dt);
  }
  hlidej(e, dt) {
    const g = this.g,
      t = e.team;
    let w = this.w.get(e);
    if (!w) this.w.set(e, (w = {}));
    if (g.ceny.jenHod) this.hod(e, w);
    // flying after a throw: picture at the top, metres at the landing, a better one when a tree comes
    else if (e.thr) {
      const T_ = e.thr;
      if (w.T !== T_) {
        w.T = T_;
        w.f = null;
        w.d = 0;
      }
      w.d = hyp(e.pos.x - T_.x, e.pos.z - T_.z);
      if (!w.f && w.d > 2.5 && e.air > 1.3 && e.vy < 1.2) w.f = this.foto('hod', e, { s: 34 + Math.min(40, hyp(e.vx, e.vz) * 1.4), v: w.d });
      if (T_.wall && !w.wall) {
        w.wall = 1;
        this.last = -99;
        this.foto('strom', e, { s: 72 });
      }
    } else if (w.T) {
      if (w.f && w.f.k === 'hod') {
        w.f.v = Math.max(5, w.d);
        w.f.s = 26 + Math.min(50, w.d * 1.1);
        this.popis(w.f);
      }
      g.record('hod', w.d, e, { p: g.vitrK > 1.5 ? 'vítr' : undefined });
      w.T = w.f = null;
      w.wall = 0;
    }
    // on the belly behind the dog
    if (e.a.mode === 'drag') {
      w.b = (w.b || 0) + hyp(e.vx, e.vz) * dt;
      if (!w.bf && w.b > 3) w.bf = this.foto('tah', e, { s: 38, v: w.b }) || 1;
    } else if (w.b) {
      if (w.bf && w.bf.t) {
        w.bf.v = Math.max(5, w.b);
        w.bf.s = 34 + Math.min(40, w.b * 1.6);
        this.popis(w.bf);
      }
      g.record('bricho', w.b, e);
      w.b = 0;
      w.bf = null;
    }
    // squatting: somebody is always standing there
    const sq = e.a.actn === 'poop' && e.a.actT > 0.8;
    if (sq && !w.sq) {
      const n = this.svedek(e, 5);
      this.foto(n ? 'bobekl' : 'bobek', e, { s: n ? 56 : 33, b: n || undefined });
    }
    w.sq = sq;
    if (e.drunk > 0.75 && !w.dr) this.foto('piti', e, { s: 42 });
    w.dr = e.drunk > 0.6;
    if (e.drunk > (w.pr || 0)) w.pr = e.drunk;
    else if (w.pr > 0.3 && e.drunk < w.pr - 0.02) {
      g.record('promile', w.pr * 5, e);
      w.pr = 0;
    }
    // both on the ground at the same time
    const o = t.owner,
      d = t.dog,
      two = o.down > 0.5 && d.down > 0.5 && o.dist(d) < 5;
    if (two && !this.two) this.foto('oba', e, { s: 50, b: e === o ? d : o });
    this.two = two;
    const dn = e.down > 0.6;
    if (dn && !w.dn && !w.T && hyp(e.vx, e.vz) > 1.5) w.pd = 0.25;
    if (w.pd > 0 && (w.pd -= dt) <= 0) this.foto('pad', e, { s: 24 });
    w.dn = dn;
  }
  // Only the longest throw of the crew hangs on the board. Halfway through the flight Václav already knows
  // whether it can be a record: his click in the air is the first sign, the metres come at the landing.
  hod(e, w) {
    const g = this.g,
      T_ = e.thr;
    if (T_) {
      if (w.T !== T_) {
        w.T = T_;
        w.f = null;
      }
      w.d = hyp(e.pos.x - T_.x, e.pos.z - T_.z);
      w.wall = T_.wall;
      if (w.f || w.d < 2.5 || e.vy > 1.2 || e.air < 0.8) return;
      const best = (g.md('ceny').rek || {}).hod,
        left = (e.vy + Math.sqrt(e.vy * e.vy + 22 * e.air)) / 11, // seconds to the ground
        far = w.d + hyp(e.vx, e.vz) * left;
      if (far >= Math.max(8, best ? best.v * 0.97 : 0)) w.f = this.foto('hod', e, { s: 90 });
    } else if (w.T) {
      w.T = null;
      const d = +w.d.toFixed(1);
      if (!g.record('hod', d, e, { p: g.vitrK > 1.5 ? 'vítr' : undefined, ticho: 1 })) return;
      w.r = { d, own: w.wall ? HODSTROM : HOD, t: g.time + 2 };
    }
    const r = w.r;
    if (!r) return;
    // nobody expected this one, or the camera was still busy: at least the landing
    if (!w.f) this.last = -99;
    const q = w.f || this.foto('hod', e, { s: 90 });
    if (!q && g.time < r.t) return;
    w.r = null;
    if (!q) return;
    q.v = r.d;
    q.own = r.own;
    this.popis(q);
    q.hotovo.then(() => q.u && g.ceny.vecer.rekord(q));
  }
  svedek(e, r) {
    let b = null;
    for (const n of this.g.npcs)
      if (n.a && !n.quad && n.down <= 0) {
        const d = hyp(n.pos.x - e.pos.x, n.pos.z - e.pos.z);
        if (d < r) {
          r = d;
          b = n;
        }
      }
    return b;
  }
  // people falling: who did it, and was it the leash or the forehead?
  srazil(n, by) {
    const g = this.g;
    if (!by || by.team !== g.team0 || !by.mine) return;
    const s = hyp(n.pos.x - by.pos.x, n.pos.z - by.pos.z) > 1.25 && by.team.on ? 'snura' : 'kuzelky';
    let C = this.c;
    if (!C || g.time - C.t > 2.5) C = this.c = { n: 0, l: 0, f: null };
    C.t = g.time;
    C.n++;
    if (s === 'snura') C.l++;
    const k = C.l > 1 && C.l >= C.n / 2 ? 'snura' : 'kuzelky',
      v = k === 'snura' ? C.l : C.n;
    if (C.l > 1) g.record('domino', C.l, by.team.owner);
    if (v < 3 && k !== 'snura') return;
    if (C.f) {
      if (C.f.k !== k) return;
      C.f.v = v;
      C.f.s = 38 + v * 9;
      this.popis(C.f);
    } else C.f = this.foto(k, by, { s: 38 + v * 9, v, b: n });
  }
  // the best few, different people and different sins first
  nabidka(n = 3) {
    const l = this.l.filter(p => p.u),
      r = [];
    while (r.length < n && l.length) {
      const v = p => p.s - (r.some(q => q.e === p.e) ? 22 : 0) - (r.some(q => q.k === p.k) ? 26 : 0);
      l.sort((a, b) => v(b) - v(a));
      r.push(l.shift());
    }
    return r;
  }
  novyDen() {
    this.l = [];
    this.w.clear();
  }
}
