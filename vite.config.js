const ver = new Date().toISOString().slice(5, 16).replace('T', ' ');
// a number that only grows: phones in one party compare it and the older page reloads itself
const build = Math.floor(Date.now() / 60000);
export default { base: './', define: { __VER__: JSON.stringify(ver), __BUILD__: build }, build: { outDir: 'docs', emptyOutDir: true, target: 'es2021', assetsInlineLimit: 0, chunkSizeWarningLimit: 2000 } };
