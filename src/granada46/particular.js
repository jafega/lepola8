// Granada 46: un piso de una planta. Los muebles y los colores son los que se ven en el vídeo, colocados a ojo.
import plano from './plano.json';
import { nuevo } from '../muebles.js';

const OX = 5.2, OZ = 5, BALDOSA = { t: 'baldosa', c: '#dcd5c6', p: { w: 60, h: 60, jm: 2, jc: '#c3bbab' } }, TARIMA = { t: 'madera', c: '#c99a5f' };
const GRIS = '#d3d6d9', TOPO = '#c5c3c1', BRUMA = '#c3cad0', BLANCO = '#f4f2ee';
const AZULEJO = { t: 'azulejo', c: '#f3f4f3', p: { w: 60, h: 30, jm: 2, jc: '#d9dad8' } }, ROJO = { t: 'azulejo', c: '#b3142c', p: { w: 60, h: 30, jm: 2, jc: '#8f1023' } };

export const CASA = {
  id: 'granada46', notas: 'granada46-foto', nombre: 'Granada 46', plantas: false,
  // plano 2: sin el tabique en L de la boca del pasillo. Lo que estaba arrimado a él pasa a la pared de detrás, 61 cm más allá
  plano: 2,
  alDia: (e) => {
    for (const k of ['salon-1', 'salon-2', 'pasillo-2', 'pasillo-3', 'pasillo-4', 'pasillo-5']) delete e.paredes[k];
    for (const i of e.items) { const x = i.x + OX, atras = i.z + OZ - i.d / 2; if (i.planta === 'b' && i.rot === 0 && x > 4.1 && x < 4.95 && atras > 7 && atras < 7.12) i.z = +(i.z - .61).toFixed(3); }
  },
  medio: { b: [-1.8, 3.2], p: [0, 0] },
  entrada: { b: [4.7, 4.45, Math.PI / 2], p: [0, 0, 0] },      // en la puerta de la calle, mirando al salón
  tamano: { b: [12.6, 12.8], todo: [12.6, 12.8] }, tumbada: false, desde: [0, .96, .27],
  unidas: { pasillo: 'salon', entrada: 'salon' },
  grupos: (g) => !['Garaje', 'Jardín'].includes(g),
  humedas: {}, suelos: Object.fromEntries(plano.habitaciones.map((r) => [r.id, ['cocina', 'bano1', 'bano2'].includes(r.id) ? BALDOSA : TARIMA])),
  carpinteria: '#f1f1ee', baranda: '#2b2d2f', escalera: false,
  deSerie: ['Como está ahora', 'Los muebles y colores del vídeo', 'El piso como está ahora.'],
  acabados: () => {                                   // cada habitación, de un color; y la pared que va distinta (la normal dice hacia dónde mira)
    const w = {}, pinta = (hab, a, n) => { for (const p of plano.habitaciones.find((r) => r.id === hab).panos) if (!n || p.n[0] === n[0] && p.n[1] === n[1]) w[p.id] = typeof a === 'string' ? { t: 'liso', c: a } : structuredClone(a); };
    pinta('salon', GRIS); pinta('entrada', '#e6e8ea'); pinta('pasillo', '#dfe2e5'); pinta('hab1', TOPO); pinta('hab1', BLANCO, [0, -1]); pinta('suite', BRUMA); pinta('suite', BLANCO, [0, -1]);
    pinta('hab3', BLANCO); pinta('hab3', '#b9b9bb', [0, -1]); pinta('cocina', BLANCO); pinta('cocina', ROJO, [-1, 0]); pinta('bano1', AZULEJO); pinta('bano2', AZULEJO); return { paredes: w };
  },
};

// tipo, centro en las medidas del plano, giro (hacia dónde mira: 0 abajo, 90 derecha, 180 arriba, 270 izquierda), [ancho, fondo, alto]
const pon = (l, fijo) => (tipo, x, z, rot, m, o = {}) => l.push(nuevo(tipo, 'b', +(x - OX).toFixed(3), +(z - OZ).toFixed(3), rot, { ...(m && { m }), ...(fijo && { obra: 1, fijo: 1 }), ...o }));
const LACA = { c1: '#f3f3f1', c2: '#4b4f55' }, ACERO = '#b9bcc0', BLANCOM = { c1: '#f5f5f3', c2: '#e3e3e0' };

export function obra() {
  const l = [], p = pon(l, true);
  // cocina: en L, con la placa en la pared roja
  p('bajo', 9.1, 6.8, 0, [1.2, .6, .9], LACA); p('fregadero', 10.18, 6.8, 0, [.96, .6, .9], LACA); p('bajo', 10.36, 7.3, 270, [.4, .6, .9], LACA); p('placa', 10.36, 7.8, 270, [.6, .6, .9], LACA);
  p('bajo', 10.36, 8.51, 270, [.82, .6, .9], LACA); p('bajo', 9.86, 8.62, 180, [.4, .6, .9], LACA); p('nevera', 9.31, 8.6, 180, [.7, .64, 2], { c1: ACERO, c2: '#6f7478' }); p('columna', 8.68, 8.62, 180, [.56, .6, 2.4], LACA);
  p('alto', 9.5, 6.68, 0, [1.9, .35, .95], { ...LACA, y: 1.45 }); p('alto', 10.16, 8.74, 180, [.96, .35, .95], { ...LACA, y: 1.45 });
  p('caja', 10.41, 7.8, 270, [.9, .5, .06], { c1: ACERO, y: 1.55 }); p('caja', 10.52, 7.8, 270, [.3, .26, .87], { c1: ACERO, y: 1.61 });
  // baño de la entrada: con la puerta en el pasillo, la ducha pasa al fondo
  p('ducha', 6.72, 6.91, 0, [1.3, .8, 2.05]); p('inodoro', 7.09, 7.72, 270, [.37, .55, .8]); p('lavabo', 7.17, 8.36, 270, [.6, .4, .85], { c1: '#f1f1ef', c2: '#fafafa' }); p('espejo', 7.35, 8.36, 270, [.55, .04, .8], { y: 1.15 });
  // baño principal
  p('lavabo', 1.42, 6.68, 180, [.72, .46, .85], { c1: '#4a3a33', c2: '#fafafa' }); p('espejo', 1.42, 6.89, 180, [.7, .04, .9], { y: 1.1 }); p('inodoro', 2.05, 6.59, 180, [.37, .62, .8]); p('ducha', 2.78, 6.305, 270, [1.2, .84, 2.05]);
  // armarios empotrados
  p('armario', 2.82, .83, 270, [1.63, .6, 2.45], BLANCOM); p('armario', 2.92, 4.8, 270, [1.58, .58, 2.45], BLANCOM); p('armario', .465, 6.67, 180, [.91, .46, 2.45], BLANCOM);
  return l;
}
export function delPlano() {
  const l = [], p = pon(l), R = { c1: '#f3f3f1' };
  // salón
  p('chaiseI', 1.55, 7.88, 0, [2.75, 1.55, .82], { c1: '#b7d3c9', c2: '#a9763f' }); p('alfombra', 2.1, 8.5, 0, [2.5, 1.35, .015], { c1: '#6d5963', c2: '#5b4a53' }); p('cuadro', 1.9, 7.08, 0, [1.25, .03, .5], { c1: '#a98bb4', c2: '#ddd6c2', y: 1.45 });
  p('mueblTV', 2.1, 9.27, 180, [1.8, .4, .45], { c1: '#f3f2ee', c2: '#d9cdbb' }); p('tele', 2.1, 9.3, 180, [1.25, .06, .72], { y: .5 }); p('estanteria', 2.0, 9.34, 180, [1.3, .26, .5], { ...R, c2: '#7a5c8f', y: 1.6 });
  p('estanteria', 3.72, 9.76, 180, [.8, .3, 2.05], R); p('cortina', .08, 9, 90, [1.25, .12, 2.4], { c1: '#ddd6ca' }); p('mesaR', 4.72, 8.35, 0, [1.35, 1.05, .75], { c1: '#f6f6f4', c2: '#f0f0ee' });
  for (const [x, z, r] of [[4.4, 7.78, 0], [5.05, 7.78, 0], [4.4, 8.92, 180], [5.05, 8.92, 180]]) p('silla', x, z, r, null, { c1: '#f3f3f1', c2: '#f3f3f1' });
  p('colgante', 4.72, 8.35, 0, [.5, .5, .85], { c1: '#a9a6a2', c2: '#8b8e90' }); p('estanteria', 4.52, 6.64, 0, [.78, .36, 2.05], R); p('nevera', 5.25, 6.7, 0, [.45, .46, .85], { c1: ACERO });
  p('radiador', 5.92, 7.35, 270, [.9, .09, .6]); p('espejo', 5.95, 8.35, 270, [.75, .04, .75], { y: 1.35, c2: '#1f2123' });
  // habitación 1, la del balcón
  p('cama', 1.4, 1.02, 0, [1.4, 1.98, .95], { c1: '#efe9df', c2: '#e5e1da' }); p('mesilla', 2.3, .22, 0, [.38, .38, .55], BLANCOM); p('comoda', .75, 2.43, 180, [.8, .35, 1.05], BLANCOM); p('cortina', .08, 1.8, 90, [1.4, .12, 2.4], { c1: '#ddd3c4' });
  // habitación principal
  p('cama', 1.35, 3.75, 0, [1.4, 1.98, .95], { c1: '#4c302a', c2: '#eceae6' }); p('mesilla', 2.3, 2.94, 0, [.4, .38, .6], BLANCOM); p('cuadro', 1.35, 2.74, 0, [1.3, .03, .8], { c1: '#77736a', c2: '#f3f3f1', y: 1.25 });
  p('cortina', .08, 3.4, 90, [1.3, .12, 2.4], { c1: '#ebe9e3' }); p('cortina', .08, 5.05, 90, [1.1, .12, 2.4], { c1: '#ebe9e3' }); p('espejo', 2.2, 5.58, 180, [.42, .04, 1.55], { y: .05, c2: '#ecebe8' });
  // habitación 3, la del patio
  p('cama1', 5.46, 5.35, 180, [.98, 1.96, .85], { c1: '#b9a2c6', c2: '#e6ddd2' }); p('mesilla', 4.68, 6.13, 180, [.42, .4, .6], BLANCOM); p('estanteria', 5.14, 3.21, 0, [1, .35, 2.05], { c1: '#b08a5e', c2: '#3d4046' }); p('estanteria', 5.82, 3.88, 270, [.8, .28, .85], R); p('radiador', 4.28, 5.3, 90, [.8, .09, .6]);
  return l;
}
