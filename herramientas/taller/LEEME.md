# Taller 3D de la calle
Fuentes de los dibujos de `img/loc/`, de Esmirna y Capadocia (`3d/esmirna.bin`, `3d/capadocia.bin`), de los viajes y el mapa (`img/viaje/`) y de la fachada de la fonda. Piden `pip install bpy` (Blender 5.1). Las rutas de adentro son las del espacio de trabajo; hay que ajustarlas.
- `kit.py`: piezas, luz y cámara (la misma mirada que los objetos del café). `gente.py`, `cosas.py`, `cosas2.py`: los modelos.
- `python3 uno.py 288 nombre…` saca los PNG; `copia.py` los pasa a webp junto con los del café.
- `izmir.py`: Asansör, cabina, Torre del Reloj, palmera y `hornea` (la luz en los vértices). Lo usan los dos que siguen.
- `python3 malecon.py sale [modelo…]`: el malecón de Esmirna. `python3 capadocia.py sale [modelo…]`: el valle de Capadocia. Rehacen solo lo que se nombra.
- `python3 lugares.py sale [modelo…]`: los lugares que no son tienda (tres pasos cada uno) y las piezas de Estambul; arma `estambul.bin`, `esmirna.bin` y `capadocia.bin` con lo de los otros dos.
- `python3 viaje.py 44 [escena…]`: escenas del ferry, tren, autobús y llegadas. `kon.py`: el conductor. `python3 mapa.py 60`: el mapa; pide `geo.json`, que sale del paquete `world-atlas` de npm (countries-10m, Turquía y vecinos, como lista de [país, anillo]). Imprime las coordenadas de los pines. `copiav.py` pasa todo a `img/viaje/`.
- `fach.py`: fondos de Lokanta a partir de los del café.
- `cosas3.py`: los dibujos del vocabulario (cuerpo, ropa, animales, casa, clima, lugares, comida, colores, caras, señales). `python3 uno.py 288 $(cat nombres.txt)` y luego `copia3.py nombres.txt`. Qué palabra usa cada uno: `content/dibujos.js`.
- `sombra.py CARPETA`: desvanece la sombra antes de la orilla. `escenas.py [unidad…]`: fotos de cada local para el fondo de la lección (`img/esc/`); se vuelve a correr si cambia la maqueta.
