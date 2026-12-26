// A small two-stroke engine, one for the whole park: pull cord, start, revs, seizing up. Made on the fly like the other effects.
import { audio as S } from '../audio.js';
let N = null;
const ready = () => S.ctx && S.on && S.ctx.state === 'running' && S.main;
const loud = (x, z) => {
  const d = S.lx === undefined ? 0 : Math.hypot(x - S.lx, z - S.lz);
  return d > 60 ? 0 : 1 / (1 + Math.max(0, d - 3) * 0.14);
};
function build() {
  const c = S.ctx,
    a = c.createOscillator(),
    b = c.createOscillator(),
    n = c.createBufferSource(),
    f = c.createBiquadFilter(),
    chop = c.createGain(),
    m = c.createGain(),
    ng = c.createGain(),
    g = c.createGain();
  a.type = 'sawtooth';
  b.type = 'square';
  n.buffer = S.noise;
  n.loop = true;
  ng.gain.value = 0.35;
  f.type = 'lowpass';
  f.Q.value = 3;
  // the slow square opens and shuts the exhaust: that is the brap, brap
  chop.gain.value = 0.55;
  m.gain.value = 0.45;
  b.connect(m);
  m.connect(chop.gain);
  a.connect(chop);
  n.connect(ng);
  ng.connect(chop);
  chop.connect(f);
  f.connect(g);
  g.gain.value = 0;
  g.connect(S.main);
  a.start();
  b.start();
  n.start();
  return { a, b, f, g };
}
// r 0..1 revs, vol 0..1, called every frame while it runs
export function motor(r, vol, x, z) {
  if (!ready()) return;
  if (!N || N.gen !== S.gen) {
    if (vol <= 0) return;
    N = build();
    N.gen = S.gen;
  }
  const t = S.ctx.currentTime,
    j = Math.random() * 0.06;
  N.a.frequency.setTargetAtTime((62 + 190 * r) * (1 + j), t, 0.03);
  N.b.frequency.setTargetAtTime(9 + 34 * r, t, 0.03);
  N.f.frequency.setTargetAtTime(500 + 2600 * r, t, 0.04);
  N.g.gain.setTargetAtTime(vol ? vol * (0.1 + 0.13 * r) * loud(x, z) : 0, t, 0.05);
}
const puff = (at, d, f0, f1, v, x, z, type = 'sawtooth') => {
  if (!ready()) return;
  const c = S.ctx,
    t = c.currentTime + at,
    o = c.createOscillator(),
    n = c.createBufferSource(),
    f = c.createBiquadFilter(),
    g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(f0, t);
  o.frequency.exponentialRampToValueAtTime(f1, t + d);
  n.buffer = S.noise;
  f.type = 'bandpass';
  f.frequency.setValueAtTime(f0 * 8, t);
  f.frequency.exponentialRampToValueAtTime(f1 * 8, t + d);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(v * loud(x, z), t + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0008, t + d);
  o.connect(g);
  n.connect(f);
  f.connect(g);
  g.connect(S.main);
  o.start(t);
  n.start(t);
  o.stop(t + d + 0.02);
  n.stop(t + d + 0.02);
  setTimeout(() => g.disconnect(), (at + d) * 1000 + 300);
};
export const cord = (x, z, last) => {
  puff(0, 0.3, 45, last ? 150 : 95, 0.3, x, z);
  if (!last) puff(0.3, 0.35, 70, 30, 0.2, x, z);
};
export const seize = (x, z) => [0, 0.16, 0.38, 0.72].forEach((d, i) => puff(d, 0.13, 80 - i * 12, 34, 0.32, x, z));
export const bang = (x, z) => {
  puff(0, 0.5, 170, 28, 0.9, x, z, 'square');
  puff(0.05, 0.9, 320, 40, 0.25, x, z);
};
