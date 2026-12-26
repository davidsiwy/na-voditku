// Fingers, mouse and camera at the billiard table.
// Drag anywhere = aim, the strip on the right = pull the dog back and let go, the little white ball = where his nose hits.
// When a friend plays the dog, that little ball is his whole screen: finger down = he holds himself stiff, moving it = moving his nose.
import * as T from 'three';
import { S, TOP, colOf } from './stul.js';
import { TABLE, OUT, REST } from './fyzika.js';
import { left, onBlack } from './pravidla.js';
import { V, clamp, lerp, damp, UP } from './prkno.js';

const CSS = `
html.kul #toast{display:none}
#kul{position:absolute;inset:0;pointer-events:auto;touch-action:none;font-weight:800;color:var(--c)}
#kul .top{position:absolute;left:50%;top:calc(8px + var(--sat));transform:translateX(-50%);display:flex;gap:10px;pointer-events:none}
#kul .sd{background:var(--k);border-radius:13px;padding:6px 12px 5px;font-size:14px;line-height:16px;display:flex;align-items:center;gap:7px;opacity:.62;transition:opacity .2s,box-shadow .2s;white-space:nowrap}
#kul .sd.on{opacity:1;box-shadow:0 0 0 3px var(--a)}
#kul .sd i{display:inline-block;width:12px;height:12px;border-radius:50%;margin-right:3px;box-shadow:inset -2px -2px 0 #0004,0 0 0 1.5px #fff6;transition:transform .3s}
#kul .sd i.s{background:linear-gradient(#efe8d6 24%,var(--q) 24% 76%,#efe8d6 76%)!important}
#kul .pw{position:absolute;right:calc(12px + var(--sar));top:50%;width:58px;height:min(62vh,300px);transform:translateY(-50%);border-radius:20px;background:#24150dc9;border:3px solid #fff1cf55;overflow:hidden;transition:opacity .2s}
#kul .pw u{position:absolute;left:0;right:0;top:0;height:0;background:linear-gradient(#ffb01f,#e5402c)}
#kul .pw b{position:absolute;left:50%;top:0;font-size:32px;line-height:40px;transform:translate(-50%,0)}
#kul .sp{position:absolute;left:calc(16px + var(--sal));bottom:calc(16px + var(--sab));width:74px;height:74px;border-radius:50%;background:radial-gradient(circle at 36% 30%,#fff,#efe6cf 55%,#b9ab8c);box-shadow:0 5px 0 #0005;transition:opacity .2s}
#kul .sp i{position:absolute;left:50%;top:50%;width:20px;height:20px;margin:-10px;border-radius:50%;background:#3a7ac8;box-shadow:0 0 0 3px #3a7ac844}
#kul .sp.big{left:50%;bottom:auto;top:50%;width:min(56vmin,240px);height:min(56vmin,240px);transform:translate(-50%,-50%);opacity:0!important;pointer-events:none}
#kul .off{opacity:0;pointer-events:none}
#kul button{position:absolute;border-radius:50%;background:var(--c);color:var(--k);box-shadow:0 5px 0 #0005;font-size:28px;line-height:1;width:68px;height:68px;transition:transform .09s,opacity .2s}
#kul button:active{transform:translateY(4px)}
#kul .x{width:48px;height:48px;right:calc(12px + var(--sar));top:calc(10px + var(--sat));font-size:20px}
#kul .ck{right:calc(18px + var(--sar));bottom:calc(20px + var(--sab))}
#kul .re{right:calc(18px + var(--sar));bottom:calc(20px + var(--sab));width:auto;border-radius:18px;padding:0 20px;font-size:17px;height:60px}
.port #kul .pw{top:auto;bottom:calc(20px + var(--sab));transform:none;height:210px}
.port #kul .ck,.port #kul .re{bottom:calc(30px + var(--sab))}
`;
const $ = (h, p) => {
  const t = document.createElement('template');
  t.innerHTML = h;
  return p.appendChild(t.content.firstElementChild);
};

export class PoolUI {
  constructor(pool) {
    this.p = pool;
    const g = (this.g = pool.g);
    if (!document.getElementById('kulcss')) {
      const s = document.createElement('style');
      s.id = 'kulcss';
      s.textContent = CSS;
      document.head.appendChild(s);
    }
    document.documentElement.classList.add('kul');
    g.ui.hud.style.display = 'none';
    const e = (this.el = $(
      `<div id=kul><div class=top><div class=sd><span></span><div></div></div><div class=sd><span></span><div></div></div></div><div class="pw off"><u></u><b></b></div><div class="sp off"><i></i></div><button class="ck off">🍺</button><button class="re off"></button><button class=x>✕</button></div>`,
      g.ui.root,
    ));
    this.lab = g.ui.root.querySelector('#lab');
    if (this.lab) g.ui.root.appendChild(this.lab); // people talk above the table
    const q = s => e.querySelector(s);
    this.sd = [...e.querySelectorAll('.sd')];
    this.pw = q('.pw');
    this.pu = q('.pw u');
    this.pb = q('.pw b');
    this.pb.textContent = '🐕';
    this.sp = q('.sp');
    this.dot = q('.sp i');
    this.ck = q('.ck');
    this.re = q('.re');
    this.re.textContent = pool.T.znovu;
    this.P = new Map();
    this.k = 0; // camera: 0 the whole table, 1 close to the nose
    this.keys = {};
    this.mouse = null;
    q('.x').addEventListener('pointerdown', v => {
      v.stopPropagation();
      setTimeout(() => pool.close(), 0);
    });
    this.ck.addEventListener('pointerdown', v => {
      v.stopPropagation();
      pool.clink();
    });
    this.re.addEventListener('pointerdown', v => {
      v.stopPropagation();
      if (pool.M && pool.M.over !== null) pool.rematch();
    });
    e.addEventListener('pointerdown', v => this.down(v));
    e.addEventListener('pointermove', v => this.move(v));
    const up = v => this.up(v);
    e.addEventListener('pointerup', up);
    e.addEventListener('pointercancel', up);
    e.addEventListener('contextmenu', v => v.preventDefault());
    e.addEventListener('wheel', v => {
      if (pool.aims) this.nose(pool.spin.x, pool.spin.y - Math.sign(v.deltaY) * 0.06, 0.5);
    }, { passive: true });
    this.kd = v => {
      if (v.repeat) return;
      const c = v.code;
      if (c === 'Escape') setTimeout(() => pool.close(), 0);
      else if (c === 'KeyQ' || c === 'KeyF') pool.clink();
      else if ((c === 'KeyE' || c === 'Enter') && pool.M && pool.M.over !== null) pool.rematch();
      else if (!/^(Arrow|Key[WASD]|Space)/.test(c)) return;
      this.keys[c] = 1;
      v.preventDefault();
      v.stopImmediatePropagation();
    };
    this.ku = v => delete this.keys[v.code];
    addEventListener('keydown', this.kd, true);
    addEventListener('keyup', this.ku, true);
    this.ray = new T.Raycaster();
    this.pos = V();
    this.tgt = V();
    this.fov = 0;
  }
  close() {
    removeEventListener('keydown', this.kd, true);
    removeEventListener('keyup', this.ku, true);
    document.documentElement.classList.remove('kul');
    this.g.ui.hud.style.display = '';
    this.el.remove();
  }
  // screen to table, in metres of the simulation
  at(x, y) {
    const c = this.g.gfx.cam,
      r = this.ray;
    r.setFromCamera({ x: (x / innerWidth) * 2 - 1, y: 1 - (y / innerHeight) * 2 }, c);
    const o = r.ray.origin,
      d = r.ray.direction,
      h = this.p.y + TOP + 0.045,
      t = (h - o.y) / d.y,
      v = V(o.x + d.x * t, h, o.z + d.z * t);
    return this.p.tab.local(v);
  }
  // pixels per metre near the white ball
  px(a, b) {
    const c = this.g.gfx.cam,
      f = p => {
        const v = this.p.tab.world(p[0], p[1], 0.03).project(c);
        return [(v.x * 0.5 + 0.5) * innerWidth, (0.5 - v.y * 0.5) * innerHeight];
      },
      A = f(a),
      B = f(b);
    return Math.hypot(A[0] - B[0], A[1] - B[1]);
  }
  nose(x, y, m) {
    const l = Math.hypot(x, y),
      k = l > m ? m / l : 1;
    this.p.spin.x = x * k;
    this.p.spin.y = y * k;
  }
  down(v) {
    v.preventDefault();
    try {
      this.el.setPointerCapture(v.pointerId);
    } catch {}
    const p = this.p,
      o = { x: v.clientX, y: v.clientY, x0: v.clientX, y0: v.clientY, t: performance.now(), m: v.pointerType === 'mouse' };
    this.P.set(v.pointerId, o);
    if (p.ph !== 'aim') return;
    if (p.noses) {
      o.k = 'cumak';
      o.sx = p.spin.x;
      o.sy = p.spin.y;
      p.stiff = 1;
      return;
    }
    const at = this.at(o.x, o.y);
    if (p.mine && p.aims) {
      const R = this.pw.getBoundingClientRect(),
        Q = this.sp.getBoundingClientRect();
      if (!o.m && o.x > R.left - 14 && o.y > R.top - 20 && o.y < R.bottom + 20) {
        o.k = 'sila';
        return;
      }
      if (o.x > Q.left - 12 && o.x < Q.right + 12 && o.y > Q.top - 12 && o.y < Q.bottom + 12) {
        o.k = 'nos';
        o.sx = p.spin.x;
        o.sy = p.spin.y;
        return;
      }
      const c = p.sim.get(0);
      if (p.M.hand && this.px(at, [c.x, c.y]) < (o.m ? 26 : 44)) {
        o.k = 'bila';
        p.dragW = 1;
        return;
      }
      o.k = o.m ? 'sila' : 'mir';
      o.a = Math.atan2(at[1] - c.y, at[0] - c.x);
      return;
    }
    if (p.inGame && !p.mine) {
      // the nearest ball under the finger goes for a walk
      let b = null,
        d = 46;
      for (const q of p.sim.balls)
        if (q.id && q.s === REST) {
          const e = this.px(at, [q.x, q.y]);
          if (e < d) {
            d = e;
            b = q;
          }
        }
      if (b && p.take(b.id)) o.k = 'tah';
    }
  }
  move(v) {
    const p = this.p,
      o = this.P.get(v.pointerId);
    if (!o) {
      // the mouse points, the dog follows
      if (v.pointerType === 'mouse' && p.aims && p.ph === 'aim') {
        const a = this.at(v.clientX, v.clientY),
          c = p.sim.get(0);
        if (Math.hypot(a[0] - c.x, a[1] - c.y) > 0.05) p.setAim(a[0] - c.x, a[1] - c.y);
      }
      return;
    }
    const dx = v.clientX - o.x,
      dy = v.clientY - o.y;
    o.x = v.clientX;
    o.y = v.clientY;
    if (p.ph !== 'aim') return;
    if (o.k === 'sila') {
      const l = o.m ? Math.hypot(o.x - o.x0, o.y - o.y0) - 6 : o.y - o.y0;
      p.pull = clamp(l / (o.m ? 210 : Math.min(230, this.pw.offsetHeight - 24)));
    } else if (o.k === 'nos' || o.k === 'cumak') {
      const k = o.k === 'nos' ? 46 : 90;
      o.sx += dx / k;
      o.sy -= dy / k;
      const m = o.k === 'nos' ? 0.5 : 0.62,
        l = Math.hypot(o.sx, o.sy);
      if (l > m) {
        o.sx *= m / l;
        o.sy *= m / l;
      }
      p.spin.x = o.sx;
      p.spin.y = o.sy;
    } else if (o.k === 'mir') {
      const at = this.at(o.x, o.y),
        c = p.sim.get(0),
        a = Math.atan2(at[1] - c.y, at[0] - c.x);
      let d = Math.atan2(Math.sin(a - o.a), Math.cos(a - o.a));
      o.a = a;
      // slow finger = fine aim
      const sp = Math.hypot(dx, dy);
      d *= sp < 2.5 ? 0.35 : sp < 6 ? 0.7 : 1;
      // close to the white a millimetre of the finger would be half a circle
      d *= clamp(Math.hypot(at[0] - c.x, at[1] - c.y) / 0.45, 0.12, 1);
      this.turn(clamp(d, -0.3, 0.3));
    } else if (o.k === 'bila') {
      const a = this.at(o.x, o.y - (o.m ? 0 : 26)),
        c = p.sim.get(0),
        X = TABLE.a - TABLE.R - 0.004,
        Y = TABLE.b - TABLE.R - 0.004,
        x = clamp(a[0], -X, X),
        y = clamp(a[1], -Y, Y);
      if (p.sim.free(x, y, 0)) {
        c.x = x;
        c.y = y;
      }
    } else if (o.k === 'tah') {
      const a = this.at(o.x, o.y);
      p.drag(a[0], a[1]);
    }
  }
  up(v) {
    const p = this.p,
      o = this.P.get(v.pointerId);
    this.P.delete(v.pointerId);
    if (!o) return;
    if (o.k === 'cumak' && ![...this.P.values()].some(q => q.k === 'cumak')) p.stiff = 0;
    if (o.k === 'tah') p.release();
    if (o.k === 'bila') p.dragW = 0;
    if (p.ph !== 'aim') return;
    if (o.k === 'sila') {
      if (v.type === 'pointerup' && p.pull > 0.05 && p.aims) p.shoot();
      else p.pull = 0;
    }
    if (o.k === 'mir' && performance.now() - o.t < 240 && Math.hypot(o.x - o.x0, o.y - o.y0) < 9) {
      // a tap: aim straight there, at the middle of a ball when one is close
      let a = this.at(o.x, o.y),
        d = 34;
      const c = p.sim.get(0);
      for (const q of p.sim.balls)
        if (q.id && q.s === REST) {
          const e = this.px(a, [q.x, q.y]);
          if (e < d) {
            d = e;
            a = [q.x, q.y];
          }
        }
      if (Math.hypot(a[0] - c.x, a[1] - c.y) > 0.05) p.setAim(a[0] - c.x, a[1] - c.y);
    }
  }
  turn(d) {
    const { x, y } = this.p.aim,
      s = Math.sin(d),
      c = Math.cos(d);
    this.p.setAim(x * c - y * s, x * s + y * c);
  }
  // ---------- every frame: buttons and camera ----------
  frame(dt) {
    const p = this.p,
      M = p.M,
      k = this.keys,
      aim = p.ph === 'aim';
    if (p.aims && aim) {
      const f = (k.ArrowRight ? 1 : 0) - (k.ArrowLeft ? 1 : 0);
      if (f) this.turn(f * dt * 0.25);
      const x = (k.KeyD ? 1 : 0) - (k.KeyA ? 1 : 0),
        y = (k.KeyW ? 1 : 0) - (k.KeyS ? 1 : 0);
      if (x || y) this.nose(p.spin.x + x * dt * 0.9, p.spin.y + y * dt * 0.9, 0.5);
      if (k.Space) {
        // holding the bar pulls back, letting go shoots
        this.sb = 1;
        p.pull = clamp(p.pull + dt * 0.75);
      } else if (this.sb) {
        this.sb = 0;
        if (p.pull > 0.05) p.shoot();
      }
    }
    if (p.noses && aim) {
      if (k.Space || k.KeyE) p.stiff = 1;
      // a finger that has been down since before the turn holds him too
      for (const o of this.P.values()) {
        if (o.k !== 'cumak') Object.assign(o, { k: 'cumak', sx: p.spin.x, sy: p.spin.y });
        p.stiff = 1;
      }
    }
    const cl = (e, on) => e.classList.toggle('off', !on);
    cl(this.pw, p.aims && aim);
    cl(this.sp, p.aims && aim);
    cl(this.ck, p.inGame && !p.mine && aim && M.over === null);
    cl(this.re, M && M.over !== null);
    this.pu.style.height = p.pull * 100 + '%';
    this.pb.style.transform = `translate(-50%,${p.pull * (this.pw.offsetHeight - 46)}px)`;
    this.dot.style.transform = `translate(${p.spin.x * 58}px,${-p.spin.y * 58}px)`;
    if (!M) return;
    const key = JSON.stringify([M.s, M.side, M.grp, M.over, left(p.sim, 'p').length, left(p.sim, 's').length, p.cur]);
    if (key !== this.key) {
      this.key = key;
      M.s.forEach((l, i) => {
        const e = this.sd[i],
          g = M.grp[i];
        e.classList.toggle('on', M.over === null ? M.side === i : M.over === i);
        e.firstElementChild.textContent = l.map(id => p.nameOf(id)).join(' + ') + (M.over === i ? ' 🏆' : '');
        const ids = g ? (left(p.sim, g).length ? left(p.sim, g) : [8]) : [];
        e.lastElementChild.innerHTML = ids.map(id => `<i class="${id > 8 ? 's' : ''}" style="--q:#${colOf(id).toString(16).padStart(6, '0')};background:var(--q)"></i>`).join('');
        e.lastElementChild.style.display = ids.length ? '' : 'none';
      });
    }
  }
  camera(dt, cam) {
    const p = this.p,
      g = this.g;
    if (!p.tab) return false;
    this.frame(dt);
    const port = innerHeight > innerWidth * 1.05,
      asp = innerWidth / innerHeight;
    // the whole table: the distance that just fits is searched once per screen size
    const fk = innerWidth + 'x' + innerHeight;
    if (this.fk !== fk) {
      this.fk = fk;
      const el = port ? 1.22 : 1.08,
        d = port ? V(-Math.cos(el), Math.sin(el), 0) : V(0, Math.sin(el), Math.cos(el)),
        fov = 30,
        c = new T.PerspectiveCamera(fov, asp, 0.1, 100),
        // free edges for the notch, the names and the strip under the right thumb, in parts of the half screen
        lo = [-1 + (port ? 0.05 : 0.09), -1 + (port ? 0.34 : 0.03)],
        hi = [1 - (port ? 0.05 : 176 / innerWidth), 1 - (port ? 0.14 : 52 / innerHeight)];
      let best = null;
      for (let D = 3; D < 16; D += 0.1) {
        // first the distance, then slide the picture into the free window
        const t = V(0, TOP, 0);
        for (let i = 0; i < 4; i++) {
          c.position.copy(t).addScaledVector(d, D);
          c.up.set(0, 1, 0);
          c.lookAt(t);
          c.updateMatrixWorld(true);
          const b = [9, 9, -9, -9];
          for (const x of [-1, 1])
            for (const z of [-1, 1]) {
              const v = V(x * (TABLE.a * S + 0.24), TOP + 0.05, z * (TABLE.b * S + 0.24)).project(c);
              b[0] = Math.min(b[0], v.x);
              b[1] = Math.min(b[1], v.y);
              b[2] = Math.max(b[2], v.x);
              b[3] = Math.max(b[3], v.y);
            }
          const ex = (b[0] + b[2]) / 2 - (lo[0] + hi[0]) / 2,
            ey = (b[1] + b[3]) / 2 - (lo[1] + hi[1]) / 2,
            h = Math.tan((fov * Math.PI) / 360) * D;
          t.addScaledVector(V(1, 0, 0).applyQuaternion(c.quaternion), ex * h * asp).addScaledVector(V(0, 1, 0).applyQuaternion(c.quaternion), ey * h);
          best = { t: t.clone(), d: D, w: b[2] - b[0], h: b[3] - b[1], dir: d, fov };
        }
        if (best.w < hi[0] - lo[0] && best.h < hi[1] - lo[1]) break;
      }
      this.far = best;
    }
    const F = this.far,
      yaw = p.yaw,
      base = p.tab.g.position,
      rot = v => v.applyAxisAngle(UP, yaw).add(base),
      t0 = rot(F.t.clone()),
      p0 = rot(F.t.clone().addScaledVector(F.dir, F.d));
    // close: beside the nose, low above the cloth
    const c = p.sim.get(0),
      d = p.hit ? { x: p.hit.dx, y: p.hit.dy } : p.aim,
      dw = V(d.x, 0, d.y).applyAxisAngle(UP, yaw),
      sd = V().crossVectors(dw, UP),
      w = p.ph === 'roll' && p.c0x !== undefined && p.mine ? p.tab.world(p.c0x, p.c0y, 0.03) : p.tab.world(c.x, c.y, 0.03);
    const close = p.mine && ((p.ph === 'aim' && p.pull > 0.04) || p.ph === 'swing' || (p.ph === 'roll' && p.t < 0.42 && p.hit));
    this.k = damp(this.k, close ? 1 : 0, close ? 5.5 : 7.5, dt);
    p.cam = this.k;
    const e = this.k * this.k * (3 - 2 * this.k);
    const p1 = V().copy(w).addScaledVector(sd, 1.25).addScaledVector(dw, 0.42);
    p1.y += 0.42;
    const t1 = V().copy(w).addScaledVector(dw, -0.28);
    t1.y += 0.1;
    let P = p0.lerp(p1, e),
      Q = t0.lerp(t1, e),
      f = lerp(F.fov, 40, e);
    // everybody else goes away while two people clink
    const eye = p.eye > p.t && p.ph === 'aim' && p.mine && p.eyeT;
    this.ek = damp(this.ek || 0, eye ? 1 : 0, 7, dt);
    if (this.ek > 0.01 && p.eyeT) {
      const h = p.eyeT.owner.a.headTop(V()),
        m = V(Math.sin(p.eyeT.owner.yaw), 0, Math.cos(p.eyeT.owner.yaw));
      h.y -= 0.3;
      P.lerp(V().copy(h).addScaledVector(m, 1.5), this.ek);
      Q.lerp(h, this.ek);
      f = lerp(f, 42, this.ek);
    }
    // the dog sees the world from the end of his nose
    this.nk = damp(this.nk || 0, p.nosy ? 1 : 0, 9, dt);
    if (this.nk > 0.01) {
      const back = 0.17 + p.pull * 0.5,
        n = V().copy(w).addScaledVector(dw, -back);
      n.y += 0.13 + (1 - p.stiff) * -0.04;
      P.lerp(n, this.nk);
      const t = V().copy(w).addScaledVector(dw, 0.25).addScaledVector(sd, p.spin.x * 0.02);
      t.y += 0.0 + p.spin.y * 0.02;
      Q.lerp(t, this.nk);
      f = lerp(f, 58, this.nk);
    }
    const j = g.cam.sh || 0;
    g.cam.sh = damp(j, 0, 7, dt);
    cam.position.copy(P);
    if (j > 0.005) cam.position.add(V((Math.random() - 0.5) * j * 0.3, (Math.random() - 0.5) * j * 0.3, (Math.random() - 0.5) * j * 0.3));
    cam.up.set(0, 1, 0);
    cam.lookAt(Q);
    if (Math.abs(cam.fov - f) > 0.01) {
      cam.fov = f;
      cam.updateProjectionMatrix();
    }
    g.cam.t.copy(Q);
    g.fov = f;
    g.fxv.shExt = 4.2;
    g.fxv.dof = [lerp(30, 3.2, e), lerp(60, 14, e), 0.9 * e];
    g.fxv.fade = damp(g.fxv.fade ?? 1, 1, 4, dt);
    const dr = g.me.drunk || 0;
    g.fxv.drunk = damp(g.fxv.drunk || 0, dr > 0.12 ? clamp(dr) * 0.6 : 0, 2, dt);
    return true;
  }
}
