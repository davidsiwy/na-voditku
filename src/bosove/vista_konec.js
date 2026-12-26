// THE END OF THE SIX. Each dies of his own joke, in a second and a half, then the meat falls (mod/hony.js: konec). Runs on every phone.
//   start(g, n, f)  step(g, n, f, t, dt)  poza(g, n, a, f, t)   f = { t, x, z, yaw }
import * as T from 'three';
import { V3 } from '../actors.js';
import { toGeo, lin } from '../lp.js';
import { flat } from '../zbrane/modely.js';
import { fx } from '../audio.js';
import { bum } from '../hony/zvuk.js';
import { natoc } from './spolecne.js';
import { tvar, dil } from './vista_rez.js';
import { Q_, VINO } from './vista.js';
import { hyp, W1, rnd, cl, hl, krv, polit, strik, dym, jiskry, barva, vzem, vstan, every } from './vista_spol.js';
const A = V3(),
  O = new T.Object3D();
const mesh = (g, f, k) => ((k.K ||= []).push(f), g.scene.add(f), f);
export const KONEC = {
  // he bit it himself: skeleton, charcoal, ash
  kunak: {
    start: (g, n) => bum('v_elektro', n.pos, 1.4),
    step(g, n, f, t) {
      const a = n.a;
      if (t < 1.05) {
        const k = Math.sin(t * 42) > 0;
        tvar(a, k ? 'kostra' : null);
        barva(a, 0.02, 0.02, 0.04, k ? 0 : 0.96);
        dym(g, f.x, n.pos.y + 1, f.z, 0.1, 0.5, 2.2);
        if (every('ksm', 0.08)) (jiskry(g, f.x + rnd(-1, 1), n.pos.y + rnd(0.2, 1.8), f.z + rnd(-1, 1), 6), bum('v_elektro', n.pos, 1));
        return;
      }
      if (!f.p) {
        f.p = 1;
        barva(a, 1, 1, 1, 0);
        tvar(a, 'kostra');
        g.parts.burst(V3(f.x, n.pos.y + 0.9, f.z), 90, [0.05, 0.05, 0.05], { v: 5, up: 4, s: 0.2 });
        bum('v_kost', n.pos, 1.3);
      }
    },
    poza(g, n, a, f, t) {
      if (t < 1.05) return natoc(a, -0.4, Math.sin(t * 55) * 0.2, Math.sin(t * 47) * 0.16, 0.4, 0, 0.4 + Math.abs(Math.sin(t * 30)) * 0.3);
      const k = cl((t - 1.2) / 0.3);
      natoc(a, -0.4 + k * 0.7, 0, k * 0.5, 0.4, 0, 0.4 - 0.75 * k * k);
    },
  },
  // through the strings of his own racket: cubes
  srnak: {
    start(g, n, f) {
      const a = n.a,
        s = Math.sin(f.yaw),
        c = Math.cos(f.yaw);
      f.m = mesh(g, new T.InstancedMesh(toGeo(q => (q.box([0, 0, 0], [0.235, 0.235, 0.235], lin(0xb01c16)), q.box([0, 0.02, 0.122], [0.13, 0.05, 0.01], lin(0xf3ead2)), q.box([0.121, 0, 0], [0.01, 0.24, 0.24], lin(0x9a6238)), q.box([0, 0.121, 0], [0.24, 0.01, 0.24], lin(0x9a6238))), 5), flat(), 120), f);
      f.m.frustumCulled = false;
      f.m.visible = false;
      f.l = [];
      for (let i = 0; i < 4; i++) for (let j = 0; j < 5; j++) for (let k = 0; k < 6; k++) {
        const u = (i - 1.5) * 0.25,
          v = 1.0 + (j - 2) * 0.25,
          w = (k - 2.5) * 0.25;
        f.l.push({ x: f.x + c * u + s * w, y: n.pos.y + v, z: f.z - s * u + c * w, vx: rnd(-1.5, 1.5) + s * 1.4, vy: rnd(0, 2.5), vz: rnd(-1.5, 1.5) + c * 1.4, r: rnd(-6, 6) });
      }
      f.r = mesh(g, new T.Mesh(toGeo(q => {
        const P = i => [Math.sin(i * 0.5236) * 1.1, Math.cos(i * 0.5236) * 1.35, 0];
        for (let i = 0; i < 12; i++) q.tube([P(i), P(i + 1)], 0.1, lin(0xe5402c), W1, { n: 6 });
        for (let i = -4; i <= 4; i++) (q.box([i * 0.23, 0, 0], [0.03, 2.4 - Math.abs(i) * 0.22, 0.03], lin(0xf4f2ec)), q.box([0, i * 0.26, 0], [2.0 - Math.abs(i) * 0.2, 0.03, 0.03], lin(0xf4f2ec)));
        q.tube([[0, -1.35, 0], [0, -2.4, 0]], 0.12, lin(0x2a2a30), W1, { n: 6 });
      }, 6), flat()), f);
      f.r.frustumCulled = false;
      bum('v_raketa', n.pos, 1.3);
    },
    step(g, n, f, t, dt) {
      const k = hl((t - 0.12) / 0.38),
        s = Math.sin(f.yaw),
        c = Math.cos(f.yaw),
        l = 2.6 - 5 * k;
      f.r.position.set(f.x + s * l, n.pos.y + 1.35, f.z + c * l);
      f.r.rotation.set(0, f.yaw, 0);
      f.r.visible = t < 0.75;
      if (t < 0.32) return;
      if (!f.p) {
        f.p = 1;
        tvar(n.a, 'nic');
        f.m.visible = true;
        krv(g, f.x, n.pos.y + 1, f.z, 1.2, -s * 7, -c * 7);
        bum('v_slap', n.pos, 1.3);
        bum('v_kost', n.pos, 1);
      }
      // for a moment he still stands there, neatly diced
      const jo = t > 0.72;
      f.l.forEach((q, i) => {
        if (jo) {
          q.vy -= 12 * dt;
          q.x += q.vx * dt;
          q.y += q.vy * dt;
          q.z += q.vz * dt;
          const y = g.W.height(q.x, q.z) + 0.12;
          if (q.y < y) ((q.y = y), (q.vy *= -0.3), (q.vx *= 0.7), (q.vz *= 0.7), (q.r *= 0.5));
        }
        const e = 1 + 0.12 * cl((t - 0.32) * 4);
        O.position.set(f.x + (q.x - f.x) * (jo ? 1 : e), q.y, f.z + (q.z - f.z) * (jo ? 1 : e));
        O.rotation.set(jo ? q.r * (t - 0.72) : 0, f.yaw, jo ? q.r * 0.6 * (t - 0.72) : 0);
        O.scale.setScalar(1);
        O.updateMatrix();
        f.m.setMatrixAt(i, O.matrix);
      });
      f.m.instanceMatrix.needsUpdate = true;
    },
  },
  // hole in one: his own head
  krtak: {
    start(g, n, f) {
      n.dx = f.x + Math.sin(f.yaw) * 3.4;
      n.dz = f.z + Math.cos(f.yaw) * 3.4;
      f.v = mesh(g, new T.Mesh(toGeo(q => (q.tube([[0, 0, 0], [0, 2.6, 0]], 0.03, lin(0xf4f2ec), W1, { n: 5 }), q.tri([0, 2.6, 0], [0, 1.9, 0], [0.85, 2.25, 0], lin(0xd2281e), W1), q.tri([0, 2.6, 0], [0.85, 2.25, 0], [0, 1.9, 0], lin(0xd2281e), W1), q.tube([[0, 0.02, 0], [0, 0.06, 0]], 0.75, lin(0x0a0606), W1, { n: 12, cap1: true })), 8), flat()), f);
      f.v.frustumCulled = false;
      vzem(g, f.v, n.dx, n.dz, 0, f.yaw);
      bum('golf', n.pos, 1.3);
    },
    step(g, n, f, t) {
      const a = n.a;
      if (t < 0.12) return;
      if (!f.h) {
        tvar(a, 'bezhlavy');
        f.h = mesh(g, dil(g, a, 'hlava'), f);
        krv(g, f.x, n.pos.y + 1.7, f.z, 1, Math.sin(f.yaw) * 4, Math.cos(f.yaw) * 4);
        bum('v_kost', n.pos, 1.3);
      }
      const k = cl((t - 0.12) / 0.95),
        h = a.rig.wp[a.ix.Head];
      A.copy(h).lerp(O.position.set(n.dx, g.W.height(n.dx, n.dz) - 0.2, n.dz), k);
      A.y += Math.sin(k * 3.14) * 2.6;
      if (k >= 1) {
        A.y -= (t - 1.07) * 6;
        if (!f.p) ((f.p = 1), fx('plop', { x: n.dx, z: n.dz, vol: 1 }), bum('kasa', null, 0.6), g.pop('HOLE IN ONE', V3(n.dx, n.pos.y + 3.2, n.dz), '#ffd23e'));
      }
      Q_(f.h, h, A, Math.cos(f.yaw), -Math.sin(f.yaw), t * 13);
      f.h.visible = t < 1.35;
      for (let i = 0; i < 2; i++) strik(g, h, Math.sin(t * 9) * 1.2, 5.5, Math.cos(t * 9) * 1.2, 2, 0.16);
    },
    poza: (g, n, a, f, t) => (vstan(a, 1), natoc)(a, hl((t - 0.95) / 0.5) * 1.1, 0, Math.sin(t * 12) * 0.08, 0.2),
  },
  // pressed to the last drop
  liskac: {
    start(g, n, f) {
      f.d = mesh(g, new T.Mesh(toGeo(q => {
        q.tube([[0, 0, 0], [0, 0.22, 0]], 1.1, lin(0x8a5a2e), W1, { n: 12, cap0: true, cap1: true });
        q.tube([[0, 0.2, 0], [0, 3.4, 0]], 0.13, lin(0x9aa0a6), W1, { n: 7 });
        q.tube([[-0.9, 3.3, 0], [0.9, 3.3, 0]], 0.09, lin(0x55595f), W1, { n: 6, cap0: true, cap1: true });
      }, 9), flat()), f);
      f.d.frustumCulled = false;
      fx('vrz', { x: f.x, z: f.z, vol: 1 });
    },
    step(g, n, f, t) {
      const k = hl((t - 0.1) / 1.0),
        y = 2.6 - 2.05 * k;
      n.a.sq = 0;
      f.k = k;
      f.d.position.set(f.x, n.pos.y + y, f.z);
      f.d.rotation.y = t * 7;
      if (t > 0.35) for (let i = 0; i < 5; i++) {
        const u = rnd(0, 6.28);
        g.parts.add(f.x + Math.sin(u) * 1.15, n.pos.y + 0.9, f.z + Math.cos(u) * 1.15, Math.sin(u) * (2 + 3 * k), 2 + 4 * k, Math.cos(u) * (2 + 3 * k), { c: i % 2 ? VINO : [0.7, 0.02, 0.02], s: 0.18, g: 9, d: 0.9 });
      }
      if (every('lkk', 0.3)) (bum('v_slap', n.pos, 1), bum('v_kost', n.pos, 0.6), krv(g, f.x, n.pos.y + 0.9, f.z, 0.7));
    },
    poza(g, n, a, f, t) {
      vstan(a, 1);
      const y0 = a.pos.y,
        k = 1 - 0.86 * (f.k || 0);
      // squeezed bone by bone
      for (let i = 0; i < a.rig.n; i++) {
        const p = a.rig.wp[i];
        p.y = y0 + 0.5 + (p.y - y0) * k * 0.8;
        p.x = a.pos.x + (p.x - a.pos.x) * (1 - 0.35 * (f.k || 0));
        p.z = a.pos.z + (p.z - a.pos.z) * (1 - 0.35 * (f.k || 0));
        a.rig.s[i].y = Math.max(0.2, k);
      }
    },
  },
  // felled
  bobrak: {
    start(g, n, f) {
      f.d = mesh(g, new T.Mesh(toGeo(q => {
        q.tube([[-4.2, 0, 0], [-1.5, 0, 0], [1.5, 0, 0], [4.2, 0, 0]], [0.3, 0.38, 0.42, 0.44], lin(0x6a4a2c), W1, { n: 9, cap0: true, cap1: true });
        q.ico([-4.4, 0, 0], [0.6, 0.9, 0.9], lin(0x4a7a2c), W1, { wob: 0.2 });
      }, 10), flat()), f);
      f.d.frustumCulled = false;
      n.kx = undefined;
      bum('v_praska', n.pos, 1.3);
    },
    step(g, n, f, t) {
      const a = n.a,
        k = cl(t / 0.42),
        s = Math.sin(f.yaw),
        c = Math.cos(f.yaw);
      f.d.position.set(f.x, n.pos.y + 0.35 + 7 * (1 - k * k), f.z);
      f.d.rotation.set(0, f.yaw, (1 - k) * 0.5, 'YXZ');
      if (k < 1) return;
      if (!f.p) {
        f.p = 1;
        tvar(a, 'predek');
        f.z2 = mesh(g, dil(g, a, 'zadek'), f);
        krv(g, f.x, n.pos.y + 0.7, f.z, 1.6);
        bum('v_kost', n.pos, 1.4);
        bum('zem', n.pos, 1.3);
        g.shake(0.6 * cl(1 - hyp(g.me.pos.x - f.x, g.me.pos.z - f.z) / 25), g.me);
      }
      // the front half has not noticed yet and gnaws on
      const l = hl((t - 0.42) / 0.8);
      f.l = l;
      if (every('bkh', 0.16)) bum('v_hlod', n.pos, 0.8);
      const h = a.rig.wp[a.ix.Hips];
      A.set(f.x - s * (1.1 + l * 0.5), n.pos.y + 0.45, f.z - c * (1.1 + l * 0.5));
      Q_(f.z2, h, A, s, c, 1.35 * l);
      strik(g, O.position.set(f.x + s * (0.5 + l), n.pos.y + 0.7, f.z + c * (0.5 + l)), -s * 3, 1.5, -c * 3, 2, 0.14);
      strik(g, O.position.set(f.x - s * 0.6, n.pos.y + 0.6, f.z - c * 0.6), s * 3, 1.5, c * 3, 2, 0.14);
    },
    poza: (g, n, a, f, t) => f.p && natoc(a, 0.12 + Math.sin(t * 30) * 0.1, 0, 0, 0.3, 0, -0.1, 0.35 + 1.1 * (f.l || 0)),
  },
  // done: red, round, whistling, everywhere
  parnik: {
    start(g, n) {
      n.bezR = null;
      bum('v_pisk', n.pos, 1.3);
    },
    step(g, n, f, t) {
      const a = n.a,
        k = hl(t / 1.35);
      tvar(a, 'puchyre');
      a.fat = 3.2 * k;
      a.face.bulge = 1;
      barva(a, 1, 0.12, 0.05, 0.35 + 0.5 * k + Math.sin(t * 40) * 0.1 * k);
      for (const s of [-1, 1]) g.parts.add(f.x + Math.cos(f.yaw) * s * 0.4, n.pos.y + 2 + k * 0.4, f.z - Math.sin(f.yaw) * s * 0.4, Math.cos(f.yaw) * s * (3 + 5 * k), 1.5, -Math.sin(f.yaw) * s * (3 + 5 * k), { c: [0.97, 0.97, 1], s: 0.14, grow: 0.3, g: -0.5, drag: 1.5, d: 0.5 });
      if (t > 1.42 && !f.p) {
        f.p = 1;
        tvar(a, 'nic');
        for (let i = 0; i < 3; i++) krv(g, f.x + rnd(-1, 1), n.pos.y + 1 + i * 0.5, f.z + rnd(-1, 1), 2.4);
        bum('vybuch', n.pos, 1.2);
        g.parts.burst(V3(f.x, n.pos.y + 1, f.z), 70, [0.97, 0.97, 1], { v: 8, up: 5, s: 0.22 });
        // somebody nearby gets it all
        const d = hyp(g.me.pos.x - f.x, g.me.pos.z - f.z);
        g.shake(cl(1 - d / 25), g.me);
        if (d < 11) polit(g, g.me, 0.9 * (1 - d / 14));
      }
    },
    poza: (g, n, a, f, t) => (vstan(a, 1), natoc)(a, 0, Math.sin(t * 50) * 0.06, Math.sin(t * 43) * 0.07, 0.4),
  },
};
