// Lo que es propio de esta casa y no de la aplicación. Cada casa tiene el suyo: el de las demás está en src/<casa>/ y
// tools/build.mjs pone uno u otro (junto con plano.json, finca.js y fuera.js, si la casa los trae).
import { obra, delPlano } from './muebles.js';

export const CASA = {
  id: 'lepola8', notas: 'lepola-foto', nombre: 'Lepola 8', plantas: true,
  medio: { b: [-1.3, 4.2], p: [-1.3, 2] },             // dónde cae lo nuevo si no se está mirando a ningún sitio
  entrada: { b: [.3, 6.6, .45], p: [-.2, 1.2, .1] },   // dónde empieza el paseo y hacia dónde se mira
  tamano: { b: [17, 13.6], todo: [21, 17] }, tumbada: true,      // lo que ocupa la casa al centrarla, y si con la pantalla apaisada se ve de lado
  unidas: { vacio: 'salon', despacho: 'distribuidor', 'escalera-p': 'distribuidor', 'escalera-b': 'hall', terraza: 'porche' },      // estancias abiertas entre sí: comparten luz
  grupos: () => true,
  humedas: { cocina: 'baldosa', aseo: 'baldosa', bano1: 'baldosa', bano2: 'baldosa', garaje: 'liso' }, suelos: {},
  carpinteria: '#2f3336', baranda: null, escalera: true,
  deSerie: ['Como en el plano', 'La distribución que dibujó el estudio', 'Distribución del plano.'],
  acabados: () => ({}),
};
export { obra, delPlano };
