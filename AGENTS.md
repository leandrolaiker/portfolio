# AGENTS.md — Portfolio de Leandro Laiker

## Antes de editar

Leé PRODUCT.md, DESIGN.md, assets/CATALOG.md, ADR-001.md y los archivos afectados. Consultá README.md para ejecución y configuración. Los requisitos vigentes del usuario tienen prioridad. El catálogo actualiza el diseño original en firma, navegación, escenas y cierre. La adaptación móvil de los proyectos queda fuera de esta entrega.

## Arquitectura

- HTML, CSS y módulos JS nativos. Sin dependencias en producción. No agregues frameworks para cambios locales.
- index.html conserva la portada y el cierre. Mantené la foto orbital, el nombre, el lema y la composición original. styles.css contiene los tokens y animaciones originales. .impeccable/design.json conserva la referencia visual inicial.
- portfolio.config.js define el orden, los textos, las tecnologías y los enlaces. No inventes datos, resultados ni destinos. Los campos vacíos deben conservar los controles deshabilitados.
- app.js monta los artículos y contactos. src/journey.js controla la navegación y el avance. src/flight.js define las trayectorias, src/scenery.js la geometría local y src/passage.js los enlaces 3D. src/world.css contiene el estilo común. Evitá introducir condiciones de un proyecto en la navegación.
- Agregá escenas desde el registro de src/projects.js y limitá sus estilos a su id en src/projects.css. Reutilizá bind y closeCard de src/ui.js. Cuatro apartados, ocultos al inicio, con una sola ficha desplegada. Conservá el foco, Escape y el acceso con teclado.
- Los recursos comunes viven en assets/global y los propios en assets/projects/<id>. Conservá originales y licencias. Revisá los SVG antes de insertarlos en línea. Configuración y plantillas son archivos locales de confianza.
- Reutilizá los tokens existentes. Respetá las transiciones de interfaz de 180 ms, la entrada de portada de 1,1 s y el ajuste orbital inicial de 4 s sin bucle. La rotación posterior del planeta se aplica en una capa separada y respeta la reducción de movimiento. Consultá src/atmosphere.js y src/atmosphere.css para los efectos ambientales y la tipografía de cada escena. Animá opacidad y transformaciones. Respetá prefers-reduced-motion.
- Para tareas locales conservá los componentes compartidos. Si el alcance requiere un cambio global, explicá el impacto y registrá la decisión. Mantené documentación, catálogo y pruebas al día.

## Validación

Ejecutá npm test. Revisá test-results/ en escritorio, el centro de SAGE tras enfocar cada puerta, el avance y el retroceso con la rueda, los mensajes de consola, las zonas interactivas y la carga de recursos. Para proyectos nuevos extendé tests/desktop.js. No publiques archivos de pruebas ni node_modules.


## Páginas de proyecto

La propiedad opcional page activa la expansión desde el recorrido. Las páginas son HTML estático en la raíz. src/cases/ contiene los módulos de cada proyecto y la base compartida. Ver README.md. Las fuentes de las escenas y las expansiones se definen en src/type.css. No copies las listas de tecnologías entre vistas. Identificá las lecturas, respuestas e ilustraciones de ejemplo. Mantené la vuelta a la posición de la cámara y probá los accesos desde escena y ficha en tests/cases.js.
