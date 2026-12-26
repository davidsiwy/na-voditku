// Eight-ball the way it is played in a pub, and a head that can play it. Pure logic, no graphics.
// Two sides. Group 'p' = plain balls 1 to 7, 's' = striped 9 to 15.
import { REST, OUT, seeded } from './fyzika.js';

export const kind = id => (id === 0 ? 'w' : id === 8 ? '8' : id < 8 ? 'p' : 's');
const other = g => (g === 'p' ? 's' : 'p');

// balls of a group that are still on the table
export const left = (sim, grp) => sim.balls.filter(b => kind(b.id) === grp && b.s !== OUT).map(b => b.id);

// may this side aim at the black one now?
export const onBlack = (sim, grp) => !!grp && !left(sim, grp).length;

// What came out of a shot. was = { side, grp: [g0, g1], black: the shooter was on the black ball }, log of the simulation.
// Returns { foul: null | 'bila' | 'cizi' | 'vedle' | 'ven', pot: [ids], grp, next: side, hand, win: null | side, black }
export function judge(sim, was) {
  const me = was.side,
    foe = 1 - me,
    pot = [],
    grp = was.grp.slice();
  let first = null,
    foul = null;
  for (const e of sim.log) {
    if (e.k === 'bb' && first === null && (e.i === 0 || e.j === 0)) first = e.i === 0 ? e.j : e.i;
    if (e.k === 'po') {
      if (e.i === 0) foul = 'bila';
      else pot.push(e.i);
    }
    if (e.k === 'ven') {
      if (e.i === 0) foul = foul || 'ven';
      else pot.push(e.i);
    }
  }
  if (first === null) foul = foul || 'vedle';
  else if (!foul) {
    const k = kind(first);
    if (grp[me] ? (was.black ? k !== '8' : k !== grp[me]) : k === '8') foul = 'cizi';
  }
  const r = { foul, pot, grp, next: foe, hand: !!foul, win: null, black: false };
  if (pot.includes(8) && was.brk) {
    // black on the break is luck, nobody wins or loses an evening by it: it goes back on its spot
    r.back = 1;
    pot.splice(pot.indexOf(8), 1);
  }
  if (pot.includes(8)) {
    r.black = true;
    r.win = was.black && !foul ? me : foe;
    return r;
  }
  if (!grp[me] && !foul && !was.brk) {
    const f = pot.find(i => kind(i) !== 'w');
    if (f) {
      grp[me] = kind(f);
      grp[foe] = other(kind(f));
    }
  }
  if (!foul && pot.length && (!grp[me] || pot.some(i => kind(i) === grp[me]))) r.next = me;
  return r;
}

// is the way of a ball from a to b free (within k radii)?
function clear(sim, ax, ay, bx, by, skip, k = 1.98) {
  const dx = bx - ax,
    dy = by - ay,
    l2 = dx * dx + dy * dy || 1e-9,
    R = sim.P.R * k;
  const hit = (x, y, r) => {
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / l2)),
      px = ax + dx * t - x,
      py = ay + dy * t - y;
    return px * px + py * py < r * r;
  };
  for (const b of sim.balls) if (b.s === REST && !skip.includes(b.id) && hit(b.x, b.y, R)) return false;
  for (const o of sim.obs) if (hit(o.x, o.y, sim.P.R + o.r)) return false;
  return true;
}

// Thinks in small pieces, one simulated shot per step, so a phone does not notice.
// A generator: call next() a few times per frame, the last value is { dx, dy, v, up, side, good }.
export function* think(sim, me, grp, { sigma = 0.01, seed = 1, hand = false, brk = false } = {}) {
  const r = seeded(seed),
    gauss = () => (r() + r() + r() - 1.5) * 1.15,
    R = sim.P.R,
    H = 1 / 240,
    was = { side: me, grp, black: onBlack(sim, grp[me]), brk };
  if (brk) {
    const c = sim.get(0),
      t = sim.balls.reduce((a, b) => (b.id && b.x < a.x ? b : a), { x: 9 }),
      dx = t.x - c.x,
      dy = t.y - c.y + 0.004 * gauss();
    return { dx, dy, v: 6.2, up: 0.1, side: 0, good: 1 };
  }
  let place = null;
  const want = sim.balls.filter(b => b.s === REST && b.id && (was.black ? b.id === 8 : grp[me] ? kind(b.id) === grp[me] : b.id !== 8));
  if (hand) {
    // white in hand: straight behind the ball that lies nearest to a pocket
    let best = null;
    for (const t of want)
      sim.pock.forEach(p => {
        const dx = p.x - t.x,
          dy = p.y - t.y,
          l = Math.sqrt(dx * dx + dy * dy);
        if (!clear(sim, t.x, t.y, p.x - (dx / l) * 0.08, p.y - (dy / l) * 0.08, [t.id, 0])) return;
        for (const d of [0.22, 0.34]) {
          const x = t.x - (dx / l) * (2 * R + d),
            y = t.y - (dy / l) * (2 * R + d);
          if (sim.free(x, y, 0) && clear(sim, x, y, t.x, t.y, [t.id, 0]) && (!best || l + d < best.l)) best = { l: l + d, x, y };
        }
      });
    if (best) place = [best.x, best.y];
    else place = sim.spot(-0.6, 0, 0);
    sim.put(0, place[0], place[1]);
  }
  const c = sim.get(0),
    C = [];
  for (const t of want)
    for (const p of sim.pock) {
      const dx = p.x - t.x,
        dy = p.y - t.y,
        l = Math.sqrt(dx * dx + dy * dy),
        gx = t.x - (dx / l) * 2 * R,
        gy = t.y - (dy / l) * 2 * R,
        wx = gx - c.x,
        wy = gy - c.y,
        w = Math.sqrt(wx * wx + wy * wy) || 1e-6,
        cos = (wx * dx + wy * dy) / (w * l);
      if (cos < 0.3) continue;
      if (!clear(sim, t.x, t.y, p.x - (dx / l) * 0.08, p.y - (dy / l) * 0.08, [t.id, 0]) || !clear(sim, c.x, c.y, gx, gy, [t.id, 0])) continue;
      C.push({ dx: wx / w, dy: wy / w, d: w + l, h: (w * l) / (cos * cos) });
    }
  C.sort((a, b) => a.h - b.h);
  const tryIt = function* (dx, dy, v, up) {
    const s = sim.clone(H);
    s.log = [];
    s.strike(0, dx, dy, v, 0, up);
    // in slices, so that a phone does not stutter while she thinks
    for (let i = 0; !s.still && i < 2160; i++) {
      s.tick();
      if (i % 160 === 159) yield null;
    }
    const j = judge(s, was);
    let k = 0;
    if (j.win === me) k += 100;
    else if (j.win !== null) k -= 100;
    if (j.foul) k -= 12;
    if (j.next === me) k += 10;
    k += j.pot.filter(i => !grp[me] || kind(i) === grp[me]).length * 2;
    const w = s.get(0);
    if (w.s < 4) k -= (w.x * w.x + w.y * w.y) * 0.8; // the middle of the table is a good place to stay
    return k;
  };
  let best = null;
  for (const q of C.slice(0, 7))
    for (const v of [1.3 + q.d * 0.75, 2.4 + q.d * 0.8]) {
      const k = (yield* tryIt(q.dx, q.dy, v, 0.15)) - q.h * 0.6;
      if (!best || k > best.k) best = { ...q, v, up: 0.15, k };
      yield null;
    }
  if (!best || best.k < 2) {
    // nothing to pot: look around the table for a shot that at least is not a foul
    for (let i = 0; i < 40; i++) {
      const a = (i + r() * 0.5) / 40,
        // a square instead of a circle, no sine needed
        dx = a < 0.25 ? 1 : a < 0.5 ? 1 - (a - 0.25) * 8 : a < 0.75 ? -1 : -1 + (a - 0.75) * 8,
        dy = a < 0.25 ? a * 8 - 1 : a < 0.5 ? 1 : a < 0.75 ? 1 - (a - 0.5) * 8 : -1,
        pw = 2.2 + r(),
        k = yield* tryIt(dx, dy, pw, 0.1);
      if (!best || k > best.k) best = { dx, dy, v: pw, up: 0.1, k };
      if (k > 9) break;
      yield null;
    }
  }
  const l = Math.sqrt(best.dx * best.dx + best.dy * best.dy),
    e = gauss() * sigma,
    dx = best.dx / l,
    dy = best.dy / l;
  return { dx: dx - dy * e, dy: dy + dx * e, v: best.v * (1 + gauss() * 0.06), up: best.up, side: 0, good: best.k > 2, place };
}
