# Catálogo de assets

Alcance actual: Global, MIPS, LEV-ICS, SAGE y Cierre (el Cierre reutiliza la imagen de la portada). Nada de esto modifica navegación, tokens ni componentes.
Convención: los SVG usan `currentColor` (el color lo define el CSS de cada universo). Todos los SVG de este catálogo son recoloreables; no llevan color propio.

## Reutilizados
| Archivo | Proyecto | Uso |
|---|---|---|
| `earth-orbit.jpg` (1672×941, JPEG) | Welcome | Fondo de bienvenida; no se toca |
| `fonts/*` (Instrument Serif, IBM Plex Mono) | Global | Tipografías ya instaladas; la hoja de estados de MIPS usa estas mismas |

## Global — `assets/global/icons/`
Íconos de interfaz (geometría idéntica a la implementada en `index.html` y a la hoja `mips_03_estados.svg`; solo cambia el color según el universo):

| Archivo | ViewBox | Trazo | Uso previsto |
|---|---|---|---|
| `icon-linkedin.svg`, `icon-github.svg` | 24×24 | relleno | Accesos superiores derecha |
| `icon-mail.svg` | 24×24 | 1.7 | Acceso de correo / control global Contacto y CV |
| `icon-arrow-right.svg`, `icon-arrow-left.svg` | 20×20 | 1.4 | Botón Explorar / volver |
| `icon-chevron-down.svg` | 20×12 | 1.5 | Indicador de scroll |
| `icon-plus.svg`, `icon-close.svg` | 24×24 | 1.6 | Alternador de panel (expandir/cerrar). El círculo contenedor va en CSS |
| `icon-minimize.svg` | 24×24 | 1.6 | Control de ventana (contraer) |
| `icon-arrow-up-right.svg` | 24×24 | 1.5 | Enlaces externos ("Ver en GitHub", "Visitar proyecto") |
| `icon-globe.svg` | 26×26 | 1.5 | Enlace a la página del proyecto |

`icon-github.svg` se reemplazó por el trazo exacto de la referencia de LEV-ICS.

Símbolos de tecnologías (monocromo, `currentColor`, para las cards "Tecnologías" de cualquier proyecto):

| Archivo | ViewBox | Origen |
|---|---|---|
| `tech-cpp.svg`, `tech-arduino.svg`, `tech-python.svg`, `tech-flask.svg`, `tech-html5.svg`, `tech-css3.svg`, `tech-javascript.svg`, `tech-mqtt.svg` | 24×24 | Paths de `mips_03_estados.svg` (los que ya usa la referencia aprobada) |
| `tech-proteus.svg` | 300×300 | Vectorizado (potrace) desde el PNG monocromo suministrado; diferencia con el original < 0.1 % de píxeles |

Símbolos de tecnologías de la tanda `Logos.zip` (misma familia, monocromo, `currentColor`):

| Archivo | Origen y tratamiento |
|---|---|
| `tech-nestjs.svg`, `tech-powershell.svg`, `tech-prisma.svg` | SVG reales aportados; se pasó el color propio a `currentColor` |
| `tech-vmware-workstation.svg` | SVG real aportado; los dos cuadrados entrelazados en una sola tinta, con un hueco (máscara) donde se cruzan para que no se fundan |
| `tech-kaspersky.svg` | Raster oficial aportado (mal nombrado `.svg`), vectorizado: hexágono macizo con la "k" recortada |
| `tech-aveva.svg` | Raster oficial aportado (mal nombrado `.svg`), vectorizado desde su máscara de transparencia |
| `tech-docker.svg` | Raster aportado (mal nombrado `.svg`), vectorizado: silueta con detalles blancos recortados |
| `tech-linux.svg`, `tech-bash.svg`, `tech-ollama.svg` | Simple Icons 16.40.0 (CC0), porque los archivos aportados eran raster. Si preferís el trazo de tus archivos, se cambian |

Seis de los diez archivos de `Logos.zip` no son vectores: traen PNG o WebP con extensión `.svg` (AVEVA, Bash, Docker, Kaspersky, Linux, Ollama). Los originales no se copiaron al repo.
Marcas de terceros: se usan solo como símbolo de tecnología aplicada, sin modificar su forma.

Segunda tanda (`Logos1_1.zip`, SAGE y deployment):

| Archivo | Origen y tratamiento |
|---|---|
| `tech-typescript.svg`, `tech-postgresql.svg`, `tech-fastapi.svg`, `tech-pytorch.svg`, `tech-tailwindcss.svg`, `tech-react.svg`, `tech-nextjs.svg`, `tech-pocket-tts.svg` | SVG reales aportados; se quitaron prólogo, tamaño fijo, título y color propio, y quedan en `currentColor` |
| `tech-auth0.svg` | Raster aportado (240 px, mal nombrado `.svg`), ampliado y vectorizado desde su máscara de transparencia |
| `tech-oracle.svg` | Raster aportado (wordmark), vectorizado. **Es un wordmark ancho**: viewBox `0 0 120 15.69` |
| `tech-nomic.svg` | Wordmark en PNG embebido dentro del SVG aportado, vectorizado. **Wordmark ancho**: viewBox `0 0 120 29.73` |

Notas:
- `tech-oracle` y `tech-nomic` no son cuadrados. En una ficha con símbolo de 32 px quedan muy pequeños, así que la ficha de tecnología debe dejar que estos dos ocupen el ancho completo del recuadro de símbolo (no forzar 32×32).
- El archivo `pocket.svg` aportado es el logo rojo de Pocket (marcador de Mozilla). Si Pocket TTS tiene identidad propia distinta, hay que reemplazarlo.
- No se incluyen CUDA ni Docker Compose (decisión del usuario). Llama 3.2 y pgvector: decisión del usuario de no incluir sus logos.
- Oracle se usa por su VPS de despliegue de SAGE.

### Regla de rotulado de las fichas de tecnología
**Cada logo de tecnología lleva debajo el nombre de su tecnología** (IBM Plex Mono, mayúscula/minúscula tal cual figura abajo, centrado, como en la hoja de estados de MIPS). El logo solo, sin rótulo, no se usa. Texto exacto del rótulo:

| Archivo | Rótulo | | Archivo | Rótulo |
|---|---|---|---|---|
| `tech-cpp` | C++ | | `tech-docker` | Docker |
| `tech-arduino` | Arduino | | `tech-nestjs` | NestJS |
| `tech-python` | Python | | `tech-typescript` | TypeScript |
| `tech-flask` | Flask | | `tech-postgresql` | PostgreSQL |
| `tech-html5` | HTML5 | | `tech-prisma` | Prisma |
| `tech-css3` | CSS3 | | `tech-auth0` | Auth0 |
| `tech-javascript` | JavaScript | | `tech-fastapi` | FastAPI |
| `tech-mqtt` | MQTT | | `tech-ollama` | Ollama |
| `tech-proteus` | Proteus | | `tech-nomic` | Nomic Embeddings |
| `tech-kaspersky` | Kaspersky ICS | | `tech-pocket-tts` | Pocket TTS |
| `tech-aveva` | AVEVA | | `tech-pytorch` | PyTorch |
| `tech-bash` | Bash | | `tech-react` | React |
| `tech-powershell` | PowerShell | | `tech-nextjs` | Next.js |
| `tech-linux` | Linux | | `tech-tailwindcss` | Tailwind CSS |
| `tech-vmware-workstation` | VMware Workstation | | `tech-oracle` | Oracle |

Rótulos de Kaspersky ICS y Nomic Embeddings: propuestos a partir de los briefs (nombres completos "Kaspersky Industrial CyberSecurity" y "Nomic Embeddings"); a confirmar si se prefiere la forma corta.

## Reglas globales del portfolio (registradas)
- **Las cards están ocultas por defecto en todo el portfolio.** Solo se despliegan al hacer clic en su elemento interactivo, que puede ser un nodo estilizado simple. Cuando se despliegan, lo hacen en su propia posición; solo una abierta a la vez. Esto aplica a MIPS, LEV-ICS, SAGE (puertas) y a cualquier proyecto futuro.
- **Elemento interactivo que abre cada card (propuesta del usuario, pendiente de cerrar el mapeo):**
  - **MIPS:** clic sobre una de las cuatro mediciones de la pulsera (pulso, oxígeno, temperatura o UV).
  - **LEV-ICS:** clic sobre los nodos infectados del fondo (red de nodos azules con 4 nodos en rojo).
  - **SAGE:** clic sobre una de las cuatro puertas.
  - Relación apartado ↔ elemento: no es fundamental. Ejemplo dado para MIPS: Resumen ↔ pulso, Contexto ↔ oxígeno, Tecnologías ↔ temperatura, Conocimientos ↔ UV.
- Los cuatro apartados de las cards: Resumen, Contexto, Tecnologías y Conocimientos. "Herramientas" se reemplaza por "Tecnologías".
- La geometría de la navegación es la de MIPS (ya implementada en la carátula) y no cambia entre proyectos; solo cambia el color.
- Los símbolos comunes (redes, flechas, tecnologías) son assets globales.

## Global — `assets/global/branding/`
| Archivo | Formato | Función | Origen |
|---|---|---|---|
| `portfolio-signature.svg` | SVG, viewBox `0 0 1000 837`, `currentColor` | Firma personal "Leandro Laiker" para la esquina superior izquierda de todas las pantallas (reemplaza al símbolo "L", que no se usa). El color lo define cada universo | PNG aportado (1080×1350), vectorizado; diferencia con el original < 0.1 % de píxeles |

## Logos de proyecto
| Archivo | Formato | Origen y tratamiento | Observaciones |
|---|---|---|---|
| `projects/lev-ics/images/lev-ics-logo.svg` | SVG, viewBox `0 0 615 143.4`, 45 KB | PNG aportado (812×160) vectorizado por capas: aro hexagonal con degradado cian→violeta, glifo "L" blanco, paralelogramos violeta, separador, wordmark blanco con punto cian y subtítulo gris. Se excluyó la retícula y el marco del fondo | Es una vectorización de un raster, no el vector original: se pierde el resplandor alrededor del aro y las letras tienen pequeñas irregularidades. Se ve sobre fondo oscuro (`#08090D`) |
| `projects/mips/images/mips-logo.svg` | SVG, viewBox `0 0 560.4 144.4`, 66 KB | PNG aportado vectorizado: wordmark y ECG con degradado vertical medido del original, lema en verde sólido, líneas laterales con desvanecimiento. Sin cinta decorativa | También es una vectorización: el degradado es una aproximación más pareja que el original. `mips-logo.png` se conserva como respaldo con el degradado exacto |
| `projects/sage/images/sage-logo.svg` | SVG, viewBox `164 67 1026 961` | PNG de alta resolución vectorizado (símbolo con degradados + "SAGE" + "ELEVATED") | Vectorización de un raster, no el vector original; ver sección SAGE. Variantes: `sage-symbol.svg`, `sage-logo-light.svg` |

## MIPS — `assets/projects/mips/images/`
| Archivo | Formato / tamaño | Transparencia | Función | Origen |
|---|---|---|---|---|
| `mips-logo.png` | PNG 613×153 | Sí | Logo oficial, zona superior de la pantalla (reemplaza al título "MIPS") | `MIPS-LOGO.png` oficial; se quitó fondo blanco, marco redondeado y cinta decorativa. Wordmark, ECG, lema y colores sin tocar |
| `mips-studio-background.jpg` | JPEG progresivo 2560×1440, 88 KB | No | Estudio clínico (muros verde apagado, arco central, suelo con anillo de pedestal) | Brief MIPS §6, paleta `#E8F3EE`/`#F8FAF8` + verdes medidos en la referencia |
| `mips-studio-background-portrait.jpg` | JPEG progresivo 1170×2532, 69 KB | No | Misma escena en vertical, para ≤700 px | Brief MIPS §14 |

`assets/projects/mips/icons/` (SVG 24×24, trazo 1.6, `currentColor`; color de referencia: menta `#65CDAA` sobre pantalla `#075B45`):

| Archivo | Métrica |
|---|---|
| `mips-metric-bpm.svg` | Pulso (BPM) |
| `mips-metric-spo2.svg` | Oxígeno (SpO₂) |
| `mips-metric-temp.svg` | Temperatura (°C) |
| `mips-metric-uv.svg` | Radiación UV |

| `mips-device-hero.webp` | WebP con alfa, 1173×1475, 65 KB | **Sí** | Muñequera en 3/4, protagonista de la pantalla MIPS | Render generado con herramienta externa (`MIPS-Pulsera.jpeg`, fondo `#333`); recortada aquí con modelo de fondo y borde limpio. Pantalla apagada y sin interfaz. Lo transparente incluye la abertura de la correa |

**Pantalla de la muñequera (para dibujar las cuatro mediciones en código).** Esquinas del cristal en píxeles de `mips-device-hero.webp`, con las esquinas redondeadas del cristal por fuera del rectángulo:

| Esquina | x, y |
|---|---|
| Superior izquierda | 268.6, 120.0 |
| Superior derecha | 706.4, 127.4 |
| Inferior derecha | 462.1, 1015.5 |
| Inferior izquierda | -0.1, 957.2 |

Para alinear una interfaz plana de **520×760 px** (CSS) con el cristal, aplicarle esta transformación con `transform-origin: 0 0` y colocarla en la esquina (0,0) de la imagen:

`matrix3d(0.771362,0.00159458,0,-0.000100032,-0.353503,1.00044,0,-0.000105661,0,0,1,0,268.55,119.96,0,1)`

Usarla con `border-radius` ≈ 110 px en la interfaz y un margen interior de ~3 % (como en la prueba hecha: el fondo verde profundo `#05261E`, cuatro fichas `#0B4032`, íconos `mips-metric-*` en menta `#65CDAA`). Cada ficha es un botón. Cualquier cambio de tamaño de la imagen escala las coordenadas en la misma proporción. La sombra de contacto sobre el suelo se hace con una elipse CSS (`#075B45` ≈ 25 %, desenfoque ~30 px), no con imagen.

No adoptado: `MIPS-LOGO_1_.svg`. Es una vectorización automática (VTracer) del PNG, no el vector original: deforma la tipografía del lema, pierde la línea ornamental y los degradados, y trae el marco negro y restos de la cinta. Contradice "preservar el logo". Hace falta el vector original para tener un SVG.

## Especificación de referencia (extraída de `mips_03_estados.svg`, lienzo 1672×941)
Es código, no assets. Se deja aquí para que Cline la reconstruya con CSS.

Nombres de las cuatro cards de MIPS (y regla global de ventanas): Resumen, Contexto, Tecnologías y Conocimientos.

**Panel compacto (ESTADO OBSOLETO)**: reemplazado por la regla de cards ocultas; el elemento interactivo en reposo (nodo) está sin definir. Se conserva la medición como referencia de estilo para el estado desplegado. 320×170, radio 20, fondo `linear-gradient(135°, #fff 66% → #F1F8F4 30%)`, borde blanco 1.4 (95 %), sombra `0 14 32 #075B45 13 %`. Interior: trazo de acento 26×2.5 radio 1.2 `#0B8060` a (22, 24); alternador circular r12 en (derecha−34, 30), fondo blanco 50 %, trazo `#075B45` 50 % 1.6; título Instrument Serif 27 px `#075B45` (spacing −0.3); texto Instrument Serif 14.5 px, opacidad .82, interlineado 22.
- **Hover:** sube 4 px, borde `#65CDAA` 1.8, sombra `0 20 44 #075B45 20 %`.
- **Focus-visible:** anillo externo a 6 px (radio 24) `#075B45` 2 px.
- **Seleccionado (antes de expandir):** anillo a 0 px (mismo radio 20) `#0B8060` 2 px.
- **Expandido:** 440×386, mismo estilo sobre base `#F8FAF8` 94 %; título 38 px; alternador pasa a `icon-close`. Rejilla 3×3 de fichas 125×75 radio 14, fondo blanco 50 %, borde blanco 80 %, separación ≈10 px, padding lateral 22; símbolo 32 px (24×1.333) `#075B45` arriba, rótulo IBM Plex Mono 11.5 px, spacing 1, centrado. Uno expandido a la vez.

**Timeline compartida** (geometría de MIPS = la ya implementada en la carátula; solo cambia el color por universo): línea `#075B45` 32 % 1.4. Nodo inactivo r8 relleno `#F8FAF8` 85 %, borde 62 % 1.8. Hover: r9, borde 100 % 2, halo r15 `#65CDAA` 40 % desenfoque 5, etiqueta con nombre (80×26, radio 6, blanco 92 %, IBM Plex Mono 10.5). Focus: nodo r8 + anillo r15 1.8. Activo: r10.5 `#075B45`, centro blanco r4.6, halo r17 `#65CDAA` 55 %.

**Control global Contacto/CV:** círculo r18, blanco 50 %, borde 45 % 1.3, `icon-mail` 16×11. Hover: halo r24 `#65CDAA` 22 %, relleno 82 %, borde 80 %. Focus: anillo r24 1.8. Abierto: menú 150×76 radio 12, blanco 90 %, filas CONTACTO / CV en IBM Plex Mono 11, divisor 12 %.

**Paleta MIPS:** `#075B45` verde profundo · `#0B8060` clínico · `#65CDAA` menta · `#E8F3EE` verde pálido · `#F8FAF8` blanco cálido · `#4F7A6B` texto secundario · `#DCE4E1` velo inferior.

## LEV-ICS — `assets/projects/lev-ics/`
Fuente: `lev-ics_01_pantalla-completa.svg` y `lev-ics_03_ventana-resumen.svg` (lienzo 1920×1080).

| Archivo | Formato | Función |
|---|---|---|
| `images/lev-ics-logo.svg` | SVG | Logo (ver sección Logos de proyecto). La referencia reserva un hueco de 680×190 centrado en (632, 355); el logo tiene proporción 4.29:1, así que a 680 px de ancho mide ≈158 px de alto |
| `images/lev-ics-plant.jpg` | JPEG, 394 KiB | Ilustración isométrica generada para lev-ics.html. Los tres marcadores interactivos son controles HTML. La planta es conceptual. |
| `images/lev-ics-network-background.svg` | SVG 1920×1080, 16 KB, `preserveAspectRatio="xMidYMid slice"` | Fondo completo: negro `#08090D`, retícula de 64 px, resplandor central, silueta industrial enmascarada, 69 conexiones y 53 nodos cian de tres tamaños. **No incluye los nodos rojos**: son botones y se dibujan en código |
| `icons/lev-window-summary.svg` | SVG 24×24, trazo 3 | Ícono de cabecera de la ventana Resumen (doble chevron), violeta `#6938C5` |
| `icons/lev-window-context.svg` | SVG 24×24, trazo 1.8 | Contexto (grafo de tres nodos), cian `#36D9E8` |
| `icons/lev-window-tech.svg` | SVG 24×24, trazo 2 | Tecnologías (engranaje), violeta |
| `icons/lev-window-knowledge.svg` | SVG 24×24, trazo 1.8 | Conocimientos (capas), violeta |

**Nodos rojos interactivos (4).** Son los que abren las cards. No tienen comportamiento ni diseño distinto de otros nodos salvo el color. Coordenadas en el mismo espacio 1920×1080 del fondo, para superponerlos en un SVG en línea con el mismo `viewBox`: halo r26 con degradado radial `#E5484D` 55 % → 0 %, centro r4.5 `#E5484D`.

| Nodo | x, y | Origen |
|---|---|---|
| 1 | 1139, 297 | Referencia |
| 2 | 817, 757 | Referencia |
| 3 | 330, 540 | Referencia |
| 4 | 1397, 595 | **Agregado**: la referencia solo trae 3. Es un nodo azul existente (se retiró de `lev-ics-network-background.svg`); se eligió por equilibrio de la composición |

Mapeo con las cards (libre; el usuario indicó que no es fundamental). Sugerencia por cercanía a su ventana: Resumen → nodo 3, Tecnologías → nodo 2, Contexto → nodo 1, Conocimientos → nodo 4. Los nodos pueden tener pulso suave; sin movimiento que dificulte la lectura.

**Ventanas de consola (estado desplegado).** La referencia las muestra todas abiertas para fijar el diseño; en la experiencia están ocultas hasta hacer clic. Posiciones de referencia (1920×1080): Resumen (42,172) 520×302 · Contexto (1370,170) 508×358 · Tecnologías (42,604) 600×320 · Conocimientos (1332,612) 546×312.
- Silueta: `M16,0 H{ancho} V{alto−24} L{ancho−24},{alto} H0 V16 Z` (esquina superior izquierda y la inferior derecha recortadas); relleno `#06080C` 90 %; borde 1.6 con degradado diagonal `#36D9E8` (0–65 %) → `#6938C5` (100 %).
- Acentos violeta `#6938C5` de 2.4: esquina superior izquierda (`M0,16 L16,0 H106`) y esquina inferior derecha (últimos 44 px del borde inferior + el corte + 30 px hacia arriba).
- Cabecera: línea a 46 px `#36D9E8` 35 %; ícono 24 px en (16,11); título Chakra Petch 16.5 px / 600, `#F2F3F5`, espaciado .6, en x=48; etiqueta JetBrains Mono 9.5 px `#82919F`, espaciado 1, alineada a la derecha a 82 px del borde (SYSTEM INFORMATION · LAB ARCHIVE · LEV-ICS // PROJECT MODULE · PROJECT MODULE); controles minimizar y cerrar `#C9D2DB` trazo 1.6 a 62 y 33 px del borde derecho.
- Cuerpo: JetBrains Mono 13–13.5 px `#C9D2DB`, interlineado 22–23 px, margen 28 px; separadores `#82919F` 40 %. Enlaces en Chakra Petch 14.5 px `#36D9E8` con `icon-arrow-up-right`; iconos de GitHub y globo en `#F2F3F5`.
- Contexto: diagrama con hexágono central "LEV-ICS" (borde con degradado) y cuatro módulos con esquina recortada (Kaspersky ICS · AVEVA · Scripts · Estación de control), borde cian o violeta 70 %.
- Tecnologías: lista de filas; cada una con recuadro de logo 96×34, radio 2, relleno `#0D1219`, borde cian 60 % (violeta con guiones `3 3` en los marcadores de posición) y el nombre a la derecha en Chakra Petch 16 px.
- Conocimientos: viñetas cuadradas violeta de 7×7, texto 13.5 px.

**Diferencias entre la referencia de LEV-ICS y lo ya decidido (a resolver al implementar):**
- **Resuelto:** en las listas de tecnologías de LEV-ICS el nombre va **al lado (derecha)** del logo, como en la referencia. La regla "debajo" aplica a las fichas en rejilla (MIPS).
- **Resuelto:** se mantienen los símbolos globales (hexágono con "k", cuadrados de VMware Workstation) en lugar de los wordmarks de la referencia, mientras no rompan la estética. Los marcadores de AVEVA y PowerShell se reemplazan por `tech-aveva` y `tech-powershell`. En esta lista el nombre completo puede ser el largo ("Kaspersky Industrial CyberSecurity (KICS)").
- La capa `UI-GLOBAL` de la referencia (breadcrumb "PORTFOLIO // PROJECTS", botones CV y CONTACT con texto, timeline de 3 nodos con etiquetas, marcos recortados superior e inferior) está marcada como "copiar del componente existente". **No se usa** (confirmado por el usuario): la navegación global y los botones superiores son los de la portada y MIPS, en todo el portfolio.

## SAGE — `assets/projects/sage/`
Fuente: `Portfolio-SAGE.png` (referencia, 1672×941) y el logo en alta resolución `1000199041.png` (1349×1166). El lema pasó de "EVENTS · ELEVATED" a **"ELEVATED"**.

| Archivo | Formato | Función | Observaciones |
|---|---|---|---|
| `images/sage-logo.svg` | SVG, viewBox `164 67 1026 961`, 24 KB | Logo completo: símbolo (cuatro cintas con degradado), "SAGE" y "ELEVATED". Para la pared del fondo y superficies claras | Vectorización del PNG de alta resolución; comparada con el original, es muy fiel (cintas, degradados, serifas). Texto en `#1E2727` y lema en `#3D4043` |
| `images/sage-symbol.svg` | SVG, 16 KB | Solo el símbolo (aro), para la cabecera de la card y usos pequeños | Mismo trazo que el logo |
| `images/sage-logo-light.svg` | SVG, 24 KB | Variante para fondos oscuros (pared del pasillo): letras en crema `#F3EBDD` y tonos oscuros de las cintas aclarados | **Derivada**: los tonos verdes oscuros se aclaran para que se lean sobre `#24272A`. No existe en la fuente; si no se quiere, se descarta |
| `images/sage-logo-source.png` | PNG 1349×1166, sin tocar | Fuente del logo, sobre crema `#F6F4EB` | Es el archivo aportado |
| `icons/sage-door-cube.svg` | SVG 24×24, trazo 1.2, `currentColor` | Ícono de la puerta 01 | Cubo isométrico, como en la referencia |
| `icons/sage-door-team.svg` | ídem | Puerta 02 | Dos personas, como en la referencia |
| `icons/sage-door-gear.svg` | ídem | Puerta 03 | Engranaje (geometría tipo Feather, MIT) |
| `icons/sage-door-book.svg` | ídem | Puerta 04 | Libro abierto. La puerta 04 no se ve en la referencia, así que es una propuesta |

**Puertas y cards (decisión del usuario):** cuatro puertas, cada una abre **su propia card**, con la misma división y los mismos nombres que el resto de los proyectos: 01 Resumen · 02 Contexto · 03 Tecnologías · 04 Conocimientos.

**Cabecera de la card:** símbolo + el nombre "SAGE" al lado, como en la referencia (el nombre puede escribirse en código o usar el wordmark de `sage-logo.svg`).

**Lo que la referencia fija (y lo que no se toma):**
- Se toma: pasillo con 4 puertas (2 por lado), iluminación cálida integrada en los marcos, suelo oscuro con reflejos, paredes azul petróleo/negro azulado con detalles en bronce apagado, logo en la pared del fondo, dos macetas, rótulo de puerta (número, línea fina, ícono, título) y superficie de card crema con esquinas redondeadas, numeración `01 —`, separadores finos, botón de cierre minimalista y cabecera con símbolo + nombre.
- No se toma: la barra superior (Proyectos, sol, avatar) ni la barra inferior con logo y tres nodos; la navegación y los botones superiores son los globales.
- La card de la referencia reúne las cuatro categorías en una; vale solo como estilo de superficie.
- El error "CONCCIMIENTOS" se debe a que la referencia es una imagen generada con IA; no se reproduce.
- Las fichas de tecnologías a color con "+2" de la referencia se sustituyen por los logos globales monocromos, teñidos con la paleta de SAGE.

**Fondo del pasillo (entregado).**

| Archivo | Formato | Observaciones |
|---|---|---|
| `images/sage-hallway-background.jpg` | JPEG progresivo, 2576×1449, 516 KB | Generado con herramienta externa (`SAGE-Pasillo.jpeg`). Cuatro puertas lisas, marcos con luz cálida ya encendidos, pared del fondo vacía con dos macetas, sin texto ni logo. Suelo de piedra pulida con reflejos |
| `images/sage-ballroom.jpg` | JPEG, 1024×1536, 420 KiB | Salón de eventos generado para el portfolio. `src/doors.js` recorta una vista distinta para cada puerta de SAGE. |
| `images/sage-hallway-doors.svg` | SVG, viewBox `0 0 2576 1449` | Mismo espacio de coordenadas que el fondo. Cuatro polígonos clicables (`door-01`…`door-04`), anclas para el rótulo de cada puerta con escala relativa, y la zona libre del muro para el logo |

Numeración (tal como en la referencia): **01** puerta izquierda cercana · **02** izquierda lejana · **03** derecha lejana · **04** derecha cercana. Cards: 01 Resumen, 02 Contexto, 03 Tecnologías, 04 Conocimientos.

Zona del logo en el muro: caja (960, 400)–(1460, 940), centro (1211, 650). Con `sage-logo-light.svg` (proporción 1.07:1) se recomienda un ancho de ~230 px.

Hover: los marcos ya están encendidos en la imagen, así que no hay segunda versión. El hover se resuelve en código con un resplandor cálido sobre el borde de cada polígono (`mix-blend-mode: screen`/`plus-lighter`) y un leve cambio de opacidad del título.

**Móvil:** el pasillo no se adapta a vertical recortando; en retrato las puertas laterales quedan fuera. Pendiente decidir: variante vertical generada aparte o interacción alternativa en móvil.

## Cierre (pantalla final de presentación personal y contacto)
Decisión del usuario: **exactamente el mismo fondo que la portada** (oscura, espacial, cinematográfica), con un texto del tipo "Más por venir…" y los enlaces a CV, GitHub, LinkedIn y correo, **más grandes y en la zona central** de la pantalla.

| Recurso | Estado |
|---|---|
| `earth-orbit.jpg` (1672×941, JPEG) | **Reutilizado sin cambios** como fondo. No hay asset de fondo nuevo |
| `global/icons/icon-cv.svg` | **Nuevo** (24×24, trazo 1.7, `currentColor`): documento con esquina doblada y dos líneas, para el enlace al CV |
| `global/icons/icon-github.svg`, `icon-linkedin.svg`, `icon-mail.svg` | Reutilizados |
| `global/branding/portfolio-signature.svg` | Reutilizado (esquina superior izquierda, como en todas las pantallas) |

Especificación de composición (código, no asset):
- Zona central: texto breve en la serif editorial cursiva de la portada, de menor peso que el nombre, y debajo los cuatro enlaces en fila centrados.
- Enlaces: ícono de 40–48 px con área de clic mínima de 48×48 px, monocromos en blanco cálido `#F3F3F0`, sin insignias ni fondos llamativos; hover con halo azul luminoso sutil (`#8BCFFF`), igual que la portada. Rótulo corto en monospace bajo cada ícono (CV, GitHub, LinkedIn, Correo) recomendado para accesibilidad.
- Los destinos siguen **deshabilitados** hasta tener valores reales (ver `DESIGN.md`).
- La navegación global inferior se mantiene, con el quinto nodo activo.

Por confirmar: el texto exacto (hoy "Más por venir…") y si en esta pantalla se ocultan los íconos pequeños de la esquina superior derecha para no duplicar los enlaces.

## Prompts de generación externa (assets pendientes)
Usar en una herramienta que acepte imagen de referencia. Adjuntar la referencia aprobada correspondiente. Los prompts van en inglés porque los modelos siguen mejor la instrucción.

**1. `mips-device-hero` — muñequera.** Adjuntar `Portfolio-MIPS.png`.
```
Use the attached image only as a reference for the wristband design, shape and proportions. Create ONE studio product render of this wristband alone, three-quarter view, standing upright as if worn (strap forming a natural closed curve), slightly tilted like the reference. White ergonomic body, flexible matte white silicone strap with a row of oval ventilation holes and a small keeper loop, compact integrated central module, small rounded-rectangle display, softly rounded corners, thin matte light-grey bezel (NOT chrome, NOT luxury metal), a small side button, subtle sensor details. The display is POWERED OFF: pure glossy black glass, only a faint soft reflection, NO interface, NO text, NO icons, NO numbers. Soft studio lighting from a large softbox upper-left, gentle rim light, matte surfaces. Background: perfectly flat uniform solid #333333, no floor, no shadow, no reflection, no gradient. No hand, no wrist, no logos, no brand marks, no extra objects. Not a smartwatch: compact, calm, clinical. Portrait 4:5, device filling about 80% of the height, centered, sharp focus, maximum resolution.
```
Ideal alternative: ask for a transparent PNG if the tool supports it. If not, deliver the flat-background image and the cutout is done here.

**2. `sage-hallway-background` — pasillo.** Adjuntar `Portfolio-SAGE.png`.
```
Use the attached image only as a reference for the architecture, materials, lighting and mood. Recreate the same luxury hallway as a CLEAN empty scene: remove every UI element, the side card, the top and bottom bars, all door numbers, icons and labels, and the logo on the far wall. One-point symmetrical perspective, camera at eye height (about 1.6 m), 24 mm lens equivalent. Walls in deep petrol blue and blue-black stone and wood panels, muted bronze door frames with an integrated warm 2700K LED strip around each frame, indirect warm cove lighting along the ceiling, beige travertine pilasters, dark polished stone floor with soft reflections. FOUR tall doors: two on the left wall and two on the right wall, each a plain smooth dark panel with NO handles text or signage; the nearest door on the right must be fully visible and unobstructed. The far wall is a large blank dark panel, completely empty in its center (a logo will be added later), flanked by two tall potted olive trees in dark planters. Calm, sober, contemplative, old-money restraint; no people, no text anywhere, no gold glitter, no neon, no sci-fi. 16:9, photorealistic, maximum resolution.
```
**2b. `sage-hallway-background-lit` (opcional).** Sobre la imagen 2, pedir: "Same image, same camera, same framing and same details; only turn the door-frame LED strips noticeably brighter and warmer. Change nothing else." Si la herramienta no mantiene el encuadre, se omite: el hover se resuelve en código con un resplandor sobre cada marco.

## Fondo de LEV-ICS: nodos rojos en código
`lev-ics-network-background.svg` **no incluye** los nodos rojos a propósito (son botones). Se dibujan en código sobre el mismo `viewBox`, con el SVG en línea:
```html
<svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
  <!-- contenido de lev-ics-network-background.svg (defs + red) -->
  <g class="lev-node" role="button" tabindex="0" aria-label="Resumen" transform="translate(330 540)">
    <circle r="26" fill="url(#gRed)"/>   <!-- halo -->
    <circle r="4.5" fill="#E5484D"/>     <!-- centro -->
    <circle r="22" fill="transparent"/>  <!-- área de clic -->
  </g>
  <!-- repetir en (817,757), (1139,297), (1397,595) -->
</svg>
```
`#gRed` ya está definido en el SVG de fondo. No usar el fondo como `<img>` ni `background-image` si los nodos van encima: las coordenadas dejarían de coincidir.

## Pendientes
| Asset | Motivo |
|---|---|
| `mips-logo.svg` | Falta el vector original |
| Estados (default/hover/focus/activo) de la medición, el nodo infectado y la puerta | Concepto definido; falta el mapeo y el detalle visual. Es código, no asset |
| Animación del fondo de LEV-ICS (pulsos, nodos que se activan) | Es código; el fondo estático ya está entregado |
| Variante vertical del pasillo de SAGE (móvil) | Decisión pendiente; ver sección SAGE |
| Texto final del Cierre y destinos reales de CV, GitHub, LinkedIn y correo | Definidos como concepto; faltan los valores reales |

## Retirados
`projects/mips/icons/mips-panel-{heart,chip,shield,bars}.svg`: los generé en la tanda anterior a partir de la primera referencia; la nueva especificación de paneles no lleva glifos, así que se eliminaron.

`projects/sage/images/sage-symbol.png` y `sage-logo.png` (103×89): sustituidos por los SVG del logo en alta resolución.
