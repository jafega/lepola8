"""Genera src/granada46/plano.json: el piso, en metros, a partir de las cotas escritas en el plano del estudio.

Uso: pip install shapely && python3 tools/plano_granada46.py

Las medidas en planta son las del plano. NO están en él y salen a ojo del vídeo: la altura del techo, la de los alféizares y
dinteles y el grueso de los muros de fachada. La puerta del baño 1 está donde se quiere poner (corredera, desde la entrada),
no donde la dibuja el plano (desde el salón). El plano dibuja además un tabique en L en la boca del pasillo que no existe: no está.
"""
import json
from pathlib import Path

from shapely.geometry import LineString, Point, Polygon, box
from shapely.ops import unary_union

ALTO, FORJADO, M = 2.5, .3, .3          # techo, forjado y muro exterior
OX, OZ = 5.2, 5.0                       # el origen, en el centro del piso
D = 2.05                                # dintel de las puertas de paso

HABS = [
    ("hab1", "Habitación 1", [(0, 0), (3.13, 0), (3.13, 1.65), (2.51, 1.65), (2.51, 1.81), (3.32, 1.81), (3.32, 1.59), (4.13, 1.59), (4.13, 2.62), (0, 2.62)]),
    ("suite", "Habitación principal", [(0, 2.72), (3.22, 2.72), (3.22, 3.9), (2.6, 3.9), (2.6, 4), (3.22, 4), (3.22, 5.6), (.65, 5.6), (.65, 5.7), (.93, 5.7), (.93, 6.91), (0, 6.91)]),
    ("bano2", "Baño principal", [(1.03, 5.7), (3.22, 5.7), (3.22, 6.25), (3.03, 6.25), (3.03, 6.41), (3.22, 6.41), (3.22, 6.91), (1.03, 6.91)]),
    ("hab3", "Habitación 3", [(4.23, 3.02), (5.69, 3.02), (5.69, 3.46), (5.97, 3.46), (5.97, 6.35), (4.23, 6.35)]),
    ("pasillo", "Pasillo", [(3.32, 2.72), (4.13, 2.72), (4.13, 7.06), (3.32, 7.06)]),
    ("salon", "Salón comedor", [(0, 7.06), (4.13, 7.06), (4.13, 6.45), (5.97, 6.45), (5.97, 9.92), (3.23, 9.92), (3.23, 9.48), (0, 9.48)]),
    ("entrada", "Entrada", [(5.97, 9.02), (10.66, 9.02), (10.66, 9.92), (9.56, 9.92), (9.56, 9.82), (9.4, 9.82), (9.4, 9.92), (6.43, 9.92), (6.43, 9.82), (6.27, 9.82), (6.27, 9.92), (5.97, 9.92)]),
    ("bano1", "Baño de la entrada", [(6.07, 6.51), (6.53, 6.51), (6.53, 6.66), (6.68, 6.66), (6.68, 6.51), (7.37, 6.51), (7.37, 8.92), (6.07, 8.92)]),
    ("cocina", "Cocina", [(7.52, 6.5), (10.66, 6.5), (10.66, 8.92), (7.52, 8.92)]),
]
# al quitar la L, las paredes que quedan conservan su nombre: así no se pierde lo que ya tuvieran pintado
NOMBRES = {"pasillo": [0, 1, 6], "salon": [0, 3, 4, 5, 6, 7, 8]}
# las paredes de dentro de cada ducha se pintan aparte
DUCHAS = {"bano1": box(6, 6.4, 7.4, 7.31), "bano2": box(2.37, 5.6, 3.3, 7)}
CASCO = [(-M, -M), (3.13 + M, -M), (3.13 + M, 1.59 - M), (4.13 + M, 1.59 - M), (4.13 + M, 3.02 - M), (5.97 + M, 3.02 - M), (5.97 + M, 6.2), (10.76, 6.2), (10.76, 9.92 + M),
         (3.23 - M, 9.92 + M), (3.23 - M, 9.48 + M), (-M, 9.48 + M)]
# (x0, z0, x1, z1, tipo, alféizar, dintel, bisagra, sentido, más): bisagra -1 = lado de coordenada menor; sentido = hacia dónde abre
V, P, C, BALCON = "ventana", "puerta", "corredera", {"balcon": True}
HUECOS = [
    (-M, 1.34, 0, 2.29, V, 0, 2.15, 0, 0, BALCON), (-M, 2.83, 0, 3.98, V, 0, 2.15, 0, 0, BALCON), (-M, 4.58, 0, 5.53, V, 0, 2.15, 0, 0, BALCON), (-M, 8.53, 0, 9.48, V, 0, 2.15, 0, 0, BALCON),
    (5.97, 3.9, 5.97 + M, 4.72, V, .9, 2.1, 0, 0, {}), (5.97, 5.62, 5.97 + M, 6.15, V, .9, 2.1, 0, 0, {}),
    (6.84, 6.2, 7.32, 6.51, V, 1.2, 2.1, 0, 0, {}), (7.72, 6.2, 8.52, 6.5, V, .95, 2.15, 0, 0, {}),
    (3.32, 2.62, 4.13, 2.72, P, 0, D, 1, -1, {}), (3.22, 3.09, 3.32, 3.9, P, 0, D, -1, -1, {}), (.93, 5.7, 1.03, 6.41, P, 0, D, -1, 1, {}), (4.13, 3.64, 4.23, 4.45, P, 0, D, -1, 1, {}),
    (6.09, 8.92, 6.8, 9.02, C, 0, D, 1, 0, {}), (7.52, 8.92, 8.33, 9.02, P, 0, D, -1, -1, {"vidriera": True}), (10.66, 9.07, 10.76, 9.88, P, 0, D, -1, -1, {}),
]

m = lambda x, z: [round(x - OX, 3), round(z - OZ, 3)]
polis = lambda g: [p for p in getattr(g, "geoms", [g]) if p.geom_type == "Polygon" and p.area > 1e-4]
casco = Polygon(CASCO)
cajas = [box(*h[:4]) for h in HUECOS]
muros = casco.difference(unary_union([Polygon(h[2]) for h in HABS] + cajas))
solido = unary_union([muros] + cajas).buffer(.0005, join_style=2)


def tramos(linea, g):
    r, a = linea.intersection(g), Point(linea.coords[0])
    return sorted(tuple(sorted((a.distance(Point(t.coords[0])), a.distance(Point(t.coords[-1]))))) for t in getattr(r, "geoms", [r]) if t.geom_type == "LineString" and t.length > .02)


def panos(poly, base, dentro, ducha=None):
    """Lo que se puede pintar del contorno: de esquina a esquina, sin lo que está abierto, y partido donde acaba la ducha."""
    out, libres, c = [], [], list(poly.exterior.coords)
    ccw = poly.exterior.is_ccw
    for (ax, az), (bx, bz) in zip(c, c[1:]):
        L = ((bx - ax) ** 2 + (bz - az) ** 2) ** .5
        dx, dz = (bx - ax) / L, (bz - az) / L
        nx, nz = (-dz, dx) if ccw else (dz, -dx)                       # hacia dentro del polígono
        s, q = (-.03, 1) if dentro else (.03, -1)
        en = lambda u: (ax + dx * u, az + dz * u)
        sonda = LineString([(ax + nx * s, az + nz * s), (bx + nx * s, bz + nz * s)])
        fin = 0
        for t0, t1 in tramos(sonda, solido):
            t0, t1 = 0 if t0 < .045 else t0, L if L - t1 < .045 else t1
            if t0 > fin + .02: libres.append([m(*en(fin)), m(*en(t0))])
            fin = t1
            partes = [(t0, t1, False)]
            if ducha:
                d = tramos(LineString([(ax + nx * .01, az + nz * .01), (bx + nx * .01, bz + nz * .01)]), ducha)
                if d:
                    d0, d1 = max(t0, d[0][0]), min(t1, d[0][1])
                    d0, d1 = t0 if d0 - t0 < .02 else d0, t1 if t1 - d1 < .02 else d1
                    partes = [p for p in ((t0, d0, False), (d0, d1, True), (d1, t1, False)) if p[1] - p[0] > .02]
            for u0, u1, mojada in partes:
                hs = []
                for h, k in zip(HUECOS, cajas):
                    for a, b in tramos(sonda, k):
                        a, b = max(a, u0), min(b, u1)
                        if b - a > .03: hs.append([round(a - u0, 3), round(b - u0, 3), h[5], h[6]])
                out.append({"id": f"{base}-{len(out)}", "a": m(*en(u0)), "b": m(*en(u1)), "n": [round(nx * q), round(nz * q)], "huecos": sorted(hs), **({"zona": "ducha"} if mojada else {})})
        if L > fin + .02: libres.append([m(*en(fin)), m(bx, bz)])
    return out, libres


fachada = [{**f, "y0": 0} for f in panos(casco, "fachada-b", False)[0]]
casa = {"alto": {"b": ALTO, "p": ALTO}, "forjado": FORJADO, "cubierta": {"z": -999, "alto": ALTO, "cae": 0}, "habitaciones": [], "estorbos": [], "plantas": {
    "b": {"casco": [m(*p) for p in CASCO], "muros": [], "fachada": fachada, "huecos": [
        {"id": f"hueco-b-{i}", "a": m(h[0], h[1]), "b": m(h[2], h[3]), "tipo": h[4], "y0": h[5], "y1": h[6], "bisagra": h[7], "sentido": h[8], **h[9]} for i, h in enumerate(HUECOS)]},
    "p": {"casco": [], "muros": [], "fachada": [], "huecos": []}}}
for g in polis(muros):
    assert not g.interiors
    casa["plantas"]["b"]["muros"].append([m(*p) for p in g.exterior.coords[:-1]])
for hid, nombre, c in HABS:
    p = Polygon(c); assert p.is_valid, hid
    ps, libres = panos(p, hid, True, DUCHAS.get(hid))
    if hid in NOMBRES:
        assert len(ps) == len(NOMBRES[hid]), hid
        for q, n in zip(ps, NOMBRES[hid]): q["id"] = f"{hid}-{n}"
    casa["habitaciones"].append({"id": hid, "nombre": nombre, "planta": "b", "contorno": [m(*q) for q in c], "area": round(p.area, 2), "panos": ps, "libres": libres})
    print(f"{nombre:22} {p.area:6.2f} m2  paños {len(ps):2}  abiertos {len(libres)}")
print("útiles:", round(sum(h["area"] for h in casa["habitaciones"]), 1), "m2")
for i, a in enumerate(HABS):
    for b in HABS[i + 1:]: assert Polygon(a[2]).intersection(Polygon(b[2])).area < 1e-6, (a[0], b[0])
Path(__file__).parent.parent.joinpath("src/granada46/plano.json").write_text(json.dumps(casa, ensure_ascii=False, separators=(",", ":")))
