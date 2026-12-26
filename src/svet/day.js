// The day: fifteen minutes from one morning to the next. One clock for the whole party (the host's), light glides between the pictures below.
import { U, Q, TIMES } from '../gfx.js';
import { ambience, audio, fx } from '../audio.js';
const LEN = 900, // seconds
  PH = [
    ['rano', 0],
    ['den', 180 / LEN],
    ['zlata', 450 / LEN],
    ['noc', 660 / LEN],
  ],
  BELL = (LEN - 60) / LEN,
  cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const RANO = { az: 108, el: 17, sun: [2.9, 2.0, 1.45], sky: [0.46, 0.56, 0.82], gnd: [0.34, 0.29, 0.22], fa: [0.52, 0.62, 0.8], fb: [1.25, 0.86, 0.62], zen: [0.12, 0.28, 0.62], fog: 0.0034, night: 0, ex: 0.9 },
  { zlata: ZL, den: DEN, noc: NOC } = TIMES,
  dark = (t, k) => ({ ...t, sun: t.sun.map(v => v * k) });
// pictures of the day: [time 0..1, look]. Sun and moon change places while both are dark.
const KEY = [
  [0, RANO],
  [0.07, RANO],
  [0.2, { ...DEN, az: 140, el: 40 }],
  [0.44, { ...DEN, az: 200, el: 46 }],
  [0.53, ZL],
  [0.65, { ...ZL, az: 232, el: 15, fb: [1.45, 0.72, 0.36], fog: 0.0022 }],
  [0.705, { ...dark(ZL, 0.02), az: 240, el: 7, sky: [0.26, 0.27, 0.46], gnd: [0.16, 0.13, 0.14], fa: [0.24, 0.24, 0.42], fb: [0.8, 0.36, 0.3], zen: [0.05, 0.08, 0.24], fog: 0.0028, night: 0.55, ex: 1.15 }],
  [0.706, { ...dark(NOC, 0.02), az: 150, el: 24, sky: [0.26, 0.27, 0.46], gnd: [0.16, 0.13, 0.14], fa: [0.24, 0.24, 0.42], fb: [0.8, 0.36, 0.3], zen: [0.05, 0.08, 0.24], fog: 0.0028, night: 0.55, ex: 1.15 }],
  [0.75, { ...NOC, az: 165, el: 30 }],
  [0.95, { ...NOC, az: 235, el: 32 }],
  [0.985, { ...dark(NOC, 0.05), az: 245, el: 28, sky: [0.2, 0.24, 0.42], fa: [0.26, 0.28, 0.44], fb: [0.6, 0.4, 0.38], night: 0.6, ex: 1.2 }],
  [0.986, { ...dark(RANO, 0.03), az: 100, el: 12, sky: [0.2, 0.24, 0.42], gnd: [0.12, 0.11, 0.12], fa: [0.26, 0.28, 0.44], fb: [0.6, 0.4, 0.38], zen: [0.06, 0.1, 0.28], night: 0.6, ex: 1.2 }],
  [1, RANO],
];
const mix = (a, b, k) => {
  const o = {};
  for (const n in a) o[n] = Array.isArray(a[n]) ? a[n].map((v, i) => v + (b[n][i] - v) * k) : a[n] + (b[n] - a[n]) * k;
  return o;
};
const look = d => {
  let i = 0;
  while (i < KEY.length - 2 && KEY[i + 1][0] <= d) i++;
  const [t0, a] = KEY[i],
    [t1, b] = KEY[i + 1];
  return mix(a, b, cl((d - t0) / (t1 - t0)));
};
// what each name in the menu means
const AT = { rano: 0.03, den: 0.32, zlata: 0.53, noc: 0.85 };

export const day = {
  dayInit() {
    this.dayN = 1;
    this.day = AT.zlata; // the menu is always golden
    this.phase = 'zlata';
    this.dayHold = 1;
    this.dew = 0;
    this.sunT = 0;
    this.bellN = 0;
  },
  phaseOf(d) {
    let p = PH[0][0];
    for (const [n, t] of PH) if (d >= t) p = n;
    return p;
  },
  // g.setDay('noc' | 0..1 | null, { hold, glide: seconds })
  setDay(d, o = {}, quiet) {
    if (this.team0) this.dayN = Math.max(this.dayN, this.md('svet').den || 1);
    if (d !== null && d !== undefined) {
      if (typeof d === 'string') d = AT[d] ?? 0;
      if (o.glide) this.dayGo = { to: d <= this.day ? d + 1 : d, v: ((d <= this.day ? d + 1 : d) - this.day) / o.glide };
      else {
        this.dayGo = null;
        if (d < 0.02 && this.day > 0.9) this.newDay();
        this.day = d;
        this.bellN = d > BELL ? this.dayN : 0;
        this.dayPhase();
        this.lightNow();
      }
    }
    if (o.hold !== undefined) this.dayHold = o.hold ? 1 : 0;
    if (!quiet) this.daySend();
  },
  daySend(to) {
    if (!this.net || !this.net.isHost) return;
    (to || (o => this.send(o)))({ k: 'svet:cas', d: +this.day.toFixed(4), n: this.dayN, h: this.dayHold });
  },
  dayIn(o) {
    this.dayHold = o.h;
    if (o.n > this.dayN) {
      this.dayN = o.n - 1;
      this.newDay();
    }
    const w = o.d - this.day;
    if (Math.abs(w) > 0.02 && Math.abs(w) < 0.98) {
      this.day = o.d;
      this.dayPhase();
      this.lightNow();
    } else if (Math.abs(w) <= 0.02) this.day += w * 0.5;
  },
  newDay() {
    this.dayN++;
    const m = this.md('svet');
    m.den = Math.max(m.den || 1, this.dayN);
    this.save();
    this.dew = 1;
    this.thingsRepair();
    this.emit('day', { n: this.dayN });
  },
  dayPhase() {
    const p = this.phaseOf(this.day);
    if (p === this.phase) return;
    this.phase = p;
    this.gfx.tod = p;
    if (audio.ctx && !this.room) ambience(p === 'noc');
    const c = { rano: '#a9b6cc', zlata: '#8fb2cc', den: '#8fc0ea', noc: '#141a2e' }[p],
      q = document.querySelector('meta[name=theme-color]');
    if (q && c) q.content = c;
    this.emit('phase', { p });
  },
  dayStep(dt) {
    if (this.paused) return;
    const G = this.dayGo;
    if (G || !this.dayHold) {
      this.day += G ? G.v * dt : dt / LEN;
      if (G && this.day >= G.to) this.dayGo = null;
      if (this.day >= 1) {
        this.day -= 1;
        if (G) G.to -= 1;
        // the morning itself is announced by the host, the others hear it from him
        if (this.simHost()) this.newDay();
        this.daySend();
      }
      this.dayPhase();
      if (this.day > BELL && this.bellN !== this.dayN) {
        this.bellN = this.dayN;
        this.bell();
      }
    }
    if (this.net && this.net.isHost && (this.dayT = (this.dayT || 0) - dt) < 0) {
      this.dayT = 12;
      this.daySend();
    }
    this.dew = this.phase === 'rano' ? cl(1.25 - this.day * 5) : 0;
    this.sunT -= dt;
    if (this.sunT < 0) {
      this.sunT = G ? 0.1 : 0.5;
      this.lightNow(1);
    }
  },
  // the bell of the pub, three slow strokes, heard in the whole park
  bell() {
    const h = this.W.poi('hospoda'),
      c = audio.ctx;
    if (c && audio.main && c.state === 'running' && audio.on)
      for (let i = 0; i < 3; i++) {
        const t = c.currentTime + 0.1 + i * 1.7,
          v = this.room || !h ? 0.1 : 0.05 + 0.12 / (1 + this.me.dist(h) / 60);
        for (const [f, a, d] of [
          [392, 1, 3.2],
          [784, 0.5, 2],
          [932, 0.32, 1.6],
          [1176, 0.24, 1.1],
          [1568, 0.14, 0.7],
        ]) {
          const o = c.createOscillator(),
            e = c.createGain();
          o.frequency.value = f;
          e.gain.setValueAtTime(0, t);
          e.gain.linearRampToValueAtTime(a * v, t + 0.006);
          e.gain.exponentialRampToValueAtTime(0.0004, t + d);
          o.connect(e);
          e.connect(audio.main);
          o.start(t);
          o.stop(t + d + 0.05);
        }
      }
    else fx('cink');
    this.emit('bell', {});
  },
  // slow = called all the time: the sun moves in small steps, because its big shadow map has to be drawn again
  lightNow(slow) {
    let L = look(this.day);
    const g = this.gfx;
    if (this.room) L = this.roomLight(this.room, L);
    const s = this.sunAt_,
      a = (L.az * Math.PI) / 180,
      e = (L.el * Math.PI) / 180,
      far = !this.room && (!s || Math.abs(s[0] - L.az) + Math.abs(s[1] - L.el) > (Q.level > 1 ? 0.9 : 1.6) || !slow);
    if (this.room || far) {
      U.uSun.value.set(Math.sin(a) * Math.cos(e), Math.sin(e), -Math.cos(a) * Math.cos(e));
      this.sunAt_ = this.room ? null : [L.az, L.el];
    }
    U.uSunC.value.setRGB(...L.sun);
    U.uSky.value.setRGB(...L.sky);
    U.uGnd.value.setRGB(...L.gnd);
    U.uFogA.value.setRGB(...L.fa);
    U.uFogB.value.setRGB(...L.fb);
    U.uZen.value.setRGB(...L.zen);
    U.uFogD.value = L.fog * (this.room ? 1 : this.mlhaK || 1);
    U.uNight.value = L.night;
    g.mFinal.uniforms.ex.value = L.ex;
    if (far && g.farShadow) this.W.shadows();
  },
};
