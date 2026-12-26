// ISLAND 2, VISTA. The dog is a guest here: bathrobe, dark glasses, two legs. Everybody else stays perfectly calm.
// This file: people, the entrance, the bill ("na pokoj, prosím") and the joining of the parts in src/vista/.
import * as T from 'three';
import { V3, clamp, damp, wrap } from '../actors.js';
import { AI } from '../npc.js';
import { L as LINES } from '../data.js';
import { toGeo, lin } from '../lp.js';
import { flatMat } from '../gfx.js';
import { fx, sample, every } from '../audio.js';
import { devRooms } from '../vista/dev.js';
import { HALA, stavHalu, cestaUctu } from '../vista/hala.js';
import { obleceni } from '../vista/host.js';
import { bufet } from '../vista/bufet.js';
import { Vez, PLNA } from '../vista/vez.js';
import { Kusy, kus, tacek } from '../vista/jidlo.js';
const W1 = [[0, 1]];
const hyp = Math.hypot;
// ---------- all spoken lines. Every list is said once from the start to the end, then there is only silence and a look ----------
export const TEXT = {
  sofer: ['Váš vůz, pane.'],
  vitej: ['Psi k nám bohužel nesmějí.'],
  zupan: ['Pán si jistě přeje župan.'],
  znovu: ['Vítejte zpět, pane.'],
  vez: ['To se stává. Většinou v pátek.', 'Skla máme dost.', 'Začnu tedy znovu.'],
  odchod: ['Připsal jsem to na dvanáctku.', 'Dvanáctka zatím mlčí.'],
  vratit: ['Tohle Vám upadlo.', 'I tohle bylo Vaše.', 'Pán si sype cestičku?'],
  pridat: ['Zapomněl jste vajíčko.', 'Ještě teplý, pane.', 'Na cestu.', 'Kuchař by byl smutný.'],
  objednat: ['Humr. Výborná volba.', 'Ještě jednoho. Zajisté.', 'Poslední jsme chytili dnes.'],
  nesu: ['Váš humr, pane.', 'Druhý humr, pane.'],
  ocista: ['Pátý den piju celer.', 'Vy jste mě neviděl.', 'Doktor je na obědě?', 'Zabalte mi i ten ubrousek.', 'Celer chutná jako plot.'],
  plny: ['Teď musím chvíli hubnout.'],
  pad: ['Prosím, nic se neděje.', 'Jen jsem si odpočinul.', 'Podlaha je čerstvě mytá.'],
};
const P = o => ({ skin: 0xe6b08c, bot: { t: 'pants', c: 0x1e2026 }, shoes: 0x17171a, ...o });
const LIDE = {
  vi_alfred: P({ id: 'vi_alfred', sex: 'm', skin: 0xe4b195, iris: 0x5a6a7a, wide: 0.9, nose: 1.3, age: 1, hair: { t: 'side', c: 0xb9b9b6 }, beard: 'must', beardc: 0xa9a9a6, top: { t: 'blazer', c: 0x1b2430, shirt: 0xf6f4ee } }),
  vi_oskar: P({ id: 'vi_oskar', sex: 'm', skin: 0xe2a684, iris: 0x4a3a2a, wide: 0.86, nose: 1.1, hair: { t: 'swept', c: 0x2a1c14 }, top: { t: 'vest', c: 0x1c1d22, shirt: 0xf6f4ee } }),
  vi_kuchar: P({ id: 'vi_kuchar', sex: 'm', skin: 0xd98d70, belly: 1.1, wide: 1.08, nose: 1.3, beard: 'goat', hair: { t: 'buzz', c: 0x3a2a1c }, top: { t: 'shirt', c: 0xf6f4ee }, hat: { t: 'beanie', c: 0xf8f6f0, c2: 0xe9e6dc } }),
  vi_sofer: P({ id: 'vi_sofer', sex: 'm', skin: 0xd2946c, wide: 0.94, hair: { t: 'short', c: 0x2a1c14 }, top: { t: 'blazer', c: 0x1d3f3c, shirt: 0xf6f4ee }, hat: { t: 'cap', c: 0x1d3f3c, c2: 0xe3b04a } }),
  vi_o0: P({ id: 'vi_o0', sex: 'm', skin: 0xd9c8a6, wide: 0.98, belly: 0.9, nose: 1.4, hair: { t: 'side', c: 0x7a6a5a }, top: { t: 'coat', c: 0xa9d2c4, shirt: 0xe9d9c8 }, bot: { t: 'shorts', c: 0xa9d2c4 }, shoes: 0xf6f4ee }),
  vi_o1: P({ id: 'vi_o1', sex: 'f', skin: 0xdcc9a8, hair: { t: 'bun', c: 0xc29a55, c2: 0xe0bd7a }, glasses: 'round', top: { t: 'coat', c: 0xa9d2c4, shirt: 0xe9d9c8 }, bot: { t: 'shorts', c: 0xa9d2c4 }, shoes: 0xf6f4ee }),
  vi_o2: P({ id: 'vi_o2', sex: 'm', skin: 0xd6caa9, wide: 1.2, belly: 1.6, nose: 1.2, hair: { t: 'buzz', c: 0x2a2018 }, beard: 'full', top: { t: 'coat', c: 0xa9d2c4, shirt: 0xe9d9c8 }, bot: { t: 'shorts', c: 0xa9d2c4 }, shoes: 0xf6f4ee }),
  vi_h0: P({ id: 'vi_h0', sex: 'f', skin: 0xeec4a6, hair: { t: 'wavy', c: 0x6a3a1c, c2: 0x9a5a2c }, top: { t: 'dress', c: 0x7a1f3a }, bot: { t: 'skirt', c: 0x7a1f3a }, earring: 1 }),
  vi_h1: P({ id: 'vi_h1', sex: 'm', skin: 0xe0a57e, hair: { t: 'swept', c: 0x4a4a4a }, glasses: 'rect', top: { t: 'blazer', c: 0x5a6b8a, shirt: 0xf6f4ee } }),
  vi_h2: P({ id: 'vi_h2', sex: 'f', skin: 0xe6b394, wide: 1.1, nose: 1.3, hair: { t: 'perm', c: 0xd9d4c8, c2: 0xf4f0e6 }, top: { t: 'jacket', c: 0xc9b48a, shirt: 0xf6f4ee }, bot: { t: 'skirt', c: 0xc9b48a }, earring: 1 }),
  vi_klavir: P({ id: 'vi_klavir', sex: 'm', skin: 0x9a6442, wide: 0.92, hair: { t: 'curly', c: 0x18130f }, top: { t: 'blazer', c: 0xf4f1e8, shirt: 0x18181c } }),
  vi_kocka: { breed: 'jack', o: { l: 0.33, h: 0.21, r: 0.085, hip: 0.08, hd: 0.84, sn: 0.28, ear: 'point', tail: 'bush', c: 0xb9bcc4, belly: 0xf1efe9, mask: 0xf1efe9, earc: 0x8d919b, patch: 0x9a9ea8, iris: 0x4a9ad0 } },
};
// who is in the lobby: [look, type, spot, kind]
const KDO = [
  ['vi_alfred', 'vi_alfred', 'alfred'],
  ['vi_oskar', 'vi_oskar', 'oskar'],
  ['vi_kuchar', 'vi_stoji', 'kuchar'],
  ['vi_o0', 'sit', 'ocista0', 0],
  ['vi_o1', 'sit', 'ocista1', 1],
  ['vi_o2', 'sit', 'ocista2', 2],
  ['vi_h0', 'sit', 'stul1b'],
  ['vi_h1', 'sit', 'stul1a'],
  ['vi_h2', 'sit', 'stul3b'],
  ['vi_klavir', 'sit', 'klavirista'],
  ['vi_kocka', 'vi_kocka', 'kocka'],
];
const V = { rek: {}, lidi: 0, prazdno: 0 };
// next line of a list, or a silent look when they are all gone
export function rekni(g, n, k, o = {}) {
  const i = V.rek[k] || 0,
    s = TEXT[k][i];
  if (!n || !n.a || !s) return false;
  V.rek[k] = i + 1;
  n.say([s], { force: 1, ...o });
  return true;
}
// in which of my rooms is this body?
export const kde = (g, e) => {
  const r = g.roomOf ? g.roomOf(e) : null;
  return r && (r.id || r);
};
const vHale = (g, e) => kde(g, e) === 'vista_hala';
const najdi = (g, dk) => g.npcs.find(n => n.dk === dk);

// ---------- na pokoj, prosím ----------
function naPokoj(g, t, kc, co, quiet) {
  const m = g.md('vista');
  m.ucet = (m.ucet || 0) + kc;
  m.radky = (m.radky || 0) + 1;
  if (!quiet) g.send({ k: 'vista:ucet', u: m.ucet, r: m.radky });
  tiskni(g);
  g.emit('ucet', { t, kc, co, sum: m.ucet });
  g.save();
}
const tiskni = g => {
  V.tisk = 0.9;
};
function ucetStep(g, dt) {
  const u = V.ucet;
  if (!u) return;
  const c = Math.min(u.max, 36 + (g.md('vista').radky || 0) * 24); // vertices of the strip, one line is about 40 cm of paper
  V.papir = V.papir === undefined ? c : Math.min(c, V.papir + dt * 40);
  u.geometry.setDrawRange(0, Math.floor(V.papir / 3) * 6 * 3);
  if (V.tisk > 0 || V.papir < c) {
    V.tisk -= dt;
    if (every('tisk', 0.07)) fx('skyt', { x: u.x, z: u.z, vol: 0.16 });
  }
}
function papir() {
  const p = cestaUctu(),
    cu = new T.CatmullRomCurve3(p.map(q => V3(...q)), false, 'centripetal'),
    n = 340,
    l = cu.getSpacedPoints(n);
  const g = toGeo(
    q => {
      const w = 0.1,
        bila = lin(0xfbfaf4),
        cerna = lin(0x44464c);
      for (let i = 0; i < n; i++) {
        const a = l[i],
          b = l[i + 1],
          dx = b.x - a.x,
          dy = b.y - a.y,
          dz = b.z - a.z,
          h = hyp(dx, dz) || 1,
          sv = Math.abs(dy) > h, // hanging over the edge of the desk
          nx = sv ? 0 : -dz / h,
          nz = sv ? 1 : dx / h,
          P2 = (c, k, y = 0) => [c.x + nx * k * w, c.y + y, c.z + nz * k * w];
        q.quad(P2(a, -1), P2(a, 1), P2(b, 1), P2(b, -1), bila, W1, [0, 0.25, 0]);
        const e = 0.25 + ((i * 37) % 10) / 16; // printed lines
        q.quad(P2(a, -0.8, 0.004), P2(a, e, 0.004), P2(a.clone().lerp(b, 0.4), e, 0.004), P2(a.clone().lerp(b, 0.4), -0.8, 0.004), cerna);
        q.quad(P2(a, 0.4, 0.004), P2(a, 0.4, 0.004), P2(a, 0.4, 0.004), P2(a, 0.4, 0.004), cerna);
      }
    },
    5,
    0.02,
  );
  const m = new T.Mesh(g, flatMat({ ns: '6.' }));
  m.frustumCulled = false;
  m.max = n * 3;
  return m;
}

// ---------- the rooms ----------
function definuj(g) {
  g.defRoom({
    id: 'vista_hala',
    island: V.doma ? 'vista' : 'park',
    look: V.doma ? 0 : 1, // the entrance is part of the building
    size: [HALA.W, HALA.D, HALA.H],
    door: V.dvere,
    inside: HALA.dvere,
    light: { sun: [1.55, 1.36, 1.05], sky: [0.66, 0.65, 0.62], gnd: [0.42, 0.36, 0.28], el: 58, az: 340, ex: 1, win: 0.7 },
    cam: { d: 3.6, pitch: 0.24, fov: 54 },
    floor: 'asfalt',
    sound: { music: 0, echo: 0.35 },
    build(b, g) {
      stavHalu(b);
      b.spot('oskar', -1.4, -5, 0);
      b.spot('kocka', 4, 5, 1);
      if (b.dry) return;
      const o = (V.grp = new T.Group());
      b.add(o);
      V.ucet = papir();
      o.add(V.ucet);
    },
    enter() {},
  });
}
// things that live in world coordinates (food, glasses) hang in one group of the scene
function vybav(g) {
  if (V.w) return;
  const v = g.at('vista_hala', HALA.vez.x, HALA.vez.z);
  V.w = new T.Group();
  g.scene.add(V.w);
  V.kusy = new Kusy(g, V.w);
  V.vez = new Vez(g, v.x, HALA.vez.h + 0.01, v.z, V.w);
  V.ucet.x = g.at('vista_hala', -8.7, 5.9).x;
  V.ucet.z = g.at('vista_hala', -8.7, 5.9).z;
  bufet.vybav(g, V);
}

// ---------- people ----------
const cil = (g, x, z) => g.at('vista_hala', x, z);
AI.vi_stoji = n => {
  n.v = 0;
  n.yaw = damp(n.yaw, n.o.yaw, 5, 0.016);
};
AI.vi_sofer = (n, dt, g) => {
  n.v = 0;
  const t = g.ents.find(e => e.dist(n) < 6);
  if (t) n.face(t.pos.x, t.pos.z, dt, 5);
  else n.yaw = n.o.yaw;
};
// Alfréd: stands at the desk. When the tower is gone he comes and builds it again, glass by glass
AI.vi_alfred = (n, dt, g) => {
  if (n.x.v === undefined) n.x.v = PLNA;
  const c = cil(g, HALA.vez.x, HALA.vez.z),
    doma = cil(g, 'alfred');
  if (n.klid > 0) {
    n.klid -= dt;
    n.v = 0;
    n.face(c.x, c.z, dt);
    return;
  }
  if (n.x.v < PLNA) {
    // walks around the end of the desk, not through it
    const u = obejdi(g, n, c.x - 1.25, c.z + 0.2, 1.7, dt, 0.35);
    if (u) {
      n.face(c.x, c.z, dt);
      n.sk = (n.sk || 0) + dt;
      if (n.sk > 1.25) {
        n.sk = 0;
        n.x.v++;
      }
    }
    return;
  }
  if (obejdi(g, n, doma.x, doma.z, 1.6, dt, 0.25)) {
    n.v = 0;
    const e = g.ents.find(q => vHale(g, q) && q.dist(n) < 7);
    if (e) n.face(e.pos.x, e.pos.z, dt, 5);
    else n.yaw = damp(n.yaw, doma.yaw, 4, dt);
  }
};
// a walk that knows about the reception desk (the only thing people here have to walk around on purpose)
function obejdi(g, n, x, z, sp, dt, stop) {
  const r = cil(g, HALA.recepce.x, HALA.recepce.z),
    a = n.pos.x < r.x,
    b = x < r.x;
  if (a !== b && Math.min(n.pos.z, z) > r.z - 9) {
    const rohX = r.x + (Math.abs(n.pos.z - (r.z - 2.9)) < 0.5 ? (b ? -1.1 : 1.1) : a ? -1.1 : 1.1);
    n.go(rohX, r.z - 2.9, sp, dt, 0.05);
    return false;
  }
  return n.go(x, z, sp, dt, stop);
}
// the cat of the house. She only walks past, that is enough
AI.vi_kocka = (n, dt, g) => {
  n.kt = (n.kt || 0) - dt;
  const B = [
    [4, 5], [2.6, 2.6], [-1.6, 3.2], [-2.6, 0.4], [1.8, -1.4], [4.2, 1.2], [8, 2.2], [8.6, 0], [3.6, 7.6],
  ];
  n.ki ??= 0;
  if (n.x.u > 0) {
    // runs from the dog: under the champagne of course
    n.x.u = Math.max(0, n.x.u - dt);
    const c = n.kf ? cil(g, 8.4, 1.6) : cil(g, HALA.vez.x, HALA.vez.z);
    if (hyp(c.x - n.pos.x, c.z - n.pos.z) < 0.5) n.kf = 1;
    n.go(c.x, c.z, 6.4, dt, 0.3);
    n.pos.x += 0;
    return;
  }
  n.kf = 0;
  if (n.kt > 0) {
    n.v = 0;
    return;
  }
  const c = cil(g, ...B[n.ki]);
  if (n.go(c.x, c.z, 0.85, dt, 0.4)) {
    n.ki = (n.ki + 1) % B.length;
    if (n.ki % 3 === 0) {
      n.kt = 4;
      n.a && n.a.do('sit', 4);
    }
  }
};
const sedi = n => ((n.v = 0), (n.yaw = n.o.yaw), true);
function prijdou(g) {
  // one in a frame: people made in the same millisecond would share a number
  const [dk, type, spot, k] = KDO[V.lidi - 1],
    p = cil(g, spot),
    n = g.spawn(type, dk, p.x, p.z, { yaw: p.yaw, vi: spot, k });
  n.home.set(p.x, 0, p.z);
}
function odejdou(g) {
  for (const n of [...g.npcs]) if (n.dk && n.dk.startsWith('vi_') && n.dk !== 'vi_sofer') g.despawn(n);
}
// on every phone: habits that the core does not know
function navyky(g, n) {
  n.vi_ = 1;
  const say0 = n.say;
  n.say = function (l, o) {
    // knocked down guests of a good house do not shout
    if (l === LINES.hit) return this.a && rekni(g, this, 'pad');
    return say0.call(this, l, o);
  };
  if (n.type === 'sit') n.ov = sedi;
}

// ---------- the champagne tower ----------
function vezStep(g, dt) {
  const w = V.vez,
    a = najdi(g, 'vi_alfred');
  w.step(dt);
  if (!w.leti && a && a.x.v !== undefined) w.stav(a.x.v);
  if (w.leti || w.vid < 1 || g.time - (V.bumT || -9) < 2) return;
  // whoever my phone moves can bring it down: a body in a hurry, a falling body, or the leash
  for (const e of g.ents) {
    if (!e.mine) continue;
    const dx = w.x - e.pos.x,
      dz = w.z - e.pos.z,
      d = hyp(dx, dz),
      s = hyp(e.vx, e.vz);
    if (d < HALA.vez.r + 0.5 && (s > 3.2 || (e.down > 0 && s > 0.6) || e.thr)) return shod(g, e.vx, e.vz, e.team);
  }
  const t = g.team0;
  if (t.on && !g.leashQuiet && (t.owner.mine || t.dog.mine) && t.tens > 0.55) {
    const o = t.owner.pos,
      p = t.dog.pos,
      lx = p.x - o.x,
      lz = p.z - o.z,
      k = clamp(((w.x - o.x) * lx + (w.z - o.z) * lz) / (lx * lx + lz * lz + 1e-6), 0.08, 0.92);
    if (hyp(o.x + lx * k - w.x, o.z + lz * k - w.z) < HALA.vez.r) {
      const pull = t.dog.v > t.owner.v ? t.dog : t.owner;
      shod(g, pull.vx || 1, pull.vz || 0.4, t);
    }
  }
}
function shod(g, vx, vz, t) {
  V.bumT = g.time;
  g.send({ k: 'vista:bum', vx, vz });
  padla(g, vx, vz);
  naPokoj(g, t, 4200, 'sklo');
  g.emit('vez', { t });
}
function padla(g, vx, vz) {
  V.bumT = g.time;
  V.vez.bum(vx, vz);
  g.shake(0.18);
  if (g.simHost()) {
    const a = najdi(g, 'vi_alfred');
    if (a) {
      a.x.v = 0;
      a.klid = 3.4;
    }
  }
  V.ticho = 2.6; // silence, then polite applause
}
function potlesk(g, dt) {
  if (!(V.ticho > 0)) return;
  V.ticho -= dt;
  if (V.ticho > 0) return;
  for (const n of g.npcs) if (n.o.vi && n.type === 'sit' && n.a && n.a.play) n.a.play('clap', { dur: 1.9 });
  sample('tlesk', { x: V.vez.x, z: V.vez.z, vol: 0.32, rate: 0.86 });
  setTimeout(() => rekni(g, najdi(g, 'vi_alfred'), 'vez'), 1500);
}

// ---------- the way in, while the island is not on the map yet: a small car with a porter in the park ----------
function vozik(g) {
  const p = V.vuz;
  const m = new T.Mesh(
    toGeo(q => {
      const b = lin(0xf6f3ea),
        z = lin(0xe3b04a),
        c = lin(0x1d3f3c),
        t = lin(0x1c1d22);
      q.box([0, 0.42, 0], [1.25, 0.28, 2.5], c, W1, { taper: [0.96, 0.98], m: [0.9, 0.05, 0] });
      q.box([0, 0.66, 0.95], [1.15, 0.3, 0.55], c, W1, { taper: [0.9, 0.7], m: [0.9, 0.05, 0] });
      for (const [y, zz] of [[0.72, 0.1], [0.72, -0.85]]) {
        q.box([0, y, zz], [1.1, 0.16, 0.5], b);
        q.box([0, y + 0.3, zz - 0.26], [1.1, 0.5, 0.1], b, W1, { taper: [0.94, 0.9] });
      }
      for (const s of [1, -1]) for (const zz of [0.72, -1.12]) q.box([s * 0.56, 1.3, zz], [0.05, 1.35, 0.05], z, W1, { m: [1.4, 0.05, 0] });
      q.box([0, 2, -0.2], [1.35, 0.07, 2.2], b);
      for (let i = 0; i < 12; i++) q.box([-0.62 + i * 0.113, 1.92, 0.9], [0.1, 0.14, 0.02], i % 2 ? z : b);
      for (const s of [1, -1])
        for (const zz of [0.85, -0.85]) {
          q.tube([[s * 0.52, 0.27, zz], [s * 0.66, 0.27, zz]], 0.27, t, W1, { n: 12, ref: [0, 0, 1] });
          q.tube([[s * 0.655, 0.27, zz], [s * 0.675, 0.27, zz]], 0.13, z, W1, { n: 8, ref: [0, 0, 1] });
        }
      q.tube([[0.3, 0.85, 0.72], [0.3, 1.02, 0.5]], 0.02, t, W1);
      for (const s of [1, -1]) q.ico([s * 0.4, 0.68, 1.23], 0.075, [1, 0.95, 0.8], W1, { d: 1, m: [0, 0.6, 0] });
      // red carpet to the step
      q.box([1.9, 0.03, -0.1], [2.4, 0.035, 1.0], lin(0xa31f2e));
      for (const s of [1, -1]) q.box([1.9, 0.034, -0.1 + s * 0.46], [2.4, 0.036, 0.05], z);
    }, 7, 0.05),
    flatMat({ ns: '20.' }),
  );
  m.position.set(p.x, g.W.height(p.x, p.z), p.z);
  m.rotation.y = p.yaw;
  m.layers.enable(2);
  g.scene.add(m);
  for (const s of [0.7, -0.7]) g.W.addCircle(p.x + Math.sin(p.yaw) * s, p.z + Math.cos(p.yaw) * s, 0.72, 2);
}
function jed(g, dovnitr, tise) {
  if (dovnitr) g.enter('vista_hala');
  else g.leave();
  g.fxv.fade = 0;
  if (!tise) g.send({ k: 'vista:dvere', in: dovnitr ? 1 : 0 });
}

export default {
  id: 'vista',
  order: 44,
  init(g) {
    Object.assign(g.defs, LIDE);
    V.doma = !!(g.defRoom && g.travel); // island exists: doors are doors. Otherwise the car in the park
    const s = g.W.poi('start');
    V.vuz = { x: s.x - 7, z: s.z + 6.5, yaw: 2.2 };
    V.dvere = V.doma ? { x: 9.72, z: 11.76, yaw: 1.431 } : { x: V.vuz.x + 2.2, z: V.vuz.z, yaw: -Math.PI / 2 };
    if (!g.defRoom) V.dev = devRooms(g) || 1;
    definuj(g);
    g.VI = V;
    const css = document.createElement('style');
    css.textContent = '.uvnitr #map,.uvnitr #wp{display:none!important}';
    document.head.append(css);
    g.vista = { HALA, kde: e => kde(g, e) };
    g.naPokoj = (t, kc, co) => naPokoj(g, t, kc, co);
    g.ucet = () => g.md('vista').ucet || 0;
    if (V.dev) vozik(g);
    bufet.init(g, V, { rekni, najdi, naPokoj, cil, vHale, kde });
    g.on('dvere', o => {
      if (V.dev && !o.tise && o.e && o.e.team === g.team0) g.send({ k: 'vista:dvere', in: o.in ? 1 : 0 });
    });
  },
  host(g, dt) {
    if (V.dev && !V.sof) {
      const p = V.vuz;
      V.sof = g.spawn('vi_sofer', 'vi_sofer', p.x + 1.5, p.z + 1.1, { yaw: 0.6 });
    }
    const nekdo = g.ents.some(e => vHale(g, e));
    if (nekdo && V.lidi < KDO.length) {
      V.lidi++;
      prijdou(g);
    } else if (!nekdo && V.lidi && (V.prazdno += dt) > 25) {
      V.lidi = 0;
      odejdou(g);
    }
    if (nekdo) V.prazdno = 0;
    if (nekdo) bufet.host(g, dt);
  },
  step(g, dt) {
    if (V.dev) g.devRoomStep(dt);
    for (const n of g.npcs) if (!n.vi_ && n.dk && n.dk.startsWith('vi_')) navyky(g, n);
    for (const e of g.ents) {
      const tu = vHale(g, e);
      if (e.kind === 'dog') {
        bufet.pes(g, e, dt, tu);
        obleceni(g, e);
      }
    }
    const tu = g.me && vHale(g, g.me);
    if (V.tu !== !!tu) document.documentElement.classList.toggle('uvnitr', (V.tu = !!tu)); // no map of the park inside a house
    if (V.w) V.w.visible = !!tu;
    if (!tu) {
      // the porter says his one line when somebody comes near
      const s = V.dev && najdi(g, 'vi_sofer');
      if (s && s.a && g.me.dist(s) < 5) rekni(g, s, 'sofer');
      return;
    }
    if (V.ucet) vybav(g);
    if (!V.w) return;
    ucetStep(g, dt);
    vezStep(g, dt);
    potlesk(g, dt);
    V.kusy.step(dt, q => every('kus', 0.09) && fx(q.k === 'd' || q.k === 'm' ? 'bum' : 'krokT', { x: q.pos.x, z: q.pos.z, vol: 0.5 }));
    bufet.step(g, dt);
  },
  act(g, e) {
    if (V.dev && !kde(g, e) && e.dist(V.vuz) < 3.4) return { i: '🛎️', n: 'NASTOUPIT', pri: 6, f: () => (g.hony && !g.md('hony').zub ? V.sof?.say?.(['Vista je pro kance zavřená. Pro lidi, co ho maj, otevřená.'], { force: 1 }) || g.ui.toast('Jen s Bohoušovým zubem') : jed(g, 1)) };
    if (!V.w || !vHale(g, e)) return null;
    return bufet.act(g, e);
  },
  bot(g, e, dt) {
    if (!V.w || !vHale(g, e)) return false;
    return bufet.bot(g, e, dt);
  },
  msg: {
    ...bufet.msg,
    dvere(g, o, who) {
      if (who === g.team0) jed(g, o.in, 1);
    },
    ucet(g, o) {
      const m = g.md('vista');
      m.ucet = Math.max(m.ucet || 0, o.u);
      m.radky = Math.max(m.radky || 0, o.r);
      tiskni(g);
    },
    bum(g, o) {
      if (V.w) padla(g, o.vx, o.vz);
      else if (g.simHost()) {
        const a = najdi(g, 'vi_alfred');
        if (a) a.x.v = 0;
      }
    },
  },
  on: {
    bark({ e }, g) {
      if (vHale(g, e)) bufet.stek(g, e);
    },
    dvere(o, g) {
      if (!o.in && (g.md('vista').radky || 0) > (V.minule || 0)) {
        V.minule = g.md('vista').radky;
        // he says it to your back
        rekni(g, najdi(g, 'vi_alfred'), 'odchod');
      }
    },
  },
};
export { V as VISTA, wrap };
