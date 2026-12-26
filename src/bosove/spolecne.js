// THE COMMON HOOK OF THE BOSSES. One boss = one signature attack = what he is. Everything here is small on purpose.
//
// HOW TO USE IT: src/bosove/<island>.js   export default { sef: {...}, vlak: {...} }   keys as in HAVET (mod/hony.js)
//   and src/mod/bosove.js with exactly this one line (the same in all three worktrees, it merges by itself):
//   export { default } from '../bosove/spolecne.js';
//   Whoever is registered here never runs his old trick from triky.js nor the default brain, this file calls him instead.
//   Use the imports from here only INSIDE functions (the files import each other).
//
// A BOSS: {
//   klid: 4                   seconds between two attacks (default 4)
//   jinak(g, n, dt, c, d)     host: what he does in the calm (default: walks around the target). c target, d distance
//   start(g, n, c, d)         host: the calm is over -> usually faze(g, n, 'nap'). c is null when everybody is protected
//   faze: { nap(g, n, dt, c, d, t) {...}, ... }   host: every frame of a phase, t seconds since it began
//   vidi(g, n, dt, f, t)      EVERY phone, every frame: particles, sounds, n.a.air, n.fat... f = phase or '' , t seconds in it
//   zmena(g, n, f)            EVERY phone, once when a phase begins ('' = back to calm)
//   poza(g, n, a, f, t, dt)   EVERY phone, on the finished skeleton: natoc(a, ...) tilts the whole body
//   rekv: { sud: { geo: q => {...}, at(m, g, n, a, f, t) {...} } }   things on him, at() places them (naHlave, naTele), false = hidden
//   nes: { kly(g, e, q, dt, n) {...} }   EVERY phone, every frame: where the caught one is: set e.pos.x/z, e.air, e.yaw, q.rx q.ry q.rz
//   rana(g, n, m)             host: he is hit. m.id gun (undefined = something from the dog), m.st state. Returns a multiplier or nothing
//   ud: { bum(g, n, m) }      EVERY phone: one-off events sent by udal(g, n, 'bum', { x, z })
//   napul(g, n)               EVERY phone, once when he drops to half: a piece of him goes. Afterwards pul(n) is true: show it in poza (uriz) and rekv
//   smrt(g, n, t, dt)         EVERY phone, every frame of his own grisly finish, t 0 -> 1.6 s, then he bursts into meat by himself. n.a is still
//                             there, poza and rekv still run with f = 'smrt'. Be ready with everything by 1.35. At t === 0 it is the first frame. Without smrt he flies as before
//   nesRekv: { kly: { geo, at(m, g, e, q) } }   a thing on the caught one (leaves on the head of the planted one)
//   (a file may also export  krok(g, dt)  every frame and  napoj(g)  once, for things that are not on the boss)
//   konec(g, n)               host: dizzy, dead or sent home in the middle of a phase: throw away your own state
// }
// HELPERS: faze omraci chyt pust udal jdi krouzi volny ref vol natoc vetev uriz utrhni kde naHlave naTele vypni pul strik louze kusy ztrat
//   ztrat(g, e, 'RUpperArm', 5)  a player loses a limb for a while (every phone calls it, for instance from nes, pustil or ud)
//   strik(g, p, 20)  blood out of a point, louze(g, x, z, r)  a stain, kusy(g, p, vx, vz, k)  pieces of meat
import * as T from 'three';
import { V3, damp, wrap } from '../actors.js';
import { toGeo } from '../lp.js';
import { fx, every } from '../audio.js';
import { flat } from '../zbrane/modely.js';
import { NASOB } from '../hony/arzenal.js';
const files = import.meta.glob(['./*.js', '!./spolecne.js'], { eager: true });
const hyp = Math.hypot,
  r2 = v => Math.round(v * 100) / 100;
export const BOS = {};
const OCHRANA = 12; // nobody is caught again sooner
let S;
const B = n => (n && n.type === 'havet' && BOS[n.o.k]) || null;
export const ref = e => ({ t: e.team.id, d: e.kind === 'dog' ? 1 : 0 });
export const kdo = (g, m) => {
  const t = g.teams.find(q => q.id === m.t);
  return t && (m.d ? t.dog : t.owner);
};
const vsem = (g, m, f) => (g.send(m), f(g, m));

// ==================== phases (host sets, n.x.fa carries them to the others) ====================
export function faze(g, n, f) {
  if (f) n.x.fa = f;
  else delete n.x.fa;
  prepni(g, n);
}
function prepni(g, n) {
  if (n.fk === 'smrt') return; // the finish is running
  n.fk = n.x.fa || '';
  n.ft = 0;
  B(n)?.zmena?.(g, n, n.fk);
}
// back to the calm for s seconds
export function vypni(g, n, s) {
  if (n.x.fa) faze(g, n, '');
  n.ci = null;
  n.kl = s ?? B(n).klid ?? 4;
}
// his own joke has turned against him
export function omraci(g, n, s = 2.8) {
  if (n.mrt || n.x.toc) return;
  n.x.toc = 1;
  n.out = s;
  n.tocD = 0;
  n.run = n.v = 0;
  n.sk = null;
  zrus(g, n);
}
function zrus(g, n) {
  B(n).konec?.(g, n);
  vypni(g, n, 2.5);
}
export const udal = (g, n, u, o = {}) => vsem(g, { ...o, k: 'bosove:u', i: n.i, u }, udalost);
function udalost(g, m) {
  const n = g.npcBy(m.i),
    f = n && B(n)?.ud?.[m.u];
  if (f) f(g, n, m);
}

// ==================== walking ====================
// returns how much of the step he really made: < 0.35 = he ran into something
export function jdi(g, n, x, z, v, dt, r = 0.4) {
  n.go(x, z, v, dt, r);
  return posun(g, n, dt);
}
export function posun(g, n, dt, R = 0.5) {
  const x0 = n.pos.x,
    z0 = n.pos.z,
    l = n.v * dt;
  n.pos.x += Math.sin(n.yaw) * l;
  n.pos.z += Math.cos(n.yaw) * l;
  g.W.collide(n.pos, R);
  if (g.W.dist(n.pos.x, n.pos.z) < 0.6) ((n.pos.x = x0), (n.pos.z = z0));
  return l > 0.001 ? hyp(n.pos.x - x0, n.pos.z - z0) / l : 1;
}
// around the target, neither near nor far
export function krouzi(g, n, dt, c, R = 7, v = 3) {
  if (!c) return void (n.v = damp(n.v, 0, 6, dt));
  n.krz ||= n.i % 2 ? 1 : -1;
  const a = Math.atan2(n.pos.x - c.pos.x, n.pos.z - c.pos.z) + 0.5 * n.krz,
    d = hyp(n.pos.x - c.pos.x, n.pos.z - c.pos.z);
  if (jdi(g, n, c.pos.x + Math.sin(a) * R, c.pos.z + Math.cos(a) * R, d > R * 2 ? v * 2.2 : v, dt) < 0.4 && n.v > 1 && every('bkr' + n.i, 1)) n.krz *= -1;
}
export const volny = (g, x, z, r = 0.8) => g.W.dist(x, z) > 1.5 && !g.W.near(x, z, r, []).length;

// ==================== catching a player ====================
// may he be caught now?
export const vol = (g, e) => !!(e && e.a && !e.team.hid && !e.x.ko && !(e.down > 0) && !e.rag && !e.nosi && !e.thr && !e.team.sp && !e.vis && !e.x.jed && !e.team.cart && g.time > (e.chrT || 0));
export function nej(g, p, R = 60, f = null) {
  let b = null;
  for (const e of g.ents) {
    if (!e.a || e.x.ko || e.team.hid || (f && !f(g, e))) continue;
    const d = hyp(e.pos.x - p.x, e.pos.z - p.z);
    if (d < R) ((R = d), (b = e));
  }
  return b;
}
// host: from now on BOS[..].nes[j] moves him, for T seconds at most. o: anything small for nes(); special ones:
//   max: how many wriggles set him free (jump or the stick from side to side, default 6), 0 = none
//   tah: 1 = whoever of the friends touches him, pulls him out (a robot runs there by himself)
//   sam: 1 = he stays caught even when the boss is dizzy or dead
//   vx vy vz: how he flies away when the time is up; bol: 1 = it costs him one health
export function chyt(g, n, e, j, T_, o = {}) {
  if (!vol(g, e)) return false;
  vsem(g, { ...ref(e), k: 'bosove:c', i: n.i, j, T: T_, o }, chycen);
  return true;
}
function chycen(g, m) {
  const e = kdo(g, m),
    n = g.npcBy(m.i);
  if (!e || !e.a) return;
  if (e.rag && e.mine) g.ragOff(e);
  e.nosi = { max: 6, ...m.o, i: m.i, b: n && n.o.k, j: m.j, T: m.T, t: 0, w: 0, tr: 0, x0: e.pos.x, z0: e.pos.z, y0: e.yaw, h0: e.air, rx: 0, ry: 0, rz: 0 };
  e.chrT = g.time + m.T + OCHRANA;
  if (!e.mine) return;
  e.hoS = g.time + m.T + 0.6;
  e.vx = e.vz = e.vy = e.v = e.run = 0;
  e.a.spin = 0;
  const t = e.team;
  if (t === g.team0 && t.on) g.setLeash(t, false);
}
// let him go. o: vx vy vz flight, bol 1 = one health, kdo: ref of the friend who pulled him out. Any phone may call it
export function pust(g, e, o = {}) {
  if (!e || !e.nosi) return;
  vsem(g, { ...ref(e), vx: r2(o.vx || 0), vy: r2(o.vy || 0), vz: r2(o.vz || 0), bol: o.bol, w: o.w, k: 'bosove:p' }, pusten);
}
function pusten(g, m) {
  const e = kdo(g, m),
    q = e && e.nosi;
  if (!q) return;
  svlecE(e);
  const n = g.npcBy(q.i);
  BOS[q.b]?.pustil?.(g, e, q, n, m);
  if (!e.mine || !e.a) return;
  e.hoS = 0;
  if (m.bol) g.hony.hurt(g, e, { vx: 0, vz: 0, w: 'kous', n });
  e.hoS = g.time + 1.5;
  if (!e.x.ko) g.launch(e, m.vx, m.vy || 3, m.vz, { hold: 0.25 });
}
// every phone: he is where the joke wants him. false = it is over
function drz(g, e, q, dt) {
  const n = g.npcBy(q.i),
    f = BOS[q.b]?.nes?.[q.j];
  q.t += dt;
  q.tr = Math.max(0, q.tr - dt * 3);
  if (e.mine) {
    if (!f || g.ride || g.room || e.x.ko) return void svlecE(e);
    if (!q.sam && (!n || n.mrt || n.x.toc)) return pust(g, e, { vx: Math.sin(q.y0) * 2, vy: 4, vz: Math.cos(q.y0) * 2 });
    if (q.t > q.T) return pust(g, e, q);
    // wriggling: the stick from side to side, a robot does it slowly
    const s = e.ctl === 'bot' ? 0 : e.in.m > 0.5 ? Math.sign(Math.sin(Math.atan2(e.in.x, e.in.z) - g.cam.yaw)) : 0;
    if (s && s !== q.smer) ((q.smer = s), skub(g, e, 0.5));
    if (e.ctl === 'bot') q.w += dt * 1.1;
    if (q.max && q.w >= q.max) return pust(g, e, { vx: Math.sin(e.yaw) * 2.5, vy: 5, vz: Math.cos(e.yaw) * 2.5, w: 1 });
  }
  if (!f) return;
  e.vx = e.vz = e.vy = e.v = e.sp = 0;
  f(g, e, q, dt, n);
  e.pos.y = g.W.height(e.pos.x, e.pos.z);
}
function skub(g, e, k = 1) {
  const q = e.nosi;
  q.w += k;
  q.tr = 1;
  fx('plop', { x: e.pos.x, z: e.pos.z, vol: 0.5 });
  g.shake(0.12, e);
}

// ==================== bodies ====================
const Qr = new T.Quaternion(),
  Qy = new T.Quaternion(),
  Qe = new T.Quaternion(),
  E = new T.Euler(),
  P = V3(),
  O = V3();
// turns the finished skeleton in the frame of his own look: rx forward, ry around, rz to the side. h height of the pivot over the ground
export function natoc(a, rx, ry, rz, h = 0.5, dx = 0, dy = 0, dz = 0) {
  const r = a.rig;
  Qy.setFromAxisAngle(O.set(0, 1, 0), a.yaw);
  Qr.setFromEuler(E.set(rx, ry, rz, 'YXZ')).premultiply(Qy).multiply(Qe.copy(Qy).invert());
  P.set(a.pos.x, a.pos.y + (a.air || 0) + h, a.pos.z);
  O.set(dx, dy, dz).applyQuaternion(Qy).add(P);
  for (let i = 0; i < r.n; i++) {
    r.wp[i].sub(P).applyQuaternion(Qr).add(O);
    r.wq[i].premultiply(Qr);
  }
  if (a.faceQ) a.faceQ.premultiply(Qr);
}
// where a bone is seen (a big one is scaled around the ground)
export const kost = (a, i, o) => o.copy(a.rig.wp[typeof i === 'string' ? a.ix[i] : i]).sub(a.pos).multiplyScalar(a.big || 1).add(a.pos);
// a thing in the frame of the face: x left, y up, z out of the nose, in sizes of the head
export function naHlave(m, a, x = 0, y = 0, z = 0, s = 1) {
  if (!a.faceQ) return false;
  const k = a.H.hs * (a.big || 1);
  kost(a, 'Head', m.position).add(O.set(x, y, z).multiplyScalar(k).applyQuaternion(a.faceQ));
  m.quaternion.copy(a.faceQ);
  m.scale.setScalar(k * s);
}
// a thing in the frame of a bone (Root, Chest, Hips...), in metres
export function naTele(m, a, b, x = 0, y = 0, z = 0, s = 1) {
  const i = a.ix[b] ?? 0,
    k = a.big || 1;
  m.quaternion.copy(a.rig.wq[i]).multiply(Qe.copy(a.rig.bq[i]).invert());
  kost(a, i, m.position).add(O.set(x, y, z).multiplyScalar(k).applyQuaternion(m.quaternion));
  m.scale.setScalar(s * k);
}
// the same for one branch of the skeleton (Chest, Hips, Neck, Head, Tail...), turned around its own joint
const V = [];
function podstrom(r, i) {
  V.length = 0;
  for (let k = i; k < r.n; k++) if (k === i || V.includes(r.par[k])) V.push(k);
  return V;
}
const Pv = V3();
export function vetev(a, b, rx, ry, rz, dx = 0, dy = 0, dz = 0) {
  const r = a.rig,
    i = a.ix[b];
  if (i === undefined) return;
  Qy.setFromAxisAngle(O.set(0, 1, 0), a.yaw);
  Qr.setFromEuler(E.set(rx, ry, rz, 'YXZ')).premultiply(Qy).multiply(Qe.copy(Qy).invert());
  Pv.copy(r.wp[i]);
  O.set(dx, dy, dz).applyQuaternion(Qy).add(Pv);
  for (const k of podstrom(r, i)) {
    r.wp[k].sub(Pv).applyQuaternion(Qr).add(O);
    r.wq[k].premultiply(Qr);
  }
  if (a.faceQ && V.includes(a.ix.Head)) a.faceQ.premultiply(Qr);
}
// off with it: this frame the branch is not there (call it every frame from poza)
export function uriz(a, b) {
  const r = a.rig,
    i = a.ix[b];
  if (i === undefined) return;
  for (const k of podstrom(r, i)) {
    r.s[k].setScalar(0.001);
    if (k !== i) r.wp[k].copy(r.wp[i]);
  }
}
// a torn off piece of the same body that flies on its own: kus_ = utrhni(g, n, 'Head') once, then every frame kde(kus_, x, y, z, rx, ry, rz).
// The original has to lose it with uriz(a, 'Head'). It disappears together with him (or call kus_.pryc())
export function utrhni(g, n, b) {
  const m = n.a.constructor,
    a = new m(n.def),
    i = a.ix[b];
  g.scene.add(a.mesh);
  const q = { a, i, V: [...podstrom(a.rig, i)], pryc: () => (S.trh.splice(S.trh.indexOf(q), 1), a.dispose()), n };
  S.trh.push(q);
  return q;
}
export function kde(q, x, y, z, rx = 0, ry = 0, rz = 0) {
  const r = q.a.rig;
  Qr.setFromEuler(E.set(rx, ry, rz, 'YXZ'));
  for (let k = 0; k < r.n; k++) {
    const v = q.V.includes(k);
    r.wq[k].copy(Qr).multiply(r.bq[k]);
    r.wp[k].set(x, y, z);
    if (v) r.wp[k].add(O.copy(r.bp[k]).sub(r.bp[q.i]).applyQuaternion(Qr));
    else r.s[k].setScalar(0.001);
  }
  r.write();
  r.skel.update();
}
// ---------- blood ----------
export const pul = n => (n.x.hp ?? 1) <= 0.5;
export const strik = (g, p, k = 14, v = 3) => g.parts.burst(p, k, [0.62, 0.02, 0.02], { v, up: v * 1.2, s: 0.09 });
export const louze = (g, x, z, r = 0.6) => g.decals.add(x, z, r, [0.33, 0.01, 0.01], 0.85, 25);
export const kusy = (g, p, vx = 0, vz = 0, k = 1) => g.maso.masakr(g, p, vx, vz, k);
export function ztrat(g, e, b, T_ = 5) {
  if (!e.a || e.a.ix[b] === undefined) return;
  (e.kusT ||= {})[b] = g.time + T_;
  strik(g, kost(e.a, b, V3()), 26, 4);
  fx('mince', { x: e.pos.x, z: e.pos.z, vol: 0.2 });
  g.krev?.zalij(e, 0.45);
  if (e === g.me) g.krev?.sklo(0.8);
}
const geo = (k, j, r) => (S.geo[k + j] ||= toGeo(r.geo, 31));
function oblec(g, n) {
  const a = n.a,
    D = B(n),
    R = (S.rek[n.i] ||= { n, m: {} });
  if (R.a === a) return;
  R.a = a;
  const puv = a.post;
  a.post = q => {
    puv && puv(q);
    if (n.a !== a) return;
    const f = n.fk || '',
      t = n.ft || 0;
    if (!n.mrt || f === 'smrt') D.poza?.(g, n, a, f, t, a.dtl || 0.016);
    for (const j in D.rekv || {}) {
      const m = (R.m[j] ||= kus(g, geo(n.o.k, j, D.rekv[j])));
      m.visible = D.rekv[j].at(m, g, n, a, f, t) !== false && a.mesh.visible && !n.x.pryc;
    }
  };
}
export function kus(g, G) {
  const m = new T.Mesh(G, flat());
  m.frustumCulled = false;
  m.layers.enable(2);
  g.scene.add(m);
  return m;
}
const svlec = i => {
  for (const j in S.rek[i].m) S.rek[i].m[j].removeFromParent();
  delete S.rek[i];
};
const Kp = V3();
function telo(g, e) {
  const a = e.a;
  if (a.bosP) return;
  a.bosP = 1;
  const puv = a.post;
  a.post = q => {
    puv && puv(q);
    const s = e.nosi,
      K = e.kusT;
    if (K)
      for (const b in K) {
        if (g.time < K[b] && a.ix[b] !== undefined) {
          uriz(a, b);
          if (every('kr' + e.team.id + b, 0.09)) strik(g, kost(a, b, Kp), 3, 1.6);
          if (every('kl' + e.team.id + b, 0.3)) louze(g, e.pos.x, e.pos.z, 0.25);
          continue;
        }
        // it grows back with a pop
        for (const k of a.ix[b] === undefined ? [] : podstrom(a.rig, a.ix[b])) a.rig.s[k].setScalar(1);
        delete K[b];
        fx('plop', { x: e.pos.x, z: e.pos.z, vol: 1 });
      }
    const R = s && BOS[s.b]?.nesRekv?.[s.j];
    if (R) {
      s.m ||= kus(g, geo(s.b, 'n' + s.j, R));
    }
    if (s && (s.rx || s.ry || s.rz || s.dy)) natoc(a, s.rx, s.ry, s.rz, s.h ?? (e.kind === 'dog' ? 0.3 : 0.9), 0, s.dy || 0, 0);
    if (R) s.m.visible = R.at(s.m, g, e, s) !== false;
  };
}
const svlecE = e => {
  e.nosi?.m?.removeFromParent();
  e.nosi = null;
};

// ==================== the module ====================
function mozek(g, n, dt, e, d) {
  const D = B(n);
  n.age = 0; // he never digs himself in
  if (n.kl === undefined) n.kl = 1.6;
  const f = n.x.fa;
  if (f && D.faze[f]) {
    D.faze[f](g, n, dt, n.ci || e, n.ci ? hyp(n.ci.pos.x - n.pos.x, n.ci.pos.z - n.pos.z) : d, n.ft);
    return true;
  }
  if (f) vypni(g, n, 1);
  n.kl -= dt;
  if (n.kl > 0 || d > 30) {
    D.jinak ? D.jinak(g, n, dt, e, d) : krouzi(g, n, dt, e);
    return true;
  }
  n.kl = 1;
  const c = nej(g, n.pos, 34, vol);
  n.ci = c;
  D.start(g, n, c, c ? hyp(c.pos.x - n.pos.x, c.pos.z - n.pos.z) : 99);
  return true;
}
// a robot runs to pull his friend out
function pomoz(g, e, dt) {
  if (e.nosi) return true;
  if (e.x.ko || e.down > 0) return false;
  for (const c of [e.team.owner, e.team.dog]) if (c !== e && c.nosi && c.nosi.tah && c.nosi.t > 0.9) return (g.steer(e, c.pos.x, c.pos.z, 1, dt, e.kind === 'dog', 0.5), true);
  return false;
}
function napoj(g) {
  S.hot = 1;
  for (const f of Object.values(files)) f.napoj?.(g);
  for (const k of ['moveOwner', 'moveDog']) {
    const f = g[k];
    g[k] = function (e, dt) {
      if (!e.nosi) return f.call(this, e, dt);
      drz(g, e, e.nosi, dt);
    };
  }
  const j = g.jump,
    b = g.modBot;
  const l = g.launch;
  // hony.js throws a dead boss away with this. He has a finish of his own instead
  g.launch = function (n, ...q) {
    if (!n || !n.mrt || !n.a || !B(n)?.smrt) return l.call(this, n, ...q);
    if (n.fk === 'smrt') return true;
    n.fk = 'smrt';
    n.ft = -1;
    n.ov = () => ((n.v = 0), true);
    return true;
  };
  g.jump = function (e) {
    if (e && e.nosi) return void skub(g, e);
    return j.call(this, e);
  };
  g.modBot = function (e, dt) {
    return pomoz(g, e, dt) || b.call(this, e, dt);
  };
}
export default {
  id: 'bosove',
  order: 68, // right after triky.js
  init(g) {
    S = { rek: {}, geo: {}, trh: [] };
    for (const f of Object.values(files)) Object.assign(BOS, f.default);
    const t = g.triky,
      { krok, cil, kolik } = t;
    t.krok = (n, dt, H, e, d) => (B(n) ? mozek(g, n, dt, e, d) : krok(n, dt, H, e, d));
    t.cil = (n, e) => (B(n) ? (n.x.fa && n.ci && n.ci.a && !n.ci.x.ko && !n.ci.team.hid ? n.ci : e) : cil(n, e));
    t.kolik = (n, by) => (B(n) ? 1 : kolik(n, by));
    NASOB.push((g, n, m) => B(n)?.rana?.(g, n, m));
    g.bosove = { S, BOS };
  },
  leave(g) {
    for (const i in S.rek) svlec(i);
    for (const q of [...S.trh]) q.pryc();
    for (const e of g.ents) svlecE(e);
  },
  host(g) {
    // he was made dizzy, sent home or killed in the middle of it
    for (const n of g.npcs) if (B(n) && n.x.fa && (n.x.toc || n.klid || n.mrt)) zrus(g, n);
  },
  step(g, dt) {
    if (!S.hot) napoj(g);
    if (!g.ui.game) return;
    for (const f of Object.values(files)) f.krok?.(g, dt);
    for (const e of g.ents) {
      if (e.a) telo(g, e);
      const q = e.nosi;
      if (!q) continue;
      if (!e.mine) {
        drz(g, e, q, dt);
        if (q.t > q.T + 1.5) svlecE(e); // his message got lost
      } else if (q.tah && q.t > 0.6) {
        const k = g.ents.find(o => o !== e && o.a && !o.nosi && !o.x.ko && hyp(o.pos.x - e.pos.x, o.pos.z - e.pos.z) < 1.5);
        q.ta = k ? (q.ta || 0) + dt : 0;
        if (k && (q.tr = Math.max(q.tr, 0.7)) && q.ta > 0.4) pust(g, e, { vx: (k.pos.x - e.pos.x) * 1.5, vy: 6, vz: (k.pos.z - e.pos.z) * 1.5, w: 1 });
      }
    }
    for (const n of g.npcs) {
      const D = B(n);
      if (!D) continue;
      if (n.fk === 'smrt') {
        n.ft = n.ft < 0 ? 0 : n.ft + dt;
        if (n.a) D.smrt(g, n, n.ft, dt);
        continue;
      }
      if ((n.x.fa || '') !== (n.fk || '')) prepni(g, n);
      n.ft = (n.ft || 0) + dt;
      if (!n.a) continue;
      oblec(g, n);
      if (pul(n) && !n.pulB && !n.mrt) ((n.pulB = 1), D.napul?.(g, n));
      if (!n.mrt) D.vidi?.(g, n, dt, n.fk || '', n.ft);
    }
    for (const q of [...S.trh]) if (!g.npcs.includes(q.n)) q.pryc();
    for (const i in S.rek) if (!S.rek[i].n.a || !g.npcs.includes(S.rek[i].n)) svlec(i);
  },
  msg: { c: (g, m) => chycen(g, m), p: (g, m) => pusten(g, m), u: (g, m) => udalost(g, m) },
};
export { wrap, r2 };
