// The dog is a guest: a bathrobe, dark glasses and two legs. He has two bodies: Zupan (upright) and the ordinary Quad in the same robe.
import { Biped, Quad, damp } from '../actors.js';
const robe = (d, c) => ({ ...d, top: { t: 'coat', c, shirt: 0xe9d9c8 }, bot: { t: 'shorts', c }, shoes: 0xf6f4ee, sole: 0xe4e0d6, socks: undefined, bag: undefined, hat: undefined, mic: undefined, print: undefined, glasses: 'oval' });
const COL = [0xf4f1e8, 0xbfe0d4, 0xf0d9c6, 0xd4d9ee];
// a biped that answers to everything the game asks of a dog
class Zupan extends Biped {
  constructor(def) {
    super(def);
    this.human = true;
    this.actn = null;
    this.actT = 0;
    this.actD = 1;
    this.tired = 0;
    this.nak = 0; // how much is in the robe, 0..1.6
    this.kol = 0; // sideways tilt in radians
    this.drz = 0; // holds himself together
    this.by = 0.7;
  }
  do(n, d = 1) {
    this.actn = n;
    this.actT = 0;
    this.actD = d;
    if (n === 'eat') this.play('drink', { dur: d });
    else if (n === 'shake') this.play('angry', { dur: d });
  }
  set tumble(v) {
    if (v > 0) {
      this.fallT = v + 0.35;
      this.fallBack = false;
      this.setMode('stand');
      this.setMode('fall');
    }
  }
  get tumble() {
    return 0;
  }
  rear(o) {
    return o.set(this.pos.x - Math.sin(this.yaw) * 0.12, this.pos.y + this.air + 0.8, this.pos.z - Math.cos(this.yaw) * 0.12);
  }
  update(dt) {
    this.actT += dt;
    if (this.actn && this.actT > this.actD) this.actn = null;
    const f = this.fat || 0,
      dr = this.drunk;
    this.fat = Math.max(f, this.nak);
    // a dog on two legs: bent knees, short steps, he is not used to it
    this.drunk = Math.max(dr, 0.56);
    this.crouch = damp(this.crouch, this.drz ? 0.12 : 0.05, 6, dt);
    const s = Math.sin(this.yaw),
      c = Math.cos(this.yaw);
    this.leanT.set(c * this.kol, 0, -s * this.kol);
    this.leanT.x += s * 0.06;
    this.leanT.z += c * 0.06;
    if (this.drz) {
      this.face.bulge = 1;
      this.face.blush = 1;
      this.leanT.x += Math.sin(this.t * 47) * 0.05;
    }
    super.update(dt);
    this.fat = f;
    this.drunk = dr;
  }
}
// puts the right body on the dog; runs on every phone from the shared flags e.x.v_zu (robe, colour + 1) and e.x.v_st (stands)
export function obleceni(g, e) {
  const h = (e.h_ ||= {}),
    zu = e.x.v_zu | 0,
    st = zu && e.x.v_st ? 1 : 0;
  const real = !!e.def.breed || !!e.def.animal;
  // the core rebuilt him (another dog was chosen)
  if (h.own && e.a !== h.own && e.a !== h.dva && e.a !== h.ctyri) {
    h.own.dispose();
    drop(h);
    h.on = 0;
  }
  if (!zu && !h.on) return;
  if (!zu) {
    h.on = 0;
    if (h.own) swap(g, e, h.own);
    drop(h, 1);
    return;
  }
  if (real) {
    // real dogs just stand up and beg very politely
    h.on = 1;
    if (st && e.a.actn !== 'beg') e.a.do('beg', 9);
    else if (!st && e.a.actn === 'beg' && e.a.actD === 9) e.a.actn = null;
    return;
  }
  if (!h.on || h.zu !== zu) {
    drop(h, 1);
    h.own ||= e.a;
    h.on = 1;
    h.zu = zu;
    const d = robe(e.def, COL[(zu - 1) % COL.length]);
    h.dva = new Zupan(d);
    h.ctyri = new Quad(d);
    for (const a of [h.dva, h.ctyri]) {
      a.onStep = h.own.onStep;
      g.scene.add(a.mesh);
      a.mesh.visible = false;
    }
  }
  const w = st ? h.dva : h.ctyri;
  if (e.a !== w) swap(g, e, w);
}
function swap(g, e, a) {
  const o = e.a;
  if (o === a) return;
  a.pos.copy(e.pos);
  a.yaw = a.lastYaw = e.yaw;
  a.face.bl = 1;
  a.big = o.big;
  o.mesh.visible = false;
  a.mesh.visible = true;
  if (a.setMode) a.setMode('stand');
  if (o.mode === 'fall' || o.tumble > 0) {
    a.tumD = 0.7;
    a.tumble = 0.7;
    a.tumN = 1;
  }
  e.a = a;
  if (e.mopsA) e.mopsA = a; // the pug's wardrobe watches for foreign bodies, this one is all right
}
function drop(h, keep) {
  for (const k of ['dva', 'ctyri'])
    if (h[k]) {
      h[k].dispose();
      h[k] = null;
    }
  if (!keep) h.own = null;
  h.zu = 0;
}

