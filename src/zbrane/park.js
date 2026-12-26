// Weapons of Parukářka, first two: Oldřich the live Christmas carp and the hook for manhole covers.
import { V3, clamp, wrap, damp } from '../actors.js';
import { fx, sample, every } from '../audio.js';
import { weapon, hyp, stOf, r2, refOf, byRef, mineToMove, small } from './jadro.js';
import { part, group } from './modely.js';

// every line of this file in one place
export const TX = {
  unesl: 'Druhou má pes.',
  kaprem: ['Tím se nemlátí. To se jí.', 'Byl aspoň čerstvej?', 'A dost. Já jsem vegetarián.', 'Ten kapr se na mě podíval.'],
  poklopem: ['To mi upadlo z oblohy?', 'Zvonilo to. Kdo je tam?', 'Já jdu kolem. Vy házíte.'],
  kanal: ['Dobrý den.', 'Dole mají otevřeno.', 'Tam je víc místa než u nás.', 'Kudy na povrch? Aha.'],
  lojza: 'Zase vy dva. On si vás pamatuje.',
};
const once = {}; // a line is said once an evening, the second time there is only a look
let later;
const sayOnce = (n, list) => {
  const l = list.filter(t => !once[t]);
  if (!l.length || !every('zbsay', 6)) return;
  const t = l[Math.floor(Math.random() * l.length)];
  once[t] = 1;
  later(1.5, () => n.a && n.say(t, { force: 1 }));
};
const v = V3(),
  w1 = V3(),
  w2 = V3();
const ease = k => k * k * (3 - 2 * k);
const mix = (a, b, k) => a + (b - a) * k;

export function park(g, Z) {
  const mineOwner = t => t.owner.mine;
  later = Z.later;

  // ============================================================ Oldřich
  // One rule: he is a fish. Wet he is strong, dry he only sighs, and next to water he goes home.
  const fish = () => {
    const m = group(part('kapr'), part('kaprOko'), part('kaprOko'), part('kaprPusa'));
    const [, a, b, p] = m.children;
    a.position.set(0.068, 0.045, 0.53);
    b.position.set(-0.068, 0.045, 0.53);
    a.rotation.y = 1.0;
    b.rotation.y = -1.0;
    p.position.set(0, -0.018, 0.625);
    return m;
  };
  Z.fish = fish;
  // he breathes, and he looks at whoever is nearest
  const live = (m, dry, dt) => {
    const [, a, b, p] = m.children,
      k = 0.75 + 0.35 * Math.sin(g.time * (dry ? 9 : 3.2));
    p.scale.set(1, k * (dry ? 1.5 : 1), 1);
    a.rotation.x = b.rotation.x = Math.sin(g.time * 0.7) * 0.25;
  };
  const wetOf = t => (stOf(t, 'kapr').wet ??= 1);
  const soak = (t, k = 1, pee) => {
    const st = stOf(t, 'kapr');
    st.wet = k;
    st.pee = pee ? 1 : 0;
    delete t.owner.x.zd;
  };
  const slap = (t, e, st) => {
    const s = Math.sin(e.yaw),
      c = Math.cos(e.yaw),
      dry = wetOf(t) < 0.06;
    let any = 0;
    for (const l of [g.npcs, g.ents])
      for (const n of l) {
        if (n === e || !n.a || n.carried) continue;
        const dx = n.pos.x - e.pos.x,
          dz = n.pos.z - e.pos.z,
          d = hyp(dx, dz);
        if (d > 2.35 + (n.r || 0) || (d > 0.4 && Math.abs(wrap(Math.atan2(dx, dz) - e.yaw)) > 0.95)) continue;
        any = 1;
        if (n.type === 'vendor') {
          // nobody hits the man who sells him, he only looks at the fish
          if (every('zbloj', 60)) n.say(TX.lojza, { force: 1 });
          continue;
        }
        const S = small(n);
        Z.whack(n, dry ? { id: 'kapr', dmg: 5, vx: s * 2, vz: c * 2, by: e } : { id: 'kapr', dmg: 18, vx: s * (S ? 3.5 : 6), vy: S ? 9 : 4.8, vz: c * (S ? 3.5 : 6), by: e });
        if (!n.team && !S) sayOnce(n, TX.kaprem);
      }
    Z.sayW(t, 'kapr', 'hit', { a: any, d: dry ? 1 : 0, p: st.pee ? 1 : 0 });
    splash(t, { a: any, d: dry, p: st.pee });
    st.wet = Math.max(0, wetOf(t) - 0.11);
    if (st.wet < 0.06) e.x.zd = 1;
    st.pee = 0;
  };
  const splash = (t, o) => {
    const e = t.owner,
      s = Math.sin(e.yaw),
      c = Math.cos(e.yaw),
      p = v.set(e.pos.x + s * 1.2, e.pos.y + 1, e.pos.z + c * 1.2);
    if (o.a) {
      fx('plesk', { x: p.x, z: p.z, vol: 1 });
      sample('mlask', { x: p.x, z: p.z, vol: o.d ? 0.7 : 0.35, rate: 0.7 });
      if (!o.d) fx('bum', { x: p.x, z: p.z, vol: 0.5 });
      g.juice ? g.juice('hit', p, o.d ? 0.4 : 1) : g.shake(o.d ? 0.08 : 0.22, e);
    } else fx('svist', { x: p.x, z: p.z, vol: 0.5 });
    if (!o.d) g.parts.burst(p, o.a ? 16 : 6, o.p ? [0.85, 0.75, 0.15] : [0.55, 0.8, 0.95], { v: 3.2, up: 2.6, s: 0.035, d: 0.7 });
  };
  const loose = t => Z.items.find(q => q.k === 'kapr' && q.d.t === t.id);

  weapon('kapr', {
    i: '🐟',
    act: 'PLESK',
    range: 2.6,
    cone: 50,
    cd: 0.72,
    aim: { dog: 1 },
    back: [0.02, 0.0, -0.17, -1.35, 0, 0.35, 0.95],
    dogBack: [0.0, 0.12, -0.16, -1.2, 0.3, 0, 0.9],
    mesh: fish,
    gone: (g, t) => !!t.owner.x.zg,
    show: (g, t) => (t.owner.x.zg ? { off: 1 } : {}),
    empty: (g, t) => !!t.owner.x.zg,
    fire(g, e, A, st) {
      const run = (e.sp || 0) > 4.8;
      st.sw = 0.001;
      st.hit = 0;
      st.run = run; // he is slippery: whoever slaps while running throws him
      Z.sayW(e.team, 'kapr', 'sw', {});
    },
    step(g, t, st, dt, spare) {
      const e = t.owner;
      if (st.sw > 0) {
        st.sw += dt;
        if (!st.hit && st.sw > 0.2) {
          st.hit = 1;
          if (mineOwner(t)) {
            if (st.run) {
              e.x.zg = 1;
              fx('smyk', { x: e.pos.x, z: e.pos.z, vol: 0.6 });
              g.shootAt(e, 'kapr', g.aim(e, 14, { yaw: e.yaw }), { sp: 11, up: 0.3, d: { t: t.id, w: r2(wetOf(t)) } });
            } else slap(t, e, st);
          }
        }
        if (st.sw > 0.6) st.sw = 0;
      }
      if (!mineOwner(t)) return;
      if (!e.x.zg) {
        st.wet = Math.max(0, wetOf(t) - dt / 260);
        if (st.wet < 0.06) e.x.zd = 1;
        // next to a fountain he goes home
        if (every('zbfo' + t.id, 0.25)) {
          const f = g.W.info.fountains.find(f => hyp(f[0] - e.pos.x, -f[1] - e.pos.z) < 2.3),
            near = g.W.info.fountains.some(f => hyp(f[0] - e.pos.x, -f[1] - e.pos.z) < 6);
          if (!near) st.fo = 0;
          else if (f && !st.fo && !spare && e.down <= 0) {
            st.fo = 1;
            e.x.zg = 1;
            fx('plesk', { x: f[0], z: -f[1] });
            const c = g.W.near(f[0], -f[1], 0.4, []).find(c => hyp(c.x - f[0], c.z + f[1]) < 0.7);
            Z.put('kapr', f[0], -f[1], { t: t.id, s: 1, h: r2(c ? Math.min(c.h, 1) : 0.75), w: 1 });
          }
        }
      } else if (every('zbgo' + t.id, 1) && !loose(t) && !Z.shots.some(q => q.w === 'kapr') && !(t.dog.x.zt === 'kapr')) st.lost = (st.lost || 0) + 1;
      else if (loose(t)) st.lost = 0;
    },
    msg: {
      sw(g, t) {
        const st = stOf(t, 'kapr');
        st.sw = 0.001;
        st.hit = 1;
      },
      hit: (g, t, o) => splash(t, o),
      // the dog waters him: the owner's phone keeps the water
      wet(g, t, o) {
        if (mineOwner(t)) soak(t, 1, o.p);
      },
    },
    carry(g, t, m, st, dt) {
      live(m, t.owner.x.zd, dt);
      const a = Math.sin(g.time * (t.owner.x.zd ? 1.5 : 6)) * (t.owner.x.zd ? 0.03 : 0.1);
      m.rotateY(a);
    },
    pose(g, t, a, m, st, dt) {
      if (t.owner.x.zg) return;
      const dry = t.owner.x.zd;
      let x = -0.16,
        y = 1.02,
        z = 0.34,
        pi = dry ? 0.35 : -1.05,
        ya = 0.25,
        tw = -0.15;
      if (st.sw > 0) {
        const k = st.sw,
          up = clamp(k / 0.14),
          go = ease(clamp((k - 0.13) / 0.12)),
          back = ease(clamp((k - 0.34) / 0.26));
        pi = mix(mix(pi, -0.45, up), 0.12, go);
        ya = mix(mix(ya, -2.1, up), 1.5, go);
        x = mix(mix(x, -0.3, up), 0.12, go);
        y = mix(mix(y, 1.22, up), 1.05, go);
        z = mix(mix(z, 0.2, up), 0.46, go);
        tw = mix(mix(tw, -0.75, up), 0.8, go);
        if (back > 0) {
          pi = mix(pi, dry ? 0.35 : -1.05, back);
          ya = mix(ya, 0.25, back);
          x = mix(x, -0.16, back);
          y = mix(y, 1.02, back);
          z = mix(z, 0.34, back);
          tw = mix(tw, -0.15, back);
        }
      }
      Z.twist(a, tw);
      Z.at(a, x, y, z, w1);
      Z.reach(a, 'R', w1);
      Z.at(a, x + 0.07, y - 0.05, z + 0.02, w2);
      Z.reach(a, 'L', w2);
      m.position.copy(w1);
      const wig = dry ? 0.02 : 0.13;
      Z.turn(a, m, pi, ya + Math.sin(g.time * 11) * wig * (st.sw > 0 ? 0 : 1), Math.sin(g.time * 5) * 0.12);
      live(m, dry, dt);
    },
  });
  g.defShot('kapr', {
    mesh: fish,
    r: 0.2,
    g: 9,
    spin: 13,
    bounce: 0.35,
    hit(g, q, n) {
      if (q.d.wild) return false;
      const dry = q.d.w < 0.06;
      Z.whack(n, { id: 'kapr', dmg: dry ? 6 : 20, vx: q.vx * 0.55, vy: dry ? 0 : 5, vz: q.vz * 0.55, by: q.by });
      fx('plesk', { x: q.x, z: q.z });
      if (!n.team && !small(n)) sayOnce(n, TX.kaprem);
      q.vx *= -0.2;
      q.vz *= -0.2;
      q.vy = 3;
      return false;
    },
    end(g, q) {
      if (q.mine) Z.put('kapr', q.x, q.z, { t: q.d.t, w: q.d.w, wild: q.d.wild, yaw: r2(Math.atan2(q.vx, q.vz)) });
    },
  });
  // Oldřich on the ground flops towards nothing in particular, in a fountain he swims in circles
  Z.defItem('kapr', {
    mesh: fish,
    step(g, q, dt) {
      const m = q.m;
      live(m, !q.d.s, dt);
      m.visible = hyp(q.x - g.cam.p.x, q.z - g.cam.p.z) < 70;
      if (q.d.s) {
        const a = g.time * 1.7,
          y = g.W.height(q.x, q.z) + q.d.h;
        m.position.set(q.x + Math.sin(a) * 0.24, y + Math.sin(g.time * 4) * 0.03, q.z + Math.cos(a) * 0.24);
        m.rotation.set(0.15, a + 1.57, Math.sin(g.time * 8) * 0.25, 'YXZ');
        if (m.visible && every('zbsw', 0.5)) g.parts.add(m.position.x, y + 0.1, m.position.z, 0, 1.2, 0, { c: [0.6, 0.85, 1], s: 0.03, g: 6, d: 0.5 });
        return;
      }
      if (q.d.wild) {
        // not yours yet: he hops home, back into the tub
        const k = Math.min(1, Math.floor(q.t / 1.1) / 9);
        q.x = mix(q.pos.x, Z.tub.x, k);
        q.z = mix(q.pos.z, Z.tub.z, k);
        if (k >= 1) {
          fx('plesk', { x: q.x, z: q.z });
          Z.take(q, 1);
          return;
        }
      }
      const f = q.t % 1.1,
        up = f < 0.45 ? Math.sin((f / 0.45) * Math.PI) : 0;
      m.position.set(q.x, g.W.height(q.x, q.z) + 0.08 + up * 0.28, q.z);
      m.rotation.set(0, (q.d.yaw || 0) + Math.floor(q.t / 1.1) * 0.7 + up * 0.5, 1.45 + up * (Math.floor(q.t / 1.1) % 2 ? 1 : -1) * 0.8, 'YXZ');
      if (f < dt && m.visible) fx('plesk', { x: q.x, z: q.z, vol: 0.3 });
    },
  });
  Z.mouth.kapr = { mesh: fish, f: 0.05, y: -0.05, rot: [0, 1.57, 0.2] };

  // ============================================================ the hook and its covers
  // One rule: every cover belongs to a hole, and all the holes are one sewer.
  const ANCH = [
    [338, 52],
    [398, 70],
    [246, 70],
    [126, -52],
    [44, 14],
    [-44, -4],
    [-150, 62],
    [-140, -52],
    [300, 62],
  ];
  Z.holes = [];
  const spot = (x0, z0) => {
    for (let r = 0; r < 26; r += 1.5)
      for (let i = 0; i < 12; i++) {
        const a = i * 0.5236 + r,
          x = x0 + Math.sin(a) * r,
          z = z0 + Math.cos(a) * r;
        if (g.W.surface(x, z) !== 'asfalt' || g.W.dist(x, z) < 1.6 || g.W.near(x, z, 1.3, []).length) continue;
        if (Z.holes.some(h => hyp(h.x - x, h.z - z) < 20)) continue;
        return [x, z];
      }
    return null;
  };
  Z.holesOn = () => {
    for (const h of Z.holes) h.m.removeFromParent();
    Z.holes = [];
    if ((g.isl || 'park') !== 'park') return;
    for (const [x0, z0] of ANCH) {
      const p = spot(x0, z0);
      if (!p) continue;
      const [x, z] = p,
        m = group(part('dira'), part('poklop')),
        H = (a, b) => g.W.height(a, b);
      m.position.set(x, H(x, z) + 0.015, z);
      m.up.set(H(x - 0.5, z) - H(x + 0.5, z), 1, H(x, z - 0.5) - H(x, z + 0.5)).normalize();
      m.quaternion.setFromUnitVectors(V3(0, 1, 0), m.up);
      g.scene.add(m);
      Z.holes.push({ i: Z.holes.length, x, z, m, open: 0, t: 0 });
    }
  };
  Z.hole = (i, open, quiet) => {
    const h = Z.holes[i];
    if (!h || !!h.open === !!open) return;
    h.open = open ? 1 : 0;
    h.t = g.time;
    h.m.children[1].visible = !open;
    fx(open ? 'retez' : 'plech', { x: h.x, z: h.z, vol: 0.7 });
    sample('plech', { x: h.x, z: h.z, vol: 0.6, rate: open ? 0.8 : 0.6 });
    if (!quiet) g.send({ k: 'zbrane:h2', i, o: h.open });
  };
  const holeAt = (e, r, open) => Z.holes.find(h => !!h.open === !!open && hyp(h.x - e.pos.x, h.z - e.pos.z) < r);
  const coverOut = (i, x, z, t) => Z.put('poklop', x, z, { h: i, t: t || 0 });
  // where the pipe leads: the nearest other open hole, or the nearest closed one, and then its cover flies off
  const exitOf = i => {
    const h = Z.holes[i],
      l = Z.holes.filter(q => q !== h).sort((a, b) => hyp(a.x - h.x, a.z - h.z) - hyp(b.x - h.x, b.z - h.z));
    return l.find(q => q.open) || l[0] || h;
  };
  const burp = (a, b) => {
    fx('bum', { x: a.x, z: a.z, vol: 0.8 });
    sample('spl', { x: a.x, z: a.z, vol: 0.5, rate: 0.8 });
    if (!b) return;
    fx('krk', { x: b.x, z: b.z, vol: 1 });
    g.parts.burst(w1.set(b.x, g.W.height(b.x, b.z) + 0.2, b.z), 22, [0.35, 0.33, 0.22], { v: 2.4, up: 7, s: 0.05, d: 1.1 });
  };
  Z.onBurp = o => burp(Z.holes[o.a], Z.holes[o.b]);
  // somebody falls in: into the pipe, a second of nothing, and out of another hole. a = { a: from, b: to, d: delay }
  Z.defEff('kanal', (g, n, o) => {
    const A = Z.holes[o.a],
      B = Z.holes[o.b];
    if (!A || !B || n.x.zs || n.zsN) return;
    let s = -(o.d || 0),
      out = 0;
    n.zsN = 1;
    const x0 = n.pos.x,
      z0 = n.pos.z;
    const step = (n, dt) => {
      s += dt;
      n.vx = n.vz = n.v = 0;
      if (s < 0) {
        // the partner is pulled to the edge by the leash
        const k = clamp(1 + s / (o.d || 1));
        n.pos.x = mix(x0, A.x, k * k);
        n.pos.z = mix(z0, A.z, k * k);
        return true;
      }
      if (s < 1.25) {
        n.x.zs = 1;
        const q = s < 0.5 ? A : B;
        n.pos.x = q.x;
        n.pos.z = q.z;
        if (n === g.me && s > 0.5 && !out) ((out = 1), (g.snap = 1));
        return true;
      }
      delete n.x.zs;
      n.zsT = g.time + 2.5;
      n.zsN = 0;
      n.ovz = n.ov = null;
      const a = (o.a * 2.1 + (n.kind === 'dog' ? 0.5 : 0)) % 6.28;
      Z.fly(n, Math.sin(a) * 2.6, 6.5, Math.cos(a) * 2.6);
      if (!n.team) sayOnce(n, TX.kanal);
      return false;
    };
    if (n.team) n.ovz = step;
    else n.ov = step;
  });
  g.sewer = (e, i) => {
    const h = i === undefined ? Z.holes.slice().sort((a, b) => hyp(a.x - e.pos.x, a.z - e.pos.z) - hyp(b.x - e.pos.x, b.z - e.pos.z))[0] : Z.holes[i];
    if (!h) return;
    if (!h.open) {
      Z.hole(h.i, 1);
      coverOut(h.i, h.x + 1, h.z + 0.4);
    }
    const b = exitOf(h.i);
    if (!b.open) {
      Z.hole(b.i, 1);
      coverOut(b.i, b.x + 1.1, b.z - 0.5);
    }
    burp(h, b);
    g.send({ k: 'zbrane:h3', a: h.i, b: b.i });
    Z.apply(e, 'kanal', { a: h.i, b: b.i });
    g.emit('kanal', { e });
    const t = e.team;
    if (!t) return;
    const p = e.kind === 'dog' ? t.owner : t.dog;
    if (t.on && p.dist(e) < 12 && !p.x.zs) Z.apply(p, 'kanal', { a: h.i, b: b.i, d: 0.35 });
  };
  const holeStep = () => {
    for (const h of Z.holes) {
      h.m.visible = hyp(h.x - g.cam.p.x, h.z - g.cam.p.z) < 60;
      if (!h.open) continue;
      for (const e of g.ents) if (e.mine && !(e.air > 0.25) && !e.ovz && !e.thr && !e.x.zs && !(e.zsT > g.time) && !e.team.cart && hyp(e.pos.x - h.x, e.pos.z - h.z) < 0.42) g.sewer(e, h.i);
      if (!g.simHost()) continue;
      for (const n of g.npcs) if (!n.x.zs && !n.x.za && !n.ov && n.v > 0.2 && !(n.zsT > g.time) && !n.carried && n.type !== 'boss' && n.type !== 'potvora' && hyp(n.pos.x - h.x, n.pos.z - h.z) < 0.4) g.sewer(n, h.i);
      // a hole nobody is near closes itself in the end, a cover can never be lost for good
      if (g.time - h.t > 240 && !g.ents.some(e => e.x.zc === h.i + 1 || e.x.zh === h.i + 1 || hyp(e.pos.x - h.x, e.pos.z - h.z) < 45)) {
        const q = Z.items.find(q => q.k === 'poklop' && q.d.h === h.i);
        if (q && g.ents.some(e => hyp(e.pos.x - q.x, e.pos.z - q.z) < 45)) continue;
        q && Z.take(q);
        Z.hole(h.i, 0);
      }
    }
  };
  Z.parkStep = holeStep;

  const spin = k => ease(clamp((k - 0.05) / 0.4)); // one whole turn of the thrower
  weapon('hak', {
    i: '🪝',
    act: 'ZAHÁK',
    range: 22,
    cd: 0.5,
    back: [0.1, 0.12, -0.17, 1.35, 0, 0.45, 1],
    dogBack: [0.04, -0.1, -0.13, -1.45, 0, 0.1, 0.95],
    mesh: () => {
      const m = group(part('hak'), part('poklop'));
      m.children[1].rotation.x = 1.57;
      return m;
    },
    show: (g, t) => (t.owner.x.zc ? { i: '🥏', n: 'HOĎ' } : {}),
    fire(g, e, A, st) {
      const t = e.team;
      if (e.x.zc) {
        st.sw = 0.001;
        st.done = 0;
        st.y0 = A.yaw;
        st.cd = g.time + 1.1;
        Z.sayW(t, 'hak', 'sw', {});
        fx('svist', { x: e.pos.x, z: e.pos.z });
        return;
      }
      // without a cover it is only a walking stick, it takes people by the ankle
      st.tr = 0.001;
      Z.sayW(t, 'hak', 'tr', {});
      const n = A.n;
      if (n && A.d < 2.4 && n.type !== 'vendor') {
        const s = Math.sin(A.yaw),
          c = Math.cos(A.yaw);
        Z.whack(n, { id: 'hak', dmg: 8, vx: -s * 3.4, vz: -c * 3.4, by: e });
        fx('retez', { x: n.pos.x, z: n.pos.z });
      } else fx('svist', { x: e.pos.x, z: e.pos.z, vol: 0.4 });
    },
    step(g, t, st, dt) {
      const e = t.owner;
      if (st.tr > 0 && (st.tr += dt) > 0.5) st.tr = 0;
      if (!(st.sw > 0)) return;
      const k0 = spin(st.sw);
      st.sw += dt;
      const k = spin(st.sw);
      if (e.mine) {
        if (e.down > 0) {
          // knocked over in the middle of the turn: it falls on his own foot
          st.sw = 0;
          if (e.x.zc) ((coverOut(e.x.zc - 1, e.pos.x + 0.5, e.pos.z, t.id)), delete e.x.zc);
          return;
        }
        if (!st.done) {
          e.yaw = st.y0 + k * 6.2832;
          // whoever stands in the circle gets it with the edge, most often it is the dog on a short leash
          const s = Math.sin(e.yaw),
            c = Math.cos(e.yaw);
          for (const l of [g.npcs, g.ents])
            for (const n of l)
              if (n !== e && n.a && k > 0.12 && k < 0.93 && hyp(n.pos.x - e.pos.x - s * 0.95, n.pos.z - e.pos.z - c * 0.95) < 0.62 && n.type !== 'vendor' && !(n.down > 0) && !(n.zbC > g.time)) {
                n.zbC = g.time + 0.8;
                Z.whack(n, { id: 'poklop', dmg: 14, vx: c * 4, vy: 3.5, vz: -s * 4, by: e });
                clang(n.pos.x, n.pos.z, 0.6);
              }
        }
        if (k >= 1 && !st.done) {
          st.done = 1;
          e.yaw = st.y0;
          const A = g.aim(e, 22, { yaw: st.y0 }),
            i = e.x.zc - 1;
          delete e.x.zc;
          g.shootAt(e, 'poklop', A, { sp: 15, up: 0.1, d: { h: i, t: t.id }, from: [e.pos.x + Math.sin(A.yaw) * 0.9, e.pos.y + 1.1, e.pos.z + Math.cos(A.yaw) * 0.9] });
          fx('start', { x: e.pos.x, z: e.pos.z, vol: 0.5 });
          g.juice ? g.juice('throw', e.pos, 1) : g.shake(0.15, e);
        }
      }
      if (st.sw > 0.85) st.sw = 0;
    },
    msg: {
      sw(g, t) {
        stOf(t, 'hak').sw = 0.001;
        stOf(t, 'hak').done = 1;
      },
      tr(g, t) {
        stOf(t, 'hak').tr = 0.001;
      },
    },
    away(g, t) {
      const e = t.owner;
      // the cover is not a thing for a back, it stays here
      if (e.x.zc && e.mine) {
        coverOut(e.x.zc - 1, e.pos.x + Math.cos(e.yaw) * 0.5, e.pos.z - Math.sin(e.yaw) * 0.5, t.id);
        delete e.x.zc;
      }
    },
    carry(g, t, m) {
      m.children[1].visible = false;
    },
    pose(g, t, a, m, st) {
      const c = m.children[1],
        full = !!t.owner.x.zc;
      let x = -0.24,
        y = full ? 0.86 : 0.8,
        z = 0.2,
        pi = full ? -0.02 : 0.75,
        out = 0;
      if (st.sw > 0) {
        out = clamp(st.sw / 0.12) * (1 - clamp((st.sw - 0.6) / 0.25));
        x = mix(x, -0.02, out);
        y = mix(y, 1.08, out);
        z = mix(z, 0.42, out);
      }
      if (st.tr > 0) {
        const k = Math.sin(clamp(st.tr / 0.5) * Math.PI);
        z = mix(z, 0.55, k);
        y = mix(y, 0.7, k);
        pi = mix(pi, 0.55, k);
      }
      Z.twist(a, 0, full ? 0.08 - out * 0.2 : 0);
      Z.at(a, x, y, z, w1);
      Z.reach(a, 'R', w1);
      if (out > 0.3 || full) {
        Z.at(a, x + 0.1, y, z, w2);
        Z.reach(a, 'L', w2);
      }
      m.position.copy(w1);
      Z.turn(a, m, pi, 0, 0);
      c.visible = full;
      // hangs on the hook, in the turn it lifts and flies flat behind him
      const h = 1.57 * (1 - out) + 0.1;
      c.rotation.set(h, 0, 0);
      c.position.set(Math.sin(g.time * 3) * 0.015, -0.11 - Math.sin(h) * 0.17, 0.76 + Math.cos(h) * 0.17);
    },
  });
  const clang = (x, z, vol) => {
    sample('plech', { x, z, vol, rate: 0.55 });
    fx('cink', { x, z, vol: vol * 0.35 });
  };
  g.defShot('poklop', {
    mesh: () => part('poklop'),
    r: 0.3,
    g: 3.2,
    life: 4.5,
    low: 0.05,
    hit(g, q, n) {
      if (q.gr && hyp(q.vx, q.vz) < 3) return false;
      Z.whack(n, { id: 'poklop', dmg: 25, vx: q.vx * 0.42, vy: 4.6, vz: q.vz * 0.42, by: q.by });
      clang(q.x, q.z, 0.9);
      if (!n.team && !small(n)) sayOnce(n, TX.poklopem);
      q.vx *= 0.9;
      q.vz *= 0.9;
      return false; // it goes on, a queue is a queue
    },
    wall(g, q) {
      clang(q.x, q.z, 0.9);
      g.shake(0.12, g.me);
      q.hits.length = 0; // back from a tree it hits also the one who threw it
      return false;
    },
    land(g, q) {
      if (!q.gr) clang(q.x, q.z, 0.4);
      q.gr = 1;
      q.vy = 0;
      if (hyp(q.vx, q.vz) > 1.3) return false;
    },
    step(g, q, dt) {
      if (!q.gr) return;
      const f = Math.exp(-1.5 * dt);
      q.vx *= f;
      q.vz *= f;
      if (every('zbjis', 0.06)) g.parts.add(q.x, q.y + 0.02, q.z, -q.vx * 0.2, 0.9, -q.vz * 0.2, { c: [1, 0.7, 0.25], glow: 1.5, s: 0.02, g: 5, d: 0.35 });
    },
    look(g, q, dt) {
      q.ro = (q.ro || 0) + dt * (4 + hyp(q.vx, q.vz) * 1.3);
      q.m.rotation.set(q.gr ? 0 : 0.12, q.ro, 0, 'YXZ');
    },
    end(g, q) {
      if (q.mine) coverOut(q.d.h, q.x, q.z, q.d.t);
    },
  });
  Z.defItem('poklop', {
    mesh: () => part('poklop'),
    step(g, q) {
      q.m.visible = hyp(q.x - g.cam.p.x, q.z - g.cam.p.z) < 70;
      const k = Math.max(0, 1 - q.t * 1.2); // rattles down like a coin
      q.m.position.y = q.pos.y + 0.03 + k * 0.05;
      q.m.rotation.set(Math.sin(q.t * 26) * 0.16 * k, q.d.yaw || 0, Math.cos(q.t * 26) * 0.16 * k);
    },
  });
  Z.mouth.poklop = { mesh: () => part('poklop'), f: 0.2, y: -0.06, rot: [0.25, 0, 0] };

  // ============================================================ hands and teeth
  const has = (t, id) => t.guns.$a === id;
  const give = (e, k) => {
    // from the dog's mouth into the owner's hands
    const o = e.team.owner;
    if (e.x.zw) Z.apply(o, 'chyt', {});
    else if (k === 'kapr') Z.apply(o, 'mas', { k, w: e.zw ?? 0.3 });
    else Z.apply(o, 'mas', { k, h: e.x.zh });
    delete e.x.zt;
    delete e.x.zh;
    delete e.x.zw;
    fx('klik', { x: e.pos.x, z: e.pos.z });
  };
  // the owner gets a thing into his hands, runs on his phone
  Z.defEff('mas', (g, o, a) => {
    const t = o.team;
    if (a.k === 'kapr') {
      delete o.x.zg;
      stOf(t, 'kapr').wet = a.w;
      stOf(t, 'kapr').lost = 0;
      if (a.w < 0.06) o.x.zd = 1;
      else delete o.x.zd;
    } else o.x.zc = a.h;
    if (t.guns.$a === (a.k === 'kapr' ? 'kapr' : 'hak') && o.mine && t === g.team0) g.setGun(t.guns.$a);
  });
  Z.acts.push((g, e) => {
    const t = e.team;
    if (e.down > 0) return null;
    if (e.kind === 'owner') {
      if (e.x.zg) {
        const q = Z.itemNear(e, 'kapr', 1.7);
        if (q && q.d.t === t.id)
          return {
            i: '🐟',
            n: q.d.s ? 'VYLOVIT' : 'CHYTIT',
            pri: 5,
            f() {
              if (Z.take(q)) Z.eff.mas(g, e, { k: 'kapr', w: q.d.s ? 1 : q.d.w });
              fx('plesk', { x: q.x, z: q.z });
            },
          };
      }
      if (has(t, 'kapr') && e.x.zd && !e.x.zg && t.beer > 0.2)
        return {
          i: '🐟',
          n: 'DÁT MU LOKNOUT',
          pri: 3,
          f() {
            // your own beer. He is happy, the glass is empty and the dog can tell
            t.beer = 0;
            soak(t);
            sample('nalit', { vol: 0.6 });
            fx('krk', { x: e.pos.x, z: e.pos.z, vol: 0.7 });
            g.sendTeam(t);
          },
        };
      if (has(t, 'hak')) {
        if (e.x.zc) {
          const h = holeAt(e, 1.5, 1);
          if (h && h.i === e.x.zc - 1)
            return {
              i: '🕳️',
              n: 'ZAKRÝT',
              pri: 5,
              f() {
                delete e.x.zc;
                Z.hole(h.i, 0);
              },
            };
          return null;
        }
        const q = Z.itemNear(e, 'poklop', 1.6);
        if (q)
          return {
            i: '🥏',
            n: 'ZAHÁKNOUT',
            pri: 5,
            f() {
              if (!Z.take(q)) return;
              Z.eff.mas(g, e, { k: 'poklop', h: q.d.h + 1 });
              sample('plech', { x: e.pos.x, z: e.pos.z, vol: 0.5, rate: 0.7 });
            },
          };
        const h = holeAt(e, 1.6, 0);
        if (h)
          return {
            i: '🕳️',
            n: 'ZVEDNOUT',
            pri: 5,
            f() {
              Z.hole(h.i, 1);
              Z.eff.mas(g, e, { k: 'poklop', h: h.i + 1 });
              // he steps back, the hole is his own problem only a second later
              e.zsT = g.time + 1.6;
              e.vx -= Math.sin(e.yaw) * 3;
              e.vz -= Math.cos(e.yaw) * 3;
            },
          };
      }
      return null;
    }
    // ---------- dog
    if (e.x.zt === 'kapr' || e.x.zt === 'poklop') {
      const k = e.x.zt,
        h = k === 'poklop' && holeAt(e, 1.4, 1);
      if (h && h.i === e.x.zh - 1)
        return {
          i: '🕳️',
          n: 'ZAKRÝT',
          pri: 6,
          f() {
            delete e.x.zt;
            delete e.x.zh;
            Z.hole(h.i, 0);
          },
        };
      return {
        i: '🦷',
        n: 'PUSTIT',
        pri: 5,
        f() {
          k === 'kapr' ? Z.put('kapr', e.pos.x + Math.sin(e.yaw) * 0.6, e.pos.z + Math.cos(e.yaw) * 0.6, e.x.zw ? { t: t.id, w: 1, wild: 1 } : { t: t.id, w: e.zw ?? 0.3 }) : coverOut(e.x.zh - 1, e.pos.x + Math.sin(e.yaw) * 0.7, e.pos.z + Math.cos(e.yaw) * 0.7, t.id);
          delete e.x.zt;
          delete e.x.zh;
          delete e.x.zw;
        },
      };
    }
    const q = Z.itemNear(e, 'kapr', 1.5) || Z.itemNear(e, 'poklop', 1.5);
    if (q && !e.x.zt && (q.k === 'poklop' || q.d.t === t.id)) return { i: '🦷', n: 'VZÍT', pri: 5, f: () => grab(e, q) };
    const o = t.owner;
    if (has(t, 'kapr') && o.x.zd && !o.x.zg && e.pee > 0.2 && e.dist(o) < 2.2 && !e.peeing) return { i: '💦', n: 'POKROPIT', pri: 5, f: () => water(e, o) };
    return null;
  });
  const grab = (e, q) => {
    if (!Z.take(q)) return;
    fx('kousnuti', { x: e.pos.x, z: e.pos.z });
    e.x.zt = q.k;
    if (q.d.wild) e.x.zw = 1;
    else if (q.k === 'kapr') e.zw = q.d.s ? 1 : q.d.w;
    else e.x.zh = q.d.h + 1;
    e.zg0 = g.time;
  };
  // he lifts his leg over the carp, and Oldřich comes to life. Nobody says anything
  const water = (e, o) => {
    e.a.do('pee', 1.3);
    e.pee = Math.max(0, e.pee - 0.22);
    e.yaw = Math.atan2(o.pos.x - e.pos.x, o.pos.z - e.pos.z) + 1.2;
    for (let i = 0; i < 9; i++)
      Z.later(0.2 + i * 0.09, () => {
        const p = o.a.hand('R', V3()),
          r = e.a.rear(V3());
        g.parts.add(r.x, r.y + 0.1, r.z, (p.x - r.x) * 1.7, 2.6, (p.z - r.z) * 1.7, { c: [0.9, 0.82, 0.2], s: 0.035, g: 6, d: 0.7 });
      });
    fx('plesk', { x: o.pos.x, z: o.pos.z, vol: 0.4 });
    if (o.mine) soak(e.team, 1, 1);
    else Z.sayW(e.team, 'kapr', 'wet', { p: 1 });
  };
  Z.water = water;
  Z.grab = grab;

  // the dog brings it: next to his owner it changes hands by itself
  Z.giveStep = () => {
    for (const t of g.teams) {
      const d = t.dog,
        k = d.x.zt;
      if (!d.mine || !k || g.time - (d.zg0 || 0) < 0.6 || d.dist(t.owner) > 1.7 || t.owner.down > 0) continue;
      if (k === 'kapr' && (t.owner.x.zg || d.x.zw)) give(d, 'kapr');
      else if (k === 'poklop' && has(t, 'hak') && !t.owner.x.zc) give(d, 'poklop');
    }
  };

  // ============================================================ the robot half
  // a robot dog fetches and waters, half a second late and not always at once
  Z.botDog = (g, e, dt) => {
    const t = e.team,
      o = t.owner;
    if (e.down > 0 || e.ovz || e.thr || t.sp || g.tug || g.duel || o.ctl !== 'me') return false;
    if (e.x.zt) {
      if (e.x.zt !== 'kapr' && e.x.zt !== 'poklop') return false;
      g.steer(e, o.pos.x, o.pos.z, 1, dt, false, 1.1);
      return true;
    }
    const want = o.x.zg || Z.items.some(q => q.d.wild && q.d.t === t.id) ? 'kapr' : has(t, 'hak') && !o.x.zc ? 'poklop' : null,
      q = want && Z.items.find(q => q.k === want && q.d.t === t.id && q.t > 0.8 && !q.d.s && hyp(q.x - e.pos.x, q.z - e.pos.z) < 26);
    if (q) {
      if (g.steer(e, q.x, q.z, 1, dt, hyp(q.x - e.pos.x, q.z - e.pos.z) > 5, 1.0)) grab(e, q);
      return true;
    }
    if (has(t, 'kapr') && o.x.zd && !o.x.zg && e.pee > 0.25 && !e.peeing && (o.sp || 0) < 1) {
      if ((e.zbW = (e.zbW || 0) + dt) < 2.5) return false;
      if (g.steer(e, o.pos.x, o.pos.z, 0.7, dt, false, 1.5)) {
        e.zbW = -4;
        water(e, o);
      }
      return true;
    }
    return false;
  };
  // a robot owner hits what the dog has just barked at
  Z.botBark = e => {
    const t = e.team,
      o = t.owner;
    if (o.ctl !== 'bot' || !o.mine) return;
    let b = null,
      bd = 5;
    for (const n of g.npcs) {
      const d = hyp(n.pos.x - e.pos.x, n.pos.z - e.pos.z);
      if (n.a && n.type !== 'vendor' && !(n.down > 0) && d < bd) ((b = n), (bd = d));
    }
    const h = has(t, 'hak') && !o.x.zc && holeAt(e, 3, 0);
    if (h) o.zbB = { h, t: g.time + 7 };
    else if (b && t.guns.$a) o.zbB = { n: b, t: g.time + 6, w: g.time + 0.5 };
  };
  Z.botOwner = (g, e, dt) => {
    const B = e.zbB,
      t = e.team;
    if (e.x.zg) {
      const q = Z.items.find(q => q.k === 'kapr' && q.d.t === t.id && hyp(q.x - e.pos.x, q.z - e.pos.z) < 20);
      if (q && q.t > 2) {
        if (g.steer(e, q.x, q.z, 0.9, dt, false, 1.2)) (Z.take(q), Z.eff.mas(g, e, { k: 'kapr', w: q.d.s ? 1 : q.d.w }));
        return true;
      }
    }
    if (!B) return false;
    if (g.time > B.t || e.down > 0 || t.sp || e.ovz) {
      e.zbB = null;
      return false;
    }
    if (B.h) {
      if (g.steer(e, B.h.x, B.h.z, 0.8, dt, false, 1.2)) {
        e.zbB = null;
        Z.hole(B.h.i, 1);
        Z.eff.mas(g, e, { k: 'poklop', h: B.h.i + 1 });
        e.zsT = g.time + 1.6;
      }
      return true;
    }
    const n = B.n,
      far = t.guns.$a === 'hak' && e.x.zc ? 14 : 1.7,
      d = hyp(n.pos.x - e.pos.x, n.pos.z - e.pos.z);
    if (g.time < B.w) return false;
    if (d > far) {
      g.steer(e, n.pos.x, n.pos.z, 1, dt, true, 0.8);
      return true;
    }
    e.in.m = 0;
    e.zbB = null;
    g.zbFire(t, 0, { yaw: Math.atan2(n.pos.x - e.pos.x, n.pos.z - e.pos.z) });
    return true;
  };
}
export { refOf, byRef, mineToMove, damp };
