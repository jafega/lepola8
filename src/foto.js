// El paseo «como una foto»: trazado de rayos (la luz rebota de verdad), limpieza de ruido y revelado de cámara.
// Mientras uno se mueve se ve la misma escena dibujada de la forma rápida; al pararse, la foto se va revelando encima.
import * as THREE from 'three';
import { WebGLPathTracer } from 'three-gpu-pathtracer';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';

const azar = (x, y, s = 0) => { const v = Math.sin(x * 127.1 + y * 311.7 + s * 74.7) * 43758.5453; return v - Math.floor(v); };
const suave = (t) => t * t * (3 - 2 * t);
function ruido(x, y, px, py, s) {                     // ruido que se repite cada px, py
  const i = Math.floor(x), j = Math.floor(y), u = suave(x - i), v = suave(y - j), m = (a, n) => ((a % n) + n) % n, A = (a, b) => azar(m(a, px), m(b, py), s);
  return (A(i, j) * (1 - u) + A(i + 1, j) * u) * (1 - v) + (A(i, j + 1) * (1 - u) + A(i + 1, j + 1) * u) * v;
}
function pinta(T, f) {                                // lienzo punto a punto: f devuelve [gris o r, g, b] de 0 a 1
  const c = document.createElement('canvas'); c.width = c.height = T; const x = c.getContext('2d'), im = x.createImageData(T, T), d = im.data;
  for (let j = 0, k = 0; j < T; j++) for (let i = 0; i < T; i++, k += 4) { const v = f(i / T, j / T); d[k] = v[0] * 255; d[k + 1] = v[1] * 255; d[k + 2] = v[2] * 255; d[k + 3] = 255; } x.putImageData(im, 0, 0); return c;
}
function relieve(c, fuerza) {                         // mapa de normales a partir de lo claro y lo oscuro
  const W = c.width, H = c.height, s = c.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, W, H).data, o = document.createElement('canvas'); o.width = W; o.height = H; const x = o.getContext('2d'), im = x.createImageData(W, H), d = im.data;
  const l = (i, j) => { const k = (((j + H) % H) * W + (i + W) % W) * 4; return (s[k] + s[k + 1] + s[k + 2]) / 765; };
  for (let j = 0, k = 0; j < H; j++) for (let i = 0; i < W; i++, k += 4) { const a = (l(i - 1, j) - l(i + 1, j)) * fuerza, b = (l(i, j + 1) - l(i, j - 1)) * fuerza, n = Math.hypot(a, b, 1); d[k] = (a / n * .5 + .5) * 255; d[k + 1] = (b / n * .5 + .5) * 255; d[k + 2] = (1 / n * .5 + .5) * 255; d[k + 3] = 255; }
  x.putImageData(im, 0, 0); return o;
}
const textura = (c, m, color) => { const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; t.repeat.set(1 / m, 1 / m); if (color) t.colorSpace = THREE.SRGBColorSpace; return t; };
const hechas = {}; const una = (k, f) => (hechas[k] ||= f());
const DETALLE = {
  veta: () => una('veta', () => { const c = pinta(512, (u, v) => { const o = ruido(u * 2, v * 5, 2, 5, 1), g = ruido(u * 6, v * 90 + o * 5, 6, 90, 2), p = ruido(u * 24, v * 256, 24, 256, 3), a = .5 + .5 * Math.sin((v * 9 + o * 1.6) * 6.283), t = .8 + .1 * a - .13 * g - .1 * (p > .7 ? 1 : 0) * p; return [t + .02, t, t - .02]; }); return { map: textura(c, .9, 1), normalMap: textura(relieve(c, .7), .9) }; }),
  tejido: () => una('tejido', () => { const n = 48, c = pinta(512, (u, v) => { const a = u * n, b = v * n, k = (Math.floor(a) + Math.floor(b)) % 2, x = a % 1 - .5, y = b % 1 - .5, t = .74 + .26 * Math.sqrt(Math.max(0, 1 - 4 * (k ? x * x : y * y))) - .1 * azar(Math.floor(a), Math.floor(b), k); return [t, t, t]; }); return { map: textura(c, .16, 1), normalMap: textura(relieve(c, 2), .16) }; }),
  yeso: () => una('yeso', () => ({ normalMap: textura(relieve(pinta(512, (u, v) => { const t = ruido(u * 90, v * 90, 90, 90, 5) * .6 + ruido(u * 200, v * 200, 200, 200, 6) * .4; return [t, t, t]; }), .16), .7) })),
  cuero: () => una('cuero', () => ({ normalMap: textura(relieve(pinta(512, (u, v) => { const t = ruido(u * 60, v * 60, 60, 60, 7) * .7 + ruido(u * 120, v * 120, 120, 120, 8) * .3; return [t, t, t]; }), .8), .25) })),
};

const comoEsa = (c, de, color) => { const t = textura(c, 1, color); t.repeat.copy(de.repeat); t.rotation = de.rotation; t.offset.copy(de.offset); return t; };
// tablas de madera con su veta; a = a lo largo, b = a lo ancho, en metros; n = qué tabla es
function tabla(a, b, n, ancho, largo) {
  const o = azar(n, 3) * 40, t = .84 + .13 * azar(n, 9), h = ruido(a * 1.3 + o, b * 9 + o, 999, 999, 31), f = ruido(a * 5 + o, b * 260, 999, 9999, 32), p = ruido(a * 22 + o, b * 700, 9999, 9999, 33), aro = .5 + .5 * Math.sin((b * 55 + h * 9 + o) * 2), k = Math.min(b, ancho - b, a, largo - a), q = k < .0016 ? .42 : k < .004 ? .86 : 1;
  const v = (t + .05 * aro - .11 * f - .07 * (p > .72 ? 1 : 0) - .09 * h * h) * q; return [Math.min(1, v * 1.02), v * (.985 - .03 * f), v * (.95 - .06 * h)];
}
const TARIMA = {
  madera: () => una('tarima', () => pinta(1024, (u, v) => { const L = .9, i = Math.floor(v * 10), x = u * 1.8 + azar(i, 77) * 1.8, j = Math.floor(x / L) % 2; return tabla(x % L, (v * 10 % 1) * .18, i * 2 + j + 1, .18, L); })),
  espiga: () => una('espiga', () => pinta(1024, (u, v) => { const c = Math.floor(u * 4), x = u * 4 - c, y = v * 4, q = (c % 2 ? y - x : y - 1 + x) * 2 + 8, j = Math.floor(q); return tabla(x * .42, (q - j) * .106, c * 17 + j % 8 + 1, .106, .42); })),
};
export { cielo };
let laNoche; function noche() {                        // cielo de noche: un resto de claridad azul, sin luna a la vista
  if (laNoche) return laNoche; const W = 512, H = 256, d = new Float32Array(W * H * 4);
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
    const y = Math.sin(((j + .5) / H - .5) * Math.PI), u = i / W, a = Math.pow(1 - Math.max(0, y), 4), arbol = .035 + .07 * ruido(u * 14, 0, 14, 1, 21) + .035 * ruido(u * 60, 0, 60, 1, 22);
    let c = [.006 + .012 * a, .008 + .014 * a, .015 + .018 * a]; if (y < arbol) c = [.002, .003, .003]; else if (azar(i, j, 5) > .9985) c = c.map((q) => q + .2 * azar(i, j, 6)); d.set([...c, 1], (j * W + i) * 4);
  }
  const t = new THREE.DataTexture(d, W, H, THREE.RGBAFormat, THREE.FloatType); t.mapping = THREE.EquirectangularReflectionMapping; t.minFilter = t.magFilter = THREE.LinearFilter; t.wrapS = THREE.RepeatWrapping; t.colorSpace = THREE.LinearSRGBColorSpace; t.needsUpdate = true; return (laNoche = t);
}
export { noche as cieloNoche };
export const SOL = new THREE.Vector3(9, 8.2, 6.5).normalize();
let elCielo; function cielo() {                       // cielo, sol, arbolado y césped, con su luz real
  if (elCielo) return elCielo; const W = 1024, H = 512, d = new Float32Array(W * H * 4), v = new THREE.Vector3();
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
    const th = ((j + .5) / H - .5) * Math.PI, ph = ((i + .5) / W - .5) * 2 * Math.PI, u = i / W; v.set(Math.cos(th) * Math.cos(ph), Math.sin(th), Math.cos(th) * Math.sin(ph));
    let c; const k = Math.max(0, v.dot(SOL)), y = v.y;
    const nube = Math.max(0, ruido(u * 9, y * 7 + 3, 9, 99, 11) * .5 + ruido(u * 22, y * 16, 22, 99, 12) * .3 + ruido(u * 50, y * 40, 50, 99, 13) * .2 - .47) * 3 * Math.min(1, Math.max(0, y * 4)), a = Math.pow(1 - Math.max(0, y), 3);
    c = [.32 + .62 * a, .55 + .45 * a, 1.05 - .02 * a].map((q) => q * (1 - nube) + 1.35 * nube).map((q) => q * 1.5 + 1.3 * k ** 12);
    const arbol = .035 + .07 * ruido(u * 14, 0, 14, 1, 21) + .035 * ruido(u * 60, 0, 60, 1, 22) + .012 * ruido(u * 240, 0, 240, 1, 23);
    if (y < arbol) { const g = .5 + .8 * ruido(u * 200, y * 160, 200, 999, 24); c = y > -.02 ? [.16 * g, .23 * g, .1 * g] : [.34, .42, .2].map((q) => q * (.75 + .35 * g)); }
    if (k > .99985) c = [5200, 4700, 3900]; else if (k > .9985) c = c.map((q) => q + 6);
    d.set([...c, 1], (j * W + i) * 4);
  }
  const t = new THREE.DataTexture(d, W, H, THREE.RGBAFormat, THREE.FloatType); t.mapping = THREE.EquirectangularReflectionMapping; t.minFilter = t.magFilter = THREE.LinearFilter; t.wrapS = THREE.RepeatWrapping; t.colorSpace = THREE.LinearSRGBColorSpace; t.needsUpdate = true; return (elCielo = t);
}

const marron = (c) => { const h = c.getHSL({}, THREE.SRGBColorSpace); return h.h > .035 && h.h < .14 && h.s > .17 && h.l > .12 && h.l < .82; };
const BLANDOS = new Set(['sofa2', 'sofa3', 'chaise', 'chaiseI', 'butaca', 'puf', 'cama', 'cama1', 'alfombra', 'cortina', 'oficina']);
function enMetros(g, M, veta) {                       // coordenadas de textura en metros, con la veta a lo largo de la pieza
  g.computeBoundingBox(); const s = new THREE.Vector3().setFromMatrixScale(M), t = g.boundingBox.getSize(new THREE.Vector3()).multiply(s), P = g.attributes.position, N = g.attributes.normal, uv = new Float32Array(P.count * 2), e = [s.x, s.y, s.z], T = [t.x, t.y, t.z];
  for (let i = 0; i < P.count; i++) { const p = [P.getX(i), P.getY(i), P.getZ(i)].map((q, k) => q * e[k]), n = [N.getX(i), N.getY(i), N.getZ(i)].map(Math.abs), k = n[1] >= n[0] && n[1] >= n[2] ? 1 : n[0] > n[2] ? 0 : 2; let [a, b] = [0, 1, 2].filter((q) => q !== k); if (veta && T[b] > T[a]) [a, b] = [b, a]; uv[i * 2] = p[a]; uv[i * 2 + 1] = p[b]; }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
}
// lo que queda de una pieza por debajo de una altura, cuando las paredes se ven cortadas
function corta(g, y1) {
  const q = g.index ? g.toNonIndexed() : g, P = q.attributes.position, N = q.attributes.normal, U = q.attributes.uv, K = q.attributes.color, w = K ? 12 : 8, s = [];
  const v = (i) => [P.getX(i), P.getY(i), P.getZ(i), N.getX(i), N.getY(i), N.getZ(i), U.getX(i), U.getY(i), ...(K ? [K.getX(i), K.getY(i), K.getZ(i), 1] : [])];
  for (let i = 0; i < P.count; i += 3) {
    const t = [v(i), v(i + 1), v(i + 2)], r = []; t.forEach((a, k) => { const b = t[(k + 1) % 3], x = a[1] <= y1, y = b[1] <= y1; if (x) r.push(a); if (x !== y) { const f = (y1 - a[1]) / (b[1] - a[1]); r.push(a.map((n, j) => n + (b[j] - n) * f)); } });
    for (let k = 2; k < r.length; k++) s.push(...r[0], ...r[k - 1], ...r[k]);
  }
  const o = new THREE.BufferGeometry(), b = new THREE.InterleavedBuffer(new Float32Array(s), w), de = (n, k) => new THREE.BufferAttribute(new Float32Array(Array.from({ length: s.length / w * n }, (_, i) => b.array[Math.floor(i / n) * w + k + i % n])), n);
  o.setAttribute('position', de(3, 0)); o.setAttribute('normal', de(3, 3)); o.setAttribute('uv', de(2, 6)); if (K) o.setAttribute('color', de(4, 8)); return o;
}
/** La misma casa con materiales de verdad. itemDe(malla) dice a qué mueble pertenece. En el plano, las paredes solo se ven por dentro. */
export function escenaFoto(casa, muebles, itemDe, { plano: enPlano, luces, giro = 0 } = {}) {
  const e = new THREE.Scene(), mats = new Map(), normales = new Map(); e.background = e.environment = luces ? noche() : cielo(); e.backgroundRotation.y = e.environmentRotation.y = giro; e.backgroundBlurriness = 0; const usa = [];
  const material = (m, o, it) => {
    const pick = o.userData.pick, clave = m.uuid + (pick || '') + (it?.tipo || ''); if (mats.has(clave)) return mats.get(clave);
    const n = new THREE.MeshPhysicalMaterial({ color: m.color || '#ccc', map: m.map || null, roughness: m.roughness ?? .8, metalness: m.metalness ?? 0, side: enPlano && !it ? m.side : THREE.DoubleSide, alphaTest: m.alphaTest || 0, vertexColors: !!m.vertexColors }), aca = m.userData.t, d = { m: n };
    const pon = (k, x = 1, y = x) => { const q = DETALLE[k](); if (q.map && !n.map) n.map = q.map; n.normalMap = q.normalMap; n.normalScale.set(x, y); d.uv = !m.map; d.veta = k === 'veta'; };
    const delMapa = (f) => { if (!m.map?.image) return; let q = normales.get(m.map); if (!q) { q = comoEsa(relieve(n.map.image, f), m.map); normales.set(m.map, q); } n.normalMap = q; };
    const hd = TARIMA[aca] && m.map && !it ? TARIMA[aca]() : null; if (hd) { let q = normales.get(aca + m.map.uuid); if (!q) { q = comoEsa(hd, m.map, 1); normales.set(aca + m.map.uuid, q); } n.map = q; }
    if (m.transparent) { Object.assign(n, { color: new THREE.Color('#ffffff'), roughness: 0, transparent: true, opacity: .06, ior: 1.5 }); d.vidrio = 1; }
    else if (m.vertexColors) n.roughness = .95;
    else if (o.userData.fuera) { n.roughness = .92; if (m.map) delMapa(aca === 'piedra' ? 2.2 : 1.4); }
    else if (pick === 'suelo' || pick === 'escalera') { n.roughness = { madera: .36, espiga: .34, baldosa: .16, hidraulico: .3, liso: .38, moqueta: .97, arido: .9, cesped: .97, mia: .3 }[aca] ?? .45; delMapa(aca === 'moqueta' ? 2 : .8); if (pick === 'escalera' && !m.map) pon('veta', .4); }
    else if (pick === 'pared' || pick === 'techo' || pick === 'fachada') { n.roughness = { azulejo: .12, lamas: .5, zocalo: .5 }[aca] ?? .88; if (m.map) delMapa(aca === 'piedra' ? 2.2 : aca === 'rayas' || m.userData.papel ? 0 : 1.6); else if (pick !== 'techo') pon('yeso', 1); n.color.multiplyScalar(.93); }
    else if (pick === 'puerta') { n.roughness = .42; } else if (pick === 'carpinteria') { n.roughness = .38; n.metalness = .15; }
    else if (it) {
      const tipo = m.userData.tipo, tela = tipo ? ['tela', 'terciopelo'].includes(tipo) : BLANDOS.has(it.tipo) && !marron(n.color) && m.metalness < .3 && (m.roughness ?? 1) > .5 || BLANDOS.has(it.tipo) && m.userData.hueco === 'a';
      if (aca && aca !== 'liso') delMapa(1.2); else if (n.map) ;
      else if (tela) { pon('tejido', 1); n.roughness = 1; n.sheen = .35; n.sheenRoughness = .6; n.sheenColor.copy(n.color).lerp(new THREE.Color('#fff'), .4); }
      else if (tipo === 'madera' || !tipo && marron(n.color) && m.metalness < .3) { pon('veta', .5); n.roughness = .42; }
      else if (tipo === 'cuero') { pon('cuero', 1); n.roughness = .42; }
      else if (it.tipo === 'coche') { n.clearcoat = 1; n.clearcoatRoughness = .04; n.roughness = .4; }
      else if (!tipo && n.roughness > .6 && m.metalness < .3) n.roughness = .5;
      if (m.emissive && m.emissiveIntensity && m.emissive.getHex()) { n.emissive.copy(m.emissive); n.emissiveIntensity = luces ? 7 : 2.5; }
    }
    mats.set(clave, d); return d;
  };
  const mete = (raiz) => raiz.traverse((o) => {
    if (!o.isMesh || !o.geometry?.attributes?.position) return; for (let p = o; p; p = p.parent) if (!p.visible) return; if (Array.isArray(o.material) && !o.geometry.groups.length) return;
    const it = itemDe(o), ds = [].concat(o.material).map((m) => material(m, o, it)); if (ds.some((d) => d.vidrio) && !it) return;      // los cristales de las ventanas no se notan en una foto y ensucian la luz
    let g = o.geometry; if (!g.attributes.normal) { g = g.clone(); g.computeVertexNormals(); } if (ds.some((d) => d.uv)) { g = g.clone(); enMetros(g, o.matrixWorld, ds.some((d) => d.veta)); } else if (!g.attributes.uv) { g = g.clone(); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2)); }
    const tope = [].concat(o.material)[0].clippingPlanes?.[0]?.constant ?? 99; if (tope < 90) { const y = tope - o.matrixWorld.elements[13]; g.computeBoundingBox(); if (g.boundingBox.min.y >= y) return; if (g.boundingBox.max.y > y) g = corta(g, y); }
    if (g !== o.geometry) usa.push(g);
    const n = new THREE.Mesh(g, Array.isArray(o.material) ? ds.map((d) => d.m) : ds[0].m); n.matrixAutoUpdate = false; n.matrix.copy(o.matrixWorld); n.castShadow = !ds.some((d) => d.vidrio); n.receiveShadow = true; e.add(n);
  });
  mete(casa.raiz); mete(muebles); if (luces) e.add(luces);
  if (luces && !enPlano) { const g = new THREE.CircleGeometry(.05, 20).rotateX(Math.PI / 2), m = new THREE.MeshPhysicalMaterial({ color: '#000', emissive: '#ffe2bd', emissiveIntensity: 30 }); usa.push(g); mats.set('focos', { m }); for (const l of luces.children) if (l.isSpotLight) { const o = new THREE.Mesh(g, m); o.position.copy(l.position); o.position.y += .024; e.add(o); } }
  e.updateMatrixWorld(true);
  e.userData.libera = () => { usa.forEach((g) => g.dispose()); mats.forEach((d) => d.m.dispose()); normales.forEach((t) => t.dispose()); };
  return e;
}

// ---- limpieza de ruido: difumina la luz (no los dibujos) entre puntos de la misma superficie ----
const vs = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }';
const paso = (fs, uniforms) => new FullScreenQuad(new THREE.ShaderMaterial({ vertexShader: vs, fragmentShader: fs, uniforms, depthTest: false, depthWrite: false, blending: THREE.NoBlending }));
const LIMPIA = `varying vec2 vUv; uniform sampler2D luz, guia, tono; uniform vec2 px; uniform float salto, fuerza; uniform bool primera;
vec3 lee(vec2 u){ vec3 c = texture2D(luz, u).rgb; if (primera) { c = min(c, vec3(40.)); c /= max(texture2D(tono, u).rgb, vec3(.03)); } return c; }
float lum(vec3 c){ return log(1. + dot(c, vec3(.3,.6,.1))); }
void main(){ vec4 g = texture2D(guia, vUv); vec3 c0 = lee(vUv); if (g.w <= 0.) { gl_FragColor = vec4(c0, 1.); return; }
  vec3 s = vec3(0.); float w = 0., l0 = 0., n = 0.; for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) { l0 += lum(lee(vUv + vec2(i, j) * px)); n += 1.; } l0 /= n;
  float du = abs(texture2D(guia, vUv + vec2(px.x, 0.)).w - g.w), dv = abs(texture2D(guia, vUv + vec2(0., px.y)).w - g.w);
  for (int j = -2; j <= 2; j++) for (int i = -2; i <= 2; i++) { vec2 o = vec2(i, j) * salto; vec2 u = vUv + o * px; if (u.x < 0. || u.y < 0. || u.x > 1. || u.y > 1.) continue; vec4 q = texture2D(guia, u); if (q.w <= 0.) continue; vec3 c = lee(u);
    float k = exp(-float(i*i + j*j) * .35) * pow(max(0., dot(q.xyz, g.xyz)), 48.) * exp(-abs(q.w - g.w) / (.012 * g.w + abs(o.x) * min(du, .05 * g.w) + abs(o.y) * min(dv, .05 * g.w))) * exp(-abs(lum(c) - l0) / fuerza); s += c * k; w += k; }
  gl_FragColor = vec4(w > 0. ? s / w : c0, 1.); }`;
// ---- revelado: exposición, destello en las ventanas, curva de película, viñeta y un poco de grano ----
const REVELA = `varying vec2 vUv; uniform sampler2D luz, guia, tono, brillo; uniform float exp0, opacidad, semilla; uniform vec3 blanco; uniform vec2 px;
vec3 una(vec2 u){ vec3 c = texture2D(luz, u).rgb; return c * max(texture2D(tono, u).rgb, vec3(.03)); }
void main(){ vec3 c = una(vUv); c = mix(c, texture2D(brillo, vUv).rgb, .07); vec2 d = vUv - .5; c *= blanco * exp0 * (1. - .42 * dot(d, d)); gl_FragColor = vec4(c, 1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
  vec3 q = clamp(gl_FragColor.rgb, 0., 1.); q = mix(q, q*q*(3. - 2.*q), .45); q = mix(vec3(dot(q, vec3(.3,.6,.1))), q, 1.14); gl_FragColor.rgb = q * vec3(1.012, 1., .985);
  float r = fract(sin(dot(vUv + semilla, vec2(12.9898, 78.233))) * 43758.5453); gl_FragColor.rgb += (r - .5) * .014; gl_FragColor.a = opacidad; }`;
const BORRON = 'varying vec2 vUv; uniform sampler2D luz, tono; uniform vec2 dir; uniform bool primera; void main(){ vec3 s = vec3(0.); float w = 0.; for (int i = -12; i <= 12; i++) { float k = exp(-float(i*i) / 50.); vec2 u = vUv + dir * float(i); vec3 c = min(texture2D(luz, u).rgb, vec3(12.)); if (primera) c *= max(texture2D(tono, u).rgb, vec3(.03)); s += c * k; w += k; } gl_FragColor = vec4(s / w, 1.); }';

export class Foto {
  constructor(render) {
    this.r = render; const T = (tipo = THREE.HalfFloatType, o = {}) => new THREE.WebGLRenderTarget(1, 1, { type: tipo, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, ...o });
    this.guia = T(THREE.FloatType, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }); this.tono = T(); this.a = T(); this.b = T(); this.c = T(); this.d = T();
    this.limpia = paso(LIMPIA, { luz: { value: null }, guia: { value: this.guia.texture }, tono: { value: this.tono.texture }, px: { value: new THREE.Vector2() }, salto: { value: 1 }, fuerza: { value: 1 }, primera: { value: true } });
    this.borron = paso(BORRON, { luz: { value: null }, tono: { value: this.tono.texture }, dir: { value: new THREE.Vector2() }, primera: { value: true } });
    this.revela = paso(REVELA, { luz: { value: null }, guia: { value: this.guia.texture }, tono: { value: this.tono.texture }, brillo: { value: this.d.texture }, exp0: { value: 1 }, opacidad: { value: 1 }, semilla: { value: 0 }, blanco: { value: new THREE.Vector3(1, 1, 1) }, px: { value: new THREE.Vector2() } });
    const m = this.revela.material; m.transparent = true; m.blending = THREE.NormalBlending; m.toneMapped = true;
    this.mGuia = new THREE.ShaderMaterial({ side: THREE.DoubleSide, vertexShader: 'varying vec3 n; varying float z; void main(){ n = normalize(mat3(modelMatrix) * normal); vec4 p = modelViewMatrix * vec4(position, 1.); z = -p.z; gl_Position = projectionMatrix * p; }', fragmentShader: 'varying vec3 n; varying float z; void main(){ gl_FragColor = vec4(normalize(gl_FrontFacing ? n : -n), z); }' });
    this.mGuia1 = this.mGuia.clone(); this.mGuia1.side = THREE.FrontSide; this.exp = 1; this.pt = null;
  }
  /** Prepara el trazador la primera vez (compila) y le da la escena. */
  escena(e, camara, { luces, plano } = {}) {
    this.luces = luces || null; this.plano = !!plano;
    if (!this.pt) {
      const w = console.warn; console.warn = () => {}; try { this.pt = new WebGLPathTracer(this.r); } finally { console.warn = w; }
      Object.assign(this.pt, { renderDelay: 0, renderToCanvas: false, rasterizeScene: false, dynamicLowRes: false, synchronizeRenderSize: true, bounces: 7, filterGlossyFactor: .6 }); this.pt.textureSize.setScalar(this.ligero ? 512 : 1024); this.pt.tiles.set(3, 3);
    }
    this.e = e; this.pt.setScene(e, camara); this.planos = new Map(); this.nueva = true;
  }
  mueve(camara, alcanza) { if (this.luces && alcanza) { for (const l of this.luces.children) if (l.isLight) l.visible = alcanza(l.userData); this.pt.updateLights(); } this.pt.setCamera(camara); this.nueva = true; }
  _guias(camara) {                                    // normales, distancia y color de cada punto, de un golpe
    const r = this.r, antes = r.getRenderTarget(), { background, environment } = this.e, tm = r.toneMapping, sh = r.shadowMap.enabled; r.toneMapping = THREE.NoToneMapping; this.e.background = null; const col = r.getClearColor(new THREE.Color()).clone(), alfa = r.getClearAlpha();
    r.setClearColor(0, 0); r.setRenderTarget(this.guia); r.clear();
    const quien = [], g = []; this.e.traverse((o) => { if (o.isMesh) { g.push([o, o.material]); o.material = [].concat(o.material)[0].side === THREE.FrontSide ? this.mGuia1 : this.mGuia; } }); r.render(this.e, camara); g.forEach(([o, m]) => { o.material = m; });
    this.e.traverse((o) => { if (!o.isMesh) return; quien.push([o, o.material]); const p = [].concat(o.material).map((m) => { if (!this.planos.has(m)) { const metal = m.metalness > .5; this.planos.set(m, new THREE.MeshBasicMaterial({ vertexColors: m.vertexColors, color: metal ? '#fff' : m.color, map: metal ? null : m.map, side: m.side, alphaTest: m.alphaTest, transparent: m.transparent, opacity: m.opacity })); } return this.planos.get(m); }); o.material = Array.isArray(o.material) ? p : p[0]; });
    r.setClearColor(0xffffff, 1); this.e.environment = null; r.setRenderTarget(this.tono); r.clear(); r.render(this.e, camara); quien.forEach(([o, m]) => { o.material = m; });
    this.e.background = background; this.e.environment = environment; r.setClearColor(col, alfa); r.toneMapping = tm; r.setRenderTarget(antes); r.shadowMap.enabled = sh;
  }
  /** Con cuántos puntos se hace la foto y en cuántos trozos cada pasada, para que el aparato no se atasque. */
  ritmo(dt, puntos) { const p = this.pt, k = Math.min(1, Math.sqrt(puntos / (this.r.domElement.width * this.r.domElement.height))); if (Math.abs(p.renderScale - k) > .02) p.renderScale = k; this.dt = (this.dt ?? .04) * .9 + dt * .1; if ((this.cuenta = (this.cuenta || 0) + 1) % 12 === 0) { const n = p.tiles.x; if (this.dt > .065 && n < 8) p.tiles.set(n + 1, n + 1); else if (this.dt < .02 && n > 1) p.tiles.set(n - 1, n - 1); } }
  get muestras() { return this.pt ? this.pt.samples : 0; }
  get compilando() { return !!this.pt?.isCompiling; }
  /** Un paso más. Devuelve cuántas muestras lleva. */
  avanza(camara) {
    this.pt.renderSample(); const t = this.pt.target; if (this.nueva && t.width > 1) { for (const x of [this.guia, this.tono, this.a, this.b]) x.setSize(t.width, t.height); for (const x of [this.c, this.d]) x.setSize(Math.ceil(t.width / 4), Math.ceil(t.height / 4)); this._guias(camara); this.nueva = false; this.ajusta = true; } return this.pt.samples;
  }
  _expone() {                                         // como el automático de una cámara: mide la escena
    const r = this.r, W = this.d.width, H = this.d.height, b = new Uint16Array(W * H * 4); r.readRenderTargetPixels(this.d, 0, 0, W, H, b); const l = []; for (let i = 0; i < b.length; i += 28) { const f = (k) => THREE.DataUtils.fromHalfFloat(b[i + k]); l.push(.3 * f(0) + .6 * f(1) + .1 * f(2)); }
    l.sort((x, y) => x - y); const n = l.length; if (this.luces) { this.exp = Math.min(2.4, Math.max(1.1, .62 / (l[n * .93 | 0] + 1e-3))); return; }      // de noche casi fija: con menos luces tiene que verse más oscuro
    const q = l.slice(n * .1 | 0, n * .85 | 0), m = Math.exp(q.reduce((s, v) => s + Math.log(v + 1e-3), 0) / q.length); this.exp = Math.min(14, Math.max(.12, (this.plano ? .46 : .33) / m));
  }
  dibuja(opacidad = 1) {
    const r = this.r, antes = r.getRenderTarget(), auto = r.autoClear, tm = r.toneMapping, n = Math.max(1, this.pt.samples), t = this.pt.target, u = this.limpia.material.uniforms, L = [this.a, this.b]; r.autoClear = false; r.toneMapping = THREE.NoToneMapping;
    u.px.value.set(1 / t.width, 1 / t.height); let de = t.texture; const f = Math.max(.05, 1.4 / Math.sqrt(n)), vueltas = n > 900 ? 1 : n > 250 ? 3 : 5;
    for (let i = 0; i < vueltas; i++) { u.luz.value = de; u.primera.value = !i; u.salto.value = 1 << i; u.fuerza.value = f / (1 + i * .5); r.setRenderTarget(L[i % 2]); this.limpia.render(r); de = L[i % 2].texture; }
    const b = this.borron.material.uniforms; for (const [src, dst, d, p] of [[de, this.c, [2 / t.width, 0], true], [this.c.texture, this.d, [0, 2 / t.height], false]]) { b.luz.value = src; b.dir.value.set(...d); b.primera.value = p; r.setRenderTarget(dst); this.borron.render(r); }
    if (this.ajusta || (n < 40 && Number.isInteger(n))) { this._expone(); this.ajusta = false; }
    r.setRenderTarget(antes); r.toneMapping = tm; const v = this.revela.material.uniforms; v.luz.value = de; v.exp0.value = this.exp; if (this.plano && !this.luces) v.blanco.value.set(1.09, 1, .86); else v.blanco.value.set(1, 1, 1);      // en el plano, al aire libre, el cielo azulea los blancos
    v.opacidad.value = opacidad; v.semilla.value = (n % 97) / 97; this.revela.render(r); r.autoClear = auto;
  }
}
