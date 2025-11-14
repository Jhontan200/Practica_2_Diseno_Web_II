$(document).ready(function() {
    function cambiarEstilos() {
        $(this).css({"color": "#553d04ff", "background-color": "#fae6b8ff", "font-family": "'Lucida Console', monospace", "border-radius": "5px"});
    }
    $("#titulo1").click(cambiarEstilos);

    $("#titulo2").click(cambiarEstilos);
});