// Last orders. Bell, three complaints on the notice board, votes by clinking and barking, one picture of everybody, morning.
// Every phone runs the same clock from the bell. The host only picks the photos and counts the votes, he does not have to be there.
import * as T from 'three';
import { U } from '../gfx.js';
import { zvuk } from './zvuk.js';
import { fx, say } from '../audio.js';
import { jmeno, cislo } from './rekordy.js';
import { obrazek, PX, PYY, PSX, PSY } from './deska.js';
import { karta, poslat } from './sdilet.js';
import { vyfot } from './foto.js';
import { veta, T as TX } from './texty.js';
const LEAD = 3.2,
  IN = 0.9,
  ONE = 2.5,
  RES = 2.2,
  GRP = 2.7;
const smooth = t => ((t = Math.min(1, Math.max(0, t))), t * t * (3 - 2 * t));
const KEY = 'navoditkuF';
const DIL = 12000;
export class Vecer {
  constructor(g) {
    this.g = g;
    this.pics = new Map(); // id -> photo that is here in full
    this.part = new Map(); // id -> pieces on the way
    this.v = [new T.Vector3(), new T.Vector3()];
  }
  me() {
    return this.g.net ? this.g.net.id : 'me';
  }
  // ---------- the bell ----------
  zvon(remote, late = 0) {
    const g = this.g;
    if (g.ceny.jenHod || this.S || !g.ceny.deska || g.paused) return false;
    if (!remote) g.send({ k: 'ceny:zvon' });
    this.S = { t: -LEAD + late, of: [], busy: new Set(), list: null, votes: [{}, {}, {}], win: -1, step: -1, pip: 0 };
    this.lastEnd = g.time;
    const d = g.ceny.deska;
    zvuk('zvon', { vol: 0.75 });
    const V = g.ceny.vaclav;
    // nobody did anything? then this is the photo
    if (!V.l.length) {
      V.last = -99;
      V.foto('konec', g.me, { s: 12, ticho: 0 });
    }
    this.S.d = d;
    return true;
  }
  zaneprazdnen() {
    const g = this.g,
      e = g.me,
      t = g.team0;
    return !!(g.paused || g.duel || g.tug || g.dlg || g.mode || t.cart || t.sp || e.thr || e.x.hl || g.ui.pn || (g.room && g.room !== null));
  }
  nabidni() {
    // what my pair has: only short notes, pictures go after the choice
    const g = this.g,
      S = this.S,
      l = g.ceny.vaclav.nabidka(3).map(p => ({ id: p.id, k: p.k, s: Math.round(p.s), a: p.a, tid: p.tid, t: p.t, w: this.me(), f: p.e.kind }));
    S.of.push(...l);
    g.send({ k: 'ceny:nab', l });
  }
  vyber() {
    const S = this.S,
      l = [...S.of],
      r = [];
    while (r.length < 3 && l.length) {
      const v = p => p.s - (r.some(q => q.a === p.a) ? 26 : 0) - (r.some(q => q.k === p.k) ? 22 : 0) - (r.some(q => q.tid === p.tid) ? 10 : 0);
      l.sort((a, b) => v(b) - v(a));
      r.push(l.shift());
    }
    r.reverse(); // the best one last
    const m = this.g.md('ceny');
    m.c = Math.max(214, m.c || 0) + r.length;
    r.forEach((p, i) => (p.c = m.c - r.length + i + 1));
    this.g.send({ k: 'ceny:vyb', l: r });
    this.vybrano(r);
  }
  vybrano(l) {
    const S = this.S;
    if (!S) return;
    S.list = l;
    for (const p of l) {
      const m = p.w === this.me() && this.g.ceny.vaclav.l.find(q => q.id === p.id);
      if (m) {
        this.prislo(p, m.u);
        this.posli(p, m.u);
      }
    }
  }
  posli(p, u) {
    const g = this.g;
    if (!g.net || !u) return;
    const n = Math.ceil(u.length / DIL);
    for (let i = 0; i < n; i++) g.send({ k: 'ceny:fo', p: i ? { id: p.id } : { ...p, img: undefined, u: undefined }, i, n, d: u.slice(i * DIL, (i + 1) * DIL) });
  }
  kus(o, moje) {
    if (!o.p || !(o.n > 0 && o.n < 40)) return;
    if (this.pics.has(o.p.id)) return;
    let q = this.part.get(o.p.id);
    if (!q) {
      if (this.part.size > 12) this.part.clear();
      this.part.set(o.p.id, (q = { l: [], c: 0 }));
    }
    if (!o.i) q.p = o.p;
    if (q.l[o.i] === undefined) {
      q.l[o.i] = o.d;
      q.c++;
    }
    if (q.c === o.n && q.p) {
      this.part.delete(o.p.id);
      const u = q.l.join('');
      if (!/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(u)) return;
      const r = this.prislo(q.p, u);
      if (!q.p.rek) return;
      this.vyves(r);
      // the other half of the pair was there too
      if (moje && !q.p.old) setTimeout(() => this.pohled(r), 600);
    }
  }
  prislo(p, u) {
    const q = { id: p.id, u, t: String(p.t || '').slice(0, 90), a: String(p.a || '').slice(0, 14), tid: p.tid, c: p.c | 0, win: p.win ? 1 : 0, f: p.f, v: +p.v || 0 };
    this.pics.set(p.id, q);
    obrazek(u).then(i => {
      q.img = i;
      // it may come late, straight onto the board
      const D = this.g.ceny.deska;
      D && D.p.forEach((z, n) => z.d && z.d.id === q.id && !z.d.img && ((z.d.img = i), D.kresli(n)));
    });
    if (this.pics.size > 14) this.pics.delete(this.pics.keys().next().value);
    return q;
  }
  // ---------- the longest throw ----------
  rekord(f) {
    const m = this.g.md('ceny');
    m.c = Math.max(214, m.c || 0) + 1;
    const p = { id: f.id, t: f.t, a: f.a, v: f.v, c: m.c, win: 1, rek: 1 },
      q = this.prislo(p, f.u);
    this.posli(p, f.u);
    this.vyves(q);
    setTimeout(() => this.pohled(q), 1300);
  }
  vyves(q) {
    this.uloz(q);
    this.obnov();
  }
  // ---------- votes ----------
  hlas(e, i = this.now(), remote) {
    const S = this.S;
    if (!S || !S.list || i < 0 || i >= S.list.length || S.win >= 0) return;
    const k = e.team.id + e.kind,
      V = S.votes[i],
      dog = e.kind === 'dog' ? 1 : 0;
    if (V[k]) return;
    V[k] = 1;
    if (!remote) this.g.send({ k: 'ceny:hl', i, t: e.team.id, dog });
    if (!S.on) return;
    const q = S.d.p[i].d;
    if (!q) return;
    (q.h ||= []).push([dog, Object.keys(V).length * 3 + i + (dog ? 5 : 1)]);
    S.d.kresli(i);
    zvuk('razitko', { vol: 0.35 });
  }
  now() {
    const S = this.S,
      n = S && S.list ? S.list.length : 0,
      t = S ? S.t - IN : -1;
    return t < 0 || t > n * ONE + 0.6 ? -1 : Math.min(n - 1, Math.floor(t / ONE));
  }
  // ---------- there and back ----------
  jdi() {
    const g = this.g,
      S = this.S,
      D = S.d;
    S.on = 1;
    S.back = [];
    const n = g.teams.length,
      i = [...g.teams].sort((a, b) => (a.id < b.id ? -1 : 1)).indexOf(g.team0),
      lx = (i - (n - 1) / 2) * 1.7;
    for (const e of [g.team0.owner, g.team0.dog])
      if (e.mine) {
        S.back.push([e, e.pos.x, e.pos.z, e.yaw]);
        const q = D.w(lx + (e.kind === 'dog' ? 0.55 : -0.35), e.kind === 'dog' ? 0.75 : 0.95);
        this.poloz(e, q.x, q.z, D.yaw + Math.PI);
      }
    S.cy = g.cam.yaw;
    S.tod = g.gfx.tod;
    if (g.setDay) g.setDay('noc', { hold: 1 });
    else if (S.tod !== 'noc') this.cas('noc');
    g.vecer = 1;
    document.documentElement.classList.add('ceny');
    g.fxv.fade = 0;
    g.ui.close && g.ui.pn && g.ui.close();
    g.openMode({
      id: 'vecer',
      input: 'free',
      look: 0,
      act: (_, e) => (e.kind === 'dog' ? { i: '🐾', n: 'HLAS', pri: 9, f: () => g.bark(e) } : { i: '🍺', n: 'HLAS', pri: 9, f: () => g.cink(e.team) }),
      cam: (_, dt, c) => this.kamera(dt, c),
      close: () => S.on && !S.end && this.domu(0),
    });
  }
  cas(k) {
    const g = this.g;
    g.gfx.time(k);
    g.W.shadows();
  }
  poloz(e, x, z, yaw) {
    const g = this.g;
    e.pos.set(x, g.W.height(x, z), z);
    e.yaw = yaw;
    e.v = e.vx = e.vz = e.vy = e.air = e.down = e.run = 0;
    e.a.lastYaw = yaw;
    e.a.tumble = 0;
    if (e.a.setMode) e.a.setMode('stand');
    e.team.leash.init = false;
  }
  domu(flash) {
    const g = this.g,
      S = this.S;
    if (!S || S.end) return;
    S.end = 1;
    const D = S.d,
      mine = g.me,
      away = Math.hypot(mine.pos.x - D.x, mine.pos.z - D.z) > 9;
    // walked out of the picture = stays at the pub
    if (!away) for (const [e, x, z, y] of S.back) if (e.mine) this.poloz(e, x, z, y);
    g.vecer = 0;
    if (g.mode && g.mode.id === 'vecer') g.closeMode();
    document.documentElement.classList.remove('ceny');
    if (g.setDay) {
      if (g.net ? g.net.isHost : 1) g.setDay('rano', { hold: 0 });
      else g.setDay(null, { hold: 0 });
    } else if (S.tod !== 'noc') this.cas(S.tod);
    g.cam.yaw = S.cy;
    g.snap = 1;
    if (flash) {
      const f = document.createElement('div');
      f.className = 'blesk';
      g.ui.root.append(f);
      setTimeout(() => f.remove(), 900);
      zvuk('blesk', { vol: 0.7 });
    }
    this.pohled();
  }
  // the small print that waits a moment in the corner: one tap sends it to friends
  async pohled(w = this.win) {
    const g = this.g;
    if (!w) return;
    w.img ||= await obrazek(w.u);
    if (!w.img) return;
    const f = await karta(g, w),
      b = document.createElement('button');
    b.className = 'polaroid';
    b.innerHTML = (w.v ? '<u></u>' : '') + '<i></i><b></b>';
    if (w.v) b.firstChild.textContent = `${w.a}, ${cislo('hod', w.v)}`;
    b.querySelector('i').style.backgroundImage = `url(${w.u})`;
    b.lastChild.textContent = TX.poslat;
    b.onclick = () => {
      fx('klik');
      poslat(f);
      b.remove();
    };
    g.ui.root.querySelector('.polaroid')?.remove();
    g.ui.root.append(b);
    setTimeout(() => b.classList.add('pryc'), 8000);
    setTimeout(() => b.remove(), 8600);
  }
  // ---------- camera ----------
  kamera(dt, c) {
    const S = this.S;
    if (!S || !S.on) return false;
    const D = S.d,
      asp = c.aspect,
      n = S.list ? S.list.length : 1,
      T0 = S.t,
      t2 = Math.tan((20 * Math.PI) / 180),
      fit = (w, h) => Math.max(h / 2 / t2, w / 2 / t2 / asp);
    const [E, A] = this.v,
      set = (ex, ey, ez, ax, ay, az) => {
        E.copy(D.w(ex, ez, ey));
        A.copy(D.w(ax, az, ay));
      };
    let fov = 40;
    const all = fit(5.4, 2.1),
      one = fit(PSX / 0.94, PSY / 0.8),
      R0 = IN + n * ONE;
    if (T0 < R0 + RES) {
      const pose = i => (i < 0 || i >= n ? [0, PYY - 0.05, all] : [PX[this.slot(i, n)], PYY - 0.07, one]);
      const i = T0 < IN * 0.55 ? -1 : Math.min(n, Math.floor((T0 - IN * 0.55) / ONE)),
        k = smooth((T0 - (IN * 0.55 + i * ONE)) / 0.5),
        a = pose(i - 1),
        b = pose(i),
        x = a[0] + (b[0] - a[0]) * k,
        y = a[1] + (b[1] - a[1]) * k,
        z = (a[2] + (b[2] - a[2]) * k) * (1 - 0.02 * Math.min(1, T0 / R0)) + (i < 0 ? 1.2 * (1 - T0 / IN) : 0);
      set(x, y - 0.02, z, x, y, 0);
      if (S.kick > 0) {
        S.kick -= dt;
        E.y += Math.sin(S.kick * 90) * 0.012;
      }
    } else {
      // Václav on the roof, everybody looks up, the pub behind them
      const q = asp > 1 ? 0 : 1.1;
      set(0.15, 3.5 + q, 0.35 - q * 0.3, 0, 0.75, 3.1);
      fov = 58;
    }
    c.position.copy(E);
    c.up.set(0, 1, 0);
    c.lookAt(A);
    if (Math.abs(c.fov - fov) > 0.05) {
      c.fov = fov;
      c.updateProjectionMatrix();
    }
    this.g.fov = fov;
    this.g.fxv.fade = Math.min(1, this.g.fxv.fade + dt * 2.6);
    this.g.fxv.dof = [7, 60, 1];
    this.g.fxv.shExt = 14;
    return true;
  }
  slot(i, n) {
    return n === 1 ? 1 : i;
  }
  // ---------- clock ----------
  step(dt) {
    const g = this.g,
      S = this.S;
    if (!S) return;
    const was = S.t,
      at = t => was < t && S.t >= t;
    S.t += dt;
    if (S.t < 0) {
      if (at(-LEAD + 0.5)) this.nabidni();
      if (at(-1.6) && (!g.net || g.net.isHost)) this.vyber();
      if (at(-0.9) && this.zaneprazdnen()) {
        S.busy.add(g.team0.id);
        g.send({ k: 'ceny:ne', t: g.team0.id });
      }
      return;
    }
    if (was < 0) {
      if (!S.list) this.vybrano(S.of.slice(0, 3).map((p, i) => ({ ...p, c: 215 + i })));
      if (!S.busy.has(g.team0.id) && !this.zaneprazdnen()) this.jdi();
      if (S.on) S.d.p.forEach((_, i) => S.d.dej(i, null));
    }
    const n = S.list.length,
      R0 = IN + n * ONE,
      G0 = R0 + RES;
    if (!S.on) {
      // somebody has better things to do: the board is simply full in the morning
      if (S.t > G0 + GRP) this.konec();
      return;
    }
    g.cam.yaw = S.d.yaw + Math.PI;
    g.cam.free = 1;
    for (let i = 0; i < n; i++) {
      const t = S.t - IN - i * ONE,
        w = was - IN - i * ONE;
      if (w < 0 && t >= 0) this.pripichni(i, n);
      const q = S.d.p[this.slot(i, n)].d;
      if (q && q.id === S.list[i].id && t > 0.6 && q.n < q.w) {
        const k = Math.min(q.w, Math.floor((t - 0.6) / 0.11) + 1);
        if (k !== q.n) {
          if (!q.n) say(q.t, { pitch: 1.35, rate: 1, force: 1 });
          q.n = k;
          S.d.kresli(this.slot(i, n));
          zvuk('stroj', { vol: 0.4 });
        }
      }
    }
    this.roboti(n);
    // the result
    if (at(R0 + 0.55) && (!g.net || g.net.isHost)) {
      const c = S.votes.map((v, i) => (i < n ? Object.keys(v).length * 100 + S.list[i].s : -1)),
        i = c.indexOf(Math.max(...c));
      g.send({ k: 'ceny:vit', i });
      this.vitez(i);
    }
    if (at(R0 + 1.2) && S.win < 0) this.vitez(n - 1);
    // the picture of everybody
    for (let i = 0; i < 3; i++) if (at(G0 + 0.55 + i * 0.6)) zvuk('pip', { vol: 0.5 });
    if (at(G0 + 0.05)) for (const e of [g.team0.owner, g.team0.dog]) if (e.ctl === 'bot') e.in.m = 0;
    if (at(G0 + 2.25)) this.spolecna();
    if (at(G0 + 2.4)) this.domu(1);
    if (S.t > G0 + GRP) this.konec();
  }
  pripichni(i, n) {
    const S = this.S,
      s = this.slot(i, n),
      p = S.list[i],
      q = this.pics.get(p.id) || { ...p, img: null };
    q.h = [];
    q.n = 0;
    q.w = q.t.split(' ').length;
    q.win = 0;
    if (!q.u && q.img === null && !this.pics.has(p.id)) {
      q.t = TX.chybi;
      q.w = 4;
    }
    S.d.dej(s, q);
    zvuk('razitko', { vol: 0.7 });
    S.kick = 0.18;
  }
  // robots have an opinion too, always about somebody else first
  roboti(n) {
    const S = this.S,
      g = this.g,
      i = this.now();
    if (i < 0) return;
    const t = S.t - IN - i * ONE,
      p = S.list[i];
    for (const e of [g.team0.owner, g.team0.dog])
      if (e.ctl === 'bot' && t > 1.5 && !S.votes[i][e.team.id + e.kind] && (S['r' + i + e.kind] ??= p.a !== jmeno(g, e) || i === n - 1 ? 1 : 0) === 1) {
        S['r' + i + e.kind] = 2;
        e.kind === 'dog' ? g.bark(e) : g.cink(e.team);
        this.hlas(e, i);
      }
  }
  vitez(i) {
    const S = this.S,
      g = this.g;
    if (!S || S.win >= 0 || !S.list || !S.list[i]) return;
    S.win = i;
    const p = this.pics.get(S.list[i].id);
    if (p) {
      p.win = 1;
      p.n = 99;
      this.win = p;
      this.uloz(p);
    }
    if (S.on) {
      S.d.kresli(this.slot(i, S.list.length));
      zvuk('razitko', { vol: 1 });
      S.kick = 0.3;
      setTimeout(() => fx('tlesk', { vol: 0.5 }), 250);
    }
    if (S.list[i].tid === g.team0.id) {
      g.team0.beer = 1;
      g.sendTeam(g.team0);
    }
    if (!g.net || g.net.isHost) {
      const m = (g.md('ceny').st ||= {}),
        a = S.list[i].a;
      m[a] = (m[a] || 0) + 1;
      g.record('stiznosti', m[a], a);
    }
  }
  spolecna() {
    const g = this.g,
      c = g.gfx.cam,
      f = new T.Vector3(0, 0, -1).applyQuaternion(c.quaternion);
    vyfot(g, { eye: c.position.clone(), at: c.position.clone().addScaledVector(f, 4), fov: 56, hide: [g.ceny.vaclav.m] })
      .then(u => (this.group = u))
      .catch(() => {});
  }
  konec() {
    const S = this.S,
      g = this.g;
    if (!S.on)
      S.list.forEach((p, i) => {
        const q = this.pics.get(p.id);
        if (q) {
          q.win = S.win === i ? 1 : 0;
          S.d.dej(this.slot(i, S.list.length), q);
        }
      });
    this.S = null;
    this.lastEnd = g.time;
    g.ceny.vaclav.novyDen();
    g.emit('vecer', {});
  }
  // ---------- winners stay on this phone, the board is never empty again ----------
  key() {
    return this.g.net ? this.g.net.room : 'solo';
  }
  vse() {
    try {
      return JSON.parse(localStorage.getItem(KEY) || '{}') || {};
    } catch {
      return {};
    }
  }
  uloz(p) {
    const A = this.vse(),
      l = (A[this.key()] ||= { l: [] });
    if (l.l.some(q => q.id === p.id)) return;
    l.t = Date.now();
    l.l.push({ id: p.id, u: p.u, t: p.t, a: p.a, c: p.c, v: p.v });
    if (this.g.ceny.jenHod) l.l = l.l.sort((a, b) => (a.v || 0) - (b.v || 0)).slice(-3); // the longest one is last
    l.l = l.l.slice(-6);
    for (const k of Object.keys(A)
      .sort((a, b) => A[b].t - A[a].t)
      .slice(4))
      delete A[k];
    try {
      localStorage.setItem(KEY, JSON.stringify(A));
    } catch {
      // full: the saved game matters more than pictures
      l.l = l.l.slice(-2);
      try {
        localStorage.setItem(KEY, JSON.stringify({ [this.key()]: l }));
      } catch {}
    }
  }
  drive() {
    return (this.vse()[this.key()] || { l: [] }).l;
  }
  obnov() {
    const D = this.g.ceny.deska;
    if (!D || this.S) return;
    this.klic = this.key();
    const l = this.drive().slice(-3);
    if (this.g.ceny.jenHod) {
      // the longest throw in the middle in gold, the beaten ones beside it
      l.reverse();
      [1, 0, 2].forEach((s, i) => D.dej(s, l[i] ? { ...l[i], win: i ? 0 : 1 } : null));
    } else D.p.forEach((_, i) => D.dej(i, l[i] ? { ...l[i], win: 1 } : null));
  }
}
