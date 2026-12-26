// The bosses of Vista outside of their own skin: their deaths, hitting the ball back, a puddle from your dog. The bosses are in bosove/vista.js.
import { V3 } from '../actors.js';
import { every } from '../audio.js';
import { stOf } from '../zbrane/jadro.js';
import { KONEC } from '../bosove/vista_konec.js';
import { micek, zpatky } from '../bosove/vista.js';
import { udal, naTele } from '../bosove/spolecne.js';
import { tvar } from '../bosove/vista_rez.js';
const hyp = Math.hypot,
  P = V3(),
  D = V3();
let S;
// ---------- how they die: instead of the common flight ----------
function zacni(g, n) {
  const K = KONEC[n.o.k],
    f = (n.fin = { t: 0, x: n.pos.x, z: n.pos.z, yaw: n.yaw }),
    a = n.a,
    puv = a.post;
  n.skT = 0;
  n.zk = 0;
  n.out = 9;
  n.v = a.air = 0;
  a.actn = null;
  n.x.pryc = undefined;
  tvar(a, null);
  a.post = q => {
    puv && puv(q);
    if (n.a === a && n.fin === f) K.poza?.(g, n, a, f, f.t);
  };
  K.start(g, n, f);
  S.f.push(n);
}
function smrti(g, dt) {
  for (let i = S.f.length - 1; i >= 0; i--) {
    const n = S.f[i],
      f = n.fin;
    if (n.a && g.npcs.includes(n) && f.t < 4) {
      f.t += dt;
      n.pos.x = f.x;
      n.pos.z = f.z;
      n.yaw = f.yaw;
      n.v = n.a.v = 0;
      KONEC[n.o.k].step(g, n, f, f.t, dt);
      continue;
    }
    for (const m of f.K || []) m.removeFromParent();
    S.f.splice(i, 1);
  }
}
// ---------- the ball of the roebuck: a shot at it, a club, a dog in its way ----------
const vrat = (g, n) => {
  if (n.vm.vr) return;
  n.vm.vr = 1;
  if (g.simHost()) zpatky(g, n);
  else g.send({ k: 'bosvista:zp', i: n.i });
};
function mic(g, n) {
  const v = n.vm;
  if (!v || !v.tam || v.vr || v.t / v.T < 0.25) return;
  micek(n, null, P);
  for (const e of g.ents) {
    if (!e.mine || !e.a || e.nosi || e.x.ko || e.down > 0) continue;
    const d = hyp(P.x - e.pos.x, P.z - e.pos.z);
    if (e.kind === 'dog') {
      // no dog can resist
      if (d < 1.7 && P.y - e.pos.y < 2 + e.air && ((e.v || 0) > 2.5 || e.air > 0.2)) (e.a.do('bark', 0.3), vrat(g, n));
      continue;
    }
    const st = stOf(e.team, 'golfak');
    if (e.team.gun === 'golfak' && d < 4 && st.sv && g.time - st.sv < 0.3) return vrat(g, n);
    if (e.ctl === 'bot') {
      // the robot plays only what flies at him, and not every time
      if (v.t0 === e.team.id && v.d0 === 0 && d < 3 && v.los < 0.65) vrat(g, n);
      continue;
    }
    if (e !== g.me || g.time - S.vys > 0.22 || d > 18) continue;
    const c = g.gfx.cam;
    c.getWorldDirection(D);
    P.sub(c.position);
    const l = P.length();
    if (D.dot(P) / l > Math.cos(0.09 + 0.85 / l)) return vrat(g, n);
    micek(n, null, P);
  }
}
export default {
  id: 'bosvista',
  order: 69,
  islands: ['vista'],
  init: () => (S = { f: [], vys: -9 }),
  leave() {
    for (const n of S.f) for (const m of n.fin.K || []) m.removeFromParent();
    S.f.length = 0;
  },
  step(g, dt) {
    if (!S.hot) {
      S.hot = 1;
      const l = g.launch,
        z = g.zbFire;
      g.launch = function (n, ...a) {
        if (n && n.mrt && n.o && KONEC[n.o.k] && n.a) return (n.fin || zacni(g, n), true);
        return l.call(this, n, ...a);
      };
      g.zbFire = (t, h, o) => {
        const r = z(t, h, o);
        if (r && h && t === g.team0) S.vys = g.time;
        return r;
      };
    }
    smrti(g, dt);
    for (const n of g.npcs) {
      if (n.type !== 'havet' || !KONEC[n.o.k]) continue;
      n.bedna ||= b => n.a && n.a.faceQ && naTele(b, n.a, 'Root', 0, (n.a.H.r || 0.4) * 0.95, 0, 1.25);
      // a dog that never lets go must not keep him from his one trick: after every dizzy spell he gets the time for it
      if (n.tocB && !n.x.toc) n.drT = n.ruT = Math.max(n.drT || 0, g.time + 9);
      if (n.x.pod) n.drT = Math.max(n.drT || 0, g.time + 0.5);
      n.tocB = n.x.toc;
      if (n.o.k === 'srnak') mic(g, n);
    }
    // whole again, whatever let him go
    for (const e of g.ents) {
      if (!e.a) continue;
      if (e.nosi) e.a.bosN = 1;
      else if (e.a.bosN) {
        e.a.bosN = 0;
        tvar(e.a, null);
        e.a.mesh.material.uniforms.uFlash?.value.set(1, 1, 1, 0);
        if (e.kind === 'owner') e.a.face.look = null;
      }
    }
  },
  on: {
    // the dog can help the marten to his puddle
    pee({ e, x, z }, g) {
      if (!e || !e.mine) return;
      const n = g.npcs.find(n => n.type === 'havet' && n.o.k === 'kunak' && !n.mrt && hyp(n.pos.x - e.pos.x, n.pos.z - e.pos.z) < 18);
      if (n) udal(g, n, 'louze', { x: Math.round((x ?? e.pos.x) * 100) / 100, z: Math.round((z ?? e.pos.z) * 100) / 100 });
    },
  },
  msg: { zp: (g, m) => g.simHost() && zpatky(g, g.npcBy(m.i)) },
};
