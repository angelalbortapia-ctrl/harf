# Publicar Harf

`python3 release.py vNNN RAIZ` hace, en orden:

1. Corre el validador de contenido (`herramientas/validar`). Con un error, no publica.
2. `seguro.py`: cada `catch` vacío de los scripts pasa a avisar con `window.__hc` (los errores atrapados llegan a Supabase como `err_atrapado`, 10 distintos al día como máximo). Revisa con acorn que ningún script se rompa. Luego el límite de tamaño: si `index.html` crece más de 80 KB contra el último commit, no publica (`TAMANO_OK=1` lo salta a propósito).
3. Sube `VER` en index.html, la `V` de sw.js y files.json.
4. `build_app.py` arma app.html con los scripts grandes en `content/app/<huella>.js`.

Copia de lo que corre desde el espacio de trabajo; si cambias uno, cambia los dos.
