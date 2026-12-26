// Records with the names of the players. Saved with the party, the higher value wins, the old name stays crossed out.
import { REKORDY } from './texty.js';
import { zvuk } from './zvuk.js';
export const jmeno = (g, e) => {
  if (!e) return '';
  const p = g.net && e.team && g.pair && g.pair(e.team);
  let n = null;
  if (p) {
    const m = e.kind === p.lr ? p.lead : p.mate;
    n = m && m.n;
  } else if (e === g.me && g.role !== 'both')
    try {
      n = JSON.parse(localStorage.getItem('navoditkuP') || '{}').n;
    } catch {}
  return String(n || (e.def && e.def.name) || (e.kind === 'dog' ? 'Pes' : 'Páníček')).slice(0, 14);
};
export const cislo = (k, v) => {
  const R = REKORDY[k];
  return (R.d ? v.toFixed(R.d).replace('.', ',') : Math.round(v).toLocaleString('cs-CZ')) + (R.u ? ' ' + R.u : '');
};
const rek = g => (g.md('ceny').rek ||= {});
export const mergeRek = (a = {}, b = {}) => {
  for (const k in b) if (!a[k] || b[k].v > a[k].v) a[k] = b[k];
  return a;
};
// one quiet chalk line at the top, rare
const radek = (g, t) => {
  if (g.time - (g.krT || -99) < 20 || g.vecer) return;
  g.krT = g.time;
  zvuk('krida', { vol: 0.5 });
  const d = document.createElement('div');
  d.className = 'krida';
  d.textContent = t;
  g.ui.root.append(d);
  setTimeout(() => d.remove(), 3200);
};
export const record = (g, k, v, e, o = {}) => {
  const R = REKORDY[k];
  if (!R || !(v >= R.min)) return false;
  const r = rek(g),
    was = r[k];
  v = +v.toFixed(R.d);
  if (was && v <= was.v) return false;
  const n = typeof e === 'string' ? e : jmeno(g, e);
  r[k] = { v, n, o: was ? (was.n === n ? was.o : was.n) : undefined, p: o.p };
  g.ceny.deska && (g.ceny.deska.dirty = 1);
  g.save();
  // o.ticho: a photo is coming, that is enough on one screen
  if (was && !o.ticho && (was.n !== n || v > was.v * 1.12)) radek(g, `${R.t} ${cislo(k, v)}, ${n}`);
  g.send({ k: 'ceny:rek', r: k, v, n, p: o.p, o: was && was.n !== n ? was.n : undefined });
  return true;
};
// the one who lost it hears about it
export const prebito = (g, o) => {
  const r = rek(g),
    was = r[o.r];
  if (!REKORDY[o.r] || !(o.v > 0) || (was && was.v >= o.v)) return;
  r[o.r] = { v: +o.v, n: String(o.n).slice(0, 14), o: o.o ? String(o.o).slice(0, 14) : was && was.o, p: o.p };
  g.ceny.deska && (g.ceny.deska.dirty = 1);
  if (o.o) radek(g, `${REKORDY[o.r].t} ${cislo(o.r, o.v)}, ${o.n}`);
};
