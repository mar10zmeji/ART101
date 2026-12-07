let envTitle = "The Forest";
let envElements = ["rocks", "trees", "water", "you."];
let coun = 0;

$("#btn1").click(function () {
    coun += 1;
    $("#envOut").after("<img src='imgs/ender.png' class='endman' id='end" + coun + "'>");
});

$("#btn2").click(function () {
    let mainEntity = {
        name: "Enderman",
        type: "hostile",
        mood: "moody",
        isMoving: true,
        favElement: envElements[coun - 1]
    };
      if (coun <= envElements.length){
         $("#envIn").after("<p>This is anomaly #" + coun + ", an " + mainEntity.name + " and it's interested in " + mainEntity.favElement);
    }
    else {
         $("#envIn").after("<p>This is anomaly #" + coun + ", an " + mainEntity.name + " and it's interested in nothing particular.")
    }
});

function changeT(inp) {

    if (inp == "day" || inp == "Day") {
        $("body").css("background-image", "image-set('imgs/env4Day.png')");
    }
    else if (inp == "night" || inp == "Night") {
        $("body").css("background-image", "image-set('imgs/env4Night.png')");
    }
    else if (inp == "sunset" || inp == "Sunset") {
        $("body").css("background-image", "image-set('imgs/env4Sunset.png')");

    }
    else {
        alert("not a valid time...");
    }

};

$("#day").click(function () {
    let an = prompt("What time?");
    changeT(an)
})

let inv = false;

$(".endman").hover(
    function () {
        console.log("hey");
        if (inv == false) {
            $("#warning").toggleClass("invisible")
            inv = !inv
        }

    },
    function () {
        if (inv == true) {
            $("#warning").toggleClass("invisible")
            inv = !inv
        }
    }
);

$(".endman").on("click", function () {
    let thi = $(this)
    thi.attr("src", "imgs/angry-enderman.webp");
    setTimeout(function () {
        thi.attr("src", "imgs/ender.png");
    }, 1500)
});