$(document).ready(function() {

    $("#btn-ocultar").click(function() {
        $(".contenido-central li").hide("slow"); 
    });

    $("#btn-mostrar").click(function() {
        $(".contenido-central li").show("slow");
    });
});