// The wheel: what is on it, what it pays, and the way the ball travels to a pocket that has already been drawn.
// No pictures here. The same numbers move the dog on the merry-go-round and the golf ball on Vista, on every phone.
import { rng } from './los.js';

export const COLORS = ['r', 'z', 'b']; // red, green, black
export const PAY = { r: 2, b: 2, z: 10 };
// chance that nobody sees the dog shuffle into the next pocket. Being caught costs the stake once more, so cheating loses on average.
export const KICK = { r: 0.25, b: 0.25, z: 0.08 };

// two greens opposite each other, between them red and black in turns: 10 + 10 + 2
export const POCKETS = Array.from({ length: 22 }, (_, i) => {
  if (i % 11 === 0) return { i, c: 'z', n: i ? '00' : '0' };
  const n = i < 11 ? i : i - 1;
  return { i, c: (i % 11) % 2 ? 'r' : 'b', n: '' + n };
});
export const STEP = (Math.PI * 2) / 22; // width of a pocket

const TAU = Math.PI * 2,
  clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)),
  wrap = a => Math.atan2(Math.sin(a), Math.cos(a)),
  ease = t => t * t * (3 - 2 * t);

// Landings on the turning wheel, in pockets away from the drawn one, with the length of each hop in seconds.
// Different endings of the same truth: straight in, one too far and back, a long tease next door, out and in again.
const HOPS = [
  [
    [6, 0.62],
    [3, 0.5],
    [1, 0.4],
    [0, 0.34],
  ],
  [
    [5, 0.6],
    [1, 0.5],
    [-1, 0.42],
    [0, 0.5],
  ],
  [
    [8, 0.66],
    [4, 0.5],
    [1, 0.42],
    [1, 0.9, 1], // sits next door and believes it is over
    [0, 0.42],
  ],
  [
    [6, 0.6],
    [2, 0.5],
    [0, 0.42],
    [0, 0.55, 1],
    [1, 0.36],
    [0, 0.36],
  ],
  [
    [-2, 0.72],
    [2, 0.6],
    [-1, 0.46],
    [0, 0.4],
  ],
];

// o: r = drawn pocket, seed = look of the show, from = world angle where the ball lands on the track,
//    front = world angle of the camera, laps, air = seconds of the throw, track = seconds on the outer track, speed of the wheel
export function makeSpin(o) {
  const R = rng(o.seed || 1),
    air = o.air ?? 0.8,
    track = (o.track ?? 4.6) * (0.92 + R() * 0.2),
    td = air + track,
    hops = HOPS[Math.floor(R() * HOPS.length)],
    hopT = hops.reduce((a, h) => a + h[1], 0),
    T = td + hopT, // the ball lies still in its pocket
    stop = T + (o.coast ?? 1.6), // the wheel stands
    w0 = (o.wheel ?? 1.9) * (0.9 + R() * 0.2),
    // the wheel slows down evenly and stops with the drawn pocket in front of the camera, a bit to a side
    end = (o.front ?? 0) + (R() - 0.5) * 0.8 - o.r * STEP,
    rotor = t => end - ((w0 * stop) / 2) * (1 - clamp(t / stop)) ** 2,
    a0 = rotor(td) + (o.r + hops[0][0] + 4) * STEP, // leaves the track four pockets before the first landing
    want = (o.laps ?? 2.6) * TAU,
    arc = want + wrap((o.from ?? 0) - a0 - want); // so that it starts where it was thrown in

  const s = { t: 0, a: 0, q: 1, h: 0, st: 'let', hop: 0, u: 0, v: 0, land: 0 };
  let last = -1;
  // position at time t: a = world angle, q = 1 outer track .. 0 pocket ring, h = height of a hop (1 = the highest one), v = speed 0..1
  const ball = t => {
    s.t = t;
    s.land = 0;
    if (t < air) {
      s.st = 'let';
      s.u = t / air;
      s.a = o.from ?? 0;
      s.q = 1;
      s.h = 0;
      s.v = 1;
      last = -1;
      return s;
    }
    if (t < td) {
      const k = (t - air) / track,
        done = 1.45 * k - 0.45 * k * k; // fast at first, about half the speed at the end
      s.st = 'beh';
      s.u = k;
      s.a = a0 + arc * (1 - done);
      s.q = 1;
      s.h = 0;
      s.v = (1.45 - 0.9 * k) / 1.45;
      last = -1;
      return s;
    }
    let from = o.r + hops[0][0] + 4,
      at = td,
      q0 = 1;
    for (let i = 0; i < hops.length; i++) {
      const [to, d, sit] = hops[i],
        z = o.r + to;
      if (t < at + d) {
        const k = (t - at) / d;
        s.st = sit ? 'sedi' : 'skok';
        s.u = k;
        s.hop = i;
        s.a = rotor(t) + (from + (z - from) * k) * STEP;
        s.q = q0 * (1 - ease(clamp(k * 1.3)));
        s.h = sit ? 0 : 4 * k * (1 - k) * [1, 0.62, 0.42, 0.3, 0.22, 0.2][i];
        s.v = Math.abs(z - from) / 6;
        if (i !== last) {
          last = i;
          s.land = i ? 1 : 2; // hit the wheel just now (2 = fell off the track)
        }
        return s;
      }
      at += d;
      from = z;
      q0 = 0;
    }
    s.st = 'lezi';
    s.u = clamp((t - T) / 0.5);
    s.a = rotor(t) + o.r * STEP;
    s.q = 0;
    s.h = 0;
    s.v = 0;
    if (last !== 99) {
      last = 99;
      s.land = 1;
    }
    return s;
  };
  return { T, td, air, stop, rotor, ball, hops, r: o.r };
}

// the pocket next to i with colour c, or -1: that is how far a cheating dog can shuffle
export const beside = (i, c) => [i + 1, i + 21].map(k => k % 22).find(k => POCKETS[k].c === c) ?? -1;
