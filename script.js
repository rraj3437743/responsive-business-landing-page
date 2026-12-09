document.addEventListener("DOMContentLoaded", function() {

    console.log("Welcome to BrightPath Business!");

    const buttons = document.querySelectorAll(".btn");

    buttons.forEach(function(button) {
        button.addEventListener("click", function() {
            console.log("Button clicked!");
        });
    });

});
