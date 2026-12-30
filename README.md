# Leandro Laiker · Portfolio

Sitio estático en español. Usá Node 24.2 o posterior y ejecutá `npm run dev` desde la raíz. Abrí http://127.0.0.1:4173. Para publicar, serví todos los HTML de la raíz, styles.css, app.js, portfolio.config.js, src/ y assets/ por HTTP. Los módulos y los SVG interactivos requieren HTTP.

## Editar

- La portada recuperada está en index.html y styles.css. El cierre comparte assets/earth-orbit.jpg. Si cambia la imagen, revisá ambos encuadres.
- En portfolio.config.js, links admite linkedin, github y cv como URLs completas HTTP(S), y email como dirección. Los valores vacíos deshabilitan sus controles.
- Cada proyecto lleva id único en minúsculas con guiones, title, discipline, description, context, technologies y knowledge. Los campos opcionales detail, contextDetail y stackNote amplían los textos. summaryTitle permite cambiar el título de la primera ficha, como «Producto» en SAGE. leadership destaca una lista de responsabilidades antes del resto de los conocimientos. Los enlaces github y url de cada proyecto aceptan direcciones HTTP(S) y se ocultan mientras estén vacíos. Las entradas de knowledge admiten el formato «Área · explicación». url es opcional. Usá texto de confianza del repositorio, sin HTML ni datos externos. Revisá la redacción y la asignación de tecnologías con el autor antes de publicar.
- Para sumar un proyecto, copiá una entrada y cambiá el id. El orden del arreglo determina la navegación. Sin renderizador propio aparece una vista simple con cuatro botones. Usá los nombres exactos de assets/CATALOG.md y agregá las excepciones de nombre de archivo en src/ui.js.
- Para una escena nueva, agregá una función al registro de src/projects.js. Recibe world y project, conecta cuatro controles con bind y puede devolver una indicación breve. Ubicá recursos en assets/projects/<id>/ y estilos bajo #<id> en src/projects.css. Reservá inicio, proyectos y cierre.
- Para una futura portada, mantené #inicio y los enlaces a #proyectos. La firma vuelve al inicio. El recorrido se adapta a la cantidad de escenas.

## Páginas de proyecto

- mips.html permite alternar cuatro lecturas ilustrativas sobre la pulsera. Los números son ficticios.
- lev-ics.html ubica tres funciones en una ilustración conceptual. Los puntos sincronizan las explicaciones y el selector. No se conecta con un laboratorio real.
- sage.html recorre el evento en tres momentos y ofrece preguntas para EVA con respuestas de ejemplo escritas localmente.

Para agregar otra página, asigná a page un nombre de archivo local como ejemplo.html en portfolio.config.js. Creá ese HTML en la raíz y añadí sus estilos y su módulo JS a src/cases/. Usá data-project con el id del proyecto en body. Importá base.js desde el módulo de la página y conservá los elementos comunes de navegación y la lista .stack. El bloque de tecnologías y el enlace al siguiente proyecto salen de la configuración. Si copiás una entrada para un proyecto sin página propia, quitale page.

## Movimiento

Con la rueda, el primer tramo de un proyecto cambia el punto de vista. El segundo enlaza con la escena siguiente. Si se suelta la rueda en medio del enlace, el viaje se completa en la última dirección de desplazamiento. La línea inferior permite ir directamente a cualquier proyecto. Para ver el recorrido animado, la preferencia del sistema de reducir el movimiento debe estar desactivada.

Para añadir movimiento a un proyecto registrá su función en paths de src/flight.js. Recibe el contenedor, el progreso restante de entrada, el avance local y la salida. Cada valor va de 0 a 1. La geometría del enlace saliente se configura en src/passage.js. Sin personalización se usa el corredor orbital. Ver ADR-001.md.

## Verificación

Ejecutá `npm ci` y `npm test`. La única dependencia de desarrollo es Playwright Core. Las pruebas usan Edge instalado localmente, o Chrome con `$env:BROWSER="chrome"` en PowerShell. Las capturas quedan en test-results/. No hay dependencias de ejecución.

Esta iteración cubre escritorio. El diseño vertical del pasillo y la adaptación táctil quedan pendientes.
