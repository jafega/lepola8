// Genera, para cada casa, la carpeta que se sirve y dist/<casa>.html (una sola página, guarda en el navegador).
// Lepola 8 es la de siempre: src/ y public/. Las demás cambian solo lo suyo: si existe src/<casa>/x, va en lugar de src/x.
import { build } from 'esbuild';
import { existsSync } from 'node:fs';
import { cp, mkdir, readFile, writeFile, copyFile } from 'node:fs/promises';
import { basename, dirname, resolve } from 'node:path';

const CASAS = [
  { id: 'lepola8', nombre: 'Lepola 8', publico: 'public' },
  { id: 'granada46', nombre: 'Granada 46', publico: 'granada46/public', unaPlanta: true },
];
const SRC = resolve('src');
const lee = (f) => readFile(f, 'utf8');
const suyo = (id) => ({ name: 'casa', setup(b) {
  b.onResolve({ filter: /^\.\.?\// }, (a) => { const f = resolve(a.resolveDir, a.path), mio = resolve(SRC, id, basename(f)); return dirname(f) === SRC && existsSync(mio) ? { path: mio } : undefined; });
} });

await mkdir('dist', { recursive: true });
for (const { id, nombre, publico, unaPlanta } of CASAS) {
  const comun = { entryPoints: ['src/main.js'], bundle: true, minify: true, format: 'esm', target: 'es2022', legalComments: 'none', plugins: [suyo(id)] };
  await mkdir(`${publico}/draco`, { recursive: true });
  await build({ ...comun, outfile: `${publico}/app.js`, define: { SOLO_LOCAL: 'false' } });
  for (const f of ['draco_wasm_wrapper.js', 'draco_decoder.wasm'])
    await copyFile(`node_modules/three/examples/jsm/libs/draco/gltf/${f}`, `${publico}/draco/${f}`);
  if (publico !== 'public') {                          // lo demás es lo mismo, con su nombre
    for (const f of ['app.css', 'login.js', 'icono.svg']) await cp(`public/${f}`, `${publico}/${f}`);
    for (const f of ['index.html', 'login.html', 'manifest.json']) {
      let t = (await lee(`public/${f}`)).replaceAll('Lepola 8', nombre);
      if (unaPlanta) t = t.replace(/ *<div class="segmento" id="plantas"[\s\S]*?<\/div>\n/, '');
      await writeFile(`${publico}/${f}`, t);
    }
  }
  const r = await build({ ...comun, write: false, define: { SOLO_LOCAL: 'true' } });
  const js = r.outputFiles[0].text.replace(/<\/script/gi, '<\\/script');
  const html = (await lee(`${publico}/index.html`))
    .replace(/<link rel="stylesheet"[^>]*>/, () => `<style>${''}__CSS__</style>`)
    .replace('__CSS__', await lee('public/app.css'))
    .replace(/<link rel="(icon|manifest)"[^>]*>\n?/g, '')
    .replace(/<script type="module"[^>]*><\/script>/, () => `<script type="module">${js}</script>`);
  await writeFile(`dist/${id}.html`, html);
  console.log(`${publico}/app.js y dist/${id}.html listos`);
}
