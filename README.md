# Café Lima — PA4 Diseño y Desarrollo Web (NRC 4597)

Sitio web de una cafetería de especialidad en Lima.

## Estructura

```
/
├── index.html      → Portada (plugin jQuery bxSlider)
├── nosotros.html   → Historia y video enlazado de YouTube
├── carta.html      → Página maquetada con Bootstrap 5.3 (cards, tabla, botones, accordion)
├── contacto.html   → Formulario con plugin SweetAlert2
├── css/
│   ├── estilos.css → CSS propio de todo el sitio
│   └── carta.css   → Correcciones para la página con Bootstrap
├── js/
│   └── main.js     → Activa los plugins dentro de $(document).ready()
└── img/            → Imágenes livianas (JPG < 20 KB)
```

## Ramas

| Rama | Contenido | Responsable |
|---|---|---|
| `portada` | index.html, css/estilos.css, js/main.js (bxSlider), img/ | Integrante 1 |
| `nosotros` | nosotros.html | Integrante 2 |
| `carta` | carta.html, css/carta.css (Bootstrap) | Integrante 3 |
| `contacto` | contacto.html, SweetAlert2 en js/main.js | Integrante 4 |

## Referencias

Bootstrap Team. (2024). *Bootstrap 5.3 documentation*. https://getbootstrap.com/docs/5.3/

OpenJS Foundation. (2023). *jQuery API documentation*. https://api.jquery.com/

Wandell, S. (2017). *bxSlider: The responsive jQuery content slider* (Versión 4.2.17) [Software]. https://bxslider.com/

Onufriienko, L. (2024). *SweetAlert2* (Versión 11) [Software]. https://sweetalert2.github.io/

Netlify. (2024). *Netlify docs: Get started*. https://docs.netlify.com/

GitHub. (2024). *GitHub Docs: Branches*. https://docs.github.com/
