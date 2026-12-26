// Speech: plays the recorded line of whoever speaks, moves his mouth by its loudness, and mumbles when there is no
// recording. One voice near the player at a time. Nothing here needs speech synthesis of the browser.
import { audio as S, noise } from '../audio.js';
import { VOICES, voiceOf } from './kdo.js';

const FAR = 24, // metres from the camera, farther nobody is heard
  RATE = 22050,
  HOP = 0.04, // the mouth moves 25 times a second
  packs = {}, // voice -> { p: promise, d: ArrayBuffer }
  clips = new Map(); // decoded lines, the oldest go first
let index = null,
  asked = 0,
  dec = null,
  cur = null,
  next = null;
export const missing = new Set(); // lines that had to be mumbled, for the tests

const now = () => performance.now() / 1000;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

export function loadIndex() {
  if (asked++) return;
  fetch('hlas/index.json?' + __VER__)
    .then(r => (r.ok ? r.json() : null))
    .then(j => (index = j))
    .catch(() => setTimeout(() => (asked = 0), 8000));
}
// null: he has no recordings of his own, undefined: not known yet
export function loadPack(v) {
  if (!index) return undefined;
  if (!index.v[v]) return null;
  return (packs[v] ||= {
    p: fetch(`hlas/${v}.mp3?${index.v[v]}`)
      .then(r => (r.ok ? r.arrayBuffer() : Promise.reject(r.status)))
      .then(d => (packs[v].d = d))
      .catch(() => {
        setTimeout(() => delete packs[v], 5000);
        return null;
      }),
  });
}
// recordings are 22 kHz; decoding them at that rate takes half the memory of the speaker's 48 kHz
function decode(b) {
  // (an iPhone sometimes never answers from the offline one)
  try {
    if (/iPhone|iPad|iPod/.test(navigator.userAgent)) dec = S.ctx;
    dec ||= new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(1, RATE, RATE);
  } catch {
    dec = S.ctx;
  }
  return new Promise((ok, no) => {
    const p = dec.decodeAudioData(b, ok, no);
    p && p.catch && p.catch(no);
  });
}
// whose recording fits this speaker: his own, a relative's, anybody's
function choose(text, who) {
  const have = index && index.t[text];
  if (!have) return null;
  const me = VOICES[who.v] || VOICES.m;
  if (have[who.v]) return { v: who.v, c: have[who.v], r: who.r };
  if (me.kin && have[me.kin]) return { v: me.kin, c: have[me.kin], r: who.r * (me.r || 1), radio: me.radio };
  const high = v => v === 'f' || VOICES[v].kin === 'f',
    list = Object.keys(have).filter(v => VOICES[v]),
    v = list.find(x => high(x) === high(who.v)) || list[0];
  if (!v) return null;
  const r = (who.r * (me.r || 1)) / (VOICES[v].r || 1);
  return { v, c: have[v], r: r * (high(v) === high(who.v) ? 1 : high(v) ? 0.8 : 1.26), radio: me.radio };
}
async function clip(q) {
  const key = q.v + '|' + q.c[0];
  let k = clips.get(key);
  if (!k) {
    const p = loadPack(q.v),
      d = p && (p.d || (await p.p));
    if (!d) return null;
    const buf = await decode(d.slice(q.c[0], q.c[0] + q.c[1]));
    k = measure(buf);
    if (clips.size > 36) clips.delete(clips.keys().next().value);
  } else clips.delete(key);
  clips.set(key, k);
  return k;
}
// loudness in small steps for the mouth, and where the sound really starts (mp3 adds a bit of silence)
function measure(buf) {
  const d = buf.getChannelData(0),
    n = Math.round(HOP * buf.sampleRate),
    env = new Float32Array(Math.ceil(d.length / n));
  let top = 0.02;
  for (let i = 0; i < env.length; i++) {
    let s = 0;
    const a = i * n,
      b = Math.min(d.length, a + n);
    for (let k = a; k < b; k += 3) s += d[k] * d[k];
    env[i] = Math.sqrt((s * 3) / (b - a));
    if (env[i] > top) top = env[i];
  }
  let k = 0;
  while (k < d.length && Math.abs(d[k]) < 0.012) k++;
  for (let i = 0; i < env.length; i++) env[i] = clamp(env[i] / top, 0, 1) ** 0.7;
  return { buf, env, t0: Math.max(0, k / buf.sampleRate - 0.015) };
}
// loudness and side by where he stands; o = {x,z} of the speaker
function placeGain(o) {
  if (!o || S.lx === undefined) return [1, 0];
  const dx = o.x - S.lx,
    dz = o.z - S.lz,
    d = Math.hypot(dx, dz);
  if (d > FAR) return [0, 0];
  const a = Math.atan2(dx, dz) - S.lyaw;
  return [(1 / (1 + Math.max(0, d - 6) * 0.17)) * Math.min(1, (FAR - d) / 5), clamp(-Math.sin(a) * Math.min(1, d / 7), -0.75, 0.75)];
}
function chain(q) {
  const c = S.ctx,
    g = c.createGain(),
    pan = c.createStereoPanner ? c.createStereoPanner() : null;
  let first = g;
  if (q && q.radio) {
    const f = c.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = 1400;
    f.Q.value = 0.8;
    f.connect(g);
    first = f;
  }
  if (pan) g.connect(pan).connect(S.voice);
  else g.connect(S.voice);
  return { first, g, pan };
}
function stopCur(fade = 0.05) {
  const k = cur;
  cur = null;
  if (!k) return;
  if (k.e && k.e.a) k.e.a.face.voi = -1;
  if (k.src) {
    const t = S.ctx.currentTime;
    k.g.gain.cancelScheduledValues(t);
    k.g.gain.setTargetAtTime(0, t, fade / 3);
    for (const s of k.src)
      try {
        s.stop(t + fade + 0.05);
      } catch {}
  }
}
export function hush() {
  next = null;
  stopCur();
}
export const speaking = e => !!cur && (!e || cur.e === e);

// e = body or person (may be null: then only o.x, o.z and o.v), returns about how many seconds it will take
export function speak(e, text, o = {}) {
  if (!text) return 0;
  const who = o.v ? { v: o.v, r: 1 } : e ? voiceOf(e) : { v: 'm', r: 1 },
    q = choose(text, who),
    len = q ? q.c[2] / 1000 / q.r : 0.35 + text.length * 0.06;
  if (!S.on || !S.ctx || S.ctx.state !== 'running') return len;
  const at = e ? e.pos : o.x !== undefined ? { x: o.x, z: o.z } : null,
    loud = placeGain(at)[0];
  if (loud < 0.04) return len;
  const job = { e, text, who, q, at, len, force: o.force ? 1 : 0, face: o.face, vol: o.vol ?? 1 };
  if (cur) {
    const t = now(),
      left = cur.end - t;
    if (o.now || cur.e === e || (job.force && !cur.force) || left < 0.12) stopCur();
    else {
      // an answer waits for the end of the question, but not long
      if (job.force && left < 1.3) next = { job, until: t + 1.6 };
      return len;
    }
  }
  next = null;
  begin(job);
  return len;
}
S.say = speak;
function begin(job) {
  const t = now();
  cur = { ...job, t0: t, end: t + job.len + 1, env: null };
  const me = cur;
  if (!job.q) {
    missing.add(job.text);
    return mumble(me);
  }
  clip(job.q)
    .catch(() => null)
    .then(k => {
      if (cur !== me) return;
      if (now() - t > 2.5) return stopCur(); // came too late, he is already doing something else
      if (!k) return mumble(me);
      const c = S.ctx,
        s = c.createBufferSource(),
        w = chain(job.q);
      s.buffer = k.buf;
      s.playbackRate.value = job.q.r;
      s.connect(w.first);
      Object.assign(me, w, { src: [s], env: k.env, off: k.t0, rate: job.q.r });
      level(me, 1);
      me.t0 = now();
      me.end = me.t0 + (k.buf.duration - k.t0) / job.q.r;
      s.start(0, k.t0);
    });
}
function level(k, first) {
  if (!k.g) return;
  const [v, p] = placeGain(k.e ? k.e.pos : k.at),
    t = S.ctx.currentTime,
    vol = v * 1.35 * k.vol;
  if (first) {
    k.g.gain.value = vol;
    if (k.pan) k.pan.pan.value = p;
  } else {
    k.g.gain.setTargetAtTime(vol, t, 0.06);
    if (k.pan) k.pan.pan.setTargetAtTime(p, t, 0.08);
  }
}
// ---------- mumbling: the right number of syllables with the right vowels, but no words ----------
const VOW = { a: [750, 1250], e: [530, 1750], i: [320, 2250], o: [480, 900], u: [340, 720] };
function mumble(k) {
  const c = S.ctx,
    V = VOICES[k.who.v] || VOICES.m,
    size = (V.size || 1) * Math.sqrt(k.who.r),
    base = 150 * (V.pitch || 1) * k.who.r,
    step = 0.135 / (V.speed || 1),
    w = chain(V),
    osc = c.createOscillator(),
    f1 = c.createBiquadFilter(),
    f2 = c.createBiquadFilter(),
    g1 = c.createGain(),
    hs = c.createBufferSource(),
    hf = c.createBiquadFilter(),
    hg = c.createGain();
  osc.type = 'sawtooth';
  f1.type = f2.type = 'bandpass';
  f1.Q.value = 5;
  f2.Q.value = 7;
  g1.gain.value = hg.gain.value = 0;
  osc.connect(f1).connect(g1);
  osc.connect(f2).connect(g1);
  g1.connect(w.first);
  hs.buffer = noise();
  hs.loop = true;
  hf.type = 'highpass';
  hf.frequency.value = 3400;
  hs.connect(hf).connect(hg).connect(w.first);
  const parts = (k.text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().match(/[^aeiouy]*[aeiouy]+/g) || ['a']).slice(0, 22),
    ask = /\?/.test(k.text),
    t0 = c.currentTime + 0.02,
    env = [];
  let t = t0;
  parts.forEach((s, i) => {
    const v = VOW[{ y: 'i' }[s.at(-1)] || s.at(-1)],
      d = step * (0.8 + ((i * 7) % 5) * 0.1) * (i === parts.length - 1 ? 1.5 : 1),
      gap = /[.,!?]/.test(s) ? 0.16 : 0;
    t += gap;
    const q = i / parts.length,
      p = base * (1.12 - 0.22 * q + ((i * 5) % 3) * 0.05 + (ask && i === parts.length - 1 ? 0.35 : 0));
    osc.frequency.setTargetAtTime(p, t, 0.025);
    f1.frequency.setTargetAtTime(v[0] * size, t, 0.018);
    f2.frequency.setTargetAtTime(v[1] * size, t, 0.018);
    if (/[scz]/.test(s)) {
      hg.gain.setTargetAtTime(0.16, t - 0.01, 0.008);
      hg.gain.setTargetAtTime(0, t + 0.04, 0.012);
    }
    g1.gain.setTargetAtTime(1.5, t + 0.03, 0.014);
    g1.gain.setTargetAtTime(0.12, t + d * 0.78, 0.02);
    for (let x = Math.round((t - t0) / HOP), e = Math.round((t - t0 + d) / HOP); x < e; x++) env[x] = x === e - 1 ? 0.2 : 0.8;
    t += d;
  });
  g1.gain.setTargetAtTime(0, t, 0.03);
  osc.start(t0);
  hs.start(t0);
  osc.stop(t + 0.2);
  hs.stop(t + 0.2);
  Object.assign(k, w, { src: [osc, hs], env, off: 0, rate: 1, t0: now(), end: now() + t - t0 + 0.1 });
  level(k, 1);
}
// every frame: the mouth, the place he speaks from, and who is next
export function speechStep() {
  const t = now();
  if (cur) {
    const k = cur;
    if (t > k.end || (k.e && !k.e.a && k.env)) stopCur();
    else if (k.env) {
      if (k.e && k.e.a) k.e.a.face.voi = k.env[Math.floor(((t - k.t0) * k.rate + k.off) / HOP)] || 0;
      if (t - (k.lt || 0) > 0.1) {
        k.lt = t;
        level(k);
      }
    }
  }
  if (!cur && next) {
    const n = next;
    next = null;
    if (t < n.until && (!n.job.e || n.job.e.a)) begin(n.job);
  }
}
