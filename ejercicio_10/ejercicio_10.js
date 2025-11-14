$(document).ready(function () {

    var campoTexto = $("#campo-texto");
    var contadorRestante = $("#caracteres-restantes");
    var limiteMaximo = 100;

    campoTexto.attr('maxlength', limiteMaximo);

    contadorRestante.text(limiteMaximo);

    campoTexto.on('input keyup', function () {
        var longitudActual = $(this).val().length;
        var restantes = limiteMaximo - longitudActual;

        contadorRestante.text(restantes);

        if (restantes <= 15) {
            contadorRestante.addClass('alerta');
            contadorRestante.removeClass('ok');
        } else {
            contadorRestante.removeClass('alerta');
            contadorRestante.addClass('ok');
        }
    });

    campoTexto.trigger('keyup');

});