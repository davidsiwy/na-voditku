// Things on heads. e.x.hlava = 'kuzel' is seen on every phone, this file only draws it.
import * as T from 'three';
import { toGeo, lin } from '../lp.js';
import { flatMat } from '../gfx.js';

const SHAPES = {
  // traffic cone: the narrow end is up, so it also works as a megaphone
  kuzel: q => {
    const o = lin(0xf2601c), w = lin(0xf4f1ea);
    q.box([0, 0, 0], [.40, .035, .40], o);
    q.loft([[0, .155], [.13, .118], [.131, .118], [.25, .080], [.251, .080], [.42, .032]].map(([y, r]) => ({ p: [0, y, 0], r: [r, r] })), { n: 9, col: i => (i === 2 ? w : o), cap1: true, wob: 0 });
  },
  cepice: q => {
    const b = lin(0x1d2f52);
    q.loft([[0, .135], [.05, .14], [.09, .185], [.12, .17], [.13, .05]].map(([y, r]) => ({ p: [0, y, 0], r: [r, r] })), { n: 10, col: i => (i === 0 ? lin(0xe9e9e4) : b), cap1: true, wob: 0 });
    q.box([0, .0, .16], [.22, .018, .12], lin(0x111116));
    q.ico([0, .075, .165], [.03, .03, .012], lin(0xf2c21c), [[0, 1]], { m: [1.5, 0, 0] });
  },
  venec: q => {
    const c = [0xf4f1ea, 0xe85a7a, 0xf2c21c, 0x8a6ad0];
    for (let i = 0; i < 11; i++) {
      const a = i * .5712;
      q.ico([Math.sin(a) * .15, .01 + (i % 2) * .012, Math.cos(a) * .15], .038, lin(c[i % 4]), [[0, 1]], { wob: .2, s: i });
    }
  },
  // a pub bill long enough to hide the face
  ucet: q => {
    q.box([0, -.12, .17], [.13, .34, .006], lin(0xfaf7ee), [[0, 1]], {});
    for (let i = 0; i < 9; i++) q.box([-.01, .02 - i * .032, .175], [.08 - (i % 3) * .015, .008, .004], lin(0x55524c));
  },
};
const geo = {};
let mat;
const meshes = new Map();
const P = new T.Vector3(), Q = new T.Quaternion(), O = new T.Vector3();

// follows the head after the pose of this frame is done, so the hat never lags behind
function hook(e, m) {
  const a = e.a, commit = a.commit.bind(a);
  m.userData.a = a;
  a.commit = () => {
    commit();
    if (!a.faceQ) return;
    const s = a.H.hs * .95;
    Q.copy(a.faceQ);
    P.copy(a.rig.wp[a.ix.Head]).add(O.set(0, .33 * a.H.hs, 0).applyQuaternion(Q));
    m.position.copy(P);
    m.quaternion.copy(Q);
    m.scale.setScalar(s * (a.big || 1));
  };
  m.userData.off = () => delete a.commit;
}
export function wearStep(g) {
  for (const [e, m] of meshes)
    if (!g.ents.includes(e) || e.a !== m.userData.a || (e.x && e.x.hlava) !== m.userData.k) {
      m.userData.off();
      m.removeFromParent();
      meshes.delete(e);
    }
  for (const e of g.ents) {
    const k = e.x && e.x.hlava;
    if (!k || !SHAPES[k] || !e.a || meshes.has(e)) continue;
    geo[k] ||= toGeo(SHAPES[k], 5, .03);
    mat ||= flatMat({ ns: '30.' });
    const m = new T.Mesh(geo[k], mat);
    m.userData.k = k;
    m.layers.enable(2);
    m.frustumCulled = false;
    g.scene.add(m);
    meshes.set(e, m);
    hook(e, m);
  }
}
