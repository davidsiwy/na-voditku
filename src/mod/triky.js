// Every boss is a different joke and has to be beaten differently. And the long dachshund stays with you: he can be ridden.
import { V3, Quad, damp, dampA, wrap } from '../actors.js';
import { fx, every } from '../audio.js';
import { bum } from '../hony/zvuk.js';
import { HAVET } from './hony.js';
import { BASE } from '../game.js';
const hyp = Math.hypot,
  r2 = v => Math.round(v * 100) / 100,
  rnd = (a, b) => a + Math.random() * (b - a);
const tr = n => HAVET[n.o.k].trik || n.o.k;
let S;
const pop = (g, s, n, c = '#ffd23e', y = 2.4) => g.pop(s, V3(n.pos.x, n.pos.y + y, n.pos.z), c);
const zive = g => g.ents.filter(e => e.a && !e.x.ko && !e.team.hid);
const nej = (l, n) => l.reduce((a, e) => (!a || hyp(e.pos.x - n.pos.x, e.pos.z - n.pos.z) < hyp(a.pos.x - n.pos.x, a.pos.z - n.pos.z) ? e : a), null);

// ---------- whom he wants ----------
function cil(g, n, e) {
  if (tr(n) === 'mopsak') {
    // love at first sight: the dog, and nobody but the dog
    const d = nej(zive(g).filter(q => q.kind === 'dog'), n);
    if (d && hyp(d.pos.x - n.pos.x, d.pos.z - n.pos.z) < 60) return d;
  }
  if (tr(n) === 'kozel') {
    // where the meat is
    const o = nej(zive(g).filter(q => q.kind === 'owner' && q.team.maso && q.team.maso.n), n);
    if (o && hyp(o.pos.x - n.pos.x, o.pos.z - n.pos.z) < 40) return o;
  }
  return e;
}
// ---------- how much a hit hurts him. Computed by whoever shoots ----------
function kolik(g, n, by) {
  if (!by || !by.pos) return 1;
  if (tr(n) === 'vlak' && !n.x.toc) {
    // a train is armoured in front, the soft end is at the back
    const w = Math.cos(Math.atan2(by.pos.x - n.pos.x, by.pos.z - n.pos.z) - n.yaw);
    if (w > -0.25) {
      if (every('pancir', 0.5)) (fx('cink', { x: n.pos.x, z: n.pos.z }), pop(g, 'ZEZADU!', n, '#fff'));
      return 0.12;
    }
    return 2.4;
  }
  if (tr(n) === 'mopsak') {
    const d = nej(zive(g).filter(q => q.kind === 'dog'), n);
    return d && hyp(d.pos.x - n.pos.x, d.pos.z - n.pos.z) < 5 ? 2.2 : 1; // he sees nothing but him
  }
  return 1;
}
// ---------- host: the trick itself. true = he is busy with it ----------
function krok(n, dt, g, H, e, d) {
  const k = tr(n),
    hp = n.hp / n.hpM;
  if (k === 'mopsak') {
    if (every('love' + n.i, 0.35)) g.parts.add(n.pos.x + rnd(-0.6, 0.6), n.pos.y + 2.4, n.pos.z + rnd(-0.6, 0.6), 0, 1.2, 0, { c: [1, 0.25, 0.5], s: 0.22, d: 1.1 });
    return false;
  }
  if (k === 'kozel') {
    const t = e.team;
    if (e.kind === 'owner' && t.maso && t.maso.n && d < 2.6 && g.time > (n.zrT || 0)) {
      n.zrT = g.time + 1.2;
      const m = { k: 'triky:zer', i: n.i, t: t.id, n: t.maso.n };
      g.send(m);
      zer(g, m);
      n.run = 0;
      n.out = 0.9;
      n.nz = (n.nz || 0) + m.n;
      n.x.naf = Math.min(12, n.nz);
      if (n.nz >= 12) {
        // one bite too many
        n.x.naf = 14;
        n.out = 1.4;
        setTimeout(() => g.npcs.includes(n) && !n.mrt && g.hony.ublizit(g, { i: n.i, d: 99999, vx: 0, vy: 9, vz: 0, t: t.id, a: 0 }), 1200);
      }
      return true;
    }
    return false;
  }
  if (k === 'usak') {
    // under the ground: only the dirt says where
    if (n.x.pod) {
      n.pt -= dt;
      const a = Math.atan2(e.pos.x - n.pos.x, e.pos.z - n.pos.z);
      n.yaw = a;
      const v = d > 0.4 ? 5.6 : 0;
      n.pos.x += Math.sin(a) * v * dt;
      n.pos.z += Math.cos(a) * v * dt;
      n.v = 0;
      if (n.pt < 0) {
        delete n.x.pod;
        n.x.toc = 1;
        n.out = 2.2;
        n.pk = g.time + rnd(4, 7);
        const m = { k: 'hony:dop', x: r2(n.pos.x), z: r2(n.pos.z) };
        g.send(m);
        g.hony.dopad(g, m);
        for (const q of g.ents) if (q.a && hyp(q.pos.x - n.pos.x, q.pos.z - n.pos.z) < 2.3) g.hony.hurt(g, q, { vx: Math.sin(a) * 6, vz: Math.cos(a) * 6, w: 'beran', n });
      }
      return true;
    }
    n.pk ??= g.time + 3;
    if (g.time > n.pk && !n.sk && d < 26) {
      n.x.pod = 1;
      n.pt = 2.6;
      return true;
    }
    return false;
  }
  if (k === 'vlcice') {
    n.dv ??= 0.8;
    if (hp < n.dv && !n.sk) {
      // she and her doubles. Only she has the barrel
      n.dv -= 0.3;
      const P = [];
      for (let i = 0; i < 5; i++) {
        const a = i * 1.257 + Math.random() * 0.5;
        P.push([e.pos.x + Math.sin(a) * 8, e.pos.z + Math.cos(a) * 8]);
      }
      const j = Math.floor(Math.random() * 5);
      P.forEach(([x, z], i) => {
        if (g.W.dist(x, z) < 1) return;
        g.hony.dym(g, x, z);
        if (i === j) n.pos.set(x, g.W.height(x, z), z);
        else g.hony.dej(g, HAVET[n.o.k].dvoj || 'dvojnice', x, z);
      });
      g.send({ k: 'triky:vyt', x: r2(e.pos.x), z: r2(e.pos.z) });
      bum('chro', e.pos, 1);
      n.out = 0.8;
      return true;
    }
    return false;
  }
  if (k === 'podani') {
    // a serve: a ball to the place where you stand. Whoever moves is safe
    if (d > 4 && d < 26 && g.time > (n.stT || 0) && !n.run && !n.sk) {
      n.stT = g.time + 1.7;
      const m = { k: 'triky:st', i: n.i, x: r2(e.pos.x), z: r2(e.pos.z) };
      g.send(m);
      strela(g, m);
      setTimeout(() => {
        if (!n.mrt && e.a && hyp(e.pos.x - m.x, e.pos.z - m.z) < 1.1) g.hony.hurt(g, e, { vx: 0, vz: 0, w: 'kous', n });
      }, 550);
    }
    return false;
  }
  if (k === 'para') {
    // gone in his own steam, a moment later he stands behind you
    if (n.x.par) {
      n.v = 0;
      if ((n.pt -= dt) > 0) return true;
      delete n.x.par;
      const a = e.yaw + Math.PI,
        x = e.pos.x + Math.sin(a) * 5,
        z = e.pos.z + Math.cos(a) * 5;
      if (g.W.dist(x, z) > 1) n.pos.set(x, g.W.height(x, z), z);
      n.wt = 0.9;
      n.pk = g.time + rnd(5, 8);
      return true;
    }
    n.pk ??= g.time + 4;
    if (g.time > n.pk && !n.sk && d < 26) {
      n.x.par = 1;
      n.pt = 2;
      return true;
    }
    return false;
  }
  if (k === 'kral') {
    const t = e.team,
      o = t.owner;
    if (!n.x.zb && !n.vz && hp < 0.85 && d < 20) {
      // your best gun is in his paws now
      const z = t.guns.$a;
      n.vz = 1;
      if (z && z !== 'parkomat' && g.zb.WG[z]) {
        n.x.zb = z;
        n.zt = t.id;
        const m = { k: 'triky:kr', t: t.id, z, i: n.i };
        g.send(m);
        krade(g, m);
      }
    }
    if (n.x.zb && hp < 0.35) vrat(g, n);
    if (n.x.zb && d < 24 && g.time > (n.stT || 0)) {
      n.stT = g.time + 1.5;
      const m = { k: 'triky:st', i: n.i, x: r2(o.pos.x), z: r2(o.pos.z) };
      g.send(m);
      strela(g, m);
      // stand still and it hits you
      setTimeout(() => {
        if (n.mrt || !o.a) return;
        if (hyp(o.pos.x - m.x, o.pos.z - m.z) < 1.1) g.hony.hurt(g, o, { vx: 0, vz: 0, w: 'beran', n });
      }, 550);
      n.v = 0;
    }
    return false;
  }
  return false;
}
function zer(g, m) {
  const t = g.teams.find(q => q.id === m.t),
    n = g.npcBy(m.i);
  if (t) t.maso = { n: 0, kc: 0 };
  if (!n) return;
  pop(g, 'MŇAM!', n);
  fx('hryz', { x: n.pos.x, z: n.pos.z });
}
function krade(g, m) {
  const t = g.teams.find(q => q.id === m.t),
    n = g.npcBy(m.i);
  if (n) (pop(g, 'MOJE!', n, '#ff5a3c'), fx('start', { x: n.pos.x, z: n.pos.z }));
  if (!t || t !== g.team0) return;
  S.ukr = m.z;
  if (t.guns.$b === m.z) t.guns.$b = null;
  t.guns.$a = t.guns.$b && t.guns.$b !== m.z ? t.guns.$b : 'parkomat';
  t.gun = null;
  g.shake(0.4, t.owner);
}
function vrat(g, n) {
  const m = { k: 'triky:vr', t: n.zt, z: n.x.zb };
  delete n.x.zb;
  g.send(m);
  vraci(g, m);
}
function vraci(g, m) {
  const t = g.team0;
  if (t.id !== m.t || !S.ukr) return;
  t.guns.$b = t.guns.$a;
  t.guns.$a = m.z;
  t.gun = null;
  S.ukr = null;
  g.setGun(m.z);
  fx('start', { vol: 0.5 });
}
function strela(g, m) {
  const n = g.npcBy(m.i);
  if (!n || !n.a) return;
  bum(n.x.zb || 'knedlomet', n.pos, 0.8);
  const x = n.pos.x,
    z = n.pos.z,
    y = g.W.height(x, z) + 1.2;
  S.st.push({ x, y, z, X: m.x, Y: g.W.height(m.x, m.z) + 0.6, Z: m.z, t: 0 });
}

// ---------- riding the train ----------
const jede = t => t.owner.x.jed;
const mam = g => g.md('hony').bos && g.md('hony').bos.vlak;
function nasedni(g, t) {
  t.owner.x.jed = 1;
  t.owner.down = 0;
  pop(g, 'TÚ TÚÚÚ!', t.owner);
  bum('chro', t.owner.pos, 0.6);
}
function sesedni(g, t) {
  delete t.owner.x.jed;
  const o = t.owner;
  t.vlk = { x: o.pos.x, z: o.pos.z, yaw: o.yaw };
  g.send({ k: 'triky:st0', t: t.id, x: r2(o.pos.x), z: r2(o.pos.z), y: r2(o.yaw) });
  o.pos.x += Math.cos(o.yaw) * 1.1;
  o.pos.z -= Math.sin(o.yaw) * 1.1;
  t.leash.init = false;
}
export default {
  id: 'triky',
  order: 67,
  init(g) {
    S = { ukr: null, st: [], noc: 0 };
    g.triky = { cil: (n, e) => cil(g, n, e), kolik: (n, by) => kolik(g, n, by), krok: (n, dt, H, e, d) => krok(n, dt, g, H, e, d), jede, S };
    const mo = g.moveOwner,
      md = g.moveDog;
    g.moveOwner = function (e, dt) {
      if (!e.x.jed) return mo.call(this, e, dt);
      const I = e.in,
        m = I.m > 0.1 ? I.m : 0;
      e.vx = damp(e.vx, I.x * m * 11.5, m ? 2.6 : 1.8, dt);
      e.vz = damp(e.vz, I.z * m * 11.5, m ? 2.6 : 1.8, dt);
      const x0 = e.pos.x,
        z0 = e.pos.z;
      e.pos.x += e.vx * dt;
      e.pos.z += e.vz * dt;
      g.W.collide(e.pos, 0.55);
      if (g.W.dist(e.pos.x, e.pos.z) < 0.6) ((e.pos.x = x0), (e.pos.z = z0), (e.vx *= -0.3), (e.vz *= -0.3));
      e.pos.y = g.W.height(e.pos.x, e.pos.z);
      e.sp = e.v = hyp(e.vx, e.vz);
      e.air = 0;
      e.run = 0;
      if (e.sp > 0.6) e.yaw = dampA(e.yaw, Math.atan2(e.vx, e.vz), 5, dt);
      // whoever stands in the way
      if (e.sp > 5)
        for (const n of g.npcs) {
          if (!n.a || n.mrt || n.type === 'vendor' || (n.quad && n.type !== 'havet') || g.time < (n.vlT || 0) || hyp(n.pos.x - e.pos.x - Math.sin(e.yaw) * 1.8, n.pos.z - e.pos.z - Math.cos(e.yaw) * 1.8) > 1.5) continue;
          n.vlT = g.time + 0.8;
          const a = Math.atan2(e.vx, e.vz) + rnd(-0.5, 0.5);
          g.zb.whack(n, { id: 'vlak', dmg: 60, vx: Math.sin(a) * 11, vy: 7, vz: Math.cos(a) * 11, by: e });
          fx('boing', { x: n.pos.x, z: n.pos.z });
        }
    };
    g.moveDog = function (e, dt) {
      const o = e.team.owner;
      if (!o.x.jed || e.x.ko) return md.call(this, e, dt);
      e.pos.x = o.pos.x + Math.sin(o.yaw) * 1.15;
      e.pos.z = o.pos.z + Math.cos(o.yaw) * 1.15;
      e.pos.y = g.W.height(e.pos.x, e.pos.z);
      e.yaw = o.yaw;
      e.vx = e.vz = e.v = e.air = e.vy = 0;
      e.run = 0;
    };
  },
  leave(g) {
    for (const t of g.teams) t.vlk = null;
    S.st.length = 0;
    delete g.team0.owner.x.jed;
    if (S.noc) ((S.noc = 0), (S.tod = null));
  },
  step(g, dt) {
    if (!g.ui.game) return;
    // the sun goes out while the she-wolf fights
    const v = g.npcs.find(n => n.type === 'havet' && tr(n) === 'vlcice' && !n.mrt && (n.x.hp ?? 1) < 1 && hyp(n.pos.x - g.me.pos.x, n.pos.z - g.me.pos.z) < 55);
    if (!!v !== !!S.noc) {
      S.noc = v ? 1 : 0;
      if (v) S.tod = g.gfx.tod;
      g.gfx.time(v ? 'noc' : S.tod || 'zlata');
      if (v) bum('chro', v.pos, 1);
    }
    for (const n of g.npcs) {
      if (n.type !== 'havet' || !n.a || n.mrt) continue;
      if (tr(n) === 'para') {
        n.a.mesh.visible = !n.x.par;
        if (every('para' + n.i, n.x.par ? 0.03 : 0.12)) g.parts.add(n.pos.x + rnd(-0.9, 0.9), n.pos.y + rnd(0.2, 1.6), n.pos.z + rnd(-0.9, 0.9), rnd(-0.6, 0.6), 1.1, rnd(-0.6, 0.6), { c: [0.95, 0.96, 0.98], s: 0.5, grow: 0.8, g: -0.3, drag: 0.4, d: 1.3 });
      }
      if (tr(n) === 'usak') {
        n.a.mesh.visible = !n.x.pod;
        n.x.pryc = n.x.pod ? 1 : undefined;
        if (n.x.pod && every('hrabe', 0.05)) g.parts.burst(V3(n.pos.x, g.W.height(n.pos.x, n.pos.z) + 0.1, n.pos.z), 4, [0.36, 0.22, 0.12], { v: 1.8, up: 3.4, s: 0.13 });
      }
      if (tr(n) === 'kozel') {
        // the more he ate, the rounder he is
        n.naf = damp(n.naf || 0, n.x.naf || 0, 3, dt);
        const s = 1 + n.naf * 0.055;
        n.a.mesh.scale.set(s, 1 + n.naf * 0.03, s);
        if (n.x.naf > 12) n.a.mesh.material.uniforms.uFlash?.value.set(1, 0.2, 0.1, 0.5 + Math.sin(g.time * 30) * 0.4);
      }
    }
    // shots of the rat king
    for (let i = S.st.length - 1; i >= 0; i--) {
      const q = S.st[i],
        k = (q.t += dt) / 0.55;
      g.parts.add(q.x + (q.X - q.x) * k, q.y + (q.Y - q.y) * k, q.z + (q.Z - q.z) * k, 0, 0, 0, { c: [1, 0.5, 0.15], s: 0.22, d: 0.18, glow: 2 });
      if (k < 1) continue;
      S.st.splice(i, 1);
      g.parts.burst(V3(q.X, q.Y, q.Z), 14, [1, 0.6, 0.2], { v: 3, up: 3, s: 0.08 });
    }
    // the train under them, or parked where they got off
    const V = mam(g);
    for (const t of g.teams) {
      const o = t.owner;
      if (!V || t.hid || g.room || g.ride) {
        if (t.vq) (t.vq.mesh.removeFromParent(), (t.vq = null));
        if (o.x.jed && o.mine) delete o.x.jed;
        continue;
      }
      if (!t.vq) {
        t.vq = new Quad(g.defs.havet_vlak);
        t.vq.mesh.frustumCulled = false;
        g.scene.add(t.vq.mesh);
      }
      t.vlk ||= { x: BASE.x + Math.sin(BASE.yaw) * 9 - Math.cos(BASE.yaw) * 5, z: BASE.z + Math.cos(BASE.yaw) * 9 + Math.sin(BASE.yaw) * 5, yaw: 1.2 };
      if (o.x.jed) Object.assign(t.vlk, { x: o.pos.x, z: o.pos.z, yaw: o.yaw });
      const q = t.vq,
        p = t.vlk;
      if (hyp(p.x - g.cam.p.x, p.z - g.cam.p.z) > 90) {
        q.mesh.visible = false;
        continue;
      }
      q.mesh.visible = true;
      q.pos.set(p.x, g.W.height(p.x, p.z), p.z);
      q.yaw = p.yaw;
      q.v = o.x.jed ? o.sp || o.v || 0 : 0;
      q.update(dt);
      if (o.x.jed && o.mine && (o.x.ko || o.down > 0)) sesedni(g, t);
    }
  },
  act(g, e) {
    if (e.kind !== 'owner' || !mam(g) || e.x.ko || e.down > 0) return null;
    const t = e.team,
      p = t.vlk;
    if (e.x.jed) return { i: '🐕', n: 'SLÍZT', pri: 3, f: () => sesedni(g, t) };
    if (p && hyp(p.x - e.pos.x, p.z - e.pos.z) < 3) return { i: '🚂', n: 'NASEDNI', pri: 9, f: () => nasedni(g, t) };
    return null;
  },
  on: {
    // the glass calls the train too
    cink({ t }, g) {
      if (!mam(g) || t.owner.x.jed || !t.owner.mine || t.beer < 0.05) return;
      const s = g.spotNear(t.owner, 3, 6);
      if (!s) return;
      t.vlk = { x: s.x, z: s.z, yaw: Math.random() * 6 };
      g.hony.dym(g, s.x, s.z);
      g.send({ k: 'triky:st0', t: t.id, x: r2(s.x), z: r2(s.z), y: 0 });
    },
  },
  msg: {
    zer: (g, m) => zer(g, m),
    kr: (g, m) => krade(g, m),
    vr: (g, m) => vraci(g, m),
    st: (g, m) => strela(g, m),
    vyt: (g, m) => bum('chro', m, 1),
    st0(g, m) {
      const t = g.teams.find(q => q.id === m.t);
      if (t) t.vlk = { x: m.x, z: m.z, yaw: m.y };
    },
  },
};
export const pustVse = (g, n) => n.x.zb && vrat(g, n);
