// Acabados de paredes, suelos, techos y muebles. Un acabado es un color suelto ('#aabbcc') o { t, c, p }:
// t = tipo ('madera', 'azulejo'… o 'mia', la imagen que sube el usuario), c = color y p = cómo es la pieza:
// { w, h } en cm, jm = junta en mm, jc = su color, col = colocación, c2 = segundo color, giro en grados, img = archivo.
import * as THREE from 'three';

export const SUELOS = {
  madera: { nombre: 'Tarima', color: '#c9a57b', m: 1.8 },
  espiga: { nombre: 'Espiga', color: '#c19a6b', m: 1.2 },
  baldosa: { nombre: 'Baldosa', color: '#d9d6d0', m: 1.2 },
  hidraulico: { nombre: 'Hidráulico', color: '#9fb0b3', m: 0.8 },
  liso: { nombre: 'Microcemento', color: '#bdbab4', m: 2 },
  moqueta: { nombre: 'Moqueta', color: '#b7b0a5', m: 0.6 },
  arido: { nombre: 'Árido lavado', color: '#a39d92', m: 0.8 },
  cesped: { nombre: 'Césped', color: '#93ad66', m: 1.4 },
};
export const TELAS = { liso: { nombre: 'Liso', m: 1 }, moqueta: { nombre: 'Tejido', m: .3 }, rayas: { nombre: 'Rayas', m: .3 }, madera: { nombre: 'Madera', m: 1.8 } };
export const PAREDES = {
  liso: { nombre: 'Pintura', m: 1 },
  azulejo: { nombre: 'Azulejo', m: 0.6 },
  ladrillo: { nombre: 'Ladrillo', m: 0.8 },
  piedra: { nombre: 'Piedra', m: 2 },
  lamas: { nombre: 'Lamas', m: 0.6 },
  rayas: { nombre: 'Rayas', m: 0.6 },
  zocalo: { nombre: 'Panel', m: 0.9 },
};

const g = (v) => `rgb(${v},${v},${v})`;
let semilla = 7;
const azar = () => (semilla = (semilla * 16807) % 2147483647) / 2147483647;

const DIBUJOS = {
  madera(c, T) {
    const n = 10, h = T / n;
    for (let i = 0; i < n; i++) {
      const corte = azar() * T;
      for (const [x, w] of [[corte - T, T / 2], [corte - T / 2, T / 2], [corte, T / 2], [corte + T / 2, T / 2]]) {
        semilla = 7 + i * 131 + (Math.round((x - corte) / (T / 2)) & 1) * 977;
        c.fillStyle = g(218 + azar() * 36 | 0); c.fillRect(x, i * h, w, h);
        for (let k = 0; k < 9; k++) { c.fillStyle = `rgba(90,60,30,${.03 + azar() * .05})`; c.fillRect(x, i * h + azar() * h, w, 1 + azar() * 2); }
        c.fillStyle = 'rgba(40,25,10,.35)'; c.fillRect(x, i * h, 1.5, h);
      }
      semilla = 31 + i * 77;
      c.fillStyle = 'rgba(40,25,10,.35)'; c.fillRect(0, i * h, T, 1.5);
    }
  },
  espiga(c, T) {
    c.fillStyle = g(225); c.fillRect(0, 0, T, T);
    const cols = 4, w = T / cols, h = T / 8;
    for (let i = 0; i < cols; i++) for (let j = -2; j < 10; j++) {
      const s = i % 2 ? 1 : -1, y = j * h;
      semilla = 11 + i * 53 + ((j + 8) % 8) * 211; azar();
      c.fillStyle = g(212 + azar() * 42 | 0); c.beginPath();
      const y0 = s > 0 ? y : y + w, y1 = s > 0 ? y + w : y;
      c.moveTo(i * w, y0); c.lineTo((i + 1) * w, y1); c.lineTo((i + 1) * w, y1 + h); c.lineTo(i * w, y0 + h); c.closePath();
      c.fill(); c.strokeStyle = 'rgba(40,25,10,.3)'; c.lineWidth = 1.5; c.stroke();
    }
  },
  arido(c, T) {                                       // piedrecitas de río a la vista
    c.fillStyle = g(176); c.fillRect(0, 0, T, T);
    for (let i = 0; i < 5200; i++) { const x = azar() * T, y = azar() * T, r = 1.5 + azar() * 3, a = azar() * 3, q = 150 + azar() * 105 | 0, w = azar() * 16 | 0; c.fillStyle = `rgb(${q},${q - w / 2 | 0},${q - w})`; for (const [i2, j2] of [[0, 0], [x < 6 ? T : x > T - 6 ? -T : 0, y < 6 ? T : y > T - 6 ? -T : 0]]) { c.beginPath(); c.ellipse(x + i2, y + j2, r, r * .7, a, 0, 7); c.fill(); } }
  },
  cesped(c, T) {
    c.fillStyle = g(190); c.fillRect(0, 0, T, T); c.lineWidth = 1.3;
    for (let i = 0; i < 9000; i++) { const x = azar() * T, y = azar() * T, a = azar() * 6.3, l = 4 + azar() * 7, q = 150 + azar() * 105 | 0; c.strokeStyle = `rgb(${q - 8},${q},${q - 22})`; for (const [i2, j2] of [[0, 0], [x < 12 ? T : x > T - 12 ? -T : 0, y < 12 ? T : y > T - 12 ? -T : 0]]) { c.beginPath(); c.moveTo(x + i2, y + j2); c.lineTo(x + i2 + Math.cos(a) * l, y + j2 + Math.sin(a) * l); c.stroke(); } }
  },
  piedra(c, T) {                                      // mampostería irregular, con su junta
    const nx = 5, ny = 8, S = Array.from({ length: nx * ny }, (_, i) => [((i % nx) + .5 + (Math.floor(i / nx) % 2) * .5 + (azar() - .5) * .75) / nx, (Math.floor(i / nx) + .5 + (azar() - .5) * .7) / ny, 186 + azar() * 69, azar() * 22]), im = c.createImageData(T, T), d = im.data, ca = (v) => v - Math.round(v);
    for (let j = 0; j < T; j++) for (let i = 0; i < T; i++) {
      const u = i / T, v = j / T; let a = 9, b = 9, q = S[0]; for (const s of S) { const x = ca(u - s[0]) * nx, y = ca(v - s[1]) * ny, r = Math.sqrt(x * x + y * y); if (r < a) { b = a; a = r; q = s; } else if (r < b) b = r; }
      const e = Math.min(1, Math.max(0, (b - a - .035) / .09)), n = q[2] - 9 + azar() * 18, k = (j * T + i) * 4, h = 128 + e * (n - 128); d[k] = h; d[k + 1] = h - e * q[3] * .35; d[k + 2] = h - e * q[3]; d[k + 3] = 255;
    } c.putImageData(im, 0, 0);
  },
  moqueta(c, T) { for (let i = 0; i < T; i += 2) for (let j = 0; j < T; j += 2) { c.fillStyle = g(222 + azar() * 33 | 0); c.fillRect(i, j, 2, 2); } },
  lamas(c, T) { const n = 12, w = T / n; for (let i = 0; i < n; i++) { const d = c.createLinearGradient(i * w, 0, (i + 1) * w, 0); d.addColorStop(0, g(80)); d.addColorStop(.25, g(110)); d.addColorStop(.3, g(250)); d.addColorStop(.9, g(235)); d.addColorStop(1, g(130)); c.fillStyle = d; c.fillRect(i * w, 0, w + 1, T); } },
  rayas(c, T) { c.fillStyle = g(255); c.fillRect(0, 0, T, T); c.fillStyle = g(218); for (let i = 0; i < 3; i++) c.fillRect(i * T / 3, 0, T / 6, T); },
  zocalo(c, T) { c.fillStyle = g(252); c.fillRect(0, 0, T, T); c.lineWidth = 6; c.strokeStyle = g(205); c.strokeRect(T * .1, T * .1, T * .8, T * .8); c.lineWidth = 2; c.strokeStyle = g(165); c.strokeRect(T * .115, T * .115, T * .77, T * .77); },
};


export const COLOCACION = { recta: 'Recta', trabada: 'A rompejuntas', tercio: 'Trabada a un tercio', espiga: 'En espiga', damero: 'Damero', espejo: 'En espejo' };
const PIEZAS = {
  baldosa: { w: 60, h: 60, jm: 3, jc: '#b9b6b0', col: 'recta' }, hidraulico: { w: 20, h: 20, jm: 1, jc: '#8f9493', col: 'recta' },
  azulejo: { w: 20, h: 10, jm: 3, jc: '#c9c7c2', col: 'trabada' }, ladrillo: { w: 26, h: 7, jm: 10, jc: '#ddd6cb', col: 'trabada' }, mia: { w: 20, h: 20, jm: 2, jc: '#b9b6b0', col: 'recta' },
};
export const conPiezas = (t) => t in PIEZAS;
export const pieza = (a) => ({ ...PIEZAS[a.t], ...a.p });
export const norma = (a, c = '#ffffff') => typeof a === 'string' ? { t: 'liso', c: a } : a || (typeof c === 'string' ? { t: 'liso', c } : c);

// ---- imágenes del usuario ----
export const imagenes = new Map();                    // archivo -> canvas o imagen, o null mientras llega
let pideImagen = async () => null, alLlegar = () => {};
export function conImagenes(pide, llega) { pideImagen = pide; alLlegar = llega; }
function imagen(id) {
  if (!imagenes.has(id)) { imagenes.set(id, null); pideImagen(id).then((i) => { imagenes.set(id, i); alLlegar(id); }).catch(() => alLlegar(null)); }
  return imagenes.get(id);
}

const mezcla = (a, b, k) => '#' + new THREE.Color().setStyle(a, THREE.LinearSRGBColorSpace).lerp(new THREE.Color().setStyle(b, THREE.LinearSRGBColorSpace), k).getHexString(THREE.LinearSRGBColorSpace);
const lienzo = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const azarDe = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

function dibujoHidraulico(c1, c2) {
  const t = 256, cv = lienzo(t, t), c = cv.getContext('2d'); c.fillStyle = c1; c.fillRect(0, 0, t, t); c.fillStyle = c2;
  for (const [a, b] of [[0, 0], [t, 0], [0, t], [t, t]]) { c.beginPath(); c.arc(a, b, t * .38, 0, 7); c.fill(); }
  c.fillStyle = mezcla(c1, c2, .5); c.beginPath(); c.moveTo(t / 2, t * .2); c.lineTo(t * .8, t / 2); c.lineTo(t / 2, t * .8); c.lineTo(t * .2, t / 2); c.fill(); return cv;
}
export const segundo = (a) => a.p?.c2 || (a.t === 'hidraulico' ? mezcla(a.c, '#000000', .34) : mezcla(a.c, '#000000', .55));

// Dibuja un trozo que se repite sin que se note el corte. Devuelve el lienzo y lo que mide en metros.
function embaldosa(a) {
  const p = pieza(a), foto = a.t === 'mia' ? imagen(p.img) : a.t === 'hidraulico' ? dibujoHidraulico(a.c, segundo(a)) : null;
  if (a.t === 'mia' && !foto) return null;
  const J = Math.max(0, p.jm) / 1000, w = Math.max(.01, p.w / 100), h = Math.max(.01, p.h / 100), W = w + J, H = h + J, vario = a.t === 'ladrillo' ? .26 : foto ? 0 : .05;
  let col = p.col; if (col === 'espiga' && Math.max(W, H) / Math.min(W, H) < 1.6) col = 'recta';
  const L = Math.max(W, H), k = Math.max(2, Math.round(L / Math.min(W, H))), S = L / k;
  let nx = foto ? 1 : 4, ny = foto ? 1 : 4;
  if (col === 'trabada' || col === 'damero' || col === 'espejo') { nx = Math.max(nx, col === 'trabada' ? 1 : 2); ny = Math.max(ny, 2); } if (col === 'tercio') ny = foto ? 3 : 6;
  const mw = col === 'espiga' ? 2 * L : nx * W, mh = col === 'espiga' ? 2 * L : ny * H, e = Math.min(1024 / Math.max(mw, mh), 6000), cv = lienzo(Math.max(2, Math.round(mw * e)), Math.max(2, Math.round(mh * e))), c = cv.getContext('2d');
  c.scale(cv.width / mw, cv.height / mh); c.imageSmoothingQuality = 'high';
  c.fillStyle = J ? p.jc : foto ? '#fff' : a.c; c.fillRect(0, 0, mw, mh);
  const pon = (x, y, pw, ph, n, vx, vy, tumbada) => {   // una pieza con su esquina en x, y
    c.save(); c.translate(x + pw / 2, y + ph / 2); if (tumbada) { c.rotate(Math.PI / 2); [pw, ph] = [ph, pw]; } c.scale(vx ? -1 : 1, vy ? -1 : 1);
    if (foto) c.drawImage(foto, -pw / 2, -ph / 2, pw, ph);
    else { c.fillStyle = mezcla(n < 0 ? segundo(a) : a.c, '#000000', azarDe(Math.abs(n)) * vario); c.fillRect(-pw / 2, -ph / 2, pw, ph); }
    if (foto && n < 0) { c.globalAlpha = .82; c.globalCompositeOperation = 'source-atop'; c.fillStyle = segundo(a); c.fillRect(-pw / 2, -ph / 2, pw, ph); }
    c.restore();
  };
  if (col === 'espiga') {
    const g = J / 2, mod = (v) => Math.round((((v % mw) + mw) % mw) / S * 2);
    for (let m = -3; m <= 3; m++) for (let n = -3 * k; n <= 5 * k; n++) {
      const x = n * S + m * L, y = n * S - m * L, N = 1 + mod(x) * 97 + mod(y) * 13;
      if (x < mw && x + L > 0 && y < mh && y + S > 0) pon(x + g, y + g, L - J, S - J, N, 0, 0, H > W);
      const x2 = x + L, y2 = y - L + S; if (x2 < mw && x2 + S > 0 && y2 < mh && y2 + L > 0) pon(x2 + g, y2 + g, S - J, L - J, N + 7, 0, 0, H <= W);
    }
  } else for (let j = 0; j < ny; j++) {
    const d = col === 'trabada' ? (j % 2) * W / 2 : col === 'tercio' ? (j % 3) * W / 3 : 0;
    for (let i = -1; i < nx; i++) { const I = (i + nx) % nx, N = 1 + I * 31 + j * 7; pon(i * W + d + J / 2, j * H + J / 2, w, h, col === 'damero' && (I + j) % 2 ? -N : N, col === 'espejo' && I % 2, col === 'espejo' && j % 2); }
  }
  return { cv, mw, mh };
}

const cache = new Map();
function guarda(clave, cv, mw, mh, giro) {
  const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  t.repeat.set(1 / mw, 1 / mh); t.rotation = giro * Math.PI / 180; cache.set(clave, t);
  if (cache.size > 40) { const [k, v] = cache.entries().next().value; v.dispose(); cache.delete(k); }
  return t;
}
/** Lo que hay que poner en el material: { map, color }. */
export function textura(a, tabla) {
  if (conPiezas(a.t)) {
    const p = pieza(a), tinte = a.t === 'mia' ? a.c || '#ffffff' : '#ffffff', clave = JSON.stringify([a.t, a.t === 'mia' && p.col !== 'damero' ? 0 : a.c, p.w, p.h, p.jm, p.jc, p.col, p.c2, p.giro, p.img]);
    let t = cache.get(clave); if (t) { cache.delete(clave); cache.set(clave, t); return { map: t, color: tinte }; }
    const d = embaldosa(a); if (!d) return { map: null, color: '#dcdad6' };
    return { map: guarda(clave, d.cv, d.mw, d.mh, p.giro || 0), color: tinte };
  }
  if (!DIBUJOS[a.t]) return { map: null, color: a.c };
  const m = tabla?.[a.t]?.m || 1, giro = a.p?.giro || 0, clave = a.t + m + '/' + giro;
  if (!cache.has(clave)) { const cv = lienzo(512, 512); semilla = 7; DIBUJOS[a.t](cv.getContext('2d'), 512); guarda(clave, cv, m, m, giro); }
  return { map: cache.get(clave), color: a.c };
}
export function acabar(m, a, tabla, def) {             // pone un acabado en un material
  m.userData.t = norma(a, def).t; m.userData.papel = !!norma(a, def).p?.papel;
  const { map, color } = textura(norma(a, def), tabla), antes = !!m.map; m.map = map; m.color.set(color); if (antes !== !!map) m.needsUpdate = true;
}
/** Coordenadas de textura en metros para una malla cualquiera, proyectando cada cara sobre el eje que más mira. */
export function uvMetros(o) {
  const g = o.geometry, P = g.attributes.position, N = g.attributes.normal; if (!P || !N) return o; const uv = new Float32Array(P.count * 2), s = o.scale;
  for (let i = 0; i < P.count; i++) {
    const x = P.getX(i) * s.x, y = P.getY(i) * s.y, z = P.getZ(i) * s.z, a = Math.abs(N.getX(i)), b = Math.abs(N.getY(i)), c = Math.abs(N.getZ(i));
    const [u, v] = b >= a && b >= c ? [x, -z] : a > c ? [z, y] : [x, y]; uv[i * 2] = u; uv[i * 2 + 1] = v;
  }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); return o;
}
export function muestra(a, tabla, W = 96, H = 72, metros = 1) {   // un trocito plano, para botones y vistas previas
  const c = lienzo(W, H), x = c.getContext('2d'), { map, color } = textura(a, tabla); x.fillStyle = color; x.fillRect(0, 0, W, H);
  if (map) { const k = W / metros, e = x.createPattern(map.image, 'repeat'), p = map.repeat; e.setTransform(new DOMMatrix().rotate(-(map.rotation * 180 / Math.PI)).scale(k / p.x / map.image.width, k / p.y / map.image.height)); x.globalCompositeOperation = 'multiply'; x.fillStyle = e; x.fillRect(0, 0, W, H); }
  return c;
}
