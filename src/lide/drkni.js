// Words shaken by the engine of the pug. Also used by tools/hlasy to record the same shaken words.
export const drkni = s => {
  let k = 0;
  return s.replace(/[aeiouyáéíóúůýě]/gi, v => (k++ % 2 ? v : v + '-' + v.toLowerCase()));
};
