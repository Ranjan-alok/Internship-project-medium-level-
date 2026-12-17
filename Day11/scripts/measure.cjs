const { performance } = require('node:perf_hooks');
const fs = require('node:fs');
const files = ['index.html', 'src/main.js', 'src/validation.js', 'src/config/app-config.js', 'src/styles/main.css', 'vite.config.js'];
const start = performance.now();
let bytes = 0;
for (const file of files) bytes += fs.statSync(file).size;
const elapsed = performance.now() - start;
console.log(`Inspected ${files.length} core files (${bytes} bytes) in ${elapsed.toFixed(3)} ms.`);
console.log('Local file metadata timing only; not browser load time or Lighthouse performance.');
