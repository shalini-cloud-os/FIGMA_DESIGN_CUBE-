/**
 * product.js
 * Handles the product purchase options:
 *
 *  PART 1 — Fragrance radio cards
 *    Clicking a card visually activates it and updates the cart link.
 *
 *  PART 2 — Subscription expand / collapse
 *    Clicking a subscription header expands that card (with a smooth
 *    height animation) and collapses all others.
 *
 *  PART 3 — Add to Cart dynamic link
 *    Builds a unique URL from the selected fragrance × purchase type
 *    (9 possible combinations).
 */

/* =============================================================
   PART 1 — Fragrance radio cards
   ============================================================= */

/**
 * activateFragranceCard
 * Removes `.active` from all fragrance cards, then adds it to
 * the clicked card and refreshes the cart link.
 *
 * @param {HTMLElement} selectedCard
 */
function activateFragranceCard(selectedCard) {
  document.querySelectorAll('.radio-card').forEach(card => {
    card.classList.remove('active');
  });
  selectedCard.classList.add('active');
  updateCartLink();
}

// Attach click listener to every fragrance card
document.querySelectorAll('.radio-card').forEach(card => {
  card.addEventListener('click', () => activateFragranceCard(card));
});

/* =============================================================
  PART 1B — Double-subscription static radio cards
  ============================================================= */

/**
 * activateStaticCard
 * Keeps one active card per static-group in double subscription.
 *
 * @param {HTMLElement} selectedCard
 */
function activateStaticCard(selectedCard) {
  const parentGroup = selectedCard.closest('.static-group');
  if (!parentGroup) return;

  parentGroup.querySelectorAll('.radio-card-static').forEach(card => {
    card.classList.remove('active');
    card.setAttribute('aria-checked', 'false');
  });

  selectedCard.classList.add('active');
  selectedCard.setAttribute('aria-checked', 'true');
}

// Make the static cards behave like radios (mouse + keyboard)
document.querySelectorAll('.static-group .radio-card-static').forEach(card => {
  card.setAttribute('role', 'radio');
  card.setAttribute('tabindex', '0');
  if (card.classList.contains('active')) {
    card.setAttribute('aria-checked', 'true');
  } else {
    card.setAttribute('aria-checked', 'false');
  }

  card.addEventListener('click', () => activateStaticCard(card));
  card.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      activateStaticCard(card);
    }
  });
});

/* =============================================================
   PART 2 — Subscription expand / collapse
   ============================================================= */

const SUB_BODY_IDS = ['singleSubBody', 'doubleSubBody', 'oneTimeSubBody'];

/**
 * expandBody
 * Smoothly reveals a subscription body panel using a
 * max-height transition.
 *
 * @param {HTMLElement} body
 */
function expandBody(body) {
  if (!body) return;

  body.style.display    = 'block';
  body.style.maxHeight  = '0';
  body.style.overflow   = 'hidden';
  body.style.transition = 'max-height 0.35s ease';

  // Trigger reflow so the transition fires
  requestAnimationFrame(() => {
    body.style.maxHeight = body.scrollHeight + 'px';
  });

  // Clean up inline styles once animation completes
  body.addEventListener('transitionend', () => {
    body.style.maxHeight  = '';
    body.style.overflow   = '';
  }, { once: true });
}

/**
 * collapseBody
 * Smoothly hides a subscription body panel.
 *
 * @param {HTMLElement} body
 */
function collapseBody(body) {
  if (!body || body.style.display === 'none') return;

  body.style.maxHeight  = body.scrollHeight + 'px';
  body.style.overflow   = 'hidden';
  body.style.transition = 'max-height 0.35s ease';

  requestAnimationFrame(() => {
    body.style.maxHeight = '0';
  });

  body.addEventListener('transitionend', () => {
    body.style.display   = 'none';
    body.style.maxHeight = '';
    body.style.overflow  = '';
  }, { once: true });
}

/**
 * handleSubscriptionHeaderClick
 * When a subscription header is clicked:
 *  1. Check the hidden radio inside it.
 *  2. Collapse every other subscription body.
 *  3. Expand this one (if it was collapsed).
 *  4. Refresh the cart link.
 *
 * @param {HTMLElement} header
 */
function handleSubscriptionHeaderClick(header) {
  const targetId   = header.dataset.target;
  const targetBody = document.getElementById(targetId);
  const radio      = header.querySelector('input[type="radio"]');
  const targetCard = header.closest('.subscription-card');

  // Check the radio so CSS :checked styles apply
  if (radio) radio.checked = true;

  // Collapse all other panels
  SUB_BODY_IDS.forEach(id => {
    if (id !== targetId) {
      const otherBody = document.getElementById(id);
      collapseBody(otherBody);
      const otherCard = otherBody?.closest('.subscription-card');
      if (otherCard) otherCard.classList.add('collapsed');
    }
  });

  // Expand this panel if it is currently hidden
  if (!targetBody) return;
  const isHidden = targetBody.style.display === 'none' || targetBody.style.display === '';
  if (isHidden) expandBody(targetBody);
  if (targetCard) targetCard.classList.remove('collapsed');

  updateCartLink();
}

// Attach click listener to every subscription header
document.querySelectorAll('.subscription-header').forEach(header => {
  header.addEventListener('click', () => handleSubscriptionHeaderClick(header));
});

// Also update cart link when a purchase radio changes directly
document.querySelectorAll('input[name="purchase"]').forEach(radio => {
  radio.addEventListener('change', updateCartLink);
});

/* =============================================================
   PART 3 — Add to Cart dynamic link (9 combinations)
   ============================================================= */

/**
 * Cart URL map — keyed by "fragrance-purchaseType".
 * Replace these dummy URLs with real checkout links.
 */
const CART_LINKS = {
  'original-single':  'https://shop.gtgperfumes.com/cart?sku=GTG-ORI-SUB1',
  'original-double':  'https://shop.gtgperfumes.com/cart?sku=GTG-ORI-SUB2',
  'original-onetime': 'https://shop.gtgperfumes.com/cart?sku=GTG-ORI-OT',
  'lily-single':      'https://shop.gtgperfumes.com/cart?sku=GTG-LIL-SUB1',
  'lily-double':      'https://shop.gtgperfumes.com/cart?sku=GTG-LIL-SUB2',
  'lily-onetime':     'https://shop.gtgperfumes.com/cart?sku=GTG-LIL-OT',
  'rose-single':      'https://shop.gtgperfumes.com/cart?sku=GTG-ROS-SUB1',
  'rose-double':      'https://shop.gtgperfumes.com/cart?sku=GTG-ROS-SUB2',
  'rose-onetime':     'https://shop.gtgperfumes.com/cart?sku=GTG-ROS-OT',
};

const addToCartBtn = document.getElementById('addToCartBtn');

/**
 * updateCartLink
 * Reads the currently selected fragrance and purchase type,
 * builds the lookup key, and sets the href on the cart button.
 */
function updateCartLink() {
  const fragrance = document.querySelector('input[name="fragrance"]:checked')?.value || 'original';
  const purchase  = document.querySelector('input[name="purchase"]:checked')?.value  || 'single';
  const key       = `${fragrance}-${purchase}`;

  addToCartBtn.href = CART_LINKS[key] || '#';
}

/* ── Init ────────────────────────────────────────────────────── */
updateCartLink(); // Set correct link on page load
