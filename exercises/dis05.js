let kaya = {
    name: "kaya",
    age: 2
};


// TODO 1: write a function called describe that takes one parameter, outfit,
// and RETURNS a sentence about Kaya for that outfit:
//    "witch"    ->  kaya is casting evil spells on u...
//    "scarf"    ->  kaya is comfymaxxing<3
//    "harness"  ->  kaya is (pretending to be) ready for a walk!
//    "cone"     ->  kaya is in jail.
// (hint: use if / else if / else, use kaya.name instead of typing "kaya", and return the sentence)

function desc(outfit) {
    if (outfit == "witch") {
        return kaya.name + " is casting evil spells on you ......"
    }
    else if (outfit == "scarf") {
        return kaya.name + " comfymaxxing !!"
    }
    else if (outfit == "harness") {
        return kaya.name + " is ready for a walk"
    }
    else if (outfit == "cone") {
        return kaya.name + " go to jail ."
    }
}

// TODO 2: write a function called showKaya that takes one parameter called outfit, and:
//    1. changes the photo:
//         $("#kaya-photo").attr("src", "images/kaya-" + outfit + ".jpg");
//    2. puts the sentence from describe(outfit) into #status
//    (hint: use .html(), and put describe(outfit) inside the ( ))
function showK(outfit) {
    $("#kaya-photo").attr("src", "kaya-" + outfit + ".jpg");
    $("#status").html(desc(outfit))
}


// TODO 3: write ONE click handler for ALL the buttons with the class "outfit"
// that calls showKaya with the id of the button that was clicked
// (hint: this.id)
$(".outfit").click(function () {
    showK(this.id)
})


// TODO 4: call showKaya once, outside of any click, so the page starts on "scarf"
showK("scarf")


// STRETCH (done early?): make the "surprise me!" button show a random outfit
//    1. make an array:  let outfits = ["witch", "scarf", "harness", "cone"];
//    2. a random index:  Math.floor(Math.random() * outfits.length)
//    3. call showKaya with the outfit at that index
//    4. EXTRA: make it so the random outfit is different than the current outfit
//       hint: save the current outfit in a variable inside showKaya. if the random pick
//       matches it, move to the next index instead (and wrap back to 0 at the end!)
$("#surprise").click(function () {
    let fits = ['witch', 'scarf', 'harness', 'cone'];
    let ind = Math.floor(Math.random() * fits.length);
    if ($("#kaya-photo").attr("src") == "kaya-" + fits[ind] + ".jpg") {
        if (ind == 3) {
            showK(fits[0])
        }
        else {
            showK(fits[ind + 1]);
        }

    }
    else {
        showK(fits[ind]);
    }


})