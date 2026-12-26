// All creatures are data. Any module may add its own one in init: g.defPotvora('tenista', { ...spec }).
//
// spec:
//   n        name, Czech, first letter capital
//   cls      'S' dog's mouth (30 hp) | 'M' owner's arms (90) | 'L' both drag it (250) | 'XL' cart (600)
//   hp kg v  health, weight in kg, price in Kč (golden x5, giant x2.5 and heavier, dressed-up x4)
//   r h top  radius, height, height of the top above the bone 'head' (bubbles), metres
//   isl reg  islands ['park'], regions of the park where the dog digs it up (letters l s v k p, see play.js region)
//   od       how many beaten creatures it takes before this one appears
//   time     seconds after which it has had enough and leaves
//   pitch    voice, lines { ven, zlost, au, utek, konec ... } arrays of Czech lines (at most seven words, may be missing)
//   suit     { n: name of the dressed-up version, one: 15 (1 in 15), hat(b) builds the hat on a player's head }
//   build(b) builds the body with Builder from kit.js. Bones with a meaning: head, jaw, eyeL eyeR (b.eye), pink (weak spot),
//            d1 d2 d3 (wounds, appear by themselves), b.suit = 1 for the dressed-up version, b.gold handled by itself
//   pose(m, F, dt, g)   writes the pose every frame (m.r turn, m.o move, m.s scale of a bone), F.s = state, F.sT = seconds in it
//   enter: { state(F, g) {} }     once on every phone when a state starts: sounds, dust
//   host: { state(F, dt, g) {} }  the brain, only on the phone that simulates the park; change state with F.go('state', { data })
//   tick(F, dt, g)      every frame on every phone
//   hit(F, o, g)        on the phone of whoever hit it: return { d: damage, w: 'pink' | 'back' | 'clang' | 'nic' } or nothing for the usual rules
//   open(F)             is the weak spot within reach right now?
//   onHit(F, m, by, g)  host: the answer to a blow
//   bite: { can(F, e), at(F, e, out), hold(F, e, dt) } what the dog's teeth do, see boj.js
//   strike(F, e, g)     runs for every body on its own phone while the creature attacks: return { vx, vz } when it hit him
//   act(F, e, g), bot(F, e, dt, g)   own context action and own robot partner, otherwise the usual ones
// Common states: ven (comes out), zlost (gets angry), toc (dizzy), leti (flies), krade, utek, dolu (leaves), konec (beaten).
export const POT = {};
export const CLS = {
  S: { hp: 30, kg: 9 },
  M: { hp: 90, kg: 45 },
  L: { hp: 250, kg: 140 },
  XL: { hp: 600, kg: 420 },
};
export function def(key, S) {
  const c = CLS[S.cls || 'S'];
  POT[key] = {
    key,
    cls: 'S',
    hp: c.hp,
    kg: c.kg,
    v: 100,
    r: 0.4,
    h: 1,
    isl: ['park'],
    reg: 'lsvkp',
    od: 0,
    time: 45,
    pitch: 0.8,
    main: 'hon',
    lines: {},
    ...S,
  };
  return POT[key];
}
