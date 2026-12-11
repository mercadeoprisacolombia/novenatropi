# Novena de Aguinaldos · Tropicana Bogotá

Libro digital interactivo de la Novena de Aguinaldos de **Tropicana Bogotá (102.9 FM)**:
oraciones, consideraciones de los nueve días, gozos, villancicos, recetas y la
radio en vivo, con efecto real de pasar páginas.

Es un sitio estático (HTML + CSS + JavaScript). No hay que compilar nada.

## Cómo verlo

Sirve la carpeta con cualquier servidor estático y abre `index.html`:

```bash
python3 -m http.server 8080
```

Luego abre <http://localhost:8080>. Para publicarlo basta con subir la carpeta
completa a cualquier hosting estático (Cloudflare Pages, Netlify, S3, etc.).

## Estructura

```
index.html              Estructura de la interfaz (libro, índice, reproductor)
content/novena.js       TODO el contenido editorial de la novena (editar aquí)
css/styles.css          Interfaz: escenario, barra lateral, reproductor, menú móvil
css/book.css            Diseño de las páginas del libro
js/pages.js             Motor que convierte el contenido en páginas y lo pagina
js/app.js               Libro, navegación, índice, memoria de lectura, compartir
js/radio.js             Reproductor de Tropicana Bogotá en vivo
assets/img/             Gráficos extraídos de la pieza impresa (telón, ornamentos, logos…)
assets/fonts/           Montserrat, Oswald y Anton (alojadas localmente)
assets/vendor/          StPageFlip 2.0.7 (efecto de pasar páginas, licencia MIT)
```

## Editar el contenido

Todo el texto está en `content/novena.js`, separado del diseño. Cada sección es
un objeto con un `id`, el nombre que aparece en el índice (`nav`), su grupo y
una lista de bloques (párrafos, estrofas, rúbricas, recetas…). El encabezado del
archivo documenta todos los tipos de bloque.

No hace falta preocuparse por el número de páginas: el motor mide los textos
con el tamaño real de la página de cada pantalla y los reparte automáticamente
(los párrafos largos continúan en la página siguiente, las estrofas cortas no
se parten, etc.). Agregar una sección nueva la añade también al índice.

## Funcionalidades

- Portada, apertura del libro y paso de páginas con StPageFlip (arrastre,
  gestos táctiles, botones y flechas del teclado).
- Escritorio: libro abierto a doble página, índice y radio en la barra derecha.
- Móvil: una página a lo ancho de la pantalla, menú desplegable con los nueve
  días primero y mini reproductor fijo abajo. En horizontal, el reproductor
  sube a la barra superior.
- Indicador de sección y página, barra de progreso y botón para volver a la portada.
- Memoria de lectura (LocalStorage): la portada ofrece "Continuar: Día X".
- Del 16 al 24 de diciembre (hora de Bogotá) se resalta el día que toca rezar.
- Enlaces directos por sección (`#dia-3`, `#gozos`…) y botón Compartir.
- Botones "Continúa con…" que siguen el orden de la novena.

## Radio en vivo

StreamWorldRadio publica la estación *Tropicana Bogotá (HJRX 102.9) Caracol
Radio* con el montaje `TROPICANA` de StreamTheWorld (Triton Digital)
(`playerservices.streamtheworld.com/m3u/TROPICANA.m3u` → `…/TROPICANA_SC`).
El reproductor usa el redireccionador HTTPS oficial de Triton, que entrega el
servidor disponible (MP3 128 kbps):

```
https://playerservices.streamtheworld.com/api/livestream-redirect/TROPICANA_SC
```

y, si falla, los montajes alternos `TROPICANA.mp3` y `TROPICANAAAC.aac` de la
misma emisora. El elemento de audio vive fuera del libro, así que la radio no se
reinicia al cambiar de página. Al pausar se corta la descarga (ahorra datos) y
al reanudar vuelve al punto en vivo. El control de volumen se oculta donde el
navegador no lo permite (iOS); allí se usan los botones del teléfono.

## Notas

- `assets/vendor/page-flip.browser.js` tiene dos ajustes pequeños, documentados
  al inicio del archivo: los botones de anterior/siguiente funcionan en modo de
  una página, y en ese modo basta arrastrar más allá del 40 % de la página para
  pasarla.
- Las piezas promocionales con tipografía de marca (*En Tropicana Bogotá…* y
  *Aguinaldos pa' mi gente*) se muestran como imagen, tal cual el impreso.
