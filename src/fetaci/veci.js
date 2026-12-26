// Meshes: a tray of open sandwiches, one sandwich, the pigeon who carries small people away.
import * as T from 'three';
import { toGeo, lin } from '../lp.js';
import { flatMat } from '../gfx.js';
const W = [[0, 1]];
let mat;
export const latka = () => (mat ||= flatMat({ ns: '30.' }));
const bread = (q, x, y, z) => {
  q.ico([x, y, z], [0.055, 0.014, 0.036], lin(0xd9a860), W, { wob: 0.05, s: 3 });
  q.ico([x, y + 0.009, z], [0.049, 0.01, 0.031], lin(0xf2ead2), W, { wob: 0.05, s: 5 });
};
// the topping tells what comes. Nobody says so, people learn it
const OBLOHA = {
  jarmila(q, x, y, z) {
    // a cloud of whipped something, nearly floating off
    for (let i = 0; i < 5; i++) q.ico([x + Math.cos(i * 2.4) * 0.018, y + 0.034 + i * 0.011, z + Math.sin(i * 2.4) * 0.012], 0.021 - i * 0.002, lin(0xfdf6ff), W, { wob: 0.12, s: i });
    q.ico([x, y + 0.1, z], 0.009, lin(0xff5a7a));
  },
  miluska(q, x, y, z) {
    // one pea, with a flag
    q.ico([x, y + 0.026, z], 0.012, lin(0x5fc23a));
    q.tube([[x, y + 0.03, z], [x, y + 0.085, z]], 0.0022, lin(0xe8dcc0), W, { n: 4 });
    q.box([x + 0.014, y + 0.075, z], [0.026, 0.017, 0.002], lin(0xe5402c));
  },
  olga(q, x, y, z) {
    // a snail made of ham
    q.tube([[x - 0.04, y + 0.022, z], [x, y + 0.024, z], [x + 0.034, y + 0.03, z], [x + 0.042, y + 0.046, z]], 0.009, lin(0xf2a0a0), W, { n: 5 });
    q.ico([x - 0.008, y + 0.045, z], [0.026, 0.026, 0.017], lin(0xc9583f), W, { wob: 0.05 });
    q.ico([x - 0.008, y + 0.045, z], [0.013, 0.013, 0.022], lin(0xf6d2c0));
  },
  zdena(q, x, y, z) {
    // bread on top, everything else under it
    q.ico([x, y + 0.026, z], [0.056, 0.007, 0.038], lin(0x7ac04a), W, { wob: 0.25, s: 2 });
    q.ico([x, y + 0.04, z], [0.05, 0.007, 0.034], lin(0xf09a8a), W, { wob: 0.12, s: 4 });
    q.ico([x, y + 0.056, z], [0.055, 0.014, 0.036], lin(0xd9a860), W, { wob: 0.05, s: 3 });
  },
  vlasta(q, x, y, z) {
    // honey, down to the tray
    q.ico([x, y + 0.02, z], [0.05, 0.012, 0.033], lin(0xf0a014), W, { wob: 0.18, s: 6 });
    for (const [a, b, l] of [[0.045, 0.02, 0.03], [-0.04, 0.026, 0.026], [0.01, 0.036, 0.034]]) q.tube([[x + a, y + 0.018, z + b], [x + a * 1.12, y - l + 0.016, z + b * 1.1]], [0.009, 0.006], lin(0xf0a014), W, { n: 5 });
  },
  libuse(q, x, y, z) {
    // a paw of olives
    q.ico([x, y + 0.022, z + 0.008], [0.018, 0.008, 0.014], lin(0x3a2a3a));
    for (let i = 0; i < 4; i++) q.ico([x - 0.026 + i * 0.0175, y + 0.022, z - 0.012 - (i % 3 ? 0.007 : 0)], 0.0075, lin(0x3a2a3a));
  },
};
const G = {};
const mesh = g => {
  const m = new T.Mesh(g, latka());
  m.layers.enable(2);
  m.frustumCulled = false;
  return m;
};
export const chlebicek = id =>
  mesh(
    (G['c' + id] ||= toGeo(q => {
      bread(q, 0, 0.014, 0);
      OBLOHA[id](q, 0, 0.014, 0);
    }, 21)),
  );
export const tac = id =>
  mesh(
    (G['t' + id] ||= toGeo(q => {
      q.loft([{ p: [0, 0, 0], r: [0.15, 0.11] }, { p: [0, 0.008, 0], r: [0.19, 0.14] }, { p: [0, 0.02, 0], r: [0.205, 0.155] }, { p: [0, 0.012, 0], r: [0.185, 0.135] }], { n: 10, col: lin(0xc9ced2), cap0: true, cap1: true, wob: 0, m: [1.2, 0, 0] });
      for (const [x, z] of [[-0.105, -0.045], [0.01, -0.05], [0.115, -0.035], [-0.09, 0.048], [0.03, 0.05]]) {
        bread(q, x, 0.026, z);
        OBLOHA[id](q, x, 0.026, z);
      }
    }, 22)),
  );
// one big town pigeon with two flapping wings (children 0 and 1)
export const holub = () => {
  const g = new T.Group(),
    c = lin(0x7d8594),
    d = lin(0x4b5563);
  g.add(
    mesh(
      (G.h ||= toGeo(q => {
        q.ico([0, 0, 0], [0.11, 0.1, 0.19], c, W, { d: 1, wob: 0.06 });
        q.ico([0, 0.1, 0.16], [0.06, 0.07, 0.065], lin(0x3f7a6a));
        q.tri([-0.02, 0.1, 0.215], [0.02, 0.1, 0.215], [0, 0.085, 0.28], lin(0xe0a53a));
        q.tri([-0.07, 0.01, -0.15], [0.07, 0.01, -0.15], [0, 0, -0.36], d);
        for (const s of [1, -1]) {
          q.ico([s * 0.048, 0.12, 0.19], 0.02, [0.95, 0.95, 0.95]);
          q.ico([s * 0.06, 0.12, 0.205], 0.01, [0.02, 0.02, 0.02]);
          q.tube([[s * 0.04, -0.06, 0.02], [s * 0.045, -0.17, 0.05]], 0.011, lin(0xd9604a), W, { n: 4 });
        }
      }, 23)),
    ),
  );
  for (const s of [1, -1]) {
    const w = mesh(
      (G['k' + s] ||= toGeo(q => {
        q.tri([0, 0, 0.1], [0, 0, -0.12], [s * 0.42, 0.02, -0.08], c);
        q.tri([0, 0.004, 0.1], [s * 0.42, 0.024, -0.08], [s * 0.26, 0.004, 0.09], d);
        q.tri([0, 0, 0.1], [s * 0.42, 0.02, -0.08], [0, 0, -0.12], c);
        q.tri([0, 0.004, 0.1], [s * 0.26, 0.004, 0.09], [s * 0.42, 0.024, -0.08], d);
      }, 24)),
    );
    w.position.set(s * 0.09, 0.04, 0);
    g.add(w);
  }
  g.mavej = t => {
    const a = Math.sin(t * 24) * 0.8;
    g.children[1].rotation.z = a;
    g.children[2].rotation.z = -a;
  };
  return g;
};
