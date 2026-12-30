# Leandro Laiker · Portfolio

Portfolio interactivo en español con tres proyectos de electrónica, ciberseguridad industrial y desarrollo de software. Cada proyecto se explora desde una escena a pantalla completa y tiene una página independiente para profundizar en su funcionamiento.

[LinkedIn](https://www.linkedin.com/in/leandro-laiker-3681b1309) · [GitHub](https://github.com/leandrolaiker) · [Correo](mailto:leandroignaciolaiker@gmail.com)

| MIPS | LEV-ICS | SAGE |
| :--- | :--- | :--- |
| [![Muñequera MIPS y sus cuatro indicadores](docs/preview/mips.jpg)](docs/preview/mips.jpg) | [![Red industrial de LEV-ICS con nodos interactivos](docs/preview/lev-ics.jpg)](docs/preview/lev-ics.jpg) | [![Pasillo de SAGE con cuatro puertas iluminadas](docs/preview/sage.jpg)](docs/preview/sage.jpg) |

## Proyectos

- **MIPS** · Prototipo educativo de una muñequera que comunica mediciones mediante señales visuales y sonoras. La página del proyecto permite alternar entre pulso, saturación de oxígeno, temperatura y radiación UV con datos de ejemplo.
- **LEV-ICS** · Laboratorio de simulación de ciberseguridad industrial desarrollado durante una pasantía en Levex. El plano interactivo ilustra las funciones de ataque, víctima y defensa en un entorno IT/OT.
- **SAGE** · Sistema de Asistencia y Gestión de Eventos. La página del proyecto recorre la experiencia antes, durante y después de un evento, incluye una conversación de ejemplo con EVA y describe mi trabajo en gestión, liderazgo y desarrollo backend.

## Ejecutar en local

Con **Node.js 24.2 o posterior** y npm instalados, ejecutá los siguientes comandos.

```sh
git clone https://github.com/leandrolaiker/portfolio.git
cd portfolio
npm run dev
```

Abrí [127.0.0.1:4173](http://127.0.0.1:4173/). El servidor usa módulos nativos de Node.js y permite iniciar el sitio sin instalar dependencias. Los módulos de JavaScript y los SVG interactivos requieren HTTP.

### Cómo explorar

Usá la rueda del mouse para mover la cámara o elegí una escena en la línea de navegación inferior. Las mediciones de MIPS, los nodos rojos de LEV-ICS y las puertas de SAGE abren las fichas de cada proyecto. Con `Esc` podés cerrar la ficha activa.

El enlace **Explorar** abre la página independiente. **Volver al recorrido** recupera la posición de la cámara. Si el sistema tiene activada la preferencia de movimiento reducido, la navegación cambia directamente de escena.

## Arquitectura

El sitio usa **HTML, CSS y JavaScript modular**. Las transiciones combinan transformaciones CSS, SVG y Canvas. Los recursos y las fuentes se sirven localmente.

| Componente | Responsabilidad |
| :--- | :--- |
| [`index.html`](index.html) y [`app.js`](app.js) | Portada, montaje del recorrido, contacto y cierre. |
| [`portfolio.config.js`](portfolio.config.js) | Orden de los proyectos, textos, tecnologías y enlaces. |
| [`src/journey.js`](src/journey.js), [`flight.js`](src/flight.js) y [`passage.js`](src/passage.js) | Navegación, trayectorias de cámara y transiciones entre escenas. |
| [`src/projects.js`](src/projects.js) y [`ui.js`](src/ui.js) | Escenas interactivas, fichas y controles compartidos. |
| [`src/cases/`](src/cases/) | Estilos e interacciones de las páginas independientes. |
| [`assets/`](assets/) | Imágenes, tipografías, marcas e íconos. |

### Configurar el contenido

En [`portfolio.config.js`](portfolio.config.js), `links` centraliza los perfiles de LinkedIn y GitHub, el correo y el CV. Los perfiles y el CV admiten direcciones HTTP o HTTPS. Los campos vacíos mantienen deshabilitados los controles correspondientes.

<details>
<summary>Campos opcionales de cada proyecto</summary>

| Campo | Uso |
| :--- | :--- |
| `detail`, `contextDetail`, `stackNote` | Texto adicional en las fichas de resumen, contexto y tecnologías. |
| `summaryTitle`, `leadership` | Título personalizado para la primera ficha y competencias de gestión destacadas. |
| `github`, `url` | Enlaces externos al repositorio y al sitio del proyecto. |
| `page` | Archivo HTML local de la página independiente. |

</details>

### Agregar un proyecto

1. Agregá una entrada en [`portfolio.config.js`](portfolio.config.js) con un `id` único, `title`, `discipline`, `description`, `context`, `technologies` y `knowledge`. El orden del arreglo define la navegación. Los identificadores `inicio`, `proyectos` y `cierre` están reservados.
2. Guardá los recursos en `assets/projects/<id>/`. Para personalizar la escena, registrá su función en `src/projects.js` y limitá sus estilos al identificador del proyecto en `src/projects.css`. La vista predeterminada ofrece cuatro botones.
3. Si el proyecto tiene una página propia, creá su HTML en la raíz, indicá el nombre del archivo en `page` y usá el mismo identificador en `body[data-project]`. Tomá como referencia [`mips.html`](mips.html), [`lev-ics.html`](lev-ics.html) o [`sage.html`](sage.html).
4. Extendé las pruebas en [`tests/`](tests/) y documentá los recursos nuevos en el [catálogo](assets/CATALOG.md).

## Pruebas

La suite usa **Playwright Core** con Microsoft Edge instalado localmente. Para ejecutarla desde la raíz del repositorio, instalá las dependencias de desarrollo y corré ambas suites.

```sh
npm ci
npm test
```

Para usar Google Chrome en PowerShell, ejecutá `$env:BROWSER="chrome"` antes de `npm test`.

Las pruebas cubren navegación, teclado, apertura de fichas, carga de recursos, movimiento reducido y regreso desde las páginas independientes. Generan capturas locales en `test-results/`.

**Alcance actual** · La experiencia se valida en escritorio a 1366 × 768, 1440 × 900 y 1920 × 1080. La adaptación táctil y el encuadre vertical del pasillo de SAGE siguen pendientes.

## Despliegue

El portfolio se puede publicar en un alojamiento estático sin compilación. Conservá las rutas relativas y publicá los archivos HTML de la raíz junto con `app.js`, `styles.css`, `portfolio.config.js`, `src/` y `assets/`. El servidor local, las pruebas y las dependencias de desarrollo quedan fuera del despliegue.

## Documentación

- [Alcance del producto](PRODUCT.md) y [sistema de diseño](DESIGN.md)
- [Decisiones sobre el recorrido](ADR-001.md) y [páginas independientes](ADR-002.md)
- [Catálogo de recursos](assets/CATALOG.md) y [guía para agentes](AGENTS.md)
