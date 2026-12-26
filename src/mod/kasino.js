// Gambling: the roulette on the merry-go-round. Poker and the duel for a shot follow in their own files.
import { Ruleta } from '../kasino/ruleta.js';
import { pawned, giveBack, nameOf } from '../kasino/veci.js';
import { KASTXT } from '../kasino/texty.js';
import { every } from '../audio.js';
import '../kasino/kasino.css';

const tables = [];
const table = id => tables.find(q => q.id === id);

export default {
  id: 'kasino',
  order: 40,
  init(g) {
    // for other modules: put a table anywhere, call it on all phones (in init or when a room is built)
    g.kasinoAdd = (kind, theme, x, z, yaw = 0) => {
      const o = { id: kind + '_' + theme, theme, x, z, yaw };
      const old = table(o.id);
      if (old) return old;
      const t = new Ruleta(g, o);
      tables.push(t);
      return t;
    };
    g.openRoulette = theme => {
      const t = tables.find(q => q instanceof Ruleta && q.theme === theme) || tables.find(q => q instanceof Ruleta);
      if (t) t.sit();
      return !!t;
    };
    // Fanda's corner on the meadow: his dog league and the merry-go-round he found somewhere
    const r = g.kasinoAdd('ruleta', 'park', 413, 62.5, FACE),
      f = r.fanda();
    if (f) {
      const p = r.at(-4.6, 2.9);
      f.pos.set(p.x, g.W.height(p.x, p.z), p.z);
      f.home.copy(f.pos);
      f.yaw = f.o.yaw = r.yaw + 0.5;
    }
  },
  step(g, dt) {
    for (const t of tables) t.step(dt);
    // Fanda brings lost gear back after ten minutes, wherever you are
    const t0 = g.team0;
    if (t0.owner.ctl !== 'net' && !g.paused && every('kaszp', 2))
      for (const p of pawned(t0))
        if (p.due < Date.now()) {
          giveBack(g, t0, p);
          g.ui.toast(KASTXT.zpatky[0] + nameOf(p));
          break;
        }
  },
  act(g, e) {
    for (const t of tables) {
      const d = t.dist(e);
      if (d < 3.4) return { i: '🎡', n: 'RULETA', pri: d < 2.6 ? 6 : 5, f: () => t.sit() };
    }
    return null;
  },
  // robots stay at the table while their partner plays
  bot(g, e) {
    const t = tables.find(q => q.open || (q.spin && q.spin.dog === e));
    if (!t || e.team !== g.team0) return false;
    e.in.m = 0;
    e.in.run = false;
    return true;
  },
  msg: {
    saz(g, o, who, peer) {
      const t = table(o.b);
      if (!t) return;
      t.heard(who, o.l);
      if (o.o) (t.seen ||= new Map()).set(peer ? peer.id : 'x', g.time);
    },
    toc(g, o) {
      const t = table(o.b);
      t && t.start(o);
    },
    cin(g, o) {
      const t = table(o.b);
      t && t.clink(1);
    },
    kop(g, o) {
      const t = table(o.b);
      t && t.kicked(o);
    },
  },
};
const FACE = 0;
