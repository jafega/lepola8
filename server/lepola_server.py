"""
Servidor de la casa 3D: https://robbiethebot.me/lepola8/ (detrás de Caddy), en 127.0.0.1:8900.

- Sirve la página y guarda el estado, las versiones, los muebles subidos y sus ficheros en LEPOLA_DIR.
- Se entra con el código propio de la casa (LEPOLA_CLAVE), que da una cookie que solo vale en /lepola8/,
  o con la sesión de la web de Robbie (se pregunta a robbie-web si su cookie es válida).
  Sin sesión solo se ve la pantalla del código.
- Lee páginas de tiendas (tienda.py) y pide muebles 3D al Claude de Robbie a través de un buzón (claude.py).

El mismo programa sirve otras casas: LEPOLA_BASE (/granada46), LEPOLA_PORT, LEPOLA_PUBLICO, LEPOLA_DIR y LEPOLA_CLAVE.

Solo librería estándar.
"""
import hashlib
import hmac
import json
import os
import re
import secrets
import shutil
import threading
import time
import urllib.error
import urllib.request
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

import claude
import tienda

HOST = os.environ.get("LEPOLA_HOST", "127.0.0.1")
PORT = int(os.environ.get("LEPOLA_PORT", "8900"))
BASE = os.environ.get("LEPOLA_BASE", "/lepola8")                   # cada casa, en su dirección: un proceso y unos datos por casa
if not re.fullmatch(r"/[a-z0-9]{1,40}", BASE):
    raise SystemExit("LEPOLA_BASE no válida")
PUBLICO = Path(os.environ.get("LEPOLA_PUBLICO", Path(__file__).resolve().parent.parent / "public"))
DIR = Path(os.environ.get("LEPOLA_DIR", "/var/lib/robbie-lepola8"))
SESION_URL = os.environ.get("LEPOLA_SESION_URL", "http://127.0.0.1:8700/api/sesion")
SIN_SESION = os.environ.get("LEPOLA_SIN_SESION") == "1"          # solo para probar en local
COOKIE = "__Host-robbie"
MAX_DOC = 4 * 1024 * 1024
MAX_ARCHIVO = 60 * 1024 * 1024
MAX_TOTAL = int(os.environ.get("LEPOLA_MAX_TOTAL", str(3 * 1024**3)))
DOC_RE = re.compile(r"^(actual|vista|biblioteca|version-[a-z0-9]{6,32})$")
ARCHIVO_RE = re.compile(r"^[a-f0-9]{32}$")
TIPOS = {".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8",
         ".svg": "image/svg+xml", ".json": "application/manifest+json", ".wasm": "application/wasm"}
ABIERTOS = {"login.html", "login.js", "app.css", "icono.svg", "manifest.json"}
LOCK = threading.Lock()
SESIONES: dict[str, float] = {}                                    # huella de la cookie -> válida hasta
CLAVE = os.environ.get("LEPOLA_CLAVE", "")                         # código propio de la casa; vacío: solo el de Robbie
COOKIE_CASA = BASE[1:]                                             # con Path=/lepola8: no abre nada más de la web
DURA_CASA = 30 * 86400
CASA: dict[str, float] | None = None                               # huella del token -> válida hasta (DIR/sesiones.json)
FALLOS: dict[str, list[float]] = {}                                # ip -> códigos incorrectos en los últimos 10 min


def _casa() -> dict:
    global CASA
    if CASA is None:
        try:
            CASA = {k: float(v) for k, v in json.loads((DIR / "sesiones.json").read_text()).items()}
        except (OSError, ValueError, AttributeError):
            CASA = {}
    return CASA


def sesion_casa(token: str) -> bool:
    if not CLAVE or not re.fullmatch(r"[A-Za-z0-9_-]{20,100}", token):
        return False
    with LOCK:
        return _casa().get(hashlib.sha256(token.encode()).hexdigest(), 0) > time.time()


def nueva_sesion_casa() -> str:
    token, ahora = secrets.token_urlsafe(32), time.time()
    with LOCK:
        vivas = {k: t for k, t in _casa().items() if t > ahora}
        vivas[hashlib.sha256(token.encode()).hexdigest()] = ahora + DURA_CASA
        escribir(DIR / "sesiones.json", json.dumps(vivas).encode())
        CASA.clear(); CASA.update(vivas)
    return token


def sesion_valida(token: str) -> bool:
    if SIN_SESION:
        return True
    if not re.fullmatch(r"[A-Za-z0-9_-]{20,100}", token):
        return False
    k, ahora = hashlib.sha256(token.encode()).hexdigest(), time.time()
    if SESIONES.get(k, 0) > ahora:
        return True
    try:
        req = urllib.request.Request(SESION_URL, headers={"Cookie": f"{COOKIE}={token}"})
        with urllib.request.urlopen(req, timeout=5) as r:
            ok = r.status == 200
    except (urllib.error.URLError, OSError):
        ok = False
    for v in [x for x, t in list(SESIONES.items()) if t <= ahora]:
        SESIONES.pop(v, None)
    if ok:
        SESIONES[k] = ahora + 30
    return ok


def escribir(ruta: Path, datos: bytes):
    tmp = ruta.with_name(f".{secrets.token_hex(8)}.tmp")
    with open(tmp, "wb") as f:
        f.write(datos); f.flush(); os.fsync(f.fileno())
    os.replace(tmp, ruta)


def leer_doc(nombre: str) -> dict | None:
    try:
        return json.loads((DIR / "docs" / f"{nombre}.json").read_bytes())
    except (OSError, ValueError):
        return None


class Lepola(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"
    timeout = 120

    def log_message(self, *a):
        pass

    def _token(self, nombre: str = COOKIE) -> str:
        for parte in (self.headers.get("Cookie") or "").split(";"):
            k, _, v = parte.strip().partition("=")
            if k == nombre:
                return v
        return ""

    def _dentro(self) -> bool:
        return sesion_casa(self._token(COOKIE_CASA)) or sesion_valida(self._token())

    def _mismo_origen(self) -> bool:
        origen, host = self.headers.get("Origin", ""), self.headers.get("Host", "")
        return self.headers.get("X-Lepola") == "1" and origen in (f"https://{host}", f"http://{host}" if SIN_SESION else "")

    def _csp(self, login: bool) -> str:
        # Vive en el mismo dominio que la web de Robbie: con las rutas acotadas, ningún script de esta página
        # puede cargar código ni llamar a nada de fuera de /lepola8/ (en la entrada, solo a api/entrar).
        h = self.headers.get("Host", "")
        h = h if re.fullmatch(r"[A-Za-z0-9.:-]{1,100}", h) else "robbiethebot.me"
        o = f"{'http' if SIN_SESION else 'https'}://{h}"
        aqui = f"{o}{BASE}/"
        con = f"{aqui}api/entrar" if login else f"{aqui} blob: data:"
        return (f"default-src 'none'; script-src {aqui}{'' if login else ' blob: ' + chr(39) + 'wasm-unsafe-eval' + chr(39)}; "
                f"style-src {aqui}; connect-src {con}; img-src {aqui} data: blob:; worker-src blob:; manifest-src {aqui}; "
                "form-action 'none'; frame-ancestors 'none'; base-uri 'none'")

    def _cabeceras(self, codigo: int, tipo: str, largo: int, extra=None):
        self.send_response(codigo)
        self.send_header("Content-Type", tipo)
        self.send_header("Content-Length", str(largo))
        self.send_header("Cache-Control", "private, no-cache")
        self.send_header("X-Content-Type-Options", "nosniff")
        for k, v in (extra or {}).items():
            self.send_header(k, v)
        self.end_headers()

    def _enviar(self, codigo: int, cuerpo: bytes = b"", tipo="text/plain; charset=utf-8", extra=None):
        self._cabeceras(codigo, tipo, len(cuerpo), extra)
        self.wfile.write(cuerpo)

    def _json(self, d, codigo=200):
        self._enviar(codigo, json.dumps(d, ensure_ascii=False).encode(), "application/json; charset=utf-8")

    def _corta(self, msg: str, codigo: int):
        """Responde sin haber leído el cuerpo: hay que cerrar la conexión."""
        self.close_connection = True
        self._json({"error": msg}, codigo)

    def _publico(self, nombre: str, codigo=200):
        p = (PUBLICO / nombre).resolve()
        if PUBLICO.resolve() not in p.parents or not p.is_file():
            return self._enviar(404)
        extra = {"Content-Security-Policy": self._csp(nombre == "login.html")} if p.suffix == ".html" else None
        self._enviar(codigo, p.read_bytes(), TIPOS.get(p.suffix, "application/octet-stream"), extra)

    def do_GET(self):
        ruta = self.path.split("?", 1)[0]
        if ruta == BASE:
            return self._enviar(301, extra={"Location": f"{BASE}/"})
        if not ruta.startswith(BASE + "/"):
            return self._enviar(404)
        ruta = ruta[len(BASE) + 1:]
        if ruta in ABIERTOS:
            return self._publico(ruta)
        if not self._dentro():
            return self._publico("login.html") if ruta == "" else self._json({"error": "sin sesión"}, 401)
        if ruta == "":
            return self._publico("index.html")
        if ruta == "api/ajustes":
            return self._json({"claude": claude.disponible(), "enlaces": True})
        if ruta.startswith("api/muebles/"):
            return self._mueble(ruta[12:])
        if ruta == "api/versiones":
            vs = []
            for p in (DIR / "docs").glob("version-*.json"):
                d = (leer_doc(p.stem) or {}).get("datos")
                if isinstance(d, dict):
                    vs.append({k: d.get(k) for k in ("id", "nombre", "fecha", "mini")})
            return self._json(sorted(vs, key=lambda v: v["fecha"] or 0, reverse=True))
        if ruta.startswith("api/doc/"):
            n = ruta[8:]
            d = leer_doc(n) if DOC_RE.match(n) else None
            return self._json(d) if d else self._json({"error": "no existe"}, 404)
        if ruta.startswith("api/archivos/"):
            n = ruta[13:]
            p = DIR / "archivos" / n
            if not ARCHIVO_RE.match(n) or not p.is_file():
                return self._json({"error": "no existe"}, 404)
            with open(p, "rb") as f:
                self._cabeceras(200, "application/octet-stream", p.stat().st_size,
                                {"Content-Disposition": "attachment", "Content-Security-Policy": "default-src 'none'; sandbox"})
                shutil.copyfileobj(f, self.wfile)
            return None
        return self._publico(ruta)

    def _entra(self, maximo: int) -> int | None:
        """Comprueba quién escribe y cuánto. Devuelve el tamaño del cuerpo, o None si ya ha respondido."""
        if not self._mismo_origen():
            return self._corta("petición no válida", 403)
        if not self._dentro():
            return self._corta("sin sesión", 401)
        try:
            n = int(self.headers.get("Content-Length") or 0)
        except ValueError:
            n = -1
        if n < 0 or n > maximo:
            return self._corta("Es demasiado grande.", 413)
        return n

    def do_PUT(self):
        n = self._entra(MAX_DOC)
        if n is None:
            return None
        cuerpo = self.rfile.read(n)
        nombre = self.path.removeprefix(BASE + "/api/doc/")
        if nombre == self.path or not DOC_RE.match(nombre):
            return self._enviar(404)
        try:
            datos = json.loads(cuerpo)
        except ValueError:
            datos = None
        if not isinstance(datos, dict):
            return self._json({"error": "datos no válidos"}, 400)
        rev = self.headers.get("X-Rev")
        with LOCK:
            actual = (leer_doc(nombre) or {}).get("rev", 0)
            if rev is not None and rev != str(actual):
                return self._json({"error": "ha cambiado en otro dispositivo"}, 409)
            escribir(DIR / "docs" / f"{nombre}.json", json.dumps({"rev": actual + 1, "datos": datos}, ensure_ascii=False).encode())
        return self._json({"rev": actual + 1})

    def do_DELETE(self):
        n = self._entra(0)
        if n is None:
            return None
        nombre = self.path.removeprefix(BASE + "/api/doc/")
        if not nombre.startswith("version-") or not DOC_RE.match(nombre):
            return self._enviar(404)
        (DIR / "docs" / f"{nombre}.json").unlink(missing_ok=True)
        return self._json({"ok": True})

    def _mueble(self, ident: str):
        """Cómo va un mueble pedido a Claude. Cuando está, lo guarda como un archivo más y apunta cuál es."""
        if not claude.ID_RE.match(ident):
            return self._json({"error": "no existe"}, 404)
        with LOCK:
            hecho = leer_doc("mueble-" + ident)
            if hecho:
                return self._json(hecho)
            r = claude.mira(ident)
            if r["estado"] in ("hecho", "error"):
                if m := r.pop("modelo", None):
                    r["archivo"] = secrets.token_hex(16)
                    r.update(nombre=m["nombre"], medidas=m["medidas"])
                    escribir(DIR / "archivos" / r["archivo"], json.dumps(m, ensure_ascii=False).encode())
                escribir(DIR / "docs" / f"mueble-{ident}.json", json.dumps(r, ensure_ascii=False).encode())
                claude.olvida(ident)
        return self._json(r)

    def _orden(self, que: str, d: dict):
        if que == "enlace":
            return self._json(tienda.lee(str(d.get("url") or "")[:3000]))
        if que == "traer":
            return self._enviar(200, tienda.trae(str(d.get("url") or "")[:3000]), "application/octet-stream")
        return self._json({"id": claude.pide(d, DIR / "archivos")})

    def _entrar(self):
        """Código propio de la casa -> cookie que solo vale en /lepola8/. 10 fallos por IP cada 10 minutos."""
        if not self._mismo_origen():
            return self._corta("petición no válida", 403)
        if not CLAVE:
            return self._corta("Entra con tu código de Robbie en robbiethebot.me.", 403)
        ip = (self.headers.get("X-Forwarded-For") or self.client_address[0]).split(",")[-1].strip()
        ahora = time.time()
        with LOCK:
            for k in [k for k, v in FALLOS.items() if not v or v[-1] < ahora - 600]:
                FALLOS.pop(k, None)
            recientes = [t for t in FALLOS.get(ip, []) if t > ahora - 600]
        if len(recientes) >= 10:
            return self._corta("Demasiados intentos. Prueba dentro de unos minutos.", 429)
        try:
            n = int(self.headers.get("Content-Length") or 0)
        except ValueError:
            n = -1
        if not 0 < n <= 1024:
            return self._corta("datos no válidos", 400)
        try:
            clave = str(json.loads(self.rfile.read(n)).get("clave", ""))
        except (ValueError, AttributeError, UnicodeError):
            return self._json({"error": "datos no válidos"}, 400)
        if not hmac.compare_digest(clave.encode(), CLAVE.encode()):
            with LOCK:
                FALLOS[ip] = recientes + [ahora]
            return self._json({"error": "Código incorrecto."}, 401)
        cookie = (f"{COOKIE_CASA}={nueva_sesion_casa()}; Path={BASE}; Max-Age={DURA_CASA}; HttpOnly; SameSite=Strict"
                  + ("" if SIN_SESION else "; Secure"))
        return self._enviar(200, b'{"ok":true}', "application/json; charset=utf-8", {"Set-Cookie": cookie})

    def do_POST(self):
        if self.path == BASE + "/api/entrar":
            return self._entrar()
        que = self.path.removeprefix(BASE + "/api/")
        n = self._entra(64 * 1024 if que in ("enlace", "traer", "muebles") else MAX_ARCHIVO)
        if n is None:
            return None
        if que in ("enlace", "traer", "muebles"):
            try:
                d = json.loads(self.rfile.read(n))
                return self._orden(que, d if isinstance(d, dict) else {})
            except (tienda.NoSePuede, ValueError) as e:
                return self._json({"error": str(e) if not isinstance(e, (json.JSONDecodeError, UnicodeError)) else "datos no válidos"}, 400)
        if self.path != BASE + "/api/archivos" or n == 0:
            return self._corta("no existe", 404)
        if n + sum(p.stat().st_size for p in (DIR / "archivos").iterdir()) > MAX_TOTAL:
            return self._corta("No queda sitio para más archivos.", 507)
        ident = secrets.token_hex(16)
        tmp = DIR / "archivos" / f".{ident}.tmp"
        try:
            with open(tmp, "wb") as f:
                falta = n
                while falta:
                    b = self.rfile.read(min(falta, 1 << 16))
                    if not b:
                        raise ConnectionError
                    f.write(b); falta -= len(b)
            os.replace(tmp, DIR / "archivos" / ident)
        except OSError:
            tmp.unlink(missing_ok=True)
            return self._corta("La subida se ha cortado.", 400)
        return self._json({"id": ident})


def servidor() -> ThreadingHTTPServer:
    for d in ("docs", "archivos"):
        (DIR / d).mkdir(parents=True, exist_ok=True)
    return ThreadingHTTPServer((HOST, PORT), Lepola)


if __name__ == "__main__":
    s = servidor()
    print(f"http://{HOST}:{s.server_port}{BASE}/", flush=True)
    s.serve_forever()
