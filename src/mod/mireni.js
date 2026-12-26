// AIM ASSIST FOR A THUMB: the picture itself is pulled onto the one he wants, softly, and holds him while he moves. He sees where it goes and
// it is still his finger that decides: a swipe away lets go at once. Nothing shoots around the corner any more.
import { V3, clamp, wrap } from '../actors.js';
import { HAVET } from './hony.js';
const hyp = Math.hypot,
  R = Math.PI / 180;
let S;
const prst = g => S.dole || g.zb.fire || (g.zuby && g.zuby.S.dn);
const vyska = n => {
  const O = n.def && n.def.o;
  if (n.type === 'havet' && n.o.k === 'hnizdo') return 0.8;
  if (n.type === 'havet' && n.o.k === 'vrana') return n.x.vel ? 0.6 : 0.4;
  return n.quad || n.type === 'havet' ? (((O && O.h) || 0.4) + ((O && O.r) || 0.1) * 0.4) * (n.type === 'havet' ? n.a.big || 1 : 1) + (n.air || 0) : 1.05;
};
function koho(g, me, R_) {
  const c = g.gfx.cam.position,
    f = g.gfx.cam.getWorldDirection((S.d ||= V3())),
    strili = g.zb.fire || g.zuby.S.dn;
  let b = null,
    bw = 1e9;
  for (const n of g.npcs) {
    if (!n.a || n.mrt || n.zem > 0 || n.x.pryc || n.x.pod) continue;
    if (n.type !== 'havet' && !(n.type === 'polda' && document.getElementById('hledan')?.textContent)) continue;
    const x = n.pos.x - c.x,
      y = n.pos.y + (n.a.air || 0) + vyska(n) - c.y,
      z = n.pos.z - c.z,
      d = hyp(x, y, z);
    if (d > R_ || hyp(n.pos.x - me.pos.x, n.pos.z - me.pos.z) > R_ - 2) continue;
    const u = Math.acos(clamp((x * f.x + y * f.y + z * f.z) / d, -1, 1)),
      siroky = Math.atan(((n.type === 'havet' && HAVET[n.o.k].o.r) || 0.35) / d),
      mez = (strili ? 17 : 12) * R + siroky;
    if (u > mez) continue;
    // the one held already is not let go for a small difference
    const w = u - (n === S.n ? 5 * R : 0) + d * 0.0016 - (n.klid ? 0 : 1.5 * R);
    if (w < bw && g.zb.volno(me.pos.x, me.pos.z, n.pos.x, n.pos.z)) ((bw = w), (b = n));
  }
  return b;
}
export default {
  id: 'mireni',
  order: 99,
  init(g) {
    S = { n: null, dole: 0, pust: 0 };
    g.mireni = S;
  },
  step(g) {
    if (S.hot || !g.ui.game) return;
    S.hot = 1;
    const ui = g.ui,
      st = ui.lookStart,
      en = ui.lookEnd,
      inp = g.input;
    ui.lookStart = function (...a) {
      S.dole++;
      return st.apply(this, a);
    };
    ui.lookEnd = function (...a) {
      S.dole = Math.max(0, S.dole - 1);
      return en.apply(this, a);
    };
    g.input = function (dt) {
      const c = this.cam,
        y0 = c.yaw,
        p0 = c.pitch;
      inp.call(this, dt);
      const me = this.me;
      if (this.ui.pc || this.role === 'both' || !me || this.mode || this.room || this.ride || this.paused || me.x.ko || !prst(this)) return void (S.n = null);
      const zub = this.role === 'dog' && /zuby|chrup/.test(this.zuby.S.k),
        n = (S.n = koho(this, me, zub ? 17 : 38));
      if (!n) return;
      const q = this.gfx.cam.position,
        x = n.pos.x - q.x,
        z = n.pos.z - q.z,
        d = hyp(x, z) || 1,
        f = this.gfx.cam.getWorldDirection((S.d ||= V3())),
        // measured against what the camera really shows, so the shoulder offset does not matter
        ey = wrap(Math.atan2(x, z) - Math.atan2(f.x, f.z)),
        ep = Math.asin(clamp(f.y, -1, 1)) - Math.atan2(n.pos.y + (n.a.air || 0) + vyska(n) - q.y, d),
        my = wrap(c.yaw - y0),
        mp = c.pitch - p0,
        strili = this.zb.fire || this.zuby.S.dn;
      // a real swipe away from him: let go for a moment
      if (Math.abs(my) > 0.035 && Math.sign(my) !== Math.sign(ey)) S.pust = this.time + 0.35;
      if (this.time < S.pust) return;
      // near him the picture gets heavy, like honey
      if (Math.abs(ey) < 7 * R) c.yaw -= my * (Math.sign(my) === Math.sign(ey) ? 0.15 : 0.45);
      if (Math.abs(ep) < 7 * R) c.pitch -= mp * 0.35;
      const v = strili ? 10 : 5,
        k = 1 - Math.exp(-v * dt),
        max = (strili ? 210 : 110) * R * dt;
      c.yaw += clamp(ey * k, -max, max);
      c.pitch = clamp(c.pitch + clamp(ep * k, -max, max), -0.5, 1.1);
    };
  },
  leave() {
    S.n = null;
  },
};
