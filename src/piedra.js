// Piedra con relieve de verdad: cada piedra es un trozo irregular que sobresale lo suyo, con la junta hundida. La geometría no cambia
// nunca; al pintarla solo cambian los colores de sus puntos, así que el relieve se conserva.
import * as THREE from 'three';
import plano from './plano.json';
import { uvMetros } from './acabados.js';

export const MAMPOSTERIA = { t: 'relieve', c: '#cdb083', p: { modo: 'natural', jc: '#94805f' } };
const DE_FUERA = { t: 'relieve', c: '#bd9c66', p: { modo: 'natural', jc: '#7d6846' } };
const azar = (i, j, s) => { const v = Math.sin(i * 127.1 + j * 311.7 + s * 74.7) * 43758.5453; return v - Math.floor(v); };
const suave = (v, a, b) => { const k = Math.max(0, Math.min(1, (v - a) / (b - a))); return k * k * (3 - 2 * k); };
const GRUESO = .34, FINO = .21;
function piedraEn(u, v, s) {                          // qué piedra hay en ese punto y cuánto falta para la junta
  u += .035 * Math.sin(v * 9 + s) + .012 * Math.sin(v * 31); v += .03 * Math.sin(u * 8 + s * 2) + .01 * Math.sin(u * 37); const i = Math.floor(u / GRUESO), j = Math.floor(v / FINO); let a = 9, b = 9, id = 0, A = null, B = null;
  for (let q = -1; q <= 1; q++) for (let w = -1; w <= 1; w++) { const I = i + q, J = j + w, x = (I + .5 + (azar(I, J, s) - .5) * .85) * GRUESO, y = (J + .5 + (azar(J, I, s + 3) - .5) * .8) * FINO, d = Math.hypot((u - x) * .8, v - y); if (d < a) { b = a; B = A; a = d; A = [x, y]; id = azar(I, J, s + 9); } else if (d < b) { b = d; B = [x, y]; } }
  return [id, B ? (b * b - a * a) / (2 * Math.hypot((A[0] - B[0]) * .8, A[1] - B[1])) : 0];
}
/** Un paño de piedra por el camino que marcan los puntos [x, z] (con la cara hacia su derecha), entre y0 y techo(x, z). */
export function geoPiedra(camino, y0, techo, semilla = 1, paso = .028, base = y0) {
  const tramos = camino.slice(1).map((b, i) => { const a = camino[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]); return { a, L, d: [(b[0] - a[0]) / L, (b[1] - a[1]) / L] }; }), us = [];
  tramos.forEach((t, k) => { const n = Math.max(2, Math.round(t.L / paso)), s0 = tramos.slice(0, k).reduce((s, q) => s + q.L, 0); for (let i = k ? 1 : 0; i <= n; i++) { const l = t.L * i / n, sig = i === n && tramos[k + 1]; let nx = -t.d[1], nz = t.d[0]; if (sig) { nx -= sig.d[1]; nz += sig.d[0]; } us.push({ x: t.a[0] + t.d[0] * l, z: t.a[1] + t.d[1] * l, n: [nx, nz], s: s0 + l }); } });
  const P = [], I = [], id = [], junta = [], U = [], alto = Math.max(...us.map((q) => techo(q.x, q.z))) - y0, m = Math.max(2, Math.round(alto / paso)), W = us.length;
  for (let j = 0; j <= m; j++) for (const q of us) { const T = techo(q.x, q.z), v = Math.min(T, y0 + alto * j / m), [k, d] = piedraEn(q.s, v - y0 + base, semilla), f = suave(d, .004, .034), r = f * (.022 + .034 * k) + .004 * f * (Math.sin(q.s * 61 + k * 40) * Math.sin(v * 53 + k * 20));
    P.push(q.x + q.n[0] * r, v, q.z + q.n[1] * r); id.push(k); junta.push(suave(d, .003, .017)); U.push(q.s, v); }
  for (let j = 0; j < m; j++) for (let i = 0; i < W - 1; i++) { const k = j * W + i; I.push(k, k + 1, k + W, k + 1, k + W + 1, k + W); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(P.length / 3 * 4).fill(1), 4)); /* de cuatro: el trazador de la foto lee mal los de tres */ g.setIndex(I); g.computeVertexNormals(); g.userData = { id, junta }; return g;
}
export function pintaPiedra(o, a) {
  const { id, junta } = o.geometry.userData, C = o.geometry.attributes.color, n = (a.p?.modo || 'natural') === 'natural', c = new THREE.Color(a.c), j = new THREE.Color(n ? a.p?.jc || MAMPOSTERIA.p.jc : a.c), firma = [a.c, n, a.p?.jc].join(); if (o.userData.firma === firma) return; o.userData.firma = firma;
  const hsl = c.getHSL({}), tonos = Array.from({ length: 24 }, (_, k) => new THREE.Color().setHSL((hsl.h - .018 + azar(k, 1, 5) * .026 + 1) % 1, Math.min(1, hsl.s * (.7 + .6 * azar(k, 2, 5))), Math.min(.97, hsl.l * (.8 + .36 * azar(k, 3, 5))))), t = new THREE.Color();
  for (let i = 0; i < id.length; i++) { t.copy(j).lerp(n ? tonos[Math.floor(id[i] * 23.99)] : c, junta[i]); C.setXYZ(i, t.r, t.g, t.b); } C.needsUpdate = true; o.material.userData.t = 'relieve';
}

const caja = (g, m, x0, x1, y0, y1, z0, z1, datos) => { const o = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), m); o.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); o.castShadow = o.receiveShadow = true; Object.assign(o.userData, datos); g.add(o); return uvMetros(o); };
/** El hogar del salón, entre los dos pilares de piedra: bancada y jambas de ladrillo, fondo negro y viga de madera. */
export function crearHogar(ladrillo, viga, negro) {
  const g = new THREE.Group(), [x0, z0, x1, z1] = plano.chimenea.hogar, l = { pick: 'ladrillo', id: 'ladrillo', planta: 'b' }, v = { pick: 'viga', id: 'viga', planta: 'b' }, J = .2, zj = z1 - .27, B = .42, A = 1.32;
  caja(g, ladrillo, x0, x1, 0, B, z0, z1, l); caja(g, ladrillo, x0, x0 + J, B, A, zj, z1, l); caja(g, ladrillo, x1 - J, x1, B, A, zj, z1, l); caja(g, ladrillo, x0 + J, x1 - J, A - .14, A, zj, z1, l);
  caja(g, negro, x0 + J, x1 - J, B, A - .14, z1 - .03, z1, l); for (const s of [x0 + J, x1 - J - .012]) caja(g, negro, s, s + .012, B, A - .14, zj + .03, z1, l); caja(g, negro, x0 + J, x1 - J, B, B + .012, zj + .03, z1, l);
  caja(g, viga, x0 - .13, x1 + .13, A, A + .17, z1 - .4, z1, v);
  const xc = (x0 + x1) / 2; for (const [dx, dy, dz, r] of [[0, .07, -.1, .3], [.03, .07, -.17, -.2], [0, .15, -.13, .1]]) { const o = new THREE.Mesh(new THREE.CylinderGeometry(.04, .045, .42, 9), viga); o.rotation.set(0, r, Math.PI / 2); o.position.set(xc + dx, B + dy, z1 + dz); o.castShadow = true; Object.assign(o.userData, v); g.add(o); }
  return g;
}
/** La chimenea por fuera, en la fachada de poniente: el cuerpo de piedra hasta el alero, el hogar del jardín y el muro que sale de la esquina. */
export function crearChimeneaFuera(ladrillo, viga, negro, piedra, suelo) {
  const g = new THREE.Group(), [x0, z0, x1, z1] = plano.chimenea.cuerpo, [mx0, mz0, mx1, mz1] = plano.chimenea.muro, CU = plano.cubierta, COTA = plano.alto.b + plano.forjado, techo = (x, z) => COTA + CU.alto - CU.cae * Math.abs(z - CU.z) + .02, y0 = -.6;
  const con = (geo, a) => { const o = new THREE.Mesh(geo, piedra); o.castShadow = o.receiveShadow = true; o.userData.fuera = 1; pintaPiedra(o, a); g.add(o); return o; };
  con(geoPiedra([[x0, z0], [x0, z1], [x1, z1], [x1, z0]], y0, techo, 4, .045), DE_FUERA); con(geoPiedra([[-4.031, z0 + .004], [x0, z0 + .004]], y0, () => plano.alto.b, 6, .05), DE_FUERA);
  // el hogar de fuera, en la punta del cuerpo que toca el muro
  const a = x0 + .22, b = a + .72, f = z1 + .05, p = z1 + .12, h = {}; caja(g, negro, a, b, .2, 1.12, z1 - .02, f + .015, h); for (const s of [a - .13, b]) caja(g, ladrillo, s, s + .13, .2, 1.12, z1 - .02, p, h); caja(g, ladrillo, a - .13, b + .13, .1, .2, z1 - .02, z1 + .4, h); caja(g, viga, a - .22, b + .22, 1.12, 1.3, z1 - .02, z1 + .2, h);
  // el muro de contención, con el terreno a su altura por detrás
  const cima = (x, z) => 1.5 - .5 * Math.max(0, Math.min(1, (z - 11) / 2)); con(geoPiedra([[mx0, mz0], [mx0, mz1], [mx1, mz1], [mx1, mz0]], -.8, cima, 7, .05), { ...MAMPOSTERIA, c: '#a89a83', p: { modo: 'natural', jc: '#7d7363' } });
  const P = [], q = (x, z) => P.push(x, cima(x, z), z); for (const [s, t] of [[mz0, 11], [11, 12], [12, mz1]]) { q(mx0, s); q(mx0, t); q(mx1, s); q(mx1, s); q(mx0, t); q(mx1, t); } const T = new THREE.BufferGeometry(); T.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); T.computeVertexNormals(); const tapa = new THREE.Mesh(T, new THREE.MeshStandardMaterial({ color: '#8f8472', roughness: .95 })); tapa.userData.fuera = 1; tapa.receiveShadow = true; g.add(uvMetros(tapa));
  return g;
}
/** El tejado a dos aguas con sus aleros; solo se pone al pasear, para no tapar la casa en el plano. */
export function crearTejado(plegada) {
  const g = new THREE.Group(), CU = plano.cubierta, COTA = plano.alto.b + plano.forjado, T = (z) => COTA + CU.alto - CU.cae * Math.abs(z - CU.z), mat = (c, o) => new THREE.MeshStandardMaterial({ color: c, roughness: .85, ...o }), teja = mat('#b9684a', { side: THREE.DoubleSide }), alero = mat('#3f2a20', { side: THREE.DoubleSide }), barro = mat('#a85a3a');
  const pon = (geo, m) => { const o = new THREE.Mesh(geo, m); o.castShadow = o.receiveShadow = true; o.userData.fuera = 1; g.add(o); return o; }, S = .03, G = .2;
  for (const c of plano.tejado.faldones) { pon(plegada(c, (z) => T(z) + S + G, true), teja); pon(plegada(c, (z) => T(z) + S, false), alero); }
  const B = plano.tejado.borde, P = [], C = []; B.forEach((a, i) => { const b = B[(i + 1) % B.length], cs = (a[1] - CU.z) * (b[1] - CU.z) < 0 ? [a, [a[0], CU.z], b] : [a, b]; for (let k = 1; k < cs.length; k++) { const [p, q] = [cs[k - 1], cs[k]], v = (r, y) => P.push(r[0], T(r[1]) + S + y, r[1]); v(p, 0); v(q, 0); v(p, G); v(p, G); v(q, 0); v(q, G); } });
  const F = new THREE.BufferGeometry(); F.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); F.computeVertexNormals(); pon(F, alero);
  // las hileras de tejas
  const dentro = (c, x, z) => { let s = false; for (let i = 0, j = c.length - 1; i < c.length; j = i++) if ((c[i][1] > z) !== (c[j][1] > z) && x < (c[j][0] - c[i][0]) * (z - c[i][1]) / (c[j][1] - c[i][1]) + c[i][0]) s = !s; return s; };
  for (const c of plano.tejado.faldones) for (let x = Math.min(...c.map((q) => q[0])) + .12; x < Math.max(...c.map((q) => q[0])); x += .24) {
    const zs = [...new Set(c.map((q) => q[1]))].sort((a, b) => a - b); let ini = null; const tira = (a, b) => { for (let k = 0; k < 5; k++) { const [s, t] = [k, k + 1].map((e) => Math.PI * e / 5), v = (z, e) => C.push(x - Math.cos(e) * .085, T(z) + S + G + Math.sin(e) * .07, z); v(a, s); v(b, s); v(a, t); v(a, t); v(b, s); v(b, t); } };
    for (let k = 1; k < zs.length; k++) { const si = dentro(c, x, (zs[k - 1] + zs[k]) / 2); if (si && ini === null) ini = zs[k - 1]; if (ini !== null && (!si || k === zs.length - 1)) { tira(ini, si ? zs[k] : zs[k - 1]); ini = null; } }
  }
  const H = new THREE.BufferGeometry(); H.setAttribute('position', new THREE.Float32BufferAttribute(C, 3)); H.computeVertexNormals(); pon(H, teja);
  const cum = pon(new THREE.CylinderGeometry(.13, .13, Math.max(...B.map((q) => q[0])) - Math.min(...B.map((q) => q[0])), 12, 1, false).rotateZ(Math.PI / 2), teja); cum.position.set((Math.max(...B.map((q) => q[0])) + Math.min(...B.map((q) => q[0]))) / 2, T(CU.z) + S + G, CU.z);
  const [x0, z0, x1, z1, h] = plano.tejado.chimenea, y = T((z0 + z1) / 2); caja(g, barro, x0, x1, T(z0) + S, y + G + h, z0, z1, { fuera: 1 }); caja(g, mat('#c9b9a4'), x0 - .08, x1 + .08, y + G + h, y + G + h + .07, z0 - .08, z1 + .08, { fuera: 1 });
  for (const x of [x0 + .18, x1 - .18]) { const o = pon(new THREE.CylinderGeometry(.09, .11, .3, 14), barro); o.position.set(x, y + G + h + .2, (z0 + z1) / 2); } return g;
}
