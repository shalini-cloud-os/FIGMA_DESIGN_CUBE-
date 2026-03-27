/**
 * navbar.js
 * Handles:
 *  - Scroll shadow on the fixed navbar
 *  - Hamburger toggle (open / close mobile menu)
 *  - Auto-close mobile menu when a nav link is clicked
 */

const navbar    = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('nav-links');

/**
 * addScrollShadow
 * Adds / removes the `.scrolled` class on the navbar depending
 * on whether the user has scrolled past the top of the page.
 */
function addScrollShadow() {
  navbar.classList.toggle('scrolled', window.scrollY > 10);
}

/**
 * toggleMobileMenu
 * Opens or closes the mobile nav panel and updates the
 * hamburger icon animation + aria-expanded attribute.
 */
function toggleMobileMenu() {
  const isOpen = hamburger.classList.toggle('open');
  navLinks.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);
}

/**
 * closeMobileMenu
 * Collapses the mobile nav panel — called when any link is tapped.
 */
function closeMobileMenu() {
  hamburger.classList.remove('open');
  navLinks.classList.remove('open');
  hamburger.setAttribute('aria-expanded', 'false');
}

/* ── Event listeners ─────────────────────────────────────────── */

window.addEventListener('scroll', addScrollShadow);

hamburger.addEventListener('click', toggleMobileMenu);

// Close the menu whenever any nav link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', closeMobileMenu);
});
