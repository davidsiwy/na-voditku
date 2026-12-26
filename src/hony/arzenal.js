// EVERY GUN IN ONE PLACE. A new one calls pridej() at the top of its own module and nothing else has to know about it: the crates, the
// icons over the thumb, the stars, the robot owner and the bar "how much is missing" read this list.
//   i icon, n name, kc price of the gun (for a dropped one only the base of its stars), isl island where its crate stands ('' = all of them),
//   drop: which boss leaves it (then it is never sold, the crate appears once it is owned and sells stars), pes: what the dog gets with it,
//   mesh(q): the model as in hony/zbrane.js, blizko: works within these metres (the robot owner chooses by it), daleko: not closer than this
export const ARZ = {};
export const pridej = (id, o) => (ARZ[id] = { id, isl: '', kc: 0, blizko: 40, daleko: 0, ...o });
pridej('parkomat', { i: '🌭', n: 'Párkomat', kc: 600, mam: 1 });
pridej('okurkovnice', { i: '🥒', n: 'Okurkovnice', kc: 400, blizko: 16 });
pridej('knedlomet', { i: '🥟', n: 'Knedlomet', kc: 2000 });
pridej('utopenec', { i: '🚀', n: 'Utopenec', kc: 7000, daleko: 6 });
export const RADA = () => Object.keys(ARZ);
export const cenaZb = k => ARZ[k]?.kc || 0;
export const uroven = (g, k) => (g.md('hony').up || {})[k] || 0;
// three stars, each dearer than the one before
export const cenaUp = (g, k) => (uroven(g, k) < 3 ? Math.round((cenaZb(k) * [0.5, 1, 1.5][uroven(g, k)]) / 50) * 50 : 0);
export const silaZb = (g, k) => 1 + uroven(g, k) * 0.25;
// what to sell next: the cheapest that is not his yet and is sold here or was sold before
export const dalsi = (g, isl) =>
  RADA()
    .filter(k => !g.hasWeapon(k) && !ARZ[k].drop && ARZ[k].kc && (!ARZ[k].isl || ARZ[k].isl === isl))
    .sort((a, b) => ARZ[a].kc - ARZ[b].kc)[0];

// STATES. A hit may carry a name: g.hony.zasah(n, { dmg, stav: 'beton', ... }) and on the host STAV.beton(g, n, m) decides what it does.
export const STAV = {};
// multipliers of damage, host only: (g, n, m) => number. m.st = name of the state, m.id = gun
export const NASOB = [];
// called on the host when somebody of the beasts dies: (g, n, m)
export const SMRT = [];
// what a beaten boss left: lasting things are read from here, old saves have them too
export const porazen = (g, k) => !!(g.md('hony').bos || {})[k];
