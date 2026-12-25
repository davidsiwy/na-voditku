// The long game: chapters, side quests, daily jobs, levels, businesses, trophies.
export const CH = ['Štěně', 'Čokl z louky', 'Cesta na jedno', 'Les a ti dva', 'Zbraně hromadnýho buřtování', 'Šéf'];
// k = event counted, c = how many, at = walk there, st = state (lvl, kinds, earned, biz, lg, tag)
const q = (ch, id, o, d, x) => ({ ch, id, o, d: d || o, ...x });
export const STORY = [
  q(0, 'krok', 'Vezmi psa na louku k párkům.', 'Vyveď páníčka na louku k párkům.', { at: 'parky2', n: 34, r: 60, xp: 40 }),
  q(0, 'nalez', 'Ať pes něco vyčmuchá a vykope. Pak zatáhni.', 'Sleduj čumák, kopej a pak táhni.', { k: 'nalez', c: 1, r: 80, xp: 60 }),
  q(0, 'prodej', 'Prodej nález ve stánku s párkama.', 'Doveď páníčka ke stánku, ať to prodá.', { k: 'sell', c: 1, go: 'parky2', r: 60, xp: 50 }),
  q(0, 'spin', 'Nech se psem strhnout na břicho.', 'Drž BĚŽ, protoč tlapky a strhni páníčka.', { k: 'drag', c: 1, r: 90, xp: 70 }),
  q(0, 'volnost', 'Pusť psa a přivolej ho cinknutím piva.', 'Uteč z vodítka a nech se přivolat pivem.', { k: 'recall', c: 1, r: 120, xp: 80 }),
  q(0, 'hod', 'Drž HODIT, roztoč psa na vodítku a pusť. Aspoň 8 metrů.', 'Nech se páníčkem roztočit a hodit. Tlačítko HODIT u něj.', { k: 'hod', c: 1, r: 150, xp: 90 }),
  q(0, 'sacek', 'Počkej, až se pes vykadí, a ukliď to.', 'Vykaď se. Páníček to uklidí.', { k: 'sacek', c: 1, r: 90, xp: 60 }),
  q(0, 'liga1', 'Vyhraj první zápas v Psí lize.', 'Vyhraj první přetahovanou v Psí lize.', { st: 'lg', c: 1, go: 'liga', r: 200, xp: 140 }),
  q(1, 'peta', 'Pes vykope 5 věcí.', 'Vykopej 5 věcí.', { k: 'nalez', c: 5, r: 250, xp: 180 }),
  q(1, 'joga3', 'Ať pes zaštěká na jógu. Tři cvičenky musí začít štěkat taky.', 'Zaštěkej na jógu. Tři cvičenky se přidají ke smečce.', { k: 'joga', c: 3, go: 'joga', r: 260, xp: 190 }),
  q(1, 'strom', 'Pes označkuje 8 stromů.', 'Označkuj 8 stromů.', { k: 'mark', c: 8, r: 220, xp: 170 }),
  q(1, 'voditko', 'Kup si lepší vodítko.', 'Přemluv páníčka na lepší vodítko.', { st: 'n:leash', c: 1, go: 'voditka', r: 120, xp: 120 }),
  q(1, 'kradez', 'Ať pes něco ukradne. Steak, pizzu, foťák, cokoliv.', 'Něco ukradni. Steak, pizzu, foťák, cokoliv.', { k: 'krade', c: 1, go: 'gril', r: 280, xp: 200 }),
  q(1, 'vozik', 'Sedni do nákupního vozejku a srazte 5 lidí.', 'Nalož páníčka do vozejku a srazte 5 lidí.', { k: 'cart', c: 5, go: 'vozik', r: 320, xp: 220 }),
  q(1, 'lv5', 'Dostaň se na level 5.', null, { st: 'lvl', c: 5, r: 200, xp: 0 }),
  q(1, 'gril', 'Poraz Grilmistra. Louka je jeho.', null, { st: 'tag:gril', c: 1, go: 'alfa_gril', r: 900, xp: 500 }),
  q(2, 'pivo', 'Dojdi do Hospody Parukářka na jedno.', 'Doveď páníčka do Hospody Parukářka.', { at: 'hospoda', n: 13, r: 300, xp: 220 }),
  q(2, 'zajic', 'Ať pes chytí zajíce a donese ho do hospody.', 'Chyť zajíce a dones ho do hospody.', { k: 'zajic', c: 1, hare: 1, r: 400, xp: 300 }),
  q(2, 'brana', 'Dojdi na kopec k dřevěný bráně a cinkni.', 'Doveď páníčka na kopec k dřevěný bráně.', { at: 'brana', n: 12, r: 350, xp: 240 }),
  q(2, 'turisti', 'Přiveď do hospody 4 turisty. Jdou za cinkáním.', 'Pomoz páníčkovi dovést 4 turisty do hospody.', { k: 'tourpub', c: 4, go: 'tour', r: 600, xp: 360 }),
  q(2, 'vydelek', 'Vydělej celkem 8 000 Kč.', null, { st: 'earned', c: 8000, r: 400, xp: 250 }),
  q(2, 'stanek', 'Kup první podnik. Vydělává, i když spíš.', null, { st: 'biz', c: 1, go: 'parky2', r: 500, xp: 400 }),
  q(3, 'jehly', 'Posbírej v lese u boudy 3 stříkačky.', 'Vyčmuchej u boudy 3 stříkačky, páníček je sebere.', { k: 'jehla', c: 3, go: 'bouda', r: 500, xp: 350 }),
  q(3, 'kryt', 'Vykopejte 3 věci v lese.', 'Vykopej 3 věci v lese.', { k: 'reg:s', c: 3, go: 'bouda', r: 600, xp: 420 }),
  q(3, 'pivopepa', 'Dej feťákům dvakrát pivo, ať daj pokoj.', 'Ať dá páníček feťákům dvakrát pivo.', { k: 'fetbeer', c: 2, go: 'bouda', r: 450, xp: 360 }),
  q(3, 'vystekat', 'Pes třikrát zažene feťáky štěkáním.', 'Třikrát zažeň feťáky štěkáním.', { k: 'fetrun', c: 3, go: 'bouda', r: 550, xp: 420 }),
  q(3, 'lv10', 'Dostaň se na level 10.', null, { st: 'lvl', c: 10, r: 600, xp: 0 }),
  q(3, 'krepelka', 'Poraz Kinga Křepelku. Les je jeho.', null, { st: 'tag:krepelka', c: 1, go: 'alfa_krepelka', r: 2000, xp: 1100 }),
  q(4, 'zbran', 'Kup si první kanón.', 'Přemluv páníčka na první kanón.', { st: 'n:gun', c: 1, go: 'voditka', r: 400, xp: 380 }),
  q(4, 'burty', 'Tref 6 lidí buřtem.', 'Pomoz páníčkovi trefit 6 lidí buřtem.', { k: 'hit:burt', c: 6, r: 700, xp: 520 }),
  q(4, 'liga4', 'Dostaň se v Psí lize přes 4 soupeře.', null, { st: 'lg', c: 4, go: 'liga', r: 1200, xp: 700 }),
  q(4, 'koule', 'Vykrm 2 lidi knedlíkama tak, že se kutálí.', null, { k: 'ball', c: 2, r: 1200, xp: 800 }),
  q(4, 'raketa', 'Vystřel psa na raketě.', 'Nech se odpálit na raketě.', { k: 'rocket', c: 1, go: 'voditka', r: 900, xp: 700 }),
  q(4, 'biz3', 'Vlastni 3 podniky.', null, { st: 'biz', c: 3, r: 2000, xp: 1200 }),
  q(5, 'epik', 'Vykopejte epickej nález.', 'Vykopej epickej nález.', { k: 'rar3', c: 1, r: 1500, xp: 1000 }),
  q(5, 'druhy', 'Najděte 25 různejch věcí.', 'Najdi 25 různejch věcí.', { st: 'kinds', c: 25, r: 2500, xp: 1500 }),
  q(5, 'lv15', 'Dostaň se na level 15.', null, { st: 'lvl', c: 15, r: 1500, xp: 0 }),
  q(5, 'sef', 'Poraz Šéfa v závodě přes celej park.', null, { st: 'tag:sef', c: 1, go: 'alfa_sef', r: 5000, xp: 2500 }),
  q(5, 'hospoda', 'Kup hospodu.', null, { st: 'pub', c: 1, go: 'hospoda', r: 0, xp: 5000 })
];
// who: npc type (shop for vendors), tel: comes as a message on the phone
export const SIDE = [
  { id: 'holub1', who: 'holub', w: 'Paní Holubová', i: '🕊️', lv: 1, t: 'Líný holubi', say: 'Holoubci mi ztloustli. Vůbec nelítají! Prožeňte mi je, ale ať to nevidí strážník.', k: 'holub', c: 2, o: 'Vyplaš holuby', r: 220, xp: 110 },
  { id: 'holub2', who: 'holub', w: 'Paní Holubová', i: '🕊️', lv: 7, need: 'holub1', t: 'Ztracenej prsten', say: 'Můj snubák! Spolkl ho Václav, ten šedivej, a někde ho… odložil. Zlatíčko, vyčmuchej ho.', k: 'find:snubak', c: 1, o: 'Najdi snubák', r: 900, xp: 500 },
  { id: 'parky1', who: 'parky2', w: 'Párkař Lojza', i: '🌭', lv: 2, t: 'Reklama na čtyřech', say: 'Hele, předveďte ten váš cirkus pár lidem. Kdo vidí čokla na zadních, dostane hlad.', k: 'trick', c: 5, o: 'Předveď trik lidem', r: 300, xp: 150 },
  { id: 'parky2', who: 'parky2', w: 'Párkař Lojza', i: '🌭', lv: 5, need: 'parky1', t: 'Velkej apetit', say: 'Vsadil jsem se, že mi sníte celej kotel. Vykrmte psa, až se bude kolíbat.', k: 'fat', c: 1, o: 'Vykrm psa, až se kolíbá', r: 500, xp: 260 },
  { id: 'punk1', who: 'voditka', w: 'Punkáč Ščur', i: '🪢', lv: 2, t: 'Crash test', say: 'Testuju nosnost. Nech se párkrát vláčet po břiše a řekni mi, co povolilo dřív, vodítko, nebo ty.', k: 'drag', c: 5, o: 'Nech se strhnout na břicho', r: 350, xp: 170, gift: 'guma' },
  { id: 'punk2', who: 'voditka', w: 'Punkáč Ščur', i: '🪢', lv: 6, need: 'punk1', t: 'Mumie', say: 'Potřebuju fotku na obal. Zamotej se do vodítka, až z tebe bude mumie. Dvakrát, jednou to vyfotím blbě.', k: 'zamotat', c: 2, o: 'Zamotej páníčka do vodítka', r: 600, xp: 320 },
  { id: 'joga1', who: 'joga', w: 'Lektorka Světlana', i: '🧘', lv: 3, t: 'Mops v energetickým poli', say: 'Ten mops nám saje čakry. A nohy. Odveďte ho a setřeste, prosím. Namasté.', k: 'mops', c: 2, o: 'Setřes mopse z nohy', r: 400, xp: 200 },
  { id: 'joga2', who: 'joga', w: 'Lektorka Světlana', i: '🧘', lv: 8, need: 'joga1', t: 'Smečka uvnitř nás', say: 'Štěkot otevřel holkám třetí oko. Potřebujeme pokračovací kurz.', k: 'joga', c: 9, o: 'Přidej cvičenky do smečky', r: 900, xp: 450 },
  { id: 'socha1', who: 'statue', w: 'Zlatej Zdeněk', i: '🗽', lv: 3, t: 'Konkurence', say: 'Tiše. Já se nehejbu. Označkujte každej strom v okolí, ať mi sem nelezou mimové.', k: 'mark', c: 14, o: 'Označkuj stromy', r: 380, xp: 210 },
  { id: 'socha2', who: 'statue', w: 'Zlatej Zdeněk', i: '🗽', lv: 9, need: 'socha1', t: 'Pravý zlato', say: 'Ta barva už je sprej za čtyřicet. Seženete mi něco opravdu zlatýho?', k: 'gold', c: 1, o: 'Najdi zlatou verzi čehokoliv', r: 1500, xp: 700 },
  { id: 'dira1', who: 'work', w: 'Karel z čety', i: '🚧', lv: 2, t: 'Školení BOZP', say: 'Potřebuju do papírů tři pracovní úrazy. Spadněte nám do tý díry, my to jistíme odsud.', k: 'dira', c: 3, o: 'Spadni do díry', r: 330, xp: 170 },
  { id: 'dira2', who: 'work', w: 'Karel z čety', i: '🚧', lv: 6, need: 'dira1', t: 'Nářadí', say: 'Máme jednu lopatu na pět lidí. Najděte lopatičku, to nás posune.', k: 'find:lopatka', c: 1, o: 'Najdi lopatičku na písku', r: 600, xp: 300 },
  { id: 'dira3', who: 'work', w: 'Karel z čety', i: '🚧', lv: 8, need: 'dira2', t: 'Konkurenční díra', say: 'Slyšel jsem, že kopeš taky. Ukaž mi pár děr, ale ať v nich někdo je. Jinak je to jen jáma.', k: 'past', c: 4, o: 'Chyť lidi do pasti', r: 850, xp: 420 },
  { id: 'cop1', tel: 1, w: 'Strážník Vomáčka', i: '👮', lv: 4, t: 'Čistá louka', say: 'Tady keř. Pardon, tady strážník. Za každej sáček vám odpustím jednu pokutu.', k: 'sacek', c: 6, o: 'Ukliď po psovi', r: 450, xp: 240 },
  { id: 'cop2', tel: 1, w: 'Strážník Vomáčka', i: '👮', lv: 9, need: 'cop1', t: 'Důkazní materiál', say: 'U boudy se povalujou jehly. Já tam nemůžu, píchá mě v zádech.', k: 'jehla', c: 6, o: 'Posbírej stříkačky', r: 900, xp: 480 },
  { id: 'fet1', tel: 1, w: 'Pepa s Rudou', i: '💉', lv: 6, t: 'Prozvoň nás', say: 'Čau, tady Pepa. Máme žízeň. Přines pivo a dneska nepícháme, slibujem. Ruda má překřížený prsty.', k: 'fetbeer', c: 3, o: 'Dej feťákům pivo', r: 550, xp: 300 },
  { id: 'fet2', tel: 1, w: 'Pepa s Rudou', i: '💉', lv: 11, need: 'fet1', t: 'Barevnej svět', say: 'Potřebujem recenzi. Kolik barev jsi slyšel? Zkus to ještě párkrát a napiš.', k: 'trip', c: 4, o: 'Přežij píchanec', r: 1200, xp: 600 },
  { id: 'nikca1', tel: 1, w: 'Influencerka Nikča', i: '🤳', lv: 5, t: 'Virál', say: 'Ahojky! Potřebuju kuželky z lidí, aspoň tři najednou. Lajky dělíme napůl, teda ne.', k: 'domino', c: 3, o: 'Poraz tři lidi v řadě', r: 600, xp: 300 },
  { id: 'nikca2', tel: 1, w: 'Influencerka Nikča', i: '🤳', lv: 10, need: 'nikca1', t: 'Nadzvukovej řízek', say: 'Teď chci sprint. Šest tlapek v rytmu za sebou a já to dám na profil.', k: 'sonic', c: 4, o: 'Dej plný kombo tlapek', r: 1000, xp: 520 },
  { id: 'vasek1', tel: 1, w: 'Kurýr Vašek', i: '🛵', lv: 7, t: 'Brzdy na dobírku', say: 'Brzdy mi dojdou ve čtvrtek. Do tý doby mě prosím zastavujte vlastním tělem.', k: 'skutr', c: 3, o: 'Zastav kurýra tělem', r: 700, xp: 360 },
  { id: 'steve1', who: 'tour', w: 'Průvodce Steve', i: '🎩', lv: 4, t: 'Real Czech experience', say: 'Hello! My group want authentic pub. You clink, they walk. Very easy. I stay here, I am tired.', k: 'tourpub', c: 5, o: 'Doveď turisty do hospody', r: 800, xp: 400 },
  { id: 'steve2', who: 'tour', w: 'Průvodce Steve', i: '🎩', lv: 10, need: 'steve1', t: 'Souvenir', say: 'They love old beer glass. From eighty seven. With original dirt, yes?', k: 'find:pullitr', c: 1, o: 'Najdi půllitr z roku 1987', r: 1100, xp: 550 },
  { id: 'fanda1', who: 'bookie', w: 'Bookmaker Fanda', i: '🏆', lv: 4, t: 'Série', say: 'Lidi už na tebe nechtěj sázet. Vyhraj třikrát a zase budou. Proti tobě.', k: 'liga', c: 3, o: 'Vyhraj v Psí lize', r: 600, xp: 320 },
  { id: 'fanda2', who: 'bookie', w: 'Bookmaker Fanda', i: '🏆', lv: 12, need: 'fanda1', t: 'Vysoká hra', say: 'Sázka dvě stě padesát, žádný drobný. Dvakrát. Pak ti ukážu, kde mám trezor.', k: 'liga250', c: 2, o: 'Vyhraj se sázkou 250 Kč', r: 1800, xp: 900 },
  { id: 'beda1', who: 'grill', w: 'Griloň Béďa', i: '🔥', lv: 5, t: 'Kontrola kvality', say: 'Nikdo mi nekrade steaky. To je urážka. Ukradněte aspoň tři, ať vím, že jsou dobrý.', k: 'steak', c: 3, o: 'Ukradni steak z grilu', r: 550, xp: 280 },
  { id: 'milan1', who: 'parky', w: 'Štamgast Milan', i: '🍺', lv: 6, t: 'Na zdraví', say: 'Slyšíš to? Ticho. To je špatně. Cinkej, co ti ruka stačí.', k: 'cink', c: 15, o: 'Cinkni půllitrem', r: 500, xp: 260 },
  { id: 'milan2', who: 'parky', w: 'Štamgast Milan', i: '🍺', lv: 9, need: 'milan1', t: 'Zajíc na smetaně', say: 'Kuchař brečí, nemá zajíce. Tři by ho utěšili.', k: 'zajic', c: 3, o: 'Dones zajíce do hospody', r: 1300, xp: 650 },
  { id: 'milan3', who: 'parky', w: 'Štamgast Milan', i: '🍺', lv: 13, need: 'milan2', t: 'Zlatej zajíc', say: 'Děda říkal, že tu běhá zlatej. Dědovi nikdo nevěřil. Proto pil.', k: 'zlatyzajic', c: 1, o: 'Chyť zlatýho zajíce', r: 4000, xp: 1800 },
  { id: 'milan4', who: 'parky', w: 'Štamgast Milan', i: '🍺', lv: 8, t: 'Protéza', say: 'Děda Standa kejchnul a protéza letěla. Bez ní objednává jen kaši.', k: 'find:protez', c: 1, o: 'Najdi zubní protézu', r: 800, xp: 420 }
];
export const DAILY = [
  ['nalez', 'Vykopej %n věcí', 6, 11], ['sacek', 'Ukliď %n× po psovi', 3, 5], ['mark', 'Označkuj %n stromů', 10, 18], ['recall', 'Přivolej psa cinknutím %n×', 3, 5], ['zajic', 'Dones do hospody %n zajíce', 1, 2], ['liga', 'Vyhraj %n zápasy v Psí lize', 2, 3], ['hit', 'Poraz %n lidí', 14, 28], ['sonic', 'Dej %n× plný kombo tlapek', 2, 3], ['trick', 'Předveď trik %n lidem', 4, 8], ['jehla', 'Seber %n stříkačky', 3, 4], ['fetrun', 'Zažeň feťáky %n×', 2, 3], ['mops', 'Setřes mopse %n×', 1, 2], ['rar2', 'Vykopej %n vzácný věci', 1, 2], ['cink', 'Cinkni %n×', 10, 18], ['drag', 'Nech se %n× vláčet po břiše', 4, 7], ['krade', 'Ukradni %n× jídlo', 2, 3], ['joga', 'Přidej %n cvičenky do smečky', 3, 6], ['tourpub', 'Doveď %n turisty do hospody', 3, 5], ['past', 'Chyť %n lidi do pasti', 2, 4], ['loup', 'Ukradni lidem %n věci', 3, 5], ['hod', 'Hoď psem %n×', 3, 6], ['cart', 'Sraz vozejkem %n lidí', 6, 12], ['hod25', 'Hoď psem 25 metrů, %n×', 1, 2], ['stomp', 'Skoč %n× někomu na hlavu', 5, 9]
];
export const RANK = ['Štěně', 'Čokl', 'Ořech', 'Toulavej', 'Podvraťák', 'Čmuchal', 'Hrabal', 'Rafan', 'Postrach holubů', 'Vlčák', 'Rváč z louky', 'Kápo hřiště', 'Noční můra kurýrů', 'Buřtovej baron', 'Alfa', 'Vládce kopce', 'Žižkovskej zabiják', 'Hrabě Hrabal', 'Pán vodítek', 'Legenda Žižkova'];
export const xpFor = l => Math.round(70 * (l - 1) * (l - 1) * 1.05 + 90 * (l - 1)); // total XP needed for level l
export const lvlOf = x => { let l = 1; while (l < 40 && x >= xpFor(l + 1)) l++; return l; };
export const LOCK = { flexi: 2, guma: 3, burt: 4, buty: 5, wapka: 6, svetylka: 7, hovno: 8, hadice: 9, knedlik: 11, kotva: 12, raketa: 13, bluetooth: 14, papir: 16 };
export const UPLOCK = [1, 6, 12];
export const ALFALV = { gril: 5, krepelka: 10, sef: 15 };
export const BIZ = [
  { id: 'parky2', n: 'Stánek Párky u louky', i: '🌭', p: 4000, lv: 6, inc: 6 }, { id: 'parky', n: 'Párky u Milana', i: '🌭', p: 7000, lv: 8, inc: 10 }, { id: 'voditka', n: 'Vodítka a kanóny', i: '🪢', p: 12000, lv: 10, inc: 17 }, { id: 'liga', n: 'Psí liga', i: '🏆', p: 22000, lv: 13, inc: 31 }, { id: 'hospoda', n: 'Hospoda Parukářka', i: '🍺', p: 80000, lv: 15, inc: 110, tags: 3 }
];
export const CAPH = 12; // hours of income kept while away
export const ACH = [
  ['a_hod', '🥏', 'Kladivář', 'Hoď psem 60 metrů', 'hod', 60, 1500], ['a_cart', '🛒', 'Nákupní horečka', 'Sraz vozejkem 40 lidí', 'n:cart', 40, 1200], // id, icon, name, text, state key, goal, reward
  ['a_n10', '🐾', 'Hrabal', 'Vykopej 10 věcí', 'n:nalez', 10, 200], ['a_n50', '⛏️', 'Bagr', 'Vykopej 50 věcí', 'n:nalez', 50, 1000], ['a_n200', '🚜', 'Povrchový důl', 'Vykopej 200 věcí', 'n:nalez', 200, 5000], ['a_k10', '📖', 'Sběratel', '10 různejch nálezů', 'kinds', 10, 300], ['a_k30', '🏛️', 'Muzeum', '30 různejch nálezů', 'kinds', 30, 3000], ['a_r4', '👑', 'Legenda', 'Najdi legendu', 'n:rar4', 1, 2500], ['a_gold', '✨', 'Zlatokop', '3 zlatý nálezy', 'n:gold', 3, 2500],
  ['a_drag', '🛝', 'Skluzavka', '25× na břiše', 'n:drag', 25, 700], ['a_mark', '💦', 'Pán lesa', 'Označkuj 60 stromů', 'n:mark', 60, 900], ['a_sac', '🛍️', 'Zelenej pas', 'Ukliď 25×', 'n:sacek', 25, 900], ['a_hit', '🎳', 'Bowling', 'Poraz 150 lidí', 'n:hit', 150, 1500], ['a_dom', '🁢', 'Domino', '15× tři v řadě', 'n:domino', 15, 1200], ['a_trip', '🍄', 'Cestovatel', '10 píchanců', 'n:trip', 10, 800], ['a_liga', '🏆', 'Mistr ligy', 'Poraz všech 8', 'lg', 8, 4000], ['a_tag', '🏅', 'Alfa samec', 'Všechny tři známky', 'tags', 3, 3000], ['a_son', '⚡', 'Nadzvukovej', '20× plný kombo', 'n:sonic', 20, 1200], ['a_zaj', '🐇', 'Myslivec', '15 zajíců', 'n:zajic', 15, 2000], ['a_cin', '🥂', 'Zvoník od piva', 'Cinkni 100×', 'n:cink', 100, 700], ['a_ball', '🥟', 'Knedlíkárna', '10 kutálejících se lidí', 'n:ball', 10, 1800], ['a_str', '📅', 'Pravidelnej pes', '5 dní v řadě', 'streak', 5, 3000]
];
