// Quest engine: story, side quests, daily jobs, levels, trophies, businesses. Counters are kept per device so a crew adds up correctly.
import { STORY, SIDE, DAILY, LOCK, ALFALV, BIZ, CAPH, ACH, CH, lvlOf, xpFor } from './story.js';
import { fx, every, sample } from './audio.js';
import { play } from './play.js';
import * as T from 'three';
import { V3, damp } from './actors.js';
import { FINDS } from './data.js';
import { toGeo, lin } from './lp.js';
import { item } from './bits.js';
import { flatMat } from './gfx.js';
import { get, set, session } from './save.js';
export const deviceId = (() => {
  let i;
  return () => {
    if (i) return i;
    try {
      i = get('navoditkuI');
      if (!i) {
        i = Math.random().toString(36).slice(2, 8);
        set('navoditkuI', i);
      }
      i += session.get('navoditkuF') || ''; // the second window on one computer keeps its own counters
    } catch {
      i = Math.random().toString(36).slice(2, 8);
    }
    return i;
  };
})();
const KG = {
  ponozka: 0.05,
  plechovka: 0.08,
  tenisak: 0.06,
  kost: 0.4,
  bota: 0.7,
  lopatka: 0.15,
  podkova: 0.5,
  klice: 0.12,
  kulich: 0.1,
  pullitr: 0.6,
  mobil: 0.13,
  protez: 0.04,
  lanyz: 0.09,
  snubak: 0.006,
  prilba: 1.4,
  saxofon: 3.2,
  cihla: 3.6,
  mamut: 38,
  zub: 0.003,
  basa: 17,
  satelit: 52,
  klika: 0.9,
  pohar: 7.5,
  lahev: 0.4,
  kazeta: 0.08,
  kachnicka: 0.07,
  konzerva: 0.45,
  kolo: 1.3,
  trpaslik: 2.8,
  radio: 1.1,
  deska: 0.18,
  hrnec: 2.2,
  zvonek: 0.3,
  kapr: 2.4,
  lebka: 0.8,
  mec: 1.9,
  lampa: 0.9,
  kniha: 1.2,
  vejce: 4.5,
  general: 12,
  truhla: 21,
  koruna: 1.1,
  meteorit: 14,
  robot: 3.4,
  vajicko: 0.6,
  ufo: 0.2,
  mapa: 0.05,
  noha: 6,
};
// the story step is stored by name, so new steps can be added without breaking saves
const OLDM =
  'krok nalez prodej spin volnost sacek liga1 peta joga3 strom voditko kradez lv5 gril pivo zajic brana turisti vydelek stanek jehly kryt pivopepa vystekat lv10 krepelka zbran burty liga4 koule raketa biz3 epik druhy lv15 sef hospoda'.split(
    ' ',
  );
export const stepId = m => (STORY[m] || { id: 'konec' }).id;
export const stepOf = s => {
  const id = s.mid || OLDM[s.m || 0] || 'konec';
  if (id === 'konec') return STORY.length;
  const i = STORY.findIndex(q => q.id === id);
  return i < 0 ? Math.min(s.m || 0, STORY.length) : i;
};
export const fixQ = q => {
  for (const k of Object.keys(q.c || {}))
    if (/^M\d+$/.test(k)) {
      const id = OLDM[+k.slice(1)];
      if (id && !q.c['M:' + id]) q.c['M:' + id] = q.c[k];
      delete q.c[k];
    }
  return q;
};
export const newQ = () => ({ c: {}, n: {}, d: {}, a: {}, ach: {}, rec: {}, biz: {}, bizT: 0, day: '', dd: {}, str: 0, lv: 1 });
const pick = a => a[Math.floor(Math.random() * a.length)],
  max = Math.max,
  hyp = Math.hypot,
  sum = o => {
    let s = 0;
    for (const k in o || {}) s += o[k];
    return s;
  };
const dstr = (t = Date.now()) => {
  const d = new Date(t);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
export function mergeQ(a, b) {
  if (!b) return;
  for (const k of ['c', 'n'])
    for (const key in b[k] || {}) {
      const m = (a[k][key] ||= {});
      for (const id in b[k][key]) m[id] = max(m[id] || 0, b[k][key][id]);
    }
  for (const k of ['d', 'a', 'ach', 'biz']) for (const key in b[k] || {}) a[k][key] ||= b[k][key];
  for (const key in b.rec || {}) a.rec[key] = max(a.rec[key] || 0, b.rec[key]);
  if ((b.day || '') > (a.day || '')) {
    a.day = b.day;
    a.dd = { ...b.dd };
    a.str = b.str;
  } else if (b.day === a.day) {
    Object.assign(a.dd, b.dd);
    a.str = max(a.str, b.str || 0);
  }
  a.lv = max(a.lv, b.lv || 1);
  a.bizT = max(a.bizT || 0, b.bizT || 0);
}
// experience for everything silly
const XPK = {
  nalez: 14,
  rar1: 14,
  rar2: 50,
  rar3: 130,
  rar4: 420,
  gold: 150,
  recall: 15,
  sacek: 12,
  mark: 4,
  hit: 2,
  zajic: 60,
  zlatyzajic: 400,
  liga: 70,
  trick: 10,
  krade: 26,
  stomp: 4,
  tourpub: 30,
  jehla: 20,
  mops: 14,
  drag: 8,
  domino: 12,
  sonic: 24,
  fetrun: 20,
  fetbeer: 14,
  sprcha: 6,
  past: 18,
  hod: 16,
  hod25: 30,
  cart: 5,
  cartcrash: 12,
  smecka: 8,
  uklouz: 10,
  holub: 10,
  joga: 14,
  zamotat: 16,
  dira: 8,
  skutr: 12,
  trip: 14,
  ball: 40,
  zbes: 20,
  feed: 3,
};
const GO = { joga: 'joga', steak: 'gril', krade: 'gril', jehla: 'bouda', fetbeer: 'bouda', fetrun: 'bouda', trip: 'bouda', liga: 'liga', liga250: 'liga', holub: 'holub', dira: 'dira', tourpub: 'tour', 'find:lopatka': 'skluz', cink: null };
export const quest = {
  get cid() {
    return deviceId();
  },
  get lvl() {
    return 99; // nothing is locked behind levels
  },
  sumOf(k) {
    return sum(this.team0.q.c[k]);
  },
  statOf(k) {
    return sum(this.team0.q.n[k]);
  },
  xp(n) {
    const t = this.team0;
    if (!t || !n) return;
    if (this.cr) {
      const e = (this.cr.led[this.cid] ||= [0, 0, 0, 0]);
      e[0]++;
      e[3] = (e[3] || 0) + n;
      this.crewOut();
    } else t.xp = (t.xp || 0) + n;
    this.ui.xpBar && this.ui.xpBar(this);
    this.save();
  },
  prog(t, k, n = 1) {
    return; // no quests in this game, only stolen beer
    if (t !== this.team0 || !t.q) return;
    const q = t.q,
      id = this.cid,
      inc = (o, key, v = n) => {
        const m = (o[key] ||= {});
        m[id] = (m[id] || 0) + v;
      };
    if (k !== 'sell') inc(q.n, k);
    const m = STORY[t.m];
    let hit = 0;
    if (m && m.k === k) {
      inc(q.c, 'M:' + stepId(t.m));
      hit = 1;
    }
    for (const s of SIDE)
      if (q.a[s.id] && !q.d[s.id] && s.k === k) {
        inc(q.c, s.id);
        hit = 1;
      }
    for (const d of this.daily())
      if (d.k === k && !q.dd[d.id]) {
        inc(q.c, d.id);
        hit = 1;
      }
    const x = XPK[k];
    if (x) this.xp(x * n);
    else this.save();
    if (hit) this.qShow();
  },
  // value and goal of an objective
  need(m) {
    return m.at ? 1 : m.c;
  },
  val(m, key) {
    const t = this.team0;
    if (m.at) {
      const p = this.W.poi(m.at);
      if (!p) return 0; // on another island
      return this.teams.some(z => z.owner.dist(p) < m.n && z.dog.dist(p) < m.n + 12) ? 1 : 0;
    }
    if (m.st) return this.stv(m.st);
    return sum(t.q.c[key]);
  },
  stv(s) {
    const t = this.team0,
      q = t.q;
    if (s === 'lvl') return this.lvl;
    if (s === 'kinds') return Object.keys(t.got).length;
    if (s === 'earned') return t.earned || 0;
    if (s === 'biz') return Object.keys(q.biz).length;
    if (s === 'lg') return t.lg || 0;
    if (s === 'pub') return t.pub ? 1 : 0;
    if (s === 'tags') return (t.tags || []).length;
    if (s === 'streak') return q.str || 0;
    if (s === 'hod') return Math.floor(q.rec._hod || 0);
    if (s.startsWith('tag:')) return (t.tags || []).includes(s.slice(4)) ? 1 : 0;
    if (s.startsWith('n:')) return sum(q.n[s.slice(2)]);
    return 0;
  },
  mText() {
    const t = this.team0,
      m = STORY[t.m];
    if (this.pin) {
      const s = SIDE.find(z => z.id === this.pin);
      if (s && t.q.a[s.id] && !t.q.d[s.id]) return `${s.i} ${s.o}`;
      this.pin = null;
    }
    return m ? m[this.role === 'dog' ? 'd' : 'o'] : 'Parukářka je tvoje.';
  },
  qShow() {
    const t = this.team0,
      m = STORY[t.m];
    if (this.qBusy > this.time) return;
    const s = this.pin && SIDE.find(z => z.id === this.pin);
    const a = s ? [sum(t.q.c[s.id]), s.c] : m && !m.at && !(m.st || '').startsWith('tag:') && m.st !== 'pub' ? [this.val(m, 'M:' + stepId(t.m)), m.c] : null;
    const txt = this.mText(),
      pr = a && a[1] > 1 ? `${Math.min(a[0], a[1]).toLocaleString('cs-CZ')}/${a[1].toLocaleString('cs-CZ')}` : '';
    if (this.qT !== txt + pr) {
      this.qT = txt + pr;
      this.ui.mission(txt, 0, pr);
    }
  },
  missionDone() {},
  isHost() {
    return !this.net || (this.net.isHost && (this.net.peers.size > 0 || this.time - (this.seatT || 0) > 8));
  },
  reward(r, xp, why) {
    return; // money comes from meat, not from errands
    if (r) this.earn(this.team0, r, why);
    if (xp) this.xp(xp);
  },
  // ---------- daily jobs, the same three for everybody ----------
  daily() {
    const day = this.team0.q.day;
    if (this.dy && this.dy.day === day) return this.dy.l;
    let h = 0;
    for (const c of day) h = (h * 31 + c.charCodeAt(0)) | 0;
    const r = () => {
      h = Math.imul(h ^ (h >>> 15), 0x2c1b3c6d);
      h = Math.imul(h ^ (h >>> 12), 0x297a2d39);
      h ^= h >>> 15;
      return (h >>> 0) / 4294967296;
    };
    const pool = DAILY.slice(),
      l = [];
    for (let i = 0; i < 3 && day; i++) {
      const [k, t, a, b] = pool.splice(Math.floor(r() * pool.length), 1)[0],
        c = a + Math.floor(r() * (b - a + 1));
      l.push({ id: `D${day}:${i}`, k, c, t: t.replace('%n', c) });
    }
    this.dy = { day, l };
    return l;
  },
  dayPay() {
    return 250 + this.lvl * 60;
  },
  roll() {
    // a new day
    const q = this.team0.q,
      now = dstr();
    if (q.day === now) return;
    const y = dstr(Date.now() - 864e5);
    q.str = q.day === y ? (q.str || 0) + 1 : 1;
    q.day = now;
    q.dd = {};
    for (const k in q.c) if (k[0] === 'D') delete q.c[k];
    this.newDay = q.str;
    this.save();
  },
  // ---------- step, only one phone of the crew decides ----------
  questStep(dt) {
    this.marks3(dt);
    const t = this.team0;
    if (this.paused || !t || !t.q || !every('qst', 0.4)) return;
    const q = t.q,
      host = this.isHost();
    if (host) this.roll();
    const lv = this.lvl;
    if (this.lvSeen === undefined || this.lvT !== t.q) {
      this.lvSeen = lv;
      this.lvT = t.q;
    }
    if (lv > this.lvSeen) {
      for (let l = this.lvSeen + 1; l <= lv; l++) if (l === lv) this.ui.levelUp(l, this.unlocks(l));
      this.lvSeen = lv;
      fx('ukol');
      sample('tlesk', { vol: 0.5 });
    }
    if (host && lv > q.lv) {
      let s = 0;
      for (let l = q.lv + 1; l <= lv; l++) s += 80 * l;
      q.lv = lv;

    }
    if (this.mSeen !== undefined && this.mSeen !== t.m && this.mTeam === t.q) {
      const o = STORY[this.mSeen];
      if (o && t.m > this.mSeen) {
        this.ui.done(o.r);
        fx('ukol');
        this.qBusy = this.time + 2.4;
        const c = STORY[t.m];
        if (c && c.ch !== o.ch) setTimeout(() => this.ui.chapter(c.ch + 1, CH[c.ch]), 1600);
      }
      this.qT = null;
    }
    this.mSeen = t.m;
    this.mTeam = t.q;
    if (!(this.qBusy > this.time)) this.qShow();
    if (host) {
      const m = STORY[t.m];
      if (m && this.val(m, 'M:' + stepId(t.m)) >= this.need(m)) {
        t.m++;
        this.emit('step', { id: stepId(t.m) });
        this.reward(m.r, m.xp, 'Úkol splněn');
        this.save();
      }
      for (const s of SIDE) {
        if (q.d[s.id]) continue;
        if (q.a[s.id]) {
          if (sum(q.c[s.id]) >= s.c) {
            q.d[s.id] = 1;
            this.reward(s.r, s.xp, s.t);
            if (s.gift) {
              t.own ||= {};
              t.own[s.gift] = 1;
              this.prog(t, 'leash');
            }
            this.save();
          }
        } else if (s.tel && this.open(s) && (this.telT = this.telT ?? this.time + 25) < this.time && !this.tug && !this.duel) {
          this.telT = this.time + 70;
          q.a[s.id] = 1;
          this.save();
        }
      }
      for (const d of this.daily())
        if (!q.dd[d.id] && sum(q.c[d.id]) >= d.c) {
          q.dd[d.id] = 1;
          this.reward(this.dayPay(), 140 + lv * 12, 'Denní úkol');
          if (this.daily().every(z => q.dd[z.id])) {
            const b = 500 + Math.min(7, q.str) * 350;
            q.dd.b = b;
            this.reward(b, 200, 'Všechny tři denní');
          }
          this.save();
        }
      for (const a of ACH)
        if (!q.ach[a[0]] && this.stv(a[4]) >= a[5]) {
          q.ach[a[0]] = Date.now();
          this.reward(a[6], 100, null);
          this.save();
        }
      const inc = this.income();
      if (inc) {
        const now = Date.now();
        if (!q.bizT) q.bizT = now;
        const min = (now - q.bizT) / 6e4;
        if (min > 3) {
          const g = Math.round(Math.min(min, CAPH * 60) * inc * 0.33);
          q.bizT = now;
          this.earn(t, g, 'Podniky');
          this.away = { g, h: Math.min(min / 60, CAPH) };
          this.save();
        } else if (min >= 1) {
          q.bizT = now;
          this.earn(t, inc, 'Podniky', 1);
        }
      }
    }
    // cards for what changed, on every phone
    const sn = this.sn_ && this.sn_.q === q ? this.sn_ : (this.sn_ = { q, d: { ...q.d }, a: { ...q.a }, ach: { ...q.ach }, dd: { ...q.dd } });
    for (const s of SIDE) {
      if (q.a[s.id] && !sn.a[s.id]) {
        sn.a[s.id] = 1;
        if (s.tel) this.ui.phone(s);
        else this.ui.toast('Nový úkol: ' + s.t);
      }
      if (q.d[s.id] && !sn.d[s.id]) {
        sn.d[s.id] = 1;
        this.ui.card(s.i, s.t + ', hotovo', `+${s.r} Kč, +${s.xp} XP${s.gift ? ' a nový vodítko' : ''}`);
        fx('ukol');
        if (this.pin === s.id) this.pin = null;
        this.qT = null;
      }
    }
    for (const d of this.daily())
      if (q.dd[d.id] && !sn.dd[d.id]) {
        sn.dd[d.id] = 1;
        this.ui.card('☀️', 'Denní úkol splněn', d.t);
        fx('ukol');
      }
    if (q.dd.b && !sn.dd.b) {
      sn.dd.b = 1;
      this.ui.card('🎁', 'Všechny tři denní!', `Bonus ${q.dd.b} Kč, ${q.str}. den v řadě`);
    }
    for (const a of ACH)
      if (q.ach[a[0]] && !sn.ach[a[0]]) {
        sn.ach[a[0]] = 1;
        this.ui.card(a[1], a[2], `${a[3]}, +${a[6]} Kč`);
        fx('ukol');
      }
    if (this.away || this.newDay) {
      const a = this.away,
        d = this.newDay;
      this.away = this.newDay = null;
      if ((a && a.g > 20) || d > 1) this.ui.welcome(a, d, this);
    }
  },
  open(s) {
    const q = this.team0.q;
    return !q.a[s.id] && !q.d[s.id] && this.lvl >= s.lv && (!s.need || q.d[s.need]);
  },
  giver(s) {
    return this.npcs.find(n => (s.who === 'parky2' || s.who === 'voditka' || s.who === 'parky' ? n.type === 'vendor' && n.o.shop === s.who : n.type === s.who));
  },
  offers() {
    return [];
    if (this.of_ && this.time - this.ofT < 1.5 && this.ofT <= this.time) return this.of_;
    this.ofT = this.time;
    const seen = new Set(),
      l = [];
    for (const s of SIDE)
      if (!s.tel && this.open(s) && !seen.has(s.who)) {
        const n = this.giver(s);
        if (n) {
          seen.add(s.who);
          l.push([s, n]);
        }
      }
    return (this.of_ = l);
  },
  talkTo(e) {
    if (this.tug || this.duel || e.down > 0 || e.loot) return null;
    for (const [s, n] of this.offers())
      if (0 && n.a && !n.hon && n.down <= 0 && n.st !== 'run' && hyp(n.pos.x - e.pos.x, n.pos.z - e.pos.z) < 3.3 && !(this.snz && this.snz[s.id] > this.time)) return { i: '❗', n: 'PROMLUVIT', f: () => this.ui.talk(s, this) };
    return null;
  },
  accept(s) {
    this.team0.q.a[s.id] = 1;
    this.pin = s.id;
    this.qT = null;
    fx('bod');
    this.save();
  },
  // ---------- where to go ----------
  missions(dt) {
    return void (this.goal = null);
    if (!every('mis', 0.3)) return;
    const t = this.team0;
    if (!t.q) return;
    if (this.isl && this.isl !== 'park') return void (this.goal = null);
    const m = this.pin ? SIDE.find(z => z.id === this.pin) : STORY[t.m];
    this.goal = null;
    if (!m) return;
    const go = (id, i) => {
      const p = this.place_(id);
      if (!p) return;
      this.goal = V3(p.x, 0, p.z);
      this.goalI = i || p.i;
      this.goalN = p.name;
    };
    if (m.at) return go(m.at);
    if (m.k === 'zajic' || m.k === 'zlatyzajic' || m.hare) {
      if (t.dog.carry) return go('hospoda');
      let b = null,
        d = 1e9;
      for (const n of this.npcs)
        if (n.type === 'hare' && !n.carried && (m.k !== 'zlatyzajic' || n.gold)) {
          const q = t.dog.dist(n);
          if (q < d) {
            d = q;
            b = n;
          }
        }
      if (b) {
        this.goal = V3(b.pos.x, 0, b.pos.z);
        this.goalI = '🐇';
        this.goalN = 'Zajíc';
      }
      return;
    }
    if (['fetbeer', 'fetrun', 'trip', 'mops', 'skutr'].includes(m.k)) {
      const ty = m.k === 'mops' ? n => n.o.mops : m.k === 'skutr' ? n => n.type === 'kuryr' : n => n.type === 'fet';
      let b = null,
        d = 1e9;
      for (const n of this.npcs)
        if (ty(n)) {
          const q = this.me.dist(n);
          if (q < d) {
            d = q;
            b = n;
          }
        }
      if (b) {
        this.goal = V3(b.pos.x, 0, b.pos.z);
        this.goalI = m.k === 'mops' ? '🐶' : m.k === 'skutr' ? '🛵' : '💉';
        this.goalN = m.k === 'mops' ? 'Mops Přísavka' : m.k === 'skutr' ? 'Kurýr Vašek' : 'Pepa s Rudou';
      }
      return;
    }
    const reg = (m.k || '').startsWith('reg:') ? m.k.slice(4) : (m.k || '').startsWith('find:') ? FINDS.find(f => f[0] === m.k.slice(5))[4] : null;
    if (reg || ['nalez', 'gold', 'rar1', 'rar2', 'rar3', 'rar4'].includes(m.k) || m.st === 'kinds') {
      if (reg) this.stock(reg);
      let b = null,
        d = 1e9;
      for (const s of this.spots) {
        if (reg && !reg.includes(this.region(s.x, s.z))) continue;
        const q = hyp(s.x - t.dog.pos.x, s.z - t.dog.pos.z);
        if (q < d) {
          d = q;
          b = s;
        }
      }
      if (b && this.gs_ && this.spots.includes(this.gs_) && hyp(this.gs_.x - t.dog.pos.x, this.gs_.z - t.dog.pos.z) < d + 14 && (!reg || reg.includes(this.region(this.gs_.x, this.gs_.z)))) b = this.gs_;
      this.gs_ = b;
      if (b && hyp(b.x - t.dog.pos.x, b.z - t.dog.pos.z) > 6) {
        this.goal = V3(b.x, 0, b.z);
        this.goalI = '🐾';
        this.goalN = 'Něco zakopanýho';
      }
      return;
    }
    if (m.k === 'tourpub' && this.npcs.some(n => n.type === 'tour' && n.lead)) return go('hospoda', '🍺');
    if (m.k === 'sell' && !t.bag.length) return;
    const id = m.go || GO[m.k];
    if (m.st === 'biz') {
      const b = BIZ.find(z => !t.q.biz[z.id] && z.id !== 'hospoda');
      return b && go(b.id);
    }
    if (id) go(id);
  },
  // enough digging spots where a quest wants them
  stock(reg) {
    if (!every('stk', 3)) return;
    let n = 0;
    for (const s of this.spots) if (reg.includes(this.region(s.x, s.z))) n++;
    const P = this.W.poi('kryt');
    for (let i = 0; i < 400 && n < 5; i++) {
      const k = reg.includes('k') && reg.length < 3,
        x = k ? P.x + (Math.random() - 0.5) * 80 : -270 + Math.random() * 710,
        z = k ? P.z + (Math.random() - 0.5) * 80 : -165 + Math.random() * 290;
      if (!reg.includes(this.region(x, z)) || this.W.dist(x, z) < 1.6 || this.W.surface(x, z) === 'asfalt' || this.W.near(x, z, 0.8, []).length) continue;
      this.spots.push({ x, z, q: Math.random(), id: Math.floor(Math.random() * 1e9) });
      n++;
    }
  },
  rollFind(s, t) {
    const g = this.region(s.x, s.z);
    if (t === this.team0) {
      for (const z of SIDE)
        if (t.q.a[z.id] && !t.q.d[z.id] && z.k.startsWith('find:') && Math.random() < 0.3) {
          const f = FINDS.find(q => q[0] === z.k.slice(5));
          if (f[4].includes(g)) return f;
        }
      const since = this.statOf('nalez') - (t.q.rec._e || 0);
      if (t.m > 6 && since > 14 && Math.random() < Math.min(0.12, (since - 14) * 0.006)) {
        const l = FINDS.filter(f => f[3] === 3 && f[4].includes(g));
        if (l.length) return l[Math.floor(Math.random() * l.length)];
      }
    }
    return play.rollFind.call(this, s, t);
  },
  foodP(f) {
    const t = this.team0;
    return t.pub && f.id === 'pivo' ? 0 : t.q.biz[this.shopW] ? Math.ceil(f.p / 2) : f.p;
  },
  // ---------- exclamation marks over people with a job for you ----------
  marks3(dt) {
    if (!this.exm) {
      const g = toGeo(
        q => {
          const c = lin(0xffc21c),
            m = [0.2, 0.9, 0];
          q.loft(
            [
              [0.17, 0.045],
              [0.24, 0.06],
              [0.52, 0.095],
              [0.56, 0.08],
            ].map(([y, r]) => ({ p: [0, y, 0], r: [r, r] })),
            { n: 7, col: c, cap0: true, cap1: true, m, wob: 0 },
          );
          q.ico([0, 0.07, 0], 0.068, c, [[0, 1]], { d: 1, m });
        },
        4,
        0.04,
      );
      this.exm = [0, 1, 2, 3, 4, 5].map(() => {
        const m = new T.Mesh(g, flatMat({ ns: '30.' }));
        m.visible = false;
        this.scene.add(m);
        return m;
      });
    }
    const l = this.paused || this.dlg ? [] : this.offers(),
      c = this.gfx.cam.position;
    this.exm.forEach((m, i) => {
      const o = l[i],
        n = o && o[1];
      m.visible = !!(n && n.a && n.st !== 'run' && hyp(n.pos.x - c.x, n.pos.z - c.z) < 75);
      if (!m.visible) return;
      const p = n.a.headTop(m.position),
        d = hyp(p.x - c.x, p.z - c.z);
      p.y += 0.12 + Math.abs(Math.sin(this.time * 3.2 + i)) * 0.12;
      m.rotation.set(0, Math.atan2(c.x - p.x, c.z - p.z), Math.sin(this.time * 4) * 0.1);
      m.scale.setScalar(1 + Math.max(0, d - 10) * 0.035);
    });
  },
  // ---------- the camera during a talk ----------
  input(dt) {
    if (this.mode && this.mode.input === 'none') {
      for (const e of [this.team0.owner, this.team0.dog])
        if (e.ctl === 'me') {
          e.in.m = 0;
          e.in.run = false;
        }
      if (!this.mode.look) this.ui.in.dx = this.ui.in.dy = 0;
      return;
    }
    if (this.dlg) {
      for (const e of [this.team0.owner, this.team0.dog])
        if (e.ctl === 'me') {
          e.in.m = 0;
          e.in.run = false;
        }
      this.ui.in.dx = this.ui.in.dy = 0;
      return;
    }
    this.input0(dt);
  },
  camera(dt) {
    if (this.mode && this.mode.cam && this.mode.cam(this, dt, this.gfx.cam)) {
      this.cam.p.copy(this.gfx.cam.position);
      return;
    }
    const D = this.dlg;
    if (!D || !D.n.a) return this.camera0(dt);
    const n = D.n,
      g = this.gfx.cam,
      h = n.a.headTop((this._dh ||= V3())),
      pt = this.ui.portrait,
      R = pt ? 2.5 : 1.9,
      hs = (n.a.H && n.a.H.hs) || 1;
    const my = Math.atan2(this.me.pos.x - n.pos.x, this.me.pos.z - n.pos.z);
    if (D.sd === undefined) {
      D.sd = [0.5, -0.5].map(s => [s, this.W.near(n.pos.x + Math.sin(my + s) * R, n.pos.z + Math.cos(my + s) * R, 0.5, []).length]).sort((a, b) => a[1] - b[1])[0][0];
      D.p = g.position.clone();
      D.t = this.cam.t.clone();
    }
    const a = my + D.sd,
      ey = h.y - 0.1 - 0.21 * hs,
      k = 1 - Math.exp(-dt * 6.5);
    D.p.lerp((this._dq ||= V3()), 0);
    this._dq.set(n.pos.x + Math.sin(a) * R, Math.max(ey + 0.05, this.W.height(n.pos.x + Math.sin(a) * R, n.pos.z + Math.cos(a) * R) + 0.5), n.pos.z + Math.cos(a) * R);
    D.p.lerp(this._dq, k);
    D.t.lerp(this._dq.set(n.pos.x, ey - (pt ? 0.2 : 0.33), n.pos.z), k);
    g.position.copy(D.p);
    g.up.set(0, 1, 0);
    g.lookAt(D.t);
    this.fov = damp(this.fov || 50, 40, 6, dt);
    g.fov = this.fov;
    g.updateProjectionMatrix();
    this.cam.p.copy(g.position);
    this.fxv.dof = [R + 1, 12, 1];
  },
  // ---------- the race: sausages to grab, mines to jump over ----------
  raceSet(D) {
    D.bon = [];
    D.min = [];
    D.mt = 5;
    const N = D.path.map(i => this.W.nodes[i]);
    let acc = -16;
    for (let i = 1; i < N.length; i++) {
      const a = N[i - 1],
        b = N[i],
        l = hyp(b.x - a.x, b.z - a.z) || 1;
      while (acc + 30 < l) {
        acc += 30;
        const s = ((D.bon.length % 3) - 1) * 0.8,
          x = a.x + ((b.x - a.x) * acc) / l - ((b.z - a.z) / l) * s,
          z = a.z + ((b.z - a.z) * acc) / l + ((b.x - a.x) / l) * s,
          m = item('parek', this.scene);
        m.scale.setScalar(3);
        m.position.set(x, this.W.height(x, z) + 0.55, z);
        m.rotation.set(0, i, 0.5);
        D.bon.push({ x, z, m });
      }
      acc -= l;
    }
    setTimeout(() => this.ui.toast('Sbírej párky a přeskakuj bobky'), 3400);
  },
  raceStep(D, d, n, dt) {
    for (const q of D.bon)
      if (!q.g) {
        q.m.rotation.y += dt * 3;
        if (hyp(q.x - d.pos.x, q.z - d.pos.z) < 1.15) {
          q.g = 1;
          q.m.visible = false;
          d.tired = Math.max(0, d.tired - 0.5);
          d.v += 2;
          d.boost = 1;
          d.combo = Math.min(6, d.combo + 1);
          d.zm = Math.min(1, (d.zm || 0) + 0.2);
          fx('kousnuti', { x: q.x, z: q.z });
          fx('bod', { vol: 0.4 });
          this.pop('MŇAM! +RYCHLOST', d.a.headTop(V3()), '#7fe06b');
          this.parts.burst(q.m.position, 8, [0.8, 0.35, 0.15], { v: 2, up: 3, s: 0.04 });
        }
      }
    if (n.down <= 0 && (D.mt -= dt) < 0 && D.lead < 6) {
      D.mt = 5 + Math.random() * 3;
      const m = item('hovno', this.scene);
      m.scale.setScalar(2.3);
      m.position.set(n.pos.x, this.W.height(n.pos.x, n.pos.z), n.pos.z);
      D.min.push({ x: n.pos.x, z: n.pos.z, m, t: D.t });
      fx('prd', { x: n.pos.x, z: n.pos.z });
      this.bubbleQ(n, pick(['NA!', 'CHYTEJ!', 'DÁREČEK!']));
    }
    for (const q of D.min)
      if (!q.g && D.t - q.t > 0.7 && d.air < 0.25 && d.down <= 0 && !(d.zt > 0) && hyp(q.x - d.pos.x, q.z - d.pos.z) < 0.55) {
        q.g = 1;
        q.m.visible = false;
        fx('plesk', { x: q.x, z: q.z });
        this.trip_(d);
        this.pop('UKLOUZLS!', d.a.headTop(V3()), '#d9a06a');
      }
  },
  // clinking cheers the robot dog on in a fight
  cink(t) {
    const D = this.duel,
      was = this.clT || 0;
    this.cink0(t);
    if (D && t === this.team0 && t.dog.ctl === 'bot' && this.time - was > 1) {
      this.clT = this.time;
      const d = t.dog;
      if (D.kind === 'eat') D.a += 0.034;
      if (D.kind === 'race') {
        d.v += 0.9;
        d.boost = 0.5;
        d.tired = Math.max(0, d.tired - 0.07);
        d.combo = Math.min(4, d.combo + 1);
      }
      if (D.kind === 'sumo') D.pw = 2;
      this.pop('DĚLEJ!', d.a.headTop(V3()), '#ffd23e');
    }
  },
  // ---------- levels and shops ----------
  lock(k, id) {
    const l = 1;
    return this.lvl >= l ? 0 : l;
  },
  unlocks(l) {
    const N = {
        flexi: 'Samonaviják',
        guma: 'Bungee',
        buty: 'Řetěz z buřtů',
        svetylka: 'Vánoční světýlka',
        hadice: 'Pivní hadice',
        kotva: 'Kotva',
        bluetooth: 'Bluetooth vodítko',
        papir: 'Toaleťák',
      },
      r = Object.keys(LOCK)
        .filter(k => LOCK[k] === l)
        .map(k => N[k]);
    for (const b of BIZ) if (b.lv === l) r.push('podnik ' + b.n);
    const al = { gril: 'Grilmistr', krepelka: 'King Křepelka', sef: 'Šéf' };
    for (const k in ALFALV) if (ALFALV[k] === l) r.push('souboj, ' + al[k]);
    if (l === 6 || l === 12) r.push('lepší vylepšení');
    return r;
  },
  challenge(n) {
    const l = 1;
    if (this.lvl < l) {
      n.say([`Vrať se, až budeš level ${l}.`, 'Napřed ti musej narůst zuby.'], { force: 1 });
      this.ui.toast(`${n.b.name} bere jen level ${l} a víc`);
      fx('spatne', { vol: 0.4 });
      return;
    }
    return this.challenge1(n);
  },
  income() {
    let s = 0;
    for (const b of BIZ) if (this.team0.q.biz[b.id]) s += b.inc;
    return s;
  },
  buyBiz(id) {
    const t = this.team0,
      b = BIZ.find(z => z.id === id);
    if (!b || t.q.biz[id]) return;
    if (this.lvl < b.lv) return this.ui.toast(`Až od levelu ${b.lv}`);
    if (b.tags && (t.tags || []).length < b.tags) return this.ui.toast('Chybí známky od alfáků');
    if (t.money < b.p) {
      fx('spatne', { vol: 0.5 });
      return this.ui.toast('Na to nemáš');
    }
    this.earn(t, -b.p);
    if (!t.q.bizT) t.q.bizT = Date.now();
    t.q.biz[id] = Date.now();
    fx('ukol');
    sample('tlesk', { vol: 0.7 });
    if (id === 'hospoda') {
      t.pub = 1;
      this.win();
    } else this.ui.card(b.i, 'Koupeno!', `${b.n} vydělává ${b.inc} Kč za minutu, i když spíš`);
    this.save();
    this.sendTeam(t);
  },
  // ---------- finds with size, records and gold ----------
  sizeUp(f, t) {
    const r = Math.random,
      s = Math.exp((r() + r() + r() - 1.5) * 0.75),
      gold = r() < 0.028 + (t.ups.cumak || 0) * 0.008;
    const kg = (KG[f[0]] || 0.5) * s;
    const v = Math.max(1, Math.round(f[2] * Math.min(2.4, Math.max(0.55, s ** 0.8)) * (gold ? 5 : 1) * (t.lt === 'papir' ? 2 : 1) * this.terr(t.dog.pos.x).k));
    const old = t.q.rec[f[0]] || 0,
      rec = kg > old * 1.0001;
    if (rec) t.q.rec[f[0]] = +kg.toFixed(3);
    return { v, kg, gold, rec: rec && old > 0 };
  },
};
