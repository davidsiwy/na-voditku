// OKNO: one beer too many. Black, three overheard sentences, and both wake up in the middle of the evidence.
import * as T from 'three';
import { fx, sample } from '../audio.js';
const V3 = (x, y, z) => new T.Vector3(x, y, z), hyp = Math.hypot;

// put a body somewhere, only on the phone that computes it
function put(g, e, x, z, yaw) {
  if (!e.mine) return;
  const p = V3(x, 0, z);
  g.W.collide(p, .4);
  e.pos.set(p.x, g.W.height(p.x, p.z), p.z);
  Object.assign(e, { vx: 0, vz: 0, v: 0, vy: 0, air: 0, run: 0, thr: null, trip: null, yaw });
  if (e.kind === 'owner') {
    e.down = 2.4;
    e.a.fallT = 2.8;
    e.a.setMode('stand');
    e.a.setMode('fall');
  } else e.a.do('sit', 2.4);
}
const pair = (g, t, x, z, yaw = 0) => {
  put(g, t.dog, x, z, yaw);
  put(g, t.owner, x + 1.5, z + .9, yaw + 1);
  t.leash.init = false;
  g.snap = 1;
};
const at = (g, type) => (g.npcs.find(n => n.type === type) || { pos: g.team0.dog.pos }).pos;
const hat = (e, k) => { if (e.mine) e.x.hlava = k; };

// the longest free straight run downhill near a path, found once
let hill;
const findHill = W => hill ||= (() => {
  let best = null;
  for (const n of W.nodes)
    for (let i = 0; i < 8; i++) {
      const a = i * .7854, h0 = W.height(n.x, n.z);
      let ok = true, drop = 0;
      for (let d = 4; d <= 36 && ok; d += 4) {
        const x = n.x + Math.sin(a) * d, z = n.z + Math.cos(a) * d;
        ok = W.dist(x, z) > 2 && !W.near(x, z, 1.1, []).length;
        drop = h0 - W.height(x, z);
      }
      if (ok && (!best || drop > best.drop)) best = { x: n.x, z: n.z, a, drop };
    }
  return best;
})();

// place: every phone of the pair, host: the phone that simulates people, step: while the evidence lasts
export const NOCI = [
  { id: 'kuzel', t: [['23:10', 'Jedno malý a jdem.'], ['1:40', 'Já bych to uhnul.'], ['3:55', 'Pane strážníku, půjčte mi to.']],
    place(g, t) { const h = g.hole; pair(g, t, h.x + 3, h.z + 2.6, 3); hat(t.dog, 'kuzel'); hat(t.owner, 'cepice'); } },
  { id: 'psi', t: [['0:05', 'Tenhle pes je taky náš.'], ['1:50', 'A tenhle taky.'], ['3:20', 'Kdo je spočítá?']],
    place(g, t) { pair(g, t, 392, 41, 1); hat(t.owner, 'venec'); },
    host(g, t) {
      for (const n of g.npcs) if (n.type === 'dog' && !n.o.mops && !n.latch) { n.pack = t.dog; n.packT = 75; }
    } },
  { id: 'zlato', t: [['22:30', 'Kolik si takhle vyděláš?'], ['0:45', 'A ta barva jde dolů?'], ['2:15', 'Nehejbej se.']],
    place(g, t) { const p = at(g, 'statue'); pair(g, t, p.x + 3.2, p.z + 1.4, 2.2); for (const e of [t.dog, t.owner]) if (e.mine) e.x.zlato = 1; } },
  { id: 'vozik', t: [['23:55', 'Kdo chce vidět, jak řídím?'], ['2:10', 'Brzdy? Jaký brzdy?'], ['5:02', 'Drž mi pivo.']], quick: 1,
    place(g, t) {
      const h = findHill(g.W), c = g.carts && g.carts.find(q => !q.by);
      pair(g, t, h.x, h.z, h.a);
      if (!c || !t.owner.mine) return;
      Object.assign(c, { x: h.x, z: h.z, yaw: h.a, r: 0 });
      Object.assign(t.owner, { down: 0 });
      t.owner.a.setMode('stand');
      g.cartOn(t, c);
      t.owner.vx = Math.sin(h.a) * 11;
      t.owner.vz = Math.cos(h.a) * 11;
    } },
  { id: 'joga', t: [['22:50', 'Já jsem úplně v klidu.'], ['0:30', 'Kdo je tady instruktor?'], ['4:15', 'A teď všichni za mnou.']],
    place(g, t) { pair(g, t, 296, 83, 2); hat(t.dog, 'venec'); },
    host(g, t) {
      for (const n of g.npcs) if (n.type === 'joga') { n.pack = t.dog; n.packT = 75; }
    } },
  { id: 'ucet', t: [['1:10', 'Dneska to platím já.'], ['1:11', 'Všem.'], ['1:12', 'Všem psům.']],
    place(g, t) {
      const p = g.W.poi('parky2');
      pair(g, t, p.x + 3, p.z + 5, 1);
      hat(t.owner, 'ucet');
      if (!t.owner.mine) return;
      g.earn(t, -Math.min(120, t.money), 'Účet');
      for (let i = 0; i < 7; i++) g.addFood('parek', p.x + 3 + Math.sin(i * .9) * 3, p.z + 5 + Math.cos(i * .9) * 3, 1);
    },
    host(g, t) {
      for (const n of g.npcs) if (n.type === 'dog' && !n.latch) { n.call = 14; n.ce = t.owner; }
    } },
];

// the black film with a clock, runs on both phones of the pair at the same time
export function oknoMode(g, t, i, done) {
  const N = NOCI[i % NOCI.length], box = document.createElement('div');
  box.id = 'okno';
  box.innerHTML = '<b></b><p></p>';
  const [clock, line] = box.children;
  let time = 0, k = -1, moved = 0;
  return {
    id: 'okno', input: 'none',
    open() {
      g.ui.root.append(box);
      sample('chro', { vol: .5, at: .7 });
    },
    step(_, dt) {
      time += dt;
      box.style.opacity = time < .5 ? time * 2 : time > 6.2 ? Math.max(0, 1 - (time - 6.2) * 2) : 1;
      const q = time < .8 ? -1 : Math.min(2, Math.floor((time - .8) / 1.75));
      if (q !== k) {
        k = q;
        clock.textContent = N.t[q][0];
        line.textContent = N.t[q][1];
        fx('klik', { vol: .4 });
      }
      if (time > 5.9 && !moved) {
        moved = 1;
        for (const e of [t.dog, t.owner]) if (e.mine) { delete e.x.hlava; delete e.x.zlato; }
        N.place(g, t);
        if (g.simHost()) N.host && N.host(g, t);
        done(N);
      }
      if (time > 6.7) g.closeMode();
    },
    act() { return null; },
    close() {
      box.remove();
      if (!moved) { moved = 1; N.place(g, t); done(N); }
    },
  };
}

// gold paint: people pay as long as both stand still
export function zlatoStep(g, t, S, dt) {
  for (const e of g.ents) {
    const u = e.a && e.a.mesh.material.uniforms.uFlash, on = e.x && e.x.zlato;
    if (u && (on || e.zl)) {
      u.value.set(1, .62, .08, on ? .62 : 0);
      e.zl = on;
    }
  }
  if (!t.dog.mine || !t.dog.x.zlato) return;
  const still = hyp(t.dog.vx, t.dog.vz) < .25 && (t.owner.sp || 0) < .25 && t.dog.air <= 0;
  S.stat = still ? (S.stat || 0) + dt : 0;
  if (S.stat > 2.2) {
    S.stat = 0;
    fx('cink', { x: t.dog.pos.x, z: t.dog.pos.z, vol: .7 });
    const p = t.dog.pos;
    g.parts.add(p.x + 1.4, p.y + 1.8, p.z + .6, -1.6, 1.6, -.4, { c: [1, .8, .2], glow: 1.2, s: .04, g: 8, d: 1 });
    g.earn(t, 8, 'Sousoší');
  }
}
