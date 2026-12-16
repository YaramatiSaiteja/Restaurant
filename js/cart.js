let logoutBtn = document.getElementById("logoutBtn");
let welcomeUser = document.getElementById("welcomeUser");
let loggedInUser = localStorage.getItem("loggedInUser");
let checkoutBtn = document.getElementById("checkoutBtn");

logoutBtn.addEventListener("click",function(){
    localStorage.removeItem("loggedInUser");
    window.location.href = "landing.html";
});

if(loggedInUser){
    welcomeUser.textContent = "Welcome, " + loggedInUser;
}
else {
    welcomeUser.textContent = "Welcome, Guest";
}

let cart = JSON.parse(localStorage.getItem("cart")) || [];

cart.forEach(function(item) {

    let cartItem = document.createElement("div");
    cartItem.classList.add("card", "mb-3");

    let cardBody = document.createElement("div");
    cardBody.classList.add("card-body");

    let itemName = document.createElement("h5");
    itemName.classList.add("card-title");
    itemName.textContent = item.name;

    let itemPrice = document.createElement("p");
    itemPrice.classList.add("card-text");
    itemPrice.textContent = "Price: ₹" + item.price;

    let itemQuantity = document.createElement("p");
    itemQuantity.classList.add("card-text");
    itemQuantity.textContent = "Quantity: " + item.quantity;

    cardBody.appendChild(itemName);
    cardBody.appendChild(itemPrice);
    cardBody.appendChild(itemQuantity);

    cartItem.appendChild(cardBody);

    document.body.appendChild(cartItem);
});

checkoutBtn.addEventListener("click",function(){
    if(loggedInUser){
        window.location.href = "checkout.html";
    }
    else {
        alert("Please log in to proceed to checkout.");
        window.location.href = "login.html";
    }
});