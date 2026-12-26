// Fair draws for everything that decides about somebody's things. Math.random stays for particles and robots.
const buf = new Uint32Array(1);

// Whole number 0..n-1, every one exactly equally likely.
// 2^32 is not divisible by 22, so a plain modulo would favour the low pockets. Numbers above the last full multiple are thrown away.
export function draw(n) {
  const limit = Math.floor(0x100000000 / n) * n;
  let v;
  do {
    crypto.getRandomValues(buf);
    v = buf[0];
  } while (v >= limit);
  return v % n;
}

// Fisher and Yates, every order of the cards is equally likely
export function shuffle(list) {
  for (let i = list.length - 1; i > 0; i--) {
    const j = draw(i + 1);
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

// chance k out of 1, with one draw from a million
export const chance = k => draw(1e6) < k * 1e6;

// a seed for a show: all phones play the same show from it, it never decides about anything
export const seed = () => draw(1e9);
