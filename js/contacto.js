/* ==========================================================
   contacto.js — Plugin 3: SweetAlert2 (contacto.html)
   Función: valida el formulario con las clases de Bootstrap y,
   en vez del alert() del navegador, muestra una ventana de
   confirmación o de error con SweetAlert2.
   Orden de carga en el HTML: jQuery -> SweetAlert2 -> este archivo.
   ========================================================== */

$(document).ready(function () {

  var $form = $('#form-contacto');
  if ($form.length === 0) { return; }

  // Si el motivo NO es la cata, el campo "personas" no se usa.
  $('#motivo').on('change', function () {
    var esCata = $(this).val() === 'Reservar la cata del sábado';
    $('#personas').prop('disabled', !esCata);
  }).trigger('change');

  $form.on('submit', function (evento) {
    evento.preventDefault(); // no recargo la página

    // checkValidity() revisa los atributos required, type="email", min, max...
    var formulario = this;
    $form.addClass('was-validated'); // Bootstrap pinta en rojo/verde cada campo

    if (!formulario.checkValidity()) {
      Swal.fire({
        icon: 'warning',
        title: 'Falta completar',
        text: 'Revisa los campos marcados en rojo.',
        confirmButtonText: 'Revisar',
        confirmButtonColor: '#a3192e',
        iconColor: '#c9a878'
      });
      return;
    }

    var nombre = $.trim($('#nombre').val());
    var motivo = $('#motivo').val();
    var texto = 'Te responderemos a ' + $.trim($('#correo').val()) + ' en menos de 24 horas.';

    if (motivo === 'Reservar la cata del sábado') {
      texto = 'Separamos ' + $('#personas').val() + ' lugar(es) para la cata del sábado a las 11:00. ' + texto;
    }

    Swal.fire({
      icon: 'success',
      title: 'Mensaje enviado, ' + nombre,
      text: texto,
      confirmButtonText: 'Listo',
      confirmButtonColor: '#a3192e',
        iconColor: '#2f4a35'
    });

    // Limpio el formulario y quito los colores de validación
    formulario.reset();
    $form.removeClass('was-validated');
    $('#motivo').trigger('change');
  });

});
