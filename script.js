
"use strict";

// Mobile menu
const menuButton = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");

menuButton.addEventListener("click", () => {
  const opened = navMenu.classList.toggle("open");

  menuButton.setAttribute("aria-expanded", String(opened));
});

// Close mobile menu after navigation
document.querySelectorAll(".nav-menu a").forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

// Close menu with Escape
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    navMenu.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }
});

// Automatic copyright year
document.getElementById("year").textContent =
  new Date().getFullYear();

// Highlight active navigation section
const sections = document.querySelectorAll("main section[id]");
const navigationLinks = document.querySelectorAll(".nav-link");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navigationLinks.forEach(link => {
        link.classList.toggle(
          "active",
          link.getAttribute("href") === "#" + entry.target.id
        );
      });
    }
  });
}, {
  rootMargin: "-25% 0px -65% 0px"
});

sections.forEach(section => observer.observe(section));

// YouTube channel configuration
// Add your real channel URL here when ready.
const CHANNEL_URL = "";

document.getElementById("subscribeButton")
  .addEventListener("click", () => {

    if (CHANNEL_URL) {
      window.open(CHANNEL_URL, "_blank", "noopener,noreferrer");
    } else {
      alert("FunKidz YouTube Channel link will be added soon!");
    }

  });
