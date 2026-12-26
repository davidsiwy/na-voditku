// Sound: real recordings (CC0), cartoon effects made on the fly, ambience and pub music. Spoken lines are in hlasy/hlas.js.
let on0 = true; try { on0 = localStorage.getItem('navoditkuS') !== '0'; } catch { } const S = { ctx: null, on: on0, buf: null, idx: null, vol: 1, cool: {} }; const rnd = (a, b) => a + Math.random() * (b - a);
export const audio = S;
// iPhones mute web audio with the ring switch unless a media element plays; every touch also wakes a sleeping context
let med; const silent = () => { const n = 4000, b = new Uint8Array(44 + n), v = new DataView(b.buffer), w = (o, s) => [...s].forEach((c, i) => b[o + i] = c.charCodeAt(0)); w(0, 'RIFF'); v.setUint32(4, 36 + n, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); w(36, 'data'); v.setUint32(40, n, true); b.fill(128, 44); return URL.createObjectURL(new Blob([b], { type: 'audio/wav' })); };
const IPHONE = /[?&]iph/.test(location.search) || /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Mac/.test(navigator.platform));
// "playback" also plays with the ring switch off, but a running phone call forbids it; "ambient" mixes into the call
const session = type => {
  try {
    if (navigator.audioSession && navigator.audioSession.type !== type) navigator.audioSession.type = type;
  } catch {}
};
const running = () => !!S.ctx && S.ctx.state === 'running';
let tryT = -9e9,
  firstT = 0,
  tries = 0,
  checkT = 0;
function resume() {
  const p = S.ctx.resume();
  p && p.catch && p.catch(() => {});
}
// somebody else owns the sound (a call): stop fighting for it and mix in
function mixIn() {
  if (!navigator.audioSession || S.amb) return;
  S.amb = 1;
  S.onAmb && S.onAmb();
  if (med) med.pause();
  session('ambient');
  resume();
}
// called by every touch. Costs nothing while the sound runs; waking it is expensive on an iPhone, so with pauses
let bad = 0,
  lastC = 0,
  rebT = -9e9;
// an iPhone often says that the sound runs while nothing comes out: the only proof is a clock that moves
setInterval(() => {
  const c = S.ctx;
  if (!c || !S.on || document.hidden) return void (bad = 0);
  bad = c.state === 'running' && c.currentTime - lastC > 0.2 && (!IPHONE || S.amb || (med && !med.paused)) ? 0 : bad + 1;
  lastC = c.currentTime;
}, 1000);
// throws the whole sound away and builds a new one, inside the touch
export function rebuild(amb) {
  const c = S.ctx;
  rebT = performance.now();
  bad = tries = 0;
  tryT = -9e9;
  S.amb = amb ? 1 : 0;
  if (med) (med.pause(), (med = null));
  forget();
  S.ctx = null;
  try {
    c && c.close().catch(() => {});
  } catch {}
  initAudio();
  if (amb && S.onAmb) S.onAmb();
}
export function unlock() {
  if (!S.ctx) {
    if (IPHONE) ((S.gest = 1), initAudio());
    return;
  }
  if (IPHONE && S.on && bad >= 3 && performance.now() - rebT > 4000) return rebuild(!S.amb);
  const ok = running();
  if (ok) tries = 0;
  if (ok && (!IPHONE || S.amb || !S.on || (med && !med.paused))) return;
  const t = performance.now();
  if (t - tryT < (tries > 4 ? 4000 : tries > 1 ? 1200 : 250)) return;
  tryT = t;
  if (!tries++) firstT = t;
  if (!ok) {
    if (IPHONE && t - firstT > 900) mixIn();
    resume();
    try {
      const s = S.ctx.createBufferSource();
      s.buffer = S.ctx.createBuffer(1, 1, 22050);
      s.connect(S.ctx.destination);
      s.start(0);
    } catch {}
    // still silent a moment after a touch means that a call holds it
    clearTimeout(checkT);
    // (a slow start of the page is not a call, so it gets two chances)
    if (IPHONE)
      checkT = setTimeout(() => {
        if (running() || document.hidden) return;
        resume();
        checkT = setTimeout(() => !running() && !document.hidden && mixIn(), 700);
      }, 800);
  }
  if (IPHONE && !S.amb && S.on) {
    if (!med) {
      med = document.createElement('audio');
      med.src = silent();
      med.loop = true;
      med.preload = 'auto';
      med.setAttribute('playsinline', '');
      med.setAttribute('x-webkit-airplay', 'deny');
    }
    if (med.paused) {
      const p = med.play();
      p && p.catch && p.catch(() => {});
    }
  }
}
// a call that comes in the middle of the game: the browser says "interrupted" and does not come back by itself
function watch() {
  S.ctx.addEventListener('statechange', () => {
    if (S.ctx.state !== 'interrupted' || document.hidden) return;
    tries = 0;
    mixIn();
    for (const d of [300, 1500, 4000]) setTimeout(() => !running() && !document.hidden && resume(), d);
  });
}
for (const k of ['pointerup', 'touchend', 'click', 'keydown']) addEventListener(k, unlock, { capture: true, passive: true });
addEventListener('pointerdown', e => e.pointerType === 'mouse' && unlock(), { capture: true, passive: true });
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    if (med) med.pause();
    return;
  }
  tries = 0;
  if (!S.ctx) return;
  // back from another app: the call may be over, so try the full sound once more
  if (!running()) resume();
  if (med && S.on && !S.amb) med.play().catch(() => {});
});
export const noise = () => S.noise;
export async function initAudio() {
  if (S.ctx) { unlock(); return; } if (IPHONE && !S.gest) return; session(S.amb ? 'ambient' : 'playback'); const A = window.AudioContext || window.webkitAudioContext; if (!A) return; const c = S.ctx = new A(); watch(); S.comp = c.createDynamicsCompressor(); S.comp.threshold.value = -14; S.comp.ratio.value = 5; S.comp.connect(c.destination); S.gen = (S.gen || 0) + 1; S.duk = c.createGain(); S.duk.connect(S.comp); S.main = c.createGain(); S.main.gain.value = S.on ? .9 : 0; S.main.connect(S.duk); voicePath(c);
  const n = c.sampleRate * 1.5, b = S.noise = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; const ir = c.createBuffer(2, c.sampleRate * .9, c.sampleRate); for (let k = 0; k < 2; k++) { const q = ir.getChannelData(k); for (let i = 0; i < q.length; i++) q[i] = (Math.random() * 2 - 1) * (1 - i / q.length) ** 3; } S.rev = c.createConvolver(); S.rev.buffer = ir; const rg = c.createGain(); rg.gain.value = .22; S.rev.connect(rg); rg.connect(S.main); c.resume(); unlock();
  if (S.buf) { ambience(); return; } const [ab, ix] = await Promise.all([fetch('snd/s.mp3').then(r => r.arrayBuffer()), fetch('snd/s.json').then(r => r.json())]); S.idx = ix; S.buf = await new Promise((r, j) => { const p = c.decodeAudioData(ab, r, j); if (p && p.catch) p.catch(j); }).catch(() => null); ambience();
}
// speech has its own way out: made even, bright enough for a phone speaker, and never pressed down by the shots
function voicePath(c) {
  const v = (S.voice = c.createGain()),
    h = c.createBiquadFilter(),
    p = c.createBiquadFilter(),
    k = c.createDynamicsCompressor(),
    o = (S.vout = c.createGain());
  v.gain.value = 2;
  h.type = 'highpass';
  h.frequency.value = 170;
  p.type = 'peaking';
  p.frequency.value = 2400;
  p.gain.value = 5;
  k.threshold.value = -24;
  k.ratio.value = 6;
  o.gain.value = S.on ? 0.95 : 0;
  v.connect(h).connect(p).connect(k).connect(o).connect(c.destination);
}
export function duck(on) {
  if (S.duk && !!on !== !!S.dk) S.duk.gain.setTargetAtTime((S.dk = on) ? 0.42 : 1, S.ctx.currentTime, 0.09);
}
export function menuMusic(on) { S.menu = on; }
export function setSound(on) { S.on = on; try { localStorage.setItem('navoditkuS', on ? '1' : '0'); } catch { } if (!on && med) med.pause(); else if (on) { if (IPHONE) { S.gest = 1; rebuild(0); } else unlock(); } if (S.vout) S.vout.gain.setTargetAtTime(on ? 0.95 : 0, S.ctx.currentTime, .05); if (S.main) S.main.gain.setTargetAtTime(on ? .9 : 0, S.ctx.currentTime, .05); }
export function listener(x, z, yaw) { S.lx = x; S.lz = z; S.lyaw = yaw; }
function place(vol, x, z) { const c = S.ctx, g = c.createGain(); let v = vol; if (x !== undefined && S.lx !== undefined) { const dx = x - S.lx, dz = z - S.lz, d = Math.hypot(dx, dz); v *= 1 / (1 + Math.max(0, d - 3) * .16); if (d > 90) v = 0; if (c.createStereoPanner) { const p = c.createStereoPanner(); const a = Math.atan2(dx, dz) - S.lyaw; p.pan.value = Math.max(-.8, Math.min(.8, -Math.sin(a) * Math.min(1, d / 6))); g.connect(p); p.connect(S.main); } else g.connect(S.main); } else g.connect(S.main); g.gain.value = v; return g; }
// recorded sample
export function sample(n, o = {}) { if (!S.buf || !S.on) return null; const l = S.idx[n]; if (!l) return null; const [t, d] = l[o.i ?? Math.floor(Math.random() * l.length)], c = S.ctx, s = c.createBufferSource(); s.buffer = S.buf; s.playbackRate.value = o.rate || 1; const g = place(o.vol ?? .8, o.x, o.z); s.connect(g); if (o.rev) g.connect(S.rev); if (o.loop) { s.loop = true; s.loopStart = t; s.loopEnd = t + d; s.start(0, t); } else s.start(c.currentTime + (o.at || 0), t, o.dur || d); return { s, g, stop: (f = .2) => { g.gain.setTargetAtTime(0, c.currentTime, f / 3); s.stop(c.currentTime + f + .1); } }; }
// ---- synthesised cartoon effects ----
function tone(g, f0, f1, t, d, type = 'sine', v = 1, a = .004) { const c = S.ctx, o = c.createOscillator(), e = c.createGain(); o.type = type; o.frequency.setValueAtTime(Math.max(20, f0), t); if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + d); e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(v, t + a); e.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(e); e.connect(g); o.start(t); o.stop(t + d + .02); return o; }
function hiss(g, t, d, f0, f1, q = 1, v = 1, type = 'bandpass', a = .005) { const c = S.ctx, s = c.createBufferSource(), f = c.createBiquadFilter(), e = c.createGain(); s.buffer = S.noise; s.loop = true; f.type = type; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + d); e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(v, t + a); e.gain.exponentialRampToValueAtTime(.001, t + d); s.connect(f); f.connect(e); e.connect(g); s.start(t, Math.random()); s.stop(t + d + .02); }
const FX = {
  // blows and falls: a deep thud, a slap, teeth, a groan (never a word), wet glass, a cork, leaves, a spade
  bouch(g, t, p = 1) { tone(g, 105 * p, 52 * p, t, .17, 'sine', 1, .001); tone(g, 190 * p, 80 * p, t, .06, 'triangle', .5, .001); hiss(g, t, .05, 1100, 300, .7, .5, 'lowpass'); },
  plesk(g, t, p = 1) { hiss(g, t, .07, 2100 * p, 1200 * p, .8, 1); hiss(g, t + .012, .16, 900 * p, 300, .7, .6, 'lowpass'); tone(g, 150, 70, t, .1, 'sine', .7, .001); },
  chnap(g, t, p = 1) { hiss(g, t, .018, 3600 * p, 3000, 3, 1); tone(g, 720 * p, 300 * p, t, .05, 'square', .22, .001); hiss(g, t + .05, .03, 1900, 1300, 3, .5); },
  hek(g, t, p = 1) { const c = S.ctx, f = c.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 3; f.frequency.setValueAtTime(760 * p, t); f.frequency.exponentialRampToValueAtTime(360 * p, t + .34); f.connect(g); tone(f, 165 * p, 88 * p, t, .38, 'sawtooth', 1.3, .03); hiss(g, t, .2, 800, 500, 1, .12); },
  au(g, t, p = 1) { const c = S.ctx, f = c.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 2.4; f.frequency.setValueAtTime(900 * p, t); f.frequency.linearRampToValueAtTime(1150 * p, t + .5); f.connect(g); tone(f, 210 * p, 330 * p, t, .62, 'sawtooth', .9, .05); tone(f, 214 * p, 322 * p, t, .6, 'sawtooth', .5, .05); },
  vrz(g, t, p = 1) { tone(g, 1150 * p, 760 * p, t, .2, 'triangle', .28, .02); tone(g, 1730 * p, 1130 * p, t, .18, 'sine', .14, .02); hiss(g, t, .18, 2400, 1700, 6, .25); },
  plop(g, t) { tone(g, 170, 760, t, .09, 'sine', 1, .004); hiss(g, t + .08, .05, 1600, 700, 1, .35); },
  zapich(g, t) { tone(g, 140, 60, t, .12, 'sine', 1, .001); hiss(g, t, .09, 700, 180, .8, .9, 'lowpass'); tone(g, 90, 84, t + .05, .35, 'triangle', .3, .01); },
  sust(g, t) { for (let i = 0; i < 6; i++) hiss(g, t + i * .05 + Math.random() * .03, .09, rnd(2600, 5200), rnd(1800, 3000), 1.4, .4); },
  basa(g, t) { tone(g, 90, 46, t, .14, 'sine', 1.4, .001); },
  harm(g, t, p = 1) { const f = S.ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 1900; f.connect(g); for (const m of [262, 330, 392, 524]) { tone(f, m * p, m * p, t, .5, 'sawtooth', .16, .05); tone(f, m * p * 1.007, m * p * 1.007, t, .5, 'square', .06, .05); } },
  cink(g, t) { for (const [f, v, d] of [[2093, .5, 1.1], [3310, .42, .8], [4870, .3, .5], [6640, .18, .35], [2790, .2, .9]]) { tone(g, f * rnd(.99, 1.01), f, t, d, 'sine', v * .5, .001); tone(g, f * 1.013, f * 1.013, t + .012, d * .8, 'sine', v * .32, .001); } hiss(g, t, .03, 6000, 4000, .8, .35); g.connect(S.rev); },
  bongo(g, t, p = 1) { tone(g, 330 * p, 190 * p, t, .11, 'sine', .8, .002); hiss(g, t, .025, 1800, 900, 1, .22); },
  boing(g, t) { const o = tone(g, 180, 420, t, .55, 'triangle', .55); const c = S.ctx, l = c.createOscillator(), a = c.createGain(); l.frequency.setValueAtTime(22, t); l.frequency.linearRampToValueAtTime(9, t + .5); a.gain.value = 90; l.connect(a); a.connect(o.frequency); l.start(t); l.stop(t + .6); },
  start(g, t) { hiss(g, t, .35, 500, 3800, .7, .5); tone(g, 300, 1500, t, .28, 'sawtooth', .10); }, svist(g, t) { hiss(g, t, .22, 900, 2600, 1.2, .35); },
  drzka(g, t) { tone(g, 150, 45, t, .22, 'sine', 1, .002); hiss(g, t, .16, 700, 160, .6, .8, 'lowpass'); hiss(g, t + .12, .5, 1300, 380, 1.1, .32); tone(g, 900, 240, t + .02, .26, 'triangle', .16); },
  bum(g, t) { tone(g, 120, 50, t, .18, 'sine', .9, .002); hiss(g, t, .07, 900, 300, .7, .5, 'lowpass'); }, bowling(g, t) { [0, .05, .09, .16, .2].forEach((d, i) => { tone(g, 900 - i * 90, 500, t + d, .10, 'square', .10, .001); hiss(g, t + d, .05, 2600, 1300, 2, .35); }); tone(g, 100, 45, t, .2, 'sine', .8); },
  prd(g, t) { const d = rnd(.25, .7), c = S.ctx, o = c.createOscillator(), e = c.createGain(), f = c.createBiquadFilter(); o.type = 'sawtooth'; const b = rnd(68, 105); o.frequency.setValueAtTime(b, t); for (let i = 0; i < 14; i++) o.frequency.linearRampToValueAtTime(b * rnd(.75, 1.25), t + d * i / 14); f.type = 'lowpass'; f.frequency.value = rnd(420, 700); f.Q.value = 4; e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(.7, t + .02); e.gain.setValueAtTime(.6, t + d * .7); e.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(f); f.connect(e); e.connect(g); o.start(t); o.stop(t + d + .02); hiss(g, t, d, 260, 160, 2, .3); },
  krk(g, t) { const c = S.ctx, o = c.createOscillator(), e = c.createGain(), f = c.createBiquadFilter(), d = rnd(.55, 1.0); o.type = 'sawtooth'; o.frequency.setValueAtTime(95, t); for (let i = 0; i < 24; i++) o.frequency.linearRampToValueAtTime(80 + 55 * Math.sin(i / 24 * 3.1) + rnd(-20, 20), t + d * i / 24); f.type = 'bandpass'; f.frequency.setValueAtTime(420, t); f.frequency.linearRampToValueAtTime(880, t + d * .4); f.frequency.linearRampToValueAtTime(380, t + d); f.Q.value = 2.2; e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(1.1, t + .04); e.gain.setValueAtTime(.9, t + d * .7); e.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(f); f.connect(e); e.connect(g); o.start(t); o.stop(t + d + .02); g.connect(S.rev); },
  skyt(g, t) { tone(g, 420, 980, t, .09, 'triangle', .5); hiss(g, t + .08, .05, 1500, 700, 2, .3); }, bobek(g, t) { tone(g, 340, 120, t, .10, 'sine', .7); hiss(g, t + .09, .08, 500, 200, 1, .5, 'lowpass'); }, hrk(g, t) { hiss(g, t, .16, 700, 1500, 3, .8); tone(g, 260, 180, t, .15, 'sawtooth', .25); hiss(g, t + .14, .2, 1500, 500, 2, .4); },
  napni(g, t) { tone(g, 240, 420, t, .12, 'sawtooth', .08); hiss(g, t, .10, 1800, 2600, 4, .25); }, retez(g, t) { for (let i = 0; i < 6; i++) { const k = t + i * rnd(.02, .05); tone(g, rnd(2400, 4600), 2200, k, .06, 'square', .05, .001); hiss(g, k, .03, 5200, 3200, 3, .25); } }, prask(g, t) { hiss(g, t, .08, 3200, 700, .7, .9); tone(g, 700, 150, t, .1, 'triangle', .4); },
  mince(g, t) { [0, .07].forEach((d, i) => { tone(g, i ? 1976 : 1319, i ? 1976 : 1319, t + d, i ? .42 : .1, 'square', .11, .002); tone(g, i ? 3951 : 2637, i ? 3951 : 2637, t + d, .2, 'sine', .08, .002); }); }, bod(g, t) { [523, 659, 784].forEach((f, i) => tone(g, f, f, t + i * .06, .18, 'triangle', .3)); }, ukol(g, t) { [392, 523, 659, 784, 1047].forEach((f, i) => { tone(g, f, f, t + i * .09, .3, 'triangle', .3); tone(g, f * 1.5, f * 1.5, t + i * .09, .2, 'sine', .1); }); }, spatne(g, t) { [330, 262, 196].forEach((f, i) => tone(g, f, f * .96, t + i * .14, .22, 'sawtooth', .13)); }, klik(g, t) { tone(g, 900, 600, t, .05, 'triangle', .3, .001); },
  zprava(g, t) { for (const d of [0, .16]) { tone(g, 1319, 1319, t + d, .10, 'sine', .35); tone(g, 1976, 1976, t + d + .07, .16, 'sine', .3); } hiss(g, t + .4, .25, 160, 130, 6, .7); hiss(g, t + .8, .25, 160, 130, 6, .7); }, hlas(g, t, p = 1) { const f = rnd(150, 230) * p; tone(g, f, f * rnd(.8, 1.25), t, .07, 'square', .5, .004); },
  jehla(g, t) { tone(g, 1800, 260, t, .5, 'sine', .4); tone(g, 90, 60, t, .7, 'sawtooth', .18); hiss(g, t, .6, 300, 5000, 1, .25); g.connect(S.rev); }, bt(g, t) { [880, 1174, 1568].forEach((f, i) => tone(g, f, f, t + i * .08, .1, 'sine', .3)); }, btx(g, t) { [1174, 880, 587].forEach((f, i) => tone(g, f, f, t + i * .1, .12, 'sine', .3)); }, kousnuti(g, t) { hiss(g, t, .05, 2600, 1200, 1.4, .8); hiss(g, t + .07, .06, 1800, 800, 1.2, .5); }, kvik(g, t) { tone(g, 1500, 2600, t, .09, 'triangle', .3); tone(g, 2300, 1500, t + .09, .12, 'triangle', .25); }, krokT(g, t) { hiss(g, t, .06, rnd(900, 1500), 500, .8, .35, 'bandpass'); }, smyk(g, t) { hiss(g, t, .3, 1500, 700, .9, .35); }, plesk(g, t) { hiss(g, t, .08, 1200, 400, .8, .6); tone(g, 200, 90, t, .08, 'sine', .5); }
};
export function fx(n, o = {}) { if (!S.ctx || !S.on || S.ctx.state !== 'running') return; const f = FX[n]; if (!f) return; const g = place(o.vol ?? .7, o.x, o.z); f(g, S.ctx.currentTime + (o.at || 0) + .003, o.p); setTimeout(() => g.disconnect(), 2600); }
export function every(k, s) { const t = performance.now() / 1000; if ((S.cool[k] || 0) > t) return false; S.cool[k] = t + s; return true; }
// continuous layers with a target volume
const L = {}; export function layer(n, v, o = {}) { if (!S.buf) return; let l = L[n]; if (!l) { if (v < .01) return; l = L[n] = sample(o.s || n, { loop: true, vol: 0, rate: o.rate || 1 }); if (!l) { delete L[n]; return; } } l.g.gain.setTargetAtTime(v, S.ctx.currentTime, .25); if (o.rate) l.s.playbackRate.setTargetAtTime(o.rate, S.ctx.currentTime, .1); if (v < .005 && !l.off) { l.off = setTimeout(() => { try { l.s.stop(); } catch { } if (L[n] === l) delete L[n]; }, 1800); } else if (v >= .005 && l.off) { clearTimeout(l.off); l.off = 0; } }
function forget() { for (const k in L) { clearTimeout(L[k].off); delete L[k]; } pee = null; mus = null; S.dk = 0; } let night = false; export function ambience(n = night) { night = n; layer('ptaci', n ? 0 : .55); layer('cvrcci', n ? .5 : 0); layer('vitr', .10); }
// pee stream: filtered noise with a wobble
let pee = null; export function stream(v) { if (!S.ctx || !S.on) return; if (!pee) { if (v <= 0) return; const c = S.ctx, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = S.noise; s.loop = true; f.type = 'bandpass'; f.frequency.value = 2300; f.Q.value = .9; g.gain.value = 0; s.connect(f); f.connect(g); g.connect(S.main); s.start(); pee = { s, f, g }; } pee.g.gain.setTargetAtTime(v * .22, S.ctx.currentTime, .06); pee.f.frequency.setTargetAtTime(1900 + Math.random() * 900, S.ctx.currentTime, .05); }
// pub music: a tiny oom-pah band that only plays near the pub
const N = f => 440 * 2 ** ((f - 69) / 12); let mus = null; export function music(v) {
  if (!S.ctx || !S.buf) return; if (!mus) { if (v < .02) return; const c = S.ctx, g = c.createGain(), f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 2400; g.gain.value = 0; f.connect(g); g.connect(S.main); mus = { g, f, t: c.currentTime + .1, i: 0 }; } mus.g.gain.setTargetAtTime(v * .30 * (S.duck || 1), S.ctx.currentTime, .4); if (v < .01) { mus.t = Math.max(mus.t, S.ctx.currentTime); return; }
  const b = .23, ch = [[48, 64, 67, 72], [48, 64, 67, 72], [43, 62, 65, 71], [43, 62, 65, 71], [43, 62, 65, 71], [43, 62, 65, 71], [48, 64, 67, 72], [48, 64, 67, 72], [53, 65, 69, 72], [53, 65, 69, 72], [48, 64, 67, 72], [48, 64, 67, 72], [43, 62, 65, 71], [43, 62, 65, 71], [48, 64, 67, 72], [48, 64, 67, 72]], mel = [76, 0, 79, 76, 72, 0, 76, 0, 74, 0, 77, 74, 71, 0, 67, 0, 74, 0, 77, 79, 77, 0, 74, 0, 76, 79, 84, 79, 76, 0, 72, 0, 81, 0, 84, 81, 77, 0, 81, 0, 79, 0, 76, 72, 76, 0, 79, 0, 77, 76, 74, 71, 67, 69, 71, 74, 72, 0, 76, 72, 72, 0, 0, 0];
  while (mus.t < S.ctx.currentTime + .5) { const i = mus.i, bar = Math.floor(i / 4) % 16, k = i % 4, C = ch[bar], t = mus.t; if (k === 0) tone(mus.f, N(C[0] - 12), N(C[0] - 12), t, .24, 'triangle', .95, .01); if (k === 2) tone(mus.f, N(C[0] - 5), N(C[0] - 5), t, .22, 'triangle', .8, .01); if (k % 2 === 1) for (const q of C.slice(1)) tone(mus.f, N(q - 12), N(q - 12), t, .12, 'sawtooth', .13, .008); const m = mel[i % 64]; if (m) { tone(mus.f, N(m), N(m), t, .24, 'square', .13, .012); tone(mus.f, N(m) * 1.006, N(m) * 1.006, t, .24, 'sawtooth', .10, .012); } mus.i++; mus.t += b; }
}
// for modules that still call say(text, {x, z}): the voices live in hlasy/hlas.js, which plugs itself in here
export const say = (t, o) => S.say && S.say(null, t, o);
