// The frame around everything: where the stall stands, how one gets from place to place and how it ends.
// A plank over a barrel throws you to the next island. No barrel, no plank: so the first boss opens the way.
import * as T from 'three';
import { V3 } from '../actors.js';
import { toGeo, lin } from '../lp.js';
import { flat } from '../zbrane/modely.js';
import { BASE } from '../game.js';
import { CAST } from '../npc.js';
import { fx, sample, every } from '../audio.js';
import { bum } from '../hony/zvuk.js';
import { nastav, OSTROVY, CESTY, TED } from '../ostrovy.js';
import { plank } from '../svet/ride.js';
import { platno, at } from './zakladna.js';
const hyp = Math.hypot,
  PR = [-9.2, 3], // where the plank lies, seen from the stall
  FONT = 'Fredoka, Baloo, "Arial Black", sans-serif';
let S;
const mam = (g, id) => OSTROVY[id].b.filter(([k]) => (g.md('hony').bos || {})[k]).length;
const vsech = () => Object.values(OSTROVY).reduce((a, o) => a + o.b.length, 0);
// home is always open, on goes only who has taken something back here
const smi = (g, kam) => kam === 'park' || (TED.id === 'vyhlidka' && kam === 'vista') || mam(g, TED.id) > 0;
function cedule(g, kam, jo) {
  const O = OSTROVY[kam],
    p = platno(512, 256, (x, w, h) => {
      x.fillStyle = jo ? O.cd : '#6b6258';
      x.fillRect(0, 0, w, h);
      x.strokeStyle = x.fillStyle = jo ? O.cz : '#e6dfd2';
      x.lineWidth = 10;
      x.strokeRect(10, 10, w - 20, h - 20);
      x.textAlign = 'center';
      x.textBaseline = 'middle';
      x.font = '900 92px ' + FONT;
      x.fillText(O.n, w / 2, 86, w - 50);
      x.font = '78px sans-serif';
      x.fillText(jo ? O.i + ' ' + mam(g, kam) + '/' + O.b.length : 'chybí ' + TED.i, w / 2, 186, w - 50);
    });
  p.m.side = T.DoubleSide;
  return new T.Mesh(new T.PlaneGeometry(1.7, 0.85), p.m);
}
function postav(g) {
  const [x, z] = at(...PR),
    y = g.W.height(x, z),
    G = (S.G = new T.Group()),
    k = CESTY[TED.id],
    jo = k.some(q => smi(g, q));
  G.position.set(x, y, z);
  G.rotation.y = BASE.yaw + 0.5;
  S.yaw = G.rotation.y;
  S.x = x;
  S.z = z;
  S.jo = k.map(q => smi(g, q));
  if (jo) S.pl = G.add(plank()).children[0];
  else G.add(new T.Mesh(toGeo(q => q.box([0, 0.05, 0], [0.42, 0.07, 3.6], lin(0x9a6a3c)), 4), flat()));
  k.forEach((q, i) => {
    const s = i ? -1 : 1,
      m = new T.Group(),
      post = new T.Mesh((S.post ||= toGeo(w => w.box([0, 0.9, -0.05], [0.1, 1.9, 0.08], lin(0x6e4824)), 5)), flat()),
      c = cedule(g, q, S.jo[i]);
    c.position.set(0, 1.75, 0.02);
    m.add(post, c);
    m.position.set(-0.75, 0, s * 1.75);
    m.rotation.y = -0.5;
    G.add(m);
  });
  G.traverse(o => (o.frustumCulled = false));
  (g.isle || g.scene).add(G);
}
// which end of the plank he stands at
function konecPrkna(g, e) {
  if (!S.G || g.ride || g.room) return null;
  const s = Math.sin(S.yaw),
    c = Math.cos(S.yaw),
    l = CESTY[TED.id];
  for (let i = 0; i < l.length; i++) {
    const k = i ? -1.6 : 1.6;
    if (S.jo[i] && hyp(S.x + s * k - e.pos.x, S.z + c * k - e.pos.z) < (l.length > 1 ? 1.5 : 2.6)) return l[i];
  }
  return null;
}
// ---------- the end: everything that was stolen meets at one stall ----------
function parta(g) {
  const D = g.md('ostrov'),
    n = Object.keys(OSTROVY).reduce((a, k) => a + mam(g, k), 0),
    c = Math.round(g.md('ostrov').cas || 0),
    h = Math.floor(c / 3600),
    m = Math.floor((c % 3600) / 60),
    s = c % 60;
  D.parta = 1;
  g.save();
  S.par = 75;
  const el = (S.el ||= (g.ui.root || document.body).appendChild(Object.assign(document.createElement('div'), { id: 'parta' })));
  el.innerHTML = `<b>PÁRTY!</b><i>${Object.keys(OSTROVY).map(k => OSTROVY[k].i + ' ' + mam(g, k) + '/' + OSTROVY[k].b.length).join('&ensp;')}</i><u>${h ? h + ':' : ''}${h ? String(m).padStart(2, '0') : m}:${String(s).padStart(2, '0')}</u>`;
  el.className = '';
  void el.offsetWidth;
  el.className = 'on';
  bum('kasa', null, 1);
  g.setDay('noc', { glide: 4 }, 1);
  // everything taken back stands in a heap in front of the stall
  const M = new T.Group();
  let i = 0;
  for (const k in OSTROVY)
    for (let j = 0; j < mam(g, k); j++, i++) {
      const [x, z] = at(-3 + (i % 7) * 1.0, 3.6 + Math.floor(i / 7) * 0.9),
        o = new T.Mesh(g.zakl.vec(k), flat());
      o.position.set(x, g.W.height(x, z), z);
      o.rotation.y = i;
      M.add(o);
    }
  (g.isle || g.scene).add(M);
  if (!g.simHost()) return;
  for (let j = 0; j < 12; j++) {
    const a = (j / 12) * 6.28,
      [x, z] = at(Math.sin(a) * 4.5, 8.5 + Math.cos(a) * 3.4);
    if (g.W.dist(x, z) > 1) g.spawn('party', 'ho_' + (j % 14), x, z, { yaw: a + BASE.yaw + Math.PI, t: 1 });
  }
}
export default {
  id: 'ostrov',
  order: 1,
  init(g) {
    S = { G: null, par: 0 };
    g.zaklB = BASE;
    // where to go: whoever still has something of ours, the stall and the plank. Nothing else is on the maps
    g.cile = p => {
      const D = g.md('hony').bos || {},
        V = g.md('hony').vid || {},
        B = (g.biomy.B.D || []).filter(d => !D[d.Z.b] && V[d.Z.b]) // only those he has met
         .map(d => ({ x: d.x, z: d.z, i: (TED.b.find(q => q[0] === d.Z.b) || [0, '❓'])[1], c: '#d2281e', name: d.Z.n, d: hyp(d.x - p.x, d.z - p.z) }));
      B.sort((a, b) => a.d - b.d);
      const l = [...B, { x: BASE.x, z: BASE.z, i: '🍖', c: '#fff3d6', name: TED.krám, doma: 1 }];
      if (S.pl && S.G) l.push({ x: S.x, z: S.z, i: OSTROVY[CESTY[TED.id][0]].i, c: '#1d3f3c', name: OSTROVY[CESTY[TED.id][0]].n });
      return l;
    };
    g.places = () => g.cile(g.me.pos).map((q, i) => ({ id: 'c' + i, i: q.i, name: q.name, x: q.x, z: q.z, big: 1 }));
    g.ostrovAct = e => this.act(g, e);
    nastav(g.W, 'park');
    g.defs.kuchar_v = { ...CAST.vendor, id: 'kuchar_v', top: { t: 'shirt', c: 0xf6f4ee }, hat: { t: 'beanie', c: 0xf6f4ee, c2: 0xf6f4ee } };
    g.defs.strejda_v = { ...CAST.vendor, id: 'strejda_v', belly: 1.8, wide: 1.25, hair: { t: 'recede', c: 0x8a857c }, top: { t: 'tee', c: 0x7a3d1a }, hat: undefined };
  },
  enter(g) {
    nastav(g.W, g.isl);
    if (g.isl !== 'park' && g.simHost()) {
      const [x, z] = at(0, -0.35);
      g.spawn('vendor', g.isl === 'vista' ? 'kuchar_v' : 'strejda_v', x, z, { yaw: BASE.yaw, shop: 'parky2' }).r = 0;
    }
    S.G = null;
  },
  leave() {
    S.G = null;
    S.par = 0;
  },
  step(g, dt) {
    if (S.leti !== !!g.ride) document.documentElement.classList.toggle('leti', (S.leti = !!g.ride));
    if (!g.ui.game || g.ride) return;
    const D = g.md('ostrov');
    if (!g.paused) D.cas = (D.cas || 0) + dt;
    const q = CESTY[TED.id].map(k => (smi(g, k) ? 1 : 0)).join('') + mam(g, 'park') + mam(g, 'vista') + mam(g, 'vyhlidka');
    if (g.isle && (!S.G || S.q !== q)) {
      const nove = S.G && S.q[0] === '0' && q[0] === '1';
      if (S.G) S.G.removeFromParent();
      S.q = q;
      postav(g);
      if (nove) {
        // the barrel rolls under the plank: the way is open
        const P = V3(S.x, g.W.height(S.x, S.z) + 0.6, S.z);
        g.parts.burst(P, 60, [1, 0.8, 0.3], { v: 5, up: 7, s: 0.1, glow: 1.4 });
        g.ui.toast(OSTROVY[CESTY[TED.id][0]].n + ' ' + OSTROVY[CESTY[TED.id][0]].i);
        fx('start', { vol: 0.8 });
      }
    }
    // it swings a little so that it is noticed
    if (S.pl) S.pl.rotation.x = Math.sin(g.time * 1.6) * 0.2;
    const kv = (g.md('hony').bos || {}).medved;
    if (S.kv !== undefined && kv && !S.kv) setTimeout(() => parta(g), 3500);
    S.kv = kv ? 1 : 0;
    if (S.par > 0) {
      S.par -= dt;
      if (every('ohn', 0.9)) {
        const [x, z] = at((Math.random() - 0.5) * 26, 2 + Math.random() * 16),
          P = V3(x, g.W.height(x, z) + 9 + Math.random() * 6, z);
        g.parts.burst(P, 50, [[1, 0.8, 0.25], [1, 0.35, 0.25], [0.4, 0.8, 1], [0.7, 1, 0.4]][Math.floor(Math.random() * 4)], { v: 8, up: 2, s: 0.16, glow: 2 });
        bum('vybuch', P, 0.35);
      }
      if (every('parzv', 2.6)) sample('tlesk', { x: BASE.x, z: BASE.z, vol: 0.5 });
    }
  },
  act(g, e) {
    if (e.x.ko || e.down > 0) return null;
    const k = konecPrkna(g, e);
    return k && { i: OSTROVY[k].i, n: OSTROVY[k].n, pri: 9, f: () => g.travel(k) };
  },
};
