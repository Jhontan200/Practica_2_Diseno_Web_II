$(document).ready(function() {
    var $enlaces = $(".enlace-ejemplo");
    var $volver =$(".volver-btn");

    var colorOriginal = '#f9fffc';
    var colorHover = '#245742ff'; 

    $enlaces.mouseenter(function() {
        $(this).css("background-color", colorHover);
        $(this).css("color", "#FFFFFF");
    });
    $enlaces.mouseleave(function() {
        $(this).css("background-color", colorOriginal);
        $(this).css("color", "#43A37B"); 
    });

    $volver.mouseenter(function(){
        $(this).css("background-color", colorHover);
        $(this).css("color", "#FFFFFF");
    })
    $volver.mouseleave(function(){
        $(this).css("background-color", colorOriginal);
        $(this).css("color", "#43A37B");
    })
});