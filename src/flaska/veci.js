// The five bottles that can be poured into a barrel, their colours and what they look like.
import * as T from 'three';
import { toGeo, lin } from '../lp.js';
import { flatMat } from '../gfx.js';
import { flat } from '../zbrane/modely.js';

// c = colour of particles, h = colour of the glass, ab = how strongly it tints the one who was hit
export const LAHVE = {
  pivo: { i: '🍺', c: [1, 0.78, 0.2], h: 0x8a4a14, et: 0xffc21e },
  rum: { i: '🔥', c: [1, 0.35, 0.06], h: 0xa8320e, et: 0xffb01f },
  slivka: { i: '👊', c: [0.72, 0.35, 1], h: 0x6a3ac2, et: 0xe9d8ff },
  absint: { i: '👀', c: [0.45, 1, 0.12], h: 0x3fae1e, et: 0xd8ff9a },
  vodka: { i: '🧊', c: [0.55, 0.88, 1], h: 0x9fd8f2, et: 0xe5402c },
};
// these two only stand on the ground: broken, they do what they do when somebody drinks them
export const JINE = { zelena: { i: '🍃', c: [0.2, 1, 0.45], h: 0x1f9a52, et: 0xf4f2ec }, vino: { i: '🍷', c: [1, 0.2, 0.45], h: 0x5a1026, et: 0xf6e6bd } };
export const vse = k => LAHVE[k] || JINE[k];

const W1 = [[0, 1]],
  geo = {};
// 0.62 m tall: a bottle has to be seen in the grass
const lahevGeo = k =>
  (geo[k] ||= toGeo(q => {
    const D = vse(k),
      s = lin(D.h);
    q.tube([[0, 0, 0], [0, 0.03, 0], [0, 0.34, 0], [0, 0.42, 0], [0, 0.47, 0], [0, 0.6, 0]], [0.1, 0.115, 0.115, 0.08, 0.042, 0.04], s, W1, { n: 8, m: [1, 0.25, 0] });
    q.tube([[0, 0.12, 0], [0, 0.28, 0]], 0.121, lin(D.et), W1, { n: 8 });
    q.tube([[0, 0.56, 0], [0, 0.63, 0]], 0.05, lin(0xf4e2b8), W1, { n: 7 });
  }, 31));
export function lahev(k) {
  const m = new T.Mesh(lahevGeo(k), flat());
  m.frustumCulled = false;
  m.layers.enable(2);
  return m;
}
export const kapka = k => {
  const m = new T.Mesh((geo['k' + k] ||= toGeo(q => q.ico([0, 0, 0], 0.09, vse(k).c.map(v => v * v), W1, { d: 1, m: [1, 0.4, 0] }), 5)), obarvi(k));
  m.frustumCulled = false;
  return m;
};
// the same material as every gun, only soaked in one colour
const mt = {};
export function obarvi(k) {
  if (mt[k]) return mt[k];
  const b = flatMat({ ns: '26.' }),
    m = b.clone(),
    c = vse(k).c;
  m.uniforms = { ...b.uniforms, uFlash: { value: new T.Vector4(c[0] * 1.5, c[1] * 1.5, c[2] * 1.5, 0.6) } };
  return (mt[k] = m);
}
export function led() {
  const m = new T.Mesh((geo.led ||= new T.BoxGeometry(1, 1, 1)), (mt.led ||= new T.MeshBasicMaterial({ color: 0x9fe4ff, transparent: true, opacity: 0.42, depthWrite: false, blending: T.CustomBlending, blendSrc: T.SrcAlphaFactor, blendDst: T.OneMinusSrcAlphaFactor, blendSrcAlpha: T.ZeroFactor, blendDstAlpha: T.OneFactor })));
  m.frustumCulled = false;
  m.renderOrder = 5;
  return m;
}
