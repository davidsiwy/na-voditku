// Sounds that only the shows need: a sizzling grill that can go silent, and roaring hot air.
import { audio } from '../audio.js';
let syc = null;
const loop = (type, freq, q) => {
  const c = audio.ctx,
    s = c.createBufferSource(),
    f = c.createBiquadFilter(),
    g = c.createGain();
  s.buffer = audio.noise;
  s.loop = true;
  f.type = type;
  f.frequency.value = freq;
  f.Q.value = q;
  g.gain.value = 0;
  s.connect(f);
  f.connect(g);
  g.connect(audio.main);
  s.start();
  return { f, g };
};
// fry: 0..1 fat on the coals, roar: 0..1 hot air under the tent
export function sizzle(fry, roar = 0) {
  if (!audio.ctx || !audio.noise || !audio.main) return;
  if (!syc) {
    if (fry <= 0 && roar <= 0) return;
    syc = { a: loop('highpass', 5200, 0.6), b: loop('lowpass', 420, 0.8) };
  }
  const t = audio.ctx.currentTime;
  syc.a.g.gain.setTargetAtTime(fry * (0.05 + Math.random() * 0.05), t, 0.03);
  syc.b.g.gain.setTargetAtTime(roar * 0.35, t, 0.15);
}
