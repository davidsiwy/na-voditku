import { RADA, ARZ } from '../hony/arzenal.js';
import { WEAPONS } from '../zbrane/jadro.js';
// THE MASTER WHEN A LIVING DOG LEADS HIM. A drunk with a gun and a big heart: he fights when he is told to, and when nobody tells
// him anything he makes his own fun. The dog has three handles on him: a bark at something = shoot that, teeth in his trousers =
// wake up and go berserk, and he can be carried on the back like a turret.
import { V3, damp } from '../actors.js';
import { fx, sample, every } from '../audio.js';
import { bum } from '../hony/zvuk.js';
import { HAVET } from './hony.js';
import { KOUSKY, VSE, Z_LAHVE, vec, zije, boss } from '../hony/kousky.js';
const hyp = Math.hypot,
  r2 = v => Math.round(v * 100) / 100,
  pick = a => a[Math.floor(Math.random() * a.length)];
// hlas: m f
const HLASKY = {
  vidim: ['Vidím ho!', 'Tenhle? Tak jo.', 'Uhni, čoklíku!', 'Ten si o to říkal.', 'Držte mi pivo!', 'Neboj, mám to pod kontrolou.'],
  boss: ['Ty vole. Ten je velkej.', 'Jdi první. Já tě kryju.', 'S tímhle jsem chodil do školy.'],
  jdu: ['Jdu, jdu.', 'No jo, vždyť už běžím.', 'Co zase štěkáš?'],
  au: ['Au! Do prdele!', 'To byly nový kalhoty!', 'Jsem vzhůru! Jsem vzhůru!'],
  spi: ['Jen na chvilku zavřu oči.', 'Já nespím. Já přemejšlím.'],
  vzbudil: ['Kde to hoří?', 'Já nespal.', 'Kolik je? A kterej den?'],
  sud: ['Drž mi pivo!', 'Tohle jsem viděl v televizi!', 'Bacha, nesu dezert!'],
  posud: ['Ještě jednou!', 'Kdo zhasnul?', 'Cítíš to? To jsem já.'],
  rodeo: ['Já jsem jezdil v pouti!', 'Stůj! Chci se svézt!', 'Ten bude můj!'],
  sekacka: ['Kdo tady nechal klíčky?', 'Já to tu posekám!', 'Uhněte, nemám brzdy!'],
  facky: ['Pojď sem, ty jeden!', 'Tu máš výchovnou!', 'Na tebe mi stačí ruce!'],
  drak: ['Má někdo oheň?', 'Teď něco uvidíš!', 'Trochu mě pálí žáha!'],
  podrak: ['Voda. Rychle. Voda.'],
  naslepo: ['Jsou všude!', 'Zavřu oči, ať je to fér!', 'K zemi, čoklíku!'],
  hod: ['Leť, čoklíku!', 'Vem si helmu!', 'Pozor, padá pes!'],
  dupe: ['Je tam někdo?', 'Vylezte, vy zbabělci!', 'Hej! Tady nahoře je žízeň!'],
  napad: ['Mám nápad.', 'Hele, čoklíku, sleduj tohle.', 'Tohle bude dobrý.', 'Neboj, to vyjde.'],
  dik: ['No konečně!', 'Na zdraví, čoklíku!', 'Ty mi rozumíš.'],
  kachna: ['Kachna!', 'Sleduj tohle.', 'Letadlo! Ne, kachna.'],
  aport: ['Aport!', 'Přines! No tak přines!', 'Kde je? Kde je klacek?'],
  hodnej: ['Hodnej. Tohle fakt umíš.', 'Ty jsi lepší než můj švagr.', 'Hodnej pes. Tady máš.'],
  jede: ['Jedééém!', 'Hyjé, čoklíku!', 'Konečně první třída.'],
  dolu: ['Já chtěl ještě kolo.', 'Děkuju, tady vystoupím.'],
};
let S;
// every line only once in an evening, then he is silent and only does it: a repeated joke is no joke
const rekni = (g, e, k) => {
  const l = HLASKY[k].filter(q => !(S.rek ||= {})[q]);
  if (!l.length) return;
  const v = pick(l);
  S.rek[v] = 1;
  g.bubble(e, v, { force: 1 });
};
const je = g => g.team0.owner.ctl === 'bot' && g.team0.owner.mine && g.team0.dog.ctl === 'me';


// ---------- fighting ----------
function zbran(g, t, d) {
  // changes his mind every few seconds, only what makes sense at this distance (not a rocket into our own feet)
  const l = RADA().filter(k => g.hasWeapon(k) && WEAPONS[k] && d < ARZ[k].blizko && d >= ARZ[k].daleko);
  let k = l.includes(t.guns.$a) && g.time < (t.zbT || 0) ? t.guns.$a : null;
  if (!k) ((k = l[Math.floor((1 - Math.random() ** 2) * l.length)] || 'parkomat'), (t.zbT = g.time + 5));
  if (t.guns.$a !== k) ((t.guns.$a = k), (t.gun = null));
}
function pal(g, e, n) {
  const d = hyp(n.pos.x - e.pos.x, n.pos.z - e.pos.z);
  zbran(g, e.team, d);
  g.zbFire(e.team, 0, { yaw: Math.atan2(n.pos.x - e.pos.x, n.pos.z - e.pos.z) });
}
const nejblizsi = (g, e, R) => {
  let b = null,
    bd = R;
  for (const n of g.npcs) {
    if (!zije(n) || n.type !== 'havet' || n.klid || (n.o.k === 'vrana' && !n.x.vel)) continue;
    const d = hyp(n.pos.x - e.pos.x, n.pos.z - e.pos.z) - (HAVET[n.o.k].boss ? 4 : 0);
    if (d < bd) ((bd = d), (b = n));
  }
  return b;
};
// ---------- what he does when he is bored ----------
const NUDA = {
  spi: {
    d: 26,
    x: 's',
    start: (g, e) => rekni(g, e, 'spi'),
    krok(g, e) {
      if (every('zzz', 0.9)) g.pop('Z', e.a.headTop(V3()), '#bfe0ff');
      if (every('chrop', 2.6)) fx('krk', { x: e.pos.x, z: e.pos.z, vol: 0.35 });
    },
  },
  kachna: {
    d: 3.4,
    start(g, e) {
      rekni(g, e, 'kachna');
      S.nu.y = Math.random() * 6.28;
    },
    krok(g, e, q) {
      e.yaw = q.y;
      if (q.t < 0.9 || q.pal) return;
      q.pal = 1;
      const P = V3(e.pos.x + Math.sin(q.y) * 5, e.pos.y + 9, e.pos.z + Math.cos(q.y) * 5);
      e.a.do?.('hod', 0.3);
      bum(e.team.guns.$a === 'utopenec' ? 'vybuch' : 'okurkovnice', e.pos, 0.7);
      g.parts.burst(P, 40, [0.95, 0.93, 0.88], { v: 4, up: 1, s: 0.14 });
      // sometimes there really was a duck
      if (Math.random() < 0.7) setTimeout(() => hodit(g, e, 5, q.y, 40), 700);
    },
  },
  aport: {
    d: 14,
    start(g, e) {
      rekni(g, e, 'aport');
      e.a.do?.('hod', 0.5);
      fx('svist', { x: e.pos.x, z: e.pos.z });
      S.nu.id = hodit(g, e, 13 + Math.random() * 6, g.cam.yaw + (Math.random() - 0.5) * 1.4, 60);
      S.nu.drz = 1;
    },
    krok(g, e, q) {
      e.a.play && !e.a.act && every('mava', 2.4) && e.a.play('cheer', { dur: 1.6 });
      if (!q.id || g.maso.M.m.has(q.id)) return;
      // somebody has it. The dog?
      if (!q.ma) q.ma = (e.team.maso?.n || 0) > 0 || e.team.dog.dist(e) < 25 ? 1 : 2;
      if (q.ma === 1 && e.dist(e.team.dog) < 3) {
        rekni(g, e, 'hodnej');
        e.a.play('clap', { dur: 1.8 });
        g.earn(e.team, 50, 'Hodnej pes');
        if (Math.random() < 0.4) g.piti.dej('pivo', 1);
        g.parts.burst(e.a.headTop(V3()), 16, [1, 0.35, 0.5], { v: 1.6, up: 3, s: 0.08 });
        q.t = 99;
      }
    },
  },
};
function hodit(g, e, d, y, kc) {
  for (let i = 0; i < 8; i++) {
    const a = y + (i % 2 ? 1 : -1) * i * 0.3,
      x = e.pos.x + Math.sin(a) * d,
      z = e.pos.z + Math.cos(a) * d;
    if (g.W.dist(x, z) < 1) continue;
    const id = 'ap' + Math.random().toString(36).slice(2, 8),
      m = { k: 'panicek:hod', id, x: r2(x), z: r2(z), X: r2(e.pos.x), Z: r2(e.pos.z), kc };
    g.send(m);
    leti(g, m);
    return id;
  }
  return null;
}
function leti(g, m) {
  for (let i = 1; i < 14; i++) {
    const k = i / 14;
    setTimeout(() => g.parts.add(m.X + (m.x - m.X) * k, g.W.height(m.x, m.z) + 1.4 + Math.sin(k * 3.14) * 4, m.Z + (m.z - m.Z) * k, 0, 0, 0, { c: [0.8, 0.25, 0.18], s: 0.2, d: 0.25 }), k * 600);
  }
  g.maso.loz(g, m.id, m.x, m.z, m.kc);
  setTimeout(() => fx('bouch', { x: m.x, z: m.z, vol: 0.5 }), 620);
}
// ---------- ideas ----------
const cekam = () => S.g.time < (S.np || 0);
function dalsi(k) {
  const l = VSE.filter(q => q !== S.kk && q !== S.pk);
  S.pk = S.kk;
  S.kk = k || pick(l);
}
function kousek(g, e, n) {
  if (S.ks || !n || e.x.ko || e.down > 0) return false;
  let k = S.kk;
  if (KOUSKY[k].jen && (n.type !== 'havet' || n.o.k === 'hnizdo' || !KOUSKY[k].jen(n))) k = 'facky';
  if (e.x.nes) sundej(g, e.team, 1);
  if (e.team.on) g.setLeash(e.team, false);
  konecNudy(g, e);
  S.n = null;
  S.ks = { k, n, t: 0 };
  e.x.kk = KOUSKY[k].x;
  if (!e.x.kk) delete e.x.kk;
  KOUSKY[k].start(g, e, S.ks);
  rekni(g, e, KOUSKY[k].rci);
  g.pop(KOUSKY[k].i, V3(e.pos.x, e.pos.y + 2.6, e.pos.z), '#fff');
  fx('start', { x: e.pos.x, z: e.pos.z, vol: 0.6 });
  return true;
}
function dokousku(g, e) {
  S.ks = null;
  S.np = g.time + 8;
  delete e.x.kk;
  delete e.x.kn;
  e.air = 0;
  dalsi();
  S.kdy = g.time + 6;
}
const konecNudy = (g, e) => {
  S.nu = null;
  S.kdy = g.time + 6 + Math.random() * 8;
  delete e.x.an;
};
// ---------- on the dog's back ----------
function naloz(g, t) {
  const o = t.owner;
  if (o.x.ko || o.down > 0 || o.x.jed || o.x.nes) return;
  o.x.nes = 1;
  konecNudy(g, o);
  if (t.on) g.setLeash(t, false);
  fx('boing', { x: o.pos.x, z: o.pos.z });
  if (o.ctl === 'bot') rekni(g, o, 'jede');
}
function sundej(g, t, tise) {
  const o = t.owner;
  if (!o.x.nes) return;
  delete o.x.nes;
  o.air = 0;
  o.pos.x += Math.cos(o.yaw) * 0.9;
  o.pos.z -= Math.sin(o.yaw) * 0.9;
  g.W.collide(o.pos, 0.3);
  t.leash.init = false;
  if (o.ctl === 'bot' && !tise) rekni(g, o, 'dolu');
}
// teeth in the trousers
function kousnut(g, t) {
  const o = t.owner;
  if (!o.mine) return void g.send({ k: 'panicek:au', t: t.id });
  g.pop('AU!', o.a.headTop(V3()), '#ff5a3c');
  fx('au', { x: o.pos.x, z: o.pos.z, p: o.def.sex === 'f' ? 1.5 : 1 });
  g.parts.burst(V3(o.pos.x, o.pos.y + 0.8, o.pos.z), 8, [0.3, 0.42, 0.65], { v: 2, up: 3, s: 0.09 });
  o.zur = g.time + 6;
  g.klob.srazit(o);
  const spal = S.nu && S.nu.k === 'spi';
  konecNudy(g, o);
  if (o.ctl === 'bot') rekni(g, o, spal ? 'vzbudil' : 'au');
}
export default {
  id: 'panicek',
  order: 8,
  init(g) {
    S = { g, nu: null, kdy: 12, n: null, nT: 0, kk: 'facky', np: 0, m: new Map() };
    g.panicek = {
      kousnut: t => kousnut(g, t),
      S,
      naloz: t => naloz(g, t),
      rekni,
      kousek: (n, k) => (k && (S.kk = k), (S.np = 0), kousek(g, g.team0.owner, n)),
      // the bottle goes to him, not into the dog: straight into an idea
      napoj(k) {
        const e = g.team0.owner;
        if (!je(g) || e.x.ko || e.down > 0 || S.ks || e.dist(g.team0.dog) > 30) return false;
        S.kk = Z_LAHVE[k] || pick(VSE);
        S.np = 0;
        rekni(g, e, 'dik');
        sample('lok', { x: e.pos.x, z: e.pos.z });
        g.pop(KOUSKY[S.kk].i, V3(e.pos.x, e.pos.y + 2.5, e.pos.z), '#ffd23e');
        const n = nejblizsi(g, e, 16);
        if (n) setTimeout(() => S.ks || kousek(g, e, n), 700);
        return true;
      },
      toc(m) {
        const n = g.npcBy(m.i);
        if (!n || !zije(n) || !g.simHost() || n.x.pod) return;
        n.x.toc = 1;
        n.out = m.t;
        n.run = 0;
        n.sk = null;
        n.klid = null;
      },
      rod(m) {
        const n = g.npcBy(m.i);
        if (n && zije(n) && g.simHost()) ((n.rod = { t: m.t, a: n.yaw, x: [] }), (n.klid = null), (n.sk = null), (n.run = 0));
      },
      bum(m) {
        const P = V3(m.x, g.W.height(m.x, m.z) + 0.8, m.z);
        bum('vybuch', P, 1.3);
        g.parts.burst(P, 90, [1, 0.6, 0.12], { v: m.R * 1.8, up: 9, s: 0.28, glow: 2 });
        g.parts.burst(P, 40, [0.24, 0.22, 0.21], { v: m.R * 1.2, up: 6, s: 0.4 });
        g.decals.add(m.x, m.z, m.R * 0.9, [0.08, 0.07, 0.06], 0.6, 40);
        g.shake(Math.max(0, 1.1 - g.me.dist({ pos: P }) / 30), g.me);
      },
      dup(m) {
        if (!g.simHost() || g.hony.pocet(g) > 12) return;
        g.hony.vyhrni(g, m.x, m.z, g.biomy.zona(m.x, m.z).s[0]);
      },
      str(m) {
        const e = g.teams.find(q => q.id === m.t)?.owner;
        if (!e || !e.a) return;
        for (let r = 1; r < 14; r += 2.2) g.parts.add(e.pos.x + Math.sin(m.y) * r, e.pos.y + 1.3, e.pos.z + Math.cos(m.y) * r, Math.sin(m.y) * 20, 0, Math.cos(m.y) * 20, { c: [1, 0.85, 0.4], s: 0.09, d: 0.12, glow: 2.4 });
      },
    };
    S.el = (g.ui.root || document.body).appendChild(Object.assign(document.createElement('div'), { id: 'napad' }));
  },
  leave(g) {
    if (S.ks) dokousku(g, g.team0.owner);
    S.nu = S.n = null;
    for (const m of S.m.values()) m.m.removeFromParent();
    S.m.clear();
    for (const t of g.teams) if (t.owner.mine) (delete t.owner.x.nes, delete t.owner.x.an);
  },
  step(g, dt) {
    {
      // what he has in his head just now, always in sight
      const o = g.team0.owner,
        ok = g.ui.game && je(g) && !g.mode && !g.paused && !g.room && !g.ride && !o.x.ko && !S.ks && o.a;
      S.el.style.display = ok ? '' : 'none';
      if (ok) {
        const c = g.gfx.cam,
          v = o.a.headTop((S.v ||= V3())).setY(o.pos.y + o.air + 2.35).project(c),
          za = v.z > 1,
          x = Math.max(0.05, Math.min(0.95, za ? (v.x > 0 ? 0.05 : 0.95) : (v.x + 1) / 2)),
          y = Math.max(0.2, Math.min(0.72, za ? 0.6 : (1 - v.y) / 2)),
          p = Math.min(1, 1 - ((S.np || 0) - g.time) / 8),
          s = KOUSKY[S.kk].i;
        if (S.el._t !== s) S.el.textContent = S.el._t = s;
        S.el.className = p >= 1 ? 'on' : '';
        S.el.style.setProperty('--p', Math.round(p * 100) + '%');
        S.el.style.transform = `translate(${x * g.ui.W}px,${y * g.ui.H}px) translate(-50%,-100%)`;
      }
    }
    if (!S.hot) {
      S.hot = 1;
      const mo = g.moveOwner;
      g.moveOwner = function (e, dt) {
        const d = e.team.dog;
        if (S.ks && e === g.team0.owner) {
          if (e.x.ko || g.ride || g.room || g.mode || !e.mine || e.ctl !== 'bot') dokousku(g, e);
          else {
            S.ks.t += dt;
            e.down = 0;
            e.imu = g.time + 0.5; // a drunk in the middle of an idea feels nothing
            e.nmT = 0;
            if (e.rag && g.ragOff) g.ragOff(e);
            e.team.leash.init = false;
            if (!KOUSKY[S.ks.k].krok(g, e, S.ks, dt)) dokousku(g, e);
            return;
          }
        }
        if (e.x.nes) {
          if (e.x.ko || d.x.ko || !d.a || g.ride || g.room || e.down > 0) return (sundej(g, e.team), mo.call(this, e, dt));
          const s = Math.sin(d.yaw),
            c = Math.cos(d.yaw);
          e.pos.set(d.pos.x - s * 0.12, d.pos.y, d.pos.z - c * 0.12);
          e.air = 0;
          e.vx = e.vz = e.v = e.sp = 0;
          if (e === g.me) e.yaw = g.cam.yaw;
          else if (!(g.time < (S.strT || 0))) e.yaw = d.yaw;
          e.team.leash.init = false;
          return;
        }
        mo.call(this, e, dt);
        // bitten: he runs like never before
        if (g.time < (e.zur || 0) && e.in.m > 0.1) {
          e.pos.x += e.vx * 0.55 * dt;
          e.pos.z += e.vz * 0.55 * dt;
          g.W.collide(e.pos, 0.27);
        }
      };
    }
    for (const t of g.teams) {
      const o = t.owner;
      if (!o.a) continue;
      // poses everybody sees
      const a = o.a,
        k = o.x.an;
      if (g.time < (o.saze || 0) && every('saze' + t.id, 0.12)) g.parts.add(o.pos.x, o.pos.y + o.air + 1.9, o.pos.z, 0, 1.2, 0, { c: [0.2, 0.19, 0.18], s: 0.2, grow: 0.7, d: 1 });
      // the barrel in his arms, the mower under him
      const w = o.x.kk || 0;
      let q = S.m.get(o);
      if (q && q.w !== w) ((q.m.removeFromParent(), S.m.delete(o)), (q = null));
      if (w && !q) (S.m.set(o, (q = { w, m: vec(w) })), g.scene.add(q.m));
      if (q) {
        const s = Math.sin(o.yaw),
          c = Math.cos(o.yaw);
        q.m.position.set(o.pos.x + (w === 1 ? s * 0.5 : 0), o.pos.y + (w === 1 ? 1.25 : 0), o.pos.z + (w === 1 ? c * 0.5 : 0));
        q.m.rotation.set(w === 2 ? Math.sin(g.time * 31) * 0.03 : 0, o.yaw, w === 2 ? Math.sin(g.time * 23) * 0.04 : 0);
      }
      if (k === 's') a.sit = 1;
      if (g.time < (o.zur || 0) && every('zurk' + t.id, 0.09)) g.parts.add(o.pos.x, o.pos.y + 1.9, o.pos.z, (Math.random() - 0.5) * 1.4, 1.6, (Math.random() - 0.5) * 1.4, { c: [1, 0.4, 0.1], s: 0.13, d: 0.5, glow: 1.4 });
    }
  },
  host(g, dt) {
    // a beast with a rider: mad among its own
    for (const n of g.npcs) {
      const q = n.rod;
      if (!q) continue;
      if ((q.t -= dt) < 0 || !zije(n)) {
        n.rod = null;
        continue;
      }
      n.out = Math.max(n.out || 0, 0.3);
      let b = null,
        bd = 26;
      for (const m of g.npcs) {
        if (m === n || !zije(m) || m.type !== 'havet' || g.time < (m.rodT || 0)) continue;
        const d = hyp(m.pos.x - n.pos.x, m.pos.z - n.pos.z);
        if (d < bd) ((bd = d), (b = m));
      }
      const a = b ? Math.atan2(b.pos.x - n.pos.x, b.pos.z - n.pos.z) + Math.sin(g.time * 7) * 0.5 : q.a + Math.sin(g.time * 3) * 2.4 * dt + dt,
        w = Math.atan2(Math.sin(a - q.a), Math.cos(a - q.a));
      q.a += Math.max(-5 * dt, Math.min(5 * dt, w));
      const x = n.pos.x,
        z = n.pos.z,
        v = 11;
      n.yaw = q.a;
      n.v = v;
      n.pos.x += Math.sin(q.a) * v * dt;
      n.pos.z += Math.cos(q.a) * v * dt;
      g.W.collide(n.pos, 0.5);
      if (g.W.dist(n.pos.x, n.pos.z) < 1 || hyp(n.pos.x - x, n.pos.z - z) < v * dt * 0.4) q.a += 2.2;
      if (b && bd < (boss(n) ? 2.4 : 1.5)) {
        b.rodT = g.time + 0.8;
        g.hony.ublizit(g, { i: b.i, d: boss(n) ? 260 : 110, vx: r2(Math.sin(q.a) * 12), vy: 8, vz: r2(Math.cos(q.a) * 12), t: g.team0.id, a: 1, w: 2 });
        fx('boing', { x: n.pos.x, z: n.pos.z });
        g.send({ k: 'panicek:pra', x: r2(n.pos.x), z: r2(n.pos.z) });
      }
    }
  },
  act(g, e) {
    const t = e.team,
      o = t.owner,
      d = t.dog;
    if (e.x.ko || e.down > 0 || g.room || g.ride) return null;
    if (o.x.nes) return e === d ? { i: '🫳', n: 'SHODIT', pri: 2, f: () => (o.mine ? sundej(g, t) : g.send({ k: 'panicek:dolu', t: t.id })) } : { i: '🦶', n: 'SLÍZT', pri: 3, f: () => sundej(g, t) };
    // close to him with something in sight: throw me
    const c = e === d && je(g) && !S.ks && g.zuby.S.A && g.zuby.S.A.n;
    if (c && zije(c) && c.type === 'havet' && e.dist(o) < 2.6 && !o.x.ko && !(o.down > 0) && !g.zuby.S.st) {
      const l = hyp(c.pos.x - e.pos.x, c.pos.z - e.pos.z);
      if (l > 6) return { i: '☄️', n: 'HOĎ MĚ', pri: 6, f: () => g.zuby.hod(c) };
    }
    if (e === d && !S.ks && !o.x.ko && !(o.down > 0) && e.dist(o) < 1.9 && !t.sp) return { i: '🐎', n: 'NALOŽIT', pri: 5.5, f: () => (o.mine ? naloz(g, t) : g.send({ k: 'panicek:nal', t: t.id })) };
    return null;
  },
  bot(g, e, dt) {
    const t = e.team;
    if (e.kind !== 'owner' || t !== g.team0 || !je(g)) return false;
    if (e.x.ko || e.down > 0 || t.cart || t.sp || g.tug || g.duel || g.mode || g.ride || g.room || t.dog.x.ko || e.a.mode === 'drag') {
      if (S.nu) konecNudy(g, e);
      return false;
    }
    if (S.ks) return true;
    const d = t.dog,
      zur = g.time < (e.zur || 0),
      A = g.zuby.S.A;
    e.in.run = false;
    if (S.n && (!zije(S.n) || g.time > S.nT || S.n.dist?.(e) > 60)) S.n = null;
    // the one the dog holds in his teeth is always the right one
    const drzi = g.zuby.S.st && g.zuby.S.st.ph === 'visi' ? g.zuby.S.st.n : null;
    let n = drzi || S.n || nejblizsi(g, e, zur ? 24 : 13);
    if (e.x.nes) {
      // a turret: he shoots where the dog looks
      n = (A && A.n && zije(A.n) && A.n.type === 'havet' && A.n) || n || nejblizsi(g, e, 20);
      e.in.m = 0;
      if (n && every('pjede', 0.1)) {
        S.strT = g.time + 0.4;
        e.yaw = Math.atan2(n.pos.x - e.pos.x, n.pos.z - e.pos.z);
        pal(g, e, n);
      }
      return true;
    }
    if (n) {
      if (S.nu && S.nu.k === 'spi' && !S.n && !zur) {
        // he would sleep through a war
        NUDA.spi.krok(g, e, S.nu);
        e.in.m = 0;
        return true;
      }
      if (S.nu) konecNudy(g, e);
      S.kdy = g.time + 7;
      // nobody tells him what to do and an idea has been waiting for a while
      if (g.time > (S.np || 0) + 7 && !drzi && g.time > (S.samT || 0) && ((S.samT = g.time + 1), Math.random() < 0.2)) return kousek(g, e, n);
      const l = hyp(n.pos.x - e.pos.x, n.pos.z - e.pos.z),
        R = HAVET[n.o?.k]?.boss ? 11 : 8,
        w = Math.atan2(e.pos.x - n.pos.x, e.pos.z - n.pos.z) + 0.5;
      if (l > R + 2) g.steer(e, n.pos.x, n.pos.z, 1, dt, l > 14 || zur, R);
      else if (l < 4.2 || HAVET[n.o?.k]?.boss) g.steer(e, n.pos.x + Math.sin(w) * R, n.pos.z + Math.cos(w) * R, 0.9, dt, l < 4.2, 0.8);
      else e.in.m = 0;
      // on his own he shoots lazily, on command or angry as fast as the gun can
      if (l < 22 && g.time > (S.strel || 0) && (S.strel = g.time + (S.n || zur || drzi ? 0.08 : 0.55))) {
        if (e.in.m < 0.1) e.yaw = Math.atan2(n.pos.x - e.pos.x, n.pos.z - e.pos.z);
        pal(g, e, n);
      }
      return true;
    }
    const D = e.dist(d);
    if (S.nu) {
      const q = S.nu;
      q.t += dt;
      e.in.m = 0;
      NUDA[q.k].krok?.(g, e, q, dt);
      if (q.t > NUDA[q.k].d || (D > 24 && q.k !== 'spi') || D > 45) konecNudy(g, e);
      return true;
    }
    // stays with the dog, wherever he goes
    if (D > 46) {
      const s = g.spotNear(d, 6, 11);
      if (s) (e.pos.set(s.x, g.W.height(s.x, s.z), s.z), (t.leash.init = false));
    }
    if (t.on && t.tens > 0.1) return false; // dragged on the leash: the old rules
    if (D > 5.5) {
      g.steer(e, d.pos.x, d.pos.z, D > 9 ? 1 : 0.7, dt, D > 9, 3);
      return true;
    }
    e.in.m = 0;
    if (g.time > S.kdy && d.v < 6) {
      // boredom is dangerous: he finds somebody who did nothing to him
      let c = null,
        cd = 55;
      if (!cekam() && Math.random() < 0.85)
        for (const q of g.npcs) {
          if (!zije(q) || q.type !== 'havet' || q.o.k === 'vrana' || q.o.k === 'hnizdo') continue;
          const l = e.dist(q) + (boss(q) ? (d.zdr !== undefined && d.zdr < 7 ? 99 : 14) : 0);
          if (l < cd) ((cd = l), (c = q));
        }
      if (c) {
        rekni(g, e, 'napad');
        S.kdy = g.time + 9;
        setTimeout(() => !S.ks && zije(c) && je(g) && kousek(g, e, c), 1300);
        return true;
      }
      if (!cekam() && Math.random() < 0.75) {
        // nobody around? He stamps on the ground until somebody comes to complain
        rekni(g, e, 'dupe');
        e.a.do?.('hod', 0.4);
        S.kdy = g.time + 9;
        const y = g.cam.yaw + (Math.random() - 0.5) * 1.6;
        for (let r = 10; r > 5; r -= 1) {
          const x = r2(e.pos.x + Math.sin(y) * r),
            z = r2(e.pos.z + Math.cos(y) * r);
          if (g.W.dist(x, z) < 2 || g.W.near(x, z, 1, []).length) continue;
          for (let i = 0; i < 3; i++) setTimeout(() => (bum('zem', e.pos, 0.6), g.shake(0.2, g.me), g.parts.dust(e.pos.x, e.pos.z, 8)), i * 330);
          const m = { k: 'panicek:dup', x, z };
          g.send(m);
          setTimeout(() => g.panicek.dup(m), 1100);
          break;
        }
        return true;
      }
      const l = Object.keys(NUDA).filter(k => k !== S.pred);
      S.nu = { k: (S.pred = pick(l)), t: 0 };
      if (NUDA[S.nu.k].x) e.x.an = NUDA[S.nu.k].x;
      NUDA[S.nu.k].start(g, e);
    }
    return true;
  },
  on: {
    // a bark is an order
    bark({ e }, g) {
      const t = e.team;
      if (!t || t !== g.team0 || e.kind !== 'dog' || !je(g)) return;
      const o = t.owner,
        A = g.zuby.S.A;
      if (o.x.ko || o.down > 0) return;
      let n = A && A.n && zije(A.n) && (A.n.type === 'havet' || A.n.type === 'polda') ? A.n : null;
      if (!n) {
        const D = g.zb.oko(e, 0, 0, 60).n;
        if (D && !D.team && zije(D) && D.type === 'havet') n = D;
      }
      if (S.nu && S.nu.k === 'spi' && !n) {
        // one bark is not enough for that
        if ((S.nu.b = (S.nu.b || 0) + 1) < 3) return;
        rekni(g, o, 'vzbudil');
        return konecNudy(g, o);
      }
      if (S.nu) konecNudy(g, o);
      if (n && !cekam() && !S.ks && n.type === 'havet') return void kousek(g, o, n);
      if (n) {
        S.n = n;
        S.nT = g.time + 9;
        g.decals.add(n.pos.x, n.pos.z, 2.4, [1, 0.25, 0.12], 0.95, 0.7, { ring: 1 });
        if (every('pvid', 2)) rekni(g, o, HAVET[n.o?.k]?.boss ? 'boss' : 'vidim');
      } else if (every('pjdu', 2.5)) rekni(g, o, 'jdu');
    },
  },
  msg: {
    toc: (g, m) => g.panicek.toc(m),
    dup: (g, m) => g.panicek.dup(m),
    rod: (g, m) => g.panicek.rod(m),
    bum: (g, m) => g.panicek.bum(m),
    str: (g, m) => g.panicek.str(m),
    pra: (g, m) => fx('boing', m),
    ohen(g, m) {
      const e = g.teams.find(q => q.id === m.t)?.owner;
      if (!e || !e.a) return;
      bum('ohen', e.pos, 0.5);
      for (let i = 0; i < 7; i++) {
        const b = e.yaw + (Math.random() - 0.5) * 0.45;
        g.parts.add(e.pos.x + Math.sin(b) * 0.5, e.pos.y + 1.5, e.pos.z + Math.cos(b) * 0.5, Math.sin(b) * 12, 0, Math.cos(b) * 12, { c: [1, 0.35 + Math.random() * 0.4, 0.08], s: 0.2, grow: 0.7, g: -1, d: 0.65, glow: 2.2 });
      }
    },
    hod: (g, m) => leti(g, m),
    au(g, m) {
      const t = g.teams.find(q => q.id === m.t);
      if (t && t.owner.mine) kousnut(g, t);
    },
    nal(g, m) {
      const t = g.teams.find(q => q.id === m.t);
      if (t && t.owner.mine) naloz(g, t);
    },
    dolu(g, m) {
      const t = g.teams.find(q => q.id === m.t);
      if (t && t.owner.mine) sundej(g, t);
    },
  },
};
