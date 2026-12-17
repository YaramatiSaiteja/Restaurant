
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

let deliveryFee = 40;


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


// Display Cart
function displayCart() {

    cartItems.innerHTML = "";

    let subtotal = 0;

    // Check Empty Cart
    if (cart.length === 0) {

        emptyCart.classList.remove("d-none");
        orderSummary.classList.add("d-none");

        checkoutBtn.disabled = true;

        return;
    }

    emptyCart.classList.add("d-none");
    orderSummary.classList.remove("d-none");


    // Display Cart Items
    cart.forEach(function(item, index) {

        let cartItem = document.createElement("div");
        cartItem.classList.add("cart-item-card");

        let itemName = document.createElement("h5");
        itemName.textContent = item.name;

        let itemDetails = document.createElement("p");
        itemDetails.textContent =
            "₹" + item.price + " · Quantity: " + item.quantity;

        let itemTotal = document.createElement("h6");
        itemTotal.textContent =
            "Item Total: ₹" +
            (item.price * item.quantity).toFixed(2);

        // Remove Button
        let removeBtn = document.createElement("button");
        removeBtn.textContent = "Remove";
        removeBtn.classList.add("remove-item-btn");

        removeBtn.addEventListener("click", function() {

            cart.splice(index, 1);

            localStorage.setItem("cart", JSON.stringify(cart));

            displayCart();

        });

        cartItem.appendChild(itemName);
        cartItem.appendChild(itemDetails);
        cartItem.appendChild(itemTotal);
        cartItem.appendChild(removeBtn);

        cartItems.appendChild(cartItem);

        subtotal += Number(item.price) * Number(item.quantity);

    });


    // Calculate Final Total
    let total = subtotal + deliveryFee;


    // Display Summary
    subtotalElement.textContent = "₹" + subtotal.toFixed(2);

    deliveryFeeElement.textContent =
        "₹" + deliveryFee.toFixed(2);

    totalElement.textContent = "₹" + total.toFixed(2);

    checkoutBtn.disabled = false;

}


// Initial Display
displayCart();


// Checkout
checkoutBtn.addEventListener("click", function() {

    if (cart.length === 0) {
        return;
    }

    if (loggedInUser) {

        window.location.href = "checkout.html";

    }
    else {

        alert("Please log in to proceed to checkout.");

        window.location.href = "login.html";

    }

});
