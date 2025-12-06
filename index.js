$("h1").css("color", "purple");

$("input").keydown(function (event) {
  $("h1").text("Key pressed: " + event.key);
})

$("h1").slideUp().slideDown().animate({opacity: 0.5}, 1000);

$("button").on("click", function() {
  $("h1").slideToggle();
})