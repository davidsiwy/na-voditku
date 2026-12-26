// Who sounds how. Read by the game (which recording belongs to whom) and by tools/hlasy (how to record it).
// No imports here, the file has to run in Node too.
//
// size   length of the throat, 1 = as the voice was recorded, 1.15 a woman, 0.8 a giant
// pitch  against the recorded voice (about 150 Hz)
// speed  of speech, wild = melody (0.67 normal), uneven = rhythm (0.8 normal)
// wave   [times a second, how much] the pitch sways, old ladies and drunks
// chain  ffmpeg filters: radio, room, rasp
// kbps   quality of the recording where the usual one is not enough
// kin    whose recording to borrow when he has none of his own, r = how much faster it then plays, radio = through a small speaker
// who    names and types of people that belong to this voice (matched without diacritics, lower case)
const RADIO = ['highpass=f=420', 'lowpass=f=2900', 'acrusher=bits=9:mix=0.35:mode=log', 'highpass=f=380'];
const HALL = ['aecho=0.9:0.75:46|83:0.26|0.15'];
export const VOICES = {
  // anybody
  m: { size: 1, pitch: 0.94, speed: 1.08, who: /^(m|muz)$/ },
  f: { size: 1.15, pitch: 1.46, speed: 1.05, chain: ['highpass=f=130'], who: /^(f|zena)$/ },
  stary: { size: 0.96, pitch: 0.88, speed: 0.86, uneven: 1, chain: ['tremolo=f=6.5:d=0.35'], kin: 'm', r: 0.92, who: /standa|\bdeda|duchodc/ },
  stara: { wave: [6.2, 0.025], size: 1.09, pitch: 1.24, speed: 0.88, uneven: 1, chain: ['highpass=f=120'], kin: 'f', r: 0.9, who: /jarka|\bbab|bozenka/ },
  // the dogs
  david: { kbps: 24, size: 1.07, pitch: 1.12, speed: 0.92, wild: 1.05, uneven: 1.15, wave: [3.1, 0.05], kin: 'm', also: 'moudry', r: 1.08, who: /david|zblebe|krysta/ },
  // the same mouth after five promile: suddenly a philosopher
  moudry: { kbps: 24, size: 0.96, pitch: 0.84, speed: 0.78, wild: 0.45, uneven: 0.6, chain: HALL, kin: 'david', r: 0.8, who: /^moudry$/ },
  knir: { kbps: 24, size: 0.88, pitch: 0.72, speed: 1, chain: ['tremolo=f=31:d=0.55', 'asoftclip=type=tanh:threshold=0.5', 'lowpass=f=5200'], kin: 'm', r: 0.84, who: /knir|kratom/ },
  mechanik: { kbps: 24, size: 0.97, pitch: 0.99, speed: 0.96, wild: 0.8, chain: ['lowpass=f=6500', 'equalizer=f=220:t=q:w=1:g=4'], kin: 'm', r: 0.97, who: /mechanik|lojda/ },
  vousac: { kbps: 24, size: 0.91, pitch: 0.76, speed: 0.7, wild: 0.4, uneven: 0.6, kin: 'm', r: 0.82, who: /vousac|spunt/ },
  // the alphas
  gril: { size: 0.93, pitch: 0.86, speed: 1.06, wild: 0.9, chain: ['asoftclip=type=atan:threshold=0.45', 'equalizer=f=900:t=q:w=1:g=5'], kin: 'm', r: 0.9, who: /grilmistr|^gril$/ },
  krepelka: { size: 0.81, pitch: 0.64, speed: 0.84, chain: HALL, kin: 'm', r: 0.76, who: /krepelka|\bking/ },
  sef: { size: 0.86, pitch: 0.6, speed: 0.8, wild: 0.35, uneven: 0.6, chain: ['equalizer=f=160:t=q:w=1:g=5', 'lowpass=f=5600'], kin: 'm', r: 0.78, who: /\bsef/ },
  // the park
  cop: { size: 0.98, pitch: 0.86, speed: 1, chain: RADIO, kin: 'm', r: 0.93, radio: 1, who: /\bcop(?!_(rek|chyt|kub))|policajt|straznik|vomack/ },
  rek: { size: 0.9, pitch: 0.8, speed: 1.12, wild: 0.4, uneven: 0.5, chain: ['equalizer=f=300:t=q:w=1:g=5', 'lowpass=f=4800'], kin: 'm', r: 0.86, who: /_rek$|praporcik/ },
  hynek: { size: 1.04, pitch: 1.04, speed: 0.84, wild: 0.5, chain: ['equalizer=f=1100:t=q:w=1:g=6', 'highpass=f=200'], kin: 'm', r: 0.98, who: /hynek|_chyt$/ },
  jindra: { size: 1.03, pitch: 0.98, speed: 0.86, wild: 0.4, kin: 'm', r: 0.95, who: /jindra/ },
  oldrich: { size: 0.86, pitch: 0.78, speed: 0.92, wild: 0.6, kin: 'm', r: 0.84, who: /oldrich/ },
  fet1: { size: 1.05, pitch: 0.94, speed: 0.7, wild: 1.05, uneven: 1.2, chain: ['equalizer=f=1500:t=q:w=1.2:g=7', 'highpass=f=220'], kin: 'm', r: 0.86, who: /\bpepa|fet1|^fet$|fetak/ },
  fet2: { size: 1.13, pitch: 1.24, speed: 1.24, wild: 1, uneven: 1.2, chain: ['equalizer=f=2100:t=q:w=1.2:g=6', 'highpass=f=240'], kin: 'm', r: 1.2, who: /\bruda|fet2/ },
  lojza: { size: 0.93, pitch: 0.95, speed: 1.2, wild: 0.85, kin: 'm', r: 0.96, who: /lojz|vendor|parkar|parky/ },
  scur: { size: 1.02, pitch: 0.82, speed: 1.12, chain: ['tremolo=f=43:d=0.4', 'asoftclip=type=hard:threshold=0.55'], kin: 'm', r: 0.96, who: /scur|voditka|punk/ },
  karel: { size: 0.9, pitch: 0.82, speed: 0.88, wild: 0.45, kin: 'm', r: 0.86, who: /\bkarel|^work/ },
  holub: { wave: [7, 0.03], size: 1.17, pitch: 1.52, speed: 0.86, wild: 0.95, chain: ['highpass=f=180'], kin: 'f', r: 0.94, who: /holub/ },
  joga: { size: 1.1, pitch: 1.3, speed: 0.76, wild: 0.4, uneven: 0.5, chain: ['highpass=f=130', 'aecho=0.9:0.6:70|125:0.16|0.09'], kin: 'f', r: 0.9, who: /svetlan|joga/ },
  runner: { size: 1.06, pitch: 1.24, speed: 1.26, wild: 1, kin: 'm', r: 1.16, who: /runner/ },
  kuryr: { size: 1.03, pitch: 1.06, speed: 1.34, wild: 0.7, kin: 'm', r: 1.12, who: /kuryr|vasek|pizza/ },
  zdenek: { size: 0.96, pitch: 0.92, speed: 0.92, wild: 0.4, chain: ['aecho=0.9:0.8:7|13:0.5|0.35', 'highpass=f=250'], kin: 'm', r: 0.95, who: /zdenek|statue|socha/ },
  fanda: { size: 1.01, pitch: 1.14, speed: 1.28, wild: 1, chain: ['highpass=f=520', 'lowpass=f=3600', 'asoftclip=type=tanh:threshold=0.4'], kin: 'm', r: 1.08, radio: 1, who: /fanda|\bbook/ },
  beda: { size: 0.9, pitch: 0.9, speed: 1.02, wild: 0.8, kin: 'm', r: 0.92, who: /\bbeda|^grill$/ },
  blanka: { size: 1.06, pitch: 1.14, speed: 0.9, wild: 0.5, chain: ['asoftclip=type=tanh:threshold=0.5', 'highpass=f=120'], kin: 'f', r: 0.86, who: /blanka/ },
  noha: { size: 0.92, pitch: 0.92, speed: 0.74, wild: 0.35, kin: 'm', r: 0.9, who: /_noha$|pan noha/ },
  // what lives under the lawn
  trpaslik: { size: 1.3, pitch: 1.75, speed: 1.05, wild: 0.9, chain: ['asoftclip=type=tanh:threshold=0.5', 'highpass=f=200'], kin: 'm', r: 1.35, who: /trpaslik/ },
  kapr: { size: 0.82, pitch: 0.74, speed: 0.76, uneven: 1.1, wave: [5, 0.06], chain: ['tremolo=f=9:d=0.5', 'lowpass=f=3200'], kin: 'm', r: 0.78, who: /\bkapr/ },
  sud: { size: 0.78, pitch: 0.56, speed: 0.82, chain: ['aecho=0.9:0.85:11|19:0.55|0.4', 'lowpass=f=3400'], kin: 'm', r: 0.74, who: /^sud$/ },
  // later on
  milan: { size: 0.89, pitch: 0.78, speed: 0.92, wild: 0.5, kin: 'm', r: 0.85, who: /milan|hospodsk/ },
  strejda: { size: 0.8, pitch: 0.58, speed: 0.72, wild: 0.3, uneven: 0.5, kin: 'm', r: 0.74, who: /strejda/ },
  alfred: { size: 0.98, pitch: 0.96, speed: 0.9, wild: 0.35, uneven: 0.5, kin: 'm', r: 0.95, who: /alfred|oskar|recepcni|cisnik/ },
  kubatova: { size: 1.1, pitch: 1.3, speed: 1.08, chain: RADIO, kin: 'f', r: 0.94, radio: 1, who: /kubatov|_kub$/ },
};
export const DOGS4 = ['david', 'knir', 'mechanik', 'vousac'];
export const slug = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
// voices whose name or type appears in the given words, the first word that says something wins
export function byName(...words) {
  for (const w of words) {
    const s = slug(w);
    if (!s) continue;
    if (VOICES[s]) return s;
    for (const k in VOICES) if (VOICES[k].who.test(s)) return k;
  }
  return null;
}
// voice of a body in the game: { v: id, r: speed, so that two strangers never sound the same }
export function voiceOf(e) {
  if (e._hl) return e._hl;
  const d = e.def || {};
  // a trade beats a name only where one type has several people (junkies, stalls)
  let v = byName(d.id, d.name, e.o && e.o.key, e.shop, e.o && e.o.shop, e.type);
  let r = 1;
  if (!v || v === 'm' || v === 'f') {
    v = d.sex === 'f' ? 'f' : 'm';
    const t = slug(d.id || '') + (d.seed || 0) + (e.type || '');
    let h = 7;
    for (let i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) % 9973;
    r = 0.91 + (h % 19) / 100;
  }
  return (e._hl = { v, r });
}
