// Špunt, the lazy one with a passion for socks.
// Standing still he lies down like a rug: people trip over him, he can be dragged like a sack, and he charges for one insane burst.
// BARK = a contagious yawn, the second one puts people to sleep. ACT held at a foot = the sock comes off and is tasted.
import * as T from 'three';
import { toGeo, lin } from '../lp.js';
import { flatMat } from '../gfx.js';
import { fx, sample, every } from '../audio.js';
import { drag } from './lojda.js';

const hyp = Math.hypot, D = (a, b) => hyp(a.pos.x - b.pos.x, a.pos.z - b.pos.z);
// 14 kinds: colour and one tasting note
export const PONOZKY = [
  [0xe9e6da, 'Úterý. Možná středa.'],
  [0x4a4a52, 'Strach, kobliha, křoví.'],
  [0xb5442e, 'Zahrada po dešti. A sýr.'],
  [0x3b5f86, 'Kancelář. Koberec. Smutek.'],
  [0x4f8a3e, 'Tráva. Druhá půlka zápasu.'],
  [0xf2c21c, 'Mladé, trochu drzé.'],
  [0x8a6ad0, 'Lázně. Cizí pantofle.'],
  [0x5a3a1c, 'Dlouhý závěr. Velmi dlouhý.'],
  [0xd98a80, 'Babiččin prášek. Čistá práce.'],
  [0x2b2b35, 'Pohřeb a potom řízek.'],
  [0x7ab0c8, 'Bazén. Neumí plavat.'],
  [0xc07f1e, 'Sklep. Ročník devadesát osm.'],
  [0x96603a, 'Tramvaj číslo devět, vzadu.'],
  [0xf4f1ea, 'Nová. Škoda ji nosit.'],
];
const TXT = {
  bos: ['Mně je nějaká zima na nohu.', 'Ráno jsem měl obě.', 'To bude tím počasím.'],
  ziv: ['Uááá. Promiňte.', 'Já dneska vůbec nespal.'],
  majitel: 'Tuhle znám.',
  kych: 'Hepčí!',
};
const SPI = ['walker', 'runner', 'tour', 'holub', 'cop', 'fet', 'bookie', 'grill'];
const NOHY = [...SPI, 'sit', 'vendor', 'work', 'statue'];
export const isS = e => !!e && e.kind === 'dog' && e.def && e.def.id === 'vousac';
let ti = 0;
const once = (g, n, k, l) => {
  if (g.time - ((n.sbm ||= {})[k] ?? -999) < 600) return;
  n.sbm[k] = g.time;
  setTimeout(() => n.a && n.say(l[ti++ % l.length], { force: 1 }), 1100);
};

// ---------- yawn ----------
export function bark(g, e) {
  if (!every('ziv' + e.team.id, 1.4)) return;
  yawn(g, e);
  g.send({ k: 'povahy:ziv' });
}
export function yawn(g, e) {
  e.yk = 1; // the wide open mouth
  if (hyp(e.pos.x - g.cam.p.x, e.pos.z - g.cam.p.z) < 24) g.ui.bubble(e, 'Uáááh.', { q: 1 });
  sample('chro', { x: e.pos.x, z: e.pos.z, vol: .5, rate: 1.3 });
  g.emit('ziv', { e });
  let said = 0;
  for (const n of g.npcs) {
    if (!SPI.includes(n.type) || !n.a || n.down > 0 || n.quad || D(n, e) > 8) continue;
    if (n.zivT > g.time) {
      n.zivT = 0;
      sleep(g, n);
    } else {
      n.zivT = g.time + 14;
      n.a.face.jaw = 1;
      if (!said++) once(g, n, 'ziv', TXT.ziv);
    }
  }
  // his own people are not immune
  const o = e.team.owner;
  if (o.mine && o.down <= 0 && D(o, e) < 5) {
    if (o.zivT > g.time && g.time - (o.zivL ?? -99) > 12) {
      o.zivT = 0;
      o.zivL = g.time;
      g.fall(o, 1.6);
    } else o.zivT = g.time + 14;
  }
}
// runs on every phone, so nobody shouts as if he had been hit
function sleep(g, n) {
  n.down = 11;
  n.vx = n.vz = 0;
  n.spi = 1;
  n.a.fallT = 11;
  n.a.fallBack = true;
  n.a.setMode('stand');
  n.a.setMode('fall');
  g.emit('usnul', { n });
}
export function wake(g, p, r) {
  for (const n of g.npcs)
    if (n.spi && n.down > .4 && hyp(n.pos.x - p.x, n.pos.z - p.z) < r) {
      n.down = .4;
      if (n.a) n.a.fallT = .4;
    }
}
export function snore(g) {
  for (const n of g.npcs)
    if (n.spi) {
      if (n.down <= 0) n.spi = 0;
      else if (n.a && every('zz' + n.i, 1.3)) {
        const p = n.a.headTop(n.pos.clone());
        g.parts.add(p.x, p.y, p.z, .2, .5, 0, { c: [.9, .95, 1], s: .03, grow: .07, g: -.2, d: 1.2 });
      }
    }
}

// ---------- socks ----------
const kind = n => (n.i ?? 3) % PONOZKY.length;
const foot = (g, e) => {
  const n = g.npcs.filter(q => NOHY.includes(q.type) && q.a && !q.quad && !(q.bosT > g.time) && D(q, e) < 1.9).sort((a, b) => D(a, e) - D(b, e))[0];
  const o = e.team.owner;
  return n || (o.x.bos || D(o, e) > 1.3 ? null : o);
};
export function bos(g, n) {
  n.bosT = g.time + 240;
  if (n.say) once(g, n, 'bos', TXT.bos);
}
export function ownerBos(o) { if (o.mine) { o.x.bos = 1; o.bosL = 70; } }
function sockStep(g, e, dt) {
  const S = e.pon, n = S.n;
  S.t += dt;
  e.v = 0;
  e.a.face.brow = 1;
  if (!n.a || D(n, e) > 2.6 || e.down > 0 || e.team.sp || e.thr) return void (e.pon = null);
  e.yaw = Math.atan2(n.pos.x - e.pos.x, n.pos.z - e.pos.z);
  if (n.say) {
    drag(g, n);
    if (every('pon' + e.team.id, .4)) g.send({ k: 'povahy:noha', i: n.i });
  }
  if (S.t < 1.1) return;
  e.pon = null;
  const own = !n.say, k = own ? 13 : kind(n), M = g.md('povahy');
  fx('boing', { x: e.pos.x, z: e.pos.z });
  e.x.pon = k + 1;
  e.ponT = 7;
  e.vx -= Math.sin(e.yaw) * 4; // it came off
  e.vz -= Math.cos(e.yaw) * 4;
  e.a.do('sniff', 1.6);
  setTimeout(() => e.a && g.bubble(e, own ? TXT.majitel : PONOZKY[k][1], { force: 1, pitch: .7 }), 1500);
  if (own) {
    ownerBos(n);
    g.send({ k: 'povahy:bos' });
  } else {
    bos(g, n);
    g.send({ k: 'povahy:bos', i: n.i });
    if (!(M.ponozky ||= []).includes(k)) {
      M.ponozky.push(k);
      g.earn(e.team, 25, 'Sbírka');
    }
    g.save();
  }
  g.emit('ponozka', { e, n, k });
}
// a barefoot owner catches a cold and wakes everybody the dog has put to sleep
export function cold(g, o, dt) {
  if (!o.x.bos) return;
  o.bosL -= dt;
  o.kych = (o.kych ?? 12) - dt;
  if (o.kych < 0) {
    o.kych = 14;
    g.bubble(o, TXT.kych, { force: 1 });
    wake(g, o.pos, 20);
    g.send({ k: 'povahy:kych' });
    if (o.air <= 0) o.vy = 1.6;
  }
  if (o.bosL < 0) delete o.x.bos;
}
const socks = new Map();
let sg, sm;
export function draw(g) {
  for (const e of g.ents) {
    const k = e.x && e.x.pon;
    let m = socks.get(e);
    if (m && m.userData.k !== k) {
      m.removeFromParent();
      m.geometry.dispose();
      socks.delete(e);
      m = null;
    }
    if (!k || !e.a) continue;
    if (!m) {
      const c = lin(PONOZKY[k - 1][0]);
      sg = toGeo(q => {
        q.tube([[0, 0, 0], [0, -.09, .01], [0, -.17, .02], [0, -.21, .08], [0, -.215, .14]], [.034, .036, .038, .036, .022], (i) => (i === 0 ? lin(0xf4f1ea) : c), [[0, 1]], { n: 6 });
      }, 6, .05);
      m = new T.Mesh(sg, (sm ||= flatMat({ ns: '30.' })));
      m.userData.k = k;
      m.layers.enable(2);
      m.frustumCulled = false;
      g.scene.add(m);
      socks.set(e, m);
    }
    e.a.mouth(m.position);
    m.position.x += Math.sin(e.yaw) * .05;
    m.position.z += Math.cos(e.yaw) * .05;
    m.rotation.set(Math.sin(g.time * 6) * .25, e.yaw + 1.2, 0);
  }
}

// ---------- the rug ----------
const free = (g, e) => !(e.down > 0 || e.team.sp || e.thr || e.team.cart || g.tug || g.duel || g.mode || e.pon || e.carry || e.peeing || e.str || e.air > 0 || e.vy > 0 || (e.x && (e.x.ko || e.x.nal)));
export function step(g, e, dt) {
  if (e.pon) sockStep(g, e, dt);
  if (e.ponT > 0 && (e.ponT -= dt) <= 0) delete e.x.pon;
  if (e.deaf) { e.call = 0; e.deaf = 0; }
  const still = free(g, e) && e.in.m < .1 && !e.in.run && !['poop', 'eat', 'dig'].includes(e.a.actn);
  e.leT = still ? (e.leT || 0) + dt : 0;
  if (e.leT > 3) {
    if (!e.lezi) {
      e.lezi = 1;
      fx('bum', { x: e.pos.x, z: e.pos.z, vol: .3 });
      g.parts.dust(e.pos.x, e.pos.z, 5, g.dirt(e.pos), 1);
    }
    e.air = -.44;
    e.en = Math.min(1, (e.en || 0) + dt / 8);
    e.a.face.open = .25;
    // whoever does not look under his feet
    for (const n of g.npcs)
      if (n.a && !n.quad && !(n.down > 0) && n.v > .7 && D(n, e) < .62) {
        g.knock(n, Math.sin(n.yaw) * 5, Math.cos(n.yaw) * 5, e);
        fx('bum', { x: n.pos.x, z: n.pos.z });
      }
    return;
  }
  if (!e.lezi) return;
  // up again: everything he saved goes out at once
  e.lezi = 0;
  if (e.air < 0) e.air = 0;
  const k = e.en || 0;
  e.en = 0;
  if (k < .35 || !(e.in.m > .1) || e.down > 0) return;
  const a = Math.atan2(e.in.x, e.in.z);
  e.yaw = a;
  e.v = 7 + k * 8;
  e.vx = Math.sin(a) * e.v;
  e.vz = Math.cos(a) * e.v;
  e.run = 2;
  e.lastTap = g.time + k * 1.4; // keeps running without the button
  e.boost = k * 1.6;
  e.vy = 1.8;
  fx('svist', { x: e.pos.x, z: e.pos.z });
  g.parts.dust(e.pos.x, e.pos.z, 10, g.dirt(e.pos), 1.8);
  g.shake(.2, e);
}

// ---------- hooks ----------
export function act(g, e) {
  if (e.pon) return { i: '🧦', n: 'TÁHNU', pri: 7, f() {} };
  const n = !g.tug && !g.duel && !e.x.pon && e.down <= 0 && foot(g, e);
  if (!n) return null;
  return { i: '🧦', n: 'STÁHNOUT', pri: n.say ? 5 : 3, dn: () => { e.pon = { n, t: 0 }; fx('svist', { vol: .3 }); }, up: () => { e.pon = null; } };
}
// he hears every second call
export function cink(g, t) {
  const e = t.dog;
  if (isS(e) && e.ctl === 'bot' && (e.ucho = !e.ucho)) setTimeout(() => (e.deaf = 1), 0);
}
export function bot(g, e, dt) {
  const t = e.team, o = t.owner, b = e.b;
  if (e.pon) { e.in.m = 0; return true; }
  if (!free(g, e) && !e.lezi) return false;
  if (e.call > 0 && !t.on) return false;
  b.po = (b.po ?? 16) - dt;
  if (b.po < 0) {
    const n = g.npcs.find(q => NOHY.includes(q.type) && q.type !== 'runner' && q.a && !q.quad && !(q.bosT > g.time) && D(q, e) < (t.on ? 7 : 14));
    if (n && b.po > -9) {
      if (g.steer(e, n.pos.x, n.pos.z, 1, dt, false, 1.3)) {
        e.pon = { n, t: 0 };
        b.po = 26;
      }
      return true;
    }
    b.po = n ? 14 : 4;
  }
  // lies until he is really needed, a leash does not count as a reason
  b.le = (b.le ?? 0) + dt;
  if (b.le < 15) {
    e.in.m = 0;
    e.in.run = false;
    return !(!t.on && D(e, o) > 25);
  }
  if (b.le > 27) b.le = 0;
  return false;
}
