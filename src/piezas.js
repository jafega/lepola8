// Construye en three.js un mueble descrito por Claude como una lista de piezas (el formato está en server/claude.py).
// Son datos, no código: cada número se limita aquí, venga lo que venga.
import * as THREE from 'three';
import { toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const V = THREE.Vector3;
const n = (v, def, a = -12, b = 12) => { v = Number(v); return Number.isFinite(v) ? Math.min(b, Math.max(a, v)) : def; };
const tri = (v, def, a, b) => [0, 1, 2].map((i) => n(v?.[i], def[i], a, b));
const TIPO = {
  tela: { roughness: .95 }, terciopelo: { roughness: .8, sheen: .6, sheenRoughness: .4 }, cuero: { roughness: .48 }, madera: { roughness: .62 }, metal: { roughness: .32, metalness: .85 },
  vidrio: { roughness: .05, transparent: true, opacity: .28, depthWrite: false }, plastico: { roughness: .42 }, piedra: { roughness: .35 }, mimbre: { roughness: .9 }, papel: { roughness: .95 }, luz: { roughness: .9, brillo: .35 },
};
export const nombreMaterial = (k, m) => String(m?.nombre || k).slice(0, 30);

function material(k, m) {
  const { brillo, ...o } = TIPO[m?.tipo] || { roughness: .8 }, color = /^#[0-9a-f]{6}$/i.test(m?.color) ? m.color : '#bbbbbb';
  const x = new (o.sheen ? THREE.MeshPhysicalMaterial : THREE.MeshStandardMaterial)({ color, side: THREE.DoubleSide, ...o }); if (o.sheen) x.sheenColor.set(color).lerp(new THREE.Color('#fff'), .3);
  if (brillo) { x.emissive.set('#ffdca8'); x.emissiveIntensity = brillo; } x.name = k; x.userData.tipo = Object.hasOwn(TIPO, m?.tipo) ? m.tipo : 'plastico'; return x;
}
function cojin(w, h, d, panza) {                      // superelipsoide aplastado: esquinas blandas y centro hinchado
  const g = new THREE.BoxGeometry(2, 2, 2, 14, 6, 14), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i), y = p.getY(i), z = p.getZ(i); const e = 6, L = (Math.abs(x) ** e + Math.abs(z) ** e) ** (1 / e) || 1, m = Math.max(Math.abs(x), Math.abs(z)); x *= m / L; z *= m / L;
    const borde = 1 - (1 - (1 - Math.min(1, Math.abs(x)) ** 4) * (1 - Math.min(1, Math.abs(z)) ** 4)) * (.25 + .55 * panza); p.setXYZ(i, x * w / 2 * (1 - .03 * Math.abs(y)), y * h / 2 * borde, z * d / 2 * (1 - .03 * Math.abs(y)));
  }
  g.computeVertexNormals(); return g;
}
const puntos = (l, k) => (Array.isArray(l) ? l : []).slice(0, 100).filter((q) => Array.isArray(q)).map((q) => Array.from({ length: k }, (_, i) => n(q[i], 0)));
function geometria(p) {
  const t = tri(p.t, [.1, .1, .1], .001);
  if (p.f === 'caja') { const r = Math.min(n(p.radio, 0, 0, 2), ...t.map((v) => v / 2.02)); return r > .0015 ? new RoundedBoxGeometry(...t, r > .02 ? 4 : 2, r) : new THREE.BoxGeometry(...t); }
  if (p.f === 'cojin') return cojin(...t, n(p.panza, .3, 0, 1));
  if (p.f === 'cilindro') return new THREE.CylinderGeometry(n(p.r1, .02, 0, 6), n(p.r2 ?? p.r1, .02, 0, 6), n(p.h, .1, .001), Math.max(n(p.r1, 0), n(p.r2, 0)) > .06 ? 48 : 18);
  if (p.f === 'esfera') return new THREE.SphereGeometry(.5, 32, 20).scale(...t);
  if (p.f === 'aro') return new THREE.TorusGeometry(n(p.R, .1, .002, 6), n(p.grosor, .01, .001, 1), 12, 56, n(p.arco, 360, 1, 360) * Math.PI / 180);
  if (p.f === 'tubo') {
    const l = puntos(p.puntos, 3).map((q) => new V(...q)).filter((q, i, a) => !i || q.distanceTo(a[i - 1]) > 1e-4); if (l.length < 2) return null;
    let c; if (p.curvo) c = new THREE.CatmullRomCurve3(l, false, 'centripetal'); else { c = new THREE.CurvePath(); l.slice(1).forEach((q, i) => c.add(new THREE.LineCurve3(l[i], q))); }
    return new THREE.TubeGeometry(c, Math.min(240, (l.length - 1) * (p.curvo ? 10 : 12)), n(p.grosor, .01, .001, 1), 12);
  }
  if (p.f === 'torno') {
    let l = puntos(p.puntos, 2).map(([r, y]) => new THREE.Vector2(Math.max(0, r), y)); if (l.length < 2) return null;
    if (p.curvo && l.length > 2) l = new THREE.SplineCurve(l).getPoints(Math.min(120, l.length * 8)).map((q) => (q.x = Math.max(0, q.x), q)); return new THREE.LatheGeometry(l, 56);
  }
  if (p.f === 'perfil') {
    const l = puntos(p.puntos, 2).map((q) => new THREE.Vector2(...q)); if (l.length < 3) return null;
    if (l[0].distanceTo(l.at(-1)) < 1e-5) l.pop();
    const f = n(p.fondo, .02, .001), caja = new THREE.Box2().setFromPoints(l).getSize(new THREE.Vector2()), area = Math.abs(THREE.ShapeUtils.area(l)), largo = l.reduce((t, q, i) => t + q.distanceTo(l[(i + 1) % l.length]), 0), b = Math.min(n(p.radio, 0, 0, .3), f / 2.02, area / largo * .55, Math.min(caja.x, caja.y) / 4), s = new THREE.Shape(); if (p.curvo) { s.moveTo(l[0].x, l[0].y); s.splineThru([...l.slice(1), l[0]]); } else s.setFromPoints(l);
    const g = new THREE.ExtrudeGeometry(s, { depth: f - 2 * b, bevelEnabled: b > 0, bevelThickness: b, bevelSize: b, bevelOffset: -b, bevelSegments: 3, curveSegments: 40 }); g.translate(0, 0, b - f / 2); return toCreasedNormals(g, .7);
  }
  return null;
}
export function construyePiezas(m) {
  const g = new THREE.Group(), mats = {}; for (const [k, v] of Object.entries(m.materiales || {}).slice(0, 20)) mats[k] = material(k, v);
  const otro = Object.values(mats)[0] || material('unico', {}); let total = 0;
  for (const p of (m.piezas || []).slice(0, 400)) {
    let geo; try { geo = geometria(p || {}); } catch { geo = null; } if (!geo) continue;
    const mat = (Object.hasOwn(mats, p.m) && mats[p.m]) || otro, pos = tri(p.p, [0, 0, 0]), rot = tri(p.r, [0, 0, 0], -3600, 3600).map((v) => v * Math.PI / 180);
    const veces = Array.isArray(p.repite) ? Math.round(n(p.repite[0], 1, 1, 60)) : 1, d = tri(p.repite?.[1], [0, 0, 0]), ejes = [[1, 1]]; if (/x/.test(p.espejo)) ejes.push([-1, 1]); if (/z/.test(p.espejo)) ejes.push(...ejes.map(([x]) => [x, -1]));
    for (let i = 0; i < veces; i++) for (const [sx, sz] of ejes) {
      if (++total > 1500) return g;
      const o = new THREE.Mesh(geo, mat); if (p.e) o.scale.set(...tri(p.e, [1, 1, 1], .001, 1000)); o.position.set(...pos.map((v, j) => v + d[j] * i)); o.rotation.set(...rot);
      if (sx * sz === 1 && sx === 1) g.add(o); else { const e = new THREE.Group(); e.scale.set(sx, 1, sz); e.add(o); g.add(e); }
    }
  }
  return g;
}

/** Al revés: describe como piezas un mueble del catálogo, para que Claude parta de él. nombreDe(material) -> { clave, nombre, tipo }. */
export function aPiezas(g, nombre, medidas, nombraMat) {
  g.updateMatrixWorld(true); const materiales = {}, claves = new Map(), piezas = [], r = (v) => +v.toFixed(4), inv = g.matrixWorld.clone().invert(), p = new V(), q = new THREE.Quaternion(), s = new V(), M = new THREE.Matrix4();
  g.traverse((o) => {
    if (!o.isMesh) return; const m = [].concat(o.material)[0], geo = o.geometry, a = geo.parameters || {};
    if (!claves.has(m)) { const d = nombraMat(m), mismo = Object.entries(materiales).find(([, x]) => x.color === d.color && x.tipo === d.tipo && !d.fija); if (mismo) claves.set(m, mismo[0]); else { let k = d.clave; for (let i = 2; materiales[k]; i++) k = d.clave + i; materiales[k] = { nombre: d.nombre, color: d.color, tipo: d.tipo }; claves.set(m, k); } }
    M.multiplyMatrices(inv, o.matrixWorld).decompose(p, q, s); const e = new THREE.Euler().setFromQuaternion(q), x = { m: claves.get(m) }; let c = null;
    if (geo.type === 'BoxGeometry' || geo.type === 'RoundedBoxGeometry') Object.assign(x, { f: 'caja', t: [a.width * s.x, a.height * s.y, a.depth * s.z].map(r) }, a.radius && { radio: r(a.radius) });
    else if (geo.type === 'CylinderGeometry') { const k = Math.abs(s.x - s.z) < 1e-4; Object.assign(x, { f: 'cilindro', r1: r(a.radiusTop * (k ? s.x : 1)), r2: r(a.radiusBottom * (k ? s.x : 1)), h: r(a.height * s.y) }, !k && { e: [s.x, 1, s.z].map(r) }); }
    else if (geo.type === 'TorusGeometry') Object.assign(x, { f: 'aro', R: r(a.radius * s.x), grosor: r(a.tube * s.x), arco: r(a.arc * 180 / Math.PI) });
    else { geo.computeBoundingBox(); const b = geo.boundingBox, t = b.getSize(new V()).multiply(s); c = b.getCenter(new V()).multiply(s).applyQuaternion(q); Object.assign(x, { f: geo.type === 'SphereGeometry' ? 'esfera' : 'caja', t: [t.x, t.y, t.z].map((v) => r(Math.max(.002, v))) }); }
    if (c) p.add(c); x.p = [p.x, p.y, p.z].map(r); const giro = [e.x, e.y, e.z].map((v) => +(v * 180 / Math.PI).toFixed(1)); if (giro.some(Boolean)) x.r = giro; piezas.push(x);
  });
  return { nombre, medidas: medidas.map(r), materiales, piezas };
}
