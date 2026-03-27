/**
 * collection.js
 * Handles the accordion in the "Our Collection" section.
 *
 * Behaviour:
 *  - Clicking an open item closes it.
 *  - Clicking a closed item opens it and closes any other open item.
 *  - The plus/minus SVG icon is swapped to reflect the open/closed state.
 */

/* SVG path strings for the icon toggle */
const ICON_MINUS = '<path d="M5 12h14" stroke="#032E15" stroke-width="2" stroke-linecap="round"/>';
const ICON_PLUS  = '<path d="M12 5v14M5 12h14" stroke="#032E15" stroke-width="2" stroke-linecap="round"/>';

/**
 * setAccordionIcon
 * Swaps the inner SVG path of an accordion item's icon.
 *
 * @param {HTMLElement} item   - The `.accordion-item` element
 * @param {boolean}     isOpen - Whether the item is now open
 */
function setAccordionIcon(item, isOpen) {
  const icon = item.querySelector('.acc-icon');
  if (icon) icon.innerHTML = isOpen ? ICON_MINUS : ICON_PLUS;
}

/**
 * closeAllAccordions
 * Removes `.open` from every accordion item and resets icons.
 */
function closeAllAccordions() {
  document.querySelectorAll('.accordion-item').forEach(item => {
    item.classList.remove('open');
    setAccordionIcon(item, false);
  });
}

/**
 * handleAccordionClick
 * Toggles the clicked accordion item:
 *  - If it was open → close it.
 *  - If it was closed → close all, then open this one.
 *
 * @param {HTMLElement} header - The clicked `.accordion-header` button
 */
function handleAccordionClick(header) {
  const item   = header.closest('.accordion-item');
  const isOpen = item.classList.contains('open');

  // Always close everything first
  closeAllAccordions();

  // If it wasn't already open, open it now
  if (!isOpen) {
    item.classList.add('open');
    setAccordionIcon(item, true);
  }
}

/* ── Event listeners ─────────────────────────────────────────── */

document.querySelectorAll('.accordion-header').forEach(header => {
  header.addEventListener('click', () => handleAccordionClick(header));
});
