// ===== UrbanNest KL — script.js =====

// 1) Demo-only search handler
const searchForm = document.querySelector('.card');
if (searchForm) {
  searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Demo only — hook this up to your search logic.');
  });
}

// 2) Toggle solid nav once the hero leaves the viewport
(function setupNavObserver() {
  const nav = document.querySelector('.nav');
  const hero = document.querySelector('.hero');
  if (!nav || !hero || !('IntersectionObserver' in window)) return;

  // If your nav height changes, adjust this to match
  const NAV_OFFSET = 60; // px

  const io = new IntersectionObserver(
    ([entry]) => {
      nav.classList.toggle('nav--solid', !entry.isIntersecting);
    },
    { rootMargin: `-${NAV_OFFSET}px 0px 0px 0px`, threshold: 0 }
  );

  io.observe(hero);

  // Optional: clean up if the page is being unloaded
  window.addEventListener('pagehide', () => io.disconnect(), { once: true });
})();
