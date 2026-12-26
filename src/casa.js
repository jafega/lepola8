// Construye la casa a partir de plano.json. Todo son caras sueltas orientadas hacia su habitación:
// así cada pared se pinta por separado y, vista desde fuera, la pared que estorba no se ve.
import * as THREE from 'three';
import plano from './plano.json';
import { SUELOS, PAREDES, TELAS, acabar, norma, uvMetros } from './acabados.js';
import { crearFuera, OCRE, PIEDRA } from './fuera.js';
import { terreno as alturaJardin } from './finca.js';
import { CASA } from './particular.js';
import { MAMPOSTERIA, geoPiedra, pintaPiedra, crearHogar, crearTejado } from './piedra.js';

export { plano };
export const COTA = { b: 0, p: plano.alto.b + plano.forjado };
export const BLANCO = '#f4f2ee';
const PX = (x) => (x * 0.553846 - 430) / 68.75;
export const px = (x, y, pl) => [PX(x), (y * 0.553846 - (pl === 'p' ? 26 : 0) - 600) / 68.75];

export const habs = Object.fromEntries(plano.habitaciones.map((h) => [h.id, h]));
export const dentro = (c, x, z) => { let s = false; for (let i = 0, j = c.length - 1; i < c.length; j = i++) if ((c[i][1] > z) !== (c[j][1] > z) && x < (c[j][0] - c[i][0]) * (z - c[i][1]) / (c[j][1] - c[i][1]) + c[i][0]) s = !s; return s; };
export const aBorde = (c, x, z) => Math.min(...c.map(([a, b], i) => { const [e, f] = c[(i + 1) % c.length], u = e - a, v = f - b, k = Math.max(0, Math.min(1, ((x - a) * u + (z - b) * v) / (u * u + v * v || 1))); return Math.hypot(a + u * k - x, b + v * k - z); }));
/** Altura del suelo de una habitación, y la del suelo que hay en un punto (la terraza está más baja que la casa). */
export const cota = (r) => COTA[r.planta] + (r.nivel || 0);
export const enCasa = (x, z) => dentro(plano.plantas.b.casco, x, z);
export const cotaEn = (pl, x, z) => { const r = plano.habitaciones.find((q) => q.nivel && q.planta === pl && dentro(q.contorno, x, z) && !(q.id === 'jardin' && enCasa(x, z))); return !r ? COTA[pl] : r.id === 'jardin' ? alturaJardin(x, z) : cota(r); };
/** El techo de la primera sigue la pendiente del tejado: lo que sube sobre su suelo según la z. */
const CU = plano.cubierta, CIMA = CU.alto; export const techoEn = (z) => CIMA - CU.cae * Math.abs(z - CU.z);
/** Lo alto que está el techo sobre el suelo de esa planta en un punto; en la doble altura del salón es el de arriba. */
export const altoEn = (pl, x, z) => pl === 'p' ? techoEn(z) : habs.vacio && dentro(habs.vacio.contorno, x, z) ? COTA.p + techoEn(z) : plano.alto.b;
/** Hasta dónde llega una pared en un punto. */
export const altoPared = (p, pl, z) => p.alto ?? (pl === 'p' ? techoEn(z) : plano.alto.b);
export { OCRE };
/** De qué son las paredes mientras no se pinten: las de dentro, blancas; las de fuera, como la fachada o de piedra. */
export const paredInicial = (id, fachada) => { const i = habDePano(id).panos.find((p) => p.id === id)?.inicial; return i === 'relieve' ? MAMPOSTERIA : i === 'piedra' ? PIEDRA : i === 'revoco' ? norma(fachada, OCRE) : { t: 'liso', c: BLANCO }; };
export const habDePano = (id) => habs[id.replace(/-\d+$/, '')];

function quads(lista, normal) {                       // lista de [p0,p1,p2,p3,uv...] en orden
  const pos = [], nor = [], uv = [], idx = [];
  for (const q of lista) {
    const b = pos.length / 3;
    const [A, B, C] = q.p.map((p) => new THREE.Vector3(...p));
    const n = B.clone().sub(A).cross(C.clone().sub(A));
    const giro = n.dot(new THREE.Vector3(...(q.n || normal))) < 0;
    q.p.forEach((p, i) => { pos.push(...p); nor.push(...(q.n || normal)); uv.push(...(q.uv ? q.uv[i] : [0, 0])); });
    idx.push(...(giro ? [b, b + 2, b + 1, b, b + 3, b + 2] : [b, b + 1, b + 2, b, b + 2, b + 3]));
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); return g;
}

// de lado a lado por debajo de un arco, en [largo, alto]
const curva = (a, b, arranque, clave, n = 32) => Array.from({ length: n + 1 }, (_, i) => { const g = Math.PI * i / n; return [(a + b) / 2 - Math.cos(g) * (b - a) / 2, arranque + Math.sin(g) * (clave - arranque)]; });
function geoArco(p, [a, b, , clave, arranque, fondo]) {   // el grueso del arco que toca a esta habitación: jambas y curva
  const L = Math.hypot(p.b[0] - p.a[0], p.b[1] - p.a[1]), d = [(p.b[0] - p.a[0]) / L, (p.b[1] - p.a[1]) / L], c = [[a, 0], ...curva(a, b, arranque, clave), [b, 0]], r = []; let s = 0;
  for (let i = 1; i < c.length; i++) {
    const [u, v] = c[i - 1], [w, y] = c[i], l = Math.hypot(w - u, y - v), P = (k, h, f) => [p.a[0] + d[0] * k - p.n[0] * f, h, p.a[1] + d[1] * k - p.n[1] * f], m = [(y - v) / l, -(w - u) / l];
    r.push({ p: [P(u, v, 0), P(w, y, 0), P(w, y, fondo), P(u, v, fondo)], n: [d[0] * m[0], m[1], d[1] * m[0]], uv: [[0, s], [0, s + l], [fondo, s + l], [fondo, s]] }); s += l;
  }
  return quads(r);
}

const AL_TECHO = 9;                                    // dintel de las ventanas que suben hasta el techo
function geoPano(p, y0, y1) {
  const L = Math.hypot(p.b[0] - p.a[0], p.b[1] - p.a[1]);
  const d = [(p.b[0] - p.a[0]) / L, (p.b[1] - p.a[1]) / L];
  const r = [], T = typeof y1 === 'function' ? (u) => y1(p.a[1] + d[1] * u) : () => y1, uc = typeof y1 === 'function' && Math.abs(d[1]) > .5 ? (CU.z - p.a[1]) / d[1] : -1;      // uc: por donde pasa la cumbrera
  const cara = (u0, u1, v0, v1) => {
    if (u1 - u0 < .002) return; const P = (u, v) => [p.a[0] + d[0] * u, v, p.a[1] + d[1] * u];
    if (v1 === undefined) {                           // hasta el techo, que puede ir inclinado
      if (uc > u0 + .002 && uc < u1 - .002) { cara(u0, uc, v0); cara(uc, u1, v0); return; } const [s, t] = [T(u0), T(u1)]; if (Math.min(s, t) - v0 < .002) return;
      r.push({ p: [P(u0, v0), P(u1, v0), P(u1, t), P(u0, s)], uv: [[u0, v0], [u1, v0], [u1, t], [u0, s]] }); return;
    }
    if (v1 - v0 < .002) return;
    r.push({ p: [P(u0, v0), P(u1, v0), P(u1, v1), P(u0, v1)], uv: [[u0, v0], [u1, v0], [u1, v1], [u0, v1]] });
  };
  let u = 0;
  for (const [a, b, s, t, arranque] of p.huecos) {
    cara(u, a, y0); cara(a, b, y0, Math.min(s, T(a))); u = b; if (!arranque) { if (t < AL_TECHO) cara(a, b, t); continue; }
    const c = curva(a, b, arranque, t), P = (k, v) => [p.a[0] + d[0] * k, v, p.a[1] + d[1] * k];
    for (let i = 1; i < c.length; i++) { const q = [c[i - 1], c[i], [c[i][0], T(c[i][0])], [c[i - 1][0], T(c[i - 1][0])]]; r.push({ p: q.map((k) => P(...k)), uv: q }); }
  }
  cara(u, L, y0);
  return quads(r, [p.n[0], 0, p.n[1]]);
}

function geoPlana(contorno, y, arriba, agujeros = []) {
  const s = new THREE.Shape(contorno.map(([x, z]) => new THREE.Vector2(x, -z)));
  for (const a of agujeros) s.holes.push(new THREE.Path(a.map(([x, z]) => new THREE.Vector2(x, -z))));
  const g = new THREE.ShapeGeometry(s); g.rotateX(-Math.PI / 2); g.translate(0, y, 0);
  if (!arriba) { const i = g.index.array; for (let k = 0; k < i.length; k += 3) [i[k], i[k + 1]] = [i[k + 1], i[k]]; g.attributes.normal.array.forEach((v, k, a) => { a[k] = -v; }); }
  return g;
}

/** Un suelo, techo o corte doblado por la cumbrera (y por donde haga falta), a la altura que diga y(z). */
export function plegada(contorno, y, arriba, cortes = [CU.z]) {
  const zs = [-99, ...cortes.sort((a, b) => a - b), 99], P = [], N = [], U = [], I = [], recorta = (c, z, s) => c.flatMap((a, i) => { const b = c[(i + 1) % c.length], da = (a[1] - z) * s, db = (b[1] - z) * s, r = da >= 0 ? [a] : []; if (da * db < 0) r.push([a[0] + (b[0] - a[0]) * da / (da - db), z]); return r; });
  for (let k = 1; k < zs.length; k++) {
    const c = recorta(recorta(contorno, zs[k - 1], 1), zs[k], -1); if (c.length < 3 || Math.max(...c.map((q) => q[1])) - Math.min(...c.map((q) => q[1])) < 1e-4) continue; const g = geoPlana(c, 0, arriba), G = g.attributes.position, b = P.length / 3, m = Math.max(...c.map((q) => q[1])), n = Math.min(...c.map((q) => q[1])), pend = (y(m - 1e-4) - y(n + 1e-4)) / (m - n), l = Math.hypot(1, pend) * (arriba ? 1 : -1);
    for (let i = 0; i < G.count; i++) { P.push(G.getX(i), y(G.getZ(i)), G.getZ(i)); N.push(0, 1 / l, -pend / l); U.push(G.getX(i), -G.getZ(i)); } for (const i of g.index.array) I.push(b + i); g.dispose();
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); return g;
}

export function crearCasa() {
  const raiz = new THREE.Group();
  const cortes = { b: new THREE.Plane(new THREE.Vector3(0, -1, 0), 99), p: new THREE.Plane(new THREE.Vector3(0, -1, 0), 99) };
  const relieves = [], panos = {}, suelos = {}, techos = {}, puertas = {}, plantas = {};
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: .9, ...o });
  const comunes = {
    fachada: mat(OCRE, { shadowSide: THREE.DoubleSide }), carpinteria: mat(CASA.carpinteria, { roughness: .5 }),
    puertas: mat('#f1efea', { roughness: .6 }), escalera: mat('#c9a57b', { roughness: .7 }),
    corte: new THREE.MeshBasicMaterial({ color: '#3a3f47', side: THREE.DoubleSide }), jamba: { b: mat(BLANCO, { side: THREE.DoubleSide, clippingPlanes: [cortes.b] }), p: mat(BLANCO, { side: THREE.DoubleSide, clippingPlanes: [cortes.p] }) },
    vidrio: new THREE.MeshStandardMaterial({ color: '#bcd6e2', transparent: true, opacity: .22, roughness: .05, metalness: .1, depthWrite: false }),
    pasamanos: mat('#2f3336', { roughness: .4 }), ladrillo: mat(LADRILLO.c, { clippingPlanes: [cortes.b] }), viga: mat(VIGA, { roughness: .6 }), negro: mat('#17130f', { clippingPlanes: [cortes.b] }), baranda: CASA.baranda && mat(CASA.baranda, { roughness: .5, clippingPlanes: [cortes.b] }),
  };
  const carp = { b: comunes.carpinteria, p: comunes.carpinteria.clone() }, pu = { b: comunes.puertas, p: comunes.puertas.clone() };
  const fa = { b: comunes.fachada, p: comunes.fachada.clone() }, vi = { b: comunes.vidrio, p: comunes.vidrio.clone() };
  for (const pl of 'bp') for (const m of [carp, pu, fa, vi]) m[pl].clippingPlanes = [cortes[pl]];
  const malla = (g, m, padre, datos = {}, sombra = true) => {
    const o = new THREE.Mesh(g, m); o.castShadow = sombra; o.receiveShadow = true; Object.assign(o.userData, datos); padre.add(o); return o;
  };
  const caja = (w, h, d, x, y, z, m, padre, datos) => { const o = malla(new THREE.BoxGeometry(w, h, d), m, padre, datos); o.position.set(x, y, z); return uvMetros(o); };

  for (const pl of 'bp') {
    const G = plantas[pl] = { raiz: new THREE.Group(), habs: {}, fachada: new THREE.Group(), techos: new THREE.Group(), cortes: new THREE.Group(), huecos: new THREE.Group(), cintas: new THREE.Group() };
    G.raiz.position.y = COTA[pl]; raiz.add(G.raiz); G.raiz.add(G.fachada, G.techos, G.cortes, G.huecos, G.cintas);
    const alto = pl === 'p' ? techoEn : plano.alto.b, D = plano.plantas[pl];

    for (const h of plano.habitaciones.filter((x) => x.planta === pl)) {
      const gh = G.habs[h.id] = new THREE.Group(); G.raiz.add(gh); gh.position.y = h.nivel || 0;
      for (const p of h.panos) {
        const m = mat(BLANCO, { shadowSide: THREE.DoubleSide, clippingPlanes: [cortes[pl]] });
        if (p.relieve) {                              // la piedra del salón: un trozo por planta, porque sube por la doble altura
          const [b, z] = p.a, a = p.b[0], zw = z + p.relieve, cam = [[b, zw], [b, z], [a, z], [a, zw]], s = 1 + relieves.length, gv = plantas.b.vacio ||= new THREE.Group(); m.vertexColors = true; m.roughness = .95;
          const pieza = (g, mt, padre) => { const o = malla(g, mt, padre, { pick: 'pared', id: p.id, planta: pl, relieve: 1 }); relieves.push(o); return o; }, corte = plano.alto.b;
          panos[p.id] = pieza(geoPiedra(cam, 0, () => corte, s), m, gh); const m2 = m.clone(); m2.clippingPlanes = [cortes.p]; pieza(geoPiedra(cam, corte, (x, z2) => COTA.p + techoEn(z2), s, .028, corte), m2, gv); continue;
        }
        if (h.fuera) m.shadowSide = THREE.FrontSide;
        panos[p.id] = malla(geoPano(h.fuera ? { ...p, a: p.a.map((v, i) => v + p.n[i] * .006), b: p.b.map((v, i) => v + p.n[i] * .006) } : p, p.y0 || 0, p.alto || alto), m, gh, { pick: 'pared', id: p.id, planta: pl });
        for (const q of p.huecos) if (q[4]) malla(geoArco(p, q), m, gh, { pick: 'pared', id: p.id, planta: pl });
      }
      if (h.id !== 'vacio' && h.id !== 'escalera-p' && h.id !== 'jardin')
        suelos[h.id] = malla(geoPlana(h.contorno, .002, true), mat('#fff', { roughness: .75 }), gh, { pick: 'suelo', id: h.id, planta: pl });
      if (h.id !== 'escalera-b' && !h.fuera) {
        // el salón solo tiene techo bajo el despacho: el resto es doble altura
        const zc = habs.vacio?.contorno.reduce((a, c) => Math.min(a, c[1]), 99);
        const c = zc !== undefined && h.id === 'salon' ? h.contorno.map(([x, z]) => [x, Math.min(z, zc)]) : h.contorno;
        techos[h.id] = malla(pl === 'p' ? plegada(c, techoEn, false) : geoPlana(c, alto, false), mat('#fbfaf8', { shadowSide: THREE.DoubleSide }), G.techos, { pick: 'techo', id: h.id, planta: pl });
      }
      // canto del forjado donde se abre al vacío o a la escalera
      if (h.id === 'vacio' || h.id === 'escalera-p')
        for (const [a, b] of h.libres) malla(quads([{ p: [[a[0], -plano.forjado, a[1]], [b[0], -plano.forjado, b[1]], [b[0], 0, b[1]], [a[0], 0, a[1]]] }], [Math.abs(a[1] - b[1]) > .1 ? 1 : 0, 0, Math.abs(a[1] - b[1]) > .1 ? 0 : 1]), comunes.jamba[pl], gh);
    }

    for (const f of D.fachada) {
      const bajo = CASA.escalera && pl === 'b' && f.n[0] === -1 && Math.max(f.a[0], f.b[0]) > -4.5;       // el muro bajo el rellano volado
      if (bajo) {
        const [z0, z1] = [f.a[1], f.b[1]].sort((a, b) => a - b), c = .5;
        uvMetros(malla(quads([
          { p: [[f.a[0], 0, z0], [f.a[0], 0, z1], [f.a[0], 1.9, z1], [f.a[0], 1.9, z0]] },
          { p: [[f.a[0], 1.9, c], [f.a[0], 1.9, z1], [f.a[0], alto, z1], [f.a[0], alto, c]] }], [-1, 0, 0]), fa[pl], G.fachada, { pick: 'fachada', id: 'fachada', planta: pl }));
      } else if (CASA.escalera && pl === 'b' && f.n[1] === 1 && Math.max(f.a[0], f.b[0]) < -4) {      // la trasera del garaje: por encima del rellano ya se ve desde dentro
        malla(geoPano(f, f.y0, 1.9), fa[pl], G.fachada, { pick: 'fachada', id: 'fachada', planta: pl }); malla(geoPano(f, 1.9, alto), mat('#efece6', { shadowSide: THREE.DoubleSide, clippingPlanes: [cortes.b] }), G.fachada);
      } else malla(geoPano(f, f.y0, alto), fa[pl], G.fachada, { pick: 'fachada', id: 'fachada', planta: pl });
    }
    if (pl === 'p' && plano.vuelo) {                                      // parte de abajo de lo que vuela
      for (const [c, a] of plano.vuelo) malla(geoPlana(c, -plano.forjado, false, a), fa.p, G.fachada, { pick: 'fachada', id: 'fachada', planta: pl }, false);
      const dentroF = mat('#efece6', { clippingPlanes: [cortes.p] }); for (const [c, a] of plano.bajoForjado) malla(geoPlana(c, -plano.forjado, false, a), dentroF, G.fachada, {}, false);
    }

    const capas = { muros: [], huecos: [] };
    const tapa = (c, padre) => { const o = malla(geoPlana(c, 0, true), comunes.corte, padre, {}, false); if (pl === 'p') o.userData.contorno = c; return o; };
    for (const m of D.muros) capas.muros.push(tapa(m, G.cortes));
    for (const h of D.huecos) capas.huecos.push(tapa([h.a, [h.b[0], h.a[1]], h.b, [h.a[0], h.b[1]]], G.cortes));
    G.capas = capas;

    for (const h of D.huecos) {
      hueco(h, pl, G.huecos); const g = G.huecos.children.at(-1), hs = g.userData.habs = plano.habitaciones.filter((x) => x.planta === pl && x.panos.some((p) => toca(p, h))).map((x) => x.id), s = hs.map((i) => suelos[i]).find(Boolean);
      if (s && !h.y0 && (h.tipo !== 'ventana' || h.balcon) && h.tipo !== 'arco') { const u = malla(geoPlana([[h.a[0] - .02, h.a[1] - .02], [h.b[0] + .02, h.a[1] - .02], [h.b[0] + .02, h.b[1] + .02], [h.a[0] - .02, h.b[1] + .02]], .004, true), s.material, g, {}, false); u.applyMatrix4(g.updateMatrix() || g.matrix.clone().invert()); }      // el suelo sigue bajo la puerta
    }
    // canto de las paredes de cada habitación, para cuando se ve ella sola
    for (const x of plano.habitaciones.filter((y) => y.planta === pl)) {
      const c = new THREE.Group(); c.visible = false; c.userData.hab = x.id; G.cintas.add(c);
      for (const p of x.panos) {
        if (p.murete || p.zona === 'arriba') continue;
        const L = Math.hypot(p.b[0] - p.a[0], p.b[1] - p.a[1]), d = [(p.b[0] - p.a[0]) / L, (p.b[1] - p.a[1]) / L], g = .12;
        const P = (u, v) => [p.a[0] + d[0] * u - p.n[0] * v, p.a[1] + d[1] * u - p.n[1] * v], cabe = (u) => !dentro(x.contorno, ...P(u, g / 2));       // en un rincón hacia fuera, no invadir
        const tira = (u, v, q) => { if (v - u < .002) return; const o = tapa([[u, 0], [v, 0], [v, g], [u, g]].map(([i, j]) => P(i, j)), c); o.userData.hueco = q; };
        let u = cabe(-g / 2) ? -g : 0; for (const q of p.huecos) { tira(u, q[0]); tira(q[0], q[1], q); u = q[1]; } tira(u, cabe(L + g / 2) ? L + g : L);
      }
    }
  }

  function hueco(h, pl, padre) {
    const g = new THREE.Group(); padre.add(g); if (h.tipo === 'arco') return;       // lo dibujan los paños de sus dos lados
    const w = h.b[0] - h.a[0], d = h.b[1] - h.a[1];
    const enZ = muroEnZ(h, pl);
    const alTecho = h.y1 >= AL_TECHO, zc = (h.a[1] + h.b[1]) / 2, L = enZ ? d : w, E = enZ ? w : d, H = (alTecho ? techoEn(zc) - .02 : h.y1) - h.y0;            // largo, espesor, alto
    const cae = alTecho ? CU.cae * Math.sign(zc - CU.z) : 0, Hx = (x) => H - cae * x;      // las que llegan al techo siguen su pendiente
    g.position.set((h.a[0] + h.b[0]) / 2, h.y0, (h.a[1] + h.b[1]) / 2);
    if (enZ) g.rotation.y = -Math.PI / 2;                                 // local x = eje del muro, z = espesor
    // jambas, alféizar y dintel
    malla(quads([
      { p: [[-L / 2, 0, -E / 2], [-L / 2, 0, E / 2], [-L / 2, Hx(-L / 2), E / 2], [-L / 2, Hx(-L / 2), -E / 2]], n: [1, 0, 0] },
      { p: [[L / 2, 0, -E / 2], [L / 2, 0, E / 2], [L / 2, Hx(L / 2), E / 2], [L / 2, Hx(L / 2), -E / 2]], n: [-1, 0, 0] },
      { p: [[-L / 2, Hx(-L / 2), -E / 2], [L / 2, Hx(L / 2), -E / 2], [L / 2, Hx(L / 2), E / 2], [-L / 2, Hx(-L / 2), E / 2]], n: [0, -1, 0] },
      { p: [[-L / 2, .001, -E / 2], [L / 2, .001, -E / 2], [L / 2, .001, E / 2], [-L / 2, .001, E / 2]], n: [0, 1, 0] }]), comunes.jamba[pl], g, {}, false);
    const t = .055;
    if (h.tipo === 'ventana') {
      const datos = { pick: 'carpinteria', id: 'carpinteria', planta: pl };
      // el marco va hacia el interior de la casa
      const n = h.balcon ? 2 : Math.max(1, Math.round(L / 1.25)), c = carp[pl];
      const z0 = 0;
      caja(L - .006, t, .07, 0, t / 2 + .003, z0, c, g, datos); caja((L - .006) / Math.cos(Math.atan(cae)), t, .07, 0, H - t / 2 - .003, z0, c, g, datos).rotation.z = -Math.atan(cae);
      for (let i = 0; i <= n; i++) { const x = -L / 2 + t / 2 + .003 + (L - t - .006) * i / n, k = Hx(x) - 2 * t; caja(t, k, .066, x, t + k / 2, z0, c, g, datos); }
      const x = L / 2 - t / 2, v = malla(quads([{ p: [[-x, t / 2, z0], [x, t / 2, z0], [x, Hx(x) - t / 2, z0], [-x, Hx(-x) - t / 2, z0]] }], [0, 0, 1]), vi[pl], g, {}, false);
      if (h.balcon) {                                 // puerta acristalada con su barandilla por fuera
        for (const s of [-1, 1]) caja(.012, .13, .03, s * .045, 1.02, -.05, c, g, datos); const zb = E / 2 + .02;
        const cb = comunes.baranda || c; for (const y of [.09, 1]) caja(L + .1, .035, .035, 0, y, zb, cb, g, datos); const k = Math.round(L / .105); for (let i = 0; i <= k; i++) caja(.014, .9, .014, -L / 2 + L * i / k, .545, zb, cb, g, datos);
      } v.material.side = THREE.DoubleSide;
    } else if (h.tipo === 'garaje') {
      const datos = { pick: 'puerta', id: 'puertas', planta: pl };
      for (let i = 0; i < 5; i++) caja(L, H / 5 - .012, .05, 0, H / 5 * (i + .5), -E / 2 + .06, pu[pl], g, datos);
    } else {
      const datos = { pick: 'puerta', id: h.id, planta: pl }, m = .045;
      for (const s of [-1, 1]) caja(m, H - .006, E + .02, s * (L / 2 - m / 2 - .003), H / 2, 0, pu[pl], g, datos);
      caja(L - .006, m, E + .016, 0, H - m / 2 - .003, 0, pu[pl], g, datos);
      const hoja = new THREE.Group(), lw = L - 2 * m - .01; g.add(hoja);
      const bis = h.bisagra;                                              // -1 menor, +1 mayor en el eje del muro
      const panel = h.vidriera ? new THREE.Group() : caja(lw, H - m - .01, .04, 0, (H - m) / 2, 0, pu[pl], hoja, datos);
      if (h.vidriera) {                               // puerta con cuatro cristales al ácido
        hoja.add(panel); const a = H - m - .01, b = .15, y0 = .2, k = (a - y0 - .13) / 4, vb = mat('#dfe6e6', { transparent: true, opacity: .72, roughness: .5, clippingPlanes: [cortes[pl]] });
        for (const s of [-1, 1]) caja(b, a, .04, s * (lw - b) / 2, a / 2 + .005, 0, pu[pl], panel, datos); caja(lw - 2 * b, y0, .04, 0, y0 / 2 + .005, 0, pu[pl], panel, datos); caja(lw - 2 * b, .13, .04, 0, a - .06, 0, pu[pl], panel, datos);
        for (let i = 0; i < 4; i++) { if (i) caja(lw - 2 * b, .05, .04, 0, y0 + k * i, 0, pu[pl], panel, datos); caja(lw - 2 * b, k, .012, 0, y0 + k * (i + .5), 0, vb, panel, datos); }
      }
      const tir = [-1, 1].map((s) => caja(.12, .02, .03, 0, 1, s * .045, carp[pl], hoja, datos));
      puertas[h.id] = (abierta) => {
        if (h.tipo === 'corredera') {
          panel.position.x = 0; tir.forEach((o) => { o.position.x = -bis * (lw / 2 - .1); });
          // la hoja se mete en el muro: abierta asoma solo un poco
          const vis = abierta ? .12 : 1; panel.scale.x = vis; panel.position.x = bis * lw / 2 * (1 - vis); tir.forEach((o) => { o.visible = !abierta; });
        } else {
          hoja.position.set(bis * (L / 2 - m), 0, (h.sentido) * (enZ ? -1 : 1) * (E / 2 - .02));
          panel.position.x = -bis * lw / 2; tir.forEach((o) => { o.position.x = -bis * (lw - .1); });
          const giro = bis * h.sentido * (enZ ? -1 : 1);
          hoja.rotation.y = abierta ? giro * 1.45 : 0;
        }
      };
      puertas[h.id](true);
    }
  }
  function toca(p, h) {                           // ¿ese hueco da a este paño?
    const L = Math.hypot(p.b[0] - p.a[0], p.b[1] - p.a[1]);
    return p.huecos.some(([u0, u1]) => { const k = (u0 + u1) / 2 / L, c = [p.a[0] + (p.b[0] - p.a[0]) * k, p.a[1] + (p.b[1] - p.a[1]) * k]; return c[0] > h.a[0] - .06 && c[0] < h.b[0] + .06 && c[1] > h.a[1] - .06 && c[1] < h.b[1] + .06; });
  }
  function muroEnZ(h, pl) {                       // ¿el muro corre a lo largo de z?
    for (const x of plano.habitaciones) if (x.planta === pl) for (const p of x.panos) for (const [u0, u1] of p.huecos) {
      const L = Math.hypot(p.b[0] - p.a[0], p.b[1] - p.a[1]), k = (u0 + u1) / 2 / L;
      const c = [p.a[0] + (p.b[0] - p.a[0]) * k, p.a[1] + (p.b[1] - p.a[1]) * k];
      if (c[0] > h.a[0] - .06 && c[0] < h.b[0] + .06 && c[1] > h.a[1] - .06 && c[1] < h.b[1] + .06) return p.n[0] !== 0;
    }
    return h.b[1] - h.a[1] > h.b[0] - h.a[0];
  }

  const alturas = { b: 99, p: 99 };
  // ---- escalera: 12 contrahuellas hasta el rellano volado y 5 más hasta la primera ----
  const esc = new THREE.Group(); raiz.add(esc);
  const de = { pick: 'escalera', id: 'escalera', planta: 'b' }, r = COTA.p / 17;
  const X = (p) => (p - 430) / 68.75, Z = (p) => (p - 600) / 68.75;
  const hx = (X(381.7) - X(155.6)) / 11, zA = [Z(572.8), Z(629.1)], zB = [Z(497.3), Z(557)], ancho = (z) => z[1] - z[0], med = (z) => (z[0] + z[1]) / 2;
  if (CASA.escalera) for (let i = 1; i <= 11; i++) caja(hx + .02, .2, ancho(zA), X(381.7) - hx * (i - .5), r * i - .1, med(zA), comunes.escalera, esc, de);
  const xr = [X(87.2), X(155.6)], zr = [Z(491.8), Z(629.1)];
  if (CASA.escalera) caja(xr[1] - xr[0], .15, ancho(zr), (xr[0] + xr[1]) / 2, r * 12 - .075, med(zr), comunes.escalera, esc, de);
  const hx2 = (X(241) - X(155.6)) / 4;
  if (CASA.escalera) for (let i = 1; i <= 4; i++) caja(hx2 + .02, .2, ancho(zB), X(155.6) + hx2 * (i - .5), r * (12 + i) - .1, med(zB), comunes.escalera, esc, de);

  // ---- barandillas de vidrio ----
  const bar = new THREE.Group(); plantas.p.raiz.add(bar);
  const baranda = (x0, z0, x1, z1) => {
    const L = Math.hypot(x1 - x0, z1 - z0), g = new THREE.Group(); g.position.set((x0 + x1) / 2, 0, (z0 + z1) / 2); g.rotation.y = Math.atan2(z0 - z1, x1 - x0); bar.add(g);
    const v = malla(new THREE.PlaneGeometry(L, .95), comunes.vidrio, g, {}, false); v.position.y = .5; v.material.side = THREE.DoubleSide;
    caja(L, .04, .05, 0, 1, 0, comunes.pasamanos, g, { pick: 'carpinteria', id: 'carpinteria', planta: 'p' });
    caja(L, .05, .04, 0, .025, 0, comunes.pasamanos, g);
  };
  if (CASA.escalera) { const e = habs['escalera-p'].contorno, zD = Math.max(...e.map((c) => c[1])), xD = Math.max(...e.map((c) => c[0])), zm = -.583, xF = Math.min(...habs.vacio.contorno.map((c) => c[0]));
  baranda(X(155.6), zm, xD, zm); baranda(xD, zm, xD, zD); baranda(xF, zD, xD, zD); }

  // ---- murete opaco entre el despacho y el vacío del salón: bajo o hasta el techo ----
  const MU = plano.murete || { a: [0, 0], b: [0, 0], alto: 0 }, muro = new THREE.Group(), murete = { alto: null }; muro.userData.habs = ['despacho', 'vacio', 'salon']; plantas.p.raiz.add(muro); muro.position.set((MU.a[0] + MU.b[0]) / 2, 0, (MU.a[1] + MU.b[1]) / 2);
  const tapa = new THREE.Mesh(new THREE.PlaneGeometry(MU.b[0] - MU.a[0], MU.b[1] - MU.a[1]).rotateX(-Math.PI / 2), comunes.jamba.p), base = tapa.clone(), corteM = tapa.clone(); base.rotation.x = Math.PI; base.position.y = -plano.forjado; corteM.material = comunes.corte; tapa.receiveShadow = true; muro.add(tapa, base, corteM);
  const ALTO_MURO = techoEn((MU.a[1] + MU.b[1]) / 2) + .012, cortaMuro = () => { const h = alturas.p, a = murete.alto; corteM.visible = h < a || a >= ALTO_MURO; corteM.position.y = Math.min(h, a) + .004; tapa.visible = !corteM.visible; tapa.position.y = a; };
  const alzaMuro = (entero) => { if (!plano.murete) return;
    const a = entero ? ALTO_MURO : MU.alto; if (murete.alto === a) return; murete.alto = a;
    for (const r of plano.habitaciones) for (const p of r.panos) if (p.murete) { p.alto = a; panos[p.id].geometry.dispose(); panos[p.id].geometry = geoPano(p, p.y0, a); }
    cortaMuro();
  };

  // ---- la chimenea del salón y la repisa del rellano de la escalera: son de la casa, no muebles ----
  if (plano.chimenea) { plantas.p.habs.vacio.add(plantas.b.vacio); plantas.b.vacio.position.y = -COTA.p; plantas.b.habs.salon.add(crearHogar(comunes.ladrillo, comunes.viga, comunes.negro));
  { const g = plantas.p.habs['escalera-p'], [a, b] = ['escalera-p-0', 'escalera-p-1'].map((i) => panos[i].material), viga = comunes.vigaP = comunes.viga.clone(), de2 = (id) => ({ pick: 'pared', id, planta: 'p' }), dv = { pick: 'viga', id: 'viga', planta: 'p' }; viga.clippingPlanes = [cortes.p];
    const x0 = X(87.2) - .01, zs = habs['escalera-p'].contorno.map((c) => c[1]), z0 = Math.min(...zs), z1 = .423, suelo = r * 12 - COTA.p, alto = .98, f = .2, x1 = X(155.6);
    caja(f, alto, z1 - z0, x0 + f / 2, suelo + alto / 2, (z0 + z1) / 2, a, g, de2('escalera-p-0')); caja(x1 - x0 - f, alto, .13, (x0 + f + x1) / 2, suelo + alto / 2, z1 - .065, b, g, de2('escalera-p-1'));
    caja(f + .025, .04, z1 - z0, x0 + (f + .025) / 2, suelo + alto + .02, (z0 + z1) / 2, viga, g, dv); caja(x1 - x0 - f, .04, .155, (x0 + f + x1) / 2, suelo + alto + .02, z1 - .0775, viga, g, dv); } }
  comunes.viga.clippingPlanes = [cortes.b];

  // ---- terreno ----
  const terreno = new THREE.Mesh(new THREE.CircleGeometry(120, 64), mat('#dfe4e2', { roughness: 1 }));
  terreno.rotation.x = -Math.PI / 2; terreno.position.y = -.03; terreno.receiveShadow = true; raiz.add(terreno);
  const sueloJardin = mat('#fff', { roughness: .95 }), fuera = crearFuera(fa.b, sueloJardin, plegada); raiz.add(fuera.g); if (fuera.jardin) { suelos.jardin = fuera.jardin; Object.assign(fuera.jardin.userData, { pick: 'suelo', id: 'jardin', planta: 'b' }); plantas.b.habs.jardin.add(fuera.jardin); fuera.jardin.position.y = -cota(habs.jardin); }

  // ---- aplicar colores ----
  return {
    raiz, plantas, panos, suelos, techos, escalera: esc, barandillas: bar, terreno, fuera, cortes,
    pintar(e2) {
      for (const o of relieves) pintaPiedra(o, norma(e2.paredes[o.userData.id], MAMPOSTERIA));
      for (const [id, o] of Object.entries(panos)) { if (!o.userData.relieve) acabar(o.material, e2.paredes[id], PAREDES, paredInicial(id, e2.comunes.fachada)); }
      for (const [id, o] of Object.entries(suelos)) { acabar(o.material, e2.suelos[id] || sueloInicial(id), SUELOS); }
      for (const [id, o] of Object.entries(techos)) acabar(o.material, e2.techos[id], PAREDES, '#fbfaf8');
      const k = e2.comunes; alzaMuro(k.murete === 'alto');
      for (const pl of 'bp') { acabar(fa[pl], k.fachada, PAREDES, OCRE); carp[pl].color.set(k.carpinteria || CASA.carpinteria); acabar(pu[pl], k.puertas, TELAS, '#f1efea'); }
      acabar(comunes.ladrillo, k.ladrillo, PAREDES, LADRILLO); acabar(comunes.viga, k.viga, TELAS, VIGA); if (comunes.vigaP) acabar(comunes.vigaP, k.viga, TELAS, VIGA); if (fuera.arboles) { fuera.arboles.visible = fuera.setos.visible = true; if (k.plantas === 'no') fuera.arboles.visible = false; if (k.setos === 'no') fuera.setos.visible = false; fuera.curvas.visible = !!k.curvas; }
      comunes.pasamanos.color.set(k.carpinteria || CASA.carpinteria); acabar(comunes.escalera, k.escalera, SUELOS, '#c9a57b');
      for (const [id, f] of Object.entries(puertas)) f(!e2.cerradas.includes(id));
    },
    altura(pl, h) {                                 // corta las paredes de una planta a h metros
      const alto = plano.alto[pl], entera = h >= alto; alturas[pl] = h;
      cortes[pl].constant = COTA[pl] + (entera ? 99 : h);
      const G = plantas[pl]; if (pl === 'p') cortaMuro();
      if (pl === 'p') {                               // arriba el corte es plano donde el techo queda más alto y sigue la pendiente donde queda más bajo
        const q = Math.min(h, CIMA + .001); if (G.cortadoA !== q) { G.cortadoA = q; const w = (CIMA - q) / CU.cae, zs = w > .01 ? [CU.z - w, CU.z, CU.z + w] : [CU.z], y = (z) => Math.min(q, techoEn(z)); for (const o of [...G.cortes.children, ...G.cintas.children.flatMap((c) => c.children)]) { o.geometry.dispose(); o.geometry = plegada(o.userData.contorno, y, true, [...zs]); } }
        G.cortes.position.y = .004;
      } else G.cortes.position.y = (entera ? alto : h) + .004;
      G.cintas.position.y = G.cortes.position.y; for (const c of G.cintas.children) for (const o of c.children) { const q = o.userData.hueco; o.visible = !q || entera || h < q[2] || h > q[3]; }
      G.capas.huecos.forEach((o, i) => { const q = plano.plantas[pl].huecos[i]; o.visible = entera || h < q.y0 || h > q.y1; });
    },
    alturas,
    solo(id) {                                      // deja a la vista una habitación, o todas si no se dice cuál
      for (const pl of 'bp') {
        const G = plantas[pl]; for (const c of G.cintas.children) c.visible = c.userData.hab === id;
        for (const o of G.huecos.children) o.visible = !id || o.userData.habs.includes(id);
        for (const [k, g] of Object.entries(G.habs)) g.visible = !id || k === id;
      }
      esc.visible = !id; muro.visible = !id || id === 'despacho'; for (const b of bar.children) b.visible = !id || aBorde(habs[id].contorno, b.position.x, b.position.z) < .2;
    },
    alrededor(si, { andando = false, solo = false } = {}) {      // lo de fuera; sus paredes taparían la casa desde el jardín: solo paseando, con la casa entera o viendo la terraza sola
      if (!fuera.jardin) { fuera.g.visible = andando; terreno.visible = !andando; return; }      // un piso: la calle solo se ve paseando
      const jardin = solo === 'jardin'; if (jardin) solo = false; fuera.g.visible = si; fuera.zocalo(plantas.b.fachada.visible, solo); fuera.entorno.visible = andando; fuera.tejado.visible = andando || jardin; fuera.maqueta.visible = !andando; terreno.visible = !andando; terreno.position.y = si ? fuera.fondo : -.03;
      for (const o of fuera.lados) o.visible = andando || !solo && plantas.b.fachada.visible;
      for (const r of plano.habitaciones) if (r.fuera) { if (!si) plantas.b.habs[r.id].visible = false; for (const p of r.panos) panos[p.id].visible = solo || plantas.b.fachada.visible; }
    },
    sombras(dentro) {                               // desde arriba, las paredes que no se ven tampoco dan sombra
      const lado = dentro ? THREE.DoubleSide : THREE.FrontSide;
      for (const o of [...Object.values(panos), ...Object.values(techos)]) if (o.material.shadowSide !== lado) { o.material.shadowSide = lado; o.material.needsUpdate = true; }
      for (const pl of 'bp') plantas[pl].fachada.children.forEach((o) => { o.castShadow = dentro; });
    },
  };
}

const LADRILLO = { t: 'ladrillo', c: '#e0cfb6', p: { w: 24, h: 6, jm: 8, jc: '#b9ac99' } }, VIGA = '#5a3a28'; export { LADRILLO, VIGA };
const FUERA = { jardin: { t: 'cesped', c: SUELOS.cesped.color }, porche: { t: 'baldosa', c: '#b3603d', p: { w: 25, h: 25, jm: 6, jc: '#8d6a55' } }, terraza: { t: 'arido', c: SUELOS.arido.color } };
export function sueloInicial(id) { if (FUERA[id]) return structuredClone(FUERA[id]); if (CASA.suelos[id]) return structuredClone(CASA.suelos[id]); const t = CASA.humedas[id] || 'madera'; return { t, c: SUELOS[t].color }; }
