// One map folder: download, unpack and hand over as plain arrays. Nothing here touches the running game,
// so an island can be fetched while the players still run around on another one.
// The format is described in map.json of every folder; all files count metres, x east, y NORTH (the game uses z = -y).
const DIR = { park: 'map/' };
export const mapDir = id => DIR[id] || `map/${id}/`;

async function get(u) {
  const r = await fetch(u);
  // a missing file on a static host may come back as a html page
  if (!r.ok || /text\/html/.test(r.headers.get('content-type') || '')) throw new Error('Chybí ' + u);
  return r;
}
async function gz(u) {
  const b = await (await get(u)).arrayBuffer(),
    h = new Uint8Array(b, 0, 2);
  if (h[0] !== 31 || h[1] !== 139) return b;
  if (typeof DecompressionStream !== 'undefined') return new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  const f = await import('three/examples/jsm/libs/fflate.module.js');
  return f.gunzipSync(new Uint8Array(b)).buffer;
}
async function img(u) {
  const b = await (await get(u)).blob();
  return createImageBitmap(b, { colorSpaceConversion: 'none', premultiplyAlpha: 'none' }).catch(() => createImageBitmap(b));
}
const json = u => get(u).then(r => r.json());
const maybe = p => p.catch(() => null);

export const pixels = im => {
  const c = document.createElement('canvas');
  c.width = im.width;
  c.height = im.height;
  const x = c.getContext('2d', { willReadFrequently: true });
  x.drawImage(im, 0, 0);
  const d = x.getImageData(0, 0, im.width, im.height).data;
  c.width = c.height = 0; // Safari keeps the memory of a canvas until it is resized
  return d;
};

// heights: 16 bit steps, stored as differences to the left neighbour (first column: to the row above), zigzag, low and high bytes apart
function heights(buf, w, h, hs) {
  const a = new Uint8Array(buf),
    n = w * h,
    out = new Float32Array(n);
  if (a.length < n * 2) throw new Error('h.gz nesedí s map.json');
  let col = 0;
  for (let y = 0; y < h; y++) {
    let v = 0;
    for (let x = 0; x < w; x++) {
      const i = y * w + x,
        z = a[i] | (a[i + n] << 8),
        d = (z >>> 1) ^ -(z & 1);
      if (x === 0) v = col = col + d;
      else v += d;
      out[i] = v / hs;
    }
  }
  return out;
}
// metres to the nearest building or border: (d + 4) * 16 in a byte, differences along the row
function solid(buf, w, h) {
  const s = new Int8Array(buf),
    out = new Float32Array(w * h);
  if (s.length < w * h) throw new Error('solid.gz nesedí s map.json');
  for (let y = 0; y < h; y++) {
    let v = 0;
    for (let x = 0; x < w; x++) {
      v = (v + s[y * w + x]) & 255;
      out[y * w + x] = v / 16 - 4;
    }
  }
  return out;
}
// small picture of the island for the round map and the big map: 1 pixel = 1 metre
function picture(col, paths, w, h) {
  const base = document.createElement('canvas');
  base.width = w;
  base.height = h;
  const x = base.getContext('2d');
  x.drawImage(col, 0, 0, w, h);
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const y = c.getContext('2d', { willReadFrequently: true });
  y.drawImage(paths, 0, 0, w, h);
  const im = y.getImageData(0, 0, w, h),
    d = im.data;
  for (let i = 0; i < d.length; i += 4) {
    const road = d[i] > 118,
      dirt = d[i + 1] > 90;
    d[i] = road ? 235 : 226;
    d[i + 1] = road ? 226 : 200;
    d[i + 2] = road ? 214 : 150;
    d[i + 3] = road ? 255 : dirt ? 220 : 0;
  }
  y.putImageData(im, 0, 0);
  x.drawImage(c, 0, 0);
  c.width = c.height = 0;
  return base;
}

export async function fetchMap(id, on = () => {}) {
  const B = mapDir(id),
    map = await json(B + 'map.json');
  let n = 0;
  const tot = 12 + (map.outer ? 1 : 0) + (map.pics ? 1 : 0),
    P = p =>
      p.then(r => {
        on(++n / tot);
        return r;
      });
  const [h, ho, sol, city, props, trees, info, nav, sky, col, mask, paths, outer, pics] = await Promise.all([
    P(gz(B + 'h.gz')),
    P(gz(B + 'ho.gz')),
    P(gz(B + 'solid.gz')),
    P(gz(B + 'city.gz')),
    P(gz(B + 'props.gz')),
    P(get(B + 'trees.bin').then(r => r.arrayBuffer())),
    P(json(B + 'props.json')),
    P(json(B + 'nav.json')),
    P(json(B + 'skyline.json')),
    P(img(B + 'col.webp')),
    P(img(B + 'mask.webp')),
    P(img(B + 'paths.webp')),
    map.outer ? P(maybe(img(B + 'outer.webp'))) : null,
    map.pics ? P(maybe(img(B + 'pics.webp'))) : null,
  ]);
  const w = map.x1 - map.x0,
    d = map.y1 - map.y0,
    hs = map.hs || 600,
    o16 = new Uint16Array(ho),
    hOut = new Float32Array(o16.length);
  for (let i = 0; i < o16.length; i++) hOut[i] = o16[i] / hs;
  return {
    id,
    map,
    info,
    nav,
    sky,
    w,
    d,
    hgt: heights(h, w + 1, d + 1, hs),
    ho: hOut,
    onx: Math.round((map.ox1 - map.ox0) / map.os) + 1,
    ony: Math.round((map.oy1 - map.oy0) / map.os) + 1,
    sol: solid(sol, w, d),
    trees: new Int16Array(trees),
    city,
    props,
    col,
    mask,
    paths,
    pics,
    pMask: pixels(mask),
    pPath: pixels(paths),
    pOuter: outer ? { w: outer.width, h: outer.height, d: pixels(outer) } : null,
    base: picture(col, paths, w, d),
  };
}
