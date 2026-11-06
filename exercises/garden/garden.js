$("addBtn").click(function(){
    let label = $("#itemL").val().trim();
    if (label == "") {
        $("#message").text("say creature name")
    }
    else {
        let item = $("<li></li>");
        item.text(label);

        $("#items").append(item);
        $("#itemL").val("");
        $("#itemL").focus();
        $("#message").text("");

    }
});