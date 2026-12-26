// How the weapons are found. Never a shop list: somebody has it, somebody leans on it, somebody wants to get rid of it.
import * as T from 'three';
import { V3, clamp } from '../actors.js';
import { AI } from '../npc.js';
import { fx, sample, every } from '../audio.js';
import { toGeo, lin } from '../lp.js';
import { own, hyp, stOf, WEAPONS } from './jadro.js';
import { part, group, flat } from './modely.js';

const TX = {
  vraceny: 'Vrátili ho už sedmkrát.',
  tvuj: 'Zpátky ho neberu.',
  spac: 'Karle, já tu jen stojím.',
  chrup: 'Eště pět minut.',
};
const TRIES = 3; // he runs home twice, then he gets used to you

// chalk writing out of strokes, no textures
const F = {
  0: ['0,0 1,0 1,2 0,2 0,0'],
  1: ['0,1.5 .6,2 .6,0'],
  2: ['0,1.8 .5,2 1,1.6 0,0 1,0'],
  3: ['0,2 1,2 .4,1.1 1,.7 .7,0 0,0.1'],
  4: ['.8,0 .8,2 0,.7 1,.7'],
  5: ['1,2 .1,2 0,1.1 .9,1.1 1,.3 .5,0 0,.1'],
  6: ['.9,2 .1,1 0,.3 .5,0 1,.4 .8,1 .1,.9'],
  7: ['0,2 1,2 .3,0'],
  8: ['.5,1.1 .1,1.6 .5,2 .9,1.6 .5,1.1 0,.5 .5,0 1,.5 .5,1.1'],
  9: ['.9,1.1 .3,1 .1,1.6 .5,2 .9,1.7 .9,1.1 .6,0'],
  K: ['0,0 0,2', '1,2 .05,1 1,0'],
  A: ['0,0 .5,2 1,0', '.2,.7 .8,.7'],
  P: ['0,0 0,2 .8,1.9 .9,1.3 0,1'],
  R: ['0,0 0,2 .8,1.9 .9,1.3 0,1 1,0'],
  '-': ['0,1 1,1'],
};
export const chalk = (q, s, x, y, z, h, col) => {
  const k = h / 2,
    w = k * 1.45,
    x0 = x - (s.length * w - w + k) / 2;
  [...s].forEach((c, i) => {
    for (const l of F[c] || [])
      q.tube(
        l.split(' ').map(p => {
          const [a, b] = p.split(',').map(Number);
          return [x0 + i * w + a * k, y + b * k, z];
        }),
        h * 0.055,
        col,
        [[0, 1]],
        { n: 4, m: [0.2, 0, 0] },
      );
  });
};

export function zisk(g, Z) {
  // ---------- one door for a new weapon ----------
  g.hasWeapon = id => !!own(g)[id];
  g.giveWeapon = (id, quiet) => {
    const t = g.team0;
    if (!WEAPONS[id]) return false;
    const first = !own(g)[id];
    own(g)[id] = 1;
    if (t.guns.$a !== id && t.guns.$b !== id) {
      if (!t.guns.$a) t.guns.$a = id;
      else if (!t.guns.$b) {
        // the new one goes into the hands, the old one on the dog
        t.guns.$b = t.guns.$a;
        t.guns.$a = id;
      } else t.guns.$a = id; // the old one waits in the stand by the pub
    }
    Z.sel = 'own';
    if (!quiet && g.role !== 'dog') g.setGun(id);
    if (first) {
      g.prog(t, 'gun');
      fx('ukol', { vol: 0.6 });
      g.emit('zbran', { id });
      g.send({ k: 'zbrane:n', id });
    }
    g.sendTeam(t);
    g.save();
    return first;
  };
  const S = () => g.md('zbrane');
  // he is brought in when the pair already knows its way around
  const here = () => (S().pt || 0) > 480 || (g.team0.earned || 0) > 600 || S().chyt > 0;

  // ---------- the tub with the carp next to Lojza ----------
  const K = (Z.tub = { x: 0, z: 0, yaw: 0, m: null });
  Z.ziskOn = () => {
    K.m && K.m.removeFromParent();
    K.m = null;
    if ((g.isl || 'park') !== 'park') return;
    const L = g.npcs.find(n => n.type === 'vendor' && n.o.shop === 'parky2');
    if (!L) return;
    // beside the stall, where there is room in front of it
    let b = null,
      bs = 1e9;
    for (let r = 2.2; r < 6; r += 0.5)
      for (let i = 0; i < 16; i++) {
        const a = i * 0.3927,
          x = L.home.x + Math.sin(a) * r,
          z = L.home.z + Math.cos(a) * r;
        if (g.W.dist(x, z) < 1 || g.W.near(x, z, 0.85, []).length) continue;
        const s = r + Math.abs(Math.cos(a - (L.o.yaw || 0)) - 0.35) * 2.5 + Math.abs(g.W.slope(x, z, a)) * 6;
        if (s < bs) ((bs = s), (b = [x, z]));
      }
    if (!b) return;
    [K.x, K.z] = b;
    K.yaw = L.o.yaw || 0;
    const m = (K.m = group(part('kad'), Z.fish(), part('cedule')));
    m.position.set(K.x, g.W.height(K.x, K.z), K.z);
    m.rotation.y = K.yaw;
    m.children[2].position.set(0.95, 0, 0.1);
    m.children[2].rotation.y = -0.25;
    sign();
    g.scene.add(m);
  };
  // he is back in the tub when nobody has bought him yet, or when he got lost and somebody returned him
  const back = t => t.owner.x.zg && t.guns.$a && (t.guns.$a === 'kapr' || t.guns.$b === 'kapr') && (stOf(t, 'kapr').lost || 0) > 1;
  const wild = () => Z.items.some(q => q.k === 'kapr' && q.d.wild) || Z.shots.some(q => q.d && q.d.wild) || g.teams.some(t => t.dog.x.zw);
  const inTub = () => (own(g).kapr ? back(g.team0) : here() && !wild());
  // nobody wants him: every price is crossed out, the last one is a nought
  const sign = () => {
    const c = lin(0xf6f1e4),
      red = lin(0xe5402c);
    const m = new T.Mesh(
      toGeo(q => {
        chalk(q, 'KAPR', 0, 0.98, 0.026, 0.12, c);
        for (const [x, p] of [[-0.17, '900'], [0.13, '90']]) {
          chalk(q, p, x, 0.86, 0.026, 0.07, c);
          q.tube([[x - 0.12, 0.87, 0.03], [x + 0.1, 0.92, 0.03]], 0.006, red, [[0, 1]], { n: 4 });
        }
        chalk(q, '0', 0, 0.71, 0.026, 0.11, lin(0xffe27a));
      }, 5, 0),
      flat(),
    );
    m.frustumCulled = false;
    K.m.children[2].add(m);
  };
  const tubStep = dt => {
    if (!K.m) return;
    const near = hyp(K.x - g.cam.p.x, K.z - g.cam.p.z) < 75;
    K.m.visible = near;
    if (!near) return;
    const f = K.m.children[1],
      on = inTub();
    f.visible = on;
    if (!on) return;
    // he swims round and round, and stops to look at whoever comes
    const m = g.me,
      d = hyp(m.pos.x - K.x, m.pos.z - K.z);
    if (d < 4.5) {
      const a = Math.atan2(m.pos.x - K.x, m.pos.z - K.z) - K.yaw;
      K.a = (K.a || 0) + Math.atan2(Math.sin(a - (K.a || 0)), Math.cos(a - (K.a || 0))) * Math.min(1, dt * 4);
      f.position.set(Math.sin(K.a) * -0.05, 0.5 + Math.sin(g.time * 2) * 0.015, Math.cos(K.a) * -0.05);
      f.rotation.set(-0.75, K.a, 0, 'YXZ'); // head out of the water, staring
    } else {
      K.a = (K.a || 0) + dt * 0.8;
      f.position.set(Math.sin(K.a) * 0.22 - Math.cos(K.a) * 0.2, 0.42, Math.cos(K.a) * 0.22 + Math.sin(K.a) * 0.2);
      f.rotation.set(0, K.a + 1.57, 0, 'YXZ');
    }
  };
  Z.acts.push((g, e) => {
    if (!K.m || e.down > 0 || !inTub() || hyp(e.pos.x - K.x, e.pos.z - K.z) > 1.75) return null;
    const t = e.team;
    if (e.kind === 'dog' && t.owner.ctl !== 'bot') return null;
    const lost = !!own(g).kapr;
    return {
      i: '🐟',
      n: lost ? 'VZÍT ZPÁTKY' : 'VYLOVIT',
      pri: 6,
      f() {
        fx('plesk', { x: K.x, z: K.z, vol: 1 });
        if (lost) return Z.apply(t.owner, 'mas', { k: 'kapr', w: 1 });
        // out he comes, over the head of the one who reached for him. Somebody has to catch him with his teeth
        const n = S().chyt || 0,
          a = Math.atan2(e.pos.x - K.x, e.pos.z - K.z) + (n % 2 ? -0.5 : 0.5),
          D = 3.6 + n * 1.2,
          y = g.W.height(K.x, K.z);
        Z.apply(t.owner, 'facka', {});
        g.shootAt(e, 'kapr', { x: K.x + Math.sin(a) * D, y, z: K.z + Math.cos(a) * D, yaw: a, n: null }, { t: 0.95, from: [K.x, y + 0.7, K.z], d: { t: t.id, w: 1, wild: 1 } });
        const L = seller();
        if (!n && L) Z.later(2.2, () => L.a && L.say(TX.vraceny, { force: 1 }));
      },
    };
  });
  const seller = () => g.npcs.find(n => n.type === 'vendor' && n.o.shop === 'parky2');
  // the dog has brought him. Twice he slaps his way home, the third time he stays. Runs on the owner's phone
  Z.defEff('chyt', (g, o) => {
    const s = S(),
      t = o.team;
    s.chyt = (s.chyt || 0) + 1;
    if (s.chyt < TRIES) {
      const a = Math.atan2(K.x - o.pos.x, K.z - o.pos.z);
      Z.eff.facka(g, o);
      g.shootAt(o, 'kapr', { x: o.pos.x + Math.sin(a) * 2.6, y: o.pos.y, z: o.pos.z + Math.cos(a) * 2.6, yaw: a, n: null }, { t: 0.8, d: { t: t.id, w: 1, wild: 1 } });
      return;
    }
    if (t === g.team0) g.giveWeapon('kapr');
    delete o.x.zg;
    stOf(t, 'kapr').wet = 1;
    const L = seller();
    if (L) Z.later(1.2, () => L.a && L.say(TX.tvuj, { force: 1 }));
  });
  Z.defEff('facka', (g, o) => {
    const s = Math.sin(o.yaw),
      c = Math.cos(o.yaw);
    fx('plesk', { x: o.pos.x, z: o.pos.z, vol: 1 });
    g.parts.burst(V3(o.pos.x + s * 0.3, o.pos.y + 1.4, o.pos.z + c * 0.3), 14, [0.55, 0.8, 0.95], { v: 2.6, up: 2, s: 0.035 });
    g.fall(o, 1.3, -s * 2.5, -c * 2.5);
  });

  // ---------- a man asleep on his feet, leaning on the hook ----------
  // Take it away and there is nothing to hold him. Unless the dog holds him up meanwhile.
  const HOLE = 0;
  g.defs.zbspac = { sex: 'm', skin: 0xe0a57e, belly: 1.4, wide: 1.1, nose: 1.4, beard: 'must', hair: { t: 'buzz', c: 0x6a5a44 }, top: { t: 'vest', c: 0xf07a1e, shirt: 0x5a6b8a }, bot: { t: 'pants', c: 0x3a4a5e }, shoes: 0x6a4a2a, hat: { t: 'cap', c: 0xf4d21c, c2: 0xf4d21c }, open: 0.02 };
  AI.zbspac = (n, dt, g) => {
    n.v = 0;
    n.yaw = n.o.yaw;
    if (every('zbchr' + n.i, 3.6)) n.x.z1 = ((n.x.z1 || 0) + 1) % 100; // snores on every phone
  };
  const spac = () => g.npcs.find(n => n.type === 'zbspac');
  const spacOn = () => (own(g).kapr || (S().pt || 0) > 35 * 60) && Z.holes[HOLE];
  const holder = n => g.ents.find(e => e.kind === 'dog' && e.x.zo && hyp(e.pos.x - n.pos.x, e.pos.z - n.pos.z) < 2.2);
  const spacHost = () => {
    const n = spac(),
      h = Z.holes[HOLE];
    if (!n) {
      // he comes while nobody looks
      if (spacOn() && !own(g).hak && !g.ents.some(e => hyp(e.pos.x - h.x, e.pos.z - h.z) < 32)) g.spawn('zbspac', 'zbspac', h.x + 0.85, h.z + 0.1, { yaw: -1.5 });
      return;
    }
    if (!own(g).hak) return;
    // the hook is gone. He leans on the dog while the dog lets him
    if (n.x.zl) {
      if (!g.ents.some(e => hyp(e.pos.x - n.pos.x, e.pos.z - n.pos.z) < 60)) g.despawn(n);
      return;
    }
    if (n.down > 0) return;
    if (!holder(n)) {
      n.x.zl = 1;
      n.fall(9, -2, 0.4);
      Z.later(1.8, () => n.a && n.say(TX.chrup, { force: 1 }));
    }
  };
  const w = V3();
  const spacShow = () => {
    const n = spac();
    if (!n || !n.a) {
      if (K.h) K.h.visible = false;
      return;
    }
    if (!K.h) {
      K.h = part('hak');
      g.scene.add(K.h);
    }
    const a = n.a,
      hook = !own(g).hak,
      d = holder(n),
      s = Math.sin(n.yaw),
      c = Math.cos(n.yaw),
      bob = Math.sin(g.time * 1.7) * 0.03;
    K.h.visible = hook && a.mesh.visible;
    K.h.position.set(n.pos.x + s * 0.42, n.pos.y + 0.86, n.pos.z + c * 0.42);
    K.h.rotation.set(1.52, n.yaw, 0, 'YXZ');
    a.face.look = null;
    a.face.jaw = 0.25 + bob * 4;
    if (n.x.zl) {
      // lies on the grass and sleeps on, until nobody is there to see him get up
      a.zbArms = null;
      a.leanT.set(0, 0, 0);
      a.face.bulge = 0;
      if (n.down > 0) a.fallT = a.modeT + 3;
      if (n.down < 3 && g.simHost()) n.down = 6;
    } else {
      // leans on whatever is there
      const dx = d ? d.pos.x - n.pos.x : s,
        dz = d ? d.pos.z - n.pos.z : c,
        l = hyp(dx, dz) || 1,
        k = d ? 0.5 : 0.3 + bob;
      a.leanT.set((dx / l) * k, 0, (dz / l) * k);
      Z.hookArms(a);
      a.zbArms = hook
        ? a => {
            Z.at(a, 0, 0.92, 0.42, w);
            Z.reach(a, 'R', w);
            Z.reach(a, 'L', w);
          }
        : null;
    }
    if (n.x.z1 !== K.z1) {
      K.z1 = n.x.z1;
      sample('chro', { x: n.pos.x, z: n.pos.z, vol: 0.5, rate: 0.85 });
    }
  };
  Z.acts.push((g, e) => {
    const n = spac();
    if (e.x.zo && e.mine && e.kind === 'dog' && (!n || n.x.zl)) delete e.x.zo;
    if (!n || n.x.zl || n.down > 0 || own(g).hak || e.down > 0 || hyp(e.pos.x - n.pos.x, e.pos.z - n.pos.z) > 1.9) return null;
    if (e.kind === 'dog')
      return {
        i: '🦴',
        n: 'PODEPŘÍT',
        pri: 5,
        dn() {
          e.x.zo = 1;
          e.zo0 = g.time;
          e.a.do('sit', 60);
        },
        up() {
          delete e.x.zo;
          e.a.actn = null;
        },
      };
    return { i: '🪝', n: 'PŮJČIT SI', pri: 5, f: () => take(g, e, n) };
  });
  const take = (g, e, n) => {
    if (holder(n)) {
      fx('klik');
      g.giveWeapon('hak');
      return;
    }
    // nobody holds him: he comes down together with the hook, right on whoever pulled
    fx('plech', { x: n.pos.x, z: n.pos.z });
    const s = Math.sin(e.yaw),
      c = Math.cos(e.yaw);
    g.fall(e, 1.8, -s * 2, -c * 2);
    fx('drzka', { x: e.pos.x, z: e.pos.z });
    if (every('zbsp', 12)) Z.later(0.9, () => n.a && n.say(TX.spac, { force: 1 }));
  };

  // ---------- robots ----------
  Z.botZisk = (g, e, dt) => {
    const n = spac(),
      t = e.team;
    if (!n || n.x.zl || e.down > 0 || t.sp || e.ovz) {
      if (e.kind === 'dog' && e.x.zo) delete e.x.zo;
      return false;
    }
    if (e.kind === 'dog') {
      const o = t.owner,
        d = hyp(o.pos.x - n.pos.x, o.pos.z - n.pos.z);
      // the owner stands there and looks at the hook: the dog understands after a while
      const want = d < 2.6 && (!own(g).hak || g.time - (e.zoT || 0) < 6);
      e.zoK = want ? (e.zoK || 0) + dt : 0;
      if (own(g).hak && !e.zoT) e.zoT = g.time;
      if (e.zoK < 1.6 && !e.x.zo) return false;
      if (!want) {
        delete e.x.zo;
        return false;
      }
      if (g.steer(e, n.pos.x + 0.2, n.pos.z + 1.0, 0.7, dt, false, 0.45)) {
        if (!e.x.zo) e.a.do('sit', 60);
        e.x.zo = 1;
      }
      return true;
    }
    // robot owner: the human dog props the man up, so he comes and takes the hook
    if (t.dog.x.zo && !own(g).hak && g.time - (t.dog.zo0 || 0) > 0.8) {
      if (g.steer(e, n.pos.x - 0.9, n.pos.z - 0.2, 0.8, dt, false, 0.7)) take(g, e, n);
      return true;
    }
    return false;
  };

  Z.ziskStep = dt => {
    const s = S();
    s.pt = (s.pt || 0) + dt;
    if (every('zbpt', 45)) g.save();
    if (g.simHost() && every('zbsh', 0.4) && (g.isl || 'park') === 'park') spacHost();
    spacShow();
    tubStep(dt);
    // a new party or a new pair: what the crew owns is ready to be carried
    const t = g.team0;
    if (t.owner.mine && every('zbeq', 2) && !t.guns.$a) {
      // one that was lost at the roulette lies at the bookmaker's (kasino/veci.js)
      const l = Object.keys(own(g)).filter(k => WEAPONS[k] && !(t.own && t.own['@gun:' + k]));
      if (l.length) {
        t.guns.$a = l[0];
        if (l[1]) t.guns.$b = l[1];
        g.sendTeam(t);
      }
    }
    // guns from the shop of the old version: money back, once
    if (t.owner.mine)
      for (const [k, v] of [['burt', 400], ['knedlik', 900], ['hovno', 650], ['wapka', 550], ['raketa', 700]])
        if (t.guns[k]) {
          delete t.guns[k];
          g.earn(t, v, 'Vráceno');
          g.save();
        }
  };
  // for the story: what waits to be found and where
  g.nextWeapon = () => {
    if (!own(g).kapr && K.m) return { id: 'kapr', x: K.x, z: K.z };
    const h = Z.holes[HOLE];
    if (!own(g).hak && h) return { id: 'hak', x: h.x, z: h.z };
    if (!own(g).rohlik && Z.pytel.m) return { id: 'rohlik', x: Z.pytel.x, z: Z.pytel.z };
    return null;
  };
}
export { clamp };
