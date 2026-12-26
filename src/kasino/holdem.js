// Rules of Texas hold'em without limit, one hand. No pictures, no network: the phone of whoever deals runs it, everybody else only hears what happened.
import { value, share } from './karty.js';
import { shuffle } from './nahoda.js';

export const STREETS = ['preflop', 'flop', 'turn', 'river'];

export class Holdem {
  // seats: [{ id, stack }] in the order around the table, button = index of the dealer
  constructor({ seats, sb, bb, button = 0, deck }) {
    this.p = seats.map(s => ({ id: s.id, stack: s.stack, bet: 0, put: 0, out: false, hole: [], need: true, acted: false }));
    this.sb = sb;
    this.bb = bb;
    this.button = button;
    this.deck = deck ? deck.slice() : shuffle([...Array(52).keys()]);
    this.board = [];
    this.street = 0;
    this.high = 0; // the bet everybody has to match on this street
    this.step = bb; // the smallest allowed raise
    this.turn = -1;
    this.done = null; // result of the hand
    this.log = [];
  }
  get n() {
    return this.p.length;
  }
  next(i, ok) {
    for (let k = 1; k <= this.n; k++) {
      const j = (i + k) % this.n;
      if (ok(this.p[j])) return j;
    }
    return -1;
  }
  canAct = p => !p.out && p.stack > 0;
  get pot() {
    return this.p.reduce((a, p) => a + p.put, 0);
  }
  pay(p, sum) {
    const s = Math.min(sum, p.stack);
    p.stack -= s;
    p.bet += s;
    p.put += s;
    return s;
  }
  start() {
    const two = this.n === 2,
      s = two ? this.button : (this.button + 1) % this.n,
      b = (s + 1) % this.n;
    this.pay(this.p[s], this.sb);
    this.pay(this.p[b], this.bb);
    this.blinds = [s, b];
    this.high = this.bb;
    for (let r = 0; r < 2; r++) for (let k = 1; k <= this.n; k++) this.p[(this.button + k) % this.n].hole.push(this.deck.pop());
    this.log.push({ t: 'deal', s, b });
    this.turn = b;
    this.advance();
    return this;
  }
  // what the player on turn may do
  legal(i = this.turn) {
    const p = this.p[i],
      call = Math.min(this.high - p.bet, p.stack),
      max = p.bet + p.stack,
      others = this.p.some((q, j) => j !== i && this.canAct(q));
    // whoever has already acted may raise again only after a full raise, not after somebody's short all in
    const raise = max > this.high && !p.acted && others;
    return { check: this.high === p.bet, call, raise, min: Math.min(max, this.high + this.step), max };
  }
  // kind: 'fold' | 'check' | 'call' | 'raise', to = the whole bet on this street
  act(kind, to = 0) {
    const i = this.turn,
      p = this.p[i],
      L = this.legal(i);
    if (this.done || i < 0) return null;
    if (kind === 'raise' && !L.raise) kind = L.check ? 'check' : 'call';
    if (kind === 'check' && !L.check) kind = 'fold';
    if (kind === 'call' && L.check) kind = 'check';
    const e = { t: kind, i };
    if (kind === 'fold') p.out = true;
    if (kind === 'call') e.sum = this.pay(p, L.call);
    if (kind === 'raise') {
      to = Math.max(L.min, Math.min(L.max, Math.round(to)));
      const by = to - this.high;
      e.sum = this.pay(p, to - p.bet);
      e.to = to;
      const full = by >= this.step;
      if (full) this.step = by;
      this.high = to;
      for (const q of this.p)
        if (q !== p) {
          q.need = true;
          if (full) q.acted = false;
        }
    }
    e.all = p.stack === 0 && kind !== 'fold' && kind !== 'check' ? 1 : 0;
    p.need = false;
    p.acted = true;
    this.log.push(e);
    this.advance();
    return e;
  }
  // somebody got up from the table in the middle of a hand
  leave(id) {
    const i = this.p.findIndex(q => q.id === id),
      p = this.p[i];
    if (!p || p.out || this.done) return;
    if (this.turn === i) {
      p.out = true;
      p.need = false;
      this.log.push({ t: 'fold', i });
      this.advance();
      return;
    }
    p.out = true;
    p.need = false;
    this.log.push({ t: 'fold', i });
    if (this.p.filter(q => !q.out).length === 1) this.finish();
  }
  advance() {
    const live = this.p.filter(q => !q.out);
    if (live.length === 1) return this.finish();
    const j = this.next(this.turn, q => this.canAct(q) && (q.need || q.bet < this.high));
    // one player with chips against people who are all in has nobody to bet against
    const able = live.filter(this.canAct),
      nobody = able.length === 0 || (able.length === 1 && able[0].bet >= this.high);
    if (j >= 0 && !nobody) {
      this.turn = j;
      return;
    }
    this.nextStreet(nobody);
  }
  nextStreet(run) {
    for (const q of this.p) {
      q.bet = 0;
      q.need = true;
      q.acted = false;
    }
    this.high = 0;
    this.step = this.bb;
    if (this.street === 3) return this.finish();
    this.street++;
    this.deck.pop(); // one card is burnt
    const c = [];
    for (let k = 0; k < (this.street === 1 ? 3 : 1); k++) c.push(this.deck.pop());
    this.board.push(...c);
    this.log.push({ t: 'board', c, run: run ? 1 : 0 });
    this.turn = this.button;
    this.advance();
  }
  finish() {
    const live = this.p.filter(q => !q.out),
      order = [];
    for (let k = 1; k <= this.n; k++) order.push(this.p[(this.button + k) % this.n].id);
    const score = new Map();
    const show = live.length > 1;
    if (show) for (const q of live) score.set(q.id, value(q.hole.concat(this.board)));
    else score.set(live[0].id, 1);
    const win = share(this.p, score, order);
    for (const q of this.p) q.stack += win.get(q.id);
    this.turn = -1;
    this.done = { win, score, show: show ? live.map(q => q.id) : [] };
    this.log.push({ t: 'end' });
  }
}
