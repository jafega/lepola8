// Dónde se guarda todo. En el servidor (compartido entre móvil y ordenador) o, en la página suelta, en el navegador.
/* global SOLO_LOCAL */
import { CASA } from './particular.js';
export class Conflicto extends Error {}
export class SinSesion extends Error {}
const id = () => crypto.getRandomValues(new Uint32Array(3)).reduce((s, n) => s + n.toString(36), '').slice(0, 16);

function remoto() {
  const revs = {};
  async function pide(ruta, o = {}) {
    const r = await fetch('api/' + ruta, { ...o, headers: { 'X-Lepola': '1', ...o.headers } });
    if (r.status === 401) throw new SinSesion('Tu sesión ha caducado. Vuelve a entrar.');
    if (r.status === 409) throw new Conflicto();
    if (!r.ok && r.status !== 404) throw new Error((await r.json().catch(() => ({}))).error || 'No se ha podido guardar.');
    return r;
  }
  const orden = (que, d) => pide(que, { method: 'POST', body: JSON.stringify(d), headers: { 'Content-Type': 'application/json' } });
  return {
    async lee(nombre) { const r = await pide('doc/' + nombre); if (r.status === 404) { revs[nombre] = 0; return null; } const d = await r.json(); revs[nombre] = d.rev; return d.datos; },
    // mira sin aceptar: si al final no se usa, la revisión no avanza y el conflicto se sigue detectando
    async relee(nombre) { const r = await pide('doc/' + nombre); if (r.status === 404) return null; const d = await r.json(); return { datos: d.datos, nuevo: d.rev !== revs[nombre], acepta: () => { revs[nombre] = d.rev; } }; },
    async escribe(nombre, datos, { forzar, alSalir } = {}) {
      const cuerpo = JSON.stringify(datos);
      const r = await pide('doc/' + nombre, { method: 'PUT', body: cuerpo, keepalive: !!alSalir && cuerpo.length < 60000, headers: { 'Content-Type': 'application/json', ...(forzar ? {} : { 'X-Rev': String(revs[nombre] ?? 0) }) } });
      revs[nombre] = (await r.json()).rev;
    },
    async versiones() { return (await pide('versiones')).json(); },
    async version(v) { return (await (await pide('doc/version-' + v)).json()).datos; },
    async guardaVersion(v) { v.id ||= id(); await this.escribe('version-' + v.id, v, { forzar: true }); return v.id; },
    async borraVersion(v) { await pide('doc/version-' + v, { method: 'DELETE' }); },
    ajustes: async () => (await pide('ajustes')).json(),
    // páginas de tiendas y muebles hechos por Claude: lo hace el servidor
    enlace: async (url) => (await orden('enlace', { url })).json(), traer: async (url) => (await orden('traer', { url })).blob(),
    pideMueble: async (d) => (await (await orden('muebles', d)).json()).id,
    async mueble(t) { const r = await pide('muebles/' + t); return r.status === 404 ? { estado: 'error', error: 'Se ha perdido la petición.' } : r.json(); },
    async subeArchivo(blob) { return (await (await pide('archivos', { method: 'POST', body: blob, headers: { 'Content-Type': 'application/octet-stream' } })).json()).id; },
    async archivo(a) {
      const c = 'caches' in self ? await caches.open(CASA.id + '-archivos').catch(() => null) : null, u = 'api/archivos/' + a;
      const g = await c?.match(u); if (g) return g.blob();
      const r = await pide('archivos/' + a); if (!r.ok) throw new Error('No encuentro ese archivo.');
      c?.put(u, r.clone()).catch(() => {}); return r.blob();
    },
  };
}

function local() {
  const bd = new Promise((ok, mal) => { const r = indexedDB.open(CASA.id, 1); r.onupgradeneeded = () => r.result.createObjectStore('k'); r.onsuccess = () => ok(r.result); r.onerror = () => mal(r.error); });
  const op = async (modo, f) => { const t = (await bd).transaction('k', modo), q = f(t.objectStore('k')); return new Promise((ok, mal) => { t.oncomplete = () => ok(q.result); t.onerror = () => mal(t.error); }); };
  const lee = async (n) => (await op('readonly', (s) => s.get(n))) ?? null;
  return {
    ajustes: async () => ({}), lee, relee: async () => null, escribe: (n, d) => op('readwrite', (s) => s.put(JSON.parse(JSON.stringify(d)), n)),
    async versiones() { const v = await op('readonly', (s) => s.getAll(IDBKeyRange.bound('version-', 'version-\uffff'))); return v.map(({ id: i, nombre, fecha, mini }) => ({ id: i, nombre, fecha, mini })).sort((a, b) => b.fecha - a.fecha); },
    version: (v) => lee('version-' + v), async guardaVersion(v) { v.id ||= id(); await this.escribe('version-' + v.id, v); return v.id; },
    borraVersion: (v) => op('readwrite', (s) => s.delete('version-' + v)),
    async subeArchivo(b) { const a = id(); await op('readwrite', (s) => s.put(b, 'archivo-' + a)); return a; },
    archivo: (a) => lee('archivo-' + a),
  };
}
function memoria() {                                  // si el navegador no deja guardar nada
  const m = new Map();
  return { soloMemoria: true, ajustes: async () => ({}), relee: async () => null, lee: async (n) => structuredClone(m.get(n) ?? null), escribe: async (n, d) => { m.set(n, structuredClone(d)); },
    versiones: async () => [...m].filter(([k]) => k.startsWith('version-')).map(([, v]) => v).sort((a, b) => b.fecha - a.fecha), version: async (v) => structuredClone(m.get('version-' + v)),
    guardaVersion: async (v) => { v.id ||= id(); m.set('version-' + v.id, structuredClone(v)); return v.id; }, borraVersion: async (v) => { m.delete('version-' + v); },
    subeArchivo: async (b) => { const a = id(); m.set(a, b); return a; }, archivo: async (a) => m.get(a) };
}
export async function abrirAlmacen() {
  if (!SOLO_LOCAL) return remoto();
  try { const l = local(); await l.lee('actual'); return l; } catch { return memoria(); }
}
