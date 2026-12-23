// Texturas dibujadas en el momento (en grises: el color lo pone el usuario).
import * as THREE from 'three';

export const SUELOS = {
  madera: { nombre: 'Tarima', color: '#c9a57b', m: 1.8 },
  espiga: { nombre: 'Espiga', color: '#c19a6b', m: 1.2 },
  baldosa: { nombre: 'Baldosa', color: '#d9d6d0', m: 1.2 },
  hidraulico: { nombre: 'Hidráulico', color: '#9fb0b3', m: 0.8 },
  liso: { nombre: 'Microcemento', color: '#bdbab4', m: 2 },
  moqueta: { nombre: 'Moqueta', color: '#b7b0a5', m: 0.6 },
};
export const PAREDES = {
  liso: { nombre: 'Pintura', m: 1 },
  azulejo: { nombre: 'Azulejo', m: 0.6 },
  ladrillo: { nombre: 'Ladrillo', m: 0.8 },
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
  baldosa(c, T) {
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { c.fillStyle = g(240 + azar() * 14 | 0); c.fillRect(i * T / 2, j * T / 2, T / 2, T / 2); }
    c.fillStyle = g(190); for (const p of [0, T / 2]) { c.fillRect(p, 0, 3, T); c.fillRect(0, p, T, 3); }
  },
  hidraulico(c, T) {
    const t = T / 4;
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
      const x = i * t, y = j * t; c.fillStyle = g(250); c.fillRect(x, y, t, t);
      c.fillStyle = g(165); for (const [a, b] of [[0, 0], [t, 0], [0, t], [t, t]]) { c.save(); c.beginPath(); c.rect(x, y, t, t); c.clip(); c.beginPath(); c.arc(x + a, y + b, t * .38, 0, 7); c.fill(); c.restore(); }
      c.fillStyle = g(205); c.beginPath(); c.moveTo(x + t / 2, y + t * .2); c.lineTo(x + t * .8, y + t / 2); c.lineTo(x + t / 2, y + t * .8); c.lineTo(x + t * .2, y + t / 2); c.fill();
      c.strokeStyle = g(180); c.lineWidth = 1; c.strokeRect(x, y, t, t);
    }
  },
  moqueta(c, T) { for (let i = 0; i < T; i += 2) for (let j = 0; j < T; j += 2) { c.fillStyle = g(222 + azar() * 33 | 0); c.fillRect(i, j, 2, 2); } },
  azulejo(c, T) {
    c.fillStyle = g(200); c.fillRect(0, 0, T, T); const h = T / 6, w = T / 3;
    for (let j = 0; j < 6; j++) for (let i = -1; i < 3; i++) { c.fillStyle = g(248); c.fillRect(i * w + (j % 2) * w / 2 + 2, j * h + 2, w - 4, h - 4); }
  },
  ladrillo(c, T) {
    c.fillStyle = g(235); c.fillRect(0, 0, T, T); const h = T / 10, w = T / 3;
    for (let j = 0; j < 10; j++) for (let i = 0; i < 4; i++) {
      semilla = 5 + j * 97 + (i % 3) * 311; azar(); const v = 175 + azar() * 50 | 0;
      for (const d of [0, -T]) { c.fillStyle = g(v); c.fillRect((i % 3) * w + (j % 2) * w / 2 + 3 + d, j * h + 3, w - 6, h - 6); }
    }
  },
  lamas(c, T) { const n = 12, w = T / n; for (let i = 0; i < n; i++) { const d = c.createLinearGradient(i * w, 0, (i + 1) * w, 0); d.addColorStop(0, g(80)); d.addColorStop(.25, g(110)); d.addColorStop(.3, g(250)); d.addColorStop(.9, g(235)); d.addColorStop(1, g(130)); c.fillStyle = d; c.fillRect(i * w, 0, w + 1, T); } },
  rayas(c, T) { c.fillStyle = g(255); c.fillRect(0, 0, T, T); c.fillStyle = g(218); for (let i = 0; i < 3; i++) c.fillRect(i * T / 3, 0, T / 6, T); },
  zocalo(c, T) { c.fillStyle = g(252); c.fillRect(0, 0, T, T); c.lineWidth = 6; c.strokeStyle = g(205); c.strokeRect(T * .1, T * .1, T * .8, T * .8); c.lineWidth = 2; c.strokeStyle = g(165); c.strokeRect(T * .115, T * .115, T * .77, T * .77); },
};

const cache = new Map();
export function textura(nombre, metros) {
  if (!DIBUJOS[nombre]) return null;
  if (!cache.has(nombre)) {
    const cv = document.createElement('canvas'); cv.width = cv.height = 512; semilla = 7;
    const c = cv.getContext('2d'); DIBUJOS[nombre](c, 512);
    const t = new THREE.CanvasTexture(cv);
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    t.repeat.set(1 / metros, 1 / metros); cache.set(nombre, t);
  }
  return cache.get(nombre);
}
