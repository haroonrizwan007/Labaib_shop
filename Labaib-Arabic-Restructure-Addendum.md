# Addendum — Arabic Restructure Plan

**Context update:** English (`labaib.com/`) is **frozen** — every legitimate slug is preserved exactly, no structural changes (it holds your off-page link equity). The **Arabic** store (`labaib.com/ar/`) was never properly set up, so we are **free to restructure it** into a clean, maintainable form. This addendum supersedes the Arabic sections of the main report.

---

## 1. What's actually wrong with the current Arabic URLs

The crawl shows the Arabic store is structurally inconsistent with English and internally messy:

| Content | Current Arabic pattern | English (frozen) equivalent | Problem |
|---|---|---|---|
| Products | `/ar/shop/{slug}/` | `/{slug}/` (root) | Extra `/shop/` segment — doesn't mirror EN |
| Product categories | `/ar/category/{slug}/` | `/collections/shop/{slug}/` | Different base path entirely |
| Blog posts | `/ar/{slug}/` | `/blog/{slug}/` | No `/blog/` segment; collides with the page namespace |
| Pages | `/ar/{slug}/` | `/{slug}/` | OK (already mirrors) |
| Portfolio | `/ar/portfolio/portfolio-1…11/` | — | WoodMart theme demo content, not real |

Additional issues:
- **Mixed slug languages.** Arabic product slugs are inconsistent — some English (`labaib-nori-marino-perfume`), some Arabic (`قبعات-كوفي-مزيج-من-الأصالة`). No single convention.
- **Namespace collision.** Blog posts and pages both live at `/ar/{slug}/`, so the two content types share one path space.
- **Arabic posts are English content.** The 11 "Arabic" blog posts are actually English-language perfume guides sitting under `/ar/`. So `/ar/` today isn't really an Arabic experience — it's a near-duplicate of the English store on a prefix.

---

## 2. Recommended target structure — a pure mirror of English

The cleanest rule: **`Arabic URL = /ar + (the English path)`.** Apply this and the two stores become perfectly symmetric, which makes hreflang trivial, routing logic identical, and future maintenance simple.

```
                 English (FROZEN)                 Arabic (NEW — mirrored)
Products         /{slug}/                          /ar/{slug}/
Product cats     /collections/shop/{slug}/         /ar/collections/shop/{slug}/
Blog posts       /blog/{slug}/                     /ar/blog/{slug}/
Blog categories  /blog/category/{slug}/            /ar/blog/category/{slug}/
Pages            /{slug}/                          /ar/{slug}/
Shop listing     /shop/                            /ar/shop/
```

The four Arabic changes this requires:
1. **Products:** drop the `/shop/` segment → `/ar/shop/labaib-nori-marino-perfume/` becomes `/ar/labaib-nori-marino-perfume/`.
2. **Categories:** rebase `/ar/category/…` → `/ar/collections/shop/…`.
3. **Blog posts:** add the `/blog/` segment → `/ar/blog/{slug}/` (this also removes the page/post namespace collision).
4. **Portfolio:** retire the 12 theme-demo URLs with `410 Gone`.

Pages stay exactly where they are.

---

## 3. Critical caveat — "untouched" still needs redirects

Even though the Arabic store had little SEO investment, those old Arabic URLs **are indexed** (they're in your live sitemaps). When you restructure, you must still **301-redirect every old Arabic URL to its new one.** The risk of skipping this is low because there's little equity, but redirects are free insurance against losing the little that exists and against leaving dead URLs in Google's index. Everything is mapped in `AR_REDIRECT_MAP.csv` (84 URLs).

---

## 4. Slug-language decision (your call — here's the recommendation)

Now that Arabic is editable, you have a fork:

- **Option A — keep each product's existing slug string**, only change the path structure. Zero content work, fastest, still gives you the clean mirror. Recommended as the **launch baseline.**
- **Option B — convert descriptive slugs (and content) to Arabic** over time for genuine Arabic-search visibility (e.g. an Arabic-speaking shopper searches in Arabic, and an Arabic slug + Arabic title + Arabic body ranks far better). This is a content project, not a migration task — do it gradually *after* launch, redirecting each changed slug as you go.

Keep brand/product names that are inherently English (e.g. `labaib-nori-marino-perfume`) in English regardless — transliterating those helps no one.

> Strategic note: if the Arabic store is meant to serve Arabic speakers, the bigger lever is **translating the content**, not just the URLs. Right now `/ar/` is mostly English text. Decide whether `/ar/` is a true Arabic localization (then translate titles, descriptions, blog posts) or just a secondary catalog. The URL structure here supports either choice.

---

## 5. Updated Next.js routing (Arabic side)

Because Arabic now mirrors English, the route tree under `app/ar/` is the same shape as the root:

```
app/
├─ [slug]/page.tsx                 # EN products + pages
├─ collections/shop/[category]/…
├─ blog/[slug]/…
└─ ar/
   ├─ [slug]/page.tsx              # AR products + AR pages (resolve type via CMS, like EN root)
   ├─ collections/shop/[category]/page.tsx
   ├─ blog/
   │   ├─ [slug]/page.tsx          # AR posts (now correctly separated)
   │   └─ category/[slug]/page.tsx
   ├─ shop/page.tsx
   └─ sitemap.ts
```

Handle `/ar/` as a locale prefix with the default locale (English) at root and Arabic prefixed — the standard Next.js i18n routing pattern. Set `dir="rtl"` and `lang="ar"` on the `/ar/` layout.

---

## 6. hreflang — note the slugs differ between locales

With the mirror structure the *paths* line up, but the *slugs* often won't (English product slug vs an Arabic product slug). So you **cannot** build hreflang pairs by string manipulation (`/x/` ↔ `/ar/x/`). The EN↔AR pairing must come from the **CMS translation relationship** (WPML/Polylang link the two posts/products). Make sure your WordPress data layer (WPGraphQL/REST) exposes that translation link so Next.js can emit the correct counterpart URL for each page.

```tsx
// Each AR page declares its EN counterpart (and vice-versa), sourced from the CMS link
alternates: {
  canonical: 'https://labaib.com/ar/{ar-slug}/',
  languages: {
    'en':       'https://labaib.com/{en-slug}/',
    'ar':       'https://labaib.com/ar/{ar-slug}/',
    'x-default':'https://labaib.com/{en-slug}/',
  },
}
```

---

## 7. Arabic-specific launch checklist

- [ ] Apply the 4 structural changes; pages unchanged.
- [ ] Load all 84 entries from `AR_REDIRECT_MAP.csv` as 301s (12 portfolio URLs → 410).
- [ ] Confirm every new Arabic URL returns 200 on staging; every old one 301s in a single hop.
- [ ] Verify no English (frozen) URL changed — diff the EN crawl before/after to prove it.
- [ ] hreflang reciprocity validated using the CMS translation links (not string matching).
- [ ] `dir="rtl"`, `lang="ar"`, Arabic number/price formatting (PKR) on `/ar/`.
- [ ] New Arabic sitemap lists only the new URLs; old Arabic URLs removed from any sitemap.
- [ ] (Optional, post-launch) begin translating `/ar/` content + migrating to Arabic slugs, redirecting as you go.

---

## Attachment

| File | What it is |
|---|---|
| `AR_REDIRECT_MAP.csv` | All 84 Arabic URLs: old → new (or 410), by type, with the reason for each change |

Use this alongside the main `REDIRECT_MAP.csv` (which now governs only the frozen English side).
