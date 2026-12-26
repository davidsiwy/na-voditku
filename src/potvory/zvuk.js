// Voices of the creatures, made on the fly like the other cartoon effects (nothing is downloaded).
import { audio as S } from '../audio.js';
const rnd = (a, b) => a + Math.random() * (b - a);

// one output per sound: quieter with distance, left or right of the camera
function place(vol, x, z) {
  const c = S.ctx,
    g = c.createGain();
  let v = vol,
    to = S.main;
  if (x !== undefined && S.lx !== undefined) {
    const dx = x - S.lx,
      dz = z - S.lz,
      d = Math.hypot(dx, dz);
    v *= d > 90 ? 0 : 1 / (1 + Math.max(0, d - 4) * 0.13);
    if (c.createStereoPanner) {
      const p = c.createStereoPanner();
      p.pan.value = Math.max(-0.8, Math.min(0.8, -Math.sin(Math.atan2(dx, dz) - S.lyaw) * Math.min(1, d / 6)));
      p.connect(S.main);
      to = p;
    }
  }
  g.gain.value = v;
  g.connect(to);
  return g;
}
function tone(g, f0, f1, t, d, type = 'sine', v = 1, a = 0.004) {
  const c = S.ctx,
    o = c.createOscillator(),
    e = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(Math.max(20, f0), t);
  if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + d);
  e.gain.setValueAtTime(0, t);
  e.gain.linearRampToValueAtTime(v, t + a);
  e.gain.exponentialRampToValueAtTime(0.001, t + d);
  o.connect(e);
  e.connect(g);
  o.start(t);
  o.stop(t + d + 0.03);
  return o;
}
function hiss(g, t, d, f0, f1, q = 1, v = 1, type = 'bandpass', a = 0.005) {
  const c = S.ctx,
    s = c.createBufferSource(),
    f = c.createBiquadFilter(),
    e = c.createGain();
  s.buffer = S.noise;
  s.loop = true;
  f.type = type;
  f.Q.value = q;
  f.frequency.setValueAtTime(f0, t);
  f.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + d);
  e.gain.setValueAtTime(0, t);
  e.gain.linearRampToValueAtTime(v, t + a);
  e.gain.exponentialRampToValueAtTime(0.001, t + d);
  s.connect(f);
  f.connect(e);
  e.connect(g);
  s.start(t, Math.random());
  s.stop(t + d + 0.03);
}
// a throat: buzzing cords through a mouth that opens and closes
function throat(g, t, d, f, form, v = 0.8, wob = 0.12) {
  const c = S.ctx,
    o = c.createOscillator(),
    b = c.createBiquadFilter(),
    e = c.createGain();
  o.type = 'sawtooth';
  o.frequency.setValueAtTime(f, t);
  for (let i = 1; i <= 8; i++) o.frequency.linearRampToValueAtTime(f * rnd(1 - wob, 1 + wob), t + (d * i) / 8);
  b.type = 'bandpass';
  b.Q.value = 3.2;
  form.forEach((h, i) => (i ? b.frequency.linearRampToValueAtTime(h, t + (d * i) / (form.length - 1)) : b.frequency.setValueAtTime(h, t)));
  e.gain.setValueAtTime(0, t);
  e.gain.linearRampToValueAtTime(v, t + Math.min(0.05, d * 0.3));
  e.gain.setValueAtTime(v, t + d * 0.7);
  e.gain.exponentialRampToValueAtTime(0.001, t + d);
  o.connect(b);
  b.connect(e);
  e.connect(g);
  o.start(t);
  o.stop(t + d + 0.03);
}
const Z = {
  // --- common ---
  zeme(g, t) {
    // something moves under the lawn
    tone(g, 46, 30, t, 1.1, 'sine', 0.9, 0.2);
    hiss(g, t, 1, 160, 90, 1.4, 0.7, 'bandpass', 0.2);
  },
  ven(g, t, p = 1) {
    tone(g, 240 * p, 620 * p, t, 0.09, 'triangle', 0.7, 0.002);
    tone(g, 130, 42, t + 0.05, 0.3, 'sine', 1, 0.003);
    hiss(g, t + 0.03, 0.5, 1400, 300, 0.7, 0.7);
  },
  rana(g, t, p = 1) {
    // the good hit: soft, low, juicy
    tone(g, 150 * p, 52, t, 0.2, 'sine', 1, 0.002);
    hiss(g, t, 0.09, 1500, 420, 0.8, 0.7, 'lowpass');
  },
  cvak(g, t) {
    // the bad hit: hard surface
    tone(g, 1900, 1500, t, 0.09, 'square', 0.12, 0.001);
    tone(g, 2700, 2650, t, 0.22, 'sine', 0.22, 0.001);
    hiss(g, t, 0.03, 5200, 3000, 2, 0.4);
  },
  hvezdy(g, t) {
    [1568, 1865, 1480, 1760, 1397].forEach((f, i) => tone(g, f, f, t + i * 0.13, 0.16, 'sine', 0.12));
  },
  guma(g, t, p = 0.5) {
    // rubber being stretched, p 0..1
    tone(g, 180 + p * 340, 230 + p * 420, t, 0.16, 'triangle', 0.3);
    hiss(g, t, 0.12, 900 + p * 1400, 1300 + p * 1800, 5, 0.22);
  },
  prak(g, t) {
    // the rubber let go
    tone(g, 520, 90, t, 0.2, 'triangle', 0.7, 0.002);
    hiss(g, t + 0.02, 0.5, 600, 3400, 0.9, 0.5);
  },
  dolu(g, t) {
    tone(g, 700, 110, t, 0.4, 'triangle', 0.4);
    hiss(g, t + 0.3, 0.2, 700, 200, 0.8, 0.6, 'lowpass');
  },
  let_(g, t) {
    tone(g, 1500, 520, t, 0.9, 'sine', 0.2, 0.05);
  },
  // --- gnome ---
  bruci(g, t, p = 1) {
    for (let i = 0; i < 3; i++) throat(g, t + i * 0.17, 0.15, 128 * p * rnd(0.9, 1.1), [420, 700, 380], 0.8);
  },
  nadech(g, t) {
    hiss(g, t, 0.5, 500, 2300, 1.6, 0.45, 'bandpass', 0.3);
  },
  tuk(g, t, p = 1) {
    // plaster, hollow
    tone(g, 620 * p, 430 * p, t, 0.09, 'triangle', 0.8, 0.001);
    tone(g, 1240 * p, 980 * p, t, 0.05, 'square', 0.12, 0.001);
    hiss(g, t, 0.05, 2600, 1200, 1, 0.35);
  },
  dup(g, t) {
    tone(g, 96, 60, t, 0.08, 'sine', 0.7, 0.002);
    hiss(g, t, 0.05, 700, 300, 0.8, 0.4, 'lowpass');
  },
  // --- carp ---
  blub(g, t) {
    [0, 0.09, 0.2].forEach(d => tone(g, rnd(240, 320), rnd(620, 820), t + d, 0.08, 'sine', 0.5));
  },
  facka(g, t) {
    hiss(g, t, 0.05, 3800, 1500, 0.8, 1);
    hiss(g, t + 0.02, 0.13, 1300, 420, 0.8, 0.6);
    tone(g, 260, 110, t, 0.07, 'sine', 0.5);
  },
  cvach(g, t) {
    hiss(g, t, 0.09, rnd(700, 1000), 2200, 2.4, 0.4);
    tone(g, 180, 300, t, 0.07, 'sine', 0.25);
  },
  // --- keg ---
  frk(g, t) {
    // a bull through a tap
    hiss(g, t, 0.32, 900, 380, 1.1, 0.9);
    throat(g, t, 0.34, 62, [300, 240], 0.7);
  },
  kopyto(g, t) {
    hiss(g, t, 0.16, 500, 1100, 1.2, 0.5);
    tone(g, 180, 120, t, 0.06, 'triangle', 0.5);
  },
  sud(g, t) {
    // full barrel being hit
    tone(g, 190, 150, t, 0.5, 'sine', 0.8, 0.002);
    tone(g, 410, 380, t, 0.3, 'sine', 0.35, 0.002);
    hiss(g, t, 0.05, 1500, 600, 0.8, 0.5);
    g.connect(S.rev);
  },
  prazdny(g, t) {
    tone(g, 620, 600, t, 1, 'sine', 0.6, 0.002);
    tone(g, 1480, 1450, t, 0.7, 'sine', 0.3, 0.002);
    g.connect(S.rev);
  },
  strik(g, t) {
    hiss(g, t, 0.4, 2200, 4200, 0.7, 0.55);
    hiss(g, t, 0.4, 600, 500, 1, 0.35);
  },
  // --- mole ---
  vrta(g, t) {
    throat(g, t, 0.5, 40, [180, 260, 160], 0.7, 0.3);
    hiss(g, t, 0.5, 260, 200, 1.6, 0.6, 'bandpass', 0.08);
  },
  cvrk(g, t) {
    tone(g, 2100, 2500, t, 0.03, 'square', 0.14, 0.001);
  },
  fik(g, t) {
    // the nose
    tone(g, 760, 1900, t, 0.1, 'triangle', 0.6);
    tone(g, 1900, 1050, t + 0.1, 0.22, 'triangle', 0.5);
  },
  // --- dumpling ---
  testo(g, t) {
    hiss(g, t, 0.2, 420, 900, 2.6, 0.7);
    tone(g, 130, 210, t, 0.14, 'sine', 0.6);
  },
  polk(g, t) {
    tone(g, 420, 90, t, 0.24, 'sine', 0.9);
    hiss(g, t + 0.18, 0.12, 500, 220, 1.2, 0.6, 'lowpass');
  },
  krup(g, t) {
    // thread through dough
    hiss(g, t, 0.07, 3400, 900, 1.2, 0.7);
    tone(g, 330, 180, t + 0.02, 0.09, 'triangle', 0.4);
  },
  // --- statue ---
  bim(g, t, p = 1) {
    for (const [f, v, d] of [[196, 0.7, 1.6], [392, 0.35, 1.2], [523, 0.3, 1], [831, 0.18, 0.7]]) tone(g, f * p, f * p, t, d, 'sine', v, 0.002);
    hiss(g, t, 0.04, 3000, 1400, 1, 0.5);
    g.connect(S.rev);
  },
  krok(g, t) {
    tone(g, 74, 40, t, 0.24, 'sine', 1, 0.003);
    tone(g, 230, 215, t, 0.16, 'sine', 0.22, 0.002);
  },
  // --- block of flats ---
  dum(g, t) {
    tone(g, 58, 26, t, 0.6, 'sine', 1, 0.004);
    hiss(g, t, 0.35, 300, 80, 0.7, 0.9, 'lowpass');
  },
  zvonek(g, t) {
    for (let i = 0; i < 9; i++) tone(g, 420, 410, t + i * 0.045, 0.04, 'square', 0.18, 0.001);
  },
  // --- stork ---
  klap(g, t) {
    for (let i = 0; i < 9; i++) hiss(g, t + i * (0.075 - i * 0.003), 0.03, 1900, 1300, 4, 0.9);
  },
  mavnuti(g, t) {
    hiss(g, t, 0.24, 380, 900, 0.9, 0.7, 'bandpass', 0.08);
  },
};
export function zvuk(n, o = {}) {
  if (!S.ctx || !S.on || S.ctx.state !== 'running' || !S.noise) return;
  const f = Z[n];
  if (!f) return;
  const g = place(o.vol ?? 0.7, o.x, o.z);
  f(g, S.ctx.currentTime + (o.at || 0) + 0.003, o.p);
  setTimeout(() => g.disconnect(), 3200 + (o.at || 0) * 1000);
}
