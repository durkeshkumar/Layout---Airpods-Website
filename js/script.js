// Card

document.addEventListener("DOMContentLoaded", function () {

    document.querySelectorAll(".wishes").forEach(function (wish) {

        wish.addEventListener("click", function () {

            if (this.src.includes("wish.png")) {
                this.src = "image/wish1.png";
            } else {
                this.src = "image/wish.png";
            }

        });

    });

});

// -------------Nav Image script---------------------

const myAccountBtn = document.getElementById("myAccountBtn");
const myAccountBox = document.getElementById("myAccountBox");

myAccountBtn.addEventListener("click", function (event) {
    event.stopPropagation();
    if (myAccountBox.style.display === "block") {
        myAccountBox.style.display = "none";   // close
    } else {
        myAccountBox.style.display = "block";  // open
    }
});

document.addEventListener("click", function (event) {
    if (!myAccountBox.contains(event.target) && event.target !== myAccountBtn) {
        myAccountBox.style.display = "none";
    }
});

/* ---------notification--------------- */

const bellBtn = document.getElementById("bellBtn");
const closeNoti = document.getElementById("closeNoti");
const notificationBox = document.querySelector(".notification");

// Toggle when bell icon is clicked
bellBtn.addEventListener("click", (e) => {
    e.stopPropagation(); // prevent outside click
    notificationBox.style.display =
        notificationBox.style.display === "block" ? "none" : "block";
});

// Close when close icon is clicked
closeNoti.addEventListener("click", () => {
    notificationBox.style.display = "none";
});

// Close when clicking outside
document.addEventListener("click", (e) => {
    if (!notificationBox.contains(e.target) && e.target !== bellBtn) {
        notificationBox.style.display = "none";
    }
});

// -----CheckOut Input-------------

const autoData = {
    fname: "David",
    lname: "Johnson",
    country: "India",
    street: "3/277 long street,padi",
    city: "Chennai",
    state: "Tamilnadu",
    zip: "627424",
    phone: "7867980688",
    email: "David@gmail.com"
};

Object.keys(autoData).forEach(id => {
    document.getElementById(id).addEventListener("focus", function () {
        if (this.value === "") {
            this.value = autoData[id];
        }
    });
});


// ---payemnet selection gpay-----

const nameInput = document.getElementById("name");
const upiInput = document.getElementById("upi");

const autoFillData = {
    name: "David Johnson",
    upi: "David@hdfc12345"
};

nameInput.addEventListener("focus", function () {
    if (this.value === "") {
        this.value = autoFillData.name;
    }
});

upiInput.addEventListener("focus", function () {
    if (this.value === "") {
        this.value = autoFillData.upi;
    }
});








