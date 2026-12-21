# Pruebas de Harf en jsdom (C10)

Recorridos que antes vivían solo en el espacio de trabajo de Claude. Corren en GitHub Actions en cada publicación (`.github/workflows/pruebas.yml`).

- `t36.js` a `t55.js`: cada una revisa una función de la app y escribe `OK`, `FAIL` o `EXC`, y al final `errs [...]` con los errores de la página.
- `lzw.js`: recorre las tres partes de una unidad tocando la respuesta correcta en cada paso (`PLAN='{"tr":[3]}'`).
- `correr.js RAIZ [g/N]`: corre todo, cada prueba en su proceso, y falla si alguna sale mal. `SOLO=lzw` corre solo los recorridos.
- `lzt.js` y `load.js`: cargan la página en jsdom con el contenido por idioma.

En local: `npm install` aquí y `node correr.js ../..`.
