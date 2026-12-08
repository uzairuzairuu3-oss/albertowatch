
// Welcome message
window.addEventListener("load", function() {
    console.log("Welcome to Alberto Watches!");
});

// Explore buttons
const buttons = document.querySelectorAll(".product button");

buttons.forEach(function(button) {
    button.addEventListener("click", function() {
        const product = button.parentElement;
        const name = product.querySelector("h3").textContent;
        const price = product.querySelector(".price").textContent;

        alert(
            "Welcome to Alberto Watches!\n\n" +
            "Product: " + name + "\n" +
            "Price: " + price
        );
    });
});

// Smooth navigation
document.querySelectorAll("nav a").forEach(function(link) {
    link.addEventListener("click", function() {
        console.log("Navigating to: " + link.textContent);
    });
});
