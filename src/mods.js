// Feature modules. Every feature lives in its own file src/mod/<name>.js and plugs into the game through these hooks.
// A module: export default { id, order, init(g), step(g, dt), host(g, dt), act(g, e), bot(g, e, dt), msg: { name(g, o, who, peer) }, on: { event(o, g) }, sync(g, send), merge(mine, theirs), islands: ['park'] }
import { every } from './audio.js';
import { Npc } from './npc.js';
// switched off after the creator played it (26 Dec): cleaners and cops were not fun
// the cargo with its debt board and the evening of prizes led nowhere: the game is about the stolen party, nothing else
const OFF = ['uklid', 'policajti', 'naklad', 'ceny'];
const found = import.meta.glob('./mod/*.js', { eager: true });
export const MODS = Object.values(found)
  .map(m => m.default)
  .filter(Boolean)
  .filter(m => !OFF.includes(m.id))
  .sort((a, b) => (a.order ?? 50) - (b.order ?? 50));
const byId = Object.fromEntries(MODS.map(m => [m.id, m]));
// shared progress of a party: numbers keep the higher value, flags stay on, lists join
export const mergeDeep = (a, b) => {
  for (const k in b || {}) {
    const x = a[k],
      y = b[k];
    if (y && typeof y === 'object' && !Array.isArray(y)) a[k] = mergeDeep(x && typeof x === 'object' ? x : {}, y);
    else if (Array.isArray(y)) a[k] = [...new Set([...(Array.isArray(x) ? x : []), ...y])];
    else if (typeof y === 'number') a[k] = Math.max(typeof x === 'number' ? x : -Infinity, y);
    else a[k] = x || y;
  }
  return a;
};
export const mergeMd = (a, b) => {
  for (const id in b || {}) {
    const m = byId[id];
    a[id] = m && m.merge ? m.merge(a[id] || {}, b[id]) : mergeDeep(a[id] || {}, b[id]);
  }
  return a;
};
let spN = 0;
export const mods = {
  // ---------- who computes what ----------
  // sim: this phone moves the people of the park (solo or the host of a party)
  simHost() {
    return !this.net || this.net.isHost;
  },
  // ---------- events: g.on('eat', o => ...), g.emit('eat', { e, k }) ----------
  on(ev, fn) {
    ((this.evs ||= {})[ev] ||= []).push(fn);
  },
  emit(ev, o = {}) {
    const l = this.evs && this.evs[ev];
    if (l)
      for (const f of l)
        try {
          f(o, this);
        } catch (e) {
          console.error('event ' + ev, e);
        }
  },
  // ---------- life cycle ----------
  modOn(m) {
    return !m.islands || m.islands.includes(this.isl || 'park');
  },
  modInit() {
    this.defs ||= {};
    for (const m of MODS) {
      if (m.on) for (const k in m.on) this.on(k, (o, g) => this.modOn(m) && m.on[k](o, g));
      this.modRun = m; // whose meshes are these, see svet: isleShow
      m.init && m.init(this);
    }
    this.modRun = null;
    this.isleStart && this.isleStart();
  },
  modStep(dt) {
    const h = this.simHost();
    for (const m of MODS)
      if (this.modOn(m))
        try {
          this.modRun = m;
          h && m.host && m.host(this, dt);
          m.step && m.step(this, dt);
        } catch (e) {
          if (every('moderr' + m.id, 5)) console.error('module ' + m.id, e);
        }
    this.modRun = null;
    const M = this.mode;
    if (M && M.step) M.step(this, dt);
  },
  // the big context button: highest pri wins. 5 = normal, 7 = urgent, 3 = only when nothing else is there
  modAct(e) {
    if (this.mode) return this.mode.act ? this.mode.act(this, e) : { i: '', n: '', idle: 1, pri: 99, f() {} };
    let b = null;
    for (const m of MODS) {
      const a = m.act && this.modOn(m) && m.act(this, e);
      if (a && (!b || (a.pri ?? 5) > (b.pri ?? 5))) b = a;
    }
    return b;
  },
  modBot(e, dt) {
    for (const m of MODS) if (m.bot && this.modOn(m) && m.bot(this, e, dt)) return true;
    return false;
  },
  // ---------- network: g.send({ k: 'id:name', ... }) lands in module.msg.name on every other phone ----------
  modMsg(id, o, p) {
    const i = typeof o.k === 'string' ? o.k.indexOf(':') : -1;
    if (i < 0) return false;
    const m = byId[o.k.slice(0, i)],
      f = m && m.msg && m.msg[o.k.slice(i + 1)];
    if (f) f.call(m, this, o, this.teamOf(id), p);
    return true;
  },
  teamOf(id) {
    const t0 = this.team0,
      I = this.info || {};
    return this.teams.find(t => t.id === id || t.mate === id) || ((I.mate || I.mt) === id ? t0 : null);
  },
  modSync() {
    this.send({ k: 'spa', l: this.npcs.filter(n => n.dk).map(n => n.i) }); // who came back may still see creatures that are long gone
    for (const n of this.npcs) if (n.dk) this.send({ k: 'sp', i: n.i, t: n.type, d: n.dk, x: n.pos.x, z: n.pos.z, o: n.so });
    for (const m of MODS) m.sync && this.modOn(m) && m.sync(this, o => this.send(o));
  },
  // ---------- progress of the crew, saved and merged by itself: g.md('id').anything = value ----------
  md(id) {
    const t = this.team0;
    return ((t.md ||= {})[id] ||= {});
  },
  // ---------- people and creatures that come and go; def is a key registered in g.defs ----------
  npcBy(i) {
    const n = this.npcs[i];
    return n && n.i === i ? n : this.npcs.find(q => q.i === i);
  },
  spawn(type, dk, x, z, o = {}, i, quiet) {
    const n = new Npc(this, type, this.defs[dk], x, z, { ...o });
    n.i = i ?? 2000 + (Date.now() % 1e6) * 10 + (spN++ % 10);
    n.dk = dk;
    n.so = o;
    n.loc = !quiet; // born on this phone, see isleStart
    this.npcs.push(n);
    if (!quiet) this.send({ k: 'sp', i: n.i, t: type, d: dk, x, z, o });
    return n;
  },
  despawn(n, quiet) {
    const i = this.npcs.indexOf(n);
    if (i < 0) return;
    n.kill();
    this.npcs.splice(i, 1);
    if (!quiet) this.send({ k: 'sp0', i: n.i });
  },
  // ---------- everything that hits something goes through here ----------
  hurt(n, o) {
    if (!n) return;
    o.n = n;
    this.emit('hurt', o);
    if (!o.done && n.a) {
      // hit again in the air he flies on
      if (n.rag) this.launch(n, o.vx || 0, o.vy || 2, o.vz || 0, { by: o.by });
      else if (!(n.down > 0)) this.knock(n, o.vx || 0, o.vz || 0, o.by || null, o.vy);
    }
    return o;
  },
  // ---------- one thing at a time: boss shows, casino tables, interiors ----------
  // m: { id, input: 'none' | 'free', cam(g, dt, camera) -> true when it moved the camera, step, act(g, e), close(g) }
  openMode(m) {
    if (this.mode) this.closeMode();
    this.mode = m;
    document.documentElement.classList.toggle('mode', true);
    m.open && m.open(this);
    return m;
  },
  closeMode() {
    const m = this.mode;
    if (!m) return;
    this.mode = null;
    document.documentElement.classList.toggle('mode', false);
    m.close && m.close(this);
    this.snap = 1;
  },
  busy() {
    return !!(this.paused || this.mode || this.duel || this.tug || this.dlg);
  },
  // the park must not nag: ask before anything walks up to the player on its own
  bother(kind, gap = 75) {
    if (this.busy() || this.time < 120 || this.time - (this.lastBo || -999) < gap || !every('bo_' + kind, gap * 2)) return false;
    this.lastBo = this.time;
    return true;
  },
};
