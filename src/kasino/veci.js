// What a pair can put on the table, what happens to it when it wins and where it goes when it loses.
// A stake is a small plain object that travels to the other phones: { t: type, d: data, c: colour, n: count or money }.
//   kc   money, n = sum                    wins money
//   vec  a find from the bag, d = entry    the same find comes back worth 2x or 10x and keeps it
//   jid  food, d = id, n = pieces          comes back as 2x or 10x pieces
//   gun  weapon in hand or on the dog      stays, its value is paid out once or nine times in cash
//   lt   a bought leash, d = id            brings another leash and the rest in cash, whoever loses it is left with the classic one
// Gear that is lost stays with the bookmaker: it can be bought back, gets cheaper every minute and after ten he returns it for nothing.
import { FINDS, FOOD } from '../data.js';
import { LEASHES } from '../leash.js';
import { WEAPONS } from '../zbrane/jadro.js';
import { KASTXT } from './texty.js';
import { PAY } from './kolo.js';

export const PAWN = 10 * 60e3;
// weapons are found, never sold, so only the bookmaker has a price for them
const GUNKC = { kapr: 400, hak: 800 },
  slotOf = (t, id) => ['$a', '$b'].find(k => t.guns[k] === id),
  foodOf = id => FOOD.find(q => q.id === id);

export const nameOf = s =>
  s.t === 'vec' ? (FINDS.find(f => f[0] === s.d[0]) || [0, 'Věc'])[1] : s.t === 'gun' ? KASTXT.zbran[s.d] || KASTXT.zbran._ : s.t === 'lt' ? LEASHES[s.d].name : s.t === 'jid' ? foodOf(s.d).n : 'Peníze';

// how much is it worth right now, in crowns
export function worth(g, s) {
  if (s.t === 'kc') return s.n;
  if (s.t === 'vec') return Math.round(g.defThing ? g.val(s.d) : s.d[1]);
  if (s.t === 'gun') return GUNKC[s.d] || 600;
  if (s.t === 'lt') return LEASHES[s.d].price;
  if (s.t === 'jid') return foodOf(s.d).p * s.n;
  return 0;
}
// the number on the paper tag of a find
export const mulOf = d => (d[3] > 1 ? d[3] : d[5] || 1);

const same = (a, b) => a[0] === b[0] && a[1] === b[1] && (a[2] || 0) === (b[2] || 0) && mulOf(a) === mulOf(b);
export const sameStake = (a, b) => a.t === b.t && (a.t === 'kc' || (a.t === 'vec' ? same(a.d, b.d) : a.d === b.d));

// everything of the pair that is not on the table yet, the most valuable finds first
export function pocket(g, t, bets, max = 8) {
  const out = [],
    left = bets.filter(b => b.t === 'vec').map(b => b.d);
  const finds = t.bag
    .filter(d => {
      const i = left.findIndex(q => same(q, d));
      if (i >= 0) left.splice(i, 1);
      return i < 0;
    })
    .map(d => ({ t: 'vec', d }))
    .sort((a, b) => worth(g, b) - worth(g, a));
  const gear = [];
  const on = (ty, d) => bets.some(b => b.t === ty && b.d === d);
  if (0) gear.push({ t: 'lt', d: t.lt });
  // a carp that is just running home cannot be put on the table
  // guns are not staked: a lost one stayed his anyway, so the bet was free
  for (const id of []) {
    const w = WEAPONS[id];
    if (w && !on('gun', id) && !(w.gone && w.gone(g, t))) gear.push({ t: 'gun', d: id });
  }
  const food = Object.keys(t.inv || {}).filter(k => t.inv[k] > 0 && foodOf(k) && !on('jid', k));
  food.sort((a, b) => t.inv[b] - t.inv[a]);
  if (food[0]) gear.push({ t: 'jid', d: food[0], n: t.inv[food[0]] });
  out.push(...finds.slice(0, max - gear.length), ...gear);
  return out;
}

// one banknote: about a fifth of what may be bet, a round number
const NOTES = [10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 10000, 20000, 50000];
export const noteOf = sum => NOTES.filter(n => n <= Math.max(10, sum / 4)).pop();
export const cashIn = bets => bets.reduce((a, b) => a + (b.t === 'kc' ? b.n : 0), 0);
// the wallet belongs to the whole party, so every pair may bet only its share
export const cashFor = (g, t) => Math.floor(t.money / (g.net ? Math.max(1, g.teams.length) : 1));

const inBag = (t, d) => t.bag.findIndex(q => same(q, d));

// The wheel has spoken. Runs only on one phone of the pair, on real possessions; a stake that is gone meanwhile does not count.
// Returns { won, lost, up: [[old, new]] } in crowns.
export function settle(g, t, bets, c) {
  let cash = 0,
    won = 0,
    lost = 0;
  const up = [],
    limit = cashFor(g, t);
  let staked = 0;
  for (const s of bets) {
    const ok = s.c === c,
      k = PAY[s.c];
    if (s.t === 'kc') {
      const n = Math.max(0, Math.min(s.n, limit - staked));
      staked += n;
      cash += ok ? n * (k - 1) : -n;
      ok ? (won += n * k) : (lost += n);
      continue;
    }
    const v = worth(g, s);
    if (s.t === 'vec') {
      const i = inBag(t, s.d);
      if (i < 0) continue;
      if (ok) {
        const old = t.bag[i],
          b = old.slice();
        // the multiplier belongs to the thing. Without `naklad` the shops still read only the plain value.
        if (g.defThing) {
          b[3] = Math.round((b[3] || 1) * k * 100) / 100;
          b[4] = b[4] || 'ruleta';
        } else {
          b[1] = Math.round(b[1] * k);
          b[5] = mulOf(old) * k;
        }
        t.bag[i] = b;
        up.push([old, b]);
      } else t.bag.splice(i, 1);
    } else if (s.t === 'jid') {
      const n = Math.min(s.n, t.inv[s.d] || 0);
      if (!n) continue;
      t.inv[s.d] += ok ? n * (k - 1) : -n;
    } else if (s.t === 'gun') {
      const slot = slotOf(t, s.d);
      if (!slot) continue;
      if (ok) cash += v * (k - 1);
      else {
        if (t.gun === s.d) g.setGun(null);
        // the spare one from the dog comes into the hands
        if (slot === '$a' && t.guns.$b) t.guns.$a = t.guns.$b;
        else delete t.guns[slot];
        if (slot === '$a') delete t.guns.$b;
        pawn(t, 'gun', s.d);
      }
    } else if (s.t === 'lt') {
      if (t.lt !== s.d) continue;
      t.own ||= { klasika: 1 };
      if (ok) {
        const best = Object.keys(LEASHES)
          .filter(id => !t.own[id] && !t.own['@lt:' + id] && LEASHES[id].price <= v * (k - 1))
          .sort((a, b) => LEASHES[b].price - LEASHES[a].price)[0];
        if (best) {
          t.own[best] = 1;
          wear(t, best);
        }
        cash += v * (k - 1) - (best ? LEASHES[best].price : 0);
      } else {
        delete t.own[s.d];
        pawn(t, 'lt', s.d);
        t.own.klasika = 1;
        wear(t, 'klasika');
      }
    }
    ok ? (won += v * k) : (lost += v);
  }
  if (cash) g.earn(t, cash, 'Ruleta');
  g.save();
  g.sendTeam(t);
  return { won, lost, up };
}
function wear(t, id) {
  t.lt = id;
  t.leash.set(id);
  t.leash.init = false;
}

// ---------- the bookmaker's shelf ----------
// kept among the owned leashes under a key with @, that object is already saved and shared inside the pair
const pawn = (t, ty, id) => ((t.own ||= { klasika: 1 })['@' + ty + ':' + id] = Date.now() + PAWN);
export const pawned = t =>
  Object.keys(t.own || {})
    .filter(k => k[0] === '@' && t.own[k])
    .map(k => {
      const [ty, id] = k.slice(1).split(':');
      return { t: ty, d: id, key: k, due: t.own[k] };
    });
export const backPrice = (g, p) => Math.ceil((worth(g, p) * Math.max(0, Math.min(1, (p.due - Date.now()) / PAWN))) / 5) * 5;
export function giveBack(g, t, p) {
  delete t.own[p.key];
  if (p.t === 'gun') {
    const free = ['$a', '$b'].find(k => !t.guns[k]);
    if (free && !slotOf(t, p.d)) t.guns[free] = p.d; // both hands full: it waits with the others the crew owns
  } else {
    t.own[p.d] = 1;
    if (t.lt === 'klasika') wear(t, p.d);
  }
  g.save();
  g.sendTeam(t);
}
