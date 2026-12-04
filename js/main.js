/* ==========================================================
   main.js — Activación de plugins de jQuery
   Requisito: jQuery se carga ANTES que este archivo y que los
   plugins (ver el orden de los <script> en cada HTML).
   Todo se ejecuta dentro de $(document).ready().
   ========================================================== */

$(document).ready(function () {

  /* ---------- 1. bxSlider (portada: index.html) ----------
     Solo se activa si existe el slider en la página. */
  if ($('.sitio-slider').length) {
    $('.sitio-slider').bxSlider({
      auto: true,          // avanza solo
      pause: 4000,         // 4 segundos por imagen
      mode: 'fade',        // transición de desvanecido
      captions: true,      // muestra el atributo title como texto
      pager: true,         // puntitos de navegación
      adaptiveHeight: true // se adapta a la altura de cada imagen
    });
  }

  /* ---------- 2. SweetAlert2 (contacto.html) ----------
     Valida el formulario y muestra una alerta en vez de recargar. */
  $('#form-contacto').on('submit', function (e) {
    e.preventDefault();

    var nombre = $('#nombre').val().trim();
    var correo = $('#correo').val().trim();
    var mensaje = $('#mensaje').val().trim();

    if (nombre === '' || correo === '' || mensaje === '') {
      Swal.fire({
        icon: 'warning',
        title: 'Faltan datos',
        text: 'Completa tu nombre, correo y mensaje.',
        confirmButtonColor: '#d98e3f'
      });
      return;
    }

    Swal.fire({
      icon: 'success',
      title: '¡Gracias, ' + nombre + '!',
      text: 'Recibimos tu mensaje. Te responderemos a ' + correo + '.',
      confirmButtonColor: '#d98e3f'
    });

    this.reset(); // limpia el formulario
  });

});
