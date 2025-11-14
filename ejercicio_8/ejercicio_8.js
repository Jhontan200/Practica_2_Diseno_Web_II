$(document).ready(function () {

    var contenedorFormularioPrincipal = $("#contenedor-formulario");
    var botonCrear = $("#btn-crear-formulario");
    var botonMostrar = $("#btn-mostrar-html");
    var contenedorCodigo = $("#codigo-html");
    var botonCopiar = $("#btn-copiar");
    var contenedorCodigoWrapper = $("#contenedor-codigo");
    var formularioCreado = null;

    function resaltarSintaxis(html) {
        let codigo = html
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");

        codigo = codigo.replace(/&lt;(\/?)([a-zA-Z][a-zA-Z0-9\-]*)/g,
            '<span class="bracket">&lt;$1</span><span class="tag-name">$2</span>'
        );

        codigo = codigo.replace(/([a-zA-Z\-]+)=&quot;([^&]*)&quot;/g,
            '<span class="attr-name">$1</span>=&quot;<span class="attr-value">$2</span>&quot;'
        );

        codigo = codigo.replace(/&gt;/g, '<span class="bracket">&gt;</span>');

        codigo = codigo.replace(/(&gt;)([^&<]+)(?=&lt;|$)/g,
            '$1<span class="text-node">$2</span>'
        );

        return codigo;
    }

    botonCrear.click(function () {

        var estructuraFormulario =
            '<form id="formulario-dinamico">\n' +
            '\t<div class="login-header">\n' +
            '\t\t<img src="../imagenes/login.webp" alt="Logo de Usuario/Login">\n' +
            '\t\t<h3>Iniciar Sesión</h3>\n' +
            '\t</div>\n' +
            '\t<div>\n' +
            '\t\t<label for="usuario">Nombre de Usuario:</label>\n' +
            '\t\t<input type="text" id="usuario" name="usuario" placeholder="Ingrese su usuario">\n' +
            '\t</div>\n' +
            '\t<div class="password-wrapper">\n' +
            '\t\t<label for="clave">Clave:</label>\n' +
            '\t\t<input type="password" id="clave" name="clave" placeholder="Ingrese su contraseña">\n' +
            '\t\t<span class="toggle-password"><i class="fa fa-eye"></i></span>\n' +
            '\t</div>\n' +
            '\t<div id="mensaje-error" class="error-message" style="display:none;"></div>\n' + // Nuevo contenedor de error
            '\t<button type="submit">Acceder</button>\n' +
            '</form>';

        $(".instruccion").fadeOut(300, function () { $(this).remove(); });

        contenedorFormularioPrincipal.empty().append(estructuraFormulario).slideDown(600, function () {
            formularioCreado = $("#formulario-dinamico");

            $(".toggle-password").on("click", function () {
                var $input = $("#clave");
                var $icono = $(this).find("i");

                if ($input.attr("type") === "password") {
                    $input.attr("type", "text");
                    $icono.removeClass("fa-eye").addClass("fa-eye-slash");
                } else {
                    $input.attr("type", "password");
                    $icono.removeClass("fa-eye-slash").addClass("fa-eye");
                }
            });

            formularioCreado.on("submit", function (e) {
                e.preventDefault();

                var $usuarioInput = $("#usuario");
                var $claveInput = $("#clave");
                var $errorBox = $("#mensaje-error");
                var usuario = $usuarioInput.val().trim();
                var clave = $claveInput.val();
                var mensajes = [];
                var error = false;

                $usuarioInput.removeClass("input-error");
                $claveInput.removeClass("input-error");
                $errorBox.slideUp(300).empty();

                if (usuario === "") {
                    $usuarioInput.addClass("input-error");
                    mensajes.push("<li>El campo <strong>Nombre de Usuario</strong> es obligatorio.</li>");
                    error = true;
                }

                if (clave === "") {
                    $claveInput.addClass("input-error");
                    mensajes.push("<li>El campo <strong>Clave</strong> es obligatorio.</li>");
                    error = true;
                }

                if (error) {
                    $errorBox.html('<strong>Debe completar los siguientes campos:</strong><ul>' + mensajes.join('') + '</ul>').slideDown(300);
                    return;
                }

                $errorBox.slideUp(300);
                alert("Inicio de sesión correcto!\n\nBienvenido, " + usuario + "!");

                $usuarioInput.val("");
                $claveInput.val("");
                $claveInput.attr("type", "password");
                $(".toggle-password i").removeClass("fa-eye-slash").addClass("fa-eye");
            });

            botonCrear.prop("disabled", true);
            botonMostrar.prop("disabled", false);
        });
    });

    botonMostrar.click(function () {
        if (formularioCreado && formularioCreado.length > 0) {
            var htmlOriginal = formularioCreado.prop('outerHTML');
            var htmlResaltado = resaltarSintaxis(htmlOriginal);
            contenedorCodigo.html(htmlResaltado);
            contenedorCodigoWrapper.fadeIn(600);
        } else {
            contenedorCodigoWrapper.fadeIn(300);
            contenedorCodigo.text("Primero crea el formulario.");
        }
    });

    botonCopiar.click(function () {
        if (!formularioCreado) { alert("Primero crea el formulario."); return; }

        var codigoLimpio = formularioCreado.prop('outerHTML');
        var $temp = $("<textarea>").val(codigoLimpio).css({ position: "fixed", opacity: 0 }).appendTo("body").select();
        document.execCommand("copy");
        $temp.remove();

        var original = botonCopiar.html();
        botonCopiar.html('Copiado!').css("background-color", "#27ae60");
        setTimeout(() => botonCopiar.html(original).css("background-color", "#3498db"), 1500);
    });

});