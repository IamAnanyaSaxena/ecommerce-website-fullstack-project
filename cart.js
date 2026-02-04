let cart = JSON.parse(localStorage.getItem("cart")) || [];
let cartItemsDiv = document.getElementById("cart-items");
let totalPrice = 0;

document.getElementById("item-count").innerText = cart.length;

if (cart.length === 0) {
    cartItemsDiv.innerHTML = "<p class='empty-cart'>Your cart is currently empty</p>";
} else {
    cart.forEach((item, index) => {

        if (typeof item === "number") {
            item = {
                name: "Unknown Product",
                price: item
            };
        }

        let itemDiv = document.createElement("div");
        itemDiv.className = "cart-item";

        itemDiv.innerHTML = `
            <div>
                <h4>${item.name}</h4>
                <p>₹${item.price}</p>
            </div>
            <button onclick="removeItem(${index})">✖</button>
        `;

        cartItemsDiv.appendChild(itemDiv);
        totalPrice += item.price;
    });
}

document.getElementById("total-price").innerText = totalPrice;

function removeItem(index) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    location.reload();
}
