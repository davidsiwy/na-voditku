// Everything about getting friends in, hiding the browser bar, sound on phones and moving a save elsewhere.
import { encode } from 'uqr';
import { rooms, crewSum } from './crew.js';
import { fx, audio, setSound, initAudio, unlock } from './audio.js';
import { lvlOf } from './story.js';
import { get, set } from './save.js';
const $ = (h, p) => {
    const t = document.createElement('template');
    t.innerHTML = h.trim();
    const e = t.content.firstChild;
    if (p) p.append(e);
    return e;
  },
  esc = s => String(s).replace(/[<>&"]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' })[c]);
const kc = v => Math.round(v).toLocaleString('cs-CZ') + ' Kč';
const qr = (url, px = 6) => {
  const q = encode(url, { ecc: 'L', border: 2 }),
    c = document.createElement('canvas');
  c.width = c.height = q.size * px;
  const x = c.getContext('2d');
  x.fillStyle = '#fff';
  x.fillRect(0, 0, c.width, c.width);
  x.fillStyle = '#24150d';
  q.data.forEach((r, j) => r.forEach((v, i) => v && x.fillRect(i * px, j * px, px, px)));
  return c;
};
const norm = s =>
  s
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/^.*room=/, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
const b64 = b =>
    btoa(String.fromCharCode(...b))
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=+$/, ''),
  un64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const pipe = async (b, S) => new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(S)).arrayBuffer());
export const packSave = async () => {
  const s = get('navoditku1');
  if (!s) return '';
  const b = new TextEncoder().encode(s);
  try {
    return 'z' + b64(await pipe(b, new CompressionStream('deflate-raw')));
  } catch {
    return 'p' + b64(b);
  }
};
export const openSave = async s => {
  try {
    const b = un64(s.slice(1)),
      t = new TextDecoder().decode(s[0] === 'z' ? await pipe(b, new DecompressionStream('deflate-raw')) : b),
      o = JSON.parse(t);
    return o && typeof o.money === 'number' ? t : null;
  } catch {
    return null;
  }
};
export const partyUi = {
  // ---------- before the game: found, continue or join a party ----------
  partyP(o) {
    const l = Object.entries(rooms())
      .sort((a, b) => b[1].t - a[1].t)
      .slice(0, 4);
    const p = this.panel(
      'Hra s kámošema',
      `<div class=it><e>🍻</e><div><h4>Založit partu</h4><p>Dostaneš odkaz a QR kód. Kámoš ho otevře a je v parku s tebou.</p></div><button class="go ok" data-a=new>Založit</button></div>${l.map(([r, s]) => `<div class=it><e>🐾</e><div><h4>${esc(r)}</h4><p>${kc(crewSum(s.cr))}${s.n && s.n.length ? ', s tebou ' + s.n.map(esc).join(', ') : ''}</p></div><button class=go data-a=go data-v="${esc(r)}">Pokračovat</button></div>`).join('')}<div class=it><e>🔑</e><div><h4>Mám kód od kámoše</h4><input id=kod placeholder="třeba pivo-parek-42" autocomplete=off autocapitalize=none spellcheck=false></div><button class=go data-a=join>Připojit</button></div><p class=nt>Hraje až 6 lidí ve třech dvojicích. Jeden je páníček, druhej jeho pes. Volný místa hrajou roboti. Peníze a úkoly máte společný.</p>`,
    );
    p.addEventListener('click', e => {
      const b = e.target.closest('[data-a]');
      if (!b) return;
      fx('klik');
      const a = b.dataset.a;
      if (a === 'new') {
        this.close();
        o.onStart('party');
      } else {
        const r = a === 'go' ? b.dataset.v : norm(p.querySelector('#kod').value);
        if (!r) return this.toast('Napiš kód');
        o.onJoin(r, document.querySelector('#nm')?.value.trim());
      }
    });
  },
  // ---------- during the game: who is here and how to get in ----------
  invite() {
    this.lobbyP();
  },
  lobbyP() {
    const g = this.game,
      u = this.onInvite(),
      r = g.net.room;
    const p = this.panel(
      'Parta ' + r,
      `<div class=lob><div class=qr></div><div class=lr><div class=pl2></div><button class="go ok" data-a=send>📤 Poslat odkaz</button><button class=go data-a=copy>📋 Kopírovat</button></div></div><p class=nt>Kámoš naskenuje kód foťákem nebo otevře odkaz. Kód party je <b>${esc(r)}</b>.</p>`,
      ['Jdem hrát', () => this.close()],
    );
    p._lob = 1;
    p.querySelector('.qr').append(qr(u));
    const d = (this.lobDraw = () => {
      if (this.pn !== p) {
        this.lobDraw = null;
        return;
      }
      const I = g.info || {},
        L = [[I.n || 'Ty', g.role, 1], ...[...g.net.peers.values()].filter(q => q.me.set).map(q => [q.me.n + (g.net.awake(q) ? '' : ' 💤'), q.me.r, 0])];
      p.querySelector('.pl2').innerHTML =
        L.map(([n, ro, me]) => `<span class=on>${ro === 'dog' ? '🐕' : '🧍'} ${esc(n)}${me ? ' (ty)' : ''}</span>`).join('') +
        (L.length < 6 ? `<span>${L.length < 2 ? 'Čekám na kámoše…' : `ještě ${6 - L.length} ${6 - L.length === 1 ? 'místo' : 6 - L.length < 5 ? 'místa' : 'míst'}`}</span>` : '');
    });
    d();
    p.addEventListener('click', async e => {
      const a = e.target.closest('[data-a]')?.dataset.a;
      if (!a) return;
      fx('klik');
      if (a === 'send' && navigator.share) {
        try {
          await navigator.share({ title: 'Na vodítku', text: 'Pojď na Parukářku. Jeden drží vodítko, druhej je pes.', url: u });
          return;
        } catch (er) {
          if (er.name === 'AbortError') return;
        }
      }
      try {
        await navigator.clipboard.writeText(u);
        this.toast('Odkaz zkopírovanej, pošli ho kámošům');
      } catch {
        this.toast(u);
      }
    });
  },
  // ---------- browser bars on a phone ----------
  bars() {
    const el = document.documentElement,
      ua = navigator.userAgent,
      ios = /iPhone|iPod/.test(ua),
      alone = navigator.standalone || matchMedia('(display-mode: standalone)').matches || matchMedia('(display-mode: fullscreen)').matches,
      rq = el.requestFullscreen || el.webkitRequestFullscreen;
    this.alone = !!alone;
    this.ios = ios;
    if (alone) return;
    const bt = (this.lista = $('<button id=lista class=hide>👆 Schovat lištu</button>', this.root));
    if (!ios) {
      if (!rq || !matchMedia('(pointer:coarse)').matches) return;
      this.goFull = () => {
        if (document.fullscreenElement || document.webkitFullscreenElement) return;
        try {
          const q = rq.call(el, { navigationUI: 'hide' });
          q &&
            q.then &&
            q
              .then(() => {
                try {
                  const l = screen.orientation && screen.orientation.lock && screen.orientation.lock('landscape');
                  l && l.catch && l.catch(() => {});
                } catch {}
              })
              .catch(() => {});
        } catch {}
      };
      const f = () => bt.classList.toggle('hide', !!(document.fullscreenElement || document.webkitFullscreenElement));
      bt.onclick = () => this.goFull();
      document.addEventListener('fullscreenchange', f);
      document.addEventListener('webkitfullscreenchange', f);
      f();
      return;
    }
    // iPhone: a tall page, one swipe makes Safari fold its bars away; the button stays as long as they are visible
    el.classList.add('scr');
    const short = Math.min(screen.width, screen.height),
      port = () => innerHeight > innerWidth,
      max = {},
      key = () => (port() ? 'p' : 'l');
    const open = () => {
      const k = key();
      max[k] = Math.max(max[k] || 0, innerHeight);
      return port() ? innerHeight >= max.p - 24 && max.p > screen.height * 0.86 : innerHeight >= short - 60;
    };
    let tm = 0,
      asked = 0,
      was = '';
    const hide = () => {
      if (this.sw) {
        this.sw.remove();
        this.sw = null;
      }
      clearInterval(tm);
    };
    this.barShow = () => {
      if (this.sw || open()) return;
      asked = 1;
      scrollTo(0, 0);
      const h0 = innerHeight,
        s = (this.sw = $(`<div id=swipe><div class=sk><i>👆</i><b>Přejeď prstem nahoru</b><div><button data-a=no>Hrát s lištou</button><button data-a=plocha>Už nikdy žádná lišta</button></div></div></div>`, document.body));
      let far = 0;
      s.addEventListener('click', e => {
        const a = e.target.closest('[data-a]')?.dataset.a;
        if (!a) return;
        hide();
        this.barCheck();
        if (a === 'plocha') this.plochaP();
      });
      tm = setInterval(() => {
        if (open() || innerHeight - h0 > 24) {
          hide();
          this.barCheck();
        } else if (scrollY > 120 && ++far > 14) {
          hide();
          this.barCheck();
          this.toast('Safari lištu nepustí. Zkus to znova, nebo si dej hru na plochu.');
        }
      }, 90);
    };
    let vis = 0,
      tries = 0;
    // whenever the browser bar comes back, offer the swipe again (it only takes a moment and never blocks playing for long)
    this.barCheck = () => {
      const o = open(),
        land = !port();
      if (o) {
        hide();
        vis = 0;
      }
      bt.classList.add('hide');
      this.barOn = !o && land;
      el.classList.toggle('bb', false);
      if (this.barOn && !this.sw && !this.pn && ++vis === 4 && tries < 2) {
        tries++;
        this.barShow();
      }
    };
    setTimeout(() => this.barCheck(), 60);
    setInterval(() => this.barCheck(), 500);
    addEventListener('orientationchange', () => {
      vis = 0;
      tries = 0;
    });
    window.visualViewport &&
      visualViewport.addEventListener('resize', () => {
        clearTimeout(this.vvT);
        this.vvT = setTimeout(() => {
          this.size();
          this.gfx && this.gfx.resize();
          this.barCheck();
        }, 110);
      });
  },
  // the icon on the home screen runs without any bars; the save travels inside its address
  async plochaP() {
    const s = await packSave(),
      u0 = location.href,
      mf = document.querySelector('link[rel=manifest]');
    if (this.ios) {
      mf && mf.remove();
      if (s) history.replaceState(null, '', location.pathname + '?s=' + s);
    }
    const p = this.panel(
      'Hra na plochu',
      `<div class=it><e>1️⃣</e><div><h4>Ťukni na Sdílet</h4><p>${this.ios ? 'Čtvereček se šipkou nahoru v liště Safari. Někdy je schovanej pod třema tečkama.' : 'Tři tečky v prohlížeči.'}</p></div></div><div class=it><e>2️⃣</e><div><h4>Přidat na plochu</h4><p>Je to kus níž v seznamu.</p></div></div><div class=it><e>3️⃣</e><div><h4>Hraj z ikony</h4><p>Bez lišty, přes celej displej. Rozehraná hra jde s tebou.</p></div></div>`,
      ['Hotovo', () => this.close()],
    );
    const iv = setInterval(() => {
      if (this.pn === p) return;
      clearInterval(iv);
      if (this.ios) {
        history.replaceState(null, '', u0);
        if (mf) document.head.append(mf);
      }
    }, 400);
  },
  // ---------- moving a save to another device ----------
  async moveP() {
    const s = await packSave();
    if (!s) return this.toast('Ještě není co přenášet');
    const u = location.origin + location.pathname + '?s=' + s;
    const p = this.panel(
      'Přenést hru',
      `<div class=lob><div class=qr></div><div class=lr><p style="margin:0;font-size:14px;line-height:1.3;font-weight:700">Otevři odkaz na druhým zařízení a pokračuješ, kde jsi skončil.</p><button class="go ok" data-a=send>📤 Poslat odkaz</button><button class=go data-a=copy>📋 Kopírovat</button></div></div>`,
    );
    try {
      p.querySelector('.qr').append(qr(u, 3));
    } catch {
      p.querySelector('.qr').remove();
    }
    p.addEventListener('click', async e => {
      const a = e.target.closest('[data-a]')?.dataset.a;
      if (!a) return;
      fx('klik');
      if (a === 'send' && navigator.share) {
        try {
          await navigator.share({ title: 'Na vodítku, rozehraná hra', url: u });
          return;
        } catch (er) {
          if (er.name === 'AbortError') return;
        }
      }
      try {
        await navigator.clipboard.writeText(u);
        this.toast('Odkaz zkopírovanej');
      } catch {
        this.toast('Nejde zkopírovat');
      }
    });
  },
  async takeSave(code) {
    const t = await openSave(code);
    history.replaceState(null, '', location.pathname);
    if (!t) return false;
    const old = get('navoditku1');
    if (!old) {
      set('navoditku1', t);
      return true;
    }
    if (old === t || this.alone) return false;
    const a = JSON.parse(t),
      b = JSON.parse(old),
      d = o => `level ${lvlOf(o.xp || 0)}, ${kc(o.money)}`;
    return new Promise(r => {
      let y = false;
      const p = this.panel(
        'Přenést hru sem?',
        `<div class=it><e>📦</e><div><h4>Hra z odkazu</h4><p>${d(a)}</p></div><button class="go ok" data-a=1>Vzít tuhle</button></div><div class=it><e>💾</e><div><h4>Hra tady</h4><p>${d(b)}</p></div><button class=go data-a=0>Nechat</button></div>`,
      );
      p.addEventListener('click', e => {
        const q = e.target.closest('button');
        if (!q) return;
        if (q.dataset.a === '1') {
          set('navoditku1', t);
          y = true;
        }
        this.close();
        r(y);
      });
    });
  },
  // ---------- sound button ----------
  sndP() {
    if (!audio.ctx || audio.ctx.state !== 'running') {
      initAudio();
      unlock();
      setSound(true);
    } else setSound(!audio.on);
    this.sndIcon();
    setTimeout(() => {
      this.sndIcon();
      if (audio.on) {
        fx('cink', { vol: 1 });
        if (audio.ctx && audio.ctx.state === 'running') this.toast('Zvuk jede. Nic neslyšíš? Přidej hlasitost');
        else this.toast('Ťukni kamkoliv, ať se zvuk rozjede');
      } else this.toast('Zvuk vypnutej');
    }, 260);
  },
  // title page of a party: who is in the park and which half of a pair is free. The newcomer sees only the character he is going to be
  who(n) {
    const m = this.mn,
      el = m && m.querySelector('#who');
    if (!el || !n) return;
    this.whoN = n;
    const P = [...n.peers.values()].filter(p => p.me.set),
      up = P.filter(p => n.awake(p)),
      l = up.map(p => esc(p.me.n)),
      mine = P.find(p => p.me.mt === n.id || p.me.mate === n.id),
      q = mine || up.filter(p => !p.me.mate && !p.me.mt).sort((a, b) => a.t - b.t)[0],
      own = !mine && this.sel.w === 'owner',
      r = q && !own && q.me.r !== 'dog' ? 'dog' : 'owner',
      e = l.length > 1 ? 'V parku jsou ' + l.join(', ').replace(/, ([^,]*)$/, ' a $1') : l.length ? 'V parku je ' + l[0] : n.online ? 'V parku zatím nikdo není' : 'Hledám ostatní…';
    el.textContent = '';
    el.innerHTML = e + (q && !own && !mine ? `. ${esc(q.me.n)} nemá ${r === 'dog' ? 'psa' : 'páníčka'}` : '');
    m.dataset.r = r;
    m.classList.add('jen1');
    const b = m.querySelector('[data-own]');
    b.classList.toggle('hide', !q || !!mine);
    b.textContent = own ? 'PŘIDAT SE K: ' + q?.me.n : 'VLASTNÍ DVOJICE';
  },
  sndIcon() {
    const b = this.sb;
    if (b) b.textContent = audio.on && (!audio.ctx || audio.ctx.state === 'running') ? '🔊' : '🔇';
  },
};
