// THE SEVEN OF THE PARK. Each one kills with what he is, falls apart at half health and dies of his own joke. How it works: spolecne.js
import { V3, damp, dampA, wrap } from '../actors.js';
import { lin } from '../lp.js';
import { fx, every } from '../audio.js';
import { bum, pridejZvuk } from '../hony/zvuk.js';
import { faze, omraci, chyt, pust, udal, jdi, posun, krouzi, volny, vol, nej, ref, kdo, natoc, vetev, uriz, utrhni, kde, naHlave, naTele, kost, vypni, pul, strik, louze, kusy, ztrat } from './spolecne.js';
const hyp = Math.hypot,
  { sin, cos, min, max, abs, PI } = Math,
  r2 = v => Math.round(v * 100) / 100,
  rnd = (a, b) => a + Math.random() * (b - a),
  W1 = [[0, 1]],
  A = V3(),
  M = V3();
const MASO = 0x9c1420,
  KOST = 0xf3ead2,
  STREVO = 0xd8737a;
pridejZvuk('bhouk', (g, t, { to, nz }) => (to(g, t, 0.75, 740, 760, 0.45, 'square'), to(g, t, 0.75, 932, 950, 0.35, 'square'), nz(g, t, 0.8, 3000, 1800, 0.35, 'bandpass')));
pridejZvuk('bkrk', (g, t, { to, nz }) => (to(g, t, 0.65, 130, 48, 1.2, 'sawtooth'), nz(g, t, 0.6, 420, 130, 0.9)));
pridejZvuk('bsaje', (g, t, { nz }) => nz(g, t, 0.55, 300, 2600, 0.9, 'bandpass'));
pridejZvuk('bkych', (g, t, { to, nz }) => (nz(g, t, 0.45, 5200, 200, 2), to(g, t, 0.3, 300, 60, 1.4, 'sawtooth')));
pridejZvuk('bvyje', (g, t, { to }) => (to(g, t, 0.5, 240, 560, 0.6, 'triangle'), to(g, t + 0.45, 0.9, 560, 300, 0.6, 'triangle')));
pridejZvuk('bdup', (g, t, { to, nz }) => (to(g, t, 0.16, 95, 34, 1.6), nz(g, t, 0.1, 600, 120, 1)));
pridejZvuk('blup', (g, t, { to, nz }) => (nz(g, t, 0.07, 3800, 700, 1.2, 'bandpass'), to(g, t, 0.12, 210, 70, 0.8, 'sawtooth')));

// ---------- small things ----------
const pred = (n, f, s = 0) => (A.set(n.pos.x + sin(n.yaw) * f + cos(n.yaw) * s, 0, n.pos.z + cos(n.yaw) * f - sin(n.yaw) * s), A);
// where his mouth is: metres in front of him and above the ground, learnt from the finished pose
const usta = (n, f, u) => {
  if (!n.a || !n.a.faceQ) return;
  const m = kost(n.a, 'Head', M);
  n.uf = (m.x - n.pos.x) * sin(n.yaw) + (m.z - n.pos.z) * cos(n.yaw) + f;
  n.uu = m.y - n.pos.y + u;
};
const udy = e => (e.a.H.B ? ['FR', 'BL', 'FL'] : ['RUpperArm', 'LThigh', 'LUpperArm']);
const kaz = (g, e, dt, w = 1) => e.nosi && (e.nosi.kr = (e.nosi.kr || 0) - dt) < 0 && ((e.nosi.kr = 0.09), strik(g, M.set(e.pos.x, e.pos.y + e.air + 0.9, e.pos.z), 4 * w, 2.2), louze(g, e.pos.x, e.pos.z, 0.35 + 0.2 * w));
const zvuk = (b, n, v = 1) => bum(b, n.pos, v);
const para = (g, p, k = 6, v = 1.5) => {
  for (let i = 0; i < k; i++) g.parts.add(p.x + rnd(-0.2, 0.2), p.y, p.z + rnd(-0.2, 0.2), rnd(-v, v), rnd(1, 3), rnd(-v, v), { c: [0.94, 0.95, 0.97], s: 0.13, grow: 0.35, g: -0.3, drag: 0.6, d: 0.8 });
};
// what the shooter used: something from the dog has no name
const kdoStrili = (g, m) => {
  const t = g.teams.find(q => q.id === m.t);
  return t && (m.b || !m.id || m.id === 'zuby' || m.id === 'pes' ? t.dog : t.owner);
};
// open side with ribs and a gut that drags behind. r = radius of the body
const rany = r => ({
  rebra: {
    geo: q => {
      for (const s of [-1, 1]) {
        q.ico([s * r, 0, 0], [0.1 * r, 0.62 * r, 0.85 * r], lin(MASO), W1, { d: 1, wob: 0.12 });
        for (let i = -2; i < 3; i++) q.tube([[s * 1.05 * r, 0.5 * r, i * 0.3 * r], [s * 1.2 * r, 0, i * 0.3 * r], [s * 1.05 * r, -0.5 * r, i * 0.27 * r]], 0.055 * r, lin(KOST), W1, { n: 5 });
      }
    },
    at: (m, g, n, a) => pul(n) && naTele(m, a, 'Root', 0, 0.05, 0),
  },
  strevo: {
    geo: q => q.tube([[0, 0, 0], [0.1, -0.45 * r, -0.1], [-0.1, -0.85 * r, 0.05], [0.12, -1.15 * r, -0.2], [-0.05, -1.3 * r, -0.65], [0.15, -1.3 * r, -1.1]], [0.1, 0.09, 0.11, 0.09, 0.1, 0.05].map(v => v * (0.6 + r * 0.6)), lin(STREVO), W1, { n: 6, wob: 0.25 }),
    at(m, g, n, a) {
      if (!pul(n)) return false;
      naTele(m, a, 'Root', 0, -r * 0.6, -r * 0.5);
      m.rotation.set(0, a.yaw + sin(g.time * 9) * 0.25 * min(1, n.v), 0);
    },
  },
});
const napul = (g, n) => {
  M.set(n.pos.x, n.pos.y + 1.6, n.pos.z);
  strik(g, M, 40, 5);
  kusy(g, M, 0, 0, 1);
  bum('mince', n.pos, 1);
  fx('mince', { x: n.pos.x, z: n.pos.z });
};
// half of him: without an ear, dripping
const krvaci = (g, n) => {
  if (!pul(n) || n.x.toc) return;
  if (every('bkv' + n.i, 0.22)) (louze(g, n.pos.x + rnd(-0.5, 0.5), n.pos.z + rnd(-0.5, 0.5), 0.35), strik(g, M.set(n.pos.x, n.pos.y + 1, n.pos.z), 3, 1.2));
};
const kulha = (n, a) => pul(n) && natoc(a, 0, 0, sin(a.t * 9) * 0.1 * min(1, abs(n.v) / 2), 0.4);
// the nearest trunk in front of him
function strom(g, n, R, uhel) {
  let b = null;
  for (const c of g.W.near(n.pos.x + (sin(n.yaw) * R) / 2, n.pos.z + (cos(n.yaw) * R) / 2, R / 2 + 2, [])) {
    if (!(c.r > 0.13) || !(c.h > 2)) continue;
    const d = hyp(c.x - n.pos.x, c.z - n.pos.z);
    if (d > R || d < 2 || abs(wrap(Math.atan2(c.x - n.pos.x, c.z - n.pos.z) - n.yaw)) > uhel) continue;
    R = d;
    b = c;
  }
  return b;
}

// ==================== KANEC BOHOUŠ: the tusks and the barrel ====================
const sef = {
  klid: 1.3,
  start(g, n, c) {
    delete n.x.za;
    if (!n.pil || !c) return ((n.pil = 1), faze(g, n, 'pije'));
    n.pil = 0;
    n.znovu = pul(n) ? 1 : 0;
    faze(g, n, 'hrabe');
  },
  faze: {
    pije(g, n, dt, c, d, t) {
      n.v = 0;
      if (t > 2.6) vypni(g, n, 0.8);
    },
    hrabe(g, n, dt, c, d, t) {
      n.v = 0;
      n.face(c.pos.x, c.pos.z, dt, 6);
      if (t > 1.15) faze(g, n, 'beh');
    },
    beh(g, n, dt, c, d, t) {
      const na = g.ents.filter(e => e.nosi && e.nosi.i === n.i);
      n.v = damp(n.v, 14.5, 6, dt);
      if (t < 0.45) n.face(c.pos.x, c.pos.z, dt, 3);
      else if (na.length) {
        // he has somebody on the tusks: now the nearest tree
        n.str ||= strom(g, n, 16, 1);
        if (n.str) n.face(n.str.x, n.str.z, dt, 4);
      }
      const k = posun(g, n, dt, 0.6);
      for (const e of g.ents) if (na.length < (pul(n) ? 2 : 1) && vol(g, e) && hyp(e.pos.x - pred(n, 1.3).x, e.pos.z - A.z) < 1.35) na.length || (n.bT = t), na.push(e), chyt(g, n, e, 'kly', 3.4, { s: na.length > 1 ? 0.5 : 0, max: 0, vy: 6, bol: 1 });
      if (k < 0.4 && n.v > 6) {
        // into the trunk with everything he has
        for (const e of na) pust(g, e, { vx: sin(n.yaw + 0.4) * 9, vy: 7, vz: cos(n.yaw + 0.4) * 9, bol: 1 });
        udal(g, n, 'strom');
        n.x.za = 1;
        n.str = null;
        return omraci(g, n, na.length ? 2 : 3.2);
      }
      if (t > (na.length ? n.bT + 3.2 : 2.3)) {
        for (const e of na) pust(g, e, { vx: sin(n.yaw) * 10, vy: 7, vz: cos(n.yaw) * 10, bol: 1 });
        n.str = null;
        if (n.znovu) return ((n.znovu = 0), (n.ci = nej(g, n.pos, 30, vol)), n.ci ? faze(g, n, 'hrabe') : vypni(g, n));
        vypni(g, n);
      }
    },
  },
  zmena(g, n, f) {
    if (f === 'hrabe') (n.a?.do('dig', 1.2), zvuk('chro', n, 1.3));
    if (f === 'beh') zvuk('chro', n, 1.5);
    if (f === 'pije') n.a?.do('sit', 2.6);
  },
  vidi(g, n, dt, f, t) {
    usta(n, 0.72, -0.12);
    krvaci(g, n);
    if (f === 'hrabe') {
      if (every('bh' + n.i, 0.06)) g.parts.burst(M.set(pred(n, 0.6).x, n.pos.y + 0.1, A.z), 4, [0.36, 0.22, 0.12], { v: 2.5, up: 3.5, s: 0.13 });
      if (every('bhp' + n.i, 0.14)) for (const s of [-1, 1]) (pred(n, n.uf + 0.4, s * 0.25), g.parts.add(A.x, n.pos.y + n.uu, A.z, sin(n.yaw + s * 0.7) * 3, 0.5, cos(n.yaw + s * 0.7) * 3, { c: [0.95, 0.95, 0.95], s: 0.2, grow: 0.8, g: 0, drag: 1.5, d: 0.6 }));
      if (every('bhz' + n.i, 0.35)) zvuk('zem', n, 0.5);
    }
    if (f === 'beh' && every('bb' + n.i, 0.05)) g.parts.dust(n.pos.x, n.pos.z, 3, [0.5, 0.4, 0.28], 2);
    if (f === 'pije') {
      pred(n, n.uf);
      // the stolen barrel (mod/zakladna.js) from his back to his mouth
      if (n.sudP && t < 1.9) {
        const k = min(1, t * 4, (1.9 - t) * 5);
        n.sudP.set(n.sudP.x + (A.x - n.sudP.x) * k, n.sudP.y + (n.pos.y + n.uu + 0.15 - n.sudP.y) * k, n.sudP.z + (A.z - n.sudP.z) * k);
      }
      if (t > 0.4 && t < 1.7 && every('bpi' + n.i, 0.05)) g.parts.add(A.x, n.pos.y + n.uu + 0.3, A.z, rnd(-0.5, 0.5), -0.5, rnd(-0.5, 0.5), { c: [1, 0.72, 0.2], s: 0.1, g: 9, d: 0.7 });
      if (t > 0.4 && t < 1.7 && every('bpiz' + n.i, 0.3)) fx('plop', { x: A.x, z: A.z, vol: 0.6 });
      if (t > 2 && !n.krk) {
        n.krk = 1;
        zvuk('bkrk', n, 1.2);
        for (let i = 0; i < 26; i++) g.parts.add(A.x, n.pos.y + n.uu, A.z, sin(n.yaw) * rnd(2, 7) + rnd(-1.5, 1.5), rnd(0, 2), cos(n.yaw) * rnd(2, 7) + rnd(-1.5, 1.5), { c: [0.75, 0.85, 0.3], s: 0.25, grow: 0.7, g: -0.2, drag: 1.4, d: 1 });
      }
    } else n.krk = 0;
  },
  poza(g, n, a, f, t) {
    kulha(n, a);
    if (n.x.za && n.x.toc) {
      // the tusks are in the wood up to the gums
      natoc(a, 0.16 + sin(g.time * 22) * 0.05, sin(g.time * 13) * 0.14, 0, 1.4, 0, 0, sin(g.time * 22) * 0.08);
      return;
    }
    if (f === 'hrabe') vetev(a, 'Neck', 0.45 + sin(t * 20) * 0.05, 0, 0);
    if (f === 'beh') vetev(a, 'Neck', 0.3, 0, 0);
    if (f === 'pije') vetev(a, 'Head', t < 1.8 ? -0.75 : 0.25, 0, 0);
    if (pul(n)) uriz(a, 'EarL');
    if (f === 'smrt' && t > 0.75) {
      const k = (t - 0.75) / 0.8;
      uriz(a, 'Head');
      natoc(a, 0, 0, min(1.45, k * 2.2), 0.2);
    }
  },
  rekv: {
    // long enough to come out of your back
    kly: {
      geo: q => {
        for (const s of [-1, 1]) (q.tube([[s * 0.075, -0.05, 0.13], [s * 0.13, -0.04, 0.24], [s * 0.14, 0.03, 0.33], [s * 0.12, 0.11, 0.38]], [0.026, 0.024, 0.017, 0.007], lin(KOST), W1, { n: 6 }), q.tube([[s * 0.137, 0.045, 0.342], [s * 0.12, 0.112, 0.383]], [0.0165, 0.008], lin(MASO), W1, { n: 6 }));
      },
      at(m, g, n, a, f) {
        if (f !== 'smrt' || !n.hl) return void naHlave(m, a);
        // on the head that left
        const r = n.hl.a.rig,
          i = n.hl.i;
        m.position.copy(r.wp[i]);
        m.quaternion.copy(r.wq[i]).multiply(r.bq[i].clone().invert());
        m.scale.setScalar(a.H.hs);
      },
    },
    ...rany(0.78),
  },
  nes: {
    kly(g, e, q, dt, n) {
      // through the belly, face to face with him, legs trailing
      const f = n.uf || 1.9;
      pred(n, f + 0.42, q.s ? 0.55 : -0.12);
      e.pos.x = A.x;
      e.pos.z = A.z;
      e.yaw = n.yaw + PI;
      const u = n.uu || 1.6;
      e.air = max(0, u + 0.1 - (e.kind === 'dog' ? 0.35 : 0.95));
      q.h = e.kind === 'dog' ? 0.35 : 0.95;
      q.rx = -0.95 + sin(q.t * 17) * 0.12 + q.tr * 0.2;
      q.rz = sin(q.t * 11) * 0.22;
      if (q.t - dt <= 0) (bum('krev', e.pos, 1.2), fx('mince', { x: e.pos.x, z: e.pos.z }), strik(g, M.set(e.pos.x, e.pos.y + u, e.pos.z), 50, 5), n.a && (n.a.sq = 0.2));
      kaz(g, e, dt);
    },
  },
  pustil(g, e) {
    ztrat(g, e, udy(e)[1], 4);
  },
  ud: {
    strom(g, n) {
      pred(n, 1.9);
      fx('boing', { x: A.x, z: A.z });
      bum('vybuch', n.pos, 0.4);
      g.parts.burst(M.set(A.x, n.pos.y + 1.5, A.z), 30, [0.5, 0.33, 0.18], { v: 5, up: 3, s: 0.13 });
      g.parts.burst(M.set(A.x, n.pos.y + 5, A.z), 30, [0.25, 0.5, 0.15], { v: 3, up: 0, s: 0.12 });
      g.shake(0.6, g.me);
    },
  },
  napul,
  // the beer in him is under pressure. Head up, tusks down
  smrt(g, n, t) {
    n.fat = min(2.6, t * 3.6);
    if (t < 0.75) {
      n.pos.x += rnd(-0.03, 0.03);
      pred(n, n.uf || 1.8);
      for (let i = 0; i < 3; i++) g.parts.add(A.x, n.pos.y + 1.7, A.z, rnd(-2, 2), rnd(2, 6), rnd(-2, 2), { c: [1, 0.95, 0.8], s: 0.2, g: 8, d: 0.8 });
      if (every('bsm', 0.25)) zvuk('bkrk', n, 1);
      return;
    }
    if (!n.sm) {
      n.sm = 1;
      bum('vybuch', n.pos, 1.2);
      M.set(n.pos.x, n.pos.y + 1.8, n.pos.z);
      kusy(g, M, sin(n.yaw) * 5, cos(n.yaw) * 5, 3);
      g.parts.burst(M, 60, [1, 0.75, 0.25], { v: 8, up: 9, s: 0.16 });
      g.shake(1, g.me);
    }
    n.fat = max(0, 2.6 - (t - 0.75) * 8);
    if (n.a) {
      // the head goes for a walk of its own and stops with the tusks in the lawn
      const k = min(1, (t - 0.75) / 0.6);
      n.hl ||= utrhni(g, n, 'Head');
      pred(n, 1.3 + k * 3.2);
      kde(n.hl, A.x, n.pos.y + 1.7 * (1 - k) + 0.25 + sin(k * PI) * 0.9, A.z, k * 8.2, n.yaw, 0.3 * k);
      strik(g, M.set(A.x, n.pos.y + 1.7 * (1 - k) + 0.3 + sin(k * PI) * 0.9, A.z), 2, 2);
    }
    pred(n, 1.1);
    for (let i = 0; i < 4; i++) g.parts.add(A.x, n.pos.y + 1.6 * max(0.3, 1.6 - t), A.z, rnd(-1.2, 1.2), rnd(5, 8), rnd(-1.2, 1.2), { c: [0.62, 0.02, 0.02], s: 0.13, g: 12, d: 1 });
  },
};

// ==================== JEZEVČÍK VLAK: passengers, stations and a tail in his own way ====================
const STANICE = ['Olšany. Výstup vpravo.', 'Žižkov. Výstup vpravo.', 'Parukářka. Zastávka na znamení.', 'Konečná stanice. Prosíme, vystupte.'];
const vlak = {
  klid: 3,
  jinak(g, n, dt, c) {
    delete n.x.vy;
    krouzi(g, n, dt, c, 9, 4.5);
  },
  start(g, n, c) {
    if (!c) return vypni(g, n, 1.5);
    delete n.x.vy;
    faze(g, n, 'houka');
  },
  faze: {
    houka(g, n, dt, c, d, t) {
      n.v = 0;
      n.face(c.pos.x, c.pos.z, dt, 5);
      if (t < 1.2) return;
      n.kx = c.pos.x;
      n.kz = c.pos.z;
      n.R = 7;
      n.ka = null;
      n.pru = 1;
      n.nas = 0;
      faze(g, n, 'jede');
    },
    jede(g, n, dt, c, d, t) {
      const V = pul(n) ? 13.5 : 11.5;
      let x = n.pos.x - n.kx,
        z = n.pos.z - n.kz,
        r = hyp(x, z) || 1;
      // whoever stays in the middle makes his circle smaller and smaller
      const uv = !n.pru && g.ents.some(e => e.a && !e.x.ko && !e.nosi && hyp(e.pos.x - n.kx, e.pos.z - n.kz) < n.R - 0.9);
      n.R = uv ? n.R - dt * 1.15 : min(7.5, n.R + dt * 0.8);
      if (c && !c.nosi) ((n.kx += (c.pos.x - n.kx) * min(1, dt * 0.7)), (n.kz += (c.pos.z - n.kz) * min(1, dt * 0.7)));
      if (n.pru) {
        // straight through whoever stands there, only then around him
        n.v = damp(n.v, V + 1, 7, dt);
        if (t < 0.45) n.face(c.pos.x, c.pos.z, dt, 5);
        const k = posun(g, n, dt, 0.4);
        if (t > 0.6 && (t > 2.2 || k < 0.3 || ((c.pos.x - n.pos.x) * sin(n.yaw) + (c.pos.z - n.pos.z) * cos(n.yaw) < -4.5))) ((n.pru = 0), (n.kx = c.pos.x), (n.kz = c.pos.z), (n.R = 7));
      } else if (n.ka === null) {
        // onto the track first
        n.v = damp(n.v, V, 6, dt);
        const a = Math.atan2(x, z) + (r > n.R + 2 ? 0.7 : 0.5);
        n.face(n.kx + sin(a) * n.R, n.kz + cos(a) * n.R, dt, 7);
        posun(g, n, dt, 0.4);
        if (abs(r - n.R) < 1.2) n.ka = Math.atan2(x, z);
      } else {
        n.v = 4 + n.R * (V / 9.5);
        n.ka += (n.v / n.R) * dt;
        const nx = n.kx + sin(n.ka) * n.R,
          nz = n.kz + cos(n.ka) * n.R,
          k = min(1, dt * 14);
        n.pos.x += (nx - n.pos.x) * k;
        n.pos.z += (nz - n.pos.z) * k;
        g.W.collide(n.pos, 0.4);
        n.yaw = dampA(n.yaw, n.ka + PI / 2 - 0.15, 12, dt);
        if (n.R < 2.7) {
          udal(g, n, 'kous');
          n.x.vy = 1;
          for (const e of g.ents) if (e.nosi && e.nosi.i === n.i) pust(g, e, { vx: sin(n.yaw) * 6, vy: 7, vz: cos(n.yaw) * 6 });
          return omraci(g, n, 3.4);
        }
      }
      // tickets please
      if (n.nas < (pul(n) ? 3 : 2))
        for (const e of g.ents)
          if (vol(g, e) && hyp(e.pos.x - pred(n, 1.9).x, e.pos.z - A.z) < 1.3 && chyt(g, n, e, 'pas', 2.6, { s: n.nas++, max: 5, bol: 1, vx: sin(n.yaw + 1.6) * 8, vy: 6.5, vz: cos(n.yaw + 1.6) * 8 })) {
            udal(g, n, 'nastup', { s: Math.floor(rnd(0, 4)) });
            // the train goes on, he only takes one round with him
          }
      if (t > 10) vypni(g, n);
    },
  },
  zmena(g, n, f) {
    if (f === 'houka') zvuk('bhouk', n, 1.4);
    if (f === 'jede') zvuk('bhouk', n, 0.7);
  },
  vidi(g, n, dt, f, t) {
    krvaci(g, n);
    if (n.a) n.a.drift = n.a.turn = 0; // on rails nobody drifts
    n.krV = damp(n.krV || 0, f === 'jede' ? 1 : 0, 5, dt);
    pred(n, 1.5);
    const y = n.pos.y + 2;
    if (f === 'houka' ? every('bvk' + n.i, 0.03) : n.v > 2 && every('bvk' + n.i, f ? 0.05 : 0.25)) g.parts.add(A.x, y, A.z, rnd(-0.5, 0.5), rnd(3, 5), rnd(-0.5, 0.5), { c: f === 'houka' ? [1, 1, 1] : [0.4, 0.38, 0.38], s: 0.2, grow: 0.6, g: -0.4, drag: 0.8, d: 1 });
    if (f === 'jede') {
      if (every('bvl' + n.i, 0.17)) zvuk('okurkovnice', n, 0.12), g.parts.dust(n.pos.x, n.pos.z, 3, [0.5, 0.42, 0.3], 1.6);
      if (every('bvs' + n.i, 0.05)) g.decals.add(n.pos.x, n.pos.z, 0.5, [0.18, 0.13, 0.08], 0.5, 6); // his track
    }
  },
  poza(g, n, a, f, t) {
    if (f === 'smrt') return;
    kulha(n, a);
    if (pul(n)) (uriz(a, 'EarR'), vetev(a, 'Tail', 0, 0, 1.5));
    if (n.x.vy && n.x.toc) {
      // an accordion
      const s = sin(g.time * 8) * 0.12;
      vetev(a, 'Chest', -0.9 + s, 0.5, 0, 0, 0.75, -1.0);
      vetev(a, 'Hips', 0.9 - s, -0.6, 0, 0, 0.75, 1.0);
      return;
    }
    // bent along his track
    const b = n.krV * min(0.62, 2.6 / (n.R || 5));
    if (b > 0.02) (vetev(a, 'Chest', 0, b, 0), vetev(a, 'Hips', 0, -b, 0));
    if (f === 'houka') vetev(a, 'Neck', -0.5 + sin(t * 40) * 0.03, 0, 0);
  },
  rekv: {
    komin: {
      geo: q => {
        q.tube([[0, 0, 0], [0, 0.5, 0]], [0.13, 0.12], lin(0x1c1c20), W1, { n: 8 });
        q.tube([[0, 0.45, 0], [0, 0.68, 0]], [0.13, 0.24], lin(0x1c1c20), W1, { n: 8 });
        q.tube([[0, 0.66, 0], [0, 0.74, 0]], 0.255, lin(0xd9a21c), W1, { n: 8 });
        q.tube([[0, 0.12, 0], [0, 0.2, 0]], 0.155, lin(0xd9a21c), W1, { n: 8 });
      },
      at: (m, g, n, a) => naTele(m, a, 'Chest', 0, 0.42, -0.35),
    },
    // what is left on the ground when he goes to pieces
    ...Object.fromEntries(
      [0, 1, 2, 3].map(i => [
        'v' + i,
        {
          geo: q => {
            q.tube([[0, 0, -0.5], [0, 0, -0.44], [0, 0, 0.44], [0, 0, 0.5]], [0.4, 0.48, 0.48, 0.4], lin(i % 2 ? 0x7a3d1a : 0x8a4a22), W1, { n: 9 });
            for (const s of [-1, 1]) (q.tube([[0, 0, s * 0.49], [0, 0, s * 0.52]], 0.38, lin(MASO), W1, { n: 9 }), q.tube([[0, 0.1, s * 0.5], [0, 0.1, s * 0.6]], 0.09, lin(KOST), W1, { n: 6 }));
            for (const x of [-0.3, 0.3]) q.tube([[x, -0.35, 0], [x * 1.1, -0.62, 0.05]], 0.09, lin(0x7a3d1a), W1, { n: 5 });
          },
          at(m, g, n, a, f, t) {
            if (f !== 'smrt') return false;
            // one wagon after another leaves the rails
            const z = 1.0 - i * 1.05,
              k = max(0, t - 0.25 - (3 - i) * 0.24),
              s = i % 2 ? 1 : -1;
            pred(n, z - k * 0.8, s * k * 3.4);
            m.position.set(A.x, n.pos.y + 0.72 + max(-0.3, k * 5 - k * k * 9), A.z);
            m.rotation.set(k * 4 * s, n.yaw + k * 5 * s, k * 6, 'YXZ');
            m.scale.setScalar(1);
          },
        },
      ]),
    ),
    ...rany(0.5),
  },
  nes: {
    pas(g, e, q, dt, n) {
      // first the wheels, then the seat
      const b = min(1, q.t / 0.35);
      pred(n, 1.2 - q.s * 0.95);
      e.pos.x = q.x0 + (A.x - q.x0) * b;
      e.pos.z = q.z0 + (A.z - q.z0) * b;
      e.air = sin(b * PI) * 1.6 + b * (e.kind === 'dog' ? 1.15 : 0.72);
      e.yaw = n.yaw;
      if (e.kind === 'owner') e.a.sit = 1.35;
      q.rx = -0.2 + sin(q.t * 14) * 0.13;
      q.rz = sin(q.t * 9) * 0.2;
      if (q.t - dt <= 0) (bum('krev', e.pos, 1), strik(g, M.set(e.pos.x, e.pos.y + 0.5, e.pos.z), 40, 5), ztrat(g, e, udy(e)[1], 5));
    },
  },
  ud: {
    nastup(g, n, m) {
      zvuk('bhouk', n, 0.8);
      setTimeout(() => n.a && !n.mrt && n.say(STANICE[m.s], { force: 1 }), 900);
    },
    kous(g, n) {
      zvuk('vybuch', n, 0.7);
      fx('hryz', { x: n.pos.x, z: n.pos.z });
      bum('mince', n.pos, 1);
      M.set(n.pos.x, n.pos.y + 1, n.pos.z);
      strik(g, M, 40, 5);
      para(g, M, 14, 4);
      g.shake(0.6, g.me);
    },
  },
  napul,
  smrt(g, n, t) {
    if (!n.sm) ((n.sm = 1), zvuk('bhouk', n, 1.2));
    const k = Math.floor((t - 0.25) / 0.24);
    if (k >= 0 && k < 4 && k !== n.smK) {
      n.smK = k;
      pred(n, 1.0 - (3 - k) * 1.05);
      M.set(A.x, n.pos.y + 0.9, A.z);
      strik(g, M, 34, 5);
      kusy(g, M, 0, 0, 0.6);
      bum('zem', n.pos, 0.8);
      para(g, M, 6, 2);
    }
  },
};
// only the locomotive stays from his own body, the rest are wagons
vlak.poza = (p => (g, n, a, f, t, dt) => {
  if (f !== 'smrt') return p(g, n, a, f, t, dt);
  const r = a.rig,
    c = r.wp[a.ix.Chest];
  for (const b of ['Root', 'Hips', 'Tail', 'Tail2', 'BL', 'BL2', 'BL3', 'BR', 'BR2', 'BR3']) {
    const i = a.ix[b];
    if (i === undefined) continue;
    r.s[i].setScalar(0.001);
    r.wp[i].copy(c);
  }
})(vlak.poza);

// ==================== KOZEL KAREL: he eats the gun with the arm that holds it ====================
let SNEZ = null; // on the phone of the one who lost it
const kozel = {
  klid: 3.5,
  jinak(g, n, dt, c) {
    // anything on the ground is food
    const f = g.foodNear(n.pos, 9);
    if (f && jdi(g, n, f.pos.x, f.pos.z, 6, dt, 0.9) !== undefined && hyp(f.pos.x - n.pos.x, f.pos.z - n.pos.z) < 1.7) {
      g.eatFood(f, n);
      udal(g, n, 'mnam');
      n.kl = max(n.kl, 1.5);
      return;
    }
    if (!f) krouzi(g, n, dt, c, 7, 3.4);
  },
  start(g, n) {
    const c = nej(g, n.pos, 34, (g, e) => e.kind === 'owner' && vol(g, e));
    if (!c) return vypni(g, n, 1.5);
    n.ci = c;
    faze(g, n, 'cuma');
  },
  faze: {
    cuma(g, n, dt, c, d, t) {
      n.v = 0;
      n.face(c.pos.x, c.pos.z, dt, 9);
      if (t > 1.1) faze(g, n, 'jde');
    },
    jde(g, n, dt, c, d, t) {
      n.v = 13;
      if (d > 1.5) n.face(c.pos.x, c.pos.z, dt, t < 0.5 ? 6 : 2);
      posun(g, n, dt, 0.5);
      if (vol(g, c) && hyp(c.pos.x - pred(n, 1.5).x, c.pos.z - A.z) < 1.25) {
        c.chrT = g.time + 14;
        n.v = 0;
        n.x.zr = c.team.guns.$a || 'parkomat';
        n.ziv = c.team.id;
        udal(g, n, 'ham', { ...ref(c), z: n.x.zr });
        return faze(g, n, 'zvyk');
      }
      if (t > 1.7) vypni(g, n);
    },
    zvyk(g, n, dt, c, d, t) {
      n.v = 0;
      if (t > 1.5) ((n.st_ = 0), faze(g, n, 'zadek'));
    },
    zadek(g, n, dt, c, d, t) {
      // he has it in the belly and there is only one way out
      n.v = 0;
      const e = nej(g, n.pos, 40) || c;
      n.yaw = dampA(n.yaw, Math.atan2(n.pos.x - e.pos.x, n.pos.z - e.pos.z), 7, dt);
      if (t > 0.7 + n.st_ * 0.6) {
        n.st_++;
        udal(g, n, 'prd', { x: r2(e.pos.x), z: r2(e.pos.z) });
        const X = e.pos.x,
          Z = e.pos.z;
        setTimeout(() => {
          for (const q of g.ents) if (!n.mrt && q.a && !q.nosi && hyp(q.pos.x - X, q.pos.z - Z) < 1.1) g.hony.hurt(g, q, { vx: (q.pos.x - n.pos.x) * 0.8, vz: (q.pos.z - n.pos.z) * 0.8, w: 'kous', n });
        }, 480);
      }
      if (n.st_ >= (pul(n) ? 8 : 5)) {
        vrat(g, n);
        vypni(g, n);
      }
    },
    nafuk(g, n, dt, c, d, t) {
      n.v = 0;
      if (t < 1) return;
      vrat(g, n);
      udal(g, n, 'blij');
      omraci(g, n, 3);
    },
  },
  konec: (g, n) => vrat(g, n),
  // he eats whatever flies: one rocket, one present from the dog, or enough dumplings
  rana(g, n, m) {
    if (n.x.toc || n.x.fa === 'nafuk') return;
    n.zlo = (g.time - (n.zloT || 0) > 6 ? 0 : n.zlo || 0) + (m.id === 'utopenec' || (!m.id && !m.b) || m.st === 'plyn' ? 10 : m.id === 'knedlomet' ? 0.8 : 0);
    n.zloT = g.time;
    if (n.zlo < 10 || g.time < (n.nafT || 0)) return;
    n.zlo = 0;
    n.nafT = g.time + 9;
    n.klid = null;
    faze(g, n, 'nafuk');
  },
  zmena(g, n, f) {
    if (f === 'cuma') zvuk('mek', n, 1.2);
    if (f === 'jde') zvuk('mek', n, 1.5);
    if (f === 'zvyk' || f === 'nafuk') zvuk('bkrk', n, 0.6);
  },
  vidi(g, n, dt, f, t) {
    usta(n, 0.4, -0.05);
    krvaci(g, n);
    n.fat = n.nV = damp(n.nV || 0, f === 'nafuk' ? 2.4 : f === 'zadek' ? 0.7 : f === 'zvyk' ? 0.35 : 0, 5, dt);
    pred(n, n.uf);
    if (f === 'cuma' && every('bks' + n.i, 0.08)) g.parts.add(A.x, n.pos.y + n.uu - 0.1, A.z, rnd(-0.3, 0.3), 0, rnd(-0.3, 0.3), { c: [0.8, 0.95, 0.75], s: 0.09, g: 7, d: 0.8 });
    if (f === 'zvyk' && every('bkz' + n.i, 0.16)) (strik(g, M.set(A.x, n.pos.y + n.uu, A.z), 9, 2.4), fx('mince', { x: A.x, z: A.z, vol: 0.5 }), louze(g, A.x, A.z, 0.4));
  },
  poza(g, n, a, f, t) {
    kulha(n, a);
    if (pul(n)) uriz(a, 'EarL');
    if (f === 'cuma') vetev(a, 'Neck', 0.15, 0, sin(t * 9) * 0.25, 0, 0, 0.3 * min(1, t));
    if (f === 'jde') vetev(a, 'Neck', 0.35, 0, 0);
    if (f === 'zvyk') vetev(a, 'Head', sin(t * 16) * 0.12, 0, sin(t * 8) * 0.2);
    if (f === 'zadek') (natoc(a, 0.42, 0, sin(t * 30) * 0.05, 0.9), vetev(a, 'Tail', 1.3, 0, 0));
    if (f === 'nafuk') natoc(a, 0, 0, sin(t * 40) * 0.06, 0.8);
    if (f === 'smrt') natoc(a, -min(1.35, t * 5), 0, t * 7, 1.1);
  },
  rekv: {
    // what sticks out of him while he chews
    ruka: {
      geo: q => {
        q.tube([[0, 0, -0.1], [0.02, 0.02, 0.2], [0, 0, 0.42]], [0.06, 0.055, 0.04], lin(0xe0a57e), W1, { n: 6 });
        q.tube([[0, 0, -0.13], [0, 0, -0.08]], 0.065, lin(MASO), W1, { n: 6 });
        for (let i = -1; i < 3; i++) q.tube([[i * 0.022, 0, 0.42], [i * 0.035, 0.02, 0.54]], 0.013, lin(0xe0a57e), W1, { n: 4 });
        q.box([0.02, 0.1, 0.36], [0.07, 0.2, 0.07], lin(0x2a2a2e));
        q.tube([[0, 0.17, 0.28], [0, 0.17, 0.72]], 0.045, lin(0x3a3a42), W1, { n: 6 });
      },
      at(m, g, n, a, f, t) {
        if (f !== 'zvyk') return false;
        const k = 1 - t / 1.5;
        naHlave(m, a, 0.02, 0.0, 0.2 + 0.05 * k);
        m.rotateY(1.35 + sin(t * 16) * 0.3);
        m.scale.setScalar(1.5 * (0.3 + 0.7 * k));
      },
    },
    ...rany(0.53),
  },
  ud: {
    ham(g, n, m) {
      const e = kdo(g, m);
      if (!e || !e.a) return;
      ztrat(g, e, 'RUpperArm', 6);
      bum('krev', e.pos, 1.3);
      fx('hryz', { x: e.pos.x, z: e.pos.z });
      if (e.team === g.team0) SNEZ = { z: m.z, t: g.time + 12, i: n.i };
      if (!e.mine) return;
      e.hoS = 0;
      g.hony.hurt(g, e, { vx: sin(n.yaw) * 6, vz: cos(n.yaw) * 6, w: 'kous', n });
      e.team.gun = null;
      if (!e.x.ko) g.launch(e, sin(n.yaw) * 5, 4, cos(n.yaw) * 5, { hold: 0.2 });
    },
    mnam: (g, n) => fx('mince', { x: n.pos.x, z: n.pos.z }),
    prd(g, n, m) {
      const a = n.a?.rear(V3()) || V3(n.pos.x, n.pos.y + 1, n.pos.z);
      bum(n.x.zr || 'parkomat', a, 1);
      fx('prd', { x: a.x, z: a.z });
      if (n.a) n.a.sq = 0.35;
      S.st.push({ x: a.x, y: a.y + 0.3, z: a.z, X: m.x, Y: g.W.height(m.x, m.z) + 0.5, Z: m.z, t: 0 });
      g.parts.burst(a, 16, [0.45, 0.5, 0.12], { v: 3, up: 2, s: 0.2 });
      g.cinkani.kruh(m.x, m.z, 1.1);
    },
    ven(g, n, m) {
      pred(n, n.uf || 1.4);
      const t = g.teams.find(q => q.id === m.t),
        o = t && t.owner;
      zvuk('bkrk', n, 1);
      strik(g, M.set(A.x, n.pos.y + 1.4, A.z), 16, 3);
      if (o) S.st.push({ x: A.x, y: n.pos.y + 1.4, z: A.z, X: o.pos.x, Y: o.pos.y + 1, Z: o.pos.z, t: 0, zpet: 1 });
      if (t === g.team0) zpet(g, 0.5);
      if (o) for (const b in o.kusT || {}) o.kusT[b] = min(o.kusT[b], g.time + 0.5);
    },
    blij(g, n) {
      pred(n, n.uf || 1.4);
      for (let i = 0; i < 50; i++) g.parts.add(A.x, n.pos.y + 1.4, A.z, sin(n.yaw) * rnd(2, 8) + rnd(-2, 2), rnd(1, 5), cos(n.yaw) * rnd(2, 8) + rnd(-2, 2), { c: i % 3 ? [0.5, 0.6, 0.12] : [0.6, 0.05, 0.04], s: 0.16, g: 10, d: 1 });
      zvuk('bkrk', n, 1.4);
    },
  },
  napul,
  // the last one goes off under him: a rocket with horns
  smrt(g, n, t, dt) {
    if (!n.sm) ((n.sm = 1), bum('utopenec', n.pos, 1), fx('prd', { x: n.pos.x, z: n.pos.z }), (SNEZ = SNEZ && { ...SNEZ, t: g.time + 0.5 }));
    n.fat = 1.2;
    const k = max(0, t - 0.3);
    if (n.a) n.a.air = k * k * 7;
    M.set(n.pos.x, n.pos.y + (n.a?.air || 0) + 0.4, n.pos.z);
    for (let i = 0; i < 4; i++) g.parts.add(M.x, M.y, M.z, rnd(-1, 1), rnd(-6, -2), rnd(-1, 1), { c: i % 2 ? [1, 0.55, 0.1] : [0.6, 0.02, 0.02], glow: i % 2 ? 2 : 0, s: 0.24, grow: 0.3, g: 3, d: 0.6 });
    if (t > 1.48 && !n.sm2) {
      n.sm2 = 1;
      bum('vybuch', n.pos, 1.3);
      kusy(g, M, 0, 0, 4);
      uKraj(n);
    }
  },
};
const uKraj = n => n.a && (n.a.mesh.visible = false);
const vrat = (g, n) => {
  if (!n.x.zr) return;
  delete n.x.zr;
  udal(g, n, 'ven', { t: n.ziv });
};
function zpet(g, s) {
  if (SNEZ) SNEZ.t = min(SNEZ.t, g.time + s);
}

// ==================== UŠÁK: you are a carrot ====================
const usak = {
  klid: 3,
  start(g, n, c) {
    if (!c) return vypni(g, n, 1.5);
    n.zn = pul(n) ? 1 : 0;
    faze(g, n, 'dupe');
  },
  jinak(g, n, dt, c) {
    // hops
    n.krz ||= 1;
    krouzi(g, n, dt, c, 6, 5);
  },
  faze: {
    dupe(g, n, dt, c, d, t) {
      n.v = 0;
      n.face(c.pos.x, c.pos.z, dt, 8);
      if (t < 1.15) return;
      const k = min(1, 15 / (d || 1));
      n.sx = n.pos.x;
      n.sz = n.pos.z;
      n.dx = n.pos.x + (c.pos.x + (c.vx || 0) * 0.3 - n.pos.x) * k;
      n.dz = n.pos.z + (c.pos.z + (c.vz || 0) * 0.3 - n.pos.z) * k;
      udal(g, n, 'kruh', { x: r2(n.dx), z: r2(n.dz) });
      faze(g, n, 'leti');
    },
    leti(g, n, dt, c, d, t) {
      const k = min(1, t / 0.95);
      n.v = 0;
      n.pos.x = n.sx + (n.dx - n.sx) * k;
      n.pos.z = n.sz + (n.dz - n.sz) * k;
      if (k < 1) return;
      g.W.collide(n.pos, 0.5);
      const m = { k: 'hony:dop', x: r2(n.pos.x), z: r2(n.pos.z) };
      g.send(m);
      g.hony.dopad(g, m);
      let z = 0;
      for (const e of g.ents) if (vol(g, e) && !(e.air > 0.9) && hyp(e.pos.x - n.pos.x, e.pos.z - n.pos.z) < 2.5) z += chyt(g, n, e, 'mrkev', 5.2, { tah: 1, sam: 1, vy: 6, bol: 1, max: 7 });
      n.ukT = 0;
      if (z) return faze(g, n, 'chrou');
      if (n.zn) return ((n.zn = 0), (n.ci = nej(g, n.pos, 30, vol)), n.ci ? faze(g, n, 'dupe') : vypni(g, n));
      vypni(g, n);
    },
    chrou(g, n, dt, c, d, t) {
      // a carrot is a carrot, he has eyes for nothing else
      const e = g.ents.find(q => q.nosi && q.nosi.i === n.i);
      if (!e) return vypni(g, n);
      const l = hyp(e.pos.x - n.pos.x, e.pos.z - n.pos.z),
        w = n.uf || 1.5;
      n.face(e.pos.x, e.pos.z, dt, 9);
      n.v = l > w + 0.15 ? 2.5 : l < w - 0.2 ? -2.5 : 0;
      posun(g, n, dt);
      if (n.v < 0) n.v = 0;
    },
  },
  rana(g, n, m) {
    if (n.x.fa !== 'chrou') return;
    // it goes down the wrong way
    n.ukT += m.d;
    if (n.ukT > n.hpM * 0.04) (udal(g, n, 'zaskoc'), omraci(g, n, 3));
  },
  zmena(g, n, f) {
    if (f === 'leti') (fx('svist', { x: n.pos.x, z: n.pos.z }), (n.duN = 0));
    n.duN = 0;
  },
  vidi(g, n, dt, f, t) {
    usta(n, 0.25, -0.1);
    krvaci(g, n);
    if (n.a) n.a.air = f === 'leti' ? sin(min(1, t / 0.95) * PI) * 6.5 : 0;
    if (f === 'dupe' && t > n.duN * 0.32 + 0.12 && n.duN < 3) {
      n.duN++;
      zvuk('bdup', n, 1.2);
      pred(n, -0.7);
      g.parts.burst(M.set(A.x, n.pos.y + 0.1, A.z), 12, [0.4, 0.3, 0.18], { v: 4, up: 2.5, s: 0.13 });
      g.shake(0.25, g.me);
    }
    if (f === 'chrou' && every('buz' + n.i, 0.22)) (fx('hryz', { x: n.pos.x, z: n.pos.z, vol: 0.8 }), pred(n, n.uf), strik(g, M.set(A.x, n.pos.y + 0.5, A.z), 8, 2.5));
  },
  poza(g, n, a, f, t) {
    if (f === 'smrt') {
      const k = min(1, t / 0.5);
      if (k < 1) return natoc(a, k * 3, 0, 0, 0.9);
      // head first where the carrots grow, only the feet work
      const h = min(1, (t - 0.5) * 6);
      natoc(a, PI / 2 + 0.05, sin(t * 26) * 0.3, 0, 0.9, 0, 0.6 - h * 0.85 + sin(t * 30) * 0.05, 0);
      return;
    }
    kulha(n, a);
    if (pul(n)) uriz(a, 'EarR');
    if (f === 'dupe') (vetev(a, 'Hips', 0, 0, 0, 0, abs(sin((t - 0.12) * (PI / 0.32))) * 0.45, 0), natoc(a, -0.12, 0, 0, 0.8));
    if (f === 'chrou') vetev(a, 'Neck', 0.85 + sin(t * 20) * 0.13, 0, 0, 0, -0.25, 0.1);
  },
  rekv: rany(0.52),
  nes: {
    mrkev(g, e, q, dt, n) {
      e.pos.x = q.x0;
      e.pos.z = q.z0;
      e.air = 0;
      const o = e.kind === 'owner',
        k = min(1, q.t * 9);
      // up to the chin
      q.dy = (o ? -1.32 : e.a.H.B ? -0.32 : -0.62) * k + (abs(sin(q.t * 9)) * 0.07 + q.tr * 0.16) * k;
      q.rz = sin(q.t * 13) * (0.06 + q.tr * 0.2);
      q.ry = sin(q.t * 7) * 0.4;
      if (q.t - dt <= 0) g.parts.burst(M.set(e.pos.x, e.pos.y + 0.1, e.pos.z), 40, [0.36, 0.22, 0.12], { v: 4, up: 6, s: 0.14 });
      if (every('bzm' + e.team.id + e.kind, 0.25)) g.parts.burst(M.set(e.pos.x, e.pos.y + 0.05, e.pos.z), 3, [0.36, 0.22, 0.12], { v: 1.2, up: 2.2, s: 0.09 });
      // a bite now and then
      if (o && n && n.x.fa === 'chrou' && q.t > 3.2 && !q.hl) ((q.hl = 1), ztrat(g, e, 'Head', 4), bum('krev', e.pos, 1.3));
    },
  },
  nesRekv: {
    mrkev: {
      geo: q => {
        for (let i = 0; i < 7; i++) {
          const a = i * 0.9,
            s = i ? 0.17 : 0.03;
          q.tube([[0, 0, 0], [sin(a) * s, 0.28, cos(a) * s], [sin(a) * s * 2.1, 0.5 + (i % 2) * 0.12, cos(a) * s * 2.1]], [0.028, 0.05, 0.008], lin(i % 2 ? 0x3f9a2a : 0x2f7a20), W1, { n: 4 });
        }
      },
      at(m, g, e, q) {
        if (q.hl) return false;
        kost(e.a, 'Head', m.position).y += 0.16 * e.a.H.hs * (e.a.H.B ? 1 : 1.1);
        m.rotation.set(sin(g.time * 13) * 0.1, g.time * 0.4, 0);
        m.scale.setScalar(1.25);
      },
    },
  },
  pustil(g, e, q) {
    fx('plop', { x: e.pos.x, z: e.pos.z, vol: 1.2 });
    g.parts.burst(M.set(e.pos.x, e.pos.y + 0.3, e.pos.z), 36, [0.36, 0.22, 0.12], { v: 4, up: 7, s: 0.15 });
  },
  ud: {
    kruh: (g, n, m) => g.cinkani.kruh(m.x, m.z, 2.5),
    zaskoc: (g, n) => (zvuk('bkrk', n, 1), pred(n, n.uf || 1.5), strik(g, M.set(A.x, n.pos.y + 1.2, A.z), 30, 5)),
  },
  napul,
  smrt(g, n, t) {
    if (!n.sm) ((n.sm = 1), fx('svist', { x: n.pos.x, z: n.pos.z }));
    if (n.a) n.a.air = t < 0.5 ? sin((t / 0.5) * PI) * 5 : 0;
    if (t < 0.5) return;
    if (!n.sm2) ((n.sm2 = 1), zvuk('bdup', n, 1.5), g.parts.burst(M.set(n.pos.x, n.pos.y + 0.1, n.pos.z), 60, [0.36, 0.22, 0.12], { v: 6, up: 7, s: 0.17 }), g.shake(0.7, g.me));
    if (every('bus', 0.05)) strik(g, M.set(n.pos.x, n.pos.y + 0.2, n.pos.z), 7, 4);
  },
};

// ==================== VLČICE VĚRA: grandmother, what big teeth you have ====================
const babka = q => {
  const sat = lin(0x5a6b8a),
    sala = lin(0xb23a4a),
    kuze = lin(0xe6b394),
    bila = lin(0xf0ede6);
  q.tube([[0, 0.02, 0], [0, 0.5, 0], [0, 0.98, 0]], [0.44, 0.34, 0.22], sat, W1, { n: 9 });
  q.tube([[0, 0.12, 0.05], [0, 0.55, 0.045], [0, 0.95, 0.03]], [0.42, 0.33, 0.21], (i, k) => (k > 5 || k < 2 ? bila : null) || sat, W1, { n: 9, cap0: false, cap1: false });
  q.tube([[0, 0.9, 0], [0, 1.18, 0.02], [0, 1.38, 0.05]], [0.27, 0.29, 0.13], sala, W1, { n: 8 });
  for (const s of [-1, 1]) (q.tube([[s * 0.26, 1.24, 0.02], [s * 0.36, 1.0, 0.12], [s * 0.24, 0.9, 0.34]], [0.085, 0.075, 0.05], sala, W1, { n: 5 }), q.ico([s * 0.23, 0.89, 0.38], 0.06, kuze));
  // the head in a scarf, tied under the chin
  q.ico([0, 1.55, 0.07], [0.17, 0.19, 0.17], kuze, W1, { d: 1 });
  q.ico([0, 1.59, 0.02], [0.215, 0.225, 0.2], (m => (m[2] > 0.62 && m[1] < 0.55 ? null : lin(m[1] > 0.4 ? 0xd9452c : 0xe5533a))), W1, { d: 1 });
  q.tube([[-0.1, 1.38, 0.13], [0, 1.35, 0.17], [0.1, 1.38, 0.13]], 0.03, lin(0xd9452c), W1, { n: 5 });
  for (const s of [-1, 1]) q.tube([[s * 0.07 - 0.045, 1.58, 0.235], [s * 0.07 + 0.045, 1.58, 0.235]], 0.045, lin(0x222226), W1, { n: 7, ref: [0, 0, 1] });
  // the handbag
  q.box([0.3, 0.68, 0.42], [0.3, 0.24, 0.12], lin(0x6a2a1c));
  q.tube([[0.18, 0.8, 0.42], [0.24, 0.93, 0.4], [0.36, 0.93, 0.4], [0.42, 0.8, 0.42]], 0.014, lin(0x3a1a10), W1, { n: 4 });
};
const stojBabka = (m, g, n) => {
  const w = n.t * 6 + n.i;
  m.position.set(n.pos.x, n.pos.y + abs(sin(w)) * 0.05, n.pos.z);
  m.rotation.set(0.16, n.yaw + sin(w) * 0.1, sin(w) * 0.09, 'YXZ');
  m.scale.setScalar(1.18);
};
const SUP = 0.85;
const vlcice = {
  klid: 3.5,
  start(g, n, c) {
    if (!c) return vypni(g, n, 1.5);
    faze(g, n, 'vyje');
  },
  jinak: (g, n, dt, c) => krouzi(g, n, dt, c, 6, 4),
  faze: {
    vyje(g, n, dt, c, d, t) {
      n.v = 0;
      if (t < 1.25) return;
      const N = pul(n) ? 6 : 4,
        a0 = rnd(0, 6.28),
        P = [];
      for (let i = 0; i < N; i++)
        for (let r = 9; r > 4.5; r -= 1) {
          const a = a0 + (i * 6.28) / N,
            x = c.pos.x + sin(a) * r,
            z = c.pos.z + cos(a) * r;
          if (volny(g, x, z, 0.5)) {
            P.push([x, z]);
            break;
          }
        }
      if (P.length < 2) return vypni(g, n, 2);
      const j = Math.floor(rnd(0, P.length));
      n.bab = [];
      P.forEach(([x, z], i) => {
        g.hony.dym(g, x, z);
        if (i === j) return void (n.pos.set(x, g.W.height(x, z), z), n.a?.pos.copy(n.pos));
        const q = g.hony.dej(g, 'dvojnice', x, z);
        if (!q) return;
        q.out = 0;
        q.ov = babkaJde;
        q.klid = { x, z, t: 1e9 };
        q.pani = n;
        n.bab.push(q);
      });
      faze(g, n, 'babky');
    },
    babky(g, n, dt, c, d, t) {
      krok1(g, n, dt, c);
      const e = nej(g, n.pos, 2.7);
      if (e || t > 13) ((n.ci = e || c), rozejdi(g, n), udal(g, n, 'svlek', { s: 1 }), faze(g, n, 'sup'));
    },
    sup(g, n, dt, c, d, t) {
      n.v = 0;
      n.face(c.pos.x, c.pos.z, dt, 14);
      if (t < SUP) return;
      n.v = 12;
      posun(g, n, dt);
      const e = g.ents.find(q => vol(g, q) && hyp(q.pos.x - pred(n, 1.5).x, q.pos.z - A.z) < 1.7);
      if (e && chyt(g, n, e, 'tlama', 2.3, { max: 0, bol: 1, vx: sin(n.yaw) * 9, vy: 6, vz: cos(n.yaw) * 9 })) return faze(g, n, 'zere');
      if (t > SUP + 0.55) vypni(g, n);
    },
    zere(g, n, dt, c, d, t) {
      n.v = 0;
      if (t > 2.4) vypni(g, n);
    },
  },
  konec: (g, n) => rozejdi(g, n),
  rana(g, n, m) {
    if (n.x.fa !== 'babky') return;
    if (kdoStrili(g, m)?.ctl === 'bot') return 0.3; // the robot does not give the game away
    rozejdi(g, n);
    udal(g, n, 'svlek', {});
    omraci(g, n, 3.2);
  },
  zmena(g, n, f) {
    if (f === 'vyje') zvuk('bvyje', n, 1.4);
    if (f === 'sup') zvuk('chro', n, 1.5);
  },
  vidi(g, n, dt, f, t) {
    usta(n, 0.4, -0.05);
    if (f !== 'babky') krvaci(g, n);
    else if (n.sudP) n.sudP.y -= 9; // the barrel would tell on her
    if (f === 'zere' && every('bvz' + n.i, 0.2)) fx('mince', { x: n.pos.x, z: n.pos.z, vol: 0.6 });
  },
  poza(g, n, a, f, t) {
    if (f === 'babky') return natoc(a, 0, 0, 0, 0, 0, -6, 0); // under the skirt
    if (f === 'smrt') return natoc(a, 0, 0, PI * min(1, t * 4), 0.75);
    kulha(n, a);
    if (pul(n)) (uriz(a, 'EarL'), uriz(a, 'Tail2'));
    if (f === 'vyje') vetev(a, 'Neck', -0.9 * min(1, t * 5), 0, 0);
    if (f === 'sup') (natoc(a, t < SUP ? -0.45 * min(1, t * 4) : 0.1, 0, 0, 0.5), (a.face.jaw = 1));
    if (f === 'zere') vetev(a, 'Neck', -0.15, sin(t * 19) * 0.55, 0);
  },
  rekv: {
    babka: { geo: babka, at: (m, g, n, a, f) => (f === 'babky' ? stojBabka(m, g, n) : false) },
    // two things a grandmother should not have
    navic: {
      geo: q => {
        const s = lin(0x8d929a);
        q.tube([[0, 0.55, -0.3], [0, 0.62, -0.7], [0, 0.95, -1.05], [0, 1.2, -1.0]], [0.08, 0.16, 0.17, 0.03], s, W1, { n: 6 });
        q.tube([[0, 1.51, 0.2], [0, 1.49, 0.4], [0, 1.47, 0.52]], [0.12, 0.09, 0.07], s, W1, { n: 7 });
        q.ico([0, 1.52, 0.55], 0.045, lin(0x18130f));
        for (let i = 0; i < 6; i++) for (const k of [-1, 1]) q.tube([[k * (0.095 - i * 0.008), 1.45, 0.28 + i * 0.045], [k * (0.1 - i * 0.008), 1.33, 0.28 + i * 0.045]], [0.022, 0.003], lin(0xfffdf4), W1, { n: 4 });
      },
      at: (m, g, n, a, f) => (f === 'babky' ? stojBabka(m, g, n) : false),
    },
    // who climbs out at the end
    ven: {
      geo: babka,
      at(m, g, n, a, f, t) {
        if (f !== 'smrt' || t < 0.65) return false;
        const k = min(1, (t - 0.65) / 0.3);
        pred(n, 0.1, sin(k) * 0.6 + max(0, t - 1.1) * 2.5);
        m.position.set(A.x, n.pos.y + 0.7 * k + sin(k * PI) * 1.1 - max(0, t - 1.1) * 1.3, A.z);
        m.rotation.set(0, n.yaw + 1.57, sin(t * 16) * 0.12, 'YXZ');
        m.scale.setScalar(1.15 * k);
      },
    },
    ...rany(0.53),
  },
  nes: {
    tlama(g, e, q, dt, n) {
      // across the jaws, shaken like a slipper
      const w = sin(q.t * 19) * 0.55;
      e.pos.x = n.pos.x + sin(n.yaw + w * 0.6) * ((n.uf || 1.5) + 0.05);
      e.pos.z = n.pos.z + cos(n.yaw + w * 0.6) * ((n.uf || 1.5) + 0.05);
      e.yaw = n.yaw + PI / 2 + w;
      q.h = e.kind === 'dog' ? 0.3 : 0.95;
      e.air = max(0, (n.uu || 1.5) - q.h);
      q.rx = 1.45;
      q.rz = w * 0.5;
      kaz(g, e, dt, 1.5);
      if (q.t > 0.7 && !q.k1) ((q.k1 = 1), ztrat(g, e, udy(e)[1], 5), bum('krev', e.pos, 1));
      if (q.t > 1.5 && !q.k2) ((q.k2 = 1), ztrat(g, e, udy(e)[0], 4.2), bum('krev', e.pos, 1));
    },
  },
  ud: {
    svlek(g, n, m) {
      M.set(n.pos.x, n.pos.y + 1, n.pos.z);
      g.parts.burst(M, 26, [0.85, 0.27, 0.17], { v: 5, up: 5, s: 0.22 });
      g.parts.burst(M, 26, [0.35, 0.42, 0.55], { v: 5, up: 4, s: 0.25 });
      bum('vybuch', n.pos, 0.35);
      if (m.s) n.say('Abych tě mohla lépe sežrat!', { force: 1, pitch: 0.6 });
    },
    kabelka(g, n, m) {
      const e = kdo(g, m);
      if (!e || !e.a) return;
      M.set(m.x, g.W.height(m.x, m.z) + 1, m.z);
      para(g, M, 14, 2);
      fx('facka', { x: e.pos.x, z: e.pos.z, vol: 1.2 });
      strik(g, V3(e.pos.x, e.pos.y + (e.kind === 'dog' ? 0.5 : 1.6), e.pos.z), 16, 4);
      if (e.a.sq !== undefined) e.a.sq = 0.4;
      if (!e.mine || e.x.ko) return;
      const x = e.pos.x - m.x,
        z = e.pos.z - m.z,
        l = hyp(x, z) || 1;
      g.hony.hurt(g, e, { vx: 0, vz: 0, w: 'kous', n });
      if (!e.x.ko) g.launch(e, (x / l) * 6, 4.5, (z / l) * 6, { hold: 0.2 });
    },
  },
  napul,
  // the fairy tale ends as it should: the belly opens and somebody climbs out
  smrt(g, n, t) {
    if (t > 0.3 && !n.sm) ((n.sm = 1), fx('vrz', { x: n.pos.x, z: n.pos.z, vol: 1 }));
    M.set(n.pos.x, n.pos.y + 1.15, n.pos.z);
    if (t > 0.3 && every('bvs', 0.05)) (strik(g, M, 8, 4), t < 0.7 && (pred(n, (t - 0.5) * 3), strik(g, M.set(A.x, n.pos.y + 1.2, A.z), 6, 3)));
    if (t > 0.65 && !n.sm2) ((n.sm2 = 1), kusy(g, M, 0, 0, 2.5), bum('krev', n.pos, 1.4), fx('mince', { x: n.pos.x, z: n.pos.z }));
  },
};
function krok1(g, n, dt, c) {
  n.v = damp(n.v, 1.25, 4, dt);
  n.yaw = dampA(n.yaw, Math.atan2(c.pos.x - n.pos.x, c.pos.z - n.pos.z) + sin(n.t * 1.1 + n.i) * 0.5, 3, dt);
  posun(g, n, dt, 0.3);
}
function babkaJde(n, dt, g) {
  const p = n.pani;
  if (!p || p.mrt || p.x.fa !== 'babky' || !g.npcs.includes(p)) return ((n.pryc_ ||= setTimeout(() => g.despawn(n), 0)), true);
  const c = nej(g, n.pos, 40);
  if (!c) return true;
  krok1(g, n, dt, c);
  if (hyp(c.pos.x - n.pos.x, c.pos.z - n.pos.z) < 1.25) plesk(g, n, c);
  return true;
}
// she did nothing to anybody. Until now
function plesk(g, n, e) {
  if (n.uderila) return;
  n.uderila = 1;
  if (e) udal(g, n.pani, 'kabelka', { ...ref(e), x: r2(n.pos.x), z: r2(n.pos.z) });
  setTimeout(() => g.npcs.includes(n) && g.despawn(n), 0);
}
function rozejdi(g, n) {
  for (const q of n.bab || []) if (g.npcs.includes(q)) (g.hony.dym(g, q.pos.x, q.pos.z), g.despawn(q));
  n.bab = null;
}
const dvojnice = {
  rana(g, n, m) {
    if (!n.pani) return;
    const e = kdoStrili(g, m);
    if (e && e.ctl !== 'bot') plesk(g, n, e);
    return 0;
  },
  poza: (g, n, a) => natoc(a, 0, 0, 0, 0, 0, -6, 0),
  rekv: { babka: { geo: babka, at: stojBabka } },
};

// ==================== PAN MOPS: he cannot breathe and you are in the way ====================
const mopsak = {
  klid: 3,
  jinak: (g, n, dt, c) => krouzi(g, n, dt, c, 5.5, 2.6),
  start(g, n, c) {
    delete n.x.pr;
    if (!c) return vypni(g, n, 1.5);
    n.zn = pul(n) ? 1 : 0;
    faze(g, n, 'chrapi');
  },
  faze: {
    chrapi(g, n, dt, c, d, t) {
      n.v = d > 9 ? 6 : 0;
      n.face(c.pos.x, c.pos.z, dt, 6);
      posun(g, n, dt);
      if (t > 1.2 && (d < 11 || t > 3)) ((n.nosT = 0), faze(g, n, 'saje'));
    },
    saje(g, n, dt, c, d, t) {
      n.v = 0;
      n.face(c.pos.x, c.pos.z, dt, 1.3);
      const f = g.foodNear(pred(n, 3.5), 3);
      if (f) (g.eatFood(f, n), udal(g, n, 'dira'), ucpi(g, n));
      if (n.x.fa !== 'saje') return;
      for (const e of g.ents) if (vol(g, e) && hyp(e.pos.x - pred(n, (n.uf || 1.6) + 0.5).x, e.pos.z - A.z) < 1.2 && chyt(g, n, e, 'nos', 4, { max: 0 })) return faze(g, n, 'ucpan');
      if (t > 3.1) this.dal(g, n);
    },
    ucpan(g, n, dt, c, d, t) {
      n.v = 0;
      if (t > 1.7) faze(g, n, 'hep');
    },
    hep(g, n, dt, c, d, t) {
      n.v = 0;
      if (t < 0.75) return;
      udal(g, n, 'kych');
      for (const e of g.ents) {
        if (e.nosi && e.nosi.i === n.i) pust(g, e, { vx: sin(n.yaw) * 13, vy: 6.5, vz: cos(n.yaw) * 13, bol: 1 });
        else if (e.a && !e.nosi && hyp(e.pos.x - pred(n, 4).x, e.pos.z - A.z) < 3) g.hony.hurt(g, e, { vx: sin(n.yaw) * 14, vz: cos(n.yaw) * 14, w: 'kous', n });
      }
      this.dal(g, n);
    },
    dal(g, n) {
      n.dech = (n.dech || 0) + 1;
      if (n.zn) return ((n.zn = 0), (n.ci = nej(g, n.pos, 30, vol)), n.ci ? faze(g, n, 'chrapi') : vypni(g, n));
      // no more air: on his back
      if (n.dech >= 3) ((n.dech = 0), (n.x.pr = 1), omraci(g, n, 3));
      else vypni(g, n);
    },
  },
  rana(g, n, m) {
    if (n.x.fa !== 'saje' && n.x.fa !== 'chrapi') return;
    n.nosT = (n.nosT || 0) + (m.id === 'utopenec' || (!m.id && !m.b) || m.st === 'plyn' ? 9 : m.b ? 0 : m.id === 'parkomat' ? 1 : 0.35);
    if (n.x.fa === 'saje' && n.nosT >= 5) (udal(g, n, 'dira'), ucpi(g, n));
  },
  zmena(g, n, f) {
    if (f === 'chrapi') zvuk('chro', n, 1.4);
    if (f === 'hep') zvuk('bsaje', n, 0.8);
  },
  vidi(g, n, dt, f, t) {
    usta(n, 0.4, 0);
    krvaci(g, n);
    n.fat = n.nV = damp(n.nV || 0, f === 'chrapi' ? abs(sin(t * 7)) * 0.4 : f === 'saje' ? 0.5 + min(1, t / 3) * 1.1 : f === 'ucpan' ? 1.7 : f === 'hep' ? 2.3 : 0, 7, dt);
    if (f === 'chrapi' && every('bmc' + n.i, 0.4)) zvuk('chro', n, 1.1);
    if (n.x.toc && n.x.pr && n.sudP) n.sudP.y -= 9;
    if (n.x.toc && n.x.pr && every('bmp' + n.i, 0.35)) (zvuk('chro', n, 0.6), para(g, M.set(n.pos.x, n.pos.y + 1.6, n.pos.z), 3));
    if (f !== 'saje') return;
    if (every('bms' + n.i, 0.4)) zvuk('bsaje', n, 1);
    pred(n, n.uf);
    const x = A.x,
      z = A.z,
      y = n.pos.y + n.uu;
    for (let i = 0; i < 3; i++) {
      const a = n.yaw + rnd(-0.45, 0.45),
        d = rnd(4, 11),
        X = x + sin(a) * d,
        Z = z + cos(a) * d,
        T = 0.45;
      g.parts.add(X, g.W.height(X, Z) + rnd(0.1, 2), Z, (x - X) / T, (y - g.W.height(X, Z) - 1) / T, (z - Z) / T, { c: i ? [0.95, 0.97, 1] : [0.35, 0.55, 0.2], s: 0.11, g: 0, d: T });
    }
    // everybody pulls his own body
    for (const e of g.ents) {
      if (!e.mine || !e.a || e.nosi || e.x.ko || g.time < e.hoS - 1) continue;
      const X = x - e.pos.x,
        Z = z - e.pos.z,
        d = hyp(X, Z) || 1;
      if (d > 12 || abs(wrap(Math.atan2(-X, -Z) - n.yaw)) > 0.62) continue;
      const v = min(d, (2.2 + 5 * (1 - d / 12)) * dt * min(1, t * 2));
      e.pos.x += (X / d) * v;
      e.pos.z += (Z / d) * v;
      if (every('bmt' + e.kind, 0.12)) g.parts.dust(e.pos.x, e.pos.z, 2, [0.5, 0.42, 0.3], 1.2);
    }
  },
  poza(g, n, a, f, t) {
    if (f === 'smrt') {
      vetev(a, 'Neck', t < 0.6 ? -0.8 * min(1, t * 2.5) : 0, 0, 0);
      if (t < 0.6) return;
      const k = t - 0.6;
      uriz(a, 'Head');
      return natoc(a, -min(0.35, k), 0, min(1.5, max(0, k - 0.5) * 5), 0.3);
    }
    if (n.x.pr && n.x.toc) return natoc(a, 0, 0, PI + sin(g.time * 9) * 0.1, 0.85);
    kulha(n, a);
    if (pul(n)) uriz(a, 'EarL');
    if (f === 'chrapi') vetev(a, 'Head', sin(t * 15) * 0.15, sin(t * 21) * 0.2, 0);
    if (f === 'saje') vetev(a, 'Neck', 0.12, sin(t * 30) * 0.03, 0, 0, 0, 0.15);
    if (f === 'hep') vetev(a, 'Neck', -0.75 * min(1, t * 1.8), sin(t * 40) * 0.05, 0);
  },
  rekv: {
    // two wet holes
    diry: {
      geo: q => {
        for (const s of [-1, 1]) (q.ico([s * 0.04, 0, 0], [0.036, 0.042, 0.014], lin(0x050304), W1, { d: 1 }), q.ico([s * 0.045, -0.04, 0.002], [0.012, 0.03, 0.01], lin(0x9fc04a)));
      },
      at(m, g, n, a, f, t) {
        naHlave(m, a, 0, 0.012, 0.158);
        m.scale.multiplyScalar(f === 'saje' ? 1.7 + sin(t * 25) * 0.1 : f === 'ucpan' ? 2 : 1);
      },
    },
    ...rany(0.73),
  },
  nes: {
    nos(g, e, q, dt, n) {
      // in up to the belt, the legs still run
      const k = min(1, q.t * 4),
        o = e.kind === 'owner';
      pred(n, (n.uf || 1.7) + (o ? 0.45 : 0.3) - 0.25 * k + sin(q.t * 23) * 0.05);
      e.pos.x = q.x0 + (A.x - q.x0) * k;
      e.pos.z = q.z0 + (A.z - q.z0) * k;
      e.yaw = n.yaw + PI;
      q.h = o ? 0.95 : 0.3;
      e.air = max(0, (n.uu || 1.4) - q.h) * k;
      q.rx = 1.5 * k;
      q.rz = sin(q.t * 15) * 0.25;
      e.v = 4; // running in the air
      if (q.t > 0.5) kaz(g, e, dt, 0.6);
    },
  },
  pustil: (g, e) => (ztrat(g, e, e.kind === 'owner' ? 'Head' : udy(e)[0], 2.6), ztrat(g, e, udy(e)[1], 4.5)),
  ud: {
    kych(g, n) {
      zvuk('bkych', n, 1.6);
      g.shake(0.8, g.me);
      if (n.a) n.a.sq = 0.5;
      pred(n, n.uf || 1.7);
      for (let i = 0; i < 80; i++) g.parts.add(A.x, n.pos.y + (n.uu || 1.4), A.z, sin(n.yaw + rnd(-0.4, 0.4)) * rnd(5, 17), rnd(-1, 5), cos(n.yaw + rnd(-0.4, 0.4)) * rnd(5, 17), { c: i % 2 ? [0.6, 0.78, 0.25] : [0.62, 0.03, 0.03], s: rnd(0.08, 0.2), g: 9, d: 1 });
      for (let i = 2; i < 8; i++) louze(g, n.pos.x + sin(n.yaw) * i + rnd(-1, 1), n.pos.z + cos(n.yaw) * i + rnd(-1, 1), 0.7);
    },
    dira: (g, n) => (zvuk('bkrk', n, 1), pred(n, n.uf || 1.7), strik(g, M.set(A.x, n.pos.y + 1.4, A.z), 40, 5)),
  },
  napul,
  // one sneeze too many
  smrt(g, n, t) {
    n.fat = t < 0.6 ? t * 4 : max(0, 2.4 - (t - 0.6) * 8);
    if (!n.sm) ((n.sm = 1), zvuk('bsaje', n, 1.2));
    if (t < 0.6) return;
    if (!n.sm2) ((n.sm2 = 1), mopsak.ud.kych(g, n), kusy(g, M.set(n.pos.x, n.pos.y + 1.6, n.pos.z), sin(n.yaw) * 9, cos(n.yaw) * 9, 2));
    if (n.a) {
      const k = min(1, (t - 0.6) / 0.85);
      n.hl ||= utrhni(g, n, 'Head');
      pred(n, 1.1 + k * 7);
      kde(n.hl, A.x, n.pos.y + 0.5 + 1.3 * (1 - k) + abs(sin(k * PI * 2)) * 1.6 * (1 - k * 0.5), A.z, k * 13, n.yaw, 0);
      strik(g, M.set(A.x, n.pos.y + 1, A.z), 3, 2);
      louze(g, A.x, A.z, 0.5);
    }
    pred(n, 0.75);
    for (let i = 0; i < 4; i++) g.parts.add(A.x, n.pos.y + 1.3, A.z, sin(n.yaw) * 1.5 + rnd(-1, 1), rnd(4, 7.5), cos(n.yaw) * 1.5 + rnd(-1, 1), { c: [0.62, 0.02, 0.02], s: 0.13, g: 12, d: 1 });
  },
};
const ucpi = (g, n) => ((n.x.pr = 1), (n.dech = 0), omraci(g, n, 3.2));

// ==================== KRYSÍ KRÁL: carried by those who will eat him ====================
const krysa = (q, x, z, y, s, i) => {
  const c = lin([0x6b6560, 0x554f4b, 0x7d746c][i % 3]),
    f = (a, b, d) => [x + (a * cos(y) + d * sin(y)) * s, b * s, z + (d * cos(y) - a * sin(y)) * s];
  q.ico(f(0, 0.17, 0), [0.13 * s, 0.13 * s, 0.13 * s], c, W1, { s: i });
  q.ico(f(0, 0.16, 0.16), [0.11 * s, 0.11 * s, 0.11 * s], c, W1, { s: i + 1 });
  q.tube([f(0, 0.19, 0.24), f(0, 0.16, 0.44)], [0.08 * s, 0.02 * s], c, W1, { n: 5 });
  for (const k of [-1, 1]) (q.ico(f(k * 0.07, 0.29, 0.22), 0.045 * s, lin(0xd98a80)), q.ico(f(k * 0.045, 0.23, 0.33), 0.017 * s, lin(0xff3020), W1, { m: [0, 0.8, 0] }));
  q.tube([f(0, 0.16, -0.12), f(0.08, 0.1, -0.32), f(-0.04, 0.14, -0.5)], [0.025 * s, 0.018 * s, 0.006 * s], lin(0xd98a80), W1, { n: 4 });
};
const hejno = {
  geo: q => {
    for (let i = 0; i < 13; i++) {
      const r = Math.sqrt(i / 13) * 1.05,
        a = i * 2.4;
      krysa(q, sin(a) * r, cos(a) * r, sin(i * 7) * 0.35, 1.25, i);
    }
  },
};
const kral = {
  klid: 4,
  jinak(g, n, dt, c) {
    nosici(g, n);
    if (!n.x.tr) return krouzi(g, n, dt, c, 6.5, 3);
    krouzi(g, n, dt, c, 6.5, 3.6);
    veze(g, n);
  },
  start(g, n, c) {
    nosici(g, n);
    if (!n.x.tr) return faze(g, n, 'svola');
    if (!c) return vypni(g, n, 1.5);
    faze(g, n, 'piska');
  },
  faze: {
    svola(g, n, dt, c, d, t) {
      n.v = 0;
      if (t < 1.1) return;
      n.nos = [];
      for (let i = 0; i < 4; i++) {
        const q = g.hony.dej(g, 'krysa', n.pos.x + (i % 2 ? 0.8 : -0.8), n.pos.z + (i < 2 ? 0.8 : -0.8), 0);
        if (!q) continue;
        delete q.x.st;
        q.gar = n; // mod/klobouk.js: whoever serves does nothing else
        n.nos.push(q);
      }
      n.x.tr = 1;
      vypni(g, n, 1.5);
    },
    piska(g, n, dt, c, d, t) {
      n.v = 0;
      n.face(c.pos.x, c.pos.z, dt, 4);
      veze(g, n);
      if (t < 1.05) return;
      n.x.hx = r2(n.pos.x + sin(n.yaw) * 2);
      n.x.hz = r2(n.pos.z + cos(n.yaw) * 2);
      n.hX = n.x.hx;
      n.hZ = n.x.hz;
      n.chN = pul(n) ? 2 : 1;
      faze(g, n, 'dav');
    },
    dav(g, n, dt, c, d, t) {
      n.v = 0;
      nosici(g, n);
      veze(g, n);
      // they run after him a little slower than he can
      const e = c && !c.nosi ? c : nej(g, { x: n.x.hx, z: n.x.hz }, 30, vol);
      if (!e || t > 5.5) return konecDavu(g, n);
      const x = e.pos.x - n.hX,
        z = e.pos.z - n.hZ,
        l = hyp(x, z) || 1,
        v = min(l, 6.6 * dt);
      n.hX += (x / l) * v;
      n.hZ += (z / l) * v;
      n.x.hx = r2(n.hX);
      n.x.hz = r2(n.hZ);
      if (l > 1 || !vol(g, e)) return;
      const a = Math.atan2(n.hX - n.pos.x, n.hZ - n.pos.z) + rnd(-0.6, 0.6);
      chyt(g, n, e, 'proud', 4.2, { a: r2(a), max: 9, tah: 1, bol: 1, vx: sin(a) * 7, vy: 7, vz: cos(a) * 7 });
      n.ci = null;
      if (--n.chN <= 0) konecDavu(g, n);
    },
  },
  konec(g, n) {
    delete n.x.hx;
    delete n.x.hz;
    if (n.mrt || n.klid) propust(g, n);
  },
  zmena(g, n, f) {
    if (f === 'piska' || f === 'svola') zvuk('bhouk', n, 0.8);
  },
  vidi(g, n, dt, f, t) {
    krvaci(g, n);
    n.trV = damp(n.trV || 0, n.x.tr ? 1 : 0, n.x.tr ? 5 : 14, dt);
    if (n.a) {
      n.a.air = 0.98 * n.trV + (n.x.tr ? abs(sin(g.time * 9)) * 0.06 : 0);
      if (n.x.tr && (n.a.actn !== 'sit' || n.a.actT > 8)) n.a.do('sit', 60);
      if (!n.x.tr && n.a.actn === 'sit') n.a.actn = null;
    }
    // strong ones
    if (n.x.tr) for (const q of g.npcs) if (q.a && q.o.k === 'krysa' && hyp(q.pos.x - n.pos.x, q.pos.z - n.pos.z) < 1.7) q.a.big = 2.1;
    if (f === 'dav') {
      n.hVx = damp(n.hVx ?? n.x.hx, n.x.hx ?? n.pos.x, 12, dt);
      n.hVz = damp(n.hVz ?? n.x.hz, n.x.hz ?? n.pos.z, 12, dt);
      if (every('bkp' + n.i, 0.12)) bum('pisk', { x: n.hVx, z: n.hVz }, 0.5);
      if (every('bkd' + n.i, 0.07)) g.parts.dust(n.hVx, n.hVz, 3, [0.45, 0.36, 0.25], 1.5);
    } else n.hVx = n.hVz = undefined;
  },
  poza(g, n, a, f, t) {
    if (f === 'smrt') {
      ['FR', 'BL', 'FL', 'Tail', 'BR', 'EarL', 'EarR', 'Head'].forEach((b, i) => t > 0.2 + i * 0.15 && uriz(a, b));
      return natoc(a, 0, 0, sin(t * 30) * 0.12 + t * 0.9, 0.3, 0, -t * 0.25, 0);
    }
    if (pul(n)) (uriz(a, 'EarL'), uriz(a, 'Tail2'), uriz(a, 'FR'));
    if (f === 'piska') vetev(a, 'Neck', -0.35, 0, 0);
  },
  rekv: {
    pohovka: {
      geo: q => {
        const c = lin(0xa8243a),
          t = lin(0x7a1626),
          z = lin(0xd9a21c);
        q.box([0, 0.12, 0], [1.7, 0.3, 2.1], t);
        q.box([0, 0.32, 0.1], [1.35, 0.18, 1.7], c);
        q.box([0, 0.75, -1.0], [1.75, 1.35, 0.3], c);
        for (const s of [-1, 1]) (q.box([s * 0.82, 0.45, 0], [0.26, 0.55, 2.0], c), q.tube([[s * 0.82, 0.72, -0.95], [s * 0.82, 0.72, 1.0]], 0.17, t, W1, { n: 7 }), q.ico([s * 0.8, 1.45, -1], 0.13, z));
        for (const s of [-0.45, 0, 0.45]) q.ico([s, 0.95, -0.83], [0.05, 0.05, 0.03], z);
      },
      at(m, g, n, a, f) {
        if (n.trV < 0.05) return false;
        const k = n.trV;
        m.position.set(n.pos.x, n.pos.y + 0.42 * k + abs(sin(g.time * 9)) * 0.06, n.pos.z);
        m.rotation.set(0, n.yaw, sin(g.time * 9) * 0.05 + (1 - k) * 0.7, 'YXZ');
        m.scale.setScalar(1);
      },
    },
    koruna: {
      geo: q => {
        q.tube([[0, 0, 0], [0, 0.05, 0]], 0.075, lin(0xffc62e), W1, { n: 8, cap1: false });
        for (let i = 0; i < 8; i++) q.tube([[sin(i * 0.785) * 0.072, 0.04, cos(i * 0.785) * 0.072], [sin(i * 0.785) * 0.085, 0.115, cos(i * 0.785) * 0.085]], [0.028, 0.004], lin(0xffc62e), W1, { n: 4 });
        q.ico([0, 0.03, 0.078], 0.016, lin(0xe5203c));
      },
      at(m, g, n, a, f, t) {
        if (f !== 'smrt') return naHlave(m, a, 0, 0.125, 0.0);
        const k = max(0, t - 1.25);
        naHlave(m, a, 0, 0.125, 0);
        m.position.y = max(n.pos.y + 0.05, m.position.y - k * 6);
      },
    },
    hejno: {
      ...hejno,
      at(m, g, n, a, f, t) {
        if (f === 'smrt') {
          m.position.set(n.pos.x, n.pos.y + abs(sin(t * 17)) * 0.25, n.pos.z);
          m.rotation.set(0, t * 5, 0);
          return void m.scale.setScalar(1 + sin(t * 20) * 0.1);
        }
        if (f !== 'dav' || n.hVx === undefined) return false;
        m.position.set(n.hVx, g.W.height(n.hVx, n.hVz) + abs(sin(g.time * 14)) * 0.12, n.hVz);
        m.rotation.set(sin(g.time * 14) * 0.08, Math.atan2(n.hVx - n.pos.x, n.hVz - n.pos.z), 0);
        m.scale.setScalar(1);
      },
    },
    ...rany(0.54),
  },
  nes: {
    proud(g, e, q, dt, n) {
      // over their heads, like at a concert, only that they nibble
      const v = min(1, q.t * 2) * 5.2;
      e.pos.x += sin(q.a) * v * dt;
      e.pos.z += cos(q.a) * v * dt;
      g.W.collide(e.pos, 0.5);
      if (g.W.dist(e.pos.x, e.pos.z) < 1.5) q.a += 2.5 * dt;
      e.yaw = q.a;
      const o = e.kind === 'owner';
      q.h = o ? 0.95 : 0.3;
      e.air = max(0, 0.72 - q.h) + 0;
      q.dy = (o ? -0.2 : 0.15) + abs(sin(q.t * 11)) * 0.14 + q.tr * 0.15;
      q.rx = -1.5;
      q.rz = sin(q.t * 8) * 0.2;
      if (q.t > 1 && !q.k1) ((q.k1 = 1), ztrat(g, e, udy(e)[1], 6), bum('krev', e.pos, 1));
      if (q.t > 2.4 && !q.k2) ((q.k2 = 1), ztrat(g, e, udy(e)[2], 5), bum('krev', e.pos, 1));
      if (every('bkh' + e.team.id, 0.25)) (bum('pisk', e.pos, 0.5), fx('hryz', { x: e.pos.x, z: e.pos.z, vol: 0.4 }));
      kaz(g, e, dt, 0.8);
    },
  },
  nesRekv: {
    proud: {
      ...hejno,
      at(m, g, e, q) {
        m.position.set(e.pos.x, e.pos.y + abs(sin(q.t * 14)) * 0.08, e.pos.z);
        m.rotation.set(sin(q.t * 14) * 0.06, q.a, 0);
        m.scale.setScalar(1.1);
      },
    },
  },
  ud: {
    pad(g, n) {
      zvuk('vybuch', n, 0.6);
      M.set(n.pos.x, n.pos.y + 0.5, n.pos.z);
      g.parts.burst(M, 40, [0.66, 0.14, 0.22], { v: 6, up: 5, s: 0.16 });
      g.shake(0.5, g.me);
    },
  },
  napul,
  // nobody pays them any more
  smrt(g, n, t) {
    if (n.a) n.a.air = max(0, n.a.air - 0.08);
    n.trV = max(0, (n.trV || 0) - 0.06);
    M.set(n.pos.x + rnd(-0.6, 0.6), n.pos.y + 0.7, n.pos.z + rnd(-0.6, 0.6));
    if (every('bks', 0.06)) (strik(g, M, 9, 4), louze(g, M.x, M.z, 0.6));
    if (every('bksz', 0.13)) (fx('hryz', { x: n.pos.x, z: n.pos.z }), bum('pisk', n.pos, 0.7));
  },
};
// who still carries him. With one left the throne is on the ground
function nosici(g, n) {
  if (!n.x.tr) return;
  n.nos = (n.nos || []).filter(q => !q.mrt && g.npcs.includes(q));
  if (n.nos.length > 1) return;
  propust(g, n);
  udal(g, n, 'pad');
  omraci(g, n, 3.4);
}
function propust(g, n) {
  delete n.x.tr;
  for (const q of n.nos || []) q.gar = q.klid = null;
  n.nos = [];
}
function veze(g, n) {
  const s = sin(n.yaw),
    c = cos(n.yaw);
  (n.nos || []).forEach((q, i) => {
    const a = i % 2 ? 0.75 : -0.75,
      b = i < 2 ? 0.95 : -0.95;
    q.pos.x = n.pos.x + s * b + c * a;
    q.pos.z = n.pos.z + c * b - s * a;
    q.yaw = n.yaw;
    q.v = max(n.v, 0.3);
    q.klid ||= { x: 0, z: 0, t: 1e9 }; // robots do not see through the trick with the carriers
    q.utk = 0;
  });
}
const konecDavu = (g, n) => (delete n.x.hx, delete n.x.hz, vypni(g, n));

// ==================== what flies out of the goat, and the gun in him ====================
const S = { st: [] };
export const krok = (g, dt) => {
  for (let i = S.st.length - 1; i >= 0; i--) {
    const q = S.st[i],
      k = (q.t += dt) / 0.48,
      x = q.x + (q.X - q.x) * k,
      y = q.y + (q.Y - q.y) * k + sin(k * PI) * 0.8,
      z = q.z + (q.Z - q.z) * k;
    for (let j = 0; j < 2; j++) g.parts.add(x + rnd(-0.08, 0.08), y, z + rnd(-0.08, 0.08), 0, 0, 0, { c: q.zpet ? [0.35, 0.35, 0.4] : j ? [0.45, 0.42, 0.1] : [0.55, 0.12, 0.06], s: 0.24, d: 0.22 });
    if (k < 1) continue;
    S.st.splice(i, 1);
    if (!q.zpet) (g.parts.burst(M.set(q.X, q.Y, q.Z), 22, [0.45, 0.4, 0.1], { v: 4, up: 4, s: 0.14 }), bum('krev', M, 0.5));
  }
  if (!SNEZ) return;
  const t = g.team0;
  if (g.time > SNEZ.t || (SNEZ.t - g.time > 1 && !g.npcBy(SNEZ.i))) {
    const z = SNEZ.z;
    SNEZ = null;
    if (t.owner.mine && t.guns.$a === z && !t.owner.x.ko) (g.setGun(z), bum('nabito', null, 0.7));
  } else if (t.gun === SNEZ.z) t.gun = null;
};
export const napoj = g => {
  const f = g.zbFire,
    s = g.setGun;
  g.zbFire = function (t, ...q) {
    if (SNEZ && t === g.team0 && t.guns.$a === SNEZ.z) return false;
    return f.call(this, t, ...q);
  };
  g.setGun = function (k, ...q) {
    return SNEZ && k === SNEZ.z ? undefined : s.call(this, k, ...q);
  };
};
export default { sef, vlak, kozel, usak, vlcice, dvojnice, mopsak, kral };
