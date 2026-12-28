import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { LineSegments2 } from 'three/addons/lines/LineSegments2.js';
import { LineSegmentsGeometry } from 'three/addons/lines/LineSegmentsGeometry.js';
import { LineMaterial } from 'three/addons/lines/LineMaterial.js';
import { crearCasa, plano, habs, habDePano, dentro, aBorde, COTA, OCRE, LADRILLO, VIGA, cota, cotaEn, techoEn, altoEn, altoPared, enCasa, paredInicial, sueloInicial } from './casa.js';
import { MAMPOSTERIA } from './piedra.js';
import { TRONCOS, terreno as alturaJardin } from './finca.js';
import { SUELOS, PAREDES, TELAS, COLOCACION, conPiezas, pieza, norma, segundo, muestra, imagenes, conImagenes } from './acabados.js';
import { Foto, escenaFoto, cielo as cieloFoto, cieloNoche } from './foto.js';
import { FOCOS, aLuzDeDia, alumbra, aros, enciende, grupo as salaDe, luzDe, lucesFoto } from './luces.js';
import { esquinas, pintaPapel } from './patron.js';
import { TIPOS, construir, nuevo, viste } from './muebles.js';
import { CASA, obra, delPlano } from './particular.js';
import { aPiezas } from './piezas.js';
import { abrirAlmacen, Conflicto, SinSesion } from './almacen.js';
import { construirPropio, partesDe, leeModelo, leeFoto, recorta, aBlob, miniatura, extension, EXT_MODELO } from './propios.js';

const NOTA = CASA.notas, NOTAP = NOTA + '-plano';
const $ = (s) => document.querySelector(s);
function h(tag, p = {}, ...hijos) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(p)) { if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k === 'fondo') e.style.background = v; else if (k in e && k !== 'list') e[k] = v; else if (v !== false) e.setAttribute(k, v); }
  e.append(...hijos.flat().filter((x) => x != null && x !== false)); return e;
}
let tAviso; const aviso = (t) => { const a = $('#aviso'); a.textContent = t; a.classList.add('ver'); clearTimeout(tAviso); tAviso = setTimeout(() => a.classList.remove('ver'), 3200); };

// ---------- escena ----------
const lienzo = $('#lienzo'), movil = matchMedia('(pointer:coarse)').matches;
const render = new THREE.WebGLRenderer({ canvas: lienzo, antialias: true, preserveDrawingBuffer: false });
render.setPixelRatio(Math.min(devicePixelRatio, 2)); render.toneMapping = THREE.NeutralToneMapping;
render.shadowMap.enabled = true; render.shadowMap.type = THREE.PCFShadowMap; render.shadowMap.autoUpdate = false; render.localClippingEnabled = true;
const escena = new THREE.Scene(); const colorFondo = new THREE.Color('#e6eaee'); escena.background = colorFondo; escena.fog = new THREE.Fog('#e6eaee', 28, 42);
const pm = new THREE.PMREMGenerator(render); escena.environment = pm.fromScene(new RoomEnvironment(), .04).texture; escena.environmentIntensity = .5;
const cielo = new THREE.HemisphereLight('#ffffff', '#e6e2dc', .62); escena.add(cielo);
const sol = new THREE.DirectionalLight('#fffaf2', 1.45); sol.castShadow = true; sol.shadow.mapSize.setScalar(movil ? 2048 : 4096);
Object.assign(sol.shadow.camera, { left: -11, right: 11, top: 12, bottom: -12, near: 1, far: 40 }); sol.shadow.bias = -.0004; sol.shadow.normalBias = .02; sol.shadow.radius = 3; escena.add(sol);
const camara = new THREE.PerspectiveCamera(38, 1, .05, 260), orbita = new OrbitControls(camara, lienzo);
Object.assign(orbita, { enableDamping: true, dampingFactor: .12, maxPolarAngle: Math.PI * .49, minDistance: 2, maxDistance: 50, screenSpacePanning: false, zoomToCursor: true });
const casa = crearCasa(); escena.add(casa.raiz);
const capaMuebles = new THREE.Group(); escena.add(capaMuebles);
let sucio = true; const pinta = (sombras) => { sucio = true; if (sombras) render.shadowMap.needsUpdate = true; };
orbita.addEventListener('change', () => pinta());

// ---------- estado ----------
const vacio = () => ({ v: 1, paredes: {}, suelos: {}, techos: {}, comunes: {}, cerradas: [], items: [] });
const inicial = () => ({ ...vacio(), ...CASA.acabados(), items: [...obra(), ...delPlano()], ...(CASA.plano && { plano: CASA.plano }) });
function enteraB(b) { b = { cosas: [], acabados: [], papeles: [], fav: [], colores: [], ...b }; b.cosas.forEach((c, i) => { c.id ||= c.archivo || 'cosa' + i; }); return b; }
let estado = vacio(), biblioteca = enteraB(null), alm, ajustes = {}, lista = false;
let vista = { hab: null, ver: 'b', corte: 3, nombres: true, andando: false, noche: false, focos: true };
let sel = null;                                      // { que:'pared'|'suelo'|…|'mueble', id }
const pasado = [], futuro = []; let foto = '';
const mallas = new Map();                            // id -> { g, clave }

function registra() {                                // apunta el cambio para deshacer y guarda
  const s = JSON.stringify(estado); if (s === foto) return;
  pasado.push(foto); if (pasado.length > 80) pasado.shift(); futuro.length = 0; foto = s; botones(); guarda(); apuntaCopia();
}
// si una pared se ha partido en trozos en una versión nueva de la página, lo que tenía pintado pasa a todos sus trozos
const PARTIDAS = plano.habitaciones.flatMap((r) => r.panos.filter((p) => p.antes));
function alDia(e) {
  const w = e.paredes; for (const p of PARTIDAS) if (w[p.antes] && !w[p.id]) w[p.id] = structuredClone(w[p.antes]);
  for (const p of PARTIDAS) for (const k of [p.antes, ...p.absorbe || []]) delete w[k];
  if (CASA.plano && e.plano !== CASA.plano) { CASA.alDia(e); e.plano = CASA.plano; }      // se guardó con un plano anterior
  for (const it of e.items) if (esTecho(it)) it.y = yTecho(it); return e;       // las lámparas siguen al techo si cambia de altura
}
function va(de, a) { if (!de.length) return; a.push(foto); foto = de.pop(); estado = JSON.parse(foto); if (resuelve()) foto = JSON.stringify(estado); if (sel?.que === 'mueble' && !item(sel.id)) sel = null; aplica(); botones(); guarda(); apuntaCopia(); }
function botones() { $('#deshacer').disabled = !pasado.length; $('#rehacer').disabled = !futuro.length; }
const item = (id) => estado.items.find((i) => i.id === id);

let tG, guardando = false, otra = false, pendiente = false;
const ponGuardado = (t, mal) => { const g = $('#guardado'); g.textContent = t; g.className = mal ? 'mal' : ''; };
function guarda(ms = 700) { if (!lista) return; pendiente = true; ponGuardado('Guardando…'); clearTimeout(tG); tG = setTimeout(guardaYa, ms); }
// la vista (planta, cámara…) va aparte: mirar la casa en dos sitios a la vez no es un conflicto
let tV; function guardaVista() { if (!lista) return; clearTimeout(tV); tV = setTimeout(vistaYa, 700); }
function vistaYa(o) { clearTimeout(tV); tV = 0; alm.escribe('vista', { ...vista, cam: camOrb().p, obj: camOrb().o }, { forzar: true, ...o }).catch(() => {}); }
async function guardaYa(o = {}) {
  if (typeof o !== 'object') o = {};
  if (guardando) { otra = true; return; }
  guardando = true; pendiente = false;
  try { await alm.escribe('actual', { estado }, o); if (!pendiente) ponGuardado(alm.soloMemoria ? 'Sin guardar en este navegador' : 'Guardado', alm.soloMemoria); }
  catch (e) {
    pendiente = true;
    if (e instanceof Conflicto) conflicto();
    else if (e instanceof SinSesion) { ponGuardado('Sesión caducada', true); dialogo('Tu sesión ha caducado', 'Entra otra vez para seguir. Lo que ya ponía «Guardado» está a salvo; el último cambio puede que no.', [['Entrar', () => location.reload(), 'primario']]); }
    else { ponGuardado('No se ha guardado. Reintentando…', true); clearTimeout(tG); tG = setTimeout(guardaYa, 5000); }
  }
  guardando = false; if (otra) { otra = false; guarda(50); }
}
// Además de guardar la casa tal como está, lo que no se guarda a mano queda en Versiones como «Guardado automático»:
// una copia por rato de trabajo, que se va actualizando, y solo las últimas
const COPIAS = 10, RATO = 30 * 60e3, esCopia = (v) => /^autocopia[a-z0-9]+$/.test(v.id); let copia = null, tC = 0, colaC = Promise.resolve();
function apuntaCopia() { if (lista && !tC) tC = setTimeout(copiaYa, 15000); }
function copiaYa(o) {
  if (!tC) return colaC; clearTimeout(tC); tC = 0; const ahora = Date.now(), nueva = !copia || ahora - copia.desde > RATO;
  if (nueva) copia = { id: 'autocopia' + ahora.toString(36) + nuevoId().slice(0, 4), desde: ahora }; const c = copia; if (!vista.andando && !conFoto()) c.mini = captura();      // con la foto no: borraría la foto a medio revelar
  const v = { id: c.id, nombre: 'Guardado automático', fecha: ahora, mini: c.mini, estado: structuredClone(estado) };
  return (colaC = colaC.then(async () => {
    try { await alm.escribe('version-' + v.id, v, { forzar: true, ...(o?.alSalir ? o : {}) }); if (nueva) for (const x of (await alm.versiones()).filter(esCopia).slice(COPIAS)) await alm.borraVersion(x.id); }
    catch { apuntaCopia(); }
  }));
}
// ya está en una versión con nombre: la copia sobra
const sinCopia = () => { clearTimeout(tC); tC = 0; };      // recién abierto: aún no hay nada nuevo que copiar
function sobraCopia() { sinCopia(); const c = copia; copia = null; if (c) colaC = colaC.then(() => alm.borraVersion(c.id)).catch(() => {}); }
function conflicto() {
  ponGuardado('Hay cambios de otro dispositivo', true);
  dialogo('La casa ha cambiado en otro dispositivo', 'Alguien ha guardado cambios desde otro sitio mientras tenías esto abierto.', [
    ['Quedarme con lo que veo aquí', () => guardaYa({ forzar: true })], ['Cargar lo más reciente', async () => { pendiente = false; await copiaYa(); location.reload(); }, 'primario']]);
}
document.addEventListener('visibilitychange', async () => {
  if (!lista) return;
  if (document.visibilityState === 'hidden') { if (tV) vistaYa({ alSalir: true }); if (pendiente) { clearTimeout(tG); guardaYa({ alSalir: true }); } copiaYa({ alSalir: true }); return; }
  if (pendiente || guardando || gesto || dlg.open) return;        // al volver, trae lo que se haya cambiado en otro sitio
  try { const d = await alm.relee('actual'); if (d?.nuevo && !pendiente && !guardando && !gesto) { d.acepta(); copia = null; estado = alDia({ ...vacio(), ...d.datos.estado }); foto = JSON.stringify(estado); pasado.length = futuro.length = 0; if (sel?.que === 'mueble' && !item(sel.id)) sel = null; aplica(); botones(); aviso('He cargado los últimos cambios.'); } } catch { /* sin conexión: se queda como está */ }
});
addEventListener('beforeunload', (e) => { if (pendiente || guardando) e.preventDefault(); });

// ---------- pintar el estado en la escena ----------
function aplica() {
  casa.pintar(estado); sincroniza(); marca(); ficha(); pinta(true);
}
const claveDe = ({ id, x, y, z, rot, planta, fijo, obra: o, nombre, cosa, espera, previo, ...r }) => JSON.stringify(r);
let cambiosFoto = 0;                                   // modelos e imágenes que van llegando
function sincroniza() {
  const vivos = new Set(estado.items.map((i) => i.id));
  for (const [id, m] of mallas) if (!vivos.has(id)) { m.g.removeFromParent(); mallas.delete(id); }
  for (const it of estado.items) {
    let m = mallas.get(it.id); const k = claveDe(it);
    if (!m) { m = { g: new THREE.Group() }; m.g.userData = { pick: 'mueble', id: it.id }; capaMuebles.add(m.g); mallas.set(it.id, m); }
    if (m.clave !== k) {
      m.clave = k;
      if (it.tipo === 'propio') {
        if (!m.g.children.length) m.g.add(bulto(it));
        construirPropio(it, alm).then((g) => { if (m.clave !== k) return; m.g.clear(); m.g.add(g); cable(it, m.g); cambiosFoto++; if (vista.noche) enciende(m.g, true); marca(); pinta(true); }).catch(() => aviso(`No he podido cargar «${it.nombre}».`));
      } else { m.g.traverse((o) => o.geometry?.dispose()); m.g.clear(); m.g.add(construir(it)); }
    }
    coloca(it);
  }
  visibles();
}
const bulto = (it) => { const o = new THREE.Mesh(new THREE.BoxGeometry(it.w, it.h, it.d), new THREE.MeshStandardMaterial({ color: '#c8d0dc', transparent: true, opacity: .5 })); o.position.y = it.h / 2; return o; };
const yTecho = (it, h = it.h) => +((it.planta === 'p' ? techoEn(it.z) : plano.alto.b) - h).toFixed(3);      // colgada del techo que haya encima, que arriba va inclinado
const CABLE = new THREE.MeshStandardMaterial({ color: '#2f3336', roughness: .7 }), HILO = new THREE.CylinderGeometry(.006, .006, 1, 8).translate(0, .5, 0);
function cable(it, g) {                              // en la doble altura del salón cuelga a la altura de siempre, con el cable hasta el techo de arriba
  const falta = esTecho(it) ? altoEn(it.planta, it.x, it.z) - it.y - it.h : 0; let c = g.getObjectByName('cable'); if (falta < .02) { if (c) g.remove(c); return; }
  if (!c) { c = new THREE.Mesh(HILO, CABLE); c.name = 'cable'; c.raycast = () => {}; g.add(c); } c.position.y = it.h; c.scale.y = falta;
}
/** A qué altura se apoya: en el suelo que tiene debajo; una piscina, en lo más alto del trozo de cuesta que ocupa. */
const apoyo = (it) => { if (it.tipo !== 'piscina') return cotaEn(it.planta, it.x, it.z); const a = it.rot * Math.PI / 180; return Math.max(...[-.5, 0, .5].flatMap((i) => [-.5, 0, .5].map((j) => cotaEn(it.planta, it.x + i * it.w * Math.cos(a) + j * it.d * Math.sin(a), it.z - i * it.w * Math.sin(a) + j * it.d * Math.cos(a))))) - .06; };
function coloca(it) { if (esTecho(it)) it.y = yTecho(it); const g = mallas.get(it.id)?.g; if (!g) return; cable(it, g); g.position.set(it.x, apoyo(it) + it.y, it.z); g.rotation.y = it.rot * Math.PI / 180; }

// de noche: las luces del techo (si están encendidas) y las lámparas puestas
const fondoNoche = new THREE.Color('#141a26'), losAros = aros(); escena.add(losAros);
function luces() {
  if (!vista.noche) return []; const l = vista.focos ? [...FOCOS] : [];
  for (const it of estado.items) {
    const g = mallas.get(it.id)?.g; if (!g || !g.visible) continue; g.updateMatrixWorld(true);
    for (const [p, k] of luzDe(g, esTecho(it))) { g.localToWorld(p); l.push({ sala: habDe(it).id, planta: it.planta, x: p.x, y: p.y, z: p.z, fuerza: 7 * k }); }
  } return l;
}

const enSalon = (x, z) => x < 1.5 && z > .6;
function visibles() {
  const a = vista.andando, v = a ? 'todo' : vista.ver, { b, p } = casa.plantas;
  casa.solo(null); p.raiz.visible = v !== 'b'; b.raiz.visible = true;
  for (const [id, g] of Object.entries(b.habs)) g.visible = v !== 'p' || id === 'salon';
  for (const g of b.huecos.children) g.visible = v !== 'p' || enSalon(g.position.x, g.position.z);
  b.cortes.visible = v === 'b'; p.cortes.visible = v !== 'b' && !a;
  const s = sola(), enJardin = s === 'jardin'; if (enJardin) { p.raiz.visible = true; for (const g of [...Object.values(b.habs), ...b.huecos.children]) g.visible = true; b.cortes.visible = p.cortes.visible = false; } else if (s) { casa.solo(s); p.raiz.visible = v === 'p'; b.raiz.visible = v === 'b'; b.cortes.visible = p.cortes.visible = false; }
  b.fachada.visible = p.fachada.visible = v === 'todo' || enJardin; b.techos.visible = p.techos.visible = a || enJardin;      // con el jardín solo, la casa se ve entera por fuera
  { const j = s === 'jardin'; escena.fog.far = a ? 75 : j ? 200 : 90; escena.fog.near = j ? 150 : 34; }
  // desde arriba el sol viene del lado de la cámara; paseando entra por los ventanales
  const n = vista.noche; escena.background = n ? a ? cieloNoche() : fondoNoche : a ? cieloFoto() : colorFondo; escena.backgroundIntensity = n && a ? 3 : 1; escena.fog.color.copy(n ? fondoNoche : colorFondo); render.toneMapping = a ? THREE.AgXToneMapping : THREE.NeutralToneMapping; render.toneMappingExposure = a ? 1.25 : 1;
  if (a) sol.position.set(9, 8.2, 6.5).multiplyScalar(1.4); else sol.position.set(-11, 13, 5); cielo.intensity = n ? .1 : a ? 1.5 : 1.15;
  sol.intensity = n ? .1 : 1.45; sol.color.set(n ? '#9db8ff' : '#fffaf2'); cielo.color.set(n ? '#9fb4e8' : '#ffffff'); escena.environmentIntensity = n ? .035 : .5; losAros.visible = n && a && vista.focos; document.body.classList.toggle('noche', n);
  for (const m of mallas.values()) enciende(m.g, n);
  { const f = !!s && !!habs[s].fuera; casa.alrededor(a || f || !s && v !== 'p', { andando: a, solo: enJardin ? 'jardin' : f }); const R = enJardin ? 30 : 11; if (sol.shadow.camera.right !== R) { Object.assign(sol.shadow.camera, { left: -R, right: R, top: R + 1, bottom: -R - 1 }); sol.shadow.camera.updateProjectionMatrix(); } }
  casa.sombras(a);
  { const c = vista.corte >= 3 ? 9 : vista.corte; casa.altura('b', a || v !== 'b' || enJardin ? 9 : c); casa.altura('p', a || v !== 'p' ? 9 : c); }
  for (const it of estado.items) { const m = mallas.get(it.id); if (m) m.g.visible = s ? it.planta === habs[s].planta && habDe(it).id === s : it.planta === 'p' ? v !== 'b' : v !== 'p' || enSalon(it.x, it.z); }
  pinta(true);
}

// ---------- marco de lo seleccionado ----------
const marco = new LineSegments2(new LineSegmentsGeometry(), new LineMaterial({ color: '#2347d9', linewidth: 3, depthTest: false, transparent: true })); marco.renderOrder = 9; marco.frustumCulled = false; escena.add(marco);
function marca() {
  const s = []; const seg = (a, b) => s.push(...a, ...b);
  if (sel?.que === 'pared') {
    const p = habDePano(sel.id).panos.find((q) => q.id === sel.id), c = cota(habDePano(sel.id)), pl = habDePano(sel.id).planta;
    const y0 = c + (p.y0 || 0) + .01, sale = p.relieve ? .07 : .01, tope = p.relieve && (vista.andando || vista.ver !== 'b') ? 99 : COTA[pl] + Math.min(casa.alturas[pl], p.relieve ? plano.alto.b : 99), P = (q, y) => [q[0] + p.n[0] * sale, y, q[1] + p.n[1] * sale], zr = plano.cubierta.z, parte = pl === 'p' && (p.a[1] - zr) * (p.b[1] - zr) < 0, y1 = (q) => Math.max(y0, Math.min(c + altoPared(p, pl, q[1]), tope) - .01);
    const arriba = [p.a, ...(parte ? [[p.a[0], zr]] : []), p.b]; seg(P(p.a, y0), P(p.b, y0)); seg(P(p.b, y0), P(p.b, y1(p.b))); seg(P(p.a, y1(p.a)), P(p.a, y0)); for (let i = 1; i < arriba.length; i++) seg(P(arriba[i - 1], y1(arriba[i - 1])), P(arriba[i], y1(arriba[i])));
  } else if (sel?.que === 'suelo' || sel?.que === 'techo') {
    const r = habs[sel.id], j = sel.id === 'jardin', y = (q) => j ? alturaJardin(...q) + .06 : cota(r) + (sel.que === 'techo' ? (r.planta === 'p' ? techoEn(q[1]) : plano.alto.b) - .01 : .02), P = (q) => [q[0], y(q), q[1]];
    r.contorno.forEach((q, i) => { const n = r.contorno[(i + 1) % r.contorno.length], zr = plano.cubierta.z, m = j ? Math.ceil(Math.hypot(n[0] - q[0], n[1] - q[1])) : 1, en = (t) => [q[0] + (n[0] - q[0]) * t, q[1] + (n[1] - q[1]) * t], ts = Array.from({ length: m + 1 }, (_, k) => k / m); if (!j && sel.que === 'techo' && r.planta === 'p' && (q[1] - zr) * (n[1] - zr) < 0) ts.splice(1, 0, (zr - q[1]) / (n[1] - q[1])); for (let k = 1; k < ts.length; k++) seg(P(en(ts[k - 1])), P(en(ts[k]))); });
  } else if (sel?.que === 'mueble') {
    const it = item(sel.id); if (it) {
      const a = it.rot * Math.PI / 180, W = it.w / 2 + .02, D = it.d / 2 + .02, y = apoyo(it) + it.y + .015, H = y + it.h;
      const P = (x, z, yy) => [it.x + x * Math.cos(a) + z * Math.sin(a), yy, it.z - x * Math.sin(a) + z * Math.cos(a)];
      const e = [[-W, -D], [W, -D], [W, D], [-W, D]];
      e.forEach((q, i) => { const n = e[(i + 1) % 4]; seg(P(...q, y), P(...n, y)); seg(P(...q, H), P(...n, H)); seg(P(...q, y), P(...q, H)); });
    }
  }
  marco.visible = s.length > 0;
  if (s.length) { marco.geometry.dispose(); marco.geometry = new LineSegmentsGeometry().setPositions(s); }
  pinta();
}
function elige(s) { if (ambito === 'zona' && s?.id !== sel?.id) ambito = 'esta'; sel = s; const de = s && (s.que === 'pared' ? habDePano(s.id) : s.que === 'suelo' ? habs[s.id] : s.que === 'mueble' && item(s.id) ? habEn(item(s.id).planta, item(s.id).x, item(s.id).z) : null); if (de) ultima = de.id === 'vacio' ? 'salon' : de.id; if (s) document.body.classList.remove('catalogo'); marca(); ficha(); }

// ---------- rayos ----------
const rayo = new THREE.Raycaster(), punto = new THREE.Vector2();
const seVe = (o) => { for (; o; o = o.parent) if (!o.visible) return false; return true; };
function apunta(x, y) { punto.set(x / innerWidth * 2 - 1, 1 - y / innerHeight * 2); rayo.setFromCamera(punto, camara); return rayo; }
function dueno(o) { for (; o; o = o.parent) if (o.userData.pick) return o; return null; }
function toca(x, y, filtro) {
  apunta(x, y);
  for (const c of rayo.intersectObjects([casa.raiz, capaMuebles], true)) {
    if (!seVe(c.object) || c.object.material?.transparent) continue;
    const d = dueno(c.object); if (!d) { if (c.object === casa.terreno) return null; continue; }
    const pl = d.userData.planta;
    if (d.userData.pick !== 'mueble' && d.userData.pick !== 'suelo' && pl && c.point.y > casa.cortes[pl].constant) continue;
    if (sola() === 'jardin' && d.userData.pick !== 'mueble' && d.userData.id !== 'jardin') return null;      // con el jardín solo, la casa se mira y no se toca
    if (filtro && !filtro(d.userData)) continue;
    return { que: d.userData.pick, id: d.userData.id, planta: pl, punto: c.point };
  }
  return null;
}

// ---------- arrastrar, tocar y mirar ----------
let gesto = null; const dedos = new Set();
lienzo.addEventListener('pointerdown', (e) => {
  dedos.add(e.pointerId); lienzo.focus({ preventScroll: true });
  if (dedos.size > 1) { sueltaMueble(); gesto = null; orbita.enabled = !vista.andando; return; }
  if (e.button) return;
  const t = toca(e.clientX, e.clientY); gesto = { x: e.clientX, y: e.clientY, t, px: e.clientX, py: e.clientY };
  const it = t?.que === 'mueble' && !poniendo ? item(t.id) : null;
  if (it && !it.fijo && (e.pointerType === 'mouse' || sel?.id === it.id)) {
    const pl = new THREE.Plane(new THREE.Vector3(0, 1, 0), -t.punto.y);
    gesto.it = it; gesto.plano = pl; gesto.dx = it.x - t.punto.x; gesto.dz = it.z - t.punto.z; gesto.dy = t.punto.y - apoyo(it) - it.y; orbita.enabled = false;
  }
}, true);
lienzo.addEventListener('pointermove', (e) => {
  if (!gesto) { if (poniendo) return ensena(e.clientX, e.clientY); if (e.pointerType === 'mouse' && !e.buttons) { const t = toca(e.clientX, e.clientY); lienzo.style.cursor = t?.que === 'mueble' && !item(t.id)?.fijo ? 'grab' : t ? 'pointer' : ''; } return; }
  if (!gesto.mueve && Math.hypot(e.clientX - gesto.x, e.clientY - gesto.y) < 6) return;
  if (!gesto.mueve && gesto.it) { sel = { que: 'mueble', id: gesto.it.id }; lienzo.setPointerCapture(e.pointerId); lienzo.style.cursor = 'grabbing'; }
  gesto.mueve = true;
  if (gesto.it) mueveMueble(e);
  else if (vista.andando) { mira.a += (e.clientX - gesto.px) * .0045; mira.b = Math.max(-1.3, Math.min(1.3, mira.b + (e.clientY - gesto.py) * .0045)); mirar(); }
  gesto.px = e.clientX; gesto.py = e.clientY;
});
function sueltaMueble() { if (gesto?.it && gesto.mueve) { registra(); ficha(); } }
function finGesto(e) {
  dedos.delete(e.pointerId); if (!gesto) return; const g = gesto; 
  if (g.mueve) sueltaMueble(); else if (e.type === 'pointerup' && poniendo) suelta(e.clientX, e.clientY); else if (e.type === 'pointerup') elige(g.t ? { que: g.t.que, id: g.t.id } : null);
  gesto = null; orbita.enabled = !vista.andando; lienzo.style.cursor = '';
}
lienzo.addEventListener('pointerup', finGesto); lienzo.addEventListener('pointercancel', finGesto);

const esPared = (it) => it.tipo === 'propio' ? it.modo === 'cuadro' || it.va === 'pared' : !!TIPOS[it.tipo].pared;
const esTecho = (it) => it.va === 'techo' || !!TIPOS[it.tipo]?.techo;
const medio = (it) => { const a = it.rot * Math.PI / 180, c = Math.abs(Math.cos(a)), s = Math.abs(Math.sin(a)); return [(it.w * c + it.d * s) / 2, (it.w * s + it.d * c) / 2]; };
function mueveMueble(e) {
  const it = gesto.it;
  if (esPared(it)) { const t = toca(e.clientX, e.clientY, (u) => u.pick === 'pared' && (!sola() || habDePano(u.id).id === sola())); if (t) pega(it, t.id, t.punto, t.punto.y - cota(habDePano(t.id)) - gesto.dy); }
  else {
    apunta(e.clientX, e.clientY); const p = rayo.ray.intersectPlane(gesto.plano, new THREE.Vector3()); if (!p) return;
    let x = p.x + gesto.dx, z = p.z + gesto.dz;
    for (let k = 0; k < 3 && habEn(it.planta, x, z)?.id === 'jardin'; k++) { const q = rayo.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), -(cotaEn(it.planta, x, z) + it.y + gesto.dy)), new THREE.Vector3()); if (!q) break; x = q.x + gesto.dx; z = q.z + gesto.dz; }      // por el jardín se arrastra siguiendo la cuesta
    const r = Math.hypot(x, z); if (r > 16 && habEn(it.planta, x, z)?.id !== 'jardin') { if (Math.hypot(it.x, it.z) > 15) return; x *= 16 / r; z *= 16 / r; }
    if (!e.altKey) [x, z] = imanta(it, x, z);
    if (!cabeEn(it, x, z)) { if (cabeEn(it, x, it.z)) z = it.z; else if (cabeEn(it, it.x, z)) x = it.x; else return; }      // no se sale de la habitación aislada
    it.x = +x.toFixed(3); it.z = +z.toFixed(3);
  }
  coloca(it); marca(); pinta(true);
}
function imanta(it, x, z) {                          // se ajusta a la pared cuando está a menos de 10 cm
  const [mx, mz] = medio(it); let bx = .1, bz = .1, rx = x, rz = z;
  for (const r of plano.habitaciones) if (r.planta === it.planta) for (const p of r.panos) {
    const [a0, a1] = [p.a[0], p.b[0]].sort((a, b) => a - b), [c0, c1] = [p.a[1], p.b[1]].sort((a, b) => a - b);
    if (p.n[0] && z > c0 - .1 && z < c1 + .1) { const o = p.a[0] + p.n[0] * (mx + .005); if (Math.abs(o - x) < bx) { bx = Math.abs(o - x); rx = o; } }
    if (p.n[1] && x > a0 - .1 && x < a1 + .1) { const o = p.a[1] + p.n[1] * (mz + .005); if (Math.abs(o - z) < bz) { bz = Math.abs(o - z); rz = o; } }
  }
  return [rx, rz];
}
function pega(it, pano, p, y) {                      // cuelga algo de un paño de pared
  const r = habDePano(pano), t = r.panos.find((k) => k.id === pano), q = t.entero ? { a: t.entero[0], b: t.entero[1], n: t.n } : t, L = Math.hypot(q.b[0] - q.a[0], q.b[1] - q.a[1]), d = [(q.b[0] - q.a[0]) / L, (q.b[1] - q.a[1]) / L];
  let u = (p.x - q.a[0]) * d[0] + (p.z - q.a[1]) * d[1]; u = L > it.w ? Math.min(L - it.w / 2, Math.max(it.w / 2, u)) : L / 2;
  it.planta = r.planta; it.x = +(q.a[0] + d[0] * u + q.n[0] * (it.d / 2 + .004)).toFixed(3); it.z = +(q.a[1] + d[1] * u + q.n[1] * (it.d / 2 + .004)).toFixed(3);
  it.y = +Math.max(q.y0 || 0, Math.min(altoPared(q, r.planta, it.z) - it.h, y)).toFixed(3); it.rot = Math.round(Math.atan2(q.n[0], q.n[1]) * 180 / Math.PI + 360) % 360;
}
const habEn = (pl, x, z) => plano.habitaciones.find((r) => r.planta === pl && dentro(r.contorno, x, z) && !(r.id === 'jardin' && enCasa(x, z)));

// habitaciones que se pueden ver solas, y a cuál pertenece cada mueble (si cae en un muro, a la más cercana)
const HABS = plano.habitaciones.filter((r) => !['escalera-b', 'escalera-p', 'vacio'].includes(r.id));
const habDe = (it) => habEn(it.planta, it.x, it.z) || plano.habitaciones.filter((r) => r.planta === it.planta && !(r.fuera && dentro(plano.plantas.b.casco, it.x, it.z))).map((r) => [aBorde(r.contorno, it.x, it.z), r]).sort((a, b) => a[0] - b[0])[0][1];
const sola = () => vista.andando ? null : vista.hab;    // paseando se ve la casa entera
const alRaso = (pl, x, z) => ['terraza', 'jardin'].includes(habEn(pl, x, z)?.id);      // sin techo del que colgar nada
const cabeEn = (it, x, z) => !(esTecho(it) && alRaso(it.planta, x, z)) && !sola() ||  habEn(it.planta, x, z)?.id === sola();
const juntas = (id) => id === 'salon' || id === 'vacio' ? ['salon', 'vacio'] : [id];
function centroHab(r) {
  if (r.centro) return r.centro;
  let A = 0, x = 0, z = 0; r.contorno.forEach(([a, b], i) => { const [c, d] = r.contorno[(i + 1) % r.contorno.length], k = a * d - c * b; A += k; x += (a + c) * k; z += (b + d) * k; });
  x /= A * 3; z /= A * 3; if (dentro(r.contorno, x, z) && aBorde(r.contorno, x, z) > .4) return [x, z];
  let m = [-1]; const xs = r.contorno.map((c) => c[0]), zs = r.contorno.map((c) => c[1]); for (let i = Math.min(...xs); i < Math.max(...xs); i += .1) for (let j = Math.min(...zs); j < Math.max(...zs); j += .1) if (dentro(r.contorno, i, j)) { const d = aBorde(r.contorno, i, j); if (d > m[0]) m = [d, i, j]; } return m.slice(1);
}

let ultima = null;                                    // última habitación tocada
function centroVista(pl) {
  if (sola()) { const [x, z] = centroHab(habs[vista.hab]); return new THREE.Vector3(x, cota(habs[vista.hab]), z); }
                            // dónde cae lo nuevo: donde se mira de cerca o, de lejos, en la última habitación
  if (!vista.andando && camara.position.distanceTo(orbita.target) > 14) {
    const r = habs[ultima && habs[ultima].planta === pl ? ultima : pl === 'b' ? 'salon' : 'despacho'], xs = r.contorno.map((c) => c[0]), zs = r.contorno.map((c) => c[1]), m = (v) => (Math.min(...v) + Math.max(...v)) / 2;
    if (habEn(pl, m(xs), m(zs)) === r) return new THREE.Vector3(m(xs), COTA[pl], m(zs));
  }
  apunta(...(ancha() ? [(276 + innerWidth) / 2, innerHeight / 2] : [innerWidth / 2, innerHeight * .45]));
  const p = rayo.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), -COTA[pl]), new THREE.Vector3());
  if (vista.andando && (!p || p.distanceTo(camara.position) > 3)) { const f = camara.getWorldDirection(new THREE.Vector3()).setY(0).normalize(); return camara.position.clone().addScaledVector(f, 2); }
  return p && habEn(pl, p.x, p.z) ? p : new THREE.Vector3(CASA.medio[pl][0], 0, CASA.medio[pl][1]);
}
const plantaActiva = () => vista.andando ? mira.pl : vista.ver === 'p' ? 'p' : 'b';
function anade(it) {
  const pl = plantaActiva(), c = centroVista(pl); it.planta = pl; it.x = +c.x.toFixed(3); it.z = +c.z.toFixed(3);
  if (esPared(it)) {
    let r = habEn(pl, c.x, c.z) || habs[pl === 'b' ? 'salon' : 'despacho']; if (!r.panos.length) { if (sola()) return aviso('En el jardín no hay paredes donde colgarlo. Prueba en la terraza o en el porche.'); r = habs.terraza; } const v = camara.getWorldDirection(new THREE.Vector3());
    const largo = (p) => Math.hypot(p.b[0] - p.a[0], p.b[1] - p.a[1]);
    const q = r.panos.filter((k) => !k.relieve).sort((a, b) => puntos(b) - puntos(a))[0]; function puntos(p) { return (p.n[0] * v.x + p.n[1] * v.z < 0 ? 10 : 0) + largo(p) - p.huecos.reduce((s, k) => s + k[1] - k[0], 0); }
    // en el trozo sin ventana más ancho
    let mejor = [0, 0], u = 0; for (const k of [...q.huecos, [largo(q), largo(q)]]) { if (k[0] - u > mejor[1] - mejor[0]) mejor = [u, k[0]]; u = k[1]; }
    const k = (mejor[0] + mejor[1]) / 2 / largo(q); pega(it, q.id, { x: q.a[0] + (q.b[0] - q.a[0]) * k, z: q.a[1] + (q.b[1] - q.a[1]) * k }, it.y || 1.2);
  } else if (esTecho(it)) {
    it.y = yTecho(it);
    if (alRaso(pl, it.x, it.z)) { if (sola()) return aviso('Aquí fuera no hay techo del que colgarla. Prueba en el porche.'); [it.x, it.z] = centroHab(habs.porche).map((v) => +v.toFixed(3)); aviso('Ahí no hay techo: la he colgado en el porche.'); }
  }
  estado.items.push(it); sel = { que: 'mueble', id: it.id }; document.body.classList.remove('catalogo'); aplica(); registra();
}

// ---------- ficha de la derecha ----------
const PALETA = [['Blanco roto', '#f4f2ee'], ['Lino', '#e8dfd0'], ['Arena', '#d8c7ab'], ['Greige', '#c4bbae'], ['Gris perla', '#d5d8da'], ['Piedra', '#9a9c98'], ['Grafito', '#4a4d51'], ['Negro', '#1f2123'], ['Roble', '#b98a5b'],
  ['Salvia', '#a9b7a0'], ['Oliva', '#75795a'], ['Verde bosque', '#34493f'], ['Azul niebla', '#b3c5d0'], ['Petróleo', '#2f5d68'], ['Marino', '#26364f'], ['Terracota', '#c06c4c'], ['Rosa empolvado', '#dcb8ac'], ['Mostaza', '#cf9f3f']];
function colores(actual, cambia) {                    // cambia(color, definitivo)
  const caja = h('div'), hex = h('input', { type: 'text', value: actual, maxLength: 7, 'aria-label': 'Código de color' }), lib = h('input', { type: 'color', value: actual, 'aria-label': 'Elegir cualquier color' });
  const zona = h('div', { className: 'colores' }), mas = h('button', { type: 'button', onclick: () => { const c = lib.value; cambiaBiblio((b) => { b.colores = b.colores.includes(c) === quita ? b.colores.filter((x) => x !== c) : b.colores; if (!quita && !b.colores.includes(c)) b.colores.push(c); }); monta(); } }); let bs = [], quita = false;
  const monta = () => { const cs = [...PALETA, ...biblioteca.colores.map((c) => ['Mi color ' + c, c])]; bs = cs.map(([n, c]) => h('button', { type: 'button', title: n, 'aria-label': n, fondo: c, onclick: () => pon(c, true) })); bs.forEach((b, i) => { b.dataset.c = cs[i][1]; }); zona.replaceChildren(...bs); senala(lib.value); };
  const senala = (c) => { const i = caja.closest('details')?.querySelector(':scope>summary>i'); if (i) i.style.background = c; bs.forEach((b) => { b.className = b.dataset.c === c ? 'si' : ''; }); quita = biblioteca.colores.includes(c); mas.textContent = quita ? 'Quitar de mis colores' : 'Guardar color'; mas.hidden = !quita && PALETA.some((p) => p[1] === c); };
  const pon = (c, fin) => { lib.value = hex.value = c; senala(c); cambia(c); pinta(); if (fin) registra(); };
  lib.addEventListener('input', () => pon(lib.value)); lib.addEventListener('change', () => pon(lib.value, true));
  hex.addEventListener('change', () => { let c = hex.value.trim().toLowerCase(); if (c[0] !== '#') c = '#' + c; if (/^#[0-9a-f]{6}$/.test(c)) pon(c, true); else hex.value = lib.value; });
  caja.append(zona, h('div', { className: 'libre' }, lib, hex, mas)); monta(); return caja;
}
const abiertos = new Set();                           // qué apartados plegables están abiertos
function plegado(titulo, muestraC, ...hijos) {
  const d = h('details', { open: abiertos.has(titulo) }, h('summary', {}, muestraC && h('i', { fondo: muestraC }), titulo), ...hijos); d.addEventListener('toggle', () => { if (d.open) abiertos.add(titulo); else abiertos.delete(titulo); }); return d;
}
// Editor de un acabado: material de la lista o patrón propio, color y, si son piezas, medidas, juntas y colocación.
// cambia(acabado, loCambiado); un color liso se guarda como texto suelto si o.simple.
function editor(valor, def, tabla, cambia, o = {}) {
  let a = norma(valor, def); const caja = h('div', { className: 'editor' }), base = (t) => tabla[t]?.color || (typeof def === 'string' ? def : def?.c) || '#f4f2ee';
  const set = (p, fin, otra) => { a = { ...a, ...p }; cambia(o.simple && a.t === 'liso' && !a.p ? a.c : structuredClone(a), p); pinta(); if (fin) registra(); if (otra) monta(); };
  const p = (x, fin, otra) => set({ t: a.t, p: { ...a.p, ...x } }, fin, otra);
  const mio = (m) => set({ t: 'mia', c: '#ffffff', p: structuredClone(m.p) }, true, true);
  function monta() {
    const tipos = trozos(Object.entries(tabla).map(([k, v]) => [k, v.nombre]), a.t, (t) => set({ t, p: undefined, ...(a.t === 'mia' || tabla[t].color ? { c: base(t) } : {}) }, true, true));
    const mios = h('div', { className: 'mios' }, biblioteca.acabados.map((m) => h('button', { type: 'button', title: m.nombre, 'aria-label': m.nombre, 'aria-pressed': String(a.t === 'mia' && a.p?.img === m.p.img), onclick: () => mio(m) }, h('img', { src: m.mini, alt: '' }))));
    const subir = h('button', { type: 'button', className: 'ancho', onclick: () => traer('acabado', mio) }, 'Subir patrón o baldosa');
    const material = [tipos, o.papel && h('h3', {}, 'Papel pintado'), o.papel && h('button', { type: 'button', className: 'ancho', onclick: () => o.papel(mio) }, 'Poner papel pintado'), h('h3', {}, o.papel ? 'Mis papeles, patrones y baldosas' : 'Mis patrones y baldosas'), mios, subir], r = [];
    const color = [h('h3', {}, a.t === 'mia' ? 'Teñir (en blanco, como en la foto)' : 'Color'), colores(a.c, (c) => set({ c }))];
    if (o.simple) r.push(...color, plegado(o.titulo || 'Material y patrón', null, ...material)); else if (tabla === SUELOS) r.push(h('h3', {}, 'Material'), ...material, ...color); else r.push(...color, h('h3', {}, 'Acabado'), ...material);
    if (conPiezas(a.t)) {
      const q = pieza(a), campo = (t, k, max) => h('label', {}, t, h('input', { type: 'number', min: k === 'jm' ? 0 : .5, max, step: 'any', value: +(+q[k]).toFixed(1), onchange: (e) => { const v = +e.target.value; if (v >= (k === 'jm' ? 0 : .5) && v <= max) p({ [k]: v }, true); else e.target.value = pieza(a)[k]; } }));
      const col = h('select', { 'aria-label': 'Colocación', onchange: () => p({ col: col.value }, true, true) }, Object.entries(COLOCACION).filter(([k]) => k !== 'espejo' || a.t === 'mia').map(([k, t]) => h('option', { value: k, selected: k === q.col }, t)));
      if (q.papel) r.push(h('h3', {}, 'Tamaño del dibujo'), h('div', { className: 'medidas' }, campo('Ancho (cm)', 'w', 400), campo('Alto (cm)', 'h', 400)));
      else r.push(h('h3', {}, 'Piezas y juntas'), h('div', { className: 'medidas' }, campo('Ancho (cm)', 'w', 400), campo('Alto (cm)', 'h', 400), campo('Junta (mm)', 'jm', 50)), h('label', { className: 'sep' }, 'Colocación', col),
        h('label', { className: 'marca' }, h('input', { type: 'checkbox', checked: q.giro === 45, onchange: (e) => p({ giro: e.target.checked ? 45 : 0 }, true) }), 'En diagonal'),
        plegado('Color de las juntas', q.jc, colores(q.jc, (c) => p({ jc: c }))), (a.t === 'hidraulico' || q.col === 'damero') && plegado('Segundo color', segundo(a), colores(segundo(a), (c) => p({ c2: c }))));
      const m = a.t === 'mia' && biblioteca.acabados.find((x) => x.p.img === a.p?.img);
      if (m) r.push(h('div', { className: 'fila aparte' }, h('button', { type: 'button', onclick: () => { cambiaBiblio((b) => { const x = b.acabados.find((y) => y.id === m.id); if (x) x.p = structuredClone(a.p); }); aviso(q.papel ? 'Guardado con este tamaño.' : 'Guardado con estas medidas y juntas.'); } }, 'Guardar así'), seguro('Quitar de la lista', () => { cambiaBiblio((b) => { b.acabados = b.acabados.filter((x) => x.id !== m.id); }); monta(); })));
    } else if (['madera', 'espiga', 'rayas', 'lamas'].includes(a.t)) r.push(h('label', { className: 'marca' }, h('input', { type: 'checkbox', checked: a.p?.giro === 90, onchange: (e) => p({ giro: e.target.checked ? 90 : 0 }, true) }), 'Girar el dibujo 90°'));
    caja.replaceChildren(...r.filter(Boolean));
  }
  monta(); return caja;
}
function seguro(texto, f) { const b = h('button', { type: 'button', className: 'peligro', onclick: () => { if (b.dataset.seguro) f(); else { b.dataset.seguro = 1; b.textContent = '¿Seguro?'; } } }, texto); return b; }
let ambito = 'esta';
function segmento(ops, actual, f) { return h('div', { className: 'fila' }, ops.map(([v, t]) => h('button', { 'aria-pressed': String(v === actual), onclick: () => f(v) }, t))); }
const sobre = (que, id) => {                          // a qué paredes, suelos o techos afecta el cambio
  const r = que === 'pared' ? habDePano(id) : habs[id], todos = Object.keys({ pared: casa.panos, suelo: casa.suelos, techo: casa.techos }[que]);
  if (ambito === 'esta' || id === 'jardin') return [id]; if (que === 'suelo' && todos.includes('jardin')) todos.splice(todos.indexOf('jardin'), 1);      // el césped va por su cuenta
  if (que === 'pared') { const rel = (x) => !!habDePano(x).panos.find((p) => p.id === x)?.relieve; if (rel(id)) return todos.filter(rel); for (let i = todos.length; i--;) if (rel(todos[i])) todos.splice(i, 1); }      // la piedra va aparte de las paredes lisas
  const de = (x) => que === 'pared' ? habDePano(x) : habs[x], js = juntas(r.id);
  if (ambito === 'zona') { const z = (x) => r.panos.find((p) => p.id === x)?.zona; return todos.filter((x) => z(x) && z(x) === z(id)); }
  if (ambito === 'casa') return todos.filter((x) => !de(x).fuera === !r.fuera);      // pintar toda la casa no pinta lo de fuera
  if (ambito === 'planta') return todos.filter((x) => de(x).planta === r.planta && !de(x).fuera === !r.fuera);
  return todos.filter((x) => js.includes(de(x).id));
};
function fichaPiedra(f, cab, tit) {                   // la piedra del salón: el color se cambia, el relieve se queda
  cab('Piedra de la chimenea', 'Salón, con su relieve'); f.append(...ambitos([['esta', 'Este pilar'], ['hab', 'Los dos pilares']]));
  const a = structuredClone(estado.paredes[sel.id] || MAMPOSTERIA); a.p = { ...MAMPOSTERIA.p, ...a.p };
  const pon = (fin) => { for (const id of sobre('pared', sel.id)) estado.paredes[id] = structuredClone(a); casa.pintar(estado); pinta(); if (fin) registra(); }, nat = a.p.modo === 'natural';
  tit('Acabado'); f.append(segmento([['natural', 'Piedra natural'], ['pintada', 'Pintada']], a.p.modo, (v) => { a.p.modo = v; a.c = v === 'pintada' ? '#f4f2ee' : MAMPOSTERIA.c; pon(true); ficha(); }));
  if (nat) { tit('Tipo de piedra'); f.append(trozos([['#cdb083', 'Arenisca'], ['#b9b3a6', 'Caliza'], ['#8d9094', 'Granito'], ['#6b6e70', 'Pizarra'], ['#dcd3c2', 'Clara'], ['#a9805c', 'Rojiza']], a.c, (v) => { a.c = v; pon(true); ficha(); })); }
  tit(nat ? 'Tono de la piedra' : 'Color de la pintura'); f.append(colores(a.c, (c) => { a.c = c; pon(); })); if (nat) f.append(plegado('Color de las juntas', a.p.jc, colores(a.p.jc, (c) => { a.p.jc = c; pon(); })));
  if (estado.paredes[sel.id]) f.append(h('div', { className: 'fila aparte' }, h('button', { onclick: () => { for (const id of sobre('pared', sel.id)) delete estado.paredes[id]; casa.pintar(estado); registra(); ficha(); pinta(); } }, 'Volver a la piedra original')));
}
const jardineria = () => {                            // qué se ve del jardín que hay ahora
  const m = (t, k, si) => h('label', { className: 'marca' }, h('input', { type: 'checkbox', checked: si ? estado.comunes[k] !== 'no' : estado.comunes[k] === 'si', onchange: (e) => { if (e.target.checked === si) delete estado.comunes[k]; else estado.comunes[k] = si ? 'no' : 'si'; casa.pintar(estado); registra(); pinta(true); } }), t);
  return [h('h3', {}, 'Lo que hay ahora'), m('Árboles y plantas actuales', 'plantas', true), m('Seto alrededor', 'setos', true), m('Curvas de nivel, cada 50 cm', 'curvas', false)];
};
function ficha() {
  const f = $('#ficha'), arriba = f.scrollTop; f.replaceChildren(); f.hidden = !sel; document.body.classList.toggle('conficha', !!sel); if (!sel) return;
  const cab = (t, s) => f.append(h('header', {}, h('h2', {}, t, s && h('small', {}, s)), h('button', { className: 'icono', 'aria-label': 'Cerrar', onclick: () => elige(null) }, '✕')));
  const tit = (t) => f.append(h('h3', {}, t));
  if (sel.que === 'pared') {
    if (casa.panos[sel.id].userData.relieve) fichaPiedra(f, cab, tit); else {
    const r = habDePano(sel.id), p = r.panos.find((k) => k.id === sel.id), a = estado.paredes[sel.id] || paredInicial(sel.id, estado.comunes.fachada);
    cab(p.murete ? 'Muro del despacho' : { ducha: 'Pared de la ducha', abajo: 'Pared, de 1,20 m para abajo', arriba: 'Pared, de 1,20 m para arriba' }[p.zona] || 'Pared', `${r.nombre}, ${Math.hypot(p.b[0] - p.a[0], p.b[1] - p.a[1]).toFixed(2).replace('.', ',')} m`);
    f.append(...ambitos([['esta', p.zona && p.zona !== 'ducha' ? 'Este trozo' : 'Esta pared'], ...(p.zona ? [['zona', { ducha: 'Toda la ducha', abajo: 'Todo lo de abajo', arriba: 'Todo lo de arriba' }[p.zona]]] : []), ['hab', 'Habitación'], ['planta', 'Planta'], ['casa', 'Casa']]));
    if (p.murete) f.append(h('h3', {}, 'Altura de este muro'), segmento([['bajo', 'Murete de 1 m'], ['alto', 'Hasta el techo']], estado.comunes.murete || 'bajo', (v) => { if (v === 'alto') estado.comunes.murete = v; else delete estado.comunes.murete; casa.pintar(estado); registra(); marca(); ficha(); pinta(true); }));
    const enc = a.espera && biblioteca.papeles.find((x) => x.id === a.espera);
    if (enc) f.append(h('p', { className: 'claude' + (enc.error ? ' mal' : '') }, h('b', {}, enc.error ? 'Claude no ha podido' : 'Claude está dibujando el papel'), enc.error || 'Suele tardar un minuto o dos. Puedes seguir con otra cosa o cerrar: aparecerá solo en esta pared.'),
      h('div', { className: 'fila' }, enc.error && h('button', { onclick: () => encargaPapel(enc) }, 'Volver a intentarlo'), h('button', { onclick: () => dejaPapel(enc.id) }, 'Cancelar')));
    f.append(editor(estado.paredes[sel.id], a, PAREDES, (n, o) => { for (const id of sobre('pared', sel.id)) { estado.paredes[id] = { ...a, ...estado.paredes[id], ...structuredClone(o) }; delete estado.paredes[id].espera; } casa.pintar(estado); }, { papel: (mio) => ponPapel(sobre('pared', sel.id), mio) }));
    if (estado.paredes[sel.id]) f.append(h('div', { className: 'fila aparte' }, h('button', { onclick: () => { for (const id of sobre('pared', sel.id)) delete estado.paredes[id]; casa.pintar(estado); registra(); ficha(); pinta(); } }, 'Volver a blanco'))); }
  } else if (sel.que === 'suelo') {
    const r = habs[sel.id], a = estado.suelos[sel.id] || sueloInicial(sel.id); cab('Suelo', `${r.nombre}, ${r.area.toFixed(1).replace('.', ',')} m²`);
    if (sel.id !== 'jardin') f.append(...ambitos([['esta', 'Esta habitación'], ['planta', 'Planta'], ['casa', 'Casa']]));
    if (sel.id === 'jardin') f.append(...jardineria());
    f.append(editor(a, a, SUELOS, (n) => { for (const id of sobre('suelo', sel.id)) estado.suelos[id] = structuredClone(n); casa.pintar(estado); }));
  } else if (sel.que === 'techo') {
    cab('Techo', habs[sel.id].nombre); f.append(...ambitos([['esta', 'Este techo'], ['planta', 'Planta'], ['casa', 'Casa']]));
    f.append(editor(estado.techos[sel.id], '#fbfaf8', PAREDES, (n) => { for (const id of sobre('techo', sel.id)) estado.techos[id] = structuredClone(n); casa.pintar(estado); }, { simple: 1 }));
  } else if (sel.que === 'mueble') fichaMueble(f, cab, tit);
  else {
    const T = { fachada: ['Fachada', OCRE], carpinteria: ['Ventanas y barandillas', CASA.carpinteria], escalera: ['Escalera', '#c9a57b'], puerta: ['Puertas', '#f1efea'], ladrillo: ['Chimenea: ladrillo', LADRILLO], viga: ['Vigas y repisas de madera', VIGA] }[sel.que], k = sel.que === 'puerta' ? 'puertas' : sel.que;
    cab(...(sel.que === 'puerta' ? ['Puerta', 'El color vale para todas las puertas'] : [T[0]]));
    if (sel.que === 'puerta' && sel.id !== 'puertas') { const c = estado.cerradas.includes(sel.id); f.append(h('div', { className: 'fila' }, h('button', { onclick: () => { estado.cerradas = c ? estado.cerradas.filter((x) => x !== sel.id) : [...estado.cerradas, sel.id]; casa.pintar(estado); registra(); ficha(); pinta(true); } }, c ? 'Abrir' : 'Cerrar'))); }
    const tabla = { fachada: PAREDES, escalera: SUELOS, puertas: TELAS, ladrillo: PAREDES, viga: TELAS }[k], pon = (c) => { estado.comunes[k] = c; casa.pintar(estado); };
    if (sola() && !['ladrillo', 'viga'].includes(k)) f.append(h('p', { className: 'claude aparte' }, h('b', {}, 'Este color es de toda la casa'), 'Para cambiarlo, vuelve a «Toda la casa».'));
    else if (tabla) f.append(editor(estado.comunes[k], T[1], tabla, pon, { simple: 1 })); else { tit('Color'); f.append(colores(estado.comunes[k] || T[1], pon)); }
  }
  const donde = sel.que === 'pared' ? habDePano(sel.id).id : sel.que === 'suelo' || sel.que === 'techo' ? sel.id : sel.que === 'mueble' && item(sel.id) ? habDe(item(sel.id)).id : null, bs = donde && botonSola(juntas(donde)[0]);
  if (bs) f.querySelector('header').after(bs);
  f.scrollTop = arriba;
}
const ambitos = (ops) => {                            // con una habitación aislada no se toca nada de fuera
  if (!CASA.plantas) ops = ops.filter(([v]) => v !== 'planta'); if (sola()) ops = ops.filter(([v]) => ['esta', 'zona', 'hab'].includes(v)); if (!ops.some(([v]) => v === ambito)) ambito = 'esta';
  return ops.length < 2 ? [] : [h('h3', {}, 'Aplicar a'), trozos(ops, ambito, (v) => { ambito = v; ficha(); })];
};
const botonSola = (id) => !vista.andando && !vista.hab && HABS.some((r) => r.id === id) && h('button', { type: 'button', className: 'ancho aislar', onclick: () => aisla(id) }, `Ver solo ${habs[id].nombre}`);
function trozos(ops, actual, f) { const r = h('div'); r.className = 'trozos'; for (let i = 0; i < ops.length; i += ops.length === 4 ? 2 : 3) r.append(segmento(ops.slice(i, i + (ops.length === 4 ? 2 : 3)), actual, f)); return r; }

const nombreDe = (it) => it.nombre || TIPOS[it.tipo]?.nombre || 'Mueble';
function fichaMueble(f, cab, tit) {
  const it = item(sel.id); if (!it) return; const T = TIPOS[it.tipo];
  cab(nombreDe(it), habEn(it.planta, it.x, it.z)?.nombre);
  const cambia = (fin) => { sincroniza(); marca(); if (fin) registra(); };
  const c = biblioteca.cosas.find((x) => x.id === it.cosa), clave = c ? !c.oculta && 'cosa:' + c.id : it.tipo !== 'propio' ? 'tipo:' + it.tipo : null;
  if (/^https?:/.test(c?.url)) f.append(h('p', { className: 'tienda' }, h('a', { href: c.url, target: '_blank', rel: 'noopener noreferrer' }, 'Ver en la tienda'), c.precio && ` · ${c.precio}`));
  if (c?.tarea) f.append(h('p', { className: 'claude' }, h('b', {}, it.previo ? 'Claude está con el cambio' : 'Claude lo está construyendo'), marcha[c.tarea] === 'cola' ? 'En cola. ' : 'Tarda unos minutos. ', 'Puedes seguir con otra cosa o cerrar: aparecerá solo.'));
  else if (c?.error) f.append(h('p', { className: 'claude mal' }, h('b', {}, 'Claude no ha podido'), c.error), h('div', { className: 'fila' }, h('button', { onclick: () => encarga(c, c.pedido) }, 'Volver a intentarlo'), it.previo && h('button', { onclick: () => comoAntes(it) }, 'Dejarlo como estaba')));
  else if (it.previo) { const n = h('input', { type: 'text', value: nombreDe(it), maxLength: 40, 'aria-label': 'Nombre del mueble nuevo' }); f.append(h('div', { className: 'claude' }, h('b', {}, 'Así queda con tu cambio'), 'El mueble original no ha cambiado. Guárdalo para tenerlo en Mis cosas.', h('label', { className: 'campo' }, 'Nombre', n), h('div', { className: 'fila' }, h('button', { className: 'primario', onclick: () => { it.nombre = n.value.trim() || it.nombre; guardaMio(it); } }, 'Guardar'), h('button', { onclick: () => comoAntes(it) }, 'Dejarlo como estaba')))); }
  if (ajustes.claude && !c?.tarea) {
    const q = h('textarea', { rows: 3, maxLength: 1000, placeholder: 'Por ejemplo: de terciopelo verde, con patas doradas y los brazos más finos', 'aria-label': 'Cómo quieres que cambie' });
    f.append(h('h3', {}, 'Cambiarlo con palabras'), q, h('div', { className: 'fila' }, h('button', { onclick: (e) => { if (!q.value.trim()) return q.focus(); e.target.disabled = true; e.target.textContent = 'Pidiéndolo…'; retoca(it, q.value.trim()).catch((x) => { aviso(x.message); e.target.disabled = false; e.target.textContent = 'Que lo cambie Claude'; }); } }, 'Que lo cambie Claude'), c?.anterior && h('button', { onclick: () => vuelve(c, it) }, 'Modelo anterior')), h('p', { className: 'sep' }, 'Se crea un mueble nuevo. El del menú se queda como está.'));
  }
  f.append(h('label', { className: 'marca' }, h('input', { type: 'checkbox', checked: !!it.fijo, onchange: (e) => { it.fijo = e.target.checked ? 1 : 0; registra(); ficha(); } }), 'Bloqueado (no se mueve al arrastrar)'));
  if (!esPared(it)) {
    tit('Girar'); const r = h('input', { type: 'range', min: 0, max: 359, value: it.rot, 'aria-label': 'Giro en grados', oninput: () => { it.rot = +r.value; coloca(it); marca(); pinta(true); }, onchange: () => registra() });
    f.append(h('div', { className: 'fila' }, [[-90, '↺ 90°'], [-15, '↺ 15°'], [15, '↻ 15°'], [90, '↻ 90°']].map(([g, t]) => h('button', { onclick: () => { gira(-g); r.value = it.rot; } }, t))), r);
  }
  tit('Medidas (cm)');
  let prop = it.tipo === 'propio' && it.modo !== 'caja';
  const m = h('div', { className: 'medidas' }, [['w', 'Ancho'], ['d', 'Fondo'], ['h', 'Alto']].filter(([k]) => !(it.tipo === 'propio' && ((it.modo === 'recorte' || it.modo === 'cuadro') && k === 'd' || it.modo === 'alfombra' && k === 'h'))).map(([k, t]) => h('label', {}, t, h('input', { type: 'number', min: 1, max: 1200, step: 1, value: Math.round(it[k] * 100), onchange: (e) => {
    const v = Math.min(12, Math.max(.01, e.target.value / 100)); if (!Number.isFinite(v)) return ficha(); const q = v / it[k];
    if (prop) for (const j of ['w', 'd', 'h']) it[j] = +Math.max(.005, it[j] * q).toFixed(4); else it[k] = v; if (esTecho(it)) it.y = yTecho(it); cambia(true); ficha();
  } }))));
  f.append(m); if (it.tipo === 'propio') f.append(h('label', { className: 'marca' }, h('input', { type: 'checkbox', checked: prop, onchange: (e) => { prop = e.target.checked; } }), 'Mantener proporciones'));
  if (!esTecho(it)) { const v = h('input', { type: 'range', min: 0, max: Math.round(altoEn(it.planta, it.x, it.z) * 100), value: Math.round(it.y * 100), 'aria-label': 'Altura sobre el suelo', oninput: () => { it.y = v.value / 100; coloca(it); marca(); t2.textContent = `Altura sobre el suelo: ${v.value} cm`; pinta(true); }, onchange: () => registra() }); const t2 = h('h3', {}, `Altura sobre el suelo: ${v.value} cm`); f.append(t2, v); }
  if (T) for (const [k, t] of [['c1', ['cama', 'cama1'].includes(it.tipo) ? 'Ropa de cama' : 'Color principal'], ['c2', 'Color secundario']]) { f.append(h('h2', { className: 'parte' }, t), editor(it[k], T.c[k === 'c1' ? 0 : 1], TELAS, (n) => { it[k] = n; cambia(); }, { simple: 1, titulo: `Material y patrón (${k === 'c1' ? 'principal' : 'secundario'})` })); }
  else if (it.ext === 'piezas' && it.modo === 'modelo') {
    const z = h('div'); f.append(h('h3', {}, 'Colores y telas'), z);
    partesDe(it, alm).then((ps) => z.replaceChildren(...Object.entries(ps).map(([k, m]) => { const v = it.partes?.[k] || m.color, t = String(m.nombre || k).slice(0, 30); return plegado(t, norma(v).c, editor(v, m.color, TELAS, (n) => { it.partes = { ...it.partes, [k]: n }; cambia(); }, { simple: 1, titulo: `Tela o patrón: ${t.toLowerCase()}` })); }), ...(it.partes ? [h('div', { className: 'fila aparte' }, h('button', { onclick: () => { delete it.partes; cambia(true); ficha(); } }, 'Colores originales'))] : []))).catch(() => {});
  }
  else if (it.modo === 'modelo') { tit('Teñir el modelo'); f.append(colores(it.tinte || '#ffffff', (c) => { it.tinte = c; cambia(); })); if (it.tinte) f.append(h('div', { className: 'fila' }, h('button', { onclick: () => { delete it.tinte; cambia(true); ficha(); } }, 'Colores originales'))); }
  else if (it.modo === 'caja') { tit('Color de los lados'); f.append(colores(it.c1, (c) => { it.c1 = c; cambia(); })); }
  if (CASA.plantas && !sola()) f.append(h('h3', {}, 'Planta'), segmento([['b', 'Planta baja'], ['p', 'Primera']], it.planta, (p) => { it.planta = p; if (vista.ver !== 'todo') ver(p); cambia(true); ficha(); }));
  f.append(h('h3', {}, ' '), h('div', { className: 'fila' }, clave && h('button', { onclick: () => { favorito(clave); ficha(); } }, biblioteca.fav.includes(clave) ? '★ Favorito' : '☆ Favorito'), h('button', { onclick: () => guardaMio(it) }, 'Guardar en Mis cosas')), h('div', { className: 'fila' }, h('button', { onclick: duplica }, 'Duplicar'), h('button', { className: 'peligro', onclick: borra }, 'Quitar')));
}
function gira(g) { const it = item(sel?.id); if (!it || esPared(it)) return; it.rot = ((Math.round(it.rot + g) % 360) + 360) % 360; coloca(it); marca(); registra(); pinta(true); }
function duplica() { const it = item(sel?.id); if (!it) return; const n = { ...structuredClone(it), id: nuevo('silla', 'b', 0, 0).id, fijo: 0, obra: 0, x: it.x + (esPared(it) ? 0 : .4), z: it.z + (esPared(it) ? 0 : .4) }; if (!cabeEn(n, n.x, n.z)) { const q = [[-.4, -.4], [.4, -.4], [-.4, .4]].find(([a, b]) => cabeEn(n, it.x + a, it.z + b)) || [0, 0]; n.x = it.x + q[0]; n.z = it.z + q[1]; } estado.items.push(n); sel = { que: 'mueble', id: n.id }; aplica(); registra(); }
function borra() { if (!item(sel?.id)) return; estado.items = estado.items.filter((i) => i.id !== sel.id); sel = null; aplica(); registra(); }

// ---------- diálogos ----------
const dlg = $('#dialogo');
function dialogo(titulo, texto, acciones, cuerpo) {
  dlg.replaceChildren(h('div', { className: 'dlg' }, h('h2', {}, titulo), texto && h('p', {}, texto), cuerpo, acciones && h('div', { className: 'pie' }, acciones.map(([t, f, c]) => h('button', { className: c || '', onclick: () => { dlg.close(); f?.(); } }, t))))); if (!dlg.open) dlg.showModal();
}
function carga(e, que) { estado = alDia({ ...vacio(), ...structuredClone(e) }); resuelve(); sel = null; aplica(); registra(); aviso(que); }
$('#vaciar').onclick = () => {
  const op = (t, s, f) => h('button', { onclick: async () => { dlg.close(); try { await copiaAntes(); } catch { aviso('No he podido guardar la copia, así que no he vaciado nada.'); return; } f(); } }, h('b', {}, t), h('small', {}, s));
  const quita = (todo) => { estado.items = todo ? [] : estado.items.filter((i) => i.obra); };
  if (sola()) {                                       // solo esta habitación; el resto de la casa ni se toca
    const s = sola(), js = juntas(s), nom = habs[s].nombre, sin = () => { estado.items = estado.items.filter((i) => i.obra || !js.includes(habDe(i).id)); sel = null; };
    return dialogo(`Vaciar solo ${nom}`, 'El resto de la casa se queda igual. Antes guardo una copia en Versiones.', [['Cancelar']], h('div', { className: 'opciones' },
      op('Quitar sus muebles', 'Se quedan los de obra y los colores.', () => { sin(); aplica(); registra(); aviso(`${nom}: muebles fuera. La copia está en Versiones.`); }),
      op('Quitar sus muebles y colores', 'Paredes, suelo y techo como al principio.', () => {
        sin(); for (const k of Object.keys(estado.paredes)) if (js.includes(habDePano(k).id)) delete estado.paredes[k]; for (const q of ['suelos', 'techos']) for (const k of js) delete estado[q][k];
        aplica(); registra(); aviso(`${nom}: vacía. La copia está en Versiones.`); })));
  }
  dialogo('Vaciar la casa', 'Antes guardo una copia en Versiones, por si quieres volver.', [['Cancelar']], h('div', { className: 'opciones' },
    op('Quitar los muebles', 'Se quedan la cocina, los baños, los armarios y los colores.', () => { quita(); sel = null; aplica(); registra(); aviso('Muebles fuera. La copia está en Versiones.'); }),
    op('Quitar los muebles y los colores', 'Paredes en blanco y suelos como al principio. Se quedan cocina, baños y armarios.', () => { quita(); carga({ ...vacio(), items: estado.items, ...(estado.plano && { plano: estado.plano }) }, 'Casa vacía. La copia está en Versiones.'); }),
    op('Vaciarlo todo', `Solo paredes, puertas${CASA.escalera ? ', ventanas y escalera' : ' y ventanas'}.`, () => carga(vacio(), 'Casa vacía. La copia está en Versiones.'))));
};
async function copiaAntes() { if (estado.items.length || Object.keys(estado.paredes).length) await alm.guardaVersion({ nombre: 'Antes de vaciar', fecha: Date.now(), mini: captura(), estado }); }
function captura() {
  const m = marco.visible; marco.visible = false; render.render(escena, camara); const c = document.createElement('canvas'), W = 240, H = 160; c.width = W; c.height = H;
  const k = Math.max(W / lienzo.width, H / lienzo.height); c.getContext('2d').drawImage(lienzo, (W - lienzo.width * k) / 2, (H - lienzo.height * k) / 2, lienzo.width * k, lienzo.height * k);
  marco.visible = m; pinta(); return c.toDataURL('image/webp', .75);
}
const fecha = (t) => new Date(t).toLocaleString('es-ES', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
$('#versiones').onclick = async () => {
  let vs; try { await copiaYa(); vs = await alm.versiones(); } catch (e) { return aviso(e.message); }
  const n = h('input', { type: 'text', placeholder: 'Por ejemplo: salón verde', maxLength: 60, 'aria-label': 'Nombre de la versión' });
  // estado.version recuerda en qué versión se está trabajando, para proponer actualizarla
  const guardaV = async (sobre) => {
    const v = { id: sobre?.id, nombre: n.value.trim() || sobre?.nombre || 'Versión del ' + fecha(Date.now()), fecha: Date.now(), mini: captura() }, antes = estado.version;
    if (!v.id) { delete v.id; v.id = nuevoId() + nuevoId(); } estado.version = v.id;
    try { await alm.guardaVersion({ ...v, estado }); foto = JSON.stringify(estado); guarda(); sobraCopia(); dlg.close(); aviso(sobre ? `«${v.nombre}» actualizada con la casa como está ahora.` : 'Versión guardada.'); }
    catch (e) { if (antes) estado.version = antes; else delete estado.version; aviso(e.message || 'No se ha podido guardar.'); }
  };
  const actual = vs.find((v) => v.id === estado.version);
  n.addEventListener('keydown', (e) => { if (e.key === 'Enter') guardaV(); });
  const abre = async (v) => { try { const d = await alm.version(v.id); await copiaYa(); copia = null; dlg.close(); carga(esCopia(v) ? d.estado : { ...d.estado, version: v.id }, esCopia(v) ? `Has abierto la copia automática del ${fecha(v.fecha)}.` : `Has abierto «${v.nombre}».`); sinCopia(); } catch { aviso('No he podido abrir esa versión.'); } };
  const encima = (v) => { const b = h('button', { title: `Guardar la casa de ahora encima de «${v.nombre}»`, onclick: () => { if (b.dataset.seguro) { b.disabled = true; guardaV(v).then(() => { b.disabled = false; }); } else { b.dataset.seguro = 1; b.textContent = '¿Reemplazar?'; } } }, 'Sobrescribir'); return b; };
  const linea = (v) => { const b = h('button', { className: 'peligro', onclick: async () => { if (b.dataset.seguro) { try { await alm.borraVersion(v.id); l.remove(); } catch (e) { aviso(e.message); } } else { b.dataset.seguro = 1; b.textContent = '¿Seguro?'; } } }, 'Borrar');
    const l = h('div', { className: 'linea' }, v.mini?.startsWith('data:image/') && h('img', { src: v.mini, alt: '' }), h('div', {}, h('b', {}, v.nombre), h('small', {}, fecha(v.fecha))), h('button', { onclick: () => abre(v) }, 'Abrir'), !esCopia(v) && encima(v), b); return l; };
  dialogo('Versiones', 'Guarda la casa como está ahora en una versión nueva, o encima de una que ya tengas. Al abrir una versión sustituye a lo que ves; puedes volver con Deshacer. Si no guardas nada, se va guardando solo.', [['Cerrar']], h('div', {},
    h('div', { className: 'junto' }, n, h('button', { className: 'primario', onclick: () => guardaV() }, actual ? 'Guardar como nueva' : 'Guardar versión')),
    actual && h('p', { className: 'claude' }, h('b', {}, `Estás en «${actual.nombre}»`), h('button', { className: 'ancho', onclick: () => guardaV({ ...actual }) }, 'Guardar los cambios en esta versión')),
    h('div', { className: 'lineas' }, vs.filter((v) => !esCopia(v)).map(linea), h('div', { className: 'linea' }, h('div', {}, h('b', {}, CASA.deSerie[0]), h('small', {}, CASA.deSerie[1])), h('button', { onclick: () => { dlg.close(); copiaYa(); copia = null; carga(inicial(), CASA.deSerie[2]); sinCopia(); } }, 'Abrir')),
      vs.some(esCopia) && [h('h3', {}, 'Guardado automático'), h('p', { className: 'nota' }, `Lo que has ido haciendo sin guardarlo como versión. Se quedan las ${COPIAS} últimas copias.`), ...vs.filter(esCopia).map(linea)])));
};

// ---------- catálogo ----------
let grupo = 'Salón'; const minis = {};
const GRUPOS = ['Favoritos', 'Mis cosas', ...new Set(Object.values(TIPOS).map((t) => t.grupo).filter(CASA.grupos))];
function catalogo() {
  $('#grupos').replaceChildren(...GRUPOS.map((g) => h('button', { role: 'tab', 'aria-selected': String(g === grupo), onclick: () => { grupo = g; catalogo(); } }, g)));
  const l = $('#lista'); l.scrollTop = 0;
  const carta = (clave, nombre, img, pone, extra) => h('div', { className: 'cosa' }, h('button', { className: 'poner', onclick: pone }, img && h('img', { src: img, alt: '' }), h('span', {}, nombre), extra && h('small', {}, extra)),
    h('button', { className: 'estrella', 'aria-pressed': String(biblioteca.fav.includes(clave)), 'aria-label': `Favorito: ${nombre}`, onclick: () => favorito(clave) }, biblioteca.fav.includes(clave) ? '★' : '☆'));
  const deTipo = (k) => carta('tipo:' + k, TIPOS[k].nombre, mini(k), () => anade(nuevo(k, 'b', 0, 0)));
  const deCosa = (c) => carta('cosa:' + c.id, c.nombre, c.mini, () => ponCosa(c), c.tarea ? 'Claude está en ello…' : c.error ? 'No ha salido' : c.precio);
  if (grupo === 'Favoritos') { const xs = biblioteca.fav.map((k) => { const [q, i] = [k.slice(0, 4), k.slice(5)], c = q === 'cosa' && biblioteca.cosas.find((x) => x.id === i); return q === 'tipo' ? TIPOS[i] && deTipo(i) : c && deCosa(c); }).filter(Boolean); l.replaceChildren(...(xs.length ? xs : [h('p', {}, 'Toca la estrella de un mueble y lo tendrás aquí a mano.')])); }
  else if (grupo === 'Mis cosas') l.replaceChildren(...(mias().length ? mias().map((c) => { const e = deCosa(c), b = h('button', { className: 'quitar', 'aria-label': `Quitar ${c.nombre} de la lista`, onclick: () => { if (!b.dataset.seguro) { b.dataset.seguro = 1; b.textContent = '¿Quitar?'; return; } cambiaBiblio((d) => { d.cosas = d.cosas.filter((x) => x.id !== c.id); d.fav = d.fav.filter((x) => x !== 'cosa:' + c.id); }); } }, '✕'); e.append(b); return e; }) : [h('p', {}, 'Aquí se guarda lo que traigas de una tienda o subas: el sofá que has visto, una lámpara, un cuadro… Podrás ponerlo siempre que quieras.')]));
  else l.replaceChildren(...Object.entries(TIPOS).filter(([, t]) => t.grupo === grupo).map(([k]) => deTipo(k)));
}
const mias = () => biblioteca.cosas.filter((c) => !c.oculta);   // oculta: un cambio pedido a Claude que aún no se ha guardado
const estudio = { e: new THREE.Scene(), c: new THREE.PerspectiveCamera(28, 1.3, .01, 50) }; estudio.e.environment = escena.environment; { const l = new THREE.DirectionalLight('#fff', 1.6); l.position.set(2, 4, 3); estudio.e.add(l, new THREE.HemisphereLight('#fff', '#ccc', .8)); }
function retrata(o, L = 168, A = 128, de = [.6, .45, 1], tipo = 'image/webp') {   // imagen de un objeto 3D
  estudio.c.aspect = L / A; estudio.c.updateProjectionMatrix(); const t = new THREE.WebGLRenderTarget(L, A, { samples: 4 }), b = new THREE.Box3().setFromObject(o), s = b.getBoundingSphere(new THREE.Sphere());
  estudio.e.add(o); estudio.c.position.copy(s.center).add(new THREE.Vector3(...de).normalize().multiplyScalar(s.radius / Math.sin(.235))); estudio.c.lookAt(s.center);
  const px = new Uint8Array(L * A * 4), alfa = render.getClearAlpha(); render.setClearAlpha(0); render.setRenderTarget(t); render.clear(); const vuelve = aLuzDeDia(); render.render(estudio.e, estudio.c); vuelve(); render.readRenderTargetPixels(t, 0, 0, L, A, px); render.setRenderTarget(null); render.setClearAlpha(alfa); estudio.e.remove(o); t.dispose();
  const c = document.createElement('canvas'); c.width = L; c.height = A; const x = c.getContext('2d'), im = x.createImageData(L, A); for (let y = 0; y < A; y++) im.data.set(px.subarray((A - 1 - y) * L * 4, (A - y) * L * 4), y * L * 4);
  for (let i = 0; i < im.data.length; i += 4) { const q = im.data[i + 3] / 255; for (let j = 0; j < 3; j++) { const v = im.data[i + j] / 255 / (q || 1); im.data[i + j] = 255 * (v <= .0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - .055); } }
  if (tipo === 'canvas') { const f = document.createElement('canvas'); f.width = L; f.height = A; const y = f.getContext('2d'); x.putImageData(im, 0, 0); y.fillStyle = '#fff'; y.fillRect(0, 0, L, A); y.drawImage(c, 0, 0); return f; }
  x.putImageData(im, 0, 0); return c.toDataURL(tipo, .85);
}
const mini = (k) => (minis[k] ||= retrata(construir(nuevo(k, 'b', 0, 0))));
// ---------- lo mío: cosas, favoritos, patrones y colores ----------
// Cada cambio se aplica aquí al momento y luego sobre lo último guardado, para no pisar lo de otro dispositivo.
let colaB = Promise.resolve();
function cambiaBiblio(f) {
  f(biblioteca); catalogo();
  return (colaB = colaB.then(async () => {
    for (let i = 0; ; i++) try { const d = enteraB(await alm.lee('biblioteca')); f(d); await alm.escribe('biblioteca', d); biblioteca = d; return true; }
    catch (e) { if (!(e instanceof Conflicto) || i > 3) { aviso(e.message || 'No se ha podido guardar en tu lista.'); return false; } }
  }));
}
const nuevoId = () => nuevo('silla', 'b', 0, 0).id;
function favorito(k) { const si = !biblioteca.fav.includes(k); cambiaBiblio((b) => { b.fav = b.fav.filter((x) => x !== k); if (si) b.fav.unshift(k); }); }
const meteCosa = (c) => cambiaBiblio((b) => { if (!b.cosas.some((x) => x.id === c.id)) b.cosas.unshift(structuredClone(c)); });
function guardaMio(it) {                              // tal como está ahora: medidas, colores y telas
  const g = mallas.get(it.id).g.clone(true); g.position.set(0, 0, 0); g.rotation.set(0, 0, 0);
  const { w, d, h: a, tipo, modo, archivo, ext, c1, c2, partes, tinte, va } = it, de = biblioteca.cosas.find((x) => x.id === it.cosa), c = structuredClone({ id: nuevoId(), nombre: nombreDe(it), modo: tipo === 'propio' ? modo : 'mueble', tipo, archivo, ext, m: [w, d, a], c1, c2, partes, tinte, va, url: de?.url, precio: de?.precio, fotos: de?.fotos, mini: retrata(g) });
  if (de?.tarea) return aviso('Espera a que Claude lo termine.'); meteCosa(c); if (de?.oculta) olvidaCosa(de.id); it.cosa = c.id; if (it.previo) { delete it.previo; grupo = 'Mis cosas'; } catalogo(); registra(); ficha(); aviso('Guardado en Mis cosas, con estas medidas y colores.');
}
function ponCosa(c) {
  const [w, d, a] = c.m, copia = (o) => JSON.parse(JSON.stringify(o));
  if (c.modo === 'mueble') anade(nuevo(c.tipo, 'b', 0, 0, 0, copia({ m: [w, d, a], c1: c.c1, c2: c.c2, nombre: c.nombre, cosa: c.id })));
  else anade(copia({ id: nuevoId(), tipo: 'propio', modo: c.modo, archivo: c.archivo, ext: c.ext, nombre: c.nombre, planta: 'b', x: 0, y: c.modo === 'cuadro' ? 1.2 : 0, z: 0, rot: 0, w, d, h: a, c1: c.c1, partes: c.partes, tinte: c.tinte, va: c.va, cosa: c.id, espera: c.tarea || c.error ? 'todo' : undefined }));
}

// ---------- muebles que construye Claude ----------
const marcha = {}; let tVig = 0;                       // cómo va cada encargo
async function encarga(c, pedido) {                   // manda el pedido y apunta que está en marcha
  try { const t = await alm.pideMueble(pedido); await cambiaBiblio((b) => { const x = b.cosas.find((y) => y.id === c.id); if (x) { x.tarea = t; x.pedido = pedido; delete x.error; } }); ficha(); vigila(); return true; }
  catch (e) { aviso(e.message || 'No he podido pedírselo a Claude.'); return false; }
}
function resuelve() {                                 // los que esperaban a Claude y ya tienen su modelo
  let n = 0; for (const [k, a] of Object.entries(estado.paredes)) { const m = a.espera && biblioteca.acabados.find((x) => x.id === a.espera); if (m) { estado.paredes[k] = { t: 'mia', c: '#ffffff', p: structuredClone(m.p) }; n++; } }
  for (const it of estado.items) {
    if (!it.espera) continue; const c = biblioteca.cosas.find((x) => x.id === it.cosa); if (!c || c.tarea || c.error || c.modo !== 'modelo') continue;
    if (it.espera === 'cambio') { cambiado(it, c); n++; continue; } if (it.espera === 'todo') { [it.w, it.d, it.h] = c.m; it.nombre = c.nombre; } it.modo = 'modelo'; it.archivo = c.archivo; it.ext = c.ext; delete it.espera; n++;
  } return n;
}
function refresca() { if (resuelve()) { foto = JSON.stringify(estado); aplica(); guarda(); } else ficha(); }
function vigila() { clearTimeout(tVig); if (biblioteca.cosas.some((c) => c.tarea) || biblioteca.papeles.some((c) => c.tarea)) tVig = setTimeout(mira3D, 3000); }
async function miraPapeles() {
  for (const c of biblioteca.papeles.filter((x) => x.tarea)) {
    const t = c.tarea, r = await alm.mueble(t); if (r.estado === 'cola' || r.estado === 'trabajando') continue; let m = null, error = r.error || 'No ha salido.';
    if (r.estado === 'hecho') try {
      const j = JSON.parse(await (await alm.archivo(r.archivo)).text()), cv = await pintaPapel(j), img = await alm.subeArchivo(await aBlob(cv, 'image/webp', .92)); imagenes.set(img, cv);
      const p = { w: +(j.medidas[0] * 100).toFixed(1), h: +(j.medidas[1] * 100).toFixed(1), jm: 0, jc: '#b9b6b0', col: 'recta', giro: 0, papel: 1, img }; m = { id: c.id, nombre: j.nombre.slice(0, 40), mini: miniPapel(p), p };
    } catch (e) { if (e instanceof SinSesion) throw e; console.error(e); error = 'El dibujo ha llegado mal. Vuelve a intentarlo.'; }
    while (gesto) await new Promise((ok) => setTimeout(ok, 300));
    await cambiaBiblio((b) => { const x = b.papeles.find((y) => y.id === c.id); if (!x || x.tarea !== t) return; if (m) { b.papeles = b.papeles.filter((y) => y !== x); if (!b.acabados.some((y) => y.id === m.id)) b.acabados.unshift(structuredClone(m)); } else { delete x.tarea; x.error = error; } });
    refresca(); aviso(m ? `Claude ha terminado el papel «${m.nombre}».` : `Papel pintado: ${error}`);
  }
}
async function mira3D() {
  try {
    await miraPapeles();
    for (const c of biblioteca.cosas.filter((x) => x.tarea)) {
      const t = c.tarea, r = await alm.mueble(t);
      if (r.estado === 'cola' || r.estado === 'trabajando') { if (marcha[t] !== r.estado) { marcha[t] = r.estado; const it = item(sel?.id); if (it?.cosa === c.id) ficha(); } continue; }
      let n = { error: r.error || 'No ha salido.' };
      if (r.estado === 'hecho') try {
        const m = await leeModelo(await alm.archivo(r.archivo), 'piezas'), s = c.pedido?.medidas || [], total = r.medidas.map((v, i) => s[i] || v);
        n = { modo: 'modelo', ext: 'piezas', archivo: r.archivo, mini: retrata(m.objeto), m: c.oculta ? medidasTras(c, m.medidas) : c.pedido?.cambio ? c.m : total, colores: Object.fromEntries(Object.entries(m.materiales || {}).map(([k, x]) => [k, x.color])), anterior: c.pedido?.cambio && !c.oculta ? c.archivo : undefined, error: undefined, ...(c.sinNombre && { nombre: String(r.nombre || c.nombre).slice(0, 40), sinNombre: undefined }) };
      } catch (e) { console.error(e); n = { error: 'El modelo ha llegado mal. Vuelve a intentarlo.' }; }
      while (gesto) await new Promise((ok) => setTimeout(ok, 300));
      await cambiaBiblio((b) => { const x = b.cosas.find((y) => y.id === c.id); if (x && x.tarea === t) { Object.assign(x, n); delete x.tarea; } });
      refresca(); aviso(n.error ? `«${c.nombre}»: ${n.error}` : `Claude ha terminado «${n.nombre || c.nombre}».`);
    }
  } catch (e) { if (e instanceof SinSesion) return; }
  vigila();
}
const paraClaude = async (c) => { const k = Math.min(1, 1100 / Math.max(c.width, c.height)), f = document.createElement('canvas'); f.width = Math.max(1, Math.round(c.width * k)); f.height = Math.max(1, Math.round(c.height * k)); const x = f.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, f.width, f.height); x.drawImage(c, 0, 0, f.width, f.height); return alm.subeArchivo(await aBlob(f, 'image/jpeg', .88)); };
// Cambiar con palabras un mueble puesto: sale uno nuevo, solo para este. El del menú no se toca, y no entra en Mis cosas hasta que se guarda.
const MADERAS = /^(centro|centroR|mueblTV|estanteria|mesa|mesaR|taburete|aparador|mesilla|comoda|escritorio|lavabo2?)$/, TELAS_DE = /^(sofa|chaise|butaca|puf|cama|alfombra|cortina)/;
async function retoca(it, cambio) {
  const c = biblioteca.cosas.find((x) => x.id === it.cosa), g = mallas.get(it.id).g.clone(true); g.position.set(0, 0, 0); g.rotation.set(0, 0, 0); g.updateMatrixWorld(true);
  const vistas = await Promise.all([[.6, .4, 1], [-.9, .5, -.7], ...(c?.fotos?.length ? [] : [[0, .15, 1], [1, .2, 0]])].map((d) => paraClaude(retrata(g, 720, 540, d, 'canvas')))), ahora = [it.w, it.d, it.h]; let previo = null, natural = ahora;
  const base = {}, telas = {}, pon = (k, a) => { base[k] = norma(a).c; if (typeof a === 'object' && a.t !== 'liso') telas[k] = structuredClone(a); };
  if (it.tipo !== 'propio') {                          // del catálogo: se describe con piezas, con los colores que tenga puestos
    const T = TIPOS[it.tipo], [a, b] = [norma(it.c1, T.c[0]).c, norma(it.c2, T.c[1]).c], hex = (m) => '#' + m.color.getHexString(), tela = TELAS_DE.test(it.tipo), t2 = new Map();
    const ac = (x) => typeof x === 'object' ? JSON.stringify(x) : null, quien = (m) => { const u = m.userData.acabado; return u ? (JSON.stringify(u) === ac(it.c1) ? 1 : 2) : hex(m) === a.toLowerCase() && m.metalness < .5 ? 1 : hex(m) === b.toLowerCase() ? 2 : 0; };
    previo = aPiezas(g, nombreDe(it), ahora, (m) => { const q = quien(m), metal = m.metalness > .5, tipo = m.transparent ? 'vidrio' : metal ? 'metal' : q === 1 ? tela ? 'tela' : MADERAS.test(it.tipo) ? 'madera' : 'plastico' : q === 2 && !/cocina|bajo|isla/.test(it.tipo) ? 'madera' : 'plastico'; if (q) t2.set(q, 1); return { clave: q ? ['principal', 'secundario'][q - 1] : metal ? 'metal' : m.transparent ? 'vidrio' : 'otro', nombre: q ? ['Principal', 'Secundario'][q - 1] : metal ? 'Metal' : m.transparent ? 'Vidrio' : 'Detalles', color: q ? [a, b][q - 1] : hex(m), tipo, fija: !!q }; });
    if (t2.has(1)) pon('principal', it.c1 || a); if (t2.has(2)) pon('secundario', it.c2 || b);
  } else if (it.modo === 'modelo' && it.ext === 'piezas') {
    previo = JSON.parse(await (await alm.archivo(it.archivo)).text()); natural = (await leeModelo(await alm.archivo(it.archivo), 'piezas')).medidas;
    for (const [k, m] of Object.entries(previo.materiales)) { const a = it.partes?.[k]; if (a) m.color = norma(a).c; pon(k, a || m.color); }
  }
  const anterior = previo ? await alm.subeArchivo(new Blob([JSON.stringify(previo)], { type: 'application/json' })) : undefined, estirado = natural.some((v, i) => Math.abs(v - ahora[i]) > .02 * v);
  const pedido = { nombre: nombreDe(it), medidas: ahora, fotos: [...(c?.fotos || []).slice(0, 3), ...vistas].slice(0, 5), anterior, cambio: cambio + (estirado && previo ? `\n(El modelo está hecho a ${natural.map((v) => +v.toFixed(2)).join(' × ')} m, pero se usa a ${ahora.map((v) => +v.toFixed(2)).join(' × ')} m de ancho, fondo y alto: devuélvelo ya a ese tamaño, salvo lo que pida el cambio.)` : '') };
  const tarea = await alm.pideMueble(pedido), { w, d, h: alto, x, y, z, rot, planta, id, espera, previo: p0, ...suyo } = structuredClone(it);
  const n = { id: nuevoId(), oculta: 1, nombre: nombreDe(it), deNombre: nombreDe(it), sinNombre: true, modo: 'modelo', m: ahora, natural: estirado ? natural : undefined, base, telas, fotos: c?.fotos, mini: retrata(g), va: esPared(it) ? 'pared' : esTecho(it) ? 'techo' : undefined, pedido, tarea };
  if (!await cambiaBiblio((q) => { if (!q.cosas.some((u) => u.id === n.id)) q.cosas.unshift(structuredClone(n)); })) throw new Error('No se ha podido guardar.');
  const vivo = item(id); if (!vivo) return; vivo.previo = p0 || { ...suyo, w, d, h: alto }; vivo.cosa = n.id; vivo.espera = 'cambio'; vigila(); registra(); ficha(); aviso('Claude está con el cambio. Te aviso cuando acabe.');
}
// lo que mide el resultado; si el modelo estaba estirado y Claude lo ha devuelto sin estirar, se estira igual
const medidasTras = (c, m) => (c.natural && m.every((v, i) => Math.abs(v - c.natural[i]) < .02 * v) ? c.m : m).map((v) => +Math.min(12, Math.max(.005, v)).toFixed(4));
function encaja(it, w, d, a) {                        // cambia de medidas sin despegarse de la pared o del techo
  if (esPared(it)) { const r = it.rot * Math.PI / 180, k = (d - it.d) / 2; it.x = +(it.x + Math.sin(r) * k).toFixed(3); it.z = +(it.z + Math.cos(r) * k).toFixed(3); } else if (esTecho(it)) it.y = yTecho(it, a);
  Object.assign(it, { w, d, h: a });
}
function cambiado(it, c) {
  const va = c.va, partes = {}; encaja(it, ...c.m); for (const k of ['c1', 'c2', 'tinte', 'partes', 'espera']) delete it[k];
  for (const [k, a] of Object.entries(c.telas || {})) if (c.colores?.[k]?.toLowerCase() === c.base[k].toLowerCase()) partes[k] = a;      // los patrones que no ha tocado se quedan
  Object.assign(it, { tipo: 'propio', modo: 'modelo', archivo: c.archivo, ext: c.ext, nombre: c.nombre === c.deNombre ? c.nombre + ' (cambiado)' : c.nombre }, va && { va }, Object.keys(partes).length && { partes });
}
function comoAntes(it) {
  const p = structuredClone(it.previo), c = biblioteca.cosas.find((x) => x.id === it.cosa), { w, d, h: a, ...r } = p; if (it.tipo === 'propio' || esPared(it) || esTecho(it)) encaja(it, w, d, a);
  for (const k of ['c1', 'c2', 'tinte', 'partes', 'espera', 'previo', 'va', 'archivo', 'ext', 'modo', 'nombre', 'cosa']) delete it[k]; Object.assign(it, r, { w, d, h: a }); if (c?.oculta && !estado.items.some((x) => x.cosa === c.id)) olvidaCosa(c.id); aplica(); registra();
}
const olvidaCosa = (id) => cambiaBiblio((b) => { b.cosas = b.cosas.filter((x) => x.id !== id); });
function vuelve(c, it) { const de = c.archivo, a = c.anterior; cambiaBiblio((b) => { const x = b.cosas.find((y) => y.id === c.id); if (x && x.archivo === de) { x.archivo = a; x.anterior = de; } }); for (const x of estado.items) if (x.cosa === it.cosa && x.archivo === de) { x.archivo = a; delete x.espera; } aplica(); registra(); }

// ---------- traer algo: enlace, foto o modelo ----------
let destino = null;                                   // qué se está trayendo: { que, alTener }
$('#subir').onclick = () => traer('mueble');
$('#fichero').onchange = (e) => { const a = [...e.target.files]; e.target.value = ''; if (a.length) recibe(a, destino); };
addEventListener('dragover', (e) => e.preventDefault()); addEventListener('drop', (e) => { e.preventDefault(); const a = [...e.dataTransfer?.files || []]; if (a.length) recibe(a, dlg.open ? destino : null); });
addEventListener('paste', (e) => {
  const a = [...e.clipboardData?.files || []]; if (a.length) { e.preventDefault(); return recibe(a, dlg.open ? destino : null); }
  const t = e.clipboardData?.getData('text').trim(); if (!dlg.open && !e.target.matches?.('input,textarea') && /^https?:\/\/\S+$/.test(t) && ajustes.enlaces) traer('mueble', null, t);
});
function traer(que, alTener, enlace) {
  destino = { que, alTener }; const mio = destino, u = h('input', { type: 'url', placeholder: 'https://…', value: enlace || '', 'aria-label': 'Enlace del producto' }), mal = h('p', { className: 'fallo', role: 'alert' });
  const b = h('button', { className: 'primario', onclick: async () => {
    let url = u.value.trim(); if (!url) return u.focus(); if (!/^https?:/i.test(url)) url = 'https://' + url; mal.textContent = ''; b.disabled = true; b.textContent = 'Leyendo la página…';
    try { await porEnlace(url, mio); } catch (e) { mal.textContent = e.message || 'No he podido leer ese enlace.'; b.disabled = false; b.textContent = 'Traer'; }
  } }, 'Traer'); u.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !b.disabled) b.click(); });
  const m = que === 'mueble', fich = $('#fichero'); fich.accept = m ? 'image/*,.glb,.gltf,.obj,.fbx,.stl' : 'image/*'; fich.multiple = m;
  dialogo(m ? 'Añadir un mueble tuyo' : 'Añadir un patrón o una baldosa', null, [['Cancelar']], h('div', {},
    ajustes.enlaces && [h('label', { className: 'campo' }, m ? 'Enlace del producto en la tienda' : 'Enlace de la baldosa, el papel o la tela', h('div', { className: 'junto' }, u, b)), mal, h('p', { className: 'o' }, 'o')] || h('p', { className: 'claude' }, h('b', {}, 'Los enlaces aún no funcionan aquí'), 'Esta es la copia en un fichero. Para traer un producto con su enlace, o que Claude lo construya en 3D, hay que abrir la web publicada. Aquí puedes subir una foto o un modelo 3D.'),
    m && ajustes.claude && h('button', { className: 'ancho', onclick: describe }, 'Describirlo con palabras'), m && ajustes.claude && h('p', { className: 'o' }, 'o'),
    h('button', { className: 'ancho', onclick: () => fich.click() }, m ? 'Elegir fotos o un modelo 3D' : 'Elegir una foto'),
    h('p', { className: 'sep' }, m ? (ajustes.claude ? 'Con un enlace, con fotos o con lo que le cuentes, Claude construye el mueble en 3D. Si tienes varias fotos (de frente, de lado), elígelas juntas. También valen modelos GLB, OBJ, FBX o STL.' : 'Valen fotos y modelos GLB, OBJ, FBX o STL.') : 'Vale la foto de una baldosa, un papel pintado, una tela o una madera, aunque esté algo torcida.')));
  if (enlace) b.click();
}
function describe() {                                 // un mueble inventado: Claude lo hace solo con el texto
  const t = h('textarea', { rows: 5, maxLength: 2000, placeholder: 'Por ejemplo: una mesa de comedor ovalada de nogal para seis, con una pata central de listones y el canto redondeado', 'aria-label': 'Cómo es el mueble' }), n = h('input', { type: 'text', maxLength: 40, placeholder: 'Si lo dejas en blanco, se lo pone Claude' }), cs = ['Ancho', 'Fondo', 'Alto'].map((x) => campoN(x, null));
  const b = h('button', { className: 'primario', onclick: async () => {
    const idea = t.value.trim(); if (!idea) return t.focus(); b.disabled = true; b.textContent = 'Pidiéndolo…';
    try {
      const nom = n.value.trim(), m = cs.map(([, i]) => metros(i, null)), tipo = PISTAS.find(([q]) => q.test(idea.toLowerCase()))?.[1], de = TIPOS[tipo]?.m || [1, 1, 1], w = m[0] || de[0], a = Math.max(.3, m[2] || de[2]), cartel = tarjeta(nom || idea, w / a);
      const archivo = await alm.subeArchivo(await aBlob(cartel)), pedido = { nombre: nom, medidas: m, fotos: [], idea }, tarea = await alm.pideMueble(pedido);
      const c = { id: nuevoId(), nombre: nom || (idea.length > 38 ? idea.slice(0, 37).trim() + '…' : idea), sinNombre: !nom || undefined, modo: 'recorte', archivo, mini: miniatura(cartel), m: [w, .02, a].map((v) => +v.toFixed(3)), idea, pedido, tarea };
      if (!await meteCosa(c)) throw new Error('No se ha podido guardar.'); grupo = 'Mis cosas'; catalogo(); dlg.close(); ponCosa(c); vigila(); aviso('Claude ya está con él. Mientras tanto verás un cartel en su sitio.');
    } catch (e) { aviso(e.message || 'No he podido pedírselo a Claude.'); b.disabled = false; b.textContent = 'Que lo construya Claude'; }
  } }, 'Que lo construya Claude');
  dialogo('Describe el mueble', 'Cuenta qué es, su forma, los materiales y los colores. Cuanto más concreto, más se parecerá a lo que imaginas.', null, h('div', {}, h('label', { className: 'campo' }, 'Cómo es', t), h('label', { className: 'campo' }, 'Nombre', n), h('div', { className: 'medidas campo' }, cs.map(([l]) => l)), h('p', { className: 'sep' }, 'En cm. Deja en blanco las que no sepas y Claude las calculará.'), h('div', { className: 'pie' }, h('button', { onclick: () => traer('mueble') }, 'Atrás'), b))); t.focus();
}
function tarjeta(texto, asp) {                        // lo que ocupa el sitio mientras Claude trabaja
  asp = Math.min(4, Math.max(.4, asp)); const c = document.createElement('canvas'); c.width = Math.round(400 * Math.sqrt(asp)); c.height = Math.round(400 / Math.sqrt(asp)); const x = c.getContext('2d'), W = c.width, H = c.height, f = Math.round(Math.min(W, H) / 9);
  x.fillStyle = '#e6ecfd'; x.fillRect(0, 0, W, H); x.strokeStyle = '#2247d9'; x.lineWidth = 8; x.setLineDash([24, 16]); x.strokeRect(10, 10, W - 20, H - 20); x.fillStyle = '#1b2430'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `600 ${f}px Inter, sans-serif`;
  const ls = ['']; for (const p of texto.split(/\s+/)) { const j = (ls.at(-1) + ' ' + p).trim(); if (ls.at(-1) && x.measureText(j).width > W - 60) ls.push(p); else ls[ls.length - 1] = j; } if (ls.length > 4) { ls.length = 4; ls[3] += '…'; }
  ls.forEach((l, i) => x.fillText(l, W / 2, H / 2 + (i - (ls.length - 1) / 2) * f * 1.25, W - 50)); return c;
}
async function porEnlace(url, dest) {
  const d = await alm.enlace(url), nombre = d.titulo.slice(0, 40).trim() || 'Mueble', sigue = () => { if (!dlg.open || destino !== dest) throw new Error('Cancelado.'); };
  if (d.modelo && dest.que === 'mueble') try { const b = await alm.traer(d.modelo); sigue(); return await subeModelo(b, 'glb', nombre, d); } catch (e) { console.warn(e); }   // la tienda tiene su propio modelo 3D
  const fs = (await Promise.allSettled(d.fotos.slice(0, 5).map(async (f) => leeFoto(await alm.traer(f))))).filter((x) => x.status === 'fulfilled').map((x) => x.value); sigue();
  if (!fs.length) throw new Error('No he podido bajar las fotos. Guarda una y súbela.');
  if (dest.que === 'acabado') nuevoAcabado(fs, nombre, d, dest.alTener); else await subeFoto(fs, nombre, d);
}
async function recibe(as, dest) {
  const a = as[0], ext = extension(a.name), nombre = a.name.replace(/\.[^.]+$/, '').slice(0, 40), mod = as.find((x) => EXT_MODELO.includes(extension(x.name)));
  if (as.some((x) => x.size > 60e6)) return aviso('Ese archivo pesa más de 60 MB. Prueba con uno más ligero.');
  try {
    if (mod && !['acabado', 'papel'].includes(dest?.que)) return await subeModelo(mod, extension(mod.name), mod.name.replace(/\.[^.]+$/, '').slice(0, 40));
    const fs = await Promise.all(as.filter((x) => x.type.startsWith('image/')).slice(0, 5).map(leeFoto)); if (!fs.length) return aviso('No conozco ese formato. Valen fotos y modelos GLB, GLTF, OBJ, FBX o STL.');
    if (dest?.que === 'papel') dest.alTener(fs); else if (dest?.que === 'acabado') nuevoAcabado(fs, nombre, {}, dest.alTener); else await subeFoto(fs, nombre);
  } catch (e) { console.error(e); aviso(mod ? 'No puedo abrir ese modelo. Si es un GLTF con ficheros sueltos, expórtalo como GLB.' : e.message); }
}
const campoN = (t, v, o = {}) => { const i = h('input', { type: 'number', min: 1, max: 1200, step: 'any', value: v ? Math.round(v * 1000) / 10 : '', ...o }); return [h('label', {}, t, i), i]; };
const metros = (i, def) => { const v = i.value / 100; return v > 0 && v <= 12 ? v : def; };
async function termina(c, blob, boton) {
  boton.disabled = true; boton.textContent = 'Subiendo…'; c.id = nuevoId();
  try { if (blob) c.archivo = await alm.subeArchivo(blob); if (!await meteCosa(c)) throw new Error('No se ha podido guardar.'); grupo = 'Mis cosas'; catalogo(); dlg.close(); ponCosa(c); }
  catch (e) { cambiaBiblio((b) => { b.cosas = b.cosas.filter((x) => x.id !== c.id); }); aviso(e.message || 'No se ha podido subir.'); boton.disabled = false; boton.textContent = 'Añadir a la casa'; }
}
async function subeModelo(a, ext, nombre, d = {}) {
  aviso('Abriendo el modelo…'); const m = await leeModelo(a, ext), im = retrata(m.objeto), q0 = d.medidas?.[0] ? d.medidas[0] / m.medidas[0] : 1; if (Math.abs(q0 - 1) > .03) m.medidas = m.medidas.map((v) => v * q0);
  const n = h('input', { type: 'text', value: nombre, maxLength: 40 }), cs = [['Ancho', 0], ['Fondo', 1], ['Alto', 2]].map(([t, i]) => campoN(t, m.medidas[i]));
  cs.forEach(([, i], k) => i.addEventListener('change', () => { const q = metros(i, m.medidas[k]) / m.medidas[k]; cs.forEach(([, j], l) => { j.value = Math.max(1, Math.round(m.medidas[l] * q * 100)); }); }));
  const b = h('button', { className: 'primario', onclick: () => termina({ nombre: n.value.trim() || nombre, modo: 'modelo', ext, mini: im, url: d.url, precio: d.precio, m: cs.map(([, i], k) => metros(i, m.medidas[k])) }, a, b) }, 'Añadir a la casa');
  dialogo('Nuevo modelo 3D', (d.url ? 'La tienda tiene el modelo 3D de este mueble. ' : '') + 'Comprueba las medidas: si cambias una, las demás la siguen.', null, h('div', {}, h('div', { className: 'previa' }, h('img', { src: im, alt: '' })), h('label', { className: 'campo' }, 'Nombre', n), h('div', { className: 'medidas campo' }, cs.map(([l]) => l)), h('div', { className: 'pie' }, h('button', { onclick: () => dlg.close() }, 'Cancelar'), b)));
}
const PISTAS = [[/chaise|rinconera|esquinero/, 'chaise'], [/sof[aá].*\b(2|dos)\b/, 'sofa2'], [/sof[aá]/, 'sofa3'], [/butaca|sill[oó]n/, 'butaca'], [/puf/, 'puf'], [/taburete/, 'taburete'], [/silla.*(oficina|escritorio)/, 'oficina'], [/silla/, 'silla'], [/mesilla|mesita de noche/, 'mesilla'], [/centro.*redond|redond.*centro/, 'centro'], [/(mesa|mesita).*(centro|auxiliar|caf[eé])/, 'centroR'], [/mueble.*(tv|tele)/, 'mueblTV'], [/mesa.*redond/, 'mesaR'], [/escritorio/, 'escritorio'], [/mesa/, 'mesa'], [/estanter|librer/, 'estanteria'], [/aparador|buffet/, 'aparador'], [/c[oó]moda|cajonera/, 'comoda'], [/armario/, 'armario'], [/cama/, 'cama'], [/alfombra/, 'alfombra'], [/l[aá]mpara.*(pie|suelo)/, 'lampara'], [/l[aá]mpara/, 'colgante'], [/espejo/, 'espejo'], [/cuadro|l[aá]mina/, 'cuadro'], [/planta/, 'planta'], [/cortina/, 'cortina']];
async function subeFoto(orgs, nombre, d = {}) {
  const pista = PISTAS.find(([q]) => q.test(nombre.toLowerCase()))?.[1]; let org = orgs[0], modo = ajustes.claude ? 'claude' : 'mueble', tipo = pista || 'sofa3', r;
  const n = h('input', { type: 'text', value: nombre, maxLength: 40 }), previa = h('div', { className: 'previa' }), tol = h('input', { type: 'range', min: 0, max: 60, value: 14 });
  const MODOS = [...(ajustes.claude ? [['claude', 'Modelo 3D de Claude', 'Lo construye mirando las fotos']] : []), ['mueble', 'Mueble parecido', 'Del catálogo, con el color de tu foto'], ['recorte', 'Foto recortada', 'De pie, como una silueta'], ['caja', 'Caja con la foto', 'Armarios, neveras, estanterías'], ['cuadro', 'En la pared', 'Cuadros, láminas, espejos'], ['alfombra', 'En el suelo', 'Alfombras']];
  const tipos = h('select', { onchange: () => { tipo = tipos.value; med(); } }, Object.entries(TIPOS).filter(([, t]) => t.grupo !== 'Garaje').map(([k, t]) => h('option', { value: k, selected: k === tipo }, t.nombre)));
  const col = h('input', { type: 'color', 'aria-label': 'Color del mueble' }), cs = [['Ancho', 2], ['Fondo', .9], ['Alto', .8]].map(([t, v]) => campoN(t, v)), zona = h('div', { className: 'modos' }), nota = h('textarea', { rows: 2, maxLength: 600, placeholder: 'Opcional: es el de terciopelo verde, sin cojines sueltos…' });
  const filaTipo = h('label', { className: 'campo' }, 'Qué es', tipos), filaCol = h('label', { className: 'campo' }, 'Color sacado de la foto (puedes corregirlo)', col), filaTol = h('label', { className: 'campo' }, 'Quitar el fondo', tol), filaNota = h('label', { className: 'campo' }, 'Algo que Claude deba saber', nota), pistaMed = h('p', { className: 'sep' });
  const tira = h('div', { className: 'tira', hidden: orgs.length < 2 }), pintaTira = () => tira.replaceChildren(...orgs.map((o, i) => h('button', { type: 'button', 'aria-label': `Foto ${i + 1}`, 'aria-pressed': String(o === org), onclick: () => { org = o; pintaTira(); recalcula(); } }, h('img', { src: miniatura(o), alt: '' }))));
  const recalcula = () => { r = recorta(org, +tol.value) || recorta(org, 0); previa.replaceChildren(r.canvas); col.value = r.color; proporcion(); };
  const asp = () => r.canvas.width / r.canvas.height, sabe = (k) => !!d.medidas?.[k];
  function proporcion() { if (modo === 'claude') return; const w = cs[0][1], v = cs[2][1], f = cs[1][1]; if (modo === 'alfombra') { if (!sabe(1)) f.value = Math.max(1, Math.round(w.value / asp())); } else if (modo !== 'mueble' && !sabe(2)) v.value = Math.max(1, Math.round(w.value / asp())); }
  function med() { const m = modo === 'claude' ? [] : modo === 'mueble' ? TIPOS[tipo].m : { recorte: [2, .02, 1], caja: [1, .5, 1], cuadro: [.8, .03, 1], alfombra: [2.4, 1.7, .01] }[modo]; cs.forEach(([, i], k) => { const v = d.medidas?.[k] || m[k]; i.value = v ? Math.max(1, Math.round(v * 100)) : ''; }); proporcion(); }
  function modos() {
    zona.replaceChildren(...MODOS.map(([k, t, s]) => h('button', { type: 'button', 'aria-pressed': String(k === modo), onclick: () => { modo = k; if (k === 'cuadro' || k === 'alfombra' || k === 'caja') tol.value = k === 'caja' ? 14 : 0; else if (tol.value === '0') tol.value = 14; modos(); recalcula(); med(); } }, t, h('small', {}, s))));
    filaTipo.hidden = modo !== 'mueble'; filaCol.hidden = modo !== 'mueble' && modo !== 'caja'; filaNota.hidden = modo !== 'claude'; cs[1][0].hidden = modo === 'recorte' || modo === 'cuadro'; cs[2][0].hidden = modo === 'alfombra'; b.textContent = modo === 'claude' ? 'Que lo construya Claude' : 'Añadir a la casa';
    pistaMed.textContent = d.medidas?.some(Boolean) ? 'Medidas sacadas de la tienda, en cm. Compruébalas.' : modo === 'claude' ? 'En cm. Deja en blanco las que no sepas y Claude las calculará.' : 'En cm.';
  }
  async function conClaude() {
    b.disabled = true; b.textContent = 'Subiendo las fotos…'; const m = cs.map(([, i]) => metros(i, null)), nom = n.value.trim() || nombre, id = nuevoId();
    try {
      const primero = [org, ...orgs.filter((o) => o !== org)], fotos = await Promise.all(primero.map(paraClaude)), recorte = await alm.subeArchivo(await aBlob(r.canvas));
      const pedido = { nombre: nom, medidas: m, fotos, texto: [nota.value.trim() && 'Quien lo pide dice: ' + nota.value.trim(), d.texto].filter(Boolean).join('\n') }, w = m[0] || (m[2] ? m[2] * asp() : TIPOS[pista]?.m[0] || 1), tarea = await alm.pideMueble(pedido);
      const c = { id, nombre: nom, modo: 'recorte', archivo: recorte, mini: miniatura(r.canvas), m: [w, .02, m[2] || w / asp()].map((v) => +Math.min(12, v).toFixed(3)), url: d.url, precio: d.precio, fotos, pedido, tarea };
      if (!await meteCosa(c)) throw new Error('No se ha podido guardar.'); grupo = 'Mis cosas'; catalogo(); dlg.close(); ponCosa(c); vigila(); aviso('Claude ya está con él. Mientras tanto verás la foto en su sitio.');
    } catch (e) { aviso(e.message || 'No he podido pedírselo a Claude.'); b.disabled = false; modos(); }
  }
  cs[0][1].addEventListener('input', proporcion); cs[2][1].addEventListener('input', () => { if (modo === 'recorte' || modo === 'cuadro') cs[0][1].value = Math.max(1, Math.round(cs[2][1].value * asp())); }); tol.addEventListener('input', recalcula);
  const b = h('button', { className: 'primario', onclick: async () => { if (modo === 'claude') return conClaude(); const c = { nombre: n.value.trim() || nombre, modo, mini: miniatura(r.canvas), c1: col.value, url: d.url, precio: d.precio, m: cs.map(([, i], k) => metros(i, [1, .5, 1][k])) }; if (modo === 'cuadro') c.m[1] = .03; if (modo === 'recorte') c.m[1] = .02; if (modo === 'alfombra') c.m[2] = .015; if (modo === 'mueble') c.tipo = tipo; b.disabled = true; termina(c, modo === 'mueble' ? null : await aBlob(r.canvas), b); } }, 'Añadir a la casa');
  modos(); recalcula(); med(); pintaTira();
  dialogo(d.url ? 'De la tienda' : 'Nueva foto', null, null, h('div', {}, previa, tira, filaTol, h('label', { className: 'campo' }, 'Cómo ponerlo'), zona, filaTipo, h('label', { className: 'campo' }, 'Nombre', n), h('div', { className: 'medidas campo' }, cs.map(([l]) => l)), pistaMed, filaCol, filaNota, h('div', { className: 'pie' }, h('button', { onclick: () => dlg.close() }, 'Cancelar'), b)));
}

// ---------- papel pintado: descrito con palabras, o con una imagen ----------
const miniPapel = (p) => muestra({ t: 'mia', c: '#ffffff', p }, null, 96, 96, Math.max(p.w, p.h) / 100 * 1.2).toDataURL('image/webp', .8);
async function encargaPapel(c) {
  try { const t = await alm.pideMueble(c.pedido); if (!await cambiaBiblio((b) => { let x = b.papeles.find((y) => y.id === c.id); if (!x) b.papeles.push(x = { id: c.id, pedido: c.pedido }); x.tarea = t; delete x.error; })) throw new Error('No se ha podido guardar.'); vigila(); ficha(); return true; }
  catch (e) { aviso(e.message || 'No he podido pedírselo a Claude.'); return false; }
}
function dejaPapel(id) {                              // ya no se quiere: las paredes se quedan como están
  for (const a of Object.values(estado.paredes)) if (a.espera === id) delete a.espera; cambiaBiblio((b) => { b.papeles = b.papeles.filter((x) => x.id !== id); }); registra(); ficha();
}
function ponPapel(donde, mio) {
  let fs = []; const cl = ajustes.claude, t = h('textarea', { rows: 4, maxLength: 2000, placeholder: 'Por ejemplo: hojas grandes de helecho en verde salvia sobre fondo crema, estilo acuarela', 'aria-label': 'Cómo es el papel' }), [lw, w] = campoN('Ancho del dibujo (cm)', null, { max: 300 }), tira = h('div', { className: 'tira' }), fich = $('#fichero');
  destino = { que: 'papel', alTener: (n) => { fs = n.slice(0, 3); pon(); } }; fich.accept = 'image/*'; fich.multiple = true;
  const tal = h('button', { type: 'button', onclick: () => nuevoAcabado(fs, 'Papel pintado', { papel: 1, medidas: [metros(w, null)] }, mio) }, 'Usar la imagen tal cual');
  const b = cl && h('button', { className: 'primario', onclick: async () => {
    const idea = t.value.trim(); if (!idea && !fs.length) return t.focus(); b.disabled = true; b.textContent = 'Pidiéndolo…';
    try { const c = { id: nuevoId(), pedido: { que: 'papel', idea, ancho: metros(w, null), fotos: await Promise.all(fs.map(paraClaude)) } }; if (!await encargaPapel(c)) throw 0; for (const id of donde) estado.paredes[id] = { ...paredInicial(id, estado.comunes.fachada), ...estado.paredes[id], espera: c.id }; dlg.close(); registra(); ficha(); aviso('Claude ya está dibujando el papel.'); }
    catch (e) { if (e) aviso(e.message || 'No he podido pedírselo a Claude.'); b.disabled = false; b.textContent = 'Que lo dibuje Claude'; }
  } }, 'Que lo dibuje Claude');
  const elegir = h('button', { type: 'button', className: 'ancho', onclick: () => fich.click() });
  function pon() { tira.replaceChildren(...fs.map((f) => h('img', { src: miniatura(f, 200), alt: 'Imagen del papel' }))); tira.hidden = tal.hidden = !fs.length; elegir.textContent = fs.length ? 'Cambiar la imagen' : 'Subir una imagen'; tal.className = cl ? '' : 'primario'; }
  pon(); dialogo('Papel pintado', cl ? 'Cuéntame cómo es, sube una imagen o haz las dos cosas.' : 'Sube una imagen del papel.', null, h('div', {}, cl && h('label', { className: 'campo' }, 'Cómo es', t), elegir, tira, cl && h('div', { className: 'medidas campo' }, lw), cl && h('p', { className: 'sep' }, 'El ancho es lo que mide el dibujo antes de repetirse. Si lo dejas en blanco, lo decide Claude.'), h('div', { className: 'pie' }, h('button', { onclick: () => dlg.close() }, 'Cancelar'), tal, b))); if (cl) t.focus();
}

// ---------- patrones y baldosas propios ----------
let nPrevia = 0;
function nuevoAcabado(fs, nombre, d, alTener) {
  let img, clave, prop = true, esq, a = { t: 'mia', c: '#ffffff', p: { w: d.medidas?.[0] ? d.medidas[0] * 100 : 20, h: 20, jm: 2, jc: '#b9b6b0', col: 'recta', giro: 0 } }, que = d.papel ? 'patron' : 'baldosa'; if (d.papel) Object.assign(a.p, { w: d.medidas?.[0] ? d.medidas[0] * 100 : 53, jm: 0, papel: 1 });
  const tela = h('div'), zonaE = h('div'), n = h('input', { type: 'text', value: nombre, maxLength: 40 }), jc = h('input', { type: 'color', value: a.p.jc, oninput: () => { a.p.jc = jc.value; ve(); } }), N = (k, t) => { const i = h('input', { type: 'number', min: 0, max: 400, step: 'any', oninput: () => { const v = +i.value; if (!(v > 0 || (k === 'jm' && i.value !== ''))) return; a.p[k] = Math.min(400, v); if (k === 'h') prop = false; if (k === 'w' && prop) alto(); ve(); } }); return [h('label', {}, t, i), i]; };
  const W = N('w', 'Ancho (cm)'), H = N('h', 'Alto (cm)'), J = N('jm', 'Junta (mm)'), col = h('select', { onchange: () => { a.p.col = col.value; ve(); } }, Object.entries(COLOCACION).map(([k, t]) => h('option', { value: k }, t)));
  const alto = () => { a.p.h = +(a.p.w * img.height / img.width).toFixed(1); H[1].value = a.p.h; }, filaJ = h('label', { className: 'campo' }, 'Color de las juntas', jc), zona = h('div', { className: 'modos campo' });
  function ve() { a.p.img = clave; const m = Math.max(1, Math.min(6, Math.max(a.p.w, a.p.h) / 100 * 3.2)), c = muestra(a, null, 480, 360, m); c.className = 'tela'; tela.replaceChildren(c); filaJ.hidden = !(a.p.jm > 0); }
  function toma() { img = esq.saca(); imagenes.delete(clave); clave = 'previa:' + ++nPrevia; imagenes.set(clave, img); if (prop) alto(); ve(); }
  const usa = (f) => { esq = esquinas(f, toma); zonaE.replaceChildren(esq.el); toma(); };
  const modos = () => zona.replaceChildren(...[['baldosa', 'Una pieza', 'Una baldosa, un azulejo, una lama'], ['patron', 'Un patrón que se repite', 'Papel pintado, tela, mural']].map(([k, t, s]) => h('button', { type: 'button', 'aria-pressed': String(k === que), onclick: () => { que = k; a.p.jm = k === 'patron' ? 0 : 2; a.p.w = k === 'patron' ? 60 : 20; W[1].value = a.p.w; J[1].value = a.p.jm; prop = true; alto(); modos(); ve(); } }, t, h('small', {}, s))));
  const b = h('button', { className: 'primario', onclick: async () => {
    b.disabled = true; b.textContent = 'Guardando…';
    try { const id = await alm.subeArchivo(await aBlob(img, 'image/webp', .92)); imagenes.set(id, img); const p = { ...a.p, img: id }, mini = muestra(a, null, 96, 96, Math.max(a.p.w, a.p.h) / 100 * 2).toDataURL('image/webp', .8), m = { id: nuevoId(), nombre: n.value.trim() || nombre, mini, p, url: d.url }; if (!await cambiaBiblio((l) => { if (!l.acabados.some((x) => x.id === m.id)) l.acabados.unshift(structuredClone(m)); })) throw new Error('No se ha podido guardar.'); imagenes.delete(clave); dlg.close(); if (alTener) alTener(m); else ficha(); aviso('Guardado en tus patrones.'); }
    catch (e) { aviso(e.message || 'No se ha podido subir.'); b.disabled = false; b.textContent = 'Guardar y usar'; }
  } }, 'Guardar y usar');
  W[1].value = a.p.w; J[1].value = a.p.jm; usa(fs[0]); modos();
  zona.hidden = !!d.papel; J[0].hidden = !!d.papel;
  dialogo(d.papel ? 'Papel pintado' : 'Nuevo patrón o baldosa', d.papel ? 'Arrastra las esquinas hasta que encuadren el trozo que se repite. Al lado ves cómo queda en la pared.' : 'Arrastra las esquinas hasta que encuadren una sola pieza (o el trozo que se repite).', null, h('div', {}, h('div', { className: 'dos' }, zonaE, tela), fs.length > 1 && h('div', { className: 'tira' }, fs.map((f, i) => h('button', { type: 'button', 'aria-label': `Foto ${i + 1}`, onclick: () => { prop = true; usa(f); } }, h('img', { src: miniatura(f), alt: '' })))), zona,
    h('div', { className: 'medidas campo' }, W[0], H[0], J[0]), h('label', { className: 'campo' }, 'Colocación', col), filaJ, h('label', { className: 'campo' }, 'Nombre', n), h('div', { className: 'pie' }, h('button', { onclick: () => dlg.close() }, 'Cancelar'), b)));
}
conImagenes(async (id) => leeFoto(await alm.archivo(id)), (id) => { if (!id) return aviso('No he podido cargar uno de tus patrones.'); casa.pintar(estado); capaMuebles.children.forEach(viste); pinta(); });

// ---------- vistas y paseo ----------
const mira = { a: 0, b: 0, pl: 'b' }; let orbGuardada = null;
const camOrb = () => orbGuardada || { p: camara.position.toArray().map((n) => +n.toFixed(3)), o: orbita.target.toArray().map((n) => +n.toFixed(3)) };
const ancha = () => innerWidth > 820;
function encuadra() {                                 // centra la casa en el hueco que dejan los paneles
  const W = innerWidth, H = innerHeight; if (vista.andando) camara.clearViewOffset(); else camara.setViewOffset(W, H, ancha() ? -138 : 0, ancha() ? -10 : -20, W, H);
}
function centra() {                                   // como en el plano: el garaje a la izquierda y el salón a la derecha
  orbita.maxDistance = vista.hab === 'jardin' ? 140 : 50; if (vista.hab) {
    const r = habs[vista.hab], W = innerWidth, H = innerHeight, tumbada = CASA.tumbada && W > H, [[x0, x1], [z0, z1]] = [0, 1].map((i) => { const v = r.contorno.map((c) => c[i]); return [Math.min(...v) - .15, Math.max(...v) + .15]; });
    // se aleja hasta que la habitación entera, con sus paredes, cabe en el hueco que dejan los paneles
    const y = cota(r), arriba = $('#barra').getBoundingClientRect().bottom + 10, hueco = ancha() ? [296, W - 16, arriba, H - 70] : [8, W - 8, arriba, H - 76], d = tumbada ? [r.fuera ? .6 : -.6, .8, 0] : CASA.desde || [0, .85, .53], v = new THREE.Vector3(), alto = r.id === 'jardin' ? 1 : Math.min(vista.corte >= 3 ? 9 : vista.corte, plano.alto[r.planta]);
    for (let k = 3; k < (r.id === 'jardin' ? 135 : 30); k += .2) {
      orbita.target.set((x0 + x1) / 2, y + 1, (z0 + z1) / 2); camara.position.set(orbita.target.x + d[0] * k, orbita.target.y + d[1] * k, orbita.target.z + d[2] * k); orbita.update(); camara.updateMatrixWorld(); let a = 9e9, b = -9e9, c = 9e9, e = -9e9;
      for (const X of [x0, x1]) for (const Y of [y, y + alto]) for (const Z of [z0, z1]) { v.set(X, Y, Z).project(camara); const q = (v.x + 1) / 2 * W, w = (1 - v.y) / 2 * H; a = Math.min(a, q); b = Math.max(b, q); c = Math.min(c, w); e = Math.max(e, w); }
      if (a >= hueco[0] && b <= hueco[1] && c >= hueco[2] && e <= hueco[3]) break;
    }
    pinta(); return;
  }
  const e = vista.ver === 'todo', y = vista.ver === 'p' ? COTA.p : e ? 1.6 : 0, t = Math.tan(19 * Math.PI / 180) * 2, W = innerWidth, H = innerHeight, ancho = W > H, tumbada = CASA.tumbada && ancho;
  const [largo, corto] = CASA.tamano[e ? 'todo' : 'b'], k = ancho ? Math.max(largo * W / (W - (ancha() ? 300 : 20)) / camara.aspect, corto * H / (H - 150)) / t : Math.max(corto / camara.aspect, largo * H / (H - 190)) / t;
  orbita.target.set(tumbada ? .4 : 0, y, tumbada ? 0 : CASA.tumbada ? .5 : 0); const d = tumbada ? [-.5, .87, 0] : CASA.desde || [0, .9, .44];
  camara.position.set(orbita.target.x + d[0] * k, y + d[1] * k, orbita.target.z + d[2] * k); orbita.update(); pinta();
}
function aisla(id) {                                  // ver y tocar una sola habitación (o null: toda la casa)
  if (vista.andando) pasea(false); vista.hab = id || null; if (id) { vista.ver = habs[id].planta; ultima = id; }
  elige(null); barra(); visibles(); centra(); guardaVista(); if (id) aviso(`Solo ${habs[id].nombre}. Lo que cambies aquí no toca el resto de la casa.`);
}
function ver(v) {
  if (vista.hab) { vista.hab = null; if (!vista.andando) { vista.ver = v; elige(null); barra(); visibles(); centra(); guardaVista(); return; } orbGuardada = null; vista.ver = v; if (v !== 'todo') { const c = camara.position.clone(); camara.position.set(0, 0, 0); centra(); orbGuardada = { p: camara.position.toArray(), o: orbita.target.toArray() }; camara.position.copy(c); } else orbGuardada = { p: [0, 20, 0], o: [0, 0, 0] }; }
  if (vista.andando) { if (v === 'todo') return pasea(false, v); teletransporta(v); }
  else if (v !== vista.ver && (v === 'todo' || vista.ver === 'todo')) { vista.ver = v; centra(); }
  else { const y = v === 'p' ? COTA.p : 0, d = v === vista.ver ? 0 : y - (vista.ver === 'p' ? COTA.p : 0); orbita.target.y += d; camara.position.y += d; }
  vista.ver = v; barra(); visibles(); if (sel && sel.que !== 'mueble') elige(null); else marca(); guardaVista();
}
function barra() { document.querySelectorAll('#plantas button').forEach((b) => { const s = !sola() && b.dataset.v === (vista.andando ? mira.pl : vista.ver); b.className = s ? 'si' : ''; b.setAttribute('aria-pressed', String(s)); }); for (const [q, si] of [['#conFoto', conFoto()], ['#deNoche', vista.noche], ['#focos', vista.focos]]) $(q).setAttribute('aria-checked', String(si)); $('#focos').hidden = !vista.noche; $('#guardaFoto').hidden = !conFoto(); $('#pasear').setAttribute('aria-pressed', String(vista.andando)); $('#corte').value = vista.corte; $('#corte').disabled = vista.ver === 'todo'; $('#nombres').setAttribute('aria-pressed', String(vista.nombres)); $('#habitacion').value = vista.hab || ''; $('#habitacion').classList.toggle('si', !!vista.hab); $('#toda').hidden = !vista.hab || vista.andando; $('#vaciar').textContent = sola() ? 'Vaciar esta' : 'Vaciar'; }
$('#habitacion').append(h('option', { value: '' }, 'Toda la casa'), ...!CASA.plantas ? HABS.map((r) => h('option', { value: r.id }, r.nombre)) : [['b', 'Planta baja'], ['p', 'Primera'], ['f', 'Fuera']].map(([pl, t]) => h('optgroup', { label: t }, HABS.filter((r) => (r.fuera ? 'f' : r.planta) === pl).map((r) => h('option', { value: r.id }, r.nombre)))));
$('#habitacion').onchange = (e) => { aisla(e.target.value); e.target.blur(); }; $('#toda').onclick = () => aisla(null);
document.querySelectorAll('#plantas button').forEach((b) => { b.onclick = () => ver(b.dataset.v); });
$('#corte').oninput = (e) => { vista.corte = +e.target.value; visibles(); marca(); guardaVista(); };
$('#nombres').onclick = () => { vista.nombres = !vista.nombres; barra(); pinta(); guardaVista(); };
$('#centrar').onclick = () => { centra(); guardaVista(); };
orbita.addEventListener('end', () => guardaVista());
function mirar() { camara.rotation.order = 'YXZ'; camara.rotation.set(mira.b, mira.a, 0); pinta(); }
function teletransporta(pl) { mira.pl = pl; const [x, z, a] = CASA.entrada[pl]; camara.position.set(x, COTA[pl] + 1.6, z); if (vista.hab && habs[vista.hab].planta === pl) { const [q, w] = centroHab(habs[vista.hab]); 
    const altos = estado.items.filter((i) => i.planta === pl && mallas.get(i.id)).map((i) => new THREE.Box3().setFromObject(mallas.get(i.id).g).expandByScalar(.35));      // que los ojos no caigan dentro de una lámpara o un armario
    busca: for (let d = 0; d < 2; d += .25) for (let k = 0; k < 12; k++) { const x = q + d * Math.cos(k * Math.PI / 6), z = w + d * Math.sin(k * Math.PI / 6), v = new THREE.Vector3(x, cotaEn(pl, x, z) + 1.6, z); if (libre(pl, x, z) && habEn(pl, x, z)?.id === vista.hab && !altos.some((b) => b.containsPoint(v))) { camara.position.copy(v); break busca; } } } mira.a = { porche: -2.3, jardin: 1.65 }[vista.hab] ?? a; mira.b = -.08; mirar(); }
function pasea(si, v, sitio) {
  sinProbar(); dice(''); vista.andando = si; document.body.classList.toggle('andando', si); $('#mando').hidden = !si || !movil; orbita.enabled = !si;
  if (si) { orbGuardada = camOrb(); camara.fov = innerWidth < innerHeight ? 82 : 66; if (sitio) { mira.pl = sitio.r.planta; mira.a = sitio.a; mira.b = -.08; camara.position.set(sitio.x, cotaEn(mira.pl, sitio.x, sitio.z) + 1.6, sitio.z); mirar(); } else teletransporta(vista.ver === 'p' ? 'p' : 'b'); aviso((sitio ? `${sitio.r.nombre}. ` : '') + (movil ? 'Desliza para mirar y usa el mando para andar.' : 'Arrastra para mirar. Anda con las flechas o W A S D.')); }
  else { camara.fov = 38; const o = orbGuardada; orbGuardada = null; camara.position.fromArray(o.p); orbita.target.fromArray(o.o); orbita.update(); if (v) { vista.ver = v; centra(); } }
  encuadra(); camara.updateProjectionMatrix(); elige(null); barra(); visibles(); 
}
$('#pasear').onclick = () => { recoge(); pasea(!vista.andando); };
function libre(pl, x, z) {
  const R = .18; for (const [a, b] of [[0, 0], [R, 0], [-R, 0], [0, R], [0, -R]]) {
    const X = x + a, Z = z + b, P = plano.plantas[pl]; if (!dentro(P.casco, X, Z) && !habEn(pl, X, Z)?.fuera || P.muros.some((m) => dentro(m, X, Z))) return false; if (pl === 'b' && (plano.estorbos.some((e) => X > e[0] && X < e[2] && Z > e[1] && Z < e[3]) || estado.comunes.plantas !== 'no' && TRONCOS.some((t) => Math.hypot(t[0] - X, t[1] - Z) < t[2]))) return false;
    if (P.huecos.some((q) => (q.tipo === 'ventana' || q.tipo === 'garaje') && X > q.a[0] && X < q.b[0] && Z > q.a[1] && Z < q.b[1])) return false;
    if ((pl === 'p' ? ['vacio', 'escalera-p'] : ['escalera-b']).some((i) => habs[i] && dentro(habs[i].contorno, X, Z))) return false;
  } return true;
}
// el muñequito: se arrastra desde la barra hasta una habitación (o se toca, y luego la habitación) y el paseo empieza ahí
let poniendo = false, llevado = null, zona = null;
function sitioEn(x, y) {                              // qué habitación se ve en ese punto y el hueco libre más cercano
  const t = toca(x, y); if (!t) return null;
  const r = t.que === 'mueble' ? habDe(item(t.id)) : t.que === 'pared' ? habDePano(t.id) : habEn(t.planta, t.punto.x, t.punto.z); if (!r || !HABS.includes(r)) return null;
  const estorba = estado.items.filter((i) => i.planta === r.planta && !esPared(i) && !esTecho(i) && i.h > .1), hueco = (a, b) => estorba.every((i) => { const [mx, mz] = medio(i); return Math.abs(a - i.x) > mx + .25 || Math.abs(b - i.z) > mz + .25; });
  const xs = r.contorno.map((c) => c[0]), zs = r.contorno.map((c) => c[1]); let m = null, d = 1e9;
  for (const [a, b] of [[t.punto.x, t.punto.z]].concat(...Array.from({ length: Math.ceil((Math.max(...xs) - Math.min(...xs)) / .15) }, (_, i) => Array.from({ length: Math.ceil((Math.max(...zs) - Math.min(...zs)) / .15) }, (_, j) => [Math.min(...xs) + i * .15, Math.min(...zs) + j * .15])))) {
    const q = Math.hypot(a - t.punto.x, b - t.punto.z); if (q >= d || !dentro(r.contorno, a, b) || !libre(r.planta, a, b)) continue; const k = q + (hueco(a, b) ? 0 : 50); if (k < d) { d = k; m = [a, b]; }
  }
  if (!m) return null;
  // y mira hacia donde más habitación se ve, sin un armario delante
  const altos = estado.items.filter((i) => i.planta === r.planta && i.h > 1.2 && !esPared(i) && !esTecho(i)), tapa = (a, b) => altos.some((i) => { const [mx, mz] = medio(i); return Math.abs(a - i.x) < mx && Math.abs(b - i.z) < mz; });
  const lejos = Array.from({ length: 36 }, (_, k) => { const w = k * Math.PI / 18; let l = 0; for (; l < 12; l += .1) { const a = m[0] - Math.sin(w) * l, b = m[1] - Math.cos(w) * l; if (!dentro(r.contorno, a, b) || tapa(a, b)) break; } return l; });
  const luz = plano.plantas[r.planta].huecos.filter((q) => q.tipo === 'ventana').map((q) => [(q.a[0] + q.b[0]) / 2, (q.a[1] + q.b[1]) / 2]).filter(([a, b]) => aBorde(r.contorno, a, b) < .4).map(([a, b]) => Math.atan2(m[0] - a, m[1] - b));      // mejor con una ventana delante
  const abierto = lejos.map((_, k) => [-3, -2, -1, 0, 1, 2, 3].reduce((s, j) => s + Math.min(6, lejos[(k + j + 36) % 36]), 0) + (luz.some((w) => Math.cos(w - k * Math.PI / 18) > .93) ? 9 : 0)), a = abierto.indexOf(Math.max(...abierto)) * Math.PI / 18;
  return { r, x: m[0], z: m[1], a };
}
function ensena(x, y) {
  if (!llevado) { llevado = h('div', { id: 'llevado' }, h('span'), $('#muneco svg').cloneNode(true)); document.body.append(llevado); }
  const encima = document.elementFromPoint(x, y), s = encima === lienzo ? sitioEn(x, y) : null; llevado.className = s ? '' : 'no'; llevado.firstChild.textContent = s ? s.r.nombre : 'Suéltame en una habitación'; llevado.style.transform = `translate(${x}px,${y}px) translate(-50%,-100%)`;
  if (zona?.userData.r !== s?.r) {
    if (zona) { escena.remove(zona); zona.geometry.dispose(); zona.material.dispose(); zona = null; }
    if (s) { zona = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(s.r.contorno.map(([a, b]) => new THREE.Vector2(a, -b)))), new THREE.MeshBasicMaterial({ color: '#2347d9', transparent: true, opacity: .32, depthWrite: false, side: THREE.DoubleSide, toneMapped: false })); zona.rotation.x = -Math.PI / 2; zona.position.y = cota(s.r) + .015; zona.userData.r = s.r; escena.add(zona); }
    pinta();
  }
  const b = encima?.closest?.('#plantas button'); if (b && b.dataset.v !== 'todo' && b.dataset.v !== vista.ver) ver(b.dataset.v);      // pasar por «Primera» cambia de planta sin soltarlo
  return s;
}
function quitaLlevado() { llevado?.remove(); llevado = null; if (zona) { escena.remove(zona); zona.geometry.dispose(); zona.material.dispose(); zona = null; pinta(); } }
function recoge() { poniendo = false; $('#muneco').setAttribute('aria-pressed', 'false'); quitaLlevado(); }
function suelta(x, y) { const s = ensena(x, y); if (!s) { quitaLlevado(); return aviso('Ahí no se puede empezar. Elige una habitación.'); } recoge(); pasea(true, null, s); }
{ const m = $('#muneco'); let de = null, va = false;
  m.addEventListener('pointerdown', (e) => { if (e.button || de) return; de = e; va = false; m.setPointerCapture(e.pointerId); });
  m.addEventListener('pointermove', (e) => { if (e.pointerId !== de?.pointerId) return; if (!va) { if (Math.hypot(e.clientX - de.clientX, e.clientY - de.clientY) < 6) return; va = true; recoge(); plano3D(); } ensena(e.clientX, e.clientY); });
  m.addEventListener('pointerup', (e) => { if (e.pointerId !== de?.pointerId) return; de = null; if (va) { suelta(e.clientX, e.clientY); m.dataset.va = 1; setTimeout(() => delete m.dataset.va); } });
  m.addEventListener('pointercancel', () => { de = null; recoge(); });
  m.onclick = () => { if (m.dataset.va) return; if (poniendo) return recoge(); plano3D(); poniendo = true; m.setAttribute('aria-pressed', 'true'); aviso('Toca la habitación donde quieras empezar el paseo.'); };
}
function plano3D() { elige(null); document.body.classList.remove('catalogo'); if (vista.andando) pasea(false); if (vista.ver === 'todo') ver('b'); }      // para elegir hay que ver una planta por dentro
const teclas = new Set(), palo = { x: 0, y: 0 };
function anda(dt) {
  let f = -palo.y, l = palo.x; const t = (...k) => k.some((q) => teclas.has(q));
  if (t('w', 'arrowup')) f = 1; if (t('s', 'arrowdown')) f = -1; if (t('a', 'arrowleft')) l = -1; if (t('d', 'arrowright')) l = 1; if (!f && !l) return;
  const v = 2.2 * dt, dx = (-Math.sin(mira.a) * f + Math.cos(mira.a) * l) * v, dz = (-Math.cos(mira.a) * f - Math.sin(mira.a) * l) * v, p = camara.position;
  if (libre(mira.pl, p.x + dx, p.z)) p.x += dx; if (libre(mira.pl, p.x, p.z + dz)) p.z += dz; const y = cotaEn(mira.pl, p.x, p.z) + 1.6; p.y += (y - p.y) * Math.min(1, dt * 9); pinta();      // baja o sube el peldaño poco a poco
}
{ const m = $('#mando'), i = m.firstElementChild; const mv = (e) => { const r = m.getBoundingClientRect(); let x = (e.clientX - r.left) / 56 - 1, y = (e.clientY - r.top) / 56 - 1; const k = Math.hypot(x, y); if (k > 1) { x /= k; y /= k; } palo.x = x; palo.y = y; i.style.transform = `translate(${x * 34}px,${y * 34}px)`; };
  const fin = () => { palo.x = palo.y = 0; i.style.transform = ''; }; m.addEventListener('pointerdown', (e) => { m.setPointerCapture(e.pointerId); mv(e); }); m.addEventListener('pointermove', (e) => { if (m.hasPointerCapture(e.pointerId)) mv(e); }); m.addEventListener('pointerup', fin); m.addEventListener('pointercancel', fin); }

addEventListener('keydown', (e) => {
  if (dlg.open || e.target.matches('input,select,textarea')) return; const k = e.key.toLowerCase();
  if ((e.ctrlKey || e.metaKey) && (k === 'z' || k === 'y')) { e.preventDefault(); if (k === 'y' || e.shiftKey) va(futuro, pasado); else va(pasado, futuro); return; }
  if ((e.ctrlKey || e.metaKey) && k === 'd' && sel?.que === 'mueble') { e.preventDefault(); return duplica(); }
  if (e.ctrlKey || e.metaKey) return;
  if (vista.andando && ['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) { teclas.add(k); e.preventDefault(); return; }
  const it = sel?.que === 'mueble' ? item(sel.id) : null;
  if (k === 'escape') return poniendo ? recoge() : sel ? elige(null) : vista.andando ? pasea(false) : vista.hab && aisla(null);
  if (!it) return;
  if (k === 'delete' || k === 'backspace') { e.preventDefault(); borra(); } else if (k === 'r' || k === 'e') { gira(e.shiftKey ? 15 : -90); ficha(); } else if (k === 'q') { gira(90); ficha(); }
  else if (k.startsWith('arrow') && !it.fijo && !esPared(it)) { e.preventDefault(); const s = e.shiftKey ? .1 : .01, x = +(it.x + (k === 'arrowright' ? s : k === 'arrowleft' ? -s : 0)).toFixed(3), z = +(it.z + (k === 'arrowdown' ? s : k === 'arrowup' ? -s : 0)).toFixed(3); if (!cabeEn(it, x, z)) return; it.x = x; it.z = z; coloca(it); marca(); registra(); pinta(true); }
});
addEventListener('keyup', (e) => teclas.delete(e.key.toLowerCase())); addEventListener('blur', () => teclas.clear());
$('#deshacer').onclick = () => va(pasado, futuro); $('#rehacer').onclick = () => va(futuro, pasado);
$('#abrirCatalogo').onclick = () => { elige(null); document.body.classList.toggle('catalogo'); };
lienzo.addEventListener('pointerdown', () => document.body.classList.remove('catalogo'));

// ---------- la foto realista, en el plano o paseando ----------
let foto3 = null, quieto = 0, firmaF = '', opacF = 0, hechasF = 0, ocupadoF = false, vistaF = 0; const MAXF = movil ? 260 : 700, PUNTOS = movil ? 420000 : 1100000;
const nota = (k, v) => { try { return v === undefined ? localStorage.getItem(k) : localStorage.setItem(k, v); } catch { return null; } };
const claveFoto = () => vista.andando ? NOTA : NOTAP, quiere = { [NOTA]: nota(NOTA) !== 'no' && nota(NOTA) !== 'probando', [NOTAP]: nota(NOTAP) === 'si' };      // «probando»: la última vez se quedó a medias (aparato sin fuerza)
function conFoto(v) { if (v !== undefined) { quiere[claveFoto()] = v; nota(claveFoto(), v ? 'si' : 'no'); } return quiere[claveFoto()]; }
const dice = (x, lista3) => { $('#estadoFoto').textContent = conFoto() ? x : ''; $('#guardaFoto').disabled = !lista3; };
$('#conFoto').onclick = () => { conFoto(!conFoto()); barra(); dice(''); pinta(); };
$('#deNoche').onclick = () => { vista.noche = !vista.noche; barra(); visibles(); guardaVista(); }; $('#focos').onclick = () => { vista.focos = !vista.focos; barra(); visibles(); guardaVista(); };
// si se sale a tiempo no es que el aparato no pueda: solo queda «probando» si la página se cae
const sinProbar = () => { for (const k in quiere) if (nota(k) === 'probando') nota(k, 'si'); }; addEventListener('pagehide', sinProbar);
function revela(dt) {
  quieto += dt; if (quieto < .3 || ocupadoF) return;
  const { version, ...e } = estado, a = vista.andando, firma = JSON.stringify([e, cambiosFoto, a, vista.noche, vista.focos, !a && [vista.ver, vista.hab, vista.corte]]);
  if (!foto3 || firma !== firmaF) {                   // la casa ha cambiado: se prepara otra vez
    ocupadoF = true; dice('Preparando la foto…'); requestAnimationFrame(() => setTimeout(() => {
      try {
        if (!conFoto() || vista.andando !== a) return; if (nota(claveFoto()) !== 'si') nota(claveFoto(), 'probando');
        foto3 ||= Object.assign(new Foto(render), { ligero: movil }); foto3.e?.userData.libera(); casa.raiz.updateMatrixWorld(true); capaMuebles.updateMatrixWorld(true);
        const ls = vista.noche ? lucesFoto(luces()) : null; foto3.escena(escenaFoto(casa, capaMuebles, (o) => { for (; o; o = o.parent) if (o.userData.pick === 'mueble') return item(o.userData.id); }, { plano: !a, luces: ls, giro: a ? 0 : GIRO }), camara, { luces: ls, plano: !a }); foto3.mueve(camara, llega); firmaF = firma; opacF = 0; hechasF = 0; vistaF = 1;
      } catch (x) { console.warn(x); conFoto(false); barra(); aviso('Este aparato no puede hacer la foto realista.'); } finally { ocupadoF = false; }
    }, 30)); return;
  }
  if (quieto - dt < .3 && !vistaF) { foto3.mueve(camara, llega); opacF = 0; hechasF = 0; } vistaF = 0;
  if (hechasF >= MAXF) return;
  foto3.ritmo(dt, PUNTOS); const n = foto3.avanza(camara); if (foto3.compilando) return dice('Preparando la foto…');
  if (n >= 1 && nota(claveFoto()) === 'probando') nota(claveFoto(), 'si');
  dice(n >= MAXF ? 'Foto lista' : `Revelando la foto… ${Math.min(99, Math.round(100 * Math.sqrt(n / MAXF)))} %`, n >= 8);
  if (n < 4) return; const cada = n < 30 ? 1 : n < 120 ? 5 : 20; if (opacF >= 1 && Math.floor(n / cada) === Math.floor(hechasF / cada) && n < MAXF) return;
  opacF = Math.min(1, opacF + dt / .5); hechasF = n; dibujaFoto();
}
// en el plano el sol da desde el mismo lado que en la vista rápida; y solo se calculan las luces que pueden llegar a verse
const GIRO = Math.atan2(6.5, 9) - Math.atan2(5, -11);
function llega(l) {
  if (vista.andando) { const c = camara.position, pl = c.y > COTA.p - .2 ? 'p' : 'b'; return (l.planta === pl || l.sala === 'salon') && Math.hypot(l.x - c.x, l.z - c.z) < 9; }
  const s = sola(); return s ? salaDe(l.sala) === salaDe(s) : vista.ver === 'todo' || l.planta === vista.ver || l.sala === 'salon' && vista.ver === 'p';
}
function dibujaFoto() {
  if (opacF < 1) render.render(escena, camara); foto3.dibuja(opacF);
  if (marco.visible) { const a = render.autoClear; render.autoClear = false; soloMarco.add(marco); render.render(soloMarco, camara); escena.add(marco); render.autoClear = a; }
}
const soloMarco = new THREE.Scene();
$('#guardaFoto').onclick = () => {
  if (!foto3 || !hechasF) return; foto3.dibuja(1); lienzo.toBlob((b) => { const a = h('a', { href: URL.createObjectURL(b), download: `${CASA.id}-${new Date().toISOString().slice(0, 16).replace(/[T:]/g, '-')}.jpg` }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); }, 'image/jpeg', .94);
};

// ---------- rótulos ----------
const rotulos = HABS.map((r) => {
  const e = h('div', {}, r.nombre, h('small', {}, r.area.toFixed(1).replace('.', ',') + ' m²')); $('#rotulos').append(e); const [x, z] = centroHab(r);
  return { e, r, p: new THREE.Vector3(x, cota(r) + .1, z) };
});
function pintaRotulos() {
  const v = new THREE.Vector3(); for (const { e, r, p } of rotulos) {
    const si = vista.nombres && !vista.andando && (vista.hab ? r.id === vista.hab : r.planta === vista.ver); e.hidden = !si; if (!si) continue;
    v.copy(p).project(camara); e.style.transform = `translate(${(v.x + 1) / 2 * innerWidth}px,${(1 - v.y) / 2 * innerHeight}px) translate(-50%,-50%)`;
  }
}

// ---------- arranque ----------
function tamano() { render.setSize(innerWidth, innerHeight, false); camara.aspect = innerWidth / innerHeight; encuadra(); camara.updateProjectionMatrix(); marco.material.resolution.set(innerWidth, innerHeight); pinta(); }
addEventListener('resize', tamano); tamano();
let antes = 0;
function bucle(t) { requestAnimationFrame(bucle); const real = (t - antes) / 1000, dt = Math.min(.05, real); antes = t; if (vista.andando) anda(dt); else orbita.update(); if (sucio) { sucio = false; quieto = vistaF = 0; alumbra(luces()); render.render(escena, camara); pintaRotulos(); if (conFoto()) dice(''); } else if (conFoto() && !gesto && lista) revela(real); }
(async () => {
  try {
    alm = await abrirAlmacen(); const [d, b, v, a] = await Promise.all([alm.lee('actual'), alm.lee('biblioteca'), alm.lee('vista'), alm.ajustes().catch(() => ({}))]);
    ajustes = a; biblioteca = enteraB(b); estado = d ? alDia({ ...vacio(), ...d.estado }) : inicial(); const listos = resuelve();
    if (v) vista = { hab: HABS.some((r) => r.id === v.hab && r.planta === v.ver) ? v.hab : null, ver: v.ver, corte: v.corte === 2.7 ? 3 : v.corte, nombres: v.nombres, andando: false, noche: !!v.noche, focos: v.focos !== false };
    foto = JSON.stringify(estado); aplica(); barra(); botones(); catalogo();
    if (v?.cam) { camara.position.fromArray(v.cam); orbita.target.fromArray(v.obj); orbita.update(); } else centra();
    lista = true; if (listos) guarda(); vigila(); ponGuardado(alm.soloMemoria ? 'Sin guardar en este navegador' : d ? 'Guardado' : '', alm.soloMemoria);
  } catch (e) { console.error(e); dialogo('No he podido abrir la casa', e.message || 'Comprueba la conexión y vuelve a intentarlo.', [['Reintentar', () => location.reload(), 'primario']]); }
  requestAnimationFrame(bucle);
})();
