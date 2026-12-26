// Rare dressed-up ones: what people with the most hours hunt for. Every kind of beast can wear every one of five things,
// the first catch of each is written down.
import * as T from 'three';
import { V3 } from '../actors.js';
import { toGeo, lin } from '../lp.js';
import { flat } from '../zbrane/modely.js';
import { fx } from '../audio.js';
import { HAVET } from './hony.js';
const W1 = [[0, 1]];
export const STYL = [
  null,
  ['🕶️', 'v brejlích', q => {
    for (const s of [-1, 1]) q.box([s * 0.085, 0.03, 0.17], [0.13, 0.085, 0.03], lin(0x101014), W1, { m: [0.6, 0.1, 0] });
    q.box([0, 0.05, 0.17], [0.3, 0.025, 0.025], lin(0x101014));
    for (const s of [-1, 1]) q.box([s * 0.15, 0.05, 0.05], [0.02, 0.025, 0.24], lin(0x101014));
  }],
  ['🎩', 'v cylindru', q => {
    q.tube([[0, 0.16, 0], [0, 0.18, 0]], 0.23, lin(0x18181c), W1, { n: 12 });
    q.tube([[0, 0.17, 0], [0, 0.44, 0]], 0.145, lin(0x18181c), W1, { n: 12 });
    q.tube([[0, 0.19, 0], [0, 0.24, 0]], 0.152, lin(0xd2281e), W1, { n: 12 });
  }],
  ['⛓️', 'se zlatým řetězem', q => {
    for (let i = 0; i < 12; i++) {
      const a = i * 0.524;
      q.ico([Math.sin(a) * 0.17, -0.15 - Math.max(0, Math.cos(a)) * 0.06, Math.cos(a) * 0.17 - 0.03], 0.036, lin(0xffc21e), W1, { m: [1, 0.3, 0] });
    }
    q.ico([0, -0.27, 0.15], [0.075, 0.085, 0.03], lin(0xffd23e), W1, { m: [1, 0.4, 0] });
  }],
  ['👑', 's korunou', q => {
    q.tube([[0, 0.15, 0], [0, 0.23, 0]], 0.14, lin(0xffc21e), W1, { n: 10, m: [1, 0.3, 0] });
    for (let i = 0; i < 6; i++) {
      const a = i * 1.047;
      q.tube([[Math.sin(a) * 0.13, 0.22, Math.cos(a) * 0.13], [Math.sin(a) * 0.15, 0.34, Math.cos(a) * 0.15]], [0.045, 0.006], lin(0xffc21e), W1, { n: 4 });
      q.ico([Math.sin(a) * 0.15, 0.35, Math.cos(a) * 0.15], 0.022, lin(i % 2 ? 0xd2281e : 0x3aa8ff), W1);
    }
  }],
  ['🧢', 's vrtulí', q => {
    q.ico([0, 0.13, 0], [0.16, 0.09, 0.16], lin(0xd2281e), W1);
    q.box([0, 0.12, 0.17], [0.2, 0.02, 0.13], lin(0xffd23e));
    q.tube([[0, 0.2, 0], [0, 0.28, 0]], 0.012, lin(0x2a2a30), W1);
    q.box([0, 0.285, 0], [0.42, 0.012, 0.05], lin(0x3aa8ff));
  }],
];
const DRUHY = () => Object.keys(HAVET).filter(k => !HAVET[k].boss && !/^(vrana|dvoj|hnizdo)/.test(k));
let S;
export default {
  id: 'styl',
  order: 73,
  init(g) {
    S = { m: new Map(), g: [] };
    g.styl = {
      // the first one of its kind goes into the album
      chycen(k, s) {
        const A = (g.md('styl').a ||= {}),
          key = k + s,
          nove = !A[key];
        A[key] = 1;
        if (nove) {
          g.ui.toast(`${STYL[s][0]} ${HAVET[k].n} ${STYL[s][1]}  ${Object.keys(A).length}/${DRUHY().length * 5}`);
          fx('start', { vol: 0.7 });
          g.save();
        }
      },
    };
  },
  leave() {
    for (const m of S.m.values()) m.removeFromParent();
    S.m.clear();
  },
  step(g) {
    for (const n of g.npcs) {
      const s = n.x && n.x.st;
      if (!s || n.type !== 'havet' || !n.a || !STYL[s]) continue;
      let m = S.m.get(n);
      if (!m) {
        S.m.set(n, (m = new T.Mesh((S.g[s] ||= toGeo(STYL[s][2], 60 + s)), flat())));
        m.frustumCulled = false;
        g.scene.add(m);
      }
      const a = n.a,
        h = a.rig.wp[a.ix.Head],
        k = a.H.hs * (a.big || 1);
      m.position.copy(h);
      m.rotation.set(0, a.yaw ?? n.yaw, 0);
      m.scale.setScalar(k * 1.35);
      m.visible = !n.x.pryc && !n.mrt;
      if (Math.random() < 0.06) g.parts.add(h.x + (Math.random() - 0.5) * 0.5, h.y + Math.random() * 0.5, h.z + (Math.random() - 0.5) * 0.5, 0, 0.4, 0, { c: [1, 0.85, 0.3], s: 0.05, d: 0.6, glow: 2.4 });
    }
    for (const [n, m] of S.m)
      if (!n.a || !g.npcs.includes(n)) {
        m.removeFromParent();
        S.m.delete(n);
      }
  },
};
