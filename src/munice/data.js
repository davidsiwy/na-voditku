// Numbers and every line of the ammunition factory in one place.

// ---------- food: key -> what property it gives (letters are explained in veci.js) ----------
// s seconds in the belly, i picture on the button, d drink: how much it fills the bladder, a alcohol 0..1
export const FOODS = {
  parek: { f: '', s: 9, i: '🌭' },
  steak: { f: '', s: 10, i: '🥩' }, // schnitzels and stolen steaks
  chilli: { f: 'f', s: 6, i: '🌶️' },
  knedlik: { f: 'h', s: 13, i: '🍞' },
  utopenec: { f: 'b', s: 9, i: '🫙' },
  pivo: { f: 'l', s: 7, i: '🍺', d: 0.6, a: 0.2 },
  vodka: { f: 'a', s: 6, i: '🍸', d: 0.1, a: 0.42 },
  hrach: { f: 'm', s: 9, i: '🫛' },
  syrecek: { f: 's', s: 10, i: '🧀' },
  zlatyparek: { f: 'g', s: 20, i: '🥇' },
  pilulka: { f: 'x', s: 4, i: '💊' },
  // Vista and Vyhlídka
  ustrice: { f: 'bg', s: 9, i: '🦪' },
  lanyz: { f: 'v', s: 12, i: '🍄' },
  sampus: { f: 'gl', s: 6, i: '🍾', d: 0.5, a: 0.25 },
  jitrnice: { f: '', s: 9, i: '🌭', n: 2 },
  zeli: { f: 's', s: 8, i: '🥬' },
  koule: { f: 'h', s: 12, i: '🎱' }, // billiard ball
  kvasnice: { f: 'x', s: 8, i: '🧊' },
};
// old names from saves and from the older code
export const ALIAS = { miska: 'pivo', psipivo: 'pivo', rizek: 'steak' };
export const foodKey = k => ALIAS[k] || k;

const ORDER = 'xhfblmsavg';
// First slice: classic, fire, heavy, stink. The other properties are built, a letter here lets them out
// (and their food belongs on a counter below): l runny, b rubber, m peas, a alive, g gold, x giant, v nice smell
const OPEN = 'fhs';
export const prop = k => [...(FOODS[k] || FOODS.parek).f].filter(q => OPEN.includes(q)).join('');
// Trees are territory: ten ribbons per alpha, six of them taken = his guests are gone (PRIBEH.md)
export const TREES_ON = true;
export const CALLS = 6;
export const mix = (...l) => [...new Set(l.join(''))].sort((a, b) => ORDER.indexOf(a) - ORDER.indexOf(b)).join('');

// picture on the button of the dog and on the throw button: he knows what is coming
export const ICON = fl => {
  const h = k => fl.includes(k);
  if (h('x')) return '🗿';
  if (h('f') && h('a')) return '🐉';
  if (h('g')) return '🥇';
  if (h('h') && h('l')) return '🥖';
  if (h('a') && h('m')) return '🐣';
  if (h('f') && h('s')) return '💣';
  if (h('f') && h('m')) return '🧨';
  if (h('f')) return '🔥';
  if (h('a')) return '👣';
  if (h('h')) return '🎳';
  if (h('b')) return '🏀';
  if (h('m')) return '🫛';
  if (h('s')) return '🧀';
  if (h('l')) return '💦';
  if (h('v')) return '💐';
  return '💩';
};

// ---------- the stalls: only what stands on the counter ----------
// id in data.js FOOD
export const COUNTER = {
  parky2: ['pivo', 'parek', 'chilli', 'knedlik'],
  parky: ['pivo', 'parek', 'chilli', 'syrecek'],
  hospoda: ['pivo', 'kafe', 'syrecek', 'knedlik', 'rizek', 'psipivo', 'vodka'],
};
// one golden sausage at a time, the next one after a while
export const GOLD_PAUSE = 480;
export const GOLD_PRICE = 420; // what a golden one brings, a giant one five times as much

// ---------- territories ----------
export const LANDS = [
  { id: 'louka', boss: 'gril', x0: 205, x1: 470, k: 1, c: 0xe0402c, look: 'kuchar' },
  { id: 'les', boss: 'krepelka', x0: -40, x1: 205, k: 3, c: 0x8a3fd0, look: 'paze' },
  { id: 'kopec', boss: 'sef', x0: -330, x1: -40, k: 7, c: 0x23232b, look: 'ucetni' },
];
export const OURS = 0xffc814;
export const TREES = 10;

// ---------- lines ----------
// [man, woman] where the ending differs, never the same line twice within ten minutes, see povez() in lide.js
export const TXT = {
  hlava: ['Kdo zhasnul?', 'Jsem doma?', 'Výpadek proudu. Zase.', 'Pokračujte beze mě.'],
  skluz: ['Tady vystupuju.', 'Děkuju, postojím.', 'Takhle budu dřív doma.'],
  hori1: [['Pane, vy hoříte.', 'Paní, vy hoříte.']],
  hori2: ['Vím, děkuju.', 'Už mi to říkali.'],
  uhasen: ['Tohle dám na reklamaci.', 'Nemáte vodu? Klidně perlivou.', 'Dneska je dusno.'],
  smrad: [
    'Najednou se mi chce do práce.',
    ['Nechal jsem v Brně puštěnou vodu.', 'Nechala jsem v Brně puštěnou vodu.'],
    'Omlouvám se, volá mi zubař.',
    'Já už musím, mám doma bábovku.',
    'Nic proti vám. Jdu.',
    ['Vzpomněl jsem si na jiný park.', 'Vzpomněla jsem si na jiný park.'],
  ],
  smradJoga: ['Dneska dýcháme jen pusou.', 'Nádech vynecháme.'],
  smradKram: ['Máme inventuru.', 'Zavřeno. Z osobních důvodů.'],
  smradPrace: ['Fajront.'],
  smradPolicie: ['Tohle řeší hygiena.'],
  kuzel: ['Stavte mě zpátky, hraju dál.', 'Tohle je cyklostezka.', 'Já na kuželky chodím ve čtvrtek.'],
  koule: ['Plnej počet.', 'My jsme spolu nepřišli.', 'Kdo zapisuje?'],
  guma: ['Máte tady míč.', 'Pane rozhodčí!', 'Hlavičkou se to neučí.'],
  hrach: ['Kdo to po mně přebere?', 'Na Popelku je brzo.', 'Ještě kousek a doběhnu.'],
  testo: ['Boty vám tu nechám.', 'Půjdu radši v ponožkách.', 'Ty boty stejně tlačily.'],
  zlato: [['Já ho viděl první.', 'Já ho viděla první.'], 'To mi upadlo.', 'Pusťte, je to dědictví.', 'Jen se dívám.'],
  zivy: ['Jé. A kolik mu je?', 'Je to kříženec?', 'Je očkovanej?', 'Vám něco uteklo.'],
  rodina: ['To jsou všechny vaše?', 'A kde mají maminku?'],
  bum: ['To bylo vedle.', 'Slyšel jste něco?', 'Plyn nám přece odpojili.'],
  obr: ['Ví o tom stavební úřad?', 'Tohle je na povolení.', 'Do tašky se vám to nevejde.'],
  vuni: ['Tady někdo peče.', 'Tohle bych bral domů.'],
  kapsa: ['Vám něco teče.', 'Máte to i na zádech.', 'Pane, jde z vás pára.'],
  stydi: ['Nekoukejte na něj, stydí se.', 'Každej jednou musí.'],
  sbirka: ['Takhle si to představuju.', 'Vzornej občan.'],
  prodejZlato: ['To je poctivá ruční práce.', 'Kde jste to vzal? Radši neříkejte.', 'Tohle si nechám rámovat.'],
  kramHovno: ['Dvě koruny. Na kompost.', 'Děkuju. Další prosím.', 'Tohle už dneska jeden přines.'],
  zlatoMa: ['Děkuju, vezmu to jinudy.', 'Já to jen odnesu na nálezy.'],
  krade: ['Ten byl vystavenej.', 'Ten je na ozdobu.', 'To bylo pro starostu.'],
  ruce: ['Pivo! Pivo mi drž!'],
  poskok: ['S dovolením, jen na malou.', 'Nic osobního, jsem tu v práci.', 'Šéf chce svoje stromy zpátky.', 'Jen to dopíšu a jdu.'],
  poskokJde: ['Řeknu, že tu nikdo nebyl.', 'Dneska už mám padla.', 'Strhne mi to z výplaty.'],
  hostJde: ['Děkuju, moc poučné.', ['Byl jsem tu od úterý.', 'Byla jsem tu od úterý.'], 'Potlesk vám pošlu poštou.', 'Mně to už stačilo.', ['Já byl jen na záchod.', 'Já byla jen na záchod.'], 'Ve čtvrtým dějství se vrátím.'],
  kralVola: ['Kůň mi utekl. Zaskočíte.'],
  mince: ['Na ten strom něco přispějem.', 'Aspoň někdo se stará.'],
  plnej: ['Už ne. Praskne mi obojek.', 'Dej to někomu hladovýmu.'],
  drak: ['Pálí to dvakrát.'],
};
