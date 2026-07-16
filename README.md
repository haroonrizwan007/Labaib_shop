# Labaib — Premium Perfume & Attar E-Commerce Website

> **لبيك** — A luxury fragrance and lifestyle brand rooted in Islamic heritage. This repository contains the Next.js frontend for the Labaib e-commerce homepage.

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Tech Stack](#2-tech-stack)
3. [Project Structure](#3-project-structure)
4. [Component Hierarchy](#4-component-hierarchy)
5. [Image Assets](#5-image-assets)
6. [Section-by-Section Component Reference](#6-section-by-section-component-reference)
7. [CSS Architecture & Design Tokens](#7-css-architecture--design-tokens)
8. [Color Palette](#8-color-palette)
9. [Typography](#9-typography)
10. [Responsive Breakpoints](#10-responsive-breakpoints)
11. [Navigation Structure](#11-navigation-structure)
12. [Planned Sections (Not Yet Built)](#12-planned-sections-not-yet-built)
13. [Installation & Setup](#13-installation--setup)
14. [Environment Variables](#14-environment-variables)
15. [Scripts](#15-scripts)
16. [Deployment](#16-deployment)
17. [Image Migration Guide](#17-image-migration-guide)

---

## 1. Project Overview

| Field         | Value                                                  |
|---------------|--------------------------------------------------------|
| Brand         | Labaib (لبيك)                                         |
| Tagline       | "Where Scent Meets Soul"                               |
| Category      | Premium Perfumes, Attars, Abayas, Islamic Lifestyle    |
| Market        | Pakistan (PKR pricing)                                 |
| Theme         | Black & Gold luxury with Arabic/Islamic aesthetic      |
| Design        | Mobile-first, fully responsive                         |

The homepage is structured as a single-page marketing experience with the following above-the-fold layout and sequential scroll sections below.

---

## 2. Tech Stack

| Layer          | Technology               | Version   | Notes                              |
|----------------|--------------------------|-----------|------------------------------------|
| Framework      | Next.js                  | ^15.3.3   | App Router, `trailingSlash: true`  |
| UI Library     | React                    | ^19.1.0   |                                    |
| Language       | TypeScript               | ^5.8.0    | Strict mode enabled                |
| Styling        | Pure CSS (globals.css)   | —         | CSS custom properties (variables)  |
| Font           | Roboto (Google Fonts)    | —         | Loaded via `<link>` in layout      |
| Image Opt.     | Next.js `<Image />`      | Built-in  | fill, priority, quality props used |
| Animations     | CSS transitions          | —         | Hover, transform, opacity          |
| Routing        | Next.js Link             | Built-in  | Client-side navigation             |

> **Note:** GSAP, Framer Motion, Swiper.js, and Tailwind CSS are listed in the design brief as planned additions but are **not yet installed** in `package.json`. All current animations are CSS-only.

---

## 3. Project Structure

```
D:\labaib\
│
├── app/                          # Next.js App Router root
│   ├── layout.tsx                # Root layout — metadata, font, body wrapper
│   ├── page.tsx                  # Homepage — composes all section components
│   └── globals.css               # All styles — CSS variables, resets, components
│
├── components/                   # Reusable React section components
│   ├── TopBar.tsx                # Announcement bar (promo code banner)
│   ├── Header.tsx                # Logo, search, account, cart, mobile menu
│   ├── HeroBanner.tsx            # Full-viewport hero with CTA buttons
│   ├── CategorySection.tsx       # "Shop by Category" — circular image carousel
│   ├── TrendingSection.tsx       # "Trending Now" — 2x2 banner grid
│   ├── TrustBadges.tsx           # 4 trust icons (quality, ingredients, delivery, payment)
│   ├── StorySection.tsx          # Brand story with fullscreen background image
│   ├── FragranceWheel.tsx        # Tabbed product grid (Woody/Floral/Oriental/Fresh)
│   ├── RitualSection.tsx         # 3-step "The Labaib Ritual" experience guide
│   └── IngredientsSection.tsx    # 5 ingredient cards + Arabic calligraphy display
│
├── public/
│   └── images/                   # All optimized web images served by Next.js
│       ├── logo.png
│       ├── banner-bg.png
│       ├── ideal-man.png
│       ├── rare-pearls.png
│       ├── midnight-echo.png
│       └── [see Image Assets section for full list]
│
├── labaib image/                 # RAW source images (design assets — NOT served)
│   └── [original .png/.jpg files from designer]
│
├── next.config.ts                # trailingSlash: true
├── tsconfig.json                 # Strict TS, bundler resolution, @/* path alias
├── package.json                  # Dependencies and npm scripts
└── README.md                     # This file
```

### Path Alias

The `@/*` alias maps to the project root:

```ts
// tsconfig.json
"paths": { "@/*": ["./*"] }

// Usage in components:
import Header from "@/components/Header";
```

---

## 4. Component Hierarchy

```
app/page.tsx
│
├── <div class="site-wrapper">
│   │
│   ├── <div class="above-fold">     ← height: 100vh flex column
│   │   ├── <TopBar />               ← ~32px promo strip
│   │   ├── <Header />               ← ~82px header + ~48px nav
│   │   └── <HeroBanner />           ← flex: 1 fills remaining viewport
│   │
│   ├── <CategorySection />          ← white bg, torn-edge borders
│   ├── <TrendingSection />          ← dark bg (#0d0d0d), 2-col banner grid
│   ├── <TrustBadges />              ← white bg, 4-col icon row
│   ├── <StorySection />             ← fullscreen bg image, centered copy
│   ├── <FragranceWheel />           ← light grey bg (#f5f5f5), tabbed products
│   ├── <RitualSection />            ← white bg, 3-step horizontal timeline
│   └── <IngredientsSection />       ← black bg, 5-col grid + Arabic calligraphy
```

---

## 5. Image Assets

### Directory Structure

All production images must be placed in `/public/images/` to be served by Next.js.
Raw design source files are in `/labaib image/` (see [Image Migration Guide](#17-image-migration-guide)).

### Branding

| File (public/images/)   | Source File (labaib image/)   | Usage                              |
|-------------------------|-------------------------------|-------------------------------------|
| `logo.png`              | `labaib logo.png`             | Header logo, mobile menu logo       |

### Hero / Banner Images

| File (public/images/)        | Source File (labaib image/)          | Used In                    | CSS Class              |
|------------------------------|--------------------------------------|----------------------------|------------------------|
| `banner-bg.png`              | `banner background imgae .png`       | `HeroBanner.tsx`           | `.hero__bg`            |
| `category-top.png`           | `Category top .png`                  | `CategorySection`, `TrustBadges` | `.categories__border-top` |
| `category-bottom.png`        | `Category bottom .png`               | `CategorySection`          | `.categories__border-bottom` |
| `art-of-fragrance.png`       | `art of fragrance.png`               | `TrendingSection` card 1   | `.trending__card-bg`   |
| `ideal-man-banner.png`       | `IDEAL MAN.png`                      | `TrendingSection` card 2   | `.trending__card-bg`   |
| `ancient-caravans.png`       | `ancient carvans .png`               | `TrendingSection` card 3   | `.trending__card-bg`   |
| `exclusive-fragrance.png`    | `exclusive fragrance .png`           | `TrendingSection` card 4   | `.trending__card-bg`   |
| `perfume-that-speaks.png`    | `perfume that speaks.png`            | `StorySection`             | `.story__bg`           |

### Category Circular Images

| File (public/images/)   | Source File (labaib image/)   | Category Label   | Route                                    |
|-------------------------|-------------------------------|------------------|------------------------------------------|
| `cat-tasbeeh.png`       | `1st Category.png`            | Tasbeeh          | `/collections/shop/tasbeeh/`             |
| `cat-janamaaz.png`      | `2nd Category.png`            | Janamaaz         | `/collections/shop/janamaz/`             |
| `cat-men.png`           | `3rd Category.png`            | Men              | `/collections/shop/perfume-for-men/`     |
| `cat-women.png`         | `4th Category.png`            | Women            | `/collections/shop/perfume-for-women/`   |
| `cat-abaya.png`         | `5th Category.png`            | Abaya            | `/collections/shop/abaya/`               |
| `cat-attar.png`         | `6th Category.png`            | Attar            | `/collections/shop/attar/`               |

### Product Images (Fragrance Wheel)

| File (public/images/)        | Source File (labaib image/)     | Product Name          | Price      | Route                      |
|------------------------------|---------------------------------|-----------------------|------------|----------------------------|
| `ameer-al-oud.png`           | `Ameer al Oud.png`              | Ameer al Oud          | PKR 1,500  | `/ameer-al-oud/`           |
| `ideal-man-perfume.png`      | `Ideal Man Perfume.png`         | Ideal Man Perfume     | PKR 3,000  | `/ideal-man-perfume/`      |
| `rare-pearls-perfume.png`    | `Rare Pearls Perfume.png`       | Rare Pearls Perfume   | PKR 2,800  | `/rare-pearls-perfume/`    |
| `midnight-echo-perfume.png`  | `Midnight Echo Perfume.png`     | Midnight Echo Perfume | PKR 1,599  | `/midnight-echo-perfume/`  |

### Ingredient Images (IngredientsSection)

| File (public/images/)   | Source File (labaib image/)   | Ingredient    | Origin                  |
|-------------------------|-------------------------------|---------------|-------------------------|
| `oud.jpg`               | `Oud.jpg`                     | Oud           | Arabian Peninsula        |
| `rose.png`              | `Rose.png`                    | Rose          | Taif, Saudi Arabia       |
| `musk.png`              | `Musk.png`                    | Musk          | Ethically Sourced        |
| `amber.png`             | `Amber.png`                   | Amber         | Eastern Resins           |
| `sandalwood.jpg`        | `Sandalwood.jpg`              | Sandalwood    | South Asian Woods        |

### Planned Images (Not Yet Integrated)

The following source files exist in `/labaib image/` and are reserved for planned sections:

| Source File (labaib image/)          | Planned Component       | Planned File (public/images/)     |
|--------------------------------------|-------------------------|-----------------------------------|
| `LABAIB PREMIUM BOX.png`             | `PremiumBox.tsx`        | `premium-box.png`                 |
| `kimono.png`                         | `Lookbook.tsx`          | `lookbook-kimono.png`             |
| `Dusty Pink Flow Chiffon Abaya.png`  | `Lookbook.tsx`          | `lookbook-dusty-pink.png`         |
| `Sage Green Chiffon Abaya.png`       | `Lookbook.tsx`          | `lookbook-sage-green.png`         |
| `HB Supermarket.jpg`                 | `VisitOutlet.tsx`       | `store-hb-supermarket.jpg`        |
| `Labaib Lahore.jpg`                  | `VisitOutlet.tsx`       | `store-lahore.jpg`                |
| `Mian Superstore.jpg`                | `VisitOutlet.tsx`       | `store-mian-superstore.jpg`       |

---

## 6. Section-by-Section Component Reference

---

### A. TopBar — `components/TopBar.tsx`

**Role:** Sticky top announcement strip for promotions.
**Background:** `var(--primary)` (`#E0B252`)
**Content:** Static text — "EID SPECIAL: FLAT 20% OFF ON ALL ATTARS – EID2026"
**Images:** None
**Interactivity:** None (static)

```
CSS classes: .top-bar, .top-bar__inner
Height: ~32px
Font: 12px, 600 weight, 1px letter-spacing, uppercase
```

**To update promo text:** Edit the string in `TopBar.tsx` directly.

---

### B. Header — `components/Header.tsx`

**Role:** Site header with logo, search, account, cart, desktop nav, and mobile slide-in menu.
**Directive:** `"use client"` — uses `useState`, `useEffect`
**Images:** `logo.png` (width: 120px, height: 50px, `priority`)

**Desktop layout (> 768px):**
```
[ Search Input ]     [ LOGO (centered) ]     [ Account | Cart(2) ]
────────────────────────────────────────────────────────────────────
[ Home | Attars | Perfumes | Abayas | Tasbeeh & Janamaaz | Gift Boxes | Reward ]
```

**Mobile layout (<= 768px):**
```
[ Burger ]     [ LOGO ]     [ Cart(2) ]
(desktop nav hidden — accessible via burger → slide-in menu)
```

**Mobile Menu Behavior:**
- Slides in from left (`translateX(-100%)` → `translateX(0)`)
- Transition: `0.4s cubic-bezier(0.22, 1, 0.36, 1)`
- Overlay darkens page (`rgba(0,0,0,0.6)`)
- `document.body.style.overflow = "hidden"` while open
- Click overlay or X button to close

**Navigation Links:**

| Label               | Route                                   |
|---------------------|-----------------------------------------|
| Home                | `/`                                     |
| Attars              | `/collections/shop/attar/`              |
| Perfumes            | `/collections/shop/perfume-for-men/`    |
| Abayas              | `/collections/shop/abaya/`              |
| Tasbeeh & Janamaaz  | `/collections/shop/tasbeeh/`            |
| Gift Boxes          | `/labaib-premium-box/`                  |
| Reward              | `/promotions/`                          |

```
CSS classes: .header-wrap, .header, .header__search, .header__logo,
             .header__actions, .header__action, .header__cart-badge,
             .header__cart-count, .header__burger,
             .nav-wrap, .nav, .nav__list, .nav__link,
             .mobile-menu, .mobile-menu--open, .mobile-menu-overlay,
             .mobile-menu-overlay--active, .mobile-menu__header,
             .mobile-menu__list, .mobile-menu__link, .mobile-menu__footer
```

---

### C. HeroBanner — `components/HeroBanner.tsx`

**Role:** Full-viewport hero section filling remaining viewport height after TopBar + Header.
**Images:** `banner-bg.png` — `fill`, `priority`, `quality={90}`, `objectFit: cover`

**Layout:**
```
[  Background Image: banner-bg.png  ]
[  Overlay: gradient left→right     ]
[                                    ]
[  Content (left-aligned, z-index 2) ]
[  ┌────────────────────────────┐    ]
[  │ | Premium Fragrances...   │    ]
[  │ WHERE SCENT                │    ]
[  │ MEETS SOUL                 │    ]
[  │ ─── A Journey of Faith...  │    ]
[  │ Description text           │    ]
[  │ [Explore Collection] [Find Your Scent] │ ]
[  └────────────────────────────┘    ]
```

**Overlay:** `linear-gradient(to right, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0.1) 100%)`

**CTA Buttons:**

| Button           | Variant      | Route                               |
|------------------|--------------|-------------------------------------|
| Explore Collection | `.btn--primary` | `/shop/`                        |
| Find Your Scent  | `.btn--outline` | `/collections/shop/perfume-for-men/` |

```
CSS classes: .hero-wrap, .hero, .hero__bg, .hero__overlay, .hero__content,
             .hero__subtitle, .hero__subtitle-bar, .hero__subtitle-text,
             .hero__heading, .hero__tagline, .hero__tagline-line,
             .hero__tagline-text, .hero__description, .hero__buttons
Font sizes: heading 64px (desktop) → 50px (tablet) → 36px (mobile) → 28px (480px)
```

---

### D. CategorySection — `components/CategorySection.tsx`

**Role:** "Shop by Category" circular image carousel.
**Directive:** `"use client"` — uses `useRef` for scroll control

**Images:** 6 circular category images (140px circles, `fill`, gold border)

**Desktop behavior:** All 6 categories displayed in a centered flex row (wrap allowed)
**Mobile behavior:** Horizontal scroll carousel with snap, arrow buttons appear

**Scroll arrows:** `scrollBy({ left: ±180, behavior: "smooth" })`
**Torn-paper edges:** `category-top.png` and `category-bottom.png` as full-width decorative borders

**Category Data:**

```ts
const categories = [
  { name: "Tasbeeh",  image: "/images/cat-tasbeeh.png",  href: "/collections/shop/tasbeeh/" },
  { name: "Janamaaz", image: "/images/cat-janamaaz.png", href: "/collections/shop/janamaz/" },
  { name: "Men",      image: "/images/cat-men.png",      href: "/collections/shop/perfume-for-men/" },
  { name: "Women",    image: "/images/cat-women.png",    href: "/collections/shop/perfume-for-women/" },
  { name: "Abaya",    image: "/images/cat-abaya.png",    href: "/collections/shop/abaya/" },
  { name: "Attar",    image: "/images/cat-attar.png",    href: "/collections/shop/attar/" },
];
```

```
CSS classes: .categories, .categories__border-top, .categories__border-bottom,
             .categories__inner, .categories__label, .categories__heading,
             .categories__carousel-wrapper, .categories__arrow,
             .categories__arrow--left, .categories__arrow--right,
             .categories__grid, .categories__item, .categories__circle,
             .categories__name
Circle size: 140px (desktop) → 120px (tablet) → 100px (mobile) → 85px (480px)
```

---

### E. TrendingSection — `components/TrendingSection.tsx`

**Role:** "Trending Now" — 2×2 promotional banner grid.
**Images:** 4 fullscreen card backgrounds (`fill`, `objectFit: cover`)

**Banner Data:**

| # | Label                                     | Heading                             | Image                    | Route                       | Badge            |
|---|-------------------------------------------|-------------------------------------|--------------------------|------------------------------|------------------|
| 1 | EXQUISITE LABAIB PERFUMES...              | DISCOVER THE ART OF FRAGRANCE       | `art-of-fragrance.png`   | `/shop/`                     | —                |
| 2 | LUXURY IN EVERY SCENT                     | IDEAL MAN                           | `ideal-man-banner.png`   | `/ideal-man-perfume/`        | —                |
| 3 | EXPLORE OUR TIMELESS ATTAR COLLECTION     | FROM ANCIENT CARAVANS TO MODERN HANDS | `ancient-caravans.png` | `/collections/shop/attar/`   | —                |
| 4 | MAKE YOURSELF REMARKABLE                  | EXCLUSIVE FRAGRANCE                 | `exclusive-fragrance.png`| `/collections/shop/exclusives/` | DISCOUNT UPTO 15% |

**Overlay:** `linear-gradient(to right, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 55%, rgba(0,0,0,0.05) 100%)`
**Card hover:** Gold border intensifies, shadow deepens

```
CSS classes: .trending, .trending__inner, .trending__header, .trending__label,
             .trending__heading, .trending__view-all, .trending__grid,
             .trending__card, .trending__card-bg, .trending__card-overlay,
             .trending__card-content, .trending__card-label, .trending__card-heading,
             .trending__card-discount, .trending__card-btn
Grid: 2 cols (desktop/tablet) → 1 col (mobile)
Aspect ratio: 16/10
```

---

### F. TrustBadges — `components/TrustBadges.tsx`

**Role:** 4 trust/feature badges displayed horizontally on white background.
**Images:** `category-top.png` as top decorative border (reused from CategorySection)
**Icons:** Inline SVG (no external icon library)

| Icon        | Title                | Subtitle              |
|-------------|----------------------|-----------------------|
| Shield+Check| Premium Quality      | Handcrafted with care |
| Gem/Diamond | Authentic Ingredients| Pure oud & attar oils |
| Truck       | Fast Delivery        | 2-4 days nationwide   |
| Lock        | Secure Payment       | Encrypted checkout    |

```
CSS classes: .trust-badges, .trust-badges__border-top, .trust-badges__inner,
             .trust-badges__item, .trust-badges__icon, .trust-badges__title,
             .trust-badges__text
Icon size: 54px box (desktop) → 46px (mobile) → 42px (480px)
Layout: flex row (desktop) → 2-col flex-wrap (mobile)
```

---

### G. StorySection — `components/StorySection.tsx`

**Role:** Fullscreen brand story with centered text over a full-bleed image.
**Images:** `perfume-that-speaks.png` — `fill`, `quality={90}`, `objectFit: cover`
**Overlay:** `rgba(0,0,0,0.35)` solid dark overlay

**Content:**
```
Perfume that speaks       ← Georgia/serif italic, 46px, gold
your story

CRAFTED FOR               ← Roboto, 18px, 800 weight, white, 3px letter-spacing
UNFORGETTABLE MOMENTS

From the rose gardens...  ← 13px, light grey

[ DISCOVER OUR STORY ]    ← .btn--outline (white border/text)
```

**CTA:** Routes to `/about/`

```
CSS classes: .story, .story__bg, .story__overlay, .story__inner,
             .story__content, .story__heading, .story__subheading,
             .story__text, .story__btn
Heading font: Georgia, 'Times New Roman', serif (only instance of serif in the project)
```

---

### H. FragranceWheel — `components/FragranceWheel.tsx`

**Role:** Tabbed product grid — "The Fragrance Wheel."
**Directive:** `"use client"` — uses `useState` for active tab

**Tabs:** `Woody` | `Floral` | `Oriental` | `Fresh`
**Default active tab:** `Woody`
**Products per tab:** 4 (same 4 products, order rotated per tab)

**Product Image Sizes:**
```tsx
sizes="(max-width: 768px) 50vw, 25vw"
```

**Products:**

| Name                  | Price       | Image                       | Route                      |
|-----------------------|-------------|-----------------------------|----------------------------|
| Ameer al Oud          | PKR 1,500   | `ameer-al-oud.png`          | `/ameer-al-oud/`           |
| Ideal Man Perfume     | PKR 3,000   | `ideal-man-perfume.png`     | `/ideal-man-perfume/`      |
| Rare Pearls Perfume   | PKR 2,800   | `rare-pearls-perfume.png`   | `/rare-pearls-perfume/`    |
| Midnight Echo Perfume | PKR 1,599   | `midnight-echo-perfume.png` | `/midnight-echo-perfume/`  |

**Card hover:** `translateY(-4px)` + deepened shadow

```
CSS classes: .fragrance, .fragrance__inner, .fragrance__label, .fragrance__heading,
             .fragrance__tabs, .fragrance__tab, .fragrance__tab--active,
             .fragrance__grid, .fragrance__card, .fragrance__card-image,
             .fragrance__card-info, .fragrance__card-name, .fragrance__card-price
Grid: 4 cols (desktop/tablet) → 2 cols (mobile)
Card aspect ratio: 1 / 1.1
```

---

### I. RitualSection — `components/RitualSection.tsx`

**Role:** "The Labaib Ritual" — 3-step experience guide.
**Images:** None
**Background:** White

**Steps:**

| # | Title             | Body Text                                          |
|---|-------------------|----------------------------------------------------|
| 01 | Choose Your Attar | Select a fragrance that resonates with your soul...  |
| 02 | Layer Your Scent  | Apply to pulse points, let notes unfold...          |
| 03 | Wear Your Abaya   | Complete your presence with an abaya...             |

**Desktop layout:** Horizontal flex row, gold horizontal line connecting numbered boxes
**Mobile layout:** Vertical column, gold vertical line between steps

**Connector logic:**
- `.ritual__connector` is a `position: absolute` horizontal bar
- On mobile it becomes `position: static`, `width: 2px`, `height: 32px` (vertical)
- The last step has no connector (`:last-child .ritual__connector { display: none }`)

```
CSS classes: .ritual, .ritual__inner, .ritual__label, .ritual__heading,
             .ritual__steps, .ritual__step, .ritual__connector,
             .ritual__number, .ritual__step-title, .ritual__step-text
Number box: 64px × 64px, border-radius: 14px, gold border
```

---

### J. IngredientsSection — `components/IngredientsSection.tsx`

**Role:** "The Ingredients We Source" — 5 ingredient cards + Arabic calligraphy tagline.
**Background:** `var(--bg-dark)` (pure black)

**Ingredient Cards:**

| Name       | Origin              | Image           | Format |
|------------|---------------------|-----------------|--------|
| Oud        | Arabian Peninsula   | `oud.jpg`       | JPG    |
| Rose       | Taif, Saudi Arabia  | `rose.png`      | PNG    |
| Musk       | Ethically Sourced   | `musk.png`      | PNG    |
| Amber      | Eastern Resins      | `amber.png`     | PNG    |
| Sandalwood | South Asian Woods   | `sandalwood.jpg`| JPG    |

**Card layout:** Image (4:5 aspect ratio, gold border) + name overlaid bottom-left + origin/description below

**Arabic Calligraphy Display:**
```
  ╭──────╮   عطر يحكي قصتك   ╭──────╮
  └──────┘                    └──────┘
      A FRAGRANCE THAT TELLS YOUR STORY
```
- Arabic text: `direction: rtl`, 52px, gold (`var(--primary)`)
- Swirl decorations: CSS `border-bottom + border-left/right` with `border-radius`
- Tagline: 12px, 5px letter-spacing, `var(--text-muted)`

```
CSS classes: .ingredients, .ingredients__inner, .ingredients__label,
             .ingredients__heading, .ingredients__grid, .ingredients__card,
             .ingredients__card-image, .ingredients__card-name, .ingredients__card-info,
             .ingredients__card-origin, .ingredients__card-desc,
             .ingredients__arabic, .ingredients__arabic-swirl,
             .ingredients__arabic-swirl--left, .ingredients__arabic-swirl--right,
             .ingredients__arabic-text, .ingredients__tagline
Grid: 5 cols (desktop) → 5 cols (tablet) → 3 cols (mobile) → 2 cols (480px)
```

---

## 7. CSS Architecture & Design Tokens

All styles live in `app/globals.css` — a single file (~2000 lines). There is no CSS modules system or Tailwind.

### CSS Custom Properties (`:root`)

```css
:root {
  --primary:       #E0B252;   /* Gold — buttons, accents, borders */
  --primary-hover: #c99d3f;   /* Darker gold for hover states */
  --font-family:   'Roboto', sans-serif;

  --bg-dark:       #000000;   /* Header, ingredient section background */
  --bg-body:       #0a0a0a;   /* Body background */
  --text-white:    #ffffff;
  --text-light:    #cccccc;
  --text-muted:    #999999;

  --container:     1350px;    /* Max content width */
}
```

### Container Width

```css
.container {
  width: 100%;
  max-width: var(--container); /* 1350px */
  margin-left: auto;
  margin-right: auto;
  padding-left: 40px;
  padding-right: 40px;
}
```

Most sections use `max-width: var(--container); margin: 0 auto; padding: Xpx 40px;` inline rather than `.container` class.

### Button System

```css
.btn            /* base: padding, font, letter-spacing, border-radius, transition */
.btn--primary   /* gold bg (#E0B252), black text */
.btn--outline   /* transparent bg, gold border & text → fills gold on hover */
```

### Section Naming Convention

CSS classes follow BEM-like naming: `.block__element--modifier`

```
.trending               /* section */
.trending__inner        /* container div */
.trending__card         /* child element */
.trending__card--active /* modifier (if needed) */
```

---

## 8. Color Palette

| Token              | Hex       | Usage                                      |
|--------------------|-----------|--------------------------------------------|
| `--primary`        | `#E0B252` | Buttons, borders, accents, gold highlights |
| `--primary-hover`  | `#c99d3f` | Button hover state                         |
| `--bg-dark`        | `#000000` | Header background, ingredients section     |
| `--bg-body`        | `#0a0a0a` | Page body background                       |
| White              | `#FFFFFF` | Category section, trust badges, ritual     |
| Near-white         | `#f5f5f5` | Fragrance Wheel section background         |
| Dark card          | `#0d0d0d` | Trending section background                |
| Mobile menu        | `#111111` | Slide-in menu background                   |
| `--text-white`     | `#cccccc` | Body text on dark backgrounds              |
| `--text-muted`     | `#999999` | Secondary/caption text                     |
| Gold border faint  | `rgba(224, 178, 82, 0.2)` | Card borders on dark sections |
| Gold border hover  | `rgba(224, 178, 82, 0.4)` | Card border on hover          |

> The design brief references `#D4AF37` — the implemented value is `#E0B252`. Update `--primary` in `:root` to change the entire site accent color.

---

## 9. Typography

### Font Loading

```tsx
// app/layout.tsx
<link
  href="https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,300;0,400;0,500;0,700;0,900;1,400&display=swap"
  rel="stylesheet"
/>
```

### Font Usage

| Typeface            | Weights          | Used In                             |
|---------------------|------------------|-------------------------------------|
| Roboto              | 300, 400, 500, 700, 900 | All UI text, headings, buttons |
| Georgia / Times New Roman (serif) | 700 | `StorySection` heading only (`font-family` inline) |

### Key Font Size Scale

| Element                    | Desktop | Tablet | Mobile | 480px |
|----------------------------|---------|--------|--------|-------|
| Hero Heading               | 64px    | 50px   | 36px   | 28px  |
| Story Heading              | 46px    | 36px   | 30px   | 24px  |
| Trending Section Heading   | 38px    | —      | 26px   | 22px  |
| Fragrance Wheel Heading    | 32px    | —      | 26px   | 22px  |
| Ritual Heading             | 32px    | —      | 24px   | 20px  |
| Ingredients Heading        | 28px    | —      | 24px   | 20px  |
| Arabic Calligraphy         | 52px    | 40px   | 30px   | 22px  |

> **Note:** Playfair Display, Noto Sans Arabic, and Tajawal are listed in the design brief as planned fonts but are not currently installed.

---

## 10. Responsive Breakpoints

The project uses 4 breakpoints defined as `max-width` media queries in `globals.css`:

| Breakpoint    | Max Width | Target Devices              |
|---------------|-----------|-----------------------------|
| Desktop       | > 1024px  | Large screens, laptops      |
| Tablet        | ≤ 1024px  | Tablets, small laptops      |
| Mobile        | ≤ 768px   | Phones (landscape + portrait)|
| Small Mobile  | ≤ 480px   | Small phones                |

### Key Responsive Behaviors

| Component        | Desktop                  | Tablet                  | Mobile (≤768px)               |
|------------------|--------------------------|-------------------------|-------------------------------|
| Header           | Search + Logo + Actions  | Slightly narrower        | Burger + Logo + Cart only     |
| Nav              | Horizontal centered row  | Gaps reduced             | Hidden (burger menu)          |
| Hero heading     | 64px                     | 50px                     | 36px                          |
| Category grid    | Flex wrap, centered       | 120px circles            | Horizontal scroll carousel    |
| Trending grid    | 2 × 2 columns             | 2 columns                | 1 column stack                |
| Trust badges     | 4-column row              | Flex wrap, gapped        | 2 × 2 grid                    |
| Fragrance grid   | 4 columns                 | 4 columns                | 2 columns                     |
| Ritual steps     | Horizontal (3 in a row)   | Horizontal               | Vertical stack                |
| Ingredients grid | 5 columns                 | 5 columns                | 3 columns                     |

---

## 11. Navigation Structure

### Desktop Nav Links

```
Home → /
Attars → /collections/shop/attar/
Perfumes → /collections/shop/perfume-for-men/
Abayas → /collections/shop/abaya/
Tasbeeh & Janamaaz → /collections/shop/tasbeeh/
Gift Boxes → /labaib-premium-box/
Reward → /promotions/
```

### Footer-Level Routes (referenced in components)

```
/shop/                          — General shop
/about/                         — Brand story
/account/                       — User account
/ideal-man-perfume/             — Product page
/ameer-al-oud/                  — Product page
/rare-pearls-perfume/           — Product page
/midnight-echo-perfume/         — Product page
/collections/shop/exclusives/   — Exclusive collection
/collections/shop/perfume-for-women/ — Women's collection
```

---

## 12. Planned Sections (Not Yet Built)

The following components are specified in the design brief but **do not yet exist** in the codebase. They should be created as new files in `/components/` and imported into `app/page.tsx`.

| # | Component File           | Section Name            | Key Images                                          | Notes                                         |
|---|--------------------------|-------------------------|-----------------------------------------------------|-----------------------------------------------|
| A | `Lookbook.tsx`           | Lookbook / Abayas       | `lookbook-kimono.png`, `lookbook-dusty-pink.png`, `lookbook-sage-green.png` | Parallax scroll, hover zoom |
| B | `PremiumBox.tsx`         | Premium Gift Box        | `premium-box.png`                                   | Countdown timer, 3D tilt effect               |
| C | `VisitOutlet.tsx`        | Visit Our Outlets       | `store-hb-supermarket.jpg`, `store-lahore.jpg`, `store-mian-superstore.jpg` | Map embed, store cards |
| D | `BuildGiftBox.tsx`       | Build a Gift Box        | None (icon-based)                                   | 3-step: Choose → Design → Send                |
| E | `InstagramFeed.tsx`      | Instagram Feed          | Instagram API or static grid                        | Masonry layout, overlay on hover              |
| F | `FindSignatureScent.tsx` | Find Your Signature Scent | None (icon-based)                                 | Mood / Occasion / Preference filters          |
| G | `Newsletter.tsx`         | Newsletter Signup       | None                                               | Email input with gold glow                    |
| H | `Footer.tsx`             | Footer                  | `logo.png`                                          | Links, social icons, copyright                |
| I | `ArabicCalligraphy.tsx`  | (merged)                | —                                                   | Currently embedded in `IngredientsSection`    |

### Suggested page.tsx order after all sections are built:

```tsx
<TopBar />
<Header />
<HeroBanner />
<CategorySection />
<TrendingSection />
<TrustBadges />
<StorySection />
<FragranceWheel />
<RitualSection />
<IngredientsSection />
<Lookbook />
<PremiumBox />
<VisitOutlet />
<BuildGiftBox />
<InstagramFeed />
<FindSignatureScent />
<Newsletter />
<Footer />
```

---

## 13. Installation & Setup

### Prerequisites

- **Node.js** — v18.17 or later (v20+ recommended)
- **npm** — v9+ (comes with Node.js)

Check your versions:

```bash
node --version
npm --version
```

### Step 1 — Clone / Open the Project

```bash
cd D:\labaib
```

### Step 2 — Install Dependencies

```bash
npm install
```

This installs:
- `next` ^15.3.3
- `react` ^19.1.0
- `react-dom` ^19.1.0
- TypeScript type definitions

### Step 3 — Add Image Assets

Copy all images from `/labaib image/` into `/public/images/` using the naming convention in the [Image Migration Guide](#17-image-migration-guide).

### Step 4 — Run Development Server

```bash
npm run dev
```

The terminal will show:
```
▲ Next.js 15.x.x
- Local:   http://localhost:3000
- Network: http://192.168.x.x:3000
```

> If port 3000 is busy, Next.js automatically uses the next available port (3001, 3002, etc.).

### Step 5 — Open in Browser

Navigate to `http://localhost:3000`

---

## 14. Environment Variables

There are currently **no required environment variables** for this project. The app runs entirely on static data and Next.js built-ins.

If environment variables become necessary (e.g., for Instagram API, CMS, or analytics), create a `.env.local` file in the project root:

```bash
# .env.local (never commit this file)
NEXT_PUBLIC_INSTAGRAM_TOKEN=your_token_here
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

Access in code:
```ts
const token = process.env.NEXT_PUBLIC_INSTAGRAM_TOKEN;
```

> Variables prefixed with `NEXT_PUBLIC_` are exposed to the browser. All others are server-only.

---

## 15. Scripts

Defined in `package.json`:

| Command          | Description                                       |
|------------------|---------------------------------------------------|
| `npm run dev`    | Start local development server with hot reload    |
| `npm run build`  | Compile TypeScript and build for production       |
| `npm run start`  | Start production server (requires `build` first)  |
| `npm run lint`   | Run ESLint on all TypeScript/TSX files            |

---

## 16. Deployment

### Vercel (Recommended)

Vercel is the official deployment platform for Next.js.

1. Push the project to a GitHub/GitLab/Bitbucket repository.

2. Go to [vercel.com](https://vercel.com) → **New Project** → Import your repository.

3. Vercel auto-detects Next.js. Leave all build settings at default:
   ```
   Framework:      Next.js
   Build Command:  npm run build
   Output Dir:     .next
   Install Cmd:    npm install
   ```

4. Click **Deploy**.

5. Add environment variables in **Project Settings → Environment Variables** (if needed).

> The `trailingSlash: true` setting in `next.config.ts` ensures URLs like `/shop/` match the existing Shopify/WordPress redirect map in `REDIRECT_MAP.csv`.

### Netlify

1. Push to a Git repository.

2. In Netlify → **New Site from Git** → Select repo.

3. Build settings:
   ```
   Build command:   npm run build
   Publish dir:     .next
   ```

4. Add plugin: **@netlify/plugin-nextjs** (auto-detected or add via `netlify.toml`)

5. Deploy.

### Manual / Static Export

If you need a fully static export (no server-side features):

```bash
# next.config.ts — add:
output: 'export'
```

```bash
npm run build
# Output in: /out directory
```

> Note: `output: 'export'` disables dynamic routes and server components. Only use for purely static deployments.

---

## 17. Image Migration Guide

Source files are in `D:\labaib\labaib image\` and must be renamed and copied to `D:\labaib\public\images\`.

### Complete Migration Map

| Source: `labaib image/`               | Destination: `public/images/`       |
|---------------------------------------|--------------------------------------|
| `labaib logo.png`                     | `logo.png`                           |
| `banner background imgae .png`        | `banner-bg.png`                      |
| `Category top .png`                   | `category-top.png`                   |
| `Category bottom .png`                | `category-bottom.png`                |
| `1st Category.png`                    | `cat-tasbeeh.png`                    |
| `2nd Category.png`                    | `cat-janamaaz.png`                   |
| `3rd Category.png`                    | `cat-men.png`                        |
| `4th Category.png`                    | `cat-women.png`                      |
| `5th Category.png`                    | `cat-abaya.png`                      |
| `6th Category.png`                    | `cat-attar.png`                      |
| `art of fragrance.png`                | `art-of-fragrance.png`               |
| `IDEAL MAN.png`                       | `ideal-man-banner.png`               |
| `ancient carvans .png`                | `ancient-caravans.png`               |
| `exclusive fragrance .png`            | `exclusive-fragrance.png`            |
| `perfume that speaks.png`             | `perfume-that-speaks.png`            |
| `Ameer al Oud.png`                    | `ameer-al-oud.png`                   |
| `Ideal Man Perfume.png`               | `ideal-man-perfume.png`              |
| `Rare Pearls Perfume.png`             | `rare-pearls-perfume.png`            |
| `Midnight Echo Perfume.png`           | `midnight-echo-perfume.png`          |
| `Oud.jpg`                             | `oud.jpg`                            |
| `Rose.png`                            | `rose.png`                           |
| `Musk.png`                            | `musk.png`                           |
| `Amber.png`                           | `amber.png`                          |
| `Sandalwood.jpg`                      | `sandalwood.jpg`                     |
| `LABAIB PREMIUM BOX.png`              | `premium-box.png`                    |
| `kimono.png`                          | `lookbook-kimono.png`                |
| `Dusty Pink Flow Chiffon Abaya.png`   | `lookbook-dusty-pink.png`            |
| `Sage Green Chiffon Abaya.png`        | `lookbook-sage-green.png`            |
| `HB Supermarket.jpg`                  | `store-hb-supermarket.jpg`           |
| `Labaib Lahore.jpg`                   | `store-lahore.jpg`                   |
| `Mian Superstore.jpg`                 | `store-mian-superstore.jpg`          |

### Windows PowerShell Migration Script

Run from the project root to copy and rename all images in one step:

```powershell
$src = ".\labaib image"
$dst = ".\public\images"

$map = @{
  "labaib logo.png"                    = "logo.png"
  "banner background imgae .png"       = "banner-bg.png"
  "Category top .png"                  = "category-top.png"
  "Category bottom .png"               = "category-bottom.png"
  "1st Category.png"                   = "cat-tasbeeh.png"
  "2nd Category.png"                   = "cat-janamaaz.png"
  "3rd Category.png"                   = "cat-men.png"
  "4th Category.png"                   = "cat-women.png"
  "5th Category.png"                   = "cat-abaya.png"
  "6th Category.png"                   = "cat-attar.png"
  "art of fragrance.png"               = "art-of-fragrance.png"
  "IDEAL MAN.png"                      = "ideal-man-banner.png"
  "ancient carvans .png"               = "ancient-caravans.png"
  "exclusive fragrance .png"           = "exclusive-fragrance.png"
  "perfume that speaks.png"            = "perfume-that-speaks.png"
  "Ameer al Oud.png"                   = "ameer-al-oud.png"
  "Ideal Man Perfume.png"              = "ideal-man-perfume.png"
  "Rare Pearls Perfume.png"            = "rare-pearls-perfume.png"
  "Midnight Echo Perfume.png"          = "midnight-echo-perfume.png"
  "Oud.jpg"                            = "oud.jpg"
  "Rose.png"                           = "rose.png"
  "Musk.png"                           = "musk.png"
  "Amber.png"                          = "amber.png"
  "Sandalwood.jpg"                     = "sandalwood.jpg"
  "LABAIB PREMIUM BOX.png"             = "premium-box.png"
  "kimono.png"                         = "lookbook-kimono.png"
  "Dusty Pink Flow Chiffon Abaya.png"  = "lookbook-dusty-pink.png"
  "Sage Green Chiffon Abaya.png"       = "lookbook-sage-green.png"
  "HB Supermarket.jpg"                 = "store-hb-supermarket.jpg"
  "Labaib Lahore.jpg"                  = "store-lahore.jpg"
  "Mian Superstore.jpg"                = "store-mian-superstore.jpg"
}

foreach ($source in $map.Keys) {
  $from = Join-Path $src $source
  $to   = Join-Path $dst $map[$source]
  if (Test-Path $from) {
    Copy-Item -Path $from -Destination $to -Force
    Write-Host "Copied: $source → $($map[$source])"
  } else {
    Write-Warning "Missing: $source"
  }
}
```

Save as `migrate-images.ps1` and run:
```powershell
powershell -ExecutionPolicy Bypass -File migrate-images.ps1
```

---

*Documentation reflects the actual codebase state as of July 2025. Planned sections are clearly marked and based on the original design brief.*
