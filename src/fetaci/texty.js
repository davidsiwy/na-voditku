// Everything the two men in the woods say, and the six aunts their sandwiches are named after.
// Order matters: the number of an aunt travels over the network and sits in saves.
export const TETY = ['jarmila', 'miluska', 'olga', 'zdena', 'vlasta', 'libuse'];
export const cislo = id => TETY.indexOf(id) + 1;
export const TX = {
  // Pepa when he offers the tray: which aunt it was, never what it does
  nabidka: {
    jarmila: ['Chlebíček? Teta Jarmila.', 'Jarmila. Ta byla jak pírko.'],
    miluska: ['Chlebíček? Teta Miluška.', 'Miluška. Drobná ženská.'],
    olga: ['Chlebíček? Teta Olga.', 'Olga. Ta všude chodila pozdě.'],
    zdena: ['Chlebíček? Teta Zdena.', 'Zdena. Ta to měla obráceně.'],
    vlasta: ['Chlebíček? Teta Vlasta.', 'Vlasta. Ta se každýho držela.'],
    libuse: ['Chlebíček? Teta Libuše.', 'Libuše. Ta měla ráda pejsky.'],
  },
  vzal: ['Prosím vás, kůrky vracejte.', 'Teta bude mít radost.', 'Je to od včerejška. Od nějakýho.'],
  vzalR: ['Jednou jsem ho taky jed.', 'Já už nesmím.', 'Rudo, mlč. Jezte.'],
  odmitl: ['Nevadí. My se nevnucujeme.', 'Tak zas příště.', 'Já bych ho taky nejed.'],
  kraj: ['Dál nechodíme. Tam je slunce.', 'My jsme lesní.', 'Tam venku je Ruda alergickej.'],
  stekot: ['Prosím vás, my máme jen tác.', 'Rudo, stoupni si za mě.'],
  utek: ['Tak my půjdem. Děkujeme.', 'Omlouváme se za vyrušení.'],
  spadl: ['To nic. To se opráší.', 'Chlebíčky! Rudo, foukej na to.'],
  pivo: ['Pane, vy jste člověk.', 'To jsme vám dlužní, pane.', 'Rudo, nech mi taky.'],
  chytil: ['Povinný očkování psů. Jen moment.', 'Rudo, drž. Já hledám brejle.'],
  vedle: ['Pepo, to jsem byl já.', 'Tak Ruda je taky očkovanej.'],
  trefil: ['Hotovo. Ani to neštíplo.', 'Příště až za rok. Nebo zejtra.'],
  svazani: ['Takhle jsme s tetou tancovali.', 'Pepo, to je tvoje ruka?'],
  pujcka: ['Tohle jsme si půjčili. Vrátíme.', 'Teta taky pořád něco půjčovala.'],
  ockovani: ['A co povinný očkování psů?', 'Pes očkovanej je? Papíry máte?'],
  ockovan: ['Hodnej. Ani necuknul.', 'Tady máte třicet na bonbon.'],
  kamosi: 'Ode dneška máte u nás kafe.',
  kafe: ['Bez cukru. Cukr jsme prodali.', 'Pomalu. Je z termosky po tetě.'],
  // how the two in trouble comment on it: calmly, about something else
  leti: ['Pane, spadla vám peněženka.', 'Nahoře fouká, co?'],
};
