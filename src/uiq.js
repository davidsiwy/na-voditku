// Quest interface: level ring, cards, phone messages, talking to people, the diary.
import { STORY, SIDE, BIZ, ACH, RANK, CH, LOCK, xpFor, lvlOf } from './story.js';
import { FINDS, RAR, GOAL } from './data.js';
import { fx } from './audio.js';
import { speak, speaking, hush } from './hlasy/hlas.js';
import { V3 } from './actors.js';
import { TERR } from './coop.js';
import { NEWS } from './news.js';
const $ = (h, p) => {
    const t = document.createElement('template');
    t.innerHTML = h.trim();
    const e = t.content.firstChild;
    if (p) p.append(e);
    return e;
  },
  esc = s => String(s).replace(/[<>&"]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' })[c]),
  clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const kc = v => Math.round(v).toLocaleString('cs-CZ') + ' Kč',
  bar = k => `<u class=pb><i style="transform:scaleX(${clamp(k).toFixed(3)})"></i></u>`,
  pick = a => a[Math.floor(Math.random() * a.length)],
  rank = l => RANK[Math.min(RANK.length, l) - 1];
export const kgs = k => (k < 0.01 ? Math.max(1, Math.round(k * 1000)) + ' g' : k < 1 ? Math.round(k * 100) * 10 + ' g' : k.toFixed(k < 10 ? 1 : 0).replace('.', ',') + ' kg');
export const uiq = {
  // ---------- level around the little map ----------
  qInit() {
    const m = this.hud.querySelector('#map');
    $('<svg id=lvr viewBox="0 0 124 124"><circle cx=62 cy=62 r=58></circle><circle class=p cx=62 cy=62 r=58></circle></svg>', m);
    this.lvb = $('<b id=lv>1</b>', m);
    this.lvp = m.querySelector('.p');
    this.cds = $('<div id=cards></div>', this.root);
    this.cq = [];
    this.bq = [];
  },
  xpBar(g) {
    const x = g.team0.xp || 0,
      l = lvlOf(x),
      a = xpFor(l),
      k = clamp((x - a) / (xpFor(l + 1) - a));
    if (this._lv !== l) {
      this._lv = l;
      this.lvb.textContent = l;
      this.lvb.classList.remove('up');
      void this.lvb.offsetWidth;
      this.lvb.classList.add('up');
    }
    this.lvp.style.strokeDashoffset = (364.4 * (1 - k)).toFixed(1);
  },
  // ---------- small cards, one after another ----------
  card(i, t, s, o = {}) {
    if (this.cq.length > 7) this.cq.splice(2, 1);
    this.cq.push({ i, t, s, d: 3.4, ...o });
  },
  phone(s) {
    if (s) return; // no orders by phone
    this.card('📱', s.w, s.say, { d: 8, ph: 1, id: s.id });
  },
  // ---------- big announcements wait until nothing else is in the way ----------
  levelUp(l, un) {
    if (l) return; // no levels
    this.bq = this.bq.filter(b => b.k !== 'l');
    this.bq.push({ k: 'l', d: 3.6, h: `<small>LEVEL</small><b>${l}</b><em>${esc(rank(l))}</em>${un.length ? `<p>${un.map(u => `<span>🔓 ${esc(u)}</span>`).join('')}</p>` : ''}` });
  },
  chapter(n, name) {
    this.bq.push({ k: 'c', d: 3.8, h: `<small>KAPITOLA ${n}</small><b class=nm2>${esc(name)}</b>` });
  },
  qFrame(dt, g) {
    if (this.cc) {
      this.cc.d -= dt;
      if (this.cc.d <= 0) {
        this.cc.el.remove();
        this.cc = null;
        this.root.classList.remove('cd');
      }
    } else if (this.cq.length && !this.bc && !this.bq.length && !this.pn && !g.paused) {
      const c = (this.cc = this.cq.shift());
      c.d = this.cq.length > 2 ? Math.min(c.d, 2.2) : c.d;
      c.el = $(`<div class="crd pt${c.ph ? ' ph' : ''}"><i>${c.i}</i><div><b>${esc(c.t)}</b><span>${esc(c.s || '')}</span></div></div>`, this.cds);
      this.root.classList.add('cd');
      if (c.ph) fx('zprava');
      c.el.onclick = () => {
        if (c.id) {
          g.pin = c.id;
          g.qT = null;
          this.toast('Úkol máš nahoře');
        }
        c.d = 0;
      };
    }
    if (this.bc) {
      this.bc.d -= dt;
      if (this.bc.d <= 0) {
        this.bc.el.remove();
        this.bc = null;
      }
    } else if (this.bq.length && !this.cc && !this.pn && !this.tg && !g.duel && !g.paused && !(this.fc && this.fc.isConnected)) {
      const b = (this.bc = this.bq.shift());
      b.el = $(`<div id=big class=${b.k}><div>${b.h}</div></div>`, this.root);
      if (b.k === 'l') {
        const p = g.me.a.headTop(V3());
        for (let i = 0; i < 26; i++) g.parts.burst(p, 1, [Math.random(), Math.random(), Math.random()], { v: 3, up: 4, s: 0.05, glow: 0.6, g: 5, d: 1.6 });
      } else fx('ukol');
    }
    if (this.dl_) this.dlgTick(dt, g);
  },
  // ---------- talking: the camera looks into the face, the words come one by one ----------
  talk(s, g) {
    const n = g.giver(s);
    if (this.pn || !n || !n.a || g.paused) return;
    const I = this.in;
    I.x = I.y = I.m1 = I.x2 = I.y2 = 0;
    I.run = I.act = I.snf = false;
    this.fire = 0;
    g.dlg = { n, s };
    const L = s.gift ? `<span>🎁 vodítko</span>` : '';
    const el = (this.pn = $(
      `<div id=dlg class=pt><b class=who>${s.i} ${esc(s.w)}</b><p></p><div class=rw><span>${esc(s.o)}${s.c > 1 ? ` ${s.c}×` : ''}</span><span>💰 ${kc(s.r)}</span><span>⭐ ${s.xp}</span>${L}</div><div class=bb><button class="go ok" data-y=1><k>E</k>Beru to</button><button class=go data-y=0><k>Q</k>Teď ne</button></div></div>`,
      this.root,
    ));
    el._dlg = 1;
    document.documentElement.classList.add('dlg');
    this.dl_ = { s, n, i: 0, t: 0, p: el.querySelector('p') };
    el.addEventListener('pointerup', e => {
      const b = e.target.closest('[data-y]');
      this.dlgEnd(b ? +b.dataset.y : -1);
    });
    fx('klik');
    speak(n, s.say, { force: 1, now: 1 });
  },
  dlgTick(dt, g) {
    const d = this.dl_,
      l = d.s.say;
    d.t += dt;
    if (d.i < l.length) {
      const k = Math.min(l.length, Math.floor(d.t * 44));
      if (k !== d.i) {
        d.i = k;
        d.p.textContent = l.slice(0, k);
        if ((k & 3) === 0 && !speaking(d.n)) fx('hlas', { p: d.n.def.sex === 'f' ? 1.7 : 0.9, vol: 0.18 });
      }
      if (d.n.a) {
        d.n.a.face.talk = 0.3;
      }
    }
    if (!d.n.a) this.dlgEnd(0, 1);
  },
  dlgEnd(y, now) {
    const d = this.dl_,
      g = this.game;
    if (!d) return;
    if (!now && d.t < 0.35) return;
    if (d.i < d.s.say.length && !now) {
      d.i = d.s.say.length;
      d.p.textContent = d.s.say;
      if (y < 0) return;
    }
    if (y < 0) return;
    this.dl_ = null;
    hush();
    this.close();
    if (y) {
      g.accept(d.s);
      d.n.say(
        pick([
          ['To je řeč!', 'Tak šup, čas běží.', 'Super. A nekoušej moc.'],
          ['Paráda. Držím tlapky.', 'Výborně. A potichu, ať to nevidí sousedi.'],
        ]),
        { force: 1 },
      );
    } else {
      (g.snz ||= {})[d.s.id] = g.time + 50;
      d.n.say(['Škoda. Budu tady.', 'Dneska nikdo nechce makat.'], { force: 1 });
    }
    g.ofT = undefined;
  },
  // ---------- what this is all about, shown once ----------
  introP() {
    const s = [
      ['👃', 'Vyčmuchej', 'Pes cejtí poklady. Zelená šipka ukazuje kam.'],
      ['💪', 'Vytáhni', 'Kopej a táhni. Ve dvou to jde líp.'],
      ['💰', 'Prodej', 'Ve stánku. Za prachy je lepší výbava.'],
      ['👑', 'Poraz alfu', 'Otevřeš další revír a dražší nálezy.'],
    ];
    this.panel(
      'O co tady jde',
      `<div class=intr>${s.map(([i, a, b], k) => `<div><i>${i}</i><b>${k + 1}. ${a}</b><span>${b}</span></div>`).join('')}</div><p class=nt style="opacity:1;font-size:14.5px">Porazíš tři alfáky, ovládneš celou Parukářku a jedeš na Vistu.</p>`,
      ['Jdem na to', () => this.close()],
    );
  },
  // ---------- what changed since last time ----------
  newsP() {
    this.panel('Co je novýho', `<div class=nws>${NEWS.l.map(([i, a, b]) => `<div><i>${i}</i><span><b>${a}</b>${b}</span></div>`).join('')}</div>`, ['Jdem na to', () => this.close()]);
  },
  news(old) {
    let v = 0;
    try {
      v = +localStorage.getItem('navoditkuV') || 0;
      localStorage.setItem('navoditkuV', NEWS.v);
    } catch {}
    if (old && v < NEWS.v && !this.pn) this.newsP();
  },
  // ---------- coming back ----------
  welcome(a, day, g) {
    const q = g.team0.q,
      l = g.daily();
    this.panel(
      day > 1 ? `Den ${day} v řadě` : 'Zpátky v parku',
      `${a && a.g > 20 ? `<div class=it><e>💰</e><div><h4>Podniky vydělaly ${kc(a.g)}</h4><p>Byl jsi pryč ${a.h < 1 ? Math.max(1, Math.round(a.h * 60)) + ' min' : Math.round(a.h) + ' h'}. Tržby se sčítají nejvýš 12 hodin.</p></div></div>` : ''}<h5>Dneska</h5>${l.map(d => this.qRow(q.dd[d.id] ? '✅' : '☀️', d.t, `${kc(g.dayPay())}`, '', sumv(q.c[d.id]) / d.c)).join('')}<p class=nt>Splň všechny tři a dostaneš bonus ${kc(500 + Math.min(7, q.str) * 350)}. Každej den v řadě roste.</p>`,
      ['Jdem na to', () => this.close()],
    );
  },
  qRow(i, h, d, b = '', k) {
    return `<div class="it${k === undefined ? '' : ' wb'}"><e>${i}</e><div><h4>${esc(h)}</h4><p>${esc(d)}</p>${k === undefined ? '' : bar(k)}</div>${b}</div>`;
  },
  // ---------- diary ----------
  atlasP() {
    this.logP();
  },
  logP(tab) {
    const g = this.game;
    if (!g || !g.team0 || g.paused) return;
    const t = g.team0,
      q = t.q,
      N = { ukoly: 'Úkoly', denni: 'Denní', nalezy: 'Nálezy', podniky: 'Podniky', kousky: 'Kousky', level: 'Level' };
    let cur = tab || this.logT || 'ukoly';
    const p = this.panel('Deník', '', null, 1),
      tb = p.querySelector('.tabs'),
      li = p.querySelector('.list');
    p._bag = 1;
    const btn = (txt, a, v, c = '') => `<button class="go ${c}" data-a="${a}" data-v="${v}">${txt}</button>`,
      me = g.me,
      m2 = n => Math.round(Math.hypot(n.pos.x - me.pos.x, n.pos.z - me.pos.z) / 10) * 10 + ' m';
    const V = {
      ukoly: () => {
        const cesta = `<div class=ces>${[...TERR.map((z, i) => [z.i, z.n, g.mine_(z) ? 2 : g.open_(i) ? 1 : 0]), ['🏝️', 'Vista', 0]].map(([i, n, s]) => `<span class="${s === 2 ? 'ok' : s ? 'on' : ''}"><i>${s === 2 ? '✅' : s ? i : '🔒'}</i>${n}</span>`).join('<u></u>')}</div>`;
        const m = STORY[t.m],
          ch = m ? m.ch : CH.length - 1,
          l = STORY.filter(s => s.ch === ch),
          dn = m ? l.indexOf(m) : l.length;
        let h = cesta + `<div class=chp><small>Kapitola ${ch + 1} z ${CH.length}</small><b>${esc(CH[ch])}</b>${bar(dn / l.length)}</div>`;
        if (m) {
          const nd = g.need(m),
            v = Math.min(nd, g.val(m, 'M:' + m.id));
          h += this.qRow(
            '🎯',
            m[g.role === 'dog' ? 'd' : 'o'],
            `${m.r ? kc(m.r) + ', ' : ''}${m.xp} XP${nd > 1 ? `, ${v.toLocaleString('cs-CZ')} z ${nd.toLocaleString('cs-CZ')}` : ''}`,
            btn('Ukaž cestu', 'pin', '', g.pin ? '' : 'ok'),
            v / nd,
          );
        }
        const act = SIDE.filter(s => q.a[s.id] && !q.d[s.id]);
        if (act.length)
          h +=
            '<h5>Od lidí z parku</h5>' +
            act
              .map(s => {
                const v = Math.min(s.c, sumv(q.c[s.id]));
                return this.qRow(s.i, `${s.t}`, `${s.o}${s.c > 1 ? ` ${v} z ${s.c}` : ''}. ${s.w}, ${kc(s.r)}`, btn('Ukaž cestu', 'pin', s.id, g.pin === s.id ? 'ok' : ''), v / s.c);
              })
              .join('');
        const of = g.offers();
        if (of.length) h += '<h5>Někdo tě shání</h5>' + of.map(([s, n]) => this.qRow('❗', s.w, `${s.t}, ${m2(n)}`, btn('Kde?', 'way', s.id))).join('');
        const nx = SIDE.filter(s => !q.a[s.id] && !q.d[s.id] && s.lv > g.lvl).sort((a, b) => a.lv - b.lv)[0];
        const dnS = Object.keys(q.d).length;
        h += `<p class=nt>Hotovo ${t.m} z ${STORY.length} hlavních a ${dnS} z ${SIDE.length} vedlejších úkolů.${nx ? ` Další se ozve na levelu ${nx.lv}.` : ''}</p>`;
        return h;
      },
      denni: () => {
        const l = g.daily();
        return (
          `<div class=chp><small>Den v řadě</small><b>${q.str || 1}</b></div>` +
          l
            .map(d => {
              const v = Math.min(d.c, sumv(q.c[d.id])),
                ok = q.dd[d.id];
              return this.qRow(ok ? '✅' : '☀️', d.t, ok ? 'Hotovo' : `${v} z ${d.c}, ${kc(g.dayPay())}`, '', ok ? 1 : v / d.c);
            })
            .join('') +
          this.qRow('🎁', 'Všechny tři', q.dd.b ? 'Bonus máš. Zítra jsou nový.' : `Bonus ${kc(500 + Math.min(7, q.str) * 350)}, každej den v řadě roste`, '', l.filter(d => q.dd[d.id]).length / 3)
        );
      },
      nalezy: () => {
        const n = Object.keys(t.got).length;
        return `<div class=chp><small>Sbírka</small><b>${n} z ${FINDS.length}</b>${bar(n / FINDS.length)}</div><div class=grid>${FINDS.map(f => `<div class="cell${t.got[f[0]] ? '' : ' no'}" style="border-bottom:4px solid ${RAR[f[3]][1]}"><img src="${this.thumb('f:' + f[0])}">${t.got[f[0]] ? esc(f[1]) + (t.got[f[0]] > 1 ? ' ×' + t.got[f[0]] : '') + (q.rec[f[0]] ? `<small>rekord ${kgs(q.rec[f[0]])}</small>` : '') : '???'}</div>`).join('')}</div>`;
      },
      podniky: () => `<div class=chp><small>Vyděláváš</small><b>${kc(g.income())} za minutu</b></div>` + BIZ.map(b => this.bizRow(b, g, btn, 1)).join('') + '<p class=nt>Podniky vydělávají i když nehraješ, na třetinu, nejvýš 12 hodin.</p>',
      kousky: () => {
        const n = Object.keys(q.ach).length;
        return (
          `<div class=chp><small>Kousky</small><b>${n} z ${ACH.length}</b>${bar(n / ACH.length)}</div>` +
          [...ACH]
            .sort((a, b) => (q.ach[a[0]] ? 1 : 0) - (q.ach[b[0]] ? 1 : 0))
            .map(a => {
              const v = Math.min(a[5], g.stv(a[4]));
              return this.qRow(q.ach[a[0]] ? '✅' : a[1], a[2], `${a[3]}${q.ach[a[0]] ? '' : `, ${v} z ${a[5]}`}. ${kc(a[6])}`, '', v / a[5]);
            })
            .join('')
        );
      },
      level: () => {
        const x = t.xp || 0,
          l = g.lvl,
          a = xpFor(l),
          b = xpFor(l + 1);
        let h = `<div class=chp><small>Level ${l}</small><b>${esc(rank(l))}</b>${bar((x - a) / (b - a))}<small>${(x - a).toLocaleString('cs-CZ')} z ${(b - a).toLocaleString('cs-CZ')} XP</small></div>`;
        for (let k = l + 1; k <= Math.max(16, l + 4); k++) {
          const u = g.unlocks(k);
          h += this.qRow(k, rank(k), u.length ? u.join(', ') : 'Prémie ' + kc(80 * k));
        }
        return h + '<p class=nt>XP dostaneš skoro za všechno: nálezy, úkoly, krádeže, skákání po hlavách.</p>';
      },
    };
    const draw = () => {
      p.querySelector('header small').textContent = kc(t.money);
      tb.innerHTML = Object.keys(N)
        .map(k => `<button data-t=${k} class="${k === cur ? 'on' : ''}">${N[k]}</button>`)
        .join('');
      li.innerHTML = V[cur]();
    };
    tb.onclick = e => {
      const k = e.target.closest('button')?.dataset.t;
      if (k) {
        this.logT = cur = k;
        fx('klik');
        draw();
        li.scrollTop = 0;
      }
    };
    li.onclick = e => {
      const b = e.target.closest('[data-a]');
      if (!b) return;
      const a = b.dataset.a,
        v = b.dataset.v;
      if (a === 'pin') {
        g.pin = v || null;
        g.wp = null;
        g.qT = null;
        g.nav = 1;
        g.trT = 0;
        fx('klik');
        this.close();
        return;
      }
      if (a === 'way') {
        const o = g.offers().find(z => z[0].id === v);
        if (o) {
          g.setWay({ x: o[1].pos.x, z: o[1].pos.z, i: '❗', name: o[0].w });
          this.close();
        }
      }
      if (a === 'go') {
        const pl = g.place_(v);
        if (pl) {
          g.setWay(pl);
          this.close();
        }
      }
    };
    draw();
  },
  bizRow(b, g, btn, far) {
    const t = g.team0,
      own = t.q.biz[b.id],
      lk = g.lvl < b.lv;
    return this.qRow(
      b.i,
      b.n,
      `${kc(b.inc)} za minutu${b.tags && !own ? `, chce ${b.tags} známky od alfáků (máš ${(t.tags || []).length})` : ''}`,
      own
        ? btn('Tvoje', 'x', '', 'ok')
        : lk
          ? btn('🔒 level ' + b.lv, 'x', '', 'no')
          : far
            ? btn(kc(b.p), 'go', b.id, t.money < b.p ? 'no' : '')
            : btn(kc(b.p), 'biz', b.id, t.money < b.p || (t.tags || []).length < (b.tags || 0) ? 'no' : 'ok'),
    );
  },
};
const sumv = o => {
  let s = 0;
  for (const k in o || {}) s += o[k];
  return s;
};
