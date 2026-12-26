// In front of the pub: the scale, the chalk board with the debt, the wall that fills up. Built out of doors, for the park only.
import * as T from 'three';
import { clamp, damp, dampA, V3 } from '../actors.js';
import { lin, mulc, toGeo, rng } from '../lp.js';
import { flatMat } from '../gfx.js';
import { fx, sample, every } from '../audio.js';
import { OWNERS, dress } from '../roster.js';
import { AI } from '../npc.js';
import { KINDS, thingGeo, thingMat, thingMesh } from './veci.js';
import { snd } from './zvuky.js';

const W1 = [[0, 1]],
  hyp = Math.hypot;
export const SCALE = { x: -150, z: 84.4, r: 1.35 };
const BOARD = { x: -154.6, z: 88.6, yaw: 1.95, w: 3.1, h: 1.75 },
  WALL = { x: -143.4, z: 71.4, w: 12.4, h: 3.5, cols: 5, rows: 3 },
  MILAN = { x: -152.4, z: 87.1, yaw: 1.9 };
// order on the wall; what is not in the game yet has no outline
export const ORDER = ['pracka', 'sud', 'gauc', 'vana', 'pneu', 'kanoe', 'zvon', 'klavir', 'mrazak', 'skrin', 'kadibudka', 'kanec', 'flipr', 'socha', 'sejf'];
export const MILAN_SAY = {
  first: ['Osmdesát tisíc. Mně to je jedno, jemu ne.'],
  sold: ['Napíšu to. Křída je na dluh taky.', 'To se sem ještě vejde.', 'Kdo to bude utírat?', 'Tohle jsem míval doma.', 'Dám to k tomu ostatnímu.', 'Hezký. Ošklivý, ale hezký.', 'Na tohle čeká žena.', 'Ještě pár a uvidíte dno.'],
  zero: ['Ta tabule je najednou nějaká prázdná.'],
};
const UPY = 4.4; // how high the chair hangs when nothing is paid
const cz = n => Math.round(n).toLocaleString('cs-CZ');

export class Pub {
  constructor(g) {
    this.g = g;
    this.root = new T.Group();
    g.scene.add(this.root);
    this.shown = null; // number that is written on the board now
    this.hist = [];
    this.fills = {};
    this.scale();
    this.board();
    this.wall();
    this.chair();
  }
  add(geo, x, y, z, yaw = 0, mat = thingMat()) {
    const m = new T.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.rotation.y = yaw;
    m.layers.enable(2);
    this.root.add(m);
    return m;
  }
  // a cattle scale: plate in the ground, a post with a clock face and a bell on top
  scale() {
    const W = this.g.W,
      y = W.height(SCALE.x, SCALE.z),
      red = lin(0xc23a2a),
      steel = lin(0x8d959c);
    this.plate = this.add(
      toGeo(q => {
        q.box([0, 0.02, 0], [2.7, 0.1, 2.7], lin(0x5a5f66), W1, { m: [0.7, 0, 0] });
        for (let i = 0; i < 6; i++) q.box([-1.1 + i * 0.44, 0.08, 0], [0.05, 0.03, 2.5], steel, W1, { m: [1, 0, 0] });
        for (const s of [1, -1]) q.box([0, 0.03, s * 1.42], [2.9, 0.12, 0.14], lin(0xe8b52a));
        for (const s of [1, -1]) q.box([s * 1.42, 0.03, 0], [0.14, 0.12, 2.9], lin(0xe8b52a));
      }, 5, 0.06),
      SCALE.x, y, SCALE.z,
    );
    const px = SCALE.x - 1.9,
      pz = SCALE.z - 2,
      yaw = 1.2, // the face looks at whoever comes up the path
      sy = Math.sin(yaw),
      cy = Math.cos(yaw),
      py = W.height(px, pz);
    this.add(
      toGeo(q => {
        q.box([0, 0.08, 0], [0.6, 0.16, 0.5], steel);
        q.tube([[0, 0, 0], [0, 1.9, 0]], [0.14, 0.1], red, W1, { n: 7, m: [0.5, 0, 0] });
        const c = [];
        for (let i = 0; i <= 18; i++) c.push([Math.sin((i / 18) * 6.283) * 0.62, 2.45 + Math.cos((i / 18) * 6.283) * 0.62, 0]);
        q.tube(c, 0.07, red, W1, { n: 6, ref: [0, 0, 1], cap0: false, cap1: false, m: [0.6, 0, 0] });
        q.loft([{ p: [0, 2.45, -0.06], r: [0.6, 0.6], x: [1, 0, 0], z: [0, 1, 0] }, { p: [0, 2.45, 0.02], r: [0.6, 0.6], x: [1, 0, 0], z: [0, 1, 0] }], { n: 18, e: 2, col: lin(0xf6f1e2), cap0: true, cap1: true, wob: 0 });
        for (let i = 0; i <= 10; i++) {
          const a = -2.3 + (i / 10) * 4.6;
          q.box([Math.sin(a) * 0.5, 2.45 + Math.cos(a) * 0.5, 0.03], [i % 5 ? 0.02 : 0.04, i % 5 ? 0.07 : 0.12, 0.01], i > 7 ? red : lin(0x222226), W1, { x: [Math.cos(a), -Math.sin(a), 0], y: [Math.sin(a), Math.cos(a), 0] });
        }
        q.tube([[0, 3.05, 0], [0, 3.3, 0], [0, 3.36, 0.2]], 0.035, steel, W1, { n: 5 });
      }, 7, 0.05),
      px, py, pz, yaw,
    );
    this.needle = this.add(
      toGeo(q => {
        q.box([0, 0.2, 0], [0.035, 0.52, 0.015], lin(0x1a1a1e), W1, { taper: [0.3, 1] });
        q.ico([0, 0, 0], 0.05, red);
      }, 3),
      px + sy * 0.06, py + 2.45, pz + cy * 0.06, yaw,
    );
    this.needle.rotation.order = 'YXZ';
    this.bell = this.add(
      toGeo(q => q.loft([[0, 0.17], [0.05, 0.16], [0.16, 0.1], [0.24, 0.05]].map(([b, r]) => ({ p: [0, b - 0.24, 0], r: [r, r] })), { n: 9, e: 2, col: lin(0xe0a92e), cap1: true, m: [1.6, 0, 0], wob: 0 }), 4),
      px + sy * 0.2, py + 3.36, pz + cy * 0.2,
    );
    W.addCircle(px, pz, 0.22, 3);
    this.kg = 0; // where the needle points
    this.kgV = 0;
  }
  // the debt in chalk
  board() {
    const W = this.g.W,
      B = BOARD;
    const y = W.height(B.x, B.z) + 0.75;
    this.by = y;
    this.frame = this.add(
      toGeo(q => {
        const d = lin(0x6b4226);
        for (const s of [1, -1]) {
          q.box([s * (B.w / 2 - 0.12), 0.35, -0.08], [0.12, 2.6, 0.1], d);
          q.box([0, s * (B.h / 2 + 0.05) + B.h / 2, 0], [B.w + 0.22, 0.12, 0.12], mulc(d, 1.25));
          q.box([s * (B.w / 2 + 0.05), B.h / 2, 0], [0.12, B.h, 0.12], mulc(d, 1.25));
        }
        q.box([0, B.h / 2, -0.04], [B.w, B.h, 0.05], lin(0x1d2a24));
        q.box([0.5, -0.08, 0.1], [0.5, 0.04, 0.1], d);
        q.box([0.4, -0.03, 0.1], [0.12, 0.04, 0.04], lin(0xf4f2ec));
        q.box([0.62, -0.02, 0.1], [0.16, 0.07, 0.07], lin(0xd9a24a));
      }, 9, 0.06),
      B.x, y, B.z, B.yaw,
    );
    const c = (this.cv = document.createElement('canvas'));
    c.width = 512;
    c.height = 288;
    this.tex = new T.CanvasTexture(c);
    this.tex.generateMipmaps = true;
    this.tex.minFilter = T.LinearMipmapLinearFilter;
    const m = flatMat({ ns: '9.', uniforms: { uT: { value: this.tex } }, fp: 'uniform sampler2D uT;', f: `c=mix(vec3(.022,.042,.034),vec3(.86,.86,.80),texture(uT,vP.xy/vec2(${B.w.toFixed(2)},${B.h.toFixed(2)})+vec2(.5,.0)).r);` });
    this.face = this.add(toGeo(q => q.quad([-B.w / 2, 0, 0], [B.w / 2, 0, 0], [B.w / 2, B.h, 0], [-B.w / 2, B.h, 0], [1, 1, 1]), 1, 0), B.x + Math.sin(B.yaw) * 0.012, y, B.z + Math.cos(B.yaw) * 0.012, B.yaw, m);
    const s = Math.sin(B.yaw),
      k = Math.cos(B.yaw);
    for (const t of [-1.2, 0, 1.2]) W.addCircle(B.x + k * t, B.z - s * t, 0.3, 2.5);
  }
  // k 0..1 how far the sponge got
  draw(n, k = 0) {
    this.hist.length = 0;
    const x = this.cv.getContext('2d'),
      w = 512,
      h = 288;
    x.globalCompositeOperation = 'source-over';
    x.fillStyle = '#000';
    x.fillRect(0, 0, w, h);
    x.fillStyle = '#fff';
    x.strokeStyle = '#fff';
    x.textAlign = 'center';
    x.font = '800 44px Hra, sans-serif';
    x.fillText('VÝKUP', w / 2, 54);
    n = this.g.md('naklad').kg || 0;
    x.lineWidth = 4;
    x.beginPath();
    x.moveTo(120, 68);
    x.lineTo(392, 64);
    x.stroke();
    if (n > 0) {
      x.save();
      x.translate(w / 2, 172);
      x.rotate(-0.02);
      x.font = '900 118px Hra, sans-serif';
      x.fillText(cz(n) + ' kg', 0, 34);
      x.restore();
    }
    // what stood there before, crossed out
    x.font = '700 30px Hra, sans-serif';
    x.globalAlpha = 0.75;
    this.hist.slice(-4).forEach((q, i) => {
      const cx = 76 + i * 120;
      x.fillText(cz(q), cx, 262);
      x.fillRect(cx - 46, 250, 92, 4);
    });
    x.globalAlpha = 1;
    // chalk is not paint: scratch grains out of it, the same ones every time
    x.fillStyle = '#000';
    const r = rng(12);
    for (let i = 0; i < 2600; i++) x.fillRect(r() * w, r() * h, 1 + r() * 2.4, 1 + r() * 1.2);
    if (k > 0) {
      x.globalAlpha = 0.86;
      x.fillRect(0, 84, w * k, 138);
      x.globalAlpha = 0.16;
      x.fillStyle = '#fff';
      for (let i = 0; i < 7; i++) x.fillRect(0, 92 + i * 18, w * k, 7);
      x.globalAlpha = 1;
    }
    this.tex.needsUpdate = true;
  }
  // Šéf's guest chair: hangs above his table and comes down with everything that is paid here
  chair() {
    const g = this.g,
      W = g.W,
      b = g.npcs.find(n => n.type === 'boss' && n.b && n.b.id === 'sef'),
      hx = b ? b.home.x : -152,
      hz = b ? b.home.z : 66,
      C = { x: hx + 0.5, z: hz + 3.1, yaw: Math.PI, k: 0, y: 0, v: 0 },
      wood = lin(0x5c381d),
      px = C.x + 1.55,
      top = UPY + 1.75;
    C.g = W.height(C.x, C.z);
    this.ch = C;
    const py = W.height(px, C.z);
    this.add(
      toGeo(q => {
        q.box([0, top / 2, 0], [0.18, top, 0.18], wood);
        q.box([-0.75, top - 0.1, 0], [1.9, 0.16, 0.16], mulc(wood, 1.2));
        q.tube([[-0.05, top - 1.1, 0], [-0.85, top - 0.16, 0]], 0.05, wood, W1, { n: 4 });
        q.tube([[-1.55, top - 0.24, -0.05], [-1.55, top - 0.24, 0.05]], 0.12, lin(0x4b4f55), W1, { n: 9, ref: [0, 1, 0], m: [0.8, 0, 0] });
        q.tube([[0.1, 1.1, 0], [0.24, 1.1, 0]], 0.17, lin(0x7a5230), W1, { n: 8, ref: [0, 1, 0] }); // winch
        q.tube([[-1.55, top - 0.13, 0], [-0.1, top - 0.02, 0.12], [0.17, 1.15, 0.12]], 0.018, lin(0xd9c08a), W1, { n: 4 });
      }, 31, 0.07),
      px, py, C.z,
    );
    W.addCircle(px, C.z, 0.14, 3);
    // small round table with a cloth
    const ty = W.height(C.x, C.z - 1.35);
    this.add(
      toGeo(q => {
        q.tube([[0, 0, 0], [0, 0.72, 0]], 0.06, wood, W1, { n: 6 });
        q.loft([[0.42, 0.62], [0.74, 0.57], [0.77, 0.55]].map(([y, r]) => ({ p: [0, y, 0], r: [r, r] })), { n: 10, e: 2, col: (i, k) => (k % 2 ? lin(0xc23a2a) : lin(0xf2f0ea)), cap1: true, c1: lin(0xf2f0ea), wob: 0.05 });
        for (const [x, z, a] of [[0.1, 0.12, 0.3], [-0.16, 0.05, 1.2], [0.04, -0.2, 2]]) q.box([x, 0.785, z], [0.09, 0.01, 0.13], lin(0xfaf6ea), W1, { x: [Math.cos(a), 0, Math.sin(a)] });
      }, 32, 0.05),
      C.x, ty, C.z - 1.35,
    );
    W.addCircle(C.x, C.z - 1.35, 0.5, 0.8);
    const gold = lin(0xe0a92e),
      red = lin(0xa3202a);
    this.chm = this.add(
      toGeo(q => {
        for (const x of [-0.23, 0.23]) {
          for (const z of [-0.22, 0.22]) q.tube([[x, 0, z], [x * 0.94, 0.42, z * 0.94]], [0.022, 0.036], gold, W1, { n: 5, m: [1.2, 0, 0] });
          q.tube([[x, 0.44, -0.23], [x, 1.18, -0.3]], 0.034, gold, W1, { n: 5, m: [1.2, 0, 0] });
          q.ico([x, 1.23, -0.3], 0.055, gold, W1, { m: [1.4, 0, 0] });
        }
        q.box([0, 0.47, 0], [0.54, 0.12, 0.52], red, W1, { taper: [0.92, 0.92] });
        q.box([0, 0.86, -0.26], [0.42, 0.56, 0.08], red, W1, { y: [0, 0.995, -0.09] });
        q.box([0, 1.17, -0.3], [0.5, 0.07, 0.06], gold, W1, { m: [1.2, 0, 0] });
        q.tube([[-0.22, 1.2, -0.3], [0, 1.62, -0.1], [0.22, 1.2, -0.3]], 0.014, lin(0xd9c08a), W1, { n: 4 });
        q.box([0.27, 0.62, 0.12], [0.02, 0.2, 0.16], lin(0xf2e6c4)); // the price tag
      }, 33, 0.05),
      C.x, C.g, C.z, C.yaw,
    );
    this.rope = this.add(toGeo(q => q.tube([[0, 0, 0], [0, 1, 0]], 0.018, lin(0xd9c08a), W1, { n: 4 }), 34, 0.04), C.x, C.g, C.z);
    C.top = py + top - 0.3;
    C.k = -1;
  }
  chairStep(dt) {
    const C = this.ch,
      g = this.g;
    if (!C) return;
    const k = g.naklad.quarter(g);
    if (C.k < 0) {
      C.k = k;
      C.y = UPY * (1 - k);
    }
    // it only moves once the sponge has done its work
    if (k > C.k && !this.job && !this.rub) {
      C.k = k;
      C.move = 1;
      C.v = 1;
    }
    const to = UPY * (1 - C.k);
    if (C.move) {
      C.y = Math.max(to, C.y - dt * 0.6);
      if (every('vrz', 0.34)) snd.vrz(C.x, C.z);
      if (C.y <= to + 1e-3) {
        C.move = 0;
        if (C.k >= 1) {
          snd.rana(C.x, C.z, 0.8);
          g.parts.dust(C.x, C.z, 9, [0.6, 0.52, 0.36], 1.4);
          g.emit('zidle', { x: C.x, z: C.z, yaw: C.yaw });
        }
      }
    }
    C.v = damp(C.v, C.move ? 1 : 0.16, 1, dt);
    const s = C.y > 0.05 ? Math.sin(g.time * 1.7) * 0.07 * C.v : 0,
      m = this.chm,
      L = C.top - (C.g + C.y + 1.62);
    m.position.set(C.x + s * L, C.g + C.y, C.z);
    m.rotation.set(0, C.yaw + (C.y > 0.05 ? Math.sin(g.time * 0.6) * 0.25 : 0), -s, 'YXZ');
    this.rope.position.set(C.x + s * L, C.g + C.y + 1.6, C.z);
    this.rope.rotation.z = s;
    this.rope.scale.y = Math.max(0.1, L);
    // he says it once an evening
    const e = g.me;
    if (!this.told && C.k < 1 && e && hyp(e.pos.x - C.x, e.pos.z - C.z) < 7 && !g.busy()) {
      const n = g.npcs.find(q => q.type === 'boss' && q.b && q.b.id === 'sef');
      this.told = 1;
      n && !n.beat && n.say(['Ke stolu se sedá. Židle je za dvacet.'], { force: 1 });
    }
  }
  // planks with dark shapes of everything that is still missing
  slot(i) {
    const w = WALL.w / WALL.cols,
      h = WALL.h / WALL.rows,
      c = i % WALL.cols,
      r = Math.floor(i / WALL.cols);
    return [-WALL.w / 2 + (c + 0.5) * w, WALL.h - (r + 1) * h + 0.1, w, h];
  }
  fit(kind) {
    const [w, h, l] = KINDS[kind].size,
      side = l > w * 1.4 ? 1 : 0,
      k = Math.min(2.1 / (side ? l : w), 0.93 / h);
    return [k, side ? Math.PI / 2 : 0];
  }
  wall() {
    const W = this.g.W,
      y = W.height(WALL.x, WALL.z) + 0.25;
    this.wy = y;
    this.add(
      toGeo(q => {
        const n = 13,
          w = WALL.w / n,
          d = lin(0xb98a55);
        for (let i = 0; i < n; i++) q.box([-WALL.w / 2 + (i + 0.5) * w, WALL.h / 2 + 0.05, -0.05], [w * 0.97, WALL.h + 0.16 + ((i * 7) % 3) * 0.07, 0.07], mulc(d, 0.9 + ((i * 5) % 4) * 0.06));
        for (let r = 0; r < WALL.rows; r++) q.box([0, (r * WALL.h) / WALL.rows + 0.05, 0.36], [WALL.w + 0.1, 0.07, 0.82], lin(0x7a5230));
        for (const s of [-1, -0.33, 0.33, 1]) q.box([s * (WALL.w / 2 - 0.1), WALL.h / 2 - 0.3, -0.16], [0.16, WALL.h + 1, 0.16], lin(0x5c381d));
      }, 21, 0.07),
      WALL.x, y, WALL.z,
    );
    // all outlines in one mesh
    const P = [],
      n = [];
    ORDER.forEach((k, i) => {
      if (!KINDS[k]) return;
      const g = thingGeo(k).attributes.position.array,
        [sx, sy] = this.slot(i),
        [f, rot] = this.fit(k),
        c = Math.cos(rot),
        s = Math.sin(rot);
      for (let j = 0; j < g.length; j += 3) P.push(sx + (g[j] * c + g[j + 2] * s) * f, sy + g[j + 1] * f, 0.0 + (g[j + 2] * c - g[j] * s) * 0.004);
      n.push(k);
    });
    const G = new T.BufferGeometry(),
      m = P.length / 3,
      col = new Float32Array(m * 4);
    for (let i = 0; i < m; i++) col.set([0.035, 0.024, 0.018, 1], i * 4);
    G.setAttribute('position', new T.BufferAttribute(new Float32Array(P), 3));
    G.setAttribute('aC', new T.BufferAttribute(col, 4));
    G.setAttribute('aM', new T.BufferAttribute(new Float32Array(m * 4), 4));
    G.computeBoundingSphere();
    this.add(G, WALL.x, y, WALL.z);
    for (let t = -6; t <= 6; t += 1.2) W.addCircle(WALL.x + t, WALL.z + 0.1, 0.55, 3);
  }
  slotWorld(kind) {
    const i = Math.max(0, ORDER.indexOf(kind)),
      [x, y] = this.slot(i);
    return [WALL.x + x, this.wy + y, WALL.z + 0.42];
  }
  fill(kind, ok = 1) {
    if (this.fills[kind] || !KINDS[kind] || !ORDER.includes(kind)) return;
    const m = thingMesh(kind, ok > 0.8 ? 0 : ok > 0.55 ? 1 : 2),
      [f, rot] = this.fit(kind),
      [x, y, z] = this.slotWorld(kind);
    m.scale.set(f, f, Math.min(f, 0.75 / Math.max(rot ? KINDS[kind].size[0] : KINDS[kind].size[2], 0.6)));
    if (rot) m.scale.set(m.scale.z, f, f);
    m.position.set(x, y, z);
    m.rotation.y = rot;
    m.castShadow = false;
    this.root.add(m);
    this.fills[kind] = m;
  }
  // ---------- somebody pushed a thing on the plate ----------
  // o: the haul, m: { v paid, d debt after, kg }
  weigh(o, m) {
    this.job = { o, m, t: 0, tick: 0, kg: m.kg };
    o.done = 1;
  }
  step(dt) {
    const g = this.g,
      far = hyp(g.cam.p.x - SCALE.x, g.cam.p.z - SCALE.z);
    this.root.visible = far < 170;
    // a camera behind a board would show nothing but its back
    const q = g.cam.p,
      B = BOARD,
      bx = q.x - B.x,
      bz = q.z - B.z,
      back = bx * Math.sin(B.yaw) + bz * Math.cos(B.yaw) < 0 && hyp(bx, bz) < 7;
    this.face.visible = this.frame.visible = !back;
    const d = g.debt(),
      J = this.job;
    if (this.shown === null) {
      this.shown = d;
      this.draw(d);
      const w = g.md('naklad').w || {};
      for (const k in w) this.fill(k, w[k]);
    }
    // the needle: a spring with little damping
    const to = J && J.t < 2.6 ? J.kg : 0;
    this.kgV += ((to - this.kg) * 60 - this.kgV * 5) * dt;
    this.kg += this.kgV * dt;
    this.needle.rotation.set(0, 1.2, 2.3 - clamp(this.kg / 300, 0, 1.06) * 4.6);
    this.plate.position.y = damp(this.plate.position.y, g.W.height(SCALE.x, SCALE.z) - (J && J.t < 2.6 ? 0.05 : 0), 14, dt);
    this.bell.rotation.x = Math.sin(g.time * 22) * (this.bk = Math.max(0, (this.bk || 0) - dt)) * 0.9;
    this.chairStep(dt);
    if (J) this.show(J, dt);
    // somebody else in the party paid, or an alpha lost his part
    else if (Math.abs(d - this.shown) > 0.5 && !this.rub) this.rub = { t: 0, to: d };
    if (this.rub) {
      const R = this.rub,
        t0 = R.t;
      R.t += dt;
      if (t0 === 0) snd.krida(BOARD.x, BOARD.z);
      if (R.t < 0.8) every('rub', 0.09) && this.draw(this.shown, clamp(R.t / 0.75));
      else {
        if (this.shown > R.to) this.hist.push(this.shown);
        g.emit('dluh', { n: R.to, d: this.shown - R.to });
        this.shown = R.to;
        this.rub = null;
        this.draw(R.to);
        fx('klik', { x: BOARD.x, z: BOARD.z });
        g.ui.dluh && g.ui.dluh(R.to);
      }
    }
  }
  show(J, dt) {
    const g = this.g,
      o = J.o,
      t0 = J.t,
      at = s => t0 < s && J.t >= s;
    J.t += dt;
    const t = J.t;
    if (t < 1.5) {
      const k = 1 - Math.exp(-9 * dt);
      o.x += (SCALE.x - o.x) * k;
      o.z += (SCALE.z - o.z) * k;
      o.up = damp(o.up, 0.08, 12, dt);
      if (t < 0.9 && every('tik', 0.09)) snd.tik(SCALE.x, SCALE.z, J.tick++);
    }
    if (at(1.05)) {
      this.bk = 1.4;
      fx('cink', { x: SCALE.x, z: SCALE.z, vol: 1 });
      const p = V3(SCALE.x, g.W.height(SCALE.x, SCALE.z) + 2.1, SCALE.z);
      g.pop(`${cz(J.m.v)} Kč`, p, '#ffd23e');
      this.cheer();
      if (J.m.mine) g.earn(g.team0, J.m.cash, o.D.n);
    }
    if (at(2.9)) {
      this.draw(0);
      const n = g.npcs.find(q => q.type === 'milan');
      }
    if (at(1.5)) {
      const n = g.npcs.find(q => q.type === 'milan');
      n && n.say([J.m.line], { force: 1 });
    }
    if (at(2.3)) {
      J.from = [o.x, o.y + o.up, o.z, o.yaw];
      fx('svist', { x: o.x, z: o.z });
    }
    // off to its outline, over everybody's heads
    if (t > 2.3) {
      const k = clamp((t - 2.3) / 1.1),
        [x, y, z] = this.slotWorld(o.kind),
        F = J.from,
        [f, rot] = KINDS[o.kind] ? this.fit(o.kind) : [0.7, 0],
        s = 1 + (f - 1) * k;
      o.free = 1;
      o.obj.position.set(F[0] + (x - F[0]) * k, F[1] + (y - F[1]) * k + Math.sin(k * Math.PI) * 3.2, F[2] + (z - F[2]) * k);
      o.obj.rotation.set(Math.sin(k * Math.PI) * 0.6, F[3] + (rot - F[3]) * k, 0);
      o.obj.scale.setScalar(s);
      if (k >= 1) {
        this.fill(o.kind, o.ok);
        snd.rana(x, z, 0.9, 1);
        g.parts.dust(x, z, 8, [0.6, 0.5, 0.35], 1.4);
        g.parts.burst(V3(x, y + 0.4, z), 10, [0.75, 0.55, 0.3], { v: 1.6, up: 2, s: 0.04 });
        this.job = null;
        g.naklad.remove(g, o);
      }
    }
  }
  cheer() {
    const g = this.g;
    sample('tlesk', { x: SCALE.x, z: SCALE.z, vol: 0.9 });
    for (const n of g.npcs) if (n.a && !n.quad && !(n.down > 0) && hyp(n.pos.x - SCALE.x, n.pos.z - SCALE.z) < 26 && n.type !== 'boss') n.a.play('cheer', { dur: 1.3 + (n.i % 5) * 0.15 });
    for (const t of g.teams) if (t.owner.dist(SCALE) < 8 && !(t.owner.down > 0)) t.owner.a.play('cheer', { dur: 1.4 });
  }
  milan() {
    const g = this.g;
    if (g.npcs.some(n => n.type === 'milan')) return;
    g.spawn('milan', 'nk_milan', MILAN.x, MILAN.z, { yaw: MILAN.yaw });
  }
}
export function milanDefs(g) {
  g.defs.nk_milan ||= { ...dress(OWNERS.find(o => o.id === 'milan'), 0), top: { t: 'vest', c: 0x3a2a22, shirt: 0xf4f2ec }, bot: { t: 'pants', c: 0x2a2a30 } };
  // stands next to the scale; while a number changes he is at the board with a sponge
  AI.milan ||= (n, dt, G) => {
    n.v = 0;
    const P = G.pubN;
    const b = P && P.rub;
    const at = [BOARD.x + Math.sin(BOARD.yaw) * 0.75, BOARD.z + Math.cos(BOARD.yaw) * 0.75];
    if (b || (P && P.job && P.job.t > 0.4)) {
      if (n.go(at[0], at[1], 3.4, dt, 0.35)) {
        n.v = 0;
        n.yaw = dampA(n.yaw, BOARD.yaw + Math.PI, 9, dt);
        if (n.a && every('milr', 0.5)) n.a.play('wave', { dur: 0.6 });
      }
    } else if (hyp(n.pos.x - MILAN.x, n.pos.z - MILAN.z) > 0.6) n.go(MILAN.x, MILAN.z, 1.6, dt, 0.3);
    else {
      const e = G.ents.find(q => hyp(q.pos.x - n.pos.x, q.pos.z - n.pos.z) < 9);
      if (e) n.face(e.pos.x, e.pos.z, dt);
      else n.yaw = dampA(n.yaw, MILAN.yaw, 3, dt);
      if (e && !n.hi) {
        n.hi = 1;
        n.say(MILAN_SAY.first, { force: 1 });
      }
    }
  };
}
