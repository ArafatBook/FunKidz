
// FunKidz Website JavaScript

const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

// Mobile navigation
menuButton?.addEventListener('click', () => {

  const isOpen = navLinks.classList.toggle('open');

  menuButton.setAttribute(
    'aria-expanded',
    String(isOpen)
  );

  menuButton.setAttribute(
    'aria-label',
    isOpen ? 'Close menu' : 'Open menu'
  );

});

// Close menu after clicking a link
document.querySelectorAll('.nav-links a').forEach((link) => {

  link.addEventListener('click', () => {

    navLinks.classList.remove('open');

    menuButton?.setAttribute(
      'aria-expanded',
      'false'
    );

    menuButton?.setAttribute(
      'aria-label',
      'Open menu'
    );

  });

});

// Close menu using Escape key
document.addEventListener('keydown', (event) => {

  if (event.key === 'Escape') {

    navLinks.classList.remove('open');

    menuButton?.setAttribute(
      'aria-expanded',
      'false'
    );

  }

});

// Automatic copyright year
document.getElementById('year').textContent =
  new Date().getFullYear();
