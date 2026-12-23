import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { LineSegments2 } from 'three/addons/lines/LineSegments2.js';
import { LineSegmentsGeometry } from 'three/addons/lines/LineSegmentsGeometry.js';
import { LineMaterial } from 'three/addons/lines/LineMaterial.js';
import { crearCasa, plano, habs, habDePano, COTA, BLANCO, sueloInicial } from './casa.js';
import { SUELOS, PAREDES } from './acabados.js';
import { TIPOS, construir, nuevo, obra, delPlano } from './muebles.js';
import { abrirAlmacen, Conflicto, SinSesion } from './almacen.js';
import { construirPropio, leeModelo, leeFoto, recorta, aBlob, miniatura, extension, EXT_MODELO } from './propios.js';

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
const escena = new THREE.Scene(); escena.background = new THREE.Color('#e6eaee'); escena.fog = new THREE.Fog('#e6eaee', 28, 42);
const pm = new THREE.PMREMGenerator(render); escena.environment = pm.fromScene(new RoomEnvironment(), .04).texture; escena.environmentIntensity = .5;
const cielo = new THREE.HemisphereLight('#ffffff', '#e6e2dc', .62); escena.add(cielo);
const sol = new THREE.DirectionalLight('#fffaf2', 1.45); sol.castShadow = true; sol.shadow.mapSize.setScalar(movil ? 2048 : 4096);
Object.assign(sol.shadow.camera, { left: -11, right: 11, top: 12, bottom: -12, near: 1, far: 40 }); sol.shadow.bias = -.0004; sol.shadow.normalBias = .02; sol.shadow.radius = 3; escena.add(sol);
const camara = new THREE.PerspectiveCamera(38, 1, .05, 120), orbita = new OrbitControls(camara, lienzo);
Object.assign(orbita, { enableDamping: true, dampingFactor: .12, maxPolarAngle: Math.PI * .49, minDistance: 2, maxDistance: 32, screenSpacePanning: false, zoomToCursor: true });
const casa = crearCasa(); escena.add(casa.raiz);
const capaMuebles = new THREE.Group(); escena.add(capaMuebles);
let sucio = true; const pinta = (sombras) => { sucio = true; if (sombras) render.shadowMap.needsUpdate = true; };
orbita.addEventListener('change', () => pinta());

// ---------- estado ----------
const vacio = () => ({ v: 1, paredes: {}, suelos: {}, techos: {}, comunes: {}, cerradas: [], items: [] });
const inicial = () => ({ ...vacio(), items: [...obra(), ...delPlano()] });
let estado = vacio(), biblioteca = { cosas: [] }, alm, lista = false;
let vista = { ver: 'b', corte: 2.7, nombres: true, andando: false };
let sel = null;                                      // { que:'pared'|'suelo'|…|'mueble', id }
const pasado = [], futuro = []; let foto = '';
const mallas = new Map();                            // id -> { g, clave }

function registra() {                                // apunta el cambio para deshacer y guarda
  const s = JSON.stringify(estado); if (s === foto) return;
  pasado.push(foto); if (pasado.length > 80) pasado.shift(); futuro.length = 0; foto = s; botones(); guarda();
}
function va(de, a) { if (!de.length) return; a.push(foto); foto = de.pop(); estado = JSON.parse(foto); if (sel?.que === 'mueble' && !item(sel.id)) sel = null; aplica(); botones(); guarda(); }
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
  try { await alm.escribe('actual', { estado }, o); ponGuardado(alm.soloMemoria ? 'Sin guardar en este navegador' : 'Guardado', alm.soloMemoria); }
  catch (e) {
    pendiente = true;
    if (e instanceof Conflicto) conflicto();
    else if (e instanceof SinSesion) { ponGuardado('Sesión caducada', true); dialogo('Tu sesión ha caducado', 'Entra otra vez para seguir. Lo que ya ponía «Guardado» está a salvo; el último cambio puede que no.', [['Entrar', () => location.reload(), 'primario']]); }
    else { ponGuardado('No se ha guardado. Reintentando…', true); clearTimeout(tG); tG = setTimeout(guardaYa, 5000); }
  }
  guardando = false; if (otra) { otra = false; guarda(50); }
}
function conflicto() {
  ponGuardado('Hay cambios de otro dispositivo', true);
  dialogo('La casa ha cambiado en otro dispositivo', 'Alguien ha guardado cambios desde otro sitio mientras tenías esto abierto.', [
    ['Quedarme con lo que veo aquí', () => guardaYa({ forzar: true })], ['Cargar lo más reciente', () => { pendiente = false; location.reload(); }, 'primario']]);
}
document.addEventListener('visibilitychange', async () => {
  if (!lista) return;
  if (document.visibilityState === 'hidden') { if (tV) vistaYa({ alSalir: true }); if (pendiente) { clearTimeout(tG); guardaYa({ alSalir: true }); } return; }
  if (pendiente || guardando || gesto || dlg.open) return;        // al volver, trae lo que se haya cambiado en otro sitio
  try { const d = await alm.relee('actual'); if (d?.nuevo && !pendiente && !guardando && !gesto) { d.acepta(); estado = { ...vacio(), ...d.datos.estado }; foto = JSON.stringify(estado); pasado.length = futuro.length = 0; if (sel?.que === 'mueble' && !item(sel.id)) sel = null; aplica(); botones(); aviso('He cargado los últimos cambios.'); } } catch { /* sin conexión: se queda como está */ }
});
addEventListener('beforeunload', (e) => { if (pendiente || guardando) e.preventDefault(); });

// ---------- pintar el estado en la escena ----------
function aplica() {
  casa.pintar(estado); sincroniza(); marca(); ficha(); pinta(true);
}
const claveDe = ({ id, x, y, z, rot, planta, fijo, obra: o, nombre, ...r }) => JSON.stringify(r);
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
        construirPropio(it, alm).then((g) => { if (m.clave !== k) return; m.g.clear(); m.g.add(g); marca(); pinta(true); }).catch(() => aviso(`No he podido cargar «${it.nombre}».`));
      } else { m.g.traverse((o) => o.geometry?.dispose()); m.g.clear(); m.g.add(construir(it)); }
    }
    coloca(it);
  }
  visibles();
}
const bulto = (it) => { const o = new THREE.Mesh(new THREE.BoxGeometry(it.w, it.h, it.d), new THREE.MeshStandardMaterial({ color: '#c8d0dc', transparent: true, opacity: .5 })); o.position.y = it.h / 2; return o; };
function coloca(it) { const g = mallas.get(it.id)?.g; if (!g) return; g.position.set(it.x, COTA[it.planta] + it.y, it.z); g.rotation.y = it.rot * Math.PI / 180; }

const enSalon = (x, z) => x < 1.5 && z > .6;
function visibles() {
  const a = vista.andando, v = a ? 'todo' : vista.ver, { b, p } = casa.plantas;
  p.raiz.visible = v !== 'b'; b.raiz.visible = true;
  for (const [id, g] of Object.entries(b.habs)) g.visible = v !== 'p' || id === 'salon';
  for (const g of b.huecos.children) g.visible = v !== 'p' || enSalon(g.position.x, g.position.z);
  b.cortes.visible = v === 'b'; p.cortes.visible = v !== 'b' && !a;
  b.fachada.visible = p.fachada.visible = v === 'todo'; b.techos.visible = p.techos.visible = a;
  escena.fog.far = a ? 60 : 48; escena.fog.near = 34;
  // desde arriba el sol viene del lado de la cámara; paseando entra por los ventanales
  if (a) sol.position.set(9, 13, 6); else sol.position.set(-11, 13, 5); cielo.intensity = a ? 1.5 : 1.15;
  casa.sombras(a);
  casa.altura('b', a || v !== 'b' ? 9 : vista.corte); casa.altura('p', a || v !== 'p' ? 9 : vista.corte);
  for (const it of estado.items) { const m = mallas.get(it.id); if (m) m.g.visible = it.planta === 'p' ? v !== 'b' : v !== 'p' || enSalon(it.x, it.z); }
  pinta(true);
}

// ---------- marco de lo seleccionado ----------
const marco = new LineSegments2(new LineSegmentsGeometry(), new LineMaterial({ color: '#2347d9', linewidth: 3, depthTest: false, transparent: true })); marco.renderOrder = 9; marco.frustumCulled = false; escena.add(marco);
function marca() {
  const s = []; const seg = (a, b) => s.push(...a, ...b);
  if (sel?.que === 'pared') {
    const p = habDePano(sel.id).panos.find((q) => q.id === sel.id), c = COTA[habDePano(sel.id).planta], pl = habDePano(sel.id).planta;
    const y0 = c + (p.y0 || 0) + .01, y1 = c + Math.min(p.alto || plano.alto[pl], casa.alturas[pl]) - .01, P = (q, y) => [q[0] + p.n[0] * .01, y, q[1] + p.n[1] * .01];
    seg(P(p.a, y0), P(p.b, y0)); seg(P(p.b, y0), P(p.b, y1)); seg(P(p.b, y1), P(p.a, y1)); seg(P(p.a, y1), P(p.a, y0));
  } else if (sel?.que === 'suelo' || sel?.que === 'techo') {
    const r = habs[sel.id], y = COTA[r.planta] + (sel.que === 'techo' ? plano.alto[r.planta] - .01 : .02);
    r.contorno.forEach((q, i) => { const n = r.contorno[(i + 1) % r.contorno.length]; seg([q[0], y, q[1]], [n[0], y, n[1]]); });
  } else if (sel?.que === 'mueble') {
    const it = item(sel.id); if (it) {
      const a = it.rot * Math.PI / 180, W = it.w / 2 + .02, D = it.d / 2 + .02, y = COTA[it.planta] + it.y + .015, H = y + it.h;
      const P = (x, z, yy) => [it.x + x * Math.cos(a) + z * Math.sin(a), yy, it.z - x * Math.sin(a) + z * Math.cos(a)];
      const e = [[-W, -D], [W, -D], [W, D], [-W, D]];
      e.forEach((q, i) => { const n = e[(i + 1) % 4]; seg(P(...q, y), P(...n, y)); seg(P(...q, H), P(...n, H)); seg(P(...q, y), P(...q, H)); });
    }
  }
  marco.visible = s.length > 0;
  if (s.length) { marco.geometry.dispose(); marco.geometry = new LineSegmentsGeometry().setPositions(s); }
  pinta();
}
function elige(s) { sel = s; const de = s && (s.que === 'pared' ? habDePano(s.id) : s.que === 'suelo' ? habs[s.id] : s.que === 'mueble' && item(s.id) ? habEn(item(s.id).planta, item(s.id).x, item(s.id).z) : null); if (de) ultima = de.id === 'vacio' ? 'salon' : de.id; if (s) document.body.classList.remove('catalogo'); marca(); ficha(); }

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
  const it = t?.que === 'mueble' ? item(t.id) : null;
  if (it && !it.fijo && (e.pointerType === 'mouse' || sel?.id === it.id)) {
    const pl = new THREE.Plane(new THREE.Vector3(0, 1, 0), -t.punto.y);
    gesto.it = it; gesto.plano = pl; gesto.dx = it.x - t.punto.x; gesto.dz = it.z - t.punto.z; gesto.dy = t.punto.y - COTA[it.planta] - it.y; orbita.enabled = false;
  }
}, true);
lienzo.addEventListener('pointermove', (e) => {
  if (!gesto) { if (e.pointerType === 'mouse' && !e.buttons) { const t = toca(e.clientX, e.clientY); lienzo.style.cursor = t?.que === 'mueble' && !item(t.id)?.fijo ? 'grab' : t ? 'pointer' : ''; } return; }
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
  if (g.mueve) sueltaMueble(); else if (e.type === 'pointerup') elige(g.t ? { que: g.t.que, id: g.t.id } : null);
  gesto = null; orbita.enabled = !vista.andando; lienzo.style.cursor = '';
}
lienzo.addEventListener('pointerup', finGesto); lienzo.addEventListener('pointercancel', finGesto);

const esPared = (it) => it.tipo === 'propio' ? it.modo === 'cuadro' : !!TIPOS[it.tipo].pared;
const esTecho = (it) => !!TIPOS[it.tipo]?.techo;
const medio = (it) => { const a = it.rot * Math.PI / 180, c = Math.abs(Math.cos(a)), s = Math.abs(Math.sin(a)); return [(it.w * c + it.d * s) / 2, (it.w * s + it.d * c) / 2]; };
function mueveMueble(e) {
  const it = gesto.it;
  if (esPared(it)) { const t = toca(e.clientX, e.clientY, (u) => u.pick === 'pared'); if (t) pega(it, t.id, t.punto, t.punto.y - COTA[habDePano(t.id).planta] - gesto.dy); }
  else {
    apunta(e.clientX, e.clientY); const p = rayo.ray.intersectPlane(gesto.plano, new THREE.Vector3()); if (!p) return;
    let x = p.x + gesto.dx, z = p.z + gesto.dz;
    const r = Math.hypot(x, z); if (r > 16) { x *= 16 / r; z *= 16 / r; }
    if (!e.altKey) [x, z] = imanta(it, x, z);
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
  const r = habDePano(pano), q = r.panos.find((k) => k.id === pano), L = Math.hypot(q.b[0] - q.a[0], q.b[1] - q.a[1]), d = [(q.b[0] - q.a[0]) / L, (q.b[1] - q.a[1]) / L];
  let u = (p.x - q.a[0]) * d[0] + (p.z - q.a[1]) * d[1]; u = L > it.w ? Math.min(L - it.w / 2, Math.max(it.w / 2, u)) : L / 2;
  it.planta = r.planta; it.x = +(q.a[0] + d[0] * u + q.n[0] * (it.d / 2 + .004)).toFixed(3); it.z = +(q.a[1] + d[1] * u + q.n[1] * (it.d / 2 + .004)).toFixed(3);
  it.y = +Math.max(q.y0 || 0, Math.min((q.alto || plano.alto[r.planta]) - it.h, y)).toFixed(3); it.rot = Math.round(Math.atan2(q.n[0], q.n[1]) * 180 / Math.PI + 360) % 360;
}
const dentro = (c, x, z) => { let s = false; for (let i = 0, j = c.length - 1; i < c.length; j = i++) if ((c[i][1] > z) !== (c[j][1] > z) && x < (c[j][0] - c[i][0]) * (z - c[i][1]) / (c[j][1] - c[i][1]) + c[i][0]) s = !s; return s; };
const habEn = (pl, x, z) => plano.habitaciones.find((r) => r.planta === pl && dentro(r.contorno, x, z));

let ultima = null;                                    // última habitación tocada
function centroVista(pl) {                           // dónde cae lo nuevo: donde se mira de cerca o, de lejos, en la última habitación
  if (!vista.andando && camara.position.distanceTo(orbita.target) > 14) {
    const r = habs[ultima && habs[ultima].planta === pl ? ultima : pl === 'b' ? 'salon' : 'despacho'], xs = r.contorno.map((c) => c[0]), zs = r.contorno.map((c) => c[1]), m = (v) => (Math.min(...v) + Math.max(...v)) / 2;
    if (habEn(pl, m(xs), m(zs)) === r) return new THREE.Vector3(m(xs), COTA[pl], m(zs));
  }
  apunta(...(ancha() ? [(276 + innerWidth) / 2, innerHeight / 2] : [innerWidth / 2, innerHeight * .45]));
  const p = rayo.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), -COTA[pl]), new THREE.Vector3());
  if (vista.andando && (!p || p.distanceTo(camara.position) > 3)) { const f = camara.getWorldDirection(new THREE.Vector3()).setY(0).normalize(); return camara.position.clone().addScaledVector(f, 2); }
  return p && habEn(pl, p.x, p.z) ? p : new THREE.Vector3(...(pl === 'b' ? [-1.3, 0, 4.2] : [-1.3, 0, 2]));
}
const plantaActiva = () => vista.andando ? mira.pl : vista.ver === 'p' ? 'p' : 'b';
function anade(it) {
  const pl = plantaActiva(), c = centroVista(pl); it.planta = pl; it.x = +c.x.toFixed(3); it.z = +c.z.toFixed(3);
  if (esPared(it)) {
    const r = habEn(pl, c.x, c.z) || habs[pl === 'b' ? 'salon' : 'despacho'], v = camara.getWorldDirection(new THREE.Vector3());
    const largo = (p) => Math.hypot(p.b[0] - p.a[0], p.b[1] - p.a[1]);
    const q = [...r.panos].sort((a, b) => puntos(b) - puntos(a))[0]; function puntos(p) { return (p.n[0] * v.x + p.n[1] * v.z < 0 ? 10 : 0) + largo(p) - p.huecos.reduce((s, k) => s + k[1] - k[0], 0); }
    // en el trozo sin ventana más ancho
    let mejor = [0, 0], u = 0; for (const k of [...q.huecos, [largo(q), largo(q)]]) { if (k[0] - u > mejor[1] - mejor[0]) mejor = [u, k[0]]; u = k[1]; }
    const k = (mejor[0] + mejor[1]) / 2 / largo(q); pega(it, q.id, { x: q.a[0] + (q.b[0] - q.a[0]) * k, z: q.a[1] + (q.b[1] - q.a[1]) * k }, it.y || 1.2);
  } else if (esTecho(it)) it.y = +(plano.alto[pl] - it.h).toFixed(3);
  estado.items.push(it); sel = { que: 'mueble', id: it.id }; document.body.classList.remove('catalogo'); aplica(); registra();
}

// ---------- ficha de la derecha ----------
const PALETA = [['Blanco roto', '#f4f2ee'], ['Lino', '#e8dfd0'], ['Arena', '#d8c7ab'], ['Greige', '#c4bbae'], ['Gris perla', '#d5d8da'], ['Piedra', '#9a9c98'], ['Grafito', '#4a4d51'], ['Negro', '#1f2123'], ['Roble', '#b98a5b'],
  ['Salvia', '#a9b7a0'], ['Oliva', '#75795a'], ['Verde bosque', '#34493f'], ['Azul niebla', '#b3c5d0'], ['Petróleo', '#2f5d68'], ['Marino', '#26364f'], ['Terracota', '#c06c4c'], ['Rosa empolvado', '#dcb8ac'], ['Mostaza', '#cf9f3f']];
function colores(actual, cambia) {                    // cambia(color, definitivo)
  const caja = h('div'), hex = h('input', { type: 'text', value: actual, maxLength: 7, 'aria-label': 'Código de color' }), lib = h('input', { type: 'color', value: actual, 'aria-label': 'Elegir cualquier color' });
  const bs = PALETA.map(([n, c]) => h('button', { title: n, 'aria-label': n, fondo: c, className: c === actual ? 'si' : '', onclick: () => pon(c, true) }));
  const pon = (c, fin) => { lib.value = hex.value = c; bs.forEach((b, i) => { b.className = PALETA[i][1] === c ? 'si' : ''; }); cambia(c); pinta(); if (fin) registra(); };
  lib.addEventListener('input', () => pon(lib.value)); lib.addEventListener('change', () => pon(lib.value, true));
  hex.addEventListener('change', () => { let c = hex.value.trim().toLowerCase(); if (c[0] !== '#') c = '#' + c; if (/^#[0-9a-f]{6}$/.test(c)) pon(c, true); else hex.value = lib.value; });
  caja.append(h('div', { className: 'colores' }, bs), h('div', { className: 'libre' }, lib, hex)); return caja;
}
let ambito = 'esta';
function segmento(ops, actual, f) { return h('div', { className: 'fila' }, ops.map(([v, t]) => h('button', { 'aria-pressed': String(v === actual), onclick: () => f(v) }, t))); }
const sobre = (que, id) => {                          // a qué paredes, suelos o techos afecta el cambio
  const r = que === 'pared' ? habDePano(id) : habs[id], todos = Object.keys({ pared: casa.panos, suelo: casa.suelos, techo: casa.techos }[que]);
  if (ambito === 'esta') return [id];
  const de = (x) => que === 'pared' ? habDePano(x) : habs[x];
  if (ambito === 'casa') return todos;
  if (ambito === 'planta') return todos.filter((x) => de(x).planta === r.planta);
  const juntas = r.id === 'salon' || r.id === 'vacio' ? ['salon', 'vacio'] : [r.id]; return todos.filter((x) => juntas.includes(de(x).id));
};
function ficha() {
  const f = $('#ficha'), arriba = f.scrollTop; f.replaceChildren(); f.hidden = !sel; document.body.classList.toggle('conficha', !!sel); if (!sel) return;
  const cab = (t, s) => f.append(h('header', {}, h('h2', {}, t, s && h('small', {}, s)), h('button', { className: 'icono', 'aria-label': 'Cerrar', onclick: () => elige(null) }, '✕')));
  const tit = (t) => f.append(h('h3', {}, t));
  if (sel.que === 'pared') {
    const r = habDePano(sel.id), p = r.panos.find((k) => k.id === sel.id), a = estado.paredes[sel.id] || { t: 'liso', c: BLANCO };
    cab('Pared', `${r.nombre}, ${Math.hypot(p.b[0] - p.a[0], p.b[1] - p.a[1]).toFixed(2).replace('.', ',')} m`);
    tit('Aplicar a'); f.append(ambitos([['esta', 'Esta pared'], ['hab', 'Habitación'], ['planta', 'Planta'], ['casa', 'Casa']]));
    const pon = (o) => { for (const id of sobre('pared', sel.id)) estado.paredes[id] = { ...a, ...estado.paredes[id], ...o }; casa.pintar(estado); pinta(); };
    tit('Color'); f.append(colores(a.c, (c) => pon({ c })));
    tit('Acabado'); f.append(trozos(Object.entries(PAREDES).map(([k, v]) => [k, v.nombre]), a.t, (t) => { pon({ t }); registra(); ficha(); }));
    if (estado.paredes[sel.id]) f.append(h('div', { className: 'fila aparte' }, h('button', { onclick: () => { for (const id of sobre('pared', sel.id)) delete estado.paredes[id]; casa.pintar(estado); registra(); ficha(); pinta(); } }, 'Volver a blanco')));
  } else if (sel.que === 'suelo') {
    const r = habs[sel.id], a = estado.suelos[sel.id] || sueloInicial(sel.id); cab('Suelo', `${r.nombre}, ${r.area.toFixed(1).replace('.', ',')} m²`);
    tit('Aplicar a'); f.append(ambitos([['esta', 'Esta habitación'], ['planta', 'Planta'], ['casa', 'Casa']]));
    const pon = (o) => { for (const id of sobre('suelo', sel.id)) estado.suelos[id] = { ...a, ...o }; casa.pintar(estado); pinta(); };
    tit('Material'); f.append(trozos(Object.entries(SUELOS).map(([k, v]) => [k, v.nombre]), a.t, (t) => { pon({ t, c: SUELOS[t].color }); registra(); ficha(); }));
    tit('Color'); f.append(colores(a.c, (c) => { a.c = c; pon({ c }); }));
  } else if (sel.que === 'techo') {
    cab('Techo', habs[sel.id].nombre); tit('Aplicar a'); f.append(ambitos([['esta', 'Este techo'], ['planta', 'Planta'], ['casa', 'Casa']]));
    tit('Color'); f.append(colores(estado.techos[sel.id] || '#fbfaf8', (c) => { for (const id of sobre('techo', sel.id)) estado.techos[id] = c; casa.pintar(estado); }));
  } else if (sel.que === 'mueble') fichaMueble(f, cab, tit);
  else {
    const T = { fachada: ['Fachada', '#efece6'], carpinteria: ['Ventanas y barandillas', '#2f3336'], escalera: ['Escalera', '#c9a57b'], puerta: ['Puertas', '#f1efea'] }[sel.que], k = sel.que === 'puerta' ? 'puertas' : sel.que;
    cab(...(sel.que === 'puerta' ? ['Puerta', 'El color vale para todas las puertas'] : [T[0]]));
    if (sel.que === 'puerta' && sel.id !== 'puertas') { const c = estado.cerradas.includes(sel.id); f.append(h('div', { className: 'fila' }, h('button', { onclick: () => { estado.cerradas = c ? estado.cerradas.filter((x) => x !== sel.id) : [...estado.cerradas, sel.id]; casa.pintar(estado); registra(); ficha(); pinta(true); } }, c ? 'Abrir' : 'Cerrar'))); }
    tit('Color'); f.append(colores(estado.comunes[k] || T[1], (c) => { estado.comunes[k] = c; casa.pintar(estado); }));
  }
  f.scrollTop = arriba;
}
const ambitos = (ops) => { if (!ops.some(([v]) => v === ambito)) ambito = 'esta'; return trozos(ops, ambito, (v) => { ambito = v; ficha(); }); };
function trozos(ops, actual, f) { const r = h('div'); for (let i = 0; i < ops.length; i += ops.length === 4 ? 2 : 3) r.append(segmento(ops.slice(i, i + (ops.length === 4 ? 2 : 3)), actual, f)); return r; }

const nombreDe = (it) => it.nombre || TIPOS[it.tipo]?.nombre || 'Mueble';
function fichaMueble(f, cab, tit) {
  const it = item(sel.id); if (!it) return; const T = TIPOS[it.tipo];
  cab(nombreDe(it), habEn(it.planta, it.x, it.z)?.nombre);
  const cambia = (fin) => { sincroniza(); marca(); if (fin) registra(); };
  f.append(h('label', { className: 'marca' }, h('input', { type: 'checkbox', checked: !!it.fijo, onchange: (e) => { it.fijo = e.target.checked ? 1 : 0; registra(); ficha(); } }), 'Bloqueado (no se mueve al arrastrar)'));
  if (!esPared(it)) {
    tit('Girar'); const r = h('input', { type: 'range', min: 0, max: 359, value: it.rot, 'aria-label': 'Giro en grados', oninput: () => { it.rot = +r.value; coloca(it); marca(); pinta(true); }, onchange: () => registra() });
    f.append(h('div', { className: 'fila' }, [[-90, '↺ 90°'], [-15, '↺ 15°'], [15, '↻ 15°'], [90, '↻ 90°']].map(([g, t]) => h('button', { onclick: () => { gira(-g); r.value = it.rot; } }, t))), r);
  }
  tit('Medidas (cm)');
  let prop = it.tipo === 'propio' && it.modo !== 'caja';
  const m = h('div', { className: 'medidas' }, [['w', 'Ancho'], ['d', 'Fondo'], ['h', 'Alto']].filter(([k]) => !(it.tipo === 'propio' && ((it.modo === 'recorte' || it.modo === 'cuadro') && k === 'd' || it.modo === 'alfombra' && k === 'h'))).map(([k, t]) => h('label', {}, t, h('input', { type: 'number', min: 1, max: 1200, step: 1, value: Math.round(it[k] * 100), onchange: (e) => {
    const v = Math.min(12, Math.max(.01, e.target.value / 100)); if (!Number.isFinite(v)) return ficha(); const q = v / it[k];
    if (prop) for (const j of ['w', 'd', 'h']) it[j] = +Math.max(.005, it[j] * q).toFixed(4); else it[k] = v; if (esTecho(it)) it.y = plano.alto[it.planta] - it.h; cambia(true); ficha();
  } }))));
  f.append(m); if (it.tipo === 'propio') f.append(h('label', { className: 'marca' }, h('input', { type: 'checkbox', checked: prop, onchange: (e) => { prop = e.target.checked; } }), 'Mantener proporciones'));
  if (!esTecho(it)) { const v = h('input', { type: 'range', min: 0, max: Math.round(plano.alto[it.planta] * 100), value: Math.round(it.y * 100), 'aria-label': 'Altura sobre el suelo', oninput: () => { it.y = v.value / 100; coloca(it); marca(); t2.textContent = `Altura sobre el suelo: ${v.value} cm`; pinta(true); }, onchange: () => registra() }); const t2 = h('h3', {}, `Altura sobre el suelo: ${v.value} cm`); f.append(t2, v); }
  if (T) { tit(['cama', 'cama1'].includes(it.tipo) ? 'Color de la ropa de cama' : 'Color principal'); f.append(colores(it.c1, (c) => { it.c1 = c; cambia(); })); tit('Color secundario'); f.append(colores(it.c2, (c) => { it.c2 = c; cambia(); })); }
  else if (it.modo === 'modelo') { tit('Teñir el modelo'); f.append(colores(it.tinte || '#ffffff', (c) => { it.tinte = c; cambia(); })); if (it.tinte) f.append(h('div', { className: 'fila' }, h('button', { onclick: () => { delete it.tinte; cambia(true); ficha(); } }, 'Colores originales'))); }
  else if (it.modo === 'caja') { tit('Color de los lados'); f.append(colores(it.c1, (c) => { it.c1 = c; cambia(); })); }
  f.append(h('h3', {}, 'Planta'), segmento([['b', 'Planta baja'], ['p', 'Primera']], it.planta, (p) => { it.planta = p; if (vista.ver !== 'todo') ver(p); cambia(true); ficha(); }));
  f.append(h('h3', {}, ' '), h('div', { className: 'fila' }, h('button', { onclick: duplica }, 'Duplicar'), h('button', { className: 'peligro', onclick: borra }, 'Quitar')));
}
function gira(g) { const it = item(sel?.id); if (!it || esPared(it)) return; it.rot = ((Math.round(it.rot + g) % 360) + 360) % 360; coloca(it); marca(); registra(); pinta(true); }
function duplica() { const it = item(sel?.id); if (!it) return; const n = { ...structuredClone(it), id: nuevo('silla', 'b', 0, 0).id, fijo: 0, obra: 0, x: it.x + (esPared(it) ? 0 : .4), z: it.z + (esPared(it) ? 0 : .4) }; estado.items.push(n); sel = { que: 'mueble', id: n.id }; aplica(); registra(); }
function borra() { if (!item(sel?.id)) return; estado.items = estado.items.filter((i) => i.id !== sel.id); sel = null; aplica(); registra(); }

// ---------- diálogos ----------
const dlg = $('#dialogo');
function dialogo(titulo, texto, acciones, cuerpo) {
  dlg.replaceChildren(h('div', { className: 'dlg' }, h('h2', {}, titulo), texto && h('p', {}, texto), cuerpo, acciones && h('div', { className: 'pie' }, acciones.map(([t, f, c]) => h('button', { className: c || '', onclick: () => { dlg.close(); f?.(); } }, t))))); if (!dlg.open) dlg.showModal();
}
function carga(e, que) { estado = { ...vacio(), ...structuredClone(e) }; sel = null; aplica(); registra(); aviso(que); }
$('#vaciar').onclick = () => {
  const op = (t, s, f) => h('button', { onclick: async () => { dlg.close(); try { await copiaAntes(); } catch { aviso('No he podido guardar la copia, así que no he vaciado nada.'); return; } f(); } }, h('b', {}, t), h('small', {}, s));
  const quita = (todo) => { estado.items = todo ? [] : estado.items.filter((i) => i.obra); };
  dialogo('Vaciar la casa', 'Antes guardo una copia en Versiones, por si quieres volver.', [['Cancelar']], h('div', { className: 'opciones' },
    op('Quitar los muebles', 'Se quedan la cocina, los baños, los armarios y los colores.', () => { quita(); sel = null; aplica(); registra(); aviso('Muebles fuera. La copia está en Versiones.'); }),
    op('Quitar los muebles y los colores', 'Paredes en blanco y suelos como al principio. Se quedan cocina, baños y armarios.', () => { quita(); carga({ ...vacio(), items: estado.items }, 'Casa vacía. La copia está en Versiones.'); }),
    op('Vaciarlo todo', 'Solo paredes, puertas, ventanas y escalera.', () => carga(vacio(), 'Casa vacía. La copia está en Versiones.'))));
};
async function copiaAntes() { if (estado.items.length || Object.keys(estado.paredes).length) await alm.guardaVersion({ nombre: 'Antes de vaciar', fecha: Date.now(), mini: captura(), estado }); }
function captura() {
  const m = marco.visible; marco.visible = false; render.render(escena, camara); const c = document.createElement('canvas'), W = 240, H = 160; c.width = W; c.height = H;
  const k = Math.max(W / lienzo.width, H / lienzo.height); c.getContext('2d').drawImage(lienzo, (W - lienzo.width * k) / 2, (H - lienzo.height * k) / 2, lienzo.width * k, lienzo.height * k);
  marco.visible = m; pinta(); return c.toDataURL('image/webp', .75);
}
const fecha = (t) => new Date(t).toLocaleString('es-ES', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
$('#versiones').onclick = async () => {
  let vs; try { vs = await alm.versiones(); } catch (e) { return aviso(e.message); }
  const n = h('input', { type: 'text', placeholder: 'Por ejemplo: salón verde', maxLength: 60, 'aria-label': 'Nombre de la versión' });
  const guardaV = async () => { try { await alm.guardaVersion({ nombre: n.value.trim() || 'Versión del ' + fecha(Date.now()), fecha: Date.now(), mini: captura(), estado }); dlg.close(); aviso('Versión guardada.'); } catch (e) { aviso(e.message || 'No se ha podido guardar.'); } };
  n.addEventListener('keydown', (e) => { if (e.key === 'Enter') guardaV(); });
  const abre = async (v) => { try { const d = await alm.version(v.id); dlg.close(); carga(d.estado, `Has abierto «${v.nombre}».`); } catch { aviso('No he podido abrir esa versión.'); } };
  const linea = (v) => { const b = h('button', { className: 'peligro', onclick: async () => { if (b.dataset.seguro) { try { await alm.borraVersion(v.id); l.remove(); } catch (e) { aviso(e.message); } } else { b.dataset.seguro = 1; b.textContent = '¿Seguro?'; } } }, 'Borrar');
    const l = h('div', { className: 'linea' }, v.mini?.startsWith('data:image/') && h('img', { src: v.mini, alt: '' }), h('div', {}, h('b', {}, v.nombre), h('small', {}, fecha(v.fecha))), h('button', { onclick: () => abre(v) }, 'Abrir'), b); return l; };
  dialogo('Versiones', 'Guarda la casa como está ahora para comparar. Al abrir una versión sustituye a lo que ves; puedes volver con Deshacer.', [['Cerrar']], h('div', {},
    h('div', { className: 'fila' }, n, h('button', { className: 'primario', onclick: guardaV }, 'Guardar versión')),
    h('div', { className: 'lineas' }, vs.map(linea), h('div', { className: 'linea' }, h('div', {}, h('b', {}, 'Como en el plano'), h('small', {}, 'La distribución que dibujó el estudio')), h('button', { onclick: () => { dlg.close(); carga(inicial(), 'Distribución del plano.'); } }, 'Abrir')))));
};

// ---------- catálogo ----------
let grupo = 'Salón'; const minis = {};
const GRUPOS = ['Mis cosas', ...new Set(Object.values(TIPOS).map((t) => t.grupo))];
function catalogo() {
  $('#grupos').replaceChildren(...GRUPOS.map((g) => h('button', { role: 'tab', 'aria-selected': String(g === grupo), onclick: () => { grupo = g; catalogo(); } }, g)));
  const l = $('#lista'); l.scrollTop = 0;
  if (grupo === 'Mis cosas') l.replaceChildren(...(biblioteca.cosas.length ? biblioteca.cosas.map((c) => h('div', { className: 'cosa' }, h('button', { className: 'poner', onclick: () => ponCosa(c) }, c.mini && h('img', { src: c.mini, alt: '' }), c.nombre), h('button', { className: 'quitar', 'aria-label': `Quitar ${c.nombre} de la lista`, onclick: () => { biblioteca.cosas = biblioteca.cosas.filter((x) => x !== c); catalogo(); guardaBiblio(); } }, '✕'))) : [h('p', {}, 'Aquí aparecerá lo que subas: el sofá que has visto, una lámpara, un cuadro… Vale una foto o un modelo 3D.')]));
  else l.replaceChildren(...Object.entries(TIPOS).filter(([, t]) => t.grupo === grupo).map(([k, t]) => h('div', { className: 'cosa' }, h('button', { className: 'poner', onclick: () => anade(nuevo(k, 'b', 0, 0)) }, h('img', { src: mini(k), alt: '' }), t.nombre))));
}
const estudio = { e: new THREE.Scene(), c: new THREE.PerspectiveCamera(28, 1.3, .01, 50) }; estudio.e.environment = escena.environment; { const l = new THREE.DirectionalLight('#fff', 1.6); l.position.set(2, 4, 3); estudio.e.add(l, new THREE.HemisphereLight('#fff', '#ccc', .8)); }
function retrata(o) {                                 // miniatura de un objeto 3D
  const L = 168, A = 128, t = new THREE.WebGLRenderTarget(L, A, { samples: 4 }), b = new THREE.Box3().setFromObject(o), s = b.getBoundingSphere(new THREE.Sphere());
  estudio.e.add(o); estudio.c.position.copy(s.center).add(new THREE.Vector3(.6, .45, 1).normalize().multiplyScalar(s.radius / Math.sin(.235))); estudio.c.lookAt(s.center);
  const px = new Uint8Array(L * A * 4), alfa = render.getClearAlpha(); render.setClearAlpha(0); render.setRenderTarget(t); render.clear(); render.render(estudio.e, estudio.c); render.readRenderTargetPixels(t, 0, 0, L, A, px); render.setRenderTarget(null); render.setClearAlpha(alfa); estudio.e.remove(o); t.dispose();
  const c = document.createElement('canvas'); c.width = L; c.height = A; const x = c.getContext('2d'), im = x.createImageData(L, A); for (let y = 0; y < A; y++) im.data.set(px.subarray((A - 1 - y) * L * 4, (A - y) * L * 4), y * L * 4);
  for (let i = 0; i < im.data.length; i += 4) { const q = im.data[i + 3] / 255; for (let j = 0; j < 3; j++) { const v = im.data[i + j] / 255 / (q || 1); im.data[i + j] = 255 * (v <= .0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - .055); } }
  x.putImageData(im, 0, 0); return c.toDataURL('image/webp', .85);
}
const mini = (k) => (minis[k] ||= retrata(construir(nuevo(k, 'b', 0, 0))));
async function guardaBiblio() { try { await alm.escribe('biblioteca', biblioteca, { forzar: true }); } catch (e) { aviso(e.message || 'No se ha podido guardar la lista.'); } }
function ponCosa(c) {
  const [w, d, a] = c.m;
  if (c.modo === 'mueble') anade(nuevo(c.tipo, 'b', 0, 0, 0, { m: [w, d, a], c1: c.c1, nombre: c.nombre }));
  else anade({ id: nuevo('silla', 'b', 0, 0).id, tipo: 'propio', modo: c.modo, archivo: c.archivo, ext: c.ext, nombre: c.nombre, planta: 'b', x: 0, y: c.modo === 'cuadro' ? 1.2 : 0, z: 0, rot: 0, w, d, h: a, c1: c.c1 });
}

// ---------- subir foto o modelo ----------
$('#subir').onclick = () => $('#fichero').click();
$('#fichero').onchange = (e) => { const a = e.target.files[0]; e.target.value = ''; if (a) recibe(a); };
addEventListener('dragover', (e) => e.preventDefault()); addEventListener('drop', (e) => { e.preventDefault(); const a = e.dataTransfer?.files[0]; if (a) recibe(a); });
async function recibe(a) {
  const ext = extension(a.name), nombre = a.name.replace(/\.[^.]+$/, '').slice(0, 40);
  if (a.size > 60e6) return aviso('Ese archivo pesa más de 60 MB. Prueba con uno más ligero.');
  try { if (EXT_MODELO.includes(ext)) await subeModelo(a, ext, nombre); else if (a.type.startsWith('image/')) await subeFoto(a, nombre); else aviso('No conozco ese formato. Valen fotos y modelos GLB, GLTF, OBJ, FBX o STL.'); }
  catch (e) { console.error(e); aviso(EXT_MODELO.includes(ext) ? 'No puedo abrir ese modelo. Si es un GLTF con ficheros sueltos, expórtalo como GLB.' : e.message); }
}
const campoN = (t, v) => { const i = h('input', { type: 'number', min: 1, max: 1200, value: Math.round(v * 100) }); return [h('label', {}, t, i), i]; };
const metros = (i, def) => { const v = i.value / 100; return v > 0 && v <= 12 ? v : def; };
async function termina(c, blob, boton) {
  boton.disabled = true; boton.textContent = 'Subiendo…';
  try { if (blob) c.archivo = await alm.subeArchivo(blob); biblioteca.cosas.unshift(c); await guardaBiblio(); grupo = 'Mis cosas'; catalogo(); dlg.close(); ponCosa(c); }
  catch (e) { aviso(e.message || 'No se ha podido subir.'); boton.disabled = false; boton.textContent = 'Añadir a la casa'; }
}
async function subeModelo(a, ext, nombre) {
  aviso('Abriendo el modelo…'); const m = await leeModelo(a, ext), im = retrata(m.objeto);
  const n = h('input', { type: 'text', value: nombre, maxLength: 40 }), cs = [['Ancho', 0], ['Fondo', 1], ['Alto', 2]].map(([t, i]) => campoN(t, m.medidas[i]));
  cs.forEach(([, i], k) => i.addEventListener('change', () => { const q = metros(i, m.medidas[k]) / m.medidas[k]; cs.forEach(([, j], l) => { j.value = Math.max(1, Math.round(m.medidas[l] * q * 100)); }); }));
  const b = h('button', { className: 'primario', onclick: () => termina({ nombre: n.value.trim() || nombre, modo: 'modelo', ext, mini: im, m: cs.map(([, i], k) => metros(i, m.medidas[k])) }, a, b) }, 'Añadir a la casa');
  dialogo('Nuevo modelo 3D', 'Comprueba las medidas: si cambias una, las demás la siguen.', null, h('div', {}, h('div', { className: 'previa' }, h('img', { src: im, alt: '' })), h('label', { className: 'campo' }, 'Nombre', n), h('div', { className: 'medidas campo' }, cs.map(([l]) => l)), h('div', { className: 'pie' }, h('button', { onclick: () => dlg.close() }, 'Cancelar'), b)));
}
async function subeFoto(a, nombre) {
  const org = await leeFoto(a); let modo = 'mueble', tipo = 'sofa3', r;
  const n = h('input', { type: 'text', value: nombre, maxLength: 40 }), previa = h('div', { className: 'previa' }), tol = h('input', { type: 'range', min: 0, max: 60, value: 14 });
  const MODOS = [['mueble', 'Mueble 3D', 'Con volumen y el color de tu foto'], ['recorte', 'Foto recortada', 'De pie, como una silueta'], ['caja', 'Caja con la foto', 'Armarios, neveras, estanterías'], ['cuadro', 'En la pared', 'Cuadros, láminas, espejos'], ['alfombra', 'En el suelo', 'Alfombras']];
  const tipos = h('select', { onchange: () => { tipo = tipos.value; med(); } }, Object.entries(TIPOS).filter(([, t]) => t.grupo !== 'Garaje').map(([k, t]) => h('option', { value: k, selected: k === tipo }, t.nombre)));
  const col = h('input', { type: 'color', 'aria-label': 'Color del mueble' }), cs = [['Ancho', 2], ['Fondo', .9], ['Alto', .8]].map(([t, v]) => campoN(t, v)), zona = h('div', { className: 'modos' });
  const filaTipo = h('label', { className: 'campo' }, 'Qué es', tipos), filaCol = h('label', { className: 'campo' }, 'Color sacado de la foto (puedes corregirlo)', col), filaTol = h('label', { className: 'campo' }, 'Quitar el fondo', tol);
  const recalcula = () => { r = recorta(org, +tol.value) || recorta(org, 0); previa.replaceChildren(r.canvas); col.value = r.color; proporcion(); };
  const asp = () => r.canvas.width / r.canvas.height;
  function proporcion() { const w = cs[0][1], v = cs[2][1], d = cs[1][1]; if (modo === 'alfombra') d.value = Math.max(1, Math.round(w.value / asp())); else if (modo !== 'mueble') v.value = Math.max(1, Math.round(w.value / asp())); }
  function med() { const m = modo === 'mueble' ? TIPOS[tipo].m : { recorte: [2, .02, 1], caja: [1, .5, 1], cuadro: [.8, .03, 1], alfombra: [2.4, 1.7, .01] }[modo]; cs.forEach(([, i], k) => { i.value = Math.max(1, Math.round(m[k] * 100)); }); proporcion(); }
  function modos() {
    zona.replaceChildren(...MODOS.map(([k, t, s]) => h('button', { 'aria-pressed': String(k === modo), onclick: () => { modo = k; if (k === 'cuadro' || k === 'alfombra' || k === 'caja') tol.value = k === 'caja' ? 14 : 0; else if (tol.value === '0') tol.value = 14; modos(); recalcula(); med(); } }, t, h('small', {}, s))));
    filaTipo.hidden = modo !== 'mueble'; filaCol.hidden = modo !== 'mueble' && modo !== 'caja'; cs[1][0].hidden = modo === 'recorte' || modo === 'cuadro'; cs[2][0].hidden = modo === 'alfombra';
  }
  cs[0][1].addEventListener('input', proporcion); cs[2][1].addEventListener('input', () => { if (modo === 'recorte' || modo === 'cuadro') cs[0][1].value = Math.max(1, Math.round(cs[2][1].value * asp())); }); tol.addEventListener('input', recalcula);
  modos(); recalcula(); med();
  const b = h('button', { className: 'primario', onclick: async () => { const c = { nombre: n.value.trim() || nombre, modo, mini: miniatura(r.canvas), c1: col.value, m: cs.map(([, i], k) => metros(i, [1, .5, 1][k])) }; if (modo === 'cuadro') c.m[1] = .03; if (modo === 'recorte') c.m[1] = .02; if (modo === 'alfombra') c.m[2] = .015; if (modo === 'mueble') c.tipo = tipo; b.disabled = true; termina(c, modo === 'mueble' ? null : await aBlob(r.canvas), b); } }, 'Añadir a la casa');
  dialogo('Nueva foto', null, null, h('div', {}, previa, filaTol, h('label', { className: 'campo' }, 'Cómo ponerlo'), zona, filaTipo, h('label', { className: 'campo' }, 'Nombre', n), h('div', { className: 'medidas campo' }, cs.map(([l]) => l)), filaCol, h('div', { className: 'pie' }, h('button', { onclick: () => dlg.close() }, 'Cancelar'), b)));
}

// ---------- vistas y paseo ----------
const mira = { a: 0, b: 0, pl: 'b' }; let orbGuardada = null;
const camOrb = () => orbGuardada || { p: camara.position.toArray().map((n) => +n.toFixed(3)), o: orbita.target.toArray().map((n) => +n.toFixed(3)) };
const ancha = () => innerWidth > 820;
function encuadra() {                                 // centra la casa en el hueco que dejan los paneles
  const W = innerWidth, H = innerHeight; if (vista.andando) camara.clearViewOffset(); else camara.setViewOffset(W, H, ancha() ? -138 : 0, ancha() ? -10 : -20, W, H);
}
function centra() {                                   // como en el plano: el garaje a la izquierda y el salón a la derecha
  const e = vista.ver === 'todo', y = vista.ver === 'p' ? COTA.p : e ? 1.6 : 0, t = Math.tan(19 * Math.PI / 180) * 2, W = innerWidth, H = innerHeight, tumbada = W > H;
  const [largo, corto] = e ? [21, 17] : [17, 13.6], k = tumbada ? Math.max(largo * W / (W - (ancha() ? 300 : 20)) / camara.aspect, corto * H / (H - 150)) / t : Math.max(corto / camara.aspect, largo * H / (H - 190)) / t;
  orbita.target.set(tumbada ? .4 : 0, y, tumbada ? 0 : .5); const d = tumbada ? [-.5, .87, 0] : [0, .9, .44];
  camara.position.set(orbita.target.x + d[0] * k, y + d[1] * k, orbita.target.z + d[2] * k); orbita.update(); pinta();
}
function ver(v) {
  if (vista.andando) { if (v === 'todo') return pasea(false, v); teletransporta(v); }
  else if (v !== vista.ver && (v === 'todo' || vista.ver === 'todo')) { vista.ver = v; centra(); }
  else { const y = v === 'p' ? COTA.p : 0, d = v === vista.ver ? 0 : y - (vista.ver === 'p' ? COTA.p : 0); orbita.target.y += d; camara.position.y += d; }
  vista.ver = v; barra(); visibles(); if (sel && sel.que !== 'mueble') elige(null); else marca(); guardaVista();
}
function barra() { document.querySelectorAll('#plantas button').forEach((b) => { const s = b.dataset.v === (vista.andando ? mira.pl : vista.ver); b.className = s ? 'si' : ''; b.setAttribute('aria-pressed', String(s)); }); $('#pasear').setAttribute('aria-pressed', String(vista.andando)); $('#corte').value = vista.corte; $('#corte').disabled = vista.ver === 'todo'; $('#nombres').setAttribute('aria-pressed', String(vista.nombres)); }
document.querySelectorAll('#plantas button').forEach((b) => { b.onclick = () => ver(b.dataset.v); });
$('#corte').oninput = (e) => { vista.corte = +e.target.value; visibles(); marca(); guardaVista(); };
$('#nombres').onclick = () => { vista.nombres = !vista.nombres; barra(); pinta(); guardaVista(); };
$('#centrar').onclick = () => { centra(); guardaVista(); };
orbita.addEventListener('end', () => guardaVista());
function mirar() { camara.rotation.order = 'YXZ'; camara.rotation.set(mira.b, mira.a, 0); pinta(); }
function teletransporta(pl) { mira.pl = pl; const [x, z, a] = pl === 'b' ? [.3, 6.6, .45] : [-.2, 1.2, .1]; camara.position.set(x, COTA[pl] + 1.6, z); mira.a = a; mira.b = -.08; mirar(); }
function pasea(si, v) {
  vista.andando = si; document.body.classList.toggle('andando', si); $('#mando').hidden = !si || !movil; orbita.enabled = !si;
  if (si) { orbGuardada = camOrb(); camara.fov = innerWidth < innerHeight ? 82 : 66; teletransporta(vista.ver === 'p' ? 'p' : 'b'); aviso(movil ? 'Desliza para mirar y usa el mando para andar.' : 'Arrastra para mirar. Anda con las flechas o W A S D.'); }
  else { camara.fov = 38; const o = orbGuardada; orbGuardada = null; camara.position.fromArray(o.p); orbita.target.fromArray(o.o); orbita.update(); if (v) { vista.ver = v; centra(); } }
  encuadra(); camara.updateProjectionMatrix(); elige(null); barra(); visibles(); 
}
$('#pasear').onclick = () => pasea(!vista.andando);
function libre(pl, x, z) {
  const R = .18; for (const [a, b] of [[0, 0], [R, 0], [-R, 0], [0, R], [0, -R]]) {
    const X = x + a, Z = z + b, P = plano.plantas[pl]; if (!dentro(P.casco, X, Z) || P.muros.some((m) => dentro(m, X, Z))) return false;
    if (P.huecos.some((q) => (q.tipo === 'ventana' || q.tipo === 'garaje') && X > q.a[0] && X < q.b[0] && Z > q.a[1] && Z < q.b[1])) return false;
    if ((pl === 'p' ? ['vacio', 'escalera-p'] : ['escalera-b']).some((i) => dentro(habs[i].contorno, X, Z))) return false;
  } return true;
}
const teclas = new Set(), palo = { x: 0, y: 0 };
function anda(dt) {
  let f = -palo.y, l = palo.x; const t = (...k) => k.some((q) => teclas.has(q));
  if (t('w', 'arrowup')) f = 1; if (t('s', 'arrowdown')) f = -1; if (t('a', 'arrowleft')) l = -1; if (t('d', 'arrowright')) l = 1; if (!f && !l) return;
  const v = 2.2 * dt, dx = (-Math.sin(mira.a) * f + Math.cos(mira.a) * l) * v, dz = (-Math.cos(mira.a) * f - Math.sin(mira.a) * l) * v, p = camara.position;
  if (libre(mira.pl, p.x + dx, p.z)) p.x += dx; if (libre(mira.pl, p.x, p.z + dz)) p.z += dz; pinta();
}
{ const m = $('#mando'), i = m.firstElementChild; const mv = (e) => { const r = m.getBoundingClientRect(); let x = (e.clientX - r.left) / 56 - 1, y = (e.clientY - r.top) / 56 - 1; const k = Math.hypot(x, y); if (k > 1) { x /= k; y /= k; } palo.x = x; palo.y = y; i.style.transform = `translate(${x * 34}px,${y * 34}px)`; };
  const fin = () => { palo.x = palo.y = 0; i.style.transform = ''; }; m.addEventListener('pointerdown', (e) => { m.setPointerCapture(e.pointerId); mv(e); }); m.addEventListener('pointermove', (e) => { if (m.hasPointerCapture(e.pointerId)) mv(e); }); m.addEventListener('pointerup', fin); m.addEventListener('pointercancel', fin); }

addEventListener('keydown', (e) => {
  if (dlg.open || e.target.matches('input,select')) return; const k = e.key.toLowerCase();
  if ((e.ctrlKey || e.metaKey) && (k === 'z' || k === 'y')) { e.preventDefault(); if (k === 'y' || e.shiftKey) va(futuro, pasado); else va(pasado, futuro); return; }
  if ((e.ctrlKey || e.metaKey) && k === 'd' && sel?.que === 'mueble') { e.preventDefault(); return duplica(); }
  if (e.ctrlKey || e.metaKey) return;
  if (vista.andando && ['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) { teclas.add(k); e.preventDefault(); return; }
  const it = sel?.que === 'mueble' ? item(sel.id) : null;
  if (k === 'escape') return sel ? elige(null) : vista.andando && pasea(false);
  if (!it) return;
  if (k === 'delete' || k === 'backspace') { e.preventDefault(); borra(); } else if (k === 'r' || k === 'e') { gira(e.shiftKey ? 15 : -90); ficha(); } else if (k === 'q') { gira(90); ficha(); }
  else if (k.startsWith('arrow') && !it.fijo && !esPared(it)) { e.preventDefault(); const s = e.shiftKey ? .1 : .01; it.x = +(it.x + (k === 'arrowright' ? s : k === 'arrowleft' ? -s : 0)).toFixed(3); it.z = +(it.z + (k === 'arrowdown' ? s : k === 'arrowup' ? -s : 0)).toFixed(3); coloca(it); marca(); registra(); pinta(true); }
});
addEventListener('keyup', (e) => teclas.delete(e.key.toLowerCase())); addEventListener('blur', () => teclas.clear());
$('#deshacer').onclick = () => va(pasado, futuro); $('#rehacer').onclick = () => va(futuro, pasado);
$('#abrirCatalogo').onclick = () => { elige(null); document.body.classList.toggle('catalogo'); };
lienzo.addEventListener('pointerdown', () => document.body.classList.remove('catalogo'));

// ---------- rótulos ----------
const rotulos = plano.habitaciones.filter((r) => !['escalera-b', 'escalera-p', 'vacio'].includes(r.id)).map((r) => {
  const e = h('div', {}, r.nombre, h('small', {}, r.area.toFixed(1).replace('.', ',') + ' m²')); $('#rotulos').append(e);
  let A = 0, x = 0, z = 0; r.contorno.forEach(([a, b], i) => { const [c, d] = r.contorno[(i + 1) % r.contorno.length], k = a * d - c * b; A += k; x += (a + c) * k; z += (b + d) * k; });
  return { e, r, p: new THREE.Vector3(x / A / 3, COTA[r.planta] + .1, z / A / 3) };
});
function pintaRotulos() {
  const v = new THREE.Vector3(); for (const { e, r, p } of rotulos) {
    const si = vista.nombres && !vista.andando && r.planta === vista.ver; e.hidden = !si; if (!si) continue;
    v.copy(p).project(camara); e.style.transform = `translate(${(v.x + 1) / 2 * innerWidth}px,${(1 - v.y) / 2 * innerHeight}px) translate(-50%,-50%)`;
  }
}

// ---------- arranque ----------
function tamano() { render.setSize(innerWidth, innerHeight, false); camara.aspect = innerWidth / innerHeight; encuadra(); camara.updateProjectionMatrix(); marco.material.resolution.set(innerWidth, innerHeight); pinta(); }
addEventListener('resize', tamano); tamano();
let antes = 0;
function bucle(t) { requestAnimationFrame(bucle); const dt = Math.min(.05, (t - antes) / 1000); antes = t; if (vista.andando) anda(dt); else orbita.update(); if (sucio) { sucio = false; render.render(escena, camara); pintaRotulos(); } }
(async () => {
  try {
    alm = await abrirAlmacen(); const [d, b, v] = await Promise.all([alm.lee('actual'), alm.lee('biblioteca'), alm.lee('vista')]);
    if (b?.cosas) biblioteca = b; estado = d ? { ...vacio(), ...d.estado } : inicial();
    if (v) vista = { ver: v.ver, corte: v.corte, nombres: v.nombres, andando: false };
    foto = JSON.stringify(estado); aplica(); barra(); botones(); catalogo();
    if (v?.cam) { camara.position.fromArray(v.cam); orbita.target.fromArray(v.obj); orbita.update(); } else centra();
    lista = true; ponGuardado(alm.soloMemoria ? 'Sin guardar en este navegador' : d ? 'Guardado' : '', alm.soloMemoria);
  } catch (e) { console.error(e); dialogo('No he podido abrir la casa', e.message || 'Comprueba la conexión y vuelve a intentarlo.', [['Reintentar', () => location.reload(), 'primario']]); }
  requestAnimationFrame(bucle);
})();
