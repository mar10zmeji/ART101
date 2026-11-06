follow = false;

$("#creature").click(function () {
    $(this).toggleClass("transformed");
    $("#status").text("it has . transformed");
});

$("#creature").hover(
    function () {
        $("#thought").stop(true, true).slideDown(300);
        $("#status").text("it thinks ...");
    },
    function () {
        $("#thought").stop(true, true).slideUp(300);
        $("#status").text("it stopped thinking ...");
    }
);

$(document).keydown(function (event) {
    if (event.key === " " || event.code === "Space") {
        event.preventDefault();
        follow = !follow;
        $("#creature").toggleClass("following");
        if (follow === true) {
            $("#status").text("The creature is following your cursor.");
        } else {
            $("#status").text("The creature stopped following you.");
        }

    }
    $(document).mousemove(function (event) {
        if (follow === true) {
            $("#creature").css({
                left: event.pageX - $("#scene").offset().left + 30,
                top: event.pageY - $("#scene").offset().top + 30
            });
        }

    });
});