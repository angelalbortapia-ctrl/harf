# Café de Estambul (juego de Practicar, solo turco)
- Fuente: `/mnt/project-files/harf/cafe-juego/` (src, arte, voz). Se arma con `node arma.mjs RAIZ` y se mete con `etapas/e99/apply.py RAIZ`.
- `content/cafe.js`: tarjeta, carga y respaldo. `cafe/`: el juego, sus dibujos, voces y sonidos. Cada archivo lleva su huella en el nombre; no se baja nada hasta abrirlo.
- Lo guardado: `S.kf` (monedas, compras, avance por palabra, clientes). Viaja en el respaldo como `data.cafe`.

## De dónde salió cada cosa
- Código, reglas y dibujos 3D: propios (Blender, formas hechas por código).
- Voces: SOLO grabaciones en turco que Harf ya tenía (AUD.idx, AUD.vx, nx-tr y tr-w), recortadas y unidas. La voz de mujer de los pedidos es la misma toma llevada a tono y timbre de mujer; las frases enteras son de mujer cuando existen. No se generó ninguna nueva.
- OJO: `audio/tr-e*.json` son las traducciones en ESPAÑOL. En la v365 el café las usó por error. t103 y cafe.spec fallan si vuelve a pasar.
- Sonidos: CC0, de los paquetes game-sound-effects, @fastmotion/sfx y media-cut-workbench-sounds-sfx. La radio y la racha se generan en el momento, con música propia.
- Vistos solo para aprender cómo resuelven turnos y paciencia, sin tomar código, dibujos ni textos: Burger Party (GPL 3), mini-cafe (sin licencia) y el diario de Lost Abroad Café.

## v367 a v369
- v367: momentos del día, clientes con carácter, niveles, turno corto al final de la lección (`.cafe-fin`, va justo debajo de la tarjeta del resultado y encoge su dibujo para que no lo tape la barra), clienta de siempre, reto del finde.
- v368: el mercado. `src/regateo.js` (reglas: Hasan pide de más, tiene un mínimo escondido, se molesta si ofreces una burla y te llama de regreso si te vas) y `src/mercado.js` (pantalla). Guarda en `S.kf.mk` {d viajes, n dificultad, a ahorrado, m mejor %}. `CAFE.abre({local:"manav"})`. Contrato para el mapa: harf/cafe-juego/MAPA-LOCALES.md.
- v369: `src/platicas.js` (pláticas con ramas; cada opción lleva a otra respuesta y puede traer un pedido), ayuda en turco (desde el cuarto día), jefe de nivel (`JEFES` en motor.js, `S.kf.jefe` 0 a 3) y calle viva (`imagenes_calle.py`).
- Pruebas: pruebas/juega.mjs, pruebas/mercado.mjs, t103.js y cafe.spec.js (9 partes en paralelo).

## v372
- Fachada de la fonda: `CAFE.abre({fachada:"L"})` cambia el fondo (`diaL`, `nocheL`) y el título. La abre el edificio Lokanta de la calle; Çay evi conserva la de siempre.
- Los objetos del café también se usan en la calle: copias en `img/loc/`, junto a los demás dibujos de las misiones (propios, hechos en Blender con la misma luz; banderas de los pasaportes: Twemoji, CC BY 4.0).
