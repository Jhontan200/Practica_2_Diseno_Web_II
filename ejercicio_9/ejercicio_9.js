$(document).ready(function () {

    var camposDeTexto = $("input:text");

    var claseActiva = "input-activo";

    camposDeTexto.focus(function () {

        $(this).addClass(claseActiva);

        $(this).prev('label').css('color', '#e74c3c');
    });

    camposDeTexto.blur(function () {

        $(this).removeClass(claseActiva);

        $(this).prev('label').css('color', '#333');
    });

});