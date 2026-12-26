// A BOTTLE INTO THE BARREL: a tap on the bottle drinks it, holding it pours it into the gun (or into the dog's mouth) and the next thing
// hit gets what is in it. The same bottles are left standing where a nest burst, and a shot breaks them over everybody around.
import { V3 } from '../actors.js';
import { fx, sample } from '../audio.js';
import { bum } from '../hony/zvuk.js';
import { ARZ } from '../hony/arzenal.js';
import { HAVET } from './hony.js';
import { LAHVE, vse, lahev, kapka, obarvi, led } from '../flaska/veci.js';
import { efekt, host, kresli, uklid, videt, zmraz, jde } from '../flaska/ucinky.js';
const hyp = Math.hypot,
  r2 = v => Math.round(v * 100) / 100,
  DRZ = 0.35, // how long the thumb has to stay
  R = 3; // how far a broken bottle splashes
let S;
const ref = e => ({ t: e.team.id, d: e.kind === 'dog' ? 1 : 0 });
const kdo = (g, m) => {
  const t = g.teams.find(q => q.id === m.t);
  return t && (m.d ? t.dog : t.owner);
};
const oba = (g, m, f) => (g.send(m), f(g, m));

// ---------- pouring ----------
const muze = (g, e) => e.a && !e.x.ko && !(e.down > 0) && !g.mode && !g.room && !g.ride && !g.paused;
const co = g => (g.piti.S.v[g.piti.S.k] > 0 ? g.piti.S.k : null);
const jdeLit = (g, k) => LAHVE[k] && muze(g, g.me) && (g.role === 'dog' || g.arm?.()?.w);
function dolu(g, id) {
  if (S.dr) return;
  S.dr = { id, t: 0, k: co(g) };
  if (!jdeLit(g, S.dr.k)) S.dr.k = null;
}
function nahoru(g, id, zrus) {
  const q = S.dr;
  if (!q || q.id !== id) return;
  S.dr = null;
  if (!q.hotovo && !zrus) g.piti.vypij();
}
function nabij(g, e, k) {
  e.x.nl = k;
  fx('plop', { x: e.pos.x, z: e.pos.z, vol: 0.9 });
  bum('nabito', e.pos, 0.6);
}
function lej(g, m) {
  const e = kdo(g, m);
  if (!e || !e.a) return;
  sample('nalit', { x: e.pos.x, z: e.pos.z, vol: 0.8 });
  const f = lahev(m.p);
  f.scale.setScalar(0.75);
  g.scene.add(f);
  S.lej.push({ e, k: m.p, t: 0, m: f });
}
// where the bottle is poured in: the end of the gun, or the teeth
const usti = (g, e, o) => {
  if (e.kind === 'dog') return e.a.mouth(o);
  const m = e.team.zmesh && e.team.zmesh[e.team.guns.$a];
  if (!m || !m.visible) return e.a.hand('R', o);
  const p = m.position;
  return o.set(0, 0.07, 0.5).applyQuaternion(m.quaternion).add(p);
};
// ---------- the next hit takes it along ----------
const strili = o => ARZ[o.id] || o.id === 'zuby' || o.id === 'kousek';
function nese(g, o) {
  const e = o.by;
  if (o.fl || !e || !e.team || !e.mine || !strili(o)) return;
  // one rocket, one roar: everybody it reached at once
  if (S.ted && S.ted.e === e && S.ted.t === g.time) return void (o.fl = S.ted.k);
  if (!e.x.nl) return;
  o.fl = e.x.nl;
  S.ted = { e, k: o.fl, t: g.time };
  delete e.x.nl;
  if (e === g.me && g.role === 'dog') S.pust = 1;
}
const cil = n => n && (n.team || jde(n)) && !(n.team && n.x.ko) && !(n.o && n.o.k === 'hnizdo');
function navlec(g) {
  S.hot = 1;
  const Z = g.zb,
    wh = Z.whack,
    za = g.hony.zasah,
    sh = g.shootAt,
    zf = g.zbFire,
    fd = g.fireDown,
    bo = Z.kinds.h_raketa.end;
  Z.whack = (n, o) => {
    if (cil(n)) {
      nese(g, o);
      if (o.fl && n.team) return void kamos(g, n, o.fl);
    }
    return wh(n, o);
  };
  g.hony.zasah = (n, o) => (cil(n) && nese(g, o), za(n, o));
  g.shootAt = (e, kind, A, o = {}) => {
    if (e.x.nl) o = { ...o, d: { ...o.d, fl: e.x.nl } };
    const L = sh(e, kind, A, o);
    if (L && S.st.length) trefiLahev(g, L, A);
    return L;
  };
  Z.kinds.h_raketa.end = (g, q) => {
    bo(g, q);
    if (q.mine) S.st.filter(b => hyp(b.x - q.x, b.z - q.z) < 4).forEach((b, i) => S.pak.push([g.time + 0.05 + i * 0.15, () => rozbij(g, b, q.by)]));
  };
  const zmrz = e => e.x.ucl === 'vodka';
  g.zbFire = (t, ...a) => (zmrz(t.owner) ? false : zf(t, ...a));
  g.fireDown = () => (zmrz(g.me) ? undefined : fd());
  for (const k of ['moveOwner', 'moveDog']) {
    const f = g[k];
    g[k] = function (e, dt) {
      const q = e.x.ucl;
      if (q === 'vodka' && !e.rag) return void ((e.vx = e.vz = e.v = e.sp = 0), (e.pos.y = g.W.height(e.pos.x, e.pos.z)));
      f.call(this, e, dt);
      if (q === 'rum' && !e.rag && !(e.down > 0)) {
        // with a fire in his trousers everybody runs fast
        e.pos.x += e.vx * 0.5 * dt;
        e.pos.z += e.vz * 0.5 * dt;
        g.W.collide(e.pos, 0.27);
      }
    };
  }
}
// ---------- bottles on the ground ----------
function postav(g, i, k, x, z) {
  if (!vse(k)) return;
  for (let j = 0; j < 3; j++) {
    const a = (j * 6.28) / 3 + (i % 7),
      id = i + '_' + j,
      px = r2(x + Math.sin(a) * 1.7),
      pz = r2(z + Math.cos(a) * 1.7);
    if (S.st.some(q => q.id === id)) continue;
    dej(g, { id, p: k, x: px, z: pz, X: x, Z: z });
  }
}
function dej(g, o) {
  const m = lahev(o.p);
  m.scale.setScalar(1.15);
  g.scene.add(m);
  S.st.push({ id: o.id, k: o.p, x: o.x, z: o.z, X: o.X ?? o.x, Z: o.Z ?? o.z, t: 0, m });
}
const pryc = q => {
  q.m.removeFromParent();
  S.st.splice(S.st.indexOf(q), 1);
};
// the line of the shot is known when the trigger is pulled
function trefiLahev(g, L, A) {
  const dx = A.x - L.x,
    dy = A.y - L.y,
    dz = A.z - L.z,
    l = hyp(dx, dz) || 1;
  let b = null,
    bk = 1;
  for (const q of S.st) {
    if (q.t < 0.5 || q.uz) continue;
    const k = ((q.x - L.x) * dx + (q.z - L.z) * dz) / (l * l);
    if (k < 0 || k > bk + 0.6 / l) continue;
    const y = L.y + dy * k - g.W.height(q.x, q.z),
      r = 0.32 + l * k * 0.012;
    if (y < -0.3 || y > 1.15 || hyp(L.x + dx * k - q.x, L.z + dz * k - q.z) > r) continue;
    ((b = q), (bk = k));
  }
  if (!b) return;
  b.uz = 1;
  S.pak.push([g.time + (l * bk) / Math.max(8, hyp(L.vx, L.vz)), () => (g.dropShot(L), rozbij(g, b, L.by))]);
}
function rozbij(g, q, by) {
  if (!S.st.includes(q)) return;
  oba(g, { k: 'flaska:pras', id: q.id, t: (by && by.team ? by.team : g.team0).id, d: by && by.kind === 'dog' ? 1 : 0 }, pras);
}
function pras(g, m) {
  const q = S.st.find(b => b.id === m.id);
  if (!q) return;
  pryc(q);
  const P = V3(q.x, g.W.height(q.x, q.z) + 0.4, q.z),
    c = vse(q.k).c;
  fx('cink', { x: q.x, z: q.z, vol: 1 });
  fx('plesk', { x: q.x, z: q.z, vol: 1 });
  bum('vybuch', P, 0.35);
  g.parts.burst(P, 46, c, { v: 6.5, up: 5, s: 0.13, glow: 0.7 });
  g.decals.add(q.x, q.z, R, c, 0.5, 5);
  g.shake(Math.max(0, 0.4 - g.me.dist({ pos: P }) * 0.02), g.me);
  // the bottles that are not for a barrel do what they do when he drinks them
  if (!LAHVE[q.k]) return g.piti.zacni({ t: m.t, d: m.d, p: q.k, y: 0 });
  if (g.simHost()) for (const n of g.npcs.slice()) if (jde(n) && hyp(n.pos.x - q.x, n.pos.z - q.z) < R + (HAVET[n.o.k].o.r || 0)) efekt(g, n, q.k, m.t);
  for (const e of g.ents) if (e.mine && e.a && !e.team.hid && hyp(e.pos.x - q.x, e.pos.z - q.z) < R) kamos(g, e, q.k);
}
function vem(g, m) {
  const q = S.st.find(b => b.id === m.id);
  if (!q) return;
  pryc(q);
  g.parts.burst(V3(q.x, g.W.height(q.x, q.z) + 0.6, q.z), 10, vse(q.k).c, { v: 1.5, up: 3, s: 0.07 });
  if (m.t === g.team0.id) g.piti.dej(q.k, 1);
}
function lahve(g, dt) {
  for (let i = S.st.length - 1; i >= 0; i--) {
    const q = S.st[i],
      k = Math.min(1, (q.t += dt) / 0.6);
    q.m.position.set(q.X + (q.x - q.X) * k, g.W.height(q.x, q.z) + Math.sin(k * 3.14) * 2, q.Z + (q.z - q.Z) * k);
    q.m.rotation.set(k < 1 ? k * 12.56 : Math.sin(g.time * 2.4 + i) * 0.05, i, 0);
    if (q.t > 110) q.m.scale.setScalar(Math.max(0.01, (111.5 - q.t) * 0.75));
    if (q.t > 111.4) {
      pryc(q);
      continue;
    }
    if (q.t < 1.3 || q.uz) continue;
    for (const e of g.ents) {
      if (!e.mine || e.x.ko || e.down > 0 || hyp(e.pos.x - q.x, e.pos.z - q.z) > 1.1 || (g.piti.S.v[q.k] || 0) >= 5) continue;
      oba(g, { k: 'flaska:vem', id: q.id, t: e.team.id }, vem);
      break;
    }
  }
}
// ---------- friends: short, seen by both, no harm ----------
const DOBA = { pivo: 1.4, rum: 3, slivka: 5, absint: 5, vodka: 2 };
function kamos(g, e, k) {
  if (!e.mine) return g.send({ k: 'flaska:hr', ...ref(e), p: k });
  if (!muze(g, e) || e.x.nes || e.x.jed || g.time < (e.flI || 0)) return;
  e.flI = g.time + DOBA[k] + 1.5;
  konec(e);
  e.x.ucl = k;
  e.flT = g.time + DOBA[k];
  e.hoS = Math.max(e.hoS || 0, e.flT); // nobody bites him meanwhile
  if (k === 'slivka') e.x.sz = 170;
  if (k === 'pivo') {
    g.launch(e, Math.sin(e.yaw) * 0.8, 9, Math.cos(e.yaw) * 0.8);
    S.pak.push([g.time + 0.5, () => e.rag && (oba(g, { k: 'flaska:krk', ...ref(e) }, krk), g.launch(e, 0, 5, 0))]);
  }
  if (e === g.me) g.shake(0.4, e);
  oba(g, { k: 'flaska:krk', ...ref(e), p: k }, krk);
}
const konec = e => {
  if (e.x.ucl === 'slivka') delete e.x.sz;
  delete e.x.ucl;
};
function krk(g, m) {
  const e = kdo(g, m);
  if (!e || !e.a) return;
  const o = { x: e.pos.x, z: e.pos.z, vol: 1 },
    P = V3(e.pos.x, e.pos.y + (e.air || 0) + 0.8, e.pos.z);
  if (!m.p || m.p === 'pivo') {
    fx('krk', o);
    for (let i = 0; i < 20; i++) g.parts.add(P.x, P.y, P.z, (Math.random() - 0.5) * 4, -3 - Math.random() * 6, (Math.random() - 0.5) * 4, { c: [1, 0.95, 0.75], s: 0.13, grow: 0.25, g: 2, d: 0.8 });
    return;
  }
  g.parts.burst(P, 24, LAHVE[m.p].c, { v: 4, up: 4.5, s: 0.1, glow: 0.6 });
  fx({ rum: 'au', slivka: 'boing', absint: 'plop', vodka: 'cink' }[m.p], o);
  e.a.sq = 0.5;
}
function hraci(g, dt) {
  for (const e of g.ents) {
    const k = e.x.ucl;
    if (e.mine && k && (g.time > e.flT || e.x.ko)) konec(e);
    if (!e.a) continue;
    const a = e.a,
      u = a.mesh.material.uniforms.uFlash,
      v = !e.team.hid;
    if (k === 'vodka') (zmraz(a), u?.value.set(0.5, 0.86, 1.1, 0.6), (e.flV = 1));
    else if (k === 'rum') u?.value.set(1.1, 0.3, 0.03, 0.3 + Math.random() * 0.15), (e.flV = 1);
    else if (e.flV) ((e.flV = 0), u?.value.set(1, 1, 1, 0));
    if (k === 'rum' && v && (e.flO = (e.flO || 0) - dt) < 0) {
      e.flO = 0.04;
      g.parts.add(e.pos.x - Math.sin(e.yaw) * 0.3 + (Math.random() - 0.5) * 0.3, e.pos.y + (e.air || 0) + (e.kind === 'dog' ? 0.6 : 0.9), e.pos.z - Math.cos(e.yaw) * 0.3, 0, 1.4, 0, { c: [1, 0.06 + Math.random() ** 2 * 0.4, 0.01], s: 0.15 + Math.random() * 0.09, g: -2, d: 0.6, glow: 1 });
    }
    // ice around him
    let m = S.led.get(e);
    if (k === 'vodka' && v) {
      if (!m) (S.led.set(e, (m = led())), g.scene.add(m));
      m.scale.set(0.95, e.kind === 'dog' ? 1.25 : 2.05, e.kind === 'dog' ? 1.5 : 0.95);
      m.position.set(e.pos.x, e.pos.y + (e.air || 0) + m.scale.y / 2 - 0.05, e.pos.z);
      m.rotation.y = e.yaw;
    } else if (m) {
      S.led.delete(e);
      m.removeFromParent();
      g.parts.burst(m.position, 26, [0.65, 0.92, 1], { v: 4, up: 4, s: 0.11, glow: 0.7 });
      fx('cink', { x: e.pos.x, z: e.pos.z, vol: 0.8 });
    }
    // there are two of him, and the other one does the same on the other side
    let d = S.dva.get(e);
    if (k === 'absint' && v) {
      if (!d) (S.dva.set(e, (d = new a.constructor(e.def))), g.scene.add(d.mesh));
      d.pos.set(e.pos.x + Math.cos(e.yaw) * 1.25, 0, e.pos.z - Math.sin(e.yaw) * 1.25);
      d.pos.y = g.W.height(d.pos.x, d.pos.z);
      d.yaw = e.yaw;
      d.v = a.v;
      d.air = a.air;
      d.drunk = 0.4;
      d.mesh.visible = a.mesh.visible;
      d.update(Math.min(dt, 0.05));
    } else if (d) {
      S.dva.delete(e);
      g.parts.burst(V3(d.pos.x, d.pos.y + 0.8, d.pos.z), 26, LAHVE.absint.c, { v: 3, up: 3, s: 0.12, glow: 0.6 });
      fx('plop', { x: d.pos.x, z: d.pos.z, vol: 1 });
      d.dispose();
    }
  }
}
// ---------- the soaked gun, the drops, the coloured shot ----------
const U = V3();
function naboj(g, dt) {
  S.puls = 0.42 + Math.sin(g.time * 9) * 0.22;
  for (const k in LAHVE) if (S.pouz?.[k]) obarvi(k).uniforms.uFlash.value.w = S.puls;
  for (const e of g.ents) {
    const k = e.a && !e.team.hid && e.x.nl;
    let q = S.nab.get(e);
    if (q && q.k !== k) {
      q.b.removeFromParent();
      for (const [m, mat] of q.m) m.material = mat;
      S.nab.delete(e);
      q = null;
    }
    if (!k) continue;
    if (!q) {
      S.nab.set(e, (q = { k, b: kapka(k), m: new Map(), t: 0 }));
      g.scene.add(q.b);
      (S.pouz ||= {})[k] = 1;
    }
    const z = e.kind === 'owner' && e.team.zmesh && e.team.zmesh[e.team.guns.$a];
    if (z && q.z !== z) {
      for (const [m, mat] of q.m) m.material = mat;
      q.m.clear();
      q.z = z;
      z.traverse(m => m.isMesh && (q.m.set(m, m.material), (m.material = obarvi(k))));
    }
    const p = usti(g, e, U);
    q.b.position.copy(p);
    q.b.scale.setScalar((e.kind === 'dog' ? 1.25 : 1.1) * (1 + Math.sin(g.time * 9) * 0.2));
    q.b.visible = e.a.mesh.visible && !(e.down > 0);
    if (q.b.visible && (q.t -= dt) < 0) {
      q.t = 0.09;
      const c = LAHVE[k].c;
      g.parts.add(p.x, p.y - 0.03, p.z, 0, -0.2, 0, { c, s: 0.075, g: 7, d: 0.7, glow: 0.35 });
    }
  }
  for (const s of g.zb.shots) {
    const k = s.d && s.d.fl;
    if (!k || !s.m) continue;
    if (!s.flB) {
      s.flB = 1;
      s.m.traverse(m => m.isMesh && (m.material = obarvi(k)));
      s.m.scale.multiplyScalar(1.7);
    }
    g.parts.add(s.x, s.y, s.z, 0, 0, 0, { c: LAHVE[k].c, s: 0.1, grow: 0.12, g: 1, d: 0.3, glow: 1.6 });
  }
  for (let i = S.lej.length - 1; i >= 0; i--) {
    const q = S.lej[i],
      e = q.e;
    q.t += dt;
    if (q.t > 0.75 || !e.a || e.team.hid) {
      q.m.removeFromParent();
      S.lej.splice(i, 1);
      continue;
    }
    const p = usti(g, e, U),
      k = Math.min(1, q.t / 0.16),
      c = Math.cos(e.yaw),
      s = Math.sin(e.yaw);
    // upside down above the barrel, the neck at the barrel
    q.m.position.set(p.x - c * 0.28 * k, p.y + 0.42 + (1 - k) * 0.3, p.z + s * 0.28 * k);
    q.m.rotation.set(0, e.yaw, -2.25 * k, 'YXZ');
    if (k === 1) for (let j = 0; j < 2; j++) g.parts.add(p.x, p.y + 0.24, p.z, (Math.random() - 0.5) * 0.3, -1.6, (Math.random() - 0.5) * 0.3, { c: LAHVE[q.k].c, s: 0.06, g: 5, d: 0.25, glow: 0.8 });
  }
}
// ---------- the thumb ----------
function palec(g, dt) {
  const q = S.dr,
    el = g.piti.S.el;
  if (q && q.k && !q.hotovo) {
    q.t += dt;
    if (!q.l && q.t > 0.12) {
      q.l = 1;
      oba(g, { k: 'flaska:lej', ...ref(g.me), p: q.k }, lej);
      el.classList.add('lej');
    }
    if (q.t >= DRZ) {
      q.hotovo = 1;
      const P = g.piti.S,
        e = g.me;
      if (muze(g, e) && P.v[q.k] > 0) {
        if (e.x.nl) P.v[e.x.nl] = Math.min(5, (P.v[e.x.nl] || 0) + 1); // the other one goes back into the pocket
        P.v[q.k]--;
        if (!P.v[q.k]) P.k = Object.keys(P.v).find(b => P.v[b] > 0) || q.k;
        P.s = null;
        nabij(g, e, q.k);
        g.md('flaska')['u' + g.role] = 1;
        g.save();
      }
    }
  }
  if (!q || q.hotovo) el.classList.remove('lej');
  // the trigger has the colour of what is inside
  const b = g.ui.b && g.ui.b.gun,
    n = g.me && g.me.x.nl;
  if (b && (b._fl !== n || S.bt !== b)) {
    S.bt = b;
    b._fl = n;
    const c = n && LAHVE[n].c.map(v => Math.round(v * 255)).join();
    b.style.boxShadow = n ? `0 0 0 6px rgb(${c}), 0 0 26px 8px rgb(${c})` : '';
  }
}
// nobody has shown him yet: a finger holds the bottle and it runs over into the gun. A few times, then never again
function napoveda(g, dt) {
  const el = g.piti.S.el,
    k = co(g);
  if (S.nap > 0) {
    if ((S.nap -= dt) <= 0 || S.dr) ((S.nap = 0), (S.nel.className = ''));
    return;
  }
  if (S.napN >= 6 || S.dr || !k || !jdeLit(g, k) || g.me.x.pi || g.me.x.nl || g.md('flaska')['u' + g.role] || el.style.display === 'none') return void (S.napC = Math.max(S.napC, 2));
  if ((S.napC -= dt) > 0) return;
  const b = g.ui.b && g.ui.b.gun;
  if (!b || !b.offsetWidth) return;
  const A = el.getBoundingClientRect(),
    B = b.getBoundingClientRect();
  S.napN++;
  S.napC = 16;
  S.nap = 3;
  S.nel.style.cssText = `left:${A.left}px;top:${A.top}px;--x:${B.left + B.width / 2 - A.left - A.width / 2}px;--y:${B.top + B.height / 2 - A.top - A.height / 2}px;--c:rgb(${LAHVE[k].c.map(v => Math.round(v * 255)).join()})`;
  S.nel.innerHTML = `<u></u><e>${LAHVE[k].i}</e><i></i><i></i><i></i><i></i><b>👆</b>`;
  S.nel.className = 'on';
}
// a robot master pours something in by himself when there is a fight. From his own pocket
function robot(g, dt) {
  const t = g.team0,
    o = t.owner;
  if (!(o.ctl === 'bot' && o.mine && t.dog.ctl === 'me') || o.x.nl || !muze(g, o) || !t.gun) return;
  let n = 0;
  for (const q of g.npcs) if (jde(q) && !q.klid && q.o.k !== 'hnizdo' && q.a && hyp(q.pos.x - o.pos.x, q.pos.z - o.pos.z) < 17) n++;
  if (!n || (S.rob -= dt) > 0) return;
  S.rob = 12 + Math.random() * 8;
  const l = Object.keys(LAHVE),
    k = l[(S.robK = (S.robK + 1 + Math.floor(Math.random() * 3)) % l.length)];
  oba(g, { k: 'flaska:lej', ...ref(o), p: k }, lej);
  S.pak.push([g.time + 0.4, () => muze(g, o) && nabij(g, o, k)]);
}
export default {
  id: 'flaska',
  order: 68,
  init(g) {
    S = { st: [], lej: [], pak: [], nab: new Map(), led: new Map(), dva: new Map(), nap: 0, napC: 8, napN: 0, rob: 4, robK: 0 };
    g.flaska = {
      S,
      dolu: id => dolu(g, id),
      nabij: (e, k) => nabij(g, e, k),
      postav: (i, k, x, z) => postav(g, i, k, x, z),
      efekt: (n, k, t) => efekt(g, n, k, t),
      // what the whole chain made of him
      cena(n, k, kc) {
        g.pop(`×${+k.toFixed(1)}  ${kc} Kč`.replace('.', ','), V3(n.pos.x, n.pos.y + (n.air || 0) + 1.5, n.pos.z), k >= 9 ? '#ff5a3c' : '#ffd23e');
        const l = g.ui.labs[g.ui.labs.length - 1];
        if (!l) return;
        l.t = 2.2;
        l.el.classList.add('flc');
        l.w = l.el.offsetWidth;
        if (k >= 3) bum('kasa', null, 0.7);
      },
    };
    S.nel = (g.ui.root || document.body).appendChild(Object.assign(document.createElement('div'), { id: 'flnap' }));
    addEventListener('pointerup', ev => nahoru(g, ev.pointerId));
    addEventListener('pointercancel', ev => nahoru(g, ev.pointerId, 1));
    addEventListener('keyup', ev => ev.code === 'KeyX' && nahoru(g, 'KeyX'));
    addEventListener('blur', () => (S.dr = null));
  },
  leave(g) {
    while (S.st.length) pryc(S.st[0]);
    for (const q of S.lej) q.m.removeFromParent();
    for (const q of S.nab.values()) {
      q.b.removeFromParent();
      for (const [m, mat] of q.m) m.material = mat;
    }
    for (const m of S.led.values()) m.removeFromParent();
    for (const d of S.dva.values()) d.dispose();
    S.lej.length = S.pak.length = 0;
    S.nab.clear();
    S.led.clear();
    S.dva.clear();
    uklid();
    for (const e of g.ents) if (e.mine) (konec(e), delete e.x.nl);
  },
  step(g, dt) {
    if (!g.ui.game) return;
    if (!S.hot) navlec(g);
    for (let i = 0; i < S.pak.length; i++) if (g.time >= S.pak[i][0]) S.pak.splice(i--, 1)[0][1]();
    if (S.pust) {
      // the dog lets go at once, otherwise he would shake what has just become something else
      S.pust = 0;
      const q = g.zuby.S.st;
      if (q && q.n && !(q.n.o && HAVET[q.n.o.k]?.boss)) ((g.zuby.S.st = null), (g.zuby.S.cd = g.time + 0.5));
    }
    palec(g, dt);
    napoveda(g, dt);
    robot(g, dt);
    lahve(g, dt);
    kresli(g, dt);
    hraci(g, dt);
    naboj(g, dt);
  },
  host,
  // a robot dog brings the bottles that nobody needs just now
  bot(g, e) {
    if (e.kind !== 'dog' || !S.st.length || e.x.ko || e.down > 0 || e.team.on || e.call > 0 || g.npcs.some(n => jde(n) && !n.klid && n.o.k !== 'hnizdo' && e.dist(n) < 25)) return false;
    const o = e.team.owner;
    let b = null,
      bd = 45;
    for (const q of S.st) {
      const d = hyp(q.x - e.pos.x, q.z - e.pos.z);
      if (q.t > 9 && !q.uz && d < bd && hyp(q.x - o.pos.x, q.z - o.pos.z) < 22 && (g.piti.S.v[q.k] || 0) < 5) ((b = q), (bd = d));
    }
    if (!b) return false;
    e.in.m = 1;
    e.in.x = (b.x - e.pos.x) / (bd || 1);
    e.in.z = (b.z - e.pos.z) / (bd || 1);
    e.in.run = true;
    return true;
  },
  msg: {
    uc: videt,
    rih: videt,
    tri: videt,
    lej,
    pras,
    vem,
    krk,
    st: (g, m) => S.st.some(q => q.id === m.id) || dej(g, m),
    hr(g, m) {
      const e = kdo(g, m);
      if (e && e.mine) kamos(g, e, m.p);
    },
  },
  sync(g, send) {
    for (const q of S.st) send({ k: 'flaska:st', id: q.id, p: q.k, x: q.x, z: q.z });
  },
};
