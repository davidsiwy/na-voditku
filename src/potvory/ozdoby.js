// Things that players wear for a while: a gnome's hat and beard, a traffic cone. Flags in e.x, so every phone draws them.
import { V3 } from '../actors.js';
import { lin } from '../lp.js';
import { kus } from './kusy.js';
const P = V3();
const cone = q => {
  q.box([0, 0.02, 0], [0.36, 0.04, 0.36], lin(0xf06a1e));
  q.loft(
    [0, 0.13, 0.13, 0.26, 0.26, 0.44].map((y, i) => ({ p: [0, 0.03 + y, 0], r: [0.15 - y * 0.27, 0.15 - y * 0.27] })),
    { n: 8, col: i => lin(i === 2 ? 0xf6f4ee : 0xf06a1e), cap1: true, wob: 0 },
  );
};
export const hatDraw = (c = 0xd8281e) => q => {
  // the pointed hat with a bent tip, brim at y = 0
  q.loft([{ p: [0, 0, 0], r: [0.225, 0.225] }, { p: [0, 0.06, 0], r: [0.22, 0.22] }, { p: [0, 0.2, 0], r: [0.15, 0.15] }, { p: [0, 0.36, -0.03], r: [0.085, 0.085] }, { p: [0, 0.47, -0.1], r: [0.045, 0.045] }, { p: [0, 0.5, -0.19], r: [0.012, 0.012] }], { n: 9, col: i => lin(i ? c : 0xf3ead6), cap0: true, cap1: true, e: 2 });
};
export const beardDraw = q => {
  q.loft([{ p: [0, 0.02, 0], r: [0.13, 0.06] }, { p: [0, -0.12, 0.04], r: [0.15, 0.06] }, { p: [0, -0.28, 0.06], r: [0.09, 0.045] }, { p: [0, -0.42, 0.05], r: [0.012, 0.012] }], { n: 8, col: lin(0xf4f1ea), cap0: true, cap1: true, wob: 0.12 });
};
const KIND = {
  kuzel: { mk: () => kus('kuzel', cone), y: -0.2, s: 1 },
  cepice: { mk: () => kus('cepiceT', hatDraw()), y: -0.2, s: 1.05 },
  vous: { mk: () => kus('vous', beardDraw), beard: 1, s: 1 },
};
export function ozdoby(g, dt) {
  for (const e of g.ents)
    for (const k in KIND) {
      const D = KIND[k],
        w = (e.oz ||= {});
      if (!e.x[k]) {
        if (w[k]) w[k].removeFromParent(), (w[k] = null);
        continue;
      }
      if (e.mine && e.oT && e.oT[k] && (e.oT[k] -= dt) <= 0) delete e.x[k];
      if (!w[k]) g.scene.add((w[k] = D.mk()));
      const m = w[k],
        a = e.a;
      m.visible = a.mesh.visible;
      if (D.beard) {
        a.mouth(P);
        m.position.set(P.x, P.y - 0.02, P.z);
        m.rotation.set(Math.sin(g.time * 6) * 0.1 * Math.min(1, Math.abs(e.v)), e.yaw, 0);
      } else {
        a.headTop(P);
        m.position.set(P.x, P.y + D.y, P.z);
        m.rotation.set(Math.sin(g.time * 9) * 0.05 * Math.min(1, Math.abs(e.v) / 3), e.yaw, 0);
      }
      m.scale.setScalar(D.s * a.big);
    }
}
export const wear = (e, k, s) => {
  e.x[k] = 1;
  (e.oT ||= {})[k] = s;
};
