# DESIGN.md · Cinnamoroll, un santuario en las nubes

## Mundo

**Cielo de mediodía, luz perlada, coquette de domingo.** Un interior de nubes en el que todo está un poco húmedo de brillo: vidrio esmerilado, vichy azul, perlas, corazones celestes y luz cálida de ventana. El personaje es el sol del sistema; la interfaz se aparta y lo deja flotar.

La escena física: una tarde de domingo en una habitación celeste, con la ventana abierta y una brisa muy leve. Luz difusa, sin sombras duras. Por eso el tema es claro y el contraste no viene del negro sino de los azules profundos.

## Paleta

| Token | Valor | Uso |
| --- | --- | --- |
| `--sky-0` | `#fdfdff` | base perla, final del cielo |
| `--sky-1` | `#f4faff` | fondo general |
| `--sky-2` | `#e6f2ff` | cielo de referencia |
| `--sky-3` | `#d5eaff` | nubes/fondos de sección |
| `--sky-4` | `#b3d9ff` | acento bebé, checks |
| `--blue` | `#8ac5ef` | brillo, estrellas |
| `--blue-deep` | `#3e7ba7` | acentos fuertes |
| `--ink` | `#3b5873` | texto principal |
| `--ink-soft` | `#557089` | texto secundario |
| `--blush` | `#ffd1dc` | mejillas, calidez |
| `--blush-deep` | `#d98ca4` | acentos rosados |
| `--pearl` | `#fffdf8` | luz cálida |
| `--line` | `rgba(109,155,190,.22)` | divisores |

Estrategia de color: **Committed pastel**, con campos de cielo azul que ocupan la mayoría de la superficie y un único acento cálido (rosa) en mejillas, highlights y microdetalles.

## Tipografía

- **Quicksand** (400/500/600/700): cuerpo, UI, títulos de sección compactos. Redonda y limpia.
- **Caveat** (500/600/700): voz manuscrita. Titular del hero, acentos (`cozy`, `Aesthetic`, `cinnamon`), notas, firmas, milagros.

Reglas:
- El hero usa Caveat a gran escala para que el título sea un objeto, no un header.
- Los títulos de sección combinan Quicksand 600 con una palabra en Caveat, para que la página respire sin depender de script en todas partes.
- Tracking negativo solo en display Quicksand (`-0.035em`); Caveat se deja casi natural.
- Micro-labels: mayúsculas, 600/700, tracking amplio (`.14em`–`.16em`).
- Cuerpo: 0.88–1.04 rem, line-height 1.6–1.75, medida 32–48 ch.

## Texturas y materiales

- **Vichy**: `repeating-linear-gradient` en dos ejes con bandas blancas al 60% sobre azul, usada en cintas, tape, dial del reloj y textura del álbum.
- **Vidrio**: `rgba(255,255,255,.55–.9)` + `backdrop-filter: blur(20px) saturate(155%)` + borde blanco + highlight superior. Solo en bento, nav, bubble y contador.
- **Perlas**: radial-gradient blanco-azul, sin filtros; usadas en filas, collares y detalles de la nube.
- **Estrellas de 4 puntas**: SVG original con degradado; también clip-path para la lluvia.
- **Corazones de cristal**: SVG con degradado celeste, brillo blanco y máscara SVG en la lluvia. Es el único emblema decorativo; se eliminaron los lacitos y figuritas del Aesthetic.
- **Nubes**: silueta de elipses/css puffs; la nube grande es un SVG con contorno azul y relleno degradado.
- **Sombras**: siempre con offset y blur; tintadas de azul. Sin halos de color sin offset.

## Composición

- **Hero**: póster vertical. Script "Bienvenido a" + "las Nubes" enorme + personaje centrado en una nube. Nota de papel a la derecha. Nubes en capas con parallax. Min-height 100svh.
- **Bento**: 12 columnas. Fila 1: reloj 7 / música 5. Fila 2: nota 4 / nube 8. Cada tarjeta tiene una composición interior distinta (no cuatro cards iguales). En móvil: una columna.
- **Cinnamonroll Aesthetic :3**: escenario flotante en 3 profundidades con cinco stickers de Cinnamoroll. Filas superiores e inferiores + pieza central que ancla el conjunto. En <=880 px pasa a grid de 2 columnas con la primera pieza a todo el ancho.
- **Dale mimos a cinnamon**: altar centrado con Cinnamon sobre una plataforma de nube, contador arriba y burbuja de diálogo. Sin hint; el propio personaje es un botón grande. Mucho aire para que el clic sea el foco.
- **Footer**: cierre script, perlas, un único botón de volver al cielo y créditos honestos.

## Movimiento

- **Una entrada orquestada en el hero**: script → título → personaje → lede → CTAs → nota, con 60–120 ms de diferencia. No se animan padres y niños a la vez.
- **Levitar continuo**: personaje 7.6 s; nubes de fondo 75–125 s; mini nube 6.4 s; stickers 7–9 s con delays negativos. Nada está sincronizado.
- **Parallax del hero**: 7 decoraciones con profundidades distintas, lerp .075; la mascota rota ±5.6°. Solo puntero fino; se detiene si el ratón no se mueve.
- **Hover del Aesthetic**: gira a 0°, sube 7 px, escala 1.035, enciende un glow radial; el tilt 3D vive en un wrapper aparte para no pelear con la transición.
- **Mimos**: pop ring + boop de Cinnamon + lluvia de estrellas/corazones. Contador con bump. Hitos a 1, 10, 25, 50, 100; a los 50 se encienden más destellos.
- **Salida/config**: `is-paused` pausa animaciones de secciones fuera de pantalla; `prefers-reduced-motion` conserva la comprensión y elimina la flotación/parallax/3D.

## Componentes

- Botón primario: píldora blanca-azul, borde perla, texto azul profundo, hover lift 2 px, press .975.
- Botón ghost: vidrio hielo, borde blanco.
- Tarjeta de vidrio: radio 28 px, borde 1px blanco, doble sombra azul, backdrop blur.
- Play button: 45 px circular; al reproducir cambia a azul y muestra pausa. Controla el stream real de Lofi Girl desde la API de YouTube; el ecualizador solo se anima cuando la API está en estado *playing*.
- Chip/etiqueta: micro píldora blanca con texto azul; el tag **YouTube** enlaza al vídeo.
- Estados: hover, focus-visible, active, connecting, playing, paused y error de YouTube. Sin barra de duración: el stream es en directo.

## Accesibilidad

- Contraste texto secundario ≥4.5:1; textos grandes ≥3:1. 
- Focus ring azul profundo 2 px offset 4.
- Navegación íntegra por teclado; Cinnamon y cada sticker del Aesthetic son `<button>` reales.
- `aria-live` para el contador de mimos y la frase; `aria-pressed` y estado accesible para el play.
- `prefers-reduced-motion` y `prefers-reduced-transparency` atendidos.
- Sin hover-only information. En touch, cada sticker tiene un pulso de brillo al tocar.

## Provenance

- Personaje: GalleryPNG, arte de Cinnamoroll propiedad de Sanrio. Recortado/redimensionado localmente. Uso fan no comercial.
- Ilustración de la interfaz (estrellas, corazones, nubes, perlas): SVG original de este proyecto.
- Música: Lofi Girl / YouTube; el audio se sirve desde el embed oficial y no se rehostea.
- Tipografías: Google Fonts (Quicksand, Caveat), SIL OFL.
- Inspiración: carpeta `InspiracionCinnamonroll/`, solo análisis de paleta, textura y luz; ninguna imagen usada en el sitio.

## Finish

Este archivo describe el sistema construido, no un plan. Si se modifica la página, actualizar los tokens que cambien aquí.
