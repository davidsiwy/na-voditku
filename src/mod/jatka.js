// Runs what the bosses of Vyhlídka leave lying around: bales, popcorn, graves (bosove/vyhlidka.js).
import { DELKA, veciStep, veciPryc, strcBalik } from '../bosove/vyhlidka.js';
import { HAVET } from './hony.js';
export default {
  id: 'jatka',
  order: 69, // after bosove
  init() {
    const d = DELKA();
    for (const k in d) HAVET[k].fin = d[k];
  },
  leave: () => veciPryc(),
  step: (g, dt) => veciStep(dt),
  msg: { strk: (g, m) => strcBalik(g, m) },
};
