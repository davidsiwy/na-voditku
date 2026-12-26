// WHAT IT IS ALL ABOUT, without a word of explanation: the beasts stole the beer. Seven bosses, seven barrels.
// The stall buys meat, the guns lie next to it with their prices, the board shows who has the barrels, seven glasses at the top fill up.
import * as T from 'three';
import { V3 } from '../actors.js';
import { toGeo, lin } from '../lp.js';
import { flat } from '../zbrane/modely.js';
import { BASE } from '../game.js';
import { fx } from '../audio.js';
import { bum } from '../hony/zvuk.js';
import { WEAPONS } from '../zbrane/jadro.js';
import { HAVET, PRICE } from './hony.js';
const W1 = [[0, 1]],
  hyp = Math.hypot;
export const SEDM = [['sef', '🐗'], ['vlak', '🐕'], ['kozel', '🐐'], ['usak', '🐇'], ['vlcice', '🐺'], ['mopsak', '🐶'], ['kral', '🐀']];
const ZB = ['okurkovnice', 'knedlomet', 'utopenec'];
let S;
const at = (r, f) => {
  const s = Math.sin(BASE.yaw),
    c = Math.cos(BASE.yaw);
  return [BASE.x + s * f + c * r, BASE.z + c * f - s * r]; // r = to the right of whoever looks at the stall
};
const platno = (w, h, f) => {
  const cv = document.createElement('canvas');
  cv.width = w;
  cv.height = h;
  const t = new T.CanvasTexture(cv);
  t.colorSpace = T.SRGBColorSpace;
  f(cv.getContext('2d'), w, h);
  return { cv, t, m: new T.MeshBasicMaterial({ map: t }) };
};
const FONT = 'Fredoka, Baloo, "Arial Black", sans-serif';
const sudGeo = () =>
  toGeo(q => {
    q.tube([[0, 0, 0], [0, 0.16, 0], [0, 0.42, 0], [0, 0.68, 0], [0, 0.84, 0]], [0.27, 0.33, 0.36, 0.33, 0.27], lin(0xb9762f), W1, { n: 10 });
    for (const y of [0.13, 0.42, 0.71]) q.tube([[0, y - 0.035, 0], [0, y + 0.035, 0]], y === 0.42 ? 0.378 : 0.35, lin(0xd9dde2), W1, { n: 10 });
    q.ico([0, 0.86, 0], [0.24, 0.03, 0.24], lin(0x8a5420), W1, { s: 2 });
  }, 12);
const masoGeo = () =>
  toGeo(q => {
    q.ico([0, 0, 0], [0.5, 0.38, 0.36], lin(0xc23a2e), W1, { wob: 0.08, s: 2 });
    q.ico([0.1, 0.05, 0.16], [0.32, 0.24, 0.24], lin(0xe8837a), W1, { wob: 0.08, s: 5 });
    q.tube([[-0.4, 0, 0], [-0.9, 0.05, 0]], 0.085, lin(0xf6eedd), W1, { n: 6 });
    q.ico([-0.95, 0.14, 0], 0.13, lin(0xf6eedd), W1);
    q.ico([-0.95, -0.04, 0], 0.13, lin(0xf6eedd), W1);
  }, 13);
// who has the barrels. A dead one is crossed out
function tabule(x, w, h, D) {
  x.fillStyle = '#f6e6bd';
  x.fillRect(0, 0, w, h);
  x.fillStyle = '#24150d';
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  x.font = '900 84px ' + FONT;
  x.fillText('UKRADLI PIVO', w / 2, 62);
  SEDM.forEach(([k, e], i) => {
    const r = i < 4 ? 0 : 1,
      n = r ? 3 : 4,
      cx = w / 2 + ((r ? i - 4 : i) - (n - 1) / 2) * 235,
      cy = 212 + r * 188;
    x.font = '165px sans-serif';
    x.fillText(e, cx, cy);
    if (!(D.bos && D.bos[k])) return;
    x.strokeStyle = '#d2281e';
    x.lineWidth = 20;
    x.lineCap = 'round';
    x.beginPath();
    x.moveTo(cx - 62, cy - 62);
    x.lineTo(cx + 62, cy + 62);
    x.moveTo(cx + 62, cy - 62);
    x.lineTo(cx - 62, cy + 62);
    x.stroke();
  });
}
function postav(g) {
  const add = (o, r, f, y, w = 0) => {
    const [x, z] = at(r, f);
    o.position.set(x, g.W.height(x, z) + y, z);
    o.rotation.y = BASE.yaw + w;
    g.scene.add(o);
    return o;
  };
  const drevo = lin(0x6e4824);
  // the sign over the stall
  const v = platno(1024, 256, (x, w, h) => {
    x.fillStyle = '#d2281e';
    x.fillRect(0, 0, w, h);
    x.strokeStyle = '#fff3d6';
    x.lineWidth = 14;
    x.strokeRect(14, 14, w - 28, h - 28);
    x.fillStyle = '#fff3d6';
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    x.font = '900 150px ' + FONT;
    x.fillText('VÝKUP MASA', w / 2, h / 2 + 8);
  });
  S.cedule = add(new T.Mesh(new T.PlaneGeometry(4.2, 1.05), v.m), 0, 1.35, 3.5);
  add(new T.Mesh(toGeo(q => {
    for (const s of [-1, 1]) q.box([s * 1.7, -1.6, -0.08], [0.1, 4.2, 0.1], drevo);
    q.box([0, 0, -0.05], [4.4, 1.2, 0.06], drevo);
  }, 14), flat()), 0, 1.35, 3.5);
  S.maso = add(new T.Mesh(masoGeo(), flat()), 0, 1.3, 4.9);
  // the board
  S.tab = platno(1024, 512, () => {});
  add(new T.Mesh(new T.PlaneGeometry(4.6, 2.3), S.tab.m), -5.4, 1.6, 1.95, 0.32);
  add(new T.Mesh(toGeo(q => {
    for (const s of [-1, 1]) q.box([s * 2.0, -0.6, -0.09], [0.13, 2.9, 0.13], drevo);
    q.box([0, 0, -0.05], [4.8, 2.5, 0.06], drevo);
  }, 15), flat()), -5.4, 1.6, 1.95, 0.32);
  S.pol = 1;
}
export default {
  id: 'zakladna',
  order: 63,
  init(g) {
    S = { sud: new Map(), zem: [], cen: [], q: '' };
    const r = g.ui.root || document.body,
      E = (id, h) => {
        const e = document.createElement('div');
        e.id = id;
        e.innerHTML = h;
        r.appendChild(e);
        return e;
      };
    S.hud = E('sedm', SEDM.map(() => '<i>🍺</i>').join(''));
    S.zb = E('dalsi', '<e></e><u><i></i></u>');
    S.sil = E('pivsila', '');
    S.kriz = E('kriz', '');
    S.lab = E('ceny', '');
    for (let i = 0; i < 6; i++) S.cen.push(S.lab.appendChild(document.createElement('b')));
  },
  step(g, dt) {
    if (!g.ui.game) return;
    const t = g.team0,
      D = g.md('hony');
    if (!S.pol) postav(g);
    const park = (g.isl || 'park') === 'park',
      volno = park && !g.mode && !g.paused;
    // seven glasses
    const q = SEDM.map(([k]) => (D.bos && D.bos[k] ? 1 : 0)).join('');
    if (q !== S.q) {
      const plno = S.q && [...q].filter(c => c === '1').length > [...S.q].filter(c => c === '1').length;
      S.q = q;
      [...S.hud.children].forEach((e, i) => e.classList.toggle('on', q[i] === '1'));
      const x = S.tab.cv.getContext('2d');
      tabule(x, 1024, 512, D);
      S.tab.t.needsUpdate = true;
      if (plno && !q.includes('0')) konec(g);
    }
    S.hud.style.display = volno && !(g.hony.S && g.hony.S.b) ? '' : 'none';
    // the next gun and how much is missing
    const k = ZB.find(k => !g.hasWeapon(k)),
      p = k ? Math.min(1, t.money / PRICE[k]) : 0,
      m = g.ui.el.mon.getBoundingClientRect();
    S.zb.style.display = volno && k && !(g.hony.S && g.hony.S.b) ? '' : 'none';
    if (k) {
      const s = k + Math.round(p * 100) + '|' + Math.round(m.right);
      if (s !== S.zs) {
        S.zs = s;
        S.zb.style.left = m.right + 8 + 'px';
        S.zb.style.top = m.top + 'px';
        S.zb.style.height = m.height + 'px';
        S.zb.firstChild.textContent = WEAPONS[k].i;
        S.zb.querySelector('i').style.width = p * 100 + '%';
        S.zb.className = p >= 1 ? 'on' : '';
      }
    }
    // how strong the beer makes him, right above the trigger
    const pi = volno ? g.hony.piv(g.me) : 0;
    if (pi !== S.pi) {
      S.pi = pi;
      S.sil.textContent = pi ? '💪 ×' + (1 + pi * 0.15).toFixed(2).replace('.', ',').replace(/0$/, '') : '';
      S.sil.style.display = pi ? 'block' : 'none';
    }
    // the cross in the middle
    const o = t.owner,
      mir = volno && g.role === 'owner' && o.down <= 0 && !o.x.ko;
    S.kriz.style.display = mir ? '' : 'none';
    if (mir) S.kriz.className = g.zb.A && g.zb.A.n && g.zb.A.n.type === 'havet' ? 'on' : '';
    // the stall: meat turns above it and jumps when you carry some
    const nes = t.maso && t.maso.n;
    if (S.maso) {
      S.maso.rotation.y += dt * 1.3;
      S.maso.scale.setScalar(1.5 + (nes ? Math.abs(Math.sin(g.time * 5)) * 0.55 : 0));
    }
    // what a piece is worth, right above it
    const c = g.gfx.cam,
      v = (S.v ||= V3()),
      l = volno ? [...g.maso.M.m.values()].map(q => [hyp(q.x - c.position.x, q.z - c.position.z), q]).sort((a, b) => a[0] - b[0]).slice(0, 6) : [];
    S.cen.forEach((e, i) => {
      const a = l[i];
      let ok = a && a[0] < 22;
      if (ok) {
        v.set(a[1].x, g.W.height(a[1].x, a[1].z) + 0.75, a[1].z).project(c);
        ok = v.z < 1 && Math.abs(v.x) < 1 && Math.abs(v.y) < 1;
      }
      e.style.display = ok ? '' : 'none';
      if (!ok) return;
      const s = a[1].kc + ' Kč';
      if (e._t !== s) e.textContent = e._t = s;
      e.style.transform = `translate(${((v.x + 1) / 2) * g.ui.W}px,${((1 - v.y) / 2) * g.ui.H}px) translate(-50%,-50%)`;
    });
    // somebody lies there: a skull above him, seen from anywhere
    S.leb ||= [0, 1, 2, 3, 4, 5].map(() => S.lab.appendChild(document.createElement('em')));
    const lezi = volno ? g.ents.filter(e => e.x.ko && e !== g.me && !e.team.hid) : [];
    S.leb.forEach((e, i) => {
      const q = lezi[i];
      let ok = !!q;
      if (ok) {
        v.set(q.pos.x, q.pos.y + 1.25, q.pos.z).project(c);
        ok = v.z < 1;
      }
      e.style.display = ok ? '' : 'none';
      if (!ok) return;
      const x = Math.max(0.06, Math.min(0.94, (v.x + 1) / 2)),
        y = Math.max(0.16, Math.min(0.8, (1 - v.y) / 2)),
        s = q.kind === 'dog' ? '🍺' : '👅';
      if (e._t !== s) e.textContent = e._t = s;
      e.style.transform = `translate(${x * g.ui.W}px,${y * g.ui.H}px) translate(-50%,-50%) scale(${1 + Math.sin(g.time * 7) * 0.12})`;
    });
    // a barrel on the back of every boss
    for (const n of g.npcs) {
      if (n.type !== 'havet' || !n.a || !HAVET[n.o.k].boss || n.bezS) continue;
      let b = S.sud.get(n);
      if (!b) {
        S.sud.set(n, (b = new T.Mesh((S.sg ||= sudGeo()), flat())));
        b.frustumCulled = false;
        g.scene.add(b);
      }
      const O = HAVET[n.o.k].o;
      b.visible = !n.mrt;
      b.scale.setScalar(1.25);
      b.position.set(n.pos.x, g.W.height(n.pos.x, n.pos.z) + (n.a.air || 0) + (O.h || 0.8) + (O.r || 0.4) * 0.95, n.pos.z);
      b.rotation.set(0, n.yaw, Math.sin(g.time * 9 + n.i) * 0.09 * Math.min(1, n.v || 0));
      n.sudP = b.position;
    }
    for (const [n, b] of S.sud)
      if (!n.a || n.mrt || !g.npcs.includes(n)) {
        S.sud.delete(n);
        n.bezS = 1;
        if (n.mrt) S.zem.push({ b, vy: 6, x: b.position.x, z: b.position.z, t: 0 });
        else b.removeFromParent();
      }
    // it falls off, rolls for a while and he drinks to it
    for (let i = S.zem.length - 1; i >= 0; i--) {
      const q = S.zem[i];
      q.t += dt;
      q.vy -= 14 * dt;
      q.b.visible = true;
      q.b.position.y += q.vy * dt;
      const h = g.W.height(q.x, q.z) + 0.02;
      if (q.b.position.y < h) {
        q.b.position.y = h;
        if (q.vy < -2) bum('zem', q.b.position, 0.5);
        q.vy = q.vy < -2 ? -q.vy * 0.4 : 0;
      }
      if (q.t > 9) {
        q.b.scale.multiplyScalar(1 - Math.min(1, dt * 4));
        if (q.t > 10) {
          q.b.removeFromParent();
          S.zem.splice(i, 1);
        }
      } else if (q.t > 1 && !q.p) {
        q.p = 1;
        g.parts.burst(V3(q.x, h + 1, q.z), 40, [1, 0.8, 0.35], { v: 3, up: 7, s: 0.08, glow: 0.6 });
        g.pop('🍺', V3(q.x, h + 2, q.z), '#ffd23e');
        fx('start', { vol: 0.6 });
      }
    }
  },
};
function konec(g) {
  g.ui.toast('PIVO JE ZPÁTKY!');
  bum('kasa', null, 1);
  for (let i = 0; i < 14; i++)
    setTimeout(() => {
      const o = g.me,
        a = i * 2.4,
        r = 5 + (i % 4) * 2;
      const P = V3(o.pos.x + Math.sin(a) * r, o.pos.y + 6 + (i % 3) * 1.5, o.pos.z + Math.cos(a) * r);
      g.parts.burst(P, 44, [[1, 0.8, 0.25], [1, 0.35, 0.25], [0.4, 0.8, 1]][i % 3], { v: 6, up: 2, s: 0.12, glow: 1.6 });
      bum('vybuch', P, 0.4);
    }, i * 420);
}
