// THE DOG'S ARMOURY. The same trigger as the owner's gun, and every crate that arms the owner has something in it for the dog:
// teeth that hold and tear, a steel jaw, a megaphone that throws charging bosses off balance, and beans. The cloud after the
// beans burns: the dog lays it, the owner shoots into it.
import * as T from 'three';
import { V3 } from '../actors.js';
import { toGeo, lin } from '../lp.js';
import { fx, sample, every } from '../audio.js';
import { flat } from '../zbrane/modely.js';
import { bum } from '../hony/zvuk.js';
import { uroven } from '../hony/zbrane.js';
import { HAVET } from './hony.js';
const hyp = Math.hypot,
  r2 = v => Math.round(v * 100) / 100,
  W1 = [[0, 1]];
// g = the gun from the same crate
export const PSI = {
  zuby: { i: '🦷', n: 'KOUSEJ', g: 'parkomat', dosah: 8, sila: 1, velky: 45 },
  chrup: { i: '🦈', n: 'DRTÍ', g: 'okurkovnice', dosah: 12, sila: 2.3, velky: 120 },
  hafomet: { i: '📢', n: 'ŘVI', g: 'knedlomet' },
  prdomet: { i: '💨', n: 'PRDNI', g: 'utopenec' },
};
export const PRO = Object.fromEntries(Object.entries(PSI).map(([k, d]) => [d.g, k])); // gun -> what the dog gets
const RADA = Object.keys(PSI);
let S;
const mam = (g, k) => k === 'zuby' || !!g.hasWeapon?.(PSI[k].g);
const sila = (g, k) => (PSI[k].sila || 1) * (1 + uroven(g, PSI[k].g) * 0.25);
const zije = n => n && n.a && !n.mrt && !n.x.pryc;
const boss = n => n.type === 'havet' && !!HAVET[n.o.k]?.boss;
const bere = n => zije(n) && !(n.zem > 0) && n.type !== 'vendor' && n.type !== 'statue' && !n.dk?.startsWith?.('vi_');
export const PMODEL = {
  chrup: q => {
    const s = lin(0xc9ced6),
      d = lin(0x6b727c);
    for (const v of [1, -1]) {
      const y = v * 0.09;
      q.tube([[-0.2, y, -0.12], [-0.19, y, 0.08], [0, y, 0.2], [0.19, y, 0.08], [0.2, y, -0.12]], 0.035, d, W1, { n: 6 });
      for (let i = -3; i <= 3; i++) q.tube([[i * 0.058, y, 0.19 - Math.abs(i) * 0.035], [i * 0.058, y - v * 0.1, 0.2 - Math.abs(i) * 0.035]], [0.03, 0.004], s, W1, { n: 5 });
    }
    for (const x of [-0.21, 0.21]) q.ico([x, 0, -0.13], 0.05, lin(0xd2281e), W1);
  },
  hafomet: q => {
    q.tube([[0, 0, -0.2], [0, 0, -0.05], [0, 0, 0.22], [0, 0, 0.27]], [0.055, 0.075, 0.2, 0.215], lin(0xf4f0e6), W1, { n: 12 });
    q.tube([[0, 0, 0.21], [0, 0, 0.28]], 0.222, lin(0xd2281e), W1, { n: 12 });
    q.tube([[0, 0, -0.27], [0, 0, -0.18]], 0.085, lin(0xd2281e), W1, { n: 10 });
    q.tube([[0, -0.07, -0.05], [0, -0.2, -0.07]], 0.028, lin(0x2a2a30), W1, { n: 6 });
  },
  prdomet: q => {
    q.tube([[0, -0.17, 0], [0, 0.17, 0]], 0.13, lin(0xc9ced6), W1, { n: 12 });
    q.tube([[0, -0.11, 0], [0, 0.11, 0]], 0.135, lin(0x2f7a3a), W1, { n: 12 });
    for (let i = 0; i < 5; i++) q.ico([Math.sin(i * 1.26) * 0.07, 0.19, Math.cos(i * 1.26) * 0.07], [0.045, 0.03, 0.035], lin(i % 2 ? 0x9a4a26 : 0xb86a3a), W1, { s: i });
    q.ico([0, 0, 0.135], [0.07, 0.055, 0.02], lin(0xffd23e), W1);
  },
};
const geo = k => ((S.geo ||= {})[k] ||= toGeo(PMODEL[k], 9));

// ---------- whom ----------
function cil(g, e, R) {
  const A = g.zb.oko(e, 0, 0, 60);
  let n = A.n && A.d < R ? A.n : null;
  if (n && n.team && (n !== e.team.owner || A.d > 5)) n = null;
  if (n && !n.team && !bere(n)) n = null;
  if (!n) {
    // right in front of the teeth
    let bd = 3.4;
    for (const q of g.npcs) {
      if (!zije(q) || (q.type !== 'havet' && q.type !== 'polda') || q.zem > 0) continue;
      const x = q.pos.x - e.pos.x,
        z = q.pos.z - e.pos.z,
        d = hyp(x, z) - (boss(q) ? 1 : 0);
      if (d < bd && (d < 1.2 || Math.cos(Math.atan2(x, z) - g.cam.yaw) > 0.2)) ((bd = d), (n = q));
    }
  }
  return { n, A };
}
const muze = e => !e.x.ko && !(e.down > 0) && !e.thr && !e.team.sp && !e.rag;
const trefa = (g, e, n, dmg, k, up, w = 0) => {
  const a = Math.atan2(n.pos.x - e.pos.x, n.pos.z - e.pos.z);
  g.zb.whack(n, { id: w || 'zuby', dmg: r2(dmg), vx: r2(Math.sin(a) * k), vy: up, vz: r2(Math.cos(a) * k), by: e });
};
const lup = (g, e) => {
  // on a leash one does not hunt: it comes undone by itself
  if (e.team.on) g.setLeash(e.team, false);
};
// ---------- the trigger ----------
function strel(g, e) {
  if (!muze(e) || g.mode || g.paused || g.tug || g.duel || g.ride || g.room) return;
  const k = S.k,
    M = sila(g, k);
  if (g.time < (S.cd || 0) || S.st) return;
  if (k === 'zuby' || k === 'chrup') {
    const { n } = cil(g, e, PSI[k].dosah);
    S.cd = g.time + 0.45;
    lup(g, e);
    if (n) S.st = { ph: 'skok', n, t: 0 };
    else {
      // teeth on nothing: at least a jump forward
      e.vx += Math.sin(g.cam.yaw) * 8;
      e.vz += Math.cos(g.cam.yaw) * 8;
      e.yaw = g.cam.yaw;
      S.cd = g.time + 0.7;
    }
    e.a.do('bark', 0.3);
    fx('chnap', { x: e.pos.x, z: e.pos.z, vol: 0.9 });
    return;
  }
  if (k === 'hafomet') {
    S.cd = g.time + 0.5;
    e.yaw = g.cam.yaw;
    const m = { k: 'zuby:rev', t: e.team.id, y: r2(g.cam.yaw), s: r2(M) };
    g.send(m);
    rev(g, m);
    for (const n of g.npcs) {
      if (!bere(n)) continue;
      const x = n.pos.x - e.pos.x,
        z = n.pos.z - e.pos.z,
        d = hyp(x, z);
      if (d > 12 || (d > 1.2 && Math.cos(Math.atan2(x, z) - g.cam.yaw) < 0.74)) continue;
      if (n.type === 'havet') trefa(g, e, n, 20 * M * (1 - d / 24), boss(n) ? 1 : 7, 3);
      else if (n.type === 'polda') trefa(g, e, n, 14, 5, 2);
    }
    return;
  }
  // beans
  if (S.fa < 1) return void (every('fazole', 0.6) && fx('chyba', { vol: 0.5 }));
  S.fa--;
  S.cd = g.time + 0.55;
  const A = g.zb.oko(e, 0, 0, 14),
    d = Math.max(3, Math.min(11, A.d)),
    y = A.yaw,
    m = { k: 'zuby:mrak', t: e.team.id, i: Math.random().toString(36).slice(2, 7), x: r2(e.pos.x + Math.sin(y) * d), z: r2(e.pos.z + Math.cos(y) * d), y: r2(y), s: r2(M) };
  g.send(m);
  mrak(g, m);
  // and it throws him the other way
  e.vx -= Math.sin(y) * 7;
  e.vz -= Math.cos(y) * 7;
  S.zad = { t: 0.55, y: y + Math.PI };
  g.shake(0.25, e);
}
const pes = (g, id) => g.teams.find(q => q.id === id)?.dog;
function rev(g, m) {
  const e = pes(g, m.t);
  if (!e || !e.a) return;
  e.a.do('bark', 0.45);
  sample('stek', { x: e.pos.x, z: e.pos.z, rate: 0.8 + Math.random() * 0.15, vol: 1 });
  bum('vybuch', e.pos, 0.16);
  for (let r = 1; r < 10; r += 1.5)
    for (let i = -3; i <= 3; i++) {
      const a = m.y + i * 0.2;
      g.parts.add(e.pos.x + Math.sin(a) * r * 0.5, e.pos.y + 0.6, e.pos.z + Math.cos(a) * r * 0.5, Math.sin(a) * 15, 0.2, Math.cos(a) * 15, { c: [1, 0.95, 0.8], s: 0.1, d: 0.3, glow: 0.8 });
    }
  g.shake(0.15, e);
  if (!g.simHost()) return;
  for (const n of g.npcs) {
    if (!zije(n) || n.type !== 'havet' || HAVET[n.o.k].ai === 'nic') continue;
    const x = n.pos.x - e.pos.x,
      z = n.pos.z - e.pos.z,
      d = hyp(x, z);
    if (d > 12 || (d > 1.2 && Math.cos(Math.atan2(x, z) - m.y) < 0.74)) continue;
    // whoever was just coming at us has forgotten why
    const bezel = n.run > 0 || n.sk;
    n.run = 0;
    n.sk = null;
    n.klid = null;
    if (!boss(n)) n.out = Math.max(n.out || 0, 0.35);
    else if (bezel && g.time > (n.hfT || 0)) {
      n.hfT = g.time + 5;
      n.x.toc = 1;
      n.out = 2;
    }
  }
}
function mrak(g, m) {
  const e = pes(g, m.t);
  S.mr.push({ ...m, l: 7, t: 0 });
  if (e && e.a) {
    const p = e.a.rear ? e.a.rear(V3()) : e.pos;
    for (let i = 0; i < 26; i++) {
      const v = 6 + Math.random() * 12;
      g.parts.add(p.x, p.y, p.z, Math.sin(m.y) * v + (Math.random() - 0.5) * 3, 0.5 + Math.random() * 1.6, Math.cos(m.y) * v + (Math.random() - 0.5) * 3, { c: [0.3, 0.52, 0.04], s: 0.2, grow: 0.9, drag: 2.6, d: 0.9 });
    }
  }
  fx('prd', { x: m.x, z: m.z, vol: 1, p: 0.7 });
  fx('prd', { x: m.x, z: m.z, vol: 1, at: 0.12 });
}
// fire in the cloud
function zapal(g, m) {
  const i = S.mr.findIndex(q => q.i === m.i);
  if (i < 0) return;
  const q = S.mr.splice(i, 1)[0],
    P = V3(q.x, g.W.height(q.x, q.z) + 0.8, q.z);
  bum('vybuch', P, 1.2);
  g.parts.burst(P, 90, [1, 0.6, 0.12], { v: 11, up: 8, s: 0.26, glow: 2 });
  g.parts.burst(P, 50, [0.6, 0.85, 0.2], { v: 8, up: 5, s: 0.3, glow: 0.8 });
  g.pop('BUM!', V3(P.x, P.y + 2, P.z), '#c8ff3e');
  g.shake(Math.max(0, 1 - g.me.dist(q) / 30), g.me);
  if (!g.simHost()) return;
  for (const n of g.npcs) {
    if (!zije(n) || n.type !== 'havet') continue;
    const x = n.pos.x - q.x,
      z = n.pos.z - q.z,
      d = hyp(x, z);
    if (d < 5.4) g.hony.ublizit(g, { i: n.i, d: r2(260 * q.s * (1 - d / 11)), vx: r2((x / (d || 1)) * 11), vy: 8, vz: r2((z / (d || 1)) * 11), t: q.t, a: 1, w: 2 });
  }
}
// ---------- holding on. Runs instead of the dog's own legs ----------
function konci(g, e, hod) {
  const q = S.st;
  S.st = null;
  S.cd = g.time + 0.4;
  if (!q || !hod || !zije(q.n)) return;
  if (q.ph === 'drzi') {
    const a = g.cam.yaw;
    g.zb.whack(q.n, { id: 'zuby', dmg: r2(34 * q.M), vx: r2(Math.sin(a) * 15), vy: 6, vz: r2(Math.cos(a) * 15), by: e });
    fx('svist', { x: e.pos.x, z: e.pos.z });
  }
}
function drzi(g, e, dt, md) {
  const q = S.st,
    n = q.n;
  q.t += dt;
  if (!muze(e) || !n.a || (n.team ? n.x.ko : !zije(n)) || g.room || g.ride) return (konci(g, e), false);
  const x = n.pos.x - e.pos.x,
    z = n.pos.z - e.pos.z,
    d = hyp(x, z) || 1;
  if (q.ph === 'toci') {
    const o = e.team.owner,
      a = g.time * 15;
    e.pos.set(o.pos.x + Math.sin(a) * 1.15, o.pos.y, o.pos.z + Math.cos(a) * 1.15);
    e.air = 0.9;
    e.yaw = a;
    o.yaw = a;
    o.in.m = 0;
    e.vx = e.vz = e.v = 0;
    if (every('toci', 0.22)) fx('svist', { x: e.pos.x, z: e.pos.z });
    if (q.t > 0.85) {
      q.ph = 'let';
      q.t = 0;
      q.x = e.pos.x;
      q.z = e.pos.z;
      q.T = Math.max(0.45, d / 30);
      g.pop('LETÍÍÍM!', V3(e.pos.x, e.pos.y + 2, e.pos.z), '#ffd23e');
      bum('vybuch', e.pos, 0.3);
    }
    return true;
  }
  if (q.ph === 'let') {
    const k = Math.min(1, q.t / q.T);
    e.pos.x = q.x + (n.pos.x - q.x) * k;
    e.pos.z = q.z + (n.pos.z - q.z) * k;
    e.pos.y = g.W.height(e.pos.x, e.pos.z);
    e.air = 0.9 + Math.sin(k * 3.14) * 2.6;
    e.yaw = Math.atan2(x, z);
    e.vx = e.vz = 0;
    g.parts.add(e.pos.x, e.pos.y + e.air + 0.4, e.pos.z, 0, 0, 0, { c: [1, 0.6, 0.15], s: 0.3, grow: 0.4, d: 0.4, glow: 1.6 });
    if (k < 1) return true;
    e.air = 0;
    const M = sila(g, S.k === 'chrup' || S.k === 'zuby' ? S.k : 'chrup');
    bum('vybuch', e.pos, 0.9);
    bum('zem', e.pos, 1);
    g.parts.dust(e.pos.x, e.pos.z, 26, [0.55, 0.46, 0.33], 3);
    g.shake(0.6, e);
    for (const m of g.npcs) if (bere(m) && m.type === 'havet' && hyp(m.pos.x - e.pos.x, m.pos.z - e.pos.z) < 3.8) trefa(g, e, m, (m === n ? 210 : 90) * M, 10, 7);
    if (boss(n)) {
      const m = { k: 'zuby:toc', i: n.i };
      g.send(m);
      toc(g, m);
    }
    konci(g, e);
    e.vy = 4;
    e.air = 0.2;
    return true;
  }
  if (q.ph === 'skok') {
    const v = Math.min(18 * dt, d),
      do_ = boss(n) ? 2 : 1.05;
    e.yaw = Math.atan2(x, z);
    e.pos.x += (x / d) * v;
    e.pos.z += (z / d) * v;
    g.W.collide(e.pos, 0.2);
    e.pos.y = g.W.height(e.pos.x, e.pos.z);
    e.vx = (x / d) * 9;
    e.vz = (z / d) * 9;
    e.v = e.sp = 12;
    e.run = 0;
    e.air = Math.sin(Math.min(1, q.t / 0.45) * 3.14) * 0.55;
    if (d > do_) {
      if (q.t > 1) konci(g, e);
      return true;
    }
    e.air = 0;
    const M = (q.M = sila(g, S.k));
    fx('hryz', { x: e.pos.x, z: e.pos.z, vol: 1 });
    bum('chcip', e.pos, 0.3);
    if (n.team) {
      // teeth in his own master
      konci(g, e);
      g.panicek.kousnut(n.team);
      return true;
    }
    if (n.type !== 'havet') {
      trefa(g, e, n, 45 * M, 8, 5);
      konci(g, e);
      return true;
    }
    trefa(g, e, n, 26 * M, 1, 1);
    if (n.o.k === 'hnizdo' || n.o.k === 'vrana') return (konci(g, e), true);
    q.ph = !boss(n) && HAVET[n.o.k].hp <= PSI[S.k].velky ? 'drzi' : 'visi';
    q.t = q.h = 0;
    q.y = e.yaw;
    return true;
  }
  if (q.ph === 'drzi') {
    // it hangs from his jaws and he shakes it
    md.call(g, e, dt);
    e.yaw += Math.cos(g.time * 26) * 0.55;
    if ((q.h -= dt) < 0) {
      q.h = 0.17;
      const m = { k: 'zuby:drz', i: n.i, t: e.team.id };
      g.send(m);
      drz(g, m);
      trefa(g, e, n, 11 * q.M, 0, 0.5);
      fx('hryz', { x: e.pos.x, z: e.pos.z, vol: 0.5 });
      g.shake(0.08, e);
    }
    if (!S.dn || q.t > 1.5) konci(g, e, 1);
    return true;
  }
  // hangs on something bigger than himself
  const r = (HAVET[n.o.k].o.l || 1) * 0.6,
    w = n.yaw + Math.sin(g.time * 13) * 0.4;
  e.pos.x = n.pos.x - Math.sin(w) * r;
  e.pos.z = n.pos.z - Math.cos(w) * r;
  g.W.collide(e.pos, 0.2);
  e.pos.y = g.W.height(e.pos.x, e.pos.z);
  e.yaw = Math.atan2(n.pos.x - e.pos.x, n.pos.z - e.pos.z);
  e.vx = e.vz = e.air = 0;
  e.run = 0;
  e.imu = g.time + 0.3;
  if ((q.h -= dt) < 0) {
    q.h = 0.25;
    trefa(g, e, n, 17 * q.M, 0, 0.5);
    fx('hryz', { x: e.pos.x, z: e.pos.z, vol: 0.6 });
    g.shake(0.1, e);
  }
  const dost = q.t > 2.2;
  if (dost) {
    // long enough: his head spins and the gun has its moment
    const m = { k: 'zuby:toc', i: n.i };
    g.send(m);
    toc(g, m);
  }
  if (dost || !S.dn) {
    e.vx = -Math.sin(e.yaw) * 9;
    e.vz = -Math.cos(e.yaw) * 9;
    e.vy = 3;
    e.air = 0.2;
    konci(g, e);
    S.cd = g.time + 0.8;
  }
  return true;
}
function drz(g, m) {
  const n = g.npcBy(m.i);
  if (n && g.simHost()) ((n.vPes = m.t), (n.vPesT = g.time + 0.4), (n.out = Math.max(n.out || 0, 0.45)), (n.klid = null));
}
function toc(g, m) {
  const n = g.npcBy(m.i);
  if (!n || !zije(n) || !g.simHost() || g.time < (n.ckT || 0) || n.x.pod) return;
  n.x.toc = 1;
  n.out = 2.8;
  n.run = 0;
  n.sk = null;
  n.ckT = g.time + 5;
}
function napoj(g) {
  S.hot = 1;
  const md = g.moveDog,
    { armHud, armOut, fireDown, fireUp } = g;
  g.moveDog = function (e, dt) {
    if (e === g.team0.dog && S.st && e.mine && drzi(g, e, dt, md)) return;
    if (S.zad && e === g.team0.dog) {
      md.call(this, e, dt);
      e.yaw = S.zad.y;
      if ((S.zad.t -= dt) < 0) S.zad = null;
      return;
    }
    return md.call(this, e, dt);
  };
  const ja = () => g.role === 'dog';
  g.armHud = t => {
    if (!ja()) return armHud(t);
    if (g.room || g.mode) return null;
    const d = PSI[S.k];
    return { i: d.i, n: d.n, keep: 1, ...(S.k === 'prdomet' ? { c: Math.floor(S.fa) } : {}) };
  };
  g.armOut = () => (ja() ? !g.room && !g.mode && !g.tug && !g.duel : armOut());
  g.fireDown = () => {
    if (!ja()) return fireDown();
    S.dn = 1;
    strel(g, g.team0.dog);
  };
  g.fireUp = () => {
    S.dn = 0;
    if (!ja()) return fireUp();
  };
}
export default {
  id: 'zuby',
  order: 96,
  init(g) {
    S = { k: 'zuby', mr: [], fa: 3, m: new Map(), dn: 0 };
    g.zuby = {
      S,
      mam: k => mam(g, k),
      vezmi(k) {
        if (!PSI[k] || !mam(g, k)) return;
        S.k = k;
        S.st = null;
        fx('klik', { vol: 0.5 });
      },
      geo,
      // the master takes him by the collar and the trousers, two turns and off he goes
      hod(n) {
        const e = g.team0.dog;
        if (S.st || !muze(e)) return;
        lup(g, e);
        S.st = { ph: 'toci', n, t: 0 };
        g.panicek.rekni(g, e.team.owner, 'hod');
      },
    };
  },
  leave() {
    S.mr.length = 0;
    S.st = null;
  },
  step(g, dt) {
    if (!S.hot) napoj(g);
    if (!g.ui.game || g.ride) return;
    const e = g.team0.dog;
    S.fa = Math.min(3, S.fa + dt / 3.2);
    if (g.role === 'dog') {
      S.A = g.zb.oko(e, 0, 0, 46);
      if (S.A.n && S.A.n.team) S.A.n = null;
      if (S.dn && S.k !== 'prdomet') strel(g, e);
      const w = RADA.indexOf(S.k);
      if ((e.x.pz || 0) !== w) w ? (e.x.pz = w) : delete e.x.pz;
    } else if (e.mine && e.ctl === 'bot') robot(g, e);
    // clouds
    for (let i = S.mr.length - 1; i >= 0; i--) {
      const q = S.mr[i];
      q.t += dt;
      // any shot of an owner that flies through lights it, nobody has to stand in it
      if (q.t > 0.35 && g.zb.shots.some(s => s.mine && s.by?.kind === 'owner' && hyp(s.x - q.x, s.z - q.z) < 3 && s.y < g.W.height(q.x, q.z) + 2.6)) {
        const m = { k: 'zuby:zap', i: q.i };
        g.send(m);
        zapal(g, m);
        continue;
      }
      if (q.t > q.l) {
        S.mr.splice(i, 1);
        continue;
      }
      if (hyp(q.x - g.cam.p.x, q.z - g.cam.p.z) < 60)
        for (let j = 0; j < 2; j++) {
          const a = Math.random() * 6.28,
            r = Math.sqrt(Math.random()) * 3.2 * Math.min(1, 0.3 + q.t * 2);
          g.parts.add(q.x + Math.sin(a) * r, g.W.height(q.x, q.z) + 0.2 + Math.random() * 1.3, q.z + Math.cos(a) * r, 0, 0.25, 0, { c: [0.2 + Math.random() * 0.12, 0.48, 0.03], s: 0.42, grow: 0.5, g: -0.1, drag: 0.5, d: 1.1 });
        }
      if (!g.simHost() || (q.h = (q.h || 0) - dt) > 0) continue;
      q.h = 0.5;
      for (const n of g.npcs) {
        if (!zije(n) || n.type !== 'havet' || hyp(n.pos.x - q.x, n.pos.z - q.z) > 3.6) continue;
        if (!boss(n) && HAVET[n.o.k].ai !== 'nic') n.out = Math.max(n.out || 0, 0.6);
        n.klid = null;
        g.hony.ublizit(g, { i: n.i, d: r2(6 * q.s), vx: 0, vy: 0, vz: 0, t: q.t, a: 0 });
      }
    }
    // what he wears on his face
    for (const t of g.teams) {
      const d = t.dog,
        k = RADA[d.x.pz || 0],
        o = S.m.get(d);
      if (o && (o.k !== k || !d.a || t.hid)) ((o.m.removeFromParent(), S.m.delete(d)));
      if (k === 'zuby' || !d.a || t.hid) continue;
      let q = S.m.get(d);
      if (!q) {
        S.m.set(d, (q = { k, m: new T.Mesh(geo(k), flat()) }));
        q.m.frustumCulled = false;
        g.scene.add(q.m);
      }
      const p = k === 'prdomet' ? d.a.rear(V3()) : d.a.mouth(V3()),
        s = Math.sin(d.a.yaw),
        c = Math.cos(d.a.yaw);
      q.m.visible = d.a.mesh.visible && !(d.a.mesh.material.uniforms.uFade?.value < 0.45);
      q.m.position.set(p.x + s * (k === 'hafomet' ? 0.22 : k === 'chrup' ? 0.06 : 0.12), p.y + (k === 'prdomet' ? 0.3 : 0), p.z + c * (k === 'hafomet' ? 0.22 : k === 'chrup' ? 0.06 : 0.12));
      q.m.rotation.set(0, d.a.yaw, 0);
      q.m.scale.setScalar(k === 'chrup' ? 0.8 : 0.95);
    }
  },
  host(g) {
    // the prey hangs where the mouth is
    for (const n of g.npcs) {
      if (!(n.vPesT > g.time) || !zije(n)) continue;
      const d = pes(g, n.vPes);
      if (!d) continue;
      n.pos.set(d.pos.x + Math.sin(d.yaw) * 0.85, d.pos.y, d.pos.z + Math.cos(d.yaw) * 0.85);
      n.yaw = d.yaw + 1.57;
      n.v = 0;
    }
  },
  msg: {
    rev: (g, m) => rev(g, m),
    mrak: (g, m) => mrak(g, m),
    zap: (g, m) => zapal(g, m),
    drz: (g, m) => drz(g, m),
    toc: (g, m) => toc(g, m),
  },
  on: {
    // a shot of an owner, or his burning breath, into a cloud
    hurt(o, g) {
      if (!S.mr.length || !o.n || !o.by || o.by.kind !== 'owner' || !(g.zb.WG[o.id] || o.id === 'piti')) return;
      const q = S.mr.find(q => q.t > 0.35 && hyp(o.n.pos.x - q.x, o.n.pos.z - q.z) < 4.2);
      if (!q) return;
      const m = { k: 'zuby:zap', i: q.i };
      g.send(m);
      zapal(g, m);
    },
  },
};
// a robot dog uses the same things, sparingly
function robot(g, e) {
  if (!every('psirob', 1) || !muze(e) || g.room || g.time < (S.rT || 0)) return;
  const l = g.npcs.filter(n => zije(n) && n.type === 'havet' && !n.klid && HAVET[n.o.k].ai !== 'nic' && e.dist(n) < 11),
    b = l.find(boss);
  if (!l.length) return;
  const n = b || l[0],
    y = Math.atan2(n.pos.x - e.pos.x, n.pos.z - e.pos.z);
  if (mam(g, 'prdomet') && (b || l.length > 2)) {
    S.rT = g.time + 13;
    const m = { k: 'zuby:mrak', t: e.team.id, i: Math.random().toString(36).slice(2, 7), x: r2(n.pos.x), z: r2(n.pos.z), y: r2(y), s: r2(sila(g, 'prdomet')) };
    g.send(m);
    mrak(g, m);
  } else if (mam(g, 'hafomet') && (l.length > 1 || (b && (b.run > 0 || b.sk)))) {
    S.rT = g.time + 5;
    const m = { k: 'zuby:rev', t: e.team.id, y: r2(y), s: r2(sila(g, 'hafomet')) };
    g.send(m);
    rev(g, m);
  }
}
