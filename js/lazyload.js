/**
 * lazyload.js
 * Polyfill for native lazy loading in browsers that don't support
 * the `loading="lazy"` attribute on <img> elements.
 *
 * Modern browsers (Chrome 77+, Firefox 75+, Safari 15.4+) handle
 * lazy loading natively — this file only activates for older ones.
 *
 * Usage in HTML:
 *   <img src="image.jpg" loading="lazy" alt="..." />
 *
 * For the polyfill to work on older browsers, you can also add:
 *   data-src="image.jpg"  (and leave src blank or as a placeholder)
 * The observer will swap data-src → src when the image enters view.
 */

/**
 * initLazyLoadPolyfill
 * Sets up an IntersectionObserver that loads images as they
 * approach the viewport. Only runs when native lazy loading
 * is not supported.
 */
function initLazyLoadPolyfill() {
  const lazyImgs = document.querySelectorAll('img[loading="lazy"]');

  const imgObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      const img = entry.target;

      // Swap data-src → src if present (progressive enhancement)
      if (img.dataset.src) img.src = img.dataset.src;

      imgObserver.unobserve(img);
    });
  });

  lazyImgs.forEach(img => imgObserver.observe(img));
}

/* ── Only activate polyfill when native support is absent ─────── */
if (!('loading' in HTMLImageElement.prototype)) {
  initLazyLoadPolyfill();
}
