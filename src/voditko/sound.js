// The voice of the leash. It creaks, sings higher the harder it is pulled and twangs when it goes tight,
// so both players hear what is about to happen before it does.
import { audio } from '../audio.js';

const ready = () => audio.ctx && audio.on && audio.ctx.state === 'running' && audio.main;

// volume and side by distance from the camera, the same curve as in audio.js
function out(vol, x, z) {
  const c = audio.ctx,
    g = c.createGain();
  let v = vol,
    last = g;
  if (x !== undefined && audio.lx !== undefined) {
    const dx = x - audio.lx,
      dz = z - audio.lz,
      d = Math.hypot(dx, dz);
    v *= d > 80 ? 0 : 1 / (1 + Math.max(0, d - 3) * 0.16);
    if (c.createStereoPanner) {
      const p = c.createStereoPanner();
      p.pan.value = Math.max(-0.8, Math.min(0.8, -Math.sin(Math.atan2(dx, dz) - audio.lyaw) * Math.min(1, d / 6)));
      g.connect(p);
      last = p;
    }
  }
  last.connect(audio.main);
  g.gain.value = v;
  setTimeout(() => last.disconnect(), 1800);
  return g;
}

function tone(g, f0, f1, at, len, type, vol) {
  const c = audio.ctx,
    o = c.createOscillator(),
    e = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(f0, at);
  o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), at + len);
  e.gain.setValueAtTime(0, at);
  e.gain.linearRampToValueAtTime(vol, at + 0.004);
  e.gain.exponentialRampToValueAtTime(0.001, at + len);
  o.connect(e);
  e.connect(g);
  o.start(at);
  o.stop(at + len + 0.02);
  return o;
}

function noise(g, at, len, f0, f1, q, vol) {
  const c = audio.ctx,
    s = c.createBufferSource(),
    f = c.createBiquadFilter(),
    e = c.createGain();
  s.buffer = audio.noise;
  s.loop = true;
  f.type = 'bandpass';
  f.Q.value = q;
  f.frequency.setValueAtTime(f0, at);
  f.frequency.exponentialRampToValueAtTime(Math.max(30, f1), at + len);
  e.gain.setValueAtTime(0, at);
  e.gain.linearRampToValueAtTime(vol, at + 0.006);
  e.gain.exponentialRampToValueAtTime(0.001, at + len);
  s.connect(f);
  f.connect(e);
  e.connect(g);
  s.start(at, Math.random());
  s.stop(at + len + 0.02);
}

export const sound = {
  // the strap goes tight: a plucked string, k = how hard (0..1), low = heavy chain
  twang(k, x, z, low = 0) {
    if (!ready()) return;
    const g = out(0.25 + k * 0.5, x, z),
      t = audio.ctx.currentTime,
      f = (low ? 62 : 104) * (1 + k * 0.8);
    tone(g, f * 1.5, f, t, 0.5 + k * 0.35, 'triangle', 0.8);
    tone(g, f * 3.02, f * 2, t, 0.22 + k * 0.2, 'sawtooth', 0.14);
    noise(g, t, 0.05, 2600, 900, 0.9, 0.7);
  },
  // leather under tension, k = 0..1 rises until somebody lets go
  creak(k, x, z) {
    if (!ready()) return;
    const g = out(0.1 + k * 0.2, x, z),
      t = audio.ctx.currentTime,
      f = 190 + k * 620;
    for (let i = 0; i < 3; i++) tone(g, f * (1 + i * 0.07), f * (1.05 + i * 0.09), t + i * 0.045, 0.05, 'sawtooth', 0.3);
  },
  // rubber: stretching goes up, the shot is a long falling boing
  rubber(k, x, z) {
    if (!ready()) return;
    const g = out(0.16 + k * 0.16, x, z),
      t = audio.ctx.currentTime;
    tone(g, 120 + k * 420, 150 + k * 520, t, 0.12, 'triangle', 0.5);
  },
  shot(k, x, z) {
    if (!ready()) return;
    const g = out(0.55, x, z),
      t = audio.ctx.currentTime,
      o = tone(g, 520 + k * 300, 90, t, 0.6, 'triangle', 0.7),
      l = audio.ctx.createOscillator(),
      a = audio.ctx.createGain();
    l.frequency.setValueAtTime(26, t);
    l.frequency.linearRampToValueAtTime(10, t + 0.5);
    a.gain.value = 60;
    l.connect(a);
    a.connect(o.frequency);
    l.start(t);
    l.stop(t + 0.6);
    noise(g, t, 0.3, 700, 4200, 0.7, 0.5);
  },
  // heels or a belly over the ground
  scrape(k, x, z, hard = 0) {
    if (!ready()) return;
    const g = out(0.12 + k * 0.25, x, z),
      t = audio.ctx.currentTime;
    noise(g, t, 0.26, hard ? 2100 : 900, hard ? 1300 : 420, hard ? 2.4 : 0.8, 0.9);
  },
  // hej (low) and rup (high)
  beat(up, x, z, k = 0) {
    if (!ready()) return;
    const g = out(up ? 0.75 : 0.5, x, z),
      t = audio.ctx.currentTime,
      f = (up ? 190 : 118) * (1 + k * 0.12);
    tone(g, f * 1.9, f, t, up ? 0.2 : 0.14, 'sine', 1);
    noise(g, t, 0.03, up ? 2200 : 1300, 700, 1, 0.35);
  },
  // something heavy leaves the ground
  cork(k, x, z) {
    if (!ready()) return;
    const g = out(0.9, x, z),
      t = audio.ctx.currentTime;
    tone(g, 90, 640 + k * 200, t, 0.1, 'sine', 1);
    tone(g, 210, 60, t + 0.09, 0.35, 'triangle', 0.8);
    noise(g, t + 0.06, 0.3, 500, 160, 0.7, 0.9);
  },
};
