/**
 * Kettle & Skillet — Article & Static Page Helpers
 * Reading progress bar, mobile menu toggle, and dynamic footer year.
 */

(function () {
  "use strict";

  const yearSpan = document.getElementById("current-year");
  if (yearSpan) {
    yearSpan.textContent = String(new Date().getFullYear());
  }

  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const siteNav = document.getElementById("site-nav");
  if (mobileMenuBtn && siteNav) {
    mobileMenuBtn.addEventListener("click", () => {
      const isOpen = siteNav.classList.toggle("open");
      mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  const progressBar = document.getElementById("reading-progress");
  if (progressBar) {
    const updateProgress = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      progressBar.style.width = `${pct.toFixed(1)}%`;
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();
  }
})();
