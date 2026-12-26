// SURGERY for the bosses of Vista: a body without its head, with a hole through the belly, with open ribs, only a skeleton. It is always one
// mesh with another geometry, made once per body and look, so it costs nothing to draw.
import * as T from 'three';
import { Geo, lin } from '../lp.js';
const MASO = lin(0xa3140f),
  SVAL = lin(0xc93a2c),
  KOST = lin(0xf3ead2),
  STREVO = lin(0xe07f78),
  TMA = lin(0x140607);
const cache = new WeakMap();
// all bones that hang on these
const pod = (rig, jm) => {
  const s = new Set();
  for (let i = 0; i < rig.n; i++) if (jm.includes(i) || s.has(rig.par[i])) s.add(i);
  return s;
};
const hlavni = (si, sw, i) => {
  let b = 0,
    w = -1;
  for (let j = 0; j < 4; j++) if (sw[i * 4 + j] > w) ((w = sw[i * 4 + j]), (b = si[i * 4 + j]));
  return b;
};
// only the triangles for which f(bone, x, y, z) says yes, and what q adds
function slepenec(H, f, add) {
  const A = H.geo.attributes,
    ix = H.geo.index && H.geo.index.array,
    n = ix ? ix.length : A.position.count,
    V = [],
    p = A.position.array;
  for (let t = 0; t < n; t += 3) {
    const v = [0, 1, 2].map(j => (ix ? ix[t + j] : t + j)),
      c = [0, 1, 2].map(k => (p[v[0] * 3 + k] + p[v[1] * 3 + k] + p[v[2] * 3 + k]) / 3);
    if (f(hlavni(A.skinIndex.array, A.skinWeight.array, v[0]), c[0], c[1], c[2])) V.push(...v);
  }
  const g = new Geo(5);
  add && add(g);
  const D = g.build(true),
    o = new T.BufferGeometry();
  for (const k in A) {
    const s = A[k].itemSize,
      a = A[k].array,
      d = D.attributes[k] && D.attributes[k].array,
      r = new a.constructor(V.length * s + (d ? d.length : 0));
    V.forEach((v, i) => {
      for (let j = 0; j < s; j++) r[i * s + j] = a[v * s + j];
    });
    if (d) r.set(d, V.length * s);
    o.setAttribute(k, new T.BufferAttribute(r, s, A[k].normalized));
  }
  o.computeBoundingSphere();
  return o;
}
const B = (rig, i) => rig.bp[i].toArray();
// the raw end of something torn off
const pahyl = (g, c, r, w, d) => {
  g.ico(c, [r, r * 0.8, r], MASO, w, { wob: 0.12, s: 3 });
  g.tube([c, [c[0] + d[0] * r * 1.7, c[1] + d[1] * r * 1.7, c[2] + d[2] * r * 1.7]], r * 0.34, KOST, w, { n: 6, cap1: true });
};
const dir = (rig, i) => {
  const p = rig.par[i],
    a = B(rig, i),
    b = p < 0 ? [0, 0, 0] : B(rig, p),
    v = a.map((x, k) => x - b[k]),
    l = Math.hypot(...v) || 1;
  return v.map(x => x / l);
};
// how thick the body of this one is and where its middle is
const telo = a => {
  const zv = !!a.H.B,
    ix = a.ix;
  if (zv) return { zv, r: a.H.r || 0.2, c: B(a.rig, ix.Root), b: ix.Root, hr: ix.Chest, l: a.H.l || 0.6 };
  return { zv, r: 0.15, c: B(a.rig, ix.Spine1 ?? 2), b: ix.Spine1 ?? 2, hr: ix.Spine2 ?? 3, l: 0.4 };
};
const strevo = (g, c, w, L, r, s) => {
  // a loop of gut hanging out
  g.tube([[c[0], c[1], c[2]], [c[0] + s * r * 2.4, c[1] - L * 0.25, c[2] + r], [c[0] + s * r * 1.6, c[1] - L * 0.7, c[2] - r], [c[0] + s * r * 3.2, c[1] - L, c[2] + r * 1.4]], r, STREVO, w, { n: 6, cap1: true });
  g.tube([[c[0], c[1], c[2] - r * 1.6], [c[0] + s * r * 2.8, c[1] - L * 0.5, c[2] - r * 2.6], [c[0] + s * r, c[1] - L * 0.62, c[2] - r * 0.4]], r * 0.9, SVAL, w, { n: 6 });
};
const zebra = (g, T_, s) => {
  // the side is open: dark inside, ribs over it
  const [x, y, z] = T_.p,
    r = T_.r,
    w = T_.w;
  g.ico([x + s * r * 0.55, y, z], [r * 0.62, r * 0.66, r * 0.85], MASO, w, { wob: 0.08, s: 7 });
  for (let i = -1; i < 3; i++) {
    const zz = z + i * r * 0.36 - r * 0.18;
    g.tube([[x + s * r * 0.62, y + r * 0.85, zz], [x + s * r * 1.22, y + r * 0.35, zz], [x + s * r * 1.2, y - r * 0.25, zz], [x + s * r * 0.8, y - r * 0.62, zz]], r * 0.085, KOST, w, { n: 5 });
  }
};
const TVARY = {
  // the skeleton of whatever has these bones
  kostra(a) {
    const r = a.rig,
      ix = a.ix,
      zv = !!a.H.B,
      hs = a.H.hs || 1,
      T_ = telo(a),
      vyn = [];
    for (const n in ix) if (/^(Eye|Lid|Brow|Jaw|Tongue|Ear)|Nub|Finger|Hair|Pony/.test(n)) vyn.push(ix[n]);
    const ven = new Set(vyn);
    return slepenec(a.H, () => false, g => {
      for (let i = 1; i < r.n; i++) {
        const p = r.par[i];
        if (p < 0 || ven.has(i) || i === ix.Head) continue;
        const x = B(r, i),
          y = B(r, p),
          l = Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]),
          k = Math.max(0.016, Math.min(0.05 * (zv ? hs * 0.7 : 1), l * 0.14));
        if (l < 0.03) continue;
        g.tube([y, x], k, KOST, [[p, 1]], { n: 5 });
        g.ico(x, k * 1.7, KOST, [[p, 1]], { s: i });
      }
      // ribs
      const c = zv ? B(r, ix.Chest) : B(r, ix.Spine2 ?? 3),
        w = [[zv ? ix.Chest : (ix.Spine2 ?? 3), 1]],
        q = zv ? T_.r * 0.85 : 0.15;
      for (let i = 0; i < 5; i++)
        for (const s of [-1, 1]) {
          const o = (i - 2) * q * 0.42,
            P = zv ? [[0, q * 0.7, o], [s * q, q * 0.2, o], [s * q * 0.7, -q * 0.8, o], [0, -q * 0.9, o]] : [[0, o, -q * 0.6], [s * q, o - 0.01, -q * 0.1], [s * q * 0.8, o - 0.03, q * 0.7], [0, o - 0.02, q * 0.8]];
          g.tube(P.map(v => [c[0] + v[0], c[1] + v[1], c[2] + v[2]]), q * 0.1, KOST, w, { n: 5 });
        }
      // the skull
      const h = B(r, ix.Head),
        W = [[ix.Head, 1]],
        m = v => [h[0] + v[0] * hs, h[1] + v[1] * hs, h[2] + v[2] * hs];
      if (zv) {
        const sn = a.H.B.sn || 1;
        g.ico(m([0, 0.04, -0.01]), [0.095 * hs, 0.09 * hs, 0.1 * hs], KOST, W, { d: 1 });
        g.tube([m([0, 0, 0.05]), m([0, -0.02, 0.09 + 0.12 * sn])], [0.055 * hs, 0.032 * hs], KOST, W, { n: 7, cap1: true });
        for (const s of [-1, 1]) g.ico(m([s * 0.045, 0.045, 0.075]), 0.03 * hs, TMA, W);
        g.ico(m([0, -0.01, 0.1 + 0.12 * sn]), 0.018 * hs, TMA, W);
        for (let i = 0; i < 5; i++) for (const s of [-1, 1]) g.box(m([s * 0.032, -0.05, 0.05 + i * 0.022 * sn]), [0.01 * hs, 0.03 * hs, 0.012 * hs], KOST, W);
      } else {
        g.ico(m([0, 0.13, 0.0]), [0.1 * hs, 0.115 * hs, 0.115 * hs], KOST, W, { d: 1 });
        g.box(m([0, 0.03, 0.055]), [0.095 * hs, 0.06 * hs, 0.09 * hs], KOST, W);
        for (const s of [-1, 1]) g.ico(m([s * 0.042, 0.125, 0.1]), 0.03 * hs, TMA, W);
        g.ico(m([0, 0.08, 0.112]), 0.014 * hs, TMA, W);
        for (let i = -2; i < 3; i++) g.box(m([i * 0.017, 0.035, 0.103]), [0.012 * hs, 0.026 * hs, 0.01 * hs], TMA, W);
      }
    });
  },
  bezhlavy(a) {
    const s = pod(a.rig, [a.ix.Head]),
      c = B(a.rig, a.ix.Head),
      k = a.H.B ? (a.H.r || 0.2) * 0.5 : 0.062;
    return slepenec(a.H, b => !s.has(b), g => pahyl(g, c, k, [[a.ix.Neck, 1]], [0, 1, 0]));
  },
  hlava(a) {
    const s = pod(a.rig, [a.ix.Head]),
      c = B(a.rig, a.ix.Head),
      k = a.H.B ? (a.H.r || 0.2) * 0.5 : 0.06;
    return slepenec(a.H, b => s.has(b), g => pahyl(g, c, k, [[a.ix.Head, 1]], [0, -1, 0]));
  },
  // right through him
  dira(a) {
    const t = telo(a),
      R = t.zv ? t.r * 0.55 : 0.085,
      [x0, y0, z0] = t.c,
      y1 = t.zv ? y0 : y0 - 0.06,
      w = [[t.b, 1]],
      P = (u, k) => (t.zv ? [k, y1 + Math.sin(u) * R * 1.12, z0 + Math.cos(u) * R * 1.12] : [x0 + Math.cos(u) * R * 1.12, y1 + Math.sin(u) * R * 1.12, z0 + k]),
      ruce = new Set(t.zv ? [] : pod(a.rig, [a.ix.LUpperArm, a.ix.RUpperArm].filter(i => i !== undefined)));
    return slepenec(
      a.H,
      (b, x, y, z) => ruce.has(b) || Math.hypot(t.zv ? z - z0 : x - x0, y - y1) > R,
      g => {
        const T1 = t.zv ? t.r * 1.02 : 0.125;
        for (const s of [-1, 1]) {
          const l = [];
          for (let i = 0; i <= 9; i++) l.push(P(i * 0.698, s * T1));
          g.tube(l, R * 0.3, i => (i % 2 ? MASO : SVAL), w, { n: 5 });
        }
        for (let i = 0; i < 9; i++) g.quad(P(i * 0.698, -T1), P((i + 1) * 0.698, -T1), P((i + 1) * 0.698, T1), P(i * 0.698, T1), MASO, w);
        for (let i = 0; i < 9; i++) g.quad(P(i * 0.698, T1), P((i + 1) * 0.698, T1), P((i + 1) * 0.698, -T1), P(i * 0.698, -T1), MASO, w);
        strevo(g, P(4.7, T1), w, t.zv ? t.r : 0.34, t.zv ? t.r * 0.12 : 0.028, 1);
      },
    );
  },
  // boiled: covered with blisters
  puchyre(a) {
    const A = a.H.geo.attributes,
      p = A.position.array,
      n = A.position.count,
      k = Math.max(1, Math.floor(n / 46));
    return slepenec(a.H, () => true, g => {
      for (let i = 0; i < n; i += k) {
        const b = hlavni(A.skinIndex.array, A.skinWeight.array, i);
        g.ico([p[i * 3], p[i * 3 + 1], p[i * 3 + 2]], (a.H.B ? (a.H.r || 0.2) * 0.13 : 0.024) * (0.7 + (i % 7) * 0.12), i % 3 ? lin(0xff9a8a) : lin(0xffe0b0), [[b, 1]], { s: i });
      }
    });
  },
  nic: a => slepenec(a.H, () => false, g => g.tri([0, -9, 0], [0.01, -9, 0], [0, -9, 0.01], TMA)),
  // cut across: what is in front, what is behind, both with a proper cross section
  predek(a) {
    const s = pod(a.rig, [a.ix.Chest]),
      c = B(a.rig, a.ix.Root),
      r = a.H.r || 0.3;
    return slepenec(a.H, (b, x, y, z) => s.has(b) || (b === a.ix.Root && z > c[2]), g => rez(g, c, r, [[a.ix.Chest, 1]], 1));
  },
  zadek(a) {
    const s = pod(a.rig, [a.ix.Hips]),
      c = B(a.rig, a.ix.Root),
      r = a.H.r || 0.3;
    return slepenec(a.H, (b, x, y, z) => s.has(b) || (b === a.ix.Root && z <= c[2]), g => rez(g, c, r, [[a.ix.Hips, 1]], -1));
  },
};
// rings like on a tree, only this one is made of meat
function rez(g, c, r, w, s) {
  g.ico(c, [r * 0.95, r * 0.95, r * 0.1], MASO, w, { d: 1 });
  g.ico([c[0], c[1], c[2] - s * r * 0.07], [r * 0.7, r * 0.7, r * 0.08], STREVO, w, { d: 1 });
  g.ico([c[0], c[1], c[2] - s * r * 0.13], [r * 0.42, r * 0.42, r * 0.07], SVAL, w, { d: 1 });
  g.ico([c[0], c[1] + r * 0.45, c[2] - s * r * 0.14], r * 0.16, KOST, w);
  strevo(g, [c[0], c[1] - r * 0.4, c[2] - s * r * 0.15], w, r * 0.9, r * 0.1, 1);
}
// falling apart: bez = bones torn off, zeb = open ribs on this side (1, -1), str = hanging gut on this side
export const rozpad = (bez, zeb, str) => a => {
  const ix = a.ix,
    jm = bez.map(n => ix[n]).filter(i => i !== undefined),
    s = pod(a.rig, jm),
    t = telo(a);
  return slepenec(a.H, b => !s.has(b), g => {
    for (const i of jm) {
      const l = a.H.B && /^Ear/.test(bez[jm.indexOf(i)]);
      pahyl(g, B(a.rig, i), t.r * (l ? 0.16 : 0.24), [[a.rig.par[i], 1]], dir(a.rig, i));
    }
    if (zeb) {
      const c = B(a.rig, t.hr);
      zebra(g, { p: [c[0], c[1], c[2] - t.l * 0.08], r: t.r, w: [[t.hr, 1]] }, zeb);
    }
    if (str) strevo(g, [t.c[0] + str * t.r * 0.5, t.c[1] - t.r * 0.7, t.c[2] - t.l * 0.12], [[t.b, 1]], t.r * 1.2, t.r * 0.13, str);
  });
};
// dress the body in another geometry; k = name of the look (or null = whole again), f = maker for looks that are not in the list
export function tvar(a, k, f) {
  if (!a || (a.tvK || null) === (k || null)) return;
  if (!a.tvK) a.tvG = a.mesh.geometry;
  a.tvK = k || null;
  if (!k) return void (a.mesh.geometry = a.tvG);
  a.mesh.geometry = geoTvar(a, k, f);
}
export function geoTvar(a, k, f) {
  let m = cache.get(a.H);
  if (!m) cache.set(a.H, (m = {}));
  return (m[k] ||= (f || TVARY[k])(a));
}
// another piece of the same body: moves with the same bones, but can be put anywhere by its matrix
export function dil(g, a, k) {
  const m = new T.SkinnedMesh(geoTvar(a, k), a.mesh.material);
  m.frustumCulled = m.matrixAutoUpdate = false;
  m.bindMode = 'detached';
  m.bind(a.rig.skel, new T.Matrix4());
  m.layers.enable(2);
  g.scene.add(m);
  return m;
}
