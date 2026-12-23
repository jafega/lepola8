// Genera public/app.js (lo que se sirve) y dist/lepola8.html (una sola página, guarda en el navegador).
import { build } from 'esbuild';
import { mkdir, readFile, writeFile, copyFile } from 'node:fs/promises';

const comun = { entryPoints: ['src/main.js'], bundle: true, minify: true, format: 'esm', target: 'es2022', legalComments: 'none' };
await build({ ...comun, outfile: 'public/app.js', define: { SOLO_LOCAL: 'false' } });
await mkdir('public/draco', { recursive: true });
for (const f of ['draco_wasm_wrapper.js', 'draco_decoder.wasm'])
  await copyFile(`node_modules/three/examples/jsm/libs/draco/gltf/${f}`, `public/draco/${f}`);

const r = await build({ ...comun, write: false, define: { SOLO_LOCAL: 'true' } });
const js = r.outputFiles[0].text.replace(/<\/script/gi, '<\\/script');
const html = (await readFile('public/index.html', 'utf8'))
  .replace(/<link rel="stylesheet"[^>]*>/, () => `<style>${''}__CSS__</style>`)
  .replace('__CSS__', await readFile('public/app.css', 'utf8'))
  .replace(/<link rel="(icon|manifest)"[^>]*>\n?/g, '')
  .replace(/<script type="module"[^>]*><\/script>/, () => `<script type="module">${js}</script>`);
await mkdir('dist', { recursive: true });
await writeFile('dist/lepola8.html', html);
console.log('public/app.js y dist/lepola8.html listos');
