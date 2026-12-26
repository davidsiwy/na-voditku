// A BODY IN THE AIR IS A BULLET. Whoever was thrown or driven hits everybody he meets and gets his own when he comes down.
// Every phone flies the same body from the same message, only the host counts.
import { V3 } from '../actors.js';
import { every } from '../audio.js';
import { HAVET } from '../mod/hony.js';
import { bum } from './zvuk.js';
const hyp = Math.hypot,
  r2 = v => Math.round(v * 100) / 100;
const L = [];
// o: n who flies, e who sent him, ven damage to those he meets, sam damage to himself, dup [damage, radius] around the place where he lands (friends),
// skok = bounces once more, po(n) = after the landing on the host, id = gun
export const koule = o => L.push({ T: 0, x: [o.n], k: 0, id: 'let', ...o });
export const uklidKoule = () => (L.length = 0);
export function naraz(g, m) {
  const P = V3(m.x, g.W.height(m.x, m.z) + 0.7, m.z),
    n = g.npcBy(m.i);
  g.juice('sraz', P, 1, n?.a ? n : null);
  bum('krev', P, 0.7);
}
export const narazil = (g, k) => {
  const m = { k: 'voditkomet:b', x: r2(k.pos.x), z: r2(k.pos.z), i: k.i };
  g.send(m);
  naraz(g, m);
};
const zije = n => n.type === 'havet' && n.a && !n.mrt && !n.x.pryc;
export function kouleStep(g, dt) {
  for (let i = L.length - 1; i >= 0; i--) {
    const q = L[i],
      n = q.n,
      r = n.rag,
      h = g.simHost(),
      t = q.e.team.id;
    q.T += dt;
    if (!n.a || n.mrt || q.T > 5) {
      L.splice(i, 1);
      continue;
    }
    const leti = r && !r.bn;
    if (leti && every('koule' + (n.i ?? n.team.id + n.kind), 0.03)) g.parts.add(r.c.x, r.c.y, r.c.z, 0, 0.2, 0, { c: [0.95, 0.9, 0.8], s: 0.2, grow: 0.35, g: 0, d: 0.4 });
    if (h && leti) {
      const s = hyp(r.cv.x, r.cv.z) || 1;
      for (const k of g.npcs) {
        if (q.x.includes(k) || !zije(k)) continue;
        const o = HAVET[k.o.k].o;
        if (hyp(k.pos.x - r.c.x, k.pos.z - r.c.z) > 0.85 + (o.r || 0.2) + ((n.o && HAVET[n.o.k]?.o.r) || 0.2) || r.c.y - k.pos.y > 1 + (o.h || 0.3) + (k.a.air || 0)) continue;
        q.x.push(k);
        g.hony.ublizit(g, { i: k.i, d: r2(q.ven), vx: r2((r.cv.x / s) * 9), vy: 6, vz: r2((r.cv.z / s) * 9), t, a: 1, id: q.id });
        narazil(g, k);
        r.slow(HAVET[k.o.k].boss ? 0.35 : 0.8);
      }
    }
    if ((leti && q.T < 4) || q.T < 0.15) continue;
    if (q.skok && r && r.mode === 'let') {
      // once more, like a ball
      q.skok = 0;
      q.x.length = 1;
      const s = hyp(r.cv.x, r.cv.z) || 1;
      r.bn = 0;
      r.push((r.cv.x / s) * 4, 7, (r.cv.z / s) * 4);
      bum('zem', r.c, 0.7);
      continue;
    }
    if (!q.k) {
      q.k = 1;
      const P = r ? r.c : n.pos;
      if (q.dup) {
        bum('zem', P, 1);
        g.parts.dust(P.x, P.z, 22, g.dirt(P), 2.6);
        const d = hyp(g.me.pos.x - P.x, g.me.pos.z - P.z);
        if (d < 24) g.shake(0.6 * (1 - d / 24), g.me);
        if (h)
          for (const k of g.npcs) {
            if (!zije(k)) continue;
            const x = k.pos.x - P.x,
              z = k.pos.z - P.z,
              l = hyp(x, z) || 1;
            if (l > q.dup[1] + (HAVET[k.o.k].o.r || 0.2)) continue;
            g.hony.ublizit(g, { i: k.i, d: r2(q.dup[0]), vx: r2((x / l) * 9), vy: 7, vz: r2((z / l) * 9), t, a: 1, id: q.id });
            narazil(g, k);
          }
      } else if (h) g.hony.ublizit(g, { i: n.i, d: r2(q.sam), vx: 0, vy: 4, vz: 0, t, a: 1, id: q.id });
    }
    if (n.rag && !n.mrt) continue;
    L.splice(i, 1);
    if (q.po && !n.mrt && h) q.po(n);
  }
}
