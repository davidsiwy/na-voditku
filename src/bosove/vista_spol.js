// What the bosses of Vista share: sounds, blood, walking while something is wrong with you, small geometry helpers.
import * as T from 'three';
import { V3, damp } from '../actors.js';
import { every } from '../audio.js';
import { ik2 } from '../rig.js';
import { pridejZvuk } from '../hony/zvuk.js';
export const hyp = Math.hypot,
  r2 = v => Math.round(v * 100) / 100,
  W1 = [[0, 1]],
  rnd = (a, b) => a + Math.random() * (b - a),
  cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)),
  hl = v => ((v = cl(v)), v * v * (3 - 2 * v));
pridejZvuk('v_elektro', (g, t, { nz, to }) => { for (let i = 0; i < 5; i++) (to(g, t + i * 0.05, 0.045, 110 + (i % 2) * 60, 90, 0.5, 'sawtooth'), nz(g, t + i * 0.05, 0.03, 7000, 3000, 0.5, 'highpass')); });
pridejZvuk('v_kabel', (g, t, { nz, to }) => (nz(g, t, 0.35, 500, 3800, 0.9, 'bandpass'), to(g, t, 0.25, 60, 190, 0.5, 'sawtooth')));
pridejZvuk('v_raketa', (g, t, { nz, to }) => (nz(g, t, 0.05, 5200, 900, 1.2), to(g, t, 0.13, 420, 120, 1.1, 'triangle')));
pridejZvuk('v_kost', (g, t, { nz, to }) => (nz(g, t, 0.05, 4200, 1500, 1.3), nz(g, t + 0.06, 0.06, 2600, 700, 1), to(g, t, 0.1, 240, 70, 0.8, 'square')));
pridejZvuk('v_slap', (g, t, { nz, to }) => (nz(g, t, 0.18, 1300, 160, 1.4), to(g, t, 0.16, 130, 45, 0.9), nz(g, t + 0.1, 0.16, 700, 200, 0.7)));
pridejZvuk('v_para', (g, t, { nz }) => nz(g, t, 1.1, 5200, 2400, 0.8, 'highpass'));
pridejZvuk('v_hlod', (g, t, { nz, to }) => { for (let i = 0; i < 3; i++) (nz(g, t + i * 0.06, 0.035, 2600, 900, 0.9, 'bandpass'), to(g, t + i * 0.06, 0.03, 300, 180, 0.3, 'square')); });
pridejZvuk('v_praska', (g, t, { nz, to }) => { for (let i = 0; i < 6; i++) nz(g, t + i * i * 0.022, 0.05, 3200 - i * 300, 700, 1, 'bandpass'); to(g, t, 0.7, 120, 40, 0.6, 'sawtooth'); });
pridejZvuk('v_cink', (g, t, { to }) => (to(g, t, 0.5, 2350, 2340, 0.3), to(g, t, 0.35, 3530, 3520, 0.14)));
pridejZvuk('v_pisk', (g, t, { to, nz }) => (to(g, t, 1.25, 700, 2900, 0.35, 'triangle'), nz(g, t, 1.25, 2500, 6500, 0.4, 'highpass')));
// blood: pieces of meat, a jet, and everybody near is covered with it
export const krv = (g, x, y, z, k = 1, vx = 0, vz = 0) => {
  const P = V3(x, y, z);
  g.maso.masakr(g, P, vx, vz, k);
  if (vx || vz) g.krev?.strik(P, vx, vz, k * 0.7);
  for (const e of g.ents) if (e.a && hyp(e.pos.x - x, e.pos.z - z) < 4) g.krev?.zalij(e, 0.12 * k);
};
// it is his own
export const polit = (g, e, k = 0.4) => {
  g.krev?.zalij(e, k);
  if (e === g.me) g.krev?.sklo(k * 1.6);
};
export const strik = (g, P, vx, vy, vz, n = 2, s = 0.09) => {
  for (let i = 0; i < n; i++) g.parts.add(P.x, P.y, P.z, vx + rnd(-0.8, 0.8), vy + rnd(-0.6, 0.6), vz + rnd(-0.8, 0.8), { c: [0.7, 0.02, 0.02], s: s * rnd(0.7, 1.3), g: 9, d: 0.8 });
};
export const dym = (g, x, y, z, c = 0.12, s = 0.3, vy = 1.1) => g.parts.add(x + rnd(-0.15, 0.15), y, z + rnd(-0.15, 0.15), rnd(-0.2, 0.2), vy, rnd(-0.2, 0.2), { c: [c, c, c], s: s * 0.6, grow: 0.22, g: -0.3, drag: 0.4, d: 0.9 });
export const jiskry = (g, x, y, z, n = 4) => {
  for (let i = 0; i < n; i++) g.parts.add(x, y, z, rnd(-3, 3), rnd(0, 4), rnd(-3, 3), { c: [0.7, 0.9, 1], s: 0.07, g: 7, d: 0.35, glow: 2.6 });
};
export const barva = (a, r, g, b, k) => a && a.mesh.material.uniforms.uFlash?.value.set(r, g, b, k);
// he can still walk, only not the way he wants
export function chodi(g, e, q, dt, v, kriv = 0) {
  if (e.mine) {
    const bot = e.ctl === 'bot',
      m = bot ? 0.7 : e.in.m;
    if (m > 0.1) {
      const a = (bot ? (q.ba ??= Math.random() * 6.28) + Math.sin(q.t * 1.7) : Math.atan2(e.in.x, e.in.z)) + kriv,
        x = e.pos.x,
        z = e.pos.z;
      e.pos.x += Math.sin(a) * v * m * dt;
      e.pos.z += Math.cos(a) * v * m * dt;
      g.W.collide(e.pos, 0.3);
      if (g.W.dist(e.pos.x, e.pos.z) < 0.6) ((e.pos.x = x), (e.pos.z = z));
      e.yaw = a;
    }
  }
  const px = q.px ?? e.pos.x,
    pz = q.pz ?? e.pos.z;
  q.vv = damp(q.vv || 0, Math.min(7, hyp(e.pos.x - px, e.pos.z - pz) / Math.max(dt, 0.004)), 8, dt);
  q.px = e.pos.x;
  q.pz = e.pos.z;
  e.v = e.sp = q.vv;
}
// a stick of the length 1 along +z from A to B
const Z1 = new T.Vector3(0, 0, 1),
  D = V3();
export function usek(m, A, B, s = 1) {
  D.copy(B).sub(A);
  const l = D.length() || 0.01;
  m.position.copy(A);
  m.quaternion.setFromUnitVectors(Z1, D.multiplyScalar(1 / l));
  m.scale.set(s, s, l);
}
export const vzem = (g, m, x, z, y = 0, yaw = 0, s = 1) => {
  m.position.set(x, g.W.height(x, z) + y, z);
  m.rotation.set(0, yaw, 0);
  m.scale.setScalar(s);
};
// in the paw; rx tips it forward
export function drzi(m, a, bone, rx, ry = 0, rz = 0, s = 1) {
  m.position.copy(a.rig.wp[a.ix[bone]]);
  m.rotation.set(rx, a.yaw + ry, rz, 'YXZ');
  m.scale.setScalar(s);
}
// up on his hind legs like a person: the body tips up around the hips, the feet stay on the ground, the head looks straight ahead
const Q1 = new T.Quaternion(),
  Q2 = new T.Quaternion(),
  O1 = V3(),
  O2 = V3();
const zadni = [['BL', 'BL2', 'BL3', 1], ['BR', 'BR2', 'BR3', -1]];
export function vstan(a, k) {
  if (!(k > 0.01) || !a.H.B) return;
  const r = a.rig,
    ix = a.ix,
    H = a.H,
    u = 1.12 * k,
    vys = Math.max(0, H.l * 0.42 * Math.sin(u) - H.by * 0.12) * 1;
  O1.set(Math.cos(a.yaw), 0, -Math.sin(a.yaw));
  Q1.setFromAxisAngle(O1, -u);
  const px = r.wp[0].x,
    py = r.wp[0].y,
    pz = r.wp[0].z;
  for (let i = 0; i < r.n; i++) {
    r.wp[i].x -= px;
    r.wp[i].y -= py;
    r.wp[i].z -= pz;
    r.wp[i].applyQuaternion(Q1);
    r.wp[i].x += px;
    r.wp[i].y += py + vys;
    r.wp[i].z += pz;
    r.wq[i].premultiply(Q1);
  }
  // the head back
  Q2.setFromAxisAngle(O1, u * 0.95);
  const h = O2.copy(r.wp[ix.Head]);
  const hl_ = (a.hlB ||= r.par.map((p, i) => { for (let j = i; j >= 0; j = r.par[j]) if (j === ix.Head) return 1; return 0; }));
  for (let i = 0; i < r.n; i++) if (hl_[i]) (r.wp[i].sub(h).applyQuaternion(Q2).add(h), r.wq[i].premultiply(Q2));
  if (a.faceQ) a.faceQ.premultiply(Q1).premultiply(Q2);
  for (const [A1, B1, C1, s] of zadni) {
    const f = (H.r || 0.3) * 0.55 * s;
    O2.set(a.pos.x + Math.cos(a.yaw) * f - Math.sin(a.yaw) * H.l * 0.22, a.pos.y + a.air + 0.06, a.pos.z - Math.sin(a.yaw) * f - Math.cos(a.yaw) * H.l * 0.22);
    O2.lerp(r.wp[ix[C1]], 1 - k);
    ik2(r, ix[A1], ix[B1], ix[C1], O2, O1.set(Math.sin(a.yaw), 0.1, Math.cos(a.yaw)));
  }
}
export const uhel = (a, b) => Math.atan2(b.x - a.x, b.z - a.z);
export const stuj = n => (n.v = n.run = 0);
// stands up / down again, the pose itself is vstan() called through postoj()
export const stoj = n => (n.st2 = 1);
export const lehni = n => (n.st2 = 0);
export const postoj = (n, a) => {
  n.stk = damp(n.stk || 0, n.x.toc ? 0 : n.st2 || 0, 11, a.dtl || 0.016);
  vstan(a, n.stk);
};
export { every };
