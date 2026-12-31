/**
 * Kettle & Skillet — Homepage Dynamic Renderer
 * Loads data/articles.json and powers featured reviews, category filtering, and search.
 * Pure Vanilla ES6 · Zero external dependencies · GitHub Pages compatible
 */

(function () {
  "use strict";

  const ICON_SVGS = {
    grinder: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M18 10h28l-4 14H22l-4-14z" fill="currentColor" fill-opacity="0.10"/><rect x="22" y="24" width="20" height="10" rx="2"/><path d="M24 34h16l3 20H21l3-20z" fill="currentColor" fill-opacity="0.16"/><circle cx="32" cy="42" r="3"/>
    </svg>`,
    kettle: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M16 54h32l-3-24a14 14 0 0 0-13-12h-.5A14 14 0 0 0 19 30l-3 24z" fill="currentColor" fill-opacity="0.10"/><path d="M45 34l11-7M24 18v-4a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v4"/><path d="M24 42h16"/>
    </svg>`,
    espresso: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="14" y="10" width="36" height="26" rx="5" fill="currentColor" fill-opacity="0.10"/><path d="M24 36v6M40 36v6"/><path d="M20 48h24l-3 9H23l-3-9z"/><circle cx="32" cy="20" r="4"/><path d="M20 15h24" stroke-opacity="0.6"/>
    </svg>`,
    scale: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="10" y="22" width="44" height="30" rx="6" fill="currentColor" fill-opacity="0.10"/><ellipse cx="32" cy="22" rx="16" ry="5"/><rect x="20" y="36" width="16" height="8" rx="2"/><circle cx="44" cy="40" r="3"/>
    </svg>`,
    frother: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M20 14h24l3 34a6 6 0 0 1-6 6H23a6 6 0 0 1-6-6l3-34z" fill="currentColor" fill-opacity="0.10"/><path d="M18 32c6-4 10 3 16 0s8-3 12 0" stroke-opacity="0.7"/><path d="M26 8h12"/>
    </svg>`,
    airfryer: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="16" y="8" width="32" height="48" rx="9" fill="currentColor" fill-opacity="0.10"/><rect x="23" y="30" width="18" height="16" rx="3"/><path d="M27 38h10"/><circle cx="32" cy="18" r="4"/>
    </svg>`,
    dutchoven: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M12 28h40l-3 22a8 8 0 0 1-8 7H23a8 8 0 0 1-8-7l-3-22z" fill="currentColor" fill-opacity="0.12"/><path d="M10 28h44M22 20a10 6 0 0 1 20 0"/><circle cx="32" cy="15" r="3"/><path d="M8 34h4M52 34h4"/>
    </svg>`,
    thermometer: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M42 8l-24 34a7 7 0 1 0 10 10L52 18a7 7 0 1 0-10-10z" fill="currentColor" fill-opacity="0.10"/><circle cx="45" cy="15" r="3.4"/><path d="M22 40l-8 12"/>
    </svg>`,
    knife: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M10 50C24 30 40 16 56 8c-2 18-14 32-32 40l-6-6 6-4-14 12z" fill="currentColor" fill-opacity="0.12"/><path d="M14 46L8 56"/>
    </svg>`,
    sealer: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="8" y="18" width="48" height="20" rx="7" fill="currentColor" fill-opacity="0.10"/><path d="M14 38v10a6 6 0 0 0 6 6h24a6 6 0 0 0 6-6V38"/><circle cx="20" cy="28" r="3"/><path d="M30 28h16" stroke-dasharray="4 3"/>
    </svg>`,
    coldbrew: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M22 8h20l3 40a6 6 0 0 1-6 6H25a6 6 0 0 1-6-6l3-40z" fill="currentColor" fill-opacity="0.10"/><path d="M20 8h24M24 30c5-4 11 3 16 0" stroke-opacity="0.7"/><path d="M38 14l6-8"/>
    </svg>`,
    bladegrinder: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M20 12h24l3 30a8 8 0 0 1-8 8H25a8 8 0 0 1-8-8l3-30z" fill="currentColor" fill-opacity="0.10"/><path d="M18 12h28M32 26v14M24 33h16M26 27l12 12M38 27L26 39"/>
    </svg>`,
    bakingmat: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="8" y="16" width="48" height="34" rx="4" fill="currentColor" fill-opacity="0.10"/><circle cx="20" cy="28" r="4"/><circle cx="34" cy="28" r="4"/><circle cx="46" cy="28" r="4"/><circle cx="27" cy="41" r="4"/><circle cx="41" cy="41" r="4"/>
    </svg>`,
    mealprep: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="10" y="24" width="44" height="28" rx="5" fill="currentColor" fill-opacity="0.10"/><path d="M8 24h48M14 24v-4a4 4 0 0 1 4-4h28a4 4 0 0 1 4 4v4M32 24v28" stroke-opacity="0.8"/>
    </svg>`,
    default: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M14 26h30v12a12 12 0 0 1-12 12h-6a12 12 0 0 1-12-12V26z" fill="currentColor" fill-opacity="0.12"/><path d="M44 29h3a7 7 0 0 1 0 14h-4"/><path d="M23 18c0-3 3-3 3-6M33 18c0-3 3-3 3-6"/>
    </svg>`
  };

  const ARROW_SVG = `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10h12M11 5l5 5-5 5"/></svg>`;

  const state = {
    articles: [],
    activeCategory: "All",
    searchQuery: ""
  };

  const els = {
    featuredGrid: document.getElementById("featured-grid"),
    articlesGrid: document.getElementById("articles-grid"),
    resultsMeta: document.getElementById("results-meta"),
    searchInput: document.getElementById("article-search"),
    filterButtons: document.querySelectorAll("[data-filter]"),
    navFilterLinks: document.querySelectorAll("[data-nav-filter]"),
    mobileMenuBtn: document.getElementById("mobile-menu-btn"),
    siteNav: document.getElementById("site-nav"),
    yearSpan: document.getElementById("current-year")
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatDate(isoDate) {
    if (!isoDate) return "";
    const parsed = new Date(isoDate + "T00:00:00");
    if (Number.isNaN(parsed.getTime())) return isoDate;
    return parsed.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric"
    });
  }

  function getCategoryClass(category) {
    return category === "Kitchen Essentials" ? "pet" : "tech";
  }

  function getIconSvg(iconKey) {
    return ICON_SVGS[iconKey] || ICON_SVGS.default;
  }

  function getCardImage(item) {
    const slug = (item.url || "").split("/").pop().replace(/\.html$/, "");
    if (!/^[a-z0-9-]+$/.test(slug)) return "";
    return `<img class="card-art-img" src="images/pins/${slug}.svg" alt="${escapeHtml(item.title)}" loading="lazy" onerror="if(!this.dataset.f){this.dataset.f=1;this.src='images/pins/${slug}.png'}else{this.remove()}">`;
  }

  function renderFeatured() {
    if (!els.featuredGrid) return;
    const featured = state.articles.filter((item) => item.featured).slice(0, 3);
    if (!featured.length) {
      els.featuredGrid.innerHTML = "";
      return;
    }

    const [lead, ...secondary] = featured;
    const leadCat = getCategoryClass(lead.category);

    const leadHtml = `
      <a class="featured-card featured-lead" href="${escapeHtml(lead.url)}">
        <div class="card-art card-art--${leadCat}">
          <span class="card-art-label">Editor's Pick</span>
          ${getCardImage(lead)}
          ${getIconSvg(lead.icon)}
        </div>
        <div class="card-body">
          <div class="card-meta">
            <span class="cat-tag cat-tag--${leadCat}">${escapeHtml(lead.category)}</span>
            <span>${escapeHtml(formatDate(lead.date))}${lead.readTime ? " · " + escapeHtml(lead.readTime) : ""}</span>
          </div>
          <h3>${escapeHtml(lead.title)}</h3>
          <p class="card-summary">${escapeHtml(lead.summary)}</p>
          <span class="card-footer-link">Read full buying guide ${ARROW_SVG}</span>
        </div>
      </a>
    `;

    const secondaryHtml = secondary
      .map((item) => {
        const catClass = getCategoryClass(item.category);
        return `
          <a class="featured-card featured-sub" href="${escapeHtml(item.url)}">
            <div class="card-art card-art--${catClass}">
              <span class="card-art-label">Featured</span>
              ${getCardImage(item)}
              ${getIconSvg(item.icon)}
            </div>
            <div class="card-body">
              <div class="card-meta">
                <span class="cat-tag cat-tag--${catClass}">${escapeHtml(item.category)}</span>
                <span>${escapeHtml(formatDate(item.date))}</span>
              </div>
              <h3>${escapeHtml(item.title)}</h3>
              <p class="card-summary">${escapeHtml(item.summary)}</p>
              <span class="card-footer-link">Read review ${ARROW_SVG}</span>
            </div>
          </a>
        `;
      })
      .join("");

    els.featuredGrid.innerHTML = `
      ${leadHtml}
      <div class="featured-secondary-stack">${secondaryHtml}</div>
    `;
  }

  function getFilteredArticles() {
    const query = state.searchQuery.trim().toLowerCase();
    return state.articles.filter((article) => {
      const matchesCat =
        state.activeCategory === "All" || article.category === state.activeCategory;
      if (!matchesCat) return false;
      if (!query) return true;
      const haystack = `${article.title} ${article.summary} ${article.category}`.toLowerCase();
      return haystack.includes(query);
    });
  }

  function renderGrid() {
    if (!els.articlesGrid) return;
    const filtered = getFilteredArticles();

    if (els.resultsMeta) {
      const catLabel =
        state.activeCategory === "All" ? "all categories" : state.activeCategory;
      const queryPart = state.searchQuery.trim()
        ? ` matching "${state.searchQuery.trim()}"`
        : "";
      els.resultsMeta.textContent = `Showing ${filtered.length} ${
        filtered.length === 1 ? "review" : "reviews"
      } in ${catLabel}${queryPart}.`;
    }

    if (!filtered.length) {
      els.articlesGrid.innerHTML = `
        <div class="empty-state">
          <h3>No matching reviews found</h3>
          <p>Try clearing your search keyword or switching to <strong>All Reviews</strong>.</p>
          <button type="button" class="btn-secondary" id="reset-filters-btn">Show all reviews</button>
        </div>
      `;
      const resetBtn = document.getElementById("reset-filters-btn");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          state.activeCategory = "All";
          state.searchQuery = "";
          if (els.searchInput) els.searchInput.value = "";
          syncActiveButtons();
          renderGrid();
        });
      }
      return;
    }

    els.articlesGrid.innerHTML = filtered
      .map((item) => {
        const catClass = getCategoryClass(item.category);
        return `
          <a class="article-card" href="${escapeHtml(item.url)}">
            <div class="card-art card-art--${catClass}">
              <span class="card-art-label">${escapeHtml(item.category)}</span>
              ${getCardImage(item)}
              ${getIconSvg(item.icon)}
            </div>
            <div class="card-body">
              <div class="card-meta">
                <span class="cat-tag cat-tag--${catClass}">${escapeHtml(item.category)}</span>
                <span>${escapeHtml(formatDate(item.date))}</span>
              </div>
              <h3>${escapeHtml(item.title)}</h3>
              <p class="card-summary">${escapeHtml(item.summary)}</p>
              <span class="card-footer-link">Read full review ${ARROW_SVG}</span>
            </div>
          </a>
        `;
      })
      .join("");
  }

  function syncActiveButtons() {
    els.filterButtons.forEach((btn) => {
      const active = btn.getAttribute("data-filter") === state.activeCategory;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    els.navFilterLinks.forEach((link) => {
      const active = link.getAttribute("data-nav-filter") === state.activeCategory;
      link.classList.toggle("active", active);
    });
  }

  function setCategory(category, shouldScroll) {
    state.activeCategory = category;
    syncActiveButtons();
    renderGrid();
    if (shouldScroll) {
      const catalog = document.getElementById("reviews-catalog");
      if (catalog) catalog.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function bindEvents() {
    els.filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        setCategory(btn.getAttribute("data-filter") || "All", false);
      });
    });

    els.navFilterLinks.forEach((link) => {
      link.addEventListener("click", (event) => {
        const targetCat = link.getAttribute("data-nav-filter");
        if (targetCat && els.articlesGrid) {
          event.preventDefault();
          setCategory(targetCat, true);
          if (els.siteNav) els.siteNav.classList.remove("open");
          if (els.mobileMenuBtn) els.mobileMenuBtn.setAttribute("aria-expanded", "false");
        }
      });
    });

    if (els.searchInput) {
      els.searchInput.addEventListener("input", (event) => {
        state.searchQuery = event.target.value;
        renderGrid();
      });
    }

    if (els.mobileMenuBtn && els.siteNav) {
      els.mobileMenuBtn.addEventListener("click", () => {
        const isOpen = els.siteNav.classList.toggle("open");
        els.mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
      });
    }
  }

  function applyUrlCategoryParam() {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get("category");
    if (cat === "Tech & Gadgets" || cat === "Pet Gear") {
      state.activeCategory = cat;
      syncActiveButtons();
      return true;
    }
    return false;
  }

  async function init() {
    if (els.yearSpan) {
      els.yearSpan.textContent = String(new Date().getFullYear());
    }
    bindEvents();
    const hasParam = applyUrlCategoryParam();

    try {
      const response = await fetch("data/articles.json", { cache: "no-store" });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const data = await response.json();
      if (!Array.isArray(data)) {
        throw new Error("articles.json must contain a JSON array");
      }
      state.articles = data.slice().sort((a, b) => (b.date || "").localeCompare(a.date || ""));
      renderFeatured();
      renderGrid();
      if (hasParam) {
        const catalog = document.getElementById("reviews-catalog");
        if (catalog) catalog.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } catch (error) {
      if (els.articlesGrid) {
        els.articlesGrid.innerHTML = `
          <div class="empty-state">
            <h3>Unable to load reviews</h3>
            <p>Please serve this site over HTTP (for example via GitHub Pages or <code>python3 -m http.server</code>) so <code>data/articles.json</code> can load properly.</p>
          </div>
        `;
      }
      console.error("Failed to load data/articles.json:", error);
    }
  }

  init();
})();
