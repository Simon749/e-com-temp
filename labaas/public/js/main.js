//===header section start =====

const menuIcon = document.querySelector(".menu-icon");
const navbar = document.querySelector(".navbar");
const searchForm = document.querySelector(".search-form");
const cart = document.querySelector(".cart");
const loginForm = document.querySelector(".login-form");
const searchIcon = document.querySelector("#search-icon");
const cartIcon = document.querySelector("#cart-icon");
const userIcon = document.querySelector("#user-icon");
const header = document.querySelector("header");

// functonality for toggling navbar visibility and menu icon animation

menuIcon.onclick = () => {
    navbar.classList.toggle("active");
    menuIcon.classList.toggle("move");
    cart.classList.remove("active");
    loginForm.classList.toggle("active");
}

// functonality for toggling search visibility and closing open section
// toggle search icon panel

searchIcon.onclick = () => {
    const isActive = searchForm.classList.toggle("active");

    // close other sections 

    cart.classList.remove("active");
    loginForm.classList.remove("active");
    navbar.classList.remove("active");
    menuIcon.classList.remove("move");

    // toggle icons

    searchIcon.className = isActive ? "ri-close-line" : "ri-search-line";
    cartIcon.className = "ri-shopping-cart-line";
    userIcon.className = "ri-user-line";


}

    // toggle cart icon & panel

    cartIcon.onclick = () => {
    const isActive = cart.classList.toggle("active");

    // close other sections 

    searchForm.classList.remove("active");
    loginForm.classList.remove("active");
    navbar.classList.remove("active");
    menuIcon.classList.remove("move");

    // toggle icons

    cartIcon.className = isActive ? "ri-close-line" : "ri-shopping-cart-line";
    searchIcon.className = "ri-search-line";
    userIcon.className = "ri-user-line";
    }

        // toggle user icon & panel

    userIcon.onclick = () => {
    const isActive = loginForm.classList.toggle("active");

    // close other sections 

    searchForm.classList.remove("active");
    cart.classList.remove("active");
    navbar.classList.remove("active");
    menuIcon.classList.remove("move");

    // togglr icons

    userIcon.className = isActive ? "ri-close-line" : "ri-user-line";
    searchIcon.className = " ri-search-line";
    cartIcon.className = "ri-shopping-cart-line";
    };

    //changes the header background color and applies a shadow effect when scrolling

    window.addEventListener("scroll", () => {
        header.classList.toggle("shadow", window.screenY > 0);
    });