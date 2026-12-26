// What makes each big thing a different trip. Every one has exactly one habit.
//   tick(o, g, dt)   every frame on the phone that computes the thing
//   show(o, g, dt)   every frame on the phones that only watch
//   hit(o, g, s)     it crashed, speed s, on every phone
//   scoop(o, g, n)   it ran into a person, true = he is on board
//   worth(o)         share of the price that is left
import { V3, clamp } from '../actors.js';
import { fx, sample, every } from '../audio.js';
import { snd } from './zvuky.js';

const hyp = Math.hypot,
  p = V3();
export const LINES = {
  vana: ['Já vystupuju u hospody.', 'Teplá by nebyla?', 'Má to i záchranný pás?', 'Tohle je linka číslo devět?'],
  gauc: ['Vlevo. Ne, moje vlevo.', 'Opatrně, dávají Majora.', 'To je dneska nějakej průvan.', 'Mladej, ztlum ten park.', 'Tady jsme bydleli v osmašedesátým.', 'Netrhejte s tím, usínám.'],
  gaucPivo: ['Když stojíme, tak piju.', 'Je teplý.', 'Další už bych si dal svoje.'],
  gaucKonec: ['Smíchov vypadá jinak.'],
  sud: ['Vám to teče.', 'To je škoda, takovej pes.', 'Můžu si nabrat?'],
};
const once = {};
// each line once an evening
export const line = (k, n) => {
  const l = LINES[k],
    i = (once[k] = (once[k] ?? -1) + 1);
  return l[(n ?? i) % l.length];
};
const TUNE = [0, 2, 4, 5, 4, 2, 3, 1, 0, 2, 4, 7, 6, 4, 5, 2];

export const SPECIAL = {
  // whoever it hits falls in and rides along
  vana: {
    hollow: 1,
    chips: [0.95, 0.95, 0.93],
    scoop(o, g, n) {
      if (n.quad || !['walker', 'runner', 'tour', 'joga', 'work', 'influ', 'cop', 'holub', 'guide'].includes(n.type)) return false;
      const s = o.D.seats.findIndex((_, i) => !o.guests.some(q => q.s === i) && !o.ride.some(e => (e.x.rs || 0) === i));
      if (s < 0) return false;
      g.naklad.takeIn(g, o, n, s);
      g.send({ k: 'naklad:nab', id: o.id, i: n.i, s });
      g.mulUp(o, 1.2, 'spolujezdec');
      return true;
    },
  },
  // the last cycle never ended: let go and it walks away
  pracka: {
    hollow: 1,
    chips: [0.9, 0.92, 0.94],
    force(o, g, dt, add) {
      if (o.hold.length || o.ride.length) {
        o.cyc = 2.5;
        o.far = 0;
        return;
      }
      o.cyc = (o.cyc ?? 5) - dt;
      if (o.cyc < -3.2) o.cyc = 3.5 + (o.id % 5);
      if (o.cyc < 0 && (o.far || 0) < 14) {
        const a = o.yaw + Math.sin(g.time * 2.1 + o.id) * 0.7;
        add(Math.sin(a) * 8.6, Math.cos(a) * 8.6);
        o.far = (o.far || 0) + o.speed() * dt;
        o.w += Math.sin(g.time * 3.3) * dt * 3;
        o.rest = 0;
      }
    },
    tick: washing,
    show: washing,
  },
  // the pensioner came with the sofa and is not getting up
  gauc: {
    chips: [0.8, 0.5, 0.25],
    tick(o, g, dt) {
      const n = o.guests[0] && g.npcBy(o.guests[0].i);
      if (!n) return;
      if (o.speed() > 0.8 && every('gau' + o.id, 17)) n.say([line('gauc')], { force: 1 });
      // standing still costs beer
      const e = o.hold.find(q => q.kind === 'owner' && q.mine);
      o.stT = e && o.speed() < 0.3 ? (o.stT || 0) + dt : 0;
      if (o.stT > 3.5 && e.team.beer > 0.2) {
        o.stT = -6;
        e.team.beer = Math.max(0, e.team.beer - 0.22);
        n.a && n.a.play('drink');
        fx('krk', { x: o.x, z: o.z, vol: 0.5 });
        n.say([line('gaucPivo')], { force: 1 });
      }
    },
  },
  // every crash is another hole, every hole makes a smaller price and a happier dog
  sud: {
    chips: [0.75, 0.5, 0.2],
    worth: o => 0.25 + 0.75 * (o.xs.p ?? 1),
    hit(o, g, s) {
      if (s < 2.6 || (o.xs.h || 0) >= 4) return;
      o.xs.h = (o.xs.h || 0) + 1;
      fx('prask', { x: o.x, z: o.z, vol: 0.5 });
      const n = g.npcs.find(q => q.a && !q.quad && !(q.down > 0) && hyp(q.pos.x - o.x, q.pos.z - o.z) < 12);
      n && n.say([line('sud')], { force: 1 });
    },
    tick(o, g, dt) {
      if (o.xs.h) o.xs.p = Math.max(0, (o.xs.p ?? 1) - dt * 0.006 * o.xs.h);
      leak(o, g, dt);
    },
    show: leak,
  },
  // solid rubber: gives back everything it gets
  pneu: {
    chips: [0.12, 0.12, 0.14],
    hit(o, g, s) {
      fx('boing', { x: o.x, z: o.z, vol: clamp(s / 6, 0.3, 1) });
      if (g.naklad.H.auth(g, o)) o.vy = Math.min(3.6, s * 0.55);
    },
  },
  // four and a half metres above a man's head, and he likes to look around
  kanoe: {
    chips: [0.85, 0.25, 0.18],
    tick: sweep,
    show: sweep,
  },
  // rings at every bump, and no dog can keep his mouth shut then
  zvon: {
    chips: [0.75, 0.55, 0.2],
    hit(o, g, s) {
      ring(o, g, clamp(s / 5, 0.35, 1));
    },
    tick(o, g, dt) {
      // stones on the way
      const S = o.speed();
      o.dd = (o.dd || 0) + S * dt;
      if (o.dd > 7) {
        o.dd = 0;
        ring(o, g, 0.4);
        g.send({ k: 'naklad:zv', id: o.id });
      }
    },
  },
  // it plays by itself while it rolls
  klavir: {
    chips: [0.95, 0.94, 0.9],
    hit(o, g, s) {
      snd.akord(o.x, o.z, clamp(s / 4, 0.4, 1));
    },
    tick: play,
    show: play,
  },
};
function washing(o, g, dt) {
  const on = !o.hold.length && o.speed() > 0.12;
  o.shake = on ? 1 : o.hold.length ? 0.35 : 0;
  if (on && every('prk' + o.id, 0.17)) snd.kutali(o.x, o.z, 0.7);
  if (on && every('prv' + o.id, 0.5)) g.parts.add(o.x - Math.sin(o.yaw) * 0.4, o.y + 0.2, o.z - Math.cos(o.yaw) * 0.4, 0, 0.7, 0, { c: [0.85, 0.93, 1], s: 0.05, grow: 0.05, g: 1, d: 1.2 });
}
function leak(o, g, dt) {
  const h = o.xs.h || 0,
    left = o.xs.p ?? 1;
  if (!h || left <= 0.01 || g.cam.p.distanceTo(o.pos) > 45) return;
  if (every('sudk' + o.id, 0.06))
    for (let i = 0; i < h; i++) {
      const a = o.rot + i * 1.9,
        x = o.wx(((i % 3) - 1) * 0.3, Math.sin(a) * 0.36),
        z = o.wz(((i % 3) - 1) * 0.3, Math.sin(a) * 0.36);
      g.parts.add(x, o.y + 0.36 + Math.cos(a) * 0.36, z, o.vx * 0.4 + Math.sin(o.yaw) * Math.sin(a) * 1.6, 1.2 + Math.cos(a), o.vz * 0.4 + Math.cos(o.yaw) * Math.sin(a) * 1.6, { c: [0.95, 0.68, 0.2], s: 0.03, g: 8, d: 0.6 });
    }
  if (every('sudl' + o.id, 0.5)) g.decals.add(o.x + Math.random() * 0.4, o.z + Math.random() * 0.4, 0.3 + h * 0.06, [0.75, 0.5, 0.15], 0.4, 25);
  // a dog next to a leaking barrel does not think, he drinks
  for (const e of g.ents)
    if (e.kind === 'dog' && e.mine && !(e.down > 0) && e.v < 2.5 && o.gap(e.pos.x, e.pos.z) < 0.9) {
      e.drunk = Math.min(1, e.drunk + dt * 0.05 * h);
      e.pee = Math.min(1, e.pee + dt * 0.05);
      if (every('sudp' + e.team.id, 1.1)) sample('lok', { x: o.x, z: o.z, vol: 0.4 });
      if (e.a.actn !== 'eat' && e.v < 0.4) e.a.do('eat', 0.6);
    }
}
function sweep(o, g) {
  const c = o.car;
  if (!c) return;
  const w = Math.abs(o.w || 0),
    tip = w * 2.1;
  if (g.naklad.H.auth(g, o) === false) o.w = (o.yaw - (o.y0 ?? o.yaw)) * 30;
  o.y0 = o.yaw;
  if (tip < 2.6) return;
  const s = Math.sign(o.w || 1),
    test = (x, z) => {
      const [a, b] = o.local(x, z);
      return Math.abs(b) > 0.7 && Math.abs(b) < 2.5 && Math.abs(a) < 0.55 ? Math.sign(b) : 0;
    };
  const go = (q, side) => [Math.cos(o.yaw) * s * side * Math.min(7, tip), -Math.sin(o.yaw) * s * side * Math.min(7, tip)];
  if (g.naklad.H.auth(g, o))
    for (const n of g.npcs) {
      if (n.down > 0 || !n.a || n.quad || n.type === 'vendor' || n.type === 'milan') continue;
      const k = test(n.pos.x, n.pos.z);
      if (!k) continue;
      const [vx, vz] = go(n, k);
      g.knock(n, vx, vz, c.team === g.team0 ? c : null);
      snd.rana(n.pos.x, n.pos.z, 0.6, 1);
      o.ran = (o.ran || 0) + 1;
      if (o.ran === 3) g.mulUp(o, 1.15, 'kuželky');
    }
  for (const e of g.ents)
    if (e.mine && e !== c && e.kind === 'owner' && !(e.down > 0)) {
      const k = test(e.pos.x, e.pos.z);
      if (k) {
        const [vx, vz] = go(e, k);
        g.fall(e, 1.4, vx, vz);
        snd.rana(e.pos.x, e.pos.z, 0.6, 1);
      }
    }
}
export function ring(o, g, k) {
  snd.zvon(o.x, o.z, k);
  g.decals.add(o.x, o.z, 0.6, [1, 0.8, 0.35], 0.5 * k, 1.2, { grow: 14, ring: 1 });
  for (const n of g.npcs) if (n.a && n.quad && hyp(n.pos.x - o.x, n.pos.z - o.z) < 18) n.a.do('howl', 1.8);
  for (const e of g.ents)
    if (e.kind === 'dog' && e.mine && !(e.down > 0) && e.dist(o) < 9 && k > 0.38) {
      // he has to sing, and nobody can pull while singing
      e.a.do('howl', 1.3);
      e.howl = g.time + 1.2;
      if (every('zvh', 6)) sample('haf', { x: e.pos.x, z: e.pos.z, vol: 0.5, rate: 0.55 });
    }
}
function play(o, g, dt) {
  const S = o.speed();
  o.dd = (o.dd || 0) + S * dt;
  if (o.dd > 0.62) {
    o.dd = 0;
    o.nt = (o.nt || 0) + 1;
    snd.klavir(o.x, o.z, TUNE[o.nt % TUNE.length] + (S > 4 ? 3 : 0), clamp(0.5 + S * 0.12));
  }
}
