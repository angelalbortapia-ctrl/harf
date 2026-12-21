// C17 · revisa los scripts de app.html (los mismos que index.html, ya separados en content/app/).
// Todo sale como aviso para ver la lista; solo un script que no se puede leer hace fallar la revisión.
import nounsanitized from "eslint-plugin-no-unsanitized";
export default [{
  files:["**/*.js"],
  plugins:{"no-unsanitized":nounsanitized},
  languageOptions:{ecmaVersion:"latest",sourceType:"script"},
  linterOptions:{reportUnusedDisableDirectives:"off"},
  rules:{
    "no-unsanitized/property":"warn","no-unsanitized/method":"warn",
    "no-dupe-keys":"warn","no-dupe-else-if":"warn","no-duplicate-case":"warn","no-unreachable":"warn",
    "no-self-assign":"warn","no-unsafe-negation":"warn","valid-typeof":"warn","use-isnan":"warn",
    "no-func-assign":"warn","no-redeclare":"warn","no-unsafe-finally":"warn","no-compare-neg-zero":"warn"
  }
}];
