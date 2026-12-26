// Every blow is felt: the two bodies stop for a moment, the camera gets a nudge, sound comes in layers, the phone buzzes.
// Limits: shake at most 0.08 m and 250 ms, once per 400 ms; 30 particles; nothing ever pauses the game or the network.
import { fx } from '../audio.js';
import { clamp } from '../actors.js';
const { min, max, hypot, abs } = Math;
const IOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Mac/.test(navigator.platform));
// stop ms, camera nudge m, zoom (1 = none) and how long, vibration ms, dust, squash, sounds [name, volume, delay, pitch]
const K = {
  kous: { stop: 50, zoom: 0.97, zt: 0.3, vib: 15, sq: 0.15, bits: 6, snd: [['chnap', 0.8], ['bouch', 0.3]] },
  chyt: { stop: 70, zoom: 0.92, zt: 0.5, vib: 25, sq: 0.12, leaves: 5, snd: [['chnap', 0.8], ['harm', 0.5, 0.09]] },
  hod: { kick: 0.03, vib: 10, snd: [['svist', 0.6]] },
  rana: { stop: 60, kick: 0.04, vib: 20, sq: 0.2, dust: 8, snd: [['bouch', 0.9], ['plesk', 0.5]] },
  sraz: { stop: 80, shake: 0.06, vib: 30, dust: 12, snd: [['bouch', 0.9], ['bowling', 0.55], ['hek', 0.5, 0.5]] },
  dopad: { stop: 40, shake: 0.05, vib: 25, dust: 12, sq: 0.18, snd: [['bouch', 0.9], ['bum', 0.5]] },
  odraz: { kick: 0.02, vib: 8, dust: 5, sq: 0.1, snd: [['bum', 0.45]] },
  placka: { stop: 90, shake: 0.07, vib: 40, zoom: 0.93, zt: 0.9, snd: [['plesk', 1], ['bouch', 0.8], ['hek', 0.5, 0.62]] },
  ker: { stop: 30, vib: 15, snd: [] },
  cink: { kick: 0.015, vib: 8, snd: [['cink', 0.4]] },
  prodej: { vib: 8, snd: [['mince', 0.5]] },
  pes: { stop: 90, shake: 0.08, vib: 40, dust: 20, sq: 0.25, snd: [['bouch', 1], ['bum', 0.7], ['hek', 0.5, 0.4]] },
};
// names used in the plan
const ALIAS = { bite: 'kous', catch: 'chyt', throw: 'hod', hit: 'rana', knock: 'sraz', land: 'dopad', splat: 'placka', sell: 'prodej', dog: 'pes', uder: 'rana', ko: 'dopad' };
let lastShake = -9;
const buzz = ms => {
  if (!IOS && navigator.vibrate)
    try {
      navigator.vibrate(ms);
    } catch {}
};
export function juiceInit(g) {
  // kind, place, power 0..1, and the one or two bodies that stop
  g.juice = (kind, pos, power = 1, a = null, b = null) => {
    const k = K[ALIAS[kind] || kind];
    if (!k || !pos) return;
    const c = g.cam,
      me = g.me,
      d = hypot(pos.x - me.pos.x, pos.z - me.pos.z),
      ours = (a && a.team && a.team === g.team0) || (b && b.team && b.team === g.team0),
      near = clamp(1.25 - d / 14) * (ours ? 1 : 0.6),
      w = clamp(power, 0.15, 1.2);
    if (k.stop && near > 0) for (const e of [a, b]) if (e && e.a) freeze(e, (k.stop * w) / 1000);
    if (k.sq && a && a.a) a.a.sq = max(a.a.sq || 0, k.sq * w);
    if (near > 0) {
      if (k.shake && g.time - lastShake > 0.4) {
        lastShake = g.time;
        c.sh = max(c.sh, Math.sqrt(min(0.08, k.shake * w * near) / 0.32));
      }
      if (k.kick) {
        const l = d || 1;
        c.kx = (c.kx || 0) + ((pos.x - me.pos.x) / l) * k.kick * w * near;
        c.ky = (c.ky || 0) - k.kick * 0.5 * w * near;
        c.kz = (c.kz || 0) + ((pos.z - me.pos.z) / l) * k.kick * w * near;
      }
      if (k.zoom && ours) {
        c.jq = 1 - (1 - k.zoom) * w;
        c.jt = k.zt;
      }
      if (ours || d < 2.5) {
        if (k.vib) buzz(Math.round(k.vib * w));
        if (IOS && k.vib > 12) fx('basa', { vol: 0.5 * w });
      }
    }
    if (d < 45) {
      const dirt = g.dirt(pos);
      if (k.dust) g.parts.dust(pos.x, pos.z, Math.round(min(30, k.dust * w)), dirt, 0.6 + w * 0.45);
      if (k.bits) g.parts.burst(pos, k.bits, dirt, { v: 1.4, up: 1.8, s: 0.03 });
      if (k.leaves) g.parts.burst(pos, k.leaves, [0.36, 0.58, 0.2], { v: 1.6, up: 2.2, s: 0.045, g: 3 });
      for (const [n, v, at = 0, p] of k.snd) fx(n, { x: pos.x, z: pos.z, vol: v * (0.4 + 0.6 * w), at, p: (p || 1) * (0.92 + Math.random() * 0.16) });
    }
  };
  // camera: a nudge that swings back, and a short step closer
  g.camJuice = (dt, cam) => {
    const c = g.cam;
    if (c.kx || c.ky || c.kz) {
      cam.position.x += c.kx;
      cam.position.y += c.ky;
      cam.position.z += c.kz;
      const q = Math.exp(-13 * dt);
      c.kx *= q;
      c.ky *= q;
      c.kz *= q;
      if (abs(c.kx) + abs(c.ky) + abs(c.kz) < 1e-4) c.kx = c.ky = c.kz = 0;
    }
  };
}
function freeze(e, s) {
  if (e.rag) e.rag.frz = max(e.rag.frz, s);
  e.a.frz = max(e.a.frz || 0, s);
}
export function juiceStep(g, dt) {
  const c = g.cam;
  if (c.jq === undefined) return;
  if ((c.jt -= dt) < 0) c.jq = 1;
  c.jz = (c.jz ?? 1) + (c.jq - (c.jz ?? 1)) * (1 - Math.exp(-(c.jq < 1 ? 26 : 6) * dt));
  if (c.jq === 1 && 1 - c.jz < 0.002) c.jz = 1;
}
export const juiceOn = {};
