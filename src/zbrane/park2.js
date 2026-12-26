// Parukářka, weapons three and four: rolls that call pigeons, and the little keg who thinks you are his mum.
// Here is also the stand where the rest of the crew's weapons wait.
import * as T from 'three';
import { V3, clamp, damp, wrap } from '../actors.js';
import { fx, sample, every } from '../audio.js';
import { lin, toGeo } from '../lp.js';
import { weapon, WEAPONS, hyp, stOf, r2, own, small } from './jadro.js';
import { part, group, flat } from './modely.js';

const TX = {
  pozor: ['Ty jsou pro holuby.', 'Holoubci, tady pán má hlad.'],
  shora: ['Odtamtud je vidět hospoda.', 'Příště k oknu, prosím.', 'Oni mě chtěli do hnízda.'],
  pena: ['Já si říkal o malý.', 'To je dobře vychlazený.', 'Míru máte, to jo.'],
  drobky: 'Rozmačkal se mi rohlík.',
};
const UP_H = 4.6, // how high pigeons carry
  CARRY = 5.2; // and how long
const w1 = V3(),
  w2 = V3();
const mix = (a, b, k) => a + (b - a) * k;

export function park2(g, Z) {
  const said = {};
  const sayOnce = (n, list) => {
    const l = list.filter(t => !said[t]);
    if (!l.length || !n.a) return;
    said[l[0]] = 1;
    Z.later(1.4, () => n.a && n.say(l[0], { force: 1 }));
  };

  // ============================================================ rolls and pigeons
  // One rule: pigeons take whoever has crumbs on him. They do not ask who bought the roll.
  const NB = 10; // birds for one person
  let flock = null;
  const makeFlock = () => {
    const src = g.pigeons && g.pigeons.m;
    if (!src) return null;
    const N = NB * 3,
      geo = src.geometry.clone(),
      fly = new Float32Array(N).fill(1);
    geo.setAttribute('iFly', new T.InstancedBufferAttribute(fly, 1));
    const m = new T.InstancedMesh(geo, src.material, N);
    m.frustumCulled = false;
    m.layers.enable(2);
    m.count = 0;
    g.scene.add(m);
    return { m, w: [] }; // w: who is being visited, { n, k 0..1 arrival, out }
  };
  const M = new T.Matrix4(),
    Q = new T.Quaternion(),
    E = new T.Euler(),
    S1 = V3(1.5, 1.5, 1.5);
  // the birds are drawn on every phone from the flag x.zp of the body
  const flockStep = dt => {
    flock ||= makeFlock();
    if (!flock) return;
    const W = flock.w;
    for (const l of [g.npcs, g.ents])
      for (const n of l)
        if (n.x.zp && n.a && W.length < 3 && !W.some(q => q.n === n)) {
          W.push({ n, k: 0, x: n.pos.x, z: n.pos.z, y: 0 });
          sample('tlesk', { x: n.pos.x, z: n.pos.z, vol: 0.6, rate: 1.8, dur: 1.6 });
        }
    let c = 0;
    for (let i = W.length - 1; i >= 0; i--) {
      const q = W[i],
        n = q.n,
        on = n.x.zp && n.a;
      q.k = on ? Math.min(1, q.k + dt / 0.9) : q.k - dt / 1.6;
      if (q.k <= 0 && !on) {
        W.splice(i, 1);
        continue;
      }
      if (on) {
        q.x = n.pos.x;
        q.z = n.pos.z;
        q.y = n.pos.y + (n.air || n.x.za || 0) + (small(n) ? 0.75 : 1.75);
        if (every('zbtl' + i, 0.7)) sample('tlesk', { x: q.x, z: q.z, vol: 0.25, rate: 2.1, dur: 0.5 });
      }
      const far = (1 - q.k) ** 2;
      for (let j = 0; j < NB; j++) {
        const a = (j / NB) * 6.283 + g.time * (j % 2 ? 1.3 : 0.9) * (on ? 1 : 0.2),
          r = 0.34 + (j % 3) * 0.13 + far * 9,
          y = q.y + 0.12 + (j % 3) * 0.13 + Math.sin(g.time * 9 + j * 2) * 0.06 + far * 7;
        Q.setFromEuler(E.set(-0.25, a + (on ? 3.14 + Math.sin(j) * 0.6 : 0), 0, 'YXZ'));
        flock.m.setMatrixAt(c++, M.compose(w1.set(q.x + Math.sin(a) * r, y, q.z + Math.cos(a) * r), Q, S1));
      }
      // whoever hangs there holds on to them
      const A = n.a;
      if (on && A.kind === 'biped') {
        Z.hookArms(A);
        A.zbArms = a => {
          if (!n.x.zp) return void (a.zbArms = null);
          for (const s of ['L', 'R']) {
            Z.at(a, s === 'L' ? 0.2 : -0.2, 1.78 + Math.sin(g.time * 8 + (s === 'L' ? 0 : 2)) * 0.05, 0.05, w2);
            Z.reach(a, s, w2, 1);
          }
        };
      }
    }
    flock.m.count = c;
    flock.m.visible = c > 0;
    if (c) flock.m.instanceMatrix.needsUpdate = true;
  };

  // They come, take him up and away, and in the end they drop him. A player steers a little: a bird goes where he leans.
  Z.defEff('holubi', (g, n, o) => {
    if (n.x.zp || n.x.zs || n.ov || n.ovz || n.x.ko || n.carried) return;
    const heavy = n.type === 'boss' || (n.def?.belly || 0) > 1.4 || (n.fat || 0) > 0.8,
      H = heavy ? 1.3 : UP_H,
      dx = Math.sin(o.y || 0),
      dz = Math.cos(o.y || 0);
    let s = 0,
      h = 0,
      v = 0,
      drop = 0;
    n.x.zp = 1;
    n.zbPust = 0;
    n.down = 0;
    const step = (n, dt) => {
      s += dt;
      if (n.x.zs || n.x.ko) return end(n), false;
      if (n.zbPust || s > 1.1 + (heavy ? 2.4 : CARRY)) {
        if (!drop) {
          drop = 1;
          delete n.x.zp;
        }
      }
      n.v = 0;
      if (s < 1.1) {
        // he looks up. He could still run, but nobody ever does
        if (!n.team) return true;
        n.vx = n.vz = 0;
        return true;
      }
      if (!drop) h = damp(h, H + Math.sin(g.time * 5) * 0.18, 1.5, dt);
      else {
        v -= 12 * dt;
        h += v * dt;
      }
      let vx = dx * 3.4,
        vz = dz * 3.4;
      if (n.team && n.in && n.in.m > 0.2) {
        vx = vx * 0.35 + n.in.x * 3.2;
        vz = vz * 0.35 + n.in.z * 3.2;
      }
      n.pos.x += vx * dt;
      n.pos.z += vz * dt;
      n.vx = vx;
      n.vz = vz;
      g.W.collide(n.pos, 0.35, h > 1.4 ? 9 : 0);
      n.pos.y = g.W.height(n.pos.x, n.pos.z);
      if (h > 0) {
        if (n.team) n.air = h;
        else n.x.za = r2(h);
        return true;
      }
      end(n);
      Z.fly(n, vx * 0.8, 2.6, vz * 0.8);
      fx('bum', { x: n.pos.x, z: n.pos.z, vol: 1 });
      if (!n.team) sayOnce(n, TX.shora);
      return false;
    };
    const end = n => {
      delete n.x.zp;
      delete n.x.za;
      n.vy = 0;
      if (n.team) ((n.air = 0), (n.ovz = null));
      else n.ov = null;
    };
    if (n.team) n.ovz = step;
    else n.ov = step;
  });
  Z.defEff('pust', (g, n) => (n.zbPust = 1));
  // a bark from below and they let go
  Z.barkBirds = e => {
    for (const l of [g.npcs, g.ents]) for (const n of l) if (n.x.zp && n !== e && hyp(n.pos.x - e.pos.x, n.pos.z - e.pos.z) < 8) Z.apply(n, 'pust');
  };
  const crumbs = (n, yaw, by) => {
    g.parts.burst(w1.set(n.pos.x, n.pos.y + (small(n) ? 0.6 : 1.5), n.pos.z), 14, [0.9, 0.72, 0.4], { v: 1.6, up: 1.6, s: 0.022, d: 1 });
    fx('prask', { x: n.pos.x, z: n.pos.z, vol: 0.35 });
    if (n.type === 'vendor') return;
    if (n.type === 'potvora') Z.whack(n, { id: 'rohlik', dmg: 14, vx: Math.sin(yaw), vz: Math.cos(yaw), by });
    else {
      g.emit('trefa', { by, n, id: 'rohlik' });
      if (by && by.team === g.team0 && !n.team) g.crime?.(0.3, 'zbran', n.pos);
      Z.apply(n, 'holubi', { y: r2(yaw) });
    }
  };
  const bagMesh = () => part('pytel');
  weapon('rohlik', {
    i: '🥐',
    act: 'DROBKY',
    range: 14,
    cd: 0.9,
    ammo: 6,
    aim: { dog: 1, skip: n => n.x.zp },
    back: [0.24, -0.26, -0.08, 0, 0.4, 0.05, 0.9],
    dogBack: [0.1, 0.1, -0.2, 1.4, 0, 0, 0.9],
    mesh: () => {
      const m = group(bagMesh(), part('rohlik'));
      return m;
    },
    show: (g, t) => ({ c: t.ammo.rohlik || 0 }),
    empty(g, t) {
      if (t.ammo.rohlik > 0) return false;
      if (every('zbprr', 0.6)) fx('svist', { vol: 0.3 });
      return true;
    },
    fire(g, e, A, st) {
      const t = e.team;
      t.ammo.rohlik = (t.ammo.rohlik || 0) - 1;
      st.sw = 0.001;
      Z.sayW(t, 'rohlik', 'sw');
      g.shootAt(e, 'rohlik', A, { sp: 13, up: 0.25 });
      fx('svist', { x: e.pos.x, z: e.pos.z });
      g.sendTeam(t);
    },
    step(g, t, st, dt) {
      if (st.sw > 0 && (st.sw += dt) > 0.45) st.sw = 0;
    },
    msg: {
      sw: (g, t) => (stOf(t, 'rohlik').sw = 0.001),
    },
    carry(g, t, m) {
      m.children[1].visible = false;
    },
    pose(g, t, a, m, st) {
      const k = st.sw > 0 ? Math.sin(clamp(st.sw / 0.45) * Math.PI) : 0;
      Z.twist(a, -0.15 + k * 0.5);
      Z.at(a, 0.2, 0.92, 0.26, w1);
      Z.reach(a, 'L', w1);
      m.position.copy(w1);
      m.position.y -= 0.12;
      Z.turn(a, m, 0, 0.3, 0);
      Z.at(a, -0.24, 1.05 + k * 0.5, 0.28 + k * 0.22, w2);
      Z.reach(a, 'R', w2);
      const r = m.children[1];
      r.visible = (t.ammo.rohlik || 0) > 0 && !(st.sw > 0);
      r.position.copy(m.worldToLocal(w2));
    },
  });
  g.defShot('rohlik', {
    mesh: () => {
      const m = part('rohlik');
      m.scale.setScalar(1.3);
      return m;
    },
    r: 0.22,
    g: 9,
    spin: 15,
    hit(g, q, n) {
      crumbs(n, Math.atan2(q.vx, q.vz), q.by);
      return true;
    },
  });
  // rolls in the pocket do not like falls (at most once in a while, it must stay a surprise)
  Z.onFall = e => {
    const t = e.team;
    if (!t || e.kind !== 'owner' || !e.mine || t.guns.$a !== 'rohlik' || !(t.ammo.rohlik > 0) || e.x.zp || g.time < (Z.crT || 0)) return;
    Z.crT = g.time + 70;
    t.ammo.rohlik--;
    Z.later(1.6, () => {
      if (e.down > 0.8 || e.ov || e.x.ko) return;
      if (!said[TX.drobky]) ((said[TX.drobky] = 1), g.bubble(e, TX.drobky, { force: 1 }));
      e.down = 0;
      crumbs(e, e.yaw, null);
    });
  };

  // ---------- where the rolls are: at the feet of paní Holubová, and she sees everything that is in front of her
  const B = (Z.pytel = { m: null, x: 0, z: 0, t: 0 });
  const lady = () => g.npcs.find(n => n.type === 'holub');
  Z.park2On = () => {
    B.m && B.m.removeFromParent();
    B.m = null;
    if ((g.isl || 'park') !== 'park') return;
    const n = lady();
    if (!n) return;
    const y = n.o.yaw ?? n.yaw;
    // behind her back
    B.x = n.home.x - Math.sin(y) * 1.15;
    B.z = n.home.z - Math.cos(y) * 1.15;
    B.m = bagMesh();
    B.m.scale.setScalar(1.6);
    B.m.position.set(B.x, g.W.height(B.x, B.z), B.z);
    g.scene.add(B.m);
    stand();
  };
  // she turns towards the owner who stands near and talks, so he is the one who can lead her eyes away from the bag
  const watch = n => {
    n.zbY ??= n.o.yaw ?? n.yaw;
    let b = null,
      bd = 4.2;
    for (const e of g.ents) {
      const d = hyp(e.pos.x - n.pos.x, e.pos.z - n.pos.z) - (e.kind === 'owner' ? 1.2 : 0);
      if (d < bd && !e.x.zp && !(e.down > 0)) ((bd = d), (b = e));
    }
    const y = b ? Math.atan2(b.pos.x - n.pos.x, b.pos.z - n.pos.z) : n.zbY;
    n.o.yaw = n.yaw + wrap(y - n.yaw); // her own legs turn her there
  };
  const sees = (n, e) => n.down <= 0 && Math.abs(wrap(Math.atan2(e.pos.x - n.pos.x, e.pos.z - n.pos.z) - n.yaw)) < 1.15;
  Z.acts.push((g, e) => {
    const n = lady(),
      t = e.team;
    if (!B.m || !B.m.visible || !n || e.down > 0 || e.x.zp || hyp(e.pos.x - B.x, e.pos.z - B.z) > 1.4) return null;
    if (t.guns.$a === 'rohlik' && (t.ammo.rohlik || 0) >= 6) return null;
    if (e.kind === 'dog' && e.x.zt) return null;
    return {
      i: '🥐',
      n: e.kind === 'dog' ? 'ČMAJZNOUT' : 'VZÍT',
      pri: 6,
      f() {
        if (sees(n, e)) {
          // she does not shout. She only throws a few crumbs, and the holoubci do the rest
          if (n.a) n.a.play('wave', { dur: 0.7 });
          if (every('zbhol', 8)) n.say(TX.pozor, { force: 1 });
          Z.later(0.35, () => crumbs(e, Math.atan2(e.pos.x - n.pos.x, e.pos.z - n.pos.z), null));
          return;
        }
        t.ammo.rohlik = 6;
        fx(e.kind === 'dog' ? 'kousnuti' : 'klik', { x: e.pos.x, z: e.pos.z });
        Z.pytT(30);
        g.send({ k: 'zbrane:py' });
        g.giveWeapon('rohlik');
        g.sendTeam(t);
      },
    };
  });
  Z.pytT = s => (B.t = s); // she brings another bag after a while

  // ============================================================ the little keg
  // One rule: whatever shakes him wants out. And he always holds on to his mum.
  const kegMesh = () => {
    const m = group(part('soudek'), part('soudekPipa'), part('soudekOko'), part('soudekOko'), part('soudekRuka'), part('soudekRuka'), part('soudekNoha'), part('soudekNoha')),
      c = m.children;
    c[1].position.set(0, -0.06, 0.15);
    c[2].position.set(0.055, 0.075, 0.145);
    c[3].position.set(-0.055, 0.075, 0.145);
    c[4].position.set(0.15, 0.02, 0.04);
    c[4].rotation.y = 0.35;
    c[5].position.set(-0.15, 0.02, 0.04);
    c[5].rotation.y = -0.35;
    c[6].position.set(0.07, -0.15, 0.02);
    c[7].position.set(-0.07, -0.15, 0.02);
    return m;
  };
  const prOf = t => t.owner.x.zk || 0; // pressure 0..10, seen by everybody
  const kegLive = (m, p, spray) => {
    const c = m.children,
      k = p / 10,
      s = 1 + k * 0.16 + (k > 0.5 || spray ? Math.sin(g.time * 38) * 0.035 * k : 0);
    c[0].scale.set(s, 1 + k * 0.05, s);
    const b = 1 + k * 0.55;
    c[2].scale.setScalar(b);
    c[3].scale.setScalar(b);
    for (const i of [6, 7]) c[i].rotation.x = Math.sin(g.time * (4 + p) + i * 3.1) * (0.25 + k * 0.4);
  };
  Z.keg = kegMesh;
  const shake = (t, k) => {
    const st = stOf(t, 'soudek');
    st.p = clamp((st.p ?? 0.25) + k);
  };
  weapon('soudek', {
    i: '🛢️',
    act: 'STŘÍK',
    range: 8,
    cone: 30,
    cd: 0.25,
    hold: 1,
    aim: { dog: 1 },
    back: [0, 0.02, -0.27, 0, 0, 0, 1],
    dogBack: [0, -0.02, -0.26, 1.35, 0, 0, 0.95],
    mesh: kegMesh,
    fire(g, e, A, st) {
      st.on = 1;
      st.pow = st.p ?? 0.25;
      if ((st.p ?? 0.25) < 0.07) {
        // nobody shook him: a small burp and an apologetic look
        fx('krk', { x: e.pos.x, z: e.pos.z, vol: 0.5 });
        st.on = 0;
        return;
      }
      e.x.zj = 1;
      if (st.pow > 0.85) {
        // too much of a good thing: mum goes the other way
        const s = Math.sin(A.yaw),
          c = Math.cos(A.yaw);
        st.back = 1;
        Z.later(0.35, () => {
          if (e.down > 0 || !(st.p > 0.2)) return;
          delete e.x.zj;
          st.on = 0;
          st.p = 0;
          fx('start', { x: e.pos.x, z: e.pos.z, vol: 1 });
          Z.fly(e, -s * 8, 4.2, -c * 8);
        });
      }
    },
    held(g, e, st) {
      if (st.on && e.in.m > 0.1) return;
      if (st.on && Z.A && Z.A.n) e.yaw += wrap(Z.A.yaw - e.yaw) * 0.2;
    },
    up(g, e, st) {
      st.on = 0;
      delete e.x.zj;
    },
    away(g, t, st) {
      st.on = 0;
      delete t.owner.x.zj;
    },
    step(g, t, st, dt) {
      const e = t.owner;
      if (e.mine) {
        st.p ??= 0.25;
        // running, being dragged and falling shakes him
        const drag = e.a.mode === 'drag',
          sp = e.sp || 0;
        st.p = clamp(st.p + dt * (0.012 + (drag ? 0.5 : sp > 4.5 ? 0.075 : 0)));
        if (e.down > 0 && !st.dn) st.p = clamp(st.p + 0.35);
        st.dn = e.down > 0;
        const j = st.on && e.down <= 0 && t.gun === 'soudek' && st.p > 0;
        if (e.x.zj && !j) delete e.x.zj;
        if (j) {
          st.p = Math.max(0, st.p - dt * 0.3);
          if (st.p <= 0) st.on = 0;
          t.zbSm = g.time + 25;
          const s = Math.sin(e.yaw),
            c = Math.cos(e.yaw),
            R = 4.5 + st.pow * 3.5;
          e.vx -= s * dt * 9; // he slides back on his heels
          e.vz -= c * dt * 9;
          if (every('zbpe' + t.id, 0.12))
            for (const l of [g.npcs, g.ents])
              for (const n of l) {
                if (n === e || !n.a || n.type === 'vendor') continue;
                const dx = n.pos.x - e.pos.x,
                  dz = n.pos.z - e.pos.z,
                  d = hyp(dx, dz);
                if (d > R || d < 0.2 || Math.abs(wrap(Math.atan2(dx, dz) - e.yaw)) > 0.3) continue;
                const k = 1 - (d / R) * 0.5;
                if (n.type === 'potvora') {
                  if (!(n.zbPn > g.time)) ((n.zbPn = g.time + 0.5), Z.whack(n, { id: 'soudek', dmg: 8, vx: s * 3, vz: c * 3, by: e }));
                } else if (!n.team && !(n.down > 0) && !(n.zbPn > g.time)) {
                  n.zbPn = g.time + 1.2;
                  Z.whack(n, { id: 'soudek', dmg: 6, vx: s * 7 * k, vz: c * 7 * k, by: e });
                  if (!small(n)) sayOnce(n, TX.pena);
                } else Z.apply(n, 'pena', { x: r2(s * k * 2.4), z: r2(c * k * 2.4) });
              }
        }
        const p = Math.round(st.p * 10);
        if (p !== e.x.zk) p ? (e.x.zk = p) : delete e.x.zk;
      }
      if (e.x.zj && e.dist(g.cam.p) < 60) jet(t, e);
    },
    carry(g, t, m, st, dt, dog) {
      kegLive(m, prOf(t), 0);
      const c = m.children;
      if (!dog) m.rotateY(Math.PI); // he looks forward over her shoulder
      // arms around the neck
      c[4].rotation.set(-0.5, dog ? 0.2 : 0.1, 0);
      c[5].rotation.set(-0.5, dog ? -0.2 : -0.1, 0);
      if (!dog) m.rotateY(Math.PI);
    },
    pose(g, t, a, m, st) {
      const j = t.owner.x.zj,
        y = 0.98 + (j ? Math.sin(g.time * 47) * 0.012 : 0);
      Z.at(a, 0, y, 0.36, m.position);
      Z.turn(a, m, j ? 0.12 : 0, 0, Math.sin(g.time * 3) * 0.05);
      Z.at(a, 0.17, y + 0.02, 0.33, w1);
      Z.reach(a, 'L', w1);
      Z.at(a, -0.17, y - 0.04, 0.33, w2);
      Z.reach(a, 'R', w2);
      kegLive(m, prOf(t), j);
      m.children[4].rotation.set(-0.3 - (j ? 0.7 : 0), 0.6, 0);
      m.children[5].rotation.set(-0.3 - (j ? 0.7 : 0), -0.6, 0);
    },
  });
  // foam: a pushed player slides, on his own phone
  Z.defEff('pena', (g, n, o) => {
    n.vx = (n.vx || 0) + o.x;
    n.vz = (n.vz || 0) + o.z;
    if (n.team && !(n.down > 0) && hyp(n.vx, n.vz) > 7) g.fall(n, 1.2, 0, 0);
  });
  const jet = (t, e) => {
    const s = Math.sin(e.yaw),
      c = Math.cos(e.yaw),
      x = e.pos.x + s * 0.62,
      y = e.pos.y + (e.air || 0) + 0.93,
      z = e.pos.z + c * 0.62;
    for (let i = 0; i < 2; i++) {
      const r = () => (Math.random() - 0.5) * 1.5;
      g.parts.add(x, y, z, s * 10 + r(), 2.2 + r() * 0.6, c * 10 + r(), { c: i ? [1, 0.98, 0.9] : [0.98, 0.8, 0.35], s: 0.06, grow: 0.16, g: 7, d: 0.75 });
    }
    if (every('zbps' + t.id, 0.16)) fx('svist', { x, z, vol: 0.5 });
    if (every('zbpd' + t.id, 0.35)) g.decals.add(x + s * 4.5, z + c * 4.5, 1, [1, 0.98, 0.9], 0.5, 9);
  };
  // the dog jumps on the keg: it is the fastest way to shake him, and he laughs
  Z.acts.push((g, e) => {
    const t = e.team,
      o = t.owner;
    if (e.kind !== 'dog' || t.guns.$a !== 'soudek' || prOf(t) >= 10 || e.down > 0 || e.x.zt || e.dist(o) > 1.9 || o.down > 0 || o.x.zj) return null;
    return {
      i: '🫨',
      n: 'ZATŘÁST',
      pri: 4,
      f() {
        e.a.do('shake', 0.45);
        fx('boing', { x: o.pos.x, z: o.pos.z, vol: 0.4 });
        if (o.mine) shake(t, 0.2);
        else Z.sayW(t, 'soudek', 'sh');
      },
    };
  });
  WEAPONS.soudek.msg = { sh: (g, t) => t.owner.mine && shake(t, 0.2) };
  // the whole meadow smells of beer: a glass calls nobody for a while
  const cink = g.cink;
  g.cink = function (t) {
    cink.call(this, t);
    if ((t.zbSm || 0) > g.time) {
      t.dog.call = 0;
      if (every('zbsn', 4)) t.dog.a.do('sniff', 1.6);
    }
  };

  // ---------- how he comes: the big keg is beaten, and somebody small has been standing behind him all the time
  Z.defItem('soudek', {
    mesh: kegMesh,
    step(g, q, dt) {
      const t = g.teams.find(t => t.id === q.d.t),
        o = t && t.owner;
      kegLive(q.m, 1, 0);
      if (!o) return;
      const d = hyp(o.pos.x - q.x, o.pos.z - q.z),
        a = Math.atan2(o.pos.x - q.x, o.pos.z - q.z);
      let hop = 0;
      // first he only looks. Then he understands who his mum is
      if (q.t > 2 && d > 0.6) {
        const sp = Math.min(4.6, 1.4 + d * 0.5) * dt;
        q.x += Math.sin(a) * sp;
        q.z += Math.cos(a) * sp;
        hop = Math.abs(Math.sin(g.time * 11));
        if (hop < 0.12 && every('zbtap', 0.2)) fx('bongo', { x: q.x, z: q.z, vol: 0.25, p: 1.6 });
      }
      q.m.position.set(q.x, g.W.height(q.x, q.z) + 0.17 + hop * 0.09, q.z);
      q.m.rotation.set(0, a, hop * 0.2 * (Math.floor((g.time * 11) / Math.PI) % 2 ? 1 : -1), 'YXZ');
      if (d < 0.75 && q.t > 2.4 && o.mine && t === g.team0 && Z.take(q)) {
        fx('kvik', { x: q.x, z: q.z });
        fx('boing', { x: q.x, z: q.z });
        g.giveWeapon('soudek', 1);
        shake(t, 0.3);
      }
    },
  });
  Z.onPotvora = o => {
    if (o.k !== 'sud' || o.t !== g.team0 || own(g).soudek || Z.items.some(q => q.k === 'soudek')) return;
    const x = o.n?.pos?.x ?? g.me.pos.x,
      z = o.n?.pos?.z ?? g.me.pos.z;
    Z.later(2.5, () => Z.put('soudek', x + 0.6, z + 0.4, { t: g.team0.id }));
  };

  // ============================================================ the stand: weapons nobody carries now
  const SA = [];
  const stand = () => {
    for (const s of SA) s.m.removeFromParent();
    SA.length = 0;
    const place = (x0, z0) => {
      for (let r = 0; r < 9; r += 0.7)
        for (let i = 0; i < 14; i++) {
          const a = i * 0.449 + r,
            x = x0 + Math.sin(a) * r,
            z = z0 + Math.cos(a) * r;
          if (g.W.dist(x, z) > 0.7 && !g.W.near(x, z, 0.8, []).length && hyp(x - Z.tub.x, z - Z.tub.z) > 2.2) return [x, z];
        }
    };
    const L = g.npcs.find(n => n.type === 'vendor' && n.o.shop === 'parky2'),
      h = g.W.poi('hospoda');
    for (const p of [L && place(L.home.x + Math.sin(L.o.yaw + 1.7) * 3, L.home.z + Math.cos(L.o.yaw + 1.7) * 3), h && place(h.x, h.z)]) {
      if (!p) continue;
      const m = group(
        new T.Mesh(
          (stand.g ||= toGeo(q => {
            const a = lin(0x9a6430);
            q.loft([[0, 0.2], [0.18, 0.25], [0.36, 0.25], [0.52, 0.21]].map(([y, r]) => ({ p: [0, y, 0], r: [r, r] })), { n: 10, col: (i, k) => (k % 2 ? a : lin(0x7d4f26)), cap0: true, cap1: true, c1: lin(0x2a1a10), wob: 0.02 });
            for (const y of [0.1, 0.42]) q.tube(Array.from({ length: 13 }, (_, i) => [Math.sin((i / 12) * 6.283) * 0.245, y, Math.cos((i / 12) * 6.283) * 0.245]), 0.012, lin(0x6b7078), [[0, 1]], { n: 4, ref: [0, 1, 0] });
          }, 9)),
          flat(),
        ),
      );
      m.children[0].layers.enable(2);
      m.position.set(p[0], g.W.height(p[0], p[1]), p[1]);
      g.scene.add(m);
      SA.push({ x: p[0], z: p[1], m, k: '' });
    }
  };
  const rest = t => Object.keys(own(g)).filter(k => WEAPONS[k] && t.guns.$a !== k && t.guns.$b !== k);
  const TILT = { kapr: [-1.2, 0.5], hak: [-1.35, -0.4], rohlik: [0, 0.3], soudek: [0, 0] };
  const standStep = () => {
    const l = rest(g.team0),
      key = l.join();
    for (const s of SA) {
      const d = hyp(s.x - g.cam.p.x, s.z - g.cam.p.z);
      s.m.visible = d < 60 && Object.keys(own(g)).length > 2;
      if (!s.m.visible || s.k === key) continue;
      s.k = key;
      while (s.m.children.length > 1) s.m.remove(s.m.children[1]);
      l.forEach((id, i) => {
        const m = WEAPONS[id].mesh(g, 0),
          [rx, rz] = TILT[id] || [-1.2, 0.2];
        m.position.set((i - (l.length - 1) / 2) * 0.16, id === 'soudek' ? 0.72 : 0.5, 0);
        m.rotation.set(rx, i * 2, rz, 'YXZ');
        if (id === 'hak') m.children[1].visible = false;
        s.m.add(m);
      });
    }
  };
  const takeRest = t => {
    const id = rest(t)[0];
    if (!id) return;
    if (t.gun) g.setGun(null);
    if (!t.guns.$a) t.guns.$a = id;
    else if (!t.guns.$b) ((t.guns.$b = t.guns.$a), (t.guns.$a = id));
    else {
      // the one in the hands goes to the end of the row
      const o = own(g),
        was = t.guns.$a;
      delete o[was];
      o[was] = 1;
      t.guns.$a = id;
    }
    fx('klik');
    Z.sel = 'own';
    if (g.role !== 'dog') g.setGun(id);
    g.sendTeam(t);
    g.save();
  };
  Z.acts.push((g, e) => {
    const t = e.team;
    if (e.kind !== 'owner' || e.down > 0 || !SA.length) return null;
    if (SA.some(s => s.m.visible && hyp(s.x - e.pos.x, s.z - e.pos.z) < 1.4)) {
      const id = rest(t)[0];
      if (id) return { i: WEAPONS[id].i, n: 'VYMĚNIT', pri: 5, f: () => takeRest(t) };
    }
    // the spare one rides on the dog: he stands next to you and there is nothing else to do
    if (t.guns.$b && WEAPONS[t.guns.$b] && e.mine && g.role !== 'dog' && !e.x.zc && e.dist(t.dog) < 1.7 && (e.sp || 0) < 0.6 && !t.dog.x.ko)
      return {
        i: WEAPONS[t.guns.$b].i,
        n: 'PROHODIT',
        pri: 3,
        f() {
          Z.sel = 'own';
          [t.guns.$a, t.guns.$b] = [t.guns.$b, t.guns.$a];
          g.setGun(t.guns.$a);
          fx('klik');
          g.sendTeam(t);
        },
      };
    return null;
  });

  // ============================================================ robots and every frame
  Z.botPark2 = (g, e, dt) => {
    const t = e.team,
      o = t.owner,
      n = lady();
    if (e.down > 0 || e.ovz || e.ov || t.sp) return false;
    // an owner who holds paní Holubová in talk gets a hint of help: the dog sneaks to the bag from behind
    if (e.kind === 'dog' && n && B.m && B.m.visible && !own(g).rohlik && o.ctl === 'me' && hyp(o.pos.x - n.pos.x, o.pos.z - n.pos.z) < 2.6 && (o.sp || 0) < 0.6) {
      e.zbR = (e.zbR || 0) + dt;
      if (e.zbR < 1.4) return false;
      if (g.steer(e, B.x, B.z, 0.45, dt, false, 1.1)) {
        e.in.m = 0;
        if (!sees(n, e) && every('zbrob', 1)) {
          t.ammo.rohlik = 6;
          fx('kousnuti', { x: e.pos.x, z: e.pos.z });
          Z.pytT(30);
          g.giveWeapon('rohlik');
        }
      }
      return true;
    }
    // a robot owner talks to her from the front while the dog sneaks behind
    if (e.kind === 'owner' && n && B.m && B.m.visible && !own(g).rohlik && t.dog.ctl === 'me' && t.dog.dist(n) < 6) {
      const y = n.zbY ?? n.yaw;
      if (g.steer(e, n.home.x + Math.sin(y) * 1.5, n.home.z + Math.cos(y) * 1.5, 0.8, dt, false, 0.5)) e.in.m = 0;
      return true;
    }
    e.zbR = 0;
    if (e.kind === 'dog' && t.guns.$a === 'soudek' && t.gun === 'soudek' && prOf(t) < 5 && !o.x.zj && (o.sp || 0) < 1 && o.ctl === 'me' && e.dist(o) < 6) {
      if (g.steer(e, o.pos.x, o.pos.z, 0.7, dt, false, 1.4) && every('zbkeg', 0.8)) {
        e.a.do('shake', 0.45);
        shake(t, 0.15);
      }
      return true;
    }
    return false;
  };
  Z.park2Step = dt => {
    flockStep(dt);
    standStep();
    if (B.t > 0) B.t -= dt;
    if (B.m) B.m.visible = !(B.t > 0) && hyp(B.x - g.cam.p.x, B.z - g.cam.p.z) < 60;
    const n = lady();
    if (n && g.simHost() && n.down <= 0) watch(n);
  };
  // Lojza sells sausages in rolls: with every sale some are left over
  Z.onSell = o => {
    const t = o.t;
    if (t === g.team0 && own(g).rohlik) t.ammo.rohlik = Math.min(6, (t.ammo.rohlik || 0) + 2);
  };
}
