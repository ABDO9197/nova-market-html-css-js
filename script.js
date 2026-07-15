// ===========================
// Mobile Menu
// ===========================

const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.querySelector(".mobile-menu");

menuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("show");
});


// ===========================
// Dark / Light Theme
// ===========================

const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    const icon = themeToggle.querySelector("i");

    if (document.body.classList.contains("dark")) {
        icon.className = "ri-sun-line";
    } else {
        icon.className = "ri-moon-line";
    }

});
// ===========================
// Scroll Progress
// ===========================

window.addEventListener("scroll", () => {

    const scrollTop = document.documentElement.scrollTop;

    const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress = (scrollTop / scrollHeight) * 100;

    document.getElementById("progressBar").style.width = progress + "%";

});


// ===========================
// Search Products
// ===========================

const searchInput = document.getElementById("searchInput");
const cards = document.querySelectorAll(".product-card");

searchInput.addEventListener("keyup", () => {

    const value = searchInput.value.toLowerCase();

    cards.forEach(card => {

        const text = card.innerText.toLowerCase();

        if (text.includes(value)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });

});
// ===========================
// Product Filter
// ===========================

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        document.querySelector(".filter-btn.active")
            .classList.remove("active");

        button.classList.add("active");

        const filter = button.dataset.filter;

        cards.forEach(card => {

            if (filter === "all") {
                card.style.display = "block";
            } else {

                card.style.display =
                    card.dataset.category === filter
                        ? "block"
                        : "none";

            }

        });

    });

});


// ===========================
// Shopping Cart
// ===========================

let cart = 0;

const cartCount = document.getElementById("cartCount");

document.querySelectorAll(".buy-btn").forEach(button => {

    button.addEventListener("click", () => {

        cart++;

        cartCount.textContent = cart;

        alert(button.dataset.product + " added to cart!");

    });

});
