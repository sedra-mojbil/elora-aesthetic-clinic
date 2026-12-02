
/* ==========================================
   ELORA AESTHETIC CLINIC — MAIN JAVASCRIPT
========================================== */

"use strict";

document.addEventListener("DOMContentLoaded", () => {
  initAOS();
  initBeforeAfterGallery();
  initMobileMenu();
  initHeaderScroll();
  initActiveNavigation();
  initCurrentYear();
});

/* ==========================================
   AOS ANIMATIONS
========================================== */

function initAOS() {
  if (typeof AOS === "undefined") return;

  AOS.init({
    duration: 800,
    easing: "ease-out-cubic",
    once: true,
    offset: 60,
    disable: () =>
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  });
}

/* ==========================================
   BEFORE & AFTER GALLERY + GLIGHTBOX
========================================== */

function initBeforeAfterGallery() {
  const resultCards = document.querySelectorAll(".gallery-result-card");

  if (!resultCards.length) return;

  resultCards.forEach((card, index) => {
    const images = card.querySelectorAll(".result-image img");
    const title = card.querySelector("h3")?.textContent || "ELORA";

    images.forEach((img, imageIndex) => {
      const link = document.createElement("a");

      link.href = img.src;
      link.className = "glightbox";

      link.setAttribute(
        "data-gallery",
        `elora-result-${index}`
      );

      link.setAttribute(
        "data-title",
        `${title} - ${imageIndex === 0 ? "BEFORE" : "AFTER"}`
      );

      img.parentNode.insertBefore(link, img);
      link.appendChild(img);
    });
  });

  if (typeof GLightbox === "undefined") return;

  GLightbox({
    selector: ".glightbox",
    touchNavigation: true,
    loop: false,
    zoomable: true,
    openEffect: "fade",
    closeEffect: "fade",
  });
}

/* ==========================================
   MOBILE NAVIGATION
========================================== */

function initMobileMenu() {
  const menuToggle = document.querySelector(".menu-toggle");
  const mainNav = document.querySelector(".main-nav");

  if (!menuToggle || !mainNav) return;

  const menuIcon = menuToggle.querySelector("i");

  function setMenuState(isOpen) {
    mainNav.classList.toggle("is-open", isOpen);
    menuToggle.classList.toggle("is-active", isOpen);

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    if (menuIcon) {
      menuIcon.classList.toggle("fa-bars", !isOpen);
      menuIcon.classList.toggle("fa-xmark", isOpen);
    }
  }

  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.contains("is-open");
    setMenuState(!isOpen);
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      setMenuState(false);
    });
  });

  document.addEventListener("click", (event) => {
    if (
      !mainNav.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      setMenuState(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      mainNav.classList.contains("is-open")
    ) {
      setMenuState(false);
      menuToggle.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 991) {
      setMenuState(false);
    }
  });
}

/* ==========================================
   HEADER SCROLL EFFECT
========================================== */

function initHeaderScroll() {
  const header = document.querySelector(".site-header");

  if (!header) return;

  function updateHeader() {
    header.classList.toggle("is-scrolled", window.scrollY > 30);
  }

  updateHeader();

  window.addEventListener("scroll", updateHeader, {
    passive: true,
  });
}

/* ==========================================
   ACTIVE NAVIGATION
========================================== */

function initActiveNavigation() {
  const navLinks = document.querySelectorAll(".main-nav a");

  const currentPage =
    window.location.pathname.split("/").pop() || "index.html";

  navLinks.forEach((link) => {
    const href = link.getAttribute("href");

    if (!href) return;

    const linkPage = href.split("#")[0].split("?")[0];

    const isActive =
      !href.includes("#") &&
      (
        linkPage === currentPage ||
        (
          currentPage === "service-details.html" &&
          linkPage === "services.html"
        )
      );

    link.classList.toggle("active", isActive);

    if (isActive) {
      link.setAttribute(
        "aria-current",
        linkPage === currentPage ? "page" : "location"
      );
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

/* ==========================================
   AUTOMATIC COPYRIGHT YEAR
========================================== */

function initCurrentYear() {
  const yearElements = document.querySelectorAll("[data-current-year]");
  const currentYear = new Date().getFullYear();

  yearElements.forEach((element) => {
    element.textContent = currentYear;
  });
}
