// THE WHOLE GAME ON ONE PAGE: three places, one party. The beasts stole the beer in the park, the champagne at Vista and the
// sausages on the hill. What you take back opens the way on (a plank needs a barrel) and in the end it all meets on one terrace.
import { BASE } from './game.js';
const hyp = Math.hypot;
// p = the drink found in the nests there, f = how tough, s = packs, h = what crawls out of a nest, b = boss
export const OSTROVY = {
  park: {
    n: 'PARUKÁŘKA', i: '🍺', co: 'PIVO', ukr: 'UKRADLI PIVO', zpet: 'PIVO JE ZPÁTKY!', krám: 'VÝKUP MASA', cd: '#d2281e', cz: '#fff3d6',
    base: { x: 342.9, z: 59.4, yaw: 0.37 },
    b: [['sef', '🐗'], ['vlak', '🐕'], ['kozel', '🐐'], ['usak', '🐇'], ['vlcice', '🐺'], ['mopsak', '🐶'], ['kral', '🐀']],
    z: [
      { id: 'louka', p: 'pivo', n: 'LOUKA', f: 1, x: 395, z: 60, lx: 398, lz: 70, s: [{ krysa: 3 }, { zajda: 2 }, { krysa: 2 }], h: { krysa: 3 }, b: 'sef', c: 0x7a4f2c, d: 0xe5402c },
      { id: 'hriste', p: 'rum', n: 'PSÍ HŘIŠTĚ', f: 1.4, x: 205, z: -105, s: [{ jezevec: 4 }, { jezevec: 3, mops: 1 }], h: { jezevec: 3 }, b: 'vlak', c: 0x9a5a2a, d: 0xff9a1f },
      { id: 'grily', p: 'slivka', n: 'U GRILŮ', f: 1.6, x: 128, z: -60, s: [{ koza: 2 }, { koza: 1, krysa: 3 }], h: { koza: 1, krysa: 2 }, b: 'kozel', c: 0x8d8578, d: 0xf4f0e4 },
      { id: 'les', p: 'zelena', n: 'LES', f: 1.9, x: 95, z: 45, s: [{ zajda: 4 }, { zajda: 3 }, { kanec: 1 }], h: { zajda: 3 }, b: 'usak', c: 0x5d6b2e, d: 0x7fd03b },
      { id: 'kopec', p: 'vino', n: 'KOPEC', f: 2.3, x: -60, z: 5, s: [{ vlk: 2 }, { vlk: 3 }, { koza: 2 }], h: { vlk: 2 }, b: 'vlcice', c: 0x5a5f68, d: 0x5aa8ff },
      { id: 'hospoda', p: 'absint', n: 'HOSPODA', f: 2.7, x: -150, z: 65, s: [{ mops: 2 }, { mops: 3 }], h: { mops: 3 }, b: 'mopsak', c: 0xb89a6a, d: 0xff7fc0 },
      { id: 'kryt', p: 'vodka', n: 'KRYT', f: 3.2, x: -190, z: 125, s: [{ krysa: 5 }, { vlk: 2 }, { kanec: 1 }], h: { krysa: 4 }, b: 'kral', c: 0x4a4650, d: 0x9b5cff },
    ],
  },
  vista: {
    n: 'VISTA', i: '🍾', co: 'ŠAMPAŇSKÝ', ukr: 'ZMIZELO ŠAMPAŇSKÉ', zpet: 'ŠAMPAŇSKÉ JE ZPÁTKY!', krám: 'KUCHYNĚ VYKUPUJE', cd: '#1d3f3c', cz: '#e9c66a',
    kde: 'start', vid: { x: 12, z: 14 },
    b: [['kunak', '🦡'], ['srnak', '🦌'], ['krtak', '⛳'], ['liskac', '🦊'], ['bobrak', '🦫'], ['parnik', '♨️']],
    z: [
      { id: 'vjezd', p: 'pivo', n: 'PŘÍJEZD', f: 2, x: -45, z: 28, s: [{ kuna: 2 }, { veverka: 3 }], h: { kuna: 2 }, b: 'kunak', c: 0x6a4a30, d: 0xffb01f },
      { id: 'kurty', p: 'rum', n: 'TENISOVÉ KURTY', f: 2.3, x: 112, z: -70, s: [{ veverka: 4 }, { srnec: 1, veverka: 2 }], h: { veverka: 3 }, b: 'srnak', c: 0xa8502c, d: 0xe5702c },
      { id: 'golf', p: 'zelena', n: 'GOLF', f: 2.6, x: -248, z: -70, s: [{ krtek: 4 }, { krtek: 3 }], h: { krtek: 4 }, b: 'krtak', c: 0x4a3420, d: 0x7fd03b },
      { id: 'vinice', p: 'vino', n: 'VINICE', f: 2.8, x: 0, z: 142, s: [{ liska: 2 }, { liska: 3 }], h: { liska: 2 }, b: 'liskac', c: 0x5a3a4a, d: 0xb03a6a },
      { id: 'jezirko', p: 'vodka', n: 'JEZÍRKO', f: 3.1, x: 28, z: 168, s: [{ bobr: 2 }, { bobr: 1, veverka: 2 }], h: { bobr: 1, krtek: 2 }, b: 'bobrak', c: 0x6a5a44, d: 0x3aa8ff },
      { id: 'louka2', p: 'slivka', n: 'LOUKA U LESA', f: 3.3, x: -62, z: 128, s: [{ srnec: 2 }, { liska: 2 }], h: { srnec: 1 }, b: 'parnik', c: 0x7a7a70, d: 0xf4f0e4 },
    ],
  },
  vyhlidka: {
    n: 'VYHLÍDKA', i: '🌭', co: 'KLOBÁSY', ukr: 'UKRADLI GRILOVAČKU', zpet: 'JE ČAS NA PÁRTY!', krám: 'VÝKUP MASA', cd: '#7a3d1a', cz: '#ffe9b8',
    kde: 'start',
    b: [['berak', '🐏'], ['divous', '🌽'], ['kocourak', '🐈'], ['hrabac', '🌾'], ['rex', '🏗️'], ['medved', '🐻']],
    z: [
      { id: 'ohrada', p: 'pivo', n: 'OHRADA', f: 3.2, x: 54, z: -45, s: [{ ovce: 2 }, { ovce: 3 }], h: { ovce: 1, hrabos: 2 }, b: 'berak', c: 0x8a7a5a, d: 0xf4f0e4 },
      { id: 'pole', p: 'zelena', n: 'POLE', f: 3.5, x: -70, z: 90, s: [{ hrabos: 5 }, { hrabos: 4 }], h: { hrabos: 4 }, b: 'hrabac', c: 0x9a7a3a, d: 0xffd23e },
      { id: 'kukurice', p: 'rum', n: 'KUKUŘICE', f: 3.8, x: 20, z: 172, s: [{ kanec: 1 }, { kanec: 1, hrabos: 2 }], h: { kanec: 1 }, b: 'divous', c: 0x5d6b2e, d: 0x7fd03b },
      { id: 'zahradky', p: 'slivka', n: 'ZAHRÁDKY', f: 4, x: 215, z: 150, s: [{ kocour: 2 }, { kocour: 3 }], h: { kocour: 2 }, b: 'kocourak', c: 0x6a4a4a, d: 0xff7fc0 },
      { id: 'stavba', p: 'vodka', n: 'STAVBA', f: 4.3, x: 200, z: 10, s: [{ pitbul: 2 }, { pitbul: 1, hrabos: 2 }], h: { pitbul: 2 }, b: 'rex', c: 0x8a8a84, d: 0xff9a1f },
      { id: 'rozhled', p: 'absint', n: 'ROZHLEDNA', f: 4.8, x: 118, z: 196, s: [{ vlk: 3 }, { kanec: 2 }], h: { vlk: 2 }, b: 'medved', c: 0x4a4650, d: 0x9b5cff },
    ],
  },
};
// one plank from everywhere to the next place and home again
export const CESTY = { park: ['vista'], vista: ['vyhlidka', 'park'], vyhlidka: ['park', 'vista'] };
// what the rest of the game reads. The same arrays all the time, only what is in them changes with the place
export const ZONY = [...OSTROVY.park.z];
export const SEDM = [...OSTROVY.park.b];
export const TED = { ...OSTROVY.park, id: 'park' };

// room for a stall with a free view in front of it, the same on every phone
function volno(W, x, z, yaw) {
  const s = Math.sin(yaw),
    c = Math.cos(yaw),
    ok = (r, f, R) => {
      const X = x + s * f + c * r,
        Z = z + c * f - s * r;
      return W.dist(X, Z) > R && !W.near(X, Z, R, []).length;
    };
  if (!ok(0, -0.6, 2.4) || !ok(-5.4, 1.6, 1.6) || !ok(3.4, 1.6, 1) || !ok(5.5, 1.6, 1) || !ok(7.6, 1.6, 1) || !ok(-9.2, 3, 1.6)) return -1;
  for (let f = 3; f < 16; f += 2.2) if (!ok(0, f, 1.7)) return -1;
  const h = (r, f) => W.height(x + s * f + c * r, z + c * f - s * r),
    h0 = h(0, 0);
  return 9 - Math.abs(h(0, 14) - h0) * 1.6 - Math.abs(h(-6, 1.6) - h0) * 2.5 - Math.abs(h(7, 1.6) - h0) * 2.5;
}
export function nastav(W, id) {
  const O = OSTROVY[id] || OSTROVY.park;
  ZONY.splice(0, 99, ...O.z);
  SEDM.splice(0, 99, ...O.b);
  for (const k in TED) delete TED[k];
  Object.assign(TED, O, { id });
  if (!O.base) {
    const p = W.poi(O.kde);
    let b = { x: p.x, z: p.z, yaw: 0 },
      bs = -9;
    for (let R = 6; R < 70; R += 4) {
      for (let i = 0; i < 16; i++)
        for (let j = 0; j < 12; j++) {
          const x = p.x + Math.sin(i * 0.393) * R,
            z = p.z + Math.cos(i * 0.393) * R,
            w = O.vid ? Math.cos(Math.atan2(O.vid.x - x - Math.sin(j * 0.524) * 14, O.vid.z - z - Math.cos(j * 0.524) * 14) - j * 0.524 - Math.PI) * 7 - 7 : 0, // what is seen on arrival
            v = volno(W, x, z, j * 0.524) - R * 0.06 + w;
          if (v > bs && v > -1) ((bs = v), (b = { x, z, yaw: j * 0.524 }));
        }
      if (bs > 5.5) break;
    }
    O.base = b;
  }
  Object.assign(BASE, O.base);
}
export const vPosteli = (x, z, R) => hyp(x - BASE.x, z - BASE.z) < R;
