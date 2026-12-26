// GRILMISTR: a host nobody may refuse. Dinner, the plate that came back, the closed tent, the flight, one last sausage.
import * as T from 'three';
import { V3, clamp, lerp, damp, dampA, G } from '../actors.js';
import { Npc } from '../npc.js';
import { fx, sample, every } from '../audio.js';
import { sizzle } from './zvuk.js';
import * as P from './veci.js';

// ---------- all texts ----------
const TXT = {
  zve: 'Je navařeno. Pro dva.',
  kdo: 'Kdo nedojí, urazí kuchaře.',
  vratil: 'To se vrátilo?',
  pridal: 'Ještě nikdo si nepřidal.',
  lok: 'Ten lok jsem ti dlužil.',
  act: {
    zrat: 'ŽRÁT',
    krk: 'KRKNOUT',
    schovat: 'SCHOVAT',
    spot: ['DO KLOBOUKU', 'DO KOČÁRKU', 'DO DORTU'],
    zpatky: 'ZPÁTKY',
    talir: 'VZÍT TALÍŘ',
    vratit: 'VRÁTIT',
    kousat: 'KOUSAT',
    tahat: 'TAHAT',
    drzet: 'DRŽET',
    hasit: 'ČŮRAT',
    snist: 'SNÍST',
    parek: 'JEŠTĚ JEDNU',
  },
};

// phases
const JIDLO = 1,
  TICHO = 2,
  TMA = 3,
  LET = 4,
  KLESA = 5,
  POSLEDNI = 6,
  PROSBA = 7,
  KONEC = 8;

const TREES = 6, // taken trees = guests who ran away
  AROUND = 45; // his trees stand this near to the table

const C = { x: 366, z: 56 }; // his place on the meadow, the smoke is seen from Lojza's stall
const PLATE = { x: -0.15, y: P.TABLE.y, z: 0.05 };
const COOK = { x: 2.05, z: -1.05 };
const PUB = { x: -146, z: 76 }; // where he cooks when it is over
const SPOTS = [
  { x: -1.8, y: P.TABLE.y + 0.3, z: -0.18 }, // top hat the groom left behind
  { x: -3.7, y: 0.72, z: 0.95 }, // pram
  { x: -2.45, y: P.TABLE.y + 0.4, z: 0.1 }, // cake
];
const FAT = 1; // fatter than this he does not fly
const CAP = 4,
  TOWER = 17;
const LOOKS = [6.5, 5, 7, 4.5, 6]; // seconds between two looks, always the same order
const PATH = [
  [360, 72],
  [338, 72],
  [318, 74],
  [303, 79],
  [300, 92],
  [318, 95],
  [338, 90],
  [358, 82],
  [376, 74],
];
const hyp = Math.hypot,
  V = V3();

let api,
  g0,
  S = null; // everything drawn: one stage per phone

// ---------- places ----------
const floorY = (lx, lz) => S.p.y + P.FLOOR + lx * S.p.tx + lz * S.p.tz;
const wx = lx => S.p.x + lx,
  wz = lz => S.p.z + lz;
const local = e => ({ x: e.pos.x - S.p.x, z: e.pos.z - S.p.z });
const dist = (e, q) => hyp(e.pos.x - wx(q.x), e.pos.z - wz(q.z));
const inside = (e, m = 0) => Math.abs(e.pos.x - S.p.x) < P.HALF.x + m && Math.abs(e.pos.z - S.p.z) < P.HALF.z + m;
const flying = z => !!z && (z.ph === LET || z.ph === KLESA);
const world = (q, dy = 0) => V3(wx(q.x), floorY(q.x, q.z) + (q.y || 0) + dy, wz(q.z));

// keeps a body out of the table and the grill
function solid(e, lx, lz) {
  for (const b of [P.TABLE, P.GRILL]) {
    const dx = lx - b.x,
      dz = lz - b.z,
      ox = b.hx + 0.28 - Math.abs(dx),
      oz = b.hz + 0.28 - Math.abs(dz);
    if (ox > 0 && oz > 0) {
      if (ox < oz) lx += ox * (Math.sign(dx) || 1);
      else lz += oz * (Math.sign(dz) || 1);
    }
  }
  return [lx, lz];
}

// ---------- building ----------
function build(g) {
  const s = { p: { x: C.x, y: 0, z: C.z, tx: 0, tz: 0, alt: 0 }, w: 0, smoke: 0, roof: 0, fall: 0, fly: [], said: {}, home: 1 };
  S = s;
  let top = -1e9;
  for (let a = -4; a <= 4; a += 2) for (let b = -3; b <= 3; b += 1.5) top = Math.max(top, g.W.height(C.x + a, C.z + b));
  s.p.y = s.y0 = top + 0.01;
  const G_ = (s.grp = new T.Group());
  G_.rotation.order = 'YXZ';
  const add = (m, x = 0, y = 0, z = 0) => {
    m.position.set(x, y, z);
    G_.add(m);
    return m;
  };
  add(P.floor());
  add(P.table());
  s.cake = add(P.cake(), SPOTS[2].x, P.TABLE.y, SPOTS[2].z);
  s.pram = add(P.pram(), SPOTS[1].x, 0, SPOTS[1].z);
  s.pram.rotation.y = 0.5;
  s.plate = add(P.plateMesh(), PLATE.x, PLATE.y, PLATE.z);
  s.gr = add(P.grillMesh(), P.GRILL.x, 0, P.GRILL.z);
  s.back = P.grillMesh();
  s.back.scale.setScalar(0.55);
  s.back.visible = false;
  s.flame = add(P.flame(), P.GRILL.x, 0.56, P.GRILL.z);
  s.dome = add(P.roof(), 0, 2.72, 0);
  s.walls = [
    [0, 2.7, -3.28, 0, 1],
    [0, 2.7, 3.28, 0, 1],
    [-4.5, 2.7, 0, Math.PI / 2, 0],
    [4.5, 2.7, 0, Math.PI / 2, 0],
  ].map(([x, y, z, r, long]) => {
    const m = add(P.wall(long), x, y, z);
    m.rotation.y = r;
    return m;
  });
  s.pegs = P.PEGS.map(([x, z], i) => {
    const m = add(P.peg(), x, 0, z);
    m.rotation.y = [2.4, -2.4, -0.8, 0.8][i];
    return m;
  });
  g.scene.add(G_);
  s.hat = P.hat();
  s.sp = P.spatula();
  s.rope = P.rope();
  s.stake = P.peg();
  s.rope.visible = s.stake.visible = false;
  s.held = P.sausages(90);
  s.puffs = P.puffs(46);
  g.scene.add(s.back, s.hat, s.sp, s.rope, s.stake, s.held.m, s.puffs.m);
  s.r = V3(C.x, 0, C.z + 5);
  s.pf = Array.from({ length: 46 }, (_, i) => {
    const a = i * 2.399,
      r = Math.sqrt((i + 0.5) / 46);
    return [Math.sin(a) * r * 4.1, 1.32 + ((i * 7) % 5) * 0.3, Math.cos(a) * r * 2.9, 0.5 + ((i * 13) % 7) * 0.05, i];
  });
  const d = (s.fog = document.createElement('div'));
  d.style.cssText = 'position:absolute;inset:0;pointer-events:none;opacity:0;visibility:hidden';
  g.ui.root.prepend(d);
}

const guest = (seed, sex, skin, wide, hair, top, bot) => ({ id: 'npc', name: 'host', sex, seed, skin, wide, nose: 1.1, hair, top, bot, shoes: 0x2a2526 });
// six guests, too polite to leave since the wedding. The last one in the list is the first who dares to run
const GUESTS = [
  {
    id: 'npc',
    name: 'ženich',
    sex: 'm',
    seed: 11,
    skin: 0xe0a57e,
    wide: 0.86,
    nose: 1.5,
    hair: { t: 'side', c: 0x4a3524 },
    beard: 'must',
    top: { t: 'blazer', c: 0x24242c, shirt: 0xf6f3ea },
    bot: { t: 'pants', c: 0x24242c },
    shoes: 0x18181c,
  },
  {
    id: 'npc',
    name: 'nevěsta',
    sex: 'f',
    seed: 12,
    skin: 0xeec4a6,
    wide: 1,
    nose: 0.9,
    hair: { t: 'bun', c: 0xc29a55, c2: 0xe0bd7a },
    top: { t: 'shirt', c: 0xfaf7f0 },
    bot: { t: 'skirt', c: 0xfaf7f0 },
    shoes: 0xfaf7f0,
    socks: 0xfaf7f0,
  },
  guest(13, 'f', 0xe8b795, 0.95, { t: 'bun', c: 0x8d8a86 }, { t: 'shirt', c: 0x7c5aa0 }, { t: 'skirt', c: 0x4b3766 }),
  guest(14, 'm', 0xd99a78, 1.25, { t: 'side', c: 0x6b5138 }, { t: 'blazer', c: 0x3f5b46, shirt: 0xf1e6c8 }, { t: 'pants', c: 0x39352f }),
  guest(15, 'm', 0xe6b08c, 1.05, { t: 'side', c: 0xb8b2a8 }, { t: 'blazer', c: 0x6a4030, shirt: 0xe9eef2 }, { t: 'pants', c: 0x2f3440 }),
  guest(16, 'f', 0xf0c6a8, 0.9, { t: 'bun', c: 0x5c2f1e }, { t: 'shirt', c: 0xd8693f }, { t: 'skirt', c: 0x314a6b }),
];

// ---------- the cook himself, only on the host ----------
function brain(n, dt, g) {
  const z = api.z && api.z.id === 'gril' ? api.z : null;
  n.mad = 0;
  if (!z) {
    if (n.beat) return walkToPub(n, dt, g);
    const t = { x: wx(COOK.x), z: wz(COOK.z) };
    if (hyp(n.pos.x - t.x, n.pos.z - t.z) > 0.5) move(n, t.x, t.z, 1.6, dt);
    else {
      n.v = damp(n.v, 0, 8, dt);
      n.yaw = dampA(n.yaw, Math.PI, 5, dt);
    }
    // nobody sits here any more: he rings a spoon on a pot
    if (S.trees >= TREES && g.ents.some(e => e.dist(n) < 30) && every('gzvon', 8)) {
      api.ev(g, 'zvon', { id: 'gril' });
      setTimeout(() => !api.z && say('zve'), 900);
    }
    return true;
  }
  const L = { x: n.pos.x - S.p.x, z: n.pos.z - S.p.z };
  if (z.ph === JIDLO) {
    move(n, wx(COOK.x), wz(COOK.z), 2, dt, 0.25);
    const c = z.plb && api.body(g, z.plb);
    const to = z.lk === 2 ? (c ? Math.atan2(c.pos.x - n.pos.x, c.pos.z - n.pos.z) : Math.atan2(PLATE.x - COOK.x, PLATE.z + 0.6 - COOK.z)) : Math.PI;
    if (n.v < 0.3) n.yaw = dampA(n.yaw, to, z.lk === 2 ? 11 : 6, dt);
  } else if (z.ph === TICHO) {
    n.v = 0;
    n.yaw = dampA(n.yaw, 0.15, 3, dt);
  } else if (z.ph === TMA) {
    if (z.cd > 0) n.v = damp(n.v, 0, 6, dt);
    else if (z.n) {
      if (move(n, wx(z.n[0]), wz(z.n[1]), 1.9, dt, 0.5)) z.n = null;
    } else {
      // nothing to hear: he walks around and around the table
      const a = z.t * 0.35;
      move(n, wx(-0.6 + Math.sin(a) * 3), wz(Math.cos(a) * 1.9), 1, dt, 0.3);
    }
  } else if (flying(z)) {
    if (z.gd > 0) {
      // slides to the lower edge
      const u = hyp(S.p.tx, S.p.tz) || 1;
      L.x = clamp(L.x - (S.p.tx / u) * 3.6 * dt, -P.HALF.x + 0.3, P.HALF.x - 0.3);
      L.z = clamp(L.z - (S.p.tz / u) * 3.6 * dt, -P.HALF.z + 0.3, P.HALF.z - 0.3);
      [L.x, L.z] = solid(n, L.x, L.z);
      n.v = 0;
    } else {
      const dx = COOK.x - L.x,
        dz = COOK.z - L.z,
        d = hyp(dx, dz);
      if (d > 0.15) {
        L.x += (dx / d) * Math.min(d, 1.7 * dt);
        L.z += (dz / d) * Math.min(d, 1.7 * dt);
        n.yaw = dampA(n.yaw, Math.atan2(dx, dz), 8, dt);
        n.v = 1.7;
      } else {
        n.v = 0;
        n.yaw = dampA(n.yaw, Math.PI, 6, dt);
      }
      z.at = d < 0.6 ? 1 : 0;
    }
    n.pos.x = wx(L.x);
    n.pos.z = wz(L.z);
    return true;
  } else if (z.ph >= POSLEDNI) {
    const seat = { x: PLATE.x + 1.75, z: 0.25 };
    if (move(n, wx(seat.x), wz(seat.z), 1.4, dt, 0.25)) n.yaw = dampA(n.yaw, -Math.PI / 2 + 0.35, 4, dt);
  }
  return true;
}
// beaten: he lies a while, then carries the smoking grill across the whole park to the pub
function walkToPub(n, dt, g) {
  if (!S.lie) {
    // came back to a park where it already happened
    n.pos.set(PUB.x, 0, PUB.z);
    S.lie = -1;
    S.way = [];
  }
  n.down = 0;
  if (g.time < S.lie) {
    n.v = 0;
    return true;
  }
  if (!S.way) {
    const W = g.W;
    S.way = W.route(W.nearest(n.pos.x, n.pos.z), W.nearest(PUB.x, PUB.z)).map(i => ({ x: W.nodes[i].x, z: W.nodes[i].z }));
    S.way.push(PUB);
  }
  const q = S.way[0];
  if (q) {
    if (n.go(q.x, q.z, 1.7, dt, 1)) {
      S.way.shift();
      if (!S.way.length) api.ev(g, 'dosel', { id: 'gril' });
    }
    n.pos.x += Math.sin(n.yaw) * n.v * dt;
    n.pos.z += Math.cos(n.yaw) * n.v * dt;
    g.W.collide(n.pos, 0.4);
  } else {
    n.v = damp(n.v, 0, 6, dt);
    if (g.me.dist(n) < 6) n.face(g.me.pos.x, g.me.pos.z, dt, 3);
  }
  return true;
}
// how many of his trees are ours: munice tells it exactly, alone we count the marks around the table
function countTrees(g) {
  let k = 0;
  // munice counts his ten trees exactly, the marks are only for a park without them
  if (g.terrOf) k = Math.max(k, g.terrOf(C.x).n);
  else if (g.marks_)
    for (const c of g.marks_.keys()) {
      const [x, z] = c.split(',');
      if (hyp(x - C.x, z - C.z) < AROUND) k++;
    }
  k = Math.max(k, S.mun || 0);
  const m = g.md('alfy');
  if (k > (m.st || 0)) {
    m.st = k;
    g.save();
  }
  return m.st || 0;
}
// moves a person inside the tent, around the table and the grill
function move(n, x, z, sp, dt, stop = 0.35) {
  const r = n.go(x, z, sp, dt, stop);
  n.pos.x += Math.sin(n.yaw) * n.v * dt;
  n.pos.z += Math.cos(n.yaw) * n.v * dt;
  const [a, b] = solid(n, n.pos.x - S.p.x, n.pos.z - S.p.z);
  n.pos.x = wx(a);
  n.pos.z = wz(b);
  return r;
}

// ---------- helpers for all phones ----------
const say = k => {
  // a line is said once per evening, the second time there is only a look
  if (S.said[k]) return;
  S.said[k] = 1;
  api.ev(g0, 'rec', { k, id: 'gril' });
};
function fly(a, b, n, o = {}) {
  for (let i = 0; i < n; i++) S.fly.push({ a: a.clone(), b, t: -i * 0.11, d: o.d || 0.75, h: (o.h || 1.5) + (i % 3) * 0.25, hit: o.hit });
}
const addFood = (g, z, n, from) => {
  z.add.push([0.75, n]);
  api.ev(g, 'hod', { n, from });
};
const noise = (z, x, zz) => {
  z.n = [x - S.p.x, zz - S.p.z];
};
const pal = (g, z, kind) => api.bodies(g, kind);

const show = {
  id: 'gril',
  done: g => (g.team0.tags || []).includes('gril'),
  centre: z => (z.ph >= LET ? { x: z.x, z: z.z } : C),
  still: z => z.ph === TICHO,

  init(g, a) {
    api = a;
    g0 = g;
    build(g);
    const n = (S.n = g.npcs.find(q => q.type === 'boss' && q.b.id === 'gril'));
    n.show = 1;
    n.pos.set(wx(COOK.x), 0, wz(COOK.z));
    n.home.set(C.x, 0, C.z);
    n.yaw = Math.PI;
    n.ov = brain;
    S.guests = GUESTS.map((d, i) => {
      const [x, z, yaw] = P.SEATS[i],
        q = new Npc(g, 'sit', d, C.x + x, C.z + z, { yaw });
      q.i = 990001 + i;
      q.yaw = q.o.yaw;
      q.r = 0;
      q.lx = x;
      q.lz = z;
      q.k = i;
      g.npcs.push(q);
      return q;
    });
    // people standing on the floor are drawn at its height, also when it flies
    for (const q of [n, ...S.guests]) {
      const r0 = q.render;
      q.render = (dt, near) => (inside(q, 0.2) ? onFloor(q, () => r0.call(q, dt, near)) : r0.call(q, dt, near));
    }
    // in the theatre nobody dissolves in front of the camera, and the nose is busy with the sausages
    const see = g.seeThrough,
      smell = g.scent;
    g.seeThrough = dt => {
      if (S.cm && api.z) for (const q of [...g.ents, ...g.npcs]) q.a && (q.a.mesh.material.uniforms.uFade.value = 1);
      else see.call(g, dt);
    };
    g.scent = dt => {
      if (!api.z || !g.mode) return smell.call(g, dt);
      const say = g.nose;
      g.nose = () => null;
      smell.call(g, dt);
      g.nose = say;
    };
    const p0 = g.pose;
    g.pose = (e, dt) => {
      const up = e.x.up || (!e.x.up && inside(e, -0.05) && S.p.alt < 0.4 && !(e.air > 0.05));
      const pull = e.x.lano && e.kind === 'owner' ? ropeIn(e) : null;
      if (up) onFloor(e, () => p0.call(g, e, dt), e.x.up);
      else p0.call(g, e, dt);
      pull && pull();
    };
  },

  invite: () => null,
  // beaten, he cooks for you for ever
  after(g, e) {
    if (g.time < S.lie || e.dist(S.n) > 2.4 || (S.free || 0) > g.time) return null;
    return {
      i: '🌭',
      n: TXT.act.parek,
      pri: 6,
      f: () => {
        S.free = g.time + 25;
        const t = g.team0;
        t.inv.parek = (t.inv.parek || 0) + 1;
        fly(S.back.position, () => e.a.headTop(V3()), 1, { h: 1.2 });
        sample('mlask', { x: e.pos.x, z: e.pos.z });
        g.save();
        g.sendTeam(t);
      },
    };
  },

  start(g) {
    const z = { ph: JIDLO, t: 0, F: 12, h: [0, 0, 0], lk: 0, lt: 4.5, li: 0, k: [0, 0, 0, 0], x: C.x, z: C.z, y: S.y0, tx: 0, tz: 0, ht: 1, gd: 0, hl: 0, w: 0, rx: C.x, rz: C.z + 5, add: [], plb: 0 };
    api.ev(g, 'start', { id: 'gril' });
    return z;
  },
  reset(g) {
    api.ev(g, 'zpet', { id: 'gril' });
  },

  // ------------------------------------------------------------ rules, computed by the host
  host(g, z, dt) {
    z.t += dt;
    const to = ph => {
      z.ph = ph;
      z.t = 0;
    };
    for (const q of S.guests) q.cool = Math.max(q.cool, 3);
    for (const a of z.add) if ((a[0] -= dt) <= 0) z.F += a[1];
    z.add = z.add.filter(a => a[0] > 0);

    if (z.ph === JIDLO) {
      if (z.F >= TOWER) {
        z.F = 9;
        z.add = [];
        z.lk = 0;
        z.lt = 6;
        api.ev(g, 'zaval');
        return;
      }
      z.lt -= dt;
      if (z.lk === 0) {
        if (z.F <= 0 && !z.add.length && !z.pl) {
          z.pl = 1;
          z.lt = Math.max(z.lt, 4);
          api.ev(g, 'prazdno');
        }
        if (z.lt <= 0) {
          z.lk = 1;
          z.lt = 1.25;
        }
      } else if (z.lk === 1) {
        if (z.lt <= 0) {
          z.lk = 2;
          z.lt = 1.7;
          z.ck = 0;
          api.ev(g, 'koukl');
        }
      } else {
        if (z.plb) {
          // somebody carries an empty plate towards him. He has never seen that
          z.lt = 1;
          const b = api.body(g, z.plb);
          if (!b || !b.x.tl) z.plb = 0;
          return;
        }
        if (z.F > 0 && z.lt < 1.1) say('kdo');
        const thief = z.lt < 1.4 && !z.ck && pal(g, z, 'owner').find(e => e.x.nj && e.down <= 0);
        if (thief) {
          z.ck = 1;
          api.ev(g, 'plac', { b: api.key(thief) });
          addFood(g, z, 3, 1);
        }
        if (z.lt <= 0) {
          const fed = pal(g, z, 'dog').some(e => e.x.zr);
          if (z.F <= 0 && !z.add.length) {
            addFood(g, z, Math.max(3, 6 - (z.rf = (z.rf || 0) + 1)), 1);
            z.pl = 0;
          } else if (!z.ck) addFood(g, z, fed ? 1 : 3, 1);
          z.lk = 0;
          z.lt = LOOKS[z.li++ % LOOKS.length];
        }
      }
    } else if (z.ph === TICHO) {
      if (z.t > 1) say('vratil');
      if (z.t > 2.6) z.w = 1;
      if (z.t > 3.9) {
        to(TMA);
        z.cd = 2;
      }
    } else if (z.ph === TMA) {
      z.cd = Math.max(0, (z.cd || 0) - dt);
      const dogs = pal(g, z, 'dog'),
        own = pal(g, z, 'owner');
      for (let i = 0; i < 4; i++) {
        if (z.k[i] >= 1) continue;
        const d = dogs.find(e => e.x.hr === i + 1),
          o = own.find(e => e.x.th === i + 1);
        if (d && o) {
          z.k[i] += dt / 1.7;
          noise(z, wx(P.PEGS[i][0]), wz(P.PEGS[i][1]));
          if (z.k[i] >= 1) {
            z.k[i] = 1;
            api.ev(g, 'kolik', { i });
            z.cd = 1;
          }
        } else {
          // the dog let go while the owner was pulling with all his weight
          if (o && z.kd === i + 1) api.ev(g, 'pustil', { b: api.key(o), i });
          z.k[i] = Math.max(0, z.k[i] - dt * 0.12);
        }
        if (d && o) z.kd = i + 1;
        else if (z.kd === i + 1) z.kd = 0;
      }
      if (z.k.every(k => k >= 1)) {
        this.launch(g, z, 0);
        return;
      }
      if (z.cd <= 0) {
        const n = S.n,
          v = [...dogs, ...own].find(e => e.dist(n) < 0.95 && e.down <= 0 && inside(e) && (z.sat || {})[api.key(e)] !== 1);
        if (v) {
          (z.sat = {})[api.key(v)] = 1;
          setTimeout(() => z.sat && delete z.sat[api.key(v)], 5000);
          z.cd = 2.6;
          z.n = null;
          api.ev(g, 'sednout', { b: api.key(v) });
        }
      }
    } else if (flying(z)) this.flight(g, z, dt, to);
    else if (z.ph === POSLEDNI) z.F = 1;
    if (z.ph === KONEC) {
      if (z.t > 1.5) say('pridal');
      if (z.t > 4 && !z.be) {
        z.be = 1;
        api.ev(g, 'pivo');
      }
      if (z.t > 5.2) say('lok');
      if (z.t > 8) {
        api.ev(g, 'lehl', { id: 'gril' });
        api.stop(g);
      }
    }
  },

  // the third phase from its beginning: something was too full, too empty or too late
  launch(g, z, re) {
    Object.assign(z, { ph: LET, t: 0, h: 0, ht: 1, hl: 0, gd: 0, gu: 0, at: 0, kt: 0, lo: 0, su: 0, od: 0, wp: 0, vx: 0, vz: 0, x: C.x, z: C.z, y: S.y0, tx: 0, tz: 0, rx: C.x, rz: C.z + 5 });
    z.gy = undefined;
    S.n.pos.x = C.x + COOK.x;
    S.n.pos.z = C.z + COOK.z;
    api.ev(g, 'vzlet', { re });
  },

  flight(g, z, dt, to) {
    const own = pal(g, z, 'owner'),
      hold = own.filter(e => e.x.lano),
      dogs = pal(g, z, 'dog').filter(e => e.x.up),
      ho = hold.length > 0,
      fat = dogs.some(e => e.fat > FAT); // a tent cannot lift such a dog, it only hops with him
    if (z.ph === LET) {
      z.lo = ho ? 0 : (z.lo || 0) + dt;
      z.su = dogs.some(e => e.x.su) ? (z.su || 0) + dt : 0;
      // nobody holds the rope: the owner stands on the meadow and watches his dog leave
      if (!z.od && z.t > 6 && z.lo > 10 && z.gd <= 0 && !fat) z.od = 4;
      if (z.od) {
        z.od -= dt;
        if (z.od <= 0) return this.launch(g, z, 1);
      } else if (z.su > 1.3) return this.launch(g, z, 1);
    }
    z.hl = ho ? z.hl + dt : Math.max(0, z.hl - dt * 2.5);
    const dx = z.rx - z.x,
      dz = z.rz - z.z,
      d = hyp(dx, dz) || 1,
      ux = dx / d,
      uz = dz / d;
    // the floor leans towards whoever hangs on the rope
    const lean = ho && !fat ? Math.min(1, z.hl / 0.7) * 0.27 : 0,
      sw = Math.sin(z.t * 0.9) * 0.03;
    z.tx = damp(z.tx, -ux * lean + sw, 5, dt);
    z.tz = damp(z.tz, -uz * lean + sw * 0.6, 5, dt);
    z.gd = Math.max(0, z.gd - dt);
    if (z.ph === LET) {
      if (z.hl > 0.75 && z.gd <= 0 && !z.gu && !fat) {
        z.gd = 3.8;
        z.gu = 1;
        z.at = 0;
        api.ev(g, 'sjel');
      }
      if (!ho && z.gd <= 0) z.gu = 0;
      const pee = dogs.filter(e => e.x.cu);
      if (z.gd <= 0 && z.at) {
        z.ht = Math.min(1, z.ht + dt * 0.02);
        z.kt = pee.length ? (z.kt || 0) + dt : 0;
        if (z.kt > 0.6) {
          z.kt = 0;
          api.ev(g, 'kop', { b: api.key(pee[0]) });
        }
      }
      if (pee.length) z.ht -= dt * (pee.length > 1 ? 0.2 : 0.14);
      if (z.ht <= 0) {
        z.ht = 0;
        to(KLESA);
        api.ev(g, 'zhaslo');
      }
    }
    // height
    const H = z.ph !== LET ? 0 : z.od ? 30 : fat ? 0.25 + 0.25 * Math.sin(z.t * 5) : 2.1 + 4.6 * z.ht - (ho ? 1 : 0),
      up = clamp(H - z.h, -1.5, z.od ? 5 : z.t < 3 && z.ph === LET ? 2.4 : 0.9);
    z.h = Math.max(0, z.h + up * dt);
    // wind
    let far = 99;
    for (const e of own) far = Math.min(far, hyp(e.pos.x - z.rx, e.pos.z - z.rz));
    const sp = z.od ? 7 : fat ? 0.5 : z.ph === KLESA ? clamp(z.h) * 1.6 : z.t < 2 ? 0.4 : ho ? 3.3 : far > 7 ? 1 : 2.8;
    const q = PATH[z.wp || 0],
      ax = q[0] - z.x,
      az = q[1] - z.z,
      a = hyp(ax, az) || 1;
    if (a < 4) z.wp = ((z.wp || 0) + 1) % PATH.length;
    z.vx = damp(z.vx || 0, (ax / a) * sp, 1.6, dt);
    z.vz = damp(z.vz || 0, (az / a) * sp, 1.6, dt);
    z.x += z.vx * dt;
    z.z += z.vz * dt;
    const gy = g.W.height(z.x, z.z);
    z.gy = damp(z.gy ?? gy, gy, 2.5, dt);
    z.y = z.gy + z.h + 0.05;
    // the end of the rope drags behind on the ground
    const L = ho ? 5.2 : 4.4;
    if (d > L && !z.od) {
      z.rx = z.x + ux * L;
      z.rz = z.z + uz * L;
    }
    if (z.ph === KLESA && z.h < 0.05) {
      to(POSLEDNI);
      const W = g.W;
      z.tx = (W.height(z.x + 3, z.z) - W.height(z.x - 3, z.z)) / 6;
      z.tz = (W.height(z.x, z.z + 2.5) - W.height(z.x, z.z - 2.5)) / 5;
      let m = -9;
      for (let i = -4; i <= 4; i += 2) for (let j = -3; j <= 3; j += 1.5) m = Math.max(m, W.height(z.x + i, z.z + j) - i * z.tx - j * z.tz);
      z.y = m + 0.01;
      z.gd = 0;
      z.F = 1;
      api.ev(g, 'dosedl');
    }
  },

  // ------------------------------------------------------------ what players ask for, answered by the host
  cmd: {
    snez(g, z) {
      if (z.ph === JIDLO && z.F > 0) z.F--;
    },
    vezmi(g, z) {
      if (z.ph === JIDLO && z.F > 0) z.F--;
    },
    zpatky(g, z) {
      if (z.ph === JIDLO) z.F++;
    },
    schovej(g, z, o) {
      if (z.ph !== JIDLO) return;
      if (++z.h[o.i] > CAP) {
        z.h[o.i] = 0;
        z.add.push([0.8, CAP + 1]);
        api.ev(g, 'pretek', { i: o.i });
        if (z.lk === 0) {
          z.lk = 1;
          z.lt = 0.5;
        }
      }
    },
    talir(g, z, o) {
      if (z.ph !== JIDLO || z.plb || !z.pl) return;
      z.plb = o.b;
    },
    vratit(g, z) {
      if (z.ph !== JIDLO || !z.plb) return;
      z.plb = 0;
      z.pl = 0;
      z.F = 0;
      z.add = [];
      z.ph = TICHO;
      z.t = 0;
      z.lk = 2;
      api.ev(g, 'vraceno');
    },
    hluk(g, z, o) {
      if (z.ph === JIDLO && z.lk === 0 && o.krk) {
        // a burp is the highest praise, he has to look who it was
        z.lk = 1;
        z.lt = 0.35;
      }
      if (z.ph === TMA) noise(z, o.x, o.z);
    },
    posledni(g, z) {
      if (z.ph !== POSLEDNI) return;
      z.F = 0;
      z.ph = PROSBA;
      z.t = 0;
      api.ev(g, 'snedl');
    },
    jeste(g, z, o) {
      if (z.ph !== PROSBA) return;
      z.ph = KONEC;
      z.t = 0;
      api.ev(g, 'konec', { b: o.b });
    },
  },

  // ------------------------------------------------------------ moments everybody sees
  ev: {
    start(g) {
      S.fly = [];
      S.over = 0;
      fx('cink', { x: C.x, z: C.z, vol: 0.6 });
      for (const e of [g.team0.owner, g.team0.dog]) if (e.mine) for (const k of ['nj', 'tl', 'up']) delete e.x[k];
    },
    rec(g, z, o) {
      S.said[o.k] = 1;
      S.n.a && S.n.say(TXT[o.k], { force: 1 });
    },
    hod(g, z, o) {
      const from = o.from ? world({ ...P.GRILL, y: 0.7 }) : world(SPOTS[0]);
      fly(from, () => world(PLATE, 0.1), o.n, { h: 1.9, hit: 1 });
      if (S.n.a) S.n.a.do('bark', 0.4);
      fx('svist', { x: from.x, z: from.z, vol: 0.4 });
    },
    koukl(g) {
      fx('mince', { x: S.n.pos.x, z: S.n.pos.z, vol: 0.35 });
      S.glint = 0.5;
    },
    prazdno(g) {
      const p = world(PLATE, 0.1);
      fx('cink', { x: p.x, z: p.z, vol: 0.7 });
      g.parts.burst(p, 10, [1, 0.95, 0.7], { v: 0.9, up: 1.8, s: 0.022, glow: 1.5 });
    },
    plac(g, z, o) {
      const e = api.body(g, o.b);
      if (!e) return;
      const p = e.a.headTop(V3());
      fx('plesk', { x: p.x, z: p.z });
      sample('plech', { x: p.x, z: p.z, vol: 0.5, rate: 1.4 });
      fly(world({ ...P.GRILL, y: 0.7 }), () => p, 1, { d: 0.35, h: 0.4 });
      g.parts.burst(p, 8, [0.6, 0.2, 0.1], { v: 2, up: 2 });
      if (!e.mine) return;
      delete e.x.nj;
      g.fall(e, 1.1, -3, 1.5);
      g.shake(0.3, e);
    },
    krk(g, z, o) {
      const e = api.body(g, o.b);
      if (!e) return;
      const p = e.a.mouth(V3());
      fx('krk', { x: p.x, z: p.z, vol: 1 });
      for (let i = 0; i < 9; i++) g.parts.add(p.x, p.y, p.z, Math.sin(e.yaw) * (1 + i * 0.3), 0.5, Math.cos(e.yaw) * (1 + i * 0.3), { c: [0.75, 0.85, 0.45], s: 0.05, grow: 0.3, g: -0.3, drag: 1.5, d: 0.8 });
      S.gust = 1;
    },
    pretek(g, z, o) {
      const p = world(SPOTS[o.i], 0.2);
      fx('prask', { x: p.x, z: p.z });
      fx('boing', { x: p.x, z: p.z });
      S.pop = [o.i, 0.9];
      fly(p, () => world(PLATE, 0.1), CAP + 1, { h: 2.2, hit: 1 });
    },
    zaval(g) {
      const p = world(PLATE, 0.5);
      fx('drzka', { x: p.x, z: p.z });
      g.shake(0.4);
      const l = api.bodies(g).filter(e => inside(e));
      for (let i = 0; i < 14; i++) {
        const e = l[i % l.length];
        fly(p, () => (e ? e.a.headTop(V3()) : p), 1, { d: 0.5, h: 0.9 });
      }
      for (const e of api.mine(g)) if (inside(e)) g.fall(e, 2.2, 0, 1.5);
    },
    vraceno(g) {
      for (const e of api.mine(g)) {
        delete e.x.tl;
        delete e.x.nj;
      }
      S.fly = [];
      sample('plech', { x: S.n.pos.x, z: S.n.pos.z, vol: 0.8 });
      if (!g.team0.on) g.setLeash(g.team0, true, 1);
    },
    kolik(g, z, o) {
      const q = P.PEGS[o.i],
        p = world({ x: q[0], z: q[1], y: 0.4 });
      fx('prask', { x: p.x, z: p.z });
      fx('boing', { x: p.x, z: p.z, vol: 0.6 });
      g.parts.burst(p, 12, [0.6, 0.45, 0.25], { v: 2.4, up: 3 });
      g.shake(0.25);
      // both fly backwards
      for (const e of api.mine(g)) if (e.dist(p) < 3.6) g.fall(e, 0.9, -Math.sign(q[0]) * 3.5, -Math.sign(q[1]) * 1.6);
    },
    pustil(g, z, o) {
      const e = api.body(g, o.b),
        q = P.PEGS[o.i];
      if (e && e.mine) g.fall(e, 1, -Math.sign(q[0]) * 3, -Math.sign(q[1]) * 2);
    },
    sednout(g, z, o) {
      const e = api.body(g, o.b);
      if (!e) return;
      fx('svist', { x: e.pos.x, z: e.pos.z });
      sample('mlask', { x: e.pos.x, z: e.pos.z, rate: 0.8 });
      fly(world({ ...P.GRILL, y: 0.7 }), () => e.a.headTop(V3()), 2, { d: 0.6, h: 0.8 });
      if (!e.mine) return;
      // carried back to the table by the scruff of the neck
      e.tw = { x: PLATE.x + (e.kind === 'dog' ? 0.85 : 0.2), z: e.kind === 'dog' ? 0.5 : 0.95, t: 0.45 };
      if (e.kind === 'dog') e.fat = Math.min(1.6, e.fat + 0.25);
      g.fall(e, 1.3);
    },
    vzlet(g, z, o) {
      if (o.re) g.fxv.fade = 0;
      Object.assign(S.p, { x: C.x, y: S.y0, z: C.z });
      S.r.set(C.x, 0, C.z + 5);
      fx('start', { x: C.x, z: C.z });
      sample('vitr', { vol: 0.9, rate: 1.6 });
      g.shake(0.5);
      for (let i = 0; i < 26; i++) {
        const a = i * 0.24;
        g.parts.add(C.x + Math.sin(a) * 4.6, S.y0 + 0.2, C.z + Math.cos(a) * 3.4, Math.sin(a) * 3, 0.8, Math.cos(a) * 3, { c: [0.62, 0.6, 0.56], s: 0.3, grow: 0.9, g: -0.2, drag: 1.6, d: 1.6 });
      }
      for (const e of api.mine(g)) {
        const t = e.team;
        if (t.on) g.setLeash(t, false, 1);
        if (e.kind === 'dog') {
          // he still holds the tent in his teeth
          e.x.up = 1;
          e.dz = 0;
          // the second time he has drunk the gravy
          if (o.re) e.pee = 1;
          const l = o.re ? { x: 0, z: 1 } : local(e);
          e.pos.x = wx(clamp(l.x, -3.6, 1.6));
          e.pos.z = wz(clamp(l.z, -2.4, 2.4));
        } else {
          e.pos.x = wx(-0.5 + (g.teams.indexOf(t) % 3));
          e.pos.z = wz(P.HALF.z + 1.3);
          g.fall(e, 1.1, 0, 3);
        }
      }
    },
    sjel(g) {
      const n = S.n;
      n.fall(3.4, 0, 0);
      fx('smyk', { x: n.pos.x, z: n.pos.z });
      sample('plech', { x: n.pos.x, z: n.pos.z, vol: 0.6 });
      // who had one leg up goes too
      for (const e of api.mine(g)) if (e.x.up && e.x.cu) g.fall(e, 1);
    },
    kop(g, z, o) {
      const e = api.body(g, o.b);
      if (S.n.a) S.n.a.do('bark', 0.5);
      if (!e) return;
      fx('drzka', { x: e.pos.x, z: e.pos.z });
      if (!e.mine) return;
      // over the edge: he hangs there by his teeth and climbs back
      e.dz = 1.7;
      g.fall(e, 0.6);
      g.shake(0.35, e);
    },
    zhaslo(g) {
      const p = world({ ...P.GRILL, y: 0.6 });
      fx('plesk', { x: p.x, z: p.z });
      fx('krk', { x: p.x, z: p.z, p: 1, vol: 0.4 });
      for (let i = 0; i < 16; i++) g.parts.add(p.x, p.y, p.z, (i % 5) * 0.3 - 0.6, 1.4 + (i % 3) * 0.4, (i % 4) * 0.3 - 0.4, { c: [0.9, 0.9, 0.88], s: 0.14, grow: 0.7, g: -0.4, drag: 1, d: 1.6 });
    },
    dosedl(g) {
      fx('drzka', { x: S.p.x, z: S.p.z });
      sample('plech', { x: S.p.x, z: S.p.z, vol: 0.8 });
      g.shake(0.5);
      for (let i = 0; i < 24; i++) {
        const a = i * 0.262;
        g.parts.add(S.p.x + Math.sin(a) * 4.4, S.p.y + 0.1, S.p.z + Math.cos(a) * 3.2, Math.sin(a) * 2.6, 0.7, Math.cos(a) * 2.6, { c: [0.62, 0.52, 0.36], s: 0.2, grow: 0.6, g: -0.1, drag: 2, d: 1 });
      }
      for (const e of api.mine(g)) {
        delete e.x.up;
        e.air = 0;
        e.dz = 0;
        if (e.kind === 'dog') {
          e.team.dog.b.free = 0;
          g.setLeash(e.team, true, 1);
        }
      }
    },
    snedl(g) {
      sample('mlask', { x: S.p.x, z: S.p.z, vol: 1, rate: 0.8 });
    },
    zvon(g) {
      const p = world(COOK, 0.6);
      for (const k of [0, 0.22, 0.44]) fx('cink', { x: p.x, z: p.z, vol: 0.8, at: k });
      if (S.n.a) S.n.a.do('bark', 0.7);
    },
    konec(g, z, o) {
      S.lie = 1e9;
      S.rain = 3.2;
      const e = api.body(g, o.b);
      setTimeout(() => beaten(g), 700);
      sample('tlesk', { vol: 0.9 });
      if (e && e.mine) api.reward(g, 'gril');
    },
    // the last sip from the first evening comes back
    pivo(g) {
      S.pour = 1.1;
      sample('lok', { x: S.n.pos.x, z: S.n.pos.z, vol: 0.9 });
      const t = g.team0;
      if (t.owner.mine) {
        t.beer = 1;
        g.sendTeam(t);
      }
    },
    // full of joy on his back. What you do to him now he will remember
    lehl(g) {
      S.keep = 1;
      S.lie = g.time + 10;
      fx('bum', { x: S.n.pos.x, z: S.n.pos.z });
    },
    pocta(g, z, o) {
      if (g.time > S.lie || S.hon) return;
      S.hon = 1;
      S.lie = g.time + 1.8;
      if (o.k === 'gril_pivo') setTimeout(() => fx('cink', { x: S.n.pos.x, z: S.n.pos.z, vol: 0.9 }), 350);
      else fx('krk', { x: S.n.pos.x, z: S.n.pos.z, vol: 0.5 });
    },
    dosel(g) {
      fx('bum', { x: PUB.x, z: PUB.z });
      g.emit('prouzek', { id: 'gril' }); // his strip of the bill is back on the pub front
    },
    zpet(g) {
      S.out = 0;
      if (S.lie > g.time) S.lie = g.time + 1;
      Object.assign(S.p, { x: C.x, y: S.y0, z: C.z, tx: 0, tz: 0 });
      for (const e of [g.team0.owner, g.team0.dog])
        if (e.mine) {
          if (e.x.up) g.fall(e, 1.4);
          for (const k of ['nj', 'tl', 'up']) delete e.x[k];
          e.dz = 0;
        }
    },
  },

  bark(g, z, e) {
    if (z.ph === PROSBA) {
      if (z.t < 1 || e.kind !== 'dog' || dist(e, PLATE) > 5) return;
      S.beg = e; // next frame, the bark itself moves him too
      return api.cmd(g, 'jeste', { b: api.key(e) });
    }
    const krk = (z.ph === JIDLO || z.ph === LET) && e.fat > 0.35;
    if (krk) {
      e.fat = Math.max(0, e.fat - 0.75);
      api.ev(g, 'krk', { b: api.key(e) });
    }
    api.cmd(g, 'hluk', { x: e.pos.x, z: e.pos.z, krk });
  },
  cink(g, z, e) {
    // a robot dog begs only when his owner asks for it
    const d = e.team.dog;
    if (z.ph === PROSBA && d.ctl === 'bot' && d.mine) return g.bark(d);
    api.cmd(g, 'hluk', { x: e.pos.x, z: e.pos.z });
  },
  // he lies there for ten seconds: drink with him or do the other thing
  lying(g, k, e) {
    if (!(g.time < S.lie) || S.hon || api.z || e.dist(S.n) > 3) return;
    const id = k === 'cink' ? 'gril_pivo' : 'gril_cur';
    if (g.ucetPark) g.ucetPark(id);
    else {
      const u = (g.md('pribeh').u ||= {});
      u[id] = (u[id] || 0) + 1;
      g.save();
    }
    api.ev(g, 'pocta', { k: id, id: 'gril' });
  },
  trees(id, n) {
    if (id === 'gril' || id === 'louka') S.mun = n;
  },

  // ------------------------------------------------------------ the context button
  act(g, z, e) {
    if (e.down > 0 || e.dz > 0) return null;
    const A = TXT.act,
      b = api.key(e),
      dog = e.kind === 'dog',
      pd = dist(e, PLATE);
    if (z.ph === JIDLO) {
      if (e.x.tl) return e.dist(S.n) < 2.3 ? { i: '🍽️', n: A.vratit, pri: 9, f: () => api.cmd(g, 'vratit', { b }) } : null;
      if (z.pl && !z.plb && pd < 1.9)
        return {
          i: '🍽️',
          n: A.talir,
          pri: 9,
          f: () => {
            e.x.tl = 1;
            fx('cink', { x: e.pos.x, z: e.pos.z, vol: 0.5 });
            api.cmd(g, 'talir', { b });
          },
        };
      if (dog) {
        if (e.fat > 1.35) return { i: '💨', n: A.krk, pri: 9, f: () => g.bark(e) };
        return pd < 2.3 && z.F > 0 ? { i: '🌭', n: A.zrat, pri: 9, hold: 1, f: dt => eat(g, z, e, dt) } : null;
      }
      if (e.x.nj) {
        const i = spotNear(e);
        if (i >= 0) return { i: ['🎩', '👶', '🎂'][i], n: A.spot[i], pri: 9, f: () => hide(g, e, i) };
        return pd < 1.8 ? { i: '🍽️', n: A.zpatky, pri: 9, f: () => (delete e.x.nj, api.cmd(g, 'zpatky')) } : null;
      }
      return pd < 1.9 && z.F > 0 ? { i: '🤏', n: A.schovat, pri: 9, f: () => take(g, e) } : null;
    }
    if (z.ph === TMA) {
      if (dog) {
        const i = pegNear(z, e, 1.5);
        return i < 0 ? null : { i: '🦷', n: A.kousat, pri: 9, hold: 1, f: () => bite(g, e, i) };
      }
      const i = heaveAt(g, e);
      return i < 0 ? null : { i: '💪', n: A.tahat, pri: 9, hold: 1, f: () => heave(g, e, i) };
    }
    if (z.ph === LET) {
      if (e.x.up && e.fat > FAT) return { i: '💨', n: A.krk, pri: 9, f: () => g.bark(e) };
      if (e.x.up) return dist(e, P.GRILL) < 1.75 ? { i: '💦', n: A.hasit, pri: 9, hold: 1, f: () => pee(g, e) } : null;
      if (!dog) return hyp(e.pos.x - S.r.x, e.pos.z - S.r.z) < 2.6 && !(e.lb > 0) ? { i: '✊', n: A.drzet, pri: 9, hold: 1, f: () => api.hold(g, e, 'lano') } : null;
      return null;
    }
    if (z.ph === POSLEDNI && dog && pd < 1.9 && z.t > 1.5) return { i: '🌭', n: A.snist, pri: 9, f: () => last(g, e) };
    return null;
  },

  // ------------------------------------------------------------ the robot partner: does its half, clumsily, never the last act
  bot(g, z, e, dt) {
    const b = e.b,
      dog = e.kind === 'dog';
    e.in.m = 0;
    e.in.run = false;
    if (e.down > 0 || e.dz > 0) return true;
    b.at = (b.at || 0) - dt;
    const walk = (lx, lz, stop = 0.35, run = false) => {
      const l = local(e),
        dx = lx - l.x,
        dz = lz - l.z,
        d = hyp(dx, dz);
      if (d < stop) return true;
      e.in.x = dx / d;
      e.in.z = dz / d;
      e.in.m = clamp(d * 1.4, 0.35, 1);
      e.in.run = run;
      return false;
    };
    if (z.ph === JIDLO) {
      if (dog) {
        if (walk(PLATE.x + 1.05, 0.45, 0.4)) {
          e.yaw = dampA(e.yaw, -Math.PI / 2 - 0.3, 6, dt);
          if (e.fat > 1.35) {
            if (b.at < -1.5) {
              b.at = 0;
              g.bark(e);
            }
          } else if (z.F > 0) eat(g, z, e, dt * 0.85);
        }
        return true;
      }
      if (e.x.nj) {
        const i = z.h.indexOf(Math.min(...z.h)),
          s = SPOTS[i],
          l = local(e);
        // around the front of the table
        if (i === 0 ? walk(-1.8, 0.85, 0.3) : walk(i === 1 ? -3.3 : -2.6, i === 1 ? 1.6 : 0.9, 0.35)) {
          hide(g, e, i, s, l);
          b.at = 0.9;
        }
      } else if (walk(PLATE.x - 0.25, 0.95, 0.3) && b.at < 0 && z.F > 0 && z.lk === 0) {
        // four times out of five he waits when a look is due
        b.n = (b.n || 0) + 1;
        if (z.lt < 2.4 && b.n % 5) b.at = 0.7;
        else take(g, e);
      }
      return true;
    }
    if (z.ph === TMA) {
      if (dog) {
        const i = z.k.findIndex(k => k < 1);
        if (i < 0) return true;
        const o = e.team.owner,
          q = P.PEGS[i];
        // waits for the blind one behind him
        if (e.dist(o) > 3.6 && o.ctl !== 'bot') {
          if (every('vede' + e.team.id, 2.6)) g.bark(e);
          return true;
        }
        // to the other end of the back wall only between the table and the grill
        const l = local(e);
        if (q[0] < 0 && l.x > 0.95 && l.z < 1) walk(0.8, -1.15, 0.1);
        else if (walk(q[0] * 0.86, q[1] * 0.82, 0.5)) bite(g, e, i);
        return true;
      }
      const i = heaveAt(g, e);
      if (i >= 0) {
        // joins half a second late
        b.hv = (b.hv || 0) + dt;
        if (b.hv > 0.5) heave(g, e, i);
      } else {
        b.hv = 0;
        const l = local(e.team.dog);
        walk(l.x * 0.75, l.z * 0.6, 1.3);
      }
      return true;
    }
    if (z.ph === LET) {
      if (dog) {
        if (!e.x.up) return true;
        if (e.fat > FAT) {
          if (z.t > 3.5 && every('tlust' + e.team.id, 1.5)) g.bark(e);
          return true;
        }
        if (z.gd > 0.5 || (b.at < -9 && z.gd <= 0)) {
          // sometimes he does not wait for the owner and gets kicked
          if (walk(P.GRILL.x - 1.1, P.GRILL.z + 0.75, 0.4)) pee(g, e);
          if (z.gd > 0) b.at = 0;
          else if (b.at < -11) b.at = 0;
        } else walk(-0.2, 1.7, 0.4);
        return true;
      }
      const dx = S.r.x - e.pos.x,
        dz = S.r.z - e.pos.z,
        d = hyp(dx, dz);
      if (d > 1.6) {
        e.in.x = dx / d;
        e.in.z = dz / d;
        e.in.m = 1;
        e.in.run = d > 2.5;
      } else if (z.t > 4 && b.at < 0) {
        api.hold(g, e, 'lano');
        if (z.gd > 0) b.at = 2.5;
      }
      return true;
    }
    if (z.ph === POSLEDNI) {
      if (dog ? walk(PLATE.x + 0.95, 0.6, 0.4) : walk(PLATE.x - 0.2, 1.3, 0.5)) {
        if (dog && z.t > 5) last(g, e);
      }
      return true;
    }
    return z.ph !== KONEC;
  },

  // ------------------------------------------------------------ pictures, every phone, every frame
  step(g, z, dt) {
    const s = S,
      p = s.p,
      c = g.cam.p;
    if (!z) {
      if (show.done(g) && !S.n.beat) beaten(g);
      if (!S.keep && (p.x !== C.x || p.alt)) Object.assign(p, { x: C.x, y: S.y0, z: C.z, tx: 0, tz: 0, alt: 0 });
    } else {
      const k = g.simHost() ? 1 : 1 - Math.exp(-9 * dt);
      if (z.ph < LET) Object.assign(p, { x: C.x, y: S.y0, z: C.z, tx: 0, tz: 0 });
      else {
        // smooth on phones that only listen
        p.ox = p.x;
        p.oz = p.z;
        if (!g.simHost()) {
          z.x += (z.vx || 0) * dt * (z.ph < POSLEDNI ? 1 : 0);
          z.z += (z.vz || 0) * dt * (z.ph < POSLEDNI ? 1 : 0);
        }
        p.x += (z.x - p.x) * k;
        p.z += (z.z - p.z) * k;
        p.y += (z.y - p.y) * k;
        p.tx += (z.tx - p.tx) * k;
        p.tz += (z.tz - p.tz) * k;
        s.r.x += (z.rx - s.r.x) * k;
        s.r.z += (z.rz - s.r.z) * k;
      }
      p.alt = z.ph === LET || z.ph === KLESA ? z.h : 0;
      bodies(g, z, dt);
      if (z.ph >= LET && z.ph < POSLEDNI && z.vx !== undefined) drag(g, z, dt);
    }
    const near = hyp(p.x - c.x, p.z - c.z) < 95;
    for (const m of [s.grp, s.hat, s.sp, s.held.m]) m.visible = near;
    s.rope.visible = s.stake.visible = near && !!z && z.ph === LET;
    s.puffs.m.visible = false;
    guests(g);
    grillOnBack(g);
    if (!s.quiet) {
      // at his table a bark is a burp or a request, not small talk. Hooked here, after all modules
      s.quiet = 1;
      const talk = g.barkAt;
      g.barkAt = function (e) {
        if (!api.z) talk.call(this, e);
      };
    }
    if (s.beg) {
      s.beg.a?.do('beg', 2.6);
      s.beg = null;
    }
    if (z) trail(g, z);
    else if (!show.done(g)) {
      // walk in = dinner
      if (!inside(g.me, 0.6)) S.out = 1;
      else if (S.out && S.trees >= TREES && inside(g.me, -0.2) && !g.busy() && every('gvejdi', 1.5)) api.start(g, 'gril');
    }
    if (z && z.ph === PROSBA && z.t > 0.8)
      // after such a sausage a dog sits down by himself
      for (const e of g.ents) if (e.mine && e.kind === 'dog' && e.a && !e.a.actn && Math.abs(e.v) < 0.3) e.a.do('sit', 1.5);
    if (S.n.a && ((!z && g.time < S.lie) || (z && z.ph === KONEC && z.t > 7.4))) {
      // on his back, paws up
      S.n.a.tumD = 1.3;
      S.n.a.tumble = 0.65;
    }
    fogView(g, z, dt);
    if (near) draw(g, z, dt);
    if (near && z) sizzle(z.ph === JIDLO ? (z.lk ? 0 : 1) : z.ph === LET ? z.ht : z.ph === TMA ? 0.4 : 0, z.ph === TMA ? 0.4 : z.ph === LET ? z.ht : 0);
    else if (S.wasNear) sizzle(near && !z && hyp(p.x - c.x, p.z - c.z) < 25 ? 0.35 : 0, 0);
    S.wasNear = near;
  },

  cam(g, z, dt, cam) {
    return camera(g, z, dt, cam);
  },
};
export default show;

// ---------- the little jobs ----------
function eat(g, z, e, dt) {
  if (typeof dt !== 'number') return;
  api.hold(g, e, 'zr');
  e.yaw = dampA(e.yaw, Math.atan2(wx(PLATE.x) - e.pos.x, wz(PLATE.z) - e.pos.z), 9, dt);
  // his nose pulls him to the plate
  const d = dist(e, PLATE);
  if (d > 1.05) {
    e.pos.x += ((wx(PLATE.x) - e.pos.x) / d) * 2.2 * dt;
    e.pos.z += ((wz(PLATE.z) - e.pos.z) / d) * 2.2 * dt;
  }
  if (e.a.actn !== 'eat') e.a.do('eat', 0.6);
  if ((e.et = (e.et || 0) + dt) < 1.25) return;
  e.et = 0;
  e.fat = Math.min(1.6, e.fat + 0.17);
  e.pee = Math.min(1, e.pee + 0.12);
  api.cmd(g, 'snez');
  sample('mlask', { vol: 0.7, rate: 0.85 + Math.random() * 0.3 });
  g.parts.burst(e.a.mouth(V3()), 5, [0.55, 0.2, 0.12], { s: 0.028 });
}
function take(g, e) {
  e.x.nj = 1;
  fx('skyt', { x: e.pos.x, z: e.pos.z, vol: 0.4 });
  api.cmd(g, 'vezmi');
}
function hide(g, e, i) {
  delete e.x.nj;
  fx('bobek', { x: e.pos.x, z: e.pos.z });
  fly(e.a.hand('R', V3()), () => world(SPOTS[i], 0.05), 1, { d: 0.35, h: 0.5 });
  api.cmd(g, 'schovej', { i });
}
function bite(g, e, i) {
  const q = P.PEGS[i];
  api.hold(g, e, 'hr', i + 1);
  e.hx = [q[0] * 0.88, q[1] * 0.84];
  e.yaw = dampA(e.yaw, Math.atan2(q[0], q[1]), 9, 1 / 30);
  if (every('kous' + e.team.id, 0.5)) fx('kousnuti', { x: e.pos.x, z: e.pos.z, vol: 0.4 });
}
function heave(g, e, i) {
  api.hold(g, e, 'th', i + 1);
  e.brace = 0.2;
  e.in.m = 0;
  if (every('vrz' + e.team.id, 0.42)) fx('napni', { x: e.pos.x, z: e.pos.z, vol: 0.6 });
}
function pee(g, e) {
  api.hold(g, e, e.pee > 0.02 ? 'cu' : 'su');
  const q = world(P.GRILL),
    want = Math.atan2(q.x - e.pos.x, q.z - e.pos.z);
  // side on, one hind leg up
  e.a.peeS = 1;
  e.yaw = dampA(e.yaw, want - Math.PI / 2, 9, 1 / 30);
  if (e.a.actn !== 'pee') e.a.do('pee', 0.7);
  else e.a.actT = Math.min(e.a.actT, 0.3);
}
function last(g, e) {
  e.a.do('eat', 1.2);
  api.cmd(g, 'posledni');
}
function spotNear(e) {
  let b = -1,
    bd = 2.15;
  SPOTS.forEach((s, i) => {
    const d = dist(e, s);
    if (d < bd) {
      bd = d;
      b = i;
    }
  });
  return b;
}
function pegNear(z, e, r) {
  let b = -1;
  P.PEGS.forEach((q, i) => {
    if (z.k[i] < 1 && dist(e, { x: q[0], z: q[1] }) < r) b = i;
  });
  return b;
}
// the owner sees nothing: he can only pull where somebody holds
function heaveAt(g, e) {
  const d = g.ents.find(q => q.kind === 'dog' && q.x.hr && q.dist(e) < 2.7);
  return d ? d.x.hr - 1 : -1;
}
function beaten(g) {
  const n = S.n;
  n.beat = 1;
  if (n.def.plate && !n.def.bare) {
    // the mirror glasses are off, for the first time since the wedding
    n.def = { ...n.def, glass: 0, glasses: null, open: 0.86, bare: 1 };
    if (n.a) n.kill();
  }
}

// ---------- bodies on the floor and on the rope ----------
function onFloor(e, draw) {
  const h0 = G.height,
    y0 = e.pos.y,
    a0 = e.air,
    l = local(e),
    y = floorY(clamp(l.x, -P.HALF.x, P.HALF.x), clamp(l.z, -P.HALF.z, P.HALF.z));
  e.pos.y = y - (e.dz > 0 ? 0.62 : 0);
  if (e.air !== undefined) e.air = 0;
  if (e.a && e.kind === undefined) e.a.air = 0;
  G.height = (x, z) => S.p.y + P.FLOOR + (x - S.p.x) * S.p.tx + (z - S.p.z) * S.p.tz;
  draw();
  G.height = h0;
  e.pos.y = y0;
  if (a0 !== undefined) e.air = a0;
}
// for one drawing the owner's leash hand holds the rope of the tent
function ropeIn(e) {
  const t = e.team,
    d = t.dog.a,
    nk = d.neck,
    on = t.on,
    te = t.tens,
    r = t.r,
    l = t.lt,
    u = Math.atan2(S.p.x - e.pos.x, S.p.z - e.pos.z);
  t.on = true;
  t.lt = 'klasika';
  t.tens = 1.2;
  t.r = { ax: Math.sin(u) * 1.5, az: Math.cos(u) * 1.5 };
  d.neck = o => (o || V3()).set(S.p.x, S.p.y, S.p.z);
  return () => {
    t.on = on;
    t.tens = te;
    t.r = r;
    t.lt = l;
    d.neck = nk;
  };
}
function bodies(g, z, dt) {
  const up = flying(z),
    p = S.p;
  for (const e of g.ents) {
    if (e.x.up && up && !e.mine) {
      const l = local(e);
      e.air = Math.max(0, floorY(l.x, l.z) - e.pos.y);
      continue;
    }
    if (!e.mine) continue;
    e.lb = Math.max(0, (e.lb || 0) - dt);
    if (e.x.up && up) {
      // moved by his own legs since the last frame, then carried by the floor
      let lx = e.pos.x - (p.ox ?? p.x),
        lz = e.pos.z - (p.oz ?? p.z);
      if (e.dz > 0) {
        e.dz -= dt;
        const s = lx < 0 ? -1 : 1;
        lx = e.dz > 0 ? s * (P.HALF.x + 0.12) : s * (P.HALF.x - 0.7);
        lz = clamp(lz, -2.4, 2.4);
        e.v = e.vx = e.vz = 0;
        e.yaw = dampA(e.yaw, -s * Math.PI * 0.5, 10, dt);
        if (e.dz > 0) e.a.do('dig', 0.3);
        else fx('boing', { x: e.pos.x, z: e.pos.z, vol: 0.5 });
      } else {
        const sl = e.down > 0 ? 7 : 2.2;
        lx = clamp(lx - p.tx * sl * dt * 2, -P.HALF.x + 0.35, P.HALF.x - 0.35);
        lz = clamp(lz - p.tz * sl * dt * 2, -P.HALF.z + 0.35, P.HALF.z - 0.35);
        [lx, lz] = solid(e, lx, lz);
      }
      e.pos.x = wx(lx);
      e.pos.z = wz(lz);
      e.pos.y = g.W.height(e.pos.x, e.pos.z);
      e.air = Math.max(0.1, floorY(lx, lz) - e.pos.y);
      e.vy = 0;
      if (e.x.su && every('kap', 0.45)) {
        // empty: one drop, and it hears the whole meadow
        const r = e.a.rear(V3());
        g.parts.add(r.x, r.y, r.z, 0, 0.3, 0, { c: [1, 0.86, 0.18], s: 0.03, g: 7, d: 0.6 });
        fx('bobek', { x: r.x, z: r.z, vol: 0.25 });
      }
      if (e.x.cu) {
        e.pee = Math.max(0, e.pee - dt * 0.1);
        e.v = e.vx = e.vz = 0;
        const r = e.a.rear(V3()),
          q = world({ ...P.GRILL, y: 0.6 });
        for (let i = 0; i < 2; i++) g.parts.add(r.x, r.y + 0.05, r.z, (q.x - r.x) * 1.7, 2 + Math.random() * 0.3, (q.z - r.z) * 1.7, { c: [1, 0.86, 0.18], s: 0.022, g: 7, d: 0.6, glow: 0.3 });
        if (every('syk', 0.3)) {
          fx('svist', { x: q.x, z: q.z, vol: 0.35 });
          g.parts.add(q.x, q.y, q.z, 0, 1.6, 0, { c: [0.9, 0.9, 0.88], s: 0.12, grow: 0.5, g: -0.3, d: 1 });
        }
      }
      continue;
    }
    if (e.tw) {
      e.tw.t -= dt;
      const k = 1 - Math.exp(-9 * dt);
      e.pos.x += (wx(e.tw.x) - e.pos.x) * k;
      e.pos.z += (wz(e.tw.z) - e.pos.z) * k;
      if (e.tw.t < 0) e.tw = null;
    }
    if (z.ph < LET || z.ph >= POSLEDNI) {
      if (z.ph === TMA || z.ph === TICHO) {
        // closed means closed
        const l = local(e);
        if (inside(e, 6)) {
          e.pos.x = wx(clamp(l.x, -P.HALF.x + 0.4, P.HALF.x - 0.4));
          e.pos.z = wz(clamp(l.z, -P.HALF.z + 0.4, P.HALF.z - 0.4));
        }
      }
      if (inside(e, 0.4)) {
        const l = local(e),
          [a, b] = solid(e, l.x, l.z);
        e.pos.x = wx(a);
        e.pos.z = wz(b);
      }
      if (e.x.hr && e.hx) {
        // teeth shut: he stays where he is
        e.v = e.vx = e.vz = 0;
        e.pos.x = damp(e.pos.x, wx(e.hx[0]), 10, dt);
        e.pos.z = damp(e.pos.z, wz(e.hx[1]), 10, dt);
      }
    }
  }
}
// the owner on the rope: digs in his heels, skis, and in the end flies too
function drag(g, z, dt) {
  const vx = z.vx,
    vz = z.vz,
    sp = hyp(vx, vz);
  for (const e of g.ents) {
    if (e.kind !== 'owner') continue;
    if (!e.x.lano) {
      if (e.mine) e.ht = 0;
      continue;
    }
    if (every('rj' + e.team.id, 0.07)) g.parts.dust(e.pos.x, e.pos.z, 2, g.dirt(e.pos), 1.5);
    if (every('rs' + e.team.id, 0.5)) fx('smyk', { x: e.pos.x, z: e.pos.z, vol: 0.5 });
    if (!e.mine) continue;
    e.ht = (e.ht || 0) + dt;
    const u = Math.atan2(S.p.x - S.r.x, S.p.z - S.r.z);
    // he may steer sideways a little, like behind a boat
    e.sw = damp(e.sw || 0, e.in.m > 0.1 ? clamp(e.in.x * Math.cos(u) - e.in.z * Math.sin(u), -1, 1) * 1.6 : 0, 4, dt);
    const tx = S.r.x - Math.sin(u) * 0.35 + Math.cos(u) * e.sw,
      tz = S.r.z - Math.cos(u) * 0.35 - Math.sin(u) * e.sw,
      k = 1 - Math.exp(-14 * dt);
    e.pos.x += (tx - e.pos.x) * k;
    e.pos.z += (tz - e.pos.z) * k;
    e.pos.y = g.W.height(e.pos.x, e.pos.z);
    e.yaw = dampA(e.yaw, u, 10, dt);
    e.v = e.ht > 2.4 ? 6 : 0;
    e.vx = vx;
    e.vz = vz;
    if (sp > 1.5) g.bowl(e, 5);
    if (e.ht > 2.4) {
      e.air = damp(e.air, 1.5, 3, dt);
      e.vy = 0;
      if (every('ale' + e.team.id, 0.3)) fx('bongo', { p: 1 + (e.ht - 2.4) * 0.6, x: e.pos.x, z: e.pos.z, vol: 0.5 });
    }
    if (e.ht > 3.7) {
      e.lb = 1.2;
      e.ht = 0;
      delete e.x.lano;
      delete e.hf.lano;
      g.fall(e, 1.2, vx * 1.6, vz * 1.6);
    }
  }
}
// who dares to leave: every tree we take sets one of them free
function guests(g) {
  const first = S.trees === undefined;
  if (first || every('gstrom', 1)) S.trees = countTrees(g);
  const left = show.done(g) ? 0 : GUESTS.length - S.trees;
  for (let i = S.guests.length - 1; i >= 0; i--) {
    const n = S.guests[i];
    if (n.k < left) {
      n.pos.x = wx(n.lx);
      n.pos.z = wz(n.lz);
      n.o.yaw = n.yaw;
      n.cool = Math.max(n.cool, 3);
      if (!n.a) continue;
      // chews with tears in his eyes
      n.a.face.jaw = 0.22 + 0.2 * Math.sin(g.time * 7 + n.k * 2);
      n.a.face.brow = 0.8;
      if (every('slza' + n.k, 1.1 + n.k * 0.17)) {
        const p = n.a.headTop(V3()),
          f = n.yaw;
        g.parts.add(p.x + Math.sin(f) * 0.13 + Math.cos(f) * 0.05, p.y - 0.17, p.z + Math.cos(f) * 0.13 - Math.sin(f) * 0.05, 0, 0.1, 0, { c: [0.6, 0.85, 1], s: 0.018, g: 5, d: 0.6, glow: 0.5 });
      }
      continue;
    }
    if (!first && !n.go0) {
      // folds the napkin, and runs
      n.go0 = g.time;
      n.bk = 1; // not sitting any more
      n.r = 0.3;
      n.ov = runAway;
      const p = n.a && n.a.headTop(V3());
      if (p) g.parts.add(p.x, p.y, p.z, 0.4, 1.6, 0.8, { c: [1, 1, 0.97], s: 0.11, g: 1.6, drag: 1.5, d: 2.4 });
      fx('svist', { x: n.pos.x, z: n.pos.z, vol: 0.6 });
    }
    if (first || g.time - n.go0 > 13) {
      n.kill();
      S.guests.splice(i, 1);
      g.npcs.splice(g.npcs.indexOf(n), 1);
    }
  }
}
function runAway(n, dt, g) {
  // first around the end of the table, then only away
  const L = { x: n.pos.x - C.x, z: n.pos.z - C.z },
    out = n.far || !inside(n, 0.3);
  if (out) n.far = 1;
  n.go(out ? C.x + L.x * 3 - 20 : C.x + (n.k === 5 ? -7 : L.x), out ? C.z + L.z * 3 - 14 : C.z - 6, 5.6, dt, 0.5);
  n.pos.x += Math.sin(n.yaw) * n.v * dt;
  n.pos.z += Math.cos(n.yaw) * n.v * dt;
  if (out) g.W.collide(n.pos, n.r);
  return true;
}

// ---------- what stays in the park afterwards ----------
// sausages hang in the nearest trees and two dogs sit below and wait
function leftovers(g) {
  if (!S.hang) {
    const l = g.W.near(C.x, C.z, 34, [])
      .filter(c => c.h > 2.2 && hyp(c.x - C.x, c.z - C.z) > 5.5)
      .sort((a, b) => hyp(a.x - C.x, a.z - C.z) - hyp(b.x - C.x, b.z - C.z))
      .slice(0, 5);
    S.hang = [];
    l.forEach((c, i) => {
      for (let k = 0; k < 3; k++) {
        const a = i + k * 2.1,
          r = c.r + 0.5 + k * 0.12;
        S.hang.push([c.x + Math.sin(a) * r, g.W.height(c.x, c.z) + 2 + k * 0.25, c.z + Math.cos(a) * r, a]);
      }
      if (i > 1) return;
      const x = c.x + Math.sin(i) * (c.r + 1.3),
        z = c.z + Math.cos(i) * (c.r + 1.3),
        d = new Npc(g, 'dog', { breed: ['jack', 'jezevcik'][i] }, x, z, { quad: 1, yaw: i + Math.PI });
      d.i = 990011 + i;
      d.ov = n => {
        n.v = 0;
        if (n.a && n.a.actn !== 'sit') n.a.do('sit', 4);
        return true;
      };
      g.npcs.push(d);
    });
  }
  for (const [x, y, z, a] of S.hang) S.held.put(x, y, z, 1.05, Math.sin(g.time * 1.4 + a) * 0.14, a, 1.35);
}
// the smoking grill goes with him
function grillOnBack(g) {
  const n = S.n,
    on = !!n.beat && !api.z && !(g.time < S.lie) && !!n.a;
  S.back.visible = on;
  if (!on) return;
  const y = g.W.height(n.pos.x, n.pos.z);
  S.back.position.set(n.pos.x - Math.sin(n.yaw) * 0.15, y + 0.72 + Math.abs(Math.sin(g.time * 6)) * 0.03 * clamp(n.v), n.pos.z - Math.cos(n.yaw) * 0.15);
  S.back.rotation.set(0, n.yaw, Math.sin(g.time * 6) * 0.05 * clamp(n.v));
  if (every('gzada', 0.16)) g.parts.add(S.back.position.x, y + 1.35, S.back.position.z, 0, 1, 0, { c: [0.6, 0.58, 0.56], s: 0.14, grow: 0.45, g: -0.35, d: 2.6 });
}
// under the smoke only the dog knows the way: fresh air smells from the next peg
function trail(g, z) {
  const m = g.me;
  if (z.ph !== TMA || !(m.kind === 'dog' || g.role === 'both') || !every('gvune', 0.07)) return;
  const d = g.team0.dog;
  let q = null,
    b = 99;
  P.PEGS.forEach(([x, zz], i) => {
    const r = dist(d, { x, z: zz });
    if (z.k[i] < 1 && r < b) {
      b = r;
      q = world({ x, z: zz, y: 0.25 });
    }
  });
  if (!q || b < 1) return;
  const k = (g.time * 0.9) % 1,
    x = lerp(q.x, d.pos.x, k),
    zz = lerp(q.z, d.pos.z, k);
  g.parts.add(x, q.y + Math.sin(k * 9) * 0.12, zz, 0, 0.1, 0, { c: [0.7, 1, 0.55], s: 0.045, g: 0, d: 0.9, glow: 1.2 });
}

// ---------- drawing ----------
function draw(g, z, dt) {
  const s = S,
    p = s.p,
    time = g.time,
    H = s.held;
  s.grp.position.set(p.x, p.y, p.z);
  s.grp.rotation.set(-Math.atan(p.tz), 0, Math.atan(p.tx));
  // roof: tent, balloon, rag
  const ph = z ? z.ph : 0,
    puffed = ph === LET ? 0.35 + 0.65 * z.ht : ph === TMA ? 0.05 + 0.09 * z.k.reduce((a, b) => a + b, 0) : ph === KLESA ? 0.1 : 0;
  s.roof = damp(s.roof, puffed, ph === LET ? 1.6 : 2.4, dt);
  const rag = (z && ph >= POSLEDNI) || (S.keep && !z) || (!z && show.done(g));
  s.fall = damp(s.fall, rag ? 1 : 0, 2.2, dt);
  const br = Math.sin(time * 1.3) * 0.02;
  s.dome.scale.set(1 + s.roof * 0.16, (1 + s.roof * 2.6 + br) * lerp(1, 0.16, s.fall), 1 + s.roof * 0.2);
  // a full balloon lifts its fringe, so that everybody can see under it
  s.dome.position.set(0, lerp(2.72 + s.roof * 1.05, 0.12, s.fall), lerp(0, -6.4, s.fall));
  s.dome.rotation.set(0, s.fall * 0.3, 0);
  s.dome.visible = !(show.done(g) && !z && !S.keep);
  s.gr.visible = !(S.n.beat && !z && !(time < S.lie));
  // walls
  s.w = damp(s.w, ph === TMA || (ph === TICHO && z.w) ? 1 : 0.07, ph === LET ? 8 : 4, dt);
  const cx = g.cam.p.x - p.x,
    cz = g.cam.p.z - p.z;
  s.walls.forEach((m, i) => {
    m.scale.y = s.w * 2.68;
    const out = [cz < -P.HALF.z, cz > P.HALF.z, cx < -P.HALF.x, cx > P.HALF.x][i];
    m.visible = s.fall < 0.4 && !(out && inside(g.me, 1));
  });
  s.pegs.forEach((m, i) => (m.visible = !rag && (ph < LET ? !z || z.k[i] < 1 : false)));
  s.pegs.forEach((m, i) => z && (m.rotation.z = z.k[i] > 0 && z.k[i] < 1 ? Math.sin(time * 40) * 0.12 * z.k[i] : 0));
  // fire
  const ht = !s.gr.visible ? 0 : z ? (ph === LET ? z.ht : ph > LET && ph < KONEC ? 0 : 0.55) : 0.45,
    fl = 0.85 + Math.sin(time * 21) * 0.1 + Math.sin(time * 33) * 0.08;
  s.flame.visible = ht > 0.01;
  s.flame.scale.set(1, (0.25 + ht * (ph === LET ? 2.1 : 0.8)) * fl, 1);
  if (ht > 0 && ph !== TMA && every('gk', 0.25)) {
    const q = world({ ...P.GRILL, y: 1.6 });
    g.parts.add(q.x + 0.95, q.y, q.z - 0.2, 0.15, 0.9, 0, { c: [0.72, 0.7, 0.68], s: 0.09, grow: 0.3, g: -0.3, d: 1.8 });
  }
  s.cake.scale.setScalar(1 + (s.pop && s.pop[0] === 2 ? s.pop[1] * 0.4 : 0));
  // plate
  const holder = z && ph === JIDLO && z.plb ? api.body(g, z.plb) : null,
    q = V;
  if (holder) {
    holder.kind === 'dog' ? holder.a.mouth(q) : holder.a.hand('R', q);
    s.plate.position.set(q.x - p.x, q.y - p.y - 0.02, q.z - p.z);
  } else if (ph === TICHO && S.n.a) {
    S.n.a.mouth(q);
    s.plate.position.set(q.x - p.x + Math.sin(S.n.yaw) * 0.3, q.y - p.y - 0.1, q.z - p.z + Math.cos(S.n.yaw) * 0.3);
  } else s.plate.position.set(PLATE.x, PLATE.y, PLATE.z);

  H.begin();
  // the tower
  const F = z ? (ph === JIDLO || ph === POSLEDNI ? z.F : 0) : show.done(g) ? 0 : 4,
    sway = F * F * 0.0009 * Math.sin(time * (1.3 + F * 0.12)) + (S.gust ? S.gust * 0.1 : 0);
  S.gust = Math.max(0, (S.gust || 0) - dt * 2);
  for (let i = 0; i < F; i++) {
    const l = i >> 1,
      a = l % 2 ? Math.PI / 2 : 0,
      o = (i % 2 ? 1 : -1) * 0.075,
      k = (l / 8) * (l / 8) * 8;
    const v = world(PLATE, 0.075 + l * 0.085);
    H.put(v.x + (l % 2 ? 0 : 0) + (a ? o : 0) + sway * k, v.y, v.z + (a ? 0 : o), 1.05, 0, a, sway * l * 0.25);
  }
  // in the hands of the owners
  for (const e of g.ents)
    if (e.x.nj && e.a) {
      e.a.hand('R', q);
      H.put(q.x, q.y + 0.05, q.z, 1.05, 0, e.yaw, 0.3);
    }
  // hidden: everybody can see it, nobody says it
  S.pop && (S.pop[1] -= dt) < 0 && (S.pop = null);
  if (z && ph < POSLEDNI) {
    for (let i = 0; i < z.h[1]; i++) {
      const v = world(SPOTS[1], -0.06);
      H.put(v.x + (i - 1.5) * 0.11, v.y + 0.08, v.z + 0.1, 1, 1.3, 0.5, 1.2);
    }
    for (let i = 0; i < z.h[2]; i++) {
      const v = world(SPOTS[2], 0);
      H.put(v.x + Math.sin(i * 1.6) * 0.14, v.y + 0.12, v.z + Math.cos(i * 1.6) * 0.14, 0.9, 0, i, 1.45);
    }
  }
  // the top hat sits on the groom, higher and higher
  const m = S.guests.find(o => o.k === 0 && !o.go0);
  s.hat.visible = !m || !!m.a;
  if (!m) {
    // he forgot it on the table, upside down
    const n = z && ph < POSLEDNI ? z.h[0] : 0,
      jump = S.pop && S.pop[0] === 0 ? Math.sin((S.pop[1] / 0.9) * Math.PI) * 1.3 : 0,
      v = world(SPOTS[0], 0);
    s.hat.position.set(v.x, v.y + 0.01 + jump, v.z);
    s.hat.rotation.set(Math.PI + jump * 3, 0, 0.05);
    for (let i = 0; i < n; i++) H.put(v.x + Math.sin(i * 1.7) * 0.07, v.y + 0.05 + i * 0.02 + jump, v.z + Math.cos(i * 1.7) * 0.07, 0.95, 0.15 * i, i, 1.4);
  } else if (m.a) {
    m.a.headTop(q);
    const n = z && ph < POSLEDNI ? z.h[0] : 0,
      jump = S.pop && S.pop[0] === 0 ? Math.sin((S.pop[1] / 0.9) * Math.PI) * 1.3 : 0,
      y = q.y - 0.16;
    s.hat.position.set(q.x, y + n * 0.06 + jump, q.z);
    s.hat.rotation.set(0.05 * n, m.yaw, 0.06 * n + jump * 2);
    for (let i = 0; i < n; i++) H.put(q.x, y + 0.02 + i * 0.055, q.z + 0.02, 0.95, 0, 0.5 + i * 0.9, 0);
  }
  // in the air
  for (let i = S.fly.length - 1; i >= 0; i--) {
    const f = S.fly[i];
    f.t += dt;
    if (f.t < 0) continue;
    const k = f.t / f.d,
      b = f.b();
    if (k >= 1) {
      if (f.hit) fx('bobek', { x: b.x, z: b.z, vol: 0.5 });
      S.fly.splice(i, 1);
      continue;
    }
    H.put(lerp(f.a.x, b.x, k), lerp(f.a.y, b.y, k) + 4 * f.h * k * (1 - k), lerp(f.a.z, b.z, k), 1.05, f.t * 9, i, f.t * 7);
  }
  if (show.done(g) && !z) leftovers(g);
  // his beer in a long arc into the empty mug
  if (S.pour > 0 && S.n.a) {
    S.pour -= dt;
    const o = g.team0.owner,
      a = S.n.a.mouth(V3()),
      b = o.a.hand('L', V3());
    g.parts.add(a.x, a.y + 0.05, a.z, (b.x - a.x) / 0.7, (b.y - a.y) / 0.7 + 2.45, (b.z - a.z) / 0.7, { c: [1, 0.78, 0.2], s: 0.035, g: 7, d: 0.7, glow: 0.4 });
  }
  // at the end it rains what flew up there with us
  if (S.rain > 0) {
    S.rain -= dt;
    if (every('dest', 0.13)) {
      const a = Math.random() * 6.28,
        r = 1.5 + Math.random() * 6;
      S.drop = [...(S.drop || []), { x: p.x + Math.sin(a) * r, z: p.z + Math.cos(a) * r, y: p.y + 9, vy: 0, a, t: 9 }];
    }
  }
  if (S.drop) {
    for (const d of S.drop) {
      d.vy -= 11 * dt;
      d.y += d.vy * dt;
      d.t -= dt;
      const gy = g.W.height(d.x, d.z) + 0.06;
      if (d.y < gy) {
        if (d.vy < -2) fx('bobek', { x: d.x, z: d.z, vol: 0.4 });
        d.y = gy;
        d.vy *= -0.38;
      }
      H.put(d.x, d.y, d.z, 1.05, d.vy > 0.1 || d.y > gy + 0.1 ? d.y * 3 : 0, d.a, 0);
    }
    S.drop = S.drop.filter(d => d.t > 0);
    if (!S.drop.length && !(S.rain > 0)) S.drop = null;
  }
  H.end();
  // spatula in his mouth, glasses that catch the light
  s.sp.visible = !!S.n.a && ph !== TICHO && !S.n.beat;
  if (S.n.a) {
    S.n.a.mouth(q);
    s.sp.position.copy(q).y -= 0.03;
    s.sp.rotation.set(0, S.n.yaw + 0.35, 0);
    if (S.glint > 0) {
      S.glint -= dt;
      S.n.a.headTop(q);
      const f = S.n.yaw;
      for (const o of [-0.07, 0.07]) g.parts.add(q.x + Math.sin(f) * 0.2 + Math.cos(f) * o, q.y - 0.3, q.z + Math.cos(f) * 0.2 - Math.sin(f) * o, 0, 0.1, 0, { c: [1, 1, 0.9], glow: 3, s: 0.05, g: 0, d: 0.15 });
    }
  }
  // the rope under the balloon
  if (s.rope.visible) {
    const e = g.ents.find(o => o.x.lano && o.a),
      a = V3(p.x, p.y - 0.3, p.z),
      b = e ? e.a.hand('R', V3()) : V3(s.r.x, g.W.height(s.r.x, s.r.z) + 0.1, s.r.z);
    s.rope.position.copy(a);
    s.rope.lookAt(b);
    s.rope.scale.set(1, 1, a.distanceTo(b));
    s.stake.position.set(b.x, b.y - 0.1, b.z);
    s.stake.rotation.set(1.2, time * (e ? 0 : 5), 0);
  }
  // smoke hangs from the roof down to the ears of the dog
  s.smoke = damp(s.smoke, ph === TMA ? 1 : 0, ph === TMA ? 0.9 : 3, dt);
  if (s.smoke > 0.03) {
    const c = g.cam.p,
      K = s.puffs;
    K.m.visible = true;
    K.begin();
    for (const [x, y, zz, r, i] of s.pf) {
      const X = p.x + x + Math.sin(time * 0.3 + i) * 0.4,
        Y = p.y + lerp(2.6, y, s.smoke) + Math.sin(time * 0.5 + i * 2) * 0.08,
        Z = p.z + zz + Math.cos(time * 0.25 + i) * 0.35,
        d = hyp(X - c.x, Y - c.y, Z - c.z),
        near = clamp((d - 1.1) / 1.2);
      K.put(X, Y, Z, r * s.smoke * near, 0, time * 0.1 + i, 0);
    }
    K.end();
  }
}

// ---------- what each of the two sees ----------
const SMOKE = '146,141,132';
function fogView(g, z, dt) {
  const on = z && z.ph === TMA && inside(g.me, 2),
    d = S.fog;
  S.fv = damp(S.fv || 0, on ? 1 : 0, on ? 1.1 : 4, dt);
  const o = S.fv > 0.02;
  if (!o) {
    if (S.fogOn) d.style.visibility = 'hidden';
    S.fogOn = 0;
    return;
  }
  const dog = g.me.kind === 'dog' || g.role === 'both';
  if (S.fogOn !== (dog ? 1 : 2)) {
    S.fogOn = dog ? 1 : 2;
    d.style.visibility = 'visible';
    d.style.background = dog
      ? `linear-gradient(to bottom, rgba(${SMOKE},.95) 0, rgba(${SMOKE},.75) 18%, rgba(${SMOKE},0) 42%)`
      : `radial-gradient(circle at 50% 58%, rgba(${SMOKE},0) 0, rgba(${SMOKE},.35) 14vh, rgba(${SMOKE},.93) 34vh, rgb(${SMOKE}) 46vh)`;
  }
  d.style.opacity = S.fv.toFixed(2);
}
function camera(g, z, dt, cam) {
  const c = g.cam,
    m = g.me,
    p = S.p;
  let ex, ey, ez, tx, ty, tz, k = 5;
  if (z.ph === JIDLO) {
    // a theatre: the table in front, the cook behind it
    const l = local(m),
      x = clamp(l.x * 0.35 + 0.35, -1.6, 1.8);
    ex = p.x + x;
    ey = p.y + 2.25;
    ez = p.z + 5.1 + clamp(l.z - 1.6, 0, 3) * 0.7;
    tx = p.x + x * 0.9;
    ty = p.y + 0.72;
    tz = p.z - 0.7;
  } else if (z.ph === TICHO || (z.ph === KONEC && z.t < 3.6)) {
    // his face
    const n = S.n,
      f = n.yaw + (z.ph === TICHO ? 0.35 : 1.15), // at the end the dog sits in front of him

      d = z.ph === TICHO ? lerp(2.1, 1.35, clamp(z.t / 2.6)) : 1.7,
      back = z.ph === TICHO && z.t > 2.6 ? 2.6 : 0;
    ex = n.pos.x + Math.sin(f) * (d + back);
    ez = n.pos.z + Math.cos(f) * (d + back);
    ey = p.y + 0.95 + back * 0.15;
    tx = n.pos.x + Math.sin(n.yaw) * 0.25;
    tz = n.pos.z + Math.cos(n.yaw) * 0.25;
    ty = p.y + 0.88;
    k = 9;
  } else if (z.ph === TMA && m.kind === 'dog') {
    // under the smoke
    free(g, dt);
    ex = m.pos.x - Math.sin(c.yaw) * 2.5;
    ez = m.pos.z - Math.cos(c.yaw) * 2.5;
    ey = p.y + 0.62;
    tx = m.pos.x + Math.sin(c.yaw) * 1.5;
    tz = m.pos.z + Math.cos(c.yaw) * 1.5;
    ty = p.y + 0.55;
    k = 9;
  } else if (flying(z)) {
    if (m.x.up) {
      // from the side of the floor, the park far below
      const l = local(m);
      free(g, dt);
      const D = 6.8;
      ex = p.x + l.x * 0.4 - Math.sin(c.yaw) * D;
      ez = p.z + l.z * 0.4 - Math.cos(c.yaw) * D;
      ey = p.y + 2.05;
      tx = p.x + l.x * 0.5;
      tz = p.z + l.z * 0.5;
      ty = p.y + 0.7;
      k = 7;
    } else {
      // behind the owner, looking up at what he is holding
      const u = Math.atan2(p.x - m.pos.x, p.z - m.pos.z),
        d = clamp(hyp(p.x - m.pos.x, p.z - m.pos.z), 1, 14);
      if (c.free <= 0) c.yaw = dampA(c.yaw, u, 2.2, dt);
      ex = m.pos.x - Math.sin(c.yaw) * 5.4;
      ez = m.pos.z - Math.cos(c.yaw) * 5.4;
      ey = m.pos.y + 1.7;
      tx = m.pos.x + Math.sin(u) * d * 0.45;
      tz = m.pos.z + Math.cos(u) * d * 0.45;
      ty = m.pos.y + 1.3 + (p.y - m.pos.y) * 0.42;
      k = 7;
      c.free = Math.max(0, c.free - dt);
    }
  } else if (z.ph >= POSLEDNI && inside(m, 5)) {
    ex = p.x + 0.7;
    ey = p.y + 1.7;
    ez = p.z + 4.6;
    tx = p.x + 0.35;
    ty = p.y + 0.75;
    tz = p.z;
  } else {
    S.cm = 0;
    return false;
  }
  const s = S;
  s.e ||= V3();
  s.l ||= V3();
  const q = s.cm !== z.ph && (s.cm === 0 || s.cm === undefined || z.ph === TICHO || z.ph === TMA || z.ph === LET) ? 1 : 1 - Math.exp(-k * dt);
  s.cm = z.ph;
  s.e.lerp(V.set(ex, Math.max(ey, g.W.height(ex, ez) + 0.35), ez), q);
  s.l.lerp(V.set(tx, ty, tz), q);
  cam.up.set(0, 1, 0);
  cam.position.copy(s.e);
  c.sh = Math.max(0, c.sh - dt * 0.8);
  if (c.sh > 0) {
    const j = c.sh * c.sh * 0.5;
    cam.position.x += Math.sin(g.time * 61) * j;
    cam.position.y += Math.sin(g.time * 53) * j;
  }
  cam.lookAt(s.l);
  if (Math.abs(cam.fov - g.gfx.baseFov) > 0.05) {
    cam.fov = g.gfx.baseFov;
    cam.updateProjectionMatrix();
  }
  if (z.ph === JIDLO || z.ph >= POSLEDNI) c.yaw = Math.atan2(s.l.x - s.e.x, s.l.z - s.e.z);
  c.t.copy(s.l);
  g.fxv.dof = [30, 140, 0.7];
  g.fxv.fade = damp(g.fxv.fade, 1, 3, dt);
  return true;
}
// the camera turns behind the walking body unless the player looks around
function free(g, dt) {
  const c = g.cam,
    m = g.me;
  c.free = Math.max(0, c.free - dt);
  if (c.free > 0 || m.in.m < 0.2) return;
  const w = Math.atan2(Math.sin(Math.atan2(m.vx, m.vz) - c.yaw), Math.cos(Math.atan2(m.vx, m.vz) - c.yaw));
  if (hyp(m.vx, m.vz) > 0.6 && Math.abs(w) < 2.4) c.yaw += w * (1 - Math.exp(-1.6 * dt));
}
