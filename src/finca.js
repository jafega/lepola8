// El jardín: el relieve y el cierre de la parcela (cartografía pública de la Diputación Foral de Bizkaia, celdas de 5 m), el camino de
// entrada, el muro de piedra que sujeta el terreno junto a la chimenea y la vegetación que se ve en la foto aérea y en los vídeos.
import * as THREE from 'three';
import plano from './plano.json';
import finca from './finca.json';

const dentro = (c, x, z) => { let s = false; for (let i = 0, j = c.length - 1; i < c.length; j = i++) if ((c[i][1] > z) !== (c[j][1] > z) && x < (c[j][0] - c[i][0]) * (z - c[i][1]) / (c[j][1] - c[i][1]) + c[i][0]) s = !s; return s; };
const rect = ([a, b, c, d]) => [[a, b], [c, b], [c, d], [a, d]];
const lejos = (c, x, z) => { let m = 1e9; for (let i = 0; i < c.length; i++) { const [a, b] = c[i], [e, f] = c[(i + 1) % c.length], u = e - a, v = f - b, k = Math.max(0, Math.min(1, ((x - a) * u + (z - b) * v) / (u * u + v * v || 1))); m = Math.min(m, Math.hypot(a + u * k - x, b + v * k - z)); } return m; };
const suave = (v, a, b) => { const k = Math.max(0, Math.min(1, (v - a) / (b - a))); return k * k * (3 - 2 * k); };
const C = plano.fuera.cesped, casco = plano.plantas.b.casco, MURO = plano.chimenea.muro, VALLA = finca.valla;
const pisos = [casco, ...plano.habitaciones.filter((r) => r.fuera && r.id !== 'jardin').map((r) => r.contorno), rect(plano.fuera.jardinera), rect(plano.fuera.peldano), rect(plano.chimenea.cuerpo)];
const cercaCasa = (x, z) => pisos.some((c) => dentro(c, x, z)) ? 0 : Math.min(...pisos.map((c) => lejos(c, x, z)));
const aCamino = (x, z) => { let m = 1e9; for (let i = 1; i < finca.camino.length; i++) m = Math.min(m, lejos([finca.camino[i - 1], finca.camino[i]], x, z)); return m; };

function natural(x, z) {
  const { x0, z0, paso, nx, nz, alturas: H } = finca, a = Math.max(0, Math.min(nx - 1.001, (x - x0) / paso)), b = Math.max(0, Math.min(nz - 1.001, (z - z0) / paso)), i = Math.floor(a), j = Math.floor(b), u = a - i, v = b - j;
  return (H[j][i] * (1 - u) + H[j][i + 1] * u) * (1 - v) + (H[j + 1][i] * (1 - u) + H[j + 1][i + 1] * u) * v;
}
/** Altura del terreno: junto a la casa, un rellano; detrás del muro de la chimenea, más alto; en lo demás, el de la cartografía. */
export function terreno(x, z) {
  let h = natural(x, z); const alto = x < MURO[2] - .15 ? suave(z, 2, 7.6) * (1 - suave(z, 13, 19)) * (1 - suave(-x, 8, 13)) : 0;
  const d = cercaCasa(x, z), norte = x < -4 || z < -8; h = C + (h - C) * suave(d, norte ? .5 : 1, norte ? 4 : 6); return alto ? h + (Math.max(h, 1.35) - h) * alto : h;
}

const malla = (P, I, m, uv = true) => {
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); if (I) g.setIndex(I); g.computeVertexNormals();
  if (uv) { const U = []; for (let i = 0; i < P.length; i += 3) U.push(P[i], -P[i + 2]); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); }
  const o = new THREE.Mesh(g, m); o.receiveShadow = true; o.userData.fuera = 1; return o;
};
const azares = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

// ---- vegetación: hojas sueltas repartidas por la copa, todas en una malla por color ----
class Verde {
  constructor() { this.P = {}; }
  hoja(c, x, y, z, r, a) { const P = this.P[c] ||= [], n = [a(), a(), a(), a()]; const u = new THREE.Vector3(n[0] - .5, n[1] - .5, n[2] - .5).normalize(), v = new THREE.Vector3(n[3] - .5, .3, n[0] - .4).cross(u).normalize().multiplyScalar(r * .55); u.multiplyScalar(r);
    P.push(x - u.x, y - u.y, z - u.z, x + v.x, y + v.y, z + v.z, x + u.x, y + u.y, z + u.z, x - u.x, y - u.y, z - u.z, x + u.x, y + u.y, z + u.z, x - v.x, y - v.y, z - v.z); }
  copa(colores, x, y, z, rx, ry, r, n, a) {          // y = centro
    for (let i = 0; i < n; i++) { const t = a() * 2 * Math.PI, f = Math.acos(2 * a() - 1), k = (.72 + .28 * a()) * (1 + .13 * Math.sin(t * 3 + x) * Math.sin(f * 4 + z)); this.hoja(colores[Math.floor(a() * colores.length)], x + Math.sin(f) * Math.cos(t) * rx * k, y + Math.cos(f) * ry * k, z + Math.sin(f) * Math.sin(t) * rx * k, r * (.7 + .6 * a()), a); }
  }
  tronco(x, y, z, h, r, c = '#5d4a39') { const P = this.P[c] ||= []; for (let i = 0; i < 9; i++) { const q = [i, i + 1].map((k) => [Math.cos(k * 2 * Math.PI / 9), Math.sin(k * 2 * Math.PI / 9)]), v = (k, t) => P.push(x + q[k][0] * r * (1 - .3 * t), y + h * t, z + q[k][1] * r * (1 - .3 * t)); v(0, 0); v(0, 1); v(1, 0); v(1, 0); v(0, 1); v(1, 1); } }
  palma(x, y, z, R, n, colores, a, cae = 1) {       // penacho de una palmera
    for (let i = 0; i < n; i++) { const t = i * 2.39996 + a() * .3, e = 1.25 - 1.75 * (i / n) * cae, c = colores[i % colores.length], P = this.P[c] ||= [], L = R * (.85 + .25 * a()), d = [Math.cos(t), Math.sin(t)]; let r = 0, h = 0, ang = e; const S = 13;
      for (let s = 0; s < S; s++) { const l = L / S, r1 = r + Math.cos(ang) * l, h1 = h + Math.sin(ang) * l, f = .24 * L * Math.sin(Math.PI * Math.min(1, (s + 1.2) / S)) + .05; ang -= .13 * (1 + s / S);
        for (const q of [-1, 1]) { const px = -d[1] * q, pz = d[0] * q, m = r1 + l * .9; P.push(x + d[0] * r, y + h, z + d[1] * r, x + d[0] * r1, y + h1, z + d[1] * r1, x + d[0] * m + px * f, y + h1 - f * .35, z + d[1] * m + pz * f); }
        r = r1; h = h1; } }
  }
  mallas(tono) { return Object.entries(this.P).map(([c, P]) => { const o = malla(P, null, new THREE.MeshStandardMaterial({ color: c, roughness: .85, side: THREE.DoubleSide }), false); o.castShadow = true; return o; }); }
}
const COLOR = { claro: ['#a9ad55', '#929b48', '#bfc070'], arbol: ['#4d7034', '#5c803c', '#3f6030'], pino: ['#365440', '#40624a', '#2d4837'], mata: ['#5f8240', '#4c6e35', '#75964d'], bosque: ['#48683a', '#587a40', '#3b5933', '#6b8450'] };
function planta(v, [tipo, x, z, r, h], a, y = terreno(x, z), detalle = 1) {
  if (tipo === 'palmera') { v.tronco(x, y - .2, z, h * .62, .42, '#6b5641'); v.palma(x, y + h * .62, z, r, 46, ['#5f7a45', '#74895a', '#4c6838'], a); }
  else if (tipo === 'palmito') { v.tronco(x, y - .2, z, h * .85, .16, '#6d5a47'); v.palma(x, y + h * .84, z, r, 30, ['#566f3d', '#6b8049'], a, 1.25); }
  else if (tipo === 'pino') { v.tronco(x, y - .2, z, h * .5, .2); for (let i = 0; i < 7; i++) { const t = i / 6; v.copa(COLOR.pino, x, y + .9 + t * (h - 1.3), z, r * (1 - .84 * t), .75, .19 / Math.sqrt(detalle), Math.round(1100 * detalle * (1.1 - t)), a); } }
  else if (tipo === 'hortensia') { v.copa(COLOR.mata, x, y + h * .5, z, r, h * .52, .17, Math.round(520 * r), a); v.copa(['#e6b7c4', '#dda3b6', '#f0d3d8'], x, y + h * .56, z, r * 1.03, h * .54, .11, Math.round(170 * r), a); }
  else if (tipo === 'lavanda') { v.copa(['#6f8a58', '#8a9b72'], x, y + h * .4, z, r, h * .45, .12, 190, a); v.copa(['#8d7bb5'], x, y + h * .62, z, r * .95, h * .42, .07, 90, a); }
  else if (tipo === 'mata') v.copa(COLOR.mata, x, y + h * .45, z, r, h * .55, .12, Math.round(1000 * r * detalle), a);
  else { const cs = COLOR[tipo] || COLOR.arbol, cy = y + h * .62; v.tronco(x, y - .2, z, h * .6, .09 + .035 * r); v.copa(cs, x, cy, z, r, h * .4, .17 / detalle, Math.round(1150 * r * detalle), a); v.copa(cs, x, cy, z, r * .7, h * .3, .3, Math.round(220 * r * detalle), a); }
}

export function crearFinca(mats) {
  const cuerpo = new THREE.Group(), lineas = (vs, a, b, p) => { const s = new Set(vs.filter((v) => v > a && v < b)); for (let v = a; v <= b + 1e-6; v += p) { const q = +v.toFixed(3); if (![...s].some((o) => Math.abs(o - q) < .12)) s.add(q); } return [...s].sort((m, n) => m - n); };
  const esquinas = pisos.flat(), M = [MURO[0], MURO[0] + .15, MURO[2] - .15], xs = lineas([...esquinas.map((c) => c[0]), ...M], -11, 28, .5), zs = lineas(esquinas.map((c) => c[1]), -21.5, 25, .5);
  // el jardín, en cuadros de medio metro que respetan las esquinas de la casa
  const P = [], nx = xs.length, id = (i, j) => j * nx + i, jardin = [], camino = [], H = []; for (const z of zs) for (const x of xs) { const y = terreno(x, z); H.push(y); P.push(x, y, z); }
  const es = new Uint8Array(nx * zs.length); for (let j = 0; j < zs.length - 1; j++) for (let i = 0; i < nx - 1; i++) { const x = (xs[i] + xs[i + 1]) / 2, z = (zs[j] + zs[j + 1]) / 2; if (!dentro(VALLA, x, z) || pisos.some((c) => dentro(c, x, z))) continue; es[id(i, j)] = 1; (aCamino(x, z) < 1.7 ? camino : jardin).push(id(i, j), id(i, j + 1), id(i + 1, j), id(i + 1, j), id(i, j + 1), id(i + 1, j + 1)); }
  // los bordes se arriman al cierre y al ancho del camino, para que no queden en escalera
  { const eje = (x, z) => { let m = [1e9]; for (let i = 1; i < finca.camino.length; i++) { const [a, b] = [finca.camino[i - 1], finca.camino[i]], u = b[0] - a[0], v = b[1] - a[1], k = Math.max(0, Math.min(1, ((x - a[0]) * u + (z - a[1]) * v) / (u * u + v * v))), q = [a[0] + u * k, a[1] + v * k], d = Math.hypot(q[0] - x, q[1] - z); if (d < m[0]) m = [d, ...q]; } return m; };
    const linde = (x, z) => { let m = [1e9]; VALLA.forEach((a, i) => { const b = VALLA[(i + 1) % VALLA.length], u = b[0] - a[0], v = b[1] - a[1], k = Math.max(0, Math.min(1, ((x - a[0]) * u + (z - a[1]) * v) / (u * u + v * v))), q = [a[0] + u * k, a[1] + v * k], d = Math.hypot(q[0] - x, q[1] - z); if (d < m[0]) m = [d, ...q]; }); return m; };
    const mueve = (k, x, z) => { P[k * 3] = x; P[k * 3 + 1] = terreno(x, z); P[k * 3 + 2] = z; }, cam = new Set(camino), pra = new Set(jardin);
    for (let j = 1; j < zs.length - 1; j++) for (let i = 1; i < nx - 1; i++) { const k = id(i, j), x = xs[i], z = zs[j], v = [es[k], es[k - 1], es[k - nx], es[k - nx - 1]], n = v[0] + v[1] + v[2] + v[3]; if (!n || cercaCasa(x, z) < .6) continue;
      if (n < 4) { const [d, a, b] = linde(x, z); if (d < .8) { mueve(k, a, b); continue; } } if (cam.has(k) && pra.has(k)) { const [d, a, b] = eje(x, z); if (d > .5) mueve(k, a + (x - a) / d * 1.7, b + (z - b) / d * 1.7); } } }
  const compacta = (I) => { const m = new Map(), Q = [], J = I.map((k) => { if (!m.has(k)) { m.set(k, Q.length / 3); Q.push(P[k * 3], P[k * 3 + 1], P[k * 3 + 2]); } return m.get(k); }); return [Q, J]; };
  const suelo = malla(...compacta(jardin), mats.suelo), grava = malla(...compacta(camino), mats.grava); cuerpo.add(grava);
  // el corte del terreno, para verlo en el plano como una maqueta
  const F = -5.2, T = []; for (let j = 0; j < zs.length - 1; j++) for (let i = 0; i < nx - 1; i++) if (es[id(i, j)]) for (const [a, b, di, dj] of [[id(i, j), id(i + 1, j), 0, -1], [id(i + 1, j), id(i + 1, j + 1), 1, 0], [id(i + 1, j + 1), id(i, j + 1), 0, 1], [id(i, j + 1), id(i, j), -1, 0]]) {
    const x = (xs[i] + xs[i + 1]) / 2, z = (zs[j] + zs[j + 1]) / 2; if (es[id(i + di, j + dj)] || cercaCasa(x + di * .5, z + dj * .5) < .1) continue; const v = (k, y) => T.push(P[k * 3], y ?? P[k * 3 + 1], P[k * 3 + 2]); v(a); v(b); v(a, F); v(b); v(b, F); v(a, F); }
  const maqueta = malla(T, null, new THREE.MeshStandardMaterial({ color: '#a08a70', roughness: 1 }), false);
  // lo de alrededor, a grandes trazos, para cuando se pasea
  const R = [], RI = [], ax = lineas([], -57.5, 62.5, 2.5), az = lineas([], -57.5, 62.5, 2.5); for (const z of az) for (const x of ax) R.push(x, terreno(x, z) - (dentro(VALLA, x, z) ? .9 : lejos(VALLA, x, z) < 2.6 ? .12 : 0), z);
  for (let j = 0; j < az.length - 1; j++) for (let i = 0; i < ax.length - 1; i++) { const k = j * ax.length + i, x = ax[i] + 1.25, z = az[j] + 1.25; if ([0, 2.5].every((u) => [0, 2.5].every((w) => dentro(VALLA, ax[i] + u, az[j] + w) && lejos(VALLA, ax[i] + u, az[j] + w) > 1.5))) continue; RI.push(k, k + ax.length, k + 1, k + 1, k + ax.length, k + ax.length + 1); }
  const entorno = malla(R, RI, mats.monte), pista = []; for (let i = 3; i < finca.camino.length; i++) { const [a, b] = [finca.camino[i - 1], finca.camino[i]], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = [-(b[1] - a[1]) / L * 1.5, (b[0] - a[0]) / L * 1.5], N = Math.ceil(L); for (let k = 0; k < N; k++) { const q = (t, s) => { const x = a[0] + (b[0] - a[0]) * t + n[0] * s, z = a[1] + (b[1] - a[1]) * t + n[1] * s; pista.push(x, terreno(x, z) + .07, z); }; const [t, u] = [k / N, (k + 1) / N]; q(t, -1); q(t, 1); q(u, -1); q(u, -1); q(t, 1); q(u, 1); } }
  const fuera = new THREE.Group(), pi = malla(pista, null, mats.grava); pi.material.side = THREE.DoubleSide; fuera.add(entorno, pi);
  // plantas: las de dentro del cierre se pueden quitar para diseñar el jardín de cero
  const a = azares(77), v = new Verde(), s = new Verde(), b = new Verde(), arboles = new THREE.Group(), setos = new THREE.Group(); for (const p of finca.plantas) planta(v, p, a); arboles.add(...v.mallas());
  VALLA.forEach((p, i) => { const q = VALLA[(i + 1) % VALLA.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.round(L / .5); for (let k = 0; k < n; k++) { const x = p[0] + (q[0] - p[0]) * (k + .5) / n, z = p[1] + (q[1] - p[1]) * (k + .5) / n; if (aCamino(x, z) < 1.9) continue; const h = 1.25 + .25 * Math.sin(x * .7 + z * .5); s.copa(COLOR.mata, x, terreno(x, z) + h * .45, z, .5, h * .55, .16, 46, a); } }); setos.add(...s.mallas());
  for (const [x, z, r, h] of finca.bosque) planta(b, ['bosque', x, z, r, h], a, terreno(x, z), .32); fuera.add(...b.mallas()); fuera.traverse((o) => { o.castShadow = false; });
  for (const c of [arboles, setos, fuera, maqueta]) c.traverse((o) => { o.raycast = () => {}; });      // no se tocan: así el ratón no tiene que mirar hoja por hoja
  // curvas de nivel cada medio metro
  const K = [], corta = (p, q, h) => { const t = (h - p[1]) / (q[1] - p[1]); return [p[0] + (q[0] - p[0]) * t, h + .04, p[2] + (q[2] - p[2]) * t]; }; for (const I of [jardin, camino]) for (let i = 0; i < I.length; i += 3) { const t = [0, 1, 2].map((k) => P.slice(I[i + k] * 3, I[i + k] * 3 + 3)), ys = t.map((q) => q[1]); for (let h = Math.ceil(Math.min(...ys) * 2) / 2; h < Math.max(...ys); h += .5) { const c = []; t.forEach((q, k) => { const w = t[(k + 1) % 3]; if ((q[1] > h) !== (w[1] > h)) c.push(corta(q, w, h)); }); if (c.length === 2) K.push(...c[0], ...c[1]); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(K, 3)); const curvas = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: '#5b3d22', transparent: true, opacity: .75 })); curvas.visible = false;
  cuerpo.add(maqueta, arboles, setos, curvas); return { suelo, cuerpo, fuera, maqueta, arboles, setos, curvas, fondo: F };
}
/** Troncos por los que no se puede pasar. */
export const TRONCOS = finca.plantas.filter((p) => ['claro', 'arbol', 'pino', 'palmera', 'palmito'].includes(p[0])).map(([t, x, z]) => [x, z, t === 'palmera' ? .5 : .3]);
/** Una planta suelta para el catálogo, a la medida pedida. */
export function plantaSuelta(tipo, w, h) { const v = new Verde(), a = azares(41); planta(v, [tipo, 0, 0, w / 2, h], a, 0); return v.P; }
