// Sounds of big things, made on the fly.
import { audio as S } from '../audio.js';
const hyp = Math.hypot;
function out(vol, x, z) {
  if (!S.ctx || !S.on || S.ctx.state !== 'running') return null;
  const d = S.lx === undefined ? 0 : hyp(x - S.lx, z - S.lz);
  if (d > 90) return null;
  const g = S.ctx.createGain();
  g.gain.value = vol / (1 + Math.max(0, d - 3) * 0.12);
  g.connect(S.main);
  return g;
}
function tone(g, f, t, d, v, type = 'sine', f1 = f) {
  const c = S.ctx,
    o = c.createOscillator(),
    e = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(f, t);
  if (f1 !== f) o.frequency.exponentialRampToValueAtTime(f1, t + d);
  e.gain.setValueAtTime(0, t);
  e.gain.linearRampToValueAtTime(v, t + 0.004);
  e.gain.exponentialRampToValueAtTime(0.001, t + d);
  o.connect(e);
  e.connect(g);
  o.start(t);
  o.stop(t + d + 0.02);
}
function noise(g, t, d, f, v, q = 1) {
  const c = S.ctx,
    s = c.createBufferSource(),
    b = c.createBiquadFilter(),
    e = c.createGain();
  s.buffer = S.noise;
  s.loop = true;
  b.type = 'bandpass';
  b.frequency.value = f;
  b.Q.value = q;
  e.gain.setValueAtTime(0, t);
  e.gain.linearRampToValueAtTime(v, t + 0.01);
  e.gain.exponentialRampToValueAtTime(0.001, t + d);
  s.connect(b);
  b.connect(e);
  e.connect(g);
  s.start(t, Math.random());
  s.stop(t + d + 0.02);
}
const SCALE = [262, 294, 330, 392, 440, 523, 587, 659, 784, 880];
export const snd = {
  // the big bell: several partials that do not quite agree
  zvon(x, z, k = 1) {
    const g = out(0.5 * k, x, z);
    if (!g) return;
    const t = S.ctx.currentTime;
    for (const [f, v, d] of [[110, 0.5, 3.4], [220, 0.5, 2.6], [262, 0.35, 2.2], [331, 0.25, 1.6], [440, 0.3, 1.2], [662, 0.2, 0.7]]) tone(g, f, t, d, v * 0.6);
    noise(g, t, 0.05, 2400, 0.4);
    if (S.rev) g.connect(S.rev);
  },
  // one hammered string, i = how far it rolled
  klavir(x, z, i, k = 1) {
    const g = out(0.32 * k, x, z);
    if (!g) return;
    const t = S.ctx.currentTime,
      f = SCALE[i % SCALE.length];
    tone(g, f, t, 0.7, 0.6, 'triangle');
    tone(g, f * 2.004, t, 0.35, 0.25);
  },
  // everything at once: the lid came down on the keys
  akord(x, z, k = 1) {
    const g = out(0.4 * k, x, z);
    if (!g) return;
    const t = S.ctx.currentTime;
    for (const f of [98, 104, 139, 175, 208, 247, 311, 370]) tone(g, f * (1 + Math.random() * 0.01), t + Math.random() * 0.04, 1.5, 0.22, 'triangle');
    noise(g, t, 0.12, 300, 0.7);
  },
  // short piece of a scrape, called again and again while something slides
  skrip(x, z, k, hard) {
    const g = out(0.3 * k, x, z);
    if (!g) return;
    const t = S.ctx.currentTime;
    noise(g, t, 0.26, hard ? 1900 + Math.random() * 900 : 420 + Math.random() * 160, hard ? 0.5 : 0.9, hard ? 5 : 1.2);
  },
  kutali(x, z, k) {
    const g = out(0.35 * k, x, z);
    if (!g) return;
    noise(g, S.ctx.currentTime, 0.2, 150 + Math.random() * 60, 1.2, 1.5);
  },
  rana(x, z, k, hollow) {
    const g = out(0.75 * k, x, z);
    if (!g) return;
    const t = S.ctx.currentTime;
    tone(g, hollow ? 190 : 110, t, 0.3, 0.9, 'sine', hollow ? 120 : 45);
    if (hollow) tone(g, 540, t, 0.5, 0.2);
    noise(g, t, 0.14, 700, 0.9);
    for (let i = 0; i < 3; i++) noise(g, t + 0.1 + i * 0.09, 0.05, 1400 + i * 500, 0.3);
  },
  // the needle of the scale ticks up
  tik(x, z, i) {
    const g = out(0.3, x, z);
    if (g) tone(g, 700 + i * 60, S.ctx.currentTime, 0.05, 0.5, 'square');
  },
  // dry pulley
  vrz(x, z) {
    const g = out(0.35, x, z);
    if (!g) return;
    const t = S.ctx.currentTime,
      f = 420 + Math.random() * 90;
    tone(g, f, t, 0.24, 0.28, 'sawtooth', f * 1.5);
    noise(g, t, 0.2, 1500, 0.3, 6);
  },
  krida(x, z) {
    const g = out(0.4, x, z);
    if (!g) return;
    const t = S.ctx.currentTime;
    for (let i = 0; i < 5; i++) noise(g, t + i * 0.16, 0.12, 2600 + (i % 2) * 900, 0.5, 3);
  },
};
