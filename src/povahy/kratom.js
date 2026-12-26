// Kratom, the fighter. Brave only next to his owner: strangers near the owner wind him up, and a wound up dog flies.
// e.x.vz = rage 0..1, seen on every phone. BARK: growl (people step back), at full rage a leap that really knocks people away.
import { fx, sample, every } from '../audio.js';
import { lead } from './slova.js';

const hyp = Math.hypot;
const TXT = {
  bez: ['Já jdu jen za tramvají.', 'A to je hodnej pes?', 'Aspoň že má náhubek. Nemá.', 'Tudy už nechodím.'],
  sam: 'Kňuk.',
};
const CIZI = ['walker', 'runner', 'tour', 'holub', 'cop', 'fet', 'kuryr', 'grill', 'bookie'];
export const isK = e => !!e && e.kind === 'dog' && e.def && e.def.id === 'knir';
const D = (a, b) => hyp(a.pos.x - b.pos.x, a.pos.z - b.pos.z);
const rage = e => e.x.vz || 0;
export const haf = e => (rage(e) >= 1 ? 'PO NĚM' : 'VRČET');

// the stranger closest to the owner, not to the dog: he is a bodyguard. The seller counts only when a player says so.
function stranger(g, c, r, vendor) {
  let b = null;
  for (const n of g.npcs) {
    if (!n.a || n.down > 0 || (!CIZI.includes(n.type) && !(vendor && n.type === 'vendor'))) continue;
    const d = D(n, c);
    if (d < r) [b, r] = [n, d];
  }
  return b;
}
const setRage = (e, v) => { e.x.vz = Math.round(Math.max(0, Math.min(1, v)) * 100) / 100; };

export function bark(g, e) {
  const o = e.team.owner, p = e.pos;
  if (D(e, o) > 8) {
    // far from his owner he is a puppy
    g.ui.bubble(e, TXT.sam, { q: 1 });
    fx('kvik', { x: p.x, z: p.z, vol: .6 });
    setRage(e, 0);
    return;
  }
  growl(g, e);
  const n = stranger(g, e, 10, 1);
  if (!n) return;
  if (rage(e) >= 1) {
    setRage(e, 0);
    e.kl = { n, t: 1.1 };
    e.run = 0;
    e.vy = 3.1;
    e.a.do('howl', .5);
    fx('svist', { x: p.x, z: p.z });
    return;
  }
  setRage(e, rage(e) + .26);
  if (D(n, e) < 5) {
    back(g, n, e);
    g.send({ k: 'povahy:vrr', i: n.i });
  }
}
export function growl(g, e) {
  if (hyp(e.pos.x - g.cam.p.x, e.pos.z - g.cam.p.z) > 24) return;
  g.ui.bubble(e, rage(e) >= 1 ? 'VRRRR!' : 'Vrrr.', { q: 1 });
  sample('haf', { x: e.pos.x, z: e.pos.z, rate: .55 - rage(e) * .1, vol: .8 });
}
// people walk backwards from him, still facing him (host only)
export function back(g, n, e) {
  if (!g.simHost() || n.ov || n.type === 'vendor' || n.down > 0) return;
  lead(n, 1.3, (q, dt) => { q.face(e.pos.x, e.pos.z, dt); q.v = -1.5; });
}

function hit(g, e, n) {
  const l = hyp(e.vx, e.vz) || 1, x = n.pos.x, z = n.pos.z, M = g.md('povahy');
  g.knock(n, e.vx / l * 13, e.vz / l * 13, e);
  fx('bowling', { x, z });
  g.shake(.45, e);
  e.vx *= -.25;
  e.vz *= -.25;
  e.vy = 2.4;
  e.v = 0;
  M.kratom = (M.kratom || 0) + 1;
  if (g.time - (n.kbz ?? -999) > 600) {
    n.kbz = g.time;
    setTimeout(() => n.a && n.say(TXT.bez[M.kratom % TXT.bez.length], { force: 1 }), 2700);
  }
  setTimeout(() => {
    const m = Math.round(hyp(n.pos.x - x, n.pos.z - z));
    if (m > (M.kratomM || 0)) {
      M.kratomM = m;
      g.pop(m + ' m', n.pos, '#ffd23e');
    }
    g.save();
  }, 1600);
  g.emit('sejmul', { e, n });
}

export function step(g, e, dt) {
  const o = e.team.owner, n = D(e, o) < 6 && stranger(g, o, 5);
  if (e.kl) {
    const k = e.kl, dx = k.n.pos.x - e.pos.x, dz = k.n.pos.z - e.pos.z, d = hyp(dx, dz) || 1;
    k.t -= dt;
    e.vx = dx / d * 14;
    e.vz = dz / d * 14;
    e.yaw = Math.atan2(dx, dz);
    if (d < 1.1 && k.n.down <= 0) {
      e.kl = null;
      hit(g, e, k.n);
    } else if (k.t < 0 || e.down > 0 || k.n.down > 0) {
      // missed: he lands on his chin
      e.kl = null;
      if (e.down <= 0 && k.n.down <= 0) g.fall(e, 1);
    }
    return;
  }
  const was = rage(e);
  if (n) setRage(e, was + dt * .34);
  else if (was > 0 && every('vzd' + e.team.id, .1)) setRage(e, was - .02);
  if (was < 1 && rage(e) >= 1) {
    growl(g, e);
    g.emit('vztek', { e });
  } else if (n && was < .05 && every('vzs' + e.team.id, 6)) growl(g, e);
  e.poo = Math.min(1, e.poo + dt * .008); // three times as often as other dogs
}
// red in the face and shaking, drawn on every phone
export function look(g, e) {
  const k = rage(e);
  if (k <= .02 || !e.a) return;
  e.a.face.brow = Math.max(e.a.face.brow, k);
  if (k > .6 && every('vzp' + e.team.id, .16)) {
    const p = e.a.headTop(e.kp ||= e.pos.clone());
    g.parts.add(p.x, p.y, p.z, (Math.random() - .5) * .8, 1.1, (Math.random() - .5) * .8, { c: k >= 1 ? [1, .25, .15] : [.85, .85, .85], s: .035, grow: .08, g: -.4, d: .6 });
  }
}

export function bot(g, e, dt) {
  const t = e.team, o = t.owner, b = e.b;
  if (e.down > 0 || t.sp || e.thr || t.cart || g.duel || g.tug || g.mode || e.peeing || e.carry || e.kl || e.a.actn === 'poop') return false;
  if (e.poo > .6 && e.v < 2 && D(e, o) < 7 && every('kpo' + t.id, 5)) {
    e.in.m = 0;
    g.poop(e);
    return true;
  }
  const n = D(e, o) < 9 && stranger(g, o, 7);
  if (!n) { b.vzT = 0; return false; }
  if (rage(e) >= 1 && D(n, e) < 7) {
    e.in.m = 0;
    e.yaw = Math.atan2(n.pos.x - e.pos.x, n.pos.z - e.pos.z);
    // one second of silence, the owner still has time to pull him back
    if ((b.vzT = (b.vzT || 0) + dt) > 1) { b.vzT = 0; g.bark(e); }
    return true;
  }
  // stands between the owner and the stranger
  const d = D(n, o) || 1, x = o.pos.x + (n.pos.x - o.pos.x) / d * 1.2, z = o.pos.z + (n.pos.z - o.pos.z) / d * 1.2;
  if (g.steer(e, x, z, .9, dt, false, .5)) e.yaw = Math.atan2(n.pos.x - e.pos.x, n.pos.z - e.pos.z);
  return true;
}
