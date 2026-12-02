# Tulip Land — Fase 3: Accesibilidad y adaptabilidad

Mejoras aplicadas sobre el sitio de la Fase 2.

## Accesibilidad (WCAG 2.2 AA)
- Contraste: el texto naranja (#FF6B00, 2.61:1) y fucsia (#E4007C, 4.18:1) sobre fondo claro
  no cumplían 4.5:1. Se usan variantes oscuras SOLO para texto: #B84A00 (4.78:1) y
  #C2006B (5.48:1). Los colores de marca se mantienen en fondos y bloques grandes.
- Jerarquía de encabezados sin saltos (h1 > h2 > h3) en las 4 páginas.
- Áreas táctiles de al menos 44 px en menú, botones, campos e idioma.
- Botones de idioma con `lang` y `aria-label`; el `<title>` también cambia de idioma.
- Etiquetas de formulario que conservan el asterisco al traducir.
- Símbolos decorativos ocultos a lectores de pantalla (`aria-hidden`).
- Favicon incluido; estilos en línea movidos al CSS.

## Diseño adaptable
- Flexbox como sistema de layout (header, hero, tarjetas, historia, contacto, pie).
- Media Queries: 860 px (tableta), 600 px (menú a fila propia), 480 px (móvil pequeño),
  1400 px (pantallas grandes), `prefers-reduced-motion` y `print`.
- Unidades relativas (rem, clamp) y `max-width: 100%` en imágenes.

## Validación
- html-validate (reglas recomendadas + a11y): 0 errores en las 4 páginas.
- Pendiente de registrar por el estudiante: Lighthouse y WAVE en el navegador.

---

# Fase 4: elementos dinámicos con JavaScript

- **Menú desplegable** (`js/menu.js`): submenú de "Visita" con `mouseover` / `mouseout`,
  botón con `aria-expanded` para teclado y táctil, cierre con Escape.
- **Slider de imágenes** (`js/slider.js`): avance automático con `setInterval` (5 s),
  botones anterior/siguiente, puntos, flechas del teclado y botón Pausar/Reanudar.
  Respeta `prefers-reduced-motion`.
- **Mensaje de bienvenida** (`js/saludo.js`): manipula el DOM según la hora del día y el idioma.
- `js/lang.js` ampliado: traduce `alt` y `aria-label` y emite el evento `tulipland:langchange`.
- Estilos en `css/fase4.css` (se carga después de `styles.css`).
