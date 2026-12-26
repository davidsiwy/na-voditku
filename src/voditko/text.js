// Every word the leash part can say, in one place. Czech, at most seven words, calm.
// The body jokes first, the line comes about 600 ms later, and each line is used at most once in ten minutes.
export const TXT = {
  // the context button
  hold: 'DRŽET',
  heave: 'RUP',
  dive: 'CHYTIT',
  denyB: 'NEZNÁM HO',
  bite: 'UKOUSNOUT',
  sling: 'VYSTŘELIT',
  // tied up
  tied: ['Já tady jenom čekám.', 'Mohl byste to povolit o dírku?', 'V šest mám zubaře.', 'Nespěchejte, já mám čas.', 'Tohle mi manželka nebude věřit.', 'Dejchat zatím můžu, děkuju.'],
  // the queue in front of the owner
  queue: ['To je váš pes?', 'Prosím vás, ten pán patří k vám?', 'Dobrý den, kdo tady venčí?', 'Nechci rušit. Hledám majitele.', 'Prý se mám obrátit na vás.'],
  deny: ['Toho pána neznám.', 'Já psa nemám.', 'Vodítko? To nosím jen tak.'],
  sorry: ['Aha. Tak promiňte.', 'Tak nic. Hezký den.', 'To se omlouvám, spletl jsem se.'],
  known: ['Ale on vás zná.', 'A přitom má vaše oči.', 'Tak to bude dražší.'],
};

const used = new Map();
// a line that has not been heard for ten minutes, or null (silence is fine)
export function line(g, list) {
  const free = list.filter(l => !(g.time - (used.get(l) ?? -1e9) < 600));
  if (!free.length) return null;
  const l = free[Math.floor(Math.random() * free.length)];
  used.set(l, g.time);
  return l;
}
// says it a moment after the fall, only sometimes
export function say(g, e, list, { after = 600, chance = 0.4, force = 1 } = {}) {
  if (Math.random() > chance) return;
  const l = line(g, list);
  if (!l) return;
  setTimeout(() => {
    if (!e.a) return;
    const sex = e.def && e.def.sex;
    if (e.say) e.say(l, { force });
    else g.bubble(e, l, { force, pitch: sex === 'f' ? 1.35 : e.kind === 'dog' ? 0.7 : 0.9 });
  }, after);
}
