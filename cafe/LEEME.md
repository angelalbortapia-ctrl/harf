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
