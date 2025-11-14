$(document).ready(function() {
    var $lista = $("#lista-manipulacion");
    
    var listaOriginal = `
        <li class="item-par">Compatibilidad</li>
        <li class="item-impar">Rapidez</li>
        <li class="item-par">Flexibilidad</li>
        <li class="item-impar">Animaciones</li>`;

    $("#btn-append").click(function() {
        $lista.append('<li class="item-par">Selectores (¡Añadido al Final!)</li>');
    });
    $("#btn-prepend").click(function() {
        $lista.prepend('<li class="item-impar">Simplicidad (¡Añadido al Inicio!)</li>');
    });

    $("#btn-remove").click(function() {
        $lista.find(".item-impar").remove(); 
    });
    $("#btn-clone").click(function() {
        $lista.find("li").eq(1).clone(true).insertAfter($lista.find("li").eq(1));
    });

    $("#btn-html").click(function() {
        $lista.html('<li class="item-reem">¡CONTENIDO REEMPLAZADO!</li>');
    });

    $("#btn-reset").click(function() {
        $lista.html(listaOriginal);
    });
});