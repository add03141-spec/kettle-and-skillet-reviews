# AGENT_GUIDE.md — Multi-Agent Handoff & Maintenance Specification

> **Read this file completely before adding, modifying, or removing any page or article in this repository.**
> Every rule here keeps Kettle & Skillet fast (zero-build static architecture), visually distinct from its sister sites Desk & Paw and Tech & Tails (deep roast brown #3E2723 + terracotta #D84315, Playfair Display headings), and strictly compliant with US Amazon Associates and FTC guidelines.

---

## 1. Architecture & Directory Structure

| Path | Responsibility | Notes |
| --- | --- | --- |
| `index.html` | Magazine homepage | Dynamically renders featured cards and catalog from `data/articles.json` via `js/main.js`. Do NOT hardcode article cards inside `index.html`. |
| `about.html` | Editorial methodology | Must remain linked in global footer and header nav. |
| `privacy.html` | Privacy policy | Includes cookie, Amazon Associates, CCPA/GDPR, and future Google AdSense disclosures. |
| `disclaimer.html` | Affiliate & FTC disclaimer | Includes required Amazon Associates statement and medical/vet disclaimers. |
| `css/style.css` | Shared design system | Single stylesheet for all pages (`css/style.css` from root, `../css/style.css` from `posts/`). |
| `js/main.js` | Homepage runtime | Fetches `data/articles.json`, renders cards with inline SVG art (`ICON_SVGS`), handles category filtering & search. |
| `js/post.js` | Article/page helper | Powers reading progress bar (`#reading-progress`), mobile nav toggle, and footer year. |
| `data/articles.json` | Single source of truth | JSON array consumed by `index.html`. |
| `posts/*.html` | Individual review guides | Self-contained HTML5 files referencing `../css/style.css` and `../js/post.js`. |
| `sitemap.xml` | Search engine sitemap | Lists the homepage, static pages, and every `posts/*.html` article with absolute GitHub Pages URLs. Update it whenever a page is added, removed, or renamed. |
| `robots.txt` | Crawler directives | Allows crawling and points search engines to `sitemap.xml`. |
| `google112a2b768178bf14.html` | Google Search Console verification | Ownership verification file for the GitHub Pages URL-prefix property. Do not edit or delete it. |

**Zero-Build Rule:** Only pure HTML5, CSS3, and Vanilla ES6 JavaScript are allowed. Do not introduce React, Vite, Tailwind, npm dependencies, or server-side templates. Always use **relative paths** so GitHub Pages subpath hosting (`/kettle-and-skillet-reviews/`, live at https://add03141-spec.github.io/kettle-and-skillet-reviews/) works without broken links.

---

## 2. Non-Negotiable Amazon Associates & FTC Compliance Rules

Every new or edited article MUST satisfy all four rules:

1. **Exact Disclosure Sentence (Required Twice per Article):**
   Include verbatim in the top `.article-disclosure` box AND inside `.footer-compliance`:
   ```text
   As an Amazon Associate I earn from qualifying purchases.
   ```
2. **No External Amazon Product Images:**
   Never insert `<img>` tags at all. Never use Amazon CDN images or third-party hotlinked photos. Use pure CSS backgrounds and inline `<svg>` vector icons instead.
3. **No Hardcoded Dollar Amounts:**
   Do NOT write specific currency amounts like `$49`, `$129.99`, or `under $100` anywhere in copy, tables, summaries, or metadata. Always use relative tier badges:
   - `$ Budget`
   - `$$ Mid-Range`
   - `$$$ Premium`
   (In prose, use phrases like "budget-friendly tier", "mid-range tier", or "premium tier".)
4. **Affiliate Link Format & Tag:**
   All outbound Amazon CTAs must use the live tag below, exactly 4 `Check Latest Price on Amazon` buttons per article (one per product; no extra Amazon links in the comparison table):
   ```html
   <a class="amazon-cta-btn" href="https://www.amazon.com/s?k=URL+Encoded+Product+Name&tag=01zheming20-20" target="_blank" rel="nofollow sponsored noopener">
     Check Latest Price on Amazon
     <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 3h6v6M17 3L9 11M15 11v5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/></svg>
   </a>
   ```
   - Never drop or change `tag=01zheming20-20` without the repo owner's instruction.
   - Always include `target="_blank" rel="nofollow sponsored noopener"`.

---

## 3. CSS Classes & HTML Article Template Contract

### Required Key Classes (defined in `css/style.css`)

| Class | Purpose |
| --- | --- |
| `.article-disclosure` | Top-of-article FTC + Amazon Associates disclosure callout |
| `.article-hero-banner--tech` / `--pet` | Pure CSS/SVG category banner beneath the byline |
| `.toc-box` + `.toc-list` | Quick-jump table of contents |
| `.guide-grid` + `.guide-item` | 2-column Buying Guide criteria cards |
| `.table-wrap` + `.comparison-table` | Horizontally scrollable spec comparison table |
| `.price-tier` | Pill badge showing `$ Budget`, `$$ Mid-Range`, or `$$$ Premium` |
| `.table-cta-link` | Compact Amazon CTA link inside comparison table cells |
| `.product-card` | Wrapper for each product deep-dive review |
| `.product-icon-badge--tech` / `--pet` | Inline SVG icon tile in the product card header |
| `.award-label` | Short editorial pick badge (`Best Overall`, `Best Budget`, etc.) |
| `.pros-cons-grid` (`.pros-box` / `.cons-box`) | Side-by-side Pros & Cons blocks |
| `.best-for-line` | Highlighted "Best For:" summary row |
| `.amazon-cta-btn` | **Primary high-converting CTA button** (`Check Latest Price on Amazon`) |
| `.verdict-box` | Final recommendation summary box |

### Category Accent Modifiers

- For **`Coffee Brewing`**: use `--tech` modifiers (`.cat-tag--tech`, `.article-hero-banner--tech`, `.product-icon-badge--tech`).
- For **`Kitchen Essentials`**: use `--pet` modifiers (`.cat-tag--pet`, `.article-hero-banner--pet`, `.product-icon-badge--pet`).

### Minimal Skeleton for New Articles (`posts/<slug>.html`)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>[Article Title] — Kettle &amp; Skillet</title>
  <meta name="description" content="[150-char summary with no dollar amounts]">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800&family=Source+Sans+3:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="icon" href="../favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="../css/style.css">
</head>
<body>
  <div class="reading-progress" id="reading-progress" aria-hidden="true"></div>
  <!-- Copy <header class="site-header"> from an existing post (note ../ prefixes) -->
  <main class="article-main">
    <article class="article-container">
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="../index.html">Home</a> <span>/</span>
        <a href="../index.html?category=Coffee+Brewing">Tech &amp; Gadgets</a> <span>/</span>
        <span>[Short Label]</span>
      </nav>

      <header class="article-header">
        <span class="cat-tag cat-tag--tech">Coffee Brewing</span>
        <h1>[Compelling H1 Title]</h1>
        <p class="article-dek">[Concise editorial subtitle]</p>
        <div class="article-byline">
          <span>By <strong>Kettle &amp; Skillet Editorial</strong></span>
          <span>Updated <time datetime="YYYY-MM-DD">Mon DD, YYYY</time></span>
          <span>6 min read</span>
        </div>
      </header>

      <aside class="article-disclosure" aria-label="Affiliate disclosure">
        <strong>Affiliate Disclosure:</strong> As an Amazon Associate I earn from qualifying purchases. We research specs and recommend products independently; see our <a href="../disclaimer.html">full disclaimer</a>.
      </aside>

      <!-- .article-hero-banner, intro, .toc-box, #buying-guide (4 criteria), #comparison (4 products), #picks (.product-card × 4, ~1,000 words total), #verdict -->
    </article>
  </main>
  <!-- Copy <footer class="site-footer"> from an existing post (note ../ prefixes) -->
  <script src="../js/post.js"></script>
</body>
</html>
```

---

## 4. `data/articles.json` Update Rules

Whenever you add a file inside `posts/`, append a matching object to the array in `data/articles.json` and add the article's absolute GitHub Pages URL (with its `date` as `<lastmod>`) to `sitemap.xml`:

```json
{
  "id": "unique-kebab-case-id",
  "title": "Exact H1 Title of the Review",
  "category": "Coffee Brewing",
  "summary": "One crisp sentence (18–26 words) with no dollar signs.",
  "url": "posts/your-new-slug.html",
  "date": "YYYY-MM-DD",
  "readTime": "6 min read",
  "icon": "grinder",
  "featured": false
}
```

### Field Constraints

- `id` — Unique slug across the entire array.
- `category` — MUST be strictly `"Coffee Brewing"` or `"Kitchen Essentials"` (exact spelling and capitalization; filter buttons depend on this).
- `url` — Relative path from repo root (`posts/<filename>.html`).
- `date` — ISO format `YYYY-MM-DD`; homepage sorts newest-first automatically.
- `featured` — Boolean (`true` / `false`). The homepage displays up to **3** featured articles (`featured: true`) in the Editor's Selection band.
- `icon` — Matches a key inside `ICON_SVGS` in `js/main.js`:
  - Coffee keys: `grinder`, `kettle`, `espresso`, `scale`, `frother`
  - Kitchen keys: `airfryer`, `dutchoven`, `thermometer`, `knife`, `sealer`
  - Fallback key: `default` (add new inline SVG keys to `ICON_SVGS` in `js/main.js` if desired).

---

## 5. Pre-Commit Verification Checklist

Before committing new articles, run these quick checks from the repo root:

1. **Validate JSON syntax:**
   ```bash
   python3 -c 'import json; d=json.load(open("data/articles.json")); assert len(d)>0; print(len(d), "articles valid")'
   ```
2. **Check for accidental dollar amounts:**
   ```bash
   grep -rnE '\$[0-9]+' posts/ data/ index.html about.html privacy.html disclaimer.html || echo "PASS: No hardcoded dollar amounts"
   ```
3. **Check for forbidden Amazon image URLs:**
   ```bash
   grep -rniE '<img|media-amazon|images-na\.ssl-images-amazon' index.html about.html privacy.html disclaimer.html posts/ || echo "PASS: No external Amazon image URLs"
   ```
4. **Verify exact disclosure string across all pages:**
   ```bash
   grep -rL "As an Amazon Associate I earn from qualifying purchases." index.html about.html privacy.html disclaimer.html posts/*.html || echo "PASS: All pages contain required disclosure"
   ```
5. **Verify all `data/articles.json` URLs resolve to real files** and preview locally via `python3 -m http.server`.
6. **Validate `sitemap.xml`** (well-formed XML; every `<loc>` maps to a real page, including each new article):
   ```bash
   python3 -c 'import xml.etree.ElementTree as ET; r=ET.parse("sitemap.xml").getroot(); ns={"s":"http://www.sitemaps.org/schemas/sitemap/0.9"}; print(len(r.findall("s:url",ns)), "sitemap URLs valid")'
   ```

---

## 6. SEO Head Tags & Related Guides (required in every article, added 2026-12-26)

Every article in `posts/` MUST include, in addition to the §3 skeleton:

1. **Canonical + Open Graph + Article JSON-LD in `<head>`** (before the font preconnect links), using the article's absolute GitHub Pages URL and its `data/articles.json` title/summary/date/category. No fake ratings, no fake author credentials:
   ```html
   <link rel="canonical" href="https://add03141-spec.github.io/kettle-and-skillet-reviews/posts/<slug>.html">
   <meta property="og:type" content="article">
   <meta property="og:title" content="[Article Title]">
   <meta property="og:description" content="[articles.json summary]">
   <meta property="og:url" content="https://add03141-spec.github.io/kettle-and-skillet-reviews/posts/<slug>.html">
   <script type="application/ld+json">{"@context":"https://schema.org","@type":"Article","headline":"[Article Title]","description":"[summary]","datePublished":"YYYY-MM-DD","mainEntityOfPage":"https://add03141-spec.github.io/kettle-and-skillet-reviews/posts/<slug>.html","articleSection":"[Category]"}</script>
   ```
2. **Static Related Guides block** immediately before `<div class="article-nav-bottom">`: exactly 3 relative internal links to other articles (same category first, then other categories), plain HTML, no JS:
   ```html
   <nav class="related-guides" aria-label="Related guides">
     <h2>Related Guides</h2>
     <ul>
       <li><a href="<other-slug>.html">[Other Article Title]</a></li>
       <!-- ×3 -->
     </ul>
   </nav>
   ```
   The `.related-guides` styles live in `css/style.css`; do not inline them.
