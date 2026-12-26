// The house on the hill: hall, living room with the home bar, billiard room.
// In eleven years everything broke here, and what broke is replaced by a guest. They stand there and take it as a job.
// Rooms come from module svet (g.defRoom). Without it this file does nothing.
import { lin } from '../lp.js';
import { fx, every } from '../audio.js';
import { AI } from '../npc.js';
import { hands, V, clamp, damp } from './prkno.js';
import { colOf } from './stul.js';

const R = Math.PI / 2;

// ---------- all texts of the house ----------
const T = {
  zvonek: ['Crrr.'],
  vesak: ['Lístek neztrácejte.'],
  hodiny: ['Půl.'],
  bar: ['Šejkr nemáme. Kdo je tohle?'],
  malo: ['To je jen mokré.'],
  akorat: ['Tak. S pěnou.'],
  moc: ['Nechte ho vydýchat.'],
  brzo: ['Měl být ještě v lednici.'],
  prepni: 'PŘEPNOUT',
  michej: 'MÍCHAT PSEM',
  plivni: 'PLIVNOUT',
  // two people in a frame, every channel once with words, then only the picture
  kanal: [
    { a: 'phone', l: ['Dobrý večer. Nestalo se nic.', 'Děkujeme za zprávy.'] },
    { a: 'wave', l: ['Zítra bude.', 'Přesněji to neumíme.'] },
    { a: 'dance', l: [] },
    { a: 'angry', l: ['Ty nejsi můj otec!', 'Já jsem Pavel od vedle.'] },
    { a: 'clap', l: ['Dva nože za cenu jednoho.', 'Ten druhej si nechte.'] },
  ],
};

// ---------- the guests who hold the house together ----------
const DEFS = {
  dum_zvonek: { name: 'Pan Zvonek', sex: 'm', skin: 0xe6b08c, belly: 0.4, wide: 0.9, nose: 1.6, hair: { t: 'buzz', c: 0x5a4632 }, top: { t: 'jacket', c: 0x8a2b24, shirt: 0xf2efe6 }, bot: { t: 'pants', c: 0x2a2a30 }, shoes: 0x201814 },
  dum_vesak: { name: 'Pan Věšák', sex: 'm', skin: 0xd9a083, wide: 0.78, nose: 1.3, hair: { t: 'side', c: 0x2a2320 }, beard: 'must', top: { t: 'sweater', c: 0x5a3a24 }, bot: { t: 'pants', c: 0x3a2a1c }, shoes: 0x201814 },
  dum_hodiny: { name: 'Pan Hodiny', sex: 'm', skin: 0xecbd9e, belly: 0.9, wide: 1.05, nose: 1.2, hair: { t: 'ring', c: 0x9a948c, c2: 0xc8c3ba }, top: { t: 'shirt', c: 0xf2efe6 }, bot: { t: 'pants', c: 0x4a3a2a }, shoes: 0x201814, glasses: 'round' },
  dum_tv1: { name: 'Pan Telka', sex: 'm', skin: 0xe2a684, wide: 1, nose: 1.1, hair: { t: 'parted', c: 0x3a2a1c }, top: { t: 'blazer', c: 0x24304a, shirt: 0xe9e4d8 }, bot: { t: 'shorts', c: 0xd9a63a }, shoes: 0x6a4a2a },
  dum_tv2: { name: 'Paní Telka', sex: 'f', skin: 0xeec0a0, wide: 0.95, nose: 1, hair: { t: 'bun', c: 0xa9824e, c2: 0xe3c890 }, top: { t: 'blazer', c: 0xa8342c, shirt: 0xf2efe6 }, bot: { t: 'pants', c: 0x8a6ab0 }, shoes: 0xd8b89a, earring: 1 },
  dum_barman: { name: 'Barman Vašek', sex: 'm', skin: 0xe0a57e, belly: 0.3, wide: 1.02, nose: 1.3, hair: { t: 'recede', c: 0x3a2214 }, beard: 'full', top: { t: 'vest', c: 0x2a2a30, shirt: 0xf2efe6 }, bot: { t: 'pants', c: 0x2a2a30 }, shoes: 0x201814 },
  // huge, calm, has never lost
  dum_strejda: { name: 'Strejda', sex: 'm', skin: 0xd98d70, iris: 0x4a6a5a, wide: 1.32, belly: 1.7, neck: 1.3, cheek: 1.08, jaw: 1.08, nose: 1.5, age: 1, open: 0.62, hair: { t: 'recede', c: 0x8a857c, c2: 0xc8c3ba }, beard: 'full', beardc: 0x8a857c, top: { t: 'sweater', c: 0x2f5a4a }, bot: { t: 'pants', c: 0x4a3a2a }, shoes: 0x7a4a24 },
};
for (const k in DEFS) DEFS[k].id = k;

// who stands where: room, place, direction
const WHO = {
  zvonek: ['barak_hala', 2.35, -1.25, R * 0.5],
  vesak: ['barak_hala', 1.0, -2.05, 0],
  hodiny: ['barak_hala', -2.45, -1.35, R],
  tv1: ['barak_obyvak', -1.95, -2.95, 0],
  tv2: ['barak_obyvak', -1.15, -2.95, 0],
  barman: ['barak_obyvak', 2.6, 2.75, Math.PI],
};
const LIGHT = { sun: [1.15, 0.9, 0.62], sky: [0.52, 0.45, 0.38], gnd: [0.36, 0.28, 0.2], el: 64, az: 160, win: 0.6, night: 0.55, ex: 1 };

const bottle = (q, x, y, z, h, c) =>
  q.loft(
    [
      { p: [x, y, z], r: [0.045, 0.045] },
      { p: [x, y + h * 0.6, z], r: [0.045, 0.045] },
      { p: [x, y + h * 0.78, z], r: [0.016, 0.016] },
      { p: [x, y + h, z], r: [0.016, 0.016] },
    ],
    { n: 6, col: lin(c), cap1: true, wob: 0, e: 2, m: [1, 0, 0] },
  );

const ROOMS = [
  {
    id: 'barak_hala',
    size: [6, 5, 3],
    door: { x: 82.6, z: 39.6, yaw: -R },
    inside: { x: 3, z: 0.3, yaw: -R },
    doors: {
      obyvak: { inside: { x: -3, z: 0.9, yaw: R }, to: 'barak_obyvak', at: 'hala' },
      kulecnik: { inside: { x: -0.7, z: -2.5, yaw: 0 }, to: 'barak_kulecnik', at: 'hala' },
    },
    colors: { floor: 0x7a5534, ceil: 0xc8b996, n: 0xb7a06a, e: 0xb7a06a, s: 0xb7a06a, w: 0xb7a06a, low: 0x5a3a22 },
    build(b) {
      b.lamp(0, 2.35, 0, { col: 0xb0563a });
      b.box(0.2, 2.2, 1.7, 0.5, 0.8, 0x6a4326); // chest of drawers
      b.box(1.9, 2.25, 0.8, 0.36, 0.24, 0x8a5a32, { solid: 0 }); // shoes of eleven years
      if (b.dry) return;
      const r = b.rnd;
      for (let i = 0; i < 22; i++) {
        const x = 1.5 + r() * 0.9,
          z = 1.75 + r() * 0.65,
          y = 0.05 + Math.floor(i / 9) * 0.1 + (Math.abs(x - 1.9) < 0.4 && z > 2.05 ? 0.24 : 0);
        b.q.box([x, y, z], [0.1, 0.09, 0.26], lin([0x201814, 0xd9d4c8, 0x7a3a22, 0x3a5a8a, 0xb02a3a][i % 5]));
      }
      // the coats hang on the man, see pose()
      for (const [s, c, l] of [
        [-1, 0x3a5a4a, 0.8],
        [1, 0xb58a3a, 0.62],
      ]) {
        b.q.box([1 + s * 0.6, 1.38 - l / 2, -2.0], [0.34, l, 0.1], lin(c));
        b.q.box([1 + s * 0.6 - 0.2, 1.36 - l * 0.32, -2.0], [0.1, l * 0.62, 0.09], lin(c));
        b.q.box([1 + s * 0.6 + 0.2, 1.36 - l * 0.32, -2.0], [0.1, l * 0.62, 0.09], lin(c));
      }
      // face of a clock, the hands have been a man for years
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        b.w.box([-2.96, 1.45 + Math.cos(a) * 0.98, -1.35 - Math.sin(a) * 0.98], [0.05, i % 3 ? 0.09 : 0.18, i % 3 ? 0.09 : 0.18], lin(i % 3 ? 0x5a3a22 : 0xd22f27));
      }
      for (let i = 0; i < 3; i++) b.e.box([2.97, 1.6, 1.25 + i * 0.42], [0.04, 0.4, 0.3], lin([0x3a5a8a, 0x8a4a2a, 0x4a6a3a][i]));
    },
  },
  {
    id: 'barak_obyvak',
    size: [9, 7, 3],
    doors: {
      hala: { inside: { x: 4.5, z: -0.6, yaw: -R }, to: 'barak_hala', at: 'obyvak' },
      terasa: { inside: { x: -4.5, z: 1.2, yaw: R }, door: { x: 64.9, z: 46, yaw: R } },
    },
    colors: { floor: 0x8a6238, ceil: 0xd8cbb2, n: 0x7a8f7a, e: 0x7a8f7a, s: 0x7a8f7a, w: 0x7a8f7a, low: 0x4d3a28 },
    build(b) {
      b.lamp(2.6, 2.3, 1.6, { col: 0xd9a63a });
      b.lamp(-1.5, 2.3, 0, { col: 0x3f7a4a });
      b.win('w', -1.4, 1.6, 1.8, 1.3);
      // the bar in the corner, home made of a garden fence
      b.box(2.6, 1.75, 3.0, 0.55, 1.06, 0x8a5a32);
      b.box(2.6, 1.72, 3.2, 0.72, 0.06, 0xc98f4a, { y: 1.06, solid: 0 });
      b.fence(1.1, 1.9, 1.1, 3.5, 1.1);
      b.spot('bar', 2.4, 0.95, 0);
      b.spot('telka', -1.55, -1.1, Math.PI);
      b.spot('poker', -2.7, 2.3, 0);
      // the frame of the television on its cabinet
      b.box(-1.55, -2.35, 2.3, 0.45, 0.72, 0x5a3a22);
      const f = 0x2a2320;
      b.box(-1.55, -2.35, 2.1, 0.3, 0.12, f, { y: 0.72, solid: 0 });
      b.box(-1.55, -2.35, 2.1, 0.3, 0.12, f, { y: 1.9, solid: 0 });
      b.box(-2.54, -2.35, 0.12, 0.3, 1.1, f, { y: 0.82, solid: 0 });
      b.box(-0.56, -2.35, 0.12, 0.3, 1.1, f, { y: 0.82, solid: 0 });
      b.fence(-2.7, -2.4, -2.7, -3.5, 2);
      b.fence(-0.4, -2.4, -0.4, -3.5, 2);
      // a sofa that has seen everything
      b.box(-1.55, 0.35, 2.3, 0.85, 0.42, 0x8a3b2c);
      b.box(-1.55, 0.72, 2.3, 0.22, 0.88, 0x7a3024);
      b.box(-2.72, 0.35, 0.22, 0.85, 0.62, 0x7a3024, { solid: 0 });
      b.box(-0.38, 0.35, 0.22, 0.85, 0.62, 0x7a3024, { solid: 0 });
      b.round(-2.7, 2.4, 0.62, 0.74, 0xa8743f);
      if (b.dry) return;
      const r = b.rnd;
      b.q.tube([[-1.7, 2.0, -2.35], [-2.1, 2.55, -2.3]], 0.012, lin(0xbfc4c8), [[0, 1]], { n: 4 });
      b.q.tube([[-1.4, 2.0, -2.35], [-1.05, 2.5, -2.3]], 0.012, lin(0xbfc4c8), [[0, 1]], { n: 4 });
      for (let i = 0; i < 3; i++) b.q.ico([-0.78, 0.79, -2.2 + i * 0.001], 0.001, lin(0x111111));
      for (const y of [1.35, 1.85]) {
        b.s.box([2.6, y, 3.36], [2.8, 0.05, 0.24], lin(0x4a2e1c));
        for (let i = 0; i < 12; i++) bottle(b.s, 1.35 + i * 0.22 + r() * 0.05, y + 0.025, 3.36, 0.2 + r() * 0.13, [0x2f6a3a, 0x7a4a1c, 0xd6e6ee, 0x8a2b24, 0xc9a13a, 0x3a7ac8][Math.floor(r() * 6)]);
      }
      for (let i = 0; i < 9; i++) b.q.box([1.2 + i * 0.35, 0.52, 1.46], [0.24, 0.94, 0.05], lin(i % 2 ? 0xc98f4a : 0xb57a3a));
    },
  },
  {
    id: 'barak_kulecnik',
    size: [8.8, 7, 3],
    doors: { hala: { inside: { x: 3.4, z: 3.5, yaw: Math.PI }, to: 'barak_hala', at: 'kulecnik' } },
    colors: { floor: 0x6a4628, ceil: 0xa89878, n: 0x6a3a34, e: 0x6a3a34, s: 0x6a3a34, w: 0x6a3a34, low: 0x3a2418 },
    light: { ...LIGHT, sky: [0.6, 0.54, 0.46], win: 0.4 },
    build(b) {
      for (const x of [-1.2, 0, 1.2]) b.lamp(x, 2.35, 0, { col: 0x17804a, power: 0.8 });
      b.win('w', 0, 1.6, 1.6, 1.2);
      b.box(-3.6, -3.1, 1.2, 0.5, 0.45, 0x8a5a32);
      if (b.dry) return;
      // a wooden shelf for fifteen balls, six holes are empty
      const M = (b.md && b.md.koule) || {};
      b.n.box([0, 1.75, -3.44], [2.7, 0.7, 0.08], lin(0x4a2e1c));
      for (let i = 1; i <= 15; i++) {
        const x = -1.12 + ((i - 1) % 8) * 0.32 + (i > 8 ? 0.16 : 0),
          y = i > 8 ? 1.58 : 1.92;
        b.n.box([x, y, -3.39], [0.2, 0.2, 0.03], lin(0x1c120c));
        if (![5, 6, 7, 13, 14, 15].includes(i) || M[i]) b.n.ico([x, y, -3.33], 0.075, lin(colOf(i)), [[0, 1]], { m: [1, 0, 0] });
      }
      // cues that nobody could keep whole
      for (let i = 0; i < 5; i++) {
        const l = [0.5, 0.9, 0.35, 0.7, 0.2][i];
        b.n.tube([[2.2 + i * 0.22, 1.0, -3.42], [2.2 + i * 0.22, 1.0 + l, -3.42]], [0.02, 0.013], lin(0xd9a860), [[0, 1]], { n: 6 });
      }
    },
  },
];

// ---------- people as pieces of furniture: host only ----------
AI.dum = (n, dt, g) => {
  if (n.down > 0) return;
  const w = WHO[n.o.r],
    p = w && g.at && g.at(w[0], w[1], w[2]);
  if (!p) return;
  if (Math.hypot(p.x - n.pos.x, p.z - n.pos.z) > 0.35) n.go(p.x, p.z, 1.6, dt, 0.3);
  else {
    n.v = 0;
    n.pos.x = damp(n.pos.x, p.x, 5, dt);
    n.pos.z = damp(n.pos.z, p.z, 5, dt);
    n.yaw += Math.atan2(Math.sin(w[3] - n.yaw), Math.cos(w[3] - n.yaw)) * clamp(dt * 7);
  }
};

const guest = (g, r) => g.npcs.find(n => n.o && n.o.dum && n.o.r === r) || null;
const said = {};
function once(g, r, k) {
  const n = guest(g, r);
  if (!n || said[k]) return;
  said[k] = 1;
  n.say([].concat(T[k]), { force: 1 });
}

export const barak = {
  on: false,
  init(g) {
    if (!g.defRoom) return;
    Object.assign(g.defs, DEFS);
    for (const r of ROOMS)
      g.defRoom({
        light: LIGHT,
        cam: { d: 3.6, pitch: 0.36 },
        floor: 'asfalt',
        sound: { music: 0.4 },
        ...r,
        island: 'vyhlidka',
        build(b, gg) {
          b.md = gg.md('vyhlidka');
          r.build(b, gg);
        },
        enter(gg, e) {
          if (e !== gg.me) return;
          if (r.id === 'barak_hala') setTimeout(() => once(gg, 'zvonek', 'zvonek'), 350);
          if (r.id === 'barak_obyvak') setTimeout(() => once(gg, 'barman', 'bar'), 1200);
        },
      });
    this.ready = 1;
    this.ch = 0;
  },
  table(g) {
    const p = g.at && g.at('barak_kulecnik', 0, 0);
    if (p) g.addPool({ id: 'barak', x: p.x, z: p.z, yaw: 0, house: { def: 'dum_strejda', name: 'Strejda', sigma: 0.007, tough: 2 }, bet: 200 });
  },
  host(g) {
    if (!this.ready || g.isl !== 'vyhlidka') return;
    for (const r in WHO)
      if (!guest(g, r)) {
        const [id, x, z, yaw] = WHO[r],
          p = g.at(id, x, z);
        p && g.spawn('dum', 'dum_' + r, p.x, p.z, { dum: 1, r, yaw });
      }
  },
  // ---------- the bar: the shaker went missing, the dog fits ----------
  near(g, e, spot, d) {
    const p = g.room && g.at(g.room.id, spot);
    return p && Math.hypot(e.pos.x - p.x, e.pos.z - p.z) < d ? p : null;
  },
  act(g, e) {
    if (!this.ready || !g.room) return null;
    const t = g.team0;
    if (g.room.id === 'barak_obyvak') {
      if (t.owner.x.mix && e === t.dog) return { i: '💦', n: T.plivni, pri: 7, f: () => this.spit(g, 1) };
      if (e === t.owner && t.dog.down <= 0 && (t.owner.x.mix || (this.near(g, e, 'bar', 1.7) && t.dog.dist(e) < 4 && !(this.rest > g.time)))) return { i: '🍹', n: T.michej, pri: 6, hold: 1, f: () => (this.held = g.time) };
      if (this.near(g, e, 'telka', 1.5))
        return {
          i: '📺',
          n: T.prepni,
          pri: 5,
          f: () => {
            g.send({ k: 'vyhlidka:telka', c: ++this.ch });
            this.tune(g, this.ch);
          },
        };
    }
    return null;
  },
  spit(g, tell) {
    if (tell) g.send({ k: 'vyhlidka:plivni', t: g.team0.id });
    if (g.team0.owner.mine) this.pour(g);
  },
  // what is in the glass decides how long he was shaken, nothing else
  pour(g) {
    const t = g.team0,
      o = t.owner,
      s = o.x.mix || 0;
    if (!s) return;
    o.x.mix = 0;
    this.rest = g.time + 1.2;
    const k = s < 1.1 ? 'malo' : s < 3.4 ? 'akorat' : 'moc';
    g.send({ k: 'vyhlidka:nalito', t: t.id, r: k });
    this.done(g, t, k);
  },
  done(g, t, k) {
    const o = t.owner,
      d = t.dog,
      s = Math.sin(o.yaw),
      c = Math.cos(o.yaw),
      p = { x: o.pos.x + s * 0.5, y: o.pos.y + 1.25, z: o.pos.z + c * 0.5 };
    g.parts.burst(p, k === 'moc' ? 34 : k === 'akorat' ? 14 : 6, k === 'malo' ? [0.6, 0.75, 0.9] : [1, 0.95, 0.82], { v: k === 'moc' ? 3 : 1.2, up: 1.6, s: 0.05 });
    if (k === 'akorat') {
      if (o.mine) {
        t.beer = 1;
        o.drunk = Math.min(1, (o.drunk || 0) + 0.06);
      }
      fx('cink', { x: p.x, z: p.z, vol: 0.7 });
    } else fx(k === 'moc' ? 'bum' : 'klik', { x: p.x, z: p.z, vol: 0.7 });
    if (k === 'moc') {
      // shaken beer in a closed dog: both fly
      if (o.mine) g.fall(o, 1.4, -s * 4, -c * 4);
      if (d.mine) g.fall(d, 1.8, s * 4.5, c * 4.5);
      g.shake(0.4, o);
      for (const r of ['barman', 'tv1', 'tv2']) guest(g, r)?.a?.play('laugh', { dur: 2.5 });
    }
    if (g.room && g.room.id === 'barak_obyvak') once(g, 'barman', k);
  },
  tune(g, c) {
    this.ch = c;
    const k = T.kanal[c % T.kanal.length],
      a = guest(g, 'tv1'),
      b = guest(g, 'tv2');
    fx('klik', { vol: 0.5 });
    this.chT = g.time;
    for (const n of [a, b]) n && n.a && n.a.play(k.a, { dur: 60, loop: 1 });
    if (!said['tv' + (c % T.kanal.length)] && k.l.length && g.room && g.room.id === 'barak_obyvak') {
      said['tv' + (c % T.kanal.length)] = 1;
      a && a.say([k.l[0]], { force: 1 });
      setTimeout(() => this.ch === c && b && b.say([k.l[1]], { force: 1 }), 1700);
    }
  },
  step(g, dt) {
    if (!this.ready) return;
    const t = g.team0,
      o = t.owner;
    if (o.mine) {
      const on = this.held > g.time - 0.12 && o.down <= 0;
      if (on) o.x.mix = Math.min(9, (o.x.mix || 0) + dt);
      else if (o.x.mix) this.pour(g);
      if (o.x.mix > 4.6) this.pour(g); // nobody holds that longer
    }
    if (g.isl !== 'vyhlidka' || !g.room) return;
    // the clock shows the real time of the game with his arms
    const h = guest(g, 'hodiny');
    if (h && h.a && h.down <= 0) {
      const D = (g.day || 0) * 24,
        s = Math.sin(h.yaw),
        c = Math.cos(h.yaw),
        sh = h.a.rig.wp[h.a.ix.Head],
        at = (a, l) => V(sh.x + c * -Math.sin(a) * l + s * 0.12, sh.y - 0.28 + Math.cos(a) * l, sh.z + s * Math.sin(a) * l + c * 0.12);
      hands(h.a, at((D / 12) * Math.PI * 2, 0.5), at(D * Math.PI * 2, 0.72));
    }
    const w = guest(g, 'vesak');
    if (w && w.a && w.down <= 0) {
      const p = w.pos;
      hands(w.a, V(p.x + 0.6, p.y + 1.42, p.z + 0.05), V(p.x - 0.6, p.y + 1.42, p.z + 0.05));
    }
  },
  // after the bodies are posed: he holds the dog by the hips and shakes him
  pose(g, t) {
    const m = t.owner.x && t.owner.x.mix;
    if (!m || !t.dog.a || !t.owner.a) return;
    const o = t.owner,
      d = t.dog,
      s = Math.sin(o.yaw),
      c = Math.cos(o.yaw),
      up = 0.75 + Math.sin(g.time * 17) * 0.2 * clamp(m);
    if (d.mine) {
      d.pos.x = o.pos.x + s * 0.72;
      d.pos.z = o.pos.z + c * 0.72;
      d.yaw = o.yaw + R;
      d.vx = d.vz = d.v = 0;
    }
    const F = d.a.face;
    F.bulge = clamp(m / 3.2);
    F.blush = clamp(m / 3);
    F.dizzy = clamp(m - 1);
    F.jaw = 0;
    const r = d.a.rig;
    for (const v of r.wp) v.y += up;
    d.a.commit();
    const p = d.a.pos,
      y = o.pos.y + 0.55 + up;
    hands(o.a, V(p.x + c * 0.16 - s * 0.1, y, p.z - s * 0.16 - c * 0.1), V(p.x - c * 0.16 - s * 0.1, y, p.z + s * 0.16 - c * 0.1));
    if (every('michani' + t.id, 0.37)) fx('svist', { x: p.x, z: p.z, vol: 0.25 });
  },
};
