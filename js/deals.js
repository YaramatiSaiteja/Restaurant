let containerEl = document.getElementById("deals-container");
let loggedInUser = localStorage.getItem("loggedInUser");
let welcomeUserEl = document.getElementById("welcomeUser");
let logoutBtn = document.getElementById("logoutBtn");
let dealButtons = document.querySelectorAll(".claim-deal-btn");

    if (!loggedInUser) {
        window.location.href = "login.html";
    } else {
        welcomeUserEl.textContent = "Welcome, " + loggedInUser;
    }

dealButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        let dealName = button.getAttribute("data-name");
        let dealPrice = button.getAttribute("data-price");
        let dealDetails = {
            name: dealName,
            price: dealPrice
        };
    });
});

 logoutBtn.addEventListener("click",function(){
    localStorage.removeItem("loggedInUser");
    window.location.href = "landing.html";
});