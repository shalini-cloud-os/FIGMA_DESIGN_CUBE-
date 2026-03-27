/**
 * stats.js
 * Animates the percentage counters in the stats banner.
 *
 * Each `.stat-item` element carries two data attributes:
 *   data-target  — the final number to count up to (e.g. 84)
 *   data-suffix  — the string appended after the number (e.g. "%")
 *
 * The animation is triggered once when the section enters the
 * viewport, using IntersectionObserver.
 */

const statItems    = document.querySelectorAll('.stat-item');
const statsSection = document.querySelector('.stats-section');
let   statsAnimated = false; // Guard: only animate once

/**
 * animateCount
 * Counts a number element from 0 up to `target` over `duration` ms.
 *
 * @param {HTMLElement} el       - The element whose text content is updated
 * @param {number}      target   - Final value to count to
 * @param {string}      suffix   - String appended after the number (e.g. "%")
 * @param {number}      duration - Animation duration in milliseconds
 */
function animateCount(el, target, suffix, duration = 1800) {
  let current = 0;
  const increment = target / (duration / 16); // ~60 fps

  const timer = setInterval(() => {
    current = Math.min(current + increment, target);
    el.textContent = Math.floor(current) + suffix;

    if (current >= target) clearInterval(timer);
  }, 16);
}

/**
 * runStatsAnimation
 * Iterates over all stat items and kicks off their count-up animations.
 * Called once when the stats section scrolls into view.
 */
function runStatsAnimation() {
  statItems.forEach(item => {
    const target = parseInt(item.dataset.target, 10);
    const suffix = item.dataset.suffix || '';
    const numEl  = item.querySelector('.stat-num');

    animateCount(numEl, target, suffix);
  });
}

/* ── IntersectionObserver — trigger on scroll ────────────────── */

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !statsAnimated) {
      statsAnimated = true;          // Prevent re-triggering
      runStatsAnimation();
      statsObserver.disconnect();    // No need to keep observing
    }
  });
}, { threshold: 0.3 });

if (statsSection) statsObserver.observe(statsSection);
