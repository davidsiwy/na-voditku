// Houses you can walk into. A room is a small piece of the same world far to the east (x > 3000), floor at y = 0,
// so bodies, leashes, particles, people and the network need no special case. The format is on the BOARD under svet.
// Everything a phone needs for walking (walls, tables, places, loose things) is built when the island loads ("dry"),
// the picture is built when I first go in.
import * as T from 'three';
import { flatMat, U } from '../gfx.js';
import { Geo, lin, rng } from '../lp.js';
import { fx, layer, ambience } from '../audio.js';
import { things } from './things.js';
const hyp = Math.hypot,
  cl = (v, a, b) => Math.max(a, Math.min(b, v)),
  X0 = 3100, // middle of the first room
  STEP = 120,
  IN = 3000; // everything east of this is a room
const LIGHT = { sun: [1.5, 1.2, 0.85], sky: [0.66, 0.56, 0.48], gnd: [0.42, 0.33, 0.24], el: 62, az: 200, ex: 1, win: 0.5, night: 0.6 };
const WALLS = { n: [0, -1], s: [0, 1], w: [-1, 0], e: [1, 0] };
let mat, glassM;
const M = () => (mat ||= flatMat({ ns: '9.' }));

export class Room {
  constructor(def, i) {
    this.def = def;
    this.id = def.id;
    this.island = def.island || 'park';
    this.size = def.size;
    this.ox = X0 + (i % 24) * STEP;
    this.oz = (i / 24 | 0) * STEP;
    this.more = []; // builders added by colleagues, see g.roomAdd
    this.reset();
  }
  reset() {
    this.spots = {};
    this.lamps = [];
    this.cols = [];
    this.nodes = [];
    this.items = [];
    this.signs = [];
    this.root = null;
  }
  // all doors: main first
  exits() {
    const d = this.def,
      l = [];
    if (d.inside) l.push({ key: 'main', inside: d.inside, door: d.door });
    for (const k in d.doors || {}) l.push({ key: k, ...d.doors[k] });
    return l;
  }
  exit(k) {
    const l = this.exits();
    return l.find(q => q.key === k) || l[0];
  }
  has(x, z, m = 2) {
    return Math.abs(x - this.ox) < this.size[0] / 2 + m && Math.abs(z - this.oz) < this.size[1] / 2 + m;
  }
}

// The object handed to def.build(b, g). The same calls run dry (colliders, places, things) and for real (picture).
class Builder {
  constructor(g, r, dry) {
    this.g = g;
    this.r = r;
    this.dry = dry;
    this.rnd = rng(r.id.length * 31 + r.id.charCodeAt(0));
    this.G = {};
    for (const k of ['q', 'n', 'e', 's', 'w', 'floor', 'ceil']) this.G[k] = new Geo(7, k === 'q' ? 0.08 : 0.05);
    for (const k of ['q', 'n', 'e', 's', 'w']) this[k] = this.G[k];
    this.panes = {}; // window glass per wall, shines with the time of day
    this.c = { floor: 0x8a6a48, ceil: 0xd8cbb2, n: 0xc9b48e, e: 0xc9b48e, s: 0xc9b48e, w: 0xc9b48e, ...(r.def.colors || {}) };
    this.free = []; // objects from b.add
  }
  col(k, c) {
    this.c[k] = c;
  }
  solid(x, z, r, h = 9) {
    if (this.dry) this.r.cols.push(this.g.W.addCircle(x + this.r.ox, z + this.r.oz, r, h));
  }
  fence(ax, az, bx, bz, h = 9) {
    if (this.dry) this.r.cols.push(this.g.W.addSeg(ax + this.r.ox, az + this.r.oz, bx + this.r.ox, bz + this.r.oz, h));
  }
  box(x, z, w, d, h, c, o = {}) {
    const s = Math.sin(o.yaw || 0),
      k = Math.cos(o.yaw || 0);
    if (!this.dry) this.G[o.wall || 'q'].box([x, (o.y || 0) + h / 2, z], [w, h, d], lin(c), [[0, 1]], { x: [k, 0, -s], z: [s, 0, k] });
    if (!(o.solid ?? 1)) return;
    const top = (o.y || 0) + h,
      P = (i, j) => [x + (k * i * w + s * j * d) / 2, z + (-s * i * w + k * j * d) / 2],
      q = [P(-1, -1), P(1, -1), P(1, 1), P(-1, 1)];
    q.forEach((p, i) => this.fence(...p, ...q[(i + 1) % 4], top));
    if (Math.min(w, d) > 0.7) this.solid(x, z, Math.min(w, d) / 2 - 0.05, top); // nobody may end up in the middle
  }
  round(x, z, r, h, c, o = {}) {
    const y = o.y || 0;
    if (!this.dry)
      this.q.loft(
        [
          { p: [x, y, z], r: [r, r] },
          { p: [x, y + h, z], r: [r, r] },
        ],
        { n: o.n || 12, col: lin(c), cap1: true, cap0: y > 0.1, wob: 0, e: 2 },
      );
    if (o.solid ?? 1) this.solid(x, z, r, y + h);
  }
  wall(ax, az, bx, bz, o = {}) {
    const l = hyp(bx - ax, bz - az) || 1,
      h = o.h || this.r.size[2];
    if (!this.dry) this.q.box([(ax + bx) / 2, h / 2, (az + bz) / 2], [l, h, o.thick || 0.12], lin(o.col || this.c.n), [[0, 1]], { x: [(bx - ax) / l, 0, (bz - az) / l] });
    this.fence(ax, az, bx, bz, h);
  }
  // a lamp shade on a cord with real light under it
  lamp(x, y, z, o = {}) {
    if (this.dry) return void this.r.lamps.push({ x: x + this.r.ox, y: y - 0.1, z: z + this.r.oz, p: o.power ?? 1 });
    if (o.shade === 0) return;
    const c = lin(o.col ?? 0x3f7a4a),
      H = this.r.size[2];
    this.G.ceil.tube([[x, y + 0.2, z], [x, H, z]], 0.012, lin(0x2a2320), [[0, 1]], { n: 4 });
    this.G.ceil.loft(
      [
        { p: [x, y + 0.22, z], r: [0.05, 0.05] },
        { p: [x, y, z], r: [0.24, 0.24] },
      ],
      { n: 10, col: c, cap0: true, wob: 0, e: 2 },
    );
    this.G.ceil.ico([x, y + 0.02, z], 0.075, lin(0xffe2a0), [[0, 1]], { m: [0, 1.2, 0] });
  }
  // point along a wall -> room coordinates: 'n','s' run west to east, 'e','w' north to south
  at(wall, a, off = 0) {
    const [w, d] = this.r.size,
      n = WALLS[wall];
    return n[0] ? [n[0] * (w / 2 - off), a] : [a, n[1] * (d / 2 - off)];
  }
  // flat rectangle on a wall, corners in picture order (left top, right top, right bottom, left bottom) seen from inside
  plate(wall, a, y, w, h, off) {
    const k = wall === 'n' || wall === 'e' ? 1 : -1,
      L = this.at(wall, a - (k * w) / 2, off),
      R = this.at(wall, a + (k * w) / 2, off);
    return [
      [L[0], y + h / 2, L[1]],
      [R[0], y + h / 2, R[1]],
      [R[0], y - h / 2, R[1]],
      [L[0], y - h / 2, L[1]],
    ];
  }
  win(wall, a, y, w, h, o = {}) {
    if (this.dry) return;
    const g = this[wall],
      c = lin(o.col ?? 0x7a5232);
    (this.panes[wall] ||= new Geo(3, 0.02)).quad(...this.plate(wall, a, y, w, h, 0.02), [1, 1, 1]);
    const bar = (da, dy, bw, bh) => {
      const p = this.at(wall, a + da, 0.05),
        z = WALLS[wall][0] !== 0;
      g.box([p[0], y + dy, p[1]], z ? [0.1, bh, bw] : [bw, bh, 0.1], c);
    };
    bar(0, h / 2, w + 0.16, 0.09);
    bar(0, -h / 2, w + 0.2, 0.1);
    bar(-w / 2, 0, 0.09, h);
    bar(w / 2, 0, 0.09, h);
    bar(0, 0, 0.05, h);
  }
  // something drawn by hand on a wall: chalk board, poster. draw(ctx, w, h) in pixels; returns { redraw() }
  sign(wall, a, y, w, h, draw, o = {}) {
    const s = { redraw() {} };
    if (this.dry) return s;
    const px = o.px || 180,
      cv = document.createElement('canvas'),
      cw = (cv.width = Math.round(w * px)),
      ch = (cv.height = Math.round(h * px)),
      t = new T.CanvasTexture(cv);
    t.colorSpace = T.SRGBColorSpace;
    t.flipY = false;
    const q = this.plate(wall, a, y, w, h, o.off ?? 0.05),
      g = new T.BufferGeometry(),
      P = [q[0], q[3], q[2], q[0], q[2], q[1]],
      uv = [0, 0, 0, 1, 1, 1, 0, 0, 1, 1, 1, 0];
    g.setAttribute('position', new T.BufferAttribute(new Float32Array(P.flat()), 3));
    g.setAttribute('uv', new T.BufferAttribute(new Float32Array(uv), 2));
    const m = new T.Mesh(
      g,
      new T.ShaderMaterial({
        glslVersion: T.GLSL3,
        side: T.DoubleSide,
        uniforms: { t: { value: t }, k: { value: o.light ?? 0.75 } },
        vertexShader: 'out vec2 u; out float d; void main(){ u=uv; vec4 p=modelViewMatrix*vec4(position,1.); d=-p.z; gl_Position=projectionMatrix*p; }',
        fragmentShader: 'precision highp float; in vec2 u; in float d; out vec4 o; uniform sampler2D t; uniform float k; void main(){ vec4 c=texture(t,u); if(c.a<.4) discard; o=vec4(c.rgb*k,1./(1.+d*.05)); }',
      }),
    );
    s.redraw = () => {
      const x = cv.getContext('2d');
      x.clearRect(0, 0, cw, ch);
      draw(x, cw, ch);
      t.needsUpdate = true;
    };
    s.mesh = m;
    s.drop = () => t.dispose();
    s.redraw();
    this.free.push([m, wall]);
    this.r.signs.push(s);
    return s;
  }
  spot(k, x, z, yaw = 0) {
    if (this.dry) this.r.spots[k] = { x, z, yaw };
  }
  node(x, z) {
    if (this.dry) this.r.nodes.push([x, z]);
  }
  add(o, wall) {
    if (!this.dry) this.free.push([o, wall || 'q']);
  }
  thing(o) {
    if (this.dry) this.r.items.push(o);
  }
}

// floor boards, plaster, a darker strip at the bottom and shade in the corners
function shell(b, r) {
  const [w, d, h] = r.size,
    X = w / 2,
    Z = d / 2,
    { floor, ceil } = b.G,
    fc = lin(b.c.floor),
    bw = 0.42;
  for (let z = -Z, i = 0; z < Z - 0.01; z += bw, i++) {
    const z1 = Math.min(Z, z + bw);
    for (let x = -X - (i % 3) * 0.7; x < X; x += 2.1) {
      const a = Math.max(-X, x),
        c = Math.min(X, x + 2.1),
        ao = q => 0.62 + 0.38 * Math.min(1, Math.min(X - Math.abs(q[0]), Z - Math.abs(q[2])) / 0.8);
      if (c - a < 0.02) continue;
      const P = [
        [a, 0, z1],
        [c, 0, z1],
        [c, 0, z],
        [a, 0, z],
      ];
      floor.quad(...P, fc, undefined, undefined, P.map(ao));
    }
  }
  ceil.quad([-X, h, -Z], [X, h, -Z], [X, h, Z], [-X, h, Z], lin(b.c.ceil));
  const low = b.c.low ? lin(b.c.low) : null;
  for (const k in WALLS) {
    const len = WALLS[k][0] ? d : w,
      n = Math.max(2, Math.round(len / 1.3)),
      rows = [0, 0.95, h - 0.7, h];
    for (let i = 0; i < n; i++)
      for (let j = 0; j < 3; j++) {
        const a0 = -len / 2 + (len * i) / n,
          a1 = -len / 2 + (len * (i + 1)) / n,
          P = [
            [...b.at(k, a0), rows[j]],
            [...b.at(k, a1), rows[j]],
            [...b.at(k, a1), rows[j + 1]],
            [...b.at(k, a0), rows[j + 1]],
          ].map(q => [q[0], q[2], q[1]]),
          ao = (a, y) => (0.6 + 0.4 * Math.min(1, (len / 2 - Math.abs(a)) / 0.9)) * (y < 0.01 ? 0.7 : y > h - 0.01 ? 0.75 : 1);
        b[k].quad(...P, j === 0 && low ? low : lin(b.c[k]), undefined, undefined, [ao(a0, rows[j]), ao(a1, rows[j]), ao(a1, rows[j + 1]), ao(a0, rows[j + 1])]);
      }
    if (low) {
      // rail above the panelling
      const p = b.at(k, 0, 0.03);
      b[k].box([p[0], 0.97, p[1]], WALLS[k][0] ? [0.06, 0.07, d] : [w, 0.07, 0.06], lin(b.c.low));
    }
  }
}
// a doorway: posts, lintel, and behind it light (outside) or dark
export function doorway(q, x, z, yaw, o = {}) {
  const s = Math.sin(yaw),
    c = Math.cos(yaw),
    X = [c, 0, -s],
    Z = [s, 0, c],
    P = (a, y, f) => [x + c * a + s * f, y, z - s * a + c * f],
    w = o.w || 1.15,
    h = o.h || 2.15,
    fr = lin(o.col ?? 0x5a3420),
    ax = { x: X, z: Z };
  q.box(P(-w / 2 - 0.07, h / 2, -0.04), [0.14, h, 0.2], fr, [[0, 1]], ax);
  q.box(P(w / 2 + 0.07, h / 2, -0.04), [0.14, h, 0.2], fr, [[0, 1]], ax);
  q.box(P(0, h + 0.08, -0.04), [w + 0.36, 0.18, 0.24], fr, [[0, 1]], ax);
  q.box(P(0, 0.02, -0.12), [w + 0.2, 0.05, 0.4], lin(0x8f8a80), [[0, 1]], ax);
  q.quad(P(-w / 2, 0.04, -0.02), P(w / 2, 0.04, -0.02), P(w / 2, h, -0.02), P(-w / 2, h, -0.02), lin(o.hole ?? 0xffb860), undefined, [0, o.glow ?? 0.35, 0]);
}

export const rooms = {
  defRoom(def) {
    const l = (this.rooms_ ||= {}),
      n = Object.keys(l).length;
    l[def.id] = new Room(def, n);
    if (this.isleOn && this.isleOn === l[def.id].island) this.roomDry(l[def.id]);
    return l[def.id];
  },
  // colleagues put their things into my room: fn(b, g), same builder
  roomAdd(id, fn) {
    const r = this.rooms_ && this.rooms_[id];
    if (!r) return void ((this.roomLater ||= {})[id] ||= []).push(fn);
    r.more.push(fn);
    if (r.dry) this.roomDry(r); // too late, build it again
  },
  roomBuild(r, dry) {
    const b = new Builder(this, r, dry);
    for (const f of [r.def.build, ...r.more, ...((this.roomLater && this.roomLater[r.id]) || [])])
      try {
        f && f.call(r.def, b, this);
      } catch (e) {
        console.error('room ' + r.id, e);
      }
    return b;
  },
  // walls to bump into, places, loose things. On every phone, for every room of the island.
  roomDry(r) {
    this.roomDrop(r);
    this.roomBuild(r, true);
    const N = this.W.nodes,
      n0 = N.length,
      pts = [...r.exits().map(q => [q.inside.x + Math.sin(q.inside.yaw), q.inside.z + Math.cos(q.inside.yaw)]), ...r.nodes];
    for (const p of pts) N.push({ x: p[0] + r.ox, z: p[1] + r.oz, e: [], room: r.id });
    // two points are joined when nothing stands between them
    for (let i = n0; i < N.length; i++)
      for (let j = i + 1; j < N.length; j++) {
        const a = N[i],
          c = N[j],
          d = hyp(a.x - c.x, a.z - c.z),
          p = { x: 0, z: 0 };
        let ok = true;
        for (let q = 0.25; q < d && ok; q += 0.25) {
          p.x = a.x + ((c.x - a.x) * q) / d;
          p.z = a.z + ((c.z - a.z) * q) / d;
          const x = p.x,
            z = p.z;
          this.W.collide(p, 0.25);
          ok = hyp(p.x - x, p.z - z) < 0.05;
        }
        if (ok || j === i + 1) this.W.link(i, j);
      }
    this.thingsMake(r);
    r.dry = true;
  },
  roomDrop(r) {
    for (const c of r.cols) this.W.dropCollider(c);
    if (r.root) {
      r.root.removeFromParent();
      r.root.traverse(m => m.geometry && m.geometry.dispose());
      r.signs.forEach(s => s.drop && s.drop());
    }
    this.thingsDrop(r);
    r.reset();
    r.dry = false;
  },
  // the picture
  roomShow(r) {
    if (r.root) return;
    const b = this.roomBuild(r, false),
      root = (r.root = new T.Group()),
      G = (r.grp = {});
    shell(b, r);
    for (const q of r.exits()) {
      const i = q.inside,
        [w, d] = r.size,
        k = Math.abs(i.z + d / 2) < 0.4 ? 'n' : Math.abs(i.z - d / 2) < 0.4 ? 's' : Math.abs(i.x + w / 2) < 0.4 ? 'w' : Math.abs(i.x - w / 2) < 0.4 ? 'e' : 'q';
      const s = Math.sin(i.yaw) * 0.06,
        c = Math.cos(i.yaw) * 0.06;
      if (q.frame !== 0) doorway(b[k], i.x + s, i.z + c, i.yaw + Math.PI, { hole: q.to ? 0x2a1c12 : 0xe8f2ff, glow: q.to ? 0 : 0.25 });
    }
    root.position.set(r.ox, 0, r.oz);
    for (const k in b.G) {
      const m = new T.Mesh(b.G[k].build(), M());
      if (k === 'q') m.layers.enable(2);
      (G[k] = new T.Group()).add(m);
      root.add(G[k]);
    }
    glassM ||= flatMat({ ns: '3.' });
    for (const k in b.panes) G[k].add(new T.Mesh(b.panes[k].build(), glassM));
    for (const [o, k] of b.free) (G[k] || G.q).add(o);
    this.scene.add(root);
    this.thingsShow(r);
  },
  // ---------- questions ----------
  roomBy(x, z) {
    if (!(x > IN)) return null;
    for (const k in this.rooms_) {
      const r = this.rooms_[k];
      if (r.dry && r.has(x, z)) return r;
    }
    return null;
  },
  roomOf(o) {
    const p = o && (o.pos || o);
    return p ? this.roomBy(p.x, p.z) : null;
  },
  at(id, a, z) {
    const r = this.rooms_ && this.rooms_[id];
    if (!r) return null;
    if (typeof a === 'string') {
      const s = r.spots[a];
      return s ? { x: s.x + r.ox, z: s.z + r.oz, yaw: s.yaw } : null;
    }
    return { x: a + r.ox, z: z + r.oz, yaw: 0 };
  },
  apart(t = this.team0) {
    const a = t.owner.pos,
      b = t.dog.pos;
    if (!(a.x > IN) && !(b.x > IN)) return false;
    return this.roomBy(a.x, a.z) !== this.roomBy(b.x, b.z);
  },
  // ---------- through the door ----------
  enter(id, o = {}) {
    const r = this.rooms_ && this.rooms_[id];
    if (!r || !r.dry) return false;
    this.passDoor(o.e || this.me, r, r.exit(o.door || 'main'), 1, o);
    return true;
  },
  leave(o = {}) {
    const e = o.e || this.me,
      r = this.roomOf(e);
    if (!r) return false;
    const q = r.exits().find(d => d.door && (!o.door || d.key === o.door)) || null;
    this.passDoor(e, r, q, 0, o);
    return true;
  },
  // e goes through door q of room r; whoever hangs on the leash goes too
  passDoor(e, r, q, inn, o = {}) {
    const t = e.team,
      w = e.kind === 'owner' ? t.dog : t.owner,
      sp = hyp(e.vx, e.vz),
      both = this.role === 'both' || (t.on && !o.alone);
    this.moveIn(e, r, q, inn, 0, sp);
    if (!both) return;
    if (w.mine) this.moveIn(w, r, q, inn, 1, sp);
    else this.send({ k: 'svet:dvere', id: t.id, w: w.kind, r: r.id, q: q ? q.key : '', i: inn, s: +sp.toFixed(1) });
  },
  moveIn(e, r, q, inn, second, sp) {
    const W = this.W;
    let x, z, yaw;
    if (inn) {
      const i = q.inside;
      x = i.x + r.ox;
      z = i.z + r.oz;
      yaw = i.yaw;
    } else if (q && q.door) ((x = q.door.x), (z = q.door.z), (yaw = q.door.yaw + Math.PI));
    else {
      const p = W.poi('start');
      ((x = p.x), (z = p.z), (yaw = 0));
    }
    const f = second ? 0.55 : 1.15,
      side = second ? 0.45 : -0.1;
    e.pos.x = x + Math.sin(yaw) * f + Math.cos(yaw) * side;
    e.pos.z = z + Math.cos(yaw) * f - Math.sin(yaw) * side;
    W.collide(e.pos, e.sizeR);
    e.pos.y = W.height(e.pos.x, e.pos.z);
    const v = second ? sp * 0.5 : Math.min(sp, 5);
    e.vx = Math.sin(yaw) * v;
    e.vz = Math.cos(yaw) * v;
    e.v = v;
    e.yaw = yaw;
    e.a.lastYaw = yaw;
    e.air = 0;
    e.vy = 0;
    e.thr = null;
    e.doorT = this.time + 0.5;
    e.team.sp = null;
    e.team.leash.init = false;
    // at a run the one behind meets the door frame
    if (second && sp > 5.2 && e.down <= 0) {
      this.fall(e, 1.3, Math.sin(yaw) * 2.5, Math.cos(yaw) * 2.5);
      fx('bum', { x: e.pos.x, z: e.pos.z });
      this.parts.burst({ x: x, y: e.pos.y + 1.3, z: z }, 8, [0.45, 0.28, 0.16], { v: 1.6, up: 1.2, s: 0.03 });
    } else fx('klik', { x: e.pos.x, z: e.pos.z, vol: 0.5 });
    if (e === this.me) {
      this.cam.yaw = inn ? yaw : yaw + 1.8; // outside the camera must not end up in the wall
      this.cam.pitch = 0.2;
      this.cam.free = inn ? 0 : 0.8;
      this.snap = 1;
      this.fxv.fade = 0;
    }
    const d = r.def;
    if (e.team === this.team0) {
      const h = inn ? d.enter : d.leave;
      h && h.call(d, this, e);
    }
    this.emit('dvere', { e, id: r.id, in: inn ? 1 : 0 });
  },
  // walking against a doorway is enough, no button
  doorsStep() {
    const t = this.team0;
    if (this.mode || this.ride) return;
    for (const e of [t.owner, t.dog]) {
      if (e.ctl !== 'me' || e.down > 0 || t.sp || (e.doorT || 0) > this.time) continue;
      const r = this.roomOf(e);
      if (r) {
        for (const q of r.exits()) if (this.goesInto(e, q.inside.x + r.ox, q.inside.z + r.oz, q.inside.yaw + Math.PI)) return this.useDoor(e, r, q, 0);
      } else
        for (const k in this.rooms_) {
          const R = this.rooms_[k];
          if (R.dry) for (const q of R.exits()) if (q.door && this.goesInto(e, q.door.x, q.door.z, q.door.yaw)) return this.useDoor(e, R, q, 1);
        }
    }
  },
  // a robot left behind a door finishes what he was doing and comes after me
  doorsBot(dt) {
    const t = this.team0,
      b = t.owner.ctl === 'bot' ? t.owner : t.dog.ctl === 'bot' ? t.dog : null;
    if (!b || this.ride || !this.apart(t)) return void (this.apartT = 0);
    if ((this.apartT = (this.apartT || 0) + dt) < 7 || b.down > 0) return;
    this.apartT = 0;
    const o = b === t.owner ? t.dog : t.owner,
      r = this.roomOf(b),
      R = this.roomOf(o);
    if (r && !R) this.passDoor(b, r, r.exits().find(q => q.door), 0, { alone: 1 });
    else if (R) this.passDoor(b, R, R.exit('main'), 1, { alone: 1 });
  },
  goesInto(e, x, z, yaw) {
    const dx = e.pos.x - x,
      dz = e.pos.z - z;
    if (dx * dx + dz * dz > 2) return false;
    const s = Math.sin(yaw),
      c = Math.cos(yaw),
      a = dx * s + dz * c;
    if (a < -0.62 || a > 0.7 || Math.abs(dx * c - dz * s) > 0.62) return false;
    return e.in.m > 0.15 ? e.in.x * s + e.in.z * c > 0.35 : (e.thr || e.sp > 3) && e.vx * s + e.vz * c > 1.5;
  },
  useDoor(e, r, q, inn) {
    const t = e.team,
      d = r.def;
    e.doorT = this.time + 0.4;
    const no = t.cart || (inn && d.open && d.open.call(d, this, e) === false) || this.thingHeld(e);
    if (no) {
      // too wide for the door, or not welcome
      const yaw = (inn ? q.door.yaw : q.inside.yaw + Math.PI) + Math.PI;
      this.thingHeld(e) && this.thingPut(e);
      e.vx = Math.sin(yaw) * 2.5;
      e.vz = Math.cos(yaw) * 2.5;
      e.v = 0;
      e.doorT = this.time + 0.8;
      fx('bum', { x: e.pos.x, z: e.pos.z });
      this.shake(0.15, e);
      return;
    }
    if (!inn && q.to) {
      const to = this.rooms_[q.to];
      if (to && to.dry) this.passDoor(e, to, to.exit(q.at || 'main'), 1);
      return;
    }
    if (!inn && !q.door) return;
    this.passDoor(e, r, q, inn);
  },
  // ---------- every frame ----------
  roomStep(dt) {
    const m = this.me,
      r = m ? this.roomOf(m) : null;
    if (r !== this.room) {
      this.room = r;
      this.roomSwitch(r);
    }
    this.doorsStep();
    this.doorsBot(dt);
    this.thingsStep(dt);
    if (!r) return;
    const W = this.W,
      c = this.gfx.cam.position,
      [w, d, h] = r.size,
      G = r.grp;
    // a wall between the camera and the room is not drawn
    G.n.visible = c.z > r.oz - d / 2 + 0.12;
    G.s.visible = c.z < r.oz + d / 2 - 0.12;
    G.w.visible = c.x > r.ox - w / 2 + 0.12;
    G.e.visible = c.x < r.ox + w / 2 - 0.12;
    G.ceil.visible = c.y < h - 0.05;
    // six nearest lamps
    const L = r.lamps,
      A = U.uLamp.value;
    if (L.length > 6) L.sort((a, b) => hyp(a.x - m.pos.x, a.z - m.pos.z) - hyp(b.x - m.pos.x, b.z - m.pos.z));
    for (let i = 0; i < 6; i++) L[i] ? A[i].set(L[i].x, L[i].y, L[i].z, L[i].p) : A[i].set(0, -999, 0, 0);
    // nobody flies through the ceiling
    for (const e of this.ents)
      if (e.mine && e.air > h - 1 && this.roomOf(e) === r) {
        e.air = h - 1;
        if (e.vy > 1) {
          fx('bum', { x: e.pos.x, z: e.pos.z });
          this.shake(0.3, e);
          this.parts.burst({ x: e.pos.x, y: h - 0.1, z: e.pos.z }, 10, [0.8, 0.75, 0.65], { v: 1.4, up: 0.1, s: 0.04 });
        }
        e.vy = Math.min(0, e.vy);
      }
    W.away.r = r;
    r.def.step && r.def.step(this, dt);
  },
  roomSwitch(r) {
    const W = this.W,
      cam = this.gfx.cam;
    document.documentElement.classList.toggle('uvnitr', !!r);
    if (r) this.roomShow(r);
    for (const k in this.rooms_) {
      const q = this.rooms_[k];
      if (q.root) q.root.visible = q === r;
    }
    W.land.visible = W.sky.visible = !r;
    cam.far = r ? 90 : 4000;
    cam.near = r ? 0.06 : 0.1;
    cam.updateProjectionMatrix();
    if (r) {
      layer('ptaci', 0);
      layer('cvrcci', 0);
      layer('vitr', 0.03);
    } else ambience();
    this.lightNow && this.lightNow();
  },
  // the light of a room in the same shape as TIMES in gfx.js
  roomLight(r, day) {
    const L = { ...LIGHT, ...(r.def.light || {}) },
      n = L.win * 0.35 * (1 - (day.night || 0)),
      mix = (a, b) => a.map((v, i) => v + b[i] * n);
    if (glassM) glassM.uniforms.uFlash.value.set(...day.fa.map((v, i) => v * 0.55 + day.fb[i] * 0.45), 1);
    return { az: L.az, el: L.el, sun: L.sun, sky: mix(L.sky, day.sky), gnd: mix(L.gnd, day.gnd), fa: [0.02, 0.016, 0.012], fb: [0.02, 0.016, 0.012], zen: [0, 0, 0], fog: 0, night: L.night, ex: L.ex };
  },
  // where W asks about places far to the east
  roomWorld() {
    const g = this,
      a = {
        r: null,
        find(x, z) {
          return this.r && this.r.has(x, z) ? this.r : (this.r = g.roomBy(x, z) || this.r);
        },
        height: () => 0,
        dist(x, z) {
          const r = this.find(x, z);
          return r ? Math.min(r.size[0] / 2 - Math.abs(x - r.ox), r.size[1] / 2 - Math.abs(z - r.oz)) : 9;
        },
        surface(x, z) {
          const r = this.find(x, z);
          return (r && r.def.floor) || 'asfalt';
        },
      };
    this.W.away = a;
  },
};
Object.assign(rooms, things);

