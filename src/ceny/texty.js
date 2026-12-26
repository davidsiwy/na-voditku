// Every word of the module lives here. Complaints are written by paní Holubová: polite, exact, at most seven words, present tense
// (nicknames can be of any gender, so no past tense). {a} the hero, {b} the other one, {v} a number.
const lidi = n => (n < 5 ? n + ' lidi' : n + ' lidí');
export const STIZNOST = {
  hod: ['{a} letí {v} metrů. Bez pozdravu.', '{a} letí {v} metrů. Letenku nemá.', '{v} metrů. {b} se ani neotočí.', '{a} opouští park. Vrací se.'],
  strom: ['{a} potkává strom. Strom tu byl dřív.', '{a} objímá přírodu.', 'Strom číslo 14 podá svědectví.'],
  tah: ['{a} venčí trávník. {v} metrů.', '{v} metrů po břiše. Pes spěchá.', '{a} leží. Cesta ubíhá.'],
  kuzelky: ['{a} zdraví {v} najednou.', 'Leží {v}. {a} se nedívá.', '{v} v řadě. Fronta to nebyla.'],
  snura: ['{v}. Jedno vodítko.', 'Vodítko má dva metry. {v} ne.'],
  bobek: ['{a} přemýšlí. Veřejně.', '{a} tu prý jen stojí.', '{a} kouká. Já taky.'],
  bobekl: ['{a} přemýšlí. Vedle je paní.', 'Publikum si nikdo neobjednal.'],
  mokro: ['Pán čeká na tramvaj. Je mokrý.', '{a} zalévá cizího člověka.'],
  kradez: ['{a} si jen půjčuje.', '{a} nese cizí věc. Rychle.', 'Majitel běží. {a} taky.'],
  oba: ['{a} a {b} hlídají trávník.', '{a} leží. {b} ze solidarity taky.'],
  piti: ['{a} vidí dvě hospody.', '{a} stojí. Zatím.'],
  nalez: ['{a} dělá díru. Park ji nechtěl.', 'Díra zůstává. {a} odchází.'],
  pad: ['{a} kontroluje asfalt.', 'Tady to {a} zná.', '{a} padá. Důvod se hledá.'],
  alfa: ['{a} má připomínky k vedení.'],
  konec: ['{a} netuší, že je konec.', '{a}. Totožnost potvrzena.', 'Dnes klid. Nevěřím tomu.'],
  usta: ['Důkaz číslo jedna je pryč.', 'Zuby v pořádku. Chování ne.'],
};
// under the photo of the longest throw: both are named, the metres come later from the landing
export const HOD = ['{b} hází. {a} letí {v} metrů.', '{a} letí {v} metrů. {b} se ani neotočí.', '{a} opouští park. {b} mává.', '{a} letí {v} metrů. Vodítko nechává {b}.'];
export const HODSTROM = ['{a} letí {v} metrů. Pak strom.', '{b} hází. Strom chytá.'];
export const veta = (k, i, o) => {
  const l = STIZNOST[k] || STIZNOST.pad,
    v = k === 'kuzelky' || k === 'snura' ? lidi(Math.round(o.v || 0)) : Math.round(o.v || 0);
  const t = l[i % l.length].replace('{a}', o.a || 'Někdo').replace('{b}', o.b || 'Druhý').replace('{v}', v);
  return t[0].toUpperCase() + t.slice(1);
};
export const T = {
  deska: 'ÚŘEDNÍ DESKA',
  hlava: 'Stížnost č. ',
  podpis: 'Holubová',
  // the office has a different opinion every evening
  razitka: ['VYHOVĚNO', 'VZOR PRO MLÁDEŽ', 'DO SPISU', 'ZOPAKOVAT', 'NA VĚDOMÍ', 'BEZ KOMENTÁŘE', 'POCHVALA', 'NEPROMLČENO'],
  // the winner, while everybody is being photographed
  vitez: ['To je focené zespoda.', 'Já to vysvětlím ráno.', 'Mám i lepší profil.', 'Tu fotku znám. Je doma v rámečku.', 'Hlavně že je vidět pivo.', 'To jsem nebyl já. Příště taky ne.'],
  rekord: 'REKORD',
  chybi: 'Tady měl Václav křídlo.',
  prazdno: 'Zatím žádné stížnosti.',
  rekordy: 'REKORDY',
  poslat: 'Poslat',
  zvon: 'Zazvonit poslední',
  park: 'Na vodítku, Parukářka',
  zitra: 'Pojď taky:',
};
// t = chalk label, u = unit, d = decimals, min = smaller values are nobody's business
export const REKORDY = {
  hod: { t: 'Hod psem', u: 'm', d: 1, min: 8 },
  naklad: { t: 'Nejtěžší náklad', u: 'kg', d: 0, min: 10 },
  bricho: { t: 'Po břiše', u: 'm', d: 1, min: 5 },
  promile: { t: 'Promile', u: '‰', d: 1, min: 1.5 },
  hovno: { t: 'Největší bobek', u: 'g', d: 0, min: 300 },
  domino: { t: 'Jedním vodítkem', u: 'lidí', d: 0, min: 2 },
  kseft: { t: 'Nejhorší kšeft', u: 'Kč', d: 0, min: 50 },
  macek: { t: 'Macek dne', u: 'kg', d: 0, min: 1 },
  stiznosti: { t: 'Stížností', u: '', d: 0, min: 1 },
};
