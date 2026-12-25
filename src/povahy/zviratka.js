// A cat and a frog live in the park because of Žblebe.
import { damp } from '../actors.js';
import { AI } from '../npc.js';
import { fx, every } from '../audio.js';
const hyp = Math.hypot;

export const DEFS = {
  kocka: { breed: 'jack', name: 'Kočka', o: { l: .32, h: .24, r: .068, hip: .066, hd: .74, sn: .22, ear: 'point', tail: 'thin', c: 0xd98a3e, belly: 0xf3e2c8, mask: 0xe6a35c, earc: 0xc9762c, patch: null, eye: 1.25, iris: 0x7fc24a, leg: .021, neck: .7, collar: null, seed: 31 } },
  zaba: { breed: 'jack', name: 'Žába', o: { l: .17, h: .075, r: .075, hip: .085, hd: .62, sn: .16, ear: 'fold', earL: .01, tail: 'stub', c: 0x5fa83a, belly: 0xd8e39a, mask: 0x6fbb42, earc: 0x5fa83a, patch: null, eye: 2.0, iris: 0xe0a020, leg: .022, neck: .3, collar: null, seed: 32 } },
};

AI.kocka = (n, dt, g) => {
  if (n.za) {
    // runs to the one who speaks her language, and then away from the dogs behind her, round and round him
    const e = n.za;
    n.zaT -= dt;
    if (n.zaT < 0) n.za = null;
    const dogs = g.npcs.some(q => q.pack === n && hyp(q.pos.x - n.pos.x, q.pos.z - n.pos.z) < 5);
    n.kr = (n.kr || 0) + dt * (dogs ? 1.5 : .3);
    const R = dogs ? 4.5 : 1.2;
    n.go(e.pos.x + Math.sin(n.kr) * R, e.pos.z + Math.cos(n.kr) * R, dogs ? 7.2 : 4, dt, .4);
    if (dogs) for (const d of g.npcs) if (d.pack === n) g.bowl(d, d.v); // whoever stands in the way of the chase
    return;
  }
  n.wt = (n.wt ?? 3) - dt;
  if (n.wt < 0) {
    n.wt = 5 + Math.random() * 9;
    n.ts = Math.random() < .4 ? 1.1 : 0;
    n.tx = n.home.x + (Math.random() - .5) * 14;
    n.tz = n.home.z + (Math.random() - .5) * 14;
    if (!n.ts && n.a) n.a.do('sit', 5);
  }
  if (n.ts) n.go(n.tx, n.tz, n.ts, dt);
  else n.v = damp(n.v, 0, 8, dt);
};

AI.zaba = (n, dt, g) => {
  if (n.jede) return; // sits on a head, see frogStep
  n.v = 0;
  n.wt = (n.wt ?? 2) - dt;
  if (n.wt < 0) {
    n.wt = 1.6 + Math.random() * 4;
    n.hop = .34;
    n.yaw = hyp(n.pos.x - n.home.x, n.pos.z - n.home.z) > 6 ? Math.atan2(n.home.x - n.pos.x, n.home.z - n.pos.z) : n.yaw + (Math.random() - .5) * 2;
  }
  if (n.hop > 0) {
    n.hop -= dt;
    n.v = 2.6;
  }
};

// two of each are enough: near the first meadow and near the pub
const HOME = [['kocka', 352, -52], ['kocka', -146, -80], ['zaba', 300, 66], ['zaba', -20, 12]];
export function spawnPets(g) {
  if (g.npcs.some(n => n.type === 'kocka')) return;
  for (const [k, x, z] of HOME) {
    const N = g.W.nodes[g.W.nearest(x, z)];
    g.spawn(k, k, N.x + 2, N.z + 1.5, {});
  }
}

// host: who is ridden is written into n.x, so every phone draws the frog on the right head
export function frogHost(g, dt) {
  for (const n of g.npcs) {
    if (n.type !== 'zaba') continue;
    if (n.jede) {
      n.jedeT -= dt;
      const e = n.jede;
      if (n.jedeT < 0 || !e.a || e.down > 0) {
        n.jede = null;
        n.pos.set(e.pos.x + .8, 0, e.pos.z + .4);
        n.home.copy(n.pos);
        n.x = {};
        fx('kvik', { x: n.pos.x, z: n.pos.z, vol: .3 });
      } else {
        n.pos.x = e.pos.x;
        n.pos.z = e.pos.z;
        n.yaw = e.yaw;
        n.x.na = e.team.id;
      }
    }
  }
}
const HK = Symbol('na hlave');
export function frogDraw(g) {
  for (const n of g.npcs) {
    if (n.type !== 'zaba' || !n.a) continue;
    if (n.a[HK]) continue;
    const a = n.a, up = a.update.bind(a);
    a[HK] = 1;
    a.update = dt => {
      const t = n.x && n.x.na && g.teams.find(q => q.id === n.x.na);
      if (t && t.dog.a) {
        t.dog.a.headTop(a.pos).y -= .16;
        a.yaw = t.dog.yaw;
        a.v = 0;
        a.slope = 0;
      } else a.air = n.hop > 0 ? Math.sin(n.hop / .34 * Math.PI) * .22 : 0;
      up(dt);
    };
  }
}
export const frogOn = (g, e) => g.npcs.some(n => n.type === 'zaba' && n.x && n.x.na === e.team.id);
export const croak = e => every('kvak', .5) && fx('krk', { x: e.pos.x, z: e.pos.z, vol: .25, p: 2 });
