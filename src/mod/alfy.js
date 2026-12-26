// The three alphas as shows. This file is the stage manager: who computes what, messages, camera mode.
// Every show lives in src/alfy/<id>.js. The host runs show.host(), every phone runs show.step().
import gril from '../alfy/gril.js';

const SHOWS = [gril];
const byId = Object.fromEntries(SHOWS.map(s => [s.id, s]));
const REACH = 32; // metres from the stage where a player still takes part
let z = null, // public state of the running show, sent by the host
  gone = 0,
  sendT = 0;

export const key = e => e.team.id + (e.kind === 'dog' ? '|d' : '|o');
export const api = {
  get z() {
    return z;
  },
  // something everybody should see once
  ev(g, n, o = {}) {
    g.send({ k: 'alfy:e', id: z ? z.id : o.id, n, o });
    run(g, n, o);
  },
  // a player did something: the host decides what it means
  cmd(g, n, o = {}) {
    if (g.simHost()) z && byId[z.id].cmd[n]?.(g, z, o);
    else g.send({ k: 'alfy:c', n, o });
  },
  body(g, k) {
    return g.ents.find(e => key(e) === k);
  },
  key,
  start(g, id) {
    if (!g.simHost()) return g.send({ k: 'alfy:go', id });
    if (z || byId[id].done(g)) return;
    z = byId[id].start(g);
    z.id = id;
    gone = 0;
    push(g);
  },
  stop(g) {
    z = null;
    g.send({ k: 'alfy:s', d: null });
  },
  push: g => push(g),
  // bodies that take part, and those this phone computes
  bodies: (g, kind) => g.ents.filter(e => (!kind || e.kind === kind) && near(g, e)),
  mine: g => (g.team0 ? [g.team0.owner, g.team0.dog].filter(e => e.mine && near(g, e)) : []),
  // a flag that lives as long as somebody keeps holding the button
  hold(g, e, k, v = 1) {
    ((e.hf ||= {})[k] ||= {}).t = g.time;
    e.hf[k].v = v;
    e.x[k] = v;
  },
  // paid once, on the phone that did the last act
  reward(g, id) {
    const t = g.team0;
    g.emit('alfa', { id });
    t.tags = [...new Set([...(t.tags || []), id])];
    if (!g.debt) g.earn(t, 500, 'Vyrovnáno'); // with the story: one part of the debt less
    g.save();
    g.sendTeam(t);
  },
};
const run = (g, n, o) => {
  const s = byId[(z && z.id) || o.id];
  s && s.ev[n]?.(g, z, o);
};
const near = (g, e) => {
  const c = z && byId[z.id].centre(z);
  return !!c && Math.hypot(e.pos.x - c.x, e.pos.z - c.z) < REACH;
};
const push = g => g.send({ k: 'alfy:s', d: z });

const mode = {
  id: 'alfy',
  input: 'free',
  look: 1,
  cam: (g, dt, cam) => !!z && !!byId[z.id].cam && byId[z.id].cam(g, z, dt, cam),
  act: (g, e) => (z && byId[z.id].act(g, z, e)) || { i: '', n: '', idle: 1, pri: 99, f() {} },
};

export default {
  id: 'alfy',
  order: 20,
  islands: ['park'],
  init(g) {
    for (const s of SHOWS) s.init(g, api);
    // during a show only the money and the buttons stay
    const c = document.createElement('style');
    c.textContent = 'html.mode #map,html.mode #mis,html.mode #why,html.mode #wp,html.mode #mon small{display:none!important}';
    document.head.append(c);
    if (location.search.includes('manual')) window.__alfy = () => z; // tests
  },
  host(g, dt) {
    if (!z) return;
    const s = byId[z.id];
    // nobody left who plays: put everything back
    const live = g.ents.some(e => e.ctl !== 'bot' && near(g, e));
    gone = live ? 0 : gone + dt;
    if (gone > 9) {
      s.reset?.(g);
      return api.stop(g);
    }
    const ph = z.ph;
    s.host(g, z, dt);
    if (!z) return;
    sendT -= dt;
    if (z.ph !== ph || sendT < 0) {
      sendT = 0.17;
      push(g);
    }
  },
  step(g, dt) {
    const on = z && near(g, g.me) && !g.paused;
    if (on && !g.mode && !g.dlg) g.openMode(mode);
    if (!on && g.mode === mode) g.closeMode();
    if (on) mode.input = byId[z.id].still?.(z) ? 'none' : 'free';
    for (const e of [g.team0.owner, g.team0.dog])
      if (e.mine && e.hf)
        for (const k in e.hf)
          if (g.time - e.hf[k].t > 0.24) {
            delete e.hf[k];
            delete e.x[k];
          }
    for (const s of SHOWS) s.step(g, z && z.id === s.id ? z : null, dt);
  },
  act(g, e) {
    if (z || g.busy()) return null;
    for (const s of SHOWS) {
      const a = !s.done(g) ? s.invite(g, e) : s.after?.(g, e);
      if (a) return a;
    }
    return null;
  },
  bot(g, e, dt) {
    return !!z && near(g, e) && byId[z.id].bot(g, z, e, dt);
  },
  msg: {
    s(g, o) {
      if (g.simHost()) return;
      if (!o.d) z = null;
      else if (z && z.id === o.d.id) Object.assign(z, o.d);
      else z = o.d;
    },
    e(g, o) {
      run(g, o.n, { ...o.o, id: o.id });
    },
    c(g, o) {
      if (g.simHost() && z) byId[z.id].cmd[o.n]?.(g, z, o.o);
    },
    go(g, o) {
      if (g.simHost()) api.start(g, o.id);
    },
  },
  on: {
    pee: ({ e }, g) => e.mine && SHOWS.forEach(s => s.lying?.(g, 'pee', e)),
    strom: ({ id, n }) => SHOWS.forEach(s => s.trees?.(id, n)),
    bark: ({ e }, g) => z && e.mine && near(g, e) && byId[z.id].bark?.(g, z, e),
    cink: ({ t }, g) => {
      if (!z) return t.owner.mine && SHOWS.forEach(s => s.lying?.(g, 'cink', t.owner));
      t.owner.mine && near(g, t.owner) && byId[z.id].cink?.(g, z, t.owner);
    },
  },
  sync(g, send) {
    if (z) send({ k: 'alfy:s', d: z });
  },
};
