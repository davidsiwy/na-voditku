// A body that answers to the methods of both kinds: a man on all fours who can be asked to drink, a dog on two legs
// who can be asked to bark. The rest of the game never notices that somebody swapped them.
import { Biped, Quad, V3 } from '../actors.js';
const NA = { bark: 'laugh', eat: 'drink', sit: 'crouch', beg: 'cheer', howl: 'angry', sniff: 'crouch', shake: 'angry' };
export function naCtyri(def) {
  const a = new Quad(def);
  a.act = null;
  a.lean = V3();
  a.leanT = V3();
  a.mode = 'stand';
  a.sit = a.hold = a.clink = a.clinkT = 0;
  a.play = n => a.do(n === 'drink' ? 'eat' : n === 'crouch' || n.startsWith('sit') ? 'sit' : n === 'wave' || n === 'cheer' ? 'beg' : 'bark', 1);
  a.setMode = m => {
    if (m === 'fall' && a.mode !== 'fall') {
      a.tumD = a.tumble = Math.min(a.fallT || 1.4, 1.6);
      a.tumN = 1;
    }
    a.mode = m === 'drag' ? 'stand' : m;
    if (m === 'fall') setTimeout(() => (a.mode = 'stand'), (a.fallT || 1.4) * 1000);
  };
  // right hand = collar, left hand = the glass balances on his back
  const n0 = a.neck.bind(a);
  a.hand = (s, o = V3()) => {
    if (s === 'R') return n0(o);
    n0(o);
    o.x -= Math.sin(a.yaw) * 0.34;
    o.z -= Math.cos(a.yaw) * 0.34;
    o.y += (def.breed ? 0.05 : 0.02) + a.bounce;
    return o;
  };
  return a;
}
export function naDve(def) {
  const a = new Biped(def);
  a.human = true;
  a.tumble = a.drift = a.spin = a.pitch = a.bounce = 0;
  a.actn = null;
  a.actT = 0;
  const d0 = a.do;
  a.do = (n, s) => {
    if (n === 'pee' || n === 'poop' || n === 'dig') a.play('crouch', { dur: Math.min(3, s || 1.5), full: 1 });
    else if (NA[n]) a.play(NA[n], { dur: Math.min(3, s || 1) });
    else if (d0) d0.call(a, n, s);
  };
  let tu = 0;
  Object.defineProperty(a, 'tumble', {
    get: () => tu,
    set: v => {
      if (v > 0 && !tu) {
        a.fallT = v + 0.3;
        a.setMode('stand');
        a.setMode('fall');
        setTimeout(() => (tu = 0), v * 1000);
      }
      tu = v;
    },
  });
  a.rear = (o = V3()) => o.set(a.pos.x - Math.sin(a.yaw) * 0.2, a.pos.y + 0.8, a.pos.z - Math.cos(a.yaw) * 0.2);
  // he holds the end of the leash
  a.neck = (o = V3()) => a.hand('R', o);
  return a;
}
// puts a different model on a player's body, the old one waits
export function vymen(g, e, dela) {
  if (e.telo0) return;
  const n = dela(e.def);
  e.telo0 = e.a;
  n.pos.copy(e.pos);
  n.yaw = n.lastYaw = e.yaw;
  n.beer = e.telo0.beer;
  n.onStep = e.telo0.onStep;
  e.telo0.mesh.visible = false;
  e.telo0.mesh.removeFromParent();
  g.scene.add(n.mesh);
  e.a = n;
}
export function vrat(g, e) {
  if (!e.telo0) return;
  const s = e.a;
  e.a = e.telo0;
  e.telo0 = null;
  e.a.pos.copy(e.pos);
  e.a.mesh.visible = true;
  g.scene.add(e.a.mesh);
  s.dispose();
}
