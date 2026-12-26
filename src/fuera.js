// Lo que hay fuera de la casa, del vídeo: la solera de la terraza, el peldaño, el pilar, la jardinera de piedra y el césped.
import * as THREE from 'three';
import plano from './plano.json';
import { SUELOS, PAREDES, acabar, uvMetros } from './acabados.js';
import { crearFinca } from './finca.js';
import { crearChimeneaFuera, crearTejado } from './piedra.js';

const F = plano.fuera, porche = plano.habitaciones.find((r) => r.id === 'porche'), terraza = plano.habitaciones.find((r) => r.id === 'terraza');
const LADRILLO_FUERA = { t: 'ladrillo', c: '#c08a68', p: { w: 24, h: 5, jm: 10, jc: '#c9b9a2' } };
export const PIEDRA = { t: 'piedra', c: '#cfb184' }, OCRE = '#d0a05c';

function mata(n, [x0, x1], [y0, y1], [z0, z1], r, s) {      // hojas o flores sueltas, en montón
  let k = s; const azar = () => (k = (k * 16807) % 2147483647) / 2147483647, base = new THREE.OctahedronGeometry(r).toNonIndexed().attributes.position, P = [], v = new THREE.Vector3(), e = new THREE.Euler();
  for (let i = 0; i < n; i++) {
    const a = azar(), b = azar(), c = azar(), alto = 1 - .55 * Math.max(Math.abs(a - .5), Math.abs(b - .5)) * 2, q = .7 + azar() * .7; e.set(azar() * 6, azar() * 6, 0);
    for (let j = 0; j < base.count; j++) { v.fromBufferAttribute(base, j); v.y *= .45; v.multiplyScalar(q).applyEuler(e); P.push(x0 + (x1 - x0) * a + v.x, y0 + (y1 - y0) * alto * (.55 + .45 * c) + v.y, z0 + (z1 - z0) * b + v.z); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.computeVertexNormals(); return g;
}

export function crearFuera(fachada, sueloJardin, plegada) {
  const g = new THREE.Group(), mat = (c, o) => new THREE.MeshStandardMaterial({ color: c, roughness: .9, ...o }), con = (a, tabla) => { const m = mat('#fff'); acabar(m, a, tabla); return m; };
  const piedra = con(PIEDRA, PAREDES), arido = con({ t: 'arido', c: '#a39d92' }, SUELOS), barro = mat('#a85a3a', { roughness: .7 }), madera = mat('#4a3327'), C = F.cesped, BAJO = -.5;
  const pon = (geo, m, sombra = true) => { const o = new THREE.Mesh(geo, m); o.castShadow = sombra; o.receiveShadow = true; o.userData.fuera = 1; g.add(o); return o; };
  const caja = (x0, x1, y0, y1, z0, z1, m) => { const o = pon(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), m); o.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); return uvMetros(o); };
  // zócalo: la casa está algo más alta que el jardín
  const c = plano.plantas.b.casco, P = [], N = [], I = [];
  const banda = (si) => { P.length = N.length = I.length = 0; c.forEach((a, i) => { const b = c[(i + 1) % c.length]; if ((Math.max(a[0], b[0]) < -4 || a[1] < -7 && b[1] < -7) === si) return; const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = [-(b[1] - a[1]) / L, (b[0] - a[0]) / L], k = P.length / 3; for (const [q, y] of [[a, BAJO], [b, BAJO], [b, 0], [a, 0]]) { P.push(q[0], y, q[1]); N.push(n[0], 0, n[1]); } I.push(k, k + 1, k + 2, k, k + 2, k + 3); });
  const z = new THREE.BufferGeometry(); z.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); z.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); z.setIndex(I); const o = uvMetros(pon(z, fachada, false)); o.userData.fuera = 0; return o; }, zo = banda(true), detras = banda(false);
  const canto = uvMetros(pon(new THREE.ShapeGeometry(new THREE.Shape(c.map(([x, y]) => new THREE.Vector2(x, -y)))).rotateX(-Math.PI / 2), fachada, false)); canto.position.y = -.012; canto.userData.fuera = 0;
  // soleras y peldaños
  const [jx0, jz0, jx1, jz1] = F.jardinera, [px0, pz0, px1, pz1] = F.peldano, X = px0, ps = porche.contorno, ts = terraza.contorno, borde = Math.max(...ts.map((q) => q[0])), fin = Math.max(...ts.map((q) => q[1])), zc = ps[0][1], n = terraza.nivel;
  caja(X, jx1, BAJO, -.004, zc, jz0, barro); caja(X, jx0, BAJO, -.004, jz0, pz0, barro); caja(px0, px1, BAJO, n / 2, pz0, pz1, barro);
  caja(X, jx0, BAJO, n - .004, pz1, jz1, arido); caja(X, borde, BAJO, n - .004, jz1, fin, arido);
  caja(jx1, jx1 + .5, BAJO, C + .26, zc + .15, jz0 - .05, arido); caja(jx1 + .5, jx1 + 1.4, BAJO, C + .1, zc + .15, jz0 - .05, arido);      // bajada al jardín
  const v = plano.plantas.b.huecos.find((h) => h.a[0] > 1 && h.a[1] > 3 && h.b[1] < fin); caja(X, X + .05, -.05, -.002, v.a[1], v.b[1], barro);      // vierteaguas del ventanal
  caja(jx1 - .3, jx1 - .12, 0, plano.alto.b, .1, .28, madera);                       // pilar
  // jardinera
  const T = .4, g1 = .26; caja(jx0, jx1, BAJO, T, jz0, jz0 + g1, piedra); caja(jx0, jx1, BAJO, T, jz1 - g1, jz1, piedra); caja(jx0, jx0 + g1, BAJO, T, jz0 + g1, jz1 - g1, piedra); caja(jx1 - g1, jx1, BAJO, T, jz0 + g1, jz1 - g1, piedra); caja(jx0 + g1, jx1 - g1, BAJO, T - .1, jz0 + g1, jz1 - g1, mat('#5a4433'));
  const xs = [jx0 + .15, jx1 - .1], zs = [jz0 + .12, jz1 - .1]; pon(mata(420, xs, [T - .1, T + .22], zs, .06, 11), mat('#4f7d3a', { side: THREE.DoubleSide })); pon(mata(420, xs, [T, T + .33], zs, .05, 29), mat('#e25fa8', { side: THREE.DoubleSide }));
  // el jardín con su relieve, la chimenea por fuera y el tejado
  const grava = con({ t: 'arido', c: '#b3a78f' }, SUELOS), monte = con({ t: 'cesped', c: '#8a9d63' }, SUELOS), finca = crearFinca({ suelo: sueloJardin, grava, monte }), tejado = crearTejado(plegada); tejado.traverse((o) => { o.raycast = () => {}; }); g.add(finca.cuerpo, finca.fuera, tejado);
  const chimenea = crearChimeneaFuera(con(LADRILLO_FUERA, PAREDES), madera, mat('#17130f'), mat('#fff', { vertexColors: true, roughness: .95 })); g.add(chimenea);
  // piedra en el cuerpo de la cocina y en el testero del salón
  const cara = (a, b, nx, nz) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), o = pon(new THREE.PlaneGeometry(L, plano.alto.b), piedra, false); o.position.set((a[0] + b[0]) / 2 + nx * .006, plano.alto.b / 2, (a[1] + b[1]) / 2 + nz * .006); o.rotation.y = Math.atan2(nx, nz); return uvMetros(o); };
  const co = plano.plantas.b.huecos.find((h) => h.a[0] > 4.5), lados = [cara([4.953, co.b[1]], [4.953, zc], 1, 0), chimenea];
  const base = mat('#dfe4e2'); canto.material = base; const pie = mat('#c6c9c4'); return { g, jardin: finca.suelo, entorno: finca.fuera, maqueta: finca.maqueta, arboles: finca.arboles, setos: finca.setos, curvas: finca.curvas, fondo: finca.fondo, tejado, lados, zocalo(entera, solo) { canto.visible = !solo; detras.visible = !solo; zo.material = detras.material = entera || solo ? fachada : pie; } };      // en el plano de la planta baja, una base discreta
}
