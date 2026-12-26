// Lojda, the good boy. BARK = puppy eyes: people come and stand around him. ACT held = he hugs a leg and does not let go.
// He also brings beer in his teeth, and he obeys the clink so fast that he runs his owner over.
import { mug } from '../leash.js';
import { fx, sample, every } from '../audio.js';
import { lead } from './slova.js';

const hyp = Math.hypot;
const TXT = {
  oci: ['Ty máš ale hodný oči.', 'A čí ty jseš?', 'Takovýho jsem měla doma.'],
  noha: ['Mně se tu něco drží.', 'Pane, máte tu psa. Na noze.', 'Já mám vlak.', 'Dobře, tak půjdeme spolu.'],
  pivo: ['Kde mám pivo?', 'Teď tu stálo.'],
};
const LIDI = ['walker', 'runner', 'tour', 'holub', 'cop', 'fet', 'kuryr'];
export const isL = e => !!e && e.kind === 'dog' && e.def && e.def.id === 'mechanik';
const D = (a, b) => hyp(a.pos.x - b.pos.x, a.pos.z - b.pos.z);
const mugs = new Map();
let ti = 0;
const once = (g, n, k, l) => {
  if (g.time - ((n.lbm ||= {})[k] ?? -999) < 600) return;
  n.lbm[k] = g.time;
  setTimeout(() => n.a && n.say(l[ti++ % l.length], { force: 1 }), 900);
};

// ---------- puppy eyes ----------
export function bark(g, e) {
  if (!every('oci' + e.team.id, 1)) return;
  eyes(g, e);
  g.send({ k: 'povahy:oci' });
}
export function eyes(g, e) {
  e.a.do('beg', 1.6);
  e.a.face.open = 1.25;
  if (hyp(e.pos.x - g.cam.p.x, e.pos.z - g.cam.p.z) < 24) g.ui.bubble(e, 'Kňů.', { q: 1 });
  fx('kvik', { x: e.pos.x, z: e.pos.z, vol: .35 });
  const l = g.npcs.filter(n => LIDI.includes(n.type) && n.type !== 'kuryr' && n.a && !(n.down > 0) && !n.ov && D(n, e) < 11).sort((a, b) => D(a, e) - D(b, e)).slice(0, 6);
  if (l[0]) once(g, l[0], 'oci', TXT.oci);
  if (g.simHost())
    l.forEach((n, i) => {
      // a half circle in front of him, and while they look at him they see nothing else
      const a = e.yaw + (i - (l.length - 1) / 2) * .7, x = e.pos.x + Math.sin(a) * 1.7, z = e.pos.z + Math.cos(a) * 1.7;
      lead(n, 9, (q, dt) => { if (q.go(x, z, 2.6, dt, .35)) { q.v = 0; q.face(e.pos.x, e.pos.z, dt); } });
    });
}

// ---------- the hug ----------
const legAt = (g, e) => g.npcs.filter(n => LIDI.includes(n.type) && n.a && !(n.down > 0) && D(n, e) < 2.1).sort((a, b) => D(a, e) - D(b, e))[0];
function hug(g, e, n) {
  e.obj = { n, t: 0 };
  e.run = 0;
  once(g, n, 'noha', TXT.noha);
  fx('klik', { vol: .4 });
  g.emit('objeti', { e, n });
}
export function let_(g, e) {
  const O = e.obj;
  if (!O) return;
  e.obj = null;
  e.air = 0;
  const M = g.md('povahy'), s = Math.round(O.t);
  M.lojda = (M.lojda || 0) + 1;
  if (s > Math.max(4, M.lojdaS || 0)) {
    M.lojdaS = s;
    g.pop(s + ' s', e.a.headTop(e.pos.clone()), '#ffd23e');
  }
  g.save();
}
function hugStep(g, e, dt) {
  const O = e.obj, n = O.n;
  O.t += dt;
  if (!n.a || n.down > 0 || e.down > 0 || e.team.sp || e.thr || !g.npcs.includes(n)) return let_(g, e);
  // lies on his belly behind the man with both hands round the ankle and goes wherever the leg goes
  const s = Math.sin(n.yaw), c = Math.cos(n.yaw), v = Math.max(0, n.v);
  e.pos.x = n.pos.x - s * 0.88;
  e.pos.z = n.pos.z - c * 0.88;
  e.pos.y = g.W.height(e.pos.x, e.pos.z);
  e.yaw = n.yaw;
  e.vx = s * v;
  e.vz = c * v;
  e.v = 0;
  e.air = -.44;
  e.a.face.open = .05; // eyes closed, he is happy
  if (v > .5 && every('obp' + e.team.id, .12)) g.parts.dust(e.pos.x, e.pos.z, 1, g.dirt(e.pos), .7);
  if (v > 4) g.bowl(e, v);
  if (every('obs' + e.team.id, .5)) g.send({ k: 'povahy:noha', i: n.i });
  drag(g, n);
}
// a man with a dog on his leg walks slower, cops and junkies hardly at all (host only)
export function drag(g, n) {
  if (g.simHost()) n.noha = .7;
}
export function host(g, dt) {
  for (const n of g.npcs)
    if (n.noha > 0) {
      n.noha -= dt;
      n.v = Math.min(n.v, n.type === 'kuryr' ? 5.5 : n.type === 'fet' || n.type === 'cop' ? .5 : 1.3);
    }
}

// ---------- beer in his teeth ----------
const guest = (g, e, r) => g.npcs.filter(n => n.type === 'sit' && n.mug && !(n.vyp > 0) && D(n, e) < r).sort((a, b) => D(a, e) - D(b, e))[0];
export const taken = (g, n) => { n.vyp = 120; n.mug && n.mug.level(0); once(g, n, 'pivo', TXT.pivo); };
function take(g, e, n) {
  taken(g, n);
  g.send({ k: 'povahy:vzal', i: n.i });
  e.x.nese = 1;
  sample('lok', { x: e.pos.x, z: e.pos.z, vol: .4 });
}
export const pour = (t, v) => { t.beer = Math.max(t.beer, v); };
function carry(g, e, dt) {
  if (!e.x.nese) return;
  if (e.v > 4.5 || e.down > 0) {
    // who runs with beer brings foam
    e.x.nese = Math.round((e.x.nese - dt * (e.down > 0 ? 3 : .3)) * 100) / 100;
    if (every('nes' + e.team.id, .12)) g.parts.burst(e.a.mouth(e.pos.clone()), 1, [.95, .7, .25], { v: .8, up: 1.4, s: .02 });
    if (e.x.nese <= .05) return void delete e.x.nese;
  }
  const t = e.team;
  if (D(e, t.owner) < 1.5 && t.beer < e.x.nese - .1) {
    pour(t, e.x.nese);
    g.send({ k: 'povahy:dones', v: e.x.nese });
    delete e.x.nese;
    e.a.do('beg', 1);
    fx('cink', { x: e.pos.x, z: e.pos.z, vol: .7 });
  }
}
export function draw(g) {
  for (const e of g.ents) {
    let m = mugs.get(e);
    if (!e.x || !e.x.nese) { if (m) m.visible = false; continue; }
    if (!m) {
      m = mug();
      g.scene.add(m);
      mugs.set(e, m);
    }
    m.visible = true;
    e.a.mouth(m.position);
    m.position.x += Math.sin(e.yaw) * .1;
    m.position.z += Math.cos(e.yaw) * .1;
    m.position.y -= .1;
    m.rotation.y = e.yaw - 1.2;
    m.level(e.x.nese);
  }
}

// ---------- hooks ----------
export function step(g, e, dt) {
  if (e.obj) hugStep(g, e, dt);
  carry(g, e, dt);
}
export function act(g, e) {
  if (e.obj) return { i: '🦵', n: 'DRŽÍM', pri: 8, f() {} };
  const s = !e.x.nese && guest(g, e, 1.7);
  if (s) return { i: '🍺', n: 'VZÍT', pri: 5, f: () => !(s.vyp > 0) && take(g, e, s) };
  const n = legAt(g, e);
  if (n && !g.tug && !g.duel && !e.team.cart && e.air <= 0) return { i: '🦵', n: 'OBEJMOUT', pri: 5, dn: () => hug(g, e, n), up: () => let_(g, e) };
  return null;
}
export function crash(g, o, e) {
  if (o.mine && o.down <= 0) g.fall(o, 1.3, Math.sin(e.yaw) * 4, Math.cos(e.yaw) * 4);
}
export function cink(g, t) {
  const e = t.dog;
  if (isL(e) && e.ctl === 'bot' && e.dist(t.owner) > 5 && t.beer > .05) { let_(g, e); e.b.leti = 6; }
}
export function bot(g, e, dt) {
  const t = e.team, o = t.owner, b = e.b;
  if (e.down > 0 || t.sp || e.thr || t.cart || g.duel || g.tug || g.mode || e.peeing || e.carry) return false;
  if (e.obj) {
    e.in.m = 0;
    // the owner has to come for him, or call
    if ((b.ob = (b.ob || 0) - dt) < 0 || (e.obj.t > 3 && D(e, o) < 1.6)) { let_(g, e); b.lz = 25; }
    return true;
  }
  if (b.leti > 0) {
    b.leti -= dt;
    if (g.steer(e, o.pos.x, o.pos.z, 1, dt, true, 1.1)) {
      b.leti = 0;
      e.run = 0;
      if (e.sp > 3.5) crash(g, o, e);
    }
    return true;
  }
  if (e.x.nese) {
    g.steer(e, o.pos.x, o.pos.z, 1, dt, false, 1.2);
    return true;
  }
  // an empty glass is the only order he does not need to hear
  if (t.beer < .12) {
    const s = guest(g, e, t.on ? 6 : 60);
    if (s) {
      if (g.steer(e, s.pos.x, s.pos.z, 1, dt, false, 1.9)) take(g, e, s);
      return true;
    }
  }
  b.lz = (b.lz ?? 14) - dt;
  if (b.lz < 0) {
    const n = g.npcs.find(q => ['walker', 'tour', 'cop'].includes(q.type) && q.a && !(q.down > 0) && D(q, e) < (t.on ? 7 : 14));
    if (!n) { b.lz = 4; return false; }
    if (g.steer(e, n.pos.x, n.pos.z, 1, dt, false, 1.2)) {
      hug(g, e, n);
      b.ob = 9;
    } else if (b.lz < -8) b.lz = 12;
    return true;
  }
  return false;
}
