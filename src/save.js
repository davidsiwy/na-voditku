// Saved games. Storage of a browser can be full, forbidden or half written, and the game must not notice.
const mem = {};
const ROOMS = 'navoditkuR',
  SOLO = 'navoditku1';
const parse = s => {
  try {
    const o = JSON.parse(s);
    return o && typeof o === 'object' ? o : null;
  } catch {
    return null;
  }
};
export const get = k => {
  if (k in mem) return mem[k];
  try {
    return localStorage.getItem(k);
  } catch {
    return null;
  }
};
// when the storage is full, the oldest parties and the safety copies have to go first
const room = () => {
  for (const k of [ROOMS + 'b', SOLO + 'b']) localStorage.removeItem(k);
  const R = parse(localStorage.getItem(ROOMS)) || {},
    l = Object.keys(R).sort((a, b) => R[b].t - R[a].t);
  if (l.length > 2) {
    for (const k of l.slice(2)) delete R[k];
    localStorage.setItem(ROOMS, JSON.stringify(R));
  }
};
export const set = (k, v) => {
  try {
    localStorage.setItem(k, v);
    delete mem[k];
    return true;
  } catch {
    try {
      room();
      localStorage.setItem(k, v);
      delete mem[k];
      return true;
    } catch {
      mem[k] = v; // lives at least until the page closes
      return false;
    }
  }
};
export const session = {
  get(k) {
    try {
      return sessionStorage.getItem(k);
    } catch {
      return null;
    }
  },
  set(k, v) {
    try {
      v === null ? sessionStorage.removeItem(k) : sessionStorage.setItem(k, v);
    } catch {}
  },
};
// reads a save; a broken one is replaced by the copy from the last start
export const load = k => {
  const s = get(k);
  return parse(s) || (s === null ? null : parse(get(k + 'b')));
};
// once per start of the page: keep a copy of what is known to be good
for (const k of [ROOMS, SOLO]) {
  const s = get(k);
  if (s && s.length < 6e5 && parse(s))
    try {
      localStorage.setItem(k + 'b', s);
    } catch {}
}
