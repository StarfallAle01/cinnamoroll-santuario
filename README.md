# Cinnamoroll · Un santuario en las nubes

Una experiencia visual one-page para bajar el ritmo: cielo pastel, vidrio perlado, vichy azul, nubes que flotan y una Cinnamon que se deja dar mimos.

**No es una tienda, no es un álbum personal y no es una página romántica.** Es un santuario fan-made para admirar la estética de Cinnamoroll.

---

## Ejecutar en local

### Opción A · el servidor incluido (recomendado)

Necesitas Node.js 18 o superior. Desde esta carpeta:

```bash
node serve.js
```

Abre **http://localhost:8080**.

Si el puerto está ocupado:

```bash
node serve.js 5173
```

### Opción B · abrir directamente

Haz doble clic en `index.html`. La página funciona en `file://` porque no usa módulos, fetch ni compilación. Para que el reproductor suene dentro de la tarjeta, usa el servidor: YouTube necesita un origen HTTP(S). Abierta en `file://`, la página se ve completa y el botón de play abre el stream en YouTube.

### Opción C · cualquier servidor estático

```bash
npx serve .
# o
python -m http.server 8080
```

---

## Estructura

```
cinnamoroll-santuario/
├── index.html
├── css/styles.css
├── js/main.js
├── serve.js
├── assets/img/
│   ├── hero-cinnamoroll.png
│   ├── album-face.png
│   ├── gallery-wink.png
│   ├── gallery-cinnamon.png
│   ├── gallery-balloons.png
│   ├── gallery-siesta.png
│   └── gallery-drink.png
├── PRODUCT.md
├── DESIGN.md
└── .impeccable/design.json
```

No hay build step ni dependencias de npm. Todo el movimiento usa CSS, la Web Animations API e IntersectionObserver; **no fue necesario GSAP**. La única pieza de terceros es la API oficial de YouTube, que se carga solo cuando la tarjeta de música se acerca al viewport.

---

## Qué se puede hacer

- **Hero**: Cinnamoroll levita sobre una nube; estrellas, corazones de cristal, perlas y la nota de la esquina reaccionan al cursor con parallax y una inclinación 3D suave.
- **El rincón cozy**
  - Reloj local con fecha en español y dial analógico.
  - `lofi hip hop radio` de **Lofi Girl**: reproductor real a través de YouTube. Play/pausa, ecualizador y estado honesto; el tag **YouTube** abre el vídeo original.
  - Nota con cuatro frases que rota con el botón **otra frase**.
  - Nube de bolsillo que hace llover estrellas y corazones.
- **Cinnamonroll Aesthetic :3**: cinco stickers de Cinnamoroll con etiquetas escritas a mano. En escritorio, hover con giro + glow + tilt 3D. En táctil, cada sticker es un botón que responde al toque y al teclado.
- **Dale mimos a cinnamon**: cada clic hace pop, mueve a Cinnamon, suelta estrellas y suma al contador. Los hitos de **1, 10, 25, 50 y 100** mimos se anuncian en una región `aria-live`.
- **Accesibilidad**: navegación por teclado (Enter/Espacio sobre Cinnamon), focus visible, textos alternativos, contador anunciado y controles de música con `aria-pressed`.
- **Movimiento reducido**: `prefers-reduced-motion` conserva el estado final, elimina flotación/parallax/3D y cambia la lluvia por un destello de opacidad.
- **Transparencia reducida**: las superficies de vidrio pasan a fondo sólido.

---

## Decisiones técnicas

- **Responsive**: el layout de escritorio se simplifica a una columna en tablet/móvil. Por debajo de 880 px se apagan el tilt 3D y las animaciones del Aesthetic; la lluvia baja de intensidad y cantidad.
- **Rendimiento**:
  - Solo se animan `transform` y `opacity`; no se animan layout, `filter` ni `backdrop-filter`.
  - Las secciones fuera de pantalla pausan sus lopps decorativos (`animation-play-state: paused`).
  - La lluvia tiene un tope de nodos (42 en escritorio, 26 en móvil) y se limpia al terminar o al ocultar la pestaña.
  - El parallax del hero solo se activa con puntero fino y no corre en bucle si el ratón no se mueve.
  - Medición local en Chromium headless: 60 fps en reposo y con un clic; ~58,5 fps en la prueba sintética de 18 clics rápidos con 42 estrellas activas.
- **Música real desde YouTube**: la tarjeta de música controla el reproductor oficial de YouTube mediante su IFrame Player API. El audio lo sirve YouTube; la página no descarga ni aloja la canción. El stream de Lofi Girl es en directo, así que no hay una duración fija ni barra de progreso ficticia. Requiere internet y un servidor HTTP(S), y el primer clic es obligatorio por las políticas de autoplay. Si el embed no está disponible, el botón de play abre el vídeo en YouTube.
- **Privacidad del embed**: YouTube se carga solo cuando la tarjeta musical entra en el viewport. El reproductor oculto es 1×1 y el vídeo completo queda a un clic en el tag **YouTube**.
- **Imágenes locales y optimizadas**: se descargaron, recortaron y redujeron para evitar hotlinks que se rompan. Tienen `width`/`height`, `loading="lazy"` (excepto el hero) y `fetchpriority="high"` en el hero.

### Verificación realizada

- Playwright / Chromium: 1440×900, 1024×768, 768×1024, 390×844, 360×800 y 320×700.
- 0 scroll horizontal, sin errores propios de JavaScript, todas las imágenes locales cargan. YouTube puede emitir warnings de terceros.
- axe-core (WCAG 2 A/AA): 0 violaciones.
- Controles probados: reloj, play/pausa real de la API de YouTube, cambio de frase, lluvia de estrellas, clics de Cinnamon, hover/tilt del Aesthetic y botones de sticker accesibles por teclado.
- `prefers-reduced-motion`, `prefers-reduced-transparency` y foco por teclado revisados.
- `file://` (con fallback de YouTube en pestaña nueva) y el servidor local incluido probados.

---

## Créditos y licencias

**Cinnamoroll y todos sus personajes son propiedad de Sanrio.** Esta es una página fan sin fines comerciales ni afiliación oficial.

### Imágenes de personaje

Todas se descargaron de **GalleryPNG**, se recortaron y optimizaron localmente:

- Hero · [Sanrio Cinnamoroll Png Picture](https://gallerypng.com/wp-content/uploads/2024/11/Sanrio-Cinnamoroll-Png-Picture.png)
- `album-face.png` · detalle recortado del hero
- `gallery-wink.png` · [Hello Kitty Cinnamoroll Png Photo](https://gallerypng.com/wp-content/uploads/2024/11/Hello-Kitty-Cinnamoroll-Png-Photo.png)
- `gallery-cinnamon.png` · [Cute Cinnamoroll Png image](https://gallerypng.com/wp-content/uploads/2024/11/Cute-Cinnamoroll-Png-image.png)
- `gallery-balloons.png` · [Cinnamoroll Png HD Photo](https://gallerypng.com/wp-content/uploads/2024/11/Cinnamoroll-Png-HD-Photo.png)
- `gallery-siesta.png` · [Transparent Cinnamoroll Png Image](https://gallerypng.com/wp-content/uploads/2024/11/Transparent-Cinnamoroll-Png-Image.png)
- `gallery-drink.png` · [Kawaii Cinnamoroll Png Image](https://gallerypng.com/wp-content/uploads/2024/11/Kawaii-Cinnamoroll-Png-Image.png)

Los archivos de origen son arte fan/oficial de Sanrio distribuido por GalleryPNG; úsalos solo en contextos no comerciales que respeten los derechos de Sanrio.

### Todo lo demás es original

- SVGs de estrellas de cuatro puntas, corazones de cristal, nubes y perlas.
- Texturas de vichy con `repeating-linear-gradient`.
- Composición, copy en español y sistema de movimiento.

### Música

- [lofi hip hop radio](https://www.youtube.com/live/rFZHOHl-L8A) de [Lofi Girl](https://www.youtube.com/@LofiGirl) en YouTube.
- El audio se reproduce desde el reproductor oficial de YouTube; todos los derechos de la música y el vídeo pertenecen a Lofi Girl y sus autores. Esta página solo enlaza y controla el embed público.

### Tipografías

- [Quicksand](https://fonts.google.com/specimen/Quicksand) para UI y cuerpo.
- [Caveat](https://fonts.google.com/specimen/Caveat) para script.
- Servidas por Google Fonts (SIL Open Font License), con fallbacks locales.

### Inspiración

Las imágenes de `InspiracionCinnamonroll/` se usaron **solo como referencia de paleta, textura e iluminación**. Ninguna aparece en la página.
