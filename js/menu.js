let btnElement = document.getElementById("button1");
let loggedInUser = localStorage.getItem("loggedInUser");
let logoutBtn = document.getElementById("logoutBtn");
let welcomeUser = document.getElementById("welcomeUser");
let addtoCart = document.getElementById("addToCart");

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
addtoCart.addEventListener("click",function(){
    let itemName = this.getAttribute("data-name");
    let itemPrice = this.getAttribute("data-price");
    console.log("Added to cart: " + itemName + " - " + itemPrice);
    localStorage.setItem("name: ",itemName);
    localStorage.setItem("price: ",itemPrice);
});




