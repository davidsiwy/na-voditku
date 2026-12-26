// Cards and the value of a hand. A card is a number 0..51: rank = c % 13 (0 = two ... 12 = ace), suit = c / 13.
export const RANK = c => c % 13;
export const SUIT = c => Math.floor(c / 13);
export const RN = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];
export const SN = ['♠', '♥', '♦', '♣'];

const cnt = new Uint8Array(13),
  suitBits = new Uint16Array(4),
  suitCnt = new Uint8Array(4);

// five in a row in a set of ranks, returns the highest one or -1. The ace also counts as one (A 2 3 4 5).
function straight(bits) {
  const b = (bits << 1) | ((bits >> 12) & 1);
  for (let h = 12; h >= 3; h--) {
    const m = 0b11111 << (h - 3);
    if ((b & m) === m) return h;
  }
  return -1;
}

// the n highest ranks of a set packed one after another, 4 bits each
function top(bits, n) {
  let v = 0;
  for (let r = 12; r >= 0 && n > 0; r--)
    if (bits & (1 << r)) {
      v = v * 16 + r;
      n--;
    }
  while (n-- > 0) v *= 16;
  return v;
}

// category in the highest place, then five places for the ranks that decide a tie
const pack = (cat, five) => cat * 0x100000 + five;

// Value of the best five cards out of 5 to 7. A higher number wins, the same number is a split.
export function value(cards) {
  cnt.fill(0);
  suitBits.fill(0);
  suitCnt.fill(0);
  let all = 0;
  for (const c of cards) {
    const r = c % 13,
      s = (c / 13) | 0;
    cnt[r]++;
    suitBits[s] |= 1 << r;
    suitCnt[s]++;
    all |= 1 << r;
  }
  let flush = -1;
  for (let s = 0; s < 4; s++) if (suitCnt[s] >= 5) flush = s;
  if (flush >= 0) {
    const h = straight(suitBits[flush]);
    if (h >= 0) return pack(8, h * 0x10000);
  }
  let four = -1,
    three = -1,
    pair = -1,
    pair2 = -1;
  for (let r = 12; r >= 0; r--) {
    if (cnt[r] === 4) four = Math.max(four, r);
    else if (cnt[r] === 3) {
      if (three < 0) three = r;
      else if (pair < 0) pair = r; // the lower of two threes plays as the pair of a full house
    } else if (cnt[r] === 2) {
      if (pair < 0) pair = r;
      else if (pair2 < 0) pair2 = r;
    }
  }
  // two threes: the second one may be higher than a pair found before it
  if (three >= 0)
    for (let r = 12; r >= 0; r--)
      if (r !== three && cnt[r] >= 2) {
        pair = r;
        break;
      }
  if (four >= 0) return pack(7, four * 0x10000 + top(all & ~(1 << four), 1) * 0x1000);
  if (three >= 0 && pair >= 0) return pack(6, three * 0x10000 + pair * 0x1000);
  if (flush >= 0) return pack(5, top(suitBits[flush], 5));
  const h = straight(all);
  if (h >= 0) return pack(4, h * 0x10000);
  if (three >= 0) return pack(3, three * 0x10000 + top(all & ~(1 << three), 2) * 0x100);
  if (pair >= 0 && pair2 >= 0) return pack(2, pair * 0x10000 + pair2 * 0x1000 + top(all & ~(1 << pair) & ~(1 << pair2), 1) * 0x100);
  if (pair >= 0) return pack(1, pair * 0x10000 + top(all & ~(1 << pair), 3) * 0x10);
  return pack(0, top(all, 5));
}
export const category = v => Math.floor(v / 0x100000);

const NAMES = ['vysoká karta', 'dvojice', 'dvě dvojice', 'trojice', 'postupka', 'barva', 'full house', 'čtveřice', 'čistá postupka'];
export const handName = v => (category(v) === 8 && Math.floor((v % 0x100000) / 0x10000) === 12 ? 'královská postupka' : NAMES[category(v)]);

// ---------- who gets what ----------
// players: [{ id, put, out }], put = everything put into this hand, out = folded
// Every level of money put in makes one pot; only those who paid that level and did not fold can win it.
export function pots(players) {
  const levels = [...new Set(players.filter(p => !p.out && p.put > 0).map(p => p.put))].sort((a, b) => a - b),
    list = [];
  let from = 0;
  for (const to of levels) {
    const sum = players.reduce((a, p) => a + Math.max(0, Math.min(p.put, to) - from), 0),
      who = players.filter(p => !p.out && p.put >= to).map(p => p.id);
    const last = list[list.length - 1];
    if (last && last.who.length === who.length) last.sum += sum;
    else if (sum > 0) list.push({ sum, who });
    from = to;
  }
  // money of people who left the table above everybody who stayed: belongs to the last pot
  const over = players.reduce((a, p) => a + Math.max(0, p.put - from), 0);
  if (over > 0 && list.length) list[list.length - 1].sum += over;
  return list;
}

// score: id -> value of the hand. order: ids from the seat after the dealer, odd coins go to the first of them.
export function share(players, score, order) {
  const win = new Map(players.map(p => [p.id, 0]));
  for (const pot of pots(players)) {
    const best = Math.max(...pot.who.map(id => score.get(id) ?? -1)),
      lucky = order.filter(id => pot.who.includes(id) && (score.get(id) ?? -1) === best),
      part = Math.floor(pot.sum / lucky.length);
    let odd = pot.sum - part * lucky.length;
    for (const id of lucky) win.set(id, win.get(id) + part + (odd-- > 0 ? 1 : 0));
  }
  return win;
}

// ---------- how good is my hand: robots and the faces of the players use this ----------
// share of the pot won against n unknown hands, estimated by playing the rest of the hand many times
export function equity(hole, board, n, tries = 120) {
  const used = new Set([...hole, ...board]),
    deck = [];
  for (let c = 0; c < 52; c++) if (!used.has(c)) deck.push(c);
  const need = 5 - board.length + n * 2;
  let sum = 0;
  for (let t = 0; t < tries; t++) {
    for (let i = 0; i < need; i++) {
      const j = i + Math.floor(Math.random() * (deck.length - i));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    const full = board.concat(deck.slice(0, 5 - board.length)),
      mine = value(hole.concat(full));
    let same = 1,
      lost = false;
    for (let k = 0; k < n && !lost; k++) {
      const o = 5 - board.length + k * 2,
        v = value([deck[o], deck[o + 1], ...full]);
      if (v > mine) lost = true;
      else if (v === mine) same++;
    }
    if (!lost) sum += 1 / same;
  }
  return sum / tries;
}
