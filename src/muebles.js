// Catálogo de muebles paramétricos. Cada uno se construye a la medida pedida (w ancho, d fondo, h alto, en
// metros), apoyado en y=0, con el frente mirando a +z. c1 y c2 son los dos colores que puede cambiar el usuario.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { px } from './casa.js';
import { plantaSuelta } from './finca.js';
import { TELAS, acabar, uvMetros } from './acabados.js';

const M = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: .8, ...o });
const METAL = () => M('#b9bcc0', { metalness: .8, roughness: .3 });
const CRISTAL = () => M('#cfe2ea', { transparent: true, opacity: .25, roughness: .05, depthWrite: false });

class Taller {
  constructor(it) { this.g = new THREE.Group(); Object.assign(this, { w: it.w, d: it.d, h: it.h }); const m = (a, def) => { const x = M(def); if (typeof a === 'object') x.userData.acabado = a; else if (a) x.color.set(a); return x; }; this.a = m(it.c1, '#ccc'); this.b = m(it.c2, '#888'); }
  mete(geo, m, x, y, z) { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = !m.transparent; o.receiveShadow = true; this.g.add(o); return o; }
  caja(w, h, d, x, y, z, m = this.a, r = 0) {        // y = base de la caja
    const R = Math.min(r, w / 2.05, h / 2.05, d / 2.05);
    return this.mete(R > .004 ? new RoundedBoxGeometry(w, h, d, 3, R) : new THREE.BoxGeometry(w, h, d), m, x, y + h / 2, z);
  }
  cil(r1, r2, h, x, y, z, m = this.a, n = 32) { return this.mete(new THREE.CylinderGeometry(r1, r2, h, n), m, x, y + h / 2, z); }
  bola(r, x, y, z, m = this.a, e = [1, 1, 1]) { const o = this.mete(new THREE.SphereGeometry(r, 24, 16), m, x, y, z); o.scale.set(...e); return o; }
  patas(w, d, h, m = this.b, r = .018, meter = .05) { for (const x of [-1, 1]) for (const z of [-1, 1]) this.cil(r, r * .75, h, x * (w / 2 - meter), 0, z * (d / 2 - meter), m, 12); }
}

function asiento(t, plazas) {
  const { w, d, h } = t, br = Math.min(.18, w * .14), pie = .1, as = Math.min(.42, h * .52), f = Math.min(.24, d * .27);
  t.patas(w, d, pie, t.b, .02, .08);
  t.caja(w, as - pie - .12, d, 0, pie, 0, t.a, .04);
  t.caja(w, h - pie, f, 0, pie, -d / 2 + f / 2, t.a, .07);
  for (const s of [-1, 1]) t.caja(br, Math.min(h * .74, .62) - pie, d, s * (w / 2 - br / 2), pie, 0, t.a, .06);
  const uw = (w - 2 * br) / plazas;
  for (let i = 0; i < plazas; i++) {
    const x = -w / 2 + br + uw * (i + .5);
    t.caja(uw - .012, .17, d - f - .01, x, as - .13, f / 2, t.a, .055);
    const c = t.caja(uw - .03, h - as - .02, .17, x, as + .02, -d / 2 + f + .06, t.a, .07); c.rotation.x = -.14;
  }
}
function chaise(t, s) {                               // s: a qué lado queda la parte larga
  const D0 = t.d, W0 = t.w; t.d = Math.min(.95, D0); const z = -(D0 - t.d) / 2; const antes = t.g; t.g = new THREE.Group(); asiento(t, 3); t.g.position.z = z; antes.add(t.g); t.g = antes; t.d = D0;
  const cw = W0 * .33; t.caja(cw, .3, D0 - .8, s * (W0 / 2 - cw / 2), .1, D0 / 2 - (D0 - .8) / 2, t.a, .05); t.caja(cw - .02, .08, D0 - .8, s * (W0 / 2 - cw / 2), .38, D0 / 2 - (D0 - .8) / 2, t.a, .035);
}
function frentes(t, n, y0, y1, m = t.a, tir = true, cajones = 0) {
  const { w, d } = t, uw = w / n;
  for (let i = 0; i < n; i++) {
    const x = -w / 2 + uw * (i + .5), k = cajones || 1, uh = (y1 - y0) / k;
    for (let j = 0; j < k; j++) {
      t.caja(uw - .008, uh - .008, .02, x, y0 + uh * j + .004, d / 2 - .01, m);
      if (!tir) continue;
      if (cajones) t.caja(Math.min(.2, uw * .4), .012, .02, x, y0 + uh * (j + .5), d / 2 + .01, t.b);
      else { const alto = y1 - y0 > 1.2; t.caja(.012, alto ? .3 : .14, .02, x + (i % 2 ? -1 : 1) * (uw / 2 - .05), alto ? .95 : y1 - .2, d / 2 + .01, t.b); }
    }
  }
}
function mesa(t, redonda) {
  const { w, d, h } = t, e = .035;
  if (redonda) { const c = t.cil(.5, .5, e, 0, h - e, 0, t.a, 64); c.scale.set(w, 1, d); t.cil(.035, .045, h - e, 0, 0, 0, t.b); const p = t.cil(.3, .32, .025, 0, 0, 0, t.b, 48); p.scale.set(w, 1, d); }
  else { t.caja(w, e, d, 0, h - e, 0, t.a, .015); t.patas(w, d, h - e, t.b, .03, .09); }
}
function silla(t) {
  const { w, d, h } = t, s = Math.min(.46, h * .55);
  t.patas(w, d, s - .04, t.b, .017, .045);
  t.caja(w * .96, .06, d * .92, 0, s - .05, .01, t.a, .025);
  for (const x of [-1, 1]) t.cil(.013, .015, h - s, x * (w / 2 - .06), s - .04, -d / 2 + .05, t.b, 10);
  t.caja(w * .92, Math.min(.3, h - s - .1), .04, 0, h - Math.min(.3, h - s - .1) - .01, -d / 2 + .06, t.a, .018);
}
function cama(t) {
  const { w, d, h } = t, col = M('#f5f3ef'), n = w > 1.3 ? 2 : 1;
  t.caja(w, .22, d, 0, .08, 0, t.b, .02); t.patas(w, d, .08, t.b, .03, .1);
  t.caja(w, h, .08, 0, 0, -d / 2 + .04, t.b, .03);
  t.caja(w - .04, .22, d - .12, 0, .3, .04, col, .06);
  t.caja(w + .03, .09, d * .66, 0, .47, d * .17, t.a, .04);
  t.caja(w + .02, .035, .3, 0, .545, -d * .1, col, .015);
  for (let i = 0; i < n; i++) t.caja(w / n - .12, .13, .4, n === 1 ? 0 : (i - .5) * w / 2, .5, -d / 2 + .33, col, .06);
}
function cocina(t, extra) {
  const { w, d, h } = t, enc = .04, zo = .1;
  t.caja(w, zo, d - .06, 0, 0, -.03, M('#33363a')); t.caja(w, h - enc - zo, d - .02, 0, zo, -.01, t.a);
  frentes(t, Math.max(1, Math.round(w / .6)), zo, h - enc, t.a, true);
  if (extra === 'fregadero') {                       // encimera con el hueco del seno
    const sw = Math.min(.5, w - .12), sd = d * .62, z = .03, l = (w - sw) / 2, ft = (d - sd) / 2;
    for (const s of [-1, 1]) t.caja(l, enc, d, s * (w / 2 - l / 2), h - enc, 0, t.b);
    t.caja(sw, enc, ft - z, 0, h - enc, d / 2 - (ft - z) / 2, t.b); t.caja(sw, enc, ft + z, 0, h - enc, -d / 2 + (ft + z) / 2, t.b);
    t.caja(sw, .01, sd, 0, h - enc - .005, z, METAL());
    t.cil(.014, .014, .3, 0, h, -d / 2 + .07, METAL(), 12); t.caja(.022, .022, .2, 0, h + .28, -d / 2 + .16, METAL());
  } else {
    t.caja(w, enc, d, 0, h - enc, 0, t.b);
    if (extra === 'placa') { t.caja(Math.min(.58, w - .02), .006, d * .84, 0, h, 0, M('#16181b', { roughness: .15 })); for (const x of [-.14, .14]) for (const z of [-.12, .12]) { const o = t.mete(new THREE.RingGeometry(.065, .07, 32), M('#777'), x, h + .008, z); o.rotation.x = -Math.PI / 2; } }
  }
}
function lavabo(t, senos) {
  const { w, d, h } = t, base = Math.max(.25, h - .5), bl = M('#fbfbfa', { roughness: .2 });
  t.caja(w, h - base - .03, d, 0, base, 0, t.a, .01); t.caja(w, .03, d, 0, h - .03, 0, t.b);
  for (let i = 0; i < senos; i++) {
    const x = -w / 2 + w / senos * (i + .5), r = Math.min(w / senos * .38, .24), c = t.cil(r, r * .8, .11, x, h, .03, bl); c.scale.z = Math.min(1, (d * .38) / r);
    const s = t.cil(r * .88, r * .88, .004, x, h + .108, .03, M('#d5dadc', { roughness: .1 })); s.scale.z = c.scale.z;
    t.cil(.012, .012, .22, x, h, -d / 2 + .05, METAL(), 12); t.caja(.02, .018, .13, x, h + .21, -d / 2 + .1, METAL());
  }
}
function hojas(t, h0) {
  const n = 16, r = Math.min(t.w, t.d) / 2;
  for (let i = 0; i < n; i++) {
    const a = i * 2.4, k = i / n, l = (t.h - h0) * (.55 + .45 * k), inc = .75 - .6 * k;
    const g = new THREE.SphereGeometry(1, 10, 8); g.scale(r * .2, l / 2, .008); g.translate(0, l / 2, 0);
    const o = t.mete(g, t.a, 0, h0, 0); o.rotation.set(inc, a, 0, 'YXZ');
    const ext = Math.sin(inc) * l; if (ext > r) o.scale.setScalar(r / ext);
  }
}

// nombre, grupo, [w,d,h], [c1,c2], constructor. pared = va colgado de un paño; techo = cuelga del techo.
const D = (nombre, grupo, m, c, f, o = {}) => ({ nombre, grupo, m, c, f, ...o });
export const TIPOS = {
  sofa2: D('Sofá 2 plazas', 'Salón', [1.7, .9, .82], ['#8d9a94', '#3b3027'], (t) => asiento(t, 2)),
  sofa3: D('Sofá 3 plazas', 'Salón', [2.4, .95, .82], ['#b9b2a6', '#3b3027'], (t) => asiento(t, 3)),
  chaise: D('Sofá chaise longue', 'Salón', [2.8, 1.6, .82], ['#a7a9a6', '#3b3027'], (t) => chaise(t, 1)),
  chaiseI: D('Sofá chaise longue, al otro lado', 'Salón', [2.8, 1.6, .82], ['#a7a9a6', '#3b3027'], (t) => chaise(t, -1)),
  butaca: D('Butaca', 'Salón', [.8, .8, .8], ['#5f7f8c', '#6b4a2f'], (t) => asiento(t, 1)),
  puf: D('Puf', 'Salón', [.6, .6, .42], ['#c98f5a', '#444'], (t) => { const o = t.mete(new RoundedBoxGeometry(t.w, t.h, t.d, 4, Math.min(t.w, t.h, t.d) * .22), t.a, 0, t.h / 2, 0); return o; }),
  centro: D('Mesa de centro redonda', 'Salón', [.8, .8, .4], ['#b98a5b', '#2f3336'], (t) => mesa(t, true)),
  centroR: D('Mesa de centro', 'Salón', [1.1, .6, .4], ['#b98a5b', '#2f3336'], (t) => mesa(t)),
  mueblTV: D('Mueble de TV', 'Salón', [1.8, .4, .45], ['#a97c50', '#2f3336'], (t) => { t.patas(t.w, t.d, .12); t.caja(t.w, t.h - .12, t.d - .02, 0, .12, -.01, t.a, .008); frentes(t, Math.max(2, Math.round(t.w / .6)), .14, t.h - .02); }),
  tele: D('Televisor', 'Salón', [1.45, .06, .83], ['#101214', '#222'], (t) => { t.caja(t.w, t.h, t.d * .6, 0, 0, -t.d * .2, t.b, .008); t.caja(t.w - .02, t.h - .02, t.d * .4, 0, .01, t.d * .28, t.a); t.a.roughness = .12; }, { pared: 1, y: 1 }),
  estanteria: D('Estantería', 'Salón', [1, .32, 2], ['#c49a6c', '#7a5c8f'], (t) => {
    const e = .025, n = Math.max(2, Math.round(t.h / .36)); for (const s of [-1, 1]) t.caja(e, t.h, t.d, s * (t.w / 2 - e / 2), 0, 0);
    t.caja(t.w - 2 * e, t.h, .01, 0, 0, -t.d / 2 + .005); const paleta = ['#7c8f9c', '#c46a4a', '#e2d6bf', '#3f5148', '#b99a4b'].map((c) => M(c));
    for (let i = 0; i <= n; i++) { const y = (t.h - e) * i / n; t.caja(t.w - 2 * e, e, t.d, 0, y, 0); if (i === n) break; let x = -t.w / 2 + .05, k = i * 3; const fin = t.w * ((i * 37 % 50) / 100 - .05); while (x < fin) { const lw = .025 + (k * 13 % 5) * .006, lh = t.h / n * (.55 + (k * 7 % 4) * .08); t.caja(lw, lh, t.d * .7, x + lw / 2, y + e, .01, paleta[k % 5]); x += lw + .002; k++; } }
  }),
  chimenea: D('Chimenea', 'Salón', [1.2, .4, 1.1], ['#e9e6e0', '#1b1c1e'], (t) => { const e = Math.min(.18, t.w / 4); for (const s of [-1, 1]) t.caja(e, t.h, t.d, s * (t.w / 2 - e / 2), 0, 0); t.caja(t.w - 2 * e, t.h * .32, t.d, 0, t.h * .68, 0); t.caja(t.w - 2 * e, t.h * .7, .04, 0, 0, -t.d / 2 + .02, t.b); t.caja(t.w - 2 * e, .05, t.d, 0, 0, 0, t.b); for (const x of [-.12, 0, .12]) { const c = t.cil(.035, .035, .34, x, .06, 0, M('#6b4a2f'), 10); c.rotation.x = 1.3; c.position.y = .1; } }),
  mesa: D('Mesa de comedor', 'Comedor', [1.8, 1, .75], ['#b98a5b', '#2f3336'], (t) => mesa(t)),
  mesaR: D('Mesa redonda', 'Comedor', [1.2, 1.2, .75], ['#b98a5b', '#2f3336'], (t) => mesa(t, true)),
  silla: D('Silla', 'Comedor', [.46, .5, .82], ['#dcd6ca', '#6b4a2f'], silla),
  taburete: D('Taburete', 'Comedor', [.4, .4, .66], ['#c49a6c', '#2f3336'], (t) => { t.cil(t.w / 2, t.w / 2, .045, 0, t.h - .045, 0); t.patas(t.w, t.d, t.h - .045, t.b, .014, .07); const o = t.mete(new THREE.TorusGeometry(t.w * .33, .009, 8, 32), t.b, 0, t.h * .33, 0); o.rotation.x = Math.PI / 2; }),
  aparador: D('Aparador', 'Comedor', [1.6, .45, .8], ['#a97c50', '#2f3336'], (t) => { t.patas(t.w, t.d, .15); t.caja(t.w, t.h - .15, t.d - .02, 0, .15, -.01); frentes(t, 4, .17, t.h - .02); }),
  cama: D('Cama doble', 'Dormitorio', [1.8, 2.05, 1.05], ['#9db0ad', '#b59f86'], cama),
  cama1: D('Cama individual', 'Dormitorio', [1.05, 2, .95], ['#c9b28d', '#b59f86'], cama),
  mesilla: D('Mesilla', 'Dormitorio', [.45, .4, .5], ['#c49a6c', '#2f3336'], (t) => { t.patas(t.w, t.d, .1); t.caja(t.w, t.h - .1, t.d - .02, 0, .1, -.01); frentes(t, 1, .11, t.h - .02, t.a, true, 2); }),
  comoda: D('Cómoda', 'Dormitorio', [1.2, .5, .8], ['#e4dfd5', '#8a6a48'], (t) => { t.caja(t.w, t.h, t.d - .02, 0, 0, -.01); frentes(t, Math.max(1, Math.round(t.w / .65)), .06, t.h - .03, t.a, true, 3); }),
  armario: D('Armario', 'Dormitorio', [2, .6, 2.3], ['#eceae5', '#8a6a48'], (t) => { t.caja(t.w, t.h, t.d - .02, 0, 0, -.01); frentes(t, Math.max(1, Math.round(t.w / .5)), .06, t.h - .02); }),
  escritorio: D('Escritorio', 'Dormitorio', [1.4, .65, .75], ['#c49a6c', '#2f3336'], (t) => mesa(t)),
  oficina: D('Silla de oficina', 'Dormitorio', [.6, .6, .95], ['#3d4a57', '#8b8f94'], (t) => { for (let i = 0; i < 5; i++) { const o = t.caja(.04, .03, t.w * .46, 0, .05, 0, t.b); const a = i * Math.PI * .4; o.rotation.y = a; o.position.x = Math.sin(a) * t.w * .23; o.position.z = Math.cos(a) * t.w * .23; t.bola(.028, Math.sin(a) * t.w * .45, .028, Math.cos(a) * t.w * .45, M('#222')); } t.cil(.025, .03, .34, 0, .07, 0, t.b); t.caja(t.w * .84, .08, t.d * .8, 0, .42, .02, t.a, .035); t.caja(t.w * .78, t.h - .55, .06, 0, .55, -t.d * .38, t.a, .028); }),
  bajo: D('Mueble bajo', 'Cocina', [1.2, .6, .9], ['#e8e6e1', '#4a4d51'], (t) => cocina(t)),
  fregadero: D('Bajo con fregadero', 'Cocina', [.8, .6, .9], ['#e8e6e1', '#4a4d51'], (t) => cocina(t, 'fregadero')),
  placa: D('Bajo con placa', 'Cocina', [.6, .6, .9], ['#e8e6e1', '#4a4d51'], (t) => cocina(t, 'placa')),
  alto: D('Mueble alto', 'Cocina', [1.2, .35, .7], ['#e8e6e1', '#4a4d51'], (t) => { t.caja(t.w, t.h, t.d - .02, 0, 0, -.01); frentes(t, Math.max(1, Math.round(t.w / .6)), 0, t.h, t.a, false); }, { pared: 1, y: 1.45 }),
  columna: D('Columna', 'Cocina', [.6, .6, 2.2], ['#e8e6e1', '#4a4d51'], (t) => { t.caja(t.w, t.h, t.d - .02, 0, 0, -.01); frentes(t, Math.max(1, Math.round(t.w / .6)), .1, t.h); }),
  horno: D('Columna con hornos', 'Cocina', [.6, .6, 2.2], ['#e8e6e1', '#17191c'], (t) => { t.caja(t.w, t.h, t.d - .02, 0, 0, -.01); t.b.roughness = .2; t.caja(t.w - .01, t.h * .3, .02, 0, .05, t.d / 2 - .01); for (const y of [.36, .58]) { t.caja(t.w - .02, t.h * .2, .02, 0, t.h * y, t.d / 2 - .008, t.b); t.caja(t.w * .7, .015, .03, 0, t.h * (y + .17), t.d / 2 + .015, METAL()); } t.caja(t.w - .01, t.h * .2, .02, 0, t.h * .795, t.d / 2 - .01); }),
  nevera: D('Frigorífico', 'Cocina', [.9, .7, 1.85], ['#c9ccce', '#6f7478'], (t) => { t.a.metalness = .4; t.a.roughness = .4; t.caja(t.w, t.h, t.d - .03, 0, 0, -.015); const n = t.w > .75 ? 2 : 1; frentes(t, n, .03, t.h - .01); }),
  isla: D('Isla', 'Cocina', [2.04, .8, .92], ['#5b6b62', '#e6e2da'], (t) => cocina(t)),
  inodoro: D('Inodoro', 'Baño', [.37, .64, .8], ['#fafaf8', '#fff'], (t) => { t.a.roughness = .2; const { w, d, h } = t; t.caja(w, h - .38, .17, 0, .38, -d / 2 + .085, t.a, .03); const p = t.cil(w / 2, w * .36, .38, 0, 0, .06); p.scale.z = (d - .2) / w; const s = t.cil(w / 2 + .005, w / 2 + .005, .035, 0, .38, .07, t.b); s.scale.z = (d - .2) / w; }),
  lavabo: D('Lavabo', 'Baño', [.8, .46, .85], ['#c49a6c', '#f4f2ee'], (t) => lavabo(t, 1)),
  lavabo2: D('Lavabo doble', 'Baño', [1.6, .46, .85], ['#c49a6c', '#f4f2ee'], (t) => lavabo(t, 2)),
  ducha: D('Ducha', 'Baño', [1.4, .75, 2.05], ['#e7e5e0', '#b9bcc0'], (t) => { const { w, d, h } = t; t.caja(w, .04, d, 0, 0, 0); t.mete(new THREE.BoxGeometry(w, h - .04, .01), CRISTAL(), 0, h / 2, d / 2 - .01); t.b.metalness = .7; t.b.roughness = .3; t.cil(.012, .012, 1.1, w / 2 - .06, .95, 0, t.b, 10); t.caja(.3, .015, .02, w / 2 - .2, 2.03, 0, t.b); t.cil(.11, .11, .015, w / 2 - .35, 2.01, 0, t.b); }),
  banera: D('Bañera', 'Baño', [1.7, .8, .58], ['#fafaf8', '#b9bcc0'], (t) => {
    const { w, d, h } = t, s = new THREE.Shape(), r = d / 2 - .001, f = (S, k) => { const W = w / 2 - k, R = r - k; S.moveTo(-W + R, -R); S.lineTo(W - R, -R); S.absarc(W - R, 0, R, -Math.PI / 2, Math.PI / 2); S.lineTo(-W + R, R); S.absarc(-W + R, 0, R, Math.PI / 2, Math.PI * 1.5); };
    f(s, 0); const o = new THREE.Path(); f(o, .06); s.holes.push(o); t.a.roughness = .2; t.a.side = THREE.DoubleSide;
    const g = new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: false, curveSegments: 24 }); g.rotateX(-Math.PI / 2); t.mete(g, t.a, 0, 0, 0);
    const s2 = new THREE.Shape(); f(s2, .03); const g2 = new THREE.ShapeGeometry(s2, 24); g2.rotateX(-Math.PI / 2); t.mete(g2, t.a, 0, .14, 0);
    t.b.metalness = .7; t.b.roughness = .3; t.cil(.014, .014, .22, -w / 2 + .05, h, 0, t.b, 12); t.caja(.16, .02, .02, -w / 2 + .12, h + .2, 0, t.b);
  }),
  alfombra: D('Alfombra', 'Decoración', [2.4, 1.7, .015], ['#c7b9a3', '#8f7f68'], (t) => { t.caja(t.w, t.h * .8, t.d, 0, 0, 0, t.b); t.caja(t.w - .12, t.h, t.d - .12, 0, .001, 0); }, { alfombra: 1 }),
  alfombraR: D('Alfombra redonda', 'Decoración', [2, 2, .015], ['#c7b9a3', '#8f7f68'], (t) => { for (const [r, m, k] of [[.5, t.b, .8], [.47, t.a, 1]]) { const o = t.cil(r, r, t.h * k, 0, 0, 0, m, 64); o.scale.set(t.w, 1, t.d); } }, { alfombra: 1 }),
  planta: D('Planta', 'Decoración', [.6, .6, 1.3], ['#4f7350', '#d8d2c6'], (t) => { const r = Math.min(t.w, t.d) * .27; t.a.side = THREE.DoubleSide; t.cil(r, r * .75, t.h * .24, 0, 0, 0, t.b); t.cil(r * .92, r * .92, .01, 0, t.h * .235, 0, M('#4a392b')); hojas(t, t.h * .22); }),
  lampara: D('Lámpara de pie', 'Decoración', [.45, .45, 1.6], ['#f2e8d5', '#2f3336'], (t) => { t.a.emissive.set('#ffdca8'); t.a.emissiveIntensity = .35; t.a.side = THREE.DoubleSide; t.cil(.14, .15, .025, 0, 0, 0, t.b); t.cil(.012, .012, t.h - .2, 0, 0, 0, t.b, 10); t.mete(new THREE.CylinderGeometry(t.w * .36, t.w / 2, .3, 40, 1, true), t.a, 0, t.h - .15, 0); }),
  colgante: D('Lámpara de techo', 'Decoración', [.5, .5, .9], ['#d9a441', '#2f3336'], (t) => { t.a.side = THREE.DoubleSide; t.cil(.05, .05, .02, 0, t.h - .02, 0, t.b); t.cil(.004, .004, t.h - .2, 0, .2, 0, t.b, 6); const g = new THREE.SphereGeometry(t.w / 2, 40, 16, 0, Math.PI * 2, 0, Math.PI / 2); const o = t.mete(g, t.a, 0, .02, 0); o.scale.set(1, Math.min(1, .22 / (t.w / 2)), t.d / t.w); t.bola(.05, 0, .06, 0, M('#fff6e0', { emissive: '#ffdca8', emissiveIntensity: 1 })); }, { techo: 1 }),
  cortina: D('Cortinas', 'Decoración', [2, .12, 2.4], ['#eee8dc', '#2f3336'], (t) => {
    t.a.side = THREE.DoubleSide; const c = t.mete(new THREE.CylinderGeometry(.012, .012, t.w, 10), t.b, 0, t.h - .02, 0); c.rotation.z = Math.PI / 2;
    for (const s of [-1, 1]) { const lw = t.w * .24, g = new THREE.PlaneGeometry(lw, t.h - .04, 60, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin((p.getX(i) / lw + .5) * Math.PI * 12) * t.d * .32); g.computeVertexNormals(); t.mete(g, t.a, s * (t.w / 2 - lw / 2), (t.h - .04) / 2, 0); }
  }, { pared: 1, y: .02 }),
  espejo: D('Espejo', 'Decoración', [.8, .04, 1], ['#dfe8ec', '#2f3336'], (t) => { t.a.metalness = .95; t.a.roughness = .06; t.caja(t.w, t.h, t.d * .7, 0, 0, -t.d * .15, t.b, .01); t.caja(t.w - .04, t.h - .04, t.d * .4, 0, .02, t.d * .3); }, { pared: 1, y: 1 }),
  cuadro: D('Cuadro', 'Decoración', [.7, .03, .9], ['#d98f5c', '#2f3336'], (t) => { t.caja(t.w, t.h, t.d * .8, 0, 0, -t.d * .1, t.b); t.caja(t.w - .04, t.h - .04, t.d * .5, 0, .02, t.d * .22, M('#faf8f3')); t.caja(t.w * .6, t.h * .6, .002, 0, t.h * .2, t.d / 2 - .001); }, { pared: 1, y: 1.2 }),
  radiador: D('Radiador', 'Decoración', [1, .09, .6], ['#f4f4f2', '#ccc'], (t) => { const n = Math.round(t.w / .08); for (let i = 0; i < n; i++) t.caja(t.w / n - .008, t.h, t.d, -t.w / 2 + t.w / n * (i + .5), 0, 0, t.a, .02); }, { pared: 1, y: .12 }),
  caja: D('Bloque a medida', 'Decoración', [1, .5, 1], ['#cfcac0', '#888'], (t) => t.caja(t.w, t.h, t.d, 0, 0, 0)),
  coche: D('Coche', 'Garaje', [1.75, 3.9, 1.3], ['#a33b32', '#1c2126'], (t) => {
    const { w, d, h } = t, s = new THREE.Shape(); t.a.roughness = .3; t.a.metalness = .3; t.b.roughness = .15;
    s.moveTo(-.5, .16); s.lineTo(-.5, .5); s.quadraticCurveTo(-.49, .6, -.4, .62); s.lineTo(.2, .64); s.quadraticCurveTo(.46, .58, .5, .42); s.lineTo(.5, .16); s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: 1, bevelEnabled: false }); g.translate(0, 0, -.5); g.scale(d, h, w * .96); g.rotateY(-Math.PI / 2); t.mete(g, t.a, 0, 0, 0);
    const c = new THREE.Shape(); c.moveTo(-.4, .6); c.quadraticCurveTo(-.28, .98, -.14, 1); c.lineTo(.0, .99); c.quadraticCurveTo(.1, .9, .2, .62); c.closePath();
    const g2 = new THREE.ExtrudeGeometry(c, { depth: 1, bevelEnabled: false }); g2.translate(0, 0, -.5); g2.scale(d, h, w * .8); g2.rotateY(-Math.PI / 2); t.mete(g2, t.b, 0, 0, 0);
    for (const x of [-1, 1]) for (const z of [-.31, .31]) { const r = t.cil(.31, .31, .2, x * (w / 2 - .1), 0, z * d, M('#1a1a1a')); r.rotation.z = Math.PI / 2; r.position.y = .31; const l = t.cil(.19, .19, .205, x * (w / 2 - .1), 0, z * d, METAL()); l.rotation.z = Math.PI / 2; l.position.y = .31; }
  }),
  bici: D('Bicicleta', 'Garaje', [.5, 1.7, 1], ['#2f6fb0', '#222'], (t) => {
    const r = Math.min(.34, t.h * .35), z = t.d / 2 - r; const barra = (a, b, m = t.a) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), o = t.mete(new THREE.CylinderGeometry(.016, .016, A.distanceTo(B), 10), m, 0, 0, 0); o.position.copy(A).add(B).multiplyScalar(.5); o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.sub(A).normalize()); };
    for (const s of [-1, 1]) { const o = t.mete(new THREE.TorusGeometry(r - .02, .02, 10, 48), t.b, 0, r, s * z); o.rotation.y = Math.PI / 2; }
    const P = [0, r * .9, -.05], S = [0, t.h * .82, -.2], F = [0, t.h * .78, z - .17]; barra(P, S); barra(P, F); barra([0, t.h * .74, -.18], F); barra(P, [0, r, -z]); barra([0, t.h * .74, -.18], [0, r, -z]); barra([0, t.h, z - .22], [0, r, z]); barra([-t.w / 2, t.h, z - .2], [t.w / 2, t.h, z - .2], t.b); t.caja(.12, .05, .25, 0, t.h * .83, -.22, t.b, .02);
  }),
  arbol: D('Árbol', 'Jardín', [3, 3, 4.5], ['#5c803c', '#5d4a39'], (t) => vegetal(t, 'arbol')),
  olivo: D('Olivo', 'Jardín', [2.2, 2.2, 2.8], ['#8b9a78', '#7a6a58'], (t) => vegetal(t, 'arbol')),
  cipres: D('Ciprés', 'Jardín', [1, 1, 4], ['#3c5a3e', '#5d4a39'], (t) => vegetal(t, 'pino')),
  palmera: D('Palmera', 'Jardín', [3.6, 3.6, 5], ['#5f7a45', '#6b5641'], (t) => vegetal(t, 'palmera')),
  arbusto: D('Arbusto', 'Jardín', [1.2, 1.2, 1.1], ['#5f8240', '#5d4a39'], (t) => vegetal(t, 'mata')),
  hortensia: D('Hortensias', 'Jardín', [1.4, 1.4, 1.1], ['#5f8240', '#e6b7c4'], (t) => vegetal(t, 'hortensia')),
  lavanda: D('Lavanda', 'Jardín', [.8, .8, .6], ['#6f8a58', '#8d7bb5'], (t) => vegetal(t, 'lavanda')),
  seto: D('Seto recortado', 'Jardín', [2, .5, 1.2], ['#4c6e35', '#5d4a39'], (t) => { t.a.side = THREE.DoubleSide; const m = t.a.clone(); m.color.offsetHSL(0, 0, -.05); t.caja(t.w - .08, t.h - .04, t.d - .08, 0, 0, 0, m); t.mete(hojarasca(t.w, t.d, t.h), t.a, 0, 0, 0); }),
  tumbona: D('Tumbona', 'Jardín', [.7, 1.95, .85], ['#c9bfa8', '#8a6242'], (t) => { const { w, d } = t, l = d * .62; for (const x of [-1, 1]) { t.caja(.05, .06, d, x * (w / 2 - .03), .24, 0, t.b); for (const z of [-.42, .42]) t.caja(.05, .24, .05, x * (w / 2 - .03), 0, z * d, t.b); } t.caja(w - .1, .09, l, 0, .3, d / 2 - l / 2, t.a, .03); const r = t.caja(w - .1, .09, d - l + .12, 0, 0, 0, t.a, .03); r.rotation.x = Math.min(1.1, Math.asin(Math.min(.95, (t.h - .32) / (d - l + .12)))); r.position.set(0, .34 + (t.h - .34) / 2, -d / 2 + (d - l) / 2 + .02); }),
  sombrilla: D('Sombrilla', 'Jardín', [2.7, 2.7, 2.5], ['#cfc0a0', '#8a6242'], (t) => { t.a.side = THREE.DoubleSide; t.cil(.025, .025, t.h, 0, 0, 0, t.b, 12); t.cil(.26, .3, .08, 0, 0, 0, M('#8d8a84')); const c = t.cil(.02, .5, .45, 0, t.h - .5, 0, t.a, 8); c.scale.set(t.w, 1, t.d); }),
  mesaJardin: D('Mesa de jardín', 'Jardín', [1.8, .9, .74], ['#a5794f', '#3c3f42'], (t) => { const n = Math.max(3, Math.round(t.d / .11)); for (let i = 0; i < n; i++) t.caja(t.w, .03, t.d / n - .012, 0, t.h - .03, -t.d / 2 + t.d / n * (i + .5), t.a); t.caja(t.w - .2, .05, .05, 0, t.h - .08, t.d / 2 - .1, t.b); t.caja(t.w - .2, .05, .05, 0, t.h - .08, -t.d / 2 + .1, t.b); t.patas(t.w, t.d, t.h - .03, t.b, .028, .1); }),
  piscina: D('Piscina', 'Jardín', [6, 3, .15], ['#d9d2c4', '#4fb3c8'], (t) => { const b = .35, { w, d, h } = t, f = 1.2; t.b.roughness = .05; t.b.metalness = .1; for (const s of [-1, 1]) { t.caja(w, h + f, b, 0, -f, s * (d / 2 - b / 2), t.a); t.caja(b, h + f, d - 2 * b, s * (w / 2 - b / 2), -f, 0, t.a); } t.caja(w - 2 * b, h + f - .07, d - 2 * b, 0, -f, 0, t.b); }),
  farol: D('Farol de jardín', 'Jardín', [.22, .22, .7], ['#33373b', '#fff1d2'], (t) => { t.cil(.03, .03, t.h - .2, 0, 0, 0, t.a, 12); t.cil(t.w * .4, t.w * .5, .03, 0, 0, 0, t.a); t.b.emissive.set('#ffdca8'); t.b.emissiveIntensity = .9; t.cil(t.w * .32, t.w * .32, .16, 0, t.h - .2, 0, t.b); t.cil(.02, t.w * .5, .05, 0, t.h - .04, 0, t.a); }),
};
// las mismas plantas que ya hay en el jardín, en los dos colores de la ficha
function vegetal(t, tipo) {
  t.a.side = t.b.side = THREE.DoubleSide; const w = Math.max(t.w, t.d), flor = ['hortensia', 'lavanda'].includes(tipo), m2 = t.a.clone(), m3 = t.a.clone(); m2.color.offsetHSL(.01, 0, .05); m3.color.offsetHSL(-.01, 0, -.05); m2.userData = m3.userData = {};
  let k = 0; for (const [c, P] of Object.entries(plantaSuelta(tipo, w, t.h))) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.computeVertexNormals(); const col = new THREE.Color(c), tronco = col.r > col.g; const o = t.mete(g, (flor ? !/^#[6547]/.test(c) && c !== '#8a9b72' : tronco) ? t.b : [t.a, m2, m3][k++ % 3], 0, 0, 0); o.scale.set(t.w / w, 1, t.d / w); }
}
function hojarasca(w, d, h) {
  const P = [], a = (() => { let s = 9; return () => (s = (s * 16807) % 2147483647) / 2147483647; })(), n = Math.min(5000, Math.round((w * h * 2 + d * h * 2 + w * d) * 260)), u = new THREE.Vector3(), v = new THREE.Vector3();
  for (let i = 0; i < n; i++) { const q = a() * (w * h * 2 + d * h * 2 + w * d), s = a() < .5 ? -1 : 1, p = q < w * h * 2 ? [(a() - .5) * w, a() * h, s * d / 2] : q < w * h * 2 + d * h * 2 ? [s * w / 2, a() * h, (a() - .5) * d] : [(a() - .5) * w, h, (a() - .5) * d]; u.set(a() - .5, a() - .5, a() - .5).normalize().multiplyScalar(.06); v.set(a() - .5, a() - .5, a() - .5).cross(u).normalize().multiplyScalar(.035); P.push(p[0] - u.x, p[1] - u.y, p[2] - u.z, p[0] + v.x, p[1] + v.y, p[2] + v.z, p[0] + u.x, p[1] + u.y, p[2] + u.z); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.computeVertexNormals(); return g;
}

export function construir(it) { const t = new Taller(it); TIPOS[it.tipo].f(t); return viste(t.g); }
/** Pone la textura a lo que tenga un acabado que no sea un color suelto. */
export function viste(g) {
  g.traverse((o) => { const a = o.isMesh && !Array.isArray(o.material) && o.material.userData.acabado; if (!a) return; if (!o.userData.uv) { uvMetros(o); o.userData.uv = 1; } acabar(o.material, a, TELAS); }); return g;
}

export function nuevo(tipo, planta, x, z, rot = 0, o = {}) {
  const T = TIPOS[tipo], [w, d, h] = o.m || T.m;
  const it = { id: Math.random().toString(36).slice(2, 10), tipo, planta, x, z, y: T.pared ? T.y : 0, rot, w, d, h, c1: T.c[0], c2: T.c[1], ...o };
  delete it.m; return it;
}

// ---- lo que dibuja el plano, con sus medidas y posiciones (px = píxeles del plano a 130 ppp) ----
const K = 0.553846 / 68.75;
function pon(l, pl, tipo, x0, y0, x1, y1, rot, h, o = {}) {
  const [x, z] = px((x0 + x1) / 2, (y0 + y1) / 2, pl), a = (x1 - x0) * K, b = (y1 - y0) * K, gira = rot % 180 !== 0;
  const w = +(gira ? b : a).toFixed(2), d = +(gira ? a : b).toFixed(2);
  l.push(nuevo(tipo, pl, +x.toFixed(3), +z.toFixed(3), rot, { m: [w, d, h || TIPOS[tipo].m[2]], ...o }));
}
export function obra() {                              // cocina, baños y armarios empotrados
  const l = [], F = { obra: 1, fijo: 1 }, p = (pl, ...a) => pon(l, pl, a[0], a[1], a[2], a[3], a[4], a[5], a[6], { ...F, ...(a[7] || {}) });
  p('b', 'bajo', 682, 160, 868, 234, 0); p('b', 'fregadero', 868, 160, 967, 234, 0); p('b', 'bajo', 682, 234, 757, 309, 90); p('b', 'placa', 682, 309, 757, 383, 90);
  p('b', 'bajo', 682, 383, 757, 531, 90); p('b', 'horno', 682, 531, 757, 612, 90); p('b', 'columna', 757, 531, 818, 612, 180); p('b', 'nevera', 818, 531, 929, 612, 180);
  p('b', 'isla', 967, 160, 1042, 413, 90); p('b', 'armario', 1130, 779, 1354, 865, 180); p('b', 'armario', 1054, 745, 1116, 864, 270); p('b', 'armario', 615, 898, 689, 1021, 90);
  p('b', 'inodoro', 690, 648, 770, 698, 90); p('b', 'lavabo', 861, 626, 917, 727, 270);
  p('p', 'armario', 1132, 521, 1381, 595, 180); p('p', 'armario', 1132, 608, 1381, 682, 0); p('p', 'armario', 1307, 683, 1381, 868, 270);
  p('p', 'armario', 811, 608, 885, 856, 270); p('p', 'armario', 898, 608, 972, 856, 90); p('p', 'armario', 601, 161, 675, 394, 270); p('p', 'armario', 601, 654, 675, 921, 270);
  p('p', 'banera', 1038, 1024, 1250, 1122, 0); p('p', 'lavabo2', 824, 869, 1021, 925, 0); p('p', 'ducha', 824, 1061, 924, 1183, 270, 0); p('p', 'inodoro', 948, 1104, 998, 1183, 180);
  p('p', 'ducha', 742, 161, 936, 254, 0); p('p', 'inodoro', 690, 301, 770, 351, 90); p('p', 'lavabo', 880, 266, 936, 389, 270);
  return l;
}
export function delPlano() {                          // los muebles sueltos que dibujó la interiorista
  const l = [], s = (pl, x, y, r, t = 'silla') => { const [a, b] = px(x, y, pl); l.push(nuevo(t, pl, +a.toFixed(3), +b.toFixed(3), r)); };
  pon(l, 'b', 'mesa', 1170, 280, 1293, 503, 90); s('b', 1231, 272, 0); s('b', 1231, 511, 180); for (const y of [352, 432]) { s('b', 1162, y, 90); s('b', 1301, y, 270); }
  pon(l, 'b', 'mesa', 429, 1291, 653, 1414, 0); for (const x of [500, 581]) { s('b', x, 1283, 0); s('b', x, 1422, 180); } s('b', 421, 1353, 90); s('b', 661, 1353, 270);
  pon(l, 'b', 'sofa3', 340, 1536, 440, 1891, 90); s('b', 722, 1575, 293, 'butaca'); s('b', 722, 1783, 247, 'butaca');
  pon(l, 'b', 'centro', 507, 1647, 603, 1743, 0, .42); pon(l, 'b', 'centro', 526, 1714, 584, 1772, 0, .3, { c1: '#e6e2da' });
  pon(l, 'b', 'coche', 412, 225, 622, 698, 180);
  pon(l, 'p', 'cama', 1050, 161, 1273, 409, 0); pon(l, 'p', 'mesilla', 967, 161, 1041, 216, 0); pon(l, 'p', 'mesilla', 1277, 161, 1351, 216, 0); pon(l, 'p', 'comoda', 1307, 869, 1381, 1108, 270);
  pon(l, 'p', 'cama1', 183, 161, 431, 291, 90); pon(l, 'p', 'mesilla', 163, 297, 199, 347, 90); pon(l, 'p', 'escritorio', 290, 456, 475, 516, 180); s('p', 381, 445, 0, 'oficina');
  pon(l, 'p', 'escritorio', 290, 531, 475, 591, 0); s('p', 381, 603, 180, 'oficina'); pon(l, 'p', 'mesilla', 163, 737, 199, 785, 90); pon(l, 'p', 'cama1', 163, 792, 410, 921, 90);
  pon(l, 'p', 'escritorio', 311, 1200, 384, 1570, 90); s('p', 402, 1387, 270, 'oficina'); pon(l, 'p', 'escritorio', 825, 1264, 919, 1570, 270); s('p', 806, 1387, 90, 'oficina');
  return l;
}
