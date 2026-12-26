// Billiards physics. Pure numbers, no graphics, no randomness of its own.
// It has to give exactly the same result on every phone, so the simulation uses only + - * / and Math.sqrt:
// sine, cosine, exp and hypot may differ in the last digit between browsers and a break shot multiplies that digit into another game.
//
// Table plane: x along the long side, y across, origin in the middle, z up. Metres, seconds, kilograms.
// Model of a ball: slides (cloth friction turns slip into spin), then rolls, side spin fades on its own.
// Cushion after Han (2005), ball against ball with friction (throw), everything inside one tick is solved by time of impact.
export const REST = 0,
  SLIDE = 1,
  ROLL = 2,
  SPIN = 3,
  FALL = 4, // dropping into a pocket
  OUT = 5, // in a pocket or off the table
  HELD = 6; // in somebody's teeth
const G = 9.81;

export const TABLE = {
  a: 1.2, // half length
  b: 0.6, // half width
  R: 0.0345,
  m: 0.2,
  mouth: 0.112, // corner pocket: distance of the jaw from the corner along each rail
  side: 0.085, // half of the side pocket mouth
  muSlide: 0.21,
  muRoll: 0.0125,
  muSpin: 0.02,
  muBall: 0.06,
  eBall: 0.95,
  eRail: 0.84,
  muRail: 0.2,
  hop: 6.1, // hitting the rail straight on faster than this makes a ball jump off the table
};

// ---------- table outline: rails, pocket jaws, pockets ----------
export function outline(P) {
  const { a, b, mouth: c, side: w } = P,
    seg = [],
    F = 0.062, // length of the jaw facings
    add = (ax, ay, bx, by) => {
      const dx = bx - ax,
        dy = by - ay,
        l = Math.sqrt(dx * dx + dy * dy);
      seg.push({ ax, ay, bx, by, dx: dx / l, dy: dy / l, l });
    };
  for (const s of [1, -1]) {
    for (const q of [1, -1]) {
      add(q * w, s * b, q * (a - c), s * b); // long rail, half
      add(q * (a - c), s * b, q * (a - c + F * 0.788), s * (b + F * 0.616)); // its facing at the corner
      add(q * w, s * b, q * (w - F * 0.242), s * (b + F * 0.97)); // facing at the side pocket
      add(s * a, q * (b - c), s * (a + F * 0.616), q * (b - c + F * 0.788)); // facing of the short rail
    }
    add(s * a, -(b - c), s * a, b - c); // short rail
  }
  const pock = [];
  for (const q of [-1, 0, 1]) for (const s of [-1, 1]) pock.push(q ? { x: q * (a + 0.024), y: s * (b + 0.024), r: 0.083 } : { x: 0, y: s * (b + 0.054), r: 0.074 });
  return { seg, pock };
}

export const ball = (id, x, y, o = {}) => ({ id, x, y, z: 0, vx: 0, vy: 0, vz: 0, wx: 0, wy: 0, wz: 0, s: REST, po: -1, m: 1, mr: 1, ms: 1, e: 1, egg: 0, way: 0, q: [0, 0, 0, 1], ...o });

// integer random numbers, the same everywhere
export const seeded = s => () => {
  s = (s + 0x6d2b79f5) | 0;
  let t = Math.imul(s ^ (s >>> 15), 1 | s);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

export class Sim {
  constructor(P = {}) {
    this.P = { ...TABLE, ...P };
    const o = P.outline || outline(this.P);
    this.seg = o.seg;
    this.pock = o.pock;
    this.balls = [];
    this.obs = []; // whoever lies on the table: circles { id, x, y, r }
    this.tx = 0; // slope of the table, 0.02 = two centimetres per metre
    this.ty = 0;
    this.t = 0;
    this.n = 0; // ticks since the shot
    this.log = []; // what happened: { k, i, j, v, x, y, n }
    this.h = P.h || 1 / 400;
  }
  get(id) {
    return this.balls.find(b => b.id === id);
  }
  onTable(b) {
    return b.s < FALL;
  }
  get still() {
    for (const b of this.balls) if (b.s === SLIDE || b.s === ROLL || b.s === SPIN || b.s === FALL) return false;
    return true;
  }
  note(k, i, j, v, x, y) {
    if (this.log.length < 900) this.log.push({ k, i, j, v, x, y, n: this.n });
  }
  // ---------- the shot: unit direction, speed, where the tip hits (side: right +, up: top +, in ball radii) ----------
  strike(id, dx, dy, v, side = 0, up = 0) {
    const b = this.get(id),
      R = this.P.R,
      l = Math.sqrt(dx * dx + dy * dy) || 1,
      k = (2.5 * v) / R;
    dx /= l;
    dy /= l;
    b.vx = dx * v;
    b.vy = dy * v;
    b.wx = -up * dy * k;
    b.wy = up * dx * k;
    b.wz = side * k;
    b.s = SLIDE;
  }
  // ---------- one tick ----------
  tick() {
    const h = this.h,
      B = this.balls;
    let rem = h;
    for (let it = 0; it < 60 && rem > 0; it++) {
      const c = this.next(rem);
      for (const b of B)
        if (b.s === SLIDE || b.s === ROLL) {
          b.x += b.vx * c.t;
          b.y += b.vy * c.t;
        }
      rem -= c.t;
      if (!c.k) break;
      if (c.k === 1) this.hitBall(c.a, c.b);
      else if (c.k === 2) this.hitRail(c.a, c.nx, c.ny);
      else if (c.k === 3) this.sink(c.a, c.b);
      else this.hitBody(c.a, c.b);
    }
    for (const b of B) {
      if (b.s === SLIDE || b.s === ROLL || b.s === SPIN || (b.s === REST && (this.tx || this.ty))) this.cloth(b, h);
      else if (b.s === FALL) this.drop(b, h);
    }
    this.n++;
    this.t += h;
  }
  // the earliest contact within T seconds, everything moves straight for that short time
  next(T) {
    const B = this.balls,
      N = B.length,
      R = this.P.R,
      D2 = 4 * R * R,
      c = (this._c ||= {});
    c.t = T;
    c.k = 0;
    for (let i = 0; i < N; i++) {
      const p = B[i];
      if (p.s !== SLIDE && p.s !== ROLL) continue;
      // other balls
      for (let j = 0; j < N; j++) {
        const q = B[j];
        if (j === i || q.s >= FALL) continue;
        const qm = q.s === SLIDE || q.s === ROLL;
        if (qm && j < i) continue;
        const px = q.x - p.x,
          py = q.y - p.y,
          vx = qm ? q.vx - p.vx : -p.vx,
          vy = qm ? q.vy - p.vy : -p.vy,
          bb = px * vx + py * vy;
        if (bb >= 0) continue;
        const cc = px * px + py * py - D2;
        let t = 0;
        if (cc > 0) {
          const aa = vx * vx + vy * vy,
            d = bb * bb - aa * cc;
          if (d < 0) continue;
          t = (-bb - Math.sqrt(d)) / aa;
        } else if (-bb < 1e-9) continue;
        if (t < c.t) {
          c.t = t;
          c.k = 1;
          c.a = p;
          c.b = q;
        }
      }
      // pockets
      for (let j = 0; j < this.pock.length; j++) {
        const q = this.pock[j],
          px = p.x - q.x,
          py = p.y - q.y,
          cc = px * px + py * py - q.r * q.r;
        let t = 0;
        if (cc > 0) {
          const bb = px * p.vx + py * p.vy;
          if (bb >= 0) continue;
          const aa = p.vx * p.vx + p.vy * p.vy,
            d = bb * bb - aa * cc;
          if (d < 0) continue;
          t = (-bb - Math.sqrt(d)) / aa;
        }
        if (t < c.t) {
          c.t = t;
          c.k = 3;
          c.a = p;
          c.b = j;
        }
      }
      // rails and jaws, only when the ball can reach them
      const P = this.P,
        far = R + 0.004 + T * (Math.abs(p.vx) + Math.abs(p.vy));
      if (Math.abs(p.x) > P.a - far || Math.abs(p.y) > P.b - far)
        for (const s of this.seg) {
          const rx = p.x - s.ax,
            ry = p.y - s.ay;
          // distance from the line, on whichever side the ball is
          let nx = -s.dy,
            ny = s.dx,
            d = rx * nx + ry * ny;
          if (d < 0) {
            nx = -nx;
            ny = -ny;
            d = -d;
          }
          const vn = p.vx * nx + p.vy * ny;
          if (vn < 0) {
            const t = d <= R ? 0 : (R - d) / vn;
            if (t < c.t) {
              const u = (rx + p.vx * t) * s.dx + (ry + p.vy * t) * s.dy;
              if (u >= 0 && u <= s.l) {
                c.t = t;
                c.k = 2;
                c.a = p;
                c.nx = -nx;
                c.ny = -ny;
              }
            }
          }
          // the tip where the rail bends into the pocket
          for (let e = 0; e < 2; e++) {
            const ex = p.x - (e ? s.bx : s.ax),
              ey = p.y - (e ? s.by : s.ay),
              bb = ex * p.vx + ey * p.vy;
            if (bb >= 0) continue;
            const cc = ex * ex + ey * ey - R * R;
            let t = 0;
            const aa = p.vx * p.vx + p.vy * p.vy;
            if (cc > 0) {
              const dd = bb * bb - aa * cc;
              if (dd < 0) continue;
              t = (-bb - Math.sqrt(dd)) / aa;
            }
            if (t < c.t) {
              const fx = ex + p.vx * t,
                fy = ey + p.vy * t,
                l = Math.sqrt(fx * fx + fy * fy) || 1;
              c.t = t;
              c.k = 2;
              c.a = p;
              c.nx = -fx / l;
              c.ny = -fy / l;
            }
          }
        }
      // somebody lying on the cloth
      for (const o of this.obs) {
        const px = p.x - o.x,
          py = p.y - o.y,
          bb = px * p.vx + py * p.vy,
          rr = R + o.r;
        if (bb >= 0) continue;
        const cc = px * px + py * py - rr * rr;
        let t = 0;
        if (cc > 0) {
          const aa = p.vx * p.vx + p.vy * p.vy,
            d = bb * bb - aa * cc;
          if (d < 0) continue;
          t = (-bb - Math.sqrt(d)) / aa;
        }
        if (t < c.t) {
          c.t = t;
          c.k = 4;
          c.a = p;
          c.b = o;
        }
      }
    }
    return c;
  }
  // ball against ball: restitution along the line, friction across it (this is what throws a ball off line and passes spin on)
  hitBall(p, q) {
    const P = this.P,
      R = P.R;
    let nx = q.x - p.x,
      ny = q.y - p.y;
    const l = Math.sqrt(nx * nx + ny * ny) || 1;
    nx /= l;
    ny /= l;
    // keep them exactly apart, otherwise rounding glues them together
    const gap = 2 * R - l;
    if (gap > 0) {
      const k = gap * 0.5 + 1e-7;
      p.x -= nx * k;
      p.y -= ny * k;
      q.x += nx * k;
      q.y += ny * k;
    }
    const mp = P.m * p.m,
      mq = P.m * q.m,
      mr = (mp * mq) / (mp + mq),
      vn = (p.vx - q.vx) * nx + (p.vy - q.vy) * ny;
    if (vn <= 0) return;
    const e = vn < 0.004 ? 0 : P.eBall * p.e * q.e,
      Jn = (1 + e) * mr * vn,
      tx = -ny,
      ty = nx,
      vt = (p.vx - q.vx) * tx + (p.vy - q.vy) * ty + R * (p.wz + q.wz),
      vz = R * ((p.wx + q.wx) * ny - (p.wy + q.wy) * nx),
      sl = Math.sqrt(vt * vt + vz * vz);
    let ft = 0,
      fz = 0;
    if (sl > 1e-9) {
      const J = Math.min(P.muBall * Jn, (2 / 7) * mr * sl);
      ft = (-J * vt) / sl;
      fz = (-J * vz) / sl;
    }
    p.vx += (-Jn * nx + ft * tx) / mp;
    p.vy += (-Jn * ny + ft * ty) / mp;
    q.vx += (Jn * nx - ft * tx) / mq;
    q.vy += (Jn * ny - ft * ty) / mq;
    for (const [b, m] of [
      [p, mp],
      [q, mq],
    ]) {
      const k = R / (0.4 * m * R * R);
      b.wx += k * ny * fz;
      b.wy -= k * nx * fz;
      b.wz += k * ft;
      b.s = SLIDE;
    }
    this.note('bb', p.id, q.id, vn, (p.x + q.x) / 2, (p.y + q.y) / 2);
  }
  // cushion: n points from the ball into the rubber, the edge touches the ball a little above its middle
  hitRail(b, nx, ny) {
    const P = this.P,
      R = P.R,
      vn = b.vx * nx + b.vy * ny;
    if (vn <= 0) return;
    if (vn > P.hop && Math.abs(b.x) < P.a && Math.abs(b.y) < P.b + 0.01) return this.jump(b, nx, ny, vn);
    const SA = 0.28,
      CA = 0.96, // sine and cosine of the contact height
      tx = -ny,
      ty = nx,
      vy = b.vx * tx + b.vy * ty, // along the rail
      wx = b.wx * nx + b.wy * ny,
      wy = b.wx * tx + b.wy * ty,
      m = P.m * b.m,
      e = Math.max(0.4, (P.eRail - 0.022 * vn) * b.e),
      Jn = m * (1 + e) * vn * CA,
      sy = vy + R * (b.wz * CA - wx * SA),
      st = -vn * SA - R * wy,
      sl = Math.sqrt(sy * sy + st * st);
    let jy = 0,
      jt = 0;
    if (sl > 1e-9) {
      const J = Math.min(P.muRail * Jn, (m * sl) / 3.5);
      jy = (-J * sy) / sl;
      jt = (-J * st) / sl;
    }
    const dvn = (-Jn * CA - jt * SA) / m,
      dvt = jy / m,
      k = 1 / (0.4 * m * R);
    b.vx += dvn * nx + dvt * tx;
    b.vy += dvn * ny + dvt * ty;
    const dwx = -k * SA * jy,
      dwy = -k * jt;
    b.wx += dwx * nx + dwy * tx;
    b.wy += dwx * ny + dwy * ty;
    b.wz += k * CA * jy;
    b.s = SLIDE;
    this.note('cu', b.id, -1, vn, b.x + nx * R, b.y + ny * R);
  }
  // soft and warm: takes most of the speed
  hitBody(b, o) {
    let nx = b.x - o.x,
      ny = b.y - o.y;
    const l = Math.sqrt(nx * nx + ny * ny) || 1;
    nx /= l;
    ny /= l;
    const vn = b.vx * nx + b.vy * ny;
    if (vn < 0) {
      const e = o.e ?? 0.35,
        tx = -ny,
        ty = nx,
        vt = b.vx * tx + b.vy * ty;
      b.vx -= (1 + e) * vn * nx + 0.25 * vt * tx;
      b.vy -= (1 + e) * vn * ny + 0.25 * vt * ty;
      b.wz *= 0.4;
      b.s = SLIDE;
      this.note('ob', b.id, o.id, -vn, b.x, b.y);
    }
    const g = this.P.R + o.r - l;
    if (g > 0) {
      b.x += nx * (g + 1e-6);
      b.y += ny * (g + 1e-6);
    }
  }
  jump(b, nx, ny, vn) {
    b.vz = 1.6 + (vn - this.P.hop) * 0.35;
    b.vx *= 0.55;
    b.vy *= 0.55;
    b.s = OUT;
    b.po = -2;
    this.note('ven', b.id, -1, vn, b.x, b.y);
  }
  sink(b, j) {
    b.s = FALL;
    b.po = j;
    b.vz = 0;
    const v = Math.sqrt(b.vx * b.vx + b.vy * b.vy);
    this.note('po', b.id, j, v, b.x, b.y);
  }
  drop(b, h) {
    const q = this.pock[b.po],
      r = q.r * 0.62;
    b.vz -= G * h;
    b.z += b.vz * h;
    b.x += b.vx * h;
    b.y += b.vy * h;
    const dx = b.x - q.x,
      dy = b.y - q.y,
      d = Math.sqrt(dx * dx + dy * dy);
    if (d > r) {
      const vn = (b.vx * dx + b.vy * dy) / d;
      if (vn > 0) {
        b.vx -= (1.3 * vn * dx) / d;
        b.vy -= (1.3 * vn * dy) / d;
      }
      // the leather pulls it to the middle, it never leaves the hole again
      b.x -= (dx / d) * (d - r) * 0.2;
      b.y -= (dy / d) * (d - r) * 0.2;
    }
    this.turn(b, h);
    if (b.z < -0.16) {
      b.s = OUT;
      b.vx = b.vy = b.vz = 0;
    }
  }
  // friction of the cloth, side spin, and a table that is not level
  cloth(b, h) {
    const P = this.P,
      R = P.R,
      ax = G * this.tx,
      ay = G * this.ty,
      roll = P.muRoll * b.mr * G;
    if (b.s === REST) {
      const a = (5 / 7) * Math.sqrt(ax * ax + ay * ay);
      if (a < roll * 1.5) return;
      b.s = ROLL;
    }
    if (b.s === SLIDE) {
      const ux = b.vx - R * b.wy,
        uy = b.vy + R * b.wx,
        u = Math.sqrt(ux * ux + uy * uy),
        mu = P.muSlide * b.ms * G,
        need = 3.5 * mu * h;
      if (u <= need) {
        // slip ends inside this tick: from now on it rolls
        const k = u > 1e-12 ? u / 3.5 / u : 0;
        b.vx -= ux * k;
        b.vy -= uy * k;
        b.s = ROLL;
      } else {
        const k = (mu * h) / u,
          w = (2.5 * k) / R;
        b.vx -= ux * k;
        b.vy -= uy * k;
        b.wx -= uy * w;
        b.wy += ux * w;
      }
      b.vx += ax * h;
      b.vy += ay * h;
    }
    if (b.s === ROLL) {
      b.vx += (5 / 7) * ax * h;
      b.vy += (5 / 7) * ay * h;
      const v = Math.sqrt(b.vx * b.vx + b.vy * b.vy),
        d = roll * h;
      if (v <= d) {
        b.vx = b.vy = b.wx = b.wy = 0;
        b.s = b.wz ? SPIN : REST;
      } else {
        b.vx -= (b.vx / v) * d;
        b.vy -= (b.vy / v) * d;
        if (b.egg) {
          // an egg limps: it is pushed left and right with every turn
          b.way += v * h;
          const turn = b.way / (6.2832 * R),
            f = turn - Math.floor(turn),
            s = (f < 0.5 ? 1 - 4 * f : 4 * f - 3) * b.egg * v * h * 6;
          b.vx += (-b.vy / v) * s;
          b.vy += (b.vx / v) * s;
        }
        b.wx = -b.vy / R;
        b.wy = b.vx / R;
      }
    }
    if (b.wz) {
      const d = ((2.5 * P.muSpin * G) / R) * h;
      if (Math.abs(b.wz) <= d) {
        b.wz = 0;
        if (b.s === SPIN) b.s = REST;
      } else b.wz -= b.wz > 0 ? d : -d;
    } else if (b.s === SPIN) b.s = REST;
    this.turn(b, h);
  }
  // only for the eyes: how the ball is turned
  turn(b, h) {
    const q = b.q,
      k = 0.5 * h,
      x = b.wx * k,
      y = b.wy * k,
      z = b.wz * k,
      [a, c, d, w] = q;
    q[0] = a + (x * w + y * d - z * c);
    q[1] = c + (y * w + z * a - x * d);
    q[2] = d + (z * w + x * c - y * a);
    q[3] = w - (x * a + y * c + z * d);
    const l = 1 / Math.sqrt(q[0] * q[0] + q[1] * q[1] + q[2] * q[2] + q[3] * q[3]);
    q[0] *= l;
    q[1] *= l;
    q[2] *= l;
    q[3] *= l;
  }
  // ---------- things people do to a table ----------
  // breath from (x, y) in direction (dx, dy): slow balls roll, fast ones hardly notice
  blow(x, y, dx, dy, p = 1) {
    let n = 0;
    for (const b of this.balls) {
      if (b.s >= FALL) continue;
      const px = b.x - x,
        py = b.y - y,
        d = Math.sqrt(px * px + py * py);
      if (d > 0.62 || d < 1e-6) continue;
      const c = (px * dx + py * dy) / d;
      if (c < 0.72) continue;
      const k = ((p * 0.62 * (1 - d / 0.62)) / b.m) * c;
      b.vx += dx * k;
      b.vy += dy * k;
      b.wx = -b.vy / this.P.R;
      b.wy = b.vx / this.P.R;
      b.s = ROLL;
      n++;
    }
    return n;
  }
  // is this place free for a ball? used for the white in hand and for balls that come back
  free(x, y, skip) {
    const { a, b, R } = this.P;
    if (Math.abs(x) > a - R || Math.abs(y) > b - R) return false;
    for (const q of this.balls) {
      if (q.s >= FALL || q.id === skip) continue;
      const dx = q.x - x,
        dy = q.y - y;
      if (dx * dx + dy * dy < 4 * R * R + 1e-5) return false;
    }
    for (const o of this.obs) {
      const dx = o.x - x,
        dy = o.y - y;
      if (dx * dx + dy * dy < (R + o.r) * (R + o.r)) return false;
    }
    return true;
  }
  // nearest free place, searched in rings with fixed directions (no sine)
  spot(x, y, skip) {
    const D = [1, 0, 0.7071, 0.7071, 0, 1, -0.7071, 0.7071, -1, 0, -0.7071, -0.7071, 0, -1, 0.7071, -0.7071],
      { a, b, R } = this.P,
      cl = (v, m) => (v < -m ? -m : v > m ? m : v);
    x = cl(x, a - R - 0.002);
    y = cl(y, b - R - 0.002);
    if (this.free(x, y, skip)) return [x, y];
    for (let r = 1; r < 60; r++)
      for (let k = 0; k < 16; k += 2) {
        const px = x + D[k] * r * R * 0.5,
          py = y + D[k + 1] * r * R * 0.5;
        if (this.free(px, py, skip)) return [px, py];
      }
    return [x, y];
  }
  put(id, x, y) {
    const b = this.get(id),
      [px, py] = this.spot(x, y, id);
    Object.assign(b, { x: px, y: py, z: 0, vx: 0, vy: 0, vz: 0, wx: 0, wy: 0, wz: 0, s: REST, po: -1 });
    return b;
  }
  // ---------- copies: rewinding when a friend's trick arrives late, and thinking ahead for the robots ----------
  save() {
    return { t: this.t, n: this.n, tx: this.tx, ty: this.ty, l: this.log.length, o: this.obs.map(o => ({ ...o })), b: this.balls.map(b => [b.x, b.y, b.z, b.vx, b.vy, b.vz, b.wx, b.wy, b.wz, b.s, b.po, b.way, ...b.q]) };
  }
  load(s) {
    this.t = s.t;
    this.n = s.n;
    this.tx = s.tx;
    this.ty = s.ty;
    this.log.length = Math.min(this.log.length, s.l);
    this.obs = s.o.map(o => ({ ...o }));
    s.b.forEach((v, i) => {
      const b = this.balls[i];
      if (!b) return;
      [b.x, b.y, b.z, b.vx, b.vy, b.vz, b.wx, b.wy, b.wz, b.s, b.po, b.way] = v;
      for (let k = 0; k < 4; k++) b.q[k] = v[12 + k];
    });
  }
  clone(h) {
    const s = new Sim({ ...this.P, outline: this, h: h || this.h });
    s.balls = this.balls.map(b => ({ ...b, q: b.q.slice() }));
    s.obs = this.obs.map(o => ({ ...o }));
    s.tx = this.tx;
    s.ty = this.ty;
    return s;
  }
  run(max = 20) {
    const n = Math.ceil(max / this.h);
    let i = 0;
    while (!this.still && i++ < n) this.tick();
    return this;
  }
}

// ---------- how the balls start ----------
const ROW = 1.7320509; // height of a row in ball radii
// 9 balls stand in a diamond, more of them in the usual triangle; the eight is always in the middle
export function rack(sim, ids, seed = 1) {
  const { a, R } = sim.P,
    r = seeded(seed),
    rows = ids.length <= 9 ? [1, 2, 3, 2, 1] : [1, 2, 3, 4, 5],
    P = [];
  rows.forEach((n, i) => {
    for (let k = 0; k < n; k++) P.push([a * 0.5 + i * ROW * R * 1.003, (2 * k - (n - 1)) * R * 1.003, i === 2 && k === 1]);
  });
  const rest = ids.filter(i => i !== 8);
  for (let i = rest.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [rest[i], rest[j]] = [rest[j], rest[i]];
  }
  const use = P.slice(0, Math.max(ids.length, 5));
  sim.balls = [ball(0, -a * 0.5, 0)];
  for (const [x, y, mid] of use) {
    const id = mid && ids.includes(8) ? 8 : rest.pop();
    if (id === undefined) continue;
    const j = 0.00012;
    sim.balls.push(ball(id, x + (r() - 0.5) * j, y + (r() - 0.5) * j, { ...QUIRK[id] }));
  }
  for (const b of sim.balls) {
    const q = [r() - 0.5, r() - 0.5, r() - 0.5, r() - 0.5],
      l = Math.sqrt(q[0] * q[0] + q[1] * q[1] + q[2] * q[2] + q[3] * q[3]) || 1;
    b.q = q.map(v => v / l);
  }
}
// the six balls that spent some years outside are not what they used to be
export const QUIRK = {
  5: { m: 2.4 }, // a coat of concrete
  6: { mr: 2.6, e: 0.8 }, // felted by a sheep
  7: { m: 0.55 }, // hollow, it was an eye of a scarecrow
  13: { ms: 0.3, mr: 0.55 }, // pickled
  14: { egg: 0.55 }, // the plough went over it
  15: { e: 1.045 }, // a boar chewed it into rubber
};
