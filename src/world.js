// The outdoor world of one island: laser scanned terrain, mapped paths, every detected tree, houses around and the skyline.
// The same object lives for the whole game. unload() throws an island away, build(pack) puts another one in its place (see svet/mapa.js for the pack).
// Interiors are pieces of the same coordinate system far to the east (x > FAR), so people, leashes and particles need no special case there.
import * as T from 'three';
import { U, Q } from './gfx.js';
import { Geo, lin, rng } from './lp.js';
import { fetchMap, pixels } from './svet/mapa.js';
import * as K from './svet/kit.js';
const cl = (v, a, b) => Math.max(a, Math.min(b, v));
export const FAR = 1500; // everything east of this is not the island: the sky for travelling and the rooms
const NOWHERE = { height: () => 0, dist: () => 99, surface: () => 'asfalt' };
const wait0 = async () => {};
const tex = (im, o = {}) => {
  const t = new T.Texture(im);
  t.flipY = false;
  t.generateMipmaps = !!o.mip;
  t.minFilter = o.mip ? T.LinearMipmapLinearFilter : T.LinearFilter;
  t.magFilter = T.LinearFilter;
  t.colorSpace = T.NoColorSpace;
  t.needsUpdate = true;
  return t;
};
const floats = (d, w, h) => {
  const t = new T.DataTexture(d, w, h, T.RedFormat, T.FloatType);
  t.minFilter = t.magFilter = T.NearestFilter;
  t.needsUpdate = true;
  return t;
};

export class World {
  constructor(gfx) {
    this.g = gfx;
    this.scene = gfx.scene;
    this.id = null;
    this.hash = new Map();
    this.circ = [];
    this.segs = [];
    this.nodes = [];
    this.tr = [];
    this.t = 0;
    this.away = NOWHERE; // rooms put themselves here (svet/rooms.js)
    // what is drawn: the land of the island and the sky, both can be switched off
    this.land = new T.Group();
    this.sky = new T.Group();
    this.scene.add(this.land, this.sky);
    this.junk = []; // how to throw the current island away
  }
  // download, unpack and build at once; used at the start of the game
  async load(id = 'park', on = () => {}) {
    const p = await fetchMap(id, on);
    this.unload();
    await this.build(p);
    on(1);
  }
  // things that never change, made once
  kit() {
    if (this.k) return this.k;
    const u = (this.u = K.islandUniforms()),
      t = K.terrainKit(u),
      g = K.grassKit(u);
    this.tiles = t.tiles;
    this.tg = t.geo;
    this.gu = g.un;
    this.skyM = K.skyMesh();
    this.clouds = K.cloudMesh();
    this.land.add(t.mesh, g.grass, g.flowers);
    this.sky.add(this.skyM, this.clouds);
    this.k = { trees: K.treeShapes(), treeM: K.treeMat(), roof: K.roofMat(), wall: K.wallMat(), prop: K.propMat(), pic: K.picMat(), outer: K.outerMat(), skyline: K.skylineMat() };
    return this.k;
  }
  // ---------- one island in, one island out ----------
  // breath() is awaited between the steps, so the picture can move while a new island is being built
  async build(p, breath = wait0) {
    const k = this.kit(),
      m = p.map,
      u = this.u;
    this.id = p.id;
    this.map = m;
    this.info = p.info;
    this.nav = p.nav;
    this.base = p.base;
    this.x0 = m.x0;
    this.x1 = m.x1;
    this.z0 = -m.y1;
    this.z1 = -m.y0;
    this.w = p.w;
    this.d = p.d;
    this.hgt = p.hgt;
    this.sol = p.sol;
    this.ho = p.ho;
    this.onx = p.onx;
    this.ony = p.ony;
    this.pMask = p.pMask;
    this.mw = p.mask.width;
    this.mh = p.mask.height;
    this.pPath = p.pPath;
    this.pw = p.paths.width;
    this.ph = p.paths.height;
    const b = m.play || [m.x0 + 20, m.y0 + 20, m.x1 - 20, m.y1 - 20];
    this.play = { x0: b[0], z0: -b[3], x1: b[2], z1: -b[1] };
    this.buildNav();
    for (const c of p.info.circles) this.addCircle(c[0], -c[1], c[2], c[3], c[4]);
    for (const s of p.info.segs) this.addSeg(s[0], -s[1], s[2], -s[3], s[4], s[5]);
    // textures
    u.uBox.value.set(m.x0, m.y1, p.w, p.d);
    u.uOut.value.set(m.ox0, m.oy1, m.os);
    u.uOutN.value.set(p.onx - 1, p.ony - 1);
    const T_ = { uH: floats(p.hgt, p.w + 1, p.d + 1), uHo: floats(p.ho, p.onx, p.ony), uCol: tex(p.col), uMask: tex(p.mask), uPaths: tex(p.paths, { mip: true }) };
    for (const n in T_) {
      const t = T_[n];
      u[n].value = t;
      this.junk.push(() => {
        const im = t.image;
        t.dispose();
        if (im && im.close) im.close();
      });
    }
    await breath();
    this.outer(p, k);
    await breath();
    this.skyline(p, k);
    await breath();
    this.trees(p.trees, k);
    await breath();
    await this.statics(p, k, breath);
    this.midY = this.middle();
    this.t = 0;
  }
  unload() {
    for (const f of this.junk.splice(0)) f();
    this.hash.clear();
    this.circ.length = this.segs.length = 0;
    this.nodes = [];
    this.tr = [];
    this.TH = this.TL = this.TS = null;
    if (this.tg) this.tg.instanceCount = 0;
    this.id = this.map = this.info = this.nav = this.hgt = this.sol = this.ho = this.pMask = this.pPath = this.base = null;
  }
  // a mesh of this island: goes away with it, the material stays
  put(geo, mat, layers = []) {
    const m = new T.Mesh(geo, mat);
    m.frustumCulled = false;
    for (const l of layers) m.layers.enable(l);
    this.land.add(m);
    this.junk.push(() => {
      m.removeFromParent();
      geo.dispose();
    });
    return m;
  }
  // ---------- questions about a place (world coordinates: x east, z south) ----------
  height(x, z) {
    if (x > FAR) return this.away.height(x, z);
    const W = this.w + 1,
      gx = x - this.x0,
      gy = z - this.z0;
    if (gx < 0 || gy < 0 || gx > W - 1.001 || gy > this.d - 0.001) {
      const m = this.map,
        N = this.onx,
        ox = cl((x - m.ox0) / m.os, 0, N - 1.01),
        oy = cl((z + m.oy1) / m.os, 0, this.ony - 1.01),
        i = ox | 0,
        j = oy | 0,
        u = ox - i,
        v = oy - j,
        A = this.ho;
      return (A[j * N + i] * (1 - u) + A[j * N + i + 1] * u) * (1 - v) + (A[(j + 1) * N + i] * (1 - u) + A[(j + 1) * N + i + 1] * u) * v;
    }
    const i = gx | 0,
      j = gy | 0,
      u = gx - i,
      v = gy - j,
      A = this.hgt;
    return (A[j * W + i] * (1 - u) + A[j * W + i + 1] * u) * (1 - v) + (A[(j + 1) * W + i] * (1 - u) + A[(j + 1) * W + i + 1] * u) * v;
  }
  slope(x, z, yaw) {
    const s = Math.sin(yaw),
      c = Math.cos(yaw);
    return this.height(x + s * 0.5, z + c * 0.5) - this.height(x - s * 0.5, z - c * 0.5);
  }
  // metres to the nearest building or border, negative inside
  dist(x, z) {
    if (x > FAR) return this.away.dist(x, z);
    const W = this.w,
      gx = cl(x - this.x0 - 0.5, 0, W - 1.01),
      gy = cl(z - this.z0 - 0.5, 0, this.d - 1.01),
      i = gx | 0,
      j = gy | 0,
      u = gx - i,
      v = gy - j,
      A = this.sol;
    return (A[j * W + i] * (1 - u) + A[j * W + i + 1] * u) * (1 - v) + (A[(j + 1) * W + i] * (1 - u) + A[(j + 1) * W + i + 1] * u) * v;
  }
  surface(x, z) {
    if (x > FAR) return this.away.surface(x, z);
    const px = cl((((x - this.x0) / this.w) * this.pw) | 0, 0, this.pw - 1),
      py = cl((((z - this.z0) / this.d) * this.ph) | 0, 0, this.ph - 1),
      i = (py * this.pw + px) * 4,
      p = this.pPath;
    return p[i] > 128 ? 'asfalt' : p[i + 1] > 110 ? 'hlina' : p[i + 2] > 120 ? 'listi' : 'trava';
  }
  mask(x, z, c) {
    if (x > FAR) return 0;
    const px = cl((((x - this.x0) / this.w) * this.mw) | 0, 0, this.mw - 1),
      py = cl((((z - this.z0) / this.d) * this.mh) | 0, 0, this.mh - 1);
    return this.pMask[(py * this.mw + px) * 4 + c] / 255;
  }
  lush(x, z) {
    return this.mask(x, z, 1);
  }
  litter(x, z) {
    return this.mask(x, z, 2);
  }
  poi(k) {
    const l = this.info.poi,
      p = l[k] || (k === 'hospoda' ? l.start : null);
    return p ? new T.Vector3(p[0], 0, -p[1]) : null;
  }
  // ---------- obstacles ----------
  key(x, z) {
    return (Math.floor(x / 8) + 500) * 1000 + Math.floor(z / 8) + 500;
  }
  cell(k) {
    return this.hash.get(k) || this.hash.set(k, []).get(k);
  }
  // low = 1: the dog fits through (a hole under a fence, a hedge)
  addCircle(x, z, r, h = 9, low = 0) {
    const c = { x, z, r, h, low };
    this.circ.push(c);
    this.cell(this.key(x, z)).push(c);
    return c;
  }
  addSeg(ax, az, bx, bz, h, low = 0) {
    const s = { ax, az, bx, bz, h, low };
    this.segs.push(s);
    for (let x = Math.floor(Math.min(ax, bx) / 8 - 0.15); x <= Math.floor(Math.max(ax, bx) / 8 + 0.15); x++)
      for (let z = Math.floor(Math.min(az, bz) / 8 - 0.15); z <= Math.floor(Math.max(az, bz) / 8 + 0.15); z++) this.cell((x + 500) * 1000 + z + 500).push(s);
    return s;
  }
  // takes back what addCircle or addSeg returned
  dropCollider(c) {
    const from = l => {
      const i = l.indexOf(c);
      if (i >= 0) l.splice(i, 1);
    };
    if (c.r !== undefined) {
      from(this.circ);
      from(this.cell(this.key(c.x, c.z)));
    } else {
      from(this.segs);
      for (const l of this.hash.values()) from(l);
    }
  }
  near(x, z, R, out = []) {
    out.length = 0;
    for (let i = Math.floor((x - R) / 8); i <= Math.floor((x + R) / 8); i++)
      for (let j = Math.floor((z - R) / 8); j <= Math.floor((z + R) / 8); j++) {
        const l = this.hash.get((i + 500) * 1000 + j + 500);
        if (l)
          for (const c of l)
            if (c.r !== undefined) {
              const dx = c.x - x,
                dz = c.z - z;
              if (dx * dx + dz * dz < (R + c.r) ** 2) out.push(c);
            }
      }
    return out;
  }
  // pushes a body out of trunks, walls and the border; returns the strongest hit
  collide(p, r, hop = 0, low = 0) {
    let hit = 0;
    const kx = Math.floor(p.x / 8),
      kz = Math.floor(p.z / 8);
    for (let i = kx - 1; i <= kx + 1; i++)
      for (let j = kz - 1; j <= kz + 1; j++) {
        const l = this.hash.get((i + 500) * 1000 + j + 500);
        if (l)
          for (const c of l) {
            if (c.h < hop || (low && c.low)) continue;
            let cx, cz, cr;
            if (c.r !== undefined) {
              cx = c.x;
              cz = c.z;
              cr = c.r;
            } else {
              const dx = c.bx - c.ax,
                dz = c.bz - c.az,
                t = cl(((p.x - c.ax) * dx + (p.z - c.az) * dz) / (dx * dx + dz * dz + 1e-6), 0, 1);
              cx = c.ax + dx * t;
              cz = c.az + dz * t;
              cr = 0.1;
            }
            const ex = p.x - cx,
              ez = p.z - cz,
              d = Math.hypot(ex, ez),
              m = cr + r;
            if (d < m && d > 1e-5) {
              p.x = cx + (ex / d) * m;
              p.z = cz + (ez / d) * m;
              hit = Math.max(hit, (m - d) / r);
            }
          }
      }
    for (let k = 0; k < 3; k++) {
      const d = this.dist(p.x, p.z);
      if (d < r) {
        const e = 0.6,
          gx = this.dist(p.x + e, p.z) - this.dist(p.x - e, p.z),
          gz = this.dist(p.x, p.z + e) - this.dist(p.x, p.z - e),
          l = Math.hypot(gx, gz) || 1;
        p.x += (gx / l) * (r - d);
        p.z += (gz / l) * (r - d);
        hit = Math.max(hit, 0.3);
      }
    }
    return hit;
  }
  // ---------- paths ----------
  buildNav() {
    this.nodes = this.nav.n.map(p => ({ x: p[0], z: -p[1], e: [] }));
    for (const [a, b] of this.nav.e) this.link(a, b);
  }
  link(a, b) {
    const n = this.nodes,
      d = Math.hypot(n[a].x - n[b].x, n[a].z - n[b].z);
    n[a].e.push([b, d]);
    n[b].e.push([a, d]);
  }
  nearest(x, z) {
    let b = 0,
      bd = 1e9;
    this.nodes.forEach((n, i) => {
      const d = (n.x - x) ** 2 + (n.z - z) ** 2;
      if (d < bd) {
        bd = d;
        b = i;
      }
    });
    return b;
  }
  route(a, b) {
    const n = this.nodes,
      D = new Float32Array(n.length).fill(1e9),
      P = new Int32Array(n.length).fill(-1),
      done = new Uint8Array(n.length);
    D[a] = 0;
    for (let k = 0; k < n.length; k++) {
      let u = -1,
        m = 1e9;
      for (let i = 0; i < n.length; i++)
        if (!done[i] && D[i] < m) {
          m = D[i];
          u = i;
        }
      if (u < 0 || u === b) break;
      done[u] = 1;
      for (const [v, d] of n[u].e)
        if (D[u] + d < D[v]) {
          D[v] = D[u] + d;
          P[v] = u;
        }
    }
    const r = [];
    for (let c = b; c >= 0; c = P[c]) r.unshift(c);
    return r;
  }
  // ---------- ground ----------
  tilesFor(cam) {
    // quadtree over the core area: 32 m tiles near, 256 m far
    const A = this.tiles.array,
      W = this.w / K.CELL,
      D = this.d / K.CELL,
      cx = (cam.x - this.x0) / K.CELL,
      cy = (this.z1 - cam.z) / K.CELL;
    let n = 0;
    const rec = (x, y, s) => {
      const w = 16 * s;
      if (x >= W || y >= D) return;
      const dx = Math.max(x - cx, 0, cx - x - w),
        dy = Math.max(y - cy, 0, cy - y - w),
        d = Math.hypot(dx, dy) * 2;
      if (s > 1 && d < (s * 30 * Q.lod) / 60) {
        const h = s / 2;
        rec(x, y, h);
        rec(x + 16 * h, y, h);
        rec(x, y + 16 * h, h);
        rec(x + 16 * h, y + 16 * h, h);
      } else if ((n + 1) * 3 <= A.length) {
        A[n * 3] = x;
        A[n * 3 + 1] = y;
        A[n * 3 + 2] = s;
        n++;
      }
    };
    for (let y = 0; y < D; y += 128) for (let x = 0; x < W; x += 128) rec(x, y, 8);
    this.tg.instanceCount = n;
    this.tiles.needsUpdate = true;
  }
  // the land around the core: 20 m cells, coloured by outer.webp when the island has one
  outer(p, k) {
    const g = new Geo(5, 0.14),
      m = p.map,
      S = 20,
      nx = Math.round((m.ox1 - m.ox0) / S),
      ny = Math.round((m.oy1 - m.oy0) / S),
      col = p.pOuter;
    const at = (i, j) => {
      const x = m.ox0 + i * S + Math.sin(i * 12.9 + j * 78.2) * 5,
        y = m.oy1 - j * S + Math.cos(i * 39 + j * 11) * 5,
        ins = x > m.x0 + 14 && x < m.x1 - 14 && y > m.y0 + 14 && y < m.y1 - 14;
      return [x, this.height(x, -y) - (ins ? 9 : 0.25), -y, ins];
    };
    const gr = lin(0x7f9a58),
      ct = lin(0xa39c90);
    const tone = (i, j) => {
      if (col) {
        const q = (cl(Math.floor((j / ny) * col.h), 0, col.h - 1) * col.w + cl(Math.floor((i / nx) * col.w), 0, col.w - 1)) * 4;
        return lin((col.d[q] << 16) | (col.d[q + 1] << 8) | col.d[q + 2]);
      }
      return Math.sin(i * 0.9) * Math.cos(j * 0.7) + Math.sin(i * 0.31 + j * 0.43) > 0.35 ? gr : ct;
    };
    for (let j = 0; j < ny; j++)
      for (let i = 0; i < nx; i++) {
        const a = at(i, j),
          b = at(i + 1, j),
          c = at(i + 1, j + 1),
          d = at(i, j + 1);
        if (a[3] && b[3] && c[3] && d[3]) continue;
        g.quad(a.slice(0, 3), b.slice(0, 3), c.slice(0, 3), d.slice(0, 3), tone(i, j), undefined, undefined, 1, (i + j) & 1);
      }
    this.put(g.build(), k.outer);
  }
  // silhouettes in five distance bands. A step is [azimuth index, elevation, kind]: 0 houses, 1 forest, 2 field, 3 chimney or tower
  skyline(p, k) {
    const g = new Geo(4, 0.1),
      RR = [820, 1300, 1900, 2600, 3300],
      hz = [0.42, 0.6, 0.72, 0.82, 0.9],
      eye = p.map.eye ?? 95.5,
      NA = 1440;
    const wall = [lin(0xd9cbb0), lin(0xcbb9a2), lin(0xb9b2a8), lin(0xe0d6c4), lin(0xc4a78c)],
      roof = [lin(0xb0563a), lin(0x9a4a34), lin(0x77727a), lin(0xbd6a48)],
      wood = [lin(0x4f7a3c), lin(0x44703c), lin(0x5d8743)],
      field = [lin(0xb9b25a), lin(0x93a94e), lin(0xc9b56c), lin(0x7f9f4a)],
      tower = lin(0xb4b6bb);
    const r2 = rng(5),
      DARK = 2; // corner brightness 2 = no lit windows at night, see skylineMat
    p.sky.forEach((b, l) => {
      const r = RR[l],
        S = b.s,
        M = [0, hz[l], 0],
        at = a => [Math.sin(a) * r, -Math.cos(a) * r];
      S.forEach(([i, e, kind = 0], n) => {
        let el = e / 1e4;
        if (p.id === 'park' && l === 0 && el > 0.055) el = 0.012;
        const j = n + 1 < S.length ? S[n + 1][0] : NA,
          a0 = (i / NA) * 6.28319,
          a1 = (j / NA) * 6.28319 + 0.0006,
          y = eye + el * r,
          p0 = at(a0),
          p1 = at(a1),
          rh = (l < 2 ? 0.0035 : 0.002) * r * (0.6 + r2()),
          pick = r2();
        const slab = (y0, y1, c, ao) => g.quad([p0[0], y0, p0[1]], [p1[0], y0, p1[1]], [p1[0], y1, p1[1]], [p0[0], y1, p0[1]], c, undefined, M, ao);
        if (kind === 1) {
          // tree tops: a row of uneven points
          const c = wood[Math.floor(pick * 3)],
            q = Math.max(1, Math.round((j - i) / 5));
          slab(-170, y - rh, c, DARK);
          for (let t = 0; t < q; t++) {
            const u = at(a0 + ((a1 - a0) * t) / q),
              v = at(a0 + ((a1 - a0) * (t + 1)) / q);
            g.tri([u[0], y - rh, u[1]], [v[0], y - rh, v[1]], [(u[0] + v[0]) / 2, y + rh * (0.4 + r2()), (u[1] + v[1]) / 2], c, undefined, M, DARK);
          }
          return;
        }
        if (kind === 2) return void slab(-170, y, field[Math.floor(pick * 4)], DARK);
        if (kind === 3) return void slab(-170, y, tower, DARK);
        const wc = wall[Math.floor(pick * 5)],
          rc = r2() < 0.62 ? roof[Math.floor(r2() * 4)] : wc;
        slab(-170, y - rh, wc);
        if (l < 3 && rc !== wc && j - i < 14) g.tri([p0[0], y - rh, p0[1]], [p1[0], y - rh, p1[1]], [(p0[0] + p1[0]) / 2, y + rh * 1.2, (p0[1] + p1[1]) / 2], rc, undefined, M);
        else slab(y - rh, y, rc);
      });
    });
    this.put(g.build(), k.skyline);
  }
  // ---------- trees ----------
  trees(D, k) {
    const n = D.length / 6,
      R0 = rng(31),
      T_ = (this.tr = []),
      cnt = (this.cnt = new Array(K.KINDS).fill(0));
    const e = new T.Matrix4(),
      q = new T.Quaternion(),
      up = new T.Vector3(0, 1, 0),
      P = new T.Vector3(),
      S = new T.Vector3(),
      tint = new T.Color();
    for (let i = 0; i < n; i++) {
      const x = D[i * 6] / 20,
        y = D[i * 6 + 1] / 20,
        h = D[i * 6 + 2] / 100,
        r = D[i * 6 + 3] / 100,
        kind = D[i * 6 + 4],
        yl = D[i * 6 + 5] / 1000;
      const z = -y,
        gy = this.height(x, z),
        bush = kind === 7,
        rr = bush ? r : Math.min(r, h * 0.62) * 1.06;
      e.compose(P.set(x, gy, z), q.setFromAxisAngle(up, R0() * 6.283), S.set(rr, h, rr));
      const v = R0();
      tint.setRGB(0.86 + v * 0.3 + Math.max(0, yl) * 0.1, 0.9 + R0() * 0.18, 0.8 + R0() * 0.22);
      T_.push({ x, z, y: gy, h, r: rr, k: kind, m: e.toArray(), c: [tint.r, tint.g, tint.b] });
      cnt[kind]++;
      if (this.dist(x, z) > -3) this.addCircle(x, z, bush ? Math.min(0.5, r * 0.4) : cl(h * 0.016 + 0.09, 0.14, 0.42), 9).tree = 1;
    }
    // the shapes are shared, every use has its own list of instances
    const inst = (shape, c, layer) => {
      const N = Math.max(1, c),
        g = new T.BufferGeometry();
      for (const a in shape.attributes) g.setAttribute(a, shape.attributes[a]);
      const t = new T.InstancedBufferAttribute(new Float32Array(N * 3), 3);
      t.setUsage(T.DynamicDrawUsage);
      g.setAttribute('iTint', t);
      const m = new T.InstancedMesh(g, k.treeM, N);
      m.frustumCulled = false;
      m.count = 0;
      m.visible = false;
      m.layers.set(layer);
      m.instanceMatrix.setUsage(T.DynamicDrawUsage);
      m.it = t;
      this.land.add(m);
      this.junk.push(() => {
        m.removeFromParent();
        m.dispose();
        g.dispose();
      });
      return m;
    };
    this.TH = [];
    this.TL = [];
    this.TS = [];
    for (let i = 0; i < K.KINDS; i++) {
      const { hi, lo } = k.trees[i];
      this.TH.push(inst(hi, cnt[i], 0));
      this.TL.push(inst(lo, cnt[i], 0));
      this.TS.push(inst(lo, cnt[i], 2)); // shadows near the player
      const all = inst(lo, cnt[i], 4); // the big shadow map
      let j = 0;
      for (const t of T_) if (t.k === i) all.instanceMatrix.array.set(t.m, j++ * 16);
      all.count = j;
      all.visible = j > 0;
      all.instanceMatrix.needsUpdate = true;
    }
  }
  cullTrees(cam, dir, focus) {
    const n = 8,
      a = new Array(n).fill(0),
      b = new Array(n).fill(0),
      s = new Array(n).fill(0),
      S = U.uSun.value,
      L = Q.lod,
      V2 = Q.view * Q.view;
    const cy = S.y,
      hl = Math.hypot(S.x, S.z) || 1,
      sx = S.x / hl,
      sz = S.z / hl;
    for (const t of this.tr) {
      const dx = t.x - cam.x,
        dz = t.z - cam.z,
        d2 = dx * dx + dz * dz,
        k = t.k;
      if (d2 < V2 && !(d2 > 600 && dx * dir.x + dz * dir.z < -t.r - 6)) {
        const m = d2 < L * L ? this.TH[k] : this.TL[k],
          c = d2 < L * L ? a : b;
        m.instanceMatrix.array.set(t.m, c[k] * 16);
        m.it.array.set(t.c, c[k] * 3);
        c[k]++;
      }
      const fx = t.x - focus.x,
        fz = t.z - focus.z,
        al = fx * sx + fz * sz,
        ac = Math.abs(-fx * sz + fz * sx);
      if (ac < 24 + t.r && al > -26 && al < 30 + (t.h * hl) / Math.max(cy, 0.2)) {
        const m = this.TS[k];
        m.instanceMatrix.array.set(t.m, s[k] * 16);
        s[k]++;
      }
    }
    for (let k = 0; k < n; k++) {
      for (const [m, c] of [
        [this.TH[k], a[k]],
        [this.TL[k], b[k]],
        [this.TS[k], s[k]],
      ]) {
        m.count = c;
        m.visible = c > 0;
        m.instanceMatrix.clearUpdateRanges();
        m.instanceMatrix.addUpdateRange(0, c * 16);
        m.instanceMatrix.needsUpdate = true;
        m.it.clearUpdateRanges();
        m.it.addUpdateRange(0, c * 3);
        m.it.needsUpdate = true;
      }
    }
  }
  // ---------- houses and park furniture ----------
  async statics(p, k, breath) {
    // file: number of corners, centre, scale, positions, colours, picture coordinates, kind of every corner
    const rd = (b, wide) => {
      const dv = new DataView(b),
        n = dv.getUint32(0, true),
        c = [4, 8, 12].map(o => dv.getFloat32(o, true)),
        s = dv.getFloat32(16, true),
        pad = o => (o % 4 ? o + 4 - (o % 4) : o);
      let o = 20;
      const P = wide ? new Int32Array(b, o, n * 3) : new Int16Array(b, o, n * 3);
      o = pad(o + n * 3 * (wide ? 4 : 2));
      const C = new Uint8Array(b, o, n * 3);
      o = pad(o + n * 3);
      const uv = new Int16Array(b, o, n * 2);
      o += n * 4;
      return { n, c, s, P, C, uv, L: new Uint8Array(b, o, n) };
    };
    const geo = (d, want, uv) => {
      let n = 0;
      for (let i = 0; i < d.n; i++) if (want(d.L[i])) n++;
      if (!n) return null;
      const pos = new Float32Array(n * 3),
        c = new Uint8Array(n * 4),
        m = new Uint8Array(n * 4),
        u = uv && new Float32Array(n * 3);
      for (let i = 0, j = 0; i < d.n; i++) {
        const l = d.L[i];
        if (!want(l)) continue;
        for (let a = 0; a < 3; a++) {
          pos[j * 3 + a] = d.P[i * 3 + a] * d.s + d.c[a];
          c[j * 4 + a] = d.C[i * 3 + a];
        }
        c[j * 4 + 3] = 255;
        if (l === 20) m[j * 4 + 1] = 255; // a lamp glows
        if (u) {
          u[j * 3] = d.uv[i * 2] / 256;
          u[j * 3 + 1] = d.uv[i * 2 + 1] / 256;
          u[j * 3 + 2] = l;
        }
        j++;
      }
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.BufferAttribute(pos, 3));
      g.setAttribute('aC', new T.BufferAttribute(c, 4, true));
      g.setAttribute('aM', new T.BufferAttribute(m, 4, true));
      if (u) g.setAttribute('aU', new T.BufferAttribute(u, 3));
      return g;
    };
    const add = (g, m, ...l) => g && this.put(g, m, l),
      city = rd(p.city, false),
      props = rd(p.props, true);
    const roofs = geo(city, l => l >= 200),
      walls = geo(city, l => l < 200, 1);
    add(roofs, k.roof, 4);
    add(walls, k.wall, 4);
    await breath();
    const flat = geo(props, l => l === 0 || l === 20);
    add(flat, k.prop, 2, 4);
    await this.pictures(p, k);
    const pics = geo(props, l => l > 0 && l < 20, 1);
    add(pics, k.pic, 2, 4);
  }
  // posters, graffiti and windows on the furniture: squares under each other in one picture
  async pictures(p, k) {
    const make = im => {
      const s = im.width,
        t = new T.DataArrayTexture(new Uint8Array(pixels(im).buffer), s, s, Math.floor(im.height / s));
      t.format = T.RGBAFormat;
      t.wrapS = t.wrapT = T.RepeatWrapping;
      t.minFilter = T.LinearMipmapLinearFilter;
      t.magFilter = T.LinearFilter;
      t.generateMipmaps = true;
      t.anisotropy = 4;
      t.needsUpdate = true;
      if (im.close) im.close();
      return t;
    };
    if (p.pics) {
      const t = make(p.pics);
      k.pic.uniforms.uPic.value = t;
      this.junk.push(() => t.dispose());
      return;
    }
    this.pics ||= make(await createImageBitmap(await (await fetch('tex/pics.webp')).blob(), { colorSpaceConversion: 'none', premultiplyAlpha: 'none' }));
    k.pic.uniforms.uPic.value = this.pics;
  }
  // ---------- light ----------
  middle() {
    let a = 1e9,
      b = -1e9;
    for (let i = 0; i < this.hgt.length; i += 397) {
      a = Math.min(a, this.hgt[i]);
      b = Math.max(b, this.hgt[i]);
    }
    return (a + b) / 2;
  }
  // the big shadow map over the whole core, drawn again only when the sun has moved
  shadows() {
    if (!this.map) return;
    const s = U.uSun.value,
      hl = Math.hypot(s.x, s.z) || 1,
      ax = Math.abs(s.x) / hl,
      az = Math.abs(s.z) / hl,
      hw = this.w / 2,
      hd = this.d / 2,
      seen = this.land.visible;
    this.land.visible = true;
    this.g.farShadow(new T.Vector3((this.x0 + this.x1) / 2, this.midY, (this.z0 + this.z1) / 2), hw * az + hd * ax + 20, (hw * ax + hd * az) * s.y + 75 * hl + 20);
    this.land.visible = seen;
    this.sunAt = (this.sunAt || new T.Vector3()).copy(s);
  }
  // the six nearest lamps give light
  lamps(focus) {
    const l = this.info.lamps,
      L = U.uLamp.value,
      best = (this.lb ||= []);
    best.length = 0;
    for (let i = 0; i < l.length; i++) {
      const d = (l[i][0] - focus.x) ** 2 + (-l[i][1] - focus.z) ** 2;
      let j = best.length;
      while (j > 0 && best[j - 1][1] > d) j--;
      if (j < 6) {
        best.splice(j, 0, [i, d]);
        if (best.length > 6) best.pop();
      }
    }
    for (let i = 0; i < 6; i++) {
      const q = best[i] && l[best[i][0]];
      if (q) L[i].set(q[0], q[2], -q[1], 1);
      else L[i].set(0, -999, 0, 0);
    }
  }
  update(dt, focus) {
    this.t -= dt;
    const c = this.g.cam,
      p = c.position,
      d = (this.dirv ||= new T.Vector3());
    c.updateMatrixWorld();
    if (this.sky.visible) {
      this.skyM.material.uniforms.uI.value.multiplyMatrices(c.matrixWorld, c.projectionMatrixInverse);
      this.clouds.rotation.y += dt * 0.0009;
    }
    if (!this.land.visible || !this.map) return;
    c.getWorldDirection(d);
    const l = Math.hypot(d.x, d.z) || 1;
    this.gu.uC.value.set(p.x + (d.x / l) * this.gu.uR.value * 0.55, -(p.z + (d.z / l) * this.gu.uR.value * 0.55));
    if (this.t < 0) {
      this.t = 0.12;
      this.tilesFor(p);
      this.cullTrees(p, d.set(d.x / l, 0, d.z / l), focus);
      if (U.uNight.value > 0.01) this.lamps(focus);
    }
  }
}
