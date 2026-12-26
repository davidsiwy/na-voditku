// TEMPORARY stand-in for the rooms of module `svet`, written to the format on the BOARD. It only wakes up when g.defRoom does not exist.
// Delete this file (and its import in mod/vista.js) once svet is merged.
import * as T from 'three';
import { U, flatMat } from '../gfx.js';
import { Geo, lin, rng } from '../lp.js';
const hyp = Math.hypot,
  cl = (v, a, b) => Math.max(a, Math.min(b, v));
export function devRooms(g) {
  if (g.defRoom) return;
  const W = g.W,
    R = {};
  let N = 0;
  const inR = (x, z) => {
    if (x < 3000) return null;
    for (const k in R) if (Math.abs(x - R[k].ox) < 50 && Math.abs(z - R[k].oz) < 50) return R[k];
    return null;
  };
  const h0 = W.height.bind(W),
    d0 = W.dist.bind(W),
    s0 = W.surface.bind(W),
    l0 = W.litter.bind(W);
  W.height = (x, z) => (x > 3000 ? 0 : h0(x, z));
  W.litter = (x, z) => (x > 3000 ? 0 : l0(x, z));
  W.dist = (x, z) => {
    const r = inR(x, z);
    return r ? Math.min(r.size[0] / 2 - Math.abs(x - r.ox), r.size[1] / 2 - Math.abs(z - r.oz)) : d0(x, z);
  };
  W.surface = (x, z) => {
    const r = inR(x, z);
    return r ? r.floor || 'asfalt' : s0(x, z);
  };
  const mat = flatMat({ ns: '9.' });
  g.defRoom = r => {
    r.ox = 3100 + 100 * N++;
    r.oz = 0;
    r.spots = {};
    r.lamps = [];
    r.things = [];
    R[r.id] = r;
    build(r, 1);
  };
  g.roomAdd = () => {};
  const build = (r, dry) => {
    const [w, d, h] = r.size,
      G = {},
      col = { floor: 0x9c9a96, ceil: 0xefebe3, n: 0xd9d5cd, e: 0xd9d5cd, s: 0xd9d5cd, w: 0xd9d5cd },
      rn = rng(r.id.length * 7 + 3);
    for (const k of ['q', 'n', 'e', 's', 'w']) G[k] = new Geo(5, 0.05);
    const wx = x => x + r.ox,
      wz = z => z + r.oz,
      circ = (x, z, q, hh = 9) => dry && W.addCircle(wx(x), wz(z), q, hh),
      seg = (ax, az, bx, bz, hh = 9) => dry && W.addSeg(wx(ax), wz(az), wx(bx), wz(bz), hh);
    const b = {
      ...G,
      rnd: rn,
      dry,
      col: (k, c) => (col[k] = c),
      solid: circ,
      fence: seg,
      node() {},
      spot: (k, x, z, yaw = 0) => (r.spots[k] = { x, z, yaw }),
      lamp: (x, y, z, o = {}) => !dry && r.lamps.push({ x: wx(x), y, z: wz(z), p: o.power ?? 1 }),
      win() {},
      box(x, z, w2, d2, h2, c, o = {}) {
        const s = Math.sin(o.yaw || 0),
          k = Math.cos(o.yaw || 0);
        G.q.box([x, (o.y || 0) + h2 / 2, z], [w2, h2, d2], lin(c), [[0, 1]], { x: [k, 0, -s], z: [s, 0, k] });
        if (o.solid !== 0) {
          const P = (i, j) => [x + (k * i * w2) / 2 + (s * j * d2) / 2, z - (s * i * w2) / 2 + (k * j * d2) / 2],
            c4 = [P(-1, -1), P(1, -1), P(1, 1), P(-1, 1)];
          c4.forEach((p, i) => seg(...p, ...c4[(i + 1) % 4], h2));
        }
      },
      round(x, z, q, h2, c, o = {}) {
        const y = o.y || 0;
        G.q.loft([{ p: [x, y, z], r: [q, q] }, { p: [x, y + h2, z], r: [q, q] }], { n: 12, col: lin(c), cap1: true, wob: 0 });
        if (o.solid !== 0) circ(x, z, q, h2);
      },
      wall(ax, az, bx, bz, o = {}) {
        const l = hyp(bx - ax, bz - az),
          hh = o.h || h;
        G.q.box([(ax + bx) / 2, hh / 2, (az + bz) / 2], [l, hh, o.thick || 0.12], lin(o.col || 0xd9d5cd), [[0, 1]], { x: [(bx - ax) / l, 0, (bz - az) / l] });
        seg(ax, az, bx, bz, hh);
      },
      add(o, k) {
        if (dry) return;
        r.grp[k || 'q'].add(o);
      },
      thing(o) {
        if (dry) return;
        const q = new Geo(3, 0.05);
        o.make(q);
        const m = new T.Mesh(q.build(), mat);
        m.position.set(o.x, 0, o.z);
        m.rotation.y = o.yaw || 0;
        m.layers.enable(2);
        r.grp.q.add(m);
      },
    };
    if (!dry) {
      r.root = new T.Group();
      r.root.position.set(r.ox, 0, r.oz);
      r.grp = {};
      for (const k in G) r.root.add((r.grp[k] = new T.Group()));
      g.scene.add(r.root);
    }
    r.build(b, g);
    const seat = [r.inside, ...Object.values(r.doors || {}).map(q => q.inside)];
    r.inn = seat;
    if (dry) return;
    const X = w / 2,
      Z = d / 2,
      qd = (q, a, b2, c2, d2, c) => q.quad(a, b2, c2, d2, lin(c));
    qd(G.q, [-X, 0, -Z], [X, 0, -Z], [X, 0, Z], [-X, 0, Z], col.floor);
    const ce = new Geo(5, 0.02);
    qd(ce, [-X, h, -Z], [X, h, -Z], [X, h, Z], [-X, h, Z], col.ceil);
    qd(G.n, [-X, 0, -Z], [X, 0, -Z], [X, h, -Z], [-X, h, -Z], col.n);
    qd(G.s, [-X, 0, Z], [X, 0, Z], [X, h, Z], [-X, h, Z], col.s);
    qd(G.w, [-X, 0, -Z], [-X, 0, Z], [-X, h, Z], [-X, h, -Z], col.w);
    qd(G.e, [X, 0, -Z], [X, 0, Z], [X, h, Z], [X, h, -Z], col.e);
    for (const k in G) {
      const m = new T.Mesh(G[k].build(), mat);
      if (k === 'q') m.layers.enable(2);
      r.grp[k].add(m);
      r.tris = (r.tris || 0) + G[k].tris;
    }
    r.ceil = new T.Mesh(ce.build(), mat);
    r.root.add(r.ceil);
  };
  // for a moment one of the pair is inside and the other one still outside: a leash 2700 m long would tear them apart
  const oddeleni = t => t.owner.pos.x > 3000 !== t.dog.pos.x > 3000;
  const ls0 = g.leashStep,
    d0_ = g.drawLeash;
  g.leashStep = function (t, dt) {
    if (!oddeleni(t)) return ls0.call(this, t, dt);
    t.tens = 0;
    t.leash.init = false;
    t.leash.wraps.length = 0;
  };
  g.drawLeash = function (t, dt) {
    if (!oddeleni(t)) return d0_.call(this, t, dt);
    const on = t.on;
    t.on = false;
    d0_.call(this, t, dt);
    t.on = on;
  };
  let sv = null,
    skryte = [];
  const light = r => {
    const L = r.light || {};
    U.uSunC.value.setRGB(...(L.sun || [1.5, 1.25, 0.9]));
    U.uSky.value.setRGB(...(L.sky || [0.62, 0.58, 0.52]));
    U.uGnd.value.setRGB(...(L.gnd || [0.36, 0.3, 0.22]));
    U.uNight.value = 0.55;
    U.uFogD.value = 0;
    const a = ((L.az ?? 200) * Math.PI) / 180,
      e = ((L.el ?? 62) * Math.PI) / 180;
    U.uSun.value.set(Math.sin(a) * Math.cos(e), Math.sin(e), -Math.cos(a) * Math.cos(e));
    g.gfx.mFinal.uniforms.ex.value = L.ex ?? 1;
  };
  g.at = (id, a, z) => {
    const r = R[id],
      s = typeof a === 'string' ? r.spots[a] : { x: a, z, yaw: 0 };
    return s && { x: s.x + r.ox, z: s.z + r.oz, yaw: s.yaw };
  };
  g.roomOf = o => (o && o.pos ? (inR(o.pos.x, o.pos.z) || {}).id || null : null);
  g.things = id => R[id].things;
  g.apart = t => g.roomOf(t.owner) !== g.roomOf(t.dog);
  g.enter = (id, o = {}) => {
    const r = R[id];
    if (!r.root) build(r, 0);
    const p = (r.doors && r.doors[o.door] && r.doors[o.door].inside) || r.inside,
      t = g.team0;
    for (const e of o.e ? [o.e] : [t.owner, t.dog]) {
      if (e.ctl === 'net') continue; // the phone of my friend moves him
      const s = e === t.dog ? 0.5 : -0.5;
      if (e.pos.x < 3000) e.out_ = [e.pos.x, e.pos.z];
      e.pos.set(r.ox + p.x + Math.sin(p.yaw) * 1.1 + Math.cos(p.yaw) * s, 0, r.oz + p.z + Math.cos(p.yaw) * 1.1 - Math.sin(p.yaw) * s);
      e.yaw = p.yaw;
      e.a.lastYaw = e.yaw;
      e.v = e.vx = e.vz = 0;
    }
    t.leash.init = false;
    g.cam.yaw = p.yaw;
    g.snap = 1;
    r.enter && r.enter(g, t.owner);
  };
  g.leave = () => {
    const t = g.team0;
    for (const e of [t.owner, t.dog]) if (e.pos.x > 3000 && e.ctl !== 'net') e.pos.set(...(e.out_ ? [e.out_[0], 0, e.out_[1]] : [431, 0, -83]));
    t.leash.init = false;
    g.snap = 1;
  };
  g.devRoomStep = dt => {
    const r = g.me && inR(g.me.pos.x, g.me.pos.z);
    g.room = r;
    if (!!r !== !!sv) {
      sv = r;
      // the park itself (ground, grass, trees) must not grow through the carpet
      if (r) skryte = g.scene.children.filter(c => c.visible && (c.geometry?.isInstancedBufferGeometry || c === g.W.tmesh || c === g.W.skyM));
      else for (const c of skryte) c.visible = true;
      if (!r) g.gfx.time(g.gfx.tod);
    }
    for (const k in R) if (R[k].root) R[k].root.visible = R[k] === r;
    if (!r) return;
    light(r);
    const c = g.cam.p,
      p = g.me.pos,
      L = r.lamps.slice().sort((a, q) => hyp(a.x - p.x, a.z - p.z) - hyp(q.x - p.x, q.z - p.z));
    for (let i = 0; i < 6; i++) L[i] ? U.uLamp.value[i].set(L[i].x, L[i].y, L[i].z, L[i].p) : U.uLamp.value[i].set(0, -999, 0, 0);
    r.grp.n.visible = c.z > r.oz - r.size[1] / 2 + 0.1;
    r.grp.s.visible = c.z < r.oz + r.size[1] / 2 - 0.1;
    r.grp.w.visible = c.x > r.ox - r.size[0] / 2 + 0.1;
    r.grp.e.visible = c.x < r.ox + r.size[0] / 2 - 0.1;
    r.ceil.visible = c.y < r.size[2] - 0.05;
    for (const c of skryte) c.visible = false;
    r.step && r.step(g, dt);
    // walk against the door and you are out
    const m = g.me,
      I = r.inside,
      dx = m.pos.x - r.ox - I.x,
      dz = m.pos.z - r.oz - I.z;
    if (m.mine && hyp(dx, dz) < 1 && m.in.m > 0.3 && m.in.x * Math.sin(I.yaw) + m.in.z * Math.cos(I.yaw) < -0.6) {
      g.leave();
      g.fxv.fade = 0;
      g.emit('dvere', { e: m, id: r.id, in: 0 });
    }
  };
  return 1;
  g.devRoomsAll = R;
}
