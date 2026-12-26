// The notice board in front of the pub: three papers with photos, a lamp, and a chalk board with the records beside it.
import * as T from 'three';
import { toGeo, lin } from '../lp.js';
import { flatMat, U } from '../gfx.js';
import { T as TX, REKORDY } from './texty.js';
import { cislo } from './rekordy.js';
export const CW = 640,
  CH = 520; // paper canvas
export const PX = [-1.66, 0, 1.66],
  PYY = 2.36,
  PSX = 1.5,
  PSY = 1.22;
const MONO = '"American Typewriter","Courier New",Courier,monospace';
const canvas = (w, h) => {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
};
export const obrazek = src =>
  new Promise(r => {
    if (!src) return r(null);
    const i = new Image();
    i.onload = () => r(i);
    i.onerror = () => r(null);
    i.src = src;
  });
const lines = (x, t, w) => {
  const l = [];
  let s = '';
  for (const q of t.split(' ')) {
    if (s && x.measureText(s + ' ' + q).width > w) {
      l.push(s);
      s = q;
    } else s = s ? s + ' ' + q : q;
  }
  l.push(s);
  return l;
};
const seeded = s => () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
const kolo = (x, cx, cy, r, R) => {
  // wet ring of a beer glass
  x.save();
  x.translate(cx, cy);
  x.rotate(R() * 6);
  x.lineWidth = 11;
  x.strokeStyle = 'rgba(150,88,20,.62)';
  x.beginPath();
  x.arc(0, 0, r, 0, 5.4);
  x.stroke();
  x.lineWidth = 3;
  x.strokeStyle = 'rgba(110,60,10,.6)';
  x.beginPath();
  x.arc(0, 0, r + 6, 0.4, 5.9);
  x.stroke();
  x.fillStyle = 'rgba(180,115,30,.13)';
  x.beginPath();
  x.arc(0, 0, r, 0, 7);
  x.fill();
  x.restore();
};
const tlapa = (x, cx, cy, r, R) => {
  x.save();
  x.translate(cx, cy);
  x.rotate(R() * 1.6 - 0.8);
  x.fillStyle = 'rgba(66,38,18,.88)';
  const e = (a, b, c, d) => {
    x.beginPath();
    x.ellipse(a * r, b * r, c * r, d * r, 0, 0, 7);
    x.fill();
  };
  e(0, 0.3, 0.55, 0.45);
  e(-0.66, -0.25, 0.2, 0.28);
  e(-0.24, -0.62, 0.21, 0.3);
  e(0.24, -0.62, 0.21, 0.3);
  e(0.66, -0.25, 0.2, 0.28);
  x.restore();
};
// p: { img, t, c (number), n words shown, h: [[dog, seed]], win }
export const papir = (c, p) => {
  const x = c.getContext('2d');
  x.setTransform(c.width / CW, 0, 0, c.height / CH, 0, 0);
  x.fillStyle = '#f3ecd9';
  x.fillRect(0, 0, CW, CH);
  x.fillStyle = '#e4d9bf';
  x.fillRect(0, CH - 6, CW, 6);
  const iw = 612,
    ih = 382;
  if (p.img) x.drawImage(p.img, 14, 14, iw, ih);
  else {
    // a wing over the lens
    x.fillStyle = '#6d7480';
    x.fillRect(14, 14, iw, ih);
    for (let i = 0; i < 9; i++) {
      x.fillStyle = i % 2 ? '#5a616d' : '#7e8693';
      x.beginPath();
      x.ellipse(80 + i * 62, 250 - i * 8, 44, 230, 0.5, 0, 7);
      x.fill();
    }
  }
  const L = p.win ? 40 : 20, // the golden frame needs its room
    up = p.win ? 22 : 0;
  const w = p.t.split(' '),
    s = w.slice(0, p.n ?? 99).join(' ');
  x.fillStyle = '#221a14';
  x.textAlign = 'left';
  x.textBaseline = 'alphabetic';
  x.font = 'bold 39px ' + MONO;
  const all = lines(x, p.t, CW - L * 2);
  const f = all.length > 2 ? 31 : all.length > 1 ? 36 : 39;
  x.font = `bold ${f}px ${MONO}`;
  const y0 = all.length > 1 ? 434 : 448;
  lines(x, s, CW - L * 2).forEach((l, i) => x.fillText(l, L, y0 - (up ? 6 : 0) + i * (f + 1)));
  x.font = '17px ' + MONO;
  x.fillStyle = '#7a6a58';
  x.fillText(TX.hlava + p.c, L, CH - 12 - up);
  x.textAlign = 'right';
  x.font = 'italic 25px "Snell Roundhand","Segoe Script",cursive';
  x.fillStyle = '#27408c';
  if ((p.n ?? 99) >= w.length) x.fillText(TX.podpis, CW - L - 2, CH - 13 - up);
  for (const [dog, sd] of p.h || []) {
    const R = seeded(sd * 7919 + 13);
    R();
    const left = R() < 0.5;
    (dog ? tlapa : kolo)(x, left ? 60 + R() * 110 : CW - 60 - R() * 110, 70 + R() * 270, dog ? 46 : 48, R);
  }
  if (p.win) {
    const gr = x.createLinearGradient(0, 0, CW, CH);
    ['#8a5a12', '#ffd76a', '#b97f1e', '#fff0a8', '#a06a14'].forEach((q, i) => gr.addColorStop(i / 4, q));
    x.strokeStyle = gr;
    x.lineWidth = 26;
    x.strokeRect(13, 13, CW - 26, CH - 26);
    x.save();
    x.translate(CW - 190, 330);
    x.rotate(-0.17);
    x.globalAlpha = 0.86;
    x.strokeStyle = x.fillStyle = '#c0261c';
    x.lineWidth = 7;
    x.strokeRect(-150, -42, 300, 84);
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    x.font = '900 52px Hra, sans-serif';
    x.fillText(p.v ? TX.rekord : TX.razitka[(p.c || 0) % TX.razitka.length], 0, 4, 280);
    x.restore();
  }
};
const picMat = (c, glow) => {
  const t = new T.CanvasTexture(c);
  t.minFilter = T.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.anisotropy = 4;
  const m = flatMat({
    ns: '3.',
    uniforms: { tP: { value: t } },
    vp: 'out vec2 vQ;',
    v: 'vQ=uv;',
    fp: 'in vec2 vQ; uniform sampler2D tP;',
    f: 'c=pow(texture(tP,vQ).rgb,vec3(2.2));',
    // a lamp hangs over it: readable at night, never burnt out by day
    fe: `r=mix(r,c*${glow},uNight*.85);`,
  });
  m._t = t;
  return m;
};
const plane = (w, h) =>
  toGeo(
    q => q.quad([-w / 2, -h / 2, 0], [w / 2, -h / 2, 0], [w / 2, h / 2, 0], [-w / 2, h / 2, 0], [1, 1, 1], undefined, [0, 0, 0], 1),
    3,
    0,
  );
const uvPlane = (w, h) => {
  const g = plane(w, h),
    p = g.attributes.position,
    u = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) {
    u[i * 2] = p.getX(i) / w + 0.5;
    u[i * 2 + 1] = p.getY(i) / h + 0.5;
  }
  g.setAttribute('uv', new T.BufferAttribute(u, 2));
  return g;
};
export class Deska {
  constructor(g, x, z, yaw) {
    this.g = g;
    this.x = x;
    this.z = z;
    this.yaw = yaw;
    this.y = g.W.height(x, z);
    const m = (this.m = new T.Group());
    m.position.set(x, this.y, z);
    m.rotation.y = yaw;
    const wood = lin(0x7a4a26),
      dark = lin(0x4e2d17),
      felt = lin(0x2f5a3c),
      roof = lin(0xa8371f);
    const frame = new T.Mesh(
      toGeo(
        q => {
          for (const s of [-1, 1]) q.box([s * 2.62, 1.55, 0], [0.16, 3.7, 0.16], wood);
          q.box([0, PYY, -0.02], [5.2, 1.6, 0.08], felt);
          for (const s of [-1, 1]) q.box([0, PYY + s * 0.83, 0.02], [5.36, 0.12, 0.14], wood);
          for (const s of [-1, 1]) q.box([s * 2.6, PYY, 0.02], [0.12, 1.7, 0.14], wood);
          q.box([0, 3.42, 0.2], [5.7, 0.07, 0.66], roof, undefined, { y: [0, 0.95, -0.3], z: [0, 0.3, 0.95] });
          q.box([0, 3.42, -0.22], [5.7, 0.07, 0.5], roof, undefined, { y: [0, 0.95, 0.3], z: [0, -0.3, 0.95] });
          q.box([0, 3.3, 0.3], [1.1, 0.05, 0.09], lin(0xffe2a0), undefined, { m: [0, 0.8, 0] });
          // the stand of the chalk board
          for (const s of [-1, 1]) q.box([3.75 + s * 0.52, 0.82, 0.3], [0.08, 1.64, 0.08], dark);
          q.box([3.75, 0.95, 0.28], [1.04, 1.36, 0.05], dark);
          for (const s of [-1, 1]) q.box([3.75 + s * 0.52, 0.72, -0.1], [0.07, 1.6, 0.07], dark, undefined, { y: [0, 0.9, 0.43], z: [0, -0.43, 0.9] });
        },
        5,
        0.07,
      ),
      flatMat({ ns: '9.' }),
    );
    frame.layers.enable(2);
    m.add(frame);
    const pg = uvPlane(PSX, PSY);
    this.p = PX.map((px, i) => {
      const c = canvas(CW, CH),
        o = new T.Mesh(pg, picMat(c, 0.62));
      o.position.set(px, PYY, 0.05);
      o.rotation.z = [0.02, -0.012, 0.016][i];
      o.visible = false;
      m.add(o);
      return { c, o, d: null };
    });
    const tc = canvas(512, 64),
      t = tc.getContext('2d');
    t.fillStyle = '#7a4a26';
    t.fillRect(0, 0, 512, 64);
    t.fillStyle = '#fff1cf';
    t.font = '900 48px Hra, sans-serif';
    t.textAlign = 'center';
    t.textBaseline = 'middle';
    t.fillText(TX.deska, 256, 36);
    const tm = new T.Mesh(uvPlane(1.44, 0.18), picMat(tc, 0.5));
    tm.position.set(0, PYY + 0.86, 0.1);
    m.add(tm);
    this.kc = canvas(448, 600);
    const km = (this.km = new T.Mesh(uvPlane(0.94, 1.26), picMat(this.kc, 0.75)));
    km.position.set(3.75, 0.95, 0.31);
    m.add(km);
    for (const o of m.children) o.frustumCulled = true;
    g.scene.add(m);
    this.dirty = 1;
    // its lamp shines at night
    const L = g.W.info && g.W.info.lamps;
    if (L) {
      const q = this.w(0, 1.1);
      L.push((this.lamp = [q.x, -q.z, this.y + 3.1]));
    }
  }
  // local ground point (right, front) -> world
  w(lx, lz, y = 0) {
    const s = Math.sin(this.yaw),
      c = Math.cos(this.yaw);
    return new T.Vector3(this.x + lx * c + lz * s, this.y + y, this.z - lx * s + lz * c);
  }
  async dej(i, d) {
    const q = this.p[i];
    q.d = d;
    q.o.visible = !!d;
    if (!d) return;
    if (d.u && !d.img) d.img = await obrazek(d.u);
    if (q.d === d) this.kresli(i);
  }
  kresli(i) {
    const q = this.p[i];
    if (!q.d) return;
    papir(q.c, q.d);
    q.o.material._t.needsUpdate = true;
  }
  krida() {
    const c = this.kc,
      x = c.getContext('2d'),
      r = this.g.md('ceny').rek || {};
    x.fillStyle = '#1f2a26';
    x.fillRect(0, 0, 448, 600);
    x.fillStyle = 'rgba(255,255,255,.05)';
    for (let i = 0; i < 7; i++) x.fillRect(20 + i * 23, 40 + i * 77, 300, 26);
    const ch = 'rgba(244,240,226,.94)',
      F = '"Chalkboard SE","Comic Neue","Segoe Print",Hra,cursive';
    x.textBaseline = 'alphabetic';
    x.textAlign = 'center';
    x.fillStyle = '#ffd76a';
    x.font = '900 46px Hra, sans-serif';
    x.fillText(TX.rekordy, 224, 54);
    let y = 98;
    for (const k in REKORDY) {
      const q = r[k];
      if (!q || y > 580) continue;
      x.textAlign = 'left';
      x.font = `22px ${F}`;
      x.fillStyle = 'rgba(244,240,226,.62)';
      x.fillText(REKORDY[k].t, 22, y);
      x.font = `bold 31px ${F}`;
      x.fillStyle = ch;
      x.fillText(q.n, 22, y + 31, 250);
      const w = Math.min(250, x.measureText(q.n).width);
      if (q.o && w < 190) {
        x.font = `21px ${F}`;
        x.fillStyle = 'rgba(244,240,226,.45)';
        const ow = Math.min(270 - w, x.measureText(q.o).width);
        x.fillText(q.o, 34 + w, y + 30, 270 - w);
        x.strokeStyle = 'rgba(244,240,226,.8)';
        x.lineWidth = 3;
        x.beginPath();
        x.moveTo(30 + w, y + 25);
        x.lineTo(38 + w + ow, y + 20);
        x.stroke();
      }
      x.textAlign = 'right';
      x.font = `bold 31px ${F}`;
      x.fillStyle = '#ffd76a';
      x.fillText(cislo(k, q.v), 428, y + 31, 150);
      y += 66;
    }
    this.km.material._t.needsUpdate = true;
  }
  step(dt, me) {
    const d = Math.hypot(me.x - this.x, me.z - this.z);
    // (naklad) with the camera behind it you would only see its green back
    const c = this.g.cam.p,
      bx = c.x - this.x,
      bz = c.z - this.z;
    this.m.visible = d < 90 && !(bx * Math.sin(this.yaw) + bz * Math.cos(this.yaw) < 0 && Math.hypot(bx, bz) < 7);
    if (this.dirty && d < 25) {
      this.dirty = 0;
      this.krida();
    }
  }
}
