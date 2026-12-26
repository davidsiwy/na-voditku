// Aunt Olga was late everywhere. Your soul walks ahead, your body does the same two seconds after it.
// On your phone you steer the soul. Your friend only sees the body, standing where you were two seconds ago.
import { Biped, Quad } from '../actors.js';
import { pal, dst, hyp, vlajka, zvuk, damp, V3, fx } from './spol.js';
const ZPOZDENI = 2;
// the see-through soul, drawn only on the phone of the one who has it
function duch(g, e, s, dt) {
  if (e !== g.me) return;
  const S = s.du;
  if (!s.gh) {
    s.gh = e.kind === 'owner' ? new Biped(e.def) : e.def.breed ? new Quad(e.def) : new Quad(e.def);
    g.scene.add(s.gh.mesh);
    const u = s.gh.mesh.material.uniforms;
    u.uFade.value = 0.42;
    u.uFlash?.value.set(0.75, 0.9, 1, 0.55);
  }
  const a = s.gh;
  a.pos.set(S.x, g.W.height(S.x, S.z), S.z);
  a.yaw = S.yaw;
  a.v = S.v;
  a.air = S.air;
  a.update(dt);
  a.mesh.visible = s.dl > 0.15;
}
const zrus = s => {
  s.gh?.dispose();
  s.gh = null;
  s.du = null;
};
export default {
  D: [4, 28, 14, 6],
  konec(g, e, s) {
    zrus(s);
  },
  // before the body moves: the soul takes the stick, the body gets the road the soul walked
  vstup(g, e, s, dt) {
    if (s.ph === 1) return;
    const I = e.in;
    const S = (s.du ||= { x: e.pos.x, z: e.pos.z, yaw: e.yaw, v: 0, air: 0, vy: 0, p: [], t: 0 });
    const run = I.run && I.m > 0.1,
      v = I.m * (e.kind === 'owner' ? (run ? 6 : 3.15) : run ? 7.2 : 3.9);
    S.t += dt;
    S.v = damp(S.v, v, 8, dt);
    if (I.m > 0.1) S.yaw = Math.atan2(I.x, I.z);
    const q = (s.v3 ||= V3());
    q.set(S.x + Math.sin(S.yaw) * S.v * dt, 0, S.z + Math.cos(S.yaw) * S.v * dt);
    g.W.collide(q, e.sizeR, S.air > 0.4 ? 0.75 : 0);
    S.x = q.x;
    S.z = q.z;
    S.vy -= 11 * dt;
    S.air = Math.max(0, S.air + S.vy * dt);
    if (!S.air) S.vy = 0;
    S.p.push(S.t, S.x, S.z, run ? 1 : 0);
    while (S.p.length > 4 * 400) S.p.splice(0, 4);
    // how late the body is right now
    let dl = ZPOZDENI;
    if (s.ph === 2) dl = Math.min(ZPOZDENI, s.t * 0.7);
    if (s.ph === 3) {
      // the record is stuck: the same half a second three times over
      const k = s.t % 4.6;
      if (k > 2.4) {
        dl = ZPOZDENI + Math.floor((k - 2.4) / 0.55) * 0.55;
        const i = Math.floor((k - 2.4) / 0.55);
        if (i !== s.si) {
          s.si = i;
          if (i) g.tetaFx(e, 'skyt');
        }
      }
    }
    if (s.ph === 4) dl = Math.max(0, ZPOZDENI * (1 - s.t / 2.2));
    s.dl = dl;
    const want = S.t - dl,
      P = S.p;
    let i = P.length - 4;
    while (i > 0 && P[i] > want) i -= 4;
    const dx = P[i + 1] - e.pos.x,
      dz = P[i + 2] - e.pos.z,
      d = hyp(dx, dz);
    I.m = d < 0.12 ? 0 : Math.min(1, d / 0.5);
    I.x = dx / (d || 1);
    I.z = dz / (d || 1);
    I.run = I.m > 0 && (P[i + 3] > 0 || d > 1.6);
    if (d > 9) {
      // torn off too far, the soul snaps back like a rubber band
      S.x = e.pos.x;
      S.z = e.pos.z;
      S.p.length = 0;
      S.v = 0;
      g.tetaFx(e, 'hrk');
      I.m = 0;
    }
    if (s.ph === 4 && !s.dom && s.t > 2.4) {
      s.dom = 1;
      zrus(s);
      g.tetaFx(e, 'boing');
      g.fall(e, 1.2, Math.sin(e.yaw) * 2, Math.cos(e.yaw) * 2);
      s.vstupKonec = 1;
    }
    if (s.dom) s.du = null;
  },
  step(g, e, s, dt) {
    if (s.dom) return;
    if (s.du) duch(g, e, s, dt);
    // things he did two seconds ago
    if (s.fr)
      while (s.fr.length && s.fr[0].t < g.time) {
        s.now = 1;
        s.fr.shift().f();
        s.now = 0;
      }
  },
  // jump, bark and clink happen when the body gets there. True = I have taken it over
  pozdeji(g, e, s, f, skok) {
    if (s.now || s.ph === 1 || s.dom) return false;
    if (skok && s.du && !s.du.air) s.du.vy = e.kind === 'owner' ? 4.3 : 4.9;
    (s.fr ||= []).push({ t: g.time + (s.dl ?? ZPOZDENI), f });
    return true;
  },
  // the camera follows the soul
  kamera(e, s) {
    return s.du && s.dl > 0.05 ? s.du : null;
  },
  vidi() {},
};
