document.addEventListener("DOMContentLoaded", () => {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let cartCountEl = document.getElementById("cart-count");

    if (cartCountEl) {
        cartCountEl.innerText = cart.length;
    }

    window.addToCart = function (price) {
        let button = event.target;
        let card = button.closest(".card");
        let productName = card.querySelector("h3").innerText;

        cart.push({
            name: productName,
            price: price
        });

        localStorage.setItem("cart", JSON.stringify(cart));

        if (cartCountEl) {
            cartCountEl.innerText = cart.length;
        }
    };
});
