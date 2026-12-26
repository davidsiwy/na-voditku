// Small helpers shared by the module and the aunts.
import { Biped, Quad, damp, V3 } from '../actors.js';
import { sample, fx } from '../audio.js';
export const hyp = Math.hypot;
export const pal = e => (e === e.team.owner ? e.team.dog : e.team.owner);
export const dst = (a, b) => hyp(a.pos.x - b.pos.x, a.pos.z - b.pos.z);
// a shared flag costs bytes 12 times a second, so zero means "not there"
export const vlajka = (e, k, v) => {
  if (v) e.x[k] = v;
  else delete e.x[k];
};
// ACT held = I hold on. The leash module knows best, until then our own button
export const drzi = (g, e) => !!(g.grip?.(e) || e.x.dr);
// sound heard on all phones
export const zvuk = (g, n, p, o = {}) => {
  sample(n, { x: p.x, z: p.z, ...o });
  g.send({ k: 'fetaci:zvuk', n, x: Math.round(p.x), z: Math.round(p.z), o });
};
export const rekni = (g, n, s) => {
  n.say(s, { force: 1 });
  g.send({ k: 'fetaci:rec', i: n.i, s });
};
let bi = {};
// says the next line of the list, never the same one twice in a row
export const dalsi = l => {
  const k = l[0];
  bi[k] = ((bi[k] ?? -1) + 1) % l.length;
  return l[bi[k]];
};
// points on a body (hand, neck, mouth) ignore its size. A 40 cm man needs them right, his leash hangs on it
export const zmensiBody = () => {
  for (const C of [Biped, Quad])
    for (const k of ['mouth', 'headTop', 'neck', 'hand']) {
      const f = C.prototype[k];
      if (!f || f.sz) continue;
      const w = function (...a) {
        const o = f.apply(this, a);
        return this.big === 1 ? o : o.sub(this.pos).multiplyScalar(this.big).add(this.pos);
      };
      w.sz = 1;
      C.prototype[k] = w;
    }
};
export { damp, V3, sample, fx };
