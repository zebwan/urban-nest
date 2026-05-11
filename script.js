// ===== UrbanNest KL — script.js =====
"use strict";

const nav = document.querySelector(".nav");
const hero = document.querySelector(".hero");
const searchForm = document.querySelector(".card");
const menuToggle = document.getElementById("menuToggle");
const primaryMenu = document.getElementById("primaryMenu");
const MOBILE_BP = 860;

// Demo-only search handler
if (searchForm) {
  searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Demo only — hook this up to your search logic.");
  });
}

// Solid nav once hero is passed, with scroll fallback
function setNavState() {
  if (!nav || !hero) return;
  const heroBottom = hero.getBoundingClientRect().bottom;
  nav.classList.toggle("nav--solid", heroBottom <= 80 || window.scrollY > 20);
}

if (nav && hero && "IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    ([entry]) => {
      nav.classList.toggle("nav--solid", !entry.isIntersecting || window.scrollY > 20);
    },
    { rootMargin: "-80px 0px 0px 0px", threshold: 0 }
  );
  io.observe(hero);
  window.addEventListener("pagehide", () => io.disconnect(), { once: true });
} else {
  setNavState();
}
window.addEventListener("scroll", setNavState, { passive: true });

function isMobile() {
  return window.innerWidth <= MOBILE_BP;
}

function openMenu() {
  if (!primaryMenu || !menuToggle) return;
  primaryMenu.classList.add("is-open");
  menuToggle.classList.add("is-open");
  menuToggle.setAttribute("aria-expanded", "true");
  menuToggle.setAttribute("aria-label", "Close menu");
}

function closeMenu() {
  if (!primaryMenu || !menuToggle) return;
  primaryMenu.classList.remove("is-open");
  menuToggle.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open menu");
}

if (menuToggle && primaryMenu) {
  menuToggle.addEventListener("click", () => {
    if (!isMobile()) return;
    primaryMenu.classList.contains("is-open") ? closeMenu() : openMenu();
  });

  primaryMenu.addEventListener("click", (e) => {
    const link = e.target.closest("a");
    if (link && isMobile()) closeMenu();
  });

  document.addEventListener("click", (e) => {
    if (!isMobile() || !primaryMenu.classList.contains("is-open")) return;
    if (!primaryMenu.contains(e.target) && !menuToggle.contains(e.target)) closeMenu();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });

  window.addEventListener("resize", () => {
    if (!isMobile()) closeMenu();
  });
}
