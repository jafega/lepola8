# Lepola 8

La casa en 3D para decidir colores y muebles: pintar cada pared, cambiar suelos, colocar muebles del catálogo o los que subas (foto o modelo 3D), guardar versiones y vaciarla para empezar otra vez.

- `src/plano.json`: la geometría, generada por `tools/plano.py` con las medidas de los planos.
- `src/`: la web (three.js). `npm run build` genera `public/app.js`, que **se sube al repo** porque el servidor no compila nada.
- `server/lepola_server.py`: sirve la página y guarda los datos. Solo librería estándar de Python.
- `npm run dev`: abre la casa en local sin código de acceso. `npm test`: pruebas del servidor y de navegador.
- `dist/lepola8.html`: la misma web en un solo fichero, que guarda en el navegador. No se sube.

Se publica en `/lepola8/`, detrás del mismo código de acceso que el resto del dominio. La instalación está en el repo del servidor.

## Lo que el plano no dice y se ha supuesto

Alturas de alféizares y dinteles de las ventanas, grosor del forjado (30 cm), número de peldaños y tipo de barandilla. Las ventanas se ajustan en `HUECOS`, dentro de `tools/plano.py`.
