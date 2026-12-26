// Pan Jindra and pan Oldřich from the cleaning service. One rule, never broken: whatever lies on the ground belongs on the cart.
// The host moves them (state S). Everybody else reads x of the first man: { m: state, p: who pushes, c: [bodies on the cart], h: [poop, food], k: [x, z, yaw] of a cart nobody holds }.
// A player on the cart: e.x.nal = 1, lying in the yard: e.x.nal = 2 + number of the yard, e.x.nk = where he steers. His own phone moves his body (e.ov).
import { V3, clamp, damp, dampA, wrap } from '../actors.js';
import { fx, sample, every } from '../audio.js';
import { L } from '../data.js';
import { cart, yard, lay, hold, bayX, BED, ARM } from '../lide/vozik.js';

// every text of the two; once, then they work in silence
const TX = {
  hrac: ['Dobrý den. S dovolením.', 'Nohy nahoru, prosím.'],
  odpor: ['To je dobře. Nohy dovnitř, prosím.'],
  jsem: ['Mně nic není!'],
  kolega: ['Pardon, kolego.'],
  rychle: ['Jak si přejete.'],
  ceka: ['Jen klid. My počkáme.'],
  dvur: ['Hezký zbytek dne.'],
  vyklopil: ['Nic se nestalo. My to uklidíme.'],
  pauza: ['Tak tady, prosím. Máme svačinu.'],
  pad: ['Omlouvám se.', 'To byla moje chyba.'],
  odvoz: ['Děkuju za odvoz.', 'Byli moc milí.'],
};
const IDS = [1901, 1902],
  LOOK = {
    uklidJ: { id: 'jindra', name: 'pan Jindra', sex: 'm', skin: 0xe0a585, iris: 0x5a7a9a, wide: 0.82, cheek: 0.92, nose: 1.5, brow: 0.8, hair: { t: 'side', c: 0xb9b9b5 }, beard: 'must', beardc: 0x9a9a96, top: { t: 'vest', c: 0xb9dc1e, shirt: 0xf4f2ec }, bot: { t: 'pants', c: 0x4a5058 }, shoes: 0x1c1c20, hat: { t: 'hat', c: 0x2a2a30, c2: 0xb9dc1e } },
    uklidO: { id: 'oldrich', name: 'pan Oldřich', sex: 'm', skin: 0xe6a88c, iris: 0x6a5a48, wide: 1.2, belly: 1.6, cheek: 1.12, nose: 1.1, smile: 1, hair: { t: 'buzz', c: 0x6a5040 }, glasses: 'round', top: { t: 'vest', c: 0xb9dc1e, shirt: 0xf4f2ec }, bot: { t: 'pants', c: 0x4a5058 }, shoes: 0x1c1c20, hat: { t: 'hat', c: 0x2a2a30, c2: 0xb9dc1e } },
  },
  // one yard for every part of the park, the nearest one counts: nobody rides across the whole park
  AT = [
    [-47, 4],
    [385, 62],
    [262, 48],
    [124, -58],
    [-135, 58],
  ],
  FULL = 3, // bodies on the cart
  RIDE = 42, // seconds, then they tip it where they are
  FREE = 14, // seconds of peace after a ride
  LIE = 10; // seconds in the yard, then he gets up by himself
const hyp = Math.hypot,
  r2 = v => Math.round(v * 100) / 100,
  sin = Math.sin,
  cos = Math.cos;

const key = o => (o.team ? o.team.id + ':' + o.kind[0] : 'n' + o.i);
const find = (g, k) => {
  if (!k) return null;
  if (k[0] === 'n' && !k.includes(':')) return g.npcBy(+k.slice(1)) || null;
  const [id, q] = k.split(':'),
    t = g.teams.find(z => String(z.id) === id);
  return t ? (q === 'o' ? t.owner : t.dog) : null;
};
const mate = e => (e.kind === 'dog' ? e.team.owner : e.team.dog);
const dist = (a, b) => hyp(a.pos.x - b.pos.x, a.pos.z - b.pos.z);
const men = g => IDS.map(i => g.npcBy(i));
const X = g => (g.npcBy(IDS[0]) || { x: {} }).x;

// ---------- the yards ----------
let sites = [];
function findSites(g) {
  const W = g.W;
  sites = AT.map(([x, z]) => {
    const n = W.nodes[W.nearest(x, z)];
    let b = null,
      bs = 1e9;
    for (let r = 5; r < 17; r += 1.5)
      for (let i = 0; i < 20; i++) {
        const a = (i / 20) * 6.283,
          px = n.x + sin(a) * r,
          pz = n.z + cos(a) * r;
        if (W.dist(px, pz) < 5 || W.near(px, pz, 5, []).length) continue;
        const h = W.height(px, pz),
          c = cos(a) * 4,
          s = sin(a) * 4,
          k = Math.abs(W.height(px + c, pz - s) - h) + Math.abs(W.height(px - c, pz + s) - h) + r * 0.03;
        if (k < bs) {
          bs = k;
          b = { x: px, z: pz, yaw: a + Math.PI, y: h };
        }
      }
    b ||= { x: n.x + 3, z: n.z + 3, yaw: Math.PI * 1.25, y: W.height(n.x + 3, n.z + 3) };
    b.fx = b.x + sin(b.yaw) * 2.7;
    b.fz = b.z + cos(b.yaw) * 2.7;
    return b;
  });
}
const nearSite = p => sites.reduce((b, s, i) => (hyp(s.x - p.x, s.z - p.z) < hyp(sites[b].x - p.x, sites[b].z - p.z) ? i : b), 0);
// where in the yard: four legs belong to BIO, two legs to LADIES AND GENTLEMEN
function bay(s, o, i, out) {
  const four = o.team ? o.kind === 'dog' : o.quad,
    x = bayX(four ? 1 : 3),
    y = (four ? 0.34 : 0.27) + i * 0.3;
  return out.set(s.x + cos(s.yaw) * x, s.y + y, s.z - sin(s.yaw) * x);
}

// ---------- the cart as this phone sees it ----------
const K = { x: 0, y: 0, z: 0, yaw: 0, v: 0, m: null };
function cartStep(g, dt) {
  const [J, O] = men(g),
    x = J.x;
  let tx, tz, ty;
  if (x.k) [tx, tz, ty] = x.k;
  else {
    const P = x.p ? O : J;
    ty = P.yaw;
    tx = P.pos.x + sin(ty) * ARM;
    tz = P.pos.z + cos(ty) * ARM;
  }
  const px = K.x,
    pz = K.z,
    far = hyp(tx - px, tz - pz) > 5,
    k = far ? 1 : 1 - Math.exp(-16 * dt);
  K.x += (tx - K.x) * k;
  K.z += (tz - K.z) * k;
  K.yaw = far ? ty : dampA(K.yaw, ty, 14, dt);
  K.y = g.W.height(K.x, K.z);
  K.v = far ? 0 : damp(K.v, hyp(K.x - px, K.z - pz) / Math.max(dt, 0.001), 9, dt);
  K.pitch = -Math.atan2(g.W.height(K.x + sin(K.yaw), K.z + cos(K.yaw)) - g.W.height(K.x - sin(K.yaw), K.z - cos(K.yaw)), 2) + (x.m === 'sype' ? 0.4 : 0);
  const m = K.m,
    see = hyp(K.x - g.cam.p.x, K.z - g.cam.p.z) < 85;
  m.visible = see;
  if (!see) return;
  m.position.set(K.x, K.y + Math.abs(sin(g.time * 13)) * 0.012 * Math.min(3, K.v), K.z);
  m.rotation.set(K.pitch, K.yaw, 0, 'YXZ');
  m.lamp.scale.setScalar(0.85 + 0.35 * Math.max(0, sin(g.time * 7)));
  const h = x.h || [0, 0];
  m.kus.forEach((q, i) => (q.visible = i < 3 ? h[0] > i : h[1] > i - 3));
  // one wheel squeaks, you hear them coming
  K.sq = (K.sq || 0) + K.v * dt;
  if (K.sq > 1.7) {
    K.sq = 0;
    fx('kvik', { x: K.x, z: K.z, vol: 0.11 });
  }
}
// where a body lies on the cart: like logs, every second one the other way round
function slot(i, out) {
  const s = sin(K.yaw),
    c = cos(K.yaw),
    sd = [0, 0.13, -0.12][i % 3];
  return out.set(K.x + c * sd, K.y + BED + i * 0.3 + Math.abs(sin(K.x * 3 + K.z * 3)) * 0.02 * Math.min(4, K.v), K.z - s * sd);
}

// ---------- the host's side ----------
const S = {};
const reset = g => {
  Object.assign(S, { m: 'jde', t: 0, p: 0, c: [], h: [0, 0], k: null, rest: 0, im: {}, skip: {}, lie: [], tr: null, trT: 0, go: 0, bo: 0, on: 1, T: 0, tg: null });
  for (const n of men(g)) for (const k of ['m', 'p', 'c', 'h', 'k']) delete n.x[k];
};
const set = (m, o) => {
  S.m = m;
  S.t = 0;
  Object.assign(S, o);
};
const up = n => !(n.down > 0) && !n.x.nal;
const NOT = ['vendor', 'boss', 'sit', 'statue', 'hare', 'dog', 'bookie'];
// who or what lies there and is not on the cart yet
function lying(g, P, r, onlyBodies) {
  let b = null,
    bd = r;
  const see = (o, x, z, k, w = 0) => {
    const d = hyp(x - P.pos.x, z - P.pos.z) + w;
    if (d < bd && !(S.skip[k] > g.time)) {
      bd = d;
      b = { o, k, x, z };
    }
  };
  if (S.c.length < FULL) {
    for (const e of g.ents) {
      const k = key(e),
        t = e.team;
      if (!(e.x.ko || e.down > 0.15) || e.x.nal || e.x.cap || e.ov || e.thr || t.sp || (t.cart && e.kind === 'owner') || S.im[k] > g.time || mate(e).x.nal) continue;
      if (e.air > 0.8 || (g.tug && g.tug.e.team === t) || (e === g.me && g.busy())) continue;
      see(e, e.pos.x, e.pos.z, k, -3);
    }
    for (const n of g.npcs) if (n.a && n.down > 0.3 && !n.x.nal && !n.ov0 && (!n.ov || IDS.includes(n.i)) && !n.latch && !(n.sunk > 0) && n.ballT === undefined && !NOT.includes(n.type) && n !== P && !(S.im[key(n)] > g.time)) see(n, n.pos.x, n.pos.z, key(n));
  }
  if (!onlyBodies && S.h[0] + S.h[1] < 5) {
    // things have to lie there for a while, the dog and the green patrol go first
    for (const p of g.poops) if (g.time - p.t > 30) see({ poop: p }, p.pos.x, p.pos.z, p.id);
    for (const f of g.foods) if (g.time - f.t > 25) see({ food: f }, f.pos.x, f.pos.z, f.id);
  }
  return b;
}
const still = (g, q) => {
  const o = q.o;
  if (o.poop) return g.poops.includes(o.poop);
  if (o.food) return g.foods.includes(o.food);
  return !o.x.nal && (o.team ? !!o.x.ko || o.down > 0.05 : o.down > 0.05);
};
function takeItem(g, o) {
  const l = o.poop ? g.poops : g.foods,
    q = o.poop || o.food;
  l.splice(l.indexOf(q), 1);
  q.m.removeFromParent();
  g.send({ k: 'gone', id: q.id });
  S.h[o.poop ? 0 : 1]++;
}
// people of the park on the cart
function loadNpc(g, n) {
  n.x.nal = 1;
  n.v = n.vx = n.vz = 0;
  n.pth = null;
  n.n = undefined;
  if (!IDS.includes(n.i)) {
    n.ov = q => {
      q.down = 0.25; // under the limit at which the other phones would let him fall again
      q.v = 0;
      return true;
    };
    n.ov.uklid = 1;
  }
}
function freeNpc(g, n, fall) {
  if (!n) return;
  delete n.x.nal;
  if (n.ov && n.ov.uklid) delete n.ov;
  n.down = 0;
  S.im[key(n)] = g.time + 9;
  if (!['walker', 'runner', 'kuryr', 'cop', 'uklid'].includes(n.type)) n.bk = 1;
  if (fall) n.fall(1.1, (Math.random() - 0.5) * 4, (Math.random() - 0.5) * 4);
}
// everything falls off
function spill(g, by) {
  for (const k of S.c) {
    const o = find(g, k);
    if (!o) continue;
    S.im[k] = g.time + (o.team ? FREE : 6);
    if (o.team) cast(g, 'vypad', { h: k, a: K.yaw + (by || 1.4) });
    else {
      n0(o);
      freeNpc(g, o, 1);
    }
  }
  if (S.c.length) cast(g, 'rach', { x: r2(K.x), z: r2(K.z) });
  S.c = [];
}
const n0 = o => {
  o.pos.x = K.x + cos(K.yaw) * 0.9;
  o.pos.z = K.z - sin(K.yaw) * 0.9;
};
const move = (g, n, dt) => {
  n.pos.x += sin(n.yaw) * n.v * dt;
  n.pos.z += cos(n.yaw) * n.v * dt;
  g.W.collide(n.pos, 0.3);
};
const path = (g, n, x, z) => {
  const W = g.W;
  n.pth = hyp(x - n.pos.x, z - n.pos.z) > 14 ? W.route(W.nearest(n.pos.x, n.pos.z), W.nearest(x, z)).slice(1) : null;
  if (n.pth && !n.pth.length) n.pth = null;
};

const HOST = {
  // on the way: work first, then whoever looks as if he was going to fall again, then a walk
  jde(P, H, dt, g) {
    if (S.k) {
      // the cart stands somewhere alone
      if (P.go(S.k[0] - sin(S.k[2]) * ARM, S.k[1] - cos(S.k[2]) * ARM, 3, dt, 0.35) || S.t > 9) {
        P.yaw = S.k[2];
        S.k = null;
      }
      return;
    }
    if (S.c.length || S.h[0] + S.h[1] >= 5) return ride(g, P);
    if ((S.rest -= dt) > 0) {
      P.v = damp(P.v, 0, 6, dt);
      return;
    }
    S.scan = (S.scan || 0) - dt;
    if (S.scan < 0) {
      S.scan = 0.2;
      const q = lying(g, P, 24);
      if (q) return set('knemu', { tg: q });
    }
    const e = S.tr;
    if (e && (S.trT -= dt) > 0 && !e.x.nal) {
      const d = dist(e, P);
      if (d < 5.5) {
        P.v = damp(P.v, 0, 8, dt);
        P.face(e.pos.x, e.pos.z, dt, 5);
        if (!S.trS && S.trT < 28) {
          S.trS = 1;
          if (every('uklC', 200)) H.say(TX.ceka, { force: 1 });
        }
      } else P.go(e.pos.x, e.pos.z, clamp(d - 3, 1.2, 5.4), dt, 5);
      return;
    }
    S.tr = null;
    P.walk(1.35, dt);
  },
  knemu(P, H, dt, g) {
    const q = S.tg;
    if (!still(g, q) || S.t > 7) {
      if (S.t > 7) S.skip[q.k] = g.time + 40;
      return set('jde');
    }
    if (!q.o.poop && !q.o.food) {
      q.x = q.o.pos.x;
      q.z = q.o.pos.z;
    }
    const body = q.o.pos;
    if (P.go(q.x, q.z, body ? 5.6 : 2.2, dt, 1.75) || hyp(q.x - K.x, q.z - K.z) < 1) set('naklada', { got: 0 });
  },
  naklada(P, H, dt, g) {
    const q = S.tg,
      o = q.o;
    P.v = 0;
    P.face(q.x, q.z, dt, 9);
    if (!S.got) {
      if (!still(g, q)) return set('jde');
      S.got = 1;
      S.c0 = S.c.length;
      if (o.poop || o.food) {
        takeItem(g, o);
        cast(g, 'ohnul', {});
        return;
      }
      S.c.push(q.k);
      cast(g, 'nal', { h: q.k });
      if (!o.team) loadNpc(g, o);
      if (o.team) {
        if (every('uklH', 90)) P.say(TX.hrac, { force: 1 });
        else S.said = 1;
      } else if (o.type === 'uklid' && every('uklK', 120)) P.say(TX.kolega, { force: 1 });
    }
    if (S.t > (o.pos ? 1.15 : 0.7)) set(S.m2 || 'jde');
  },
  // to the yard. Whoever lies on the cart steers it, they would never contradict a customer
  veze(P, H, dt, g) {
    S.T += dt;
    const s = sites[S.s],
      pass = S.c.map(k => find(g, k)).find(o => o && o.team),
      lean = pass ? pass.x.nk || 0 : 0;
    if (pass && !S.said && S.T > 1.7) {
      S.said = 1;
      cast(g, 'rec', { h: key(pass) });
      setTimeout(() => H.a && up(H) && H.say(TX.odpor, { force: 1 }), 1300);
    }
    S.bo -= dt;
    let v = S.bo > 0 ? 6.6 : 3.4;
    // the runner never stops, on a cart he is the engine
    if (S.c.some(k => (find(g, k) || {}).type === 'runner')) v *= 1.45;
    // the partner on the leash holds them back, or runs behind
    if (pass && pass.team.on) v *= 1 - 0.55 * clamp((pass.team.tens || 0) - 0.5);
    if (Math.abs(lean) > 0.15) {
      P.yaw += lean * 2 * dt;
      P.v = damp(P.v, v, 4, dt);
      S.off = 0.7;
    } else {
      if (S.off > 0 && (S.off -= dt) <= 0) path(g, P, s.fx, s.fz);
      if (S.off > 0) P.v = damp(P.v, v, 4, dt);
      else if (P.pth) P.walk(v, dt);
      else if (P.go(s.fx, s.fz, v, dt, 1.6)) return set('sype', { got: 0, tady: 0 });
    }
    if (S.T > RIDE) return set('sype', { got: 0, tady: 1 });
    // whoever is in the way lies down, and whatever lies there belongs on the cart
    if (P.v > 2.4) {
      const fx_ = K.x + sin(K.yaw) * 0.9,
        fz = K.z + cos(K.yaw) * 0.9;
      for (const n of g.npcs) if (n.a && n.down <= 0 && !n.x.nal && !IDS.includes(n.i) && !NOT.includes(n.type) && !n.latch && hyp(n.pos.x - fx_, n.pos.z - fz) < 0.85) g.knock(n, sin(K.yaw) * P.v * 0.5, cos(K.yaw) * P.v * 0.5, pass || null);
      if (P.v > 4.5) for (const e of g.ents) if (!e.x.nal && !(e.down > 0) && !(S.im['p' + key(e)] > g.time) && hyp(e.pos.x - fx_, e.pos.z - fz) < 0.75) {
        S.im['p' + key(e)] = g.time + 10;
        cast(g, 'pad', { h: key(e), vx: r2(sin(K.yaw) * 4), vz: r2(cos(K.yaw) * 4) });
      }
    }
    S.scan = (S.scan || 0) - dt;
    if (S.scan < 0 && S.c.length < FULL) {
      S.scan = 0.2;
      const q = lying(g, P, 5.5, 1);
      if (q) set('knemu', { tg: q });
    }
  },
  sype(P, H, dt, g) {
    P.v = 0;
    const s = S.tady ? null : sites[S.s];
    if (s) P.face(s.x, s.z, dt, 6);
    if (S.t > 0.7 && !S.got) {
      S.got = 1;
      if (!s) {
        if (every('uklP', 120)) H.say(TX.pauza, { force: 1 });
        spill(g);
      } else {
        const N = [0, 0];
        for (const k of S.c) {
          const o = find(g, k);
          if (!o) continue;
          const four = o.team ? o.kind === 'dog' : o.quad ? 1 : 0,
            i = N[+!!four]++;
          if (o.team) {
            S.im[k] = g.time + FREE + LIE;
            cast(g, 'dole', { h: k, s: S.s, i });
          } else {
            o.x.nal = 2 + S.s;
            o.x.ni = i;
            S.lie.push({ n: o, t: 3 + i * 1.4 });
          }
        }
        if (S.c.length && every('uklD', 90)) P.say(TX.dvur, { force: 1 });
        cast(g, 'rach', { x: r2(s.x), z: r2(s.z) });
        S.c = [];
        S.h = [0, 0];
      }
    }
    if (S.t > 1.7) set('jde', { rest: s ? 2.5 : 6 });
  },
};
function ride(g, P) {
  // a stop on the way does not start the clock again
  if (!S.riding) {
    S.T = 0;
    S.said = S.c.length ? S.said : 1;
    S.riding = 1;
    S.bo = 0;
    S.s = nearSite(P.pos);
  }
  path(g, P, sites[S.s].fx, sites[S.s].fz);
  S.off = 0;
  set('veze');
}
function hostStep(g, dt) {
  const N = men(g);
  if (!S.on || S.g !== g) {
    S.g = g;
    reset(g);
  }
  S.t += dt;
  if (!S.c.length && S.m !== 'veze' && S.m !== 'knemu' && S.m !== 'naklada') S.riding = 0;
  // the one who stands pushes
  if (!up(N[S.p])) {
    if (!S.k) S.k = [r2(K.x), r2(K.z), r2(K.yaw)];
    if (up(N[1 - S.p])) {
      S.p = 1 - S.p;
      set('jde', { rest: 0 });
    }
  }
  const P = N[S.p],
    H = N[1 - S.p];
  if (up(P)) {
    HOST[S.m](P, H, dt, g);
    move(g, P, dt);
  }
  if (up(H)) {
    // the other one walks beside the cart, and jumps aside for the wall
    const s = sin(P.yaw),
      c = cos(P.yaw),
      sd = S.m === 'naklada' || S.m === 'sype' ? 0.95 : 1.15;
    if (H.go(P.pos.x + s * 1.0 - c * sd, P.pos.z + c * 1.0 + s * sd, Math.max(2.2, P.v * 1.25), dt, 0.45)) H.face(P.pos.x + s * 4, P.pos.z + c * 4, dt, 5);
    if (dist(H, P) > 14) H.pos.copy(P.pos);
    move(g, H, dt);
  }
  // those who were delivered get up, brush themselves off and go on
  for (let i = S.lie.length - 1; i >= 0; i--) {
    const q = S.lie[i];
    if ((q.t -= dt) > 0) continue;
    S.lie.splice(i, 1);
    delete q.n.x.ni;
    freeNpc(g, q.n);
    if (q.n.type !== 'uklid' && every('uklO', 150)) q.n.say(TX.odvoz, { force: 1 });
  }
  // who fell twice in a while will fall again: they stay near him
  for (const e of g.ents) {
    const d = e.down > 0.3;
    if (d && !e.uklF) {
      if (g.time - (e.uklT || -99) < 45 && !S.tr && !S.c.length && !(S.im[key(e)] > g.time)) {
        if (dist(e, P) > 45 && g.bother('uklid', 60)) come(g, e, N, 16, 24);
        if (dist(e, P) <= 45) Object.assign(S, { tr: e, trT: 34, trS: 0 });
      }
      e.uklT = g.time;
    }
    e.uklF = d;
    // out cold and nobody around: they are on their way
    if (e.x.ko && !e.x.cap && !e.x.nal) {
      e.uklK = (e.uklK || 0) + dt;
      if (e.uklK > 3 && S.m === 'jde' && !S.c.length && dist(e, P) > 24 && !(S.im[key(e)] > g.time)) come(g, e, N, 14, 20);
    } else e.uklK = 0;
  }
  // always somewhere around, never in front of your eyes
  if ((S.go -= dt) < 0) {
    S.go = 20;
    if (S.m === 'jde' && !S.c.length && !g.ents.some(e => dist(e, P) < 75)) come(g, g.ents[Math.floor(Math.random() * g.ents.length)], N, 30, 48);
  }
  const x = N[0].x;
  x.m = S.m;
  x.p = S.p;
  if (S.c.length) x.c = S.c;
  else delete x.c;
  if (S.h[0] + S.h[1]) x.h = S.h;
  else delete x.h;
  if (S.k) x.k = S.k;
  else delete x.k;
}
function come(g, e, N, r0, r1) {
  const s = g.spotNear(e, r0, r1);
  if (!s) return;
  N.forEach((n, i) => {
    n.pos.set(s.x + i, g.W.height(s.x + i, s.z), s.z);
    n.v = 0;
    n.pth = null;
    n.n = undefined;
    n.yaw = Math.atan2(e.pos.x - s.x, e.pos.z - s.z);
  });
  S.k = null;
}
const CMD = {
  // the friend tips the cart
  sypni(g, e) {
    if (!S.c.length || S.m === 'sype') return;
    spill(g);
    set('jde', { rest: 2.5 });
    if (every('uklV', 60)) men(g)[S.p].say(TX.vyklopil, { force: 1 });
  },
  rychle(g, e) {
    if (S.m !== 'veze' && S.m !== 'knemu' && S.m !== 'naklada') return;
    S.bo = 2.4;
    if (every('uklR', 60)) men(g)[S.p].say(TX.rychle, { force: 1 });
  },
};
const order = (g, e, c) => (g.simHost() ? CMD[c](g, e) : g.send({ k: 'uklid:cmd', c, e: key(e) }));

// ---------- the body of a player, always on his own phone ----------
const tv = V3();
function putOn(g, e) {
  e.nalT = 0;
  e.x.nal = 1;
  delete e.x.ko; // from now on the cart has him
  if (e.a.mode !== 'stand' && e.kind === 'owner') e.a.setMode('stand');
  e.a.tumble = 0;
  e.run = 0;
  e.vy = e.air = 0;
  e.ov = onCart;
}
function onCart(e, dt, g) {
  const x = e.x;
  e.nalT += dt;
  e.down = 0.3;
  e.air = e.vy = 0;
  e.run = 0;
  const c = X(g).c;
  if (x.nal === 1) {
    e.vx = sin(K.yaw) * K.v;
    e.vz = cos(K.yaw) * K.v;
    e.pos.x = K.x;
    e.pos.z = K.z;
    e.yaw = K.yaw;
    // the stick says where he would like to go
    const l = e.in.m > 0.2 && e.nalT > 1 ? r2(clamp(wrap(Math.atan2(e.in.x, e.in.z) - K.yaw) * 1.3, -1, 1)) : 0;
    if (l) x.nk = l;
    else delete x.nk;
    // the men do not know about him any more (another phone took over the park)
    e.nalL = c && c.includes(key(e)) ? 0 : (e.nalL || 0) + dt;
    if (e.nalL > 3) letGo(g, e, 0);
  } else {
    const s = sites[x.nal - 2];
    if (!s || e.nalT > LIE) {
      letGo(g, e, s ? s.yaw : 0);
      return false;
    }
    bay(s, e, 0, tv);
    e.pos.x = tv.x;
    e.pos.z = tv.z;
    e.yaw = s.yaw;
    e.vx = e.vz = 0;
  }
  e.v = 0;
  e.sp = hyp(e.vx, e.vz);
  e.pos.y = g.W.height(e.pos.x, e.pos.z);
  return true;
}
function letGo(g, e, dir, hard) {
  delete e.x.nal;
  delete e.x.nk;
  e.ov = null;
  e.nalL = 0;
  e.down = 0;
  e.imu = g.time + 3;
  e.vx = sin(dir) * (hard ? 3.5 : 2.4);
  e.vz = cos(dir) * (hard ? 3.5 : 2.4);
  e.v = 0;
  e.air = hard ? 0.5 : 0.15;
  e.vy = hard ? 2.6 : 4.2;
  e.team.leash.init = false;
  if (hard) g.fall(e, 0.9, 0, 0);
  g.send({ k: 'uklid:hop', h: key(e) });
  hop(g, e);
}
const hop = (g, e) => {
  fx('boing', { x: e.pos.x, z: e.pos.z });
  g.parts.burst(tv.set(e.pos.x, e.pos.y + 0.5, e.pos.z), 14, e.kind === 'dog' ? [0.35, 0.5, 0.15] : [0.85, 0.83, 0.76], { v: 2.2, up: 3, s: 0.05 });
};

// ---------- what everybody sees ----------
const SHOW = {
  ohnul(g) {
    for (const n of men(g)) if (n.a && up(n)) n.a.play('crouch', { dur: 0.7, full: 1 });
    fx('bobek', { x: K.x, z: K.z, vol: 0.4 });
  },
  nal(g, o) {
    for (const n of men(g)) if (n.a && up(n) && key(n) !== o.h) n.a.play('crouch', { dur: 1, full: 1 });
    const e = find(g, o.h);
    if (!e) return;
    e.nalF = { x: e.pos.x, z: e.pos.z, t: 0 };
    fx('svist', { x: K.x, z: K.z, vol: 0.5 });
    setTimeout(() => fx('bum', { x: K.x, z: K.z, vol: 0.8 }), 650);
    if (e.team && e.mine) putOn(g, e);
  },
  rec(g, o) {
    const e = find(g, o.h);
    if (e && every('uklJ', 90)) g.bubble(e, TX.jsem[0], { force: 1, pitch: e.def.sex === 'f' ? 1.35 : 0.9 });
  },
  vypad(g, o) {
    const e = find(g, o.h);
    if (e && e.mine && e.x.nal) letGo(g, e, o.a, 1);
  },
  dole(g, o) {
    const e = find(g, o.h);
    if (!e) return;
    e.nalF = { x: K.x, z: K.z, y: BED, t: 0 };
    if (!e.mine || !e.x.nal) return;
    e.x.nal = 2 + o.s;
    e.nalT = 0;
    delete e.x.nk;
  },
  rach(g, o) {
    fx('bowling', { x: o.x, z: o.z, vol: 0.6 });
    fx('retez', { x: o.x, z: o.z, vol: 0.5 });
    g.parts.dust(o.x, o.z, 9);
  },
  pad(g, o) {
    const e = find(g, o.h);
    if (e && e.mine && !(e.down > 0)) g.fall(e, 1, o.vx, o.vz);
  },
};
const cast = (g, w, o) => {
  g.send({ k: 'uklid:vid', w, ...o });
  SHOW[w](g, o);
};
// lays the drawn body where it belongs; the way there is a short high arc
function draw(g, o, dt) {
  const a = o.a,
    x = o.x,
    c = X(g).c || [];
  if (!a || a.t === o.nalA) return;
  o.nalA = a.t;
  let yaw = K.yaw,
    pitch = K.pitch || 0;
  if (x.nal === 1) {
    const i = Math.max(0, c.indexOf(key(o)));
    slot(i, tv);
    if (i % 2) yaw += Math.PI - 0.12;
    if (i % 2) pitch = -pitch;
  } else {
    const s = sites[x.nal - 2];
    if (!s) return;
    bay(s, o, x.ni || 0, tv);
    yaw = s.yaw + 0.25;
    pitch = 0.16;
  }
  const F = o.nalF;
  if (F && F.t < 0.65) {
    F.t += Math.max(dt, 0.001);
    const k = clamp(F.t / 0.65);
    tv.set(F.x + (tv.x - F.x) * k, F.y ? tv.y + sin(k * 3.14) * 0.7 : g.W.height(F.x, F.z) + (tv.y - g.W.height(F.x, F.z)) * k + sin(k * 3.14) * 0.9, F.z + (tv.z - F.z) * k);
    pitch += (1 - k) * 1.2;
  }
  lay(a, tv, yaw, pitch);
}

// ---------- buttons ----------
const act = (g, e) => {
  const x = e.x,
    o = mate(e),
    own = e.kind === 'owner';
  if (x.nal === 1) return { i: '🛒', n: 'RYCHLEJI', pri: 10, f: () => order(g, e, 'rychle') };
  if (x.nal) return e.nalT > 3 ? { i: '🙋', n: 'VYLÉZT', pri: 10, f: () => letGo(g, e, sites[x.nal - 2].yaw) } : { i: '🛏️', n: '', idle: 1, pri: 10, f() {} };
  if (e.down > 0) return null;
  // friends from other pairs may help as well
  for (const q of [o, ...g.ents]) {
    if (q === e || !q.x.nal) continue;
    if (q.x.nal === 1) {
      if (hyp(K.x - e.pos.x, K.z - e.pos.z) < 2.5) return { i: '🛒', n: 'VYKLOPIT', pri: 8, f: () => order(g, e, 'sypni') };
    } else if (dist(q, e) < 2.6) return { i: own ? '🫱' : '🦷', n: 'VYTÁHNOUT', pri: 9, f: () => pull(g, e, q) };
  }
  return null;
};
function pull(g, e, q) {
  const dir = Math.atan2(e.pos.x - q.pos.x, e.pos.z - q.pos.z);
  e.yaw = dir + Math.PI;
  if (q.mine) letGo(g, q, dir);
  else g.send({ k: 'uklid:ven', h: key(q), d: r2(dir) });
}
// the partner played by the phone runs behind the cart and pulls you out in the yard
const bot = (g, e, dt) => {
  if (e.x.nal) {
    e.in.m = 0;
    return true;
  }
  const o = mate(e);
  if (!o.x.nal || e.down > 0 || e.a.mode === 'drag') return false;
  const b = (e.b.uklid ||= { t: 0 }),
    on = o.x.nal === 1,
    x = on ? K.x - sin(K.yaw) * 3.4 : o.pos.x + sin(o.yaw) * 1.6,
    z = on ? K.z - cos(K.yaw) * 3.4 : o.pos.z + cos(o.yaw) * 1.6,
    d = hyp(x - e.pos.x, z - e.pos.z);
  e.in.x = (x - e.pos.x) / (d || 1);
  e.in.z = (z - e.pos.z) / (d || 1);
  e.in.m = d > 0.6 ? 1 : 0;
  e.in.run = d > 6;
  b.t = !on && d < 1.2 ? b.t + dt : 0;
  if (b.t > 1.3) {
    b.t = 0;
    pull(g, e, o);
  }
  return true;
};

export default {
  id: 'uklid',
  order: 15,
  islands: ['park'],
  init(g) {
    Object.assign(g.defs, LOOK);
    findSites(g);
    const s = sites[1];
    ['uklidJ', 'uklidO'].forEach((d, i) => {
      const n = g.spawn('uklid', d, s.fx + i, s.fz, {}, IDS[i], 1),
        say = n.say;
      n.ov0 = 0;
      n.ov = q => up(q) || !!q.x.nal; // hostStep moves them; a fall is a fall like any other
      // two gentlemen, they do not shout when somebody runs them over
      n.say = (l, o) => (l === L.hit ? every('uklA', 25) && say.call(n, TX.pad, o) : say.call(n, l, o));
    });
    K.x = s.fx;
    K.z = s.fz;
    K.m = cart(g.scene);
    this.yard = yard(g.scene);
    // bodies that somebody else moves
    for (const f of ['moveOwner', 'moveDog']) {
      const o = g[f];
      g[f] = function (e, dt) {
        if (e.ov && e.ov === onCart && onCart(e, dt, g)) return;
        return o.call(g, e, dt);
      };
    }
    const pose = g.pose,
      spin = g.spinDown;
    g.pose = function (e, dt) {
      if (e.x.nal && !e.mine && e.kind === 'owner' && e.a.mode !== 'stand') e.a.setMode('stand');
      if (e.x.nal) e.a.tumble = 0;
      pose.call(g, e, dt);
      if (e.x.nal) draw(g, e, dt);
    };
    g.spinDown = function () {
      if (!g.team0.dog.x.nal && !g.team0.owner.x.nal) return spin.call(g);
    };
    // the robot partner is clumsy, but he never knocks them down by mistake: that is a decision for people
    const knock = g.knock;
    g.knock = function (n, vx, vz, by) {
      // a leash or a sliding body does not disturb them at work either, only a real blow while they push
      if (IDS.includes(n.i) && by && (by.ctl === 'bot' || S.m === 'knemu' || S.m === 'naklada' || hyp(vx, vz) < 3)) return;
      return knock.call(g, n, vx, vz, by);
    };
    g.dvur = p => sites[nearSite(p)];
  },
  host(g, dt) {
    if (!g.paused && g.npcBy(IDS[0]) && g.npcBy(IDS[1])) hostStep(g, dt);
  },
  step(g, dt) {
    if (!g.simHost()) S.on = 0;
    if (!g.npcBy(IDS[0]) || !g.npcBy(IDS[1])) return;
    cartStep(g, dt);
    // only one yard is ever in sight, so there is only one
    const c = g.cam.p,
      s = sites[nearSite(c)],
      Y = this.yard;
    Y.visible = hyp(s.x - c.x, s.z - c.z) < 95;
    Y.position.set(s.x, s.y, s.z);
    Y.rotation.y = s.yaw;
    const x = X(g),
      P = men(g)[x.p || 0];
    if (P.a && !x.k && up(P) && P.a.t !== P.nalA && hyp(P.pos.x - c.x, P.pos.z - c.z) < 30 && x.m !== 'naklada') {
      P.nalA = P.a.t;
      hold(P.a, K.m);
    }
    for (const n of g.npcs)
      if (n.x.nal) {
        // nobody knows about him: the park was taken over by another phone
        if (g.simHost() && !S.c.includes(key(n)) && !S.lie.some(q => q.n === n)) {
          freeNpc(g, n);
          continue;
        }
        if (n.x.nal === 1) {
          n.pos.x = K.x;
          n.pos.z = K.z;
        } else {
          bay(sites[n.x.nal - 2], n, 0, tv);
          n.pos.x = tv.x;
          n.pos.z = tv.z;
        }
        if (!n.a) continue;
        if (n.a.setMode && n.a.mode !== 'stand') n.a.setMode('stand');
        n.a.tumble = 0;
        draw(g, n, dt);
      }
    for (const e of g.ents) if (e.mine && e.x.nal && e.ov !== onCart) delete e.x.nal; // an old save
  },
  act,
  bot,
  msg: {
    cmd(g, o) {
      const e = find(g, o.e);
      if (g.simHost() && e) CMD[o.c](g, e);
    },
    vid(g, o) {
      SHOW[o.w](g, o);
    },
    ven(g, o) {
      const e = find(g, o.h);
      if (e && e.mine && e.x.nal) letGo(g, e, o.d);
    },
    hop(g, o) {
      const e = find(g, o.h);
      if (e) hop(g, e);
    },
  },
  on: {
    // whoever pushes and is run over lets go of everything
    knock({ n }, g) {
      if (!g.simHost() || !IDS.includes(n.i) || !S.on) return;
      if (n === men(g)[S.p]) {
        S.k = [r2(K.x), r2(K.z), r2(K.yaw)];
        spill(g);
        set('jde', { rest: 0 });
      }
    },
  },
  S,
  K,
};
if (typeof window !== 'undefined') window.US = { S, K };
