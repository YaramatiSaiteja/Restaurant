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

let itemName = localStorage.getItem("name: ");
let itemPrice = localStorage.getItem("price: ");

if(itemName && itemPrice){
    let cartItem = document.createElement("div");
    cartItem.textContent = itemName + " - " + itemPrice;
    document.body.appendChild(cartItem);
}   

checkoutBtn.addEventListener("click",function(){
    if(loggedInUser){
        window.location.href = "checkout.html";
    }
    else {
        alert("Please log in to proceed to checkout.");
        window.location.href = "login.html";
    }
});