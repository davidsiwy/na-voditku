// The dictionary of žblebština. One sound = one key: who stands next to him decides what he says.
// cz is the original, the sound is made by zbl() (z overrides it), rep = what the other one answers (once, later only a look).
// host(g, e, n) runs on the phone that simulates people, mine(g, e, n) on the phone of the dog.
const hyp = Math.hypot;

// a module leads this person for t seconds, then he returns to his own life
export function lead(n, t, move) {
  let left = t;
  n.ov = (q, dt, g) => {
    left -= dt;
    if (left < 0 || q.down > 0) {
      delete q.ov;
      return false;
    }
    move(q, dt, g);
    q.pos.x += Math.sin(q.yaw) * q.v * dt;
    q.pos.z += Math.cos(q.yaw) * q.v * dt;
    g.W.collide(q.pos, q.r);
    return true;
  };
}
const near = (g, p, r, f) => g.npcs.filter(q => f(q) && hyp(q.pos.x - p.x, q.pos.z - p.z) < r);

export const SLOVA = [
  { id: 'zblau', to: 'kocka', r: 12, cz: 'Mňau!', rep: ['Mňau.'],
    // the cat trusts him, runs to him, and every dog around has just noticed the cat
    host(g, e, n) {
      n.za = e;
      n.zaT = 14;
      for (const d of near(g, n.pos, 24, q => q.type === 'dog' && !q.latch && !q.master)) {
        d.pack = n;
        d.packT = 13;
      }
    } },
  { id: 'zbleb', to: 'zaba', r: 9, cz: 'Kvák!', rep: ['Kvák.'], host(g, e, n) { n.jede = e; n.jedeT = 60; } },
  { id: 'zbliu', to: 'fet', r: 13, cz: 'Íú íú!', z: 'Žblíú žblíú!', rep: ['Ruda, fízlové!', 'Já tu jenom sbírám houby.'],
    host(g, e, n) {
      for (const f of near(g, e.pos, 16, q => q.type === 'fet')) Object.assign(f, { st: 'flee', ft: 9, fx: e.pos.x, fz: e.pos.z });
    } },
  { id: 'zblrrm', to: 'kuryr', r: 13, cz: 'Brrrm!', rep: ['Kdo to na mě…'],
    // he looks back over his shoulder, and that is the whole accident
    host(g, e, n) {
      if (n.down > 0) return;
      setTimeout(() => {
        if (n.down > 0) return;
        g.knock(n, Math.sin(n.yaw) * 6, Math.cos(n.yaw) * 6, null);
        g.crash(n);
      }, 700);
    } },
  { id: 'zblom', to: 'joga', r: 13, cz: 'Óm.', z: 'Žblóóóm.', rep: ['Konečně někdo, kdo dýchá.'] },
  { id: 'zblrkev', to: 'hare', r: 16, cz: 'Mrkev!', rep: [],
    host(g, e, n) {
      lead(n, 9, (q, dt) => q.go(e.pos.x, e.pos.z, 4.5, dt, 1.3));
    } },
  { id: 'zblozor', to: 'runner', r: 12, cz: 'Pozor!', rep: ['Nestíhám, nestíhám!'],
    host(g, e, n) {
      lead(n, 6, (q, dt) => q.walk(9, dt));
    } },
  { id: 'zblauza', to: 'work', r: 9, cz: 'Pauza!', rep: ['Slyšels ho. Pauza.'],
    host(g, e, n) {
      for (const w of near(g, n.pos, 6, q => q.type === 'work')) lead(w, 14, (q, dt) => { q.v = 0; q.face(e.pos.x, e.pos.z, dt); });
    },
    all(g, e, n) {
      for (const w of near(g, n.pos, 6, q => q.type === 'work')) if (w.a) { w.a.crouch = 0; w.a.play('drink'); }
    } },
  { id: 'zblink', to: 'statue', r: 6, cz: 'Cink!', z: 'Žblink!', rep: ['To byla dvoukoruna?'], host(g, e, n) { if (n.st === 'idle') n.st = 'run'; } },
  { id: 'zblello', to: 'tour', r: 12, cz: 'Hello!', rep: ['Finally, somebody speaks Czech.'], lang: 'en',
    host(g, e, n) { n.lead = e.team.owner; n.lt = 45; } },
  { id: 'zblazka', to: 'bookie', r: 6, cz: 'Sázka!', rep: ['Na sebe vsadit nemůžeš.'] },
  { id: 'zblorcice', to: 'grill', r: 7, cz: 'Hořčici!', rep: ['Hořčice je pro lidi.'] },
  { id: 'zblku', to: 'holub', r: 7, cz: 'Vrkú!', rep: ['Václave, von tě zná.'] },
  { id: 'zbluzim', to: 'boss', r: 8, cz: 'Dlužím.', rep: ['To víme.'] },
  { id: 'zblen', to: 'cop', r: 8, cz: 'Dobrý den.', rep: null, all(g, e, n) { n.a && n.a.play('wave', { dur: 1 }); } },
  { id: 'zblivo', to: 'vendor', r: 5, cz: 'Pivo!', rep: null, pivo: 1 },
  { id: 'zblivo', to: 'sit', r: 4.5, cz: 'Pivo!', rep: null, pivo: 1 },
  { id: 'zblaf', to: 'dog', r: 9, cz: 'Haf!', rep: [], host(g, e, n) { if (!n.latch && !n.master) { n.pack = e; n.packT = 40; } } },
  // ordinary people understand him perfectly and stop to talk about it
  { id: 'zblebe', to: 'walker', r: 5, cz: '', z: 'Žblebe.', long: 1, rep: ['To máte pravdu.', 'Manželka říká to samý.', 'A co na to doktor?', 'S tím už nic nenaděláte.', 'Já to říkám od revoluce.'], host(g, e, n) { n.stop = 3.2; } },
];
// nobody around: the shortest sound, the longest meaning
export const DLOUHE = [
  'Kdyby pivo rostlo, byl bych zahradník.',
  'Včera jsem byl doma, ale nevím u koho.',
  'Nejsem ztracenej. Hospoda je ztracená.',
  'Kdybych nebyl pes, tak bych z toho pil.',
  'Měl jsem dneska v plánu nemít plán.',
  'Jednou jsem pil vodu. Byl to omyl.',
];
// 5 promile: no more žblebština
export const MOUDRA = [
  'Člověk je jen žízeň, jež se naučila chodit.',
  'Kdo drží vodítko, bývá sám přivázán.',
  'Lavička neví, že je lavičkou. Závidím jí.',
  'Večer se neptá, kdo zaplatí ráno.',
  'Ticho je nejlevnější výčep.',
  'Strom stojí, a přece někam dorostl.',
];
// the one word he has for everything, every time it means something else
export const ZBLEBE = ['Žblebe.', 'Žblebe?', 'Žblebe!', 'Žblebe, žblebe.', 'Žblebe… žblebe.'];
export const PANICEK = ['Hodnej pejsek. Štěká?', 'Můžu si ho pohladit?', 'A umí sednout?', 'Krásně se mu leskne srst.'];
