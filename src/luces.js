// La casa de noche: qué luces hay y cómo alumbran en la vista rápida. Cada luz solo llega a su estancia (un mapa dice
// de qué estancia es cada punto), así no atraviesa paredes ni suelos sin tener que calcular sombras de todas.
import * as THREE from 'three';
import { plano, habs, COTA, dentro, aBorde } from './casa.js';

const MAX = 40, UNE = { vacio: 'salon', despacho: 'distribuidor', 'escalera-p': 'distribuidor', 'escalera-b': 'hall', terraza: 'porche' };      // las que están abiertas entre sí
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
  if (salaN > 0. && donde.y > (qS.b > .5 ? -.4 : -.02)) {
    #if defined( RE_IndirectDiffuse )
    irradiance += rebote[int(salaN)];
    #endif
    for (int i = 0; i < ${MAX}; i++) {
      if (i >= cuantas) break; if (abs(sitioLuz[i].w - salaN) > .5) continue;
      vec3 haciaL = sitioLuz[i].xyz - donde; float r2 = dot(haciaL, haciaL); haciaL /= sqrt(r2);
      IncidentLight laLuz; laLuz.color = colorLuz[i].rgb * (colorLuz[i].w > .5 ? smoothstep(.1, .6, haciaL.y) : 1.) / max(r2, .06); laLuz.direction = deVista * haciaL; laLuz.visible = true;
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
      if (r) d[(j * W + i) * 4 + k] = NUM[grupo(r.id)]; if (r?.fuera) d[(j * W + i) * 4 + 2] = 255;
    }
  });
  const t = new THREE.DataTexture(d, W, H, THREE.RGBAFormat); t.magFilter = t.minFilter = THREE.NearestFilter; t.needsUpdate = true; return t;
}

// ---- luces del techo: las normales de cualquier casa, repartidas según el tamaño ----
export const FOCOS = plano.habitaciones.filter((r) => !r.id.startsWith('escalera') && r.id !== 'vacio' && r.id !== 'terraza').flatMap((r) => {
  const xs = r.contorno.map((c) => c[0]), zs = r.contorno.map((c) => c[1]), x0 = Math.min(...xs), z0 = Math.min(...zs), w = Math.max(...xs) - x0, l = Math.max(...zs) - z0, nx = Math.max(1, Math.round(w / 3.2)), nz = Math.max(1, Math.round(l / 3.2)); let s = [];
  for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { const x = x0 + (i + .5) / nx * w, z = z0 + (j + .5) / nz * l; if (dentro(r.contorno, x, z) && aBorde(r.contorno, x, z) > .35) s.push([x, z]); }
  if (!s.length) { let mejor = [-1]; for (let x = x0; x < x0 + w; x += .15) for (let z = z0; z < z0 + l; z += .15) if (dentro(r.contorno, x, z)) { const q = aBorde(r.contorno, x, z); if (q > mejor[0]) mejor = [q, x, z]; } s = [mejor.slice(1)]; }
  return s.map(([x, z]) => {                          // en la doble altura del salón cuelgan del techo de arriba
    const alta = r.id === 'salon' && dentro(habs.vacio.contorno, x, z), pl = alta ? 'p' : r.planta, y = COTA[pl] + plano.alto[pl];
    return { foco: 1, sala: r.id, planta: r.planta, x, y, z, fuerza: 9 * ((y - COTA[r.planta]) / 2.6) ** 1.6 * Math.min(1.3, Math.sqrt(r.area / s.length / 6)) };
  });
});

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
    const n = NUM[grupo(l.sala)], area = plano.habitaciones.filter((r) => grupo(r.id) === grupo(l.sala)).reduce((s, r) => s + r.area, 0), k = l.fuerza * (l.foco ? .55 : .9) / (area + 4) * (habs[l.sala].fuera ? .3 : 1);
    u.sitioLuz.value[i].set(l.x, l.y - (l.foco ? .05 : 0), l.z, n); u.colorLuz.value[i].set(CALIDA.r * l.fuerza, CALIDA.g * l.fuerza, CALIDA.b * l.fuerza, l.foco ? 1 : 0); u.rebote.value[n].add(new THREE.Vector3(CALIDA.r, CALIDA.g, CALIDA.b).multiplyScalar(k));
  });
}
/** Las miniaturas siempre se retratan de día: quita las luces y devuelve cómo ponerlas otra vez. */
export function aLuzDeDia() { const n = u.cuantas.value; u.cuantas.value = 0; return () => { u.cuantas.value = n; }; }
/** Las mismas luces para la foto. */
export function lucesFoto(luces) {
  const g = new THREE.Group(); for (const l of luces) {
    let o; if (l.foco) { o = new THREE.SpotLight(CALIDA, l.fuerza, 0, 1.4, 1, 2); o.radius = .07; o.position.set(l.x, l.y - .03, l.z); o.target.position.set(l.x, l.y - 1, l.z); g.add(o.target); } else { o = new THREE.PointLight(CALIDA, l.fuerza, 0, 2); o.position.set(l.x, l.y, l.z); }
    o.userData = l; g.add(o);
  } return g;
}
/** Los focos que se ven en el techo. */
export function aros() {
  const g = new THREE.Group(), c = new THREE.CircleGeometry(.05, 24).rotateX(Math.PI / 2), m = new THREE.MeshBasicMaterial({ color: '#fff1da', toneMapped: false });
  for (const l of FOCOS) { const o = new THREE.Mesh(c, m); o.position.set(l.x, l.y - .006, l.z); g.add(o); } return g;
}
