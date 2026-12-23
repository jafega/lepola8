// Lo que sube el usuario: modelos 3D (GLB, GLTF, OBJ, FBX, STL) y fotos.
/* global SOLO_LOCAL */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { OBJLoader } from 'three/addons/loaders/OBJLoader.js';
import { FBXLoader } from 'three/addons/loaders/FBXLoader.js';
import { STLLoader } from 'three/addons/loaders/STLLoader.js';

import { construyePiezas } from './piezas.js';
import { viste } from './muebles.js';

export const EXT_MODELO = ['glb', 'gltf', 'obj', 'fbx', 'stl'];
export const extension = (n) => (n.split('.').pop() || '').toLowerCase();

let gltf;
async function abre(blob, ext) {
  if (ext === 'glb' || ext === 'gltf') {
    gltf ||= new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
    if (!SOLO_LOCAL && !gltf.dracoLoader) gltf.setDRACOLoader(new DRACOLoader().setDecoderPath('draco/'));
    return (await gltf.parseAsync(await blob.arrayBuffer(), '')).scene;
  }
  if (ext === 'obj') return new OBJLoader().parse(await blob.text());
  if (ext === 'fbx') return new FBXLoader().parse(await blob.arrayBuffer(), '');
  if (ext === 'stl') { const g = new STLLoader().parse(await blob.arrayBuffer()); g.computeVertexNormals(); const o = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: '#cfcac0', roughness: .8 })); o.rotation.x = -Math.PI / 2; return new THREE.Group().add(o); }
  if (ext === 'piezas') { const m = JSON.parse(await blob.text()), g = construyePiezas(m); g.userData.materiales = m.materiales; return g; }      // lo ha hecho Claude
  throw new Error('Formato no admitido.');
}

export async function leeModelo(blob, ext) {
  const o = await abre(blob, ext), luces = [], materiales = o.userData.materiales;
  o.traverse((n) => { if (n.isLight || n.isCamera) luces.push(n); if (n.isMesh) { n.castShadow = !n.material.transparent; n.receiveShadow = true; n.frustumCulled = !n.isSkinnedMesh; } });
  luces.forEach((n) => n.removeFromParent());
  o.updateMatrixWorld(true);
  const b = new THREE.Box3().setFromObject(o), t = b.getSize(new THREE.Vector3()), c = b.getCenter(new THREE.Vector3());
  if (b.isEmpty() || !(t.x + t.y + t.z > 0)) throw new Error('El modelo está vacío.');
  const g = new THREE.Group(); o.position.sub(new THREE.Vector3(c.x, b.min.y, c.z)); g.add(o);
  const max = Math.max(t.x, t.y, t.z), k = ext === 'piezas' ? 1 : max > 400 ? .001 : max > 8 ? .01 : 1;      // milímetros, centímetros o metros
  return { objeto: g, materiales, natural: [t.x, t.z, t.y], medidas: [t.x * k, t.z * k, t.y * k].map((n) => Math.max(.01, +n.toFixed(3))) };
}

const cacheM = new Map(), cacheT = new Map();
function unaVez(mapa, clave, f) { if (!mapa.has(clave)) { const p = f(); mapa.set(clave, p); p.catch(() => mapa.delete(clave)); } return mapa.get(clave); }
const texturaDe = (alm, a) => unaVez(cacheT, a, async () => {
  const u = URL.createObjectURL(await alm.archivo(a));
  const t = await new THREE.TextureLoader().loadAsync(u); URL.revokeObjectURL(u); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
});

/** Las partes que se pueden pintar por separado de un mueble hecho por Claude. */
export async function partesDe(it, alm) { return it.modo === 'modelo' && it.ext === 'piezas' ? (await modeloDe(it, alm)).materiales : null; }
const modeloDe = (it, alm) => unaVez(cacheM, it.archivo, async () => leeModelo(await alm.archivo(it.archivo), it.ext));
export async function construirPropio(it, alm) {
  const g = new THREE.Group(), { w, d, h } = it;
  if (it.modo === 'modelo') {
    const m = await modeloDe(it, alm);
    const o = m.objeto.clone(true); o.scale.set(w / (m.natural[0] || 1), h / (m.natural[2] || 1), d / (m.natural[1] || 1));
    if (it.tinte) o.traverse((n) => { if (n.isMesh) n.material = [].concat(n.material).map((x) => { const y = x.clone(); y.color?.set(it.tinte); return y; }); if (n.isMesh && n.material.length === 1) n.material = n.material[0]; });
    if (it.partes) {                                   // colores y telas por partes: cada mueble con sus materiales
      const mios = new Map(); o.traverse((n) => { if (!n.isMesh || Array.isArray(n.material) || !it.partes[n.material.name]) return; const v = n.material; if (!mios.has(v)) { const y = v.clone(), a = it.partes[v.name]; if (typeof a === 'object') { y.userData.acabado = a; } else y.color.set(a); y.sheenColor?.set(a.c || a); mios.set(v, y); } n.material = mios.get(v); if (n.material.userData.acabado) n.geometry = n.geometry.clone(); });
      viste(o);
    }
    return g.add(o);
  }
  const t = await texturaDe(alm, it.archivo);
  const foto = new THREE.MeshStandardMaterial({ map: t, roughness: .85, alphaTest: .4 }), lado = new THREE.MeshStandardMaterial({ color: it.c1 || '#ccc', roughness: .85 });
  let o;
  if (it.modo === 'alfombra') { o = new THREE.Mesh(new THREE.PlaneGeometry(w, d), foto); o.rotation.x = -Math.PI / 2; o.position.y = .012; }
  else if (it.modo === 'recorte') { foto.side = THREE.DoubleSide; o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), foto); o.position.y = h / 2; }
  else { foto.alphaTest = 0; o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), [lado, lado, lado, lado, foto, lado]); o.position.y = h / 2; }
  o.castShadow = o.receiveShadow = true; return g.add(o);
}

// ---- fotos ----
export async function leeFoto(archivo) {
  const u = URL.createObjectURL(archivo), i = new Image(); i.src = u;
  try { await i.decode(); } catch { throw new Error('No puedo abrir esa imagen. Prueba con JPG, PNG o WebP.'); } finally { setTimeout(() => URL.revokeObjectURL(u), 1000); }
  const k = Math.min(1, 1400 / Math.max(i.naturalWidth, i.naturalHeight)), c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(i.naturalWidth * k)); c.height = Math.max(1, Math.round(i.naturalHeight * k));
  c.getContext('2d', { willReadFrequently: true }).drawImage(i, 0, 0, c.width, c.height); return c;
}

// Quita el fondo extendiéndose desde los bordes mientras el color se parezca al del borde. Va muy bien con fotos
// de catálogo (fondo liso). Devuelve el recorte ajustado y el color dominante del mueble.
export function recorta(origen, tolerancia) {
  const W = origen.width, H = origen.height, img = origen.getContext('2d').getImageData(0, 0, W, H), p = img.data;
  if (tolerancia > 0) {
    const vis = new Uint8Array(W * H), cola = new Int32Array(W * H); let n = 0;
    const borde = []; for (let x = 0; x < W; x++) borde.push(x, (H - 1) * W + x); for (let y = 0; y < H; y++) borde.push(y * W, y * W + W - 1);
    const med = [0, 1, 2].map((c) => borde.map((i) => p[i * 4 + c]).sort((a, b) => a - b)[borde.length >> 1]);
    const lejos = (i, r, g, b) => Math.abs(p[i * 4] - r) + Math.abs(p[i * 4 + 1] - g) + Math.abs(p[i * 4 + 2] - b);
    const T = tolerancia * 3;
    const mete = (i) => { vis[i] = 1; cola[n++] = i; };
    for (const i of borde) if (!vis[i] && (p[i * 4 + 3] < 20 || lejos(i, ...med) < T * 1.6)) mete(i);
    for (let k = 0; k < n; k++) {
      const i = cola[k], x = i % W, r = p[i * 4], g = p[i * 4 + 1], b = p[i * 4 + 2];
      for (const j of [x > 0 ? i - 1 : -1, x < W - 1 ? i + 1 : -1, i - W, i + W])
        if (j >= 0 && j < W * H && !vis[j] && (p[j * 4 + 3] < 20 || (lejos(j, ...med) < T * 1.6 && lejos(j, r, g, b) < T * .5 + 6))) mete(j);
    }
    for (let k = 0; k < n; k++) p[cola[k] * 4 + 3] = 0;
  }
  let x0 = W, y0 = H, x1 = -1, y1 = -1; const cubos = new Map();
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = (y * W + x) * 4; if (p[i + 3] < 100) continue;
    if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
    if ((x + y) % 3) continue;
    const k = (p[i] >> 5) << 6 | (p[i + 1] >> 5) << 3 | p[i + 2] >> 5, q = cubos.get(k) || [0, 0, 0, 0];
    q[0]++; q[1] += p[i]; q[2] += p[i + 1]; q[3] += p[i + 2]; cubos.set(k, q);
  }
  if (x1 < x0) return null;
  const c = document.createElement('canvas'); c.width = x1 - x0 + 1; c.height = y1 - y0 + 1; c.getContext('2d').putImageData(img, -x0, -y0);
  const m = [...cubos.values()].sort((a, b) => b[0] - a[0])[0] || [1, 200, 200, 200];
  return { canvas: c, color: '#' + [1, 2, 3].map((i) => Math.round(m[i] / m[0]).toString(16).padStart(2, '0')).join('') };
}
export const aBlob = (c, tipo = 'image/webp', q = .9) => new Promise((ok) => c.toBlob(ok, tipo, q));
export function miniatura(c, l = 120) { const m = document.createElement('canvas'), k = l / Math.max(c.width, c.height); m.width = Math.max(1, c.width * k); m.height = Math.max(1, c.height * k); m.getContext('2d').drawImage(c, 0, 0, m.width, m.height); return m.toDataURL('image/webp', .8); }
