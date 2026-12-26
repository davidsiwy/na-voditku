// Pepa and Ruda, two polite men who live in the woods, and what the sandwiches of their six aunts do to you.
// The people are run by the host (AI.fet). A body under an aunt is run by the phone of its player (e.te),
// all other phones only get the number in e.x.te and show the same thing (e.trip = { id, ph, t }).
import { AI } from '../npc.js';
import { every } from '../audio.js';
import { TETY, TX, cislo } from '../fetaci/texty.js';
import { tac, chlebicek } from '../fetaci/veci.js';
import { item } from '../bits.js';
import { pal, dst, hyp, vlajka, zvuk, rekni, dalsi, zmensiBody, drzi, damp, V3, sample, fx } from '../fetaci/spol.js';
import jarmila from '../fetaci/jarmila.js';
import miluska from '../fetaci/miluska.js';
import olga from '../fetaci/olga.js';
import zdena from '../fetaci/zdena.js';
import vlasta from '../fetaci/vlasta.js';
import libuse from '../fetaci/libuse.js';
import { naCtyri } from '../fetaci/modely.js';
import { hry, pujci, slouciPujcku } from '../fetaci/hrnce.js';

const T_ = { jarmila, miluska, olga, zdena, vlasta, libuse };
const MAM = ['jarmila', 'libuse', 'miluska', 'zdena']; // aunts they really carry; the others are built, not tuned yet
const DOMA = { x: 110, z: 47 }; // their clearing by the shed
const LES = 0.14; // W.litter above this is a wood, they never leave it
const PAUZA = 95; // seconds between two visits
const ZLOZVYK = 180; // a habit stays for three minutes
const komu = (g, o) => {
  const t = g.teams.find(q => q.id === o.tm);
  return t && (o.kd === 'dog' ? t.dog : t.owner);
};
const kdo = e => ({ tm: e.team.id, kd: e.kind });
const vLese = (g, x, z) => g.W.litter(x, z) > LES || hyp(x - DOMA.x, z - DOMA.z) < 5;

// ---------- a player under an aunt ----------
function start(g, e, id) {
  if (!T_[id]) id = MAM[0];
  if (e.te) {
    // two aunts do not like each other: out with both of them
    faze(g, e, 4);
    e.a.do?.('zvraci', 1.6);
    zvuk(g, 'spl', e.pos, { vol: 0.8 });
    return;
  }
  e.te = e.trip = { id, ph: 1, t: 0 };
  e.zl = null;
  vlajka(e, 'zl', 0);
  vlajka(e, 'te', cislo(id) * 10 + 1);
  T_[id].start?.(g, e, e.te);
  g.prog(e.team, 'trip');
  g.emit('eat', { e, k: 'pilulka', teta: id });
  g.emit('teta', { e, id, ph: 1 });
}
function faze(g, e, ph) {
  const s = e.te;
  if (!s || s.ph >= ph) return;
  s.ph = ph;
  s.t = 0;
  vlajka(e, 'te', cislo(s.id) * 10 + ph);
  g.emit('teta', { e, id: s.id, ph });
}
function konec(g, e, zlozvyk = 1) {
  const s = e.te;
  if (!s) return;
  T_[s.id].konec?.(g, e, s);
  e.te = e.trip = null;
  vlajka(e, 'te', 0);
  vlajka(e, 'dr', 0);
  if (zlozvyk) {
    e.zl = { id: s.id, t: ZLOZVYK };
    vlajka(e, 'zl', cislo(s.id));
  }
  g.emit('teta', { e, id: s.id, ph: 0 });
}
function krokTela(g, e, dt) {
  const s = e.te;
  if (e.dr !== undefined) vlajka(e, 'dr', g.time - e.dr < 0.25 ? 1 : 0);
  if (s) {
    if (g.duel || g.mode) return konec(g, e, 0); // a boss show has its own madness
    s.t += dt;
    const T = T_[s.id];
    if (s.t > T.D[s.ph - 1]) {
      if (s.ph === 4) return konec(g, e);
      faze(g, e, s.ph + 1);
    }
    T.step(g, e, s, dt);
    // while you are busy they borrow your best find. Friends do not get robbed
    if (s.ph === 2 && s.t > 3 && !s.puj) {
      s.puj = 1;
      const n = dva(g)[1];
      if ((g.md('fetaci').piv || 0) < 3 && pujci(g, e.team) && n) rekni(g, n, dalsi(TX.pujcka));
    }
    if (s.ph === 2 && !s.cich && g.npcs.some(n => n.type === 'cop' && dst(n, e) < 5)) {
      s.cich = 1;
      g.crime?.(1, 'teta', e.pos);
    }
  } else if (e.zl) {
    // the habit comes back at the worst moment
    e.zl.t -= dt;
    if (e.zl.t < 0) {
      e.zl = null;
      vlajka(e, 'zl', 0);
    } else if (e.zl.id === 'jarmila') {
      e.zl.h = (e.zl.h ?? 9) - dt;
      if (e.zl.h < 0 && e.down <= 0 && e.air <= 0) {
        e.zl.h = 14;
        e.vy = 5.2;
        g.tetaFx(e, 'skyt');
      }
    } else if (e.zl.id === 'miluska' && e.kind === 'owner') e.team.beer = Math.min(e.team.beer, 0.5);
    else if (e.zl.id === 'zdena' || e.zl.id === 'libuse') {
      e.zl.h = (e.zl.h ?? 11) - dt;
      if (e.zl.h < 0 && e.down <= 0 && e.air <= 0) {
        e.zl.h = 19;
        if (e.zl.id === 'libuse') {
          e.zl.sed = 1.5;
          e.kind === 'dog' ? e.a.do('sit', 1.5) : e.a.play('crouch', { dur: 1.5, full: 1 });
        } else if (e.kind === 'owner') {
          g.barkAt(e);
          g.send({ k: 'fetaci:zvuk', n: 'haf', x: Math.round(e.pos.x), z: Math.round(e.pos.z), o: { rate: 0.7 } });
        } else g.bubble(e, 'Dobrej den.', { force: 1 });
      }
    }
  }
}
// every phone: turn the numbers of the others into a trip and show it
function ukaz(g, e, dt) {
  if (!e.mine) {
    const k = e.x.te || 0;
    if (!k) e.trip = null;
    else {
      const id = TETY[((k / 10) | 0) - 1],
        ph = k % 10;
      if (!e.trip || e.trip.id !== id || e.trip.ph !== ph) e.trip = { id, ph, t: 0 };
      else e.trip.t += dt;
    }
  }
  const tr = e.trip,
    ho = e.kind === 'owner';
  if (tr && T_[tr.id]) T_[tr.id].vidi?.(g, e, tr, dt);
  else {
    e.naf = e.naf > 0.02 ? damp(e.naf, 0, 5, dt) : 0;
    if (e.hb && e.hb.parent) T_.miluska.vidi(g, e, { ph: 0 }, dt);
    if (e.vsk) T_.miluska.kde(g, e);
    if (e.telo0 && !(pal(e).trip && pal(e).trip.id === 'zdena')) T_.zdena.zpet(g, e.team);
  }
  // the thing nobody tells him about
  if (e.vlM && !(tr && tr.id === 'vlasta')) e.x.zl === 5 ? T_.vlasta.vidi(g, e, { ph: 0 }) : T_.vlasta.uklid(e);
  const zl = e.x.zl && TETY[e.x.zl - 1];
  e.size = (e.x.sz || (zl === 'miluska' && !ho ? 82 : 100)) / 100;
  if (ho) e.mugS = e.x.ve ? 1.7 : zl === 'miluska' ? 0.45 : 1;
  // a sandwich lies across the glass
  if (ho) {
    const c = e.x.ch;
    if (e.chK !== c) {
      e.chM?.removeFromParent();
      e.chM = c ? chlebicek(TETY[c - 1]) : null;
      e.chM && g.scene.add(e.chM);
      e.chK = c;
    }
    if (e.chM) {
      const m = e.team.mug;
      e.chM.position.set(m.position.x, m.position.y + 0.15 * m.scale.y, m.position.z);
      e.chM.rotation.y = e.yaw + 0.5;
      e.chM.scale.setScalar(1.5);
      e.chM.visible = m.visible;
    }
  }
}
// people of the park get the sandwich too, simpler and shorter
function lidem(g, n, dt, host) {
  const id = TETY[(n.x.te || 0) - 1];
  if (host && n.teT > 0) {
    n.teT -= dt;
    if (id === 'jarmila') n.fat = Math.max(n.fat, 1.3);
    if (id === 'olga') n.ov = q => q.t % 3 > 1.6 && ((q.v = 0), true);
    if (n.teT <= 0) {
      if (id === 'olga') delete n.ov;
      delete n.x.te;
      n.fat = 0;
      g.knock(n, Math.sin(n.yaw) * 2, Math.cos(n.yaw) * 2, null);
    }
  }
  if (!n.a) return;
  if (id) n.teV = 1;
  // Zdena puts a man on all fours, for everybody to see
  if (host && id === 'libuse' && every('lib' + n.i, 4)) zvuk(g, 'haf', n.pos, { rate: 0.8 });
  if ((id === 'zdena' || id === 'libuse') && !n.quad && !n.zd) {
    const q = naCtyri(n.def);
    q.pos.copy(n.pos);
    q.yaw = q.lastYaw = n.yaw;
    n.a.dispose();
    n.a = q;
    g.scene.add(q.mesh);
    n.zd = 1;
  } else if (!id && n.zd) {
    n.zd = 0;
    n.kill();
    return;
  }
  if (n.teV) {
    const a = n.a;
    a.air = damp(a.air || 0, id === 'jarmila' ? 2.6 + Math.sin(g.time * 1.3 + n.i) * 0.3 : 0, id ? 0.8 : 5, dt);
    a.big = damp(a.big, id === 'miluska' ? 0.24 : 1, 3, dt);
    if (!id && a.air < 0.02 && Math.abs(a.big - 1) < 0.01) {
      a.air = 0;
      a.big = 1;
      n.teV = 0;
    }
  }
}

// ---------- Pepa and Ruda (host) ----------
const P = { st: 'doma', t: 0, kdy: -140, e: null, hafy: 0 };
const dva = g => {
  const N = P.n;
  if (N && N[0] && N[0].g === g && g.npcs.includes(N[0])) return N;
  P.kdy = g.time - PAUZA + 45; // peace at the start
  P.st = 'doma';
  P.e = null;
  return (P.n = g.npcs.filter(n => n.type === 'fet'));
};
const stav = (st, e = P.e) => {
  P.st = st;
  P.t = 0;
  P.e = e;
};
const muze = (g, e) => !e.trip && !e.x.zl && !e.x.ch && e.down <= 0 && !g.busy();
const doOchozu = g => {
  P.kdy = g.time;
  stav('odchod');
};
// their camp moves with the players: any wood or bushes, never the same place
function prestehuj(g, a, b) {
  const e = g.ents[Math.floor(Math.random() * g.ents.length)];
  for (let i = 0; i < 14; i++) {
    const w = Math.random() * 6.28,
      r = 30 + Math.random() * 28,
      x = e.pos.x + Math.sin(w) * r,
      z = e.pos.z + Math.cos(w) * r;
    if (g.W.dist(x, z) < 2 || g.W.litter(x, z) < LES + 0.1 || g.W.near(x, z, 1.2, []).length) continue;
    DOMA.x = x;
    DOMA.z = z;
    [a, b].forEach((n, k) => {
      n.pos.set(x + k * 1.4, g.W.height(x, z), z - k * 0.8);
      n.a && n.a.pos.copy(n.pos);
    });
    return;
  }
}
function parta(g, dt) {
  const [a, b] = dva(g);
  if (!a || !b) return;
  P.t += dt;
  const near = Math.min(...g.ents.map(e => dst(e, a)));
  a.x.ta = P.st === 'nabizi' || P.st === 'jde' ? cislo(P.id) : 0;
  if (!a.x.ta) delete a.x.ta;
  if (P.st !== 'nabizi') delete a.x.oc;
  if (P.st !== 'jab') delete a.x.jt;
  if (P.st === 'doma') {
    if (!every('fetst', 0.5) || g.time - P.kdy < PAUZA) return;
    const uz = g.ents.find(e => dst(e, a) < 9 && muze(g, e) && vLese(g, e.pos.x, e.pos.z));
    if (uz) return zacni(g, uz, a, 1);
    // once in a long while they come to see you, but only among trees
    if (near > 45 && every('fetdom', 25)) prestehuj(g, a, b);
    if (near < 14) return;
    const e = g.ents.find(q => q.ctl !== 'bot' && muze(g, q) && !pal(q).trip && g.W.litter(q.pos.x, q.pos.z) > LES);
    if (!e || !(g.bother?.('fet', 60) ?? true)) return;
    let s = null;
    for (let i = 0; i < 5 && !s; i++) {
      const q = g.spotNear(e, 13, 19);
      if (q && g.W.litter(q.x, q.z) > LES) s = q;
    }
    if (!s) return;
    [a, b].forEach((n, i) => {
      n.pos.set(s.x + i * 0.9, g.W.height(s.x, s.z), s.z + i * 0.5);
      n.v = n.down = 0;
      n.a && n.a.pos.copy(n.pos);
    });
    zacni(g, e, a, 0);
  } else if (P.st === 'jde') {
    if (!P.kas && P.t > 0.9) {
      P.kas = 1;
      zvuk(g, 'kasel', b.pos, { vol: 0.9, rate: 0.85 });
    }
    if (dst(a, P.e) < 2 && P.t > 2.4) {
      stav('nabizi');
      const l = TX.nabidka[P.id];
      rekni(g, a, l[Math.min(l.length - 1, (P.vid[P.id] = (P.vid[P.id] ?? -1) + 1))]);
    } else if (P.t > 22 || P.e.trip) doOchozu(g);
  } else if (P.st === 'nabizi') {
    if (P.t > 6 && !a.x.oc && P.e.team && !pal(P.e).trip && dst(P.e, pal(P.e)) < 3) {
      a.x.oc = 1;
      rekni(g, b, dalsi(TX.ockovani));
    }
    if (P.e.trip) doOchozu(g);
    else if (P.t > 13 || dst(a, P.e) > 7) {
      g.emit('fet', { k: 'odmitl', t: P.e.team });
      // twice refused: now they insist
      P.odm = (P.odm || 0) + 1;
      if (P.odm > 1 && !P.e.team.dog.trip && dst(P.e.team.dog, a) < 12) {
        P.odm = 0;
        P.d = P.e.team.dog;
        rekni(g, a, dalsi(TX.chytil));
        return stav('honi');
      }
      rekni(g, a, dalsi(TX.odmitl));
      doOchozu(g);
    }
  } else if (P.st === 'honi') {
    // Ruda runs after the dog. Six seconds of legs, then he has no breath
    if (dst(P.d, b) < 1.25 && P.t > 0.9 && chytni(g, P.d, a)) return;
    if (P.t > 6.5 || !g.ents.includes(P.d)) {
      rekni(g, a, dalsi(TX.odmitl));
      zvuk(g, 'kasel', b.pos, { vol: 0.9 });
      doOchozu(g);
    }
  } else if (P.st === 'jab') {
    const d = P.d;
    if (!g.ents.includes(d) || dst(d, b) > 4) return pustPsa(g, 0);
    if (P.t > CAS_JAB) {
      g.teta(d, P.id);
      zvuk(g, 'haf', d.pos, { rate: 1.6 });
      rekni(g, a, dalsi(TX.trefil));
      doOchozu(g);
    }
  } else if (P.st === 'pivo') {
    if (P.t > 16) doOchozu(g);
  } else if (P.st === 'odchod' || P.st === 'utek') {
    // home when nobody looks
    if ((near > 32 && P.t > 4) || P.t > 45 || (P.t > 8 && hyp(a.pos.x - DOMA.x, a.pos.z - DOMA.z) < 4)) {
      [a, b].forEach((n, i) => {
        if (hyp(n.pos.x - DOMA.x, n.pos.z - DOMA.z) > 8) n.pos.set(DOMA.x + i * 1.5, g.W.height(DOMA.x, DOMA.z), DOMA.z - i * 0.8);
      });
      stav('doma', null);
    }
  }
}
P.vid = {};
// ---------- compulsory vaccination: Ruda holds the dog by his legs, Pepa comes with the thing ----------
// Dog kicks (or barks), owner pulls. Alone it is hopeless, together four kicks do it
const CAS_JAB = 7.5;
function chytni(g, d, a) {
  const t = d.team;
  if (d.down > 0 || d.air > 0.1 || d.trip || d.thr || t.sp || t.cart || g.tug || !vLese(g, d.pos.x, d.pos.z)) return false;
  P.k = 0;
  P.jx = a.pos.x;
  P.jz = a.pos.z;
  stav('jab', P.e);
  a.x.jt = t.id;
  zvuk(g, 'haf', d.pos, { rate: 1.4 });
  g.emit('fet', { k: 'chytil', t });
  return true;
}
function kopnuti(g) {
  const o = P.d.team.owner;
  P.k += drzi(g, o) ? 1 : 0.25;
  zvuk(g, 'krokT', P.d.pos, { vol: 0.8 });
  if (P.k >= 4) pustPsa(g, 1);
}
// he slips out of Ruda's hands, and Pepa cannot stop any more
function pustPsa(g, ok) {
  const [a, b] = dva(g),
    d = P.d;
  if (P.st !== 'jab') return;
  doOchozu(g);
  delete a.x.jt;
  if (!ok) return;
  g.teta(b, P.id);
  g.tetaFx(d, 'jehla');
  P.vd = !P.vd;
  const [kdoRek, i] = P.vd ? [b, 0] : [a, 1];
  setTimeout(() => rekni(g, kdoRek, TX.vedle[i]), 1100);
  const o = { k: 'fetaci:volno', tm: d.team.id };
  volno(g, d.team);
  g.send(o);
  g.emit('fet', { k: 'tvrz', t: d.team });
}
// on the phones of the pair: the dog shoots out like a cork, the one who pulled sits down
function volno(g, t) {
  const o = t.owner,
    d = t.dog,
    l = dst(o, d) || 1;
  if (d.mine) {
    d.vx = ((o.pos.x - d.pos.x) / l) * 7;
    d.vz = ((o.pos.z - d.pos.z) / l) * 7;
    d.vy = 4.2;
    d.air = 0.05;
    g.earn(t, 40, 'Rudovi vypadly drobné');
  }
  if (o.mine) {
    const w = drzi(g, o);
    if (w) g.fall(o, 1, ((o.pos.x - d.pos.x) / l) * 3, ((o.pos.z - d.pos.z) / l) * 3);
  }
}
function zacni(g, e, a, doma) {
  const m = g.md('fetaci');
  m.n = (m.n || 0) + 1;
  P.id = MAM[(m.n - 1) % MAM.length];
  P.kas = 0;
  P.hafy = 0;
  P.kr = 0;
  stav('jde', e);
  if (doma) zvuk(g, 'kasel', a.pos, { vol: 0.7, rate: 0.85 });
}
// one of them, every frame on the host. Pepa carries the tray, Ruda stays half a step behind him
AI.fet = (n, dt, g) => {
  const [a] = dva(g),
    pepa = n === a,
    e = P.e;
  n.drunk = 0.45;
  if (n.a) n.a.face.open = 0.62;
  const jdi = (x, z, sp, stop) => {
    // the edge of the wood is a wall for them
    const l = hyp(x - n.pos.x, z - n.pos.z) || 1,
      qx = n.pos.x + ((x - n.pos.x) / l) * 1.1,
      qz = n.pos.z + ((z - n.pos.z) / l) * 1.1;
    if (!vLese(g, qx, qz) && vLese(g, n.pos.x, n.pos.z)) {
      n.v = damp(n.v, 0, 12, dt);
      return 2;
    }
    return n.go(x, z, sp, dt, stop) ? 1 : 0;
  };
  if (P.st === 'doma' || !e) {
    if (hyp(n.pos.x - DOMA.x, n.pos.z - DOMA.z) > 2.4) n.go(DOMA.x + (pepa ? 0 : 1.4), DOMA.z - (pepa ? 0 : 0.8), 1.2, dt, 0.4);
    else {
      n.v = damp(n.v, 0, 6, dt);
      if (n.cool < 0) {
        n.cool = 12;
        n.a?.play?.('drunkg');
      }
    }
    return;
  }
  // the cry of a police siren or something else that scared them
  if (n.st === 'flee') {
    n.st = 'idle';
    if (P.st !== 'utek' && P.st !== 'odchod') {
      P.kdy = g.time;
      stav('utek', e);
    }
  }
  if (P.st === 'honi') {
    const d = P.d;
    if (pepa) jdi(d.pos.x, d.pos.z, 1.6, 2.2);
    else jdi(d.pos.x - Math.sin(d.yaw) * 0.5, d.pos.z - Math.cos(d.yaw) * 0.5, 4.8, 0.2);
    return;
  }
  if (P.st === 'jab') {
    const d = P.d,
      k = Math.min(1, P.t / CAS_JAB);
    if (pepa) {
      // slowly, he is looking for his glasses
      const dx = d.pos.x - P.jx,
        dz = d.pos.z - P.jz,
        l = hyp(dx, dz) || 1,
        s = Math.max(0.7, l * (1 - k * 0.8));
      n.go(d.pos.x - (dx / l) * s, d.pos.z - (dz / l) * s, 0.9, dt, 0.1);
      n.face(d.pos.x, d.pos.z, dt);
    } else {
      const x = d.pos.x - Math.sin(d.yaw) * 0.95,
        z = d.pos.z - Math.cos(d.yaw) * 0.95;
      n.go(x, z, 5, dt, 0.12);
      if (hyp(x - n.pos.x, z - n.pos.z) < 0.5) n.v = 0;
      n.face(d.pos.x, d.pos.z, dt, 14);
    }
    return;
  }
  if (P.st === 'pivo') {
    const o = e.team.owner;
    if (jdi(o.pos.x + (pepa ? 0.8 : -0.8), o.pos.z + 0.8, 2.2, 0.5) && n.a && !n.a.act) n.a.play('drink');
    n.face(o.pos.x, o.pos.z, dt);
    return;
  }
  if (P.st === 'odchod' || P.st === 'utek') {
    const s = P.st === 'utek' ? 4.6 : 1.7,
      ux = n.pos.x - e.pos.x,
      uz = n.pos.z - e.pos.z,
      l = hyp(ux, uz) || 1;
    if (P.t < 1 && P.st === 'odchod') return void (n.v = damp(n.v, 0, 8, dt));
    // away from you, but where the trees are
    const dom = hyp(DOMA.x - n.pos.x, DOMA.z - n.pos.z) < 60;
    if (dom) jdi(DOMA.x, DOMA.z, s, 1);
    else if (jdi(n.pos.x + (ux / l) * 5, n.pos.z + (uz / l) * 5, s, 0.1) === 2) n.yaw += dt * 2;
    return;
  }
  // walking up to you, slowly, or standing with the tray
  const kx = pepa ? 0 : 0.95,
    r = jdi(e.pos.x + kx, e.pos.z + kx * 0.6, P.st === 'jde' ? 1.9 : 1.3, 1.45);
  if (r) n.face(e.pos.x, e.pos.z, dt);
  if (r === 2 && pepa && !P.kr && P.st === 'nabizi') {
    P.kr = 1;
    rekni(g, n, dalsi(TX.kraj));
    n.a?.play?.('wave');
  }
};
const vzal = g => {
  const [a, b] = dva(g);
  if (P.st !== 'nabizi' && P.st !== 'jde') return;
  setTimeout(() => rekni(g, P.kr2 ? b : a, dalsi((P.kr2 = !P.kr2) ? TX.vzalR : TX.vzal)), 700);
  g.emit('fet', { k: 'vzal', t: P.e.team });
  doOchozu(g);
};
// host: what players do to them
function udelal(g, co, e) {
  const [a, b] = dva(g);
  if (!a) return;
  if (co === 'vzal') return vzal(g);
  if (P.st === 'jab' && P.d.team === e.team && (co === 'kop' || co === 'haf')) return kopnuti(g);
  if (co === 'ockovan') {
    rekni(g, b, dalsi(TX.ockovan));
    g.emit('fet', { k: 'ockovan', t: e.team });
    return doOchozu(g);
  }
  if (co === 'haf' && (P.st === 'nabizi' || P.st === 'jde')) {
    if (++P.hafy === 1) rekni(g, a, dalsi(TX.stekot));
    if (P.hafy >= 3) {
      rekni(g, b, dalsi(TX.utek));
      P.kdy = g.time;
      stav('utek', e);
    }
  }
  if (co === 'pivo' && P.st !== 'pivo') {
    const m = g.md('fetaci');
    m.piv = (m.piv || 0) + 1;
    P.kdy = g.time;
    stav('pivo', e);
    rekni(g, a, m.piv === 3 ? TX.kamosi : dalsi(TX.pivo));
    g.emit('fet', { k: 'pivo', t: e.team });
  }
}
// the body listens to the aunt first, then it moves
function vstup(g, e, dt) {
  const s = e.te,
    p = pal(e);
  if (e.kind === 'dog' && dva(g)[0]?.x.jt === e.team.id) {
    // Ruda has him by the legs
    e.in.m = 0;
    e.in.run = false;
    e.run = 0;
    e.v = e.vx = e.vz = 0;
  }
  if (s) T_[s.id].vstup?.(g, e, s, dt);
  if (p.trip) T_[p.trip.id]?.vstupParta?.(g, e, p, p.trip, dt);
  if (e.zl && e.zl.sed > 0) {
    e.zl.sed -= dt;
    e.in.m = 0;
    e.run = 0;
  }
}
const vzkaz = (g, co, e) => (g.simHost() ? udelal(g, co, e) : g.send({ k: 'fetaci:co', co, ...kdo(e) }));

// ---------- buttons ----------
const PRYC = ['fet', 'vendor', 'boss', 'statue'];
function tlacitko(g, e) {
  if (e.down > 0 || g.tug || g.duel) return null;
  const p = pal(e),
    a = dva(g)[0],
    ow = e.kind === 'owner';
  if (a && a.x.jt === e.team.id) {
    if (ow) return { i: '💪', n: 'TÁHNOUT', pri: 9, hold: 1, f: () => (e.dr = g.time) };
    return {
      i: '🦵',
      n: 'KOPNOUT',
      pri: 9,
      f() {
        if (!every('kop' + e.team.id, 0.22)) return;
        e.a.do('shake', 0.25);
        vzkaz(g, 'kop', e);
      },
    };
  }
  if (e.trip) {
    const r = T_[e.trip.id].actJa?.(g, e, p);
    if (r) return r;
  }
  if (p.trip) {
    const r = T_[p.trip.id].act?.(g, e, p);
    if (r) return r;
  }
  if (ow && e.x.ch) {
    const id = TETY[e.x.ch - 1],
      pryc = () => vlajka(e, 'ch', 0);
    if (!p.trip && dst(e, p) < 1.9 && p.air < 1)
      return {
        i: '🥪',
        n: 'DÁT PSOVI',
        pri: 5,
        f() {
          pryc();
          e.a.play('wave', { dur: 0.8 });
          g.teta(p, id);
        },
      };
    const n = g.npcs.find(q => q.a && !PRYC.includes(q.type) && !q.x.te && q.down <= 0 && dst(q, e) < 1.7);
    if (n)
      return {
        i: '🥪',
        n: 'NABÍDNOUT',
        pri: 5,
        f() {
          pryc();
          e.a.play('wave', { dur: 0.8 });
          g.teta(n, id);
        },
      };
    return {
      i: '🥪',
      n: 'SNÍST',
      pri: 5,
      f() {
        pryc();
        sample('mlask', { x: e.pos.x, z: e.pos.z });
        g.teta(e, id);
      },
    };
  }
  const hr = hry.act(g, e);
  if (hr) return hr;
  if (a && a.down <= 0 && (e.trip || e.x.zl) && !a.x.ta && dst(a, e) < 2.6 && (g.md('fetaci').piv || 0) >= 3)
    return {
      i: '☕',
      n: 'KAFE',
      pri: 5,
      f() {
        sample('lok', { x: e.pos.x, z: e.pos.z });
        vylec(g, e);
        rekni(g, a, dalsi(TX.kafe));
      },
    };
  if (a && a.x.ta && a.down <= 0 && dst(a, e) < 2.4 && !e.trip) {
    const id = TETY[a.x.ta - 1];
    // nobody wants a sandwich, but the dog should have his papers in order
    if (ow && a.x.oc) {
      if (p.trip || dst(e, p) > 2.2) return null;
      return {
        i: '🩹',
        n: 'PODRŽET PSA',
        pri: 5,
        hold: 1,
        f(d) {
          if (typeof d !== 'number') return;
          e.oc = g.time - (e.ocT || 0) < 0.3 ? (e.oc || 0) + d : 0;
          e.ocT = g.time;
          if (e.oc < 1.1) return;
          e.oc = -9;
          g.teta(p, id);
          g.tetaFx(p, 'jehla');
          g.earn(e.team, 30, 'Očkování');
          vzkaz(g, 'ockovan', e);
        },
      };
    }
    return ow
      ? {
          i: '🥪',
          n: 'VZÍT SI',
          pri: 5,
          f() {
            vlajka(e, 'ch', cislo(id));
            fx('klik', { vol: 0.5 });
            vzkaz(g, 'vzal', e);
          },
        }
      : {
          i: '🥪',
          n: 'SEŽRAT',
          pri: 5,
          f() {
            e.a.do('eat', 0.9);
            sample('mlask', { x: e.pos.x, z: e.pos.z });
            g.teta(e, id);
            vzkaz(g, 'vzal', e);
          },
        };
  }
  // a dog takes it off the glass of his owner
  if (!ow && p.x.ch && !e.trip && dst(e, p) < 1.5) {
    const id = TETY[p.x.ch - 1];
    return {
      i: '🥪',
      n: 'SEŽRAT',
      pri: 5,
      f() {
        if (p.mine) vlajka(p, 'ch', 0);
        else g.send({ k: 'fetaci:nic', ...kdo(p) });
        sample('mlask', { x: e.pos.x, z: e.pos.z });
        g.teta(e, id);
      },
    };
  }
  return null;
}

// ---------- the robot partner ----------
function robot(g, e, dt) {
  const p = pal(e),
    tr = p.trip,
    I = p.in,
    my = e.trip,
    jab = dva(g)[0]?.x.jt === e.team.id;
  if (jab && p.ctl !== 'bot') {
    // his half: he pulls a second later, or kicks a bit slowly
    e.in.m = 0;
    e.b.jt = (e.b.jt || 0) + dt;
    if (e.kind === 'owner') vlajka(e, 'dr', e.b.jt > 1 ? 1 : 0);
    else if (e.b.jt > 1.1) {
      e.b.jt = 0.15;
      e.a.do('shake', 0.25);
      vzkaz(g, 'kop', e);
    }
    return true;
  }
  if (e.b.jt) {
    e.b.jt = 0;
    vlajka(e, 'dr', 0);
  }
  // hanging in the air or sitting in a glass he does not dig
  if (my && (my.id === 'jarmila' ? my.ph > 1 : e.x.bi === 2 || p.x.ve)) {
    e.in.m = 0;
    e.in.run = false;
    return true;
  }
  if (e.kind === 'dog' && !tr && !e.trip && hry.robotPes(g, e, dt)) return true;
  if (e.down > 0 || !tr || p.ctl === 'bot') {
    // a tiny robot owner climbs on you when you stand still
    if (e.trip && e.trip.id === 'miluska' && e.kind === 'owner' && !e.x.se && !e.x.bi && e.trip.ph === 2 && e.trip.t > 5 && e.down <= 0) {
      if (dst(e, p) < 1 && Math.abs(p.v) < 1) vlajka(e, 'se', 1);
      else g.steer(e, p.pos.x, p.pos.z, 0.8, dt, false, 0.7);
      return true;
    }
    return false;
  }
  e.in.run = false;
  if (tr.id === 'jarmila' && tr.ph > 1 && tr.ph < 4) {
    // he holds the string and goes where the balloon points
    if (p.x.gu || I.m < 0.1) e.in.m = 0;
    else g.steer(e, p.pos.x + I.x * 7, p.pos.z + I.z * 7, 0.75, dt);
    return true;
  }
  if (tr.id === 'miluska' && tr.ph > 1 && tr.ph < 4) {
    if (p.x.bi === 2) e.in.m = 0;
    else if (e.x.ve || p.x.se) {
      if (I.m < 0.1) e.in.m = 0;
      else {
        e.in.x = I.x;
        e.in.z = I.z;
        e.in.m = I.m;
        e.in.run = I.run;
      }
    } else if (tr.t > 3) g.steer(e, p.pos.x, p.pos.z, 0.7, dt, false, 0.9);
    else e.in.m = 0;
    return true;
  }
  return false;
}

export default {
  id: 'fetaci',
  order: 40,
  init(g) {
    zmensiBody();
    const { moveOwner, moveDog, camera, jump, bark, cink } = g,
      // Olga: whatever he does now happens when his body gets there
      potom = (e, f, skok) => {
        const s = e && e.te;
        if (s && s.id === 'olga' && T_.olga.pozdeji(g, e, s, f, skok)) return;
        if (!skok && e && e.zl && e.zl.id === 'olga') return void setTimeout(f, 900);
        return f();
      };
    g.moveOwner = (e, dt) => {
      vstup(g, e, dt);
      moveOwner.call(g, e, dt);
    };
    g.moveDog = (e, dt) => {
      vstup(g, e, dt);
      moveDog.call(g, e, dt);
    };
    g.jump = e => {
      // out of the glass
      if (e && e.kind === 'dog' && pal(e).x.ve) return void vlajka(e, 'ven', 1);
      potom(e, () => jump.call(g, e), 1);
    };
    g.bark = e => potom(e, () => bark.call(g, e));
    g.cink = t => potom(t.owner, () => cink.call(g, t));
    g.camera = dt => {
      const m = g.me,
        S = m && m.te && m.te.id === 'olga' && T_.olga.kamera(m, m.te);
      if (!S) {
        // my friend hangs in the air above me: step back and look up to him
        const p = m && !m.trip && m.team && pal(m),
          h = p && p.trip && m.team.on ? Math.min(6, Math.max(0, p.air - 1)) : 0;
        this.kam = damp(this.kam || 0, h, 2.5, dt);
        if (this.kam < 0.03 || !m) return camera.call(g, dt);
        const a0 = m.air,
          z0 = g.cam.zoom;
        m.air += this.kam * 0.5;
        g.cam.zoom = (z0 || 1) * (1 + this.kam * 0.22);
        camera.call(g, dt);
        m.air = a0;
        g.cam.zoom = z0;
        return;
      }
      const { x, y, z } = m.pos,
        air = m.air;
      m.pos.set(S.x, g.W.height(S.x, S.z), S.z);
      m.air = S.air;
      camera.call(g, dt);
      m.pos.set(x, y, z);
      m.air = air;
    };
    // the two with a tray at a party
    g.catering = (x, z) => {
      if (!g.simHost()) return;
      dva(g).forEach((n, i) => {
        n.pos.set(x + i, g.W.height(x, z), z);
        n.ov = q => ((q.v = 0), true);
      });
    };
    // who: a player's body or a person of the park; id: one of the aunts
    g.teta = (who, id) => {
      if (!who) return;
      if (who.team) who.mine ? start(g, who, id) : g.send({ k: 'fetaci:teta', id, ...kdo(who) });
      else if (g.simHost()) {
        who.x.te = cislo(T_[id] ? id : MAM[0]);
        who.teT = 45;
      } else g.send({ k: 'fetaci:teta', id, i: who.i });
    };
    g.tetaFaze = (e, ph) => faze(g, e, ph);
    g.tetaFx = (e, n) => {
      fx(n, { x: e.pos.x, z: e.pos.z });
      g.send({ k: 'fetaci:fx', n, x: Math.round(e.pos.x), z: Math.round(e.pos.z) });
    };
  },
  host(g, dt) {
    if (!g.isl || g.isl === 'park') parta(g, dt);
  },
  merge(a, b) {
    return { n: Math.max(a.n || 0, b.n || 0), piv: Math.max(a.piv || 0, b.piv || 0), za: slouciPujcku(a.za, b.za) };
  },
  step(g, dt) {
    const host = g.simHost();
    if (!g.isl || g.isl === 'park') hry.step(g, dt);
    for (const t of g.teams)
      for (const e of [t.owner, t.dog]) {
        if (e.mine) krokTela(g, e, dt);
        const p = pal(e);
        if (e.mine && p.trip) T_[p.trip.id]?.parta?.(g, e, p, p.trip, dt);
        ukaz(g, e, dt);
      }
    for (const n of g.npcs) if (n.x.te || n.teV || n.teT > 0) lidem(g, n, dt, host);
    this.jab(g);
    // the tray in Pepa's hand
    const a = dva(g)[0],
      k = a && a.a && a.down <= 0 ? a.x.ta || 0 : 0;
    if (this.tk !== k) {
      this.tm?.removeFromParent();
      this.tm = k ? tac(TETY[k - 1]) : null;
      this.tm && g.scene.add(this.tm);
      this.tk = k;
      if (a && a.a) a.a.beer = !!k; // the pose of a waiter
    }
    if (this.tm) {
      const h = a.a.hand('L', (this.th ||= V3()));
      this.tm.position.set(h.x, h.y + 0.05, h.z);
      this.tm.rotation.y = a.yaw;
      this.tm.visible = a.a.mesh.visible;
    }
  },
  // everybody sees: legs running on the spot, a man crouching behind him, and a big needle
  jab(g) {
    const [a, b] = dva(g),
      t = a && a.x.jt && g.teams.find(q => q.id === a.x.jt),
      on = !!(t && a.a);
    if (on) {
      if (!this.je) this.je = item('jehla', g.scene);
      const h = a.a.hand('R', (this.jh ||= V3()));
      this.je.position.copy(h);
      this.je.rotation.set(1.2, a.yaw, 0, 'YXZ');
      this.je.scale.setScalar(2.4);
      t.dog.a.spin = 1;
      if (b.a && !b.a.act) b.a.play('crouch', { dur: 1.6, full: 1 });
      if (every('jabp', 0.12)) g.parts.dust(t.dog.pos.x, t.dog.pos.z, 2, g.dirt(t.dog.pos), 1);
      this.js = t.dog;
    } else if (this.js) {
      this.js.a.spin = 0;
      this.js = null;
    }
    if (this.je) this.je.visible = on;
  },
  act: tlacitko,
  bot: robot,
  msg: {
    teta(g, o) {
      if (o.i !== undefined) {
        const n = g.simHost() && g.npcBy(o.i);
        n && g.teta(n, o.id);
        return;
      }
      const e = komu(g, o);
      if (e && e.mine) start(g, e, o.id);
    },
    volno(g, o) {
      const t = g.teams.find(q => q.id === o.tm);
      t && volno(g, t);
    },
    nic(g, o) {
      const e = komu(g, o);
      if (e && e.mine) vlajka(e, 'ch', 0);
    },
    co(g, o) {
      const e = komu(g, o);
      if (e && g.simHost()) udelal(g, o.co, e);
    },
    pust(g, o) {
      const e = komu(g, o);
      if (e && e.mine) miluska.pust(g, e);
    },
    zvuk(g, o) {
      sample(o.n, { ...o.o, x: o.x, z: o.z });
    },
    fx(g, o) {
      fx(o.n, { x: o.x, z: o.z });
    },
    lep(g, o) {
      const e = komu(g, o),
        n = g.simHost() && g.npcBy(o.i);
      if (e && n) vlasta.prilep(g, n, e);
    },
    povel(g, o) {
      const e = komu(g, o);
      if (e && e.mine && e.te?.id === 'libuse') libuse.slysi(e, pal(e));
    },
    mich(g, o, who) {
      if (who === g.team0) hry.michej(g, o.s, 1);
    },
    zved(g, o, who) {
      if (who === g.team0) hry.zvedni(g, g.team0.owner, o.i, 1);
    },
    rec(g, o) {
      const n = g.npcBy(o.i);
      n && n.say(o.s, { force: 1 });
    },
  },
  on: {
    bark({ e }, g) {
      if (e.te) T_[e.te.id].haf?.(g, e, e.te);
      const a = dva(g)[0];
      if (a && dst(a, e) < 7) vzkaz(g, 'haf', e);
      ptakPusti(g, e);
      poslechni(g, e);
    },
    cink({ t }, g) {
      const o = t.owner,
        a = dva(g)[0];
      // an empty glass interests nobody, not even them
      if (o.mine && a && dst(a, o) < 9 && t.beer > 0.2) {
        t.beer -= 0.2;
        g.prog(t, 'fetbeer');
        vzkaz(g, 'pivo', o);
      }
      ptakPusti(g, o);
      poslechni(g, o);
    },
    water({ e }, g) {
      vylec(g, e);
    },
    eat({ e, k }, g) {
      if (k === 'kafe' && e.te) faze(g, e, 4);
    },
    knock({ n, by }, g) {
      if (n.type !== 'fet' || !g.simHost()) return;
      if (by) g.prog(by.team, 'fetrun');
      setTimeout(() => rekni(g, n, dalsi(TX.spadl)), 1900);
      if (P.st === 'jab') return pustPsa(g, 1);
      if (n.x.ta) g.parts.burst({ x: n.pos.x, y: n.pos.y + 1, z: n.pos.z }, 16, [0.95, 0.85, 0.6], { v: 3, up: 3, s: 0.045 });
      if (P.st !== 'doma') doOchozu(g);
    },
    tied({ n }, g) {
      if (!n || n.type !== 'fet' || !g.simHost()) return;
      rekni(g, n, dalsi(TX.svazani));
      if (P.st === 'jab') pustPsa(g, 1);
      else if (P.st !== 'doma') doOchozu(g);
    },
  },
};
function vylec(g, e) {
  e.zl = null;
  vlajka(e, 'zl', 0);
  if (e.te) faze(g, e, 4);
}
// he takes me for his master, or for his dog
function poslechni(g, e) {
  const p = pal(e);
  if (!e.mine || !p.trip || p.trip.id !== 'libuse') return;
  if (p.mine) libuse.slysi(p, e);
  else g.send({ k: 'fetaci:povel', ...kdo(p) });
}
function ptakPusti(g, e) {
  const p = pal(e);
  if (!e.mine || p.x.bi !== 2) return;
  if (p.mine) miluska.pust(g, p);
  else g.send({ k: 'fetaci:pust', ...kdo(p) });
}
