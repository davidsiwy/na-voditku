// THE NASTY PART. Beasts come apart where they are hit: a leg off and he limps on, the head off and the body still runs, guts between the
// halves, blood on everybody who stands near and on the glass of the camera. All of it is only a picture, every phone makes its own.
//   g.krev.utrhni(n, 'hlava'|'FL'|'FR'|'BL'|'BR'|'ocas'|'predek'|'zadek', [vx, vy, vz])   tears a piece off a living or dying beast (bosses too)
//   g.krev.roztrhej(n, { id, vx, vy, vz })   the end of him, the way the gun does it.   g.krev.strevo(a, b)  guts from point a to b, or a piece
//   g.krev.zalij(e, 0.3)  blood on a body.   g.krev.sklo(1)  blood on the screen.   g.krev.strik(P, vx, vz, k)  a jet
import * as T from 'three';
import { V3 } from '../actors.js';
import { toGeo, lin } from '../lp.js';
import { flatMat } from '../gfx.js';
import { every } from '../audio.js';
import { HAVET } from './hony.js';
import { bum } from '../hony/zvuk.js';
const hyp = Math.hypot,
  rnd = (a, b) => a + Math.random() * (b - a),
  W1 = [[0, 1]],
  NP = 22,
  NS = 48,
  NL = 6,
  LN = 13;
let S;
const O = new T.Object3D(),
  A = new T.Vector3(),
  B = new T.Vector3(),
  M = new T.Matrix4();

// ---------- a piece of a body, in the shape and pose it has right now ----------
const mnozina = (a, co) => {
  const r = a.rig,
    ix = a.ix,
    koren = { hlava: ['Neck'], ocas: ['Tail'], predek: ['Chest'], zadek: ['Hips'] }[co] || [co],
    s = new Set(koren.map(k => ix[k]).filter(i => i !== undefined));
  if (!s.size) return null;
  for (let i = 0; i < r.n; i++) if (s.has(r.par[i])) s.add(i);
  // the halves are only trunks, what hangs on them flies by itself
  if (co === 'predek') for (const k of ['Neck', 'FL', 'FR']) for (const i of mnozina(a, k === 'Neck' ? 'hlava' : k) || []) s.delete(i);
  if (co === 'zadek') for (const k of ['Tail', 'BL', 'BR']) for (const i of mnozina(a, k === 'Tail' ? 'ocas' : k) || []) s.delete(i);
  return s;
};
function trojuhelniky(geo, key, s) {
  const C = (S.tri.get(geo) || S.tri.set(geo, {}).get(geo)),
    si = geo.attributes.skinIndex,
    sw = geo.attributes.skinWeight;
  if (C[key]) return C[key];
  const I = geo.index,
    n = I ? I.count : geo.attributes.position.count,
    o = [];
  const v = i => {
    let w = 0;
    for (let k = 0; k < 4; k++) if (s.has(si.getComponent(i, k))) w += sw.getComponent(i, k);
    return w > 0.5 ? 1 : 0;
  };
  for (let i = 0; i < n; i += 3) {
    const a = I ? I.getX(i) : i,
      b = I ? I.getX(i + 1) : i + 1,
      c = I ? I.getX(i + 2) : i + 2;
    if (v(a) + v(b) + v(c) >= 2) o.push(a, b, c);
  }
  return (C[key] = o);
}
function odrizni(a, co) {
  const s = mnozina(a, co);
  if (!s || !a.mesh.geometry.attributes.skinIndex) return null;
  const geo = a.mesh.geometry,
    t = trojuhelniky(geo, co, s);
  if (t.length < 9) return null;
  const P = geo.attributes.position,
    si = geo.attributes.skinIndex,
    sw = geo.attributes.skinWeight,
    aC = geo.attributes.aC,
    aM = geo.attributes.aM,
    sk = a.rig.skel,
    mm = (S.mm ||= []),
    pan = S.pan.attributes,
    np = pan.position.count,
    N = t.length + np,
    p = new Float32Array(N * 3),
    c = new Float32Array(N * 4),
    m = new Float32Array(N * 4);
  a.mesh.updateMatrixWorld();
  for (let i = 0; i < sk.bones.length; i++) (mm[i] ||= new T.Matrix4()).multiplyMatrices(sk.bones[i].matrixWorld, sk.boneInverses[i]).premultiply(a.mesh.matrix);
  const C = new T.Vector3();
  for (let i = 0; i < t.length; i++) {
    const v = t[i];
    A.set(0, 0, 0);
    let W = 0;
    for (let k = 0; k < 4; k++) {
      const w = sw.getComponent(v, k);
      if (!w) continue;
      W += w;
      A.addScaledVector(B.fromBufferAttribute(P, v).applyMatrix4(mm[si.getComponent(v, k)]), w);
    }
    A.multiplyScalar(1 / (W || 1));
    p[i * 3] = A.x;
    p[i * 3 + 1] = A.y;
    p[i * 3 + 2] = A.z;
    C.add(A);
    for (let k = 0; k < 4; k++) {
      c[i * 4 + k] = aC.getComponent(v, k);
      m[i * 4 + k] = aM.getComponent(v, k);
    }
  }
  C.multiplyScalar(1 / t.length);
  let R = 0;
  for (let i = 0; i < t.length; i++) {
    p[i * 3] -= C.x;
    p[i * 3 + 1] -= C.y;
    p[i * 3 + 2] -= C.z;
    R = Math.max(R, hyp(p[i * 3], p[i * 3 + 1], p[i * 3 + 2]));
  }
  // the raw end of it: meat with a bone
  const j = Math.min(...s),
    J = a.rig.wp[j].clone().applyMatrix4(a.mesh.matrix),
    r = tloustka(a, co);
  for (let i = 0; i < np; i++) {
    const q = (t.length + i) * 3;
    p[q] = J.x - C.x + pan.position.getX(i) * r;
    p[q + 1] = J.y - C.y + pan.position.getY(i) * r;
    p[q + 2] = J.z - C.z + pan.position.getZ(i) * r;
    for (let k = 0; k < 4; k++) {
      c[(t.length + i) * 4 + k] = pan.aC.getComponent(i, k);
      m[(t.length + i) * 4 + k] = pan.aM.getComponent(i, k);
    }
  }
  const G = new T.BufferGeometry();
  G.setAttribute('position', new T.BufferAttribute(p, 3));
  G.setAttribute('aC', new T.BufferAttribute(c, 4));
  G.setAttribute('aM', new T.BufferAttribute(m, 4));
  return { G, C, J, R, r, j, s };
}
const tloustka = (a, co) => {
  const H = a.H || {},
    k = (a.human ? 1 : a.sc || 1) * (a.big || 1);
  return a.human ? 0.09 : k * (co === 'hlava' ? (H.r || 0.12) * 0.95 : co === 'ocas' ? 0.05 : co.length < 3 ? (H.r || 0.12) * 0.5 : (H.r || 0.12) * 1.15);
};
function kus(g, o, v) {
  let q = S.p[(S.pi = (S.pi + 1) % NP)];
  if (!q) {
    q = S.p[S.pi] = { m: new T.Mesh(o.G, S.mat) };
    q.m.frustumCulled = false;
    q.m.layers.enable(2);
    g.scene.add(q.m);
  } else q.m.geometry.dispose();
  q.m.geometry = o.G;
  q.m.visible = true;
  q.m.position.copy(o.C);
  q.m.rotation.set(0, 0, 0);
  q.m.scale.setScalar(1);
  Object.assign(q, { maso: null, t: 0, on: 1, lezi: 0, R: Math.min(0.5, o.R * 0.45), vx: v[0], vy: v[1], vz: v[2], w: new T.Vector3(rnd(-1, 1), rnd(-1, 1), rnd(-1, 1)).normalize(), ws: rnd(6, 15) });
  return q;
}
// ---------- tearing ----------
function schovej(a, s) {
  for (const i of s) a.rig.s[i].setScalar(0.0001);
}
function utrhni(g, n, co, v, bez) {
  const a = n.a;
  if (!a || !a.rig || !a.ix || (n.ut_ ||= {})[co]) return null;
  const o = odrizni(a, co);
  if (!o) return null;
  n.ut_[co] = 1;
  schovej(a, o.s);
  v ||= [rnd(-3, 3), rnd(4, 7), rnd(-3, 3)];
  const q = kus(g, o, v);
  if (!bez) {
    // a stump that spurts
    S.st.push({ n, a, j: o.j, r: o.r, t: 0, y: Math.random() * 6 });
    if (S.st.length > NS) S.st.shift();
    g.parts.burst(o.J, 16, [0.6, 0.02, 0.02], { v: 3, up: 3.5, s: 0.06 });
    bum('krev', o.J, 0.7);
  }
  return q;
}
// ---------- guts: a rope of meat, either between two points or hanging on a piece ----------
function strevo(g, a, b, q, q2) {
  const L = (S.l[(S.li = (S.li + 1) % NL)] = { t: 0, q, q2, p: [] }),
    A0 = a,
    B0 = b || a;
  for (let i = 0; i < LN; i++) {
    const k = i / (LN - 1),
      x = A0.x + (B0.x - A0.x) * k + rnd(-0.05, 0.05),
      y = A0.y + (B0.y - A0.y) * k,
      z = A0.z + (B0.z - A0.z) * k + rnd(-0.05, 0.05);
    L.p.push({ x, y, z, X: x - rnd(-0.04, 0.04), Y: y - 0.05, Z: z - rnd(-0.04, 0.04) });
  }
  return L;
}
// ---------- the end, a different one for every gun ----------
function roztrhej(g, n, m) {
  const a = n.a;
  if (!a || a.kind !== 'quad' || a.human) return;
  const id = m.id,
    vx = m.vx || 0,
    vz = m.vz || 0,
    l = hyp(vx, vz) || 1,
    ux = vx / l,
    uz = vz / l,
    maly = HAVET[n.o.k].hp < 22 && !HAVET[n.o.k].boss,
    v = (s, up, r) => [ux * s + rnd(-r, r), up + rnd(0, 2), uz * s + rnd(-r, r)],
    P = V3(n.pos.x, n.pos.y + (a.air || 0) + 0.35, n.pos.z),
    d = hyp(g.me.pos.x - P.x, g.me.pos.z - P.z);
  const T_ = (co, w) => utrhni(g, n, co, w, 1);
  if (id === 'golfak') {
    // the head is the ball
    const h = T_('hlava', [ux * 17, 9, uz * 17]);
    if (h) h.ws = 24;
    T_('predek', v(3, 2, 1));
    T_('zadek', v(1, 1.5, 1));
  } else if (id === 'okurkovnice' || id === 'voditkomet' || id === 'zuby' || id === 'chrup') {
    // in two, and what was inside keeps them together
    const p = T_('predek', v(5, 4, 1.2)),
      z = T_('zadek', v(1.5, 3, 1.2)),
      h = T_('hlava', v(6.5, 5, 1.5));
    if (p && z) strevo(g, p.m.position, z.m.position, p, z);
    if (h && !maly) strevo(g, h.m.position, null, h);
    T_('FL', v(4, 5, 2.5));
    T_('BR', v(2, 5, 2.5));
  } else if (id === 'utopenec' || id === 'knedlomet' || id === 'vcelomet' || id === 'prdomet' || m.d > 150) {
    // everything everywhere
    for (const co of maly ? ['hlava', 'predek', 'BL'] : ['hlava', 'predek', 'zadek', 'FL', 'FR', 'BL', 'BR', 'ocas']) {
      const w = Math.random() * 6.28,
        s = rnd(3, 7.5),
        q = T_(co, [Math.sin(w) * s + ux * 2, rnd(6, 11), Math.cos(w) * s + uz * 2]);
      if (q && (co === 'predek' || co === 'hlava')) strevo(g, q.m.position, null, q);
    }
  } else {
    // the plain one: the head goes, the rest falls
    T_('hlava', v(5, 6, 1.5));
    const p = T_('predek', v(3, 3, 0.8)),
      z = T_('zadek', v(2, 2.4, 0.8));
    if (p && z && !maly) strevo(g, p.m.position, z.m.position, p, z);
    if (!maly) T_(Math.random() < 0.5 ? 'FR' : 'BL', v(3, 5, 2.5));
  }
  strik(g, P, vx, vz, maly ? 0.6 : 1.4);
  // whoever stands near has it on him
  for (const e of g.ents) {
    const D = hyp(e.pos.x - P.x, e.pos.z - P.z);
    if (D < 5.5) zalij(e, (maly ? 0.08 : 0.22) * (1 - D / 7));
  }
  if (d < 6) sklo(g, (maly ? 0.5 : 1.2) * (1 - d / 8));
}
function strik(g, P, vx, vz, k) {
  const l = hyp(vx, vz) || 1;
  for (let i = 0; i < 26 * k; i++) {
    const s = rnd(2, 9);
    g.parts.add(P.x, P.y, P.z, (vx / l) * s + rnd(-1.6, 1.6), rnd(1, 5.5), (vz / l) * s + rnd(-1.6, 1.6), { c: [rnd(0.35, 0.62), 0.015, 0.015], s: rnd(0.035, 0.11), d: rnd(0.7, 1.3), g: 11 });
  }
}
// HIS OWN LEG. Whoever is knocked out loses one. It lies there, it is meat like any other and the butcher buys it by weight.
// A new one grows back in a while, nobody asks how.
function noha(g, m) {
  const t = g.teams.find(q => q.id === m.t),
    e = t && (m.d ? t.dog : t.owner),
    a = e && e.a;
  if (!a || !a.rig || e.bezN) return;
  const co = m.s ? 'LThigh' : 'RThigh',
    o = a.ix[co] !== undefined && odrizni(a, co);
  if (!o) return;
  schovej(a, o.s);
  e.bezN = { co, t: g.time + 14, s: o.s, a };
  const id = 'noha_' + t.id + '_' + m.u,
    w = Math.sin(m.u * 7) * 3,
    q = kus(g, o, [w, 6.5, Math.cos(m.u * 7) * 3]);
  q.maso = id;
  q.x = m.x + Math.sin(m.u * 7) * 1.6;
  q.z = m.z + Math.cos(m.u * 7) * 1.6;
  S.st.push({ n: e, a, j: o.j, r: o.r, t: 0, y: m.u });
  g.parts.burst(o.J, 26, [0.6, 0.02, 0.02], { v: 3.5, up: 4.5, s: 0.07 });
  bum('krev', o.J, 1);
  g.maso.loz(g, id, q.x, q.z, m.kc || 90, 0.001);
}
const zalij = (e, k) => (e.krv = Math.min(0.72, (e.krv || 0) + k));
// drops on the glass, they run down and dry
function sklo(g, k) {
  if (!g.ui.game || g.paused) return;
  if (!S.el) {
    S.el = Object.assign(document.createElement('div'), { id: 'sklo' });
    const r = g.ui.root || document.body;
    r.insertBefore(S.el, r.firstChild); // under the buttons
    S.sp = [0, 1, 2, 3, 4].map(splat);
  }
  if (S.el.children.length > 9) return;
  for (let i = 0; i < Math.ceil(k * 2.4); i++) {
    const q = document.createElement('i'),
      s = rnd(70, 190) * (0.7 + k * 0.35),
      u = Math.random() < 0.8; // the middle stays clear
    q.style.cssText = `left:${u ? (Math.random() < 0.5 ? rnd(-9, 16) : rnd(72, 96)) : rnd(15, 75)}%;top:${u ? rnd(-12, 80) : rnd(-16, 4)}%;width:${s}px;height:${s}px;background-image:${S.sp[Math.floor(Math.random() * 5)]};--r:${rnd(-40, 40)}deg;--t:${rnd(10, 60)}px;animation-duration:${rnd(1.6, 3)}s`;
    q.addEventListener('animationend', () => q.remove());
    S.el.appendChild(q);
  }
}
// a splash: ragged middle, thin arms, drops thrown away from it
function splat() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const x = c.getContext('2d');
  x.translate(64, 64);
  x.fillStyle = '#5c0706';
  const n = 26;
  x.beginPath();
  for (let i = 0; i < n; i++) {
    const a = (i / n) * 6.283,
      r = i % 2 ? rnd(11, 17) : Math.random() < 0.35 ? rnd(30, 46) : rnd(18, 24);
    x.quadraticCurveTo(Math.cos(a - 0.12) * 14, Math.sin(a - 0.12) * 14, Math.cos(a) * r, Math.sin(a) * r);
  }
  x.closePath();
  x.fill();
  for (let i = 0; i < 26; i++) {
    const a = Math.random() * 6.283,
      r = rnd(22, 60),
      s = rnd(0.8, 4.6) * (1.2 - r / 80);
    x.beginPath();
    x.ellipse(Math.cos(a) * r, Math.sin(a) * r, s * rnd(1, 2.4), s, a, 0, 7);
    x.fill();
  }
  x.globalCompositeOperation = 'source-atop';
  const g = x.createRadialGradient(-6, -8, 2, 0, 0, 40);
  g.addColorStop(0, '#9a1410');
  g.addColorStop(1, '#4a0504');
  x.fillStyle = g;
  x.fillRect(-64, -64, 128, 128);
  return `url(${c.toDataURL()})`;
}

export default {
  id: 'krev',
  order: 97,
  init(g) {
    S = { p: [], pi: -1, st: [], l: [], li: -1, tri: new WeakMap(), mat: null };
    S.mat = flatMat({ ns: '24.' });
    S.mat.uniforms.uKrev = { value: 0.62 };
    S.mat.uniforms.uFill = { value: 1 };
    S.pan = toGeo(q => {
      q.ico([0, 0, 0], [1, 1, 1], lin(0x6d0d0b), W1, { wob: 0.22, s: 3 });
      q.ico([0, 0, 0], [0.42, 1.12, 0.42], lin(0xf1e4cc), W1, { s: 5 });
      q.ico([0, 0, 0], [1.12, 0.42, 0.42], lin(0xf1e4cc), W1, { s: 6 });
    }, 71);
    if (S.pan.index) S.pan = S.pan.toNonIndexed();
    const inst = (geo, n) => {
      const m = new T.InstancedMesh(geo, S.mat2, n);
      m.frustumCulled = false;
      m.count = 0;
      m.layers.enable(2);
      g.scene.add(m);
      return m;
    };
    S.mat2 = flatMat({ ns: '30.' });
    S.iS = inst(S.pan, NS);
    S.iL = inst(
      toGeo(q => q.ico([0, 0, 0], [0.062, 0.062, 0.085], lin(0xb5504c), W1, { wob: 0.15, s: 8 }), 72),
      NL * LN,
    );
    g.krev = { utrhni: (n, co, v) => utrhni(g, n, co, v), roztrhej: (n, m) => roztrhej(g, n, m), strevo: (a, b, q, q2) => strevo(g, a, b, q, q2), strik: (P, vx, vz, k = 1) => strik(g, P, vx, vz, k), zalij, sklo: k => sklo(g, k), S };
  },
  step(g, dt) {
    if (!g.ui.game) return;
    // hurt ones come apart while they still fight
    for (const n of g.npcs) {
      if (n.type !== 'havet' || !n.a || n.mrt) continue;
      const H = HAVET[n.o.k],
        hp = n.x.hp ?? 1;
      if (H.ai === 'nic' || H.ai === 'vrana') continue;
      const u = n.a.mesh.material.uniforms.uKrev;
      if (u) u.value = (1 - hp) * 0.85;
      if (H.boss) {
        if (hp < 0.7 && !(n.ut_ && n.ut_.ocas)) utrhni(g, n, 'ocas');
      } else if (H.hp >= 38) {
        const L = ['FL', 'BR', 'FR', 'BL'],
          k = n.i % 4;
        if (hp < 0.62 && !n.nohy) ((n.nohy = 1), utrhni(g, n, L[k]));
        if (hp < 0.3 && n.nohy === 1) ((n.nohy = 2), utrhni(g, n, L[(k + 1) % 4]));
      }
      if (hp < 0.6 && n.v > 0.5 && every('kape' + n.i, 0.22)) g.parts.add(n.pos.x + rnd(-0.2, 0.2), n.pos.y + 0.35, n.pos.z + rnd(-0.2, 0.2), 0, 0, 0, { c: [0.45, 0.01, 0.01], s: 0.07, d: 0.8, g: 9 });
    }
    // players: it dries slowly
    for (const e of g.ents) {
      const u = e.a && e.a.mesh.material.uniforms.uKrev;
      if (!u) continue;
      e.krv = Math.max(0, (e.krv || 0) - dt * 0.006);
      u.value = e.krv;
      if (e.mine && !!e.x.ko !== !!e.koP) {
        e.koP = !!e.x.ko;
        if (e.koP && !g.room && !e.bezN) {
          const m = { k: 'krev:noha', t: e.team.id, d: e.kind === 'dog' ? 1 : 0, s: Math.random() < 0.5 ? 1 : 0, u: Math.floor(Math.random() * 9999), kc: Math.max(8, Math.round(120 * 0.6 ** ((e.nohN = (e.nohN || 0) + 1) - 1))), /* the more legs, the cheaper: nobody gets rich on his friend */ x: Math.round(e.pos.x * 100) / 100, z: Math.round(e.pos.z * 100) / 100 };
          g.send(m);
          noha(g, m);
        }
      }
      if (e.bezN && ((g.time > e.bezN.t && !e.x.ko) || e.bezN.a !== e.a)) {
        const b = e.bezN;
        e.bezN = null;
        for (const i of b.s) b.a.rig.s[i].setScalar(1);
        S.st = S.st.filter(q => q.n !== e);
        if (b.a === e.a) (bum('krev', e.pos, 0.5), g.parts.burst(b.a.rig.wp[Math.min(...b.s)], 10, [0.6, 0.02, 0.02], { v: 2, up: 2, s: 0.05 }));
      }
    }
    // pieces
    for (const q of S.p) {
      if (!q || !q.on) continue;
      q.t += dt;
      const p = q.m.position;
      if (!q.lezi) {
        q.vy -= 15 * dt;
        p.x += q.vx * dt;
        p.y += q.vy * dt;
        p.z += q.vz * dt;
        q.m.rotateOnWorldAxis(q.w, q.ws * dt);
        const h = g.W.height(p.x, p.z) + q.R;
        if (p.y < h) {
          p.y = h;
          if (q.vy < -2.4) {
            q.vy *= -0.36;
            q.vx *= 0.6;
            q.vz *= 0.6;
            q.ws *= 0.6;
            g.parts.burst(p, 5, [0.5, 0.02, 0.02], { v: 1.6, up: 1.6, s: 0.05 });
          } else q.lezi = 1;
        }
        if (q.t < 1.4 && Math.random() < dt * 40) g.parts.add(p.x, p.y, p.z, rnd(-0.6, 0.6), 0.4, rnd(-0.6, 0.6), { c: [0.5, 0.015, 0.015], s: rnd(0.04, 0.09), d: 0.7, g: 9 });
      }
      if (q.maso) {
        // meat: it stays until somebody takes it
        if (q.lezi) ((p.x += (q.x - p.x) * Math.min(1, dt * 8)), (p.z += (q.z - p.z) * Math.min(1, dt * 8)), (p.y = g.W.height(p.x, p.z) + q.R));
        if (!g.maso.M.m.has(q.maso)) ((q.on = 0), (q.m.visible = false), (q.maso = null));
        continue;
      }
      if (q.t > 11) q.m.scale.setScalar(Math.max(0.001, 12 - q.t));
      if (q.t > 12) ((q.on = 0), (q.m.visible = false));
    }
    // stumps
    let k = 0;
    for (let i = S.st.length - 1; i >= 0; i--) {
      const q = S.st[i];
      q.t += dt;
      if (!q.n.a || q.n.a !== q.a || q.n.mrt || (!g.npcs.includes(q.n) && !g.ents.includes(q.n))) {
        S.st.splice(i, 1);
        continue;
      }
      O.position.copy(q.a.rig.wp[q.j]).applyMatrix4(q.a.mesh.matrix);
      O.rotation.set(q.y, q.y * 2, 0);
      O.scale.setScalar(q.r * 0.9);
      O.updateMatrix();
      S.iS.setMatrixAt(k++, O.matrix);
      // the heart is still beating
      const tep = q.t < 5 && Math.sin(q.t * 11) > 0.2;
      if (tep && Math.random() < dt * 70) g.parts.add(O.position.x, O.position.y, O.position.z, Math.sin(q.y + q.t) * 1.8, 2.6, Math.cos(q.y + q.t) * 1.8, { c: [0.6, 0.02, 0.02], s: rnd(0.04, 0.08), d: 0.8, g: 10 });
    }
    S.iS.count = k;
    S.iS.visible = k > 0;
    if (k) S.iS.instanceMatrix.needsUpdate = true;
    // guts
    k = 0;
    for (const L of S.l) {
      if (!L || L.t > 11) continue;
      L.t += dt;
      const p = L.p,
        D = L.q2 ? 0.2 : 0.12;
      if (L.t < 5)
        for (const a of p) {
          const x = a.x,
            y = a.y,
            z = a.z,
            h = g.W.height(x, z) + 0.05,
            f = y <= h + 0.02 ? 0.7 : 0.985;
          a.x += (x - a.X) * f;
          a.y += (y - a.Y) * f - 13 * dt * dt;
          a.z += (z - a.Z) * f;
          a.X = x;
          a.Y = y;
          a.Z = z;
          if (a.y < h) a.y = h;
        }
      for (let it = 0; it < 3 && L.t < 5; it++) {
        if (L.q && L.q.on) ((p[0].x = L.q.m.position.x), (p[0].y = L.q.m.position.y), (p[0].z = L.q.m.position.z));
        if (L.q2 && L.q2.on && L.t < 0.8) ((p[LN - 1].x = L.q2.m.position.x), (p[LN - 1].y = L.q2.m.position.y), (p[LN - 1].z = L.q2.m.position.z));
        for (let i = 1; i < LN; i++) {
          const a = p[i - 1],
            b = p[i],
            x = b.x - a.x,
            y = b.y - a.y,
            z = b.z - a.z,
            l = hyp(x, y, z) || 1e-4,
            e = (Math.max(0, l - D) / l) * 0.5;
          a.x += x * e;
          a.y += y * e;
          a.z += z * e;
          b.x -= x * e;
          b.y -= y * e;
          b.z -= z * e;
        }
      }
      const s = Math.min(1, 11 - L.t);
      for (let i = 0; i < LN; i++) {
        const a = p[i],
          b = p[Math.min(LN - 1, i + 1)];
        O.position.set(a.x, a.y, a.z);
        if (i < LN - 1) O.lookAt(b.x, b.y, b.z);
        O.scale.set(s, s, s * (L.q2 ? 1.5 : 1));
        O.updateMatrix();
        S.iL.setMatrixAt(k++, O.matrix);
      }
    }
    S.iL.count = k;
    S.iL.visible = k > 0;
    if (k) S.iL.instanceMatrix.needsUpdate = true;
  },
  msg: { noha: (g, m) => noha(g, m) },
  leave() {
    for (const q of S.p) if (q) ((q.on = 0), (q.m.visible = false));
    S.st.length = 0;
    S.l.length = 0;
    S.iS.count = S.iL.count = 0;
  },
};
