
let logoutBtn = document.getElementById("logoutBtn");
let welcomeUser = document.getElementById("welcomeUser");
let loggedInUser = localStorage.getItem("loggedInUser");

let checkoutBtn = document.getElementById("checkoutBtn");

let cartItems = document.getElementById("cartItems");
let emptyCart = document.getElementById("emptyCart");
let orderSummary = document.getElementById("orderSummary");

let subtotalElement = document.getElementById("subtotal");
let deliveryFeeElement = document.getElementById("deliveryFee");
let totalElement = document.getElementById("total");


// Welcome User
if (loggedInUser) {
    welcomeUser.textContent = "Welcome, " + loggedInUser;
}
else {
    welcomeUser.textContent = "Welcome, Guest";
}


// Logout
logoutBtn.addEventListener("click", function() {
    localStorage.removeItem("loggedInUser");
    window.location.href = "landing.html";
});


// Retrieve Cart
let cart = JSON.parse(localStorage.getItem("cart")) || [];

let subtotal = 0;
let deliveryFee = 40;


// Check Empty Cart
if (cart.length === 0) {

    emptyCart.classList.remove("d-none");
    orderSummary.classList.add("d-none");

    checkoutBtn.disabled = true;

}
else {

    emptyCart.classList.add("d-none");
    orderSummary.classList.remove("d-none");

    // Display Cart Items
    cart.forEach(function(item, index) {

        // Main Card
        let cartItem = document.createElement("div");
        cartItem.classList.add("cart-card", "card");

        // Card Body
        let cardBody = document.createElement("div");
        cardBody.classList.add("card-body");

        // Item Name
        let itemName = document.createElement("h5");
        itemName.classList.add("item-name");
        itemName.textContent = item.name;

        // Item Price
        let itemPrice = document.createElement("p");
        itemPrice.classList.add("item-price");
        itemPrice.textContent = "₹" + item.price;

        // Item Quantity
        let itemQuantity = document.createElement("p");
        itemQuantity.classList.add("item-quantity");
        itemQuantity.textContent = "Quantity: " + item.quantity;

        // Item Total
        let itemTotal = document.createElement("h6");
        itemTotal.classList.add("item-total");

        itemTotal.textContent =
            "Item Total: ₹" + (item.price * item.quantity).toFixed(2);

        // Append Elements
        cardBody.appendChild(itemName);
        cardBody.appendChild(itemPrice);
        cardBody.appendChild(itemQuantity);
        cardBody.appendChild(itemTotal);

        cartItem.appendChild(cardBody);

        // IMPORTANT: Append inside cartItems
        cartItems.appendChild(cartItem);

        // Calculate Subtotal
        subtotal += Number(item.price) * Number(item.quantity);

    });


    // Calculate Final Total
    let total = subtotal + deliveryFee;


    // Display Summary
    subtotalElement.textContent = "₹" + subtotal.toFixed(2);

    deliveryFeeElement.textContent = "₹" + deliveryFee.toFixed(2);

    totalElement.textContent = "₹" + total.toFixed(2);

    checkoutBtn.disabled = false;

}


// Checkout
checkoutBtn.addEventListener("click", function() {

    if (loggedInUser) {

        window.location.href = "checkout.html";

    }
    else {

        alert("Please log in to proceed to checkout.");

        window.location.href = "login.html";

    }

});
