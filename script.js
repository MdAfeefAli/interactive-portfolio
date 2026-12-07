
// Select the navigation elements
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

// Mobile menu toggle
menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    // Check whether the menu is open
    const isOpen = navLinks.classList.contains("active");

    // Update accessibility information
    menuBtn.setAttribute("aria-expanded", isOpen);

    // Change menu icon
    menuBtn.textContent = isOpen ? "✕" : "☰";

});

// Close menu after clicking a navigation link
const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuBtn.setAttribute("aria-expanded", "false");

        menuBtn.textContent = "☰";

    });

});

// Reveal sections when they enter the screen
const sections = document.querySelectorAll(".section");

const observer = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

        }

    });

}, {
    threshold: 0.15
});

// Observe each section
sections.forEach(function (section) {
    observer.observe(section);
});
