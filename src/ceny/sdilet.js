// The winning complaint as one picture for the group chat. Everything is inside the picture, because iPhones drop a picture when text goes with it.
import { encode } from 'uqr';
import { papir, CW, CH } from './deska.js';
import { T as TX } from './texty.js';
export const karta = async (g, p) => {
  const c = document.createElement('canvas');
  c.width = 1080;
  c.height = 1180;
  const x = c.getContext('2d');
  x.fillStyle = '#7a4a26';
  x.fillRect(0, 0, 1080, 1180);
  x.fillStyle = '#2f5a3c';
  x.fillRect(26, 26, 1028, 1128);
  const q = document.createElement('canvas');
  q.width = CW * 1.5;
  q.height = CH * 1.5;
  papir(q, { ...p, n: 99 });
  x.save();
  x.translate(540, 470);
  x.rotate(-0.012);
  x.shadowColor = '#0008';
  x.shadowBlur = 26;
  x.shadowOffsetY = 12;
  x.drawImage(q, -492, -400, 984, 800);
  x.restore();
  const net = g.net,
    url = location.origin + location.pathname + (net ? '?room=' + encodeURIComponent(net.room) : ''),
    k = encode(url, { ecc: 'L', border: 2 }),
    s = Math.floor(210 / k.size);
  const w = s * k.size;
  x.fillStyle = '#fff';
  x.fillRect(812 - w / 2 + 90, 915, w, w);
  x.fillStyle = '#24150d';
  k.data.forEach((r, j) => r.forEach((v, i) => v && x.fillRect(902 - w / 2 + i * s, 915 + j * s, s, s)));
  x.textAlign = 'left';
  x.fillStyle = '#ffd76a';
  x.font = '900 62px Hra, sans-serif';
  x.fillText(TX.park, 62, 985, 700);
  x.fillStyle = '#fff1cf';
  x.font = '900 40px Hra, sans-serif';
  x.fillText(TX.zitra + ' ' + (net ? net.room : location.host), 62, 1045, 700);
  if (g.den && g.den.zitraT) {
    x.fillStyle = 'rgba(255,241,207,.8)';
    x.font = '800 32px Hra, sans-serif';
    x.fillText(g.den.zitraT, 62, 1098, 700);
  }
  return new Promise(r => c.toBlob(b => r(b && new File([b], 'stiznost.jpg', { type: 'image/jpeg' })), 'image/jpeg', 0.86));
};
// must be called from a tap, the file is ready beforehand
export const poslat = async f => {
  if (!f) return false;
  if (navigator.canShare && navigator.canShare({ files: [f] }))
    try {
      await navigator.share({ files: [f] });
      return true;
    } catch (e) {
      if (e.name === 'AbortError') return false;
    }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(f);
  a.download = f.name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 20000);
  return true;
};
