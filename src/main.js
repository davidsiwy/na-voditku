import * as T from 'three';
import './style.css';
import { Gfx, U, Q, pickQuality, TIMES } from './gfx.js';
import { World } from './world.js';
import { Clips } from './rig.js';
import { G, V3, clamp, damp } from './actors.js';
import { Game } from './game.js';
import { UI, DOGS } from './ui.js';
import { OWNERS } from './roster.js';
import { Net, roomCode, fork, BUILD } from './net.js';
import { rooms, lastRoom, crewSum } from './crew.js';
import { get, set, session } from './save.js';
import { initAudio, ambience, fx, audio, layer, unlock } from './audio.js';
const qs = new URLSearchParams(location.search),
  ld = document.getElementById('load'),
  bar = ld.querySelector('i');
const fail = e => {
  console.error(e);
  ld.querySelector('p').textContent = 'Něco se pokazilo: ' + (e.message || e) + '. Zkus stránku načíst znova.';
};
(async () => {
  initAudio();
  for (const k of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown'])
    addEventListener(
      k,
      () => {
        if (!audio.ctx) initAudio();
      },
      { capture: true, passive: true },
    );
  pickQuality();
  const gfx = new Gfx(document.getElementById('c'));
  gfx.time(qs.get('t') || 'zlata');
  const ui = new UI(),
    W = new World(gfx);
  ui.gfx = gfx;
  const [buf] = await Promise.all([
    fetch('char/anims.gz')
      .then(r => r.arrayBuffer())
      .then(async b => {
        const h = new Uint8Array(b, 0, 2);
        if (h[0] !== 31) return b;
        if (typeof DecompressionStream !== 'undefined') return new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
        const f = await import('three/examples/jsm/libs/fflate.module.js');
        return f.gunzipSync(new Uint8Array(b)).buffer;
      }),
    W.load(p => (bar.style.transform = `scaleX(${p * 0.9})`)),
    document.fonts.load('900 20px Hra').catch(() => {}),
  ]);
  G.clips = new Clips(buf);
  const g = new Game(gfx, W, ui);
  ui.game = null;
  const L = { n: '', o: 0, d: 0, ol: 0, dl: 0, r: 'dog' };
  try {
    Object.assign(L, JSON.parse(get('navoditkuP') || '{}'));
  } catch {}
  if (!['owner', 'dog', 'both'].includes(L.r)) L.r = 'dog';
  if (!OWNERS[L.o]) L.o = 0;
  if (!DOGS[L.d]) L.d = 0;
  const room = qs.get('room');
  const mqs = qs.get('mq') ? '&manual=1&q=0&mq=' + encodeURIComponent(qs.get('mq')) : '';
  const spec = () => ({ id: 'me', owner: OWNERS[L.o].id, dog: DOGS[L.d].id, ol: L.ol, dl: L.dl });
  const make = () => {
    if (g.team0) g.removeTeam(g.team0);
    g.team0 = g.addTeam(spec());
    g.me = g.team0.owner;
    g.role = 'owner';
    g.team0.owner.ctl = g.team0.dog.ctl = 'me';
    stage();
  };
  const stage = () => {
    const t = g.team0,
      p = W.poi('start');
    t.owner.pos.set(p.x - 15, 0, p.z - 1.2);
    t.dog.pos.set(p.x - 15.6, 0, p.z - 2.9);
    t.owner.yaw = 1.15;
    t.dog.yaw = 1.45;
    for (const e of [t.owner, t.dog]) {
      e.pos.y = W.height(e.pos.x, e.pos.z);
      e.a.lastYaw = e.yaw;
    }
    t.leash.init = false;
  };
  g.world();
  make();
  gfx.farShadow && W.shadows();
  let menu = true,
    mt = 0;
  const T_ = k => {
    gfx.time(k);
    document.querySelector('meta[name=theme-color]').content = { zlata: '#8fb2cc', den: '#8fc0ea', noc: '#141a2e' }[k] || '#8fb2cc';
    W.shadows();
    if (audio.ctx) ambience(k === 'noc');
    try {
      localStorage.setItem('navoditkuT', k);
    } catch {}
  };
  ui.onTime = T_;
  try {
    const k = localStorage.getItem('navoditkuT');
    if (k && TIMES[k] && !qs.get('t')) T_(k);
  } catch {}
  if (qs.get('s')) {
    await ui.takeSave(qs.get('s'));
  }
  const lastR = room ? null : lastRoom();
  let newParty = false;
  const sv = g.load(),
    here = room && rooms()[room];
  // reloaded in the middle of a game (or Safari threw the page away): no title, straight back
  const back = room && session.get('navoditkuG') === room && L.n;
  if (!back) ui.title({
    mq: qs.get('mq') ? '&manual=1&q=0&mq=' + encodeURIComponent(qs.get('mq')) : '',
    pick: L,
    room,
    solo: sv && sv.earned ? sv.money : 0,
    saved: here && here.cr ? crewSum(here.cr) : null,
    last: lastR && lastR.cr ? { room: lastR.room, money: crewSum(lastR.cr) } : null,
    onPick: w => {
      initAudio();
      if (w !== 'r') {
        make();
        mt = 0;
        const e = w === 'o' ? g.team0.owner : g.team0.dog;
        if (w === 'o') e.a.play(['wave', 'cheer', 'angry'][(Math.random() * 3) | 0]);
        else {
          e.a.do(['beg', 'bark', 'shake'][(Math.random() * 3) | 0], 1.6);
          if (e.a.actn === 'bark') g.barkAt(e);
        }
      }
    },
    // a typed code: the name is known, so straight into the park
    onJoin: (r, n) => {
      if (n) L.n = n;
      L.n ||= OWNERS[L.o].name;
      L.w = 'any';
      set('navoditkuP', JSON.stringify(L));
      session.set('navoditkuG', r);
      location.href = location.pathname + '?room=' + encodeURIComponent(r) + mqs;
    },
    onStart: k => {
      initAudio();
      if (k === 'last') {
        L.w = 'any';
        set('navoditkuP', JSON.stringify(L));
        session.set('navoditkuG', lastR.room);
        location.href = location.pathname + '?room=' + encodeURIComponent(lastR.room);
        return;
      }
      const party = room ? k === 'solo' : k === 'party';
      newParty = party;
      if (!party && pre) {
        pre.close();
        pre = null;
      }
      start(party);
    },
  });
  const link = r => location.origin + location.pathname + '?room=' + encodeURIComponent(r);
  const start = party => {
    set('navoditkuP', JSON.stringify(L));
    menu = false;
    ui.goFull && ui.goFull();
    const t = g.team0;
    g.place(t);
    g.soloIn();
    const role = party && room ? (L.w === 'dog' ? 'dog' : 'owner') : L.r;
    ui.game = g;
    g.paused = false;
    g.setRole(role);
    ui.play(g);
    g.snap = 1;
    g.cam.yaw = g.me.yaw;
    g.cam.pitch = 0.16;
    if (party) goOnline(room || roomCode());
    const o = t.owner;
    setTimeout(() => g.bubble(o, 'Jdeme jen na jedno.', { force: 1, pitch: o.def.sex === 'f' ? 1.35 : 0.85 }), 1900);
  };
  // load the page again and walk straight back into the same party. Everything is written down first
  const again = (r, v) => {
    g.flush();
    session.set('navoditkuG', r);
    location.replace(location.pathname + '?room=' + encodeURIComponent(r) + mqs + (v ? '&v=' + v : ''));
  };
  const info = () => ({ seed: 0, n: L.n, od: OWNERS[L.o].id, dd: DOGS[L.d].id, ol: L.ol, dl: L.dl, r: g.role, w: room ? L.w || 'any' : g.role, mate: null, mt: null, set: 0 });
  const connect = (r, I) =>
    new Net(r, I, {
      join: () => {
        for (const n of g.npcs) n.sent = null;
        if (!g.net) return ui.who && ui.who(pre);
        fx('ukol');
        g.syncAt = Math.min(g.syncAt || 1e9, g.time + 0.3);
        g.crDirty = g.time + 0.5;
        sync(1200);
      },
      leave: () => {
        g.syncAt = g.time;
        ui.who && ui.who(pre);
      },
      update: (id, p, reloaded) => {
        g.syncAt = Math.min(g.syncAt || 1e9, g.time);
        g.crDirty = g.time + 0.2;
        if (reloaded) p.up = Date.now();
        sync(700);
        ui.who && ui.who(pre);
      },
      sleep: () => {
        g.syncAt = g.time + 0.1;
      },
      wake: (id, p, ms) => {
        p.up = Date.now();
        g.syncAt = g.time;
        g.crDirty = g.time + 0.2;
        for (const n of g.npcs) n.sent = null;
        if (ms > 2500) sync(400);
      },
      host: mine => g.net && g.onHost(mine),
      nap: ms => {
        g.crDirty = g.time + 0.3;
        g.net && g.onNap(ms);
      },
      // a friend has a newer page than I do. Two tries, then play on with what we have
      old: v => {
        const k = 'navoditkuU' + v,
          c = +session.get(k) || 0;
        if (c > 1 || old_) return;
        old_ = 1;
        session.set(k, c + 1);
        const go = () => (g.net ? again(r, v) : location.replace(location.pathname + '?room=' + encodeURIComponent(r) + mqs + '&v=' + v));
        ui.toast('Nová verze hry, hned jsem zpátky');
        setTimeout(go, 900);
      },
      twin: () => {
        fork();
        location.reload();
      },
      msg: (id, o, p) => {
        if (!g.net) return;
        try {
          g.onMsg(id, o, p);
        } catch (e) {
          console.warn(e);
        }
      },
    });
  let old_ = 0,
    pre = null,
    syT = 0;
  // the newcomer hears from the phone that runs the world what is out there
  const sync = ms => {
    clearTimeout(syT);
    syT = setTimeout(() => g.net && g.net.isHost && g.net.others && g.modSync(), ms);
  };
  const goOnline = r => {
    if (g.net) return;
    const I = info();
    if (!room) I.set = 1;
    if (!room && !newParty) I.seed = 1;
    newParty = false;
    // the connection has been running since the title page
    const n = pre || connect(r, I);
    pre = null;
    n.me = I;
    g.joinRoom(n, I);
    n.hello();
    session.set('navoditkuG', r);
    history.replaceState(null, '', '?room=' + encodeURIComponent(r) + mqs);
    if (!room) setTimeout(() => ui.game && ui.lobbyP(), 900);
  };
  ui.onInvite = () => {
    if (!g.net) goOnline(roomCode());
    return link(g.net.room);
  };
  const base = (ui.base = document.createElement('canvas'));
  base.width = 860;
  base.height = 480;
  {
    const x = base.getContext('2d'),
      im = new Image();
    im.onload = () => {
      x.drawImage(im, 0, 0, 860, 480);
      const p2 = new Image();
      p2.onload = () => {
        const c = document.createElement('canvas');
        c.width = 860;
        c.height = 480;
        const y = c.getContext('2d');
        y.drawImage(p2, 0, 0, 860, 480);
        const d = y.getImageData(0, 0, 860, 480);
        for (let i = 0; i < d.data.length; i += 4) {
          const r = d.data[i],
            q = d.data[i + 1];
          const a = r > 118 ? 255 : q > 90 ? 220 : 0;
          d.data[i] = r > 118 ? 235 : 226;
          d.data[i + 1] = r > 118 ? 226 : 200;
          d.data[i + 2] = r > 118 ? 214 : 150;
          d.data[i + 3] = a;
        }
        y.putImageData(d, 0, 0);
        x.drawImage(c, 0, 0);
      };
      p2.src = 'map/paths.webp';
    };
    im.src = 'map/col.webp';
  }
  // ---------- loop with adaptive resolution ----------
  let last = performance.now(),
    acc = 0,
    fr = 0,
    slow = 0,
    fast = 0,
    fN = 0,
    cap = 0,
    drops = 0,
    good = 0;
  const cam = gfx.cam;
  const step = now => {
    let dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    if (dt <= 0) dt = 0.001;
    if (menu || g.net || !ui.pn || ui.pn._dlg || qs.get('manual')) g.update(dt);
    if (g.net && g.syncAt !== undefined && g.time > g.syncAt) {
      g.syncAt = undefined;
      g.syncTeams();
    }
    if (menu) {
      mt += dt;
      const t = g.team0,
        c = V3((t.owner.pos.x + t.dog.pos.x) / 2, t.owner.pos.y + (ui.portrait ? 0.62 : 0.72), (t.owner.pos.z + t.dog.pos.z) / 2),
        a = 1.42 + Math.sin(mt * 0.22) * 0.3,
        D = ui.portrait ? 5.0 : 4.2;
      cam.position.set(c.x + Math.sin(a) * D, c.y + 0.55, c.z + Math.cos(a) * D);
      cam.position.y = Math.max(cam.position.y, W.height(cam.position.x, cam.position.z) + 0.4);
      cam.lookAt(c.x, c.y + (ui.portrait ? -0.35 : -0.18), c.z);
      if (Math.abs(cam.fov - (ui.portrait ? 58 : 44)) > 0.1) {
        cam.fov = ui.portrait ? 58 : 44;
        cam.updateProjectionMatrix();
      }
      g.cam.p.copy(cam.position);
      g.cam.yaw = a + Math.PI;
      g.fxv.dof = [D + 3, 26, 1];
      for (const e of [t.owner, t.dog]) e.a.face.look = cam.position;
    }
    W.update(dt, g.me.pos);
    gfx.frame(menu ? g.team0.dog.pos : g.me.pos, dt, g.fxv);
    ui.frame(dt, g);
    if (!menu && (fr++ & 3) === 0) ui.drawMap(g, base);
    // keep it smooth: lower the resolution when frames run long, raise it again when there is headroom
    acc += dt;
    fN++;
    const tgt = cap ? 1 / 30 : 1 / 60;
    if (dt > tgt * 1.29) slow++;
    else if (dt < tgt * 1.07) fast++;
    if (acc > 1.4) {
      const n = slow + fast + 1,
        avg = acc / fN;
      if (slow / n > 0.3) {
        if (!cap && drops > 1 && avg > 0.03 && avg < 0.0365) {
          // 30 pictures a second no matter what: the phone saves its battery, so play nicely with that instead of blurring everything
          cap = 1;
          gfx.eco = Math.max(gfx.eco || 0, 1);
          gfx.scaleK = 0.8;
          gfx.resize();
        } else if (gfx.scaleK > 0.45) {
          drops++;
          gfx.scaleK = Math.max(0.45, gfx.scaleK * 0.8);
          gfx.resize();
        } else if (Q.mobile && gfx.eco < 2) {
          gfx.eco = 2;
          gfx.scaleK = 0.7;
          gfx.resize();
        }
        good = 0;
      } else if (slow / n < 0.03 && gfx.scaleK < 1 && ++good > 12) {
        good = 0;
        drops = 0;
        gfx.scaleK = Math.min(1, gfx.scaleK * 1.1);
        gfx.resize();
      }
      acc = slow = fast = fN = 0;
    }
  };
  const loop = n => {
    requestAnimationFrame(loop);
    if (document.hidden) {
      last = n;
      return;
    }
    const d = n - (loop.p || n);
    loop.p = n;
    if (d > 0 && d < 1000) gfx.fps = gfx.fps ? gfx.fps * 0.95 + (1000 / d) * 0.05 : 1000 / d;
    try {
      step(n);
    } catch (e) {
      if (!loop.er) {
        loop.er = 1;
        console.error(e);
        ui.err(e);
      }
    }
  };
  let rz = 0;
  addEventListener('resize', () => {
    clearTimeout(rz);
    rz = setTimeout(() => gfx.resize(), 110);
  });
  document.addEventListener('visibilitychange', () => {
    last = performance.now();
    if (audio.ctx) document.hidden ? audio.ctx.suspend() : audio.ctx.resume().catch(() => {});
  });
  bar.style.transform = 'scaleX(1)';
  g.update(0.016);
  window.__g = g;
  if (qs.get('manual'))
    import('./story.js').then(async s => {
      window.__story = { ...s, ...(await import('./data.js')) };
    });
  window.__ui = ui;
  window.__gfx = gfx;
  window.__step = step;
  if (!qs.get('manual')) requestAnimationFrame(loop);
  setTimeout(() => {
    ld.style.opacity = 0;
    setTimeout(() => ld.remove(), 500);
  }, 120);
  window.__ready = true;
  if (room) {
    // meet the others already while the newcomer types his name
    if (!back) pre = connect(room, { ...info(), look: 1 });
    else start(true);
    ui.who && ui.who(pre);
    const wt = setInterval(() => (menu && pre ? ui.who(pre) : clearInterval(wt)), 700);
  }
  // the phone can be gone any second after this
  document.addEventListener('visibilitychange', () => document.hidden && !menu && g.flush());
  addEventListener('pagehide', () => !menu && g.flush());
  if (qs.get('auto')) {
    L.r = qs.get('auto');
    start(!!room);
  }
})().catch(fail);
