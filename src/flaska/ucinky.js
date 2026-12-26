// WHAT A BOTTLE DOES TO A BEAST. Counted by the host, drawn by every phone from the flags in n.x:
// oh burns, vt swollen, ab already split, mr frozen. n.x.cn is what its meat is multiplied by.
import { V3, damp } from '../actors.js';
import { fx } from '../audio.js';
import { bum } from '../hony/zvuk.js';
import { NASOB } from '../hony/arzenal.js';
import { HAVET } from '../mod/hony.js';
import { LAHVE, led } from './veci.js';
const hyp = Math.hypot,
  r2 = v => Math.round(v * 100) / 100,
  zuby = m => m.b || m.id === 'zuby' || m.id === 'pes';
const S = { led: new Map() };
export const jde = n => n && n.type === 'havet' && !n.mrt && n.o.k !== 'vrana' && !/^dvoj/.test(n.o.k);
const cena = (n, k) => (n.x.cn = r2((n.x.cn || 1) * k));
const vseho = (g, m) => (g.send(m), videt(g, m));

// t = pair that gets the money
export function efekt(g, n, k, t) {
  if (!jde(n) || !LAHVE[k]) return false;
  const H = HAVET[n.o.k],
    B = H.boss,
    x = n.x,
    F = (n.fl ||= {});
  if (H.ai === 'nic' && k !== 'rum') return false;
  F.t = t;
  F.nov = g.time + 0.35;
  if (!B) ((n.klid = null), (n.hpK = n.hp));
  if (n.on) ((n.on = null), delete x.na);
  n.run = 0;
  n.sk = null;
  if (k === 'pivo') {
    if (B && g.time < (F.piT || 0)) return true;
    F.piT = g.time + 6;
    vzhuru(g, n, 9);
    F.r2 = g.time + 0.5;
  } else if (k === 'rum') {
    roztaj(n);
    x.oh = 1;
    F.oh = g.time + 4;
    F.ohT = g.time + 0.4;
    if (!B && !F.gr && H.ai !== 'nic') ((F.gr = 1), cena(n, 1.5));
  } else if (k === 'slivka') {
    if (B) F.vt = g.time + 6;
    else if (!x.vt) {
      n.hp *= 2;
      n.hpM *= 2;
      cena(n, 3);
    }
    x.vt = 1;
  } else if (k === 'absint') {
    if (B) {
      // he sees two of everybody and does not know which one to hit
      if (g.time > (F.abT || 0)) ((x.toc = 1), (n.out = 2.4), (F.abT = g.time + 8));
    } else if (!x.ab) rozpul(g, n);
  } else if (k === 'vodka') {
    delete x.oh;
    x.mr = 1;
    F.mr = g.time + (B ? 1.8 : 3);
    F.vz = n.rag && !B ? 1 : 0;
    F.visi = g.time + 0.5;
    n.out = Math.max(n.out || 0, B ? 1.8 : 3);
    n.v = 0;
  }
  vseho(g, { k: 'flaska:uc', i: n.i, p: k, x: r2(n.pos.x), z: r2(n.pos.z), c: B ? 0 : x.cn || 0 });
  return true;
}
const roztaj = n => {
  if (!n.x.mr) return;
  delete n.x.mr;
  n.out = Math.min(n.out || 0, 0.2);
};
function vzhuru(g, n, v) {
  vseho(g, { k: 'flaska:rih', i: n.i, x: r2(n.pos.x), z: r2(n.pos.z) });
  if (n.a) g.launch(n, Math.sin(n.yaw) * 0.6, v, Math.cos(n.yaw) * 0.6, { hold: 0.2 });
}
// one becomes two, half as strong and just as expensive
function rozpul(g, n) {
  const s = Math.cos(n.yaw),
    c = -Math.sin(n.yaw);
  let q = null;
  for (const k of [1.1, -1.1, 2]) if (!q) q = g.hony.dej(g, n.o.k, n.pos.x + s * k, n.pos.z + c * k);
  if (!q) return;
  n.x.ab = 1;
  n.hp = Math.max(1, n.hp / 2);
  n.hpM /= 2;
  q.hp = n.hp;
  q.hpM = n.hpM;
  q.x = { ...n.x };
  delete q.x.na;
  q.fl = { ...n.fl };
  q.yaw = n.yaw;
  q.out = Math.max(0.5, n.out || 0);
  n.out = Math.max(0.5, n.out || 0);
  if (n.rag) {
    if (!q.a) q.make();
    q.a.air = n.air || 0;
    g.launch(q, s * 3, 6, c * 3);
    g.launch(n, -s * 3, 6, -c * 3);
  }
}
// teeth in the ice, or the ice on the ground
function roztrist(g, n, t, vz) {
  const B = HAVET[n.o.k].boss;
  n.fl.mr = 0;
  roztaj(n);
  vseho(g, { k: 'flaska:tri', i: n.i, x: r2(n.pos.x), z: r2(n.pos.z), y: r2(n.air || 0) });
  if (!B) cena(n, 2);
  g.hony.ublizit(g, { i: n.i, d: B ? n.hpM * 0.12 : 1e6, vx: 0, vy: 3, vz: 0, t, a: vz ? 1 : 0, id: 'led' });
}
NASOB.push((g, n, m) => {
  if (m.fl && jde(n)) {
    // the hit that carries a bottle changes him, it does not kill him
    if (!efekt(g, n, m.fl, m.t) || HAVET[n.o.k].boss) return 1;
    return Math.min(1, (n.hp * 0.2) / Math.max(1, m.d * (n.x.toc ? 3 : 1)));
  }
  const F = n.fl;
  if (!F) return 1;
  if (n.x.mr && zuby(m) && g.time > F.nov) {
    roztrist(g, n, m.t, F.vz);
    return 1;
  }
  if (HAVET[n.o.k].boss) return n.x.vt ? 1.5 : 1;
  return g.time < F.nov && m.id !== 'led' && m.id !== 'hori' ? 0.1 : 1;
});
export function host(g) {
  for (const n of g.npcs) {
    if (n.type !== 'havet' || n.mrt) continue;
    const x = n.x;
    if (!n.fl) {
      // somebody else was the host a moment ago
      if (!(x.oh || x.mr)) continue;
      n.fl = { t: g.team0.id, oh: g.time + 2, mr: g.time + 1, ohT: 0 };
    }
    const F = n.fl;
    if (F.r2 && g.time > F.r2) {
      F.r2 = 0;
      if (n.rag) vzhuru(g, n, 5);
    }
    if (x.oh) {
      if (g.time > F.oh) delete x.oh;
      else if (g.time > F.ohT) {
        F.ohT = g.time + 0.4;
        g.hony.ublizit(g, { i: n.i, d: r2(Math.max(12, n.hpM * (HAVET[n.o.k].boss ? 0.012 : 0.05))), vx: 0, vy: 1, vz: 0, t: F.t, a: n.rag ? 1 : 0, id: 'hori' });
        if (n.mrt) continue;
      }
    }
    if (x.vt && F.vt && g.time > F.vt) ((F.vt = 0), delete x.vt);
    if (x.mr) {
      if (F.vz && g.time > F.visi + 0.1 && (!n.rag || n.rag.bn > 0)) roztrist(g, n, F.t, 1);
      else if (!F.vz && g.time > F.mr) roztaj(n);
    }
  }
}
// ---------- everybody sees ----------
const P = V3();
const misto = (g, m, y = 0.6) => {
  const n = g.npcBy(m.i);
  return n && n.a ? P.set(n.pos.x, n.pos.y + (n.air || 0) + y, n.pos.z) : P.set(m.x, g.W.height(m.x, m.z) + y, m.z);
};
export function videt(g, m) {
  const p = misto(g, m),
    n = g.npcBy(m.i);
  if (m.k === 'flaska:rih') {
    fx('krk', { x: p.x, z: p.z, vol: 1, p: 1.2 });
    bum('zem', p, 0.5);
    for (let i = 0; i < 22; i++) g.parts.add(p.x, p.y, p.z, (Math.random() - 0.5) * 4, -3 - Math.random() * 6, (Math.random() - 0.5) * 4, { c: [1, 0.95, 0.75], s: 0.13, grow: 0.25, g: 2, d: 0.8 });
    if (n && n.a) n.a.sq = 0.5;
    return;
  }
  if (m.k === 'flaska:tri') {
    P.y += m.y || 0;
    fx('cink', { x: p.x, z: p.z, vol: 1 });
    bum('okurkovnice', p, 0.5);
    g.parts.burst(p, 40, [0.65, 0.92, 1], { v: 7, up: 6, s: 0.14, glow: 0.7 });
    g.shake(0.25, g.me);
    return;
  }
  const c = LAHVE[m.p].c;
  g.parts.burst(p, 24, c, { v: 4, up: 4.5, s: 0.1, glow: 0.6 });
  if (n && n.a) n.a.sq = 0.55;
  if (m.p === 'rum') bum('ohen', p, 1);
  if (m.p === 'slivka') fx('boing', { x: p.x, z: p.z, p: 0.6 });
  if (m.p === 'absint') (fx('plop', { x: p.x, z: p.z, vol: 1 }), fx('plop', { x: p.x, z: p.z, vol: 1, at: 0.12 }));
  if (m.p === 'vodka') fx('cink', { x: p.x, z: p.z, vol: 0.9 });
}
const zmraz = a => {
  if (a.flU) return;
  a.flU = 1;
  const u = a.update;
  a.update = function (dt) {
    u.call(this, this.x && (this.x.mr || this.x.ucl === 'vodka') ? dt * 0.001 : dt);
  };
};
export { zmraz };
export function kresli(g, dt) {
  for (const n of g.npcs) {
    if (n.type !== 'havet' || !n.a || !n.x) continue;
    const x = n.x,
      a = n.a;
    // the size is real: drawn through the matrix of the body. The one full of dumplings grows here too
    const big = (x.vt ? 2 : 1) * (1 + (x.od || 0) * 0.28) * // od: insulted boss, mod/nesrat.js
      (1 + (x.kn || 0) * 0.07 + (n.naf || 0) * 0.05);
    if (big !== 1 || a.big !== 1) {
      a.big = Math.abs(a.big - big) < 0.01 ? big : damp(a.big, big, 7, dt);
      a.post ||= q => n.air > 0 && q.big !== 1 && (q.mesh.matrix.elements[13] += n.air * (1 - q.big));
    }
    const u = a.mesh.material.uniforms.uFlash;
    if (x.mr || x.oh || x.vt) {
      if (x.mr) u?.value.set(0.5, 0.86, 1.1, 0.62);
      else if (x.oh) u?.value.set(1.1, 0.25 + Math.random() * 0.25, 0.03, 0.45);
      else u?.value.set(0.7, 0.35, 1, 0.3);
      n.flV = 1;
    } else if (n.flV) ((n.flV = 0), u?.value.set(1, 1, 1, 0));
    if (x.mr) zmraz(a);
    const O = HAVET[n.o.k].o,
      y = n.pos.y + (n.air || 0) + (a.air || 0),
      l = (O.l || 0.5) * a.big;
    if (x.oh && (n.flO = (n.flO || 0) - dt) < 0) {
      n.flO = 0.035;
      const w = (Math.random() - 0.5) * l;
      g.parts.add(n.pos.x + Math.sin(n.yaw) * w + (Math.random() - 0.5) * 0.3, y + 0.25 + (O.h || 0.3) * a.big * 0.8, n.pos.z + Math.cos(n.yaw) * w, 0, 1.8, 0, { c: [1, 0.06 + Math.random() ** 2 * 0.4, 0.01], s: 0.13 + l * 0.1 * Math.random() + l * 0.03, grow: -0.1, g: -2, d: 0.6, glow: 1 });
    }
    // a block of ice around him
    let m = S.led.get(n);
    if (x.mr && !n.mrt) {
      if (!m) (S.led.set(n, (m = led())), g.scene.add(m));
      if (n.rag && n.rag.mode === 'let' && !n.flH) ((n.flH = 1), (n.rag.frz = 0.45));
      const r = (O.r || 0.15) * a.big,
        h = ((O.h || 0.3) + r * 2.4 + 0.25) * a.big;
      m.scale.set(r * 2 + 0.5, h, l + 0.6 + (O.hd || 1) * 0.25);
      m.position.set(n.pos.x, y + h * 0.5 - 0.05, n.pos.z);
      m.rotation.set(n.rag ? 0.35 : 0, n.yaw, n.rag ? 0.3 : 0);
      m.visible = a.mesh.visible;
    } else if (m) (m.removeFromParent(), S.led.delete(n), (n.flH = 0));
  }
  for (const [n, m] of S.led) if (!n.a || !n.x.mr || !g.npcs.includes(n)) (m.removeFromParent(), S.led.delete(n));
}
export function uklid() {
  for (const m of S.led.values()) m.removeFromParent();
  S.led.clear();
}
