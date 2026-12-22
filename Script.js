
// Select the menu button
const menuButton = document.querySelector(".menu-toggle");

// Select the navigation links
const navLinks = document.querySelector(".nav-links");


// Open and close the mobile menu
menuButton.addEventListener("click", function () {

    const isOpen = navLinks.classList.toggle("open");

    menuButton.setAttribute("aria-expanded", isOpen);

    menuButton.textContent = isOpen ? "✕" : "☰";

});


// Close the menu after clicking a navigation link
document.querySelectorAll(".nav-links a").forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("open");

        menuButton.setAttribute("aria-expanded", "false");

        menuButton.textContent = "☰";

    });

});


// Automatically update the copyright year
document.getElementById("year").textContent =
    new Date().getFullYear();
