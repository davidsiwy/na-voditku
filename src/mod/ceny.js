// Last orders, photos, records (owner of the part: ceny). Pieces live in src/ceny.
import { Vaclav } from '../ceny/vaclav.js';
import { Deska } from '../ceny/deska.js';
import { Vecer } from '../ceny/vecer.js';
import { record, prebito, mergeRek, jmeno } from '../ceny/rekordy.js';
import { REKORDY, T as TX } from '../ceny/texty.js';
import { karta, poslat } from '../ceny/sdilet.js';
import { fx } from '../audio.js';
const DEN = 14 * 60; // own clock until the day of `svet` is here
const CSS = `
html.ceny #map,html.ceny #mon,html.ceny #why,html.ceny #mis,html.ceny #top,html.ceny #st,html.ceny #nose,html.ceny #cds,html.ceny .b_leash,html.ceny .b_need,html.ceny .b_gun,html.ceny .b_rocket,html.ceny:not(.cenyf) .bub,html.ceny #wp,html.ceny .pop,html.ceny #toast,html.ceny .way{display:none!important}
.krida{position:absolute;left:50%;top:calc(14px + var(--sat));z-index:6;transform:translateX(-50%);background:#1f2a26;color:#f4f0e2;border:4px solid #6b4326;padding:7px 18px 5px;font-size:17px;font-weight:800;white-space:nowrap;max-width:88vw;overflow:hidden;text-overflow:ellipsis;animation:dn .4s var(--sp),kr0 .4s 2.8s forwards}
@keyframes kr0{to{opacity:0}}
.port .krida{top:calc(196px + var(--sat))}
.blesk{position:absolute;inset:0;z-index:20;background:#fff;animation:kr0 .8s .05s forwards}
#ui .polaroid{position:absolute;right:calc(16px + var(--sar,0px));top:calc(62px + var(--sat));z-index:7;width:138px;background:#fffaf0;padding:6px 6px 5px;box-shadow:0 6px 18px #0007;transform:rotate(-3deg);animation:up .5s var(--sp);transition:transform .5s,opacity .5s}
.polaroid u{display:block;text-decoration:none;font-size:14px;font-weight:800;line-height:1;padding:2px 0 5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.polaroid i{display:block;height:84px;background:#444 center/cover}.polaroid b{display:block;font-size:17px;padding-top:6px;line-height:1}
#ui .polaroid.pryc{transform:translateX(200px) rotate(9deg);opacity:0}
.port .polaroid{top:calc(200px + var(--sat))}
.stz{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px}
.stz button{background:#f3ecd9;padding:8px 8px 9px;text-align:left}.stz i{display:block;aspect-ratio:1.6;background:#555 center/cover}.stz b{display:block;font-size:14px;line-height:1.15;margin:7px 2px 6px;min-height:32px;font-weight:700}.stz u{display:inline-block;background:var(--g);color:#fff;text-decoration:none;padding:7px 14px 5px;font-size:15px}`;
const panel = g => {
  const C = g.ceny,
    l = C.vecer.drive().slice().reverse(),
    can = !C.vecer.S && g.time - (C.vecer.lastEnd ?? -999) > 60;
  const p = g.ui.panel(TX.deska, l.length ? '<div class=stz></div>' : `<p class=nt>${TX.prazdno}</p>`, can ? [TX.zvon, () => (g.ui.close(), C.vecer.zvon())] : null);
  const q = p.querySelector('.stz');
  for (const w of l) {
    const b = document.createElement('button');
    b.innerHTML = '<i></i><b></b><u></u>';
    b.children[0].style.backgroundImage = `url(${w.u})`;
    b.children[1].textContent = w.t;
    b.children[2].textContent = TX.poslat;
    q.append(b);
    let f = null;
    const im = new Image();
    im.onload = () => karta(g, { ...w, img: im, win: !w.v || w === l[0] ? 1 : 0 }).then(r => (f = r));
    im.src = w.u;
    b.onclick = () => {
      fx('klik');
      f && poslat(f);
    };
  }
};
const postav = g => {
  // on the grass across the path from the pub, looking at it, so the pub is behind everybody in the last photo
  if ((g.isl || 'park') !== 'park') return;
  g.ceny.deska = new Deska(g, -152, 91.6, Math.PI);
};
export default {
  id: 'ceny',
  order: 5, // during the show the robot belongs to the board, nobody else moves him
  init(g) {
    const st = document.createElement('style');
    st.textContent = CSS;
    document.head.append(st);
    const C = (g.ceny = { jmeno, schovej: [] });
    C.vaclav = new Vaclav(g);
    C.vecer = new Vecer(g);
    postav(g);
    g.record = (k, v, e, o) => record(g, k, v, e, o);
    g.defRekord = (k, o) => (REKORDY[k] = { d: 0, u: '', min: 0, ...o });
    g.foto = (k, e, o) => C.vaclav.foto(k, e, o);
    g.posledni = () => C.vecer.zvon();
    this.t = 0;
  },
  step(g, dt) {
    const C = g.ceny,
      V = C.vecer;
    if (g.time > 4) C.vaclav.ready();
    C.vaclav.step(dt);
    if (C.deska) C.deska.step(dt, g.me.pos);
    if (V.S) V.step(dt);
    else if (g.ui.game && V.klic !== V.key()) V.obnov();
  },
  host(g, dt) {
    // main alone has no day yet
    if (g.day !== undefined || g.paused || !g.ceny.deska) return;
    this.t += dt;
    if (this.t > DEN && !g.busy()) {
      this.t = 0;
      g.ceny.vecer.zvon();
    }
  },
  act(g, e) {
    const D = g.ceny.deska;
    if (!D || Math.hypot(e.pos.x - D.x, e.pos.z - D.z) > 2.6) return null;
    return { i: '📌', n: 'DESKA', pri: 4, f: () => panel(g) };
  },
  bot(g, e) {
    if (!g.vecer) return false;
    e.in.m = 0;
    e.in.run = false;
    return true;
  },
  msg: {
    zvon(g) {
      g.ceny.vecer.zvon(1, 0.1);
      this.t = 0;
    },
    nab(g, o) {
      g.ceny.vecer.S && g.ceny.vecer.S.of.push(...o.l.slice(0, 3));
    },
    vyb(g, o) {
      g.ceny.vecer.vybrano(o.l.slice(0, 3));
    },
    fo(g, o, who) {
      g.ceny.vecer.kus(o, who === g.team0);
    },
    ne(g, o) {
      g.ceny.vecer.S && g.ceny.vecer.S.busy.add(o.t);
    },
    hl(g, o) {
      const t = g.teams.find(q => q.id === o.t);
      t && g.ceny.vecer.hlas(o.dog ? t.dog : t.owner, o.i, 1);
    },
    pryc(g, o, who) {
      if (who === g.team0) g.ceny.vecer.odejdi();
    },
    vit(g, o) {
      g.ceny.vecer.vitez(o.i | 0);
    },
    rek(g, o) {
      prebito(g, o);
    },
  },
  on: {
    bell(o, g) {
      // the day of svet: a few seconds to finish what you are holding, then the show brings the morning
      setTimeout(() => g.simHost() && g.ceny.vecer.zvon(), 6000);
    },
    island(o, g) {
      const C = g.ceny;
      if (o.id !== 'park') C.deska = null;
      else if (!C.deska) {
        postav(g);
        C.vecer.klic = null;
      }
    },
    cink(o, g) {
      if (o.t === g.team0 && o.t.owner.mine) g.ceny.vecer.hlas(o.t.owner);
    },
    bark(o, g) {
      if (o.e.team === g.team0 && o.e.mine) g.ceny.vecer.hlas(o.e);
    },
    hurt(o, g) {
      if ((o.n && o.n.team === g.team0) || (o.by && o.by.team === g.team0)) g.ceny.vecer.rana = g.time;
    },
    knock(o, g) {
      g.ceny.vaclav.srazil(o.n, o.by);
    },
    poop(o, g) {
      if (o.e.mine) g.record('hovno', 390 * (0.8 + (o.e.fat || 0) * 0.7) ** 3, o.e);
    },
    steal(o, g) {
      if (o.e.team === g.team0) setTimeout(() => o.e.a && g.foto('kradez', o.e, { s: 46, b: o.n }), 700);
    },
    pee(o, g) {
      if (!o.e.mine) return;
      const n = g.npcs.find(q => q.a && !q.quad && Math.hypot(q.pos.x - o.x, q.pos.z - o.z) < 0.9);
      if (n) g.foto('mokro', n, { s: 66, b: o.e });
    },
    find(o, g) {
      if (o.e.team === g.team0 && o.e.mine) g.foto('nalez', o.e, { s: 30 + (o.gold ? 20 : 0) });
    },
    ulov(o, g) {
      if (o.t === g.team0) g.record('naklad', o.kg || 0, o.e && o.e.team ? o.e : g.team0.dog);
    },
    alfa(o, g) {
      g.foto('alfa', g.team0.dog, { s: 88 });
    },
  },
  sync(g, send) {
    // whoever comes later finds the last complaints on the board
    if (!g.net) return;
    const V = g.ceny.vecer;
    for (const q of V.drive().slice(-3)) V.posli({ ...q, u: undefined, win: 1, rek: 1, old: 1 }, q.u);
  },
  merge(a, b) {
    a.rek = mergeRek(a.rek, b.rek);
    a.c = Math.max(a.c || 0, b.c || 0);
    a.st ||= {};
    for (const k in b.st || {}) a.st[k] = Math.max(a.st[k] || 0, b.st[k]);
    return a;
  },
};
