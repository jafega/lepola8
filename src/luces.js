// La casa de noche: qué luces hay y cómo alumbran en la vista rápida. Cada luz solo llega a su estancia (un mapa dice
// de qué estancia es cada punto), así no atraviesa paredes ni suelos sin tener que calcular sombras de todas.
import * as THREE from 'three';
import { plano, habs, COTA, dentro, aBorde } from './casa.js';

const MAX = 40, UNE = { vacio: 'salon', despacho: 'distribuidor', 'escalera-p': 'distribuidor', 'escalera-b': 'hall' };      // las que están abiertas entre sí
const NUM = {}; for (const r of plano.habitaciones) if (!UNE[r.id]) NUM[r.id] = Object.keys(NUM).length + 1;
export const grupo = (id) => UNE[id] || id;
const CALIDA = new THREE.Color('#ffe6c8'), X0 = -5.6, Z0 = -8.6, ANCHO = 11.2, LARGO = 16.8, PASO = .08;
const u = {
  cuantas: { value: 0 }, sitioLuz: { value: Array.from({ length: MAX }, () => new THREE.Vector4()) }, colorLuz: { value: Array.from({ length: MAX }, () => new THREE.Vector4()) },
  rebote: { value: Array.from({ length: 20 }, () => new THREE.Vector3()) }, mapaSalas: { value: null }, marcoSalas: { value: new THREE.Vector4(X0, Z0, ANCHO, LARGO) },
};
THREE.ShaderChunk.lights_pars_begin += `
uniform int cuantas; uniform vec4 sitioLuz[${MAX}], colorLuz[${MAX}]; uniform vec3 rebote[20]; uniform sampler2D mapaSalas; uniform vec4 marcoSalas;`;
THREE.ShaderChunk.lights_fragment_begin += `
#if defined( RE_Direct ) && defined( STANDARD )
if (cuantas > 0) {
  mat3 deVista = mat3(viewMatrix); vec3 donde = geometryPosition * deVista + cameraPosition, haciaM = geometryNormal * deVista;
  vec2 uvS = (donde.xz + haciaM.xz * .1 - marcoSalas.xy) / marcoSalas.zw; vec4 qS = texture2D(mapaSalas, uvS);
  float salaN = uvS.x < 0. || uvS.y < 0. || uvS.x > 1. || uvS.y > 1. ? 0. : floor((donde.y > ${(COTA.p - .15).toFixed(3)} ? qS.g : qS.r) * 255. + .5);
  if (salaN > 0. && donde.y > -.02) {
    #if defined( RE_IndirectDiffuse )
    irradiance += rebote[int(salaN)];
    #endif
    for (int i = 0; i < ${MAX}; i++) {
      if (i >= cuantas) break; if (abs(sitioLuz[i].w - salaN) > .5) continue;
      vec3 haciaL = sitioLuz[i].xyz - donde; float r2 = dot(haciaL, haciaL); haciaL /= sqrt(r2);
      IncidentLight laLuz; laLuz.color = colorLuz[i].rgb / max(r2, .06); laLuz.direction = deVista * haciaL; laLuz.visible = true;
      RE_Direct(laLuz, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight);
    }
  }
}
#endif
`;
THREE.Material.prototype.onBeforeCompile = function (s) { if (s.fragmentShader.includes('lights_pars_begin')) Object.assign(s.uniforms, u); };

function mapa() {                                     // rojo: planta baja; verde: primera
  const W = Math.round(ANCHO / PASO), H = Math.round(LARGO / PASO), d = new Uint8Array(W * H * 4);
  'bp'.split('').forEach((pl, k) => {
    const rs = plano.habitaciones.filter((r) => r.planta === pl), casco = plano.plantas[pl].casco;
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
      const x = X0 + (i + .5) * PASO, z = Z0 + (j + .5) * PASO; let r = rs.find((q) => dentro(q.contorno, x, z));
      if (!r && dentro(casco, x, z)) r = rs.map((q) => [aBorde(q.contorno, x, z), q]).sort((a, b) => a[0] - b[0])[0][1];      // el grueso de los muros, para las puertas
      if (r) d[(j * W + i) * 4 + k] = NUM[grupo(r.id)];
    }
  });
  const t = new THREE.DataTexture(d, W, H, THREE.RGBAFormat); t.magFilter = t.minFilter = THREE.NearestFilter; t.needsUpdate = true; return t;
}

const brilla = (m) => m.emissive && !m.emissiveMap && m.emissive.getHex() && (m.userData.brillo ?? m.emissiveIntensity) > 0;
/** De dónde sale la luz de una lámpara puesta. g es su grupo; colgada, si va del techo. */
export function luzDe(g, colgada) {
  const c = new THREE.Box3(), i = g.matrixWorld.clone().invert(); let si = false, abierta = false;
  g.traverse((o) => { if (!o.isMesh || ![].concat(o.material).some(brilla)) return; const b = o.geometry.boundingBox || (o.geometry.computeBoundingBox(), o.geometry.boundingBox); si = true; abierta ||= !!o.geometry.parameters?.openEnded; c.union(b.clone().applyMatrix4(o.matrixWorld).applyMatrix4(i)); });
  if (!si) { if (!colgada) return []; c.setFromObject(g).applyMatrix4(i); }
  const m = c.getCenter(new THREE.Vector3()); if (abierta) return [[m, 1]];                         // pantalla abierta: la bombilla, dentro
  const s = [[new THREE.Vector3(m.x, c.min.y - .04, m.z), colgada ? 1 : .5]]; if (!colgada) s.push([new THREE.Vector3(m.x, c.max.y + .04, m.z), .5]); return s;      // si es cerrada, por fuera
}
export function enciende(g, noche) { g.traverse((o) => { if (o.isMesh) for (const m of [].concat(o.material)) if (brilla(m)) { m.userData.brillo ??= m.emissiveIntensity; m.emissiveIntensity = m.userData.brillo * (noche ? 3 : 1); } }); }
/** Enciende en la vista rápida estas luces ([] = de día). */
export function alumbra(luces) {
  u.cuantas.value = Math.min(MAX, luces.length); if (!luces.length) return; u.mapaSalas.value ||= mapa(); for (const r of u.rebote.value) r.set(0, 0, 0);
  luces.slice(0, MAX).forEach((l, i) => {
    const n = NUM[grupo(l.sala)], area = plano.habitaciones.filter((r) => grupo(r.id) === grupo(l.sala)).reduce((s, r) => s + r.area, 0), k = l.fuerza * .9 / (area + 4);
    u.sitioLuz.value[i].set(l.x, l.y, l.z, n); u.colorLuz.value[i].set(CALIDA.r * l.fuerza, CALIDA.g * l.fuerza, CALIDA.b * l.fuerza, 0); u.rebote.value[n].add(new THREE.Vector3(CALIDA.r, CALIDA.g, CALIDA.b).multiplyScalar(k));
  });
}
/** Las miniaturas siempre se retratan de día: quita las luces y devuelve cómo ponerlas otra vez. */
export function aLuzDeDia() { const n = u.cuantas.value; u.cuantas.value = 0; return () => { u.cuantas.value = n; }; }
/** Las mismas luces para la foto. */
export function lucesFoto(luces) {
  const g = new THREE.Group(); for (const l of luces) {
    const o = new THREE.PointLight(CALIDA, l.fuerza, 0, 2); o.position.set(l.x, l.y, l.z);
    o.userData = l; g.add(o);
  } return g;
}
