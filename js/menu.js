let btnElement = document.getElementById("button1");
let loggedInUser = localStorage.getItem("loggedInUser");
let logoutBtn = document.getElementById("logoutBtn");
let welcomeUser = document.getElementById("welcomeUser");
let addtoCart = document.querySelectorAll(".add-cart-btn");

// check if the user is logged in
if(!loggedInUser){
    window.location.href = "login.html";
}
else {
     welcomeUser.textContent = "Welcome, " + loggedInUser;
}


// Logout 
logoutBtn.addEventListener("click",function(){
    localStorage.removeItem("loggedInUser");
    window.location.href = "landing.html";
});

//Add to Cart
addtoCart.forEach(function(button){
    button.addEventListener("click",function(){
        let itemName = this.getAttribute("data-name");
        let itemPrice = this.getAttribute("data-price");

        let cart = JSON.parse(localStorage.getItem("cart")) || [];

        let item = {
            name:itemName,
            price:itemPrice,
            quantity:1
        };
        
        cart.push(item);

        localStorage.setItem("cart",JSON.stringify(cart));

        alert("Added to cart: " + itemName);
    })
});





