# Lepola 8 y Granada 46

La casa en 3D para decidir colores y muebles: pintar cada pared, cambiar suelos, poner patrones y baldosas propios con sus juntas, empapelar una pared (con palabras o con una imagen), colocar muebles del catálogo o los que traigas (enlace de la tienda, foto o modelo 3D), ver y cambiar una sola habitación, guardar versiones y vaciarla para empezar otra vez.

- `src/plano.json`: la geometría, generada por `tools/plano.py` con las medidas de los planos.
- `src/`: la web (three.js). `npm run build` genera `public/app.js`, que **se sube al repo** porque el servidor no compila nada.
- `server/lepola_server.py`: sirve la página y guarda los datos. Solo librería estándar de Python.
- `server/tienda.py`: lee la página de un producto (nombre, precio, medidas, fotos). Solo sale a direcciones públicas.
- `server/claude.py`: encarga los muebles 3D a Claude dejando una petición en `LEPOLA_BUZON`; el bot del servidor la recoge y deja la respuesta. Claude no tiene herramientas: devuelve una lista de piezas (JSON) que `src/piezas.js` convierte en geometría. El papel pintado va por el mismo buzón: Claude devuelve formas SVG, el servidor las limpia y `pintaPapel` (`src/patron.js`) las convierte en una imagen que casa por los cuatro lados. Sin buzón, la opción no aparece.
- `src/foto.js`: el paseo como una foto. Al pararse, `three-gpu-pathtracer` traza la luz en el navegador, se limpia el ruido y se revela. La versión 0.0.28 es la última que funciona con WebGL; las siguientes exigen WebGPU.
- Cambiar un mueble con palabras crea una cosa `oculta` en la biblioteca; al guardar pasa a Mis cosas y al descartar se borra. El mueble puesto recuerda cómo era en `previo`.
- «Foto realista» se enciende por separado en el plano (apagada de entrada) y en el paseo. En el plano, las paredes que dan la espalda no tapan y se cortan a la altura elegida.
- `src/luces.js`: la casa de noche. Alumbran las lámparas puestas (todo lo que lleve material que brilla, y cualquier cosa colgada del techo) y unos focos de techo supuestos en cada estancia, que se apagan con «Luz de techo». En la vista rápida cada luz solo llega a su estancia, sin sombras; en la foto la luz se traza de verdad.
- `src/fuera.js`: el porche y la terraza (habitaciones con `fuera` en `plano.json`), la jardinera, el césped y lo demás del exterior. El porche y la jardinera salen del plano; el fondo de la terraza (2,66 m) y lo que baja (36 cm), a ojo de un vídeo: se cambian en `tools/plano.py` (`FONDO`, `BAJA`). Sus paredes solo se ven paseando, con la casa entera o viendo ese espacio solo.
- `src/finca.js` y `src/finca.json`: el jardín con su relieve, el cierre, el camino del garaje y las plantas que hay. Datos: cartografía pública de la Diputación Foral de Bizkaia (modelo del terreno de 2022, una altura cada 5 m; cierre y camino de la cartografía 1:5000; plantas situadas a ojo sobre la foto aérea). Las alturas de las plantas y el muro de contención son estimados.
- `src/piedra.js`: la piedra con relieve de la chimenea (en Natural o Pintada), el hogar, la chimenea por fuera y el tejado. Medidas a ojo de un vídeo.
- El techo de la primera sigue la pendiente del tejado (`cubierta` en `plano.json`: cumbrera en z = −4,26, 3,73 m, baja 24 cm por metro), sacada de un vídeo: puede bailar 20 o 30 cm.
- El muñequito de la barra se arrastra a una habitación (o se toca, y luego la habitación) y el paseo empieza ahí.
- La casa se guarda sola en `actual`. Además, lo que no se guarda como versión queda en copias `version-autocopia…`, una por cada media hora de trabajo; se conservan las 10 últimas y se borran al guardar una versión con nombre.
- En el baño 1 las dos paredes de la ducha van aparte y las demás están partidas a 1,20 m (`tools/plano.py`). En el baño 2 la pared del lavabo se parte donde empieza la ducha. Lo que ya estaba pintado pasa a todos los trozos al abrir la casa o una versión (`alDia` en `src/main.js`).
- `src/acabados.js`: colores, materiales, juntas y patrones. `src/patron.js`: recortar una baldosa de una foto.
- `npm run dev`: abre la casa en local sin código de acceso. `npm test`: pruebas del servidor y de navegador.
- `dist/lepola8.html`: la misma web en un solo fichero, que guarda en el navegador. No se sube.

Se publica en `/lepola8/`, con su propio código de acceso. La instalación está en el repo del servidor.

## Granada 46, la segunda casa

La misma aplicación con otro plano: un piso de una planta, en `/granada46/`, con sus propios datos y su propio código. Lo que se mejora en la aplicación llega a las dos.

- `src/particular.js` dice lo que es propio de cada casa (nombre, colores, muebles de serie, por dónde empieza el paseo). Al construir, lo que haya en `src/granada46/` sustituye a lo de `src/`.
- `npm run build` hace las dos: `public/` y `granada46/public/`.
- `tools/plano_granada46.py` genera `src/granada46/plano.json`.
- El servidor es el mismo programa, en otro proceso: `LEPOLA_BASE`, `LEPOLA_PORT`, `LEPOLA_PUBLICO`, `LEPOLA_DIR` y `LEPOLA_CLAVE`.
- `npm run dev:granada46`: la abre en local.
- El baño de la entrada no está como en el plano, sino como se quiere: puerta corredera desde el pasillo de entrada, la del salón cerrada y la ducha al fondo, bajo la ventana. La hoja (71 cm) cabe por 1 cm entre el hueco y el marco de la cocina: hay que medirlo.
- El plano dibuja un tabique en L en la boca del pasillo que en la casa no existe, y no se ha puesto. Lo guardado cuando aún estaba se adapta al abrirlo (`plano` y `alDia` en `src/granada46/particular.js`).
- Supuesto: techos a 2,50 m (lo normal en Madrid), puertas a 2,05 m, balcones a 2,15 m, alturas de las ventanas, y que las dos ventanas de la habitación principal son balcones (en el vídeo las tapan las cortinas). No están los falsos techos ni los cajones de persiana. La calle y el patio son inventados.


## Lo que el plano de Lepola 8 no dice y se ha supuesto

Alturas de alféizares y dinteles de las ventanas, grosor del forjado (30 cm), número de peldaños y tipo de barandilla. El muro entre el despacho y el vacío del salón es opaco y se supone de 1 m (en el plano va dibujado en hueco); en la web se puede subir hasta el techo. Las ventanas se ajustan en `HUECOS`, dentro de `tools/plano.py`.
