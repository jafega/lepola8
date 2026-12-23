"""El servidor de verdad, con una tienda y un Claude de mentira: para las pruebas de navegador."""
import json
import os
import sys
import threading
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent.parent / "server"))
import lepola_server
import tienda

FOTO = Path(os.environ["LEPOLA_DIR"]) / "foto.png"
PAG = b"""<title>x</title><script type="application/ld+json">{"@type":"Product","name":"Butaca Olmo","image":["https://t.example/a.png","https://t.example/b.png"],
"offers":{"price":"249","priceCurrency":"EUR"}}</script><p>Ancho: 80 cm</p><p>Fondo: 75 cm</p><p>Alto: 90 cm</p>"""
BUZON = Path(os.environ["LEPOLA_BUZON"])


def descarga(url, maximo, acepta=""):
    if "cerrada" in url: raise tienda.NoSePuede("Esta tienda no deja leer sus páginas. Guarda la foto del producto y súbela.")
    return (FOTO.read_bytes(), "image/png", url) if url.endswith(".png") else (PAG, "text/html", url)


def claude():
    n = 0
    while True:
        time.sleep(.3)
        for f in BUZON.glob("peticiones/*.json"):
            d = json.loads(f.read_text())
            if "papel pintado" in d["texto"]:
                mal = "falla" in d["texto"]; time.sleep(1.5)
                p = {"nombre": "Lunares", "ancho": 400, "alto": 200, "fondo": "#f0e0c0", "svg": "<circle cx='0' cy='100' r='60' fill='#c02020'/><script>alert(1)</script>"}
                r = BUZON / "respuestas" / f.name; tmp = r.with_suffix(".tmp"); tmp.write_text(json.dumps({"ok": not mal, "error": "Claude no puede ahora.", "texto": "Aquí va: " + json.dumps(p)})); tmp.rename(r); f.unlink(); continue
            n += 1; alto = .9 if n == 1 else 1.1
            m = {"nombre": "Butaca", "medidas": [.8, .75, alto], "materiales": {"tela": {"nombre": "Tapicería", "color": "#7a5c8f", "tipo": "tela"}, "patas": {"nombre": "Patas", "color": "#3b3027", "tipo": "madera"}},
                 "piezas": [{"f": "cojin", "m": "tela", "p": [0, .35, 0], "t": [.8, .3, .75]}, {"f": "perfil", "m": "tela", "p": [0, .2, -.3], "fondo": .15, "radio": .03, "puntos": [[-.4, 0], [.4, 0], [.35, alto - .2], [-.35, alto - .2]]},
                            {"f": "cilindro", "m": "patas", "p": [.35, .1, .3], "r1": .02, "r2": .015, "h": .2, "espejo": "xz"}, {"f": "tubo", "m": "patas", "p": [0, .1, 0], "puntos": [[-.3, 0, 0], [0, .03, 0], [.3, 0, 0]], "grosor": .01, "curvo": True},
                            {"f": "torno", "m": "patas", "p": [0, 0, 0], "puntos": [[.05, 0], [.02, .1]]}, {"f": "nada"}, {"f": "caja", "m": "__proto__", "p": ["x", None, 1e9], "t": [.01, .01, .01], "repite": [2, [0, 0, 0]]}][:-1]}
            r = BUZON / "respuestas" / f.name; tmp = r.with_suffix(".tmp"); tmp.write_text(json.dumps({"ok": True, "texto": json.dumps(m), "fotos": len(d["imagenes"])})); tmp.rename(r); f.unlink()


tienda.descarga = descarga
threading.Thread(target=claude, daemon=True).start()
s = lepola_server.servidor(); print(f"http://127.0.0.1:{s.server_port}/lepola8/", flush=True); s.serve_forever()
