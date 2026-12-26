// Poses: what a body can do besides walking. Held poses are flags (a.x.lez = 1), short ones are played with a.do(name, seconds).
// Every pose only fills the table in body.js. k = the man on all fours, b = somebody on two legs, d = a real dog.
import * as T from 'three';
import { newPose } from '../rig.js';
import { G, clamp, lerp, smooth } from '../actors.js';
import { P, F, clear, limbTo, applyBody, snap, blend, floor, kit, thick, slopeAt } from './body.js';
const { sin, cos, PI, max, min, abs, exp } = Math,
  H = PI / 2;
// seconds of the short ones, and when the blow lands or the thing leaves the hand
export const DUR = { kop: 0.8, palka: 0.95, hod: 0.75, nabidni: 1.6, zvraci: 3.2, modli: 4, tahni: 2, lez: 3, valet: 3, drz: 3, spi: 6, mrtvej: 5, stoj: 4, nes: 4, dazed: 1.2, zvedni: 0.5, vedle: 0.7, pee: 5, yoga: 99 };
export const HIT = { kop: 0.3, palka: 0.36, hod: 0.27 };
// blend in, blend out
const TIME = { mrtvej: [0.24, 0.4], spi: [0.7, 0.5], valet: [0.42, 0.4], lez: [0.34, 0.34], kop: [0.1, 0.22], palka: [0.12, 0.26], hod: [0.1, 0.24], stoj: [0.45, 0.4], nes: [0.4, 0.35], drz: [0.22, 0.3], dazed: [0.35, 0.35], zvedni: [0.28, 0.3] };
// a pulse that comes back every `every` seconds and lasts `len`; 0..1..0
const now = (t, every, len) => {
  const u = (t % every) / len;
  return u < 1 ? sin(u * PI) : 0;
};
const ease = (t, a, b) => smooth(a, b, t);
// both hands (o = 0) or both feet (o = 2), mirrored
function pair(o, f, x, y, z, hx, hy, hz, fl = 0, palm = 0, out = 0) {
  limbTo(o, f, x, y, z, hx, hy, hz, fl, palm, out);
  limbTo(o + 1, f, -x, y, z, -hx, hy, hz, fl, palm, -out);
}
const mouth = (open, jaw, tongue = 0, bulge = 0, brow = 0, browUp = 0) => {
  F.open = open;
  F.jaw = jaw;
  F.tongue = tongue;
  F.bulge = bulge;
  F.brow = brow;
  F.browUp = browUp;
};
// lying: the pelvis is behind for a man on all fours and right here for somebody who fell from his feet
const lieZ = a => (a.kind === 'quad' ? -0.3 : -0.28);
// two legs under a man who normally has four: borrowed from the walking animation of the drunk
function upright(a, dt, lean, wob) {
  const r = a.rig,
    C = G.clips,
    f = a.H.P.sex === 'f',
    p = (a.po2 ||= newPose()),
    v = abs(a.v),
    leg = a.H.leg,
    w = C.h.clips[f ? 'walkd' : 'mwalkd'],
    sw = (w.trav * leg) / w.dur,
    k = clamp(v / sw);
  p.w = 0;
  if (k < 1) C.sample(f ? 'idled' : 'midled', a.t, p, 1 - k);
  if (k > 0) {
    a.stp = (a.stp || 0) + (dt / w.dur) * clamp(v / sw, 0.7, 2.6);
    C.sample(f ? 'walkd' : 'mwalkd', a.stp * w.dur, p, k);
  }
  for (let i = 1; i < 20; i++) r.r[i].copy(p.q[i]);
  Qa.setFromEuler(Ea.set(lean, a.yaw, wob, 'YXZ'));
  r.wq[0].copy(Qa).multiply(p.q[0]);
  const s = sin(a.yaw),
    c = cos(a.yaw),
    x = p.h.x * leg,
    z = p.h.z * leg;
  r.wp[0].set(a.pos.x + x * c + z * s - s * lean * 0.3, a.pos.y + p.h.y * leg + 0.012 + a.air, a.pos.z - x * s + z * c - c * lean * 0.3);
  r.fk(1);
  P.base = 1;
}
const Qa = new T.Quaternion(),
  Ea = new T.Euler(),
  Va = new T.Vector3();

export const POSE = {
  // flat like a rug: chin on the ground, everything spread, bored to death
  lez(a, t) {
    if (a.H.B) {
      const h = a.H;
      P.y = h.r * 0.82 + sin(t * 2) * 0.004;
      P.pitch = -slopeAt(a);
      P.hp = 0.04;
      P.b1 = 0.5;
      const w = a.sc;
      pair(0, 0, h.r * 0.95, 0.02, h.zc + h.h * 0.5, 0.6, 0.2, -0.5, 0, 1);
      pair(2, 0, h.r * 1.3, 0.02, h.zh - h.h * 0.55, 0.6, 0.2, 0.5, 0, 1);
      return mouth(0.55, 0.05, 0.25 * w);
    }
    const cr = clamp(abs(a.v) / 0.5),
      u = sin(a.ph * 6.283) * cr;
    P.y = thick(a) + sin(t * 1.9) * 0.008;
    P.pitch = H - slopeAt(a);
    P.z = lieZ(a);
    P.yaw = u * 0.16;
    P.b2 = P.b3 = -0.07;
    P.side = u * 0.3;
    P.hp = -0.02;
    P.hy = sin(t * 0.6) * 0.25 * (1 - cr);
    limbTo(0, 0, 0.5, 0.05, P.z + 0.72 + u * 0.18, 0.6, 0.5, -0.4, 0, 1, 0.7);
    limbTo(1, 0, -0.5, 0.05, P.z + 0.72 - u * 0.18, -0.6, 0.5, -0.4, 0, 1, -0.7);
    limbTo(2, 0, 0.34, 0.08, P.z - 0.44 - u * 0.12, 1, 0.3, 0.3, 1.25);
    limbTo(3, 0, -0.34, 0.08, P.z - 0.44 + u * 0.12, -1, 0.3, 0.3, 1.25);
    mouth(0.5, 0.1, 0.45, 0, 0, 0.1);
  },
  // on his back, paws up, scratch me
  valet(a, t) {
    const w = sin(t * 4.2);
    if (a.H.B) {
      const h = a.H,
        s = a.sc;
      P.y = h.r * 0.95;
      P.roll = PI + w * 0.32;
      P.hb = 1;
      P.hp = 1.05; // chin to the chest, otherwise the back would hang in the air over the head
      P.hy = -w * 0.3;
      P.b1 = 0.8;
      P.tw = w * 0.2;
      limbTo(0, 2, 0.03 * s, -0.2 * s - w * 0.05 * s, 0.14 * s, 0, 0, -1, 0.9);
      limbTo(1, 2, -0.03 * s, -0.2 * s + w * 0.05 * s, 0.14 * s, 0, 0, -1, 0.9);
      limbTo(2, 2, 0.09 * s, -0.24 * s + w * 0.05 * s, -0.06 * s, 0, 0, 1, 0.6);
      limbTo(3, 2, -0.09 * s, -0.24 * s - w * 0.05 * s, -0.06 * s, 0, 0, 1, 0.6);
      return mouth(1, 0.6, 0.9, 0.2);
    }
    P.y = thick(a) + 0.02;
    P.pitch = H - slopeAt(a);
    P.spin = PI + w * 0.3;
    P.z = lieZ(a);
    P.b2 = P.b3 = 0.16;
    P.side = w * 0.35;
    P.hb = 1;
    P.hp = 0.1;
    P.hy = -w * 0.35;
    P.hr = w * 0.2;
    limbTo(0, 2, 0.06, -0.1 + w * 0.05, 0.26, 0.8, -0.8, -0.2, 1.1);
    limbTo(1, 2, -0.06, -0.1 - w * 0.05, 0.26, -0.8, -0.8, -0.2, 1.1);
    limbTo(2, 2, 0.2, -0.06 + w * 0.09, 0.4, 0.7, 0.5, 0.5, 0.5);
    limbTo(3, 2, -0.2, -0.06 - w * 0.09, 0.4, -0.7, 0.5, 0.5, 0.5);
    mouth(1, 0.62, 0.95, 0.15, 0, 0.8);
  },
  // lies and will not let go. a.holdT = the world point he holds (a dog holds it with his teeth)
  drz(a, t) {
    const T0 = a.holdT,
      sh = sin(t * 31) * 0.012,
      s = sin(a.yaw),
      c = cos(a.yaw);
    let d = a.kind === 'quad' ? 0.95 : 0.75,
      lx = 0,
      hy = 0.12;
    if (T0) {
      const dx = T0.x - a.pos.x,
        dz = T0.z - a.pos.z;
      d = dx * s + dz * c;
      lx = clamp(dx * c - dz * s, -0.6, 0.6);
      hy = T0.y - G.height(T0.x, T0.z);
    }
    if (a.H.B) {
      const h = a.H;
      P.z = clamp(d - h.zc - h.r - 0.24 * h.hs, -0.7, 0.7);
      P.y = h.by * 0.72;
      P.pitch = 0.3 - slopeAt(a) + sin(t * 19) * 0.03;
      P.yaw = sin(t * 11) * 0.12;
      P.hp = 0.25;
      P.hr = sin(t * 11) * 0.25;
      P.b1 = 0.9;
      pair(0, 0, h.r * 0.75, 0.03, P.z + h.zc + h.h * 0.42, 0, 0.2, -1, 0, 1);
      pair(2, 0, h.r * 0.95, 0.03, P.z + h.zh + h.h * 0.3, 0, 0.2, 1, 0, 1);
      return mouth(0.8, 0.12, 0, 0.6, 1);
    }
    const reach = kit(a).arm * 0.96,
      up = clamp((hy - 0.25) / 0.6);
    P.y = thick(a) + 0.01;
    P.pitch = H - slopeAt(a) - 0.12 - up * 0.35;
    P.z = clamp(d - reach - 0.6, -1.3, 0.9);
    P.yaw = Math.atan2(lx, 1.2);
    P.b2 = P.b3 = -0.1 - up * 0.2;
    P.side = sin(t * 5) * 0.1;
    P.hp = -0.06 + sh;
    P.hr = sin(t * 23) * 0.035;
    if (T0) {
      limbTo(0, 3, T0.x + c * 0.07 + sh, T0.y, T0.z - s * 0.07, 0.6, 0.6, -0.3);
      limbTo(1, 3, T0.x - c * 0.07 - sh, T0.y, T0.z + s * 0.07, -0.6, 0.6, -0.3);
    } else pair(0, 0, 0.08, 0.12, d, 0.6, 0.6, -0.3);
    const kick = sin(t * 8);
    limbTo(2, 0, 0.16, 0.08 + max(0, kick) * 0.07, P.z - 0.53, 0.3, -0.4, 1, 1.35);
    limbTo(3, 0, -0.16, 0.08 + max(0, -kick) * 0.07, P.z - 0.53, -0.3, -0.4, 1, 1.35);
    mouth(0.75, 0.16 + abs(sin(t * 7)) * 0.08, 0, 0.75, 1);
  },
  // a man who forgot how it is done: stands and walks on two legs
  stoj(a, t, dt) {
    if (a.H.B) {
      // a real dog on its hind legs
      const h = a.H,
        s = a.sc,
        w = sin(t * 5.1) * 0.12;
      P.pitch = -1.15 + sin(t * 3.3) * 0.08;
      P.roll = w;
      P.y = h.h * 0.72 + h.l * 0.42;
      P.z = -h.l * 0.1;
      P.hp = 0.1;
      P.b1 = 0.2;
      pair(0, 2, 0.02 * s, -0.12 * s, 0.24 * s, 0, 0, -1, 0.9);
      const st = clamp(abs(a.v)) * sin(t * 13);
      limbTo(2, 0, h.r * 0.7, 0.03 + max(0, st) * 0.08 * s, -h.l * 0.3 + st * 0.1 * s, 0, 0.1, 1, 0, 1);
      limbTo(3, 0, -h.r * 0.7, 0.03 + max(0, -st) * 0.08 * s, -h.l * 0.3 - st * 0.1 * s, 0, 0.1, 1, 0, 1);
      return mouth(1, 0.2, 0.2, 0.3);
    }
    // every few seconds he nearly goes over and saves it with his arms
    const sv = now(t + 1.2, 3.7, 1.1),
      w = sin(t * 1.7) * 0.07 + sin(t * 6.5) * 0.24 * sv,
      l = 0.1 + sin(t * 1.3) * 0.06 - 0.32 * sv * sin(t * 3.1);
    upright(a, dt, l, w);
    const wm = t * 15;
    limbTo(0, 1, lerp(0.07, 0.36 + sin(wm) * 0.08, sv), lerp(-0.13, 0.08 + cos(wm) * 0.2, sv), lerp(0.27, 0.05, sv), 0.5, -0.8, -0.4, lerp(-1.15, 0, sv));
    limbTo(1, 1, lerp(-0.07, -0.36 - sin(wm) * 0.08, sv), lerp(-0.13, 0.08 - cos(wm) * 0.2, sv), lerp(0.27, 0.05, sv), -0.5, -0.8, -0.4, lerp(-1.15, 0, sv));
    mouth(1, 0.05 + sv * 0.75, 0, sv, 0, 0.4 + sv);
  },
  // something heavy over his head. a.x.nes = 1 light .. 2 heavy; a.carry(o) tells where it is
  nes(a, t, dt) {
    if (a.H.B) return POSE.stoj(a, t, dt);
    const kg = clamp((a.x && a.x.nes) || 1, 1, 2) - 1,
      w = (sin(t * 2.3) * 0.05 + sin(t * 1.1) * 0.05) * (1 + kg * 1.4),
      l = sin(t * 1.7) * 0.05 * (1 + kg);
    if (a.kind === 'quad') upright(a, dt, l + 0.02, w);
    else P.base = 1;
    const y = 0.45 - kg * 0.07 + sin(t * 9) * 0.008 * kg;
    pair(0, 1, 0.0, y, 0.02 - l * 0.4, 0.9, -0.2, -0.3, -0.9);
    mouth(1, 0.1 + kg * 0.2, 0, 0.2 + kg * 0.6, kg, 0.2);
  },
  // curled up on his side; now and then the legs run in a dream
  spi(a, t) {
    const br = sin(t * 1.5),
      dr = now(t + 2, 6.5, 1.6),
      r1 = sin(t * 17) * 0.055 * dr,
      r2 = cos(t * 17) * 0.055 * dr;
    if (a.H.B) {
      const h = a.H,
        s = a.sc;
      P.y = h.r * (0.86 + br * 0.03);
      P.roll = 1.25;
      P.b2 = 0.1;
      P.b3 = -0.25;
      P.tw = 0.25;
      P.hb = 1;
      P.hp = 0.35;
      P.b1 = -0.6;
      limbTo(0, 2, 0, -0.22 * s, 0.1 * s + r1 * s, 0, 0, -1, 0.6);
      limbTo(1, 2, 0, -0.2 * s, 0.13 * s + r2 * s, 0, 0, -1, 0.6);
      limbTo(2, 2, 0, -0.2 * s, 0.12 * s + r2 * s, 0, 0, 1, 0.3);
      limbTo(3, 2, 0, -0.22 * s, 0.09 * s + r1 * s, 0, 0, 1, 0.3);
      return mouth(0, 0.04 + dr * 0.2 * abs(sin(t * 9)), 0.2);
    }
    P.y = 0.165 + (a.fat || 0) * 0.1;
    P.pitch = H - slopeAt(a);
    P.spin = 1.35;
    P.z = lieZ(a);
    P.b2 = 0.34 + br * 0.03;
    P.b3 = 0.34 + br * 0.04;
    P.hb = 1;
    P.hp = 0.28 + dr * sin(t * 11) * 0.06;
    P.hr = 0.12;
    limbTo(0, 2, -0.12, 0.1, 0.2 + r1, 0.3, -1, 0.2, 0.4);
    limbTo(1, 2, 0.1, -0.02, 0.3 + r2, 0, -1, -0.3, 0.5);
    limbTo(2, 2, 0.0, -0.16 + r2, 0.3 + r1, 0, 0.6, 1, 0.5);
    limbTo(3, 2, 0.02, -0.24 + r1, 0.26 + r2, 0, 0.6, 1, 0.5);
    mouth(0, 0.1 + max(0, br) * 0.12 + dr * 0.15, 0.3, 0, 0, 0.1);
  },
  // out cold: four legs up, stiff as a table. On two legs: flat as a plank, the left hand keeps the glass upright
  mrtvej(a, t) {
    const ro = exp(-t * 1.7) * sin(t * 13) * 0.16 + sin(t * 1.2) * 0.012;
    if (a.H.B) {
      const h = a.H,
        s = a.sc;
      P.y = h.r * 0.95;
      P.roll = PI + ro;
      P.hb = 1;
      P.hp = 1.1;
      P.hr = 0.25;
      P.b1 = 0.2;
      const l = kit(a).leg * 0.99;
      pair(0, 1, -0.03 * s, l, 0.02, 0, 0, 1, 0);
      pair(2, 1, -0.05 * s, l, -0.02, 0, 0, -1, 0);
      return ((F.dizzy = 0.9), mouth(0.5, 0.5, 1));
    }
    P.y = thick(a) + 0.02;
    P.hb = 1;
    P.hr = 0.18;
    if (a.kind === 'quad') {
      P.pitch = H - slopeAt(a);
      P.spin = PI + ro;
      P.z = lieZ(a);
      P.b2 = P.b3 = 0.06;
      P.hp = -0.12;
      pair(0, 1, -0.05, 0.47, 0, 0, 0, 1, -0.4);
      pair(2, 1, -0.05, 0.55, 0, 0, 0, 1, 0);
    } else {
      P.pitch = -H + slopeAt(a);
      P.roll = ro * 0.5;
      P.hp = 0.12;
      P.z = 0.1;
      limbTo(0, 1, 0.03, 0.44, 0.02, 1, 0, 0.2, 0);
      limbTo(1, 2, -0.3, -0.3, -0.05, -1, 0, -0.3, 0);
      limbTo(2, 2, 0.09, -0.555, -0.02, 0, 0, 1, 0.2);
      limbTo(3, 2, -0.09, -0.555, -0.02, 0, 0, 1, 0.2);
    }
    F.dizzy = 0.9;
    mouth(0.45, 0.45, 0.9, 0, 0, 0.2);
  },
  // sits on the ground and puts himself together (after a fall)
  dazed(a, t) {
    const w = exp(-t * 1.1);
    if (a.H.B) {
      const h = a.H;
      P.pitch = -0.62;
      P.y = h.by * 0.78;
      P.hr = sin(t * 6) * 0.3 * w;
      P.hy = sin(t * 4.1) * 0.4 * w;
      pair(0, 0, h.r * 0.6, 0.03, h.zc * 0.9, 0, 0.1, -1, 0, 1);
      pair(2, 0, h.r * 1.1, 0.03, h.zh + h.h * 0.55, 0.4, 0.3, 1, 0, 1);
      F.dizzy = w;
      return mouth(0.8, 0.15, 0.2, 0);
    }
    P.y = 0.14 + (a.fat || 0) * 0.08;
    P.z = -0.12;
    P.pitch = -0.14 + sin(t * 3.2) * 0.06 * w;
    P.roll = sin(t * 2.6) * 0.1 * w;
    P.b2 = P.b3 = 0.2;
    P.hp = 0.12 + sin(t * 5.3) * 0.12 * w;
    P.hy = sin(t * 3.1) * 0.5 * w;
    P.hr = cos(t * 4.4) * 0.22 * w;
    pair(0, 0, 0.34, 0.05, -0.3, 0.6, 0.2, -1, 0, 1, 0.8);
    limbTo(2, 0, 0.16, 0.09, 0.44, 0.1, 1, 0.2, -0.1);
    limbTo(3, 0, -0.2, 0.09, 0.34, -0.3, 1, 0.2, -0.1);
    F.dizzy = w;
    mouth(0.7 + 0.3 * (1 - w), 0.12, 0, 0, 0, 0.5);
  },
  // on the way up: hands and one knee on the ground
  zvedni(a, t) {
    if (a.kind === 'quad') return (P.base = 1);
    P.y = 0.34;
    P.z = -0.12;
    P.pitch = 0.95;
    P.b2 = P.b3 = 0.2;
    P.hp = 0.1;
    pair(0, 0, 0.17, 0.06, 0.34, 0.5, 0.2, -0.8, 0, 1, 0.1);
    limbTo(2, 0, 0.12, 0.09, 0.12, 0.2, 0.3, 1, 0, 1);
    limbTo(3, 0, -0.12, 0.13, -0.34, -0.1, -0.4, 1, 0.7);
    mouth(0.9, 0.12, 0, 0, 0.4, 0.2);
  },
  // ---------- people on two legs ----------
  // a full swing kick that nearly takes him off his feet; lands at HIT.kop
  kop(a, t) {
    const b = ease(t, 0, 0.17) * (1 - ease(t, 0.18, 0.3)),
      f = ease(t, 0.18, 0.31) * (1 - ease(t, 0.5, 0.76)),
      hop = sin(clamp((t - 0.24) / 0.3) * PI);
    P.y = 0.62 + hop * 0.05 - b * 0.04;
    P.pitch = b * 0.3 - f * 0.42;
    P.z = b * 0.06 - f * 0.14;
    P.b2 = P.b3 = -b * 0.1 + f * 0.24;
    P.tw = b * 0.5 - f * 0.6;
    P.hp = 0.06;
    limbTo(2, 0, 0.1, 0.095 + hop * 0.05, 0.02 + f * 0.03, 0.1, 0.1, 1, -hop * 0.3, 1);
    limbTo(3, 1, -0.02 + f * 0.07, lerp(lerp(-0.52, -0.36, b), 0.02, f), lerp(-0.02 - b * 0.42, 0.55, f), 0, 0.2, 1, 0.3 + f * 0.9);
    limbTo(0, 1, 0.26 + f * 0.1, lerp(-0.3, 0.12, max(b, f)), lerp(0.1 + b * 0.25, -0.2, f), 0.6, -0.5, -0.5);
    limbTo(1, 1, -0.28, lerp(-0.3, 0.16, max(b, f)), lerp(0.05 - b * 0.2, 0.18, f), -0.6, -0.5, -0.5);
    mouth(1, 0.08 + f * 0.5, 0, f * 0.7, 1 - f, 0);
  },
  // both hands, from behind the ear all the way round. a.club(p, d) gives the grip and the direction of the thing he swings
  palka(a, t) {
    const w = ease(t, 0, 0.2),
      s = ease(t, 0.24, 0.42),
      e = ease(t, 0.72, 0.95),
      an = lerp(lerp(-0.2, -1.75, w), 2.0, s) * (1 - e),
      up = lerp(lerp(-0.12, 0.2, w), 0.1, s) - sin(clamp((t - 0.24) / 0.18) * PI) * 0.26,
      wob = s * (1 - e) * sin((t - 0.4) * 14) * 0.06;
    P.y = 0.6 - sin(clamp((t - 0.2) / 0.3) * PI) * 0.05;
    P.yaw = an * 0.3;
    P.tw = an * 0.5;
    P.pitch = 0.1 + s * 0.12 * (1 - e) + wob;
    P.roll = -an * 0.06 + wob;
    P.b2 = P.b3 = 0.08;
    P.hy = -an * 0.22;
    P.hp = 0.08;
    limbTo(2, 0, 0.19, 0.095, 0.1, 0.2, 0.1, 1, 0, 1, 0.3);
    limbTo(3, 0, -0.19, 0.095 + s * 0.05 * (1 - e), -0.1, -0.2, 0.1, 1, s * 0.5, 1, -0.4);
    const R = 0.36,
      x = sin(an) * R,
      z = cos(an) * R + 0.1;
    a.clA = an;
    a.clU = up;
    // the hands are given from the left and the right shoulder, so take the shoulder width away again
    limbTo(0, 1, x - 0.2 + 0.02, up, z, 0.8, -0.7, -0.2);
    limbTo(1, 1, x + 0.2 - 0.02, up - 0.05, z - 0.02, -0.8, -0.7, -0.2);
    mouth(1, s * 0.6 * (1 - e), 0, s * (1 - e) * 0.6, 1, 0);
  },
  // overarm, with everything he has; leaves the hand at HIT.hod
  hod(a, t) {
    const w = ease(t, 0, 0.19),
      s = ease(t, 0.21, 0.36),
      e = ease(t, 0.5, 0.75),
      k = (1 - e) * s;
    P.y = 0.62 - k * 0.04;
    P.pitch = -0.28 * w * (1 - s) + 0.62 * k;
    P.z = -0.06 * w + 0.12 * k;
    P.b2 = P.b3 = -0.12 * w * (1 - s) + 0.3 * k;
    P.tw = (-0.9 * w * (1 - s) + 0.9 * s) * (1 - e);
    P.hp = 0.1 - 0.2 * w * (1 - s);
    limbTo(2, 0, 0.12, 0.095 + 0.16 * w * (1 - s), 0.08 + 0.2 * s, 0.1, 0.1, 1, 0, 1);
    limbTo(3, 0, -0.12, 0.095 + 0.34 * k, -0.08 - 0.34 * k, -0.1, 0.1, 1, 0.9 * k, 0);
    // the arm passes the ear and ends down by the other knee
    limbTo(1, 1, lerp(-0.16 * w, 0.3, s) * (1 - e) - 0.05, lerp(lerp(-0.4, 0.22, w), s < 0.55 ? 0.42 : lerp(0.42, -0.34, (s - 0.55) / 0.45), s), lerp(-0.3 * w, 0.3, s), -0.9, 0.1, -0.5, -0.5 * w * (1 - s) + 0.6 * k);
    limbTo(0, 1, 0.2 * (1 - s) + 0.2, lerp(0.12 * w - 0.2, -0.1, s), lerp(0.4 * w, -0.34, s), 0.5, -0.8, -0.4);
    mouth(1, 0.1 + k * 0.6, 0, k * 0.6, w * (1 - s), 0);
  },
  // leans back on a rope with his whole weight. a.holdT = where the rope is; heaves on the beat, a.x.tahni up to 2 = harder
  tahni(a, t) {
    const T0 = a.holdT,
      pw = clamp((a.x && a.x.tahni) || 1, 0.4, 2),
      b = now(t, 0.9, 0.62) * pw,
      st = abs(a.v) > 0.15 ? sin(t * 9) : 0,
      s = sin(a.yaw),
      c = cos(a.yaw);
    P.pitch = -0.42 - b * 0.24;
    P.y = 0.47 - b * 0.05;
    P.z = -0.3 - b * 0.1;
    P.b2 = P.b3 = 0.16 - b * 0.1;
    P.hp = 0.05 - b * 0.12;
    P.hr = sin(t * 27) * 0.03 * b;
    limbTo(2, 0, 0.17, 0.095 + max(0, st) * 0.08, 0.2 - st * 0.1, 0.35, 0.3, 1, -0.12, 1, 0.3);
    limbTo(3, 0, -0.17, 0.095 + max(0, -st) * 0.08, 0.05 + st * 0.1, -0.35, 0.3, 1, -0.12, 1, -0.3);
    if (T0) {
      // the hands stay on the line from the chest to the thing he pulls
      const r = a.rig.wp[a.ix.Spine2];
      Va.copy(T0).sub(r).normalize();
      const l = 0.44 - b * 0.12;
      limbTo(0, 3, r.x + Va.x * l + c * 0.03, r.y + Va.y * l - 0.02, r.z + Va.z * l - s * 0.03, 0.9, -0.6, -0.4);
      limbTo(1, 3, r.x + Va.x * (l - 0.1) - c * 0.03, r.y + Va.y * (l - 0.1) - 0.02, r.z + Va.z * (l - 0.1) + s * 0.03, -0.9, -0.6, -0.4);
    } else {
      limbTo(0, 1, -0.17, -0.14, 0.44 - b * 0.14, 0.9, -0.6, -0.4);
      limbTo(1, 1, 0.17, -0.14, 0.34 - b * 0.14, -0.9, -0.6, -0.4);
    }
    mouth(0.85, 0.12 + b * 0.35, 0, 0.4 + b * 0.4, 1);
  },
  // hands something over, politely
  nabidni(a, t) {
    P.base = 1;
    const w = sin(t * 5) * 0.012;
    limbTo(1, 1, 0.08, -0.08 + w, 0.44, -0.8, -0.7, 0, -0.35);
    mouth(1, 0.05, 0, 0, 0, 0.7);
  },
  // is sick: hands on the knees, a cramp every second
  zvraci(a, t) {
    const b = now(t, 1.15, 0.5),
      pre = now(t + 0.25, 1.15, 0.3);
    P.y = 0.52 - b * 0.03;
    P.z = -0.13;
    P.pitch = 0.78 + b * 0.2 - pre * 0.18;
    P.b2 = P.b3 = 0.3 + b * 0.22;
    P.hp = 0.75 + b * 0.2 - pre * 0.35;
    P.hr = sin(t * 2) * 0.08;
    pair(2, 0, 0.15, 0.095, 0.06, 0.3, 0.1, 1, 0, 1, 0.2);
    pair(0, 0, 0.17, 0.4, 0.14, 0.9, 0.1, -0.5);
    mouth(0.35 + b * 0.6, 0.15 + b * 0.85, b * 0.7, b, 0, 0.3);
  },
  // on his knees, prayer and yoga: calm, eyes closed, nobody begs here
  modli(a, t) {
    const b = sin(t * 1.6) * 0.012;
    P.y = 0.335;
    P.z = -0.1;
    P.pitch = 0.1 + sin(t * 2.1) * 0.06;
    P.b2 = P.b3 = 0.06;
    P.hp = -0.32;
    P.hr = sin(t * 2.7) * 0.12;
    pair(2, 0, 0.12, 0.08, -0.36, 0.1, -0.5, 1, 1.3);
    limbTo(0, 1, -0.185, -0.06 + b, 0.3, 0.7, -1, 0, -0.5);
    limbTo(1, 1, 0.185, -0.06 + b, 0.3, -0.7, -1, 0, -0.5);
    mouth(0.05, 0.06, 0, 0, 0, 0.3);
  },
};
const ORDER = ['ko', 'mrtvej', 'spi', 'drz', 'valet', 'lez', 'nes', 'tahni', 'modli', 'zvraci', 'stoj', 'nabidni', 'dazed'];
const wanted = a => {
  if (a.stage) return a.stage; // getting up after a fall
  if (a.actn && POSE[a.actn]) return a.actn;
  const x = a.x;
  if (x) for (const n of ORDER) if (x[n]) return n === 'ko' ? 'mrtvej' : n;
  return null;
};
// before the usual animation: did the pose change? then remember the last picture
export function poseBefore(a, dt) {
  const n = wanted(a);
  if (n === (a.pn || null)) {
    a.pt = (a.pt || 0) + dt;
    return n;
  }
  const o = a.pn;
  a.pn = n;
  a.pt = 0;
  snap(a, n ? (TIME[n] || TT)[0] : (TIME[o] || TT)[1]);
  return n;
}
const TT = [0.28, 0.28];
// after it: put the pose over the walking animation, blend, and keep hands and feet above the ground
export function poseAfter(a, dt) {
  const n = a.pn;
  if (!n && !(a.snT > 0)) return;
  if (n) {
    clear();
    const act = a.actn === n;
    POSE[n](a, act ? a.actT : a.pt, dt);
    if (!(P.base && n === 'zvedni')) applyBody(a);
  }
  const w = blend(a, dt);
  floor(a);
  if (!n) return;
  const f = a.face;
  for (const k in F) if (F[k] === F[k]) f[k] = lerp(f[k], F[k], w);
}
