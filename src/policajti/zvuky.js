// Sounds only the police make, built from the game's own audio context (nothing is loaded).
import { audio } from '../audio.js';
const rnd = (a, b) => a + Math.random() * (b - a);
// quieter with distance, left or right of the camera
function out(vol, x, z) {
  const c = audio.ctx,
    g = c.createGain();
  let v = vol;
  if (x !== undefined && audio.lx !== undefined) {
    const dx = x - audio.lx,
      dz = z - audio.lz,
      d = Math.hypot(dx, dz);
    v *= d > 80 ? 0 : 1 / (1 + Math.max(0, d - 4) * 0.12);
    if (c.createStereoPanner) {
      const p = c.createStereoPanner();
      p.pan.value = Math.max(-0.8, Math.min(0.8, -Math.sin(Math.atan2(dx, dz) - audio.lyaw) * Math.min(1, d / 6)));
      g.connect(p);
      p.connect(audio.main);
    } else g.connect(audio.main);
  } else g.connect(audio.main);
  g.gain.value = v;
  return g;
}
function tone(g, f0, f1, t, d, type, v, a = 0.004) {
  const c = audio.ctx,
    o = c.createOscillator(),
    e = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(f0, t);
  if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + d);
  e.gain.setValueAtTime(0, t);
  e.gain.linearRampToValueAtTime(v, t + a);
  e.gain.exponentialRampToValueAtTime(0.001, t + d);
  o.connect(e);
  e.connect(g);
  o.start(t);
  o.stop(t + d + 0.02);
  return o;
}
function hiss(g, t, d, f0, f1, q, v) {
  const c = audio.ctx,
    s = c.createBufferSource(),
    f = c.createBiquadFilter(),
    e = c.createGain();
  s.buffer = audio.noise;
  s.loop = true;
  f.type = 'bandpass';
  f.Q.value = q;
  f.frequency.setValueAtTime(f0, t);
  f.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + d);
  e.gain.setValueAtTime(0, t);
  e.gain.linearRampToValueAtTime(v, t + 0.01);
  e.gain.exponentialRampToValueAtTime(0.001, t + d);
  s.connect(f);
  f.connect(e);
  e.connect(g);
  s.start(t, Math.random());
  s.stop(t + d + 0.02);
}
const Z = {
  // whistle with a pea in it
  pistalka(g, t, p = 1) {
    for (const [at, d] of p > 1 ? [[0, 0.16], [0.22, 0.5]] : [[0, 0.42]]) {
      for (const f of [2080, 2350]) {
        const o = tone(g, f, f * 1.01, t + at, d, 'square', 0.1, 0.012),
          l = audio.ctx.createOscillator(),
          k = audio.ctx.createGain();
        l.frequency.value = 34;
        k.gain.value = 130;
        l.connect(k);
        k.connect(o.frequency);
        l.start(t + at);
        l.stop(t + at + d);
      }
      hiss(g, t + at, d, 5200, 4600, 2, 0.12);
    }
  },
  susti(g, t) {
    for (let i = 0; i < 4; i++) hiss(g, t + i * rnd(0.05, 0.09), rnd(0.07, 0.14), rnd(3200, 6200), rnd(2200, 3600), 0.8, rnd(0.25, 0.5));
  },
  // one word of the count: higher and higher
  slovo(g, t, p = 0) {
    const f = 330 * 2 ** (p / 6);
    tone(g, f, f, t, 0.16, 'triangle', 0.4);
    tone(g, f / 2, f / 2, t, 0.2, 'sine', 0.35);
  },
  bum(g, t) {
    tone(g, 150, 48, t, 0.34, 'sine', 1, 0.002);
    tone(g, 660, 640, t, 0.3, 'square', 0.12);
    tone(g, 990, 960, t + 0.03, 0.28, 'square', 0.08);
    hiss(g, t, 0.1, 1200, 400, 0.7, 0.5);
  },
  telefon(g, t) {
    for (const d of [0, 0.09, 0.18]) tone(g, 1180 + (d ? 160 : 0), 1180, t + d, 0.07, 'sine', 0.22);
  },
  pero(g, t) {
    for (let i = 0; i < 3; i++) hiss(g, t + i * 0.07, 0.05, rnd(2600, 4200), rnd(2000, 3000), 5, 0.3);
  },
  sit(g, t) {
    hiss(g, t, 0.28, 700, 2600, 1, 0.6);
    tone(g, 260, 520, t + 0.04, 0.2, 'triangle', 0.15);
  },
  klec(g, t) {
    for (let i = 0; i < 5; i++) tone(g, rnd(700, 1500), rnd(300, 500), t + i * 0.035, 0.22, 'square', 0.07, 0.001);
    tone(g, 130, 60, t, 0.25, 'sine', 0.8, 0.002);
    hiss(g, t, 0.12, 2600, 900, 1, 0.5);
  },
  kolecko(g, t) {
    const f = rnd(900, 1300);
    tone(g, f, f * 1.35, t, 0.13, 'sine', 0.13, 0.03);
  },
  balon(g, t, p = 0) {
    hiss(g, t, 0.35, 420 + p * 500, 300 + p * 400, 1.4, 0.45);
    tone(g, 180 + p * 220, 200 + p * 260, t, 0.3, 'triangle', 0.08, 0.05);
  },
  prask(g, t) {
    hiss(g, t, 0.09, 2400, 500, 0.6, 1);
    tone(g, 420, 90, t, 0.12, 'triangle', 0.6, 0.001);
  },
  dusot(g, t) {
    tone(g, 92, 52, t, 0.12, 'sine', 0.8, 0.002);
    hiss(g, t, 0.07, 500, 200, 0.8, 0.35);
  },
};
export function zvuk(n, o = {}) {
  if (!audio.ctx || !audio.on || !audio.main || audio.ctx.state !== 'running' || !Z[n]) return;
  const g = out(o.vol ?? 0.7, o.x, o.z);
  Z[n](g, audio.ctx.currentTime + 0.004 + (o.at || 0), o.p);
  setTimeout(() => g.disconnect(), 2200);
}
