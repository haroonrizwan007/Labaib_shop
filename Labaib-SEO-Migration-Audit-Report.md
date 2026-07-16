# Labaib.com — SEO Audit & Headless Migration Report

**Project:** Migrate `labaib.com` (multi-directory WordPress) → Next.js front-end with WordPress as a headless CMS
**Stores:** English (`labaib.com/`) + Arabic (`labaib.com/ar/`)
**Prepared:** June 2026
**Goal:** Re-platform to Next.js without losing slugs, ranking signals, or accumulated off-page link equity — while cleaning up serious problems found during the audit.

---

## 1. Executive summary

The migration itself is very doable: your product, category, and page URLs use clean, flat, slug-based patterns that map almost 1:1 onto the Next.js App Router. If you preserve those slugs exactly and 301-redirect every old URL to its identical new URL, you keep your link equity.

**However, the audit surfaced one problem that is far more urgent than the migration:** your English blog has been compromised by a large-scale spam-injection (SEO-spam / "parasite hosting") attack. Of the ~233 unique English blog URLs in your sitemaps, only **2** are genuine Labaib content. The rest are casino, gambling, and pharma spam in a dozen languages. Your sitemap files are also duplicated and corrupted (601 raw entries collapsing to 233 unique).

If you migrate the site as-is, you will carry this spam onto your clean new platform and likely inherit (or worsen) an existing Google penalty. **The cleanup must happen before or during migration, not after.** This report tells you exactly what to keep, what to kill, and how to do both safely.

### The three things that matter most

1. **Do not migrate the spam.** Preserve the ~2 legitimate English posts and the 11 legitimate Arabic posts; serve `410 Gone` for everything else in the blog. (Section 3 & 9.)
2. **Preserve every legitimate slug 1:1** and 301-redirect old → new. The slug patterns are documented in Section 5; a ready-to-use redirect map is in `REDIRECT_MAP.csv`.
3. **Fix the hreflang / bilingual signals**, which are currently weak. EN and AR pages are not reliably cross-referencing each other. (Section 8.)

---

## 2. Critical finding — WordPress is compromised

### What's happening

Your WordPress install has been injected with spam content — a classic "Japanese keyword hack" / casino-spam variant. The attacker has been auto-publishing hundreds of posts and creating spam categories to rank for gambling and pharma terms using your domain's authority.

Evidence found directly in your live sitemaps:

- **~230 of 233 unique English blog posts** are spam. Slugs include casino/gambling/pharma content in English, German, Russian, Greek, Turkish, Korean, Portuguese, Dutch, Czech, Polish, Romanian, Bulgarian, Hungarian, Swedish, Vietnamese, and more.
- **14 spam blog categories** exist: `casino`, `apk`, `chinabridgegroup-co-uk`, `casinos-ohne-verifizierun`, `uncrossable-rush`, `ice-fishing-game`, `erectil-prospect-si`, `cystiolla-vs-alte`, `https-dundaswestfest-ca`, plus numeric junk categories `1`, `7`, `13`, `111`, `222`.
- **Corrupted sitemaps:** your three EN post sitemaps contain 601 entries but only 233 are unique — 200+ are duplicates. Duplicated, bloated sitemaps are a hallmark of an injection script and waste crawl budget.

### Why this is urgent

- Google may already be applying a manual action or algorithmic suppression to the domain. Your real products may be ranking far below their potential because the domain is polluted.
- A headless re-platform is the *perfect* moment to shed this — but only if you consciously exclude it. A naive "migrate everything in the sitemap" approach copies the infection forward.

### Immediate actions (do these this week, before migration)

1. **Secure the WordPress install first** — the hole that let this in is still open. Update WordPress core, all plugins (Rank Math, WoodMart theme), and PHP. Audit `wp-admin` users and delete any you don't recognize. Scan with Wordfence or Sucuri. Rotate all passwords and salts (`wp-config.php` keys). Check for rogue scheduled posts and unknown plugins/mu-plugins.
2. **Bulk-delete spam posts and categories** in WordPress (don't just unpublish — delete, so they 404/410). Use the `SPAM_BLOCKLIST.csv` as your worklist.
3. **Regenerate the Rank Math sitemap** after deletion and confirm it shrinks to a sane size.
4. In Google Search Console, check **Security & Manual Actions → Manual actions** and **Security issues**. If a manual action exists, you'll file a reconsideration request *after* cleanup + migration.

> You are using WordPress as a headless CMS going forward. A headless setup does **not** make you immune to this — the WordPress admin/REST layer is still publicly reachable and still the attack surface. Hardening WordPress is part of the migration, not optional.

---

## 3. Complete URL inventory

Counts below are unique URLs pulled live from your sitemap index on the audit date. Full machine-readable lists are in the attached CSVs.

| Content type | Locale | Count | Decision |
|---|---|---:|---|
| Products | EN | 104 (+`/shop/`) | **Keep — preserve 1:1** |
| Products | AR | 40 | **Keep — preserve 1:1** |
| Product categories | EN | 11 | **Keep — preserve 1:1** |
| Product categories | AR | 8 | **Keep — preserve 1:1** |
| Pages | EN | 18 | **Keep** (review 3 test pages) |
| Pages | AR | 12 | **Keep** |
| Blog posts | AR | 11 (+index) | **Keep — legitimate** |
| Blog posts | EN | 233 unique | **Keep 2, remove ~230 (spam)** |
| Blog categories | EN | 23 | **Keep 9, remove 14 (spam)** |
| Portfolio | AR | 12 | **Review — theme demo, likely remove** |
| Slider (woodmart) | EN/AR | 1 each | Internal — exclude from public sitemap |

**Legitimate English blog posts to preserve:**
- `/blog/how-to-use-solid-perfume/`
- `/blog/what-is-perfume-notes/`

(A third, `gluck-oder-konnen-was-entscheidet-uber-den-erfolg`, looks like German gambling spam — review and almost certainly remove.)

**Legitimate Arabic blog posts (all 11 are real brand content)** — perfume buying guides for the Pakistan market, e.g. `best-perfumes-for-men-in-pakistan-2025`, `best-attar-in-pakistan-a-complete-buyers-guide`, `oud-based-perfumes-for-pakistani-men-why-they-love-it`, etc. Note these sit under `/ar/` but are written in English; keep them as-is to preserve their URLs.

**Test/staging pages to review before launch:** `/only-image-issu/`, `/khurram1/`, `/page-builder/` (EN) and `/ar/khurram1/` look like developer scratch pages — confirm whether they have any backlinks before deciding to keep or `410` them.

**Pages that should never have been indexed** and should be `noindex` or blocked going forward: WordPress `woodmart_slider` URLs, `/cart/`, `/checkout/`, `/my-account/`, internal search, and any faceted-filter URLs.

---

## 4. URL-structure analysis

Your current patterns (Rank Math, multi-directory bilingual):

```
EN products    https://labaib.com/{product-slug}/                 ← flat, no /product/ prefix (good)
EN prod cats   https://labaib.com/collections/shop/{slug}/
EN (1 outlier) https://labaib.com/collections/{slug}/             ← /collections/perfume/ breaks the pattern
EN blog posts  https://labaib.com/blog/{post-slug}/
EN blog cats   https://labaib.com/blog/category/{slug}/
EN pages       https://labaib.com/{page-slug}/

AR products    https://labaib.com/ar/{product-slug}/
AR prod cats   https://labaib.com/ar/category/{arabic-slug}/      ← different base than EN's /collections/shop/
AR blog posts  https://labaib.com/ar/{post-slug}/                 ← no /blog/ segment, unlike EN
AR pages       https://labaib.com/ar/{page-slug}/
```

### Inconsistencies you've inherited (decide deliberately, then lock them in)

1. **Product-category base differs by locale.** EN uses `/collections/shop/…`; AR uses `/ar/category/…`. There is no SEO requirement that they match, and changing either one *loses* the equity on that URL. **Recommendation: keep both exactly as they are.** Consistency is nice for new sites; for a migration, preservation beats tidiness.
2. **One orphan EN category** at `/collections/perfume/` (no `/shop/`). Preserve it with its own route or a 301 to the canonical category if it's a duplicate.
3. **AR products and posts share the same path depth** (`/ar/{slug}/`) with no `/blog/` separator, while EN separates posts under `/blog/`. This means in Arabic, a product slug and a post slug live in the same namespace — your Next.js catch-all for `/ar/[slug]` must resolve type by querying the CMS (try product → page → post) and 404 cleanly if none match. (See Section 5.)
4. **Arabic slugs are URL-encoded Arabic** (e.g. `/ar/category/%d8%a7%d9%84%d8%b1%d8%ac%d8%a7%d9%84/` = `الرجال`). Next.js handles these fine, but make sure your fetch layer decodes/encodes consistently and your sitemap outputs the encoded form Google already knows.

---

## 5. Slug-preservation strategy (Next.js App Router)

The golden rule: **the new public URL string must be byte-for-byte identical to the old one.** Anything that changes needs a 301. Map the patterns to the App Router like this:

```
app/
├─ [slug]/
│   └─ page.tsx                    # EN products + EN pages (resolve type via CMS)
├─ collections/
│   ├─ [category]/page.tsx         # /collections/perfume/  (orphan)
│   └─ shop/
│       └─ [category]/page.tsx     # /collections/shop/{slug}/
├─ blog/
│   ├─ [slug]/page.tsx             # EN posts (only the 2 legit ones resolve; else 410)
│   └─ category/
│       └─ [slug]/page.tsx         # EN blog categories (legit only)
├─ shop/page.tsx                   # /shop/ listing
├─ sitemap.ts                      # EN sitemap
├─ robots.ts
└─ ar/
    ├─ [slug]/page.tsx             # AR products + AR pages + AR posts (resolve via CMS)
    ├─ category/
    │   └─ [slug]/page.tsx         # AR product categories
    ├─ blog/[slug]/page.tsx        # if you choose to separate AR posts (optional)
    ├─ shop/page.tsx
    └─ sitemap.ts                  # AR sitemap
```

### Resolving the shared `[slug]` namespace

Because EN `/{slug}/` is used by both products and pages (and AR `/ar/{slug}/` by products, pages, and posts), the catch-all page must try content types in priority order and return a real 404 when nothing matches — never a soft-404 (a 200 with "not found" text):

```tsx
// app/[slug]/page.tsx  (illustrative)
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
  const [products, pages] = await Promise.all([
    getAllProductSlugs(),   // from WP REST/GraphQL
    getAllPageSlugs(),
  ]);
  return [...products, ...pages].map((slug) => ({ slug }));
}

export default async function Page({ params }: { params: { slug: string } }) {
  const product = await getProductBySlug(params.slug);
  if (product) return <ProductView product={product} />;

  const page = await getPageBySlug(params.slug);
  if (page) return <PageView page={page} />;

  notFound(); // renders app/not-found.tsx with a real 404 status
}
```

### Rendering mode

- **Products & categories:** use **SSG with ISR** (`generateStaticParams` + `export const revalidate = 3600`). Static HTML is best for crawlability; ISR keeps price/stock fresh without a full rebuild. Trigger on-demand revalidation from WordPress on publish/update via a webhook hitting a Next.js route handler (`revalidatePath` / `revalidateTag`).
- **Cart/checkout/account:** client-side / dynamic, and `noindex`.

### A safety net so you genuinely can't lose a slug

Before launch, run an automated diff: crawl the cleaned WordPress sitemap, then for every "keep" URL, request it on the new Next.js build and assert a `200`. Any `404`/`500` is a missed route. The `REDIRECT_MAP.csv` is your source list for this check.

---

## 6. Redirect strategy

For a same-domain re-platform where slugs are preserved, **most URLs don't need a redirect at all** — the path is identical, so they just resolve on the new stack. Redirects are needed only where a URL *changes* or *dies*.

| Scenario | Action | Status |
|---|---|---|
| Slug preserved exactly (most product/category/page URLs) | No redirect needed; route resolves directly | 200 |
| URL pattern you decide to change (avoid this) | Redirect old → new | **301** |
| Spam blog post / spam category | Serve "gone" | **410** |
| Legacy `?p=123` or `/?page_id=` query URLs | Redirect to clean slug | 301 |
| `http://` and non-canonical host (e.g. `www`) | Redirect to canonical `https://labaib.com` | 301 |
| Trailing-slash mismatch | Force one form (you use trailing slash) | 301 |

### Implementation notes

- **Trailing slashes:** your WordPress URLs all end in `/`. Set `trailingSlash: true` in `next.config.js` so Next.js doesn't strip them and create a redirect storm.
- **410 vs 301 for spam:** use `410 Gone`, not `404` and not a redirect. `410` tells Google the URL is intentionally and permanently dead, which speeds removal from the index. Redirecting spam to your homepage would pass spam signals into your home page — don't.
- **Where redirects live:** static/pattern redirects go in `next.config.js` `redirects()`. For a large dynamic set (hundreds), store the map in an edge-readable source (KV / a JSON the middleware loads) and handle in `middleware.ts` so you're not hard-coding hundreds of entries.
- **Chains:** never redirect A→B→C. Always point the oldest URL straight at the final destination.

```js
// next.config.js (illustrative)
module.exports = {
  trailingSlash: true,
  async redirects() {
    return [
      { source: '/blog/category/casino', destination: '/', permanent: true }, // example only — prefer 410 for spam
    ];
  },
};
```

```ts
// middleware.ts — serve 410 for the spam blocklist
import { NextResponse } from 'next/server';
const GONE = new Set([ /* load slugs from SPAM_BLOCKLIST.csv at build time */ ]);

export function middleware(req) {
  const path = new URL(req.url).pathname;
  if (GONE.has(path)) return new NextResponse(null, { status: 410 });
  return NextResponse.next();
}
```

---

## 7. WordPress headless architecture

| Concern | Recommendation |
|---|---|
| Data layer | **WPGraphQL** (cleaner typed queries) or WP REST API. For WooCommerce products use **WPGraphQL for WooCommerce (WooGraphQL)** or the Woo REST API. |
| Hosting split | WordPress on its own subdomain/host (e.g. `cms.labaib.com`), Next.js serves `labaib.com`. Keeps the admin attack surface off the main hostname. |
| Indexing of the CMS host | `noindex` the entire CMS subdomain and `Disallow: /` in its robots.txt so `cms.labaib.com` never competes with the real site. The front-end is what Google sees. |
| Don't break the API | The CMS REST/GraphQL endpoints must stay reachable from Next.js (server-side). Don't redirect the whole WP host away or block the API paths. |
| Revalidation | WordPress webhook on save → Next.js route handler → `revalidateTag`/`revalidatePath`. |
| Media/images | Serve through `next/image`; point `loader`/`remotePatterns` at your media host. You currently use Jetpack/Photon (`i0.wp.com`) — decide whether to keep that CDN or move images behind Next.js image optimization. |
| Multilingual data | Whatever plugin currently powers `/ar/` (WPML or Polylang style) must expose locale + the EN↔AR translation link in the API so Next.js can emit correct hreflang (Section 8). |

---

## 8. hreflang & internationalization (currently weak — fix it)

You run two locales (`en` default, `ar` under `/ar/`) but the cross-language signals are not robustly in place. Every page that exists in both languages must declare its counterpart, and each must point back. Missing reciprocity is the most common hreflang failure.

```tsx
// Per-page metadata (illustrative) — emit for EVERY translated URL
export const metadata = {
  alternates: {
    canonical: 'https://labaib.com/beige-stone-front-open-abaya/',
    languages: {
      'en':      'https://labaib.com/beige-stone-front-open-abaya/',
      'ar':      'https://labaib.com/ar/{arabic-slug}/',
      'x-default':'https://labaib.com/beige-stone-front-open-abaya/',
    },
  },
};
```

Rules:
- Reciprocal: if EN points to AR, AR must point back to EN, and each points to itself.
- Include `x-default` (usually the EN/default version).
- Use correct language codes. Plain `ar` is fine; add region only if you truly target one (e.g. `ar-PK` given your Pakistan focus — but keep it consistent).
- A page with no translation should still self-reference its canonical and simply not list a counterpart.
- Mirror the same hreflang annotations inside your XML sitemaps (`xhtml:link` entries) — belt and suspenders.

> Your product/blog content is Pakistan-focused (prices in PKR, "best perfumes in Pakistan" guides). Consider whether your real audience targeting should be `en-PK` / `ar-PK`, and set country targeting accordingly. This is a positioning decision, not just a tag.

---

## 9. Sitemaps & robots

### Sitemaps

- Generate fresh sitemaps from Next.js (`app/sitemap.ts` and `app/ar/sitemap.ts`), or a sitemap index that references both. Don't carry over the corrupted Rank Math files.
- **Only include "keep" URLs** (200-status, indexable, canonical). Never list spam, `410`, `noindex`, cart/checkout, or paginated filter URLs.
- Include `<lastmod>` from real content timestamps, and the hreflang `xhtml:link` annotations.
- Keep each sitemap under 50,000 URLs / 50 MB (you're nowhere near, but the index pattern is good practice).

```ts
// app/sitemap.ts (illustrative)
import type { MetadataRoute } from 'next';
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, categories, pages, posts] = await Promise.all([
    getKeepProducts(), getKeepCategories(), getKeepPages(), getKeepBlogPosts(),
  ]);
  return [...products, ...categories, ...pages, ...posts].map((u) => ({
    url: u.loc,
    lastModified: u.lastmod,
    alternates: { languages: u.hreflang }, // emit EN/AR pair
  }));
}
```

### robots.txt

```
# robots.txt (front-end labaib.com)
User-agent: *
Allow: /
Disallow: /cart/
Disallow: /checkout/
Disallow: /my-account/
Disallow: /*?orderby=
Disallow: /*?filter
Sitemap: https://labaib.com/sitemap_index.xml
```

On the CMS host (`cms.labaib.com`): `User-agent: * / Disallow: /` plus site-wide `noindex`.

---

## 10. Structured data (you're largely missing this — big ecommerce win)

Add JSON-LD on the relevant templates. For an ecommerce store this directly affects rich results (price, ratings, availability in SERPs).

- **Product** schema on every product page: `name`, `image`, `description`, `sku`, `brand` (Labaib), `offers` (price in **PKR**, `availability`, `priceValidUntil`), and `aggregateRating`/`review` if you have reviews.
- **BreadcrumbList** on products and categories.
- **Organization** + **WebSite** (with `SearchAction`) on the home page.
- **Article** on the legitimate blog posts.
- **ItemList** on category/collection pages.

```tsx
const productLd = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: product.name,
  image: product.images,
  description: product.shortDescription,
  sku: product.sku,
  brand: { '@type': 'Brand', name: 'Labaib' },
  offers: {
    '@type': 'Offer',
    price: product.price,
    priceCurrency: 'PKR',
    availability: product.inStock
      ? 'https://schema.org/InStock'
      : 'https://schema.org/OutOfStock',
    url: product.canonicalUrl,
  },
};
// render: <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(productLd)}} />
```

Validate everything with Google's Rich Results Test and the Schema Markup Validator before launch.

---

## 11. On-page & technical SEO carry-over checklist

Things that must survive the move (they're easy to drop in a headless rebuild):

- **Title tags & meta descriptions** — pull from Rank Math's stored values via the API (Rank Math exposes them; WPGraphQL has a Rank Math/SEO add-on). Don't let Next.js auto-generate generic titles and wipe your optimized ones.
- **Canonical tags** — self-referencing canonical on every page; canonical the orphan/duplicate category variants.
- **H1/heading structure, alt text, internal links** — preserve the content model so internal link equity stays intact.
- **OpenGraph / Twitter cards** — carry over for social.
- **Core Web Vitals** — this is where Next.js should *beat* the old WoodMart/WordPress front-end. Use `next/image`, stream Server Components, lazy-load below-the-fold, preconnect to the CMS/media host, and ship minimal client JS. Target green LCP/INP/CLS; it's a ranking input and you're starting fresh.
- **404 handling** — `app/not-found.tsx` must return a true 404 status (no soft-404s).
- **Currency/locale correctness** — PKR pricing, Arabic RTL layout (`dir="rtl"` on `/ar/`).

---

## 12. Migration runbook (phased)

### Phase 0 — Cleanup & hardening (before anything else)
- [ ] Update + scan + harden WordPress; remove malicious users/plugins/scheduled posts.
- [ ] Delete all spam posts (`SPAM_BLOCKLIST.csv`) and 14 spam categories.
- [ ] Regenerate WordPress sitemap; confirm it's clean and small.
- [ ] Check GSC manual actions / security issues; note current ranking baseline.

### Phase 1 — Build (staging)
- [ ] Stand up WordPress as headless (WPGraphQL/REST + WooGraphQL).
- [ ] Build Next.js routes per Section 5; preserve every "keep" slug.
- [ ] Wire SEO meta passthrough from Rank Math, JSON-LD, hreflang, canonical.
- [ ] Generate Next.js sitemaps + robots.
- [ ] Configure `trailingSlash: true`, redirects, and the 410 middleware.

### Phase 2 — Pre-launch verification
- [ ] Run the slug-diff: every "keep" URL returns 200 on staging (use `REDIRECT_MAP.csv`).
- [ ] Every spam URL returns 410; cart/checkout `noindex`.
- [ ] hreflang reciprocity validated (Screaming Frog → "hreflang" reports).
- [ ] Rich Results Test passes for Product/Breadcrumb/Article.
- [ ] Lighthouse/CWV green on key templates.
- [ ] Crawl staging with Screaming Frog; compare against the cleaned WP crawl — zero unexpected 404s.

### Phase 3 — Launch
- [ ] Cut DNS / deploy to `labaib.com`; keep CMS on its own host (noindexed).
- [ ] Submit both sitemaps in GSC; use **URL Inspection** on a sample of top pages to force re-crawl.
- [ ] Confirm canonical host (https, non-www) redirects resolve in one hop.

### Phase 4 — Post-launch monitoring (first 4–8 weeks)
- [ ] Watch GSC **Coverage/Indexing** for spikes in 404/410 (expected for spam — good) and any drop in valid pages (bad — investigate).
- [ ] Watch **Crawl stats** — crawl budget should refocus on real pages once spam is gone.
- [ ] Track rankings/impressions for your money terms (perfumes, abayas, attar, tasbeeh).
- [ ] If a manual action existed, file a reconsideration request now that spam is removed.
- [ ] Keep old redirects live **indefinitely** (at minimum 12 months; for same-domain slug preservation, permanently).

---

## 13. Attachments

| File | What it is | How to use |
|---|---|---|
| `FULL_INVENTORY.csv` | Every URL found, typed, with a keep/remove/review decision | Master reference for the migration |
| `REDIRECT_MAP.csv` | All "keep" URLs, old → new (replace `{NEW_DOMAIN}`), 301 + match type | Drive your redirect config and the pre-launch 200-check |
| `SPAM_BLOCKLIST.csv` | Every spam/spam-suspect URL | Delete list in WordPress + 410 middleware source |

---

## Key risks to watch (summary)

1. **Migrating the spam** — the single biggest risk. Exclude it deliberately.
2. **Changing slugs "to make them consistent"** — every change costs equity. Preserve, don't tidy.
3. **Soft-404s** from the shared `[slug]` namespace — make sure `notFound()` returns a real 404.
4. **Broken hreflang reciprocity** — easy to get wrong in a headless rebuild; validate it.
5. **Lost Rank Math meta** — pipe titles/descriptions through the API, don't auto-generate.
6. **Re-infection** — if WordPress isn't hardened, the spam comes back even on the headless setup.

This report is a starting framework; the exact redirect entries and the legit-vs-spam line on the ~44 "review" blog URLs should be confirmed by hand against your backlink data (Ahrefs/GSC Links) before you finalize, so you don't accidentally 410 a spam-looking URL that happens to hold a real backlink.
