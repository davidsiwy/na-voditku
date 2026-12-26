// Speech and sound of the park: moves the mouths, fetches the voices of the people who are near.
import { audio, every, duck } from '../audio.js';
import { speechStep, loadIndex, loadPack, speak, hush, speaking } from '../hlasy/hlas.js';
import { VOICES, voiceOf } from '../hlasy/kdo.js';

const NEAR = 38; // a voice should be here before its owner is
const loaded = new Set();
export default {
  id: 'hlasy',
  order: 95,
  init(g) {
    loadIndex();
    g.speak = speak;
    g.hush = hush;
    g.snd = audio; // for tests
    g.speaking = speaking;
    let rek = 0;
    audio.onAmb = () => rek++ || g.ui.toast('🔔 Při hovoru přepni iPhone na zvonění, jinak hru ztlumí');
  },
  step(g) {
    speechStep();
    duck(speaking());
    if (!every('hlasPack', 1)) return;
    loadIndex();
    // one pack at a time, nearest people first, everybody else's voices only when they are needed
    let best = null,
      bd = NEAR;
    for (const l of [g.ents, g.npcs])
      for (const e of l) {
        if (!e.def || (e.def.breed && !e.team)) continue;
        const d = Math.hypot(e.pos.x - g.me.pos.x, e.pos.z - g.me.pos.z);
        if (d > bd) continue;
        const v = voiceOf(e).v;
        for (const k of [v, VOICES[v].kin, VOICES[v].also]) if (k && !loaded.has(k)) (best = k), (bd = d);
      }
    if (best && loadPack(best) !== undefined) loaded.add(best);
  },
};
