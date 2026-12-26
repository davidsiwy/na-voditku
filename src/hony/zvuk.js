// Shots, squeaks and thumps, all made by code so that they start at once.
import { audio as S, noise, every } from '../audio.js';
const out = (vol, P) => {
  const c = S.ctx,
    g = c.createGain();
  let v = vol;
  if (P && isFinite(P.x + P.z + S.lx + S.lz)) v *= 1 / (1 + Math.max(0, Math.hypot(P.x - S.lx, P.z - S.lz) - 4) * 0.12);
  g.gain.value = v;
  g.connect(S.main || c.destination);
  return g;
};
const nz = (g, t, d, f0, f1, v, type = 'lowpass') => {
  const c = S.ctx,
    s = c.createBufferSource(),
    f = c.createBiquadFilter(),
    e = c.createGain();
  s.buffer = noise();
  f.type = type;
  f.frequency.setValueAtTime(f0, t);
  f.frequency.exponentialRampToValueAtTime(f1, t + d);
  e.gain.setValueAtTime(v, t);
  e.gain.exponentialRampToValueAtTime(0.001, t + d);
  s.connect(f).connect(e).connect(g);
  s.start(t, Math.random());
  s.stop(t + d + 0.02);
};
const to = (g, t, d, f0, f1, v, type = 'sine') => {
  const c = S.ctx,
    o = c.createOscillator(),
    e = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(f0, t);
  o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + d);
  e.gain.setValueAtTime(v, t);
  e.gain.exponentialRampToValueAtTime(0.001, t + d);
  o.connect(e).connect(g);
  o.start(t);
  o.stop(t + d + 0.02);
};
const R = () => 0.93 + Math.random() * 0.14;
const Z = {
  parkomat: (g, t) => (nz(g, t, 0.09, 3800, 500, 0.8), to(g, t, 0.11, 330 * R(), 80, 0.7, 'triangle')),
  okurkovnice: (g, t) => (nz(g, t, 0.34, 5200, 160, 1.4), to(g, t, 0.26, 150, 34, 1.2), nz(g, t + 0.3, 0.05, 2400, 1500, 0.3, 'bandpass'), nz(g, t + 0.4, 0.05, 1800, 1200, 0.3, 'bandpass')),
  knedlomet: (g, t) => (nz(g, t, 0.05, 2600, 600, 0.7), to(g, t, 0.07, 210 * R(), 70, 0.7, 'square')),
  utopenec: (g, t) => (nz(g, t, 0.6, 700, 3400, 0.8, 'bandpass'), to(g, t, 0.3, 120, 50, 1)),
  vybuch: (g, t) => (nz(g, t, 0.9, 2600, 60, 1.7), to(g, t, 0.6, 105, 24, 1.7)),
  zem: (g, t) => (nz(g, t, 0.5, 260, 70, 1.3), to(g, t, 0.35, 70, 30, 0.9)),
  pisk: (g, t) => to(g, t, 0.13, 1250 * R(), 1900, 0.28, 'square'),
  chcip: (g, t) => (to(g, t, 0.3, 900 * R(), 170, 0.35, 'sawtooth'), nz(g, t, 0.08, 1400, 300, 0.6)),
  chro: (g, t) => (to(g, t, 0.28, 92 * R(), 58, 0.9, 'sawtooth'), nz(g, t, 0.28, 500, 200, 0.7)),
  mek: (g, t) => { for (let i = 0; i < 5; i++) to(g, t + i * 0.07, 0.06, 430 * R(), 390, 0.4, 'sawtooth'); },
  krev: (g, t) => (nz(g, t, 0.16, 900, 180, 1.3), nz(g, t + 0.05, 0.2, 420, 120, 1), to(g, t, 0.12, 180 * R(), 50, 0.7)),
  nabito: (g, t) => (to(g, t, 0.05, 300, 220, 0.3, 'square'), to(g, t + 0.09, 0.06, 520, 420, 0.3, 'square')),
  ohen: (g, t) => nz(g, t, 0.3, 700, 260, 0.6),
  sir: (g, t) => { for (let i = 0; i < 4; i++) to(g, t + i * 0.28, 0.27, i % 2 ? 620 : 880, i % 2 ? 640 : 860, 0.14, 'square'); },
  kra: (g, t) => { for (let i = 0; i < 2; i++) to(g, t + i * 0.2, 0.15, 520 * R(), 340, 0.32, 'sawtooth'); },
  kasa: (g, t) => (to(g, t, 0.12, 1320, 1320, 0.4, 'triangle'), to(g, t + 0.09, 0.3, 1760, 1760, 0.45, 'triangle')),
  golf: (g, t) => (nz(g, t, 0.06, 6000, 1400, 1.3), to(g, t, 0.05, 1900, 700, 0.8, 'triangle'), to(g, t, 0.2, 190, 48, 1.3), nz(g, t + 0.05, 0.35, 900, 3200, 0.4, 'bandpass')),
  tr: (g, t) => to(g, t, 0.07, 620, 940, 0.35, 'square'),
};
// sounds of other modules: pridejZvuk('id', (g, t, { nz, to, R }) => ...)
export const pridejZvuk = (k, f) => (Z[k] = (g, t) => f(g, t, { nz, to, R }));
// at most a few of one kind at once, a phone would choke
export function bum(n, P, vol = 0.5) {
  if (!S.ctx || !S.on || S.ctx.state !== 'running' || !Z[n] || !noise()) return;
  if (!every('hz' + n, n === 'knedlomet' ? 0.05 : 0.06)) return;
  Z[n](out(vol, P), S.ctx.currentTime);
}
