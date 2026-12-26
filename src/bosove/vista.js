// THE SIX OF VISTA. The attack is what he is, half health is what is left of him, his death is his own joke taken to the end.
// One absurd rule each, followed coldly to the end, and nobody around finds it strange: he is a golfer, therefore your head is the ball,
// therefore he calls fore and looks where it landed.
//   Kuna Kabel: whips a live cable, whoever it touches is fried to a skeleton      beaten by: his own puddle
//   Srnec Volej: serves a ball right through you                                   beaten by: the ball coming back three times
//   Krtek Osmnáctka: only your head sticks out of the hole, on a tee. Fore!        beaten by: any hit while he looks after the head
//   Liška Burgunda: jumps on you with a tub and presses you into a glass           beaten by: she misses and slips, or the third glass
//   Bobr Hráz: fells a trunk, flat ones are carried into his dam                   beaten by: the trunk turns after you, also over him
//   Jezevec Parník: a wave of steam boils you, run for the tub                     beaten by: the dog (or lead) takes his towel
// How they die is in vista_konec.js, bodies without pieces in vista_rez.js.
import { V3, wrap, damp } from '../actors.js';
import { lin } from '../lp.js';
import { fx } from '../audio.js';
import { ik2 } from '../rig.js';
import { bum } from '../hony/zvuk.js';
import { faze, omraci, chyt, pust, udal, jdi, krouzi, volny, ref, vol, nej, natoc, naTele, vypni, kdo } from './spolecne.js';
import { tvar, rozpad, dil } from './vista_rez.js';
import { hyp, r2, W1, rnd, cl, hl, krv, polit, strik, dym, jiskry, barva, chodi, usek, vzem, drzi, uhel, stuj, stoj, lehni, postoj, every } from './vista_spol.js';
const A = V3(),
  B = V3(),
  C = V3();
const pul = n => (n.x.hp ?? 1) < 0.5;
const kousky = (g, x, z, n, c, o) => g.parts.burst(V3(x, g.W.height(x, z) + 0.2, z), n, c, o);
// what is left of him at half health
const rozbij = (n, bez, zeb, str) => {
  if (!n.mrt && n.a && !n.zk) tvar(n.a, pul(n) ? 'pul' : null, rozpad(bez, zeb, str));
  if (pul(n) && n.a && !n.mrt && every('vkape' + n.i, 0.14)) G0.parts.add(n.pos.x + rnd(-0.4, 0.4), n.pos.y + 0.7, n.pos.z + rnd(-0.4, 0.4), 0, 0, 0, { c: [0.6, 0.02, 0.02], s: 0.08, g: 9, d: 0.5 });
};
let G0;
// a lame one
const kulha = (n, a, t) => pul(n) && (n.v || 0) > 0.5 && natoc(a, 0, 0, Math.sin(n.a.t * 9) * 0.09, 0.2, 0, Math.min(0, Math.sin(n.a.t * 9)) * 0.1, 0);
// thrown on his back by his own joke
const naZada = (n, a) => {
  if (!n.x.toc || !n.upad) return;
  const k = hl((a.t - n.upad) / 0.25);
  natoc(a, 0, 0, 2.9 * k, 0.5, 0, -0.1 * k, 0);
};
const sam = (n, f) => ((n.upad = n.a ? n.a.t : 0), f);

// ==================== KUNA KABEL ====================
const LOUZE = 1.9;
const vLouzi = (g, n) => (n.lou || []).some(l => g.time < l.t && hyp(l.x - n.pos.x, l.z - n.pos.z) < LOUZE);
export function louze(g, n, m) {
  (n.lou ||= []).push({ x: m.x, z: m.z, t: g.time + 28 });
  if (n.lou.length > 3) n.lou.shift();
  fx('plop', { x: m.x, z: m.z });
}
const vLouze = i => ({
  geo: q => {
    for (let j = 0; j < 7; j++) q.ico([Math.sin(j * 2.4) * 0.42 * Math.sqrt(j), 0, Math.cos(j * 2.4) * 0.42 * Math.sqrt(j)], [0.85 - j * 0.05, 0.035, 0.85 - j * 0.05], lin(0xf2d11c), W1, { s: j });
  },
  at(m, g, n) {
    const l = n.lou && n.lou[i];
    if (!l || g.time > l.t) return false;
    vzem(g, m, l.x, l.z, 0.03, i, 1.05);
  },
});
const kunak = {
  klid: 3.6,
  start(g, n, c) {
    if (!c) return vypni(g, n, 1.5);
    faze(g, n, 'jde');
  },
  jinak(g, n, dt, c) {
    // marks what is his, and what will be the end of him
    if (n.kl < 2.6 && n.kl > 1.5 && !n.cur) {
      n.cur = 1;
      udal(g, n, 'cura');
    }
    if (n.cur && n.kl < 1.5 && n.cur === 1) {
      n.cur = 2;
      udal(g, n, 'louze', { x: r2(n.pos.x), z: r2(n.pos.z) });
    }
    if (n.kl < 2.6 && n.kl > 1.5) return void stuj(n);
    krouzi(g, n, dt, c, 6, 3.4);
  },
  faze: {
    jde(g, n, dt, c, d, t) {
      n.cur = 0;
      if (d > 5 && t < 2) return void jdi(g, n, c.pos.x, c.pos.z, 7, dt);
      stuj(n);
      n.x.uh = r2(uhel(n.pos, c.pos));
      faze(g, n, 'nap');
    },
    nap(g, n, dt, c, d, t) {
      stuj(n);
      n.yaw = n.x.uh;
      if (t > 0.3 && vLouzi(g, n)) return zkrat(g, n);
      if (t > 1.15) (faze(g, n, 'bic'), (n.uz = []));
    },
    bic(g, n, dt, c, d, t) {
      const kol = pul(n) ? 2 : 1,
        L = pul(n) ? 8.4 : 7,
        T = 1.05 * kol,
        w = 6.28 / 1.05,
        a0 = n.x.uh + w * (t - dt);
      stuj(n);
      n.yaw = wrap(n.x.uh + w * t);
      if (vLouzi(g, n)) return zkrat(g, n);
      for (const e of g.ents) {
        if (!e.a || n.uz.includes(e) || e.air > 0.45 || !vol(g, e)) continue;
        const l = hyp(e.pos.x - n.pos.x, e.pos.z - n.pos.z);
        if (l > L + 0.3 || l < 0.8) continue;
        let r = (uhel(n.pos, e.pos) - a0) % 6.283;
        if (r < 0) r += 6.283;
        if (r > w * dt + 0.6 / l) continue;
        n.uz.push(e);
        chyt(g, n, e, 'tanec', 3.1, { max: 0, bol: 1, sam: 1 });
      }
      if (t > T) (delete n.x.uh, vypni(g, n));
    },
  },
  konec: (g, n) => delete n.x.uh,
  zmena(g, n, f) {
    if (!n.a) return;
    n.a.actn = null;
    if (f === 'nap') (n.a.do('sniff', 1.2), bum('v_kabel', n.pos, 0.8));
    if (f === 'bic') (bum('v_elektro', n.pos, 1), fx('svist', { x: n.pos.x, z: n.pos.z }), n.a.do('bark', 1));
  },
  vidi(g, n, dt, f, t) {
    G0 = g;
    rozbij(n, ['EarL', 'Tail'], 1, 0);
    if (f === 'nap') {
      if (every('vk' + n.i, 0.07)) kousky(g, n.pos.x + Math.sin(n.yaw) * 2, n.pos.z + Math.cos(n.yaw) * 2, 3, [0.35, 0.22, 0.12], { v: 2, up: 3.5, s: 0.09 });
      if (every('ve' + n.i, 0.3)) bum('v_elektro', n.pos, 0.5);
    }
    if (n.zk) {
      if (g.time > n.zk) ((n.zk = 0), tvar(n.a, null), barva(n.a, 1, 1, 1, 0));
      else {
        const k = Math.sin(g.time * 40) > 0;
        tvar(n.a, k ? 'kostra' : null);
        barva(n.a, 0.02, 0.02, 0.04, k ? 0 : 0.92);
        dym(g, n.pos.x, n.pos.y + 1, n.pos.z, 0.1, 0.4);
        if (every('zk' + n.i, 0.1)) (jiskry(g, n.pos.x + rnd(-0.8, 0.8), n.pos.y + rnd(0.3, 1.4), n.pos.z + rnd(-0.8, 0.8), 5), bum('v_elektro', n.pos, 0.8));
      }
    }
  },
  poza(g, n, a, f, t) {
    if (n.zk) return natoc(a, 0, Math.sin(a.t * 60) * 0.12, Math.sin(a.t * 47) * 0.1, 0.4, 0, Math.abs(Math.sin(a.t * 30)) * 0.12);
    if (f === 'nap') return natoc(a, -0.18 - Math.sin(t * 26) * 0.09, 0, Math.sin(t * 19) * 0.08, 0.3, 0, 0, -t * 0.5);
    if (f === 'bic') {
      const w = wrap(n.x.uh + (6.28 / 1.05) * t - a.yaw);
      return natoc(a, -0.25, w, 0, 0.3);
    }
    kulha(n, a);
  },
  rekv: {
    l0: vLouze(0),
    l1: vLouze(1),
    l2: vLouze(2),
    kabel: {
      geo: q => {
        const P = [];
        for (let i = 0; i <= 10; i++) P.push([Math.sin(i * 1.9) * 0.09 * Math.sin((i / 10) * 3.14), Math.sin(i * 1.3) * 0.07 * Math.sin((i / 10) * 3.14), i / 10]);
        q.tube(P, 0.055, i => lin(i % 2 ? 0xffc21c : 0x1c1c22), W1, { n: 6 });
      },
      at(m, g, n, a, f, t) {
        if (n.zk > g.time + 9) return false;
        a.mouth(A);
        if (f === 'nap') B.set(n.pos.x + Math.sin(n.yaw) * 2.6, 0, n.pos.z + Math.cos(n.yaw) * 2.6), (B.y = g.W.height(B.x, B.z));
        else if (f === 'bic') {
          const u = n.x.uh + (6.28 / 1.05) * t,
            L = (pul(n) ? 8.4 : 7) * hl(t / 0.15);
          B.set(n.pos.x + Math.sin(u) * L, 0, n.pos.z + Math.cos(u) * L);
          B.y = g.W.height(B.x, B.z) + 0.5;
          jiskry(g, B.x, B.y, B.z, 3);
          g.parts.add(B.x, B.y, B.z, 0, 0, 0, { c: [0.6, 0.85, 1], s: 0.55, g: 0, d: 0.16, glow: 3 });
        } else B.set(n.pos.x - Math.sin(a.yaw + 0.5) * 1.5, 0, n.pos.z - Math.cos(a.yaw + 0.5) * 1.5), (B.y = g.W.height(B.x, B.z) + 0.06);
        usek(m, A, B, f === 'bic' ? 1.5 : 1.2);
      },
    },
  },
  nes: {
    // dances on the spot until he is done, then walks around as charcoal
    tanec(g, e, q, dt, n) {
      const a = e.a,
        t = q.t;
      if (t < 1.35) {
        const k = Math.sin(t * 40) > 0;
        tvar(a, k ? 'kostra' : null);
        barva(a, 0.03, 0.03, 0.05, k ? 0 : 0.95);
        e.air = Math.abs(Math.sin(t * 23)) * 0.28;
        q.ry = Math.sin(t * 31) * 0.5;
        q.rz = Math.sin(t * 37) * 0.16;
        if (every('tan' + e.team.id + e.kind, 0.09)) (jiskry(g, e.pos.x + rnd(-0.3, 0.3), e.pos.y + rnd(0.3, 1.5), e.pos.z + rnd(-0.3, 0.3), 3), bum('v_elektro', e.pos, 0.7));
        // whoever comes to help joins in
        if (g.simHost() && n && t > 0.35) for (const o of g.ents) if (o !== e && vol(g, o) && hyp(o.pos.x - e.pos.x, o.pos.z - e.pos.z) < 1.2) chyt(g, n, o, 'tanec', 3.1, { max: 0, sam: 1 });
        return;
      }
      e.air = 0;
      q.ry = q.rz = 0;
      tvar(a, null);
      barva(a, 0.025, 0.022, 0.02, 0.94);
      chodi(g, e, q, dt, 2.2, Math.sin(t * 3) * 0.4);
      dym(g, e.pos.x, e.pos.y + (e.kind === 'dog' ? 0.6 : 1.7), e.pos.z, 0.16, 0.22);
    },
  },
  pustil(g, e, q) {
    if (q.j !== 'tanec') return;
    // the crust falls off
    g.parts.burst(V3(e.pos.x, e.pos.y + 0.8, e.pos.z), 40, [0.05, 0.05, 0.05], { v: 3, up: 3, s: 0.12 });
    bum('v_kost', e.pos, 0.7);
  },
  ud: {
    cura(g, n) {
      n.a?.do('pee', 1.2);
      fx('mince', { x: n.pos.x, z: n.pos.z, vol: 0.1 });
    },
    louze: (g, n, m) => louze(g, n, m),
    zkrat(g, n) {
      n.zk = g.time + 1.5;
      bum('v_elektro', n.pos, 1.3);
      g.shake(0.4, g.me);
    },
  },
};
function zkrat(g, n) {
  udal(g, n, 'zkrat');
  n.lou = n.lou.filter(l => hyp(l.x - n.pos.x, l.z - n.pos.z) > LOUZE);
  omraci(g, n, 3);
}

// ==================== SRNEC VOLEJ ====================
const RAKETA = q => {
  q.tube([[0, -0.5, 0], [0, 0.1, 0]], 0.055, lin(0x2a2a30), W1, { n: 6, cap0: true });
  const N = 12,
    P = i => [Math.sin((i / N) * 6.283) * 0.42, 0.62 + Math.cos((i / N) * 6.283) * 0.54, 0];
  for (let i = 0; i < N; i++) q.tube([P(i), P(i + 1)], 0.045, lin(0xe5402c), W1, { n: 5 });
  for (let i = -3; i <= 3; i++) (q.box([i * 0.11, 0.62, 0], [0.018, 0.96 - Math.abs(i) * 0.1, 0.018], lin(0xf4f2ec)), q.box([0, 0.62 + i * 0.14, 0], [0.8 - Math.abs(i) * 0.12, 0.018, 0.018], lin(0xf4f2ec)));
};
export const micek = (n, k, o) => {
  // where the ball is
  const v = n.vm;
  k = cl(k ?? v.t / v.T);
  return o.set(v.x + (v.X - v.x) * k, v.y + (v.Y - v.y) * k + v.h * 4 * k * (1 - k), v.z + (v.Z - v.z) * k);
};
const letim = (g, n, tam, T, X, Y, Z, o) => {
  const P = n.vm ? micek(n, null, A) : A.set(n.pos.x + Math.sin(n.yaw) * 0.6, n.pos.y + 3.4, n.pos.z + Math.cos(n.yaw) * 0.6);
  udal(g, n, 'let', { x: r2(P.x), y: r2(P.y), z: r2(P.z), X: r2(X), Y: r2(Y), Z: r2(Z), T: r2(T), h: tam ? 1.6 : 1.1, tam: tam ? 1 : 0, ...o });
};
const SKORE = ['15 : 0', '30 : 0', '40 : 0'];
const podej = (g, n, c) => {
  const k = n.vym || 0,
    d = hyp(c.pos.x - n.pos.x, c.pos.z - n.pos.z),
    T = Math.max(0.62, (1.25 - k * 0.16 - (pul(n) ? 0.15 : 0)) * (0.75 + d / 40));
  n.vc = c;
  letim(g, n, 1, T, c.pos.x + (c.vx || 0) * 0.25, c.pos.y + 0.9, c.pos.z + (c.vz || 0) * 0.25, { ...ref(c) });
};
// somebody hit it back. Called on the host
export function zpatky(g, n) {
  if (!n || !n.vm || !n.vm.tam || n.x.fa !== 'hra' || n.vm.t / n.vm.T < 0.25) return;
  n.vym = (n.vym || 0) + 1;
  letim(g, n, 0, 0.62, n.pos.x + Math.sin(n.yaw) * 0.6, n.pos.y + 2.1, n.pos.z + Math.cos(n.yaw) * 0.6, { s: n.vym });
}
const srnak = {
  klid: 3.4,
  start(g, n, c, d) {
    if (!c || d > 26) return vypni(g, n, 1);
    n.vym = 0;
    faze(g, n, 'nap');
  },
  jinak: (g, n, dt, c) => krouzi(g, n, dt, c, 11, 5),
  faze: {
    nap(g, n, dt, c, d, t) {
      stuj(n);
      n.face(c.pos.x, c.pos.z, dt, 9);
      if (t < 1.1) return;
      faze(g, n, 'hra');
      n.vm = null;
      podej(g, n, c);
    },
    hra(g, n, dt, c, d, t) {
      const v = n.vm;
      stuj(n);
      if (n.vc) n.face(n.vc.pos.x, n.vc.pos.z, dt, 9);
      if (!v || t > 14) return vypni(g, n);
      if (v.t < v.T) return;
      if (v.tam) {
        let jo = 0;
        for (const e of g.ents) {
          if (jo || !e.a || hyp(e.pos.x - v.X, e.pos.z - v.Z) > (pul(n) ? 1.5 : 1.15) || !vol(g, e)) continue;
          jo = 1;
          udal(g, n, 'eso', { ...ref(e), vx: r2(v.X - v.x), vz: r2(v.Z - v.z) });
          chyt(g, n, e, 'dira', 3, { max: 0, bol: 1, sam: 1, a: r2(Math.atan2(v.x - v.X, v.z - v.Z)) });
        }
        if (!jo) udal(g, n, 'odskok');
        n.vm = null;
        vypni(g, n);
      } else if (n.vym >= 3) {
        udal(g, n, 'oblicej');
        n.vym = 0;
        omraci(g, n, 3.2);
      } else {
        const e = nej(g, n.pos, 30, vol) || n.vc;
        e ? podej(g, n, e) : vypni(g, n);
      }
    },
  },
  konec: (g, n) => (n.vm && udal(g, n, 'odskok'), (n.vm = n.vc = null)),
  zmena(g, n, f) {
    if (f) stoj(n);
    else lehni(n);
    if (f === 'nap') bum('mek', n.pos, 0.8);
    if (!f) n.vm = null;
  },
  vidi(g, n, dt, f, t) {
    G0 = g;
    rozbij(n, ['EarR', 'BL3'], -1, 1);
    if (f === 'nap' && t < 0.8 && every('vb' + n.i, 0.27)) bum('v_raketa', n.pos, 0.3);
    const v = n.vm;
    if (v) {
      v.t += dt;
      const P = micek(n, null, A);
      g.parts.add(P.x, P.y, P.z, 0, 0, 0, { c: [0.85, 1, 0.3], s: 0.3, grow: -0.3, g: 0, d: 0.3, glow: 1 });
      // everybody around the court turns his head
      for (const q of g.npcs) if (q.a && q.type !== 'havet' && hyp(q.pos.x - P.x, q.pos.z - P.z) < 45) (q.a.face.look = (q.vlk ||= V3()).copy(P));
      n.divaci = 1;
    } else if (n.divaci) {
      n.divaci = 0;
      for (const q of g.npcs) if (q.a && q.vlk && q.a.face.look === q.vlk) q.a.face.look = null;
    }
  },
  poza(g, n, a, f, t) {
    postoj(n, a);
    if (f) {
      const s = g.time - (n.sma || -9);
      if (s < 0.3) natoc(a, 0.5 * Math.sin((s / 0.3) * 3.14), 0, 0, 0.6);
      else if (f === 'nap') natoc(a, -0.25 * hl(t / 0.9), 0, 0, 0.6);
    } else kulha(n, a);
    naZada(n, a);
  },
  rekv: {
    raketa: {
      geo: RAKETA,
      at(m, g, n, a, f, t) {
        const s = g.time - (n.sma || -9);
        let x = f ? -0.9 * hl(t / 0.8) : 0.9;
        if (f && s < 0.35) x = -0.9 + 2.7 * hl(s / 0.12) - 1.8 * hl((s - 0.14) / 0.2);
        drzi(m, a, 'FR3', x, 0, f ? 0 : 0.5, 1.75);
      },
    },
    mic: {
      geo: q => {
        q.ico([0, 0, 0], 0.32, lin(0xd8f03a), W1, { d: 1 });
        for (const s of [-1, 1]) {
          const P = [];
          for (let i = 0; i <= 8; i++) P.push([s * (0.12 + Math.abs(Math.sin(i * 0.39)) * 0.12), Math.cos(i * 0.39) * 0.3, Math.sin(i * 0.39) * 0.24]);
          q.tube(P, 0.022, lin(0xffffff), W1, { n: 4 });
        }
      },
      at(m, g, n, a, f, t) {
        const s = pul(n) ? 1.6 : 1.15;
        if (f === 'nap') {
          // two bounces on the racket, then high up
          const w = t < 0.54 ? Math.abs(Math.sin((t / 0.27) * 3.14)) * 0.5 : 2.6 * Math.sin(cl((t - 0.54) / 0.56) * 2.2);
          m.position.set(n.pos.x + Math.sin(n.yaw) * 0.8, n.pos.y + 2.4 + w, n.pos.z + Math.cos(n.yaw) * 0.8);
        } else if (n.vm) micek(n, null, m.position);
        else return false;
        m.rotation.set(g.time * 13, g.time * 5, 0);
        m.scale.setScalar(s);
      },
    },
  },
  nes: {
    // a hole through the belly. He looks at it, it pours out
    dira(g, e, q, dt) {
      const a = e.a,
        t = q.t;
      tvar(a, 'dira');
      e.air = 0;
      if (t < 0.35 && e.mine) {
        e.pos.x -= Math.sin(q.a) * 5 * dt;
        e.pos.z -= Math.cos(q.a) * 5 * dt;
        g.W.collide(e.pos, 0.3);
      } else chodi(g, e, q, dt, 1.7, Math.sin(t * 2.5) * 0.5);
      q.rx = 0.12 + Math.sin(t * 9) * 0.05;
      if (every('dir' + e.team.id + e.kind, 0.05)) {
        const y = e.pos.y + (e.kind === 'dog' ? 0.35 : 1.05);
        for (const s of [-1, 1]) strik(g, A.set(e.pos.x, y, e.pos.z), Math.sin(e.yaw) * 2.6 * s, 0.6, Math.cos(e.yaw) * 2.6 * s, 1);
      }
      if (e.kind === 'owner' && a.face) (A.set(e.pos.x + Math.sin(e.yaw) * 0.4, e.pos.y + 0.8, e.pos.z + Math.cos(e.yaw) * 0.4), (a.face.look = (q.look ||= V3()).copy(A)));
    },
  },
  pustil(g, e, q) {
    if (q.j !== 'dira') return;
    fx('plop', { x: e.pos.x, z: e.pos.z });
    strik(g, A.set(e.pos.x, e.pos.y + 0.9, e.pos.z), 0, 3, 0, 8);
  },
  ud: {
    let(g, n, m) {
      n.vm = { ...m, t: 0, t0: m.t, d0: m.d, los: Math.random() };
      if (m.tam) ((n.sma = g.time), g.decals.add(m.X, m.Z, pul(n) ? 3 : 2.3, [1, 0.12, 0.05], 0.9, m.T, { ring: 1 }));
      bum('v_raketa', m, 1);
      fx('svist', { x: m.x, z: m.z, vol: 0.6 });
      if (m.s) g.pop(SKORE[m.s - 1] || 'MEČBOL', V3(m.x, m.y + 0.6, m.z), '#ffd23e');
      g.parts.burst(V3(m.x, m.y, m.z), 8, [0.85, 1, 0.3], { v: 3, up: 2, s: 0.06, glow: 1 });
    },
    odskok(g, n) {
      const v = n.vm;
      n.vm = null;
      if (!v) return;
      fx('bouch', { x: v.X, z: v.Z, vol: 0.5 });
      g.parts.dust(v.X, v.Z, 12, g.dirt(V3(v.X, 0, v.Z)), 1.8);
    },
    eso(g, n, m) {
      const v = n.vm;
      n.vm = null;
      if (!v) return;
      const l = hyp(m.vx, m.vz) || 1;
      krv(g, v.X, v.Y, v.Z, 1.4, (m.vx / l) * 9, (m.vz / l) * 9);
      bum('v_slap', v, 1.2);
      const e = kdo(g, m);
      e && polit(g, e, 0.45);
      // a clean ace is a clean ace: the score, and a polite applause from whoever sits around
      g.pop('0 : 15', V3(n.pos.x, n.pos.y + 3.4, n.pos.z), '#fff');
      for (const q of g.npcs) if (q.a && q.a.kind === 'biped' && q.type !== 'havet' && hyp(q.pos.x - v.X, q.pos.z - v.Z) < 40 && !q.a.act) q.a.play('clap');
    },
    oblicej(g, n) {
      n.vm = null;
      sam(n);
      krv(g, n.pos.x, n.pos.y + 2, n.pos.z, 0.8, -Math.sin(n.yaw) * 5, -Math.cos(n.yaw) * 5);
      bum('v_kost', n.pos, 1.3);
      g.pop('GAME!', V3(n.pos.x, n.pos.y + 3.4, n.pos.z), '#ffd23e');
      g.shake(0.4, g.me);
    },
  },
};

// ==================== KRTEK OSMNÁCTKA ====================
const HLAVA = e => (e.kind === 'dog' ? (e.a.H.B ? e.a.H.by + e.a.H.r * 0.7 : 0.55) : 1.42);
const ODPAL = 1.35,
  ZPET = 1.35;
const hlina = (g, x, z, n = 6) => kousky(g, x, z, n, [0.36, 0.22, 0.12], { v: 2.2, up: 4, s: 0.13 });
const krtak = {
  klid: 3.8,
  start(g, n, c) {
    if (!c) return vypni(g, n, 1.5);
    faze(g, n, 'pod');
  },
  jinak: (g, n, dt, c) => krouzi(g, n, dt, c, 8, 3),
  faze: {
    pod(g, n, dt, c, d, t) {
      if (t < 0.45) return void stuj(n);
      n.x.pod = 1;
      n.yaw = uhel(n.pos, c.pos);
      const v = Math.min(pul(n) ? 10 : 8.4, d / Math.max(dt, 0.01));
      n.pos.x += Math.sin(n.yaw) * v * dt;
      n.pos.z += Math.cos(n.yaw) * v * dt;
      n.v = 0;
      if (d < 0.35 || t > 3) (faze(g, n, 'dira'), udal(g, n, 'dira', { x: r2(n.pos.x), z: r2(n.pos.z) }));
    },
    dira(g, n, dt, c, d, t) {
      stuj(n);
      if (t < 0.8) return;
      const R = pul(n) ? 2 : 1.35;
      let b = null;
      for (const e of g.ents) if (vol(g, e) && !(e.air > 0.5) && hyp(e.pos.x - n.pos.x, e.pos.z - n.pos.z) < R && (!b || e === c)) b = e;
      delete n.x.pod;
      if (!b) return (faze(g, n, 'kouka'), udal(g, n, 'vedle'));
      // where there is room for the drive
      let a = 0,
        best = -1;
      for (let i = 0; i < 16; i++) {
        let l = 0;
        while (l < 13 && volny(g, n.pos.x + Math.sin(i * 0.393) * (l + 1.5), n.pos.z + Math.cos(i * 0.393) * (l + 1.5), 0.3)) l += 1.5;
        if (l > best) ((best = l), (a = i * 0.393));
      }
      const x = n.pos.x,
        z = n.pos.z;
      chyt(g, n, b, 'tycko', 4.7, { x: r2(x), z: r2(z), a: r2(a), D: r2(cl(best, 4, 13)), max: 7, bol: 1, sam: 1, tah: 1 });
      n.pos.x = x + Math.cos(a) * 1.75;
      n.pos.z = z - Math.sin(a) * 1.75;
      n.pos.y = g.W.height(n.pos.x, n.pos.z);
      n.x.uh = r2(a - 1.57);
      n.yaw = n.x.uh;
      faze(g, n, 'odpal');
    },
    odpal(g, n, dt, c, d, t) {
      stuj(n);
      n.yaw = n.x.uh;
      if (t > ODPAL + 0.25) ((n.yaw = wrap(n.x.uh + 1.57)), faze(g, n, 'kouka'));
    },
    kouka(g, n, dt, c, d, t) {
      stuj(n);
      if (t > 2.5) vypni(g, n);
    },
  },
  konec: (g, n) => (delete n.x.pod, delete n.x.uh),
  rana(g, n, m) {
    if (n.x.pod) return 0.1;
    if (n.x.fa !== 'kouka' || n.x.toc) return;
    udal(g, n, 'nekouka');
    omraci(g, n, 2.8);
    return 3;
  },
  zmena(g, n, f) {
    if (f === 'odpal' || f === 'kouka') stoj(n);
    else lehni(n);
    if (f === 'pod') bum('zem', n.pos, 0.8);
    if (f === 'odpal') bum('chro', n.pos, 0.7);
  },
  vidi(g, n, dt, f, t) {
    G0 = g;
    rozbij(n, ['BR3'], 1, -1);
    n.x.pryc = n.x.pod ? 1 : undefined;
    if (n.x.pod && every('khl' + n.i, 0.05)) hlina(g, n.pos.x, n.pos.z, 5);
    if (n.x.pod && every('khz' + n.i, 0.3)) bum('zem', n.pos, 0.4);
    if (f === 'dira') {
      const d = hyp(g.me.pos.x - n.pos.x, g.me.pos.z - n.pos.z);
      if (d < 4 && every('kdt', 0.12)) g.shake(0.18, g.me);
    }
    if (f === 'odpal' && t > ODPAL - 0.05 && !n.svi) ((n.svi = 1), bum('golf', n.pos, 1.2), g.pop('FORE!', V3(n.pos.x, n.pos.y + 3.2, n.pos.z), '#fff'));
    if (f !== 'odpal') n.svi = 0;
  },
  poza(g, n, a, f, t) {
    postoj(n, a);
    if (f === 'pod' || f === 'dira') return natoc(a, 0.9 * hl(t / 0.4) * (f === 'pod' ? 1 : 0), 0, 0, 0.4, 0, -2.4 * (f === 'dira' ? 1 : hl(t / 0.45)), 0);
    if (f === 'odpal') {
      const s = t - ODPAL;
      return natoc(a, 0.1, s < 0 ? -0.75 * hl(t / 0.9) : -0.75 + 2 * hl((s + 0.1) / 0.18), 0, 0.6);
    }
    if (f === 'kouka' && n.a.kind === 'quad') {
      // a paw over the eyes, he looks after it
      const F = a.faceQ;
      if (F) {
        const k = a.H.hs;
        A.set(-0.03, 0.14, 0.17).multiplyScalar(k).applyQuaternion(F).add(a.rig.wp[a.ix.Head]);
        ik2(a.rig, a.ix.FL, a.ix.FL2, a.ix.FL3, A, B.set(1, 0.2, 0).applyQuaternion(F));
      }
      return;
    }
    kulha(n, a);
    naZada(n, a);
  },
  rekv: {
    hul: {
      geo: q => {
        q.tube([[0, 0.3, 0], [0, -1.5, 0]], 0.035, lin(0xdfe4ea), W1, { n: 6 });
        q.tube([[0, 0.42, 0], [0, 0, 0]], 0.06, lin(0x2a2a30), W1, { n: 6, cap0: true });
        q.ico([0, -1.55, 0.14], [0.13, 0.13, 0.26], lin(0xe5402c), W1, { d: 1 });
      },
      at(m, g, n, a, f, t) {
        if (f === 'pod' || f === 'dira') return false;
        if (f !== 'odpal') return void drzi(m, a, 'FR3', f === 'kouka' ? -0.2 : 1.2, 0, f === 'kouka' ? 0.2 : 0, 1.15);
        const s = t - ODPAL,
          u = s < -0.1 ? 2.3 * hl(t / 0.95) : 2.3 - 4.4 * hl((s + 0.1) / 0.2);
        drzi(m, a, 'FR3', -0.35, 0, u, 1.15);
      },
    },
    jama: {
      geo: q => {
        q.tube([[0, 0.02, 0], [0, 0.05, 0]], 0.8, lin(0x0a0606), W1, { n: 12, cap1: true });
        for (let i = 0; i < 13; i++) q.ico([Math.sin(i * 0.483) * 0.88, 0.04, Math.cos(i * 0.483) * 0.88], [0.22, 0.13, 0.22], lin(i % 2 ? 0x5a3a20 : 0x4a2f1a), W1, { s: i });
      },
      at(m, g, n, a, f, t) {
        if ((f !== 'dira' && f !== 'odpal' && f !== 'kouka') || n.dx === undefined) return false;
        vzem(g, m, n.dx, n.dz, 0, 0, f === 'dira' ? 0.2 + 0.8 * hl(t / 0.7) : f === 'kouka' ? 1 - hl((t - 1.8) / 0.6) : 1);
        if (m.scale.x < 0.02) return false;
      },
    },
    vlajka: {
      geo: q => {
        q.tube([[0, 0, 0], [0, 2.6, 0]], 0.03, lin(0xf4f2ec), W1, { n: 5 });
        q.tri([0, 2.6, 0], [0, 1.9, 0], [0.85, 2.25, 0], lin(0xd2281e), W1);
        q.tri([0, 2.6, 0], [0.85, 2.25, 0], [0, 1.9, 0], lin(0xd2281e), W1);
      },
      at(m, g, n, a, f, t) {
        const p = f === 'pod' || f === 'dira';
        if (!p && f !== 'odpal' && f !== 'kouka') return false;
        const x = p ? n.pos.x : (n.dx ?? n.pos.x),
          z = p ? n.pos.z : (n.dz ?? n.pos.z);
        vzem(g, m, x - 0.5, z - 0.5, f === 'pod' ? -2.6 + 2.6 * hl(t / 0.6) : 0, g.time * 0.4, 1);
        if (f === 'pod') m.rotation.z = Math.sin(g.time * 22) * 0.12;
      },
    },
    tycko: {
      geo: q => {
        q.tube([[0, -0.1, 0], [0, 0.2, 0], [0, 0.26, 0]], [0.05, 0.07, 0.16], lin(0xf4f2ec), W1, { n: 8, cap1: true });
      },
      at(m, g, n, a, f) {
        if (f !== 'odpal' || n.dx === undefined) return false;
        vzem(g, m, n.dx, n.dz, 0, 0, 1.2);
      },
    },
  },
  nes: {
    // to the neck in the ground with the head on the tee; then the head is gone and the rest goes looking for it
    tycko(g, e, q, dt, n) {
      const t = q.t,
        s = t - ODPAL,
        a = e.a;
      if (s < 0) {
        if (e.mine) ((e.pos.x = q.x), (e.pos.z = q.z));
        e.yaw = q.a + 1.57;
        e.air = 0;
        q.dy = -HLAVA(e) * hl(t / 0.18) + 0.28;
        q.ry = q.tr * Math.sin(t * 40) * 0.3;
        if (n && n.a && a.face) a.face.look = (q.look ||= V3()).set(n.pos.x, n.pos.y + 1.6, n.pos.z);
        return;
      }
      q.max = q.tah = 0;
      if (!q.pal) {
        q.pal = 1;
        q.ax = e.pos.x;
        q.az = e.pos.z;
        krv(g, e.pos.x, g.W.height(e.pos.x, e.pos.z) + 0.3, e.pos.z, 1.3, Math.sin(q.a) * 8, Math.cos(q.a) * 8);
        bum('v_kost', e.pos, 1.2);
        polit(g, e, 0.5);
        g.shake(0.5, e);
      }
      tvar(a, 'bezhlavy');
      // the body climbs out and feels its way
      const k = hl(s / 0.4);
      q.dy = (-HLAVA(e) + 0.28) * (1 - k);
      e.air = Math.sin(cl(s / 0.55) * 3.14) * 0.9;
      q.ry = 0;
      if (s > 0.55) chodi(g, e, q, dt, 2.6, Math.sin(t * 2.6) * 0.7);
      if (every('bhl' + e.team.id + e.kind, 0.035) && s < 3) {
        a.neck(A);
        A.lerp(a.rig.wp[a.ix.Neck], 0.4);
        strik(g, A, 0, 3.4 + Math.sin(t * 14) * 1.4, 0, 2, 0.1);
      }
      // the head: flies, bounces, rolls home
      const H = (q.hl ||= dil(g, a, 'hlava')),
        h0 = a.rig.wp[a.ix.Head],
        ux = Math.sin(q.a),
        uz = Math.cos(q.a);
      let l,
        y,
        x,
        z;
      if (s < 0.95) ((l = (s / 0.95) * q.D * 0.8), (y = 0.3 + Math.sin((s / 0.95) * 3.14) * 3.4));
      else if (s < 1.35) ((l = q.D * (0.8 + ((s - 0.95) / 0.4) * 0.2)), (y = 0.18 + Math.abs(Math.sin(((s - 0.95) / 0.4) * 3.14)) * 0.7));
      else ((l = q.D), (y = 0.18));
      x = q.ax + ux * l;
      z = q.az + uz * l;
      const u = hl((s - 1.55) / 1.45);
      x += (h0.x - x) * u;
      z += (h0.z - z) * u;
      const zem = g.W.height(x, z) + y,
        top = hl((s - 2.75) / 0.3);
      C.set(x, zem + (h0.y - zem) * top + Math.sin(top * 3.14) * 0.5, z);
      const ot = (s < 1.4 ? s * 15 : 21 - u * 26) * (1 - top);
      Q_(H, h0, C, uz, -ux, ot);
      if (s > 1.4 && u < 1 && u > 0 && every('kut' + e.team.id, 0.16)) (g.decals.add(x, z, 0.28, [0.5, 0.02, 0.02], 0.8, 9), fx('bouch', { x, z, vol: 0.25 }));
    },
  },
  pustil(g, e, q) {
    if (q.j !== 'tycko') return;
    if (q.hl) q.hl.removeFromParent();
    if (q.pal) (fx('plop', { x: e.pos.x, z: e.pos.z, vol: 1 }), strik(g, A.set(e.pos.x, e.pos.y + 1.4, e.pos.z), 0, 3, 0, 8));
    else hlina(g, e.pos.x, e.pos.z, 20);
  },
  ud: {
    dira(g, n, m) {
      n.dx = m.x;
      n.dz = m.z;
      g.decals.add(m.x, m.z, (pul(n) ? 2 : 1.35) * 2, [1, 0.12, 0.05], 0.9, 0.8, { ring: 1 });
      bum('zem', m, 1);
    },
    vedle(g, n) {
      hlina(g, n.pos.x, n.pos.z, 26);
      fx('boing', { x: n.pos.x, z: n.pos.z });
    },
    nekouka(g, n) {
      sam(n);
      krv(g, n.pos.x, n.pos.y + 1.3, n.pos.z, 0.6);
    },
  },
};
// a rigid move of a piece of body: from h0 to P, turned by u around the horizontal axis (ax, az)
import * as T from 'three';
const M1 = new T.Matrix4(),
  M2 = new T.Matrix4(),
  OSA = V3();
export function Q_(m, h0, P, ax, az, u) {
  M1.makeRotationAxis(OSA.set(ax, 0, az).normalize(), u);
  M2.makeTranslation(-h0.x, -h0.y, -h0.z);
  m.matrix.makeTranslation(P.x, P.y, P.z).multiply(M1).multiply(M2);
  m.matrixWorldNeedsUpdate = true;
}

// ==================== LIŠKA BURGUNDA ====================
const KAD_R = 1.25;
const kadx = n => (pul(n) ? 1.35 : 1);
export const VINO = [0.45, 0.02, 0.1];
const liskac = {
  klid: 4,
  start(g, n, c, d) {
    if (!c || d > 22) return vypni(g, n, 1);
    faze(g, n, 'nap');
  },
  jinak(g, n, dt, c) {
    krouzi(g, n, dt, c, 7, 3.2);
    // the more she had, the less straight
    const p = n.x.pr || 0;
    if (p) n.yaw += Math.sin(g.time * 2.4) * 0.5 * p * dt * 2;
  },
  faze: {
    nap(g, n, dt, c, d, t) {
      stuj(n);
      n.face(c.pos.x, c.pos.z, dt, 9);
      if (t < 1.15) return;
      n.sx = n.pos.x;
      n.sz = n.pos.z;
      n.cx = c.pos.x + (c.vx || 0) * 0.3;
      n.cz = c.pos.z + (c.vz || 0) * 0.3;
      if (g.W.dist(n.cx, n.cz) < 1) ((n.cx = c.pos.x), (n.cz = c.pos.z));
      udal(g, n, 'cil', { x: r2(n.cx), z: r2(n.cz) });
      faze(g, n, 'skok');
    },
    skok(g, n, dt, c, d, t) {
      const k = Math.min(1, t / 0.8);
      n.v = 0;
      n.pos.x = n.sx + (n.cx - n.sx) * k;
      n.pos.z = n.sz + (n.cz - n.sz) * k;
      if (k < 1) return;
      g.W.collide(n.pos, 0.5);
      let b = null;
      for (const e of g.ents) if (!b && vol(g, e) && !(e.air > 0.9) && hyp(e.pos.x - n.pos.x, e.pos.z - n.pos.z) < 1.55 * kadx(n)) b = e;
      if (b) {
        chyt(g, n, b, 'lis', 3.7, { max: 7, tah: 1, bol: 1, vy: 6 });
        udal(g, n, 'dopad', { jo: 1 });
        return faze(g, n, 'lis');
      }
      udal(g, n, 'dopad', { jo: 0 });
      omraci(g, n, 2.8);
    },
    lis(g, n, dt, c, d, t) {
      stuj(n);
      if (!g.ents.some(e => e.nosi && e.nosi.i === n.i && e.nosi.j === 'lis')) return (udal(g, n, 'dopad', { jo: 0 }), omraci(g, n, 2.4));
      if (t > 2.3) faze(g, n, 'pije');
    },
    pije(g, n, dt, c, d, t) {
      stuj(n);
      if (t < 1.3) return;
      n.x.pr = (n.x.pr || 0) + 1;
      if (n.x.pr >= 3) {
        delete n.x.pr;
        udal(g, n, 'opila');
        return omraci(g, n, 3.2);
      }
      vypni(g, n);
    },
  },
  zmena(g, n, f) {
    if (f === 'nap' || f === 'lis' || f === 'pije') stoj(n);
    else lehni(n);
    if (f === 'nap') (bum('v_cink', n.pos, 1), (n.ci2 = 0));
    if (f === 'skok') (bum('pisk', n.pos, 0.8), fx('svist', { x: n.pos.x, z: n.pos.z }));
    if (f === 'pije') fx('hek', { x: n.pos.x, z: n.pos.z, vol: 0.5 });
    n.dup = 0;
  },
  vidi(g, n, dt, f, t) {
    G0 = g;
    rozbij(n, ['EarL', 'Tail2'], -1, 1);
    if (!n.a) return;
    if (f === 'nap' && t > 0.45 && !n.ci2) ((n.ci2 = 1), bum('v_cink', n.pos, 1));
    n.a.air = f === 'skok' ? Math.sin(cl(t / 0.8) * 3.14) * 3.6 : f === 'lis' ? Math.abs(Math.sin(t * 6.8)) * 0.75 : damp(n.a.air, 0, 12, dt);
    // she is a sommelier, so you are a vintage, so you get points
    if (f === 'pije' && t > 0.95 && !n.dup) ((n.dup = 1), g.pop(78 + ((n.i * 7 + (n.x.pr || 0) * 5) % 19) + ' / 100', V3(n.pos.x, n.pos.y + 3.2, n.pos.z), '#e9c66a'));
    if (f === 'lis') {
      const i = Math.floor((t * 6.8) / 3.14);
      if (i > n.dup) {
        n.dup = i;
        bum('v_slap', n.pos, 1);
        krv(g, n.pos.x, n.pos.y + 0.9, n.pos.z, 0.5);
        for (let j = 0; j < 12; j++) strik(g, A.set(n.pos.x, n.pos.y + 1, n.pos.z), Math.sin(j * 0.52) * 3.4, 3.6, Math.cos(j * 0.52) * 3.4, 1, 0.13);
        g.shake(0.18, g.me);
      }
    }
  },
  poza(g, n, a, f, t) {
    postoj(n, a);
    if (f === 'pije') natoc(a, -0.35 * hl(t / 0.4), 0, 0, 0.6);
    else if (n.x.pr && !n.x.toc) natoc(a, 0, 0, Math.sin(a.t * 2.4) * 0.16 * n.x.pr, 0.1);
    else if (!f) kulha(n, a);
    naZada(n, a);
  },
  rekv: {
    kad: {
      geo: q => {
        const N = 12;
        for (let i = 0; i < N; i++) {
          const u = (i / N) * 6.283,
            s = Math.sin(u) * KAD_R,
            c = Math.cos(u) * KAD_R;
          q.box([s, 0.45, c], [0.62, 0.9, 0.09], lin(i % 2 ? 0x8a5a2e : 0x9d6a38), W1, { x: [Math.cos(u), 0, -Math.sin(u)], z: [Math.sin(u), 0, Math.cos(u)] });
        }
        for (const y of [0.2, 0.72]) for (let i = 0; i < N; i++) q.tube([0, 1].map(j => [Math.sin(((i + j) / N) * 6.283) * 1.34, y, Math.cos(((i + j) / N) * 6.283) * 1.34]), 0.045, lin(0x55595f), W1, { n: 4 });
        q.tube([[0, 0.05, 0], [0, 0.55, 0]], 1.18, lin(0x6a0a1c), W1, { n: 12, cap1: true });
        for (let i = 0; i < 9; i++) q.ico([Math.sin(i * 2.4) * 0.28 * Math.sqrt(i), 0.58, Math.cos(i * 2.4) * 0.28 * Math.sqrt(i)], 0.13, lin(i % 2 ? 0x4a1040 : 0x7a1838), W1, { s: i });
      },
      at(m, g, n, a, f, t) {
        const s = kadx(n);
        if (f === 'skok' || f === 'lis' || f === 'pije' || (n.mrt && n.fin)) vzem(g, m, a.pos.x, a.pos.z, f === 'skok' ? a.air : 0, 0, s);
        else if (f === 'nap') vzem(g, m, a.pos.x, a.pos.z, 0, 0, s * hl(t / 0.35));
        else return false;
      },
    },
    sklenka: {
      geo: q => {
        q.tube([[0, 0, 0], [0, 0.03, 0]], [0.16, 0.14], lin(0xdfeef4), W1, { n: 8, cap1: true });
        q.tube([[0, 0.02, 0], [0, 0.32, 0]], 0.025, lin(0xdfeef4), W1, { n: 5 });
        q.tube([[0, 0.32, 0], [0, 0.45, 0], [0, 0.62, 0]], [0.05, 0.2, 0.22], lin(0x9a0f1c), W1, { n: 9, cap1: true });
        q.tube([[0, 0.62, 0], [0, 0.78, 0]], [0.222, 0.2], lin(0xdfeef4), W1, { n: 9 });
      },
      at(m, g, n, a, f, t) {
        if (n.x.toc || n.mrt) return false;
        if (f === 'pije') {
          a.mouth(m.position);
          m.position.y -= 0.35;
          m.rotation.set(-0.3 - 1.1 * hl((t - 0.15) / 0.5), a.yaw, 0, 'YXZ');
          return void m.scale.setScalar(1.5);
        }
        drzi(m, a, 'FR3', 0, 0, f === 'nap' ? Math.sin(t * 20) * 0.12 : 0, 1.3);
      },
    },
  },
  nes: {
    // upside down in the tub, then as flat as a cork mat
    lis(g, e, q, dt, n) {
      const t = q.t,
        a = e.a;
      if (t < 2.3) {
        if (n && e.mine) ((e.pos.x = n.pos.x), (e.pos.z = n.pos.z));
        const d = Math.floor((t * 6.8) / 3.14);
        e.air = 0;
        q.h = e.kind === 'dog' ? 0.3 : 0.9;
        q.rx = 3.14;
        q.ry = Math.sin(t * 8) * 0.4;
        q.dy = (e.kind === 'dog' ? 0.25 : -0.05) - Math.min(0.3, d * 0.06) - q.tr * 0.05;
        a.v = 5;
        e.v = 4;
        return;
      }
      if (!q.ven) {
        q.ven = 1;
        polit(g, e, 0.6);
        q.vx = 0;
        const u = q.y0;
        q.X = e.pos.x + Math.sin(u) * 2.4;
        q.Z = e.pos.z + Math.cos(u) * 2.4;
        q.fx = e.pos.x;
        q.fz = e.pos.z;
        fx('plop', { x: e.pos.x, z: e.pos.z, vol: 1 });
      }
      const k = cl((t - 2.3) / 0.5);
      q.max = q.tah = 0;
      q.rx = -1.57 * hl(k * 2);
      q.ry = 0;
      q.h = 0.1;
      q.dy = 0.15;
      if (e.mine) {
        e.pos.x = q.fx + (q.X - q.fx) * k;
        e.pos.z = q.fz + (q.Z - q.fz) * k;
      }
      e.air = Math.sin(k * 3.14) * 1.6;
      a.sq = 0.8;
      if (k < 1) strik(g, A.set(e.pos.x, e.pos.y + e.air, e.pos.z), 0, 0.5, 0, 2);
      else if (!q.pl) ((q.pl = 1), bum('v_slap', e.pos, 1), g.decals.add(e.pos.x, e.pos.z, 1.5, VINO, 0.85, 14));
    },
  },
  pustil(g, e, q) {
    if (q.j !== 'lis') return;
    fx('boing', { x: e.pos.x, z: e.pos.z });
    e.a.sq = 0.5;
  },
  ud: {
    cil: (g, n, m) => g.decals.add(m.x, m.z, 3.1 * kadx(n), [1, 0.12, 0.05], 0.95, 0.85, { ring: 1 }),
    dopad(g, n, m) {
      const R = 1.7 * kadx(n);
      bum('zem', n.pos, 1);
      for (let i = 0; i < 16; i++) g.parts.add(n.pos.x + Math.sin(i * 0.39) * R * 0.7, n.pos.y + 0.7, n.pos.z + Math.cos(i * 0.39) * R * 0.7, Math.sin(i * 0.39) * 4, 3.5, Math.cos(i * 0.39) * 4, { c: VINO, s: 0.22, g: 9, d: 0.9 });
      for (let i = 0; i < 5; i++) g.decals.add(n.pos.x + Math.sin(i * 1.26) * R * 0.8, n.pos.z + Math.cos(i * 1.26) * R * 0.8, 1.4, VINO, 0.8, 20);
      g.shake(0.4 * cl(1 - hyp(g.me.pos.x - n.pos.x, g.me.pos.z - n.pos.z) / 20), g.me);
      if (!m.jo) (sam(n), fx('svist', { x: n.pos.x, z: n.pos.z }), bum('v_kost', n.pos, 0.7));
    },
    opila(g, n) {
      sam(n);
      bum('chcip', n.pos, 0.8);
    },
  },
};

// ==================== BOBR HRÁZ ====================
const DEL = n => (pul(n) ? 10.5 : 8);
const PAD = 0.55;
const bobrak = {
  klid: 4,
  start(g, n, c, d) {
    if (!c) return vypni(g, n, 1.5);
    faze(g, n, 'jde');
  },
  jinak: (g, n, dt, c) => krouzi(g, n, dt, c, 8, 2.6),
  faze: {
    jde(g, n, dt, c, d, t) {
      if (d > 5.5 && t < 2.5) return void jdi(g, n, c.pos.x, c.pos.z, 7, dt);
      const u = uhel(n.pos, c.pos) + 1.05;
      let hx = n.pos.x,
        hz = n.pos.z;
      // room for the dam
      for (let i = 0; i < 12; i++) {
        const w = u + 2.6 + i * 0.52,
          x = n.pos.x + Math.sin(w) * 7.5,
          z = n.pos.z + Math.cos(w) * 7.5;
        if (volny(g, x, z, 1.6)) {
          hx = x;
          hz = z;
          break;
        }
      }
      if (n.hz === undefined || hyp(n.hx - n.pos.x, n.hz - n.pos.z) > 14) ((n.hx = hx), (n.hz = hz));
      udal(g, n, 'kmen', { x: r2(n.pos.x + Math.sin(u) * 1.7), z: r2(n.pos.z + Math.cos(u) * 1.7), hx: r2(n.hx), hz: r2(n.hz) });
      n.x.sm = r2(uhel({ x: n.kx, z: n.kz }, c.pos));
      faze(g, n, 'hlod');
    },
    hlod(g, n, dt, c, d, t) {
      stuj(n);
      n.yaw = uhel(n.pos, { x: n.kx, z: n.kz });
      // the trunk leans to where you stand. Run around him
      n.x.sm = r2(uhel({ x: n.kx, z: n.kz }, c.pos));
      if (t > 1.6) faze(g, n, 'pad');
    },
    pad(g, n, dt, c, d, t) {
      stuj(n);
      if (t < PAD) return;
      const u = n.x.sm,
        s = Math.sin(u),
        k = Math.cos(u),
        L = DEL(n),
        na = q => {
          const x = q.pos.x - n.kx,
            z = q.pos.z - n.kz,
            v = x * s + z * k;
          return v > 0.2 && v < L && Math.abs(x * k - z * s) < 0.95;
        };
      let b = null;
      udal(g, n, 'bum');
      for (const e of g.ents) {
        if (!e.a || e.nosi || !na(e) || e.air > 1.2) continue;
        if (!b && vol(g, e)) ((b = e), chyt(g, n, e, 'klada', 5, { max: 8, tah: 1, bol: 1, vy: 6 }));
        else g.hony.hurt(g, e, { vx: k * 6, vz: -s * 6, vy: 4, w: 'beran', n });
      }
      const q = wrap(uhel({ x: n.kx, z: n.kz }, n.pos) - u);
      if (Math.abs(q) < 0.62) {
        udal(g, n, 'nasebe');
        return omraci(g, n, 3.2);
      }
      n.nese = b;
      b ? faze(g, n, 'nese') : vypni(g, n);
    },
    nese(g, n, dt, c, d, t) {
      const e = n.nese;
      if (!e || !e.nosi || e.nosi.j !== 'klada') return vypni(g, n);
      if (t < 0.55) return void jdi(g, n, e.pos.x, e.pos.z, 5, dt);
      const l = hyp(n.hx - n.pos.x, n.hz - n.pos.z);
      if (l > 1.9 && t < 3) return void jdi(g, n, n.hx, n.hz, 5.5, dt);
      stuj(n);
      faze(g, n, 'cpe');
    },
    cpe(g, n, dt, c, d, t) {
      stuj(n);
      if (t > 0.7) vypni(g, n);
    },
  },
  konec: (g, n) => (delete n.x.sm, (n.nese = null)),
  zmena(g, n, f) {
    if (f === 'hlod') (stoj(n), (n.hl = 0));
    else lehni(n);
    if (f === 'pad') bum('v_praska', n.pos, 1.2);
    if (f === 'cpe') bum('v_slap', n.pos, 0.9);
  },
  vidi(g, n, dt, f, t) {
    G0 = g;
    rozbij(n, ['EarR', 'Tail'], 1, -1);
    if (n.kx === undefined) return;
    if (f === 'hlod' || f === 'pad') {
      if (n.x.sm !== undefined) n.smv = n.x.sm;
      if (f === 'hlod' && every('trs' + n.i, 0.06)) g.parts.add(n.kx, g.W.height(n.kx, n.kz) + 0.9, n.kz, rnd(-3, 3), rnd(1, 4), rnd(-3, 3), { c: [0.85, 0.65, 0.35], s: 0.1, g: 9, d: 0.6 });
      if (f === 'hlod' && every('hlo' + n.i, 0.2)) bum('v_hlod', n.pos, 0.8);
    }
  },
  poza(g, n, a, f, t) {
    postoj(n, a);
    if (f === 'hlod') return natoc(a, Math.sin(t * 34) * 0.05, Math.sin(t * 34) * 0.05, 0, 0.5);
    if (f === 'cpe') return natoc(a, 0.5 * Math.sin(cl(t / 0.5) * 3.14), 0, 0, 0.3, 0, 0, 0.8 * Math.sin(cl(t / 0.5) * 3.14));
    if (!f && !n.x.toc) kulha(n, a);
    naZada(n, a);
  },
  rekv: {
    // where it is going to fall
    stin: {
      geo: q => {
        for (let i = 0; i < 8; i++) q.box([0, 0, 0.06 + i * 0.125], [1.7 - (i % 2) * 0.3, 0.02, 0.085], lin(0xd2281e));
      },
      at(m, g, n, a, f) {
        if (f !== 'hlod' && f !== 'pad') return false;
        const L = DEL(n),
          s = Math.sin(n.smv),
          k = Math.cos(n.smv),
          y = g.W.height(n.kx, n.kz),
          y1 = g.W.height(n.kx + s * L, n.kz + k * L);
        m.position.set(n.kx, y + 0.28, n.kz);
        m.rotation.set(-Math.atan2(y1 - y, L), n.smv, 0, 'YXZ');
        m.scale.set(1, 1, L);
      },
    },
    kmen: {
      geo: q => {
        q.tube([[0, 0, 0], [0, 0.35, 0], [0, 0.75, 0], [0, 0.95, 0], [0, 1.4, 0], [0, 4, 0], [0, 7.6, 0]], [0.44, 0.42, 0.14, 0.14, 0.42, 0.38, 0.3], i => lin(i === 1 || i === 2 || i === 3 ? 0xe8c98a : 0x6a4a2c), W1, { n: 9, cap1: true });
        for (const [y, u] of [[3, 0.4], [4.4, 2.6], [5.6, 4.5], [6.6, 1.5]]) q.tube([[Math.sin(u) * 0.3, y, Math.cos(u) * 0.3], [Math.sin(u) * 0.95, y + 0.5, Math.cos(u) * 0.95]], [0.11, 0.05], lin(0x6a4a2c), W1, { n: 5 });
        q.ico([0, 7.9, 0], [0.9, 0.6, 0.9], lin(0x4a7a2c), W1, { wob: 0.2 });
      },
      at(m, g, n, a, f, t) {
        if (n.kx === undefined || (n.kmT && g.time > n.kmT)) return false;
        vzem(g, m, n.kx, n.kz, 0, 0, 1);
        let k = 0;
        if (f === 'hlod') k = 0.05 + 0.07 * hl(t / 1.6) + Math.sin(t * 30) * 0.012;
        else if (f === 'pad') k = 0.12 + 1.42 * cl(t / PAD) ** 2.2;
        else k = 1.54;
        m.rotation.set(k, n.smv || 0, 0, 'YXZ');
        const s = (DEL(n) / 8) * (f === 'hlod' ? hl(t / 0.25) : 1);
        m.scale.set(1, Math.max(0.01, s), 1);
        if (k > 1.5) m.position.y += 0.35;
      },
    },
    // logs, bones, somebody's boots
    hraz: {
      geo: q => {
        for (let i = 0; i < 9; i++) {
          const y = 0.2 + Math.floor(i / 4) * 0.34,
            z = ((i % 4) - 1.5 + (i > 3 ? 0.5 : 0)) * 0.42;
          q.tube([[-1.5 + (i % 3) * 0.25, y, z], [1.4 - (i % 2) * 0.3, y + 0.06, z + (i % 2 ? 0.2 : -0.15)]], 0.2, lin(i % 2 ? 0x6a4a2c : 0x7d5a36), W1, { n: 7, cap0: true, cap1: true });
        }
        for (let i = 0; i < 5; i++) {
          const x = -1.1 + i * 0.55,
            z = i % 2 ? 0.6 : -0.6;
          q.tube([[x, 0.5, z], [x + 0.25, 1.15, z * 1.4]], 0.055, lin(0xf3ead2), W1, { n: 5 });
          q.ico([x + 0.27, 1.2, z * 1.4], 0.1, lin(0xf3ead2), W1, { s: i });
        }
        // a boot that nobody came back for
        q.tube([[0.9, 1.0, 0.1], [0.95, 1.4, 0.1]], 0.12, lin(0x3b5a8a), W1, { n: 6 });
        q.box([0.97, 1.48, 0.18], [0.2, 0.15, 0.4], lin(0x7a3a1c));
      },
      at(m, g, n) {
        if (n.vhx === undefined) return false;
        vzem(g, m, n.vhx, n.vhz, 0, 1, 1.1);
      },
    },
  },
  nes: {
    // flat under the trunk, a log in his teeth, a log in his dam
    klada(g, e, q, dt, n) {
      const f = n ? n.fk : '',
        a = e.a,
        pes = e.kind === 'dog';
      q.h = 0.2;
      if (q.t < 0.55 || !n || !n.a) {
        q.rx = -1.57;
        q.dy = 0.1;
        a.sq = 0.75;
        e.air = 0;
        if (!q.pl) ((q.pl = 1), krv(g, e.pos.x, e.pos.y + 0.3, e.pos.z, 1.2), polit(g, e, 0.4));
        return;
      }
      if (f === 'nese') {
        n.a.mouth(A);
        if (e.mine) ((e.pos.x = A.x), (e.pos.z = A.z));
        e.yaw = n.a.yaw + 1.57;
        q.rx = -1.57;
        q.h = pes ? 0.3 : 0.9;
        q.dy = 0;
        q.rz = Math.sin(q.t * 11) * 0.12;
        e.air = Math.max(0, A.y - g.W.height(A.x, A.z) - q.h + 0.05);
        a.v = e.v = 3;
        if (every('kla' + e.team.id, 0.1)) strik(g, A, 0, 0.5, 0, 2);
        return;
      }
      // plugged in
      if (n.vhx !== undefined && q.t > 0.6) {
        if (!q.za) ((q.za = 1), fx('zapich', { x: n.vhx, z: n.vhz }), bum('v_kost', n.pos, 0.8));
        if (e.mine) ((e.pos.x = n.vhx), (e.pos.z = n.vhz));
        e.yaw = 1;
        q.rx = 2.7;
        q.rz = Math.sin(q.t * 9) * 0.15 + q.tr * 0.2;
        q.h = pes ? 0.3 : 0.9;
        q.dy = pes ? 0.7 : 0.35;
        e.air = 0;
        a.v = e.v = 5;
      }
    },
  },
  pustil: (g, e, q) => q.j === 'klada' && fx('plop', { x: e.pos.x, z: e.pos.z, vol: 1 }),
  ud: {
    kmen(g, n, m) {
      n.kx = m.x;
      n.kz = m.z;
      n.vhx = m.hx;
      n.vhz = m.hz;
      n.kmT = 0;
      bum('zem', m, 0.9);
    },
    bum(g, n) {
      const L = DEL(n);
      n.kmT = g.time + 3;
      bum('zem', n.pos, 1.3);
      for (let i = 1; i < 8; i++) g.parts.dust(n.kx + (Math.sin(n.smv) * L * i) / 8, n.kz + (Math.cos(n.smv) * L * i) / 8, 5, g.dirt(n.pos), 2.2);
      g.shake(0.7 * cl(1 - hyp(g.me.pos.x - n.kx, g.me.pos.z - n.kz) / 25), g.me);
    },
    nasebe(g, n) {
      sam(n);
      krv(g, n.pos.x, n.pos.y + 0.8, n.pos.z, 1);
      bum('v_kost', n.pos, 1.3);
    },
  },
};

// ==================== JEZEVEC PARNÍK ====================
const PARA = 10;
const parnik = {
  klid: 4,
  start(g, n, c, d) {
    if (!c) return vypni(g, n, 1.5);
    faze(g, n, 'jde');
  },
  jinak: (g, n, dt, c) => krouzi(g, n, dt, c, 7, 2.4),
  faze: {
    jde(g, n, dt, c, d, t) {
      if (d > 6.5 && t < 2.5) return void jdi(g, n, c.pos.x, c.pos.z, 7, dt);
      n.x.uh = r2(uhel(n.pos, c.pos));
      n.yaw = n.x.uh;
      let k = null;
      // a cold tub not far from whom he is going to boil
      for (let i = 0; i < 16 && !k; i++) {
        const u = n.x.uh + (i % 2 ? -1 : 1) * (1.2 + Math.floor(i / 2) * 0.25),
          x = c.pos.x + Math.sin(u) * 6,
          z = c.pos.z + Math.cos(u) * 6;
        if (volny(g, x, z, 1.3)) k = { x, z };
      }
      k ||= { x: c.pos.x, z: c.pos.z };
      udal(g, n, 'sauna', { x: r2(k.x), z: r2(k.z) });
      n.vz = 0;
      faze(g, n, 'lije');
    },
    lije(g, n, dt, c, d, t) {
      stuj(n);
      n.yaw = n.x.uh;
      if (t > 1.25) faze(g, n, 'mava');
    },
    mava(g, n, dt, c, d, t) {
      stuj(n);
      n.yaw = n.x.uh;
      if (t < 0.25) return void (n.uz = []);
      const R = (t - 0.25) * 13,
        W = pul(n) ? 3.2 : 0.75;
      for (const e of g.ents) {
        if (n.uz.includes(e) || !vol(g, e)) continue;
        const l = hyp(e.pos.x - n.pos.x, e.pos.z - n.pos.z);
        if (l > R || l > PARA || Math.abs(wrap(uhel(n.pos, e.pos) - n.x.uh)) > W + 0.4 / Math.max(1, l)) continue;
        n.uz.push(e);
        chyt(g, n, e, 'var', 4.6, { max: 0, bol: 1, sam: 1, x: n.vkx, z: n.vkz, a: r2(uhel(n.pos, e.pos)) });
      }
      if (t > 1.2) vypni(g, n);
    },
  },
  konec: (g, n) => delete n.x.uh,
  rana(g, n, m) {
    const pes = !m.id || m.b;
    if (n.x.toc) return void (pes && !n.bezR && udal(g, n, 'rucnik', { t: m.t }));
    if (!n.x.fa && !pes) return;
    if (!pes) {
      if (n.x.fa === 'jde' || (n.vz = (n.vz || 0) + m.d) < n.hpM * 0.09) return;
    } else if (g.time < (n.ruT || 0)) return;
    n.ruT = g.time + 7;
    udal(g, n, 'rucnik', { t: m.t });
    omraci(g, n, 3);
  },
  zmena(g, n, f) {
    if (f === 'lije' || f === 'mava') stoj(n);
    else lehni(n);
    if (f === 'lije') bum('v_para', n.pos, 1);
    if (f === 'mava') fx('svist', { x: n.pos.x, z: n.pos.z, vol: 1 });
    n.vln = 0;
  },
  vidi(g, n, dt, f, t) {
    G0 = g;
    rozbij(n, ['EarL', 'BL3'], -1, 1);
    const s = Math.sin(n.x.uh ?? n.yaw),
      c = Math.cos(n.x.uh ?? n.yaw),
      kx = n.pos.x + s * 1.9,
      kz = n.pos.z + c * 1.9;
    if (n.bezR && !n.x.toc) n.bezR = null;
    if (every('par' + n.i, 0.22)) dym(g, n.pos.x, n.pos.y + 1.6, n.pos.z, 0.95, 0.13);
    if (f === 'lije' && t > 0.3) for (let i = 0; i < 2; i++) g.parts.add(kx + rnd(-0.3, 0.3), n.pos.y + 0.6, kz + rnd(-0.3, 0.3), rnd(-0.5, 0.5), 4 + t * 2, rnd(-0.5, 0.5), { c: [0.96, 0.97, 1], s: 0.16 + t * 0.06, grow: 0.25, g: -0.5, drag: 1, d: 0.8 });
    if (f === 'mava' && t > 0.2 && t < 1.1) {
      if (!n.vln) ((n.vln = 1), bum('v_para', n.pos, 1.3), g.shake(0.25, g.me));
      const R = (t - 0.25) * 13,
        W = pul(n) ? 3.14 : 0.75,
        N = pul(n) ? 14 : 6;
      if (R < PARA + 1)
        for (let i = 0; i <= N; i++) {
          const u = (n.x.uh ?? n.yaw) + (i / N - 0.5) * 2 * W;
          g.parts.add(n.pos.x + Math.sin(u) * R, n.pos.y + rnd(0.3, 1.5), n.pos.z + Math.cos(u) * R, Math.sin(u) * 6, 0.5, Math.cos(u) * 6, { c: i % 3 ? [0.97, 0.97, 1] : [1, 0.6, 0.45], s: 0.17, grow: 0.2, g: -0.4, drag: 2, d: 0.55 });
        }
    }
  },
  poza(g, n, a, f, t) {
    postoj(n, a);
    if (f === 'mava') return natoc(a, 0.15, Math.sin(t * 9) * 0.6, 0, 0.5);
    if (n.x.toc && n.bezR) {
      // caught without the towel: knees together, paws in front
      const r = a.rig,
        ix = a.ix;
      natoc(a, -1.0, 0, Math.sin(a.t * 14) * 0.05, 0.5, 0, 0.35, 0);
      for (const s of [1, -1]) {
        A.copy(r.wp[ix.Hips]).add(B.set(s * 0.12, -0.05, 0.9 * (a.H.r || 0.6)).applyAxisAngle(C.set(0, 1, 0), a.yaw));
        const l = s > 0 ? 'FL' : 'FR';
        ik2(r, ix[l], ix[l + '2'], ix[l + '3'], A, B.set(s, 0, 0.3).applyAxisAngle(C, a.yaw));
      }
      return;
    }
    if (!f) kulha(n, a);
    naZada(n, a);
  },
  rekv: {
    // decent under everything
    plavky: {
      geo: q => q.tube([[0, 0, -0.32], [0, -0.02, -0.12], [0, 0, 0.16]], [0.8, 0.88, 0.9], i => lin(i % 2 ? 0xd2281e : 0xf4f2ec), W1, { n: 10 }),
      at: (m, g, n, a) => naTele(m, a, 'Hips', 0, 0.02, 0, (a.H.r || 0.6) * 1.02),
    },
    sukne: {
      geo: q => q.tube([[0, 0, -0.42], [0, -0.03, -0.1], [0, 0, 0.42]], [0.92, 1.0, 0.96], lin(0xfaf8f2), W1, { n: 11 }),
      at: (m, g, n, a) => (n.x.toc && n.bezR ? false : naTele(m, a, 'Hips', 0, 0.02, 0, (a.H.r || 0.6) * 1.08)),
    },
    rucnik: {
      geo: q => {
        for (let i = 0; i < 6; i++) q.box([0, -0.12 - i * 0.22, Math.sin(i * 0.9) * 0.07], [0.95, 0.23, 0.05], lin(i === 1 || i === 4 ? 0xd2281e : 0xfaf8f2));
      },
      at(m, g, n, a, f, t) {
        if (n.x.toc && n.bezR) {
          // the thief has it in his teeth
          const d = n.bezR.a && n.bezR;
          if (!d) return false;
          d.a.mouth(m.position);
          m.rotation.set(0.6 + Math.sin(g.time * 14) * 0.3, d.yaw, 0, 'YXZ');
          return void m.scale.setScalar(0.9);
        }
        if (f === 'mava') return void drzi(m, a, 'FR3', -1.9 + Math.sin(t * 9) * 1.3, 0, Math.sin(t * 9) * 0.6, 1.5);
        naTele(m, a, 'Chest', 0, (a.H.r || 0.6) * 1.05, 0.1, 0.75);
        m.rotateX(1.35);
      },
    },
    nabera: {
      geo: q => {
        q.tube([[0, 0, 0], [0, 0, 0.9]], 0.035, lin(0x9d6a38), W1, { n: 5 });
        q.tube([[0, -0.1, 1.02], [0, 0.12, 1.02]], [0.14, 0.19], lin(0xc07a3a), W1, { n: 8, cap0: true });
      },
      at: (m, g, n, a, f, t) => (f === 'lije' ? drzi(m, a, 'FR3', 0.2 + 0.9 * hl((t - 0.2) / 0.3), 0, 0, 1.2) : false),
    },
    kamna: {
      geo: q => {
        q.box([0, 0.3, 0], [0.95, 0.6, 0.95], lin(0x2c2c30));
        q.box([0, 0.3, 0.485], [0.5, 0.26, 0.02], lin(0xff7a1c));
        for (let i = 0; i < 12; i++) q.ico([Math.sin(i * 2.4) * 0.11 * Math.sqrt(i), 0.68 + (i < 4 ? 0.12 : 0), Math.cos(i * 2.4) * 0.11 * Math.sqrt(i)], 0.17, lin(i % 3 ? 0x6e6a66 : 0xb0482c), W1, { wob: 0.15, s: i });
      },
      at(m, g, n, a, f, t) {
        if ((f !== 'lije' && f !== 'mava') || n.x.uh === undefined) return false;
        vzem(g, m, n.pos.x + Math.sin(n.x.uh) * 1.9, n.pos.z + Math.cos(n.x.uh) * 1.9, 0, n.x.uh + 3.14, f === 'lije' ? hl(t / 0.25) : 1);
      },
    },
    kad: {
      geo: q => {
        const N = 10;
        for (let i = 0; i < N; i++) {
          const u = (i / N) * 6.283;
          q.box([Math.sin(u) * 0.95, 0.5, Math.cos(u) * 0.95], [0.6, 1, 0.09], lin(i % 2 ? 0xb07a45 : 0xc08a52), W1, { x: [Math.cos(u), 0, -Math.sin(u)], z: [Math.sin(u), 0, Math.cos(u)] });
        }
        q.tube([[0, 0.05, 0], [0, 0.82, 0]], 0.9, lin(0x5ac8f0), W1, { n: 10, cap1: true });
        for (let i = 0; i < 5; i++) q.box([Math.sin(i * 2.4) * 0.45, 0.86, Math.cos(i * 2.4) * 0.45], [0.26, 0.2, 0.26], lin(0xeafaff));
      },
      at(m, g, n) {
        if (n.vkx === undefined || g.time > n.vkT) return false;
        vzem(g, m, n.vkx, n.vkz, 0, 0, 1.1);
      },
    },
  },
  nes: {
    // boiled red with blisters, hops by himself; the tub cools him at once
    var(g, e, q, dt, n) {
      const a = e.a,
        t = q.t;
      if (q.chl) {
        const k = (t - q.chl) / 0.75;
        if (e.mine) ((e.pos.x = q.x), (e.pos.z = q.z));
        e.air = 0.25 * Math.sin(cl(k) * 3.14);
        q.dy = -0.5;
        dym(g, e.pos.x, e.pos.y + 1.2, e.pos.z, 0.95, 0.5, 2.4);
        barva(a, 0.95, 0.15 + 0.5 * cl(k), 0.1 + 0.5 * cl(k), 0.75 * (1 - cl(k)));
        if (e.mine && k > 1) pust(g, e, { vx: Math.sin(q.a) * 2.5, vy: 6, vz: Math.cos(q.a) * 2.5, w: 1 });
        return;
      }
      tvar(a, 'puchyre');
      barva(a, 0.95, 0.1, 0.05, 0.62 + Math.sin(t * 15) * 0.12);
      if (t < 0.3 && e.mine) {
        e.pos.x += Math.sin(q.a) * 8 * dt;
        e.pos.z += Math.cos(q.a) * 8 * dt;
        g.W.collide(e.pos, 0.3);
      } else if (e.mine && e.ctl === 'bot') {
        q.ba = uhel(e.pos, q) - Math.sin(t * 1.7);
        chodi(g, e, q, dt, 5.6);
      } else chodi(g, e, q, dt, 5, Math.sin(t * 5) * 0.25);
      e.air = Math.abs(Math.sin(t * 9)) * 0.5;
      q.rz = Math.sin(t * 9) * 0.15;
      dym(g, e.pos.x, e.pos.y + e.air + 0.7, e.pos.z, 0.95, 0.24, 1.6);
      if (every('sma' + e.team.id + e.kind, 0.36)) (fx('sust', { x: e.pos.x, z: e.pos.z, vol: 0.5 }), bum('v_para', e.pos, 0.25));
      if (hyp(e.pos.x - q.x, e.pos.z - q.z) < 1.35 && t > 0.3) {
        q.chl = t;
        q.T = t + 2;
        q.bol = 0;
        e.v = 0;
        fx('plop', { x: q.x, z: q.z, vol: 1 });
        bum('v_para', q, 1.2);
        for (let i = 0; i < 18; i++) g.parts.add(q.x, e.pos.y + 1, q.z, rnd(-3, 3), rnd(3, 6), rnd(-3, 3), { c: [0.6, 0.88, 1], s: 0.16, g: 9, d: 0.9 });
      }
    },
  },
  pustil(g, e, q) {
    if (q.j !== 'var') return;
    // the boiled skin comes off, there is a new one under it
    if (!q.chl) (krv(g, e.pos.x, e.pos.y + 0.6, e.pos.z, 0.7), bum('v_slap', e.pos, 0.8), polit(g, e, 0.3));
  },
  ud: {
    sauna(g, n, m) {
      n.vkx = m.x;
      n.vkz = m.z;
      n.vkT = g.time + 8;
      bum('zem', m, 0.6);
    },
    rucnik(g, n, m) {
      const t = g.teams.find(q => q.id === m.t);
      n.bezR = (t && t.dog) || { x: 1 };
      n.a?.do('sit', 0.01);
      fx('au', { x: n.pos.x, z: n.pos.z, p: 0.6 });
      fx('svist', { x: n.pos.x, z: n.pos.z });
      if (n.a) n.a.face.blush = 1;
    },
  },
};
export default { kunak, srnak, krtak, liskac, bobrak, parnik };
