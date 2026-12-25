// Being the dog: jumping, stealing, zoomies, scent vision, pack attacks, wet shaking.
import * as T from 'three';
import { V3, clamp, damp, wrap } from './actors.js';
import { toGeo, lin, mulc } from './lp.js';
import { flatMat, U } from './gfx.js';
import { fx, sample, every } from './audio.js';
import { play } from './play.js';
import { bots } from './bots.js';
const hyp = Math.hypot,
  pick = a => a[Math.floor(Math.random() * a.length)],
  W1 = [[0, 1]],
  MT = [1.2, 0, 0];
// what people carry: name, picture, price, what they shout
export const LOOT = {
  tour: ['Foťák', 'fotak', 190, ['My camera!', 'Stop that man! Dog! Man!', 'Is this included in the tour?']],
  walker: ['Mobil', 'mobil', 130, ['Můj telefon! Mám tam fotky kočky!', 'Hej! To není na hraní!']],
  runner: ['Selfie tyč', 'tyc', 160, ['Moje tyč! Já točím!', 'Lidi, on mi ukradl kontent!']],
  holub: ['Rohlíky', 'rohlik', 60, ['To je pro Václava!', 'Ty hnusáku jeden chlupatej!']],
  cop: ['Čepice strážníka', 'cepice', 320, ['Čepici! Vrať mi čepici!', 'Útok na veřejného činitele!']],
  work: ['Helma', 'helma', 110, ['Helma! Bez ní nesmím ani stát!', 'Karle, on má tvojí hlavu!']],
  bookie: ['Kasa ligy', 'kasa', 420, ['Kasa! Chyťte tu kasu!', 'To jsou peníze sirotků! A moje!']],
  joga: ['Podložka', 'podlozka', 90, ['Moje čakra! Teda podložka!', 'Odpouštím ti. Ale vrať to!']],
  sit: ['Půllitr', 'pul', 80, ['Moje pivo! Všechno, jen ne pivo!', 'Za tohle se v Žižkově vraždilo!']],
  vendor: ['Věnec buřtů', 'venec', 150, ['Buřty! Celej věnec!', 'Zavolám na tebe hygienu!']],
  statue: ['Zlatej klobouk', 'zklob', 260, ['Klobouk! Ten jedinej není nastříkanej!', 'Umělci se neokrádaj!']],
  grill: ['Kleště na maso', 'kleste', 140, ['Kleště! Čím teď budu cvakat?', 'Tebe obrátím holejma rukama!']],
};
const ring = (r, y, n = 9) =>
  Array.from({ length: n }, (_, i) => {
    const a = (i / (n - 1)) * 6.283;
    return [Math.sin(a) * r, y, Math.cos(a) * r];
  });
export const SH = {
  fotak: q => {
    const c = lin(0x24252a);
    q.box([0, 0, 0], [0.16, 0.1, 0.06], c, W1, { m: [0.5, 0, 0] });
    q.box([-0.02, 0.06, 0], [0.06, 0.03, 0.05], c);
    q.loft(
      [
        [0.03, 0.036],
        [0.09, 0.034],
      ].map(([z, r]) => ({ p: [0.01, 0, z], r: [r, r] })),
      { n: 9, x: [1, 0, 0], z: [0, 1, 0], col: lin(0x3a3b42), cap1: true, c1: lin(0x6fb7ff), m: MT, wob: 0 },
    );
    q.box([0.06, 0.02, 0.032], [0.02, 0.02, 0.006], lin(0xe5402c));
  },
  mobil: q => {
    q.box([0, 0, 0], [0.17, 0.085, 0.014], lin(0x1d1e24), W1, { m: [0.8, 0, 0] });
    q.box([0, 0, 0.008], [0.155, 0.072, 0.003], lin(0x7fd0ff), W1, { m: [0.4, 0.8, 0] });
  },
  tyc: q => {
    q.tube(
      [
        [-0.3, 0, 0],
        [0.22, 0, 0],
      ],
      0.01,
      lin(0xb9bcc2),
      W1,
      { n: 5, m: MT },
    );
    q.box([0.26, 0.01, 0], [0.09, 0.16, 0.016], lin(0xf06aa8), W1, { m: [0.4, 0.3, 0] });
  },
  rohlik: q => {
    for (const s of [-1, 0, 1])
      q.tube(
        [
          [-0.11, 0.0, s * 0.05],
          [-0.05, 0.025, s * 0.05 + 0.01],
          [0.05, 0.025, s * 0.05 + 0.01],
          [0.11, 0, s * 0.05],
        ],
        [0.01, 0.028, 0.028, 0.01],
        lin(0xd99a4c),
        W1,
        { n: 6 },
      );
  },
  cepice: q => {
    const c = lin(0x1d2f52);
    q.loft(
      [
        [-0.02, 0.085],
        [0.02, 0.085],
        [0.05, 0.12],
        [0.075, 0.115],
        [0.08, 0.05],
      ].map(([y, r]) => ({ p: [0, y, 0], r: [r, r] })),
      { n: 10, col: i => (i === 0 ? lin(0xe9e9e4) : c), cap1: true, wob: 0 },
    );
    q.box([0, -0.01, 0.1], [0.13, 0.01, 0.06], lin(0x101014), W1, { m: MT });
    q.ico([0, 0.04, 0.112], 0.018, lin(0xe9c84a), W1, { m: [1.8, 0.1, 0] });
  },
  helma: q => {
    q.loft(
      [
        [0, 0.125],
        [0.012, 0.125],
        [0.014, 0.105],
        [0.07, 0.092],
        [0.11, 0.05],
        [0.118, 0.015],
      ].map(([y, r]) => ({ p: [0, y - 0.04, 0], r: [r, r * 1.1] })),
      { n: 10, col: lin(0xffc21c), cap1: true, m: [0.6, 0, 0], wob: 0 },
    );
  },
  kasa: q => {
    q.box([0, 0, 0], [0.22, 0.11, 0.15], lin(0x2f7d4a), W1, { m: [0.5, 0, 0] });
    q.box([0, 0.062, 0], [0.08, 0.012, 0.02], lin(0xc9ced2), W1, { m: MT });
    for (let i = 0; i < 4; i++) q.box([-0.06 + i * 0.04, 0.07, 0.03 - i * 0.02], [0.05, 0.004, 0.09], lin(0x9fd08a), W1, { x: [1, 0.2 * (i - 1.5), 0.1 * i] });
  },
  podlozka: q => {
    q.tube(
      [
        [-0.24, 0, 0],
        [0.24, 0, 0],
      ],
      0.062,
      lin(0x8a4fd0),
      W1,
      { n: 9 },
    );
    q.tube(
      [
        [-0.241, 0, 0],
        [0.241, 0, 0],
      ],
      0.03,
      lin(0xb98af0),
      W1,
      { n: 7 },
    );
  },
  pul: q => {
    q.loft(
      [
        [-0.07, 0.048],
        [0.07, 0.052],
      ].map(([y, r]) => ({ p: [0, y, 0], r: [r, r] })),
      { n: 8, col: lin(0xe8951c), cap0: true, cap1: true, c1: lin(0xfbf6e6), m: MT },
    );
    q.tube(
      [
        [0.05, 0.05, 0],
        [0.095, 0.04, 0],
        [0.095, -0.03, 0],
        [0.05, -0.04, 0],
      ],
      0.01,
      lin(0xdfe9ee),
      W1,
      { n: 5, m: MT, ref: [0, 0, 1] },
    );
  },
  venec: q => {
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * 6.283,
        b = a + 0.55;
      q.tube(
        [
          [Math.sin(a) * 0.13, Math.cos(a) * 0.13 - 0.1, 0],
          [Math.sin((a + b) / 2) * 0.145, Math.cos((a + b) / 2) * 0.145 - 0.1, 0.01],
          [Math.sin(b) * 0.13, Math.cos(b) * 0.13 - 0.1, 0],
        ],
        [0.012, 0.027, 0.012],
        lin(0xb5442e),
        W1,
        { n: 6, m: [0.7, 0, 0], ref: [0, 0, 1] },
      );
    }
  },
  zklob: q => {
    const c = lin(0xf2b71c);
    q.loft(
      [
        [-0.03, 0.16],
        [-0.022, 0.16],
        [-0.02, 0.095],
        [0.07, 0.085],
        [0.08, 0.04],
      ].map(([y, r]) => ({ p: [0, y, 0], r: [r, r] })),
      { n: 10, col: c, cap0: true, cap1: true, m: [1.8, 0.12, 0], wob: 0 },
    );
  },
  kleste: q => {
    for (const s of [1, -1])
      q.tube(
        [
          [-0.22, s * 0.012, 0],
          [0, s * 0.03, 0],
          [0.2, s * 0.05, 0],
        ],
        0.01,
        lin(0xb9bcc2),
        W1,
        { n: 4, m: MT },
      );
    q.box([-0.24, 0, 0], [0.05, 0.05, 0.02], lin(0xe5402c));
  },
};
const GC = {};
let mt;
export const lootMesh = k => {
  const m = new T.Mesh((GC[k] ||= toGeo(SH[k], 7, 0.06)), (mt ||= flatMat({ ns: '30.' })));
  m.layers.enable(2);
  m.frustumCulled = false;
  return m;
};
const TR = [
    ['nalez', 0x3dff2e],
    ['zajic', 0xff3fc8],
    ['kradez', 0xff8a00],
    ['fet', 0x9a3dff],
  ],
  NP = 28;
const M = new T.Matrix4(),
  Q = new T.Quaternion(),
  P = V3(),
  S = V3();
export const dogfun = {
  // ---------- jumping ----------
  jump(e) {
    if (!e || e.down > 0 || (this.duel && this.duel.cd > 0) || e.a.mode === 'drag' || e.a.mode === 'fall') return;
    if (e.kind === 'owner') {
      if (e.air > 0 || e.team.sp) return;
      e.vy = 4.3;
      fx('svist', { x: e.pos.x, z: e.pos.z, vol: 0.5 });
      const t = e.team;
      if (t.beer > 0.05) {
        t.beer = Math.max(0, t.beer - 0.015);
        this.parts.burst(t.mug.position.clone().add(V3(0, 0.15, 0)), 5, [0.95, 0.7, 0.25], { v: 1, up: 1.8, s: 0.02 });
      }
      return;
    }
    if (e.team.sp) {
      if (every('pustme', 1.2)) this.bubble(e, pick(['Pusť mě! Ne! Nepouštěj!', 'Budu blít!', 'Mami!']), { force: 1, pitch: 1.3 });
      return;
    }
    if (e.thr) {
      const T_ = e.thr;
      if (T_.b <= 0) return;
      T_.b--;
      const S = hyp(e.vx, e.vz) || 1;
      e.vy = Math.max(e.vy, 0) * 0.4 + 5.4;
      e.vx += (e.vx / S) * 2.6;
      e.vz += (e.vz / S) * 2.6;
      fx('prd', { x: e.pos.x, z: e.pos.z, vol: 1 });
      const r = e.a.rear(V3());
      for (let i = 0; i < 12; i++)
        this.parts.add(r.x, e.pos.y + e.air + 0.4, r.z, -e.vx * 0.2 + (Math.random() - 0.5) * 2, -1 - Math.random(), -e.vz * 0.2 + (Math.random() - 0.5) * 2, { c: [0.45, 0.62, 0.12], s: 0.09, grow: 0.4, g: -0.3, d: 1 });
      this.prog(e.team, 'prd');
      this.shake(0.12, e);
      return;
    }
    if (e.air <= 0) {
      e.vy = 4.7 + clamp(e.v / 11) * 0.8 - e.fat * 0.7;
      e.jn = 1;
      e.a.actn = null;
      fx('svist', { x: e.pos.x, z: e.pos.z });
      this.parts.dust(e.pos.x, e.pos.z, 5, this.dirt(e.pos), 1);
      if (e.run === 1) {
        e.run = 0;
        e.a.spin = 0;
      }
      return;
    }
    if (e.jn === 1) {
      e.jn = 2;
      const s = Math.sin(e.yaw),
        c = Math.cos(e.yaw);
      e.vy = Math.max(e.vy, 0) * 0.3 + 4.6;
      e.vx += s * 2.6;
      e.vz += c * 2.6;
      e.v += 2;
      fx('prd', { x: e.pos.x, z: e.pos.z, vol: 1 });
      e.a.tumD = e.a.tumble = 0.62;
      e.a.tumN = 1;
      const r = e.a.rear(V3());
      for (let i = 0; i < 14; i++)
        this.parts.add(r.x, e.pos.y + e.air + 0.4, r.z, -s * (2 + Math.random() * 3) + (Math.random() - 0.5) * 1.6, -0.6 - Math.random(), -c * (2 + Math.random() * 3) + (Math.random() - 0.5) * 1.6, {
          c: [0.45, 0.62, 0.12],
          s: 0.08,
          grow: 0.35,
          g: -0.3,
          d: 0.9,
        });
      this.shake(0.12, e);
      this.prog(e.team, 'prd');
      this.flipShow(e);
      for (const n of this.npcs)
        if (n.a && !n.quad && n.down <= 0 && hyp(n.pos.x - r.x, n.pos.z - r.z) < 2.2 && n.type !== 'vendor') {
          n.say(['Fuj! Co to bylo?!', 'Mně slzej oči.', 'Tohle by měl někdo hlásit.'], { force: 1 });
          this.knock(n, -s * 1.5, -c * 1.5, e);
        }
    }
  },
  flipShow(e) {
    const l = this.npcs.filter(n => n.a && !n.quad && n.down <= 0 && ['walker', 'tour', 'holub', 'sit', 'joga', 'runner'].includes(n.type) && hyp(n.pos.x - e.pos.x, n.pos.z - e.pos.z) < 7);
    if (!l.length) return;
    const n = l[0];
    if (!every('fl' + n.i, 14)) return;
    const m = 8 + Math.floor(Math.random() * 14) + l.length * 5;
    this.earn(e.team, m, 'Salto pro lidi');
    this.prog(e.team, 'trick');
    for (const q of l.slice(0, 4)) {
      q.a.play && q.a.play('clap');
    }
    sample('tlesk', { vol: 0.45, x: n.pos.x, z: n.pos.z });
    n.say(n.type === 'tour' ? ['Bravo! Czech dog man!'] : ['Jé, on umí salto!', 'Viděls to? Ještě jednou!'], { force: 1, lang: n.type === 'tour' ? 'en' : null });
  },
  stomp(e) {
    if (e.kind !== 'dog' || e.vy > -1 || e.air < 0.32) return;
    for (const n of this.npcs) {
      if (!n.a || n.quad || n.down > 0 || n.type === 'vendor' || hyp(n.pos.x - e.pos.x, n.pos.z - e.pos.z) > 0.72) continue;
      e.st = (e.st || 0) + 1;
      e.jn = 1;
      e.vy = 5.3;
      e.air = Math.max(e.air, 0.9);
      this.knock(n, e.vx * 0.3, e.vz * 0.3, null);
      fx('boing', { x: n.pos.x, z: n.pos.z });
      this.pop(e.st > 1 ? 'HOP ×' + e.st : 'HOP!', n.a.headTop(V3()), '#7fe06b');
      this.earn(e.team, 8 * e.st, e.st > 2 ? 'Po hlavách' : null, 1);
      this.prog(e.team, 'stomp');
      this.prog(e.team, 'hit');
      this.mis(e, 0.12);
      return;
    }
  },
  // ---------- mischief fills the frenzy ----------
  mis(e, v) {
    if (!e || e.kind !== 'dog' || e.zt > 0) return;
    const b = e.zm || 0;
    e.zm = Math.min(1, b + v);
    if (b < 1 && e.zm >= 1 && e === this.me) {
      fx('ukol');
      this.ui.toast(this.ui.pc ? 'ZBĚSILOST je plná! Zmáčkni V' : 'ZBĚSILOST je plná! Ťukni na ⚡');
    }
  },
  frenzy(e) {
    if (!e || (e.zm || 0) < 1 || e.down > 0 || e.zt > 0) return;
    e.zm = 0;
    e.zt = 9;
    e.tired = 0;
    e.pant = 0;
    e.run = 0;
    e.combo = 3;
    fx('start');
    sample('stek', { x: e.pos.x, z: e.pos.z, rate: 1.3, vol: 1 });
    this.pop('ZBĚSILOST!', e.a.headTop(V3()), '#ff5a24');
    this.shake(0.4, e);
    this.prog(e.team, 'zbes');
  },
  // ---------- stealing ----------
  lootOf(n) {
    const k = n.type;
    return LOOT[k] && !(n.lost > 0) && !n.hon && n.down <= 0 && !n.pack && !(k === 'cop' && n.st === 'hide') ? LOOT[k] : null;
  },
  grab(e, n) {
    const L = this.lootOf(n);
    if (!L || e.loot) return;
    n.lost = 75;
    this.emit('steal', { e, n, k: L[1] });
    e.a.do('eat', 0.5);
    fx('kousnuti');
    e.loot = { m: lootMesh(L[1]), k: L[1], n: L[0], v: L[2], i: n.i, t: 0 };
    this.scene.add(e.loot.m);
    this.pop('MÁM TO!', e.a.headTop(V3()), '#7fe06b');
    n.say(L[3], { force: 1 });
    if (n.a.play) n.a.play('angry');
    this.ui.toast(`${L[0]}! Zdrhej a pak to zahrab`);
    this.mis(e, 0.28);
    this.send({ k: 'ev', t: 'loot', v: L[1] });
    if (this.net && !this.net.isHost) this.send({ k: 'x', t: 'hon', i: n.i });
    else this.hunt(n, e);
    this.prog(e.team, 'loup');
  },
  hunt(n, e) {
    n.hon = { e, t: 17 };
    n.latch = null;
    for (const q of this.npcs) if (q !== n && q.type === n.type && ['tour', 'work'].includes(q.type) && hyp(q.pos.x - n.pos.x, q.pos.z - n.pos.z) < 7 && Math.random() < 0.6) q.hon = { e, t: 9 + Math.random() * 5 };
  },
  dropLoot(e, how) {
    const L = e.loot;
    if (!L) return;
    L.m.removeFromParent();
    e.loot = null;
    this.send({ k: 'ev', t: 'loot', v: 0 });
    const n = this.npcBy(L.i);
    if (n && (!this.net || this.net.isHost))
      for (const q of this.npcs)
        if (q.hon && q.hon.e === e) {
          q.hon = null;
          q.bk = 1;
        }
    if (this.net && !this.net.isHost) this.send({ k: 'x', t: 'hon0', i: L.i });
    if (how === 'back') {
      this.pop('VRAŤ TO!', e.a.headTop(V3()), '#ff6a4d');
      if (n) n.lost = 25;
      return;
    }
    const v = Math.round(L.v * (how === 'own' ? 1.3 : 1) * (e.zt > 0 ? 1 : 1));
    this.earn(e.team, v, L.n);
    this.prog(e.team, 'krade');
    fx('bod');
    this.mis(e, 0.1);
  },
  bury(e) {
    if (e.bur) return;
    e.bur = 1;
    e.a.do('dig', 1.05);
    setTimeout(() => {
      e.bur = 0;
      if (e.loot && e.down <= 0) {
        const p = e.fwd(0.6);
        this.parts.burst(p, 10, [0.36, 0.24, 0.13], { v: 1.8, up: 2.4, s: 0.05 });
        this.dropLoot(e, 'dig');
        this.pop('ZAHRABÁNO', e.a.headTop(V3()), '#ffd23e');
      }
    }, 950);
  },
  chased(e) {
    let b = 99;
    for (const n of this.npcs) if ((n.hon && n.hon.e === e) || (e.loot && n.i === e.loot.i)) b = Math.min(b, hyp(n.pos.x - e.pos.x, n.pos.z - e.pos.z));
    return b;
  },
  huntStep(n, dt) {
    const h = n.hon,
      e = h.e;
    h.t -= dt;
    if (!e.a || h.t < 0 || !e.loot || hyp(e.pos.x - n.pos.x, e.pos.z - n.pos.z) > 46) {
      n.hon = null;
      n.bk = 1;
      if (e.loot) n.say(['Já tě najdu!', 'Mám tě natočenýho!', 'Dejte ho do útulku!'], { force: 1 });
      return;
    }
    n.go(e.pos.x, e.pos.z, n.type === 'holub' ? 4.2 : 5.7, dt, 0.5);
    if (n.a) {
      n.a.face.jaw = 0.6;
      n.a.face.brow = 1;
    }
    if (n.cool < 0) {
      n.cool = 3 + Math.random() * 2;
      n.say(LOOT[n.type] ? LOOT[n.type][3] : ['Chyťte ho!']);
    }
  },
  // ---------- a covered hole for people ----------
  trap(e) {
    if (!e || e.down > 0 || e.trp || this.tug || this.duel || e.air > 0 || e.loot) return;
    const p = e.fwd(0.75),
      mine = this.traps.filter(q => q.by === e.team.id);
    if (this.traps.some(q => hyp(q.x - p.x, q.z - p.z) < 1.6)) return this.note(e.team, 'Tady už jedna past je');
    if (this.W.near(p.x, p.z, 0.6, []).length) return this.note(e.team, 'Sem se past nevejde');
    e.trp = 1;
    e.v = e.run = 0;
    e.a.do('dig', 1.5);
    for (let i = 0; i < 6; i++)
      setTimeout(() => {
        if (e.down <= 0) {
          this.parts.burst(p, 5, this.dirt(p), { v: 1.8, up: 2.6, s: 0.05 });
          fx('krokT', { x: p.x, z: p.z, vol: 0.9 });
        }
      }, i * 220);
    setTimeout(() => {
      e.trp = 0;
      if (e.down > 0) return;
      if (mine.length > 3) this.trapOff(mine[0], 1);
      const id = Math.random().toString(36).slice(2, 8);
      this.addTrap(p.x, p.z, id, e.team.id);
      this.send({ k: 'trap', x: p.x, z: p.z, id, by: e.team.id });
      this.pop('PAST!', V3(p.x, this.W.height(p.x, p.z) + 0.8, p.z), '#ffd23e');
      if (e === this.me && every('trh', 90)) this.ui.toast('Teď někoho přilákej, třeba krádeží');
    }, 1450);
  },
  addTrap(x, z, id, by) {
    const m = new T.Mesh(
      (this.trG ||= toGeo(
        q => {
          const g = lin(0x5d7f35),
            b = lin(0x6b4a2a);
          q.ico([0, 0.012, 0], [0.62, 0.03, 0.62], lin(0x4d3a22), W1, { d: 1 });
          for (let i = 0; i < 9; i++) {
            const a = i * 0.7,
              s = Math.sin(a),
              c = Math.cos(a),
              o = ((i % 3) - 1) * 0.2;
            q.tube(
              [
                [-s * 0.66 + c * o, 0.05, -c * 0.66 - s * o],
                [s * 0.66 + c * o, 0.055, c * 0.66 - s * o],
              ],
              0.014,
              b,
              W1,
              { n: 4 },
            );
          }
          for (let i = 0; i < 26; i++) {
            const a = i * 2.4,
              r = 0.62 * Math.sqrt((i + 0.5) / 26),
              x = Math.sin(a) * r,
              z = Math.cos(a) * r,
              y = 0.07 + (i % 3) * 0.012,
              k = 0.11;
            q.tri([x - k, y, z], [x + k * 0.5, y + 0.02, z + k], [x + k * 0.6, y, z - k], i % 4 ? mulc(g, 0.8 + (i % 5) * 0.1) : lin(0xc8963a));
          }
        },
        6,
        0.05,
      )),
      (mt ||= flatMat({ ns: '30.' })),
    );
    m.position.set(x, this.W.height(x, z), z);
    m.rotation.y = x * 7;
    m.frustumCulled = false;
    this.scene.add(m);
    this.traps.push({ x, z, id, by, m, t: this.time });
  },
  trapOff(q, nt) {
    const i = this.traps.indexOf(q);
    if (i < 0) return;
    this.traps.splice(i, 1);
    q.m.removeFromParent();
    if (nt) this.send({ k: 'trap0', id: q.id });
  },
  sink(n, q) {
    n.sunk = 5.2;
    n.pos.x = q.x;
    n.pos.z = q.z;
    n.home0 = n.hon;
    n.hon = null;
    n.v = 0;
    n.down = 0;
    const m = new T.Mesh(
      (this.hoG ||= toGeo(
        g => {
          g.tube(ring(0.5, 0.02, 13), 0.1, lin(0x6b4a2a), W1, { n: 5, ref: [0, 1, 0] });
          g.ico([0, 0.0, 0], [0.46, 0.02, 0.46], lin(0x1a100a), W1, { d: 1 });
        },
        6,
        0.06,
      )),
      mt,
    );
    m.position.set(q.x, this.W.height(q.x, q.z), q.z);
    m.frustumCulled = false;
    this.scene.add(m);
    setTimeout(() => m.removeFromParent(), 7600);
    this.parts.burst(m.position, 18, [0.45, 0.55, 0.22], { v: 2.6, up: 4, s: 0.06 });
    this.parts.burst(m.position, 12, [0.36, 0.24, 0.13], { v: 2, up: 3, s: 0.06 });
    fx('drzka', { x: q.x, z: q.z });
    fx('boing', { x: q.x, z: q.z, vol: 0.6 });
    n.say(['Kdo sem dal díru?!', 'Volejte hasiče! A právníka!', 'Vidím krtka. Má moje brejle.', 'Karle, jsi to ty?'], { force: 1 });
    this.pop('ŽBLUŇK!', m.position.clone().setY(m.position.y + 1.3), '#ffd23e');
  },
  trapStep() {
    if (!this.traps.length || (this.net && !this.net.isHost) || !every('trst', 0.05)) return;
    for (const q of [...this.traps]) {
      const n = this.npcs.find(z => z.a && !z.quad && !(z.sunk > 0) && z.down <= 0 && z.v > 0.4 && z.type !== 'vendor' && hyp(z.pos.x - q.x, z.pos.z - q.z) < 0.55);
      if (!n) continue;
      this.trapOff(q, 1);
      this.sink(n, q);
      this.send({ k: 'x', t: 'sink', i: n.i, x: q.x, z: q.z });
      const t = this.team0;
      this.earn(t, 45, 'Past na lidi');
      this.prog(t, 'past');
      this.prog(t, 'hit');
      this.mis(t.dog, 0.22);
      if (n.type === 'cop') this.want(t.owner, 1);
    }
  },
  // ---------- shaking water on people ----------
  splash(e) {
    e.wet = 0;
    e.a.do('shake', 1.2);
    fx('plesk', { x: e.pos.x, z: e.pos.z });
    const c = e.a.rear(V3());
    for (let i = 0; i < 40; i++) {
      const a = Math.random() * 6.28,
        v = 2 + Math.random() * 3;
      this.parts.add(c.x, c.y + 0.2, c.z, Math.sin(a) * v, 1.5 + Math.random() * 2, Math.cos(a) * v, { c: [0.45, 0.72, 0.95], s: 0.03, g: 8, d: 1 });
    }
    let k = 0;
    for (const n of this.npcs)
      if (n.a && !n.quad && hyp(n.pos.x - e.pos.x, n.pos.z - e.pos.z) < 4.2) {
        k++;
        n.say(['Fuj! Novej kabát!', 'Prší, nebo co?', 'To smrdí jak kašna!'], { force: 1 });
        n.a.play && n.a.play('angry');
      }
    if (k) {
      this.earn(e.team, 14 * k, 'Sprcha zdarma');
      this.prog(e.team, 'sprcha', k);
      this.mis(e, 0.1 * k);
    }
  },
  // ---------- pack ----------
  howl(e) {
    if (!every('howl' + e.team.id, 6)) return;
    e.a.do('howl', 1.8);
    sample('stek', { x: e.pos.x, z: e.pos.z, rate: 0.55, vol: 0.9 });
    this.pop('AÚÚÚÚ!', e.a.headTop(V3()), '#a6e3ff');
    this.decals.add(e.pos.x, e.pos.z, 0.5, [0.5, 0.8, 1], 0.7, 1.6, { grow: 30, ring: 1 });
    let k = 0;
    for (const n of this.npcs
      .filter(q => q.type === 'dog' && !q.pet && !q.master && !q.latch && !q.o.mops)
      .sort((a, b) => e.dist(a) - e.dist(b))
      .slice(0, 4)) {
      if (e.dist(n) > 60 && (!this.net || this.net.isHost)) {
        const s = this.spotNear(e, 18, 26);
        if (s) {
          n.pos.set(s.x + k, this.W.height(s.x + k, s.z), s.z);
          if (n.a) n.a.pos.copy(n.pos);
          n.home.set(s.x, 0, s.z);
        }
      }
      n.pack = e;
      n.packT = 45;
      k++;
    }
    if (k) {
      this.ui.toast(`Smečka běží, ${k} ${k > 4 ? 'psů' : 'psi'}. Štěkni a zaútočí`);
      this.prog(e.team, 'smecka');
    }
    if (this.net && !this.net.isHost) this.send({ k: 'x', t: 'howl', i: 0 });
  },
  packHit(e) {
    const p = this.npcs.filter(n => n.type === 'dog' && n.pack === e && !n.latch && !n.rush && e.dist(n) < 14);
    if (p.length < 2) return;
    let b = null,
      bd = 10;
    for (const n of this.npcs) {
      if (!n.a || n.quad || n.down > 0 || n.type === 'vendor') continue;
      const d = hyp(n.pos.x - e.pos.x, n.pos.z - e.pos.z);
      if (d < bd && Math.abs(wrap(Math.atan2(n.pos.x - e.pos.x, n.pos.z - e.pos.z) - e.yaw)) < 1.2) {
        bd = d;
        b = n;
      }
    }
    if (!b || !every('ph', 5)) return;
    p.slice(0, 3).forEach((n, i) =>
      setTimeout(() => {
        n.rush = b;
        n.rT = 0;
      }, i * 220),
    );
    b.say(['Volejte někoho!', 'Smečka! Celá smečka!'], { force: 1 });
    setTimeout(() => {
      if (b.a && b.down <= 0) {
        this.knock(b, 1, 1, null);
        this.earn(e.team, 45, 'Útok smečky');
        this.prog(e.team, 'hit');
        this.mis(e, 0.2);
      }
    }, 2400);
  },
  // ---------- scent vision ----------
  scent(dt) {
    const e = this.team0 && this.team0.dog,
      man = !this.paused && e && this.role !== 'owner' && this.ui.in.snf,
      nz = !this.paused && e && this.role !== 'owner' && !this.tug && !this.duel && !e.loot && this.nose(e),
      on = man || (nz && nz.d > 1.4);
    this.snK = damp(this.snK || 0, man ? 1 : on ? 0.62 : 0, on ? 6 : 4, dt);
    this.snM = damp(this.snM || 0, man ? 1 : 0, 6, dt);
    this.fxv.snf = this.snM;
    if (man && e.a.actn !== 'sniff') e.a.do('sniff', 0.6);
    else if (man) e.a.actT = Math.min(e.a.actT, 0.25);
    if (!this.trl) {
      this.trl = TR.map(([, c]) => {
        const m = new T.InstancedMesh(
          toGeo(q => q.ico([0, 0, 0], 0.5, lin(c), W1, { d: 1, m: [0, 2.4, 0] }), 3, 0.02),
          flatMat({ ns: '20.' }),
          NP,
        );
        m.frustumCulled = false;
        this.scene.add(m);
        return m;
      });
    }
    const k = this.snK;
    for (const m of this.trl) m.visible = k > 0.03;
    if (k <= 0.03) return;
    if (on && every('sntg', 0.35)) {
      const near = (f, r) => {
        let b = null,
          bd = r;
        for (const n of this.npcs) {
          if (!f(n)) continue;
          const d = e.dist(n);
          if (d < bd) {
            bd = d;
            b = n.pos;
          }
        }
        return b;
      };
      let s = null,
        sd = 60;
      for (const q of this.spots) {
        const d = hyp(q.x - e.pos.x, q.z - e.pos.z);
        if (d < sd) {
          sd = d;
          s = q;
        }
      }
      this.snT = [s && V3(s.x, 0, s.z), near(n => n.type === 'hare' && !n.carried, 80), near(n => this.lootOf(n), 45), near(n => n.type === 'fet', 90)];
    }
    const o = e.a.mouth(V3());
    (this.snT || []).forEach((g, i) => {
      const m = this.trl[i];
      if (!g || (i && this.snM < 0.05)) {
        m.visible = false;
        return;
      }
      const dx = g.x - o.x,
        dz = g.z - o.z,
        d = hyp(dx, dz) || 1,
        ux = dx / d,
        uz = dz / d,
        L = Math.min(d, 24);
      for (let j = 0; j < NP; j++) {
        const u = ((j + this.time * 0.9) % NP) / NP,
          l = 0.7 + u * L,
          w = Math.sin(l * 0.8 + this.time * 2 + i * 2) * 0.35 * Math.min(1, l / 3),
          x = o.x + ux * l - uz * w,
          z = o.z + uz * l + ux * w,
          sc = (0.27 + 0.08 * Math.sin(this.time * 6 + j)) * k * Math.min(1, u * 6) * Math.min(1, (1 - u) * 5) + 0.0001;
        M.compose(P.set(x, this.W.height(x, z) + 0.55 + Math.sin(l * 1.3 + this.time * 3) * 0.16, z), Q, S.setScalar(sc));
        m.setMatrixAt(j, M);
      }
      m.instanceMatrix.needsUpdate = true;
    });
  },
  // ---------- every frame ----------
  dogStep(dt) {
    this.scent(dt);
    this.trapStep();
    for (const t of this.teams) {
      const e = t.dog;
      if (e.loot) {
        const L = e.loot;
        L.t += dt;
        const p = e.a.mouth(P);
        L.m.position.set(p.x + Math.sin(e.yaw) * 0.05, p.y - 0.02, p.z + Math.cos(e.yaw) * 0.05);
        L.m.rotation.set(Math.sin(this.time * 9) * 0.15 * Math.min(1, e.v), e.yaw, 0, 'YXZ');
        L.m.visible = e.a.mesh.visible;
        if (e.mine && L.t > 1.3 && !L.rem) {
          for (const n of this.npcs)
            if (n.a && n.down <= 0 && ((n.hon && n.hon.e === e) || (n.i === L.i && L.t < 18)) && hyp(n.pos.x - e.pos.x, n.pos.z - e.pos.z) < 0.85 && e.air < 0.5) {
              this.dropLoot(e, 'back');
              this.fall(e, 1.1, Math.sin(n.yaw) * 4, Math.cos(n.yaw) * 4);
              break;
            }
        }
      }
      if (!e.mine) continue;
      this.stomp(e);
      if (e.air <= 0 && e.vy <= 0) {
        e.st = 0;
        e.jn = 0;
      }
      if (e.wet > 0) {
        e.wet -= dt;
        if (every('wd' + t.id, 0.12)) this.parts.add(e.pos.x + (Math.random() - 0.5) * 0.4, e.pos.y + 0.5, e.pos.z + (Math.random() - 0.5) * 0.4, 0, -0.2, 0, { c: [0.5, 0.75, 0.95], s: 0.016, g: 7, d: 0.5 });
      }
      if (e.zt > 0) {
        e.zt -= dt;
        e.tired = 0;
        if (every('zf' + t.id, 0.03)) {
          const r = e.a.rear(P);
          this.parts.add(r.x + (Math.random() - 0.5) * 0.3, e.pos.y + 0.15 + Math.random() * 0.3 + e.air, r.z + (Math.random() - 0.5) * 0.3, Math.random() - 0.5, 1.2, Math.random() - 0.5, {
            c: Math.random() < 0.5 ? [1, 0.35, 0.05] : [1, 0.8, 0.1],
            glow: 2,
            s: 0.09,
            grow: -0.05,
            g: -1,
            d: 0.45,
          });
        }
        if (e.zt <= 0) {
          e.pant = 1.4;
          this.pop('UF…', e.a.headTop(V3()), '#ff8fa8');
        }
      } else if (e.zm > 0 && e.zm < 1) e.zm = Math.max(0, e.zm - dt * 0.004);
    }
    if (!this.net || this.net.isHost) for (const n of this.npcs) if (n.lost > 0) n.lost -= dt;
    if (this.net && !this.net.isHost) for (const n of this.npcs) if (n.lost > 0) n.lost -= dt;
    // slipping on what the dog left behind
    if ((!this.net || this.net.isHost) && every('slip', 0.1))
      for (let i = this.poops.length - 1; i >= 0; i--) {
        const p = this.poops[i];
        if (this.time - p.t < 1.5) continue;
        const n = this.npcs.find(q => q.a && !q.quad && q.down <= 0 && q.v > 0.5 && hyp(q.pos.x - p.pos.x, q.pos.z - p.pos.z) < 0.42);
        if (!n) continue;
        this.knock(n, Math.sin(n.yaw) * n.v * 1.4, Math.cos(n.yaw) * n.v * 1.4, null);
        fx('plesk', { x: p.pos.x, z: p.pos.z });
        this.pop('UKLOUZL!', n.a.headTop(V3()), '#d9a06a');
        this.poops.splice(i, 1);
        p.m.removeFromParent();
        this.send({ k: 'gone', id: p.id });
        if (p.tid === this.team0.id) {
          this.earn(this.team0, 20, 'Uklouznutí');
          this.prog(this.team0, 'uklouz');
          this.prog(this.team0, 'hit');
          this.mis(this.team0.dog, 0.15);
        }
      }
  },
  findAct(e) {
    if (e.kind === 'dog' && !this.duel && !this.tug && e.down <= 0) {
      if (e.loot) {
        if (e.dist(e.team.owner) < 2.3 && this.chased(e) > 2)
          return {
            i: '🎁',
            n: 'DÁT PÁNÍČKOVI',
            f: () => {
              this.dropLoot(e, 'own');
              this.bubble(e.team.owner, pick(['Ty jsi šikovnej! Fuj, pusť!', 'Čí to je? Radši nechci vědět.']), { force: 1, pitch: 1.2 });
            },
          };
        return this.chased(e) > 11 ? { i: '🕳️', n: 'ZAHRABAT', f: () => this.bury(e) } : { i: '🏃', n: 'ZDRHEJ!', f() {} };
      }
      const near = this.npcs.filter(n => n.a && !n.quad && e.dist(n) < 3.6);
      if (e.wet > 0 && near.length) return { i: '💦', n: 'OKLEPAT', f: () => this.splash(e) };
      const v = near.filter(n => e.dist(n) < 2.0 && this.lootOf(n)).sort((a, b) => e.dist(a) - e.dist(b))[0];
      if (v) {
        const q = this.nose(e);
        if (!q || q.d > 1.5) return { i: '😈', n: 'ČAPNOUT', f: () => this.grab(e, v) };
      }
    }
    const a = this.crewAct ? this.crewAct(e) : play.findAct.call(this, e);
    if (a && e.kind === 'dog' && a.n === 'ČMUCHAT') return { i: '👃', n: 'ČMUCHAT', hold: 1, snf: 1, f() {} };
    if (a && a.n === 'CHLEMTAT')
      return {
        ...a,
        f: () => {
          this.drinkW(e);
          e.wet = 30;
          this.pop('MOKREJ PES', e.a.headTop(V3()), '#8fd4ff');
        },
      };
    return a && a.n === 'PŘEDVÉST SE' ? { i: '👃', n: 'ČMUCHAT', hold: 1, snf: 1, f() {} } : a;
  },
};
