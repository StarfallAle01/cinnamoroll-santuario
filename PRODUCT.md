# PRODUCT.md · Cinnamoroll, un santuario en las nubes

**Tipo de superficie:** Experience. One-page visual e interactiva, no transaccional.
**Modo:** Experiencia inmersiva con un primer viewport de tipo Persuade (invita a entrar), pero el objetivo es admirar y jugar, no comprar.

## Qué es

Un santuario virtual fan-made dedicado a la estética de Cinnamoroll: cielo azul bebé, nubes esponjosas, corazones celestes, vichy, vidrio perlado y luz suave. La página está hecha para mirarse despacio y para interactuar con cositas pequeñas.

## Para quién

- Fans de Cinnamoroll y de la estética kawaii / coquette / dreamy.
- Personas que quieren una pausa visual de dos o tres minutos.
- No requiere contexto previo; todo se entiende desde el primer viewport.

## Job del visitante

Entrar, bajar el ritmo, explorar cuatro estaciones visuales y dejar que Cinnamon reciba mimos. No hay conversión, formulario, checkout ni cuenta.

## Alcance

1. **Hero / El cielo**: Cinnamoroll levitando, nubes lentas, parallax de estrellas y corazones, título script.
2. **El rincón cozy**: bento de vidrio con reloj, radio real de Lofi Girl vía YouTube, nota motivacional rotativa y nube que hace llover estrellas.
3. **Cinnamonroll Aesthetic :3**: galería flotante de cinco stickers de Cinnamoroll con hover/tap glow y tilt 3D (desactivado en táctil).
4. **Dale mimos a cinnamon**: Cinnamon como botón central, contador, pop visual, lluvia de corazones/estrellas y pequeños hitos.
5. **Cierre**: footer script, créditos, aviso de fan project.

## No-goals

- No es una tienda.
- No es un álbum de fotos personales.
- No es una página romántica, ni un chat, ni una app de productividad real.
- No hay cuentas, analítica ni recolección de datos. La música se sirve desde el embed oficial de YouTube, que puede usar sus propias cookies y mostrar anuncios.
- No se descarga ni se rehostea el audio.
- No se usan las imágenes de la carpeta de inspiración dentro del sitio.

## Verdad del contenido

- Copy, frases y microcopy escritos para esta pieza.
- Reloj y fecha reales del navegador (es-ES).
- Reproductor real: `lofi hip hop radio` de Lofi Girl, a través de la API oficial de YouTube. El tag **YouTube** abre el vídeo original.
- Contador de mimos de sesión; no persiste al recargar.
- Imágenes locales de Cinnamoroll con crédito a GalleryPNG; personaje propiedad de Sanrio. Fan-made, sin fines comerciales.

## Assumptions (brief explícito + ejecución)

- Se permitía buscar imágenes reales; se descargaron, recortaron y optimizaron en local para que no dependan de hotlinks.
- Se permite GSAP, pero no fue necesario: CSS + WAAPI + IntersectionObserver cubren toda la experiencia con menos peso.
- El reproductor usa el stream público de Lofi Girl. Necesita internet, un servidor HTTP(S) y un primer clic; si el embed falla, el botón de play abre YouTube.
- El idioma de la interfaz es español rioplatense neutro, con guiños en inglés donde el brief los pidió (`study plan, do your best`, `Cinnamonroll Aesthetic :3`).

## Criterio de éxito

- En el primer viewport se reconoce al personaje, el tono de cielo y la promesa de "santuario lento" sin leer nada más.
- Cada interacción tiene feedback inmediato, suave y reversible.
- Se siente igual de cuidado en 360 px que en 1920 px.
- No hay errores de consola, scroll horizontal, texto recortado ni hover-only information.
- La página se disfruta con teclado y con reduced motion; la música de YouTube se activa solo si el visitante la pide.
