// Finding your way: big map, a marker with metres, glowing paw prints along the path, and a director that sends trouble to you.
import * as T from 'three';
import { V3, clamp } from './actors.js';
import { toGeo, lin } from './lp.js';
import { flatMat, U } from './gfx.js';
import { fx, every, sample } from './audio.js';
import { L, GUNS } from './data.js';
import { play } from './play.js';
const hyp = Math.hypot,
  pick = a => a[Math.floor(Math.random() * a.length)];
const M = new T.Matrix4(),
  Q = new T.Quaternion(),
  P = V3(),
  S = V3(),
  UP = V3(0, 1, 0),
  Q2 = new T.Quaternion();
const PN = 20;
export const guide = {
  // ---------- places ----------
  places() {
    if (this.pl_) return this.pl_;
    if (!this.carts) this.cartsInit();
    const W = this.W,
      p = k => W.poi(k),
      n = t => this.npcs.find(q => q.type === t),
      l = [];
    const add = (id, i, name, x, z, big) => l.push({ id, i, name, x, z, big });
    const h = p('hospoda');
    add('hospoda', '🍺', 'Hospoda Parukářka', h.x, h.z, 1);
    const v = p('voditka'),
      a = p('parky2'),
      b = p('parky');
    add('voditka', '🪢', 'Vodítka a kanóny', v.x, v.z, 1);
    add('parky2', '🌭', 'Párky u louky', a.x, a.z, 1);
    add('parky', '🌭', 'Párky u Milana', b.x, b.z);
    const bk = n('bookie');
    if (bk) add('liga', '🏆', 'Psí liga', bk.home.x, bk.home.z, 1);
    for (const q of this.npcs) if (q.type === 'boss') add('alfa_' + q.b.id, '👑', q.b.name, q.home.x, q.home.z, 1);
    add('bouda', '💉', 'Bouda, feťáci', 115, 56, 1);
    const j = n('joga');
    if (j) add('joga', '🧘', 'Jóga', j.home.x, j.home.z);
    const o = n('holub');
    if (o) add('holub', '🕊️', 'Paní s holubama', o.home.x, o.home.z);
    const w = n('work');
    if (w) add('dira', '🚧', 'Parta s dírou', w.home.x, w.home.z);
    const s = n('statue');
    if (s) add('socha', '🗽', 'Zlatá socha', s.home.x, s.home.z);
    const g = n('grill');
    if (g) add('gril', '🔥', 'Grily', g.home.x, g.home.z);
    const t = n('tour');
    if (t) add('tour', '🎩', 'Beer tour', t.home.x, t.home.z);
    const br = p('brana');
    add('brana', '⛩️', 'Brána na kopci', br.x, br.z, 1);
    const k = p('kryt');
    add('kryt', '🚪', 'Kryt', k.x, k.z);
    const sk = p('skluzavka');
    if (sk) add('skluz', '🛝', 'Hřiště', sk.x, sk.z);
    W.info.fountains.forEach((f, i) => add('font' + i, '⛲', 'Fontána', f[0], -f[1]));
    if (this.carts) this.carts.forEach((c, i) => add('vozik' + (i || ''), '🛒', 'Vozejk', c.x0, c.z0));
    const st = p('start');
    add('start', '🚩', 'Vchod', st.x, st.z);
    return (this.pl_ = l);
  },
  place_(id) {
    return this.places().find(p => p.id === id);
  },
  setWay(p) {
    this.wp = p ? { x: p.x, z: p.z, i: p.i || '📍', name: p.name || 'Značka', id: p.id } : null;
    this.trT = 0;
    fx('klik');
  },
  way() {
    if (this.duel) {
      const D = this.duel;
      return D.kind === 'race' ? (D.way ||= { x: D.goal.x, z: D.goal.z, i: '🍺', name: 'Hospoda' }) : null;
    }
    if (this.wp) return this.wp;
    const g = this.goal;
    if (!g) return null;
    const w = (this.gw_ ||= {});
    w.x = g.x;
    w.z = g.z;
    w.i = this.goalI || '🎯';
    w.name = this.goalN || 'Cíl úkolu';
    w.goal = 1;
    return w;
  },
  // ---------- paw prints on the ground ----------
  guideStep(dt) {
    const w = this.paused || !(this.wp || this.duel || this.nav) ? null : this.way(),
      me = this.me;
    if (!this.paw) {
      const g = toGeo(q => {
        const c = lin(0xffb01f),
          m = [0, 1.1, 0],
          disc = (x, z, r, n = 6) => {
            for (let i = 0; i < n; i++) {
              const a = (i / n) * 6.2832,
                b = ((i + 1) / n) * 6.2832;
              q.tri([x, 0, z], [x + Math.sin(a) * r, 0, z + Math.cos(a) * r], [x + Math.sin(b) * r, 0, z + Math.cos(b) * r], c, undefined, m);
            }
          };
        disc(0, -0.03, 0.115, 7);
        disc(-0.115, 0.085, 0.045);
        disc(-0.042, 0.135, 0.048);
        disc(0.042, 0.135, 0.048);
        disc(0.115, 0.085, 0.045);
      }, 9);
      this.paw = new T.InstancedMesh(g, flatMat({ ns: '60.', wrap: '.9' }), PN);
      this.paw.frustumCulled = false;
      this.scene.add(this.paw);
      this.tr = [];
    }
    const d = w ? hyp(w.x - me.pos.x, w.z - me.pos.z) : 0;
    if (w && this.wp && d < 7) {
      this.pop('JSI TU', me.a.headTop(V3()), '#ffd23e');
      fx('bod');
      this.wp = null;
      this.paw.visible = false;
      return;
    }
    if (!w || d < 9) {
      if (w) this.nav = 0;
      this.paw.visible = false;
      return;
    }
    this.paw.visible = true;
    if ((this.trT = (this.trT || 0) - dt) < 0 || this.trX !== w.x) {
      this.trT = 1.1;
      this.trX = w.x;
      const W = this.W,
        R = W.route(W.nearest(me.pos.x, me.pos.z), W.nearest(w.x, w.z)).map(i => W.nodes[i]);
      const pts = [...R.map(n => [n.x, n.z]), [w.x, w.z]]; // start at the closest point of the route
      let bi = 0,
        bt = 0,
        bd = 1e9;
      for (let i = 0; i < Math.min(6, pts.length - 1); i++) {
        const [ax, az] = pts[i],
          [bx, bz] = pts[i + 1],
          L2 = (bx - ax) ** 2 + (bz - az) ** 2 || 1,
          t = clamp(((me.pos.x - ax) * (bx - ax) + (me.pos.z - az) * (bz - az)) / L2),
          q = hyp(ax + (bx - ax) * t - me.pos.x, az + (bz - az) * t - me.pos.z);
        if (q < bd - 0.01) {
          bd = q;
          bi = i;
          bt = t;
        }
      }
      let len = 0;
      for (let i = bi; i < pts.length - 1; i++) len += hyp(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]) * (i === bi ? 1 - bt : 1);
      this.wayLen = len + bd;
      const out = [],
        st = 1.45;
      let cx = pts[bi][0] + (pts[bi + 1][0] - pts[bi][0]) * bt,
        cz = pts[bi][1] + (pts[bi + 1][1] - pts[bi][1]) * bt,
        i = bi + 1,
        left = 1.2;
      if (bd > 3.5) {
        const k = Math.floor(bd / st);
        for (let q = 1; q < k && out.length < PN; q++) out.push([me.pos.x + ((cx - me.pos.x) * q) / k, me.pos.z + ((cz - me.pos.z) * q) / k, Math.atan2(cx - me.pos.x, cz - me.pos.z)]);
      }
      while (i < pts.length && out.length < PN) {
        const [bx, bz] = pts[i],
          l = hyp(bx - cx, bz - cz);
        if (l < left) {
          left -= l;
          cx = bx;
          cz = bz;
          i++;
          continue;
        }
        cx += ((bx - cx) / l) * left;
        cz += ((bz - cz) / l) * left;
        left = st;
        out.push([cx, cz, Math.atan2(bx - cx, bz - cz)]);
      }
      this.tr = out;
    }
    const H = (x, z) => this.W.height(x, z);
    for (let i = 0; i < PN; i++) {
      const q = this.tr[i];
      if (!q) {
        M.makeScale(0, 0, 0);
        this.paw.setMatrixAt(i, M);
        continue;
      }
      const s = i % 2 ? 0.26 : -0.26,
        x = q[0] + Math.cos(q[2]) * s,
        z = q[1] - Math.sin(q[2]) * s,
        e = 0.4;
      S.set(H(x - e, z) - H(x + e, z), 0.8, H(x, z - e) - H(x, z + e)).normalize();
      Q.setFromUnitVectors(UP, S).multiply(Q2.setFromAxisAngle(UP, q[2]));
      const wv = 0.72 + 0.55 * Math.max(0, Math.sin(this.time * 5 - i * 0.75)),
        near = clamp((hyp(x - me.pos.x, z - me.pos.z) - 0.9) / 1.2);
      M.compose(P.set(x, H(x, z) + 0.07, z), Q, S.setScalar(2.0 * wv * near * (i > PN - 5 ? (PN - i) / 5 : 1) + 0.0001));
      this.paw.setMatrixAt(i, M);
    }
    this.paw.instanceMatrix.needsUpdate = true;
  },
  // ---------- weapon wheel ----------
  nextGun(d) {
    const t = this.team0,
      l = [null, ...['burt', 'knedlik', 'hovno', 'wapka'].filter(k => t.guns[k])];
    if (l.length < 2) return;
    this.setGun(l[(l.indexOf(t.gun) + d + l.length) % l.length]);
  },
  pickGun(i) {
    const t = this.team0,
      l = ['burt', 'knedlik', 'hovno', 'wapka'].filter(k => t.guns[k]);
    if (i < l.length) this.setGun(t.gun === l[i] ? null : l[i]);
  },
  setGun(k) {
    const t = this.team0;
    if (t.gun === k || this.role === 'dog') return;
    t.gun = k;
    if (!k) t.owner.a.clink = 0;
    fx('klik');
    const G = GUNS.find(q => q.id === k);
    this.ui.toast(G ? `${G.n}, náboje ${Math.ceil(t.ammo[k] || 0)}` : 'Zbraň schovaná');
    this.save();
  },
  // ---------- director: something always happens near you ----------
  director(dt) {
    if (this.paused || this.duel || this.tug || (this.net && !this.net.isHost)) return;
    this.dT = (this.dT ?? 30) - dt;
    const seen = (this.seen_ ||= {});
    if (every('dsee', 1)) for (const n of this.npcs) if (n.a && this.ents.some(e => e.dist(n) < 15)) seen[n.type === 'dog' && n.o.mops ? 'mops' : n.type] = this.time;
    if (this.dT > 0) return;
    this.dT = 55 + Math.random() * 45;
    const t = pick(this.teams),
      e = t.owner;
    if (!e) return;
    const far = n => this.ents.every(q => q.dist(n) > 48),
      age = k => this.time - (seen[k] ?? -400) + Math.random() * 60;
    const ev = [
      ['fet', age('fet') * 1.35],
      ['mops', age('mops')],
      ['kuryr', age('kuryr')],
      ['hare', age('hare') * 0.9],
      ['smecka', age('smecka_') * 0.8],
      ['runner', age('runner') * 0.8],
    ].sort((a, b) => b[1] - a[1]);
    for (const [k] of ev)
      if (this.send_(k, e, far)) {
        if (k === 'smecka') seen.smecka_ = this.time;
        return;
      }
  },
  spotNear(e, r0, r1) {
    const c = this.cam.yaw;
    for (let i = 0; i < 40; i++) {
      const a = c + Math.PI + (Math.random() - 0.5) * (i < 20 ? 2.6 : 6.2),
        r = r0 + Math.random() * (r1 - r0),
        x = e.pos.x + Math.sin(a) * r,
        z = e.pos.z + Math.cos(a) * r;
      if (this.W.dist(x, z) > 1.2 && !this.W.near(x, z, 0.8, []).length) return { x, z };
    }
    return null;
  },
  send_(k, e, far) {
    const N = this.npcs,
      mv = (n, s) => {
        n.pos.set(s.x, this.W.height(s.x, s.z), s.z);
        n.v = 0;
        n.down = 0;
        if (n.a) {
          n.a.pos.copy(n.pos);
        }
      };
    if (k === 'fet') {
      const l = N.filter(n => n.type === 'fet');
      if (!l.every(far) || l.some(n => n.st === 'beer') || this.W.litter(e.pos.x, e.pos.z) < 0.34 || !every('fetdir', 260)) return 0;
      const s = this.spotNear(e, 21, 27);
      if (!s) return 0;
      l.forEach((n, i) => {
        mv(n, { x: s.x + i * 1.3, z: s.z + i * 0.6 });
        n.home.set(s.x, 0, s.z);
        n.st = 'idle';
        n.tgt = e;
        n.hT = 34;
      });
      setTimeout(() => {
        l[0].say(['Hele, čerstvý maso.', 'Šéfe, nemáš pětku? A žílu?', 'Ten pes vypadá klidně. To spravíme.'], { force: 1 });
        sample('kasel', { x: s.x, z: s.z, vol: 0.8 });
      }, 900);
      return 1;
    }
    if (k === 'mops') {
      const n = N.find(q => q.o.mops);
      if (!n || !far(n)) return 0;
      const s = this.spotNear(e, 11, 15);
      if (!s) return 0;
      mv(n, s);
      n.home.set(s.x, 0, s.z);
      n.cool = 0;
      n.latch = null;
      n.rush = e;
      return 1;
    }
    if (k === 'kuryr') {
      const n = N.find(q => q.type === 'kuryr');
      if (!n || !far(n)) return 0;
      const W = this.W,
        a = W.nearest(e.pos.x, e.pos.z),
        c = W.nodes.map((q, i) => [i, hyp(q.x - e.pos.x, q.z - e.pos.z)]).filter(q => q[1] > 34 && q[1] < 50);
      if (!c.length) return 0;
      const b = pick(c)[0],
        r = W.route(b, a);
      if (r.length < 2) return 0;
      mv(n, W.nodes[b]);
      n.st = 'idle';
      n.robbed = false;
      n.pth = r.slice(1);
      n.cool = 0;
      return 1;
    }
    if (k === 'runner') {
      const n = N.find(q => q.type === 'runner');
      if (!n || !far(n)) return 0;
      const W = this.W,
        a = W.nearest(e.pos.x, e.pos.z),
        c = W.nodes.map((q, i) => [i, hyp(q.x - e.pos.x, q.z - e.pos.z)]).filter(q => q[1] > 30 && q[1] < 46);
      if (!c.length) return 0;
      const b = pick(c)[0],
        r = W.route(b, a);
      if (r.length < 2) return 0;
      mv(n, W.nodes[b]);
      n.pth = r.slice(1);
      n.cool = 2;
      return 1;
    }
    if (k === 'hare') {
      const n = N.filter(q => q.type === 'hare' && !q.carried).find(far);
      if (!n) return 0;
      const s = this.spotNear(e, 15, 21);
      if (!s) return 0;
      mv(n, s);
      n.home.set(s.x, 0, s.z);
      n.fl = 0;
      return 1;
    }
    if (k === 'smecka') {
      const l = N.filter(q => q.type === 'dog' && !q.o.mops && !q.pet && !q.master && far(q)).slice(0, 3);
      if (l.length < 2) return 0;
      const s = this.spotNear(e, 22, 28);
      if (!s) return 0;
      l.forEach((n, i) => {
        mv(n, { x: s.x + i, z: s.z });
        n.home.set(s.x, 0, s.z);
        n.pack = e.team.dog;
        n.packT = 26;
        this.barkAt(n);
      });
      return 1;
    }
    return 0;
  },
};
