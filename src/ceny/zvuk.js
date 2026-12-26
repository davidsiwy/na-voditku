// Small dry sounds of the office: shutter, chalk, rubber stamp, typewriter, bell, beep. Made on the fly, nothing to download.
import { audio as S } from '../audio.js';
const near = (x, z) => (x === undefined || S.lx === undefined ? 1 : Math.max(0, 1 - Math.hypot(x - S.lx, z - S.lz) / 26));
const out = v => {
  const g = S.ctx.createGain();
  g.gain.value = v;
  g.connect(S.main || S.ctx.destination);
  setTimeout(() => g.disconnect(), 3500);
  return g;
};
const tone = (g, f, f2, at, d, v, type = 'sine') => {
  const c = S.ctx,
    o = c.createOscillator(),
    a = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(f, at);
  o.frequency.exponentialRampToValueAtTime(Math.max(20, f2), at + d);
  a.gain.setValueAtTime(0.0001, at);
  a.gain.exponentialRampToValueAtTime(v, at + 0.004);
  a.gain.exponentialRampToValueAtTime(0.0001, at + d);
  o.connect(a).connect(g);
  o.start(at);
  o.stop(at + d + 0.02);
};
let nb;
const noise = (g, at, d, f, q, v) => {
  const c = S.ctx;
  if (!nb) {
    nb = c.createBuffer(1, c.sampleRate, c.sampleRate);
    const b = nb.getChannelData(0);
    for (let i = 0; i < b.length; i++) b[i] = Math.random() * 2 - 1;
  }
  const s = c.createBufferSource(),
    b = c.createBiquadFilter(),
    a = c.createGain();
  s.buffer = nb;
  b.type = 'bandpass';
  b.frequency.value = f;
  b.Q.value = q;
  a.gain.setValueAtTime(v, at);
  a.gain.exponentialRampToValueAtTime(0.0001, at + d);
  s.connect(b).connect(a).connect(g);
  s.start(at, Math.random() * 0.5, d + 0.02);
};
const Z = {
  cvak(g, t) {
    noise(g, t, 0.03, 3800, 1.2, 0.9);
    noise(g, t + 0.075, 0.045, 2300, 1.2, 0.7);
    tone(g, 1900, 1500, t, 0.02, 0.2, 'square');
  },
  krida(g, t) {
    for (let i = 0; i < 3; i++) {
      noise(g, t + i * 0.17, 0.12, 4200 + i * 500, 6, 0.6);
      tone(g, 2350 + i * 160, 2900 + i * 120, t + i * 0.17, 0.1, 0.035);
    }
  },
  razitko(g, t) {
    tone(g, 130, 48, t, 0.2, 0.9);
    noise(g, t, 0.06, 700, 0.8, 0.9);
  },
  stroj(g, t) {
    noise(g, t, 0.028, 2600 + Math.random() * 900, 2, 0.7);
    tone(g, 320, 190, t, 0.03, 0.2, 'triangle');
  },
  pip(g, t) {
    tone(g, 1568, 1568, t, 0.09, 0.22, 'square');
  },
  zvon(g, t) {
    for (let i = 0; i < 3; i++)
      for (const [f, v, d] of [
        [622, 0.42, 1.6],
        [1244, 0.24, 1.1],
        [1866, 0.17, 0.8],
        [2614, 0.11, 0.5],
      ])
        tone(g, f, f * 0.998, t + i * 0.42, d, v);
  },
  blesk(g, t) {
    noise(g, t, 0.5, 5200, 0.7, 0.5);
    tone(g, 900, 5200, t, 0.45, 0.04);
  },
};
export const zvuk = (n, o = {}) => {
  if (!S.ctx || !S.on || S.ctx.state !== 'running') return;
  const v = (o.vol ?? 0.6) * near(o.x, o.z);
  if (v > 0.02) Z[n](out(v), S.ctx.currentTime + 0.003 + (o.at || 0));
};
