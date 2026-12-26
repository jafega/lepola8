// Lo que se ve por las ventanas al pasear: la calle con la casa de enfrente y el patio. No está medido: es solo para que no dé al vacío.
import * as THREE from 'three';
import plano from './plano.json';

export const PIEDRA = { t: 'piedra', c: '#cfb184' }, OCRE = '#d9cdb8';
const SUELO = -3.4;                                    // como si fuera un primero

export function crearFuera() {
  const g = new THREE.Group(), mat = (c, o) => new THREE.MeshStandardMaterial({ color: c, roughness: .9, ...o });
  const caja = (x0, x1, y0, y1, z0, z1, m) => { const o = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), m); o.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); o.receiveShadow = true; o.raycast = () => {}; g.add(o); return o; };
  const c = plano.plantas.b.casco, xs = c.map((q) => q[0]), zs = c.map((q) => q[1]), O = Math.min(...xs), E = Math.max(...xs), N = Math.min(...zs), S = Math.max(...zs);
  const revoco = mat('#cdbfa8'), blanco = mat('#e9e5dc'), vidrio = mat('#4d5a63', { roughness: .15 }), hierro = mat('#2b2d2f', { roughness: .5 }), acera = mat('#aaa79f'), calzada = mat('#6d6e70');
  // la calle y la fachada de enfrente, con sus balcones
  const F = O - 9; caja(F, O, SUELO - .2, SUELO, N - 14, S + 14, calzada); for (const x of [F, O - 1.6]) caja(x, x + 1.6, SUELO, SUELO + .12, N - 14, S + 14, acera);
  caja(F - 3, F, SUELO, 9.2, N - 14, S + 14, revoco);
  for (let p = 0; p < 4; p++) for (let z = N - 12.4; z < S + 13; z += 2.7) {
    const y = SUELO + .1 + p * 3.15; caja(F - .05, F + .04, y - .05, y + 2.5, z - .68, z + .68, blanco); caja(F, F + .06, y, y + 2.35, z - .53, z + .53, vidrio); caja(F, F + .08, y, y + 2.35, z - .03, z + .03, blanco);
    if (!p) continue; caja(F, F + .45, y - .16, y - .04, z - .85, z + .85, blanco); for (const h of [.08, 1]) caja(F + .4, F + .44, y + h, y + h + .035, z - .82, z + .82, hierro); for (let k = -.8; k <= .81; k += .16) caja(F + .41, F + .43, y + .08, y + 1, z + k - .008, z + k + .008, hierro);
  }
  // el patio de luces, en el rincón que deja el piso
  const X = 1.07, Z = 1.2; caja(X, E, SUELO - .2, SUELO, N, Z, acera); caja(E, E + .3, SUELO, 6.2, N, Z, blanco); caja(X, E + .3, SUELO, 6.2, N - .3, N, blanco);
  return { g, jardin: null };
}
