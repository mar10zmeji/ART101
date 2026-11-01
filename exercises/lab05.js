function askN(wha) {
    let uN = prompt("Guess 1-10?");

    if (uN == wha) {
        $("#output").html("your did it");
    }
    else {
        $("#output").html("WROOONNNG !");
    }
}

$("#gBtn").click(function () {
    askN(5);
});