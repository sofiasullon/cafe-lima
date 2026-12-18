/* ==========================================================
   slider.js — Plugin 1: bxSlider (portada, index.html)
   Función: muestra las tres fotos de la portada como un
   carrusel que avanza solo, con desvanecido y puntos abajo.
   Orden de carga en el HTML: jQuery -> bxSlider -> este archivo.
   ========================================================== */

$(document).ready(function () {

  // Si la página no tiene slider (otras páginas), no hago nada.
  if ($('.cl-slider').length === 0) { return; }

  $('.cl-slider').bxSlider({
    mode: 'fade',          // las fotos se desvanecen en lugar de deslizarse
    auto: true,            // avanza solo
    pause: 5500,           // 5,5 segundos por foto: da tiempo de leer el texto
    speed: 700,            // duración de la transición en milisegundos
    autoHover: true,       // se detiene mientras el mouse está encima
    controls: false,       // sin flechas: en celular estorban sobre la foto
    pager: true,           // puntos (barritas) para saltar a una foto
    touchEnabled: true,    // se puede deslizar con el dedo en el celular
    adaptiveHeight: false  // todas las fotos tienen la misma altura (CSS)
  });

});
