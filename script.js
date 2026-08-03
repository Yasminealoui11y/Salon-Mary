// ===========================
// Mobile Navigation
// ===========================

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// Close menu after clicking a link

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});

// ===========================
// Scroll Animations
// ===========================

const animatedElements = document.querySelectorAll(
    ".card, .two-column, .hero-content, .map, footer"
);

animatedElements.forEach(element => {
    element.style.opacity = "0";
    element.style.transform = "translateY(40px)";
    element.style.transition = "all 0.8s ease";
});

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";

        }

    });

}, {
    threshold: 0.15
});

animatedElements.forEach(element => {
    observer.observe(element);
});

// ===========================
// Navbar Shadow on Scroll
// ===========================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        navbar.style.background = "rgba(10,10,10,0.98)";
        navbar.style.boxShadow = "0 10px 30px rgba(0,0,0,.4)";

    } else {

        navbar.style.background = "rgba(13,13,13,0.95)";
        navbar.style.boxShadow = "none";

    }

});