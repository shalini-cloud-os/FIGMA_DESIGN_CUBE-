/**
 * gallery.js
 * Handles the product image gallery:
 *  - Cross-fade slide transitions
 *  - Prev / Next arrow buttons
 *  - Dot indicator sync
 *  - Thumbnail click sync
 *  - Auto-advance (pauses on hover)
 */

const galleryImgs = document.querySelectorAll('.gallery-img');
const galleryDots = document.querySelectorAll('.gallery-dot');
const allThumbs   = document.querySelectorAll('.gallery-thumb');

let currentSlide  = 0;
let autoPlayTimer = null;

/**
 * activateSlide
 * Removes `.active` from the current slide/dot/thumbs,
 * then applies it to the target index.
 *
 * @param {number} index - Raw index (will be wrapped with modulo)
 */
function activateSlide(index) {
  // Deactivate current
  galleryImgs[currentSlide].classList.remove('active');
  galleryDots[currentSlide].classList.remove('active');
  allThumbs.forEach(thumb => {
    if (parseInt(thumb.dataset.index) === currentSlide) {
      thumb.classList.remove('active');
    }
  });

  // Wrap index to valid range
  currentSlide = (index + galleryImgs.length) % galleryImgs.length;

  // Activate new
  galleryImgs[currentSlide].classList.add('active');
  galleryDots[currentSlide].classList.add('active');
  allThumbs.forEach(thumb => {
    if (parseInt(thumb.dataset.index) === currentSlide) {
      thumb.classList.add('active');
    }
  });
}

/**
 * startAutoPlay
 * Advances the gallery every 4 seconds.
 */
function startAutoPlay() {
  autoPlayTimer = setInterval(() => activateSlide(currentSlide + 1), 4000);
}

/**
 * stopAutoPlay
 * Clears the auto-advance timer.
 */
function stopAutoPlay() {
  clearInterval(autoPlayTimer);
}

/* ── Event listeners ─────────────────────────────────────────── */

// Arrow buttons
document.getElementById('galleryPrev').addEventListener('click', () => {
  activateSlide(currentSlide - 1);
});

document.getElementById('galleryNext').addEventListener('click', () => {
  activateSlide(currentSlide + 1);
});

// Dot indicators
galleryDots.forEach(dot => {
  dot.addEventListener('click', () => activateSlide(parseInt(dot.dataset.index)));
});

// Thumbnail clicks
allThumbs.forEach(thumb => {
  thumb.addEventListener('click', () => activateSlide(parseInt(thumb.dataset.index)));
});

// Pause auto-play on hover, resume on leave
const galleryWrap = document.querySelector('.gallery-main-wrap');
galleryWrap.addEventListener('mouseenter', stopAutoPlay);
galleryWrap.addEventListener('mouseleave', startAutoPlay);

/* ── Init ────────────────────────────────────────────────────── */
startAutoPlay();
