// Žblebština, the only language Žblebe speaks.
// Every word loses its first consonants and gets "žbl" instead: mňau -> žblau, pivo -> žblivo, prst -> žblrst.
// Words of one or two letters stay as they are. The tool for recorded voices (hlasy) uses the same function.
const VOWELS = 'aeiouyáéěíóúůý';
const isVowel = c => !!c && VOWELS.includes(c);

// r and l can carry a syllable on their own: prst, vlk, brrrm
const isSyllable = (w, i) => (w[i] === 'r' || w[i] === 'l') && i > 0 && !isVowel(w[i - 1]) && !isVowel(w[i + 1]);

// what the rule would spoil: a frog is a frog
const FIXED = { kvák: 'žbleb', kvak: 'žbleb' };

export function zblWord(w) {
  if (w.length < 3) return w;
  const low = w.toLocaleLowerCase('cs');
  if (low.startsWith('žbl')) return w;
  let out = FIXED[low];
  if (!out) {
    let i = 0;
    while (i < low.length && !isVowel(low[i]) && !isSyllable(low, i)) i++;
    if (i >= low.length) i = 1; // hmm, pst: nothing to hold on to, so only the first letter goes
    let rest = low.slice(i);
    if (rest[0] === 'l') rest = rest.slice(1); // vlk -> žblk
    if (rest[0] === 'ě') rest = 'e' + rest.slice(1); // nobody can write žblě
    out = 'žbl' + rest;
  }
  if (w === w.toLocaleUpperCase('cs')) return out.toLocaleUpperCase('cs');
  return w[0] === low[0] ? out : 'Ž' + out.slice(1);
}

export const zbl = text => String(text).replace(/\p{L}+/gu, zblWord);
