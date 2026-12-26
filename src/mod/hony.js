// The heart of the game: something bursts out of the ground and goes for you, you shoot it, it pays, you buy a bigger gun, bigger things come.
// Packs live on the host of the park. Every phone shoots its own shots and pays its own kills.
import * as T from 'three';
import { V3, clamp, wrap, dampA, damp } from '../actors.js';
import { toGeo, lin } from '../lp.js';
import { every, fx } from '../audio.js';
import { hurtPlayer, downed } from '../potvory/hraci.js';
import { flat } from '../zbrane/modely.js';
import { WEAPONS } from '../zbrane/jadro.js';
import { guns, MODEL, PRICE, NAME, uroven, cenaUp } from '../hony/zbrane.js';
import { ARZ, STAV, NASOB, SMRT } from '../hony/arzenal.js';
import { foodIn } from '../munice/vrh.js';
import { item } from '../bits.js';
import { pustVse } from './triky.js';
import { PRO, PSI } from './zuby.js';
import { BASE } from '../game.js';
import { TED } from '../ostrovy.js';
import { bum } from '../hony/zvuk.js';

const hyp = Math.hypot,
  rnd = (a, b) => a + Math.random() * (b - a),
  pick = a => a[Math.floor(Math.random() * a.length)],
  r2 = v => Math.round(v * 100) / 100;

// ---------- who comes ----------
// b breed, o changes of its shape, hp, kc = what it pays, v = speed, ai, zv = voice
export const HAVET = {
  mops: { n: 'Mops', b: 'mops', o: {}, hp: 26, kc: 12, v: 6.4, ai: 'noha', zv: 'tr' },
  krysa: { n: 'Krysa', b: 'jezevcik', o: { collar: null, l: 0.34, h: 0.1, r: 0.07, hip: 0.075, hd: 0.62, sn: 1.3, ear: 'fold', tail: 'thin', c: 0x6b6560, belly: 0xa89a90, mask: 0x7d746c, earc: 0xd98a80, eye: 0.8, leg: 0.018 }, hp: 16, kc: 6, v: 7.2, ai: 'kous', zv: 'pisk' },
  kanec: { n: 'Kanec', b: 'cane', o: { collar: null, kly: 1, l: 0.95, h: 0.5, r: 0.33, hip: 0.22, hd: 1.75, sn: 1.25, ear: 'point', tail: 'thin', c: 0x3d2f26, belly: 0x55433a, mask: 0x8a5f52, earc: 0x2a201a, chest: 0x3d2f26, eye: 0.6, leg: 0.05, neck: 0.35 }, hp: 240, kc: 90, v: 9.5, ai: 'beran', zv: 'chro' },
  koza: { n: 'Koza', b: 'pudl', o: { collar: null, rohy: 1, l: 0.58, h: 0.5, r: 0.17, hip: 0.14, hd: 1.0, sn: 1.15, ear: 'flop', tail: 'up', c: 0xe8e4da, belly: 0xf4f2ec, mask: 0xd6cfc0, earc: 0xc9bda8, puff: 0, leg: 0.032 }, hp: 85, kc: 35, v: 8, ai: 'beran', zv: 'mek' },
  jezevec: { n: 'Jezevčík', b: 'jezevcik', o: { collar: null, l: 0.72, h: 0.13, c: 0x8a4a22, belly: 0xb87440 }, hp: 24, kc: 10, v: 6.9, ai: 'kous', zv: 'pisk' },
  vlk: { n: 'Vlk', b: 'vlcak', o: { collar: null, c: 0x70757c, belly: 0xb9bcc0, mask: 0x4a4e55, saddle: 0x4a4e55, earc: 0x3a3d43 }, hp: 38, kc: 26, v: 7.6, ai: 'kous', zv: 'chro' },
  zajda: { n: 'Zajíc', b: 'jack', o: { collar: null, l: 0.24, h: 0.16, r: 0.085, hip: 0.105, hd: 0.8, sn: 0.42, ear: 'hare', tail: 'stub', c: 0x9a774e, belly: 0xeadfc9, mask: 0xa8855a, earc: 0x8a6842, patch: null, eye: 1.5, leg: 0.024, neck: 0.5 }, hp: 22, kc: 14, v: 6, ai: 'skok', sk: 1.3, zv: 'pisk' },
  vrana: { n: 'Vrána', b: 'mops', o: { seed: 6 }, hp: 6, kc: 15, v: 7, ai: 'vrana', zv: 'kra' },
  dvojnice: { n: 'Dvojnice', b: 'vlcak', o: { l: 1.6, h: 1.1, r: 0.45, hip: 0.36, hd: 2.7, c: 0x8d929a, belly: 0xe8eaec, mask: 0x3a3d43, saddle: 0x3a3d43, leg: 0.09 }, hp: 6, kc: 5, v: 8, ai: 'skok', sk: 2.6, zv: 'chro' },
  hnizdo: { n: 'Hnízdo', b: 'mops', o: { seed: 5 }, hp: 260, kc: 120, v: 0, ai: 'nic', zv: 'zem' },
  mopsak: { n: 'Pan Mops', b: 'mops', o: { l: 1.5, h: 0.8, r: 0.62, hip: 0.55, hd: 3.9, leg: 0.12 }, hp: 2000, kc: 1800, v: 6, ai: 'skok', sk: 4.2, R: 3.2, rodi: 'mops', zv: 'chro', boss: 1 },
  usak: { n: 'Ušák', b: 'jack', o: { collar: null, l: 1.0, h: 0.8, r: 0.45, hip: 0.6, hd: 3.4, sn: 0.42, ear: 'hare', tail: 'stub', c: 0xd8d2c6, belly: 0xffffff, mask: 0xd8d2c6, earc: 0xd99a94, patch: null, eye: 1.3, leg: 0.11, neck: 0.5 }, hp: 1700, kc: 1500, v: 8, ai: 'skok', sk: 6.5, R: 3, rodi: 'zajda', zv: 'pisk', boss: 1 },
  vlak: { n: 'Jezevčík Vlak', b: 'jezevcik', o: { l: 5.2, h: 0.5, r: 0.42, hip: 0.4, hd: 2.6, leg: 0.1, c: 0x7a3d1a, belly: 0xb87440 }, hp: 1800, kc: 1500, v: 12, ai: 'beran', zv: 'pisk', boss: 1 },
  kozel: { n: 'Kozel Karel', b: 'pudl', o: { collar: null, rohy: 1, l: 1.3, h: 1.0, r: 0.45, hip: 0.36, hd: 2.7, sn: 1.15, ear: 'flop', tail: 'up', c: 0x3a3634, belly: 0x5a5450, mask: 0x2c2826, earc: 0x2c2826, puff: 0, leg: 0.085 }, hp: 1700, kc: 1400, v: 12.5, ai: 'beran', zv: 'mek', boss: 1 },
  vlcice: { n: 'Vlčice Věra', b: 'vlcak', o: { l: 1.6, h: 1.1, r: 0.45, hip: 0.36, hd: 2.7, c: 0x8d929a, belly: 0xe8eaec, mask: 0x3a3d43, saddle: 0x3a3d43, leg: 0.09 }, hp: 1800, kc: 1600, v: 9, ai: 'skok', sk: 2.6, R: 2.6, rodi: 'vlk', zv: 'chro', boss: 1 },
  kral: { n: 'Krysí král', b: 'jezevcik', o: { l: 1.5, h: 0.5, r: 0.46, hip: 0.5, hd: 3.4, sn: 1.3, ear: 'fold', tail: 'thin', collar: 0xf2c21c, c: 0x4c4744, belly: 0x8a7d74, mask: 0x5d5550, earc: 0xd98a80, eye: 0.8, leg: 0.08 }, hp: 1900, kc: 1700, v: 7, ai: 'skok', sk: 2.2, R: 2.6, rodi: 'krysa', zv: 'pisk', boss: 1 },
  // ---- Vista: whoever comes out of the woods around the resort
  krtek: { n: 'Krtek', b: 'jezevcik', o: { collar: null, l: 0.38, h: 0.09, r: 0.13, hip: 0.11, hd: 0.78, sn: 1.5, ear: 'fold', tail: 'stub', c: 0x2b2a30, belly: 0x3d3a42, mask: 0x3a3438, earc: 0x2b2a30, eye: 0.45, leg: 0.026 }, hp: 24, kc: 14, v: 5.6, ai: 'skok', sk: 0.9, zv: 'pisk' },
  kuna: { n: 'Kuna', b: 'jezevcik', o: { collar: null, l: 0.64, h: 0.17, r: 0.09, hip: 0.085, hd: 0.74, sn: 0.9, ear: 'point', tail: 'bush', c: 0x5a3a22, belly: 0xf3e8c9, mask: 0x6a4628, earc: 0xf3e8c9, chest: 0xf3e8c9, leg: 0.022 }, hp: 40, kc: 24, v: 7.8, ai: 'kous', zv: 'pisk' },
  veverka: { n: 'Veverka', b: 'jack', o: { collar: null, l: 0.26, h: 0.17, r: 0.085, hip: 0.1, hd: 0.8, sn: 0.5, ear: 'point', tail: 'bush', c: 0xb4532a, belly: 0xf6ead6, mask: 0xb4532a, earc: 0x7a3418, patch: null, eye: 1.4, leg: 0.022 }, hp: 24, kc: 17, v: 6.4, ai: 'skok', sk: 1.7, zv: 'pisk' },
  liska: { n: 'Liška', b: 'vlcak', o: { collar: null, l: 0.62, h: 0.38, r: 0.13, hip: 0.11, hd: 0.92, sn: 1.15, tail: 'bush', c: 0xd2622a, belly: 0xf8f1e4, mask: 0xf8f1e4, saddle: 0xc2541f, earc: 0x2a1c14, leg: 0.026 }, hp: 52, kc: 32, v: 8, ai: 'kous', zv: 'pisk' },
  srnec: { n: 'Srnec', b: 'pudl', o: { collar: null, rohy: 1, l: 0.78, h: 0.72, r: 0.18, hip: 0.15, hd: 0.98, sn: 1.05, ear: 'point', tail: 'stub', c: 0x9a6238, belly: 0xdcbc90, mask: 0x8a5630, earc: 0xdcbc90, puff: 0, leg: 0.03 }, hp: 100, kc: 46, v: 9, ai: 'beran', zv: 'mek' },
  bobr: { n: 'Bobr', b: 'mops', o: { collar: null, l: 0.52, h: 0.17, r: 0.21, hip: 0.19, hd: 1.05, tail: 'thin', c: 0x5a3c24, belly: 0x7a5636, mask: 0x4a3020, earc: 0x3a2618, leg: 0.045 }, hp: 95, kc: 42, v: 6, ai: 'kous', zv: 'tr' },
  kunak: { n: 'Kuna Kabel', b: 'jezevcik', o: { collar: null, l: 1.9, h: 0.62, r: 0.36, hip: 0.34, hd: 2.7, sn: 0.95, ear: 'point', tail: 'bush', c: 0x5a3a22, belly: 0xf3e8c9, mask: 0x6a4628, earc: 0xf3e8c9, chest: 0xf3e8c9, leg: 0.08 }, hp: 1700, kc: 1700, v: 9, ai: 'skok', sk: 2.4, R: 2.6, rodi: 'kuna', zv: 'pisk', boss: 1, trik: 'kral' },
  srnak: { n: 'Srnec Volej', b: 'pudl', o: { collar: null, rohy: 1, l: 1.6, h: 1.45, r: 0.42, hip: 0.34, hd: 2.4, sn: 1.05, ear: 'point', tail: 'stub', c: 0x9a6238, belly: 0xdcbc90, mask: 0x8a5630, earc: 0xdcbc90, puff: 0, leg: 0.075 }, hp: 1700, kc: 1700, v: 13, ai: 'beran', zv: 'mek', boss: 1, trik: 'podani' },
  krtak: { n: 'Krtek Osmnáctka', b: 'jezevcik', o: { collar: null, l: 1.3, h: 0.5, r: 0.62, hip: 0.55, hd: 3.4, sn: 1.6, ear: 'fold', tail: 'stub', c: 0x2b2a30, belly: 0x3d3a42, mask: 0x3a3438, earc: 0x2b2a30, eye: 0.5, leg: 0.12 }, hp: 1700, kc: 1700, v: 7, ai: 'skok', sk: 2.6, R: 2.8, rodi: 'krtek', zv: 'chro', boss: 1, trik: 'usak' },
  liskac: { n: 'Liška Burgunda', b: 'vlcak', o: { collar: null, l: 1.5, h: 0.95, r: 0.4, hip: 0.34, hd: 2.6, sn: 1.15, tail: 'bush', c: 0xd2622a, belly: 0xf8f1e4, mask: 0xf8f1e4, saddle: 0xc2541f, earc: 0x2a1c14, leg: 0.08 }, hp: 1700, kc: 1800, v: 9, ai: 'skok', sk: 2.6, R: 2.6, rodi: 'liska', zv: 'pisk', boss: 1, trik: 'vlcice', dvoj: 'dvojliska' },
  dvojliska: { n: 'Dvojnice', b: 'vlcak', o: { collar: null, l: 1.5, h: 0.95, r: 0.4, hip: 0.34, hd: 2.6, sn: 1.15, tail: 'bush', c: 0xd2622a, belly: 0xf8f1e4, mask: 0xf8f1e4, saddle: 0xc2541f, earc: 0x2a1c14, leg: 0.08 }, hp: 6, kc: 5, v: 8, ai: 'skok', sk: 2.6, zv: 'pisk' },
  bobrak: { n: 'Bobr Hráz', b: 'mops', o: { collar: null, l: 1.5, h: 0.6, r: 0.72, hip: 0.62, hd: 3.6, tail: 'thin', c: 0x5a3c24, belly: 0x7a5636, mask: 0x4a3020, earc: 0x3a2618, leg: 0.13 }, hp: 2000, kc: 1900, v: 6.4, ai: 'skok', sk: 4.6, R: 3.4, rodi: 'bobr', zv: 'chro', boss: 1 },
  parnik: { n: 'Jezevec Parník', b: 'cane', o: { collar: null, l: 1.6, h: 0.7, r: 0.66, hip: 0.5, hd: 2.9, sn: 1.25, ear: 'fold', tail: 'stub', c: 0x6a6a6e, belly: 0x2a2a2c, mask: 0xf4f1ea, earc: 0xf4f1ea, chest: 0x2a2a2c, eye: 0.7, leg: 0.1, neck: 0.35 }, hp: 1900, kc: 2000, v: 8, ai: 'skok', sk: 2.2, R: 2.8, rodi: 'krtek', zv: 'chro', boss: 1, trik: 'para' },
  // ---- Vyhlídka: farm, gardens, building site
  hrabos: { n: 'Hraboš', b: 'jezevcik', o: { collar: null, l: 0.3, h: 0.1, r: 0.1, hip: 0.09, hd: 0.72, sn: 0.8, ear: 'fold', tail: 'thin', c: 0xa07a48, belly: 0xe8d6b4, mask: 0xa07a48, earc: 0xd9a48a, eye: 1.1, leg: 0.02 }, hp: 20, kc: 12, v: 7.4, ai: 'kous', zv: 'pisk' },
  ovce: { n: 'Ovce', b: 'pudl', o: { collar: null, l: 0.72, h: 0.46, r: 0.33, hip: 0.3, hd: 1.0, sn: 1.1, ear: 'flop', tail: 'stub', c: 0xf4f0e6, belly: 0xf4f0e6, mask: 0x2a2420, earc: 0x2a2420, puff: 0, leg: 0.035 }, hp: 110, kc: 50, v: 8.4, ai: 'beran', zv: 'mek' },
  kocour: { n: 'Kocour', b: 'jack', o: { collar: null, l: 0.44, h: 0.27, r: 0.11, hip: 0.1, hd: 0.95, sn: 0.3, ear: 'point', tail: 'thin', c: 0xd98a3a, belly: 0xf6ead6, mask: 0xf6ead6, earc: 0xb0662a, patch: 0xb0662a, eye: 1.5, leg: 0.026 }, hp: 40, kc: 28, v: 7, ai: 'skok', sk: 2, zv: 'pisk' },
  pitbul: { n: 'Hlídač', b: 'cane', o: { l: 0.7, h: 0.42, r: 0.22, hip: 0.17, hd: 1.15, c: 0xc9a27a, belly: 0xf1e6d6, mask: 0x8a6a4a, chest: 0xf1e6d6, leg: 0.045 }, hp: 90, kc: 48, v: 8.2, ai: 'kous', zv: 'chro' },
  berak: { n: 'Beran Bulldozer', b: 'pudl', o: { collar: null, rohy: 1, l: 1.6, h: 0.9, r: 0.8, hip: 0.7, hd: 2.7, sn: 1.15, ear: 'flop', tail: 'stub', c: 0xf4f0e6, belly: 0xf4f0e6, mask: 0x2a2420, earc: 0x2a2420, puff: 0, leg: 0.1 }, hp: 1900, kc: 2100, v: 13, ai: 'beran', zv: 'mek', boss: 1 },
  divous: { n: 'Divočák Popcorn', b: 'cane', o: { collar: null, kly: 1, srst: 0xffd23e, l: 1.8, h: 0.95, r: 0.7, hip: 0.46, hd: 3.2, sn: 1.3, ear: 'point', tail: 'thin', c: 0x4a4030, belly: 0x5a4a34, mask: 0x8a7050, earc: 0x2a241a, chest: 0x4a4030, eye: 0.7, leg: 0.09, neck: 0.35 }, hp: 1900, kc: 2200, v: 12, ai: 'beran', zv: 'chro', boss: 1, trik: 'kozel' },
  kocourak: { n: 'Kocour Domácí', b: 'jack', o: { collar: 0xd2281e, l: 1.4, h: 0.85, r: 0.46, hip: 0.4, hd: 3.3, sn: 0.3, ear: 'point', tail: 'thin', c: 0xd98a3a, belly: 0xf6ead6, mask: 0xf6ead6, earc: 0xb0662a, patch: 0xb0662a, eye: 1.4, leg: 0.09 }, hp: 1900, kc: 2200, v: 8, ai: 'skok', sk: 5.4, R: 3, rodi: 'kocour', zv: 'tr', boss: 1, trik: 'kral' },
  hrabac: { n: 'Hraboš Kombajn', b: 'jezevcik', o: { collar: null, l: 1.3, h: 0.5, r: 0.6, hip: 0.5, hd: 3.6, sn: 0.8, ear: 'fold', tail: 'thin', c: 0xa07a48, belly: 0xe8d6b4, mask: 0xa07a48, earc: 0xd9a48a, eye: 1.1, leg: 0.1 }, hp: 1900, kc: 2200, v: 8, ai: 'skok', sk: 2.8, R: 3, rodi: 'hrabos', zv: 'pisk', boss: 1, trik: 'usak' },
  rex: { n: 'Rex ze stavby', b: 'cane', o: { collar: 0xffb01f, l: 1.6, h: 1.0, r: 0.52, hip: 0.4, hd: 2.7, c: 0xc9a27a, belly: 0xf1e6d6, mask: 0x8a6a4a, chest: 0xf1e6d6, leg: 0.11 }, hp: 2100, kc: 2300, v: 9, ai: 'skok', sk: 3, R: 3, rodi: 'pitbul', zv: 'chro', boss: 1, trik: 'podani' },
  medved: { n: 'Medvěd Grilmistr', b: 'cane', o: { collar: null, l: 2.0, h: 1.15, r: 1.0, hip: 0.85, hd: 4.2, sn: 0.95, ear: 'fold', tail: 'stub', c: 0x4a2f1c, belly: 0x6a4628, mask: 0x9a7048, earc: 0x3a2414, chest: 0x6a4628, eye: 0.7, leg: 0.2, neck: 0.4 }, hp: 2400, kc: 5000, v: 7.5, ai: 'skok', sk: 4, R: 4, rodi: 'vlk', zv: 'chro', boss: 1, trik: 'kozel' },
  sef: { n: 'Kanec Bohouš', b: 'cane', o: { collar: null, kly: 1, srst: 0x140a08, l: 1.75, h: 0.95, r: 0.66, hip: 0.44, hd: 3.2, sn: 1.3, ear: 'point', tail: 'thin', c: 0x5a2a20, belly: 0x7a4030, mask: 0xb06a58, earc: 0x3a1a14, chest: 0x5a2a20, eye: 0.7, leg: 0.09, neck: 0.35 }, hp: 1500, kc: 450, v: 11, ai: 'beran', zv: 'chro', boss: 1 },
};
// packs by how many the pair has already beaten. Every seventh is a boss
const VLNY = [
  { krysa: 6 },
  { mops: 4 },
  { krysa: 5, koza: 1 },
  { mops: 5, krysa: 3 },
  { kanec: 1, krysa: 4 },
  { mops: 8 },
  { mops: 6, krysa: 4 },
  { koza: 4 },
  { kanec: 2, mops: 4 },
  { krysa: 14 },
  { kanec: 2, koza: 3 },
  { mops: 12 },
  { kanec: 4 },
  { kanec: 2, krysa: 8 },
];

let S;
// later in the time of the game, not of the clock
const pak = (g, d, f) => S.q.push([g.time + d, f]);
const KOP = [{ krysa: 4 }, { mops: 3 }, { krysa: 6 }, { koza: 1 }, { mops: 2, krysa: 2 }, { kanec: 1 }];
const kop = (g, m) => Math.random() < 0.4 && vlna(g, m.x, m.z, pick(KOP));
const near = (g, p, r = 1e9) => {
  let b = null,
    bd = r;
  for (const e of g.ents) {
    if (!e.a || e.x.ko || (e.team.hid)) continue;
    const d = hyp(e.pos.x - p.x, e.pos.z - p.z);
    if (d < bd) ((bd = d), (b = e));
  }
  return b;
};
const zije = n => n.type === 'havet' && !n.mrt;
export { PRICE };
export const pocet = g => g.npcs.reduce((a, n) => a + (zije(n) && n.o.k !== 'hnizdo' && n.o.k !== 'vrana' ? 1 : 0), 0);

function hole(g, x, z, big) {
  const P = V3(x, g.W.height(x, z) + 0.1, z);
  g.parts.burst(P, big ? 46 : 18, [0.36, 0.22, 0.12], { v: big ? 5 : 2.6, up: big ? 9 : 5.5, s: big ? 0.16 : 0.08 });
  g.parts.burst(P, 8, [0.3, 0.55, 0.18], { v: 2, up: 5, s: 0.06 });
  bum('zem', P, big ? 1 : 0.6);
}
// one animal jumps out of the ground
// the farther from the stall, the tougher they are and the more they pay
const sila0 = (x, z) => S.g.biomy?.zona(x, z).f || 1;
// beer makes you strong: every one counts, up to five. The sixth puts you on the ground
export const piv = () => 0;
export const sila = () => 1;
// without the bursting out: it simply stands there. klid = it minds its own business until you come near
function dej(g, k, x, z, klid) {
  if (g.W.dist(x, z) < 0.6) return null;
  const n = g.spawn('havet', 'havet_' + k, x, z, { k });
  zrod(n);
  n.out = 0;
  n.x.f = sila0(x, z);
  n.hp = n.hpM = zivoty(k, n.x.f);
  oblec(n);
  n.x.hp = 1;
  if (klid) {
    n.klid = { x, z, t: 0 };
    if (!HAVET[k].boss && Math.random() < 0.04) ((n.x.zl = 1), (n.hp = n.hpM *= 1.5));
  }
  return n;
}
function vyhrni(g, x, z, L, d = 0) {
  let j = 0;
  for (const k in L)
    for (let q = 0; q < L[k]; q++) {
      const a = Math.random() * 6.28,
        r = HAVET[k].boss ? 0 : 1.8 + Math.random();
      ven(g, k, x + Math.sin(a) * r, z + Math.cos(a) * r, d + j++ * 0.12);
    }
}
function ven(g, k, x, z, d = 0, w = 0) {
  pak(g, d, () => {
    if (!g.simHost() || g.W.dist(x, z) < 0.6) return;
    const H = HAVET[k],
      n = g.spawn('havet', 'havet_' + k, x, z, { k });
    zrod(n);
    n.x.f = sila0(x, z);
    oblec(n);
    n.hp = zivoty(k, n.x.f) * (H.boss ? 1 + 0.6 * Math.max(0, g.teams.length - 1) : 1);
    n.hpM = n.hp;
    n.st = 'idle';
    n.vl = w;
    n.x.hp = 1;
    hole(g, x, z, H.boss);
    g.send({ k: 'hony:d', x: r2(x), z: r2(z), b: H.boss ? 1 : 0, s: k });
    if (H.boss) boss(g, k);
  });
}
const boss = (g, k) => {
  g.ui.toast(HAVET[k].n);
  g.shake(0.7, g.me);
  bum('chro', null, 1);
};
export function vlna(g, x, z, L) {
  const D = g.md('hony'),
    i = D.v || 0;
  L ||= VLNY[i < VLNY.length ? i : 7 + ((i - 7) % 7)];
  let j = 0;
  const free = 26 - pocet(g);
  for (const k in L)
    for (let q = 0; q < L[k] && j < free; q++) {
      const a = Math.random() * 6.28,
        r = HAVET[k].boss ? 0 : rnd(0.6, 3.4);
      ven(g, k, x + Math.sin(a) * r, z + Math.cos(a) * r, j++ * 0.13, 1);
    }
  if (L === VLNY[i < VLNY.length ? i : 7 + ((i - 7) % 7)]) S.bezi = 1;
}

// ---------- brains, host only ----------
// a boss is a trick to be found out, not a sack of health: far away he is only a little tougher
const zivoty = (k, f) => HAVET[k].hp * (HAVET[k].boss ? 1 + (f - 1) * 0.3 : f);
const oblec = n => {
  if (!HAVET[n.o.k].boss && HAVET[n.o.k].ai !== 'nic' && HAVET[n.o.k].ai !== 'vrana' && !/^dvoj/.test(n.o.k) && (Math.random() < 0.04 || S.g.klob.jiste())) n.x.st = 1 + Math.floor(Math.random() * 5);
};
const zrod = n => {
  n.ov = mozek;
  n.ph = Math.random() * 9;
  n.out = 0.7;
  n.wt = rnd(0.2, 1);
};
// a leash stretched between the two is a wire: whoever runs into it goes down
function provaz(n, g, H) {
  if (n.v < 2.5 || g.time < (n.prT || 0)) return false;
  for (const t of g.teams) {
    const o = t.owner,
      d = t.dog;
    if (!t.on || t.sp || !o.a || !d.a || o.x.ko || d.x.ko) continue;
    const dx = d.pos.x - o.pos.x,
      dz = d.pos.z - o.pos.z,
      l = hyp(dx, dz);
    if (l < 2) continue;
    const k = ((n.pos.x - o.pos.x) * dx + (n.pos.z - o.pos.z) * dz) / (l * l);
    if (k < 0.16 || k > 0.84 || hyp(o.pos.x + dx * k - n.pos.x, o.pos.z + dz * k - n.pos.z) > 0.35) continue;
    n.prT = g.time + 2.5;
    const m = { k: 'hony:pr', i: n.i, t: t.id };
    g.send(m);
    zakop(g, m);
    if (H.hp >= 40) {
      n.x.toc = 1;
      n.out = 2.4;
      n.run = 0;
      n.v = 0;
    } else ublizit(g, { i: n.i, d: 9, vx: Math.sin(n.yaw) * 7, vy: 4.5, vz: Math.cos(n.yaw) * 7, t: t.id, a: 1 });
    return true;
  }
  return false;
}
function zakop(g, m) {
  const n = g.npcBy(m.i),
    t = g.teams.find(q => q.id === m.t);
  if (!n || !t || !n.a) return;
  fx('boing', { x: n.pos.x, z: n.pos.z });
  g.pop('BRNK!', V3(n.pos.x, n.pos.y + 1.2, n.pos.z), '#ffd23e');
  const s = Math.sin(n.yaw),
    c = Math.cos(n.yaw),
    k = HAVET[n.o.k].hp >= 40 ? 3.2 : 1;
  for (const e of [t.owner, t.dog]) if (e.mine) ((e.vx += s * k), (e.vz += c * k), g.shake(0.15 * k, e));
}
const posun = (n, dt, g) => {
  n.pos.x += Math.sin(n.yaw) * n.v * dt;
  n.pos.z += Math.cos(n.yaw) * n.v * dt;
  g.W.collide(n.pos, HAVET[n.o.k].boss ? 0.5 : 0.24);
};
function mozek(n, dt, g) {
  const H = HAVET[n.o.k];
  if (H.ai === 'vrana') return g.maso.vranaAI(n, dt, g);
  n.out -= dt;
  if (n.x.toc && n.out <= 0) delete n.x.toc;
  if (n.out > 0 || n.down > 0) {
    n.v = 0;
    return true;
  }
  if (H.ai === 'nic') return (n.v = 0), true;
  if (n.on) return drzi(n, dt, g, H);
  if (g.piti && g.piti.zpomal()) dt *= 0.25;
  if (n.nohy) dt *= 1 - 0.18 * n.nohy; // on three legs, on two
  if (n.x.kn) {
    if (g.time < n.lep) dt *= Math.max(0.25, 1 - n.x.kn * 0.1);
    else if (g.time > n.lep + 2) delete n.x.kn;
  }
  const la = g.piti && !H.boss && g.piti.laska();
  if (la && hyp(la.pos.x - n.pos.x, la.pos.z - n.pos.z) < 26) return laska(n, dt, g, la);
  if (n.utk > 0) return utek(n, dt, g, H), true;
  if ((n.x.st || n.gar || g.klob.kral()) && g.klob.krok(n, dt, H)) return true;
  if (n.klid && pase(n, dt, g, H)) return true;
  if (n.utk > 0) return true;
  if (provaz(n, g, H)) return true;
  // stuck behind something: under the ground and out again next to you
  n.age = (n.age || 0) + dt;
  if (n.age > 22 && !n.run && !n.dm) {
    n.age = 0;
    const q = near(g, n.pos);
    const s = q && hyp(q.pos.x - n.pos.x, q.pos.z - n.pos.z) > 9 && g.spotNear(q, 5, 9);
    if (s) {
      const h = { k: 'hony:d', x: r2(s.x), z: r2(s.z), b: 0, s: n.o.k };
      n.pos.set(s.x, g.W.height(s.x, s.z), s.z);
      n.a && n.a.pos.copy(n.pos);
      n.out = 0.5;
      hole(g, s.x, s.z);
      g.send(h);
      return true;
    }
  }
  let e = near(g, n.pos, 70);
  if (e && H.boss && g.triky) e = g.triky.cil(n, e);
  if (!e) {
    if ((n.far = (n.far || 0) + dt) > 6) pak(g, 0, () => g.despawn(n));
    return true;
  }
  n.far = 0;
  const d = hyp(e.pos.x - n.pos.x, e.pos.z - n.pos.z);
  if (H.boss && n.dom && (n.dl = d > 36 ? (n.dl || 0) + dt : 0) > 3) {
    // you ran away: he goes back to his beer
    n.klid = { ...n.dom, t: 0 };
    n.hpK = n.hp;
    n.dl = 0;
    return true;
  }
  if (H.boss && g.triky && g.triky.krok(n, dt, H, e, d)) return true;
  if (n.dm) {
    // nobody shoots and nobody is near: back home to the grass
    if (n.hp < (n.hpZ ?? n.hp)) n.zlT = g.time + 5;
    n.hpZ = n.hp;
    S.kdo = n.sm;
    S.kdoT = g.time + 2;
    if (g.time > n.zlT && !n.run && !n.sk && (hyp(e.pos.x - n.dm.x, e.pos.z - n.dm.z) > 14 || hyp(n.pos.x - n.dm.x, n.pos.z - n.dm.z) > 18)) {
      n.klid = { ...n.dm, t: 9, go: { ...n.dm } };
      n.hpK = n.hp;
      n.dm = null;
      return true;
    }
  }
  if (!H.boss && (n.ut > 0 || !smi(g, n, e))) {
    // bitten and back again, or waiting for its turn
    n.ut = Math.max(0, (n.ut || 0) - dt);
    const a = Math.atan2(n.pos.x - e.pos.x, n.pos.z - e.pos.z) + (n.i % 2 ? 0.5 : -0.5),
      R = 6 + (n.i % 5) * 0.5;
    n.go(e.pos.x + Math.sin(a) * R, e.pos.z + Math.cos(a) * R, n.ut > 0 ? 5 : 3, dt, 0.4);
    n.run = 0;
    posun(n, dt, g);
    return true;
  }
  if (H.ai === 'beran') return beran(n, dt, g, H, e, d);
  if (H.ai === 'skok') return skok(n, dt, g, H, e, d);
  // weave a little so that they do not come in one line
  const w = Math.sin(n.t * 3 + n.ph) * Math.min(1.6, d * 0.2);
  n.go(e.pos.x + Math.cos(n.yaw) * w, e.pos.z - Math.sin(n.yaw) * w, H.v, dt, 0.3);
  if (e.air > 0.6 && d < 1) return posun(n, dt, g), true;
  if (d < 0.75) {
    if (H.ai === 'noha' && (g.npcs.some(q => q.on === e) || g.time < (e.mopT || 0))) n.ut = rnd(4, 7); // somebody is there already
    else if (H.ai === 'noha') {
      e.mopT = g.time + 14;
      n.on = e;
      n.onT = 0;
      n.x.na = `${e.team.id}:${e.kind === 'dog' ? 'd' : 'o'}`;
    } else if ((n.wt -= dt) < 0) {
      n.wt = rnd(0.7, 1.2);
      hurt(g, e, { vx: Math.sin(n.yaw) * 1.5, vz: Math.cos(n.yaw) * 1.5, w: 'kous', n });
      n.ut = rnd(3, 4.6);
    }
  }
  posun(n, dt, g);
  return true;
}
// it lives here: wanders, sniffs, and goes for whoever comes too near or shoots
// who may attack now: three nearest to every player
function smi(g, n, e) {
  if (g.time > (S.smT || 0)) {
    S.smT = g.time + 0.4;
    S.sm = new Map();
    for (const q of g.ents) {
      const l = g.npcs.filter(m => zije(m) && !m.klid && !HAVET[m.o.k].boss && HAVET[m.o.k].v && m.o.k !== 'vrana' && !(m.ut > 0));
      S.sm.set(q, l.sort((a, b) => hyp(a.pos.x - q.pos.x, a.pos.z - q.pos.z) - hyp(b.pos.x - q.pos.x, b.pos.z - q.pos.z)).slice(0, 2));
    }
  }
  return n.run > 0 || n.sk || (S.sm.get(e) || []).includes(n);
}
const PLACH = { krysa: 1, zajda: 1, koza: 1, jezevec: 1 };
function utek(n, dt, g, H) {
  n.utk -= dt;
  const e = near(g, n.pos, 60);
  if (!e || n.utk <= 0) {
    n.utk = 0;
    n.klid = { x: n.pos.x, z: n.pos.z, t: 0 };
    return;
  }
  const a = Math.atan2(n.pos.x - e.pos.x, n.pos.z - e.pos.z) + Math.sin(n.t * 2.2 + n.ph) * 0.7;
  n.go(n.pos.x + Math.sin(a) * 6, n.pos.z + Math.cos(a) * 6, H.v * 0.92, dt, 0.3);
  posun(n, dt, g);
  if (g.W.dist(n.pos.x, n.pos.z) < 1) n.ph += 1;
}
// drunk in love: follows the one with the wine and bites the others
function laska(n, dt, g, e) {
  if (every('sr' + n.i, 0.9)) g.parts.add(n.pos.x, n.pos.y + 0.9, n.pos.z, 0, 0.9, 0, { c: [1, 0.3, 0.5], s: 0.1, d: 0.9 });
  const H = HAVET[n.o.k];
  let b = null,
    d = 13;
  for (const q of g.npcs) if (q !== n && zije(q) && HAVET[q.o.k].boss && hyp(q.pos.x - n.pos.x, q.pos.z - n.pos.z) < d) ((b = q), (d = hyp(q.pos.x - n.pos.x, q.pos.z - n.pos.z)));
  const c = b || e;
  d = hyp(c.pos.x - n.pos.x, c.pos.z - n.pos.z);
  if (d > (b ? 1.2 : 2.2)) {
    n.go(c.pos.x, c.pos.z, Math.max(5, H.v), dt, 0.4);
    posun(n, dt, g);
  } else {
    n.v = 0;
    if (b && every('lk' + n.i, 0.6)) ublizit(g, { i: b.i, d: 14, vx: 0, vy: 1, vz: 0, t: e.team.id, a: 0 });
    else if (!b && n.a && !n.a.actn) n.a.do('beg', 1.2);
  }
  return true;
}
function pase(n, dt, g, H) {
  const K = n.klid,
    klidne = !H.boss && TED.id === 'vyhlidka', // there one pack at a time, the others watch
    hr = H.boss ? 12 : PLACH[n.o.k] ? 0 : klidne ? ((S.kdoT > g.time && S.kdo !== n.sm) || hyp(n.pos.x - K.x, n.pos.z - K.z) > 8 ? 0 : 6) : n.o.k === 'kanec' ? 4.5 : 3,
    e = hr && near(g, n.pos, hr);
  if (e || n.hp < (n.hpK ?? n.hpM)) {
    n.hpK = n.hp;
    if (H.boss) {
      // he stands up to you: roar, name, a second to get ready
      n.dom = { x: K.x, z: K.z };
      n.out = 1.3;
      const m = { k: 'cink:rev', i: n.i };
      g.send(m);
      g.cinkani.rev(m);
    }
    if (klidne) ((n.dm = { x: K.x, z: K.z }), (n.zlT = g.time + 5));
    n.klid = null;
    n.wt = 0.3;
    if (PLACH[n.o.k]) n.utk = rnd(4, 7);
    for (const q of g.npcs)
      if (q !== n && q.klid && !HAVET[q.o.k]?.boss && (!klidne || q.sm === n.sm) && hyp(q.pos.x - n.pos.x, q.pos.z - n.pos.z) < 8) {
        if (klidne) ((q.dm = { x: q.klid.x, z: q.klid.z }), (q.zlT = g.time + 5));
        if (PLACH[q.o.k]) q.utk = rnd(3, 6);
        else ((q.klid = null), (q.out = Math.random() * 0.5));
      }
    bum(H.zv, n.pos, 0.5);
    return false;
  }
  if ((K.t -= dt) < 0) {
    K.t = rnd(1.5, 5);
    K.go = Math.random() < 0.6 ? { x: K.x + rnd(-6, 6), z: K.z + rnd(-6, 6) } : null;
    if (!K.go && n.a) n.a.do(pick(['sniff', 'dig', 'sit', 'shake']), rnd(1, 2.5));
  }
  if (K.go && hyp(K.go.x - n.pos.x, K.go.z - n.pos.z) > 0.6) {
    n.go(K.go.x, K.go.z, hyp(K.x - n.pos.x, K.z - n.pos.z) > 8 ? 5 : 1.3, dt, 0.3);
    posun(n, dt, g);
  } else n.v = 0;
  return true;
}
// jumps on you, whoever stands where it lands flies away. After landing it is dizzy for a while
function skok(n, dt, g, H, e, d) {
  if (n.sk) {
    const k = (n.sk.t += dt) / 0.85;
    n.pos.x = n.sk.x + (n.sk.X - n.sk.x) * Math.min(1, k);
    n.pos.z = n.sk.z + (n.sk.Z - n.sk.z) * Math.min(1, k);
    n.v = 0;
    if (k < 1) return true;
    n.sk = null;
    g.W.collide(n.pos, H.boss ? 0.5 : 0.24);
    n.out = H.boss ? 1.5 : 0.5;
    n.wt = H.boss ? 0.5 : rnd(0.4, 1.4);
    if (!H.boss) n.ut = rnd(2, 3.5);
    if (H.boss) {
      n.x.toc = 1;
      const m = { k: 'hony:dop', x: r2(n.pos.x), z: r2(n.pos.z) };
      g.send(m);
      dopad(g, m);
      if (H.rodi && pocet(g) < 10 && (n.rodN = (n.rodN || 0) + 1) <= 3) vyhrni(g, n.pos.x, n.pos.z, { [H.rodi]: 2 });
    }
    const R = H.R || 0.95;
    for (const q of g.ents) {
      const x = q.pos.x - n.pos.x,
        z = q.pos.z - n.pos.z,
        l = hyp(x, z) || 1;
      if (l < R && q.a && !(q.air > 0.8)) hurt(g, q, { vx: (x / l) * (H.boss ? 8 : 3.5), vy: H.boss ? 6.5 : 3, vz: (z / l) * (H.boss ? 8 : 3.5), w: H.boss ? 'beran' : 'kous', n });
    }
    return true;
  }
  n.wt -= dt;
  if (d > (H.boss ? 11 : 5.5) || n.wt > 0) {
    if (d > 2) {
      n.go(e.pos.x, e.pos.z, H.v * (n.wt > 0 ? 0.6 : 1), dt, 0.3);
      posun(n, dt, g);
    } else n.v = 0;
    return true;
  }
  n.face(e.pos.x, e.pos.z, dt, 9);
  n.sk = { t: 0, x: n.pos.x, z: n.pos.z, X: e.pos.x + (e.vx || 0) * 0.35, Z: e.pos.z + (e.vz || 0) * 0.35 };
  n.skT = g.time;
  g.send({ k: 'hony:sk', i: n.i, x: r2(n.sk.X), z: r2(n.sk.Z) });
  if (H.boss) g.cinkani.kruh(n.sk.X, n.sk.Z, H.R || 3);
  return true;
}
function dopad(g, m) {
  const P = V3(m.x, g.W.height(m.x, m.z) + 0.1, m.z);
  bum('zem', P, 1);
  g.parts.burst(P, 30, [0.5, 0.4, 0.28], { v: 7, up: 2.5, s: 0.13 });
  const d = hyp(g.me.pos.x - m.x, g.me.pos.z - m.z);
  if (d < 22) g.shake(0.8 * (1 - d / 22), g.me);
}
// a pug on somebody's leg
function drzi(n, dt, g) {
  const e = n.on;
  if (!e.a || e.x.ko) return ((n.on = null), delete n.x.na, true);
  n.onT += dt;
  const a = e.yaw + n.ph;
  n.pos.set(e.pos.x + Math.sin(a) * 0.3, 0, e.pos.z + Math.cos(a) * 0.3);
  n.yaw = a + Math.PI;
  n.v = 0;
  return true;
}
// scrapes the ground, then runs straight and stops for nothing
function beran(n, dt, g, H, e, d) {
  n.wt -= dt;
  if (!n.run) {
    n.face(e.pos.x, e.pos.z, dt, 6);
    n.v = d > 16 ? damp(n.v, H.v * 0.6, 4, dt) : damp(n.v, 0, 8, dt);
    posun(n, dt, g);
    if (n.wt < 0 && d < 17) {
      n.run = 1.7;
      n.hits = [];
      bum(H.zv, n.pos, 0.9);
      g.send({ k: 'hony:z', z: H.zv, x: r2(n.pos.x), z2: r2(n.pos.z) });
    } else if (n.wt < 0.7 && every('hr' + n.i, 0.16)) g.parts.burst(n.pos.clone().add(V3(0, 0.1, 0)), 2, [0.4, 0.28, 0.16], { v: 1.6, up: 1.4, s: 0.05 });
    return true;
  }
  n.run -= dt;
  n.v = damp(n.v, H.v, 5, dt);
  if (n.run > 1.1) n.face(e.pos.x, e.pos.z, dt, 3);
  const x0 = n.pos.x,
    z0 = n.pos.z,
    s = Math.sin(n.yaw),
    c = Math.cos(n.yaw);
  posun(n, dt, g);
  const R = H.boss ? 1.5 : 0.85;
  for (const l of [g.ents, g.npcs])
    for (const q of l) {
      if (q === n || !q.a || n.hits.includes(q) || q.type === 'vendor' || q.type === 'havet' || q.type === 'potvora' || q.down > 0) continue;
      if (hyp(q.pos.x - n.pos.x - s * R * 0.4, q.pos.z - n.pos.z - c * R * 0.4) > R) continue;
      n.hits.push(q);
      const k = H.boss ? 1.5 : 1;
      if (q.team) hurt(g, q, { vx: s * 8 * k, vz: c * 8 * k, vy: 5.5 * k, w: 'beran', n });
      else g.hurt(q, { id: 'kanec', dmg: 10, vx: s * 7 * k, vy: 5, vz: c * 7 * k });
    }
  // a tree: he has had it for a while
  const m = hyp(n.pos.x - x0, n.pos.z - z0);
  if (m < n.v * dt * 0.35 && n.v > 4) {
    n.run = 0;
    n.v = 0;
    n.out = 1.9;
    n.wt = 1;
    n.x.toc = 1;
    fx('boing', { x: n.pos.x, z: n.pos.z });
    g.shake(0.3, g.me);
  } else if (n.run <= 0) {
    n.run = 0;
    n.wt = rnd(0.8, 1.6);
  }
  return true;
}

// ---------- somebody of us is hit: on his own phone ----------
function hurt(g, e, o) {
  if (!e.mine) return g.send({ k: 'hony:au', t: e.team.id, d: e.kind === 'dog' ? 1 : 0, vx: r2(o.vx || 0), vy: r2(o.vy || 0), vz: r2(o.vz || 0), w: o.w });
  if (e.x.ko || g.time < (e.hoS || 0) || g.mode || g.klob.uhne(e)) return;
  e.hoS = g.time + (o.w === 'kous' ? 1.2 : 1.8);
  e.zdr = g.time - (e.zdrT || -99) > 6 ? 10 : (e.zdr ?? 10);
  e.zdrT = g.time;
  if (e.x.pi !== 'vodka') e.zdr -= o.w === 'beran' ? 2 : 1;
  bum('pisk', e.pos, 0.5);
  g.shake(o.w === 'beran' ? 0.5 : 0.16, e);
  g.parts.burst(V3(e.pos.x, e.pos.y + 0.6, e.pos.z), 5, [0.9, 0.2, 0.15], { v: 1.6, up: 2, s: 0.03 });
  if (e.x.pi === 'vodka') return void fx('cink', { x: e.pos.x, z: e.pos.z });
  e.vx += o.vx * 0.45;
  e.vz += o.vz * 0.45;
  if (e === g.me) S.red = 1;
  if (e.zdr <= 0) {
    e.zdr = 10;
    if (g.klob.zmiz(e)) return;
    g.emit('slozen', { e });
    downed(g, e);
  }
}
function hodZradlo(g, t, k) {
  t.inv[k]--;
  if (t.hand === k && !t.inv[k]) t.hand = null;
  const K = { psipivo: 'miska', rizek: 'steak' }[k] || k,
    m = { k: 'hony:zr', t: t.id, f: K };
  g.send(m);
  leti(g, m, 1);
  t.owner.a.play('wave', { dur: 0.6, from: 0.2 });
  g.save();
  g.sendTeam(t);
}
function leti(g, m, mine) {
  const t = g.teams.find(q => q.id === m.t);
  if (!t || !t.owner.a || !t.dog.a) return;
  const o = item(m.f, g.scene);
  o.scale.setScalar(1.6);
  const p = t.owner.a.hand('R', V3());
  o.position.copy(p);
  fx('svist', { x: p.x, z: p.z, vol: 0.5 });
  S.let.push({ m: o, p, t: 0, d: t.dog, k: m.f, mine: t.dog.mine });
}
// shot by a friend. Four sausages, one good shotgun, one rocket
function pritel(g, n, o) {
  if (!n.mine || !g.zb.WG[o.id]) return false;
  if (o.by.ctl === 'bot' || n.x.ko || g.mode || g.time < (n.imu || 0)) return true;
  const raketa = o.id === 'utopenec';
  if (o.by === n && !raketa) return true;
  if (n.x.pi === 'vodka' || g.klob.uhne(n)) return true;
  g.klob.srazit(n, o);
  n.zdr = g.time - (n.zdrT || -99) > 6 ? 10 : (n.zdr ?? 10);
  n.zdrT = g.time;
  n.zdr -= raketa ? o.dmg / 45 : o.id === 'parkomat' ? 2.6 : 1.5;
  const P = V3(n.pos.x, n.pos.y + 0.7, n.pos.z);
  g.parts.burst(P, 7, [0.8, 0.05, 0.05], { v: 2.4, up: 2.6, s: 0.05 });
  bum('pisk', n.pos, 0.5);
  g.shake(0.25, n);
  if (n === g.me) S.red = 1;
  if (n.zdr > 0) {
    n.vx += o.vx * 0.3;
    n.vz += o.vz * 0.3;
    return true;
  }
  n.zdr = 10;
  if (g.klob.zmiz(n)) return true;
  const m = { k: 'hony:mrt', x: r2(n.pos.x), z: r2(n.pos.z), vx: r2(o.vx), vz: r2(o.vz) };
  g.send(m);
  g.maso.masakr(g, V3(m.x, g.W.height(m.x, m.z), m.z), m.vx, m.vz, 1.6);
  S.smi = 1;
  g.launch(n, o.vx * 1.3, Math.max(5, o.vy * 1.5), o.vz * 1.3);
  S.smi = 0;
  g.emit('slozen', { e: n });
  downed(g, n);
  return true;
}
const naNoze = (g, e) => {
  const r = `${e.team.id}:${e.kind === 'dog' ? 'd' : 'o'}`;
  return g.npcs.filter(n => zije(n) && n.x.na === r);
};
// everything on his legs flies off
function setres(g, e) {
  const l = naNoze(g, e);
  l.forEach((n, i) => {
    const a = (i / l.length) * 6.28 + Math.random();
    zasah(g, n, { dmg: 4, vx: Math.sin(a) * 7, vz: Math.cos(a) * 7, vy: 5, by: e });
  });
  if (e.a.do && e.kind === 'dog') e.a.do('shake', 0.5);
  g.shake(0.2, e);
  fx('boing', { x: e.pos.x, z: e.pos.z, vol: 0.6 });
}

// ---------- prices ----------
function cena(g, k) {
  return 1;
}
// ---------- one of them is hit ----------
function zasah(g, n, o) {
  if (n.mrt) return;
  const e = o.by;
  // shown at once, counted by the host
  n.bl = 0.1;
  const H = HAVET[n.o.k],
    P = V3(n.pos.x, n.pos.y + (n.air || 0) + (n.a?.air || 0) + 0.4, n.pos.z);
  if (!g.klob.mimo(n, o)) g.parts.burst(P, 6, [0.85, 0.16, 0.14], { v: 2.4, up: 3, s: 0.035 });
  const m = { k: 'hony:h', i: n.i, d: r2((o.dmg || 10) * (g.triky ? g.triky.kolik(n, e) : 1)), vx: r2(o.vx || 0), vy: r2(o.vy || 2), vz: r2(o.vz || 0), t: e && e.team ? e.team.id : 0, a: (n.rag ? 1 : 0), b: o.b, w: o.id === 'knedlomet' ? 1 : o.id === 'okurkovnice' ? 2 : 0, id: o.id, st: o.stav, fl: o.fl };
  // the pistol is for tricks: whoever is in the air gets three times as much
  if (o.id === 'parkomat' && (n.rag || (n.a?.air || 0) > 0.6)) m.d *= 3;
  if (g.simHost()) ublizit(g, m);
  else g.send(m);
  if (every('hzv' + n.o.k, 0.15)) bum(H.zv, P, 0.45);
}
function stopka(g, m) {
  const n = g.npcBy(m.i);
  if (!n) return;
  g.pop('STOP', V3(n.pos.x, n.pos.y + 1.6, n.pos.z), '#8fe05a');
  bum('zem', n.pos, 0.5);
}
function prask(g, m) {
  const P = V3(m.x, g.W.height(m.x, m.z) + 0.5, m.z);
  bum('vybuch', P, 0.6);
  g.parts.burst(P, 36, [1, 0.95, 0.82], { v: 6, up: 5, s: 0.16 });
  g.pop('PRÁSK!', V3(P.x, P.y + 1.3, P.z), '#fff3d6');
}
function ublizit(g, m) {
  const n = g.npcBy(m.i);
  if (!n || n.mrt || n.type !== 'havet') return;
  const H = HAVET[n.o.k];
  // with his head in a tree he is soft
  if (H.ai === 'nic') m.b = 0;
  if (m.b && H.hp >= 40 && !n.sk && !n.x.toc && g.time > (n.drT || 0)) {
    n.x.toc = 1;
    n.out = 2.4;
    n.run = 0;
    n.v = 0;
    n.drT = g.time + 7;
  }
  let D = m.d * (n.x.toc && !m.b ? 3 : 1);
  for (const f of NASOB) D *= f(g, n, m) ?? 1;
  // round like a ball: everything else hits it twice as hard
  if (n.x.kn >= 8 && m.w !== 1) D *= 2;
  if (n.x.st && (D = g.klob.rana(n, m, D)) < 0) return;
  if (H.boss) {
    // one dizzy moment is not the whole fight: he loses 40 % at most, then he shakes it off
    if (n.x.toc) {
      const z = n.hpM * 0.4 - (n.tocD || 0);
      if (D >= z) ((D = Math.max(0, z)), (n.out = Math.min(n.out, 0.12)));
      n.tocD = (n.tocD || 0) + D;
    } else {
      n.tocD = 0;
      D = Math.min(D, n.hpM * 0.25);
    }
  }
  n.hp -= D;
  // five cucumbers at once in the face stop anybody who runs
  if (m.w === 2) {
    n.okN = g.time - (n.okT || -9) < 0.12 ? (n.okN || 0) + 1 : 1;
    n.okT = g.time;
    if (n.okN === 5 && n.run > 0 && H.ai !== 'nic') {
      n.run = 0;
      n.v = 0;
      n.out = Math.max(n.out || 0, 0.7);
      const o = { k: 'hony:stop', i: n.i };
      g.send(o);
      stopka(g, o);
    }
  }
  if (m.st && STAV[m.st]) STAV[m.st](g, n, m);
  if (n.mrt) return;
  if (m.w === 1 && !H.boss && H.ai !== 'nic') {
    // wrapped in dough: slower and rounder, then it bursts and takes the ones around
    n.lep = g.time + 1.2;
    n.x.kn = Math.min(8, (n.x.kn || 0) + 1);
    if (n.x.kn >= 8) n.lep = g.time + 3;
  }
  n.x.hp = r2(Math.max(0, n.hp / n.hpM));
  if (n.on) ((n.on = null), delete n.x.na, (n.ut = 9));
  if (n.hp <= 0) {
    if (n.x.zb) pustVse(g, n);
    for (const f of SMRT) f(g, n, m);
    if (n.x.kn >= 5) {
      const P = V3(n.pos.x, n.pos.y + 0.5, n.pos.z);
      const o = { k: 'hony:pr1', x: r2(P.x), z: r2(P.z) };
      g.send(o);
      prask(g, o);
      n.mrt = 0;
      const okoli = g.npcs.filter(q => q !== n && zije(q) && hyp(q.pos.x - P.x, q.pos.z - P.z) < 3.4);
      n.x.kn = 0;
      for (const q of okoli) {
        const a = Math.atan2(q.pos.x - P.x, q.pos.z - P.z);
        ublizit(g, { i: q.i, d: r2(Math.max(55, n.hpM * 0.35)), vx: r2(Math.sin(a) * 8), vy: 5, vz: r2(Math.cos(a) * 8), t: m.t, a: 0, w: 0 });
      }
    }
    const q = { ...m, k: 'hony:k', x: r2(n.pos.x), z: r2(n.pos.z), kc: n.x.ma || 0, f: r2((H.boss ? 1 + ((n.x.f || 1) - 1) * 0.35 : n.x.f || 1) * cena(g, n.o.k) * (n.x.cn || 1) * (n.x.zl ? 8 : 1) * (n.x.st && !H.boss ? 4 : 1)), b: H.boss ? 1 : 0, s: n.x.st || 0, cn: H.boss ? 0 : n.x.cn };
    g.send(q);
    return smrt(g, q);
  }
  // light ones fly, heavy ones only flinch
  if (H.hp < 40 && (m.w === 2 || m.d >= 40)) g.launch(n, m.vx * 0.7, Math.min(4, m.vy), m.vz * 0.7);
  else if (!n.run) n.v *= 0.7;
  if (H.hp >= 40 && m.d >= 30 && !H.boss && H.ai !== 'nic') g.launch(n, m.vx * 0.5, 3, m.vz * 0.5);
}
// on every phone: he flies, turns into money, and is gone
function smrt(g, m) {
  const n = g.npcBy(m.i);
  if (!n || n.mrt) return;
  const H = HAVET[n.o.k];
  n.mrt = 1;
  delete n.x.na;
  n.on = null;
  bum('chcip', n.pos, 0.6);
  const mine = m.t === g.team0.id;
  if (H.boss) (((g.md('hony').bos ||= {})[n.o.k] = 1), n.o.k === 'sef' && (g.md('hony').zub = 1), pak(g, 2.4, () => kdoCo(g, n.o.k)), g.save());
  let k = 1;
  const t = g.teams.find(q => q.id === m.t);
  if (t) {
    // a row of kills: the meat is worth more
    t.ser = g.time < (t.serT || 0) ? t.ser + 1 : 1;
    t.serT = g.time + 3.2;
    k = (m.a ? 2 : 1) * Math.min(5, 1 + Math.floor((t.ser - 1) / 3));
  }
  if (mine) {
    const D = g.md('hony');
    D.zab = (D.zab || 0) + 1;
    (D.kdo ||= {})[n.o.k] = (D.kdo[n.o.k] || 0) + 1;
    if (m.s && !H.boss) g.styl.chycen(n.o.k, m.s, D.zab);
    if (m.cn) g.flaska.cena(n, k * m.cn, Math.round(H.kc * (m.f || 1) * k));
    else if (k > 1 && !H.boss) g.pop((m.a ? 'V LETU ' : '') + '×' + k, V3(n.pos.x, n.pos.y + (n.a?.air || 0) + 1.3, n.pos.z), k > 3 ? '#ff5a3c' : '#ffd23e');
  }
  const X = m.x ?? n.pos.x,
    Z = m.z ?? n.pos.z,
    vh = V3(X, g.W.height(X, Z) + (n.a?.air || 0), Z),
    vel = H.boss ? 6 : H.hp >= 20 ? 2 : 1,
    tvrde = m.d >= 20 || H.boss || n.o.k === 'vrana' || Math.random() < 0.4;
  const konec = P => {
    g.maso.masakr(g, P, m.vx, m.vz, vel);
    if (H.ai === 'nic') return;
    const N = H.boss ? 9 : H.hp >= 40 ? 3 : 1,
      kc = (H.kc * (m.f || 1) * (H.boss ? 1 : k) + (m.kc || 0)) / N;
    for (let i = 0; i < N; i++) {
      const a = i * 2.4,
        R = N > 1 ? 0.8 + (i % 4) * 0.7 : 0;
      g.maso.loz(g, 'm' + m.i + '_' + i, (n.konX ?? X) + m.vx * 0.12 + Math.sin(a) * R, (n.konZ ?? Z) + m.vz * 0.12 + Math.cos(a) * R, kc, H.boss ? 1.6 : 1);
    }
    if (H.boss) bum('kasa', null, 1);
  };
  if (H.ai === 'nic') {
    if (mine) {
      g.earn(g.team0, Math.round(H.kc * (m.f || 1)), H.n);
    }
    g.flaska.postav(m.i, g.biomy.zona(m.x, m.z).p, m.x, m.z);
    konec(vh);
    return pak(g, 0.1, () => g.simHost() && g.despawn(n));
  }
  if (tvrde && !H.boss) {
    // to pieces, right away
    g.krev.roztrhej(n, m);
    konec(vh);
    if (n.a) n.a.mesh.scale.setScalar(0.0001);
    n.x.pryc = 1;
    return pak(g, 0.06, () => g.simHost() && g.despawn(n));
  }
  if (n.rag) g.ragOff(n);
  // the head is gone but the legs do not know it yet
  if (!H.boss) g.krev.utrhni(n, 'hlava', [m.vx * 0.8, 6.5, m.vz * 0.8]);
  g.maso.masakr(g, vh, m.vx, m.vz, 0.4);
  g.launch(n, m.vx * 1.4, Math.max(5, m.vy * 1.6), m.vz * 1.4, { quiet: 1, hold: 3 });
  // fin: how long his own end takes (bosove/vyhlidka.js), celek: nothing is left of him to be torn
  pak(g, H.boss ? H.fin || 1.6 : 0.6, () => {
    if (!n.celek) g.krev.roztrhej(n, m);
    if (n.a) n.a.mesh.scale.setScalar(0.0001);
    konec(n.a && !H.boss ? n.pos.clone() : vh);
    if (g.simHost()) g.despawn(n);
  });
}

// a gun he was carrying is ours now
function kdoCo(g, k) {
  const a = Object.values(ARZ).find(a => a.drop === k);
  if (!a || !WEAPONS[a.id] || ma(g, a.id)) return;
  g.giveWeapon(a.id);
  if (g.team0.owner.mine && g.role !== 'dog') vzit(g, a.id);
  bum('nabito', null, 0.9);
  const e = g.me;
  g.pop(a.i + ' ' + a.n.toUpperCase(), V3(e.pos.x, e.pos.y + 2.4, e.pos.z), '#ffd23e');
}
// ---------- crates with weapons ----------
const STANY = [
  ['okurkovnice', 'zakl', 3.4],
  ['knedlomet', 'zakl', 5.5],
  ['utopenec', 'zakl', 7.6],
  ['parkomat', 'zakl', 9.7],
  ['knedlomet', 'hospoda', -6, 6],
  ['utopenec', 'hospoda', -8.5, 6],
  ['okurkovnice', 'grily', 5, 4],
  ['utopenec', 'grily', 7.5, 4],
];
const cedule = (txt, x) => {
  const cv = document.createElement('canvas');
  cv.width = 256;
  cv.height = 96;
  const c = cv.getContext('2d');
  c.fillStyle = '#fbf0d2';
  c.fillRect(0, 0, 256, 96);
  c.fillStyle = '#24150d';
  c.font = '900 60px Fredoka, Baloo, "Arial Black", sans-serif';
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.fillText(txt, 128, 52, 236);
  const t = new T.CanvasTexture(cv);
  t.colorSpace = T.SRGBColorSpace;
  return new T.Mesh(new T.PlaneGeometry(0.72, 0.27), new T.MeshBasicMaterial({ map: t, side: T.DoubleSide }));
};
function stany(g) {
  S.st = [];
  // the new ones stand in a second row, on their own island
  const dal = Object.values(ARZ)
    .filter(a => !STANY.some(s => s[0] === a.id) && (!a.isl || a.isl === TED.id))
    .map((a, i) => [a.id, 'zakl', 3.4 + i * 2.1, 0, 3.2]);
  for (let [k, poi, dx, dz, dal_] of [...STANY, ...dal]) {
    if (!WEAPONS[k]) continue;
    if (poi !== 'zakl' && TED.id !== 'park') continue;
    // next to the stall in a row, to the right of whoever looks at it
    const zk = poi === 'zakl' && { x: BASE.x + Math.sin(BASE.yaw) * (dal_ || 1.6) + Math.cos(BASE.yaw) * dx, z: BASE.z + Math.cos(BASE.yaw) * (dal_ || 1.6) - Math.sin(BASE.yaw) * dx },
      p = zk || g.W.poi(poi);
    if (!p) continue;
    if (zk) dx = dz = 0;
    let b = null;
    for (let r = 0; r < 7 && !b; r += 0.7)
      for (let i = 0; i < 10; i++) {
        const x = p.x + dx + Math.sin(i * 0.63) * r,
          z = p.z + dz + Math.cos(i * 0.63) * r;
        if (g.W.dist(x, z) > 1 && !g.W.near(x, z, 0.9, []).length && !S.st.some(s => hyp(s.x - x, s.z - z) < 2)) {
          b = [x, z];
          break;
        }
      }
    if (!b) continue;
    const m = new T.Group(),
      box = new T.Mesh((S.boxG ||= toGeo(q => {
        q.box([0, 0.3, 0], [0.95, 0.6, 0.6], lin(0x9a6a3a));
        for (const y of [0.12, 0.48]) q.box([0, y, 0.31], [1.0, 0.09, 0.03], lin(0x6e4824));
        q.box([0, 0.62, 0], [1.05, 0.05, 0.7], lin(0x7d5530));
      }, 7)), flat()),
      w = new T.Mesh((S.wg ||= {})[k] ||= toGeo(ARZ[k].mesh || MODEL[k], 9), flat()),
      c = cedule(PRICE[k] + ' Kč');
    const pz = new T.Mesh(PRO[k] && k !== 'parkomat' ? g.zuby.geo(PRO[k]) : new T.BufferGeometry(), flat());
    pz.scale.setScalar(1.9);
    m.add(box, w, pz, c);
    w.position.y = 1.05;
    w.scale.setScalar(1.7);
    c.position.set(0, 0.36, 0.38);
    c.scale.setScalar(1.5);
    m.position.set(b[0], g.W.height(...b), b[1]);
    m.traverse(q => (q.frustumCulled = false));
    (g.isle || g.scene).add(m);
    S.st.push({ k, x: b[0], z: b[1], m, w, p: pz, c });
  }
}
// Bohouš's mud bath. The sign says what you must not do. Whoever does it has him here at once: the short way through the park
function bahno(g) {
  S.bah = null;
  if (TED.id !== 'park') return;
  let b = null;
  for (let r = 0; r < 24 && !b; r += 1.5)
    for (let i = 0; i < 12 && !b; i++) {
      const x = 398 + Math.sin(i * 0.52) * r,
        z = 70 + Math.cos(i * 0.52) * r;
      if (g.W.dist(x, z) > 4 && !g.W.near(x, z, 3.4, []).length) b = { x, z };
    }
  if (!b) return;
  S.bah = b;
  b.post = null;
  const y = g.W.height(b.x, b.z),
    m = new T.Group();
  const mud = new T.Mesh(
    toGeo(q => {
      for (let i = 0; i < 15; i++) {
        const a = i * 2.4,
          r = Math.sqrt(i / 15) * 2.3,
          x = Math.sin(a) * r,
          z = Math.cos(a) * r;
        q.ico([x, g.W.height(b.x + x, b.z + z) - y, z], [0.95, 0.07, 0.95], lin(i % 3 ? 0x4a2f1c : 0x3a2415), [[0, 1]], { s: i });
      }
    }, 5),
    flat(),
  );
  const post = new T.Mesh(
    toGeo(q => {
      q.box([0, 0.75, 0], [0.09, 1.5, 0.09], lin(0x6e4824));
      q.box([0, 1.45, 0.03], [1.5, 0.62, 0.05], lin(0x9a6a3a));
    }, 6),
    flat(),
  );
  const c = cedule('NESRAT!');
  c.scale.set(1.8, 1.45, 1);
  const c2 = cedule('Bohouš');
  c2.scale.set(0.8, 0.62, 1);
  c.position.set(0, 1.55, 0.065);
  c2.position.set(0, 1.25, 0.07);
  post.add(c, c2);
  const st = g.W.start || { x: 431, z: 83 };
  post.rotation.y = Math.atan2(st.x - b.x, st.z - b.z);
  post.position.set(Math.sin(post.rotation.y) * -2.6, 0, Math.cos(post.rotation.y) * -2.6);
  m.add(mud, post);
  b.post = post; // once he is beaten mod/nesrat.js puts up its own
  m.position.set(b.x, y, b.z);
  (g.isle || g.scene).add(m);
  g.W.addCircle(b.x + post.position.x, b.z + post.position.z, 0.2, 2);
}
const bossTu = g => g.npcs.some(n => zije(n) && HAVET[n.o.k]?.boss);
function urazka(g) {
  if (S.bah && !bossTu(g)) vlna(g, S.bah.x, S.bah.z, { sef: 1 });
}
const ma = (g, k) => !!g.hasWeapon?.(k);

// ---------- the module ----------
const pack = e => `${e.team.id}`;
export default {
  id: 'hony',
  order: 60,
  init(g) {
    S = { g, t: 5, ser: 0, serT: 0, red: 0, st: null, q: [], let: [] };
    g.hony = { zasah: (n, o) => zasah(g, n, o), stopka, prask: (x, z) => prask(g, { x, z }), vzit: k => vzit(g, k), hurt, ublizit, dopad, dym: (g, x, z) => (hole(g, x, z), g.send({ k: 'hony:d', x: r2(x), z: r2(z), b: 0, s: '' })), hurt, sila, piv, pritel, pocet, dej, vyhrni, vlna: (x, z, L) => vlna(g, x, z, L), HAVET, S };
    for (const k in HAVET) g.defs['havet_' + k] = { breed: HAVET[k].b, o: HAVET[k].o, name: HAVET[k].n };
    guns(g, g.zb);
    g.way = () => null; // no arrows and routes
    const u = g.ui.root || document.body;
    S.vig = document.createElement('div');
    S.vig.id = 'hovig';
    u.appendChild(S.vig);
    S.bar = document.createElement('div');
    S.bar.id = 'hobar';
    S.bar.innerHTML = '<b></b><i><u></u></i>';
    u.appendChild(S.bar);
  },
  leave() {
    S.st = null;
    S.bah = null;
    S.q.length = 0;
    S.b = null;
  },
  late(g) {
    // Only an empty health bar puts a player down. Everything else that used to throw him on the ground is a nudge
    const sm = e => e.team && e.kind && !S.smi && !e.x.ko && !(e.kind === 'dog' && (e.team.sp || e.thr || e.team.fl !== undefined));
    for (const f of ['fall', 'launch']) {
      const p = g[f];
      g[f] = function (e, a, b, c2, o) {
        if (e && sm(e)) {
          const [vx, vz] = f === 'fall' ? [b || 0, c2 || 0] : [a || 0, c2 || 0],
            l = Math.max(1, hyp(vx, vz) / 1.6);
          if (e.mine && isFinite(vx + vz)) ((e.vx += vx / l), (e.vz += vz / l));
          return true;
        }
        return p.call(this, e, a, b, c2, o);
      };
    }
    // and nobody comes to bother out of nowhere, only the junkies and the old pug, and only now and then
    const bo = g.bother;
    g.bother = function (k, gap) {
      return k === 'fet' ? bo.call(this, k, 200) : k === 'mops' ? bo.call(this, k, 260) : false;
    };
    // whoever digs, wakes something up
    const fo = g.found;
    g.found = function (t, ...a) {
      const r = fo.call(this, t, ...a);
      if (t.dog && t.dog.mine && pocet(g) < 4 && !g.room) {
        const m = { x: r2(t.dog.pos.x), z: r2(t.dog.pos.z) };
        if (g.simHost()) kop(g, m);
        else g.send({ k: 'hony:kop', ...m });
      }
      return r;
    };
  },
  step(g, dt) {
    if (!g.ui.game) return;
    for (let i = 0; i < S.q.length; i++) if (g.time >= S.q[i][0]) S.q.splice(i--, 1)[0][1]();
    const t = g.team0;
    // the first gun is simply his
    if (g.hasWeapon && !ma(g, 'parkomat')) {
      (g.md('zbrane').own ||= {}).parkomat = 1;
      if (t.guns.$a && t.guns.$a !== 'parkomat') t.guns.$b = t.guns.$a;
      t.guns.$a = 'parkomat';
    }
    if (g.hasWeapon && every('stare', 4)) for (const q of Object.values(ARZ)) if (q.drop && WEAPONS[q.id] && !ma(g, q.id) && (g.md('hony').bos || {})[q.drop] && !S.q.length) g.giveWeapon(q.id);
    if (!WEAPONS[t.guns.$a]) t.guns.$a = 'parkomat';
    if (t.owner.mine && !t.gun && !g.mode && !t.sp && !g.tug && !t.owner.x.ko && t.owner.down <= 0 && every('hogun', 1.2) && (g.time < 30 || nej(g, t.owner, 18))) g.setGun(t.guns.$a);
    if (!S.st && g.isle && !g.ride) (stany(g), bahno(g));
    for (const s of S.st || []) {
      const d = hyp(s.x - g.cam.p.x, s.z - g.cam.p.z);
      // a gun that some boss carries is not for sale: its crate comes with it. The dog sees only what is for him
      s.je = (!ARZ[s.k].drop || ma(g, s.k)) && (g.role !== 'dog' || !!PRO[s.k]);
      s.m.visible = s.je && d < 70;
      s.w.rotation.y += dt * 1.1;
      const pes = g.role === 'dog';
      s.w.visible = !pes || s.k === 'parkomat'; // his teeth have no model
      s.p.visible = pes;
      s.p.rotation.y = s.w.rotation.y;
      const mam = ma(g, s.k),
        cn = mam ? cenaUp(g, s.k) : PRICE[s.k],
        tx = mam ? (cn ? '⭐ ' + cn + ' Kč' : '⭐⭐⭐') : cn + ' Kč';
      s.c.visible = true;
      if (s.tx !== tx) {
        s.tx = tx;
        const q = cedule(tx);
        s.c.material.map = q.material.map;
        s.c.material.needsUpdate = true;
      }
      // enough money: it jumps at you
      const jo = cn && t.money >= cn;
      s.p.position.y = s.w.position.y = 1.05 + (jo ? Math.abs(Math.sin(g.time * 5)) * 0.35 : 0);
      s.c.material.color.setHex(jo ? 0x8dff6a : 0xffffff);
      if (d < 70) s.m.rotation.y = dampA(s.m.rotation.y, Math.atan2(g.cam.p.x - s.x, g.cam.p.z - s.z), 3, dt);
    }
    if (t.inv.vodka > 0 && t.owner.mine) {
      g.piti.dej('vodka', t.inv.vodka);
      t.inv.vodka = 0;
    }
    // standing still with a gun he looks where the cross is
    const oo = t.owner;
    if (oo === g.me && oo.mine && t.gun && g.zb.WG[t.gun] && !(oo.sp > 0.4) && oo.down <= 0 && !oo.x.ko && !t.sp) oo.yaw += wrap(g.cam.yaw - oo.yaw) * Math.min(1, dt * 9);
    // what was bought for the dog flies straight into his mouth
    const kr = t.owner.mine && t.owner.down <= 0 && t.dog.a && foodIn(t);
    if (kr && t.owner.dist(t.dog) < 14 && !(t.dog.x.ko || t.dog.down > 0) && every('hokrm', 1.1)) hodZradlo(g, t, kr);
    for (let i = S.let.length - 1; i >= 0; i--) {
      const q = S.let[i],
        k = Math.min(1, (q.t += dt) / 0.55),
        p = q.d.a.mouth ? q.d.a.mouth(V3()) : q.d.pos;
      q.m.position.lerpVectors(q.p, p, k);
      q.m.position.y += Math.sin(k * 3.14) * 1.4;
      q.m.rotation.x += dt * 11;
      if (k < 1) continue;
      q.m.removeFromParent();
      S.let.splice(i, 1);
      if (!q.mine) continue;
      const f = g.addFood(q.k, q.d.pos.x, q.d.pos.z, 1);
      if (q.d.mine) g.eatFood(f, q.d);
    }
    // the dog hangs on somebody's tail
    for (const e of g.ents) {
      if (!e.vis) continue;
      const n = e.vis;
      if (n.mrt || !n.a || !n.x.toc || g.time > e.visT || e.x.ko) {
        e.vis = null;
        if (!n.mrt) g.launch(e, Math.sin(n.yaw + 2.6) * 6, 5, Math.cos(n.yaw + 2.6) * 6);
        continue;
      }
      const r = (HAVET[n.o.k].o.l || 1) * 0.62,
        w = n.yaw + Math.sin(g.time * 13) * 0.35;
      e.pos.x = n.pos.x - Math.sin(w) * r;
      e.pos.z = n.pos.z - Math.cos(w) * r;
      e.yaw = n.yaw;
      e.vx = e.vz = 0;
      if (every('hovr', 0.35)) fx('hryz', { x: e.pos.x, z: e.pos.z, vol: 0.5 });
    }
    // the dog on a swinging leash is a flail
    for (const q of g.teams) {
      if (!q.sp || !q.dog.mine) continue;
      for (const n of g.npcs) {
        if (!zije(n) || !n.a || g.time < (n.flT || 0) || hyp(n.pos.x - q.dog.pos.x, n.pos.z - q.dog.pos.z) > 1.3) continue;
        n.flT = g.time + 0.4;
        const a = Math.atan2(n.pos.x - q.owner.pos.x, n.pos.z - q.owner.pos.z);
        zasah(g, n, { dmg: 45, vx: Math.sin(a) * 12, vy: 7, vz: Math.cos(a) * 12, by: q.owner });
      }
    }
    // pugs on my legs: I shake and cannot walk straight
    for (const e of g.ents) {
      if (!e.mine || !e.a) continue;
      const l = naNoze(g, e).length;
      e.nm = l;
      if (!l) {
        e.nmT = 0;
        continue;
      }
      // one pug, a few seconds, it only holds him back a little. Aiming is never disturbed
      e.nmT = (e.nmT || 0) + dt;
      e.vx -= e.vx * 1.6 * dt;
      e.vz -= e.vz * 1.6 * dt;
      if (every('hodr' + e.kind, 0.16)) bum('tr', e.pos, 0.25);
      if (e.nmT > 3.5) {
        e.nmT = 0;
        setres(g, e);
      }
    }
    for (const n of g.npcs) {
      if (n.type !== 'havet' || !n.a) continue;
      if (!n.o.k) continue;
      if (n.skT) {
        const k = (g.time - n.skT) / 0.85;
        n.a.air = k < 1 ? Math.sin(k * 3.14) * HAVET[n.o.k].sk : 0;
        if (k >= 1) n.skT = 0;
      }
      if (n.x.kn || n.knV) {
        n.knV = damp(n.knV || 0, n.x.kn || 0, 10, dt);
        const s = 1 + n.knV * 0.07;
        if (!n.mrt) n.a.mesh.scale.set(s * 1.05, s, s * 1.05);
        n.a.mesh.material.uniforms.uFlash?.value.set(1, 0.96, 0.85, Math.min(0.8, n.knV * 0.11));
        if (n.knV < 0.05 && !n.x.kn) ((n.knV = 0), n.a.mesh.scale.setScalar(1), n.a.mesh.material.uniforms.uFlash?.value.set(1, 1, 1, 0));
      }
      if (n.x.zl) {
        n.a.mesh.material.uniforms.uFlash?.value.set(1, 0.78, 0.12, 0.62);
        if (every('zl' + n.i, 0.18)) g.parts.add(n.pos.x + (Math.random() - 0.5) * 0.6, n.pos.y + 0.3 + Math.random() * 0.5, n.pos.z + (Math.random() - 0.5) * 0.6, 0, 0.7, 0, { c: [1, 0.85, 0.3], s: 0.06, d: 0.7, glow: 2 });
      }
      if (n.x.na && !n.mrt) {
        if (n.a.actn !== 'beg') n.a.do('beg', 60);
        n.a.air = 0.02 + Math.abs(Math.sin(g.time * 17 + n.i)) * 0.12;
      } else if (n.a.actn === 'beg') n.a.actn = null;
    }
    // red edge and the bar of the boss
    S.red = Math.max(0, S.red - dt * 1.8);
    const zd = g.me.zdr !== undefined && g.time - (g.me.zdrT || -99) < 9 ? 1 - g.me.zdr / 10 : 0,
      o = Math.max(S.red, zd * 0.75);
    if (Math.abs(o - (S.o || 0)) > 0.02 || (!o && S.o)) S.vig.style.opacity = S.o = r2(o);
    const B = g.npcs.find(n => zije(n) && HAVET[n.o.k]?.boss && hyp(n.pos.x - g.me.pos.x, n.pos.z - g.me.pos.z) < ((n.x.hp ?? 1) < 1 ? 45 : 15));
    if (!!B !== !!S.b) S.bar.className = B ? 'on' : '';
    S.b = B;
    if (B && every('hobar', 0.1)) {
      S.bar.firstChild.textContent = HAVET[B.o.k].n;
      S.bar.lastChild.firstChild.style.width = (B.x.hp ?? 1) * 100 + '%';
    }
  },
  host(g, dt) {
    if (!g.ui.game || g.ride) return;
    for (const n of g.npcs) if (n.type === 'havet' && !n.ov) zrod(n), (n.hp ??= HAVET[n.o.k].hp * (n.x.hp ?? 1)), (n.hpM ??= HAVET[n.o.k].hp);
    const k = g.npcs.reduce((a, n) => a + (zije(n) && n.vl ? 1 : 0), 0);
    if (S.bezi && !k && !S.q.length && (S.kl = (S.kl || 0) + dt) > 1.2) {
      // the pack is beaten
      S.bezi = 0;
      S.kl = 0;
      const D = g.md('hony');
      D.v = (D.v || 0) + 1;
      S.t = rnd(22, 38);
      g.save();
    }
    if (k) return void ((S.kl = 0), (S.t = Math.max(S.t, 3)));
    if (S.bezi || !S.vlny || g.mode || g.paused || g.duel || g.npcs.some(n => n.type === 'potvora')) return;
    S.t -= dt * (g.npcs.some(n => zije(n) && !n.klid && n.o.k !== 'hnizdo') ? 0.25 : 1); // not while you already have your hands full
    if (S.t > 0) return;
    // out of the ground in front of somebody who is on his feet
    const L = g.ents.filter(e => e.kind === 'owner' && !e.x.ko && !e.team.hid && e.team.dog.a),
      e = pick(L);
    if (!e) return;
    const a = (e === g.team0.owner ? g.cam.yaw : e.yaw) + rnd(-0.6, 0.6);
    for (let r = 13; r > 6; r--) {
      const x = e.pos.x + Math.sin(a) * r,
        z = e.pos.z + Math.cos(a) * r;
      if (g.W.dist(x, z) > 2 && !g.W.near(x, z, 1, []).length) return vlna(g, x, z);
    }
    S.t = 2;
  },
  act(g, e) {
    if (e.x.ko || e.down > 0) return null;
    if (e.nm) return { i: '🦵', n: 'SETŘÁST', pri: 9, f: () => setres(g, e) };
    {
      const pes = e.kind === 'dog',
        ik = k => (pes ? PSI[PRO[k]].i : WEAPONS[k].i),
        ber = k => (pes ? g.zuby.vezmi(PRO[k]) : vzit(g, k));
      const s = (S.st || []).find(s => s.je && hyp(s.x - e.pos.x, s.z - e.pos.z) < 2);
      if (!s) return null;
      const t = e.team;
      if (ma(g, s.k)) {
        if (pes ? g.zuby.S.k !== PRO[s.k] : t.guns.$a !== s.k) return { i: ik(s.k), n: 'VZÍT', pri: 8, f: () => ber(s.k) };
        const c = cenaUp(g, s.k);
        if (!c) return null;
        return {
          i: '⭐',
          n: c + ' KČ',
          pri: 8,
          f() {
            if (t.money < c) return void (fx('chyba'), g.ui.toast('Chybí ' + (c - t.money) + ' Kč'));
            g.earn(t, -c, NAME[s.k] + ' ⭐');
            const D = g.md('hony');
            (D.up ||= {})[s.k] = uroven(g, s.k) + 1;
            g.save();
            bum('kasa', null, 0.9);
            g.parts.burst(V3(s.x, s.m.position.y + 1.1, s.z), 40, [1, 0.8, 0.25], { v: 4, up: 6, s: 0.07, glow: 1.8 });
          },
        };
      }
      return {
        i: ik(s.k),
        n: PRICE[s.k] + ' KČ',
        pri: 8,
        f() {
          if (t.money < PRICE[s.k]) {
            fx('chyba');
            return g.ui.toast('Chybí ' + (PRICE[s.k] - t.money) + ' Kč');
          }
          g.earn(t, -PRICE[s.k], NAME[s.k]);
          bum('kasa', null, 0.9);
          g.giveWeapon(s.k);
          ber(s.k);
          // one crate, both armed
          g.pop(WEAPONS[s.k].i + (PRO[s.k] ? ' + ' + PSI[PRO[s.k]].i : ''), V3(s.x, s.m.position.y + 2.3, s.z), '#ffd23e');
          g.parts.burst(V3(s.x, s.m.position.y + 1.1, s.z), 26, [1, 0.8, 0.25], { v: 3, up: 5, s: 0.05, glow: 1.6 });
        },
      };
    }
  },
  bot(g, e, dt) {
    if (e.kind === 'dog' && e.call > 0 && !e.team.on) return false; // he hears the glass
    if (e.x.ko || e.down > 0 || !g.npcs.some(n => zije(n) && !n.klid)) return false;
    if (e.nm && every('hobs' + e.team.id + e.kind, 1.6)) setres(g, e);
    if (e.kind === 'owner') {
      if (every('hobf' + e.team.id, 0.42)) {
        const n = nej(g, e, 17, 1);
        if (n && WEAPONS[e.team.guns.$a]) g.zbFire(e.team, 0, { yaw: Math.atan2(n.pos.x - e.pos.x, n.pos.z - e.pos.z) });
      }
      return false;
    }
    const n = nej(g, e, e.team.on ? 3.2 : 12, 1);
    if (!n) return false;
    const d = hyp(n.pos.x - e.pos.x, n.pos.z - e.pos.z);
    e.in.m = 1;
    {
      const w = Math.atan2(n.pos.x - e.pos.x, n.pos.z - e.pos.z);
      e.in.x = Math.sin(w);
      e.in.z = Math.cos(w);
    }
    e.in.run = !e.team.on && d > 3;
    if (d < 1.9 && every('hobk' + e.team.id, 0.9)) kous(g, e, n);
    return true;
  },
  on: {
    // the dog's own ammunition
    zasah({ by, n }, g) {
      if (!n || n.type !== 'havet' || n.mrt || !by) return;
      const a = Math.atan2(n.pos.x - by.pos.x, n.pos.z - by.pos.z);
      zasah(g, n, { dmg: 60, vx: Math.sin(a) * 9, vy: 6, vz: Math.cos(a) * 9, by });
    },
    poop({ e }, g) {
      if (!e.mine || !S.bah || (g.md('hony').bos || {}).sef ||  hyp(e.pos.x - S.bah.x, e.pos.z - S.bah.z) > 4.5) return;
      if (g.simHost()) urazka(g);
      else g.send({ k: 'hony:nesrat' });
    },
    hurt(o, g) {
      if (o.n && o.n.type === 'havet') {
        o.done = 1;
        zasah(g, o.n, o);
      }
    },
  },
  msg: {
    pr1: (g, m) => prask(g, m),
    stop: (g, m) => stopka(g, m),
    mrt: (g, m) => g.maso.masakr(g, V3(m.x, g.W.height(m.x, m.z), m.z), m.vx, m.vz, 1.6),
    dop: (g, m) => dopad(g, m),
    sk(g, m) {
      const n = g.npcBy(m.i);
      if (n) n.skT = g.time;
      if (n && HAVET[n.o.k].boss) g.cinkani.kruh(m.x, m.z, HAVET[n.o.k].R || 3);
    },
    pr: (g, m) => zakop(g, m),
    zr: (g, m) => leti(g, m),
    nesrat: g => g.simHost() && urazka(g),
    kop: (g, m) => g.simHost() && kop(g, m),
    h: (g, m) => g.simHost() && ublizit(g, m),
    k: (g, m) => smrt(g, m),
    d(g, m) {
      hole(g, m.x, m.z, m.b);
      if (m.b) boss(g, m.s);
    },
    z: (g, m) => bum(m.z, { x: m.x, z: m.z2 }, 0.9),
    au(g, m) {
      const t = g.teams.find(q => q.id === m.t);
      if (t) hurt(g, m.d ? t.dog : t.owner, m);
    },
    kd(g, m) {
      const t = g.teams.find(q => q.id === m.t);
      if (t) t.dog.a.do('bark', 0.3);
    },
  },
};
function vzit(g, k) {
  const t = g.team0;
  if (t.guns.$a !== k) {
    if (t.guns.$b === k || !t.guns.$b) t.guns.$b = t.guns.$a;
    t.guns.$a = k;
  }
  t.gun = null;
  g.setGun(k);
}
const nej = (g, e, r, zly) => {
  let b = null,
    bd = r;
  for (const n of g.npcs) {
    if (!zije(n) || !n.a || n.x.al > 1.8 || (zly && (n.klid || n.o.k === 'hnizdo'))) continue;
    const d = hyp(n.pos.x - e.pos.x, n.pos.z - e.pos.z);
    if (d < bd) ((bd = d), (b = n));
  }
  return b;
};
// the dog leaps at it and tears it off its feet
function kous(g, e, n) {
  if (e.vis) return;
  if (HAVET[n.o.k].hp >= 40 && HAVET[n.o.k].ai !== 'nic' && g.time > (e.visC || 0)) {
    e.visC = g.time + 5.5;
    pak(g, 0.15, () => n.x.toc && ((e.vis = n), (e.visT = g.time + 2.3)));
  }
  if (g.time < (e.kouT || 0)) return;
  e.kouT = g.time + 0.42;
  const a = Math.atan2(n.pos.x - e.pos.x, n.pos.z - e.pos.z);
  e.yaw = a;
  e.vx += Math.sin(a) * 4;
  e.vz += Math.cos(a) * 4;
  e.a.do('bark', 0.3);
  fx('hryz', { x: e.pos.x, z: e.pos.z });
  bum('chcip', e.pos, 0.25);
  g.send({ k: 'hony:kd', t: e.team.id });
  zasah(g, n, { dmg: ma(g, 'okurkovnice') ? 48 : 30, vx: Math.sin(a) * 6, vz: Math.cos(a) * 6, vy: 5, by: e, b: 1 });
}
