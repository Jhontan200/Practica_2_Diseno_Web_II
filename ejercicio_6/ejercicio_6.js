$(document).ready(function () {

    var lenguajesOO = ["#java", "#csharp", "#python", "#ruby", "#js", "#cpp", "#swift"];
    var botonResaltar = $("#btn-resaltar");
    var lenguajesNoOO = $("#php, #c, #go");

    for (var i = 0; i < lenguajesOO.length; i++) {
        var id = lenguajesOO[i];
        $(id).addClass("orientado-objetos");
    }

    botonResaltar.click(function () {

        var botonActual = $(this);

        botonActual.attr("disabled", true);

        var elementosOO = $(".orientado-objetos");

        elementosOO

            .css({
                "font-weight": "bold",
                "color": "#184e0dff",
                "border": "1px solid #0056b355",
                "background-color": "#cff1b4ff",
                "border-color": "#1cff07ff"
            })

            .fadeTo(800, 1)

            .promise().done(function () {
                botonActual.text("Lenguajes Orientados a Objetos Resaltados");
            });

        lenguajesNoOO.fadeTo(800, 0.3);
    });

});