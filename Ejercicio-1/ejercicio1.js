$(document).ready(function () {
    var $caja = $("#caja-efectos");
    var $resultado = $("#resultado");
    var velocidad = 600;

    function efectoTerminado(nombreEfecto) {
        $resultado.text(`¡Efecto "${nombreEfecto}" completado!`);
    }

    $("#btn-show").click(function () {
        $caja.show(velocidad, function () {
            efectoTerminado("show");
        });
    });
    $("#btn-hide").click(function () {
        $caja.hide(velocidad, function () {
            efectoTerminado("hide");
        });
    });
    $("#btn-toggle").click(function () {
        $caja.toggle(velocidad, function () {
            efectoTerminado("toggle");
        });
    });

    $("#btn-fadeIn").click(function () {
        $caja.hide().fadeIn(velocidad, function () {
            efectoTerminado("fadeIn");
        });
    });
    $("#btn-fadeOut").click(function () {
        $caja.fadeOut(velocidad, function () {
            efectoTerminado("fadeOut");
        });
    });
    $("#btn-fadeToggle").click(function () {
        $caja.fadeToggle(velocidad, function () {
            efectoTerminado("fadeToggle");
        });
    });
    $("#btn-fadeTo").click(function () {
        $caja.fadeTo(velocidad, 0.3, function () { 
            efectoTerminado("fadeTo");
        });
    });

    $("#btn-slideDown").click(function () {
        $caja.hide().slideDown(velocidad, function () {
            efectoTerminado("slideDown");
        });
    });
    $("#btn-slideUp").click(function () {
        $caja.slideUp(velocidad, function () {
            efectoTerminado("slideUp");
        });
    });
    $("#btn-slideToggle").click(function () {
        $caja.slideToggle(velocidad, function () {
            efectoTerminado("slideToggle");
        });
    });

    $("#btn-animate").click(function () {
        $caja.stop(true, true).css({ left: '0px', width: '200px', opacity: '1', 'font-size': '1.2em' });
        $resultado.text("Animación .animate() iniciada...");
        $caja.animate({
            left: '+=150px',
            opacity: '0.3',
            width: '350px' 
        }, 1000)
            .animate({
                left: '-=150px',
                opacity: '1',
                'font-size': '2em'
            }, 1000, 'swing', function () {
                efectoTerminado("animate (Multidimensional)");
            });
    });

    $("#btn-stop").click(function () {
        $caja.stop(true, false);
        $resultado.text("¡Animación detenida con .stop()!");
    });
    $("#btn-reset").click(function () {
        $caja.stop(true, true)
            .css({
                width: '200px',
                height: '100px',
                opacity: '1',
                position: 'relative',
                left: '0px',
                display: 'block',
                'font-size': '1.2em'
            });
        $resultado.text("Caja reiniciada a su estado inicial.");
    });
});