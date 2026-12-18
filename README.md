# Café Lima

Sitio web de una cafetería y tostaduría de café peruano en Miraflores.
Evaluación integral del curso **Diseño y Desarrollo Web** (ISIL, NRC 4597, 2026-20).
Continúa el proyecto de la PA4, ahora maquetado por completo con **Bootstrap 5.3**.

Autora: Sofía Angelly Sullón Quispe ([@sofiasullon](https://github.com/sofiasullon)), entrega individual.

## Páginas

| Página | Qué tiene |
|---|---|
| `index.html` | Slider de portada (bxSlider), sellos de origen, cards destacadas |
| `nosotros.html` | Historia, recorrido del grano a la taza, galería (Magnific Popup) |
| `carta.html` | Tabs por categoría, tabla responsive, acordeón y modal |
| `contacto.html` | Formulario con validación de Bootstrap y alertas (SweetAlert2), horario y mapa |

Todas comparten la misma navbar responsive (menú hamburguesa) y el mismo pie de página.

## Bootstrap 5.3

- Cuadrícula: `container`, `row`, `col-12 col-sm-6 col-lg-*`, gutters `g-*`.
- Componentes: navbar, cards, nav-tabs, tabla responsive, acordeón, modal, formulario con validación, badges y list-group.
- Utilities: `mb-*`, `p-*`, `ms-auto`, `d-flex`, `align-items-*`, `text-md-end`, `d-none d-md-block`.
- El diseño propio está en `css/estilos.css`, que se carga después de Bootstrap y sobrescribe sus variables (`--bs-*`).

## Plugins de jQuery

jQuery 3.7.1 se carga una sola vez, antes que Bootstrap y que los plugins. Cada plugin se activa en `$(document).ready()` en su propio archivo comentado:

| Plugin | Página | Archivo | Para qué sirve |
|---|---|---|---|
| bxSlider 4.2.17 | Inicio | `js/slider.js` | Carrusel de fotos de la portada |
| Magnific Popup 1.1.0 | Nosotros | `js/galeria.js` | Abrir las fotos de la galería en grande |
| SweetAlert2 11 | Contacto | `js/contacto.js` | Avisos de error y confirmación del formulario |

## Ramas

| Rama | Contenido |
|---|---|
| `sofia-maquetacion-bootstrap` | Paso de todo el sitio a Bootstrap 5.3: navbar, grid, componentes y CSS nuevo |
| `sofia-plugins-jquery` | Los tres plugins, cada uno en su archivo JS |
| `sofia-ajustes-responsive` | Correcciones después de probar en celular y este README |

Cada rama se unió a `main` con `git merge --no-ff`.
Las ramas `portada`, `nosotros`, `carta` y `contacto` son de la PA4.

## Publicación

El sitio se publica en Netlify conectado a este repositorio (rama `main`, `index.html` en la raíz).

## Referencias

Bootstrap Team. (2024). *Bootstrap 5.3 documentation*. https://getbootstrap.com/docs/5.3/

OpenJS Foundation. (2023). *jQuery API documentation*. https://api.jquery.com/

Wandell, S. (2017). *bxSlider* (Versión 4.2.17) [Software]. https://bxslider.com/

Semenov, D. (2016). *Magnific Popup* (Versión 1.1.0) [Software]. https://dimsemenov.com/plugins/magnific-popup/

Onufriienko, L. (2024). *SweetAlert2* (Versión 11) [Software]. https://sweetalert2.github.io/

Unsplash. (s. f.). *Fotografías de café* [Imágenes]. https://unsplash.com/
