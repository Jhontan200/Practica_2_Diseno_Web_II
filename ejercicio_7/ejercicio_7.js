$(document).ready(function () {
    var botonesClase = $(".contenedor-parrafo button:not(.btn-normalizar)");
    var botonesNormalizar = $(".btn-normalizar");
    var clasesEstilo = "estilo-a estilo-b estilo-c";

    botonesClase.click(function () {
        var botonActual = $(this);
        var contenedorParrafo = botonActual.parent().parent();

        contenedorParrafo.removeClass(clasesEstilo);

        var claseAAsociar = botonActual.data("clase");

        contenedorParrafo.addClass(claseAAsociar);
    });

    botonesNormalizar.click(function () {
        var botonActual = $(this);
        var contenedorParrafo = botonActual.parent().parent();

        contenedorParrafo.removeClass(clasesEstilo);
    });
});