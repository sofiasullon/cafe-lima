/* ==========================================================
   galeria.js — Plugin 2: Magnific Popup (nosotros.html)
   Función: al tocar una foto de la galería se abre en grande
   (lightbox) y se puede pasar a la siguiente con flechas,
   con el teclado o deslizando.
   Orden de carga en el HTML: jQuery -> Magnific Popup -> este archivo.
   ========================================================== */

$(document).ready(function () {

  $('.cl-galeria').magnificPopup({
    delegate: 'a',          // cada enlace <a> de la galería abre una foto
    type: 'image',          // el contenido es una imagen
    gallery: {
      enabled: true,        // flechas para pasar de una foto a otra
      tCounter: '%curr% de %total%'  // contador en español
    },
    image: {
      // uso el atributo title del enlace como pie de foto
      titleSrc: 'title',
      tError: 'No se pudo cargar la imagen.'
    },
    tClose: 'Cerrar (Esc)',
    tLoading: 'Cargando...',
    mainClass: 'mfp-fade',  // clase para el fondo del lightbox
    removalDelay: 200
  });

});
