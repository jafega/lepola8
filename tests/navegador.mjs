// Usa la web como la usaría una persona, en Chromium. CAPTURAS=carpeta guarda imágenes.
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { cpus, tmpdir } from 'node:os';
import { join } from 'node:path';
import assert from 'node:assert/strict';
const { chromium } = createRequire(import.meta.url)('playwright');

const nav = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
const paso = (t) => console.log('ok  ' + t);
const PARTES = [];
// un cambio cualquiera, para que quede algo guardado
const toque = async (p, guardado) => { await p.click('.poner:has-text("Butaca")'); await p.keyboard.press('Escape'); await guardado(p); };

async function bloque(prueba, conTienda = false, env = {}) {                       // cada bloque, con su servidor y sus datos
const dir = await mkdtemp(join(tmpdir(), 'lepola-')), raiz = new URL('..', import.meta.url).pathname;
const buzon = join(dir, 'buzon'); if (conTienda) for (const d of ['peticiones', 'respuestas']) await mkdir(join(buzon, d), { recursive: true });
if (conTienda) await writeFile(join(dir, 'foto.png'), Buffer.from(await conTienda(), 'base64'));
const srv = spawn('python3', ['-u', conTienda ? 'tests/tienda_falsa.py' : 'server/lepola_server.py'], { cwd: raiz, env: { ...process.env, PYTHONDONTWRITEBYTECODE: '1', LEPOLA_BUZON: buzon, LEPOLA_SIN_SESION: '1', LEPOLA_DIR: dir, LEPOLA_PORT: '0', ...env } });
const url = await new Promise((ok, mal) => { srv.stdout.once('data', (d) => ok(String(d).trim())); srv.once('exit', mal); });
const errores = [];
const abre = async ({ conFoto, ...o } = {}) => { const c = await nav.newContext({ viewport: { width: 1360, height: 850 }, ...o }), p = await c.newPage(); if (!conFoto) await p.addInitScript(() => { localStorage.setItem('lepola-foto', 'no'); localStorage.setItem('granada46-foto', 'no'); }); p.setDefaultTimeout(20000); p.on('pageerror', (e) => errores.push(e.message)); p.on('console', (m) => { if (m.type() === 'error' && !/400|404|409/.test(m.text())) errores.push(m.text()); }); await p.goto(url); await p.waitForSelector('#lista img', { state: 'attached' }); return p; };
const foto = async (p, n) => { if (process.env.CAPTURAS) { await p.waitForTimeout(400); await p.screenshot({ path: join(process.env.CAPTURAS, n + '.png') }); } };
const guardado = async (p) => { await p.waitForTimeout(150); await p.waitForFunction(() => document.querySelector('#guardado').textContent === 'Guardado'); };
const doc = async () => (await (await fetch(url + 'api/doc/actual')).json()).datos.estado;
try { await prueba({ dir, url, abre, foto, guardado, doc }); assert.deepEqual(errores, []); }
finally { srv.kill(); await rm(dir, { recursive: true, force: true }); }
}

function glb() {                                      // un cubo de 200 × 80 × 90 «centímetros»
  const [x, y, z] = [200, 80, 90], v = []; for (const a of [0, x]) for (const b of [0, y]) for (const c of [0, z]) v.push(a, b, c);
  const i = [0, 1, 3, 0, 3, 2, 4, 6, 7, 4, 7, 5, 0, 4, 5, 0, 5, 1, 2, 3, 7, 2, 7, 6, 0, 2, 6, 0, 6, 4, 1, 5, 7, 1, 7, 3], bin = Buffer.concat([Buffer.from(new Float32Array(v).buffer), Buffer.from(new Uint16Array(i).buffer)]);
  let j = JSON.stringify({ asset: { version: '2.0' }, scene: 0, scenes: [{ nodes: [0] }], nodes: [{ mesh: 0 }], meshes: [{ primitives: [{ attributes: { POSITION: 0 }, indices: 1 }] }], buffers: [{ byteLength: bin.length }], bufferViews: [{ buffer: 0, byteLength: 96 }, { buffer: 0, byteOffset: 96, byteLength: 72 }], accessors: [{ bufferView: 0, componentType: 5126, count: 8, type: 'VEC3', min: [0, 0, 0], max: [x, y, z] }, { bufferView: 1, componentType: 5123, count: 36, type: 'SCALAR' }] });
  j += ' '.repeat((4 - j.length % 4) % 4); const u = (...n) => Buffer.from(new Uint32Array(n).buffer);
  return Buffer.concat([u(0x46546c67, 2, 28 + j.length + bin.length), u(j.length, 0x4e4f534a), Buffer.from(j), u(bin.length, 0x4e4942), bin]);
}

PARTES.push(async ({ dir, abre, foto, guardado, doc }) => {
  let e; const p = await abre(); await foto(p, 'baja');
  // pintar una pared
  await p.mouse.click(975, 385); await p.waitForSelector('#ficha:not([hidden])');
  assert.match(await p.textContent('#ficha h2'), /^ParedSalón/);
  await p.click('#ficha [title="Salvia"]'); await guardado(p);
  e = await doc(); assert.deepEqual(Object.values(e.paredes), [{ t: 'liso', c: '#a9b7a0' }]);
  await p.click('#ficha button:text-is("Habitación")'); await p.click('#ficha [title="Terracota"]'); await guardado(p);
  e = await doc(); assert.equal(Object.keys(e.paredes).length, 8); await foto(p, 'pared'); paso('pintar una pared y luego la habitación entera');
  await p.click('#deshacer'); await guardado(p); assert.equal(Object.keys((await doc()).paredes).length, 1); await p.click('#rehacer'); paso('deshacer y rehacer');

  // mover la mesa del salón arrastrándola
  await p.keyboard.press('Escape'); const antes = (await doc()).items.filter((i) => i.tipo === 'mesa');
  await p.mouse.move(943, 525); await p.mouse.down(); await p.mouse.move(1000, 540, { steps: 4 }); await p.mouse.move(1060, 545, { steps: 4 }); await p.mouse.up(); await guardado(p);
  const mov = (await doc()).items.filter((i) => i.tipo === 'mesa' && !antes.some((a) => a.id === i.id && a.x === i.x && a.z === i.z));
  assert.equal(mov.length, 1); assert.ok(mov[0].z > antes.find((a) => a.id === mov[0].id).z + .5); paso('arrastrar un mueble');
  await p.keyboard.press('r'); await guardado(p); assert.equal((await doc()).items.find((i) => i.id === mov[0].id).rot, 270); await foto(p, 'mueble'); paso('girarlo');

});
PARTES.push(async ({ dir, abre, foto, guardado, doc }) => {
  let e; const p = await abre(); await toque(p, guardado);
  // añadir del catálogo: suelo, pared y techo
  let n = (await doc()).items.length;
  const pon = async (t) => { await p.keyboard.press('Escape'); await p.click(`.poner:has-text("${t}")`); };
  await pon('Puf'); await p.keyboard.press('Escape'); await p.click('#grupos button:text-is("Decoración")'); await pon('Cuadro'); await pon('Lámpara de techo'); await guardado(p);
  e = await doc(); assert.equal(e.items.length, n + 3); assert.ok(e.items.at(-2).y > 1); assert.ok(Math.abs(e.items.at(-1).y + e.items.at(-1).h - 2.62) < .01); paso('añadir muebles, cuadros y lámparas');

});
PARTES.push(async ({ dir, abre, foto, guardado, doc }) => {
  let e; const p = await abre();
  // subir una foto: fondo blanco con un sofá verde
  const png = await p.evaluate(async () => { const c = document.createElement('canvas'); c.width = 600; c.height = 400; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 600, 400); x.fillStyle = '#3f7050'; x.fillRect(100, 120, 400, 200); return c.toDataURL().split(',')[1]; });
  const f = join(dir, 'sofa verde.png'); await writeFile(f, Buffer.from(png, 'base64'));
  await p.setInputFiles('#fichero', f); await p.waitForSelector('.previa canvas');
  assert.deepEqual(await p.$eval('.previa canvas', (c) => [c.width, c.height]), [400, 200]); assert.equal(await p.inputValue('dialog input[type=color]'), '#3f7050');
  await foto(p, 'subir-foto'); await p.click('dialog button:text-is("Añadir a la casa")'); await p.waitForSelector('dialog', { state: 'hidden' }); await guardado(p);
  e = (await doc()).items.at(-1); assert.deepEqual([e.tipo, e.c1, e.nombre], ['sofa3', '#3f7050', 'sofa verde']);
  await p.setInputFiles('#fichero', f); await p.waitForSelector('.previa canvas'); await p.click('.modos button:has-text("Foto recortada")'); await p.click('dialog button:text-is("Añadir a la casa")'); await p.waitForSelector('dialog', { state: 'hidden' }); await guardado(p);
  e = (await doc()).items.at(-1); assert.deepEqual([e.modo, e.w, e.h], ['recorte', 2, 1]); assert.match(e.archivo, /^[a-f0-9]{32}$/); paso('subir una foto como mueble y como recorte');

  // subir un modelo 3D
  const g = join(dir, 'modelo.glb'); await writeFile(g, glb()); await p.setInputFiles('#fichero', g); await p.waitForSelector('dialog h2:text-is("Nuevo modelo 3D")'); await p.click('dialog button:text-is("Añadir a la casa")'); await p.waitForSelector('dialog', { state: 'hidden' }); await guardado(p);
  e = (await doc()).items.at(-1); assert.deepEqual([e.modo, e.w, e.d, e.h], ['modelo', 2, .9, .8]); await p.waitForTimeout(500); await foto(p, 'modelo'); paso('subir un modelo 3D (en centímetros) y ajustar su escala');

});
PARTES.push(async ({ dir, abre, foto, guardado, doc }) => {
  let e, n; const p = await abre(); await toque(p, guardado);
  // guardar versión, vaciar, volver
  await p.click('#versiones'); await p.fill('dialog input', 'Prueba verde'); await p.click('dialog button:text-is("Guardar versión")'); await p.waitForSelector('dialog', { state: 'hidden' });
  n = (await doc()).items.length;
  await p.click('#vaciar'); await foto(p, 'vaciar'); await p.click('dialog button:has-text("Vaciarlo todo")'); await p.waitForFunction(() => /Casa vacía/.test(document.querySelector('#aviso').textContent)); await guardado(p);
  e = await doc(); assert.deepEqual([e.items.length, Object.keys(e.paredes).length], [0, 0]); await foto(p, 'vacia'); paso('vaciar la casa');
  await p.click('#versiones'); await p.waitForSelector('.linea:has-text("Antes de vaciar")'); await foto(p, 'versiones'); await p.click('.linea:has-text("Prueba verde") button:text-is("Abrir")'); await guardado(p);
  assert.equal((await doc()).items.length, n); paso('recuperar una versión');

  // actualizar una versión que ya existe y guardar otra nueva
  const lista = async () => (await (await fetch(p.url() + 'api/versiones')).json()), nV = (await lista()).length;
  await p.click('.poner:has-text("Butaca")'); await guardado(p); await p.keyboard.press('Escape'); await p.click('#versiones'); await foto(p, 'actualizar'); await p.click('dialog button:text-is("Guardar los cambios en esta versión")'); await p.waitForSelector('dialog', { state: 'hidden' });
  const v = (await lista()).find((x) => x.nombre === 'Prueba verde'), leeV = async (i) => (await (await fetch(p.url() + 'api/doc/version-' + i)).json()).datos.estado.items.length; assert.equal((await lista()).length, nV); assert.equal(await leeV(v.id), n + 1);
  await p.click('#versiones'); await p.fill('dialog input', 'Otra'); await p.click('dialog button:text-is("Guardar como nueva")'); await p.waitForSelector('dialog', { state: 'hidden' }); assert.equal((await lista()).length, nV + 1);
  await p.click('.poner:has-text("Puf")'); await guardado(p); await p.keyboard.press('Escape'); await p.click('#versiones'); const s = p.locator('.linea:has-text("Prueba verde")'); await s.locator('button:text-is("Sobrescribir")').click(); assert.equal(await leeV(v.id), n + 1); await s.locator('button:text-is("¿Reemplazar?")').click(); await p.waitForSelector('dialog', { state: 'hidden' });
  assert.deepEqual([await leeV(v.id), (await lista()).length], [n + 2, nV + 1]); paso('actualizar una versión o guardar otra nueva'); await guardado(p);

  // se abre como se dejó, también en otro dispositivo; y avisa si hay conflicto
  await p.click('[data-v=p]'); await foto(p, 'primera'); await p.waitForTimeout(1200);
  const q = await abre();
  assert.equal(await q.getAttribute('[data-v=p]', 'aria-pressed'), 'true'); paso('se abre tal y como se dejó');
  await q.click('#nombres'); await p.click('#nombres'); await q.waitForTimeout(900); assert.equal(await p.isVisible('dialog'), false);
  await toque(q, guardado); await p.click('.poner:has-text("Butaca")'); await p.waitForSelector('dialog h2:has-text("otro dispositivo")'); paso('avisa si se ha cambiado en otro dispositivo');

});
PARTES.push(async ({ dir, abre, foto, guardado, doc }) => {
  const m = await abre({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 });
  // móvil
  await m.click('[data-v=b]'); await m.click('#centrar', { force: true }).catch(() => m.evaluate(() => document.querySelector('#centrar').click())); await foto(m, 'movil'); await m.click('#abrirCatalogo'); await m.waitForTimeout(400); await foto(m, 'movil-catalogo'); await m.click('.poner:has-text("Puf")'); await m.waitForSelector('#ficha:not([hidden])'); await foto(m, 'movil-ficha'); paso('en el móvil');
});
PARTES.push(async ({ dir, abre, foto, guardado, doc }) => {
  const q = await abre();
  // paseo
  await q.click('[data-v=todo]'); await foto(q, 'entera'); await q.click('[data-v=b]'); await q.click('#pasear'); await q.waitForTimeout(500); await foto(q, 'paseo'); await q.keyboard.down('w'); await q.waitForTimeout(900); await q.keyboard.up('w'); await foto(q, 'paseo2'); paso('pasear por dentro');
});

PARTES.push(async ({ dir, abre, foto, guardado, doc }) => {
  const p = await abre(), biblio = async () => (await (await fetch(p.url() + 'api/doc/biblioteca')).json()).datos; let e;
  // azulejo con juntas de color, y color propio
  await p.mouse.click(975, 385); await p.waitForSelector('#ficha:not([hidden])'); assert.match(await p.inputValue('#ficha .libre input[type=text]'), /^#[0-9a-f]{6}$/);
  await p.click('#ficha button:text-is("Azulejo")'); await p.click('#ficha [title="Petróleo"]'); await p.click('#ficha summary:has-text("Color de las juntas")'); await p.click('#ficha details [title="Mostaza"]');
  await p.selectOption('#ficha select', 'espiga'); await p.locator('#ficha .medidas input').nth(2).fill('5'); await p.keyboard.press('Tab'); await guardado(p);
  e = Object.values((await doc()).paredes); assert.deepEqual(e, [{ t: 'azulejo', c: '#2f5d68', p: { jc: '#cf9f3f', col: 'espiga', jm: 5 } }]); await foto(p, 'juntas');
  await p.locator('#ficha .libre input[type=text]').first().fill('#123abc'); await p.keyboard.press('Tab'); await p.locator('#ficha button:text-is("Guardar color")').first().click(); await p.waitForSelector('#ficha [title="Mi color #123abc"]'); paso('juntas, colocación y colores propios');
  // baldosa propia: en la pared y luego en el suelo
  const png = await p.evaluate(() => { const c = document.createElement('canvas'); c.width = 200; c.height = 100; const x = c.getContext('2d'); x.fillStyle = '#efe6d2'; x.fillRect(0, 0, 200, 100); x.fillStyle = '#2f5d68'; x.fillRect(0, 0, 100, 50); return c.toDataURL().split(',')[1]; });
  const f = join(dir, 'mi baldosa.png'); await writeFile(f, Buffer.from(png, 'base64'));
  await p.click('#ficha button:text-is("Subir patrón o baldosa")'); await p.setInputFiles('#fichero', f); await p.waitForSelector('.esquinas'); await p.locator('dialog .medidas input').first().fill('30'); assert.equal(await p.locator('dialog .medidas input').nth(1).inputValue(), '15');
  await p.click('dialog button:text-is("Guardar y usar")'); await p.waitForSelector('dialog', { state: 'hidden' }); await guardado(p);
  e = Object.values((await doc()).paredes)[0]; assert.deepEqual([e.t, e.p.w, e.p.h], ['mia', 30, 15]); assert.match(e.p.img, /^[a-f0-9]{32}$/); assert.equal((await biblio()).acabados.length, 1);
  await p.keyboard.press('Escape'); await p.mouse.click(1080, 440); await p.waitForFunction(() => /^Suelo/.test(document.querySelector('#ficha h2')?.textContent)); await p.click('.mios [title="mi baldosa"]'); await guardado(p); assert.equal(Object.values((await doc()).suelos)[0].p.img, e.p.img); await foto(p, 'baldosa'); paso('baldosa propia en pared y suelo');
  // tela en un mueble, favorito y guardar mi versión
  await p.keyboard.press('Escape'); await p.click('.poner:has-text("Butaca")'); await p.locator('#ficha summary:has-text("Material y patrón (principal)")').click(); await p.locator('#ficha .mios button').first().click(); await guardado(p);
  assert.equal((await doc()).items.at(-1).c1.t, 'mia'); await p.click('#ficha button:text-is("☆ Favorito")'); await p.click('#ficha button:text-is("Guardar en Mis cosas")'); await p.waitForFunction(() => /Guardado en Mis cosas/.test(document.querySelector('#aviso').textContent)); await p.keyboard.press('Escape');
  await p.click('.cosa:has-text("Puf") .estrella'); await p.waitForTimeout(500);
  const q = await abre(); await q.click('#grupos button:text-is("Favoritos")'); assert.deepEqual(await q.$$eval('#lista .poner span', (x) => x.map((y) => y.textContent)), ['Puf', 'Butaca']); await foto(q, 'favoritos');
  await q.click('#grupos button:text-is("Mis cosas")'); await q.click('.poner:has-text("Butaca")'); await guardado(q); e = (await doc()).items.at(-1); assert.deepEqual([e.tipo, e.c1.t], ['butaca', 'mia']); paso('telas, favoritos y muebles guardados');
});
PARTES.push(async ({ dir, abre, foto, guardado, doc }) => {
  // una habitación sola: lo que se hace dentro no toca el resto
  const p = await abre(); await toque(p, guardado); const fuera = (d, m) => JSON.stringify(d.items.filter((i) => !m.has(i.id))); let e, a = await doc();
  for (const [v, t] of await p.$$eval('#habitacion option', (o) => o.slice(1).map((x) => [x.value, x.textContent]))) { await p.selectOption('#habitacion', v); await p.waitForFunction((n) => { const x = [...document.querySelectorAll('#rotulos div:not([hidden])')]; return x.length === 1 && x[0].textContent.startsWith(n); }, t); await foto(p, 'sola-' + v); }
  await p.selectOption('#habitacion', 'cocina'); await p.click('.poner:has-text("Puf")'); await guardado(p); e = await doc(); const puf = e.items.at(-1); assert.equal(e.items.length, a.items.length + 1); assert.ok(puf.planta === 'b' && puf.z < -1.7 && puf.x > -.8, JSON.stringify(puf));
  assert.equal(await p.locator('#ficha h3:text-is("Planta")').count(), 0); for (let i = 0; i < 70; i++) await p.keyboard.press('Shift+ArrowDown'); await guardado(p); e = await doc(); assert.ok(e.items.at(-1).z < -1.7, 'no se sale'); assert.equal(fuera(e, new Set([puf.id])), JSON.stringify(a.items)); await p.keyboard.press('Escape');
  await p.mouse.click(1330, 780); await p.keyboard.press('Escape'); if (!await p.inputValue('#habitacion')) await p.selectOption('#habitacion', 'cocina');
  // pintar: sin «Planta» ni «Casa»
  await p.selectOption('#habitacion', 'salon'); await p.waitForTimeout(300); let hecho = false; for (const [x, y] of [[750, 200], [750, 240], [740, 280], [560, 240]]) { await p.mouse.click(x, y); if (/^Pared/.test(await p.textContent('#ficha h2').catch(() => ''))) { hecho = true; break; } await p.keyboard.press('Escape'); if (!await p.inputValue('#habitacion')) await p.selectOption('#habitacion', 'salon'); } assert.ok(hecho, 'pared');
  assert.equal(await p.locator('#ficha button:text-is("Casa")').count(), 0); await p.click('#ficha button:text-is("Habitación")'); await p.click('#ficha [title="Terracota"]'); await guardado(p); assert.ok(Object.keys((await doc()).paredes).every((k) => /^(salon|vacio)-/.test(k))); await foto(p, 'sola-pintada'); paso('ver y cambiar una sola habitación');
  // vaciar solo esa
  a = await doc(); await p.keyboard.press('Escape'); await p.click('#vaciar'); await p.click('dialog button:has-text("Quitar sus muebles y colores")'); await p.waitForFunction(() => /La copia está/.test(document.querySelector('#aviso').textContent)); await guardado(p); e = await doc();
  assert.ok(e.items.some((i) => i.id === puf.id) && e.items.length < a.items.length && !Object.keys(e.paredes).length); const quedan = new Set(e.items.map((i) => i.id)); assert.ok(a.items.filter((i) => !quedan.has(i.id)).every((i) => i.planta === 'b' && i.z > .6)); paso('vaciar una sola habitación');
  // al volver sigue aislada; y se sale con el botón
  await p.waitForTimeout(1200); const q = await abre(); assert.equal(await q.inputValue('#habitacion'), 'salon'); await q.click('#toda'); assert.equal(await q.inputValue('#habitacion'), ''); assert.equal(await q.isHidden('#toda'), true); await foto(q, 'otra-vez-entera'); await q.click('#pasear'); await q.click('[data-v=p]'); await q.click('#pasear'); paso('volver a toda la casa');
});
PARTES.push(async ({ abre, foto, guardado, doc }) => {
  // el muro entre el despacho y el vacío del salón es opaco, y se puede subir hasta el techo
  const p = await abre(); await toque(p, guardado); await p.selectOption('#habitacion', 'despacho'); await p.waitForTimeout(500); await foto(p, 'murete'); let ok = false;
  for (let x = 860; x < 1200 && !ok; x += 15) { await p.mouse.click(x, 420); ok = /^Muro del despacho/.test(await p.textContent('#ficha h2').catch(() => '')); } assert.ok(ok, 'muro');
  await p.click('#ficha button:text-is("Hasta el techo")'); await p.click('#ficha [title="Salvia"]'); await guardado(p); let e = await doc(); assert.equal(e.comunes.murete, 'alto'); assert.deepEqual(Object.keys(e.paredes), ['despacho-6']); await foto(p, 'muro-alto');
  await p.click('#ficha button:text-is("Murete de 1 m")'); await guardado(p); assert.equal((await doc()).comunes.murete, undefined); await p.click('#toda'); await p.click('[data-v=p]'); await p.waitForTimeout(300); await foto(p, 'murete-primera'); paso('muro opaco entre el despacho y el salón');
});
PARTES.push(async ({ abre, foto }) => {
  // el muñequito: se suelta en una habitación y el paseo empieza ahí
  const p = await abre(), donde = async (id) => { const c = await p.locator('#rotulos div').evaluateAll((d, n) => { const x = d.find((e) => e.textContent.startsWith(n) && e.getBoundingClientRect().width); const r = x.getBoundingClientRect(); return [r.x + r.width / 2, r.bottom + 8]; }, id); return c; };
  const m = await p.locator('#muneco').boundingBox(), coge = async () => { await p.mouse.move(m.x + 10, m.y + 10); await p.mouse.down(); }, avisa = (t) => p.waitForFunction((t) => document.querySelector('#aviso').textContent.startsWith(t), t), anda = () => p.getAttribute('#pasear', 'aria-pressed');
  let [x, y] = await donde('Cocina'); await coge(); await p.mouse.move(x, y, { steps: 6 }); assert.equal(await p.textContent('#llevado span'), 'Cocina'); await foto(p, 'muneco'); await p.mouse.up(); await avisa('Cocina.'); assert.equal(await anda(), 'true'); assert.equal(await p.locator('#llevado').count(), 0); await foto(p, 'muneco-cocina');
  // desde dentro se puede volver a coger, y pasando por «Primera» se cambia de planta
  const pr = await p.locator('[data-v=p]').boundingBox(); await coge(); await p.mouse.move(pr.x + 20, pr.y + 15, { steps: 4 }); await p.waitForTimeout(400); assert.equal(await anda(), 'false'); [x, y] = await donde('Habitación 2'); await p.mouse.move(x, y, { steps: 4 }); await p.mouse.up(); await avisa('Habitación 2.'); assert.equal(await p.getAttribute('[data-v=p]', 'aria-pressed'), 'true'); await foto(p, 'muneco-hab2'); await p.click('#pasear');
  // fuera de la casa no
  await coge(); await p.mouse.move(700, 780, { steps: 4 }); await p.mouse.up(); await avisa('Ahí no se puede'); assert.equal(await anda(), 'false');
  // y sin arrastrar: tocarlo y luego tocar la habitación
  await p.click('#muneco'); await p.waitForTimeout(100); [x, y] = await donde('Despacho'); await p.mouse.click(x, y); await avisa('Despacho.'); assert.equal(await anda(), 'true'); assert.equal(await p.getAttribute('#muneco', 'aria-pressed'), 'false'); paso('empezar el paseo con el muñequito');
});
PARTES.push(async ({ abre, foto, guardado, doc }) => {
  // lo que no se guarda a mano queda en una copia automática, también al abrir otra versión encima
  const p = await abre(), lista = async () => (await (await fetch(p.url() + 'api/versiones')).json()), autos = async () => (await lista()).filter((v) => v.id.startsWith('autocopia')); await toque(p, guardado); const n = (await doc()).items.length;
  await p.click('#versiones'); await p.waitForSelector('.lineas h3'); assert.equal((await autos()).length, 1); await p.fill('dialog input', 'Con butaca'); await p.click('dialog button:text-is("Guardar versión")'); await p.waitForSelector('dialog', { state: 'hidden' }); await p.waitForTimeout(500); assert.equal((await autos()).length, 0);
  await toque(p, guardado); await p.click('#versiones'); await foto(p, 'copias'); await p.click('.linea:has-text("Con butaca") button:text-is("Abrir")'); await p.waitForFunction((t) => document.querySelector('#aviso').textContent.startsWith(t), 'Has abierto «Con butaca»'); await guardado(p); assert.equal((await doc()).items.length, n);
  const a = await autos(); assert.equal(a.length, 1); await p.click('#versiones'); assert.equal(await p.locator('.linea:has-text("Guardado automático") button:text-is("Sobrescribir")').count(), 0); await p.click('.linea:has-text("Guardado automático") button:text-is("Abrir")'); await p.waitForFunction((t) => document.querySelector('#aviso').textContent.startsWith(t), 'Has abierto la copia'); await guardado(p); assert.equal((await doc()).items.length, n + 1);
  // sola, sin abrir Versiones ni pulsar nada
  await toque(p, guardado); const antes = Date.now(); while ((await autos()).length < 2) { assert.ok(Date.now() - antes < 40000, 'no se copia sola'); await p.waitForTimeout(500); }
  // y solo se quedan las últimas
  await p.evaluate(async () => { for (let i = 0; i < 12; i++) await fetch('api/doc/version-autocopiavieja' + String.fromCharCode(97 + i), { method: 'PUT', headers: { 'X-Lepola': '1', 'Content-Type': 'application/json' }, body: JSON.stringify({ id: 'autocopiavieja' + String.fromCharCode(97 + i), nombre: 'Guardado automático', fecha: i, estado: {} }) }); });
  await p.reload(); await p.waitForSelector('#lista img', { state: 'attached' }); await toque(p, guardado); await p.click('#versiones'); await p.waitForSelector('.lineas h3'); assert.equal((await autos()).length, 10); assert.ok((await lista()).some((v) => v.nombre === 'Con butaca')); paso('lo que no se guarda se guarda solo');
});
PARTES.push(async ({ abre, foto, guardado, doc, url }) => {
  // baño 1: la ducha y las demás paredes por separado, y estas partidas a 1,20 m. Lo pintado antes de partirlas no se pierde
  let p = await abre(); await toque(p, guardado); const d = (await (await fetch(url + 'api/doc/actual')).json()).datos, viejo = { t: 'liso', c: '#c06c4c' }; d.estado.paredes = { 'bano1-0': viejo, 'salon-0': viejo };
  await p.evaluate((d) => fetch('api/doc/actual', { method: 'PUT', headers: { 'X-Lepola': '1', 'Content-Type': 'application/json' }, body: JSON.stringify(d) }), d); await p.close(); p = await abre();
  await p.selectOption('#habitacion', 'bano1'); await p.waitForTimeout(500); await foto(p, 'bano-antes'); const vistos = {};
  const busca = async (quiero) => { for (let y = 130; y < 700; y += 40) for (let x = 500; x < 1200; x += 40) { await p.mouse.click(x, y); const t = await p.evaluate(() => document.querySelector('#ficha h2')?.textContent || ''); if (!t.startsWith('Pared') || vistos[t]) continue; vistos[t] = [x, y]; if (quiero(t)) return t; } return null; };
  const pinta = async (color) => { const antes = (await doc()).paredes; await p.click(`#ficha [title="${color}"]`); await guardado(p); const e = (await doc()).paredes; return Object.keys(e).filter((k) => JSON.stringify(e[k]) !== JSON.stringify(antes[k]) && JSON.stringify(e[k]) !== JSON.stringify(viejo)).sort(); };
  // la primera que se ve, de 1,20 para abajo, y la misma para arriba
  assert.ok(await busca((t) => /para abajo/.test(t))); const uno = await pinta('Salvia'); assert.equal(uno.length, 1); let e = (await doc()).paredes; assert.equal(e['bano1-0'], undefined); for (const k of ['bano1-5', 'bano1-6', 'bano1-7']) if (!uno.includes(k)) assert.deepEqual(e[k], viejo); assert.deepEqual(e['salon-0'], viejo);
  for (const k of Object.keys(vistos)) delete vistos[k]; assert.ok(await busca((t) => /para arriba/.test(t))); const dos = await pinta('Mostaza'); assert.equal(dos.length, 1); assert.notEqual(dos[0], uno[0]);
  await p.click('#ficha button:text-is("Todo lo de arriba")'); assert.deepEqual(await pinta('Petróleo'), ['bano1-10', 'bano1-12', 'bano1-14', 'bano1-16', 'bano1-6']);
  for (const k of Object.keys(vistos)) delete vistos[k]; assert.ok(await busca((t) => /^Pared de la ducha/.test(t))); const tres = await pinta('Marino'); assert.equal(tres.length, 1); assert.ok(['bano1-7', 'bano1-8'].includes(tres[0])); await foto(p, 'bano-ducha');
  await p.click('#ficha button:text-is("Toda la ducha")'); await pinta('Terracota'); e = (await doc()).paredes; assert.deepEqual([e['bano1-7'].c, e['bano1-8'].c, e['bano1-6'].c], ['#c06c4c', '#c06c4c', '#2f5d68']); await foto(p, 'bano-final'); paso('baño 1: ducha y paredes por separado');
});
PARTES.push(async ({ abre, foto, guardado, doc, url }) => {
  // baño 2: la pared del lavabo y su continuación dentro de la ducha, por separado y sin perder lo pintado
  let p = await abre(); await toque(p, guardado); const d = (await (await fetch(url + 'api/doc/actual')).json()).datos, viejo = { t: 'liso', c: '#c06c4c' }; d.estado.paredes = { 'bano2-0': viejo };
  await p.evaluate((d) => fetch('api/doc/actual', { method: 'PUT', headers: { 'X-Lepola': '1', 'Content-Type': 'application/json' }, body: JSON.stringify(d) }), d); await p.close(); p = await abre();
  await p.selectOption('#habitacion', 'bano2'); await p.waitForTimeout(500); await foto(p, 'bano2-antes');
  const busca = async (t) => { for (let y = 100; y < 700; y += 40) for (let x = 500; x < 1200; x += 40) { await p.mouse.click(x, y); if (await p.evaluate(() => document.querySelector('#ficha h2')?.textContent) === t) return; } assert.fail('no encuentro: ' + t); };
  await busca('ParedBaño 2, 1,09 m'); await p.click('#ficha [title="Salvia"]'); await guardado(p); assert.deepEqual((await doc()).paredes, { 'bano2-6': { t: 'liso', c: '#a9b7a0' }, 'bano2-7': viejo });
  await busca('Pared de la duchaBaño 2, 0,75 m'); await p.click('#ficha [title="Marino"]'); await p.click('#ficha button:text-is("Azulejo")'); await guardado(p); const e = (await doc()).paredes; assert.deepEqual([Object.keys(e).sort(), e['bano2-6'].c, e['bano2-7'].c, e['bano2-7'].t], [['bano2-6', 'bano2-7'], '#a9b7a0', '#26364f', 'azulejo']); await foto(p, 'bano2'); paso('baño 2: pared del lavabo y de la ducha por separado');
});
PARTES.push(async ({ abre, foto, guardado, doc, url }) => {
  // arco entre la habitación 1 y el vestidor, y techos de arriba más altos: lo ya guardado se adapta
  let p = await abre(); await toque(p, guardado); const d = (await (await fetch(url + 'api/doc/actual')).json()).datos, salvia = { t: 'liso', c: '#a9b7a0' }, terra = { t: 'liso', c: '#c06c4c' };
  d.estado.paredes = { 'hab1-6': salvia, 'hab1-3': terra, 'vestidor-0': salvia, 'vestidor-11': terra }; d.estado.items.push({ id: 'lampara1', tipo: 'colgante', planta: 'p', x: 3, y: 1.6, z: -6, w: .4, d: .4, h: 1, rot: 0 });
  await p.evaluate((d) => fetch('api/doc/actual', { method: 'PUT', headers: { 'X-Lepola': '1', 'Content-Type': 'application/json' }, body: JSON.stringify(d) }), d); await p.close(); p = await abre();
  await p.selectOption('#habitacion', 'vestidor'); await p.waitForTimeout(500); await toque(p, guardado); const e = await doc(); assert.deepEqual(e.paredes, { 'hab1-9': salvia, 'vestidor-14': terra }); { const l = e.items.find((i) => i.id === 'lampara1'); assert.ok(Math.abs(l.y + l.h - (3.73 - .24 * Math.abs(l.z + 4.26))) < .002, JSON.stringify(l)); }      /* pegada al techo inclinado */ await foto(p, 'arco-vestidor');
  await p.selectOption('#habitacion', 'hab1'); await p.waitForTimeout(500); await foto(p, 'arco-hab1');
  paso('arco entre la habitación y el vestidor, y techos más altos');
});
PARTES.push(async ({ abre, foto, guardado }) => {
  // de día y de noche: luces del techo, lámparas puestas, y se queda como estaba al volver a abrir
  const p = await abre(), brillo = async () => { await p.waitForTimeout(700); const b = (await p.screenshot({ clip: { x: 500, y: 250, width: 600, height: 350 } })).toString('base64'); return p.evaluate(async (b) => { const i = new Image(); i.src = 'data:image/png;base64,' + b; await i.decode(); const c = document.createElement('canvas'); c.width = 60; c.height = 35; const x = c.getContext('2d'); x.drawImage(i, 0, 0, 60, 35); return x.getImageData(0, 0, 60, 35).data.reduce((s, v) => s + v, 0) / 8400; }, b); };
  await p.selectOption('#habitacion', 'salon'); await p.waitForTimeout(4500); assert.equal(await p.isHidden('#focos'), true); const dia = await brillo(); await p.click('#deNoche'); const noche = await brillo(); await foto(p, 'noche'); await p.click('#focos'); const oscuro = await brillo();
  await p.click('#grupos button:text-is("Decoración")'); await p.click('.poner:has-text("Lámpara de techo")'); await p.keyboard.press('Escape'); const lampara = await brillo(); await foto(p, 'noche-lampara');
  assert.ok(dia > noche + 10 && noche > lampara + 5 && lampara > oscuro + 8, JSON.stringify({ dia, noche, lampara, oscuro })); await p.waitForTimeout(1200); await guardado(p);
  await p.reload(); await p.waitForSelector('#lista img', { state: 'attached' }); assert.deepEqual([await p.getAttribute('#deNoche', 'aria-checked'), await p.getAttribute('#focos', 'aria-checked')], ['true', 'false']);
  await p.click('#pasear'); assert.equal(await p.isVisible('#deNoche'), true); await foto(p, 'noche-paseo'); await p.click('#deNoche'); assert.equal(await p.isHidden('#focos'), true); paso('de día y de noche');
});
PARTES.push(async ({ abre, foto, guardado, doc }) => {
  // el porche y la terraza: se ponen cosas, se pintan aparte y se sale a pasear
  const p = await abre(); await foto(p, "fuera-plano"); await p.selectOption('#habitacion', 'terraza'); await p.waitForTimeout(500); await p.click('.poner:has-text("Puf")'); await guardado(p); let e = await doc(); const puf = e.items.at(-1);
  assert.ok(puf.planta === 'b' && puf.y === 0 && puf.x > 1.44 && puf.x < 4.1 && puf.z > .8 && puf.z < 7.65, JSON.stringify(puf)); assert.match(await p.textContent('#ficha header'), /Terraza/); await foto(p, 'terraza');
  await p.keyboard.press('Escape'); await p.click('#grupos button:text-is("Decoración")'); await p.click('.poner:has-text("Lámpara de techo")'); assert.match(await p.textContent('#aviso'), /no hay techo/); assert.equal((await doc()).items.length, e.items.length);
  await p.click('.poner:has-text("Cuadro")'); await guardado(p); e = await doc(); const cu = e.items.at(-1); assert.ok(cu.rot === 90 && cu.x > 1.436 && cu.x < 1.6, JSON.stringify(cu)); await p.keyboard.press('Delete'); await guardado(p);
  const suelo = async () => { for (const [x, y] of [[1060, 300], [1100, 301], [1000, 300], [1130, 303]]) { await p.mouse.click(x, y); if (/^SueloTerraza/.test(await p.textContent('#ficha h2').catch(() => ''))) return; } assert.fail('no se toca el suelo de la terraza'); };
  await p.selectOption('#habitacion', ''); await p.waitForTimeout(600); await suelo(); await p.click('#ficha button:text-is("Casa")'); await p.locator('#ficha .colores button').nth(3).click(); await guardado(p); e = await doc(); assert.deepEqual(Object.keys(e.suelos).sort(), ['porche', 'terraza']); assert.deepEqual(e.paredes, {}); await foto(p, 'terraza-suelo');
  await p.click('#pasear'); await p.waitForTimeout(600); await foto(p, 'terraza-paseo'); await p.click('#pasear'); await p.selectOption('#habitacion', 'porche'); await p.waitForTimeout(500); await foto(p, 'porche'); paso('poner cosas en la terraza y el porche');
});
PARTES.push(async ({ abre, foto, guardado, doc }) => {
  // la piedra del salón se pinta y se deja como estaba; el jardín se decora y se quitan las plantas que hay
  const p = await abre(), busca = async (re, ps) => { for (const [x, y] of ps) { await p.mouse.click(x, y); if (re.test(await p.textContent('#ficha h2').catch(() => ''))) return; } await foto(p, 'no-se-toca'); assert.fail('no se toca ' + re); }, rejilla = (x0, x1, y0, y1, n) => Array.from({ length: n * n }, (_, i) => [x0 + (x1 - x0) * (i % n) / (n - 1), y0 + (y1 - y0) * Math.floor(i / n) / (n - 1)]);
  await p.selectOption('#habitacion', 'salon'); await p.waitForTimeout(600); await foto(p, 'salon-piedra'); await busca(/^Piedra de la chimenea/, rejilla(1120, 1260, 340, 700, 8));
  await p.click('#ficha button:text-is("Los dos pilares")'); await p.click('#ficha button:text-is("Pintada")'); await guardado(p); let e = await doc(); assert.ok(!e.items.some((i) => i.tipo === 'mueblTV')); assert.deepEqual(Object.keys(e.paredes).sort(), ['salon-30', 'salon-31']); for (const a of Object.values(e.paredes)) assert.deepEqual([a.t, a.c, a.p.modo], ['relieve', '#f4f2ee', 'pintada']);
  await foto(p, 'piedra-pintada'); await p.click('#ficha button:text-is("Los dos pilares")'); await p.click('#ficha button:text-is("Volver a la piedra original")'); await guardado(p); assert.deepEqual((await doc()).paredes, {}); paso('pintar la piedra de la chimenea');
  await p.keyboard.press('Escape'); await p.selectOption('#habitacion', 'jardin'); await p.waitForTimeout(700); const n = (await doc()).items.length; await p.click('#grupos button:text-is("Jardín")'); await p.click('.poner:has-text("Olivo")'); await guardado(p); e = await doc(); const o = e.items.at(-1);
  assert.ok(e.items.length === n + 1 && o.tipo === 'olivo' && o.planta === 'b' && o.y === 0 && Math.hypot(o.x, o.z) > 4, JSON.stringify(o)); assert.match(await p.textContent('#ficha header'), /Jardín/); await foto(p, 'jardin'); await p.keyboard.press('Escape');
  await busca(/^Suelo/, rejilla(560, 1000, 330, 620, 7)); await p.click('#ficha label:has-text("Árboles y plantas")'); await p.click('#ficha label:has-text("Curvas de nivel")'); await guardado(p); e = await doc(); assert.deepEqual([e.comunes.plantas, e.comunes.curvas], ['no', 'si']); await foto(p, 'jardin-curvas');
  await p.click('#ficha label:has-text("Árboles y plantas")'); await p.click('#ficha label:has-text("Curvas de nivel")'); await guardado(p); assert.deepEqual((await doc()).comunes, {}); await p.click('#pasear'); await p.waitForTimeout(600); await foto(p, 'jardin-paseo'); paso('decorar el jardín');
});
const FOTO = (async ({ abre, foto }) => {
  // pasear con la foto realista: se revela sola y se puede guardar
  const p = await abre({ conFoto: 1, viewport: { width: 330, height: 260 } }); await p.evaluate(() => document.querySelector('#pasear').click());
  await p.waitForFunction(() => localStorage.getItem('lepola-foto') === 'probando', null, { timeout: 60000 }); await p.evaluate(() => document.querySelector('#pasear').click()); assert.equal(await p.evaluate(() => localStorage.getItem('lepola-foto')), 'si'); await p.evaluate(() => document.querySelector('#pasear').click());
  await p.waitForFunction(() => !document.querySelector('#guardaFoto').disabled, null, { timeout: 100000 }); assert.match(await p.textContent('#estadoFoto'), /Revelando la foto… \d+ %/); assert.equal(await p.evaluate(() => localStorage.getItem('lepola-foto')), 'si');
  const [d] = await Promise.all([p.waitForEvent('download'), p.evaluate(() => document.querySelector('#guardaFoto').click())]); assert.match(d.suggestedFilename(), /^lepola8-.*\.jpg$/);
  await p.evaluate(() => document.querySelector('#conFoto').click()); assert.equal(await p.textContent('#estadoFoto'), ''); assert.equal(await p.getAttribute('#conFoto', 'aria-checked'), 'false'); await p.waitForTimeout(1500); assert.equal(await p.textContent('#estadoFoto'), ''); assert.equal(await p.evaluate(() => localStorage.getItem('lepola-foto')), 'no');
  await p.evaluate(() => document.querySelector('#conFoto').click()); assert.equal(await p.getAttribute('#conFoto', 'aria-checked'), 'true'); await p.waitForFunction(() => /foto/i.test(document.querySelector('#estadoFoto').textContent), null, { timeout: 60000 });
  await p.evaluate(() => document.querySelector('#pasear').click()); assert.equal(await p.getAttribute('#conFoto', 'aria-checked'), 'false'); paso('foto realista en el paseo');
  // y en el plano, de noche: se enciende aparte, se vuelve a revelar al cambiar algo y se puede guardar
  await p.evaluate(() => { document.querySelector('#deNoche').click(); document.querySelector('#conFoto').click(); }); await p.waitForFunction(() => !document.querySelector('#guardaFoto').disabled, null, { timeout: 100000 }); assert.equal(await p.evaluate(() => localStorage.getItem('lepola-foto-plano')), 'si');
  const [f] = await Promise.all([p.waitForEvent('download'), p.evaluate(() => document.querySelector('#guardaFoto').click())]); assert.match(f.suggestedFilename(), /\.jpg$/); await foto(p, 'foto-plano-noche');
  await p.evaluate(() => document.querySelector('#deNoche').click()); await p.waitForFunction(() => document.querySelector('#guardaFoto').disabled); await p.evaluate(() => document.querySelector('#conFoto').click()); assert.equal(await p.textContent('#estadoFoto'), ''); paso('foto realista en el plano');
});
const TIENDA = async ({ dir, url, abre, foto, guardado, doc }) => {
  const p = await abre(), listo = () => p.waitForFunction(() => /Claude ha terminado/.test(document.querySelector('#aviso').textContent)); let e;
  await p.click('#subir'); await p.fill('dialog input[type=url]', 'tienda.example/cerrada'); await p.keyboard.press('Enter'); await p.waitForFunction(() => /no deja leer/.test(document.querySelector('dialog .fallo')?.textContent)); await foto(p, 'enlace');
  await p.fill('dialog input[type=url]', 'https://tienda.example/butaca'); await p.click('dialog button:text-is("Traer")'); await p.waitForSelector('dialog h2:text-is("De la tienda")');
  assert.deepEqual(await p.$$eval('dialog input[type=number]', (x) => x.map((i) => i.value)), ['80', '75', '90']); assert.equal(await p.locator('.tira button').count(), 2); await foto(p, 'tienda');
  await p.click('dialog button:text-is("Que lo construya Claude")'); await p.waitForSelector('dialog', { state: 'hidden' }); await p.waitForSelector('#ficha .claude'); await listo(); await guardado(p);
  e = (await doc()).items.at(-1); assert.deepEqual([e.modo, e.ext, e.w, e.d, e.h, e.espera, e.nombre], ['modelo', 'piezas', .8, .75, .9, undefined, 'Butaca Olmo']); paso('un enlace se convierte en un mueble 3D');
  assert.equal(await p.getAttribute('.tienda a', 'href'), 'https://tienda.example/butaca'); await p.click('#ficha summary:has-text("Tapicería")'); await p.locator('#ficha details[open] [title="Salvia"]').first().click(); await guardado(p); assert.deepEqual((await doc()).items.at(-1).partes, { tela: '#a9b7a0' }); await foto(p, 'partes'); paso('cambiar el color de cada parte');
  // cambiar con palabras un mueble tuyo: sale otro, y el de Mis cosas no se toca
  const biblio = async () => (await (await fetch(url + 'api/doc/biblioteca')).json()).datos, espera = async (v) => { for (let i = 0; i < 60; i++) { const x = (await doc()).items.find((y) => y.id === v.id); if (x && x.archivo !== v.archivo && !x.espera) return; await p.waitForTimeout(400); } throw new Error('Claude no ha terminado'); };
  const cambia = async (t) => { await p.fill('#ficha textarea', t); await p.click('#ficha button:text-is("Que lo cambie Claude")'); };
  let v = (await doc()).items.at(-1), de = (await biblio()).cosas; await cambia('Más alta'); await espera(v); e = (await doc()).items.at(-1); assert.deepEqual([e.h, e.previo.archivo, e.previo.h], [1.1, v.archivo, .9]); assert.deepEqual((await biblio()).cosas.filter((c) => !c.oculta), de); await foto(p, 'cambiado');
  await p.click('#ficha button:text-is("Dejarlo como estaba")'); await guardado(p); e = (await doc()).items.at(-1); assert.deepEqual(e, v); await p.waitForTimeout(400); assert.deepEqual((await biblio()).cosas, de); paso('cambiar un mueble con palabras y dejarlo como estaba');
  // y uno del catálogo: se guarda como mueble nuevo
  await p.keyboard.press('Escape'); await p.click('#grupos button:text-is("Salón")'); await p.click('.poner:has-text("Sofá 2 plazas")'); await guardado(p); v = (await doc()).items.at(-1); await cambia('De terciopelo verde'); await p.waitForSelector('#ficha .claude:has-text("Claude está con el cambio")'); assert.equal((await doc()).items.at(-1).tipo, 'sofa2'); await espera({ id: v.id }); await p.waitForSelector('#ficha button:text-is("Guardar")');
  assert.deepEqual((await biblio()).cosas.filter((c) => !c.oculta), de); await foto(p, 'cambiado-catalogo'); await p.fill('#ficha .claude input', 'Sofá verde'); await p.click('#ficha button:text-is("Guardar")'); await p.waitForSelector('.poner:has-text("Sofá verde")'); await guardado(p); await p.waitForTimeout(400);
  e = (await doc()).items.at(-1); const cs = (await biblio()).cosas; assert.equal(cs.length, de.length + 1); assert.ok(!cs.some((c) => c.oculta)); assert.deepEqual([e.tipo, e.nombre, e.cosa, e.previo, e.id, e.x, e.z], ['propio', 'Sofá verde', cs[0].id, undefined, v.id, v.x, v.z]);
  await p.keyboard.press('Escape'); await p.click('#grupos button:text-is("Salón")'); await p.click('.poner:has-text("Sofá 2 plazas")'); await guardado(p); assert.deepEqual([(await doc()).items.at(-1).tipo, (await doc()).items.at(-1).c1], ['sofa2', v.c1]); paso('cambiar uno del catálogo y guardarlo como mueble nuevo');
  // con palabras
  await p.keyboard.press('Escape'); await p.evaluate(() => { document.querySelector('#aviso').textContent = ''; }); await p.click('#subir'); await p.click('dialog button:text-is("Describirlo con palabras")'); await p.fill('dialog textarea', 'Una butaca morada con patas de madera'); await p.locator('dialog input[type=number]').first().fill('90'); await foto(p, 'describir'); await p.click('dialog button:text-is("Que lo construya Claude")'); await p.waitForSelector('dialog', { state: 'hidden' }); await foto(p, 'cartel'); await listo(); await guardado(p);
  e = (await doc()).items.at(-1); assert.deepEqual([e.modo, e.ext, e.w, e.nombre, e.espera], ['modelo', 'piezas', .9, 'Butaca', undefined]); paso('un mueble descrito con palabras');
  // si se cierra a medias, aparece hecho al volver
  await p.keyboard.press('Escape'); await p.setInputFiles('#fichero', join(dir, 'foto.png')); await p.waitForSelector('.previa canvas'); await p.click('dialog button:text-is("Que lo construya Claude")'); await p.waitForSelector('dialog', { state: 'hidden' }); await guardado(p); await p.close();
  const q = await abre(); await q.waitForFunction(() => /Claude ha terminado/.test(document.querySelector('#aviso').textContent)); await guardado(q); assert.equal((await doc()).items.at(-1).modo, 'modelo'); paso('lo termina aunque se cierre la página');
};
const GRANADA = async ({ dir, url, abre, foto, guardado, doc }) => {      // la otra casa: un piso, con la misma aplicación
  let e; const p = await abre(), habs = () => p.$$eval('#habitacion option', (o) => o.map((x) => x.textContent)); assert.match(url, /\/granada46\/$/); await foto(p, 'granada');
  assert.equal(await p.title(), 'Granada 46'); assert.equal(await p.locator('#plantas').count(), 0); assert.equal(await p.locator('#grupos button:text-is("Jardín")').count(), 0);
  assert.deepEqual(await habs(), ['Toda la casa', 'Habitación 1', 'Habitación principal', 'Baño principal', 'Habitación 3', 'Pasillo', 'Salón comedor', 'Entrada', 'Baño de la entrada', 'Cocina']); paso('granada46: abre con sus habitaciones y sin plantas');
  await toque(p, guardado); e = await doc(); assert.ok(e.items.some((i) => i.tipo === 'chaiseI')); assert.ok(Object.values(e.paredes).some((w) => w.c === '#b3142c')); const roja = Object.values(e.paredes).filter((w) => w.c === '#b3142c').length;
  // cambiar el suelo de una sola habitación
  await p.selectOption('#habitacion', 'pasillo'); await p.waitForTimeout(500); const [x, y] = await p.evaluate(() => { const r = document.querySelector('#rotulos div:not([hidden])').getBoundingClientRect(); return [r.left + r.width / 2, r.bottom + 14]; }); await p.mouse.click(x, y); await p.waitForSelector('#ficha:not([hidden])');
  assert.match(await p.textContent('#ficha h2'), /Pasillo/); assert.equal(await p.locator('#ficha button:text-is("Planta")').count(), 0); await p.click('#ficha [title="Salvia"]'); await guardado(p);
  e = await doc(); assert.deepEqual(Object.keys(e.suelos), ['pasillo']); assert.equal(Object.values(e.paredes).filter((w) => w.c === '#b3142c').length, roja); await foto(p, 'granada-pasillo'); paso('granada46: cambiar una habitación sin tocar el resto');
  await p.keyboard.press('Escape'); await p.selectOption('#habitacion', ''); await p.click('#pasear'); await p.waitForTimeout(400); await p.keyboard.down('w'); await p.waitForTimeout(2500); await p.keyboard.up('w'); await foto(p, 'granada-paseo'); await p.click('#deNoche'); await foto(p, 'granada-noche'); await p.click('#deNoche'); await p.click('#pasear'); paso('granada46: pasear, de día y de noche');
  await p.click('#vaciar'); await p.click('dialog button:has-text("Quitar los muebles y los colores")'); await guardado(p); e = await doc(); assert.ok(e.items.length && e.items.every((i) => i.obra)); assert.deepEqual(e.paredes, {});
  await p.click('#versiones'); await p.click('dialog .linea:has-text("Como está ahora") button'); await guardado(p); e = await doc(); assert.ok(e.items.some((i) => i.tipo === 'chaiseI')); paso('granada46: vaciar y volver a como está ahora');
  // lo guardado cuando el plano tenía la L del pasillo: lo arrimado a ella pasa a la pared de detrás, una sola vez
  const mira = async (q) => { const d = await doc(), i = d.items.find((x) => x.tipo === 'estanteria' && Math.abs(x.x + .68) < .01); return [d.plano, i.z, d.paredes['salon-3']?.c, d.paredes['salon-1']]; }; e = await doc(); await p.close();
  const viejo = structuredClone(e); delete viejo.plano; viejo.items.find((x) => x.tipo === 'estanteria' && Math.abs(x.x + .68) < .01).z = 2.25; viejo.paredes['salon-1'] = viejo.paredes['salon-3'] = { t: 'liso', c: '#a9b7a0' };
  const f = join(dir, 'docs/actual.json'), j = JSON.parse(await readFile(f, 'utf8')); (j.datos ?? j).estado = viejo; await writeFile(f, JSON.stringify(j));
  const q = await abre(); await toque(q, guardado); assert.deepEqual(await mira(q), [2, 1.64, '#a9b7a0', undefined]); await foto(q, 'granada-sin-l'); await q.close();
  const r = await abre(); await toque(r, guardado); assert.deepEqual(await mira(r), [2, 1.64, '#a9b7a0', undefined]); paso('granada46: lo guardado se adapta al quitar el tabique en L');
};
const sofa = async () => { const p = await nav.newPage(), b = await p.evaluate(() => { const c = document.createElement('canvas'); c.width = 300; c.height = 300; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 300, 300); x.fillStyle = '#7a5c8f'; x.fillRect(60, 40, 180, 200); return c.toDataURL().split(',')[1]; }); await p.close(); return b; };

const PAPEL = async ({ dir, url, abre, foto, guardado, doc }) => {
  // papel pintado: con palabras (aunque se cierre la página), con un fallo y con una imagen tal cual
  let p = await abre(), e; const pared = async () => { await p.mouse.click(975, 385); await p.waitForSelector('#ficha:not([hidden])'); }, biblio = async () => (await (await fetch(url + 'api/doc/biblioteca')).json()).datos, abrePapel = () => p.click('#ficha button:text-is("Poner papel pintado")');
  const pide = async (t) => { await abrePapel(); await p.fill('dialog textarea', t); await p.click('dialog button:text-is("Que lo dibuje Claude")'); await p.waitForSelector('dialog', { state: 'hidden' }); }, la = async () => Object.values((await doc()).paredes)[0];
  await pared(); await p.click('#ficha [title="Salvia"]'); await pide('Lunares rojos'); await p.waitForSelector('#ficha .claude'); await foto(p, 'papel-espera'); await guardado(p); e = await la(); assert.equal(e.c, '#a9b7a0'); assert.ok(e.espera); await p.close();
  p = await abre(); await p.waitForFunction(() => /ha terminado el papel «Lunares»/.test(document.querySelector('#aviso').textContent)); await guardado(p); e = await la(); assert.deepEqual([e.t, e.p.w, e.p.h, e.p.jm, e.p.papel, e.espera], ['mia', 40, 20, 0, 1, undefined]); assert.equal((await biblio()).papeles.length, 0); assert.equal((await biblio()).acabados[0].nombre, 'Lunares');
  // el lunar está en el borde izquierdo: tiene que entrar también por el derecho
  const px = await p.evaluate(async (i) => { const b = await createImageBitmap(await (await fetch('api/archivos/' + i)).blob()), c = new OffscreenCanvas(b.width, b.height).getContext('2d'); c.drawImage(b, 0, 0); return [.02, .5, .98].map((x) => c.getImageData(b.width * x, b.height / 2, 1, 1).data[1]); }, e.p.img); assert.ok(px[0] < 60 && px[1] > 200 && px[2] < 60, String(px));
  await pared(); await foto(p, 'papel-puesto'); assert.equal(await p.locator('#ficha :text("Junta (mm)")').count(), 0); await p.locator('#ficha label:has-text("Ancho (cm)") input').fill('80'); await p.keyboard.press('Tab'); await guardado(p); assert.equal((await la()).p.w, 80); paso('papel pintado descrito con palabras');
  await pide('falla'); await p.waitForSelector('#ficha .claude.mal:has-text("Claude no puede ahora")'); await p.click('#ficha button:text-is("Volver a intentarlo")'); await p.waitForSelector('#ficha .claude:not(.mal)'); await p.waitForSelector('#ficha .claude.mal'); await p.click('#ficha .claude + .fila button:text-is("Cancelar")'); await p.waitForSelector('#ficha .claude', { state: 'detached' }); await guardado(p); e = await la(); assert.deepEqual([e.espera, e.p.w], [undefined, 80]); paso('papel pintado que falla');
  await abrePapel(); await p.setInputFiles('#fichero', join(dir, 'foto.png')); await p.waitForSelector('dialog .tira img'); await foto(p, 'papel-imagen'); await p.click('dialog button:text-is("Usar la imagen tal cual")'); await p.waitForSelector('dialog .esquinas'); await foto(p, 'papel-esquinas'); await p.click('dialog button:text-is("Guardar y usar")'); await p.waitForSelector('dialog', { state: 'hidden' }); await guardado(p);
  const v = e.p.img; e = await la(); assert.deepEqual([e.t, e.p.w, e.p.jm, e.p.papel], ['mia', 53, 0, 1]); assert.notEqual(e.p.img, v); paso('papel pintado con una imagen');
};
// de pocos en pocos: cada página dibuja en 3D sin tarjeta gráfica y todas a la vez se quedan sin tiempo. SOLO=7 lanza un bloque
const cola = [...PARTES.map((f) => () => bloque(f)), () => bloque(TIENDA, sofa), () => bloque(PAPEL, sofa), () => bloque(GRANADA, false, { LEPOLA_BASE: '/granada46', LEPOLA_PUBLICO: 'granada46/public' })].filter((_, i) => !process.env.SOLO || process.env.SOLO.split(',').includes(String(i))), r = [];
await Promise.all(Array.from({ length: Math.max(2, cpus().length) }, async () => { while (cola.length) r.push(...await Promise.allSettled([cola.shift()()])); }));
if (!process.env.SOLO || process.env.SOLO.split(',').includes('foto')) r.push(...await Promise.allSettled([bloque(FOTO)]));     // la foto usa todo el procesador: va sola
await nav.close();
for (const x of r) if (x.status === 'rejected') { console.error(x.reason); process.exitCode = 1; }
console.log(process.exitCode ? 'HAY FALLOS' : 'Todo bien, sin errores en la consola');
