// Aunt Vlasta held on to everybody. Whatever you touch stays on you: things, people, and at last your friend.
// On your own phone you are clean and wonder why there is a queue behind you.
import { pal, dst, hyp, vlajka, rekni, dalsi, V3, fx } from './spol.js';
import { every } from '../audio.js';
import { item } from '../bits.js';
const LIDE = ['Promiňte, já jsem se vás jen dotkl.', 'Nespěcháte? Já mám tramvaj.', 'Vy taky do Vršovic?', 'To je fronta na co?', 'Já tady jen stojím.', 'Netlačte se vzadu.'];
const CHYTI = ['walker', 'runner', 'tour', 'work', 'cop', 'holub', 'grill', 'joga'];
const MAX = 5;
// what hangs on you: [thing, where along the body, height, side, scale]
const VECI = [
  ['krabicka', 0.05, 0.16, 0.0, 1.1],
  ['klacek', -0.1, 0.02, 0.2, 1.5],
  ['pytlik', -0.3, 0.05, -0.16, 1.6],
  ['parek', 0.1, 0.24, 0.1, 1.5],
  ['miska', -0.22, 0.14, 0.02, 0.9],
];
const rada = g => g.npcs.filter(n => n.le);
export default {
  D: [3, 28, 12, 4],
  konec(g, e) {
    vlajka(e, 'gl', 0);
    vlajka(e, 'lp', 0);
  },
  step(g, e, s, dt) {
    const p = pal(e);
    if (s.ph === 2 || s.ph === 3) {
      if (every('vlc' + e.team.id, 0.25)) {
        const n = g.npcs.find(q => q.a && !q.x.le && !q.quad && q.down <= 0 && CHYTI.includes(q.type) && dst(q, e) < 1.15);
        if (n) g.simHost() ? this.prilep(g, n, e) : g.send({ k: 'fetaci:lep', i: n.i, tm: e.team.id, kd: e.kind });
      }
      s.met = (s.met || 0) + Math.abs(e.v) * dt;
      const c = Math.min(VECI.length, Math.floor(s.met / 9));
      if (c !== (e.x.lp || 0)) {
        vlajka(e, 'lp', c);
        g.tetaFx(e, 'kousnuti');
      }
      // everybody hanging on you is a brake
      const k = g.npcs.reduce((a, q) => a + (q.x.le ? 1 : 0), 0);
      if (k > 1 && e.run === 2) e.run = 0;
    }
    if (s.ph === 3 && !e.x.gl && dst(e, p) < 1.1 && !p.trip) {
      vlajka(e, 'gl', 1);
      g.tetaFx(e, 'kousnuti');
    }
    if (s.ph === 4) vlajka(e, 'gl', 0);
    if (e.x.gl) this.srust(e, p, dt);
  },
  // two bodies, one person: each of them pulls his way
  srust(a, b, dt) {
    const d = dst(a, b) || 0.01,
      k = Math.min(1, dt * 9);
    if (d > 0.42) {
      a.pos.x += ((b.pos.x - a.pos.x) / d) * (d - 0.42) * k * 0.6;
      a.pos.z += ((b.pos.z - a.pos.z) / d) * (d - 0.42) * k * 0.6;
    }
    a.run = 0;
  },
  parta(g, p, e, tr, dt) {
    if (e.x.gl) this.srust(p, e, dt);
  },
  // host: one more in the queue
  prilep(g, n, e) {
    const R = rada(g);
    if (n.le || R.length >= MAX) return;
    n.le = { e, za: R.length ? R[R.length - 1] : e, i: R.length };
    n.x.le = R.length + 1;
    n.pth = null;
    setTimeout(() => n.le && rekni(g, n, dalsi(LIDE)), 900);
    n.ov = (q, dt) => {
      const L = q.le;
      if (!L) return false;
      if (q.down > 0) return false;
      if (!L.e.trip || L.e.trip.id !== 'vlasta' || L.e.trip.ph > 3 || dst(q, L.e) > 25) {
        this.pust(g, q);
        return false;
      }
      const z = L.za,
        r = L.i ? 0.72 : 0.85,
        y = z.yaw,
        tx = z.pos.x - Math.sin(y) * r,
        tz = z.pos.z - Math.cos(y) * r,
        d = hyp(tx - q.pos.x, tz - q.pos.z);
      q.v = Math.min(6.5, d * 5);
      if (d > 0.05) {
        q.pos.x += ((tx - q.pos.x) / d) * Math.min(d, q.v * dt);
        q.pos.z += ((tz - q.pos.z) / d) * Math.min(d, q.v * dt);
      }
      q.face(z.pos.x, z.pos.z, dt, 10);
      g.W.collide(q.pos, 0.2);
      return true;
    };
  },
  // the glue gives up: dominoes
  pust(g, n) {
    const i = n.le ? n.le.i : 0;
    n.le = null;
    delete n.x.le;
    delete n.ov;
    const a = n.yaw + (i % 2 ? 1.2 : -1.2);
    setTimeout(() => g.knock(n, Math.sin(a) * 3.4, Math.cos(a) * 3.4, null), i * 160);
  },
  vidi(g, e, tr) {
    const c = e.x.lp || (e.x.zl === 5 && !tr.ph ? 1 : 0),
      kde = (e.vlM ||= []),
      p = pal(e),
      // my own phone shows me clean, as long as there is a friend who can see it
      tajne = e === g.me && p.ctl === 'net';
    for (let i = 0; i < VECI.length; i++) {
      const on = i < c;
      if (on && !kde[i]) kde[i] = item(VECI[i][0], g.scene);
      const m = kde[i];
      if (!m) continue;
      m.visible = on && !tajne && e.a.mesh.visible;
      if (!m.visible) continue;
      const [, f, h, sd, k] = VECI[i],
        n = e.a.neck((e.jv ||= V3())),
        ho = e.kind === 'owner' && !e.a.human;
      const y = ho ? n.y - 0.15 - i * 0.17 : n.y - 0.06 + h,
        b = ho ? (i % 2 ? 0.17 : -0.19) : f - 0.16;
      m.position.set(n.x + Math.sin(e.yaw) * b + Math.cos(e.yaw) * (ho ? sd * 0.8 : sd), y, n.z + Math.cos(e.yaw) * b - Math.sin(e.yaw) * (ho ? sd * 0.8 : sd));
      m.rotation.set(ho ? 1.2 : 0.2 * i, e.yaw + i * 1.3, 0.3 * (i % 3));
      m.scale.setScalar(k);
    }
    if (tr.ph === 4 && !e.vlP) {
      e.vlP = 1;
      const n = e.a.neck((e.jv ||= V3()));
      g.parts.burst(n, 16, [0.95, 0.62, 0.1], { v: 2.6, up: 3, s: 0.04 });
      fx('prask', { x: n.x, z: n.z });
    }
    if (tr.ph < 4) e.vlP = 0;
  },
  uklid(e) {
    for (const m of e.vlM) if (m) m.visible = false;
  },
};
