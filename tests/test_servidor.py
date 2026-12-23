"""Pruebas del servidor: sesión, permisos, conflictos y ficheros."""
import importlib.util
import json
import os
import tempfile
import threading
import unittest
import urllib.error
import urllib.request
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

BUENA = "a" * 43


class Robbie(BaseHTTPRequestHandler):                # hace de robbie-web
    def do_GET(self):
        self.send_response(200 if f"__Host-robbie={BUENA}" in self.headers.get("Cookie", "") else 401)
        self.end_headers()

    def log_message(self, *a):
        pass


class Pruebas(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.tmp = tempfile.TemporaryDirectory()
        cls.robbie = ThreadingHTTPServer(("127.0.0.1", 0), Robbie)
        os.environ.update(LEPOLA_DIR=cls.tmp.name, LEPOLA_PORT="0", LEPOLA_SESION_URL=f"http://127.0.0.1:{cls.robbie.server_port}/api/sesion")
        os.environ.pop("LEPOLA_SIN_SESION", None)
        spec = importlib.util.spec_from_file_location("srv", Path(__file__).parent.parent / "server/lepola_server.py")
        cls.srv = importlib.util.module_from_spec(spec); spec.loader.exec_module(cls.srv)
        cls.s = cls.srv.servidor(); cls.host = f"127.0.0.1:{cls.s.server_port}"
        for x in (cls.s, cls.robbie):
            threading.Thread(target=x.serve_forever, daemon=True).start()

    @classmethod
    def tearDownClass(cls):
        for x in (cls.s, cls.robbie):
            x.shutdown(); x.server_close()
        cls.tmp.cleanup()

    def pide(self, ruta, metodo="GET", cuerpo=None, token=BUENA, **cab):
        c = {"X-Lepola": "1", "Origin": f"https://{self.host}", **{k.replace("_", "-"): v for k, v in cab.items()}}
        if token:
            c["Cookie"] = f"__Host-robbie={token}"
        r = urllib.request.Request(f"http://{self.host}/lepola8/{ruta}", data=cuerpo, method=metodo, headers=c)
        try:
            with urllib.request.urlopen(r) as x:
                return x.status, x.read(), x.headers
        except urllib.error.HTTPError as e:
            return e.code, e.read(), e.headers

    def test_sin_sesion_no_se_ve_nada(self):
        for t in (None, "b" * 43, "../../x"):
            self.assertIn(b'id="c"', self.pide("", token=t)[1])
            for r in ("app.js", "index.html", "api/doc/actual", "api/versiones"):
                self.assertEqual(self.pide(r, token=t)[0], 401, r)
            self.assertEqual(self.pide("api/doc/actual", "PUT", b"{}", token=t)[0], 401)
            self.assertEqual(self.pide("api/archivos", "POST", b"x", token=t)[0], 401)

    def test_pagina_y_csp(self):
        c, b, h = self.pide("")
        self.assertEqual(c, 200); self.assertIn(b"lienzo", b)
        csp = h["Content-Security-Policy"]
        self.assertIn(f"connect-src https://{self.host}/lepola8/ blob: data:", csp); self.assertNotIn("'self'", csp)

    def test_no_se_sale_de_la_carpeta(self):
        for r in ("../server/lepola_server.py", "%2e%2e/server/lepola_server.py", "api/archivos/../docs/actual.json", "api/doc/../../x"):
            self.assertEqual(self.pide(r)[0], 404, r)

    def test_guardar_y_conflicto(self):
        self.assertEqual(self.pide("api/doc/actual", "PUT", b'{"a":1}', X_Rev="0")[0], 200)
        self.assertEqual(json.loads(self.pide("api/doc/actual")[1]), {"rev": 1, "datos": {"a": 1}})
        self.assertEqual(self.pide("api/doc/actual", "PUT", b'{"a":2}', X_Rev="0")[0], 409)
        self.assertEqual(self.pide("api/doc/actual", "PUT", b'{"a":2}', X_Rev="1")[0], 200)
        self.assertEqual(self.pide("api/doc/actual", "PUT", b"[1", X_Rev="2")[0], 400)
        self.assertEqual(self.pide("api/doc/otro", "PUT", b"{}")[0], 404)
        self.assertEqual(self.pide("api/doc/actual", "DELETE")[0], 404)

    def test_origen_ajeno(self):
        self.assertEqual(self.pide("api/doc/actual", "PUT", b"{}", Origin="https://malo.example")[0], 403)
        self.assertEqual(self.pide("api/doc/actual", "PUT", b"{}", X_Lepola="0")[0], 403)

    def test_versiones(self):
        d = {"id": "abc123", "nombre": "Salón verde", "fecha": 5, "mini": "x", "estado": {}}
        self.assertEqual(self.pide("api/doc/version-abc123", "PUT", json.dumps(d).encode())[0], 200)
        self.assertEqual(json.loads(self.pide("api/versiones")[1]), [{"id": "abc123", "nombre": "Salón verde", "fecha": 5, "mini": "x"}])
        self.assertEqual(self.pide("api/doc/version-abc123", "DELETE")[0], 200)
        self.assertEqual(json.loads(self.pide("api/versiones")[1]), [])

    def test_archivos(self):
        datos = os.urandom(200_000)
        c, b, _ = self.pide("api/archivos", "POST", datos)
        self.assertEqual(c, 200)
        c, b, h = self.pide("api/archivos/" + json.loads(b)["id"])
        self.assertEqual((c, b, h["Content-Disposition"]), (200, datos, "attachment"))
        self.assertEqual(self.pide("api/archivos", "POST", b"x", Content_Length=str(61 * 1024 * 1024))[0], 413)


if __name__ == "__main__":
    unittest.main()
