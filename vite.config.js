const ver = new Date().toISOString().slice(5, 16).replace('T', ' ');
export default { base: './', define: { __VER__: JSON.stringify(ver) }, build: { outDir: 'docs', emptyOutDir: true, target: 'es2021', assetsInlineLimit: 0, chunkSizeWarningLimit: 2000 } };
