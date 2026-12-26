// The row of koblihy next to the money. Not there at all while nobody wants you.
const KOB = `<svg viewBox="0 0 32 32"><path fill="#c9853a" d="M16 2a14 14 0 1 0 0 28 14 14 0 0 0 0-28Zm0 9.4a4.6 4.6 0 1 1 0 9.2 4.6 4.6 0 0 1 0-9.2Z"/><path fill="#f27ab0" d="M16 3.6c7 0 12.3 5 12 11.6-.2 3-2.300 2.600-3.200 5-.8 2.300-2.800 1.600-4.400 3.600-1.300 1.600-3.200.7-5 .8-2 .2-2.600 1.500-4.600.2-1.800-1.200-1.300-2.900-3.300-4.600C5.800 18.800 4 17.800 4 15 4 8.400 9.200 3.600 16 3.600Zm0 7.100a5.300 5.300 0 1 0 0 10.600 5.300 5.300 0 0 0 0-10.600Z"/><g stroke-width="2" stroke-linecap="round"><path stroke="#fff" d="m9 11 1.600-1M22 22l1.500-.8"/><path stroke="#ffd23e" d="m16.500 6.500 1.700.6M8.500 18.500l.6 1.600"/><path stroke="#5ad1ff" d="m23.500 10.500.9 1.400M14 23.700l1.700.2"/></g></svg>`,
  CSS = `#kob{position:absolute;display:flex;align-items:center;gap:1px;transform:translateY(-50%);pointer-events:none;z-index:2}
#kob svg{width:27px;height:27px;display:block;filter:drop-shadow(0 2px 0 #0006);animation:kobin .45s cubic-bezier(.3,1.8,.5,1) both}
#kob svg.pryc{animation:kobout .5s both}
#kob b{margin-left:7px;color:#fff;font-size:19px;text-shadow:0 2px 0 #0008;white-space:nowrap}#kob b.bum{color:#ffd23e;font-size:25px}
#kob.hle svg{animation:kobhle .32s infinite alternate}
.tch #kob svg{width:22px;height:22px}.tch #kob b{font-size:15px}.tch #kob b.bum{font-size:20px}
@keyframes kobin{0%{transform:scale(0) rotate(-120deg)}}@keyframes kobout{30%{transform:scale(1.3)}to{transform:scale(0) rotate(90deg)}}@keyframes kobhle{to{transform:translateY(-3px)}}`;
export function panel(g) {
  const st = document.createElement('style');
  st.textContent = CSS;
  document.head.append(st);
  const el = document.createElement('div');
  el.id = 'kob';
  let n = 0,
    word = '',
    x = -1;
  return {
    set(k, w, hle) {
      const mon = g.ui.el && g.ui.el.mon;
      if (!mon) return;
      if (el.parentNode !== mon.parentNode) mon.parentNode.append(el);
      // right behind the money, however long it is
      const at = mon.offsetLeft + mon.offsetWidth + 9;
      if ((k || n) && at !== x) {
        x = at;
        el.style.left = at + 'px';
        el.style.top = mon.offsetTop + mon.offsetHeight / 2 + 'px';
      }
      while (n < k) {
        const s = document.createElement('span');
        s.innerHTML = KOB;
        el.insertBefore(s, el.querySelector('b'));
        n++;
      }
      while (n > k) {
        n--;
        const s = [...el.querySelectorAll('span:not(.pryc)')].pop();
        if (!s) break;
        s.className = 'pryc';
        s.firstChild.classList.add('pryc');
        setTimeout(() => s.remove(), 500);
      }
      el.classList.toggle('hle', !!hle);
      if (w !== word) {
        word = w;
        el.querySelector('b')?.remove();
        if (w) {
          const b = document.createElement('b');
          b.textContent = w;
          b.className = w === 'BUM!' ? 'bum' : '';
          el.append(b);
        }
      }
    },
  };
}
