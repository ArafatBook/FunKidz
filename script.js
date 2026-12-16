
// =================================
// FUNKIDZ WEBSITE JAVASCRIPT
// =================================

// Mobile Navigation

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {

  navLinks.classList.toggle("open");

  const isOpen = navLinks.classList.contains("open");

  menuToggle.setAttribute("aria-expanded", isOpen);

  menuToggle.textContent = isOpen ? "✕" : "☰";

});


// Close menu after clicking a link

document.querySelectorAll(".nav-links a").forEach(function (link) {

  link.addEventListener("click", function () {

    navLinks.classList.remove("open");

    menuToggle.textContent = "☰";

    menuToggle.setAttribute("aria-expanded", "false");

  });

});


// Automatic Copyright Year

document.getElementById("year").textContent =
  new Date().getFullYear();

