"""Genera src/plano.json: la casa en metros a partir de los muros medidos en los planos (en puntos PDF).

Uso: pip install shapely && python3 tools/plano.py

Cada habitación tiene su contorno y sus paños de pared (lo que se puede pintar). Los huecos (puertas y
ventanas) se restan de los paños. Las alturas de alféizar y dintel NO están en los planos: son supuestas.
"""
import json
from pathlib import Path

from shapely.geometry import LineString, Point, Polygon, box
from shapely.ops import unary_union

S = 68.75                 # puntos por metro (comprobado con las cotas: 5,42 / 4,87 / 4,13 / 4,91 m)
OX, OY = 430.0, 600.0     # origen
DY1 = 26.0                # la planta primera está dibujada 26 pt más abajo que la baja
ALTO = {"b": 2.62, "p": 3.73}      # en la primera, el punto más alto (la cumbrera)
# El tejado a dos aguas: por dónde va la cumbrera (z), lo que sube sobre el suelo de la primera y lo que baja por metro. No está en
# los planos: sale de ajustar la cámara de un vídeo de la casa a las medidas del plano, y de las paredes interiores.
CUBIERTA = {"z": -4.26, "alto": ALTO["p"], "cae": .24}
techo = lambda z: CUBIERTA["alto"] - CUBIERTA["cae"] * abs(z - CUBIERTA["z"])
AL_TECHO = 9      # dintel de una ventana que sube hasta el techo
FORJADO = 0.30
RELLANO = 0.97            # lo que baja la caja de la escalera (rellano volado) bajo el suelo de la primera

MUROS = {"b": [
    [(90.4,507.5),(152.9,507.5),(152.9,1125.7),(393.4,1125.7),(393.4,1105.1),(173.5,1105.1),(173.5,644.9),(385.6,644.9),(385.6,634.6),(173.5,634.6),(173.5,497.2),(253.6,497.2),(253.6,486.8),(111,486.8),(111,67.8),(90.4,67.8)],
    [(508.1,499.9),(770.5,499.9),(770.5,349.4),(749.9,349.4),(749.9,479.3),(624.8,479.3),(624.8,405.1),(583.7,405.1),(583.7,412),(618,412),(618,479.3),(514.9,479.3),(514.9,475.4),(508.1,475.4)],
    [(367.3,357),(381.7,357),(381.7,346.1),(508.1,346.1),(508.1,403.1),(472.9,403.1),(472.9,409.9),(508.1,409.9),(508.1,416.4),(514.9,416.4),(514.9,339.1),(377.5,339.1),(377.5,88.4),(418.8,88.4),(418.8,67.8),(367.3,67.8)],
    [(543.8,88.4),(655.8,88.4),(655.8,67.8),(543.8,67.8)],
    [(508.1,634.6),(508.1,710.2),(528.7,710.2),(528.7,634.6)],
    [(319.6,497.2),(333.6,497.2),(333.6,572.8),(381.7,572.8),(381.7,565.9),(340.4,565.9),(340.4,497.2),(381.7,497.2),(381.7,482.5),(367.3,482.5),(367.3,486.8),(319.6,486.8)],
    [(508.1,848.9),(528.7,848.9),(528.7,799.4),(508.1,799.4)],
    [(367.3,416.5),(381.7,416.5),(381.7,409.9),(420.7,409.9),(420.7,403.1),(381.7,403.1),(381.7,391.2),(367.3,391.2)],
    [(508.1,1125.7),(528.7,1125.7),(528.7,1105.1),(508.1,1105.1)],
    [(749.9,88.4),(770.5,88.4),(770.5,67.8),(749.9,67.8)],
], "p": [
    [(151.2,1151.8),(528.8,1151.8),(528.8,1131.1),(173.5,1131.1),(173.5,813.8),(151.2,813.8)],
    [(68.6,675.7),(86.5,675.7),(86.5,517.6),(381,517.6),(381,352.4),(374.2,352.4),(374.2,355.2),(332.9,355.2),(332.9,362),(374.2,362),(374.2,510.6),(90,510.6),(90,375.8),(101.6,375.8),(101.6,355.2),(68.6,355.2)],
    [(449,699.1),(456.6,699.1),(456.6,676.4),(508.1,676.4),(508.1,725),(528.8,725),(528.8,655.8),(456.6,655.8),(456,573),(456,481.1),(572.3,481.1),(572.3,474.1),(497.3,474.1),(497.3,336.6),(538.6,336.6),(538.6,329.8),(528.8,329.8),(528.8,311.4),(518.5,311.4),(518.5,329.8),(449,329.8),(449,336.6),(490.3,336.6),(490.3,474.1),(449,474.1)],
    [(459.7,88.9),(518.5,88.9),(518.5,215.5),(475,215.5),(475,225.8),(518.5,225.8),(518.5,251.9),(528.8,251.9),(528.8,88.9),(683,88.9),(683,68.3),(459.7,68.3)],
    [(627.2,336.6),(764.9,336.6),(764.9,483.8),(785.5,483.8),(785.5,232.1),(764.9,232.1),(764.9,329.8),(627.2,329.8)],
    [(293.4,88.9),(374.2,88.9),(374.2,219),(332.9,219),(332.9,225.8),(414.4,225.8),(414.4,215.5),(381,215.5),(381,140.5),(410.5,140.5),(410.5,88.9),(423.2,88.9),(423.2,68.3),(293.4,68.3)],
    [(68.6,224.5),(90,224.5),(90,101.3),(100.9,101.3),(100.9,88.9),(171.6,88.9),(171.6,68.3),(68.6,68.3)],
    [(565.3,699.1),(586,699.1),(586,647.5),(680.9,647.5),(680.9,626.9),(572.3,626.9),(572.3,558.1),(565.3,558.1)],
    [(68.6,293.3),(381,293.3),(381,285),(374.2,285),(374.2,286.3),(68.6,286.3)],
    [(151.2,725),(173.5,725),(173.5,655.1),(151.2,655.1)],
    [(508.1,878.6),(528.8,878.6),(528.8,813.8),(508.1,813.8)],
    [(749.8,647.5),(785.5,647.5),(785.5,613.8),(749.8,613.8)],
    [(751.8,102),(785.5,102),(785.5,68.3),(751.8,68.3)],
]}

# (x0, y0, x1, y1, tipo, alféizar, dintel, bisagra, sentido)
# bisagra: -1 = extremo de coordenada menor, +1 = mayor. sentido: hacia dónde abre en el eje que cruza el muro.
V, P, C = "ventana", "puerta", "corredera"
HUECOS = {"b": [
    (111,67.8,367.3,88.4,"garaje",0,2.3,0,0),
    (418.8,67.8,543.8,88.4,V,1.05,2.2,0,0), (655.8,67.8,749.9,88.4,V,.9,2.2,0,0),
    (749.9,88.4,770.5,349.4,V,1,2.3,0,0), (367.3,357,381.7,391.2,V,1.4,2.1,0,0),
    (367.3,416.5,381.7,482.5,P,0,2.1,1,-1), (420.7,403.1,472.9,409.9,P,0,2.1,1,1),
    (508.1,416.4,514.9,475.4,P,0,2.1,1,1), (253.6,486.8,319.6,497.2,P,0,2.0,-1,1),
    (508.1,499.9,528.7,532,V,0,2.3,0,0), (508.1,532,528.7,598,P,0,2.3,-1,-1), (508.1,598,528.7,634.6,V,0,2.3,0,0),
    (385.6,634.6,508.1,644.9,C,0,2.2,-1,0),
    (508.1,710.2,528.7,799.4,V,.9,2.3,0,0), (508.1,848.9,528.7,1105.1,V,0,2.3,0,0),
    (393.4,1105.1,508.1,1125.7,V,0,2.3,0,0),
], "p": [
    (171.6,68.3,293.4,88.9,V,.9,2.2,0,0), (423.2,68.3,459.7,88.9,V,1.3,2.2,0,0), (683,68.3,751.8,88.9,V,.9,2.2,0,0),
    (68.6,224.5,90,286.3,V,0,2.1,0,0), (68.6,293.3,90,355.2,V,0,2.1,0,0),      # puertas acristaladas con barandilla
    (764.9,102,785.5,232.1,V,.9,2.2,0,0), (764.9,483.8,785.5,613.8,V,.9,2.2,0,0),
    (680.9,626.9,749.8,647.5,V,.9,2.2,0,0), (528.8,655.8,565.3,676.4,V,1.3,2.2,0,0),
    (86.5,655.1,151.2,675.7,V,.9,2.2,0,0),
    (151.2,725,173.5,813.8,V,.9,1.95,0,0), (508.1,725,528.8,813.8,V,.9,1.95,0,0),
    (508.1,878.6,528.8,1131.1,V,.0,AL_TECHO,0,0),
    (374.2,225.8,381,285,P,0,2.1,1,-1), (374.2,293.3,381,352.4,P,0,2.1,-1,-1),
    (414.4,215.5,475,225.8,C,0,2.1,1,0), (518.5,251.9,528.8,311.4,C,0,2.1,-1,0),
]}

HUECO_ESCALERA = Polygon([(80,510),(241,510),(241,586),(343,586),(343,662),(80,662)])
# (id, nombre, planta, punto interior, zona que la recorta o None)
HABS = [
    ("garaje","Garaje","b",(240,280),None), ("cocina","Cocina","b",(560,250),None), ("aseo","Aseo","b",(440,375),None),
    ("hall","Hall","b",(445,520),box(381.7,400,520,640)), ("escalera-b","Hueco de escalera","b",(230,600),box(170,490,381.7,640)),
    ("salon","Salón","b",(330,900),None),
    ("hab2","Habitación 2","p",(200,180),None), ("hab3","Habitación 3","p",(200,430),None), ("bano2","Baño 2","p",(430,190),None),
    ("hab1","Habitación 1","p",(640,200),box(500,60,800,333.2)), ("vestidor","Vestidor","p",(640,560),box(568.8,333.2,800,660).union(box(490,333.2,800,477.6))),
    ("bano1","Baño 1","p",(500,560),box(450,477,568.8,680)),
    ("escalera-p","Escalera","p",(120,600),HUECO_ESCALERA),
    ("vacio","Salón (parte alta)","p",(330,1000),box(160,875,520,1140)),
    ("despacho","Despacho","p",(330,780),box(160,662,520,875)),
    ("distribuidor","Distribuidor","p",(415,450),box(230,200,530,662).difference(HUECO_ESCALERA)),
]


def m(x, y, pl):
    return [round((x - OX) / S, 3), round((y - (DY1 if pl == "p" else 0) - OY) / S, 3)]


def poligonos(g):
    return [p for p in (g.geoms if hasattr(g, "geoms") else [g]) if p.geom_type == "Polygon" and p.area > 3]


def tramos(linea, g):
    r = linea.intersection(g)
    out = [t for t in (r.geoms if hasattr(r, "geoms") else [r]) if t.geom_type == "LineString" and t.length > 2]
    a = Point(linea.coords[0])
    return sorted((min(a.distance(Point(c)) for c in (t.coords[0], t.coords[-1])),
                   max(a.distance(Point(c)) for c in (t.coords[0], t.coords[-1]))) for t in out)


def panos(poly, pl, muros, huecos, dentro, base):
    """Paños de pared del contorno. dentro=True: normal hacia el interior del polígono."""
    solido = unary_union([muros] + [box(*h[:4]) for h in huecos]).buffer(.6, join_style=2)
    out, libres, i = [], [], 0
    anillo = list(poly.exterior.coords)
    ccw = poly.exterior.is_ccw
    for (ax, ay), (bx, by) in zip(anillo, anillo[1:]):
        L = ((bx-ax)**2 + (by-ay)**2) ** .5
        if L < 1.5:
            continue
        dx, dy = (bx-ax)/L, (by-ay)/L
        nx, ny = (-dy, dx) if ccw else (dy, -dx)          # hacia dentro del polígono
        s = -2.5 if dentro else 2.5                       # hacia el muro
        sonda = LineString([(ax+nx*s, ay+ny*s), (bx+nx*s, by+ny*s)])
        ts = tramos(sonda, solido)
        fin = 0
        for t0, t1 in ts:
            if t0 < 3: t0 = 0
            if L - t1 < 3: t1 = L
            if t0 > fin + 1: libres.append([m(ax+dx*fin, ay+dy*fin, pl), m(ax+dx*t0, ay+dy*t0, pl)])
            fin = t1
            hs = []
            for k, h in enumerate(huecos):
                for u0, u1 in tramos(sonda, box(*h[:4])):
                    u0, u1 = max(u0, t0), min(u1, t1)
                    if u1 - u0 > 2:
                        hs.append([round((u0-t0)/S, 3), round((u1-t0)/S, 3), h[5], h[6]])
            q = 1 if dentro else -1
            out.append({"id": f"{base}-{i}", "a": m(ax+dx*t0, ay+dy*t0, pl), "b": m(ax+dx*t1, ay+dy*t1, pl),
                        "n": [round(nx*q), round(ny*q)], "huecos": sorted(hs)})
            i += 1
        if L > fin + 1: libres.append([m(ax+dx*fin, ay+dy*fin, pl), m(bx, by, pl)])
    return out, libres


casa = {"alto": ALTO, "forjado": FORJADO, "rellano": RELLANO, "cubierta": CUBIERTA, "plantas": {}, "habitaciones": []}
for pl in "bp":
    muros = unary_union([Polygon(p) for p in MUROS[pl]])
    todo = unary_union([muros] + [box(*h[:4]) for h in HUECOS[pl]]).buffer(.5, join_style=2).buffer(-.5, join_style=2)
    casco = Polygon(max(poligonos(todo), key=lambda g: g.area).exterior).simplify(.8)
    libre = casco.difference(todo.buffer(.05, join_style=2))
    fach, _ = panos(casco, pl, muros, HUECOS[pl], False, "fachada-" + pl)
    for f in fach:
        # tras el rellano volado de la escalera: el muro de abajo se corta y la caja de arriba baja más
        xs = [f["a"][0], f["b"][0]]; zs = [f["a"][1], f["b"][1]]
        f["y0"] = 0 if pl == "b" else -FORJADO
        if pl == "p" and max(xs) <= (152 - OX)/S and min(zs) > (430 - OY)/S: f["y0"] = -RELLANO - .04
    caps = [[m(x, y, pl) for x, y in g.exterior.coords[:-1]] for g in poligonos(muros.difference(box(150,507.4,173.6,634.7)) if pl == "b" else muros)]   # sin el muro bajo del rellano
    casa["plantas"][pl] = {
        "casco": [m(x, y, pl) for x, y in casco.exterior.coords[:-1]], "muros": caps, "fachada": fach,
        "huecos": [{"id": f"hueco-{pl}-{i}", "a": m(h[0], h[1], pl), "b": m(h[2], h[3], pl), "tipo": h[4], "y0": h[5], "y1": h[6],
                    "bisagra": h[7], "sentido": h[8], **({"balcon": True} if pl == "p" and h[0] == 68.6 else {})} for i, h in enumerate(HUECOS[pl])]}
    for hid, nombre, hp, pt, zona in HABS:
        if hp != pl: continue
        g = [p for p in poligonos(libre.intersection(zona) if zona else libre) if p.buffer(1).contains(Point(pt))]
        assert g, hid
        g = g[0].buffer(.05, join_style=2).simplify(.6)
        ps, libres = panos(g, pl, muros, HUECOS[pl], True, hid)
        for p in ps:
            if hid in ("vacio", "escalera-p"): p["y0"] = -FORJADO
            if hid == "escalera-p" and min(p["a"][0], p["b"][0]) < (174 - OX)/S: p["y0"] = -RELLANO
            if hid == "escalera-b" and max(p["a"][0], p["b"][0]) < (175 - OX)/S: p["alto"] = 1.9
        r = {"id": hid, "nombre": nombre, "planta": pl, "contorno": [m(x, y, pl) for x, y in g.exterior.coords[:-1]],
             "area": round(g.area/S/S, 2), "panos": ps, "libres": libres}
        casa["habitaciones"].append(r)
        print(f"{nombre:20} {r['area']:6} m2  paños {len(ps):2}  abiertos {len(libres)}  agujeros {len(g.interiors)}")

# el murete de 10 cm entre el despacho y el vacío del salón: en el plano va en hueco, como lo que queda por debajo del corte
MURETE, Z0, Z1 = 1.0, 3.562, 3.662
de = {h["id"]: h for h in casa["habitaciones"]}
x0, x1 = min(c[0] for c in de["vacio"]["contorno"]), max(c[0] for c in de["vacio"]["contorno"])
for hid, z, n, y0 in (("despacho", Z0, -1, 0), ("vacio", Z1, 1, -FORJADO)):
    de[hid]["panos"].append({"id": f"{hid}-{len(de[hid]['panos'])}", "a": [x0, z], "b": [x1, z], "n": [0, n], "huecos": [], "y0": y0, "alto": MURETE, "murete": True})
casa["murete"] = {"a": [x0, Z0], "b": [x1, Z1], "alto": MURETE}

# Arco de medio punto entre la habitación 1 y el vestidor (en el plano, un paso abierto). La pared de cada lado pasa a ser una sola.
# "absorbe" son los trocitos que desaparecen: el color se toma del tramo largo ("antes"). El hueco del paño lleva además arranque y medio grueso.
CLAVE, paso = 2.3, de["hab1"]["libres"].pop()
ax0, ax1 = sorted(p[0] for p in paso)
de["vestidor"]["libres"] = [l for l in de["vestidor"]["libres"] if sorted(p[0] for p in l) != [ax0, ax1]]
caras = {}
for hid, n in (("hab1", [0, -1]), ("vestidor", [0, 1])):
    ps = de[hid]["panos"]
    lados = [p for p in ps if p["n"] == n and any(abs(p[k][0] - x) < .002 and abs(p[k][1] - paso[0][1]) < .06 for k in "ab" for x in (ax0, ax1))]
    cantos = [p for p in ps if p["n"][0] and abs(p["a"][1] - p["b"][1]) < .06 and abs(p["a"][1] - paso[0][1]) < .06 and p["a"][0] in (ax0, ax1)]
    assert len(lados) == 2 and len(cantos) == 2 and not any(p["huecos"] for p in lados)
    largo = max(lados, key=lambda p: abs(p["a"][0] - p["b"][0]))
    a, b = sorted((q for p in lados for q in (p["a"], p["b"])), key=lambda q: q[0] * -n[1])[::3]
    caras[hid] = a[1]
    u = sorted(abs(x - a[0]) for x in (ax0, ax1))
    uno = {"id": f"{hid}-{len(ps)}", "a": a, "b": b, "n": n, "huecos": [[round(u[0], 3), round(u[1], 3), 0, CLAVE]], "antes": largo["id"], "absorbe": [p["id"] for p in lados + cantos if p is not largo]}
    de[hid]["panos"] = [uno if p is largo else p for p in ps if p is largo or p not in lados + cantos]
for hid in caras: next(p for p in de[hid]["panos"] if "absorbe" in p)["huecos"][0] += [round(CLAVE - (ax1 - ax0) / 2, 3), round(abs(caras["vestidor"] - caras["hab1"]) / 2, 4)]
casa["plantas"]["p"]["huecos"].append({"id": "arco", "a": [ax0, caras["hab1"]], "b": [ax1, caras["vestidor"]], "tipo": "arco", "y0": 0, "y1": CLAVE, "bisagra": 0, "sentido": 0})

# Baño 1: las paredes de dentro del plato de ducha van aparte, y las demás se parten a 1,20 m para decorarlas por separado.
# "antes" es el paño del que sale cada trozo (para pasar a los trozos lo que ya estuviera pintado) y "entero", la pared completa.
CORTE, DUCHA = 1.2, (1.191, -.557)      # el plato (80 x 98) llega hasta esa x y empieza en esa z
trozos = []
for p in de["bano1"]["panos"]:
    (ax, az), (bx, bz) = p["a"], p["b"]
    L = ((bx-ax)**2 + (bz-az)**2) ** .5
    en = lambda u: [round(ax + (bx-ax)*u/L, 3), round(az + (bz-az)*u/L, 3)]
    k = None
    if p["n"] == [1, 0]: k = (DUCHA[1] - az) / (bz - az) * L       # muro largo: la ducha está al final
    if p["n"] == [0, -1] and L > 1: k = (DUCHA[0] - ax) / (bx - ax) * L       # muro de la ventana: está al principio
    partes = [(0, L, False)] if k is None else [(0, k, p["n"] == [0, -1]), (k, L, p["n"] == [1, 0])]
    for u0, u1, ducha in partes:
        for zona, y0, y1 in ([("ducha", 0, None)] if ducha else [("abajo", 0, CORTE), ("arriba", CORTE, None)]):
            hs = [[round(h0-u0, 3), round(h1-u0, 3), s, t] for h0, h1, s, t in p["huecos"] if h0 >= u0 - .01 and h1 <= u1 + .01]
            trozos.append({"id": f"bano1-{len(de['bano1']['panos']) + len(trozos)}", "a": en(u0), "b": en(u1), "n": p["n"], "huecos": hs,
                           "y0": y0, **({"alto": y1} if y1 else {}), "zona": zona, "antes": p["id"], "entero": [p["a"], p["b"]]})
    assert sum(len(t["huecos"]) for t in trozos if t["antes"] == p["id"]) == 2 * len(p["huecos"]), "la ventana no cabe en un solo trozo"
de["bano1"]["panos"] = trozos

# Baño 2: la pared del lavabo sigue por dentro de la ducha (el plato llega hasta esa z); se parte ahí, a toda altura
DUCHA2, ps = -7.063, de["bano2"]["panos"]
larga = next(p for p in ps if p["n"] == [-1, 0])
corte = [larga["a"][0], DUCHA2]
assert larga["b"][1] < DUCHA2 < larga["a"][1] and not larga["huecos"]
nuevos = [{"id": f"bano2-{len(ps) + i}", "a": a, "b": b, "n": larga["n"], "huecos": [], "antes": larga["id"], "entero": [larga["a"], larga["b"]], **extra}
          for i, (a, b, extra) in enumerate([(larga["a"], corte, {}), (corte, larga["b"], {"zona": "ducha"})])]
for p in ps:
    if max(p["a"][1], p["b"][1]) <= DUCHA2 + .01 and abs(p["a"][1] - p["b"][1]) + abs(p["a"][0] - p["b"][0]) > .5: p["zona"] = "ducha"      # las otras dos de la ducha ya iban aparte
de["bano2"]["panos"] = [q for p in ps for q in (nuevos if p is larga else [p])]

# Los dos pilares de piedra que hay en la pared de la chimenea del salón, de suelo a techo. Sus anchos salen del vídeo.
ZP = max(c[1] for c in de["salon"]["contorno"]); SALE = .11
x0, x1 = min(c[0] for c in de["salon"]["contorno"]), -.532      # del rincón al ventanal
casa["piedra"] = [[x0, -2.48], [-1.13, x1]]
for i, (a, b) in enumerate(casa["piedra"]):
    de["salon"]["panos"].append({"id": f"salon-{30 + i}", "a": [b, round(ZP - SALE, 3)], "b": [a, round(ZP - SALE, 3)], "n": [0, -1], "huecos": [], "alto": round(ALTO["b"] + FORJADO + techo(ZP), 3), "inicial": "relieve", "relieve": SALE})
    for pl in "bp": casa["plantas"][pl]["muros"].append([[a, ZP - SALE], [b, ZP - SALE], [b, ZP], [a, ZP]])

# Lo de fuera. El porche y la jardinera están dibujados en el plano de la planta baja; la terraza no: su largo es el del salón y
# su fondo y lo que baja están calculados a ojo del vídeo de la casa. "nivel" es la altura de su suelo; las paredes son las de la fachada.
X, ZC, ESCALON, PELDANO, FIN = 1.436, -1.456, .807, .98, 7.647      # fachada del salón, pared de la cocina, borde del porche, peldaño y esquina del salón
BORDE, BAJA, JAR = 4.953, -.36, (2.76, .503, 1.747)      # hasta donde llega el porche, lo que baja la terraza y la jardinera
FONDO = 4.1
fachada = next(f for f in casa["plantas"]["b"]["fachada"] if f["n"] == [1, 0] and abs(f["a"][0] - X) < .002)
def exterior(hid, z1, z0, sube):
    hs = [[round(max(0, h0 - (FIN - z1)), 3), round(h1 - (FIN - z1), 3), round(s + sube, 3), round(t + sube, 3)] for h0, h1, s, t in fachada["huecos"] if h1 > FIN - z1 and h0 < FIN - z0]
    return {"id": hid, "a": [X, z1], "b": [X, z0], "n": [1, 0], "huecos": hs, "alto": round(ALTO["b"] + sube, 3), "inicial": "revoco"}
for hid, nombre, nivel, c, ps in (
    ("porche", "Porche", 0, [[X, ZC], [BORDE, ZC], [BORDE, JAR[1]], [JAR[0], JAR[1]], [JAR[0], ESCALON], [X, ESCALON]],
     [{"id": "porche-0", "a": [X, ZC], "b": [BORDE, ZC], "n": [0, 1], "huecos": [], "alto": ALTO["b"], "inicial": "piedra"}, exterior("porche-1", ESCALON, ZC, 0)]),
    ("terraza", "Terraza", BAJA, [[X, ESCALON], [JAR[0], ESCALON], [JAR[0], JAR[2]], [FONDO, JAR[2]], [FONDO, FIN], [X, FIN]], [exterior("terraza-0", FIN, ESCALON, -BAJA)]),
):
    casa["habitaciones"].append({"id": hid, "nombre": nombre, "planta": "b", "contorno": c, "area": round(Polygon(c).area, 2), "panos": ps, "libres": [], "fuera": True, "nivel": nivel})
# lo que se ve desde dentro de la cara de abajo del forjado (sobre la escalera): no lleva el color de la fachada
bajo = Polygon(casa["plantas"]["b"]["casco"]).intersection(Polygon(casa["plantas"]["p"]["casco"]))
for hid in ("vacio", "escalera-p"): bajo = bajo.difference(Polygon(de[hid]["contorno"]))
r3 = lambda anillo: [[round(x, 3), round(y, 3)] for x, y in anillo.coords[:-1]]
trozos_ = lambda b: [[r3(g.exterior), [r3(i) for i in g.interiors]] for g in (b.geoms if hasattr(b, "geoms") else [b]) if g.area > .0005]
casa["bajoForjado"] = trozos_(bajo)
casa["vuelo"] = trozos_(Polygon(casa["plantas"]["p"]["casco"]).difference(Polygon(casa["plantas"]["b"]["casco"])).difference(Polygon(de["escalera-p"]["contorno"])))      # y esto, desde fuera
# El alero, de la foto aérea oficial: vuela 1,1 m por los lados, más por donde cae el agua, y se corta junto a la chimenea.
al = Polygon(casa["plantas"]["p"]["casco"]).buffer(1.1, join_style=2); AO, AE, zs = 9.3, -10.1, al.bounds[1::2]
al = Polygon([(x, AO if abs(z - zs[1]) < .01 else AE if abs(z - zs[0]) < .01 else z) for x, z in al.exterior.coords]).difference(box(-9, 7.95, -3.0, 20))
casa["tejado"] = {"faldones": [r3(al.intersection(box(-20, a, 20, b)).exterior) for a, b in ((-20, CUBIERTA["z"]), (CUBIERTA["z"], 20))], "borde": r3(al.exterior), "chimenea": [-2.3, 6.95, -1.6, 7.5, 1.1]}
# La chimenea: por dentro, el hogar entre los dos pilares; por fuera, el cuerpo de piedra con otro hogar y el muro que sujeta el terreno.
casa["chimenea"] = {"hogar": [-2.48, ZP - .45, -1.13, ZP], "cuerpo": [-3.0, 7.647, -.532, 8.35], "muro": [-3.4, 8.0, -3.0, 13.2]}
# El jardín: el cierre que dibuja la cartografía de la Diputación. Lo que hay dentro (casa, porche, terraza) son otras estancias.
FINCA = json.load(open(Path(__file__).parent.parent / "src/finca.json")); sinJardin = unary_union([Polygon(casa["plantas"]["b"]["casco"])] + [Polygon(h["contorno"]) for h in casa["habitaciones"] if h.get("fuera")])
casa["habitaciones"].append({"id": "jardin", "nombre": "Jardín", "planta": "b", "contorno": FINCA["valla"], "area": round(Polygon(FINCA["valla"]).difference(sinJardin).area, 1), "panos": [], "libres": [], "fuera": True, "nivel": -.42, "centro": [11, -4]})
casa["estorbos"] = [[JAR[0], JAR[1], BORDE, JAR[2]], casa["chimenea"]["hogar"], casa["chimenea"]["cuerpo"], casa["chimenea"]["muro"]]      # por donde no se anda
casa["fuera"] = {"jardinera": [JAR[0], JAR[1], BORDE, JAR[2]], "peldano": [X, ESCALON, JAR[0], PELDANO], "cesped": -.42}

Path(__file__).parent.parent.joinpath("src/plano.json").write_text(json.dumps(casa, ensure_ascii=False, separators=(",", ":")))
