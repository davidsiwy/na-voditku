// The pub Parukářka from inside. The bar with Milan, three regulars who have seen everything, and furniture that does not last.
// The debt board and the wall with outlines belong to module naklad (g.roomAdd('hospoda', ...)).
import { lin } from '../lp.js';
import { fx, sample, every } from '../audio.js';
import { AI, CAST } from '../npc.js';
import { randomWalker } from '../roster.js';
import { rng } from '../lp.js';

const T_ = {
  vitej: ['Boty očistit. Všechny čtyři.', 'Psi k topení. Lidi k baru.', 'Zavři, táhne na pivo.'],
  rozbil: ['{co}. To máš {kc}.'], // the first thing of the evening, then he only writes
  milanHit: ['Tímhle okem jsem viděl dobře.'],
  kaluz: ['To je fíkus. Ten už má dost.'],
  ucet: 'ROZBITO',
  dluh: 'DLUH',
};
const COL = { floor: 0x7a5534, ceil: 0xb3a386, n: 0xa08a68, e: 0xa08a68, s: 0xa08a68, w: 0xa08a68, low: 0x4d3220 };
const wood = 0x8a5a32,
  dark = 0x4a2e1c;

// ---------- furniture ----------
const chair = q => {
  const c = lin(wood),
    d = lin(dark);
  for (const [x, z] of [
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1],
  ])
    q.box([x * 0.17, 0.22, z * 0.17], [0.045, 0.44, 0.045], d);
  q.box([0, 0.46, 0], [0.42, 0.05, 0.42], c);
  for (const x of [-0.17, 0.17]) q.box([x, 0.7, -0.19], [0.045, 0.46, 0.045], d);
  for (const y of [0.64, 0.84]) q.box([0, y, -0.19], [0.36, 0.09, 0.03], c);
};
const table = q => {
  q.loft(
    [
      { p: [0, 0.7, 0], r: [0.5, 0.5] },
      { p: [0, 0.76, 0], r: [0.52, 0.52] },
    ],
    { n: 10, col: lin(0xa8743f), cap0: true, cap1: true, wob: 0.01, e: 2 },
  );
  q.tube([[0, 0.05, 0], [0, 0.7, 0]], 0.055, lin(dark), [[0, 1]], { n: 6 });
  for (const a of [0, 1.57]) q.box([0, 0.03, 0], [0.62, 0.06, 0.1], lin(dark), [[0, 1]], { x: [Math.cos(a), 0, Math.sin(a)], z: [-Math.sin(a), 0, Math.cos(a)] });
};
const glass = q => {
  q.loft(
    [
      { p: [0, 0, 0], r: [0.052, 0.052] },
      { p: [0, 0.13, 0], r: [0.056, 0.056] },
    ],
    { n: 8, col: lin(0xe39a1c), cap0: true, wob: 0, e: 2, m: [0.9, 0.12, 0] },
  );
  q.loft(
    [
      { p: [0, 0.13, 0], r: [0.058, 0.058] },
      { p: [0, 0.165, 0], r: [0.05, 0.05] },
    ],
    { n: 8, col: lin(0xfff6e2), cap1: true, wob: 0.03, e: 2 },
  );
  q.tube([[0.055, 0.03, 0], [0.1, 0.045, 0], [0.1, 0.1, 0], [0.055, 0.115, 0]], 0.011, lin(0xdfeaf0), [[0, 1]], { n: 4, m: [1, 0, 0] });
};
const fikus = q => {
  q.loft(
    [
      { p: [0, 0, 0], r: [0.15, 0.15] },
      { p: [0, 0.3, 0], r: [0.2, 0.2] },
    ],
    { n: 8, col: lin(0xb0563a), cap1: true, c1: lin(0x3a2a1c), wob: 0.02, e: 2 },
  );
  q.tube([[0, 0.3, 0], [0.03, 0.75, 0.02], [-0.02, 1.15, 0]], 0.025, lin(0x6a4a2a), [[0, 1]], { n: 5 });
  for (let i = 0; i < 7; i++) {
    const a = i * 2.4;
    q.ico([Math.sin(a) * 0.2, 0.85 + i * 0.08, Math.cos(a) * 0.2], [0.17, 0.11, 0.17], lin(i % 2 ? 0x3f7a3a : 0x5a8f3f), [[0, 1]], { wob: 0.25, s: i });
  }
};
const barrel = q => {
  const w = lin(0x8a5a32),
    i = lin(0x3a3a40);
  q.loft(
    [
      { p: [0, 0, 0], r: [0.27, 0.27] },
      { p: [0, 0.22, 0], r: [0.32, 0.32] },
      { p: [0, 0.27, 0], r: [0.325, 0.325] },
      { p: [0, 0.53, 0], r: [0.325, 0.325] },
      { p: [0, 0.58, 0], r: [0.32, 0.32] },
      { p: [0, 0.8, 0], r: [0.27, 0.27] },
    ],
    { n: 10, col: k => (k === 1 || k === 3 ? i : w), cap1: true, wob: 0.01, e: 2 },
  );
};

const TABLES = [
  [-3.0, 1.7, 'sit'],
  [0.0, 0.5, 'free'],
  [2.7, 1.1, 'free'],
];
const room = {
  id: 'hospoda',
  island: 'park',
  size: [10, 8, 3.2],
  door: { x: -164.9, z: 73.1, yaw: 2.12 },
  inside: { x: 0.9, z: 4, yaw: Math.PI },
  colors: COL,
  light: { sun: [1.1, 0.86, 0.6], sky: [0.5, 0.43, 0.36], gnd: [0.34, 0.26, 0.19], el: 66, az: 150, win: 0.6, night: 0.55, ex: 1 },
  cam: { d: 3.7, pitch: 0.36 },
  floor: 'asfalt',
  sound: { music: 0.75 },
  build(b, g) {
    // the bar: counter, tap, shelf with bottles, and nobody can get behind it
    b.box(-3.05, -2.35, 3.9, 0.62, 1.05, 0x6a4326);
    b.box(-3.05, -2.32, 4.06, 0.78, 0.07, 0xa8743f, { y: 1.05, solid: 0 });
    b.box(-1.12, -3.35, 0.5, 1.5, 1.05, 0x6a4326);
    b.box(-3.05, -1.98, 3.9, 0.05, 0.1, 0xc9a13a, { y: 0.14, solid: 0 }); // foot rail
    if (!b.dry) {
      // the tap, big and shiny
      const gold = lin(0xe0a52c);
      b.q.tube([[-2.6, 1.1, -2.4], [-2.6, 1.55, -2.4]], 0.05, gold, [[0, 1]], { n: 8, m: [1, 0, 0] });
      b.q.tube([[-2.9, 1.52, -2.4], [-2.3, 1.52, -2.4]], 0.045, gold, [[0, 1]], { n: 8, m: [1, 0, 0] });
      for (const x of [-2.85, -2.6, -2.35]) {
        b.q.tube([[x, 1.5, -2.36], [x, 1.46, -2.24], [x, 1.36, -2.22]], 0.02, gold, [[0, 1]], { n: 6, m: [1, 0, 0] });
        b.q.box([x, 1.66, -2.38], [0.035, 0.18, 0.035], lin(0x2a1c12));
      }
      const r = b.rnd;
      b.n.box([-3.0, 1.3, -3.86], [3.7, 0.05, 0.24], lin(dark));
      for (let i = 0; i < 17; i++) {
        const x = -4.7 + i * 0.21 + r() * 0.05,
          h = 0.18 + r() * 0.12,
          c = lin([0x2f6a3a, 0x7a4a1c, 0xd6e6ee, 0x8a2b24, 0xc9a13a][Math.floor(r() * 5)]);
        b.n.loft(
          [
            { p: [x, 1.325, -3.86], r: [0.04, 0.04] },
            { p: [x, 1.325 + h * 0.6, -3.86], r: [0.04, 0.04] },
            { p: [x, 1.325 + h * 0.75, -3.86], r: [0.015, 0.015] },
            { p: [x, 1.325 + h, -3.86], r: [0.015, 0.015] },
          ],
          { n: 6, col: c, cap1: true, wob: 0, e: 2, m: [1, 0, 0] },
        );
      }
      // cast iron stove in the corner by the door
      b.q.box([4.35, 0.45, 3.4], [0.7, 0.8, 0.6], lin(0x2a2a30));
      b.q.box([4.0, 0.45, 3.4], [0.03, 0.34, 0.3], lin(0xff7a1e), [[0, 1]], { m: [0, 1, 0] });
      b.q.tube([[4.4, 0.8, 3.4], [4.4, 3.2, 3.4]], 0.08, lin(0x2a2a30), [[0, 1]], { n: 7 });
      // coat hooks
      for (let i = 0; i < 5; i++) b.s.box([2.2 + i * 0.28, 1.7, 3.95], [0.05, 0.12, 0.09], lin(0xc9a13a));
    }
    b.solid(4.35, 3.4, 0.42, 0.9);
    // bench along the west wall
    b.box(-4.66, 1.7, 0.5, 2.6, 0.45, wood, { solid: 0 });
    b.fence(-4.4, 0.4, -4.4, 3.0, 0.45);
    b.win('s', -2.4, 1.75, 2.2, 1.2);
    b.win('e', 1.6, 1.75, 1.7, 1.2);
    b.lamp(-3.0, 2.15, 1.7);
    b.lamp(0.0, 2.15, 0.5);
    b.lamp(2.7, 2.15, 1.1);
    b.lamp(-3.8, 2.25, -2.3, { col: 0x8a2b24 });
    b.lamp(-2.0, 2.25, -2.3, { col: 0x8a2b24 });
    b.lamp(2.4, 2.4, -3.0, { shade: 0, power: 0.8 });
    // what can be broken
    const make = (name, m, o) => b.thing({ name, make: m, look: m.name, ...o });
    TABLES.forEach(([x, z, k], t) => {
      make('Stůl', table, { id: 'stul' + t, x, z, r: 0.5, h: 0.76, kg: 28, hp: 90, price: 1200 });
      const seats = k === 'sit' ? [0.9, 2.5] : [0.3, 1.9, 3.5, 5.0];
      seats.forEach((a, i) => make('Židle', chair, { id: `zidle${t}${i}`, x: x + Math.sin(a) * 0.82, z: z + Math.cos(a) * 0.82, yaw: a + Math.PI, r: 0.24, h: 0.92, kg: 6, hp: 32, price: 340 }));
      for (let i = 0; i < 3; i++) {
        const a = t + i * 2.1;
        make('Půllitr', glass, { id: `pivo${t}${i}`, x: x + Math.sin(a) * 0.3, z: z + Math.cos(a) * 0.3, y: 0.76, yaw: a, r: 0.075, h: 0.17, kg: 0.6, hp: 6, price: 60 });
      }
    });
    for (let i = 0; i < 4; i++) make('Půllitr', glass, { id: 'bar' + i, x: -4.5 + i * 0.36, z: -2.2, y: 1.12, yaw: i, r: 0.075, h: 0.17, kg: 0.6, hp: 6, price: 60 });
    make('Fíkus', fikus, { id: 'fikus', x: -0.5, z: 3.5, r: 0.24, h: 1.3, kg: 14, hp: 45, price: 180, bits: [0.25, 0.45, 0.2] });
    make('Sud', barrel, { id: 'sud', x: -0.35, z: -2.9, r: 0.32, h: 0.8, kg: 24, hp: 120, price: 900 });
    b.spot('bar', -2.6, -1.6, Math.PI);
    b.spot('milan', -2.6, -3.1, 0);
    b.spot('buyer', -1.7, -3.1, 0);
    for (let i = 0; i < 3; i++) b.spot('stamgast' + i, -4.55, 0.9 + i * 0.85, Math.PI / 2);
    for (const p of [
      [0.9, 2.4],
      [-1.4, -0.9],
      [1.6, -1.2],
      [-1.5, 2.6],
    ])
      b.node(...p);
    // the debt and what was broken. If naklad brings a better board, this one goes.
    if (!g.pubBoardOff) g.pubBoard = b.sign('n', -3.0, 2.25, 3.0, 1.3, (x, w, h) => board(g, x, w, h), { light: 0.7 });
  },
  enter(g, e) {
    if (e !== g.me) return;
    g.pubBoard && setTimeout(() => g.pubBoard.redraw(), 50);
    const m = milan(g);
    if (m && every('vitej', 240)) setTimeout(() => m.say(pickOnce(g, T_.vitej), { force: 1 }), 900);
  },
};
let used = 0;
const pickOnce = (g, l) => l[used++ % l.length];
const milan = g => g.npcs.find(n => n.type === 'milan');

function board(g, x, w, h) {
  x.fillStyle = '#5a3a22';
  x.fillRect(0, 0, w, h);
  x.fillStyle = '#23302b';
  x.fillRect(12, 12, w - 24, h - 24);
  x.strokeStyle = x.fillStyle = '#efe9d6';
  x.globalAlpha = 0.92;
  x.font = '900 40px Hra, sans-serif';
  x.textBaseline = 'top';
  x.fillText(T_.ucet, 30, 26);
  x.lineWidth = 3;
  x.beginPath();
  x.moveTo(30, 72);
  x.lineTo(250, 69);
  x.stroke();
  const l = (g.pubBill ||= []),
    s = l.reduce((a, q) => a + q.kc, 0);
  x.font = '700 27px Hra, sans-serif';
  l.slice(-4).forEach((q, i) => {
    x.fillText(q.n, 34, 84 + i * 32);
    x.textAlign = 'right';
    x.fillText(String(q.kc), w * 0.55, 84 + i * 32);
    x.textAlign = 'left';
  });
  x.textAlign = 'right';
  x.font = '900 54px Hra, sans-serif';
  const D = g.debt ? g.debt() : 0;
  if (D || s) x.fillText((D || s).toLocaleString('cs') + ' Kč', w - 32, h - 84);
  if (D) {
    x.font = '900 34px Hra, sans-serif';
    x.fillText(T_.dluh, w - 32, h - 128);
  }
  x.textAlign = 'left';
  x.globalAlpha = 1;
}

export function pubInit(g) {
  g.defRoom(room);
  g.defs.milan = { ...CAST.vendor, id: 'milan', belly: 1.0, hat: undefined, hair: { t: 'side', c: 0x5a4a3a }, top: { t: 'shirt', c: 0xf4f2ec }, bot: { t: 'pants', c: 0x2a2a30 } };
  const r = rng(44);
  for (let i = 0; i < 3; i++) g.defs['stamgast' + i] = randomWalker(r);
  // he stays behind the counter and keeps opposite to whoever came
  AI.milan = (n, dt) => {
    const c = g.at('hospoda', 'milan');
    let b = null,
      bd = 7;
    for (const e of g.ents) {
      const d = Math.hypot(e.pos.x - n.pos.x, e.pos.z - n.pos.z);
      if (d < bd) ((bd = d), (b = e));
    }
    const look = n.st === 'kouka';
    if (look && (n.koukT = (n.koukT || 0) - dt) < 0) n.st = 'idle';
    if (b && !look) {
      const x = Math.max(c.x - 1.6, Math.min(c.x + 0.7, b.pos.x));
      if (Math.abs(x - n.pos.x) > 0.5) return void n.go(x, c.z, 1.3, dt, 0.2);
    }
    n.v = 0;
    b ? n.face(b.pos.x, b.pos.z, dt) : (n.yaw = 0);
  };
  g.on('dvere', o => o.id === 'hospoda' && pubPeople(g));
  g.on('rozbito', o => {
    if (o.room !== 'hospoda') return;
    (g.pubBill ||= []).push({ n: o.name, kc: o.price });
    if (o.mine && o.price && g.debtAdd) g.debtAdd(o.price, o.name);
    if (g.room && g.room.id === 'hospoda') {
      const m = milan(g);
      setTimeout(() => {
        g.pubBoard && g.pubBoard.redraw();
        if (m) fx('krokT', { x: m.pos.x, z: m.pos.z, vol: 0.5 }); // chalk
      }, 900);
      if (!m) return;
      if (!g.pubSaid) {
        g.pubSaid = 1;
        setTimeout(() => m.say(T_.rozbil[0].replace('{co}', o.name).replace('{kc}', o.price), { force: 1 }), 650);
      } else if (g.simHost()) {
        m.st = 'kouka';
        m.koukT = 2.2;
      }
    }
  });
  g.on('hurt', o => {
    if (!o.n || o.n.type !== 'milan' || o.id !== 'vec') return;
    if (!g.pubEye) {
      g.pubEye = 1;
      setTimeout(() => o.n.say(T_.milanHit, { force: 1 }), 2600);
    }
  });
  g.on('pee', o => {
    if (!g.room || g.room.id !== 'hospoda' || !every('fikus', 120)) return;
    const m = milan(g);
    m && setTimeout(() => m.say(T_.kaluz, { force: 1 }), 700);
  });
  g.on('day', () => {
    // in the morning everything is repaired, and it stays on the board
    g.pubSaid = 0;
    used++;
    pubPeople(g);
  });
}
// the same people with the same numbers on every phone
export function pubPeople(g) {
  if (!g.rooms_.hospoda.dry) return;
  const put = (type, dk, spot, i, o = {}) => {
    if (g.npcs.some(n => n.i === i)) return;
    const p = g.at('hospoda', spot);
    g.spawn(type, dk, p.x, p.z, { yaw: p.yaw, ...o }, i, 1).r = 0;
  };
  put('milan', 'milan', 'milan', 1500);
  for (let k = 0; k < 3; k++) put('sit', 'stamgast' + k, 'stamgast' + k, 1501 + k, { beer: 1 });
}
