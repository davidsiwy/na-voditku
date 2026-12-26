// Interface: touch sticks, buttons, labels in the world, shops, menu.
import * as T from 'three';
import { OWNERS, DOGMEN, REALDOGS } from './roster.js';
import { LEASHES } from './leash.js';
import { FINDS, FOOD, UPS, LEAGUE, GOAL, RAR, MISS } from './data.js';
import { fx, setSound, audio } from './audio.js';
import { findMesh } from './finds.js';
import { ITEMS, item } from './bits.js';
import { COUNTER } from './munice/data.js';
import { flatMat, Q } from './gfx.js';
import { uiq, kgs } from './uiq.js';
import { partyUi } from './party.js';
import { session } from './save.js';
import { BIZ, UPLOCK } from './story.js';
const $ = (h, p) => {
    const t = document.createElement('template');
    t.innerHTML = h.trim();
    const e = t.content.firstChild;
    if (p) p.append(e);
    return e;
  },
  esc = s => String(s).replace(/[<>&"]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' })[c]),
  clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const DOGS = [...DOGMEN, ...REALDOGS];
export class UI {
  constructor() {
    this.root = document.getElementById('ui');
    this.in = { tx: 0, ty: 0, x: 0, y: 0, m1: 0, edge1: false, x2: 0, y2: 0, run: false, act: false, dx: 0, dy: 0 };
    this.keys = {};
    this.labs = [];
    this.v = new T.Vector3();
    this.th = {};
    const r = this.root;
    this.lab = $('<div id=lab></div>', r);
    this.hud = $(
      `<div class=hide><div id=map><canvas width=184 height=184></canvas><i></i></div><div id=mon class=cut><span></span><small></small></div><div id=why></div><div id=mis class=cut></div><div id=top><button data-k=swap title="Prohodit role">🔄</button><button data-k=atlas title="Nálezy">📖</button><button data-k=menu title="Menu">☰</button></div><div id=st></div><div id=ghost class="stick on"><i></i></div><div id=ghost2 class="stick on hide"><i></i></div><div class=stick id=s1><i></i></div><div class=stick id=s2><i></i></div><div id=wp class="hide pt"><b></b><span></span><i></i></div><div id=pch></div><div id=lkh>Klikni do hry</div><div id=aim></div><div id=bts></div></div>`,
      r,
    );
    const q = s => this.hud.querySelector(s);
    this.map = q('#map canvas').getContext('2d');
    this.el = { mon: q('#mon'), why: q('#why'), mis: q('#mis'), st: q('#st'), s1: q('#s1'), s2: q('#s2'), gh: q('#ghost'), gh2: q('#ghost2'), wp: q('#wp'), bts: q('#bts') };
    q('#top').addEventListener('click', e => {
      const k = e.target.closest('button')?.dataset.k;
      if (k) {
        fx('klik');
        this[k + 'P']();
      }
    });
    this.pc = matchMedia('(hover: hover) and (pointer: fine)').matches;
    document.documentElement.classList.toggle('pc', this.pc);
    document.documentElement.classList.toggle('tch', !this.pc);
    q('#pch').innerHTML = '<b>WASD</b> chůze <b>Shift</b> běh <b>mezerník</b> skok <b>klik</b> akce, zbraň <b>pravej klik</b> vodítko, pes čich <b>kolečko</b> výběr zbraně <b>T</b> role <b>M</b> mapa <b>Tab</b> nálezy <b>Esc</b> pauza';
    q('#map').addEventListener('click', () => {
      fx('klik');
      this.mapP();
    });
    this.el.wp.addEventListener('click', () => {
      fx('klik');
      this.mapP();
    });
    this.qInit();
    this.pointers();
    this.keyboard();
    this.size();
    addEventListener('resize', () => this.size());
    this.bars();
  }
  size() {
    this.W = innerWidth;
    this.H = innerHeight;
    this.portrait = this.H > this.W;
    document.documentElement.classList.toggle('port', this.portrait);
    document.documentElement.classList.toggle('low', !this.portrait && this.H < 345);
    this.barCheck && this.barCheck();
    if (this.game) this.role(this.game.role);
  }
  // ---------- touch ----------
  pointers() {
    const c = document.getElementById('c'),
      I = this.in,
      P = (this.pt = new Map());
    const stick = (p, el, k) => {
      const dx = p.x - p.x0,
        dy = p.y - p.y0,
        d = Math.hypot(dx, dy),
        R = 52,
        f = Math.min(1, d / R);
      I['x' + k] = d ? (dx / d) * f : 0;
      I['y' + k] = d ? (-dy / d) * f : 0;
      el.querySelector('i').style.transform = `translate3d(${dx * Math.min(1, R / (d || 1))}px,${dy * Math.min(1, R / (d || 1))}px,0)`;
      const e = d > R * 1.12;
      el.classList.toggle('edge', e);
      return e;
    };
    const start = (p, el) => {
      p.x0 = p.x;
      p.y0 = p.y;
      el.style.left = p.x + 'px';
      el.style.top = p.y + 'px';
      el.classList.add('on');
      el.querySelector('i').style.transform = 'none';
      (el === this.el.s2 ? this.el.gh2 : this.el.gh).classList.add('hide');
    };
    c.addEventListener('pointerdown', e => {
      if (!this.game || this.game.paused) return;
      if (this.dl_) {
        e.preventDefault();
        if (e.pointerType === 'mouse') this.dlgEnd(e.button === 2 ? 0 : 1);
        else this.dlgEnd(-1);
        return;
      }
      const b = this.game.role === 'both';
      const p = { x: e.clientX, y: e.clientY, id: e.pointerId };
      if (e.pointerType === 'mouse') {
        e.preventDefault();
        if (this.pc && document.pointerLockElement !== c && !this.noLock) {
          this.lock();
          return;
        }
        const k = e.button === 2 ? (this.game.role === 'dog' ? 'snf' : 'leash') : e.button === 1 ? 'cink' : this.game.armOut() ? 'gun' : 'act';
        p.k = 'look';
        p.mouse = 1;
        p.act = k;
        this.press(k);
      } else if (e.clientX < this.W * (b ? 0.5 : 0.46) && ![...P.values()].some(o => o.k === 's1')) {
        p.k = 's1';
        start(p, this.el.s1);
      } else if (b && ![...P.values()].some(o => o.k === 's2')) {
        p.k = 's2';
        start(p, this.el.s2);
      } else {
        p.k = 'look';
        if (!b) this.lookStart(p, e);
      }
      P.set(e.pointerId, p);
      try {
        c.setPointerCapture(e.pointerId);
      } catch {}
      e.preventDefault();
    });
    addEventListener('pointermove', e => {
      if (document.pointerLockElement === c) {
        I.dx += e.movementX * 0.5;
        I.dy += e.movementY * 0.5;
        return;
      }
      const p = P.get(e.pointerId);
      if (!p) return;
      if (p.k === 'look' && p.sx !== undefined) return this.lookMove(p, e);
      const ox = p.x,
        oy = p.y;
      p.x = e.clientX;
      p.y = e.clientY;
      if (p.k === 'look') {
        I.dx += (p.x - ox) * (p.mouse ? 0.8 : 1.15);
        I.dy += (p.y - oy) * (p.mouse ? 0.8 : 1);
      } else if (p.k === 's1') {
        I.edge1 = stick(p, this.el.s1, '');
        I.m1 = Math.hypot(I.x, I.y);
        if (this.game?.role !== 'both') I.run = I.edge1;
      } else {
        I.run = stick(p, this.el.s2, '2');
      }
    });
    const end = e => {
      const p = P.get(e.pointerId);
      if (!p) return;
      P.delete(e.pointerId);
      if (p.act) this.release(p.act);
      if (p.k === 'look' && p.sx !== undefined) this.lookEnd();
      if (p.k === 's1') {
        I.x = I.y = I.m1 = 0;
        I.edge1 = false;
        if (this.game?.role !== 'both') I.run = false;
        this.el.s1.classList.remove('on');
      }
      if (p.k === 's2') {
        I.x2 = I.y2 = 0;
        I.run = false;
        this.el.s2.classList.remove('on');
      }
    };
    addEventListener('pointerup', end);
    addEventListener('pointercancel', end);
    addEventListener('contextmenu', e => e.preventDefault());
    let wt = 0;
    addEventListener(
      'wheel',
      e => {
        const g = this.game;
        if (!g || this.pn) return;
        if (g.role !== 'dog' && g.arm()) {
          if (performance.now() - wt < 140) return;
          wt = performance.now();
          g.armNext(Math.sign(e.deltaY));
        } else g.cam.zoom = clamp((g.cam.zoom || 1) * (1 + Math.sign(e.deltaY) * 0.08), 0.6, 2.2);
      },
      { passive: true },
    );
    document.addEventListener('pointerlockchange', () => {
      const on = document.pointerLockElement === c;
      document.documentElement.classList.toggle('lk', on);
      if (on) {
        this.wasL = 1;
        return;
      }
      for (const p of P.values()) if (p.act) this.release(p.act);
      P.clear();
      if (this.wasL && this.dl_) this.dlgEnd(0, 1);
      else if (this.wasL && !this.pn && this.game && !this.game.paused && !document.hidden) this.menuP();
      this.wasL = 0;
    });
    document.addEventListener('pointerlockerror', () => {
      this.lockN = (this.lockN || 0) + 1;
      if (this.lockN > 4) this.noLock = true;
    });
    // two thumbs on the screen are a stick and a button, never a pinch: Safari must not zoom the page
    for (const k of ['gesturestart', 'gesturechange', 'gestureend']) document.addEventListener(k, e => e.preventDefault(), { passive: false });
    document.addEventListener('dblclick', e => e.preventDefault(), { passive: false });
    for (const k of ['touchstart', 'touchmove']) document.addEventListener(k, e => e.touches.length > 1 && e.cancelable && e.preventDefault(), { passive: false, capture: true });
    this.zoomGuard();
    document.addEventListener(
      'touchmove',
      e => {
        if (!e.target.closest('.list,.tabs,#swipe') && !this.scrOn) e.preventDefault();
      },
      { passive: false },
    );
  }
  lock() {
    const c = document.getElementById('c');
    if (!this.pc || this.noLock || !this.game || this.game.paused || this.pn || document.pointerLockElement === c || !c.requestPointerLock) return;
    try {
      const q = c.requestPointerLock({ unadjustedMovement: true });
      q &&
        q.catch &&
        q.catch(e => {
          if (e.name !== 'NotSupportedError') return;
          try {
            const r = c.requestPointerLock();
            r && r.catch && r.catch(() => {});
          } catch {}
        });
    } catch {}
  }
  keyboard() {
    const M = { KeyE: 'act', Enter: 'act', KeyQ: 'cink', KeyF: 'leash', KeyR: 'need', KeyC: 'pee', KeyG: 'hod', KeyB: 'bark', KeyV: 'zbes', Space: 'jump', ShiftLeft: 'run', ShiftRight: 'run' };
    const upd = () => {
      const k = this.keys,
        I = this.in;
      const x = (k.KeyD || k.ArrowRight ? 1 : 0) - (k.KeyA || k.ArrowLeft ? 1 : 0),
        y = (k.KeyW || k.ArrowUp ? 1 : 0) - (k.KeyS || k.ArrowDown ? 1 : 0);
      if (this.game?.role === 'both') {
        I.x = (k.KeyD ? 1 : 0) - (k.KeyA ? 1 : 0);
        I.y = (k.KeyW ? 1 : 0) - (k.KeyS ? 1 : 0);
        I.x2 = (k.ArrowRight ? 1 : 0) - (k.ArrowLeft ? 1 : 0);
        I.y2 = (k.ArrowUp ? 1 : 0) - (k.ArrowDown ? 1 : 0);
      } else {
        I.x = x;
        I.y = y;
      }
      I.m1 = Math.hypot(I.x, I.y);
    };
    addEventListener('keydown', e => {
      if (e.target.tagName === 'INPUT') return;
      if (e.repeat) return;
      if (this.dl_) {
        e.preventDefault();
        if (['KeyE', 'Enter', 'Space'].includes(e.code)) this.dlgEnd(1);
        if (['KeyQ', 'Escape', 'KeyF'].includes(e.code)) this.dlgEnd(0);
        return;
      }
      this.keys[e.code] = 1;
      upd();
      if (e.code === 'Tab') {
        e.preventDefault();
        if (this.game) this.pn && this.pn._bag ? this.close(1) : this.atlasP();
      }
      if (e.code === 'KeyT' && this.game && !this.pn) this.swapP();
      if (/^Digit[1-5]$/.test(e.code) && this.game && !this.pn) this.game.armPick(+e.code[5] - 1);
      if (e.code === 'Escape') {
        if (this.pn) this.close();
        else if (this.game && !this.wasL) this.menuP();
      }
      if (e.code === 'KeyM' && this.game) this.mapP();
      let m = M[e.code];
      if (m === 'cink' && this.game?.role === 'dog') m = 'bark';
      if (m && this.game && !this.game.paused) {
        e.preventDefault();
        this.press(m);
      }
    });
    addEventListener('keyup', e => {
      delete this.keys[e.code];
      upd();
      let m = M[e.code];
      if (m === 'cink' && this.game?.role === 'dog') m = 'bark';
      if (m) this.release(m);
    });
    addEventListener('blur', () => {
      this.keys = {};
      upd();
      this.release('run');
      this.release('act');
      this.release('leash');
      this.release('gun');
    });
  }
  press(k) {
    const g = this.game;
    if (!g || g.paused || this.dl_) return;
    const t = g.team0,
      I = this.in;
    this.b?.[k]?.classList.add('dn');
    if (navigator.vibrate)
      try {
        navigator.vibrate(8);
      } catch {}
    if (k === 'run') I.run = true;
    if (k === 'act') {
      I.act = true;
      g.act();
    }
    if (k === 'need') {
      if (this.nk === 'pee') {
        g.peeStart(t.dog);
        t.dog.peeA = 2.4;
      } else g.strain ? g.strain(1) : g.poop(t.dog);
    }
    if (k === 'jump') {
      if (g.tug) I.act = true;
      else g.jump(g.role === 'owner' ? t.owner : t.dog);
    }
    if (k === 'zbes') g.frenzy(t.dog);
    if (k === 'snf') I.snf = true;
    if (k === 'cink') g.cink(t);
    if (k === 'bark') {
      if ((t.dog.zm || 0) >= 1 && !(t.dog.zt > 0)) g.frenzy(t.dog);
      else g.bark(t.dog);
      this.bk0 = performance.now();
    }
    if (k === 'pee') g.peeStart(t.dog);
    if (k === 'poop') g.poop(t.dog);
    if (k === 'gun') g.fireDown();
    if (k === 'hod') g.spinDown();
    if (k === 'leash') {
      this.lt = performance.now();
      this.ld = 1;
      this.lsp = 0;
    }
  }
  release(k) {
    const g = this.game;
    this.b?.[k]?.classList.remove('dn');
    if (!g) return;
    if (k === 'run') this.in.run = false;
    if (k === 'act') {
      this.in.act = false;
      if (g.actUp) {
        const f = g.actUp;
        g.actUp = null;
        f();
      }
    }
    if (k === 'need' && g.strain) g.strain(0); // the longer he holds, the farther it flies
    if (k === 'jump' && g.tug) this.in.act = false;
    if (k === 'snf') this.in.snf = false;
    if (k === 'bark') this.bk0 = 0;
    if (k === 'pee') g.team0 && g.role !== 'owner' && g.peeEnd(g.team0.dog);
    if (k === 'gun') g.fireUp();
    if (k === 'hod') g.spinUp();
    if (k === 'leash' && this.ld) {
      this.ld = 0;
      if (this.lsp) {
        this.lsp = 0;
        g.spinUp();
      } else if (!g.paused) {
        const t = g.team0;
        if (!t.on && t.owner.dist(t.dog) >= 3) g.cink(t);
        else g.toggle(t);
      }
    }
  }
  // if the page got zoomed anyway, put it back to normal size
  zoomGuard() {
    const V = window.visualViewport,
      m = document.querySelector('meta[name=viewport]');
    if (!V || !m) return;
    const c0 = m.content;
    let t = 0,
      n = 0;
    const back = () => {
      if (V.scale < 1.02) {
        n = 0;
        return;
      }
      m.content = `width=device-width,initial-scale=1,minimum-scale=1,maximum-scale=${(1 + (++n % 5) / 1e4).toFixed(4)},user-scalable=no,viewport-fit=cover`;
      setTimeout(() => {
        m.content = c0;
        scrollTo(0, scrollY);
        dispatchEvent(new Event('resize'));
      }, 90);
      clearTimeout(t);
      t = setTimeout(back, 700);
    };
    const look = () => {
      clearTimeout(t);
      t = setTimeout(back, 160);
    };
    V.addEventListener('resize', look);
    V.addEventListener('scroll', look);
  }
  // ---------- buttons per role ----------
  role(r) {
    const g = this.game;
    if (!g) return;
    const b = this.el.bts,
      T = !this.pc,
      py = this.portrait ? 26 : 0;
    b.innerHTML = '';
    b.className = r;
    this.b = {};
    this.el.gh2.classList.toggle('hide', r !== 'both');
    this.el.s2.classList.toggle('hide', r !== 'both');
    const KL = { act: 'E', run: 'SHIFT', bark: 'Q', leash: 'F', need: 'R', gun: 'klik', jump: 'MEZERNÍK' };
    const B = (k, e, s, x, y, z, cls = '') => {
      const el = $(`<button class="bt b_${k} ${cls}" style="right:calc(${x}px + var(--sar));bottom:calc(${y + py}px + var(--sab));--z:${z}px"><e>${e}</e><s>${s}</s><k>${KL[k] || ''}</k></button>`, b);
      let p = null;
      el.addEventListener('pointerdown', ev => {
        ev.preventDefault();
        ev.stopPropagation();
        try {
          el.setPointerCapture(ev.pointerId);
        } catch {}
        p = [ev.clientX, ev.clientY, 0];
        if (k === 'gun' && T) {
          p.st = 1;
          this.lookStart(p, ev);
          this.press(k);
          return;
        }
        // the throw button: tap throws, a swipe over it takes the next thing. Waits a moment only when there is a choice
        if (k === 'gun' && T && this.game.armMany && this.game.armMany()) {
          const q = p;
          q.x0 = ev.clientX;
          q.wait = setTimeout(() => {
            q.wait = 0;
            this.press(k);
          }, 110);
          return;
        }
        this.press(k);
      });
      // a finger that slides off a button turns the camera
      el.addEventListener('pointermove', ev => {
        if (!p || !T) return;
        if (p.st) return this.lookMove(p, ev);
        const dx = ev.clientX - p[0],
          dy = ev.clientY - p[1];
        p[2] += Math.hypot(dx, dy);
        p[0] = ev.clientX;
        p[1] = ev.clientY;
        if (p.wait && Math.abs(ev.clientX - p.x0) > 16) {
          clearTimeout(p.wait);
          p.wait = 0;
          p.sw = 1;
          this.game.armNext(Math.sign(ev.clientX - p.x0));
        }
        if (p.sw) return;
        if (p[2] > 14) {
          this.in.tx += dx;
          this.in.ty += dy;
        }
      });
      const up = () => {
        if (p && p.wait) {
          clearTimeout(p.wait);
          this.press(k);
        }
        if (p && p.st) {
          this.lookEnd();
        }
        p = null;
        this.release(k);
      };
      el.addEventListener('pointerup', up);
      el.addEventListener('pointercancel', up);
      this.b[k] = el;
      return el;
    };
    if (r === 'both') {
      const c = this.W / 2 - 30;
      B('act', '🍺', 'AKCE', c - 34, 16, 60);
      B('leash', '🪢', 'PUSTIT', c + 36, 18, 52);
      B('need', '💩', 'KADIT', c, 88, 46, 'hide');
    } else if (r === 'owner') {
      // The thumb lies on the trigger. Everything else is on one arc around it, about 95 points away, so it is reached by turning the
      // thumb, not by moving the hand, and there are at least 8 points of air between any two. What is needed most is the easiest:
      // action to the left, jump above it, the bottle on top, the clink at the edge. The same places in both skins
      B('cink', '🍻', 'CINK', T ? 14 : 18, T ? 144 : 18, T ? 56 : 66);
      B('leash', '🪢', 'PUSTIT', T ? 215 : 18, T ? 93 : 96, T ? 46 : 50);
      B('act', '🍺', 'NAPÍT SE', T ? 147 : 96, T ? 31 : 24, T ? 66 : 62);
      B('gun', '🔫', 'PAL', T ? 32 : 22, T ? 38 : 104, T ? 104 : 78, 'hide');
      if (T) B('jump', '\u2b06\ufe0e', 'SKOK', 139, 112, 56);
      if (!T) {
        B('jump', '🦘', 'SKOK', 0, 0, 0);
        B('run', '👟', 'BĚŽ', 0, 0, 0);
      }
    } else {
      // the same places as the owner has, so the thumb finds them in both skins
      B('gun', '🦷', 'KOUSEJ', T ? 32 : 22, T ? 38 : 104, T ? 104 : 78, 'hide');
      B('bark', '📢', 'HAF', T ? 14 : 18, T ? 144 : 18, T ? 56 : 66);
      B('jump', '\u2b06\ufe0e', 'SKOK', T ? 139 : 96, T ? 112 : 100, T ? 56 : 50);
      B('act', '🐾', 'KOPAT', T ? 147 : 96, T ? 31 : 24, T ? 66 : 62);
      B('need', '💩', 'KADIT', T ? 215 : 170, T ? 93 : 26, T ? 46 : 48, 'hide');
      if (!T) B('run', '🐾', 'BĚŽ', 0, 0, 0);
    }
  }
  act(a, o) {
    const b = this.b,
      g = this.game;
    if (!b || !b.act) return;
    if (this._gn !== !!o.gun) {
      this._gn = !!o.gun;
      document.documentElement.classList.toggle('gun', this._gn);
    }
    const set = (el, e, s) => {
        if (el._e !== e) el.children[0].textContent = el._e = e;
        if (el._s !== s) el.children[1].textContent = el._s = s;
      },
      cnt = (el, n) => {
        let q = el.querySelector('n');
        if (!q) q = $('<n></n>', el);
        if (n !== '') n = Math.ceil(n);
        if (q._n !== n) q.textContent = q._n = n;
      };
    const idle = !a || a.idle || ['NAPÍT SE', 'ČMUCHAT', 'ZDRHEJ!'].includes(a.n);
    if (a) set(b.act, a.i, a.n);
    b.act.classList.toggle('off', idle && !this.pc);
    b.act.classList.toggle('hl', !idle && !/^NAKRMIT|^POČŮRAT|^HOĎ/.test(a.n));
    if (b.leash) {
      const t = g.team0,
        far = !t.on && !o.leash;
      if (far && !b.cink) set(b.leash, '🍻', 'CINK');
      else set(b.leash, t.on ? '🪢' : '🔗', t.on ? 'PUSTIT' : 'PŘIPNOUT');
      b.leash.classList.toggle('hl', far && o.call);
      if (b.cink) {
        // on a phone only when it makes sense: he pulls, or he stands next to you without it
        const D = t.owner.dist(t.dog);
        if (!this.pc) {
          if (t.on && D > t.leash.L * 0.7) this.lsT = g.time + 1.6;
          b.leash.classList.toggle('hide', t.on ? g.time > (this.lsT || 0) : D > 3.2 || far);
        } else b.leash.classList.toggle('hide', far);
        const k = g.cinkani.stav();
        set(b.cink, k.i, k.n);
        b.cink.classList.toggle('off', !!k.off);
        b.cink.classList.toggle('hl', !!k.hl);
        if (b.cink._p !== k.p) b.cink.style.setProperty('--pivo', (b.cink._p = k.p) + '%');
      }
    }
    const d = g.team0.dog;
    if (b.need) {
      const k = d.poo > 0.55 || (d.poo > 0.12 && g.wantPoo()) ? 'poo' : d.pee > 0.92 && !(g.actK && g.actK.pee) ? 'pee' : null;
      b.need.classList.toggle('hide', !k && !d.peeing && !d.str);
      if (k) set(b.need, k === 'poo' ? (g.gutIcon ? g.gutIcon(d) : '💩') : '💦', k === 'poo' ? 'KADIT' : 'ČŮRAT');
      this.nk = k;
    }
    if (b.bark) {
      const z = (d.zm || 0) >= 1;
      set(b.bark, z ? '⚡' : '📢', z ? 'ZBĚSILOST' : g.pov?.(d).haf || 'HAF'); // povahy: every dog has his own bark
      b.bark.classList.toggle('hl', z);
    }
    if (b.gun) {
      b.gun.classList.toggle('hide', !o.gun);
      if (o.gun) {
        set(b.gun, o.gun.i, o.gun.n);
        if (o.gun.c !== undefined || b.gun.querySelector('n')) cnt(b.gun, o.gun.c ?? '');
        b.gun.classList.toggle('off', !!o.gun.off && !this.pc);
      }
    }
  }
  stats(m, t, g) {
    // only what is running out
    this.bagHud();
    const S = [],
      d = t.dog,
      add = (e, v, c) => S.push(`<div class="m hot">${e}<u><i style="transform:scaleX(${clamp(v).toFixed(2)});background:${c}"></i></u></div>`);
    if (g.role !== 'owner' && d.tired > 0.5) add('👅', 1 - d.tired, '#ff7f9a');
    if (g.pov && g.pov(d).id === 'zblebe' && d.drunk >= 0.06) S.push(`<div class="m prom">🥴 ${(d.drunk * 5).toFixed(1).replace('.', ',')} ‰</div>`); // povahy
    if (d.zt > 0) add('⚡', d.zt / 9, '#ff5a24');
    const h = S.join('');
    if (h !== this._st) this.el.st.innerHTML = this._st = h;
  }
  nose() {}
  // ---------- the right thumb: drags the view ----------
  lookStart(p, e) {
    p.sx = p.lx = e.clientX;
    p.ly = e.clientY;
  }
  lookMove(p, e) {
    // every little step the screen has seen, not only the last one of the frame
    this.in.tx += e.clientX - p.lx;
    this.in.ty += e.clientY - p.ly;
    p.lx = e.clientX;
    p.ly = e.clientY;
  }
  lookEnd() {}
  // ---------- texts ----------
  money(v, n, why) {
    const m = this.el.mon;
    m.children[0].textContent = v.toLocaleString('cs-CZ') + ' Kč';
    this.bagHud();
    if (n) {
      m.classList.remove('up');
      void m.offsetWidth;
      m.classList.add('up');
      if (why) {
        const s = $(`<span>${esc(why)} <b>${n > 0 ? '+' : ''}${n}</b></span>`, this.el.why);
        setTimeout(() => s.remove(), 2000);
        while (this.el.why.children.length > 3) this.el.why.firstChild.remove();
      }
    }
  }
  bagHud() {
    const g = this.game,
      t = g && g.team0,
      s = this.el.mon.children[1];
    if (!t) {
      s.textContent = '';
      return;
    }
    const n = t.bag.length,
      c = g.bagCap(t),
      x = n ? `🎒 ${n}/${c} ${g.bagSum(t).toLocaleString('cs-CZ')} Kč` : '';
    if (s._t !== x) s.textContent = s._t = x;
    s.classList.toggle('full', n >= c);
  }
  power(k) {
    if (k === null) {
      this.pw && this.pw.remove();
      this.pw = null;
      return;
    }
    if (!this.pw) this.pw = $('<div id=pow><b>PUSŤ!</b><u><i></i></u></div>', this.root);
    this.pw.querySelector('i').style.transform = `scaleX(${k.toFixed(3)})`;
    this.pw.classList.toggle('max', k > 0.82);
  }
  hej(p) {
    const b = this.b && this.b.act;
    if (p === null || !b) {
      this.hj && this.hj.remove();
      this.hj = null;
      return;
    }
    if (!this.hj || this.hj.parentNode !== b) {
      this.hj && this.hj.remove();
      this.hj = $('<div class=hej></div>', b);
    }
    this.hj.style.transform = `scale(${(1 + (1 - p) * 0.75).toFixed(3)})`;
    this.hj.style.borderColor = Math.min(p, 1 - p) < 0.2 ? '#7fe06b' : '#ffb01f';
  }
  mission(t, p, s) {
    t = ''; // no more orders on the screen: the game is about what bursts out of the ground
    const m = this.el.mis;
    clearTimeout(this.miT);
    this.miT = setTimeout(() => m.classList.add('gone'), 7000);
    m.className = 'cut';
    m.classList.toggle('hide', !t);
    m.innerHTML = esc(t) + (s ? ` <b>${s}</b>` : '');
    m.style.animation = 'none';
    void m.offsetWidth;
    m.style.animation = '';
  }
  done(r) {
    return;
    const m = this.el.mis;
    m.className = 'cut ok';
    m.textContent = 'Hotovo!' + (r ? ` +${r} Kč` : '');
    m.style.animation = 'none';
    void m.offsetWidth;
    m.style.animation = '';
  }
  toast(t) {
    this.to && this.to.remove();
    const e = (this.to = $(`<div id=toast class="cut"><div class=pp>${esc(t)}</div></div>`, this.root));
    clearTimeout(this.tt);
    this.tt = setTimeout(() => e.remove(), 2400);
  }
  bubble(e, t, o = {}) {
    const old = this.labs.find(l => l.e === e && l.b);
    if (old) {
      if (old.pri && !o.force) return;
      old.el.remove();
      this.labs.splice(this.labs.indexOf(old), 1);
    }
    const bs = this.labs.filter(l => l.b);
    if (bs.length > 5) {
      const l = bs[0];
      l.el.remove();
      this.labs.splice(this.labs.indexOf(l), 1);
    }
    const el = $(`<div class="bub${o.q ? ' q' : ''}"><span>${esc(t)}</span></div>`, this.lab);
    this.labs.push({ el, e, b: 1, t: o.q ? 0.9 : Math.max(1.5 + t.length * 0.055, (o.dur || 0) + 0.4), pri: o.force, w: el.offsetWidth, h: el.offsetHeight });
  }
  pop(t, p, c = '#fff') {
    const ps = this.labs.filter(l => !l.b);
    if (ps.length > 7) {
      ps[0].el.remove();
      this.labs.splice(this.labs.indexOf(ps[0]), 1);
    }
    const el = $(`<div class=pop style="color:${c}"><span>${esc(t)}</span></div>`, this.lab);
    this.labs.push({ el, p: new T.Vector3(p.x, p.y, p.z), t: 1.15, w: el.offsetWidth, h: 20 });
  }
  labels(dt, cam) {
    const v = this.v,
      W = this.W,
      H = this.H,
      hd = (this._hd ||= new T.Vector3());
    for (let i = this.labs.length - 1; i >= 0; i--) {
      const l = this.labs[i];
      l.t -= dt;
      const dead = l.t <= 0 || (l.e && !l.e.a);
      if (dead) {
        l.el.remove();
        this.labs.splice(i, 1);
        continue;
      }
      if (l.e) l.e.a.headTop(v);
      else v.copy(l.p);
      const d = v.distanceTo(cam.position);
      v.project(cam);
      const off = v.z > 1 || Math.abs(v.x) > (l.b ? 1 : 1.25) || Math.abs(v.y) > 1.35;
      if (off !== l.off) {
        l.off = off;
        l.el.style.visibility = off ? 'hidden' : '';
      }
      if (!off) {
        const s = l.b ? clamp(7 / d, 0.62, 1) : clamp(8 / d, 0.6, 1.1);
        const x = clamp((v.x * 0.5 + 0.5) * W, l.w * 0.5 + 4, W - l.w * 0.5 - 4),
          y = Math.max(l.h + (l.b ? 78 : 8), (-v.y * 0.5 + 0.5) * H); // speech never covers what is written at the top
        l.el.style.transform = `translate3d(${(x - l.w / 2).toFixed(1)}px,${(y - l.h - 6).toFixed(1)}px,0) scale(${s.toFixed(2)})`;
      }
    }
  }
  err(e) {
    if (this.er) return;
    const d = (this.er = $(
      `<div id=err>${esc(
        'CHYBA (vyfoť mi to): ' +
          (e.message || e) +
          '\n' +
          String(e.stack || '')
            .split('\n')
            .slice(0, 4)
            .join('\n')
            .replace(/https?:\/\/[^\s)]*\//g, ''),
      )}</div>`,
      this.root,
    ));
    d.onclick = () => d.remove();
  }
  names(g) {
    const M = (this.nms ||= new Map()),
      v = this.v,
      cam = this.gfx.cam;
    for (const [e, el] of M)
      if (!e.a || !g.net || !g.ents.includes(e)) {
        el.remove();
        M.delete(e);
      }
    if (!g.net) return;
    for (const e of g.ents) {
      const n = g.nameOf(e);
      let el = M.get(e);
      if (!n) {
        if (el) {
          el.remove();
          M.delete(e);
        }
        continue;
      }
      if (!el) {
        el = $('<div class=nm></div>', this.lab);
        M.set(e, el);
      }
      if (el._t !== n) el.textContent = el._t = n;
      e.a.headTop(v);
      v.y += 0.1;
      const d = v.distanceTo(cam.position);
      v.project(cam);
      const off = v.z > 1 || Math.abs(v.x) > 1.1 || Math.abs(v.y) > 1.1 || d > 80;
      el.style.visibility = off ? 'hidden' : '';
      if (!off) el.style.transform = `translate3d(${((v.x * 0.5 + 0.5) * this.W).toFixed(1)}px,${((-v.y * 0.5 + 0.5) * this.H).toFixed(1)}px,0) translate(-50%,-100%) scale(${clamp(9 / d, 0.7, 1).toFixed(2)})`;
    }
  }
  tug(g) {
    this.tg && this.tg.remove();
    this.tg = null;
    if (g) {
      this.tg = $(`<div id=tug><p>${g.foe ? 'PŘETAHUJ! Drž a pouštěj' : 'DRŽ A POUŠTĚJ, ať je vodítko v zeleným'}</p><div class=b><div class=z></div><div class=n></div></div><div class=p><i></i></div></div>`, this.root);
      const t = this.tg;
      this.tq = { z: t.querySelector('.z'), n: t.querySelector('.n'), p: t.querySelector('.p i'), w: t.querySelector('.b').clientWidth };
    }
  }
  count(n) {
    this.cn && this.cn.remove();
    this.cn = $(`<div id=cnt><span>${n}</span></div>`, this.root);
    const c = this.cn;
    setTimeout(() => c.remove(), 820);
  }
  duel(D, b) {
    this.dl && this.dl.remove();
    this.dl = null;
    document.documentElement.classList.toggle('duel', !!D);
    if (D) {
      const n = { eat: ['Snědeno', 'Ťukej ŽER co nejrychlejc!'], sumo: ['U kraje', 'Vytlač ho z kruhu. Rozjeď se a narvi to do něj!'], race: ['Do hospody', 'Kdo je dřív v hospodě, bere ji!'] }[D.kind];
      this.dl = $(`<div id=duel><div>${D.kind === 'sumo' ? esc(b.name) : 'TY'}<u><i style="transform:scaleX(0)"></i></u></div><div>${D.kind === 'sumo' ? 'TY' : esc(b.name)}<u><i style="transform:scaleX(0)"></i></u></div></div>`, this.root);
      this.toast(n[1]);
    }
  }
  duelBar(a, b) {
    if (!this.dl) return;
    const i = this.dl.querySelectorAll('i');
    i[0].style.transform = `scaleX(${clamp(a).toFixed(3)})`;
    i[1].style.transform = `scaleX(${clamp(b).toFixed(3)})`;
  }
  find(f, v, nw, S = {}) {
    this.fc && this.fc.remove();
    const c = (this.fc = $(
      `<div id=find><div class="in cut${S.gold ? ' gold' : ''}"><img src="${this.thumb((S.gold ? 'z:' : 'f:') + f[0])}">${nw ? '<em>NOVÝ</em>' : S.rec ? '<em>REKORD</em>' : ''}<div class=t style="background:${S.gold ? '#ffc531' : RAR[f[3]][1]}">${S.gold ? 'zlatá verze' : RAR[f[3]][0]}</div><h3>${esc(f[1])}</h3><p>${esc(f[7])}</p><b>${v.toLocaleString('cs-CZ')} Kč</b>${S.kg ? `<s>${kgs(S.kg)}</s>` : ''}</div></div>`,
      this.root,
    ));
    setTimeout(() => c.remove(), 3300);
  }
  tag(b, n) {
    const c = $(
      `<div id=find><div class="in cut"><div style="font-size:74px;line-height:1;margin-top:-34px">🏅</div><h3>${esc(b.name)} poražen</h3><p>Zlatá známka ${n} ze 3. ${n < 3 ? 'Ještě to neber osobně, zbytek čeká.' : 'Teď už jen peníze a hospoda je tvoje.'}</p></div></div>`,
      this.root,
    );
    setTimeout(() => c.remove(), 4200);
  }
  win(t) {
    this.panel(
      'Hospoda je tvoje!',
      `<div style="text-align:center;padding:14px 10px"><div style="font-size:84px">🍻</div><p style="font-size:18px;line-height:1.3;margin:10px 0">Pivo máš od teď navždy zdarma.<br>Pes má vlastní barovou stoličku.<br>Lahváče u vchodu nejsou uklizený, ale to nejsou nikdy.</p></div>`,
      ['Na zdraví', () => this.close()],
    );
  }
  // ---------- item pictures rendered from the real models ----------
  thumb(k) {
    if (this.th[k]) return this.th[k];
    const [a, id] = k.split(':');
    let m;
    if (a === 'f' || a === 'z')
      m = findMesh(
        FINDS.find(f => f[0] === id),
        a === 'z',
      );
    else m = item(id);
    return (this.th[k] = this.gfx.thumb(m));
  }
  // ---------- panels ----------
  close(lk) {
    if (this.pn) {
      const D = this.pn._dlg;
      this.pn.remove();
      this.pn = null;
      if (D) {
        this.dl_ = null;
        this.game.dlg = null;
        this.game.snap = 1;
        document.documentElement.classList.remove('dlg');
      }
      if (this.pc && this.game && !this.game.paused) this.lock();
    }
  }
  panel(t, body, foot, tabs) {
    if (this.dl_) this.close();
    if (this.pn) {
      this.pn.remove();
      this.pn = null;
    }
    this.wasL = 0;
    if (document.pointerLockElement) document.exitPointerLock();
    const g = this.game;
    const p = (this.pn = $(
      `<div class=pan><div class=box><header><span>${esc(t)}</span><small>${g && g.team0 ? g.team0.money.toLocaleString('cs-CZ') + ' Kč' : ''}</small><button data-x>✕</button></header>${tabs ? '<div class=tabs></div>' : ''}<div class=list>${body}</div></div></div>`,
      this.root,
    ));
    p.addEventListener('pointerdown', e => {
      if (e.target === p) this.close();
    });
    p.querySelector('[data-x]').onclick = () => {
      fx('klik');
      this.close();
    };
    if (foot) {
      const b = $(`<button class="go ok" style="justify-self:center;margin:4px 0 8px;padding:14px 34px 11px;font-size:19px">${foot[0]}</button>`, p.querySelector('.list'));
      b.onclick = foot[1];
    }
    return p;
  }
  shop(g, where) {
    const T_ = { food: 'Žrádlo', leash: 'Vodítka', up: 'Vylepšení', sell: 'Prodat', biz: 'Koupit krám' },
      tabs = where === 'hospoda' ? ['food', 'sell', 'biz'] : where === 'voditka' ? ['leash', 'up', 'sell', 'biz'] : ['food', 'sell', 'up', 'biz'];
    g.shopW = where;
    let cur = this.lastTab && tabs.includes(this.lastTab) ? this.lastTab : tabs[0];
    const p = this.panel({ hospoda: 'Hospoda Parukářka', voditka: 'Vodítka a výzbroj', parky: 'Párky u Milana', parky2: 'Párky u louky' }[where] || 'Krám', '', null, 1);
    const tb = p.querySelector('.tabs'),
      li = p.querySelector('.list'),
      t = g.team0;
    const go = (txt, k, id, c = '') => `<button class="go ${c}" data-b="${k}" data-i="${id}">${txt}</button>`,
      row = (im, h, d, b) => `<div class=it>${im}<div><h4>${esc(h)}</h4><p>${esc(d)}</p></div>${b}</div>`,
      img = k => `<img src="${this.thumb(k)}" alt="">`,
      em = e => `<e>${e}</e>`,
      no = c => (t.money < c ? 'no' : ''),
      lk = l => go('🔒 level ' + l, 'x', '', 'no');
    const draw = () => {
      p.querySelector('header small').textContent = t.money.toLocaleString('cs-CZ') + ' Kč';
      tb.innerHTML = tabs.map(k => `<button data-t=${k} class="${k === cur ? 'on' : ''}">${T_[k]}${k === 'sell' && t.bag.length ? ' (' + t.bag.length + ')' : ''}</button>`).join('');
      let h = '';
      if (cur === 'food')
        h = (COUNTER[where] ? COUNTER[where].map(k => FOOD.find(f => f.id === k)).filter(f => !g.sold || !g.sold(f.id)) : FOOD).map(f =>
          row(
            f.id === 'pivo' ? em('🍺') : f.id === 'kafe' ? em('☕') : img('i:' + ({ psipivo: 'miska', rizek: 'steak' }[f.id] || f.id)),
            f.n + (t.inv[f.id] ? ` (máš ${t.inv[f.id]})` : ''),
            f.t,
            go(g.foodP(f) + ' Kč', 'food', f.id, no(g.foodP(f))),
          ),
        ).join('');
      if (cur === 'leash')
        h = Object.entries(LEASHES)
          .map(([k, l]) =>
            row(
              em({ klasika: '🦮', flexi: '🧵', guma: '🪀', buty: '🌭', svetylka: '🎄', hadice: '🍺', kotva: '⚓', bluetooth: '📶', papir: '🧻' }[k]),
              l.name,
              `${l.txt} Dosah ${String(l.len).replace('.', ',')} m.`,
              t.lt === k ? go('Mám', 'x', k, 'ok') : (t.own || { klasika: 1 })[k] ? go('Vzít', 'leash', k) : g.lock('leash', k) ? lk(g.lock('leash', k)) : go(l.price + ' Kč', 'leash', k, no(l.price)),
            ),
          )
          .join('');
      if (cur === 'up')
        h = UPS.map(u => {
          const n = t.ups[u.id] || 0;
          return row(
            em({ cumak: '👃', drapy: '🐾', plice: '🫁', tuplak: '🍻', boty: '👟', batoh: '🎒' }[u.id]),
            u.n + (n ? ` ${n}/${u.p.length}` : ''),
            u.t,
            n >= u.p.length ? go('Max', 'x', '', 'ok') : g.lvl < (UPLOCK[n] || 1) ? lk(UPLOCK[n]) : go(u.p[n] + ' Kč', 'up', u.id, no(u.p[n])),
          );
        }).join('');
      if (cur === 'sell') {
        const ct = g.cut(),
          s = Math.round(g.bagSum(t) * (1 - ct));
        h = t.bag.length
          ? `<div style="text-align:center">${go(`Prodat všechno za ${s.toLocaleString('cs-CZ')} Kč`, 'sell', '', 'ok')}${ct ? `<p class=nt>${Math.round(ct * 100)} % jde ${esc(g.cutName3())}. Stojí tu jeho stromy.</p>` : ''}</div>` +
            t.bag
              .slice()
              .reverse()
              .map(b => {
                const f = FINDS.find(x => x[0] === b[0]);
                return row(img('f:' + b[0]), (b[2] ? '✨ Zlatá verze: ' : '') + f[1], f[7], `<b>${b[1]} Kč</b>`);
              })
              .join('')
          : '<p style="text-align:center;padding:26px 10px;font-size:16px;line-height:1.35">Nic nemáš.<br>Pusť psa čmuchat, vykopej něco a zatáhni.</p>';
      }
      if (cur === 'biz') {
        const b = BIZ.find(z => z.id === where);
        h =
          `<div style="text-align:center;padding:4px 6px 10px"><div style="font-size:54px;line-height:1.1">${b.i}</div><p style="font-size:15.5px;line-height:1.32;margin:6px 0 4px">${t.q.biz[b.id] ? 'Je to tvoje. Žrádlo tady máš za půlku.' : 'Kup to a vydělává to samo, i když spíš. Žrádlo tu pak máš za půlku.'}</p></div>` +
          this.bizRow(b, g, (txt, k, id, c) => go(txt, k, id, c)) +
          (b.tags && !t.q.biz[b.id] ? `<p class=nt>Na hospodu máš ${Math.min(100, Math.floor((t.money / b.p) * 100))} % peněz.</p>` : '');
      }
      li.innerHTML = h;
    };
    tb.onclick = e => {
      const k = e.target.closest('button')?.dataset.t;
      if (k) {
        this.lastTab = cur = k;
        fx('klik');
        draw();
        li.scrollTop = 0;
      }
    };
    li.onclick = e => {
      const b = e.target.closest('[data-b]');
      if (b && b.dataset.b !== 'x') {
        const y = li.scrollTop;
        g.buy(b.dataset.b, b.dataset.i);
        if (this.pn === p) {
          draw();
          li.scrollTop = y;
        }
      }
    };
    draw();
  }
  league(g) {
    const t = g.team0,
      w = t.lg || 0;
    let bet = 50;
    const p = this.panel('Psí liga', '', null);
    const li = p.querySelector('.list'),
      draw = () => {
        li.innerHTML =
          `<div style="text-align:center;font-size:15px;line-height:1.3">Přetahovaná o buřta. Kdo přetáhne, bere dvojnásobek sázky a prémii.<div style="display:flex;gap:7px;justify-content:center;margin:10px 0 2px">${[20, 50, 100, 250].map(b => `<button class="go ${b === bet ? 'ok' : t.money < b ? 'no' : ''}" data-s=${b}>${b} Kč</button>`).join('')}</div></div>` +
          LEAGUE.map(
            (l, i) =>
              `<div class=it style="${i > w ? 'opacity:.45' : ''}"><e>${i < w ? '🏆' : i === w ? '🐶' : '🔒'}</e><div><h4>${i + 1}. ${esc(l[1])}</h4><p>Prémie ${l[2]} Kč${i > w ? ', nejdřív poraz předchozího' : ''}</p></div>${i <= w ? `<button class="go ${t.money < bet ? 'no' : ''}" data-l=${i}>Zápas</button>` : ''}</div>`,
          ).join('') +
          this.bizRow(
            BIZ.find(z => z.id === 'liga'),
            g,
            (txt, k, id, c) => `<button class="go ${c}" data-b=${k}>${txt}</button>`,
          );
      };
    li.onclick = e => {
      const s = e.target.closest('[data-s]'),
        l = e.target.closest('[data-l]');
      if (s) {
        bet = +s.dataset.s;
        fx('klik');
        draw();
      }
      if (l) {
        if (t.money < bet) return this.toast('Na sázku nemáš');
        this.close();
        g.league(+l.dataset.l, bet);
      }
      if (e.target.closest('[data-b=biz]')) {
        g.buy('biz', 'liga');
        if (this.pn === p) draw();
      }
    };
    draw();
  }
  swapP() {
    const g = this.game;
    if (!g || g.paused || g.duel || g.tug) return;
    if (g.net && g.mateUp()) {
      g.send({ k: 'ev', t: 'swap' });
      this.toast('Ptám se partnera na výměnu');
      return;
    }
    g.setRole({ owner: 'dog', dog: 'both', both: 'owner' }[g.role]);
    g.snap = 0;
    this.toast({ owner: 'Teď jsi páníček, pes je robot', dog: 'Teď jsi pes, páníček je robot', both: 'Hraješ oba. Levej palec páníček, pravej pes' }[g.role]);
    if (g.net) {
      g.info.r = g.role;
      g.net.setMe(g.info);
    }
    g.qT = null;
  }
  askSwap(n) {
    const p = this.panel('Výměna rolí', `<p style="text-align:center;font-size:18px;padding:12px">${esc(n)} si chce prohodit role.</p>`, [
      'Jasně',
      () => {
        this.close();
        this.game.send({ k: 'ev', t: 'swapok', r: this.game.role });
        this.game.swapSeats();
      },
    ]);
    return p;
  }
  menuP() {
    const g = this.game,
      on = audio.on;
    const p = this.panel(
      'Pauza na pivo',
      `<div class=tls><button data-a=mlog><i>📖</i>Deník</button><button data-a=mmap><i>🗺️</i>Mapa</button><button data-a=mswap><i>🔄</i>${{ owner: 'Hrát za psa', dog: 'Hrát oba', both: 'Hrát páníčka' }[g.role]}</button></div><div class=it><e>👥</e><div><h4>${g.net ? 'Parta ' + esc(g.net.room) : 'Hrát s kámošema'}</h4><p>${g.net ? (g.net.peers.size ? 'S tebou: ' + [...g.net.peers.values()].map(p => esc(p.me.n)).join(', ') : 'Zatím nikdo') : 'Až 6 lidí přes odkaz nebo QR kód'}</p></div><button class="go ok" data-a=inv>${g.net ? 'Ukázat kód' : 'Pozvat'}</button></div>${this.barOn ? '<div class=it><e>👆</e><div><h4>Lišta prohlížeče</h4><p>Zmizí a hra bude přes celej displej</p></div><button class="go ok" data-a=bar>Schovat</button></div>' : ''}<div class=it><e>${on ? '🔊' : '🔇'}</e><div><h4>Zvuk</h4></div><button class="go ${on ? 'ok' : 'no'}" data-a=snd>${on ? 'Zapnutej' : 'Vypnutej'}</button></div><div class=it><e>🌇</e><div><h4>Denní doba</h4></div><div style="display:flex;gap:6px">${[
        ['rano', '🌅'],
        ['den', '☀️'],
        ['zlata', '🌇'],
        ['noc', '🌙'],
      ]
        .map(([k, e]) => `<button class="go ${this.gfx.tod === k ? 'ok' : ''}" data-d=${k} style="padding:9px 12px">${e}</button>`)
        .join(
          '',
        )}</div></div><div class=it><e>👕</e><div><h4>Převlíct</h4><p>Outfity páníčka a psa</p></div><div style="display:flex;gap:6px"><button class=go data-a=oo>🧍</button><button class=go data-a=od>🐕</button></div></div><div class=it><e>🏠</e><div><h4>Zpátky na začátek louky</h4></div><button class=go data-a=home>Šup</button></div>${this.alone || !matchMedia('(pointer:coarse)').matches ? '' : '<div class=it><e>📲</e><div><h4>Hra na plochu</h4><p>Ikona a žádná lišta</p></div><button class=go data-a=plocha>Jak?</button></div>'}${g.net ? '' : '<div class=it><e>📦</e><div><h4>Přenést hru</h4><p>Pokračuj na jiným zařízení</p></div><button class=go data-a=move>Odkaz</button></div>'}<div class=it><e>🚪</e><div><h4>Hlavní menu</h4><p>Hra se ukládá sama</p></div><button class=go data-a=quit>Odejít</button></div><p style="font-size:12px;text-align:center;font-weight:700;margin:4px 8px 0">Výkon: ${Math.round(this.gfx.fps || 0)} fps, rozlišení ${Math.round((this.gfx.scaleK || 1) * 100)} %, kvalita ${Q.tier ?? Q.t ?? Q.l ?? '?'}, verze ${__VER__}</p><p style="font-size:11px;line-height:1.35;opacity:.7;text-align:center;font-weight:600;margin:6px 8px">Mapa © přispěvatelé OpenStreetMap (ODbL). Terén, výšky a ortofoto © ČÚZK (CC BY 4.0), upraveno. Pohyby postav Microsoft Rocketbox (MIT). Zvuky z Freesound (CC0) přes ESC-50. Písmo Grandstander (OFL). Engine three.js. Postavy, psi a příběhy jsou kreslená nadsázka.</p>`,
    );
    p.querySelector('.list').onclick = e => {
      const a = e.target.closest('[data-a]')?.dataset.a,
        d = e.target.closest('[data-d]')?.dataset.d;
      if (d) {
        this.onTime(d);
        this.menuP();
      }
      if (a === 'snd') {
        setSound(!on);
        this.menuP();
      }
      if (a === 'inv') this.invite();
      if (a === 'bar') {
        this.close();
        this.barShow ? this.barShow() : this.goFull && this.goFull();
      }
      if (a === 'plocha') this.plochaP();
      if (a === 'move') this.moveP();
      if (a === 'mlog') {
        this.close(1);
        this.atlasP();
        return;
      }
      if (a === 'mmap') {
        this.close(1);
        this.mapP();
        return;
      }
      if (a === 'mswap') {
        this.close();
        this.swapP();
        return;
      }
      if (a === 'home') {
        this.close();
        g.place(g.team0);
        g.snap = 1;
      }
      if (a === 'quit') {
        g.net && g.leaveParty();
        g.flush();
        session.set('navoditkuG', null);
        setTimeout(() => (location.href = location.pathname), 250);
      }
      if (a === 'oo' || a === 'od') {
        const t = g.team0,
          k = a === 'oo' ? 'ol' : 'dl';
        t[k]++;
        g.recast(t);
        if (g.net) {
          g.info[k] = t[k];
          g.net.setMe(g.info);
        }
        fx('svist');
      }
    };
  }
  party(g) {
    this.lobDraw && this.lobDraw();
  }
  // ---------- map ----------
  drawMap(g) {
    const c = this.map,
      m = g.me,
      I = g.W, // picture and size of the island we are on
      S = 184,
      z = 1.05,
      W2 = 92;
    c.save();
    c.clearRect(0, 0, S, S);
    c.beginPath();
    c.arc(W2, W2, W2, 0, 7);
    c.clip();
    c.fillStyle = '#9cbb62';
    c.fillRect(0, 0, S, S);
    c.translate(W2, W2);
    c.rotate(g.cam.yaw - Math.PI);
    c.scale(z, z);
    c.translate(-m.pos.x, -m.pos.z);
    if (I.base) c.drawImage(I.base, I.x0, I.z0, I.w, I.d);
    const dot = (x, y, r, f, s) => {
      c.beginPath();
      c.arc(x, y, r, 0, 7);
      c.fillStyle = f;
      c.fill();
      if (s) {
        c.lineWidth = 1.6;
        c.strokeStyle = s;
        c.stroke();
      }
    };
    for (const k of g.poops) dot(k.pos.x, k.pos.z, 2.2, '#6b3f1a');
    if (0) for (const k of g.terrDots()) dot(k.x, k.z, 3, k.c, '#24150d'); // munice: ribbons on trees
    for (const n of g.npcs) {
      if (n.type === 'fet') dot(n.pos.x, n.pos.z, 3.4, '#7be04a', '#24150d');
    }
    {
      const ic = (x, y, t, s) => {
        let dx = x - m.pos.x,
          dz = y - m.pos.z;
        c.save();
        c.translate(x, y);
        c.rotate(-(g.cam.yaw - Math.PI));
        c.font = s + 'px system-ui';
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillText(t, 0, 0);
        c.restore();
      };
      // the lairs: whoever is near is on the map, the nearest three look in over its edge
      const L = g.cile ? g.cile(m.pos) : [];
      let kraj = 0;
      for (const p of L) {
        let dx = p.x - m.pos.x,
          dz = p.z - m.pos.z;
        const d = Math.hypot(dx, dz),
          R = 72 / z;
        if (d > R) {
          if (!p.doma && ++kraj > 3) continue;
          dx *= R / d;
          dz *= R / d;
        }
        dot(m.pos.x + dx, m.pos.z + dz, d > R ? 15 : 17, p.c, d > R ? '#24150d' : '#fff');
        ic(m.pos.x + dx, m.pos.z + dz, p.i, d > R ? 21 : 25);
      }
    }
    for (const t of g.teams) for (const e of [t.owner, t.dog]) dot(e.pos.x, e.pos.z, e === m ? 5 : 4, t === g.team0 ? (e.kind === 'dog' ? '#ff7f3a' : '#fff') : '#58c8ff', '#24150d');
    const gw = g.way && g.way();
    if (gw) {
      let dx = gw.x - m.pos.x,
        dz = gw.z - m.pos.z;
      const d = Math.hypot(dx, dz),
        R = 78 / z;
      if (d > R) {
        dx *= R / d;
        dz *= R / d;
      }
      dot(m.pos.x + dx, m.pos.z + dz, 6.5, '#e5402c', '#fff');
    }
    c.restore();
  }
  // ---------- big map: tap a place and follow the paws ----------
  mapP() {
    const g = this.game;
    if (!g || !g.team0) return;
    if (this.pn && this.pn._map) return this.close();
    const I = g.W,
      vw = I.map.view || [I.map.x0, I.map.y0, I.map.x1, I.map.y1],
      X0 = vw[0],
      X1 = vw[2],
      Z0 = -vw[3],
      Z1 = -vw[1],
      CW = 1360,
      CH = Math.round((CW * (Z1 - Z0)) / (X1 - X0)),
      me = g.me,
      l = g.places(),
      X = x => (((x - X0) / (X1 - X0)) * 100).toFixed(2) + '%',
      Z = z => (((z - Z0) / (Z1 - Z0)) * 100).toFixed(2) + '%',
      w = g.way(),
      dist = p => Math.hypot(p.x - me.pos.x, p.z - me.pos.z),
      beat = p => p.id.startsWith('alfa_') && g.npcs.some(n => n.beat && 'alfa_' + n.b?.id === p.id);
    const pins = l
      .map(
        (p, i) =>
          `<button class="pin${p.big ? ' big' : ''}${beat(p) ? ' ok' : ''}" data-p=${i} style="left:${X(p.x)};top:${Z(p.z)}"><i>${beat(p) ? '✅' : p.i}</i>${p.big ? `<span>${esc(p.name.replace(' Parukářka', '').replace(', feťáci', ''))}</span>` : ''}</button>`,
      )
      .join('');
    const rows = [...l]
      .sort((a, b) => (b.big || 0) - (a.big || 0) || dist(a) - dist(b))
      .filter(p => p.id !== 'start' && !p.id.startsWith('font'))
      .map(p => `<button class=pl data-p=${l.indexOf(p)}><i>${p.i}</i><span>${esc(p.name)}</span><b>${Math.round(dist(p) / 10) * 10} m</b></button>`)
      .join('');
    const p = this.panel(
      'Mapa, ' + esc(I.map.name || ''),
      `<div class=mp><div class=mw><div class=mi style="aspect-ratio:${X1 - X0}/${Z1 - Z0}"><canvas width=${CW} height=${CH}></canvas>${pins}</div></div><div class=ml>${w && w.goal ? `<button class="pl goal" data-goal=1><i>${w.i}</i><span>Úkol: ${esc(w.name)}</span><b>${Math.round(Math.hypot(w.x - me.pos.x, w.z - me.pos.z) / 10) * 10} m</b></button>` : ''}${g.wp ? '<button class="pl goal" data-off=1><i>✖️</i><span>Zrušit navigaci</span></button>' : ''}${rows}</div></div>`,
    );
    p._map = 1;
    p.classList.add('mapa');
    const cv = p.querySelector('canvas'),
      c = cv.getContext('2d');
    this.mapTick = () => {
      const S = CW / (X1 - X0),
        k = I.base;
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.clearRect(0, 0, CW, CH);
      c.fillStyle = '#9cbb62';
      c.fillRect(0, 0, CW, CH);
      c.setTransform(S, 0, 0, S, -X0 * S, -Z0 * S);
      if (k) c.drawImage(k, I.x0, I.z0, I.w, I.d);
      const q = g.way();
      if (q) {
        const R = g.W.route(g.W.nearest(me.pos.x, me.pos.z), g.W.nearest(q.x, q.z)).map(i => g.W.nodes[i]);
        c.beginPath();
        c.moveTo(me.pos.x, me.pos.z);
        for (const n of R) c.lineTo(n.x, n.z);
        c.lineTo(q.x, q.z);
        c.lineWidth = 5;
        c.strokeStyle = '#24150d';
        c.lineJoin = 'round';
        c.stroke();
        c.lineWidth = 2.6;
        c.strokeStyle = '#ffb01f';
        c.setLineDash([7, 5]);
        c.stroke();
        c.setLineDash([]);
      }
      const dot = (e, r, f) => {
        c.beginPath();
        c.arc(e.pos.x, e.pos.z, r, 0, 7);
        c.fillStyle = f;
        c.fill();
        c.lineWidth = 1.6;
        c.strokeStyle = '#24150d';
        c.stroke();
      };
      if (0) for (const k of g.terrDots()) dot({ pos: k }, 3.2, k.c);
      for (const n of g.npcs) if (n.type === 'fet') dot(n, 3.6, '#7be04a');
      for (const t of g.teams) for (const e of [t.dog, t.owner]) if (e !== me) dot(e, 4, t === g.team0 ? '#ff7f3a' : '#58c8ff');
      const y = me.yaw,
        s = 9;
      c.beginPath();
      c.moveTo(me.pos.x + Math.sin(y) * s, me.pos.z + Math.cos(y) * s);
      c.lineTo(me.pos.x + Math.sin(y + 2.5) * s, me.pos.z + Math.cos(y + 2.5) * s);
      c.lineTo(me.pos.x + Math.sin(y - 2.5) * s, me.pos.z + Math.cos(y - 2.5) * s);
      c.closePath();
      c.fillStyle = '#e5402c';
      c.fill();
      c.lineWidth = 2;
      c.strokeStyle = '#fff';
      c.stroke();
    };
    this.mapTick();
    p.addEventListener('click', e => {
      const b = e.target.closest('[data-p]'),
        o = e.target.closest('[data-off]'),
        q = e.target.closest('[data-goal]');
      if (b) {
        g.setWay(l[+b.dataset.p]);
        this.close();
      }
      if (o || q) {
        g.wp = null;
        g.trT = 0;
        fx('klik');
        this.close();
      }
    });
    const mw = p.querySelector('.mw');
    mw.scrollLeft = ((me.pos.x - X0) / (X1 - X0)) * mw.scrollWidth - mw.clientWidth / 2;
  }
  wayMark(g) {
    // icon with metres, slides along the edge when the place is out of view
    const e = this.el.wp,
      w = null, // no arrows with metres
      me = g.me;
    const d = w ? Math.hypot(w.x - me.pos.x, w.z - me.pos.z) : 0;
    if (!w || d < 8 || this.tg || this.pn) {
      if (!this._wh) {
        e.classList.add('hide');
        this._wh = 1;
      }
      return;
    }
    if (this._wh !== 0) {
      e.classList.remove('hide');
      this._wh = 0;
    }
    const cam = this.gfx.cam,
      v = this.v.set(w.x, g.W.height(w.x, w.z) + 2.9, w.z).applyMatrix4(cam.matrixWorldInverse),
      t = Math.tan((cam.fov * Math.PI) / 360),
      f = -v.z;
    let x = f > 0.5 ? v.x / (f * t * cam.aspect) : v.x > 0 ? 9 : -9,
      y = f > 0.5 ? -v.y / (f * t) : 0.1;
    const ex = 1 - 116 / this.W,
      off = Math.abs(x) > ex;
    x = clamp(x, -ex, ex);
    const px = (x * 0.5 + 0.5) * this.W,
      y0 = this.portrait ? 236 : 112,
      py = off ? this.H * 0.42 : clamp((y * 0.5 + 0.5) * this.H, y0, this.H * 0.6);
    e.style.transform = `translate3d(${px.toFixed(1)}px,${py.toFixed(1)}px,0) translate(-50%,-50%)`;
    const cs = off ? (x > 0 ? 'r' : 'l') : 'd';
    if (this._wc !== cs) {
      this._wc = cs;
      e.dataset.d = cs;
    }
    const m = Math.max(d, g.trX === w.x ? g.wayLen || 0 : 0),
      s = (m > 100 ? Math.round(m / 10) * 10 : Math.round(m)) + ' m';
    if (this._ws !== s) {
      this._ws = s;
      e.children[1].textContent = s;
    }
    if (this._wi !== w.i) {
      this._wi = w.i;
      e.children[0].textContent = w.i;
    }
  }
  frame(dt, g) {
    if (this.ld && !this.lsp && performance.now() - this.lt > 330 && !g.paused) {
      this.lsp = 1;
      g.spinDown();
      if (!g.team0.sp) ((this.lsp = 0), (this.ld = 0));
    }
    this.qFrame(dt, g);
    this.labels(dt, this.gfx.cam);
    this.names(g);
    this.wayMark(g);
    if (this.pn && this.pn._map && (this.mt_ = (this.mt_ || 0) + dt) > 0.25) {
      this.mt_ = 0;
      this.mapTick();
    }
    if (this.tg && g.tug) {
      const t = g.tug,
        w = this.tq.w;
      this.tq.z.style.transform = `translate3d(${((t.tg - t.w) * w).toFixed(1)}px,0,0) scaleX(${(t.w * 2).toFixed(3)})`;
      this.tq.n.style.transform = `translate3d(${(t.z * w).toFixed(1)}px,0,0)`;
      this.tq.p.style.transform = `scaleX(${clamp(t.p).toFixed(3)})`;
      this.tg.classList.toggle('bad', !t.ok);
    }
    if (this.bk0 && performance.now() - this.bk0 > 550) {
      this.bk0 = 0;
      g.howl(g.team0.dog);
    }
  }
  // ---------- title menu ----------
  title(o) {
    // o: {pick, onPick, onStart, room, saved, last}
    const s = (this.sel = o.pick);
    const rk = o.room ? 'w' : 'r',
      kc = v => v.toLocaleString('cs-CZ') + ' Kč';
    if (o.room) s.w = 'any'; // the free seat decides who he is, he only picks how he looks
    const m = (this.mn = $(
      `<div id=menu><button id=snd>🔊</button><div id=logo><span>NA</span> <span>VODÍTKU</span><small>${o.room ? 'Parta ' + esc(o.room) + (o.saved !== null ? ', uloženo ' + kc(o.saved) : '') : 'Parukářka, Žižkov. Zvířata ukradla pivo.'}</small>${o.room ? '<small id=who></small>' : ''}</div><input id=nm maxlength=14 placeholder="Přezdívka" value="${esc(s.n)}" autocomplete=off><div id=pick class=pt><div class=row><div class=ch data-w=o></div><div class=ch data-w=d></div></div>${o.room ? '' : `<div class=seg>${[
        ['owner', 'PÁNÍČEK', 'pes je robot'],
        ['dog', 'PES', 'páníček je robot'],
        ['both', 'OBA', 'dva palce, dvě postavy'],
      ]
        .map(([k, a, b]) => `<button data-r=${k}>${a}<small>${b}</small></button>`)
        .join('')}</div>`}<div class="cta${o.room ? ' jen' : ''}"><button data-go=solo>${o.room ? 'JDU DO PARKU' : o.solo ? 'POKRAČOVAT' : 'HRÁT SÁM'}${!o.room && o.solo ? `<small>${kc(o.solo)}</small>` : o.room ? '' : '<small>druhýho hraje robot</small>'}</button>${o.room ? '<button data-own class=hide>VLASTNÍ DVOJICE</button>' : '<button data-go=party>S KÁMOŠEMA<small>až 6 lidí přes odkaz</small></button>'}</div></div></div>`,
      this.root,
    ));
    const draw = () => {
      for (const [w, l, i, lk] of [
        ['o', OWNERS, s.o, 'ol'],
        ['d', DOGS, s.d, 'dl'],
      ]) {
        const c = l[i],
          n = c.looks ? c.looks.length : 1;
        m.querySelector(`[data-w=${w}]`).innerHTML =
          `<button data-s=-1>◀</button><div><b>${esc(c.name)}</b><i>${esc(c.line || 'Pravej pes. Mluví jen haf.')}</i><q>${n > 1 ? c.looks.map((_, k) => `<button data-l=${k} class="${k === s[lk] % n ? 'on' : ''}"></button>`).join('') : ''}</q></div><button data-s=1>▶</button>`;
      }
      m.querySelectorAll('[data-r]').forEach(b => b.classList.toggle('on', b.dataset.r === s[rk]));
    };
    draw();
    m.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) return;
      fx('klik');
      const w = b.closest('[data-w]')?.dataset.w;
      if (b.dataset.s) {
        const l = w === 'o' ? OWNERS : DOGS;
        s[w] = (s[w] + +b.dataset.s + l.length) % l.length;
        s[w === 'o' ? 'ol' : 'dl'] = 0;
        if (w === 'o') {
          const k = DOGS.findIndex(q => q.owner === OWNERS[s.o].id);
          if (k >= 0) {
            s.d = k;
            s.dl = 0;
          }
        }
        o.onPick(w);
      }
      if (b.dataset.l) {
        s[w === 'o' ? 'ol' : 'dl'] = +b.dataset.l;
        o.onPick(w);
      }
      if (b.dataset.r) {
        s[rk] = b.dataset.r;
        o.onPick('r');
      }
      if (b.id === 'snd') {
        this.sndP();
        return;
      }
      if ('own' in b.dataset) {
        s.w = s.w === 'owner' ? 'any' : 'owner';
        this.who(this.whoN);
        return;
      }
      if (b.dataset.go) {
        // no name is a name too: the one of his character
        s.n = m.querySelector('#nm').value.trim() || (m.dataset.r === 'dog' ? DOGS[s.d] : OWNERS[s.o]).name.slice(0, 14);
        if (b.dataset.go === 'party' && !o.room) {
          this.partyP(o);
          return;
        }
        o.onStart(b.dataset.go);
        return;
      }
      draw();
    });
    this.sb = m.querySelector('#snd');
    this.sndIcon();
    document.documentElement.classList.add('ttl');
  }
  play(g) {
    this.mn && this.mn.remove();
    this.mn = null;
    document.documentElement.classList.remove('ttl');
    this.sb = null;
    this.hud.classList.remove('hide');
    this.xpBar(g);
    this.role(g.role);
    this.money(g.team0.money, 0);
    g.qT = null;
    if (!matchMedia('(pointer:coarse)').matches) this.el.gh.classList.add('hide');
  }
}
Object.assign(UI.prototype, uiq, partyUi);
export { DOGS };
