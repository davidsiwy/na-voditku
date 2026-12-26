// DO NOT SHIT HERE. Every beaten boss leaves a sign at his lair, and the dog knows best what to do with a sign. The boss comes back
// bigger and pays more: big, bigger with a hat, golden. Nobody has to, nothing is lost when it goes wrong.
// The bear has a grill: while it burns he eats from it and heals. Whatever wet hits it puts it out.
import * as T from 'three';
import { V3, damp } from '../actors.js';
import { toGeo, lin } from '../lp.js';
import { fx, every } from '../audio.js';
import { flat } from '../zbrane/modely.js';
import { bum } from '../hony/zvuk.js';
import { SMRT } from '../hony/arzenal.js';
import { TED } from '../ostrovy.js';
import { begin } from '../munice/brich.js';
import { HAVET } from './hony.js';
import { platno } from './zakladna.js';
const hyp = Math.hypot,
  r2 = v => Math.round(v * 100) / 100,
  rnd = (a, b) => a + Math.random() * (b - a),
  W1 = [[0, 1]],
  FONT = 'Fredoka, Baloo, "Arial Black", sans-serif';
// how big he is: flaska/ucinky.js
const PLAT = [1, 1.5, 2.25, 3.5],
  PAUZA = 180;
let S;
const boss = n => n.type === 'havet' && !!HAVET[n.o.k].boss;
const kolik = (g, b) => (g.md('nesrat').n || {})[b] || 0;
const vsem = (g, m, f) => (g.send(m), f(g, m));

// ---------- the signs ----------
const napis = (g, c, n) => {
  const zl = n >= 3;
  c.fillStyle = zl ? '#ffd23e' : '#fbf0d2';
  c.fillRect(0, 0, 512, 256);
  c.fillStyle = '#24150d';
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.font = '900 118px ' + FONT;
  c.fillText('NESRAT!', 256, 92, 470);
};
function cedule(g, d) {
  const b = d.Z.b,
    n = kolik(g, b),
    m = new T.Group(),
    k = new T.Mesh(
      (S.post ||= toGeo(q => {
        q.box([0, 0.75, 0], [0.09, 1.5, 0.09], lin(0x6e4824));
        q.box([0, 1.5, 0.03], [1.7, 0.86, 0.05], lin(0x9a6a3a));
      }, 6)),
      flat(),
    ),
    p = platno(512, 256, c => {
      napis(g, c, n);
      c.font = '900 50px ' + FONT;
      c.fillText(HAVET[b].n + ' ' + '💩'.repeat(Math.min(3, n)), 256, 200, 470);
    }),
    t = new T.Mesh((S.deska ||= new T.PlaneGeometry(1.56, 0.74)), p.m);
  t.position.set(0, 1.5, 0.065);
  m.add(k, t);
  m.traverse(q => (q.frustumCulled = false));
  // turned to whoever comes from the stall
  const y = Math.atan2(g.zaklB.x - d.x, g.zaklB.z - d.z),
    x = d.x - Math.sin(y) * 2.6,
    z = d.z - Math.cos(y) * 2.6;
  m.position.set(x, g.W.height(x, z), z);
  m.rotation.set(0, y, 0, 'YXZ');
  (g.isle || g.scene).add(m);
  return { b, n, m, x, z, d, p, lez: 0 };
}
const zijeB = (g, b) => g.npcs.some(n => n.type === 'havet' && !n.mrt && n.o.k === b && (n.x.od || !n.klid));
const stoji = (g, q) => g.time > (S.kdy[q.b] || 0) && !zijeB(g, q.b);
// the sign this somebody stands at
const uCedule = (g, p, R) => {
  for (const q of S.c.values()) if (!q.lez && hyp(p.x - q.d.x, p.z - q.d.z) < R + 1.2 && hyp(p.x - q.x, p.z - q.z) < R) return q;
  // Bohouš has his from the beginning
  const b = !S.c.has('sef') && g.hony.S.bah;
  if (b && hyp(p.x - b.x, p.z - b.z) < R && g.npcs.every(n => !boss(n) || n.klid || n.mrt)) return { b: 'sef', x: b.x, z: b.z, d: b };
  return null;
};
const hned = (g, n, d) => {
  n.klid = null;
  n.dom = { x: d.x, z: d.z };
  n.out = 1.7;
  vsem(g, { k: 'cink:rev', i: n.i }, (g, m) => g.cinkani.rev(m));
};
// he has done it
function vzbud(g, m) {
  if (!g.simHost()) return;
  const d = S.c.get(m.b)?.d || g.hony.S.bah;
  if (!d || g.time < (S.kdy[m.b] || 0) || zijeB(g, m.b)) return;
  let n = g.npcs.find(n => n.type === 'havet' && !n.mrt && n.o.k === m.b);
  if (!(g.md('hony').bos || {})[m.b]) {
    // not beaten yet: he is standing right there and has seen it
    if (n) hned(g, n, d);
    return;
  }
  if (!n) {
    g.hony.dym(g, d.x, d.z);
    n = g.hony.dej(g, m.b, d.x, d.z, 0);
  }
  if (!n) return;
  const k = Math.min(3, kolik(g, m.b) + 1);
  n.x.od = k;
  n.hp = n.hpM = n.hpM * (1 + 0.15 * k) * (1 + 0.6 * Math.max(0, g.teams.length - 1));
  n.x.hp = 1;
  n.x.cn = PLAT[k];
  if (k > 1) {
    // always the same thing on the same head
    n.x.st = 1 + ((HAVET[m.b].n.length + k) % 5);
  }
  hned(g, n, d);
}
const porazen = (g, m) => {
  const N = (g.md('nesrat').n ||= {});
  N[m.b] = Math.max(N[m.b] || 0, m.s);
  S.kdy[m.b] = g.time + PAUZA;
  g.save();
};

// ---------- the bear's grill ----------
const grilG = () =>
  toGeo(q => {
    const c = lin(0x26262b),
      k = lin(0x8d939b);
    for (const x of [-0.8, 0.8]) for (const z of [-0.35, 0.35]) q.box([x, 0.45, z], [0.1, 0.9, 0.1], k);
    q.tube([[-1.1, 0.95, 0], [1.1, 0.95, 0]], 0.52, lin(0xb5352a), W1, { n: 10 });
    q.box([0, 1.32, 0], [2.3, 0.4, 1.12], c);
    q.box([0, 1.53, 0], [2.1, 0.05, 0.95], lin(0xff7a1f));
    for (let i = -4; i < 5; i++) q.box([i * 0.25, 1.6, 0], [0.04, 0.04, 1.1], k);
    for (let i = 0; i < 4; i++) q.tube([[-0.75 + i * 0.5, 1.68, -0.3], [-0.75 + i * 0.5, 1.7, 0], [-0.75 + i * 0.5, 1.68, 0.3]], 0.1, lin(0xb0452a), W1, { n: 6 });
    q.tube([[1.2, 1.2, 0.3], [1.55, 1.25, 0.45]], 0.05, lin(0x8a5a32), W1, { n: 5 });
  }, 81);
function gril(g) {
  S.gr = null;
  const d = TED.id === 'vyhlidka' && g.biomy.B.D.find(d => d.Z.b === 'medved');
  if (!d) return;
  for (let r = 6; r < 16; r += 1.5)
    for (let i = 0; i < 12; i++) {
      const x = d.x + Math.sin(i * 0.52) * r,
        z = d.z + Math.cos(i * 0.52) * r;
      if (!(g.W.dist(x, z) > 3) || g.W.near(x, z, 2.2, []).length) continue;
      const m = new T.Mesh(grilG(), flat());
      m.frustumCulled = false;
      m.position.set(x, g.W.height(x, z), z);
      m.rotation.y = Math.atan2(d.x - x, d.z - z);
      (g.isle || g.scene).add(m);
      g.W.addCircle(x, z, 0.9, 1.6);
      S.gr = { x, z, y: m.position.y + 1.6, yaw: m.rotation.y, m, hori: 1, o: 0 };
      return;
    }
}
const ohen = (g, h) => S.gr && S.gr.hori !== h && vsem(g, { k: 'nesrat:gr', h }, grZ);
function grZ(g, m) {
  const q = S.gr;
  if (!q || q.hori === m.h) return;
  q.hori = m.h;
  q.T = g.time;
  const P = V3(q.x, q.y, q.z);
  if (m.h) {
    bum('ohen', P, 1);
    g.parts.burst(P, 40, [1, 0.5, 0.1], { v: 3, up: 6, s: 0.2, glow: 2 });
  } else {
    fx('svist', { x: q.x, z: q.z, vol: 1 });
    bum('ohen', P, 0.8);
    for (let i = 0; i < 40; i++) g.parts.add(q.x + rnd(-1, 1), q.y, q.z + rnd(-0.5, 0.5), rnd(-1, 1), rnd(2, 5), rnd(-1, 1), { c: [0.93, 0.94, 0.96], s: 0.4, grow: 0.9, g: -0.4, drag: 1, d: 1.8 });
  }
}
const uGrilu = (p, R) => S.gr && hyp(p.x - S.gr.x, p.z - S.gr.z) < R;
// host: every 12 seconds he is hungry. true = nothing else interests him
function hlad(g, n, dt, H) {
  const q = S.gr;
  if (!q || n.sk) return false;
  n.grT ??= g.time + 12;
  if (g.time < n.grT) return false;
  const dal = () => (delete n.x.ji, (n.x.hp = r2(n.hp / n.hpM)), (n.grT = g.time + 12), (n.jiT = 0), false);
  if (!q.hori || n.hp > n.hpM * 0.95) return dal();
  const x = q.x + Math.sin(q.yaw) * 2.3,
    z = q.z + Math.cos(q.yaw) * 2.3;
  if (!n.x.ji) {
    n.run = 0;
    if (hyp(x - n.pos.x, z - n.pos.z) > 1) {
      n.go(x, z, H.v * 1.25, dt, 0.4);
      n.pos.x += Math.sin(n.yaw) * n.v * dt;
      n.pos.z += Math.cos(n.yaw) * n.v * dt;
      g.W.collide(n.pos, 0.5);
      // something is in the way: he will come later
      if ((n.jiT = (n.jiT || 0) + dt) > 9) return dal();
      return true;
    }
    n.x.ji = 1;
    n.jiT = 2.4;
  }
  n.v = 0;
  n.face(q.x, q.z, dt, 9);
  n.hp = Math.min(n.hpM, n.hp + (n.hpM * 0.3 * dt) / 2.4);
  if (every('jiHp', 0.2)) n.x.hp = r2(n.hp / n.hpM);
  if ((n.jiT -= dt) < 0) dal();
  return true;
}

export default {
  id: 'nesrat',
  order: 7,
  init(g) {
    S = { c: new Map(), kdy: {}, gr: null, uk: null };
    // for whatever will be able to hit it with something wet or burning
    g.gril = { hasit: () => ohen(g, 0), zapal: () => ohen(g, 1), kde: () => S.gr, u: (x, z, R = 2.5) => !!uGrilu({ x, z }, R) };
    g.nesrat = { S, vzbud: b => vzbud(g, { b }) };
    SMRT.push((g, n) => n.x.od && vsem(g, { k: 'nesrat:v', b: n.o.k, s: n.x.od }, porazen));
  },
  leave() {
    S.c.clear();
    S.gr = S.uk = null;
    S.pol = 0;
  },
  sync(g, send) {
    if (S.gr && !S.gr.hori) send({ k: 'nesrat:gr', h: 0 });
  },
  step(g, dt) {
    if (!S.hot) {
      S.hot = 1;
      const kr = g.triky.krok,
        wp = g.wantPoo;
      g.triky.krok = (n, dt, H, e, d) => (n.o.k === 'medved' && hlad(g, n, dt, H)) || kr(n, dt, H, e, d);
      g.wantPoo = function () {
        return !!S.u || wp.call(this);
      };
    }
    if (!g.ui.game || g.ride || !g.isle || !g.biomy.B.D) return;
    if (!S.pol) ((S.pol = 1), gril(g));
    // ---- signs: one for everybody who has been beaten
    const M = g.md('hony').bos || {};
    if (every('cedule', 1))
      for (const d of g.biomy.B.D) {
        const b = d.Z.b,
          q = S.c.get(b);
        if (!M[b] || zijeB(g, b) || (q && q.n === kolik(g, b))) continue;
        if (q) (q.m.removeFromParent(), q.p.t.dispose());
        const o = b === 'sef' && g.hony.S.bah;
        if (o && o.post) o.post.visible = false;
        S.c.set(b, cedule(g, o ? { x: o.x, z: o.z, Z: d.Z } : d));
      }
    for (const q of S.c.values()) {
      // he kicked it down when he came. It stands again when he can be called again
      q.lez = !stoji(g, q);
      q.k = damp(q.k ?? (q.lez ? 1 : 0), q.lez ? 1 : 0, 7, dt);
      q.m.rotation.x = -1.45 * q.k;
      q.m.visible = hyp(q.x - g.cam.p.x, q.z - g.cam.p.z) < 80;
    }
    // ---- a dog who stands at one always can
    const d = g.team0.dog;
    S.u = null;
    if (d.mine && d.a && !d.x.ko && !d.str) {
      S.u = uCedule(g, d.pos, 4);
      if (S.u && d.poo < 0.6) ((d.gut = []), (d.poo = 0.6));
      if (uGrilu(d.pos, 3.4) && S.gr.hori && !d.peeing) d.pee = Math.max(d.pee, 0.95);
    }
    // ---- the grill
    const q = S.gr;
    if (q) {
      const D = hyp(q.x - g.cam.p.x, q.z - g.cam.p.z);
      if (D < 90 && every('gril', q.hori ? 0.05 : 0.25)) {
        if (q.hori) {
          g.parts.add(q.x + rnd(-0.9, 0.9), q.y, q.z + rnd(-0.35, 0.35), 0, rnd(1.5, 3), 0, { c: [1, rnd(0.35, 0.75), 0.08], s: 0.26, grow: -0.2, g: -1, d: 0.55, glow: 2.2 });
          if (every('grilK', 0.3)) g.parts.add(q.x, q.y + 1, q.z, 0.3, 2.4, 0.1, { c: [0.32, 0.3, 0.3], s: 0.45, grow: 0.8, g: -0.4, drag: 0.3, d: 2.6 });
        } else g.parts.add(q.x + rnd(-0.8, 0.8), q.y, q.z, 0.1, 1, 0, { c: [0.8, 0.82, 0.85], s: 0.2, grow: 0.5, g: -0.3, d: 1.4 });
      }
      // a shot with a bottle in it (mod/flaska.js)
      for (const s of g.zb.shots) {
        const k = s.mine && s.d && s.d.fl;
        if (k !== 'pivo' && k !== 'rum') continue;
        for (let u = 0; u < 1.6; u += 0.25) {
          if (hyp(s.x + s.vx * dt * u - q.x, s.z + s.vz * dt * u - q.z) > 1.5 || Math.abs(s.y + s.vy * dt * u - q.y + 0.5) > 1.6) continue;
          ohen(g, k === 'rum' ? 1 : 0);
          if (s.by) delete s.by.x.nl;
          break;
        }
      }
      for (const e of g.ents) {
        if (!e.mine) continue;
        // his burp blows it out, his breath lights it again
        if (e.x.pi === 'pivo' && uGrilu(e.pos, 7)) ohen(g, 0);
        else if (e.x.pi === 'rum' && uGrilu(e.pos, 6)) ohen(g, 1);
      }
    }
    for (const n of g.npcs) {
      if (!n.a || !boss(n)) continue;
      if (n.x.ji && q && every('ji', 0.14)) {
        // pieces fly from the fire into his mouth, green goes up from him
        const m = n.a.mouth(V3());
        g.parts.add(q.x, q.y + 0.2, q.z, (m.x - q.x) * 2, 2.6, (m.z - q.z) * 2, { c: [0.75, 0.2, 0.12], s: 0.22, g: 5, d: 0.5 });
        for (let i = 0; i < 3; i++) g.parts.add(n.pos.x + rnd(-1, 1), n.pos.y + rnd(0.5, 2), n.pos.z + rnd(-1, 1), 0, 2, 0, { c: [0.3, 1, 0.35], s: 0.2, d: 0.8, glow: 2 });
        if (every('jiz', 0.35)) fx('hryz', { x: n.pos.x, z: n.pos.z });
      }
      const k = n.x.od;
      if (!k) continue;
      if (k < 3 || n.mrt) continue;
      n.a.mesh.material.uniforms.uFlash?.value.set(1, 0.5, 0.02, 0.62);
      if (every('zlb', 0.06)) g.parts.add(n.pos.x + rnd(-1.4, 1.4), n.pos.y + rnd(0.2, 3), n.pos.z + rnd(-1.4, 1.4), 0, 0.7, 0, { c: [1, 0.85, 0.3], s: 0.09, d: 0.7, glow: 2.2 });
    }
    // ---- a robot dog has been told
    const u = S.uk;
    if (u && ((u.t -= dt) < 0 || d.ctl !== 'bot' || d.x.ko)) S.uk = null;
    else if (u) d.zur = null;
  },
  host(g) {
    if (!S.gr) return;
    let boj = 0;
    for (const n of g.npcs) {
      if (n.type !== 'havet' || n.o.k !== 'medved' || n.mrt) continue;
      if (!n.klid) boj = 1;
      // a dizzy one does not eat
      if (n.x.toc && n.jiT > 0) {
        delete n.x.ji;
        n.jiT = 0;
        n.grT = g.time + 12;
      }
    }
    // nobody fights here any more: it burns again
    if (!S.gr.hori && !boj && g.time > S.gr.T + 15) ohen(g, 1);
  },
  bot(g, e, dt) {
    const u = S.uk;
    if (!u || e !== g.team0.dog) return false;
    e.call = 0;
    if (e.str || e.peeing) {
      e.in.m = 0;
      if (e.str) u.hot = 1;
      if (e.peeing && e.peeT > 1.5) g.peeEnd(e);
      return true;
    }
    if (u.hot || (u.pee && !S.gr?.hori)) return ((S.uk = null), false);
    if (!g.steer(e, u.x, u.z, 1, dt, hyp(u.x - e.pos.x, u.z - e.pos.z) > 4, u.R)) return true;
    e.in.m = 0;
    if (e.v > 0.4 || e.run) return true;
    if (u.pee) {
      e.pee = Math.max(e.pee, 0.6);
      g.peeStart(e);
    } else {
      e.gut = [];
      e.poo = 1;
      begin(g, e, 1);
    }
    if (e.str) u.hot = 1;
    return true;
  },
  msg: {
    z: (g, m) => vzbud(g, m),
    v: (g, m) => porazen(g, m),
    gr: (g, m) => grZ(g, m),
  },
  on: {
    poop: ({ e }, g) => potreba(g, e),
    pee: ({ e }, g) => potreba(g, e),
    // the clink is an order. Next to a sign or a burning grill there is only one thing a dog can be told
    cink({ t }, g) {
      const o = t.owner,
        d = t.dog;
      if (t !== g.team0 || !o.mine || d.ctl !== 'bot' || !d.mine || d.x.ko || t.beer < 0.05) return;
      const c = uCedule(g, o.pos, 4);
      if (c) S.uk = { x: (c.x + c.d.x) / 2, z: (c.z + c.d.z) / 2, R: 0.8, t: 14 };
      else if (uGrilu(o.pos, 4) && S.gr.hori) S.uk = { x: S.gr.x, z: S.gr.z, R: 2, t: 10, pee: 1 };
      if (S.uk && t.on) g.setLeash(t, false);
    },
  },
};
function potreba(g, e) {
  if (!e.mine || e.kind !== 'dog') return;
  if (uGrilu(e.pos, 3.6)) ohen(g, 0);
  const q = uCedule(g, e.pos, 4.6);
  if (!q) return;
  const m = { k: 'nesrat:z', b: q.b };
  g.simHost() ? vzbud(g, m) : g.send(m);
}
