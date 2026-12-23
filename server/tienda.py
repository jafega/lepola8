"""
Lee la página de un producto (título, precio, medidas, fotos) y baja sus fotos o su modelo 3D.

La dirección la pone el usuario y la página es de un tercero: solo se conecta a direcciones públicas, se
comprueba la IP a la que se conecta de verdad (también tras cada redirección) y hay límite de tamaño y de tiempo.
Solo librería estándar.
"""
import html
import http.client
import ipaddress
import json
import re
import socket
import ssl
import time
from html.parser import HTMLParser
from urllib.parse import quote, urljoin, urlsplit

AGENTE = "Mozilla/5.0 (compatible; Lepola8/1.0)"
MAX_PAGINA = 6 * 1024 * 1024
TLS = ssl.create_default_context()


class NoSePuede(Exception):
    """El mensaje se le enseña al usuario."""


def ip_publica(host: str, puerto: int) -> str:
    try:
        ips = {a[4][0] for a in socket.getaddrinfo(host, puerto, socket.AF_INET, socket.SOCK_STREAM)}
    except (OSError, UnicodeError):
        raise NoSePuede("No encuentro esa dirección. Comprueba el enlace.") from None
    if not ips or not all(ipaddress.ip_address(i).is_global and not ipaddress.ip_address(i).is_multicast for i in ips):
        raise NoSePuede("Esa dirección no es de una tienda pública.")
    return sorted(ips)[0]


def conecta(esquema: str, host: str, puerto: int) -> http.client.HTTPConnection:
    ip = ip_publica(host, puerto)
    c = http.client.HTTPConnection(host, puerto, timeout=15)
    c.sock = socket.create_connection((ip, puerto), 10)
    c.sock.settimeout(15)
    if esquema == "https":
        c.sock = TLS.wrap_socket(c.sock, server_hostname=host)
    return c


def descarga(url: str, maximo: int, acepta: str = "*/*") -> tuple[bytes, str, str]:
    """Devuelve (contenido, tipo, dirección final)."""
    fin = time.monotonic() + 60
    for _ in range(6):
        try:
            u = urlsplit(url.strip()); puerto = u.port or (443 if u.scheme == "https" else 80)
        except ValueError:
            raise NoSePuede("Ese enlace no es válido.") from None
        if u.scheme not in ("http", "https") or not u.hostname or u.username or puerto not in (80, 443):
            raise NoSePuede("Ese enlace no es válido. Tiene que empezar por https://")
        host = u.hostname.encode("idna").decode() if not u.hostname.isascii() else u.hostname
        ruta = quote(u.path or "/", safe="/%:@!$&'()*+,;=~-._") + ("?" + quote(u.query, safe="/%:@!$&'()*+,;=~-._?") if u.query else "")
        c = None
        try:
            c = conecta(u.scheme, host, puerto)
            c.request("GET", ruta, headers={"User-Agent": AGENTE, "Accept": acepta, "Accept-Language": "es-ES,es;q=0.9", "Accept-Encoding": "identity", "Connection": "close"})
            r = c.getresponse()
            if r.status in (301, 302, 303, 307, 308) and r.getheader("Location"):
                url = urljoin(url, r.getheader("Location")); continue
            if r.status in (401, 403, 429, 503):
                raise NoSePuede("Esta tienda no deja leer sus páginas. Guarda la foto del producto y súbela.")
            if r.status != 200:
                raise NoSePuede("La tienda dice que esa página no existe." if r.status in (404, 410) else "La tienda no ha contestado bien. Prueba más tarde o sube la foto.")
            trozos, n = [], 0
            while b := r.read(1 << 16):
                n += len(b); trozos.append(b)
                if n > maximo or time.monotonic() > fin:
                    raise NoSePuede("Lo que hay en ese enlace pesa demasiado.")
            return b"".join(trozos), (r.getheader("Content-Type") or "").split(";")[0].strip().lower(), url
        except (OSError, http.client.HTTPException, UnicodeError):
            raise NoSePuede("No he podido conectar con la tienda. Prueba más tarde o sube la foto.") from None
        finally:
            if c:
                c.close()
    raise NoSePuede("Ese enlace da demasiadas vueltas.")


def tipo_imagen(b: bytes) -> str | None:
    if b[:3] == b"\xff\xd8\xff": return "image/jpeg"
    if b[:8] == b"\x89PNG\r\n\x1a\n": return "image/png"
    if b[:4] == b"RIFF" and b[8:12] == b"WEBP": return "image/webp"
    if b[:4] == b"GIF8": return "image/gif"
    if b[4:12] in (b"ftypavif", b"ftypavis"): return "image/avif"
    return None


def trae(url: str) -> bytes:
    """Una foto o un modelo GLB."""
    b, _, _ = descarga(url, 40 * 1024 * 1024, "image/webp,image/png,image/jpeg,image/*;q=0.8,*/*;q=0.5")
    if not tipo_imagen(b) and b[:4] != b"glTF":
        raise NoSePuede("Eso no es una foto ni un modelo 3D.")
    return b


class Pagina(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.meta, self.ld, self.texto, self.titulo, self.en = {}, [], [], "", None

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "meta":
            k = (a.get("property") or a.get("name") or a.get("itemprop") or "").lower()
            if k and a.get("content"):
                self.meta.setdefault(k, []).append(a["content"])
        elif tag == "script":
            self.en = "ld" if "ld+json" in (a.get("type") or "") else "nada"
            if self.en == "ld": self.ld.append("")
        elif tag in ("style", "noscript", "svg", "template"): self.en = "nada"
        elif tag == "title" and not self.titulo: self.en = "titulo"

    def handle_endtag(self, tag):
        if tag in ("script", "style", "noscript", "svg", "template", "title"): self.en = None

    def handle_data(self, d):
        if self.en == "ld": self.ld[-1] += d
        elif self.en == "titulo": self.titulo += d
        elif self.en is None and d.strip(): self.texto.append(d.strip())


def _nodos(x, hondo=0):
    if hondo > 12: return
    if isinstance(x, dict):
        yield x
        for v in x.values(): yield from _nodos(v, hondo + 1)
    elif isinstance(x, list):
        for v in x[:200]: yield from _nodos(v, hondo + 1)


def _es(n: dict, *tipos) -> bool:
    t = n.get("@type"); return any(k in tipos for k in (t if isinstance(t, list) else [t]) if isinstance(k, str))


def _urls(x) -> list[str]:
    if isinstance(x, str): return [x]
    if isinstance(x, list): return [u for v in x for u in _urls(v)]
    if isinstance(x, dict): return _urls(x.get("contentUrl") or x.get("url") or x.get("image"))
    return []


NUM = r"(\d{1,4}(?:[.,]\d{1,2})?)"
A_CM = {"mm": .1, "cm": 1, "m": 100}


def _num(t: str) -> float: return float(t.replace(",", "."))


def medidas(texto: str) -> list[float | None]:
    """Ancho, fondo y alto en metros, si la página los dice."""
    r = []
    for nombre in ("ancho|anchura|width|largo|longitud|length", "fondo|profundidad|profundo|depth", "alto|altura|height"):
        v = None
        for uno in nombre.split("|"):                  # por orden: «ancho» antes que «largo»
            m = re.search(rf"\b{uno}\b(?: total)?\s*(?:\((cm|mm|m)\))?\s*[:=]?\s*{NUM}\s*(cm|mm|m)?\b", texto, re.I)
            if m and (m[1] or m[3]):
                v = _num(m[2]) * A_CM[(m[3] or m[1]).lower()] / 100
                break
        r.append(v)
    if sum(v is not None for v in r) < 2:
        m = re.search(rf"{NUM}\s*(?:cm|mm)?\s*[x×]\s*{NUM}\s*(?:cm|mm)?\s*[x×]\s*{NUM}\s*(cm|mm)\b", texto, re.I)
        if m: r = [_num(m[i]) * A_CM[m[4].lower()] / 100 for i in (1, 2, 3)]
    return [round(v, 3) if v and .01 <= v <= 12 else None for v in r]


def lee(url: str) -> dict:
    b, tipo, final = descarga(url, 40 * 1024 * 1024, "text/html,application/xhtml+xml,image/*;q=0.8,*/*;q=0.5")
    if tipo_imagen(b): return {"titulo": "", "precio": "", "medidas": [None] * 3, "fotos": [final], "modelo": None, "texto": "", "url": final}
    if b[:4] == b"glTF": return {"titulo": "", "precio": "", "medidas": [None] * 3, "fotos": [], "modelo": final, "texto": "", "url": final}
    if len(b) > MAX_PAGINA: raise NoSePuede("Esa página pesa demasiado. Guarda la foto del producto y súbela.")
    m = re.search(rb"charset=[\"']?([\w-]+)", b[:4096])
    try: t = b.decode(m[1].decode() if m else "utf-8", "replace")
    except LookupError: t = b.decode("utf-8", "replace")
    p = Pagina(); p.feed(t)
    producto, fotos, modelos = {}, [], []
    for s in p.ld:
        try: nodos = list(_nodos(json.loads(s, strict=False)))
        except (ValueError, RecursionError): continue
        for n in nodos:
            if _es(n, "Product", "ProductGroup") and not producto: producto = n
            if _es(n, "3DModel"): modelos += [u for e in _nodos(n) for u in _urls(e)]
    fotos += _urls(producto.get("image")) + p.meta.get("og:image", []) + p.meta.get("og:image:secure_url", []) + p.meta.get("twitter:image", [])
    modelos += re.findall(r"https?:[^\s\"'<>]{5,500}?\.glb(?:\?[^\s\"'<>\\]{0,500})?", html.unescape(t.replace("\\/", "/")))[:3]
    limpia = lambda x, n: re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]{0,500}>", " ", str(x or "")))).strip()[:n]
    texto = limpia(" ".join(p.texto), 200_000)
    descripcion = limpia(producto.get("description") or (p.meta.get("og:description") or p.meta.get("description") or [""])[0], 2500)
    med = medidas(descripcion + " . " + texto)
    for i, k in enumerate(("width", "depth", "height")):  # si la página las da como dato, mandan
        q = producto.get(k); q = q if isinstance(q, dict) else {}
        u = {"CMT": .01, "MMT": .001, "MTR": 1, "cm": .01, "mm": .001, "m": 1}.get(q.get("unitCode") or q.get("unitText"))
        try: v = float(q.get("value")) * u if u else None
        except (TypeError, ValueError): v = None
        if v and .01 <= v <= 12: med[i] = round(v, 3)
    precio = ""
    for n in _nodos(producto.get("offers")):
        if n.get("price") or n.get("lowPrice"):
            precio = f"{limpia(n.get('price') or n.get('lowPrice'), 20)} {limpia(n.get('priceCurrency'), 5)}".strip().replace(" EUR", " €"); break
    vistas = []
    for f in fotos:
        f = urljoin(final, html.unescape(f))
        if f.startswith("http") and f not in vistas: vistas.append(f)
    if not vistas and not modelos: raise NoSePuede("No encuentro la foto del producto en esa página. Guárdala y súbela.")
    # lo que rodea a las palabras de medidas y materiales, para que Claude tenga con qué trabajar
    trozos = [texto[max(0, m.start() - 60):m.end() + 160] for m in re.finditer(r"\b(medidas|dimensiones|ancho|material(?:es)?|composición|tapizado|estructura|patas)\b", texto, re.I)][:12]
    return {"titulo": limpia(producto.get("name") or (p.meta.get("og:title") or [p.titulo])[0], 80), "precio": precio, "medidas": med, "fotos": vistas[:8],
            "modelo": urljoin(final, modelos[0]) if modelos else None, "texto": (descripcion + "\n" + "\n".join(trozos))[:4000], "url": final}
