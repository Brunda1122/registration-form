$(document).ready(function () {
    $("#regForm").submit(function () {
        if ($("#name").val() == "" || $("#email").val() == "" || $("#mobile").val() == "") {
            alert("All fields are required!");
            return false;
        }
        return true;
    });
});