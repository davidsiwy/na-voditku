// Island 3, Vyhlídka: billiards, the house, the fields. First piece: the pub's billiard table, thrown out on the meadow of the park.
import { Pool, TA, TB } from '../vyhlidka/hra.js';
import { AI } from '../npc.js';
import { barak } from '../vyhlidka/barak.js';

// ---------- all texts of this part ----------
const T = {
  hraj: 'KULEČNÍK',
  pridat: 'PŘIDAT SE',
  my: 'Vy',
  znovu: 'Ještě jednu',
  tago: ['Tágo máme jedno. Vy máte psa.'],
  faul: {
    bila: ['Bílá šla taky. Škoda jí.'],
    cizi: ['To byla moje. Děkuju.'],
    vedle: ['Nic jste netrefili. Ale hezky.'],
    ven: ['Ta doletěla až k rybníku.'],
  },
  trefa: ['Má to v nose.'],
  dve: ['Dvě najednou. Čím ho krmíte?'],
  jejiFaul: ['To ten vítr.'],
  chyceni: ['Vraťte to, kde to bylo.', 'Já se dívám.'],
  prazdna: ['Prázdnou se nepřipíjí.'],
  vyhra: ['Pejsek mířil dobře.', 'Tak to se mi dlouho nestalo.'],
  prohra: ['Zahrajte si domino.', 'Nos dolů, to je celé.'],
  noha: ['Mně nic není. Já jsem noha.'],
};

const DEFS = {
  kul_blanka: {
    id: 'kul_blanka', name: 'Teta Blanka', sex: 'f', skin: 0xe2ae8c, iris: 0x4a6a8a, wide: 1.12, belly: 0.55, nose: 1.25, age: 1, lips: 0xb02a3a, shadow: 0x4a7a9a,
    hair: { t: 'perm', c: 0xb8562a, c2: 0xd98a4a }, top: { t: 'vest', c: 0x2a2a30, shirt: 0xf2efe6 }, bot: { t: 'pants', c: 0x2a2a30 }, shoes: 0x7a1f24, glasses: 'oval', earring: 1,
  },
  kul_noha: {
    id: 'kul_noha', name: 'Pan Noha', sex: 'm', skin: 0xd9a083, iris: 0x5a5a4a, belly: 0.3, nose: 1.4, hair: { t: 'ring', c: 0x8a8a86, c2: 0xb9b9b4 }, beard: 'must',
    top: { t: 'sweater', c: 0x7a5a34 }, bot: { t: 'pants', c: 0x4a4238 }, shoes: 0x3a2a1c,
  },
};

const at = (p, lx, lz) => {
  const s = Math.sin(p.yaw),
    c = Math.cos(p.yaw);
  return { x: p.x + lx * c + lz * s, z: p.z - lx * s + lz * c };
};

// people who belong to a table: host only
AI.kulisak = (n, dt, g) => {
  const p = g.pools && g.pools.find(q => q.id === n.o.kul);
  if (!p) return;
  if (n.o.r === 'noha') {
    // he is a leg, legs do not walk. The corner rests on his back.
    const q = at(p, TA - 0.2, TB - 0.42);
    n.pos.x = q.x;
    n.pos.z = q.z;
    n.yaw = p.yaw;
    n.v = 0;
    if (n.down > 0) n.down = 0;
    return;
  }
  if (n.down > 0) return;
  p.houseWalk(n, dt);
};

// which island has which table
function tables(g) {
  if ((g.isl || 'park') === 'park') g.addPool({ id: 'hospoda', x: -173, z: 66, yaw: 1.57 });
  if (g.isl === 'vyhlidka') barak.table(g);
}

export default {
  id: 'vyhlidka',
  order: 45,
  init(g) {
    Object.assign(g.defs, DEFS);
    g.pools = [];
    // a table anywhere: g.addPool({ id, x, z, yaw, house: { def, name, sigma, tough } })
    g.addPool = o => {
      const old = g.pools.find(q => q.id === o.id);
      if (old) return old;
      const p = new Pool(g, { T, house: { def: 'kul_blanka', name: 'Teta Blanka', sigma: 0.014 }, ...o });
      g.pools.push(p);
      return p;
    };
    // play at the nearest table, or at the one with the given id
    g.openPool = (o = {}) => {
      const e = g.me,
        p = g.pools.find(q => q.id === o.id) || g.pools.slice().sort((a, b) => Math.hypot(a.x - e.pos.x, a.z - e.pos.z) - Math.hypot(b.x - e.pos.x, b.z - e.pos.z))[0];
      if (!p || g.busy()) return null;
      if (o.bet !== undefined) p.bet = o.bet;
      p.open();
      return p;
    };
    barak.init(g);
    tables(g);
    // The game poses the bodies after the modules. The dog gets into his master's hands right after that.
    const rope = g.drawLeash;
    g.drawLeash = function (t, dt) {
      rope.call(g, t, dt);
      for (const p of g.pools) if (p.M || p.pl) p.pose(t, dt);
      barak.pose(g, t);
    };
    const mist = g.seeThrough;
    g.seeThrough = function (dt) {
      mist.call(g, dt);
      for (const t of g.teams) if (t.owner.kulFade) t.owner.a.mesh.material.uniforms.uFade.value = t.owner.kulFade;
    };
  },
  // another island is loaded: its tables, its people (hooks of module svet)
  enter(g) {
    this.leave(g);
    tables(g);
  },
  leave(g) {
    for (const p of g.pools) p.remove();
    g.pools.length = 0;
  },
  host(g) {
    barak.host(g);
    // every table has its people
    for (const p of g.pools) {
      if (p.x === undefined) continue;
      for (const [r, dk, lx, lz, o] of [
        ['hrac', p.house.def, -0.2, -TB - 0.75, {}],
        ['noha', 'kul_noha', TA - 0.2, TB - 0.42, { quad: 1 }],
      ])
        if (!g.npcs.some(n => n.o && n.o.kul === p.id && n.o.r === r)) {
          const q = at(p, lx, lz);
          g.spawn('kulisak', dk, q.x, q.z, { kul: p.id, r, yaw: p.yaw, ...o });
        }
    }
  },
  step(g, dt) {
    barak.step(g, dt);
    for (const p of g.pools) {
      p.step(dt);
      // nobody walks through the table
      if (!p.inMode)
        for (const e of [g.team0.owner, g.team0.dog])
          if (e.mine && !(e.air > 1)) {
            const s = Math.sin(p.yaw),
              c = Math.cos(p.yaw),
              dx = e.pos.x - p.x,
              dz = e.pos.z - p.z,
              x = dx * c - dz * s,
              z = dx * s + dz * c,
              a = TA + 0.25 - Math.abs(x),
              b = TB + 0.25 - Math.abs(z);
            if (a > 0 && b > 0) {
              const X = a < b ? Math.sign(x) * (TA + 0.25) : x,
                Z = a < b ? z : Math.sign(z) * (TB + 0.25);
              e.pos.x = p.x + X * c + Z * s;
              e.pos.z = p.z - X * s + Z * c;
            }
          }
    }
    if (!g.simHost()) {
      // the host has his own people at the tables, mine from the time I was alone go away
      const seen = {};
      for (let i = g.npcs.length - 1; i >= 0; i--) {
        const n = g.npcs[i];
        if (!n.o || !n.o.kul) continue;
        const k = n.o.kul + n.o.r;
        if (seen[k]) g.despawn(n, true);
        seen[k] = 1;
      }
    }
  },
  act(g, e) {
    const b = barak.act(g, e);
    if (b) return b;
    for (const p of g.pools) {
      if (p.inMode || Math.hypot(e.pos.x - p.x, e.pos.z - p.z) > 3.1) continue;
      // a friend who is the other half of the cue has to be here
      const f = e === g.team0.owner ? g.team0.dog : g.team0.owner;
      if (f.ctl === 'net' && Math.hypot(f.pos.x - p.x, f.pos.z - p.z) > 24) continue;
      const M = p.M,
        run = M && M.over === null && !p.inGame && !M.s.some(l => l.includes('@'));
      return { i: '🎱', n: run ? T.pridat : T.hraj, pri: 6, f: () => g.openPool({ id: p.id }) };
    }
    return null;
  },
  msg: {
    telka(g, o) {
      barak.tune(g, o.c);
    },
    plivni(g, o) {
      if (o.t === g.team0.id) barak.spit(g);
    },
    nalito(g, o) {
      const t = g.teams.find(q => q.id === o.t);
      if (t) barak.done(g, t, o.r);
    },
    st(g, o, who) {
      g.pools.find(q => q.id === o.id)?.get(o);
    },
    rana(g, o) {
      g.pools.find(q => q.id === o.id)?.shotMsg(o);
    },
    mir(g, o) {
      const p = g.pools.find(q => q.id === o.id);
      if (!p || p.ph !== 'aim' || p.aims) return;
      p.setAim(o.x, o.y);
      if (!p.house_) p.pull = o.p;
      if (o.w) {
        const c = p.sim.get(0);
        c.x = o.w[0];
        c.y = o.w[1];
        if (c.s === 5) c.s = 0;
      }
    },
    cumak(g, o, who) {
      const p = g.pools.find(q => q.id === o.id);
      if (!p || p.ph !== 'aim' || (who && who.id !== p.cur)) return;
      p.spin = { x: o.x, y: o.y };
      p.stiff = o.s;
      p.heard = g.time;
    },
    tuk(g, o) {
      g.pools.find(q => q.id === o.id)?.clinkMsg(o);
    },
    tah(g, o) {
      g.pools.find(q => q.id === o.id)?.grabMsg(o);
    },
    chyt(g, o) {
      g.pools.find(q => q.id === o.id)?.caught(o);
    },
    pryc(g, o) {
      g.pools.find(q => q.id === o.id)?.drop(o.t);
    },
  },
  sync(g) {
    for (const p of g.pools) p.sync();
  },
};
