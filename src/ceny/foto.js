// The camera of pigeon Václav: finds a film angle, renders the scene once into a small picture and keeps a JPEG.
import * as T from 'three';
import { U } from '../gfx.js';
export const PW = 640,
  PH = 400;
const FOV = 44;
let rt, rt8, mat, cam, buf;
const setup = g => {
  if (rt) return;
  rt = new T.WebGLRenderTarget(PW, PH, { type: T.HalfFloatType, format: T.RGBAFormat, minFilter: T.LinearFilter, magFilter: T.LinearFilter, depthBuffer: true, samples: 4 });
  rt8 = new T.WebGLRenderTarget(PW, PH, { depthBuffer: false });
  cam = new T.PerspectiveCamera(FOV, PW / PH, 0.1, 4000);
  buf = new Uint8Array(PW * PH * 4);
  // same tone curve as the game, a bit more contrast, dark corners; rows go top down so they fit a canvas
  mat = new T.ShaderMaterial({
    glslVersion: T.GLSL3,
    depthTest: false,
    depthWrite: false,
    uniforms: { t: { value: rt.texture }, ex: { value: 1 } },
    vertexShader: 'out vec2 vUv; void main(){ vUv=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }',
    fragmentShader: `precision highp float; in vec2 vUv; out vec4 o; uniform sampler2D t; uniform float ex;
      void main(){ vec2 u=vec2(vUv.x,1.-vUv.y); vec3 c=max(texture(t,u).rgb,vec3(0.))*ex; c=clamp((c*(2.43*c+.05))/(c*(2.36*c+.62)+.14),0.,1.); c=pow(c,vec3(1./2.2)); vec2 q=vUv-.5; c*=1.08-dot(q,q)*.75; o=vec4(clamp(c,0.,1.),1.); }`,
  });
  g.gfx.r.initRenderTarget && g.gfx.r.initRenderTarget(rt);
};
const mid = (e, k = 0.62) => new T.Vector3(e.pos.x, e.pos.y + (e.air || 0) + (e.kind === 'dog' || e.quad ? 0.5 : k > 0.7 ? k : 0.95), e.pos.z);
// a = hero, b = the other one in the background. The hero looks into the lens, nothing stands in the way.
export const uhel = (g, a, b, o = {}) => {
  const W = g.W,
    A = mid(a),
    B = b && Math.hypot(b.pos.x - A.x, b.pos.z - A.z) < 26 ? mid(b) : null,
    fly = (a.air || 0) > 0.8,
    head = Math.hypot(a.vx || 0, a.vz || 0) > 2 ? Math.atan2(a.vx, a.vz) : a.yaw,
    D = o.d || (a.kind === 'dog' ? 2.7 : 3.1),
    near = [];
  let best = null;
  for (let i = 0; i < 16; i++) {
    const w = head + (i / 16) * Math.PI * 2;
    for (const h of fly ? [-0.9, 0.3] : [-0.1, 0.9]) {
      const E = new T.Vector3(A.x + Math.sin(w) * D, 0, A.z + Math.cos(w) * D);
      const gy = W.height(E.x, E.z);
      E.y = Math.max(gy + 0.38, A.y + h);
      let s = Math.cos(w - head) * 1.3 - Math.abs(h) * 0.1;
      if (W.dist(E.x, E.z) < 0.4) s -= 5;
      if (B) {
        const p = Math.atan2(A.x - E.x, A.z - E.z),
          q = Math.atan2(B.x - E.x, B.z - E.z),
          d = Math.abs(Math.atan2(Math.sin(q - p), Math.cos(q - p)));
        s += d < 0.5 ? (d > 0.1 ? 1.6 : 0.8) : -0.3;
      }
      for (let k = 0; k < 5; k++) {
        const t = k / 5,
          x = E.x + (A.x - E.x) * t,
          z = E.z + (A.z - E.z) * t,
          y = E.y + (A.y - E.y) * t;
        near.length = 0;
        for (const c of W.near(x, z, k ? 0.25 : 0.5, near)) if (W.height(c.x, c.z) + (c.h || 3) > y - 0.1) s -= 1.5;
        if (W.height(x, z) > y - 0.15) s -= 1.5;
      }
      for (const n of g.npcs) if (n.a && n !== a && n !== b && Math.hypot(n.pos.x - E.x, n.pos.z - E.z) < 1.1) s -= 1.2;
      for (const n of g.ents) if (n !== a && n !== b && Math.hypot(n.pos.x - E.x, n.pos.z - E.z) < 1.1) s -= 1.2;
      if (!best || s > best.s) best = { s, eye: E };
    }
  }
  best.at = A.clone();
  if (B) best.at.lerp(B, Math.min(0.22, 0.7 / Math.max(1, A.distanceTo(B))));
  best.at.y += 0.08;
  return best;
};
// one extra picture of the scene, about the price of one frame; reading it back does not block
export const vyfot = async (g, V) => {
  setup(g);
  const x = g.gfx,
    r = x.r,
    W = g.W,
    keep = [],
    set = (o, k, v) => {
      keep.push([o, k, o[k]]);
      o[k] = v;
    };
  cam.fov = V.fov || FOV;
  cam.position.copy(V.eye);
  cam.up.set(0, 1, 0);
  cam.lookAt(V.at);
  cam.updateProjectionMatrix();
  cam.updateMatrixWorld(true);
  const uc = U.uCam.value.clone(),
    lamp = U.uLamp.value[5].clone(),
    f = new T.Vector3().subVectors(V.at, V.eye).setY(0).normalize();
  U.uCam.value.copy(cam.position);
  // his flash at night
  U.uLamp.value[5].set(cam.position.x, cam.position.y + 0.3, cam.position.z, 1.6);
  for (const e of [...g.ents, ...g.npcs])
    if (e.a && e.a.mesh) {
      if (Math.hypot(e.pos.x - V.at.x, e.pos.z - V.at.z) < 45) set(e.a.mesh, 'visible', true);
      const u = e.a.mesh.material.uniforms;
      if (u && u.uFade) set(u.uFade, 'value', 1);
    }
  for (const m of V.hide || []) set(m, 'visible', false);
  const sky = W.skyM && W.skyM.material.uniforms.uI,
    s0 = sky && sky.value.clone(),
    gc = W.gu && W.gu.uC.value.clone();
  if (sky) sky.value.multiplyMatrices(cam.matrixWorld, cam.projectionMatrixInverse);
  if (gc) W.gu.uC.value.set(V.eye.x + f.x * W.gu.uR.value * 0.55, -(V.eye.z + f.z * W.gu.uR.value * 0.55));
  try {
    W.cullTrees && W.cullTrees(cam.position, f, g.me.pos);
    r.setRenderTarget(rt);
    r.setClearColor(0, 0);
    r.clear(true, true, false);
    r.render(g.scene, cam);
    mat.uniforms.ex.value = x.mFinal.uniforms.ex.value;
    x.pass(mat, rt8);
  } finally {
    r.setRenderTarget(null);
    U.uCam.value.copy(uc);
    U.uLamp.value[5].copy(lamp);
    if (sky) sky.value.copy(s0);
    if (gc) W.gu.uC.value.copy(gc);
    W.t = 0; // trees for the real camera again
    for (let i = keep.length; i--; ) keep[i][0][keep[i][1]] = keep[i][2];
  }
  const b = new Uint8Array(PW * PH * 4);
  if (r.readRenderTargetPixelsAsync) await r.readRenderTargetPixelsAsync(rt8, 0, 0, PW, PH, b);
  else r.readRenderTargetPixels(rt8, 0, 0, PW, PH, b);
  const c = document.createElement('canvas');
  c.width = PW;
  c.height = PH;
  c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(b.buffer), PW, PH), 0, 0);
  return c.toDataURL('image/jpeg', 0.72);
};
export const priprav = setup;
