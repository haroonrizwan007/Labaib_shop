import { unstable_cache } from "next/cache";
import { wcFetch } from "@/lib/wordpress";
import {
  PERFUME_PRODUCTS,
  type Product,
  type ScentFamily,
  type StoryPoint,
  type ProductReview,
} from "@/data/perfumes";

export type { Product } from "@/data/perfumes";

// ── WooCommerce raw types ─────────────────────────────────────────────────────

interface WCImage { id: number; src: string; name: string; alt: string }
interface WCCategoryRef { id: number; name: string; slug: string }
interface WCMetaData { key: string; value: unknown }
interface WCProduct {
  id: number;
  slug: string;
  name: string;
  price: string;
  regular_price: string;
  sale_price: string;
  images: WCImage[];
  categories: WCCategoryRef[];
  rating_count: number;
  average_rating: string;
  description: string;
  short_description: string;
  meta_data: WCMetaData[];
}

export interface WCCategory {
  id: number;
  name: string;
  slug: string;
  count: number;
}

// ── Defaults for rich fields not in WooCommerce ───────────────────────────────

const DEFAULT_POINTS: StoryPoint[] = [
  { title: "A Fragrance for Every Occasion", text: "A balanced composition that moves effortlessly from daytime confidence to evening elegance." },
  { title: "Long-Lasting Freshness", text: "Carefully layered notes leave a refined trail that stays with you throughout the day." },
  { title: "A Story in Every Bottle", text: "Inspired by modern Pakistan, each spray blends familiar warmth with a distinctive character." },
  { title: "Ingredients That Define Quality", text: "Selected fragrance oils and considered accords create a smooth, memorable finish." },
  { title: "A Commitment to Sustainability", text: "Thoughtful packaging and responsible choices help make every ritual feel more considered." },
];

const DEFAULT_REVIEWS: ProductReview[] = [
  { name: "Ahmad Raza", date: "January 16, 2026", rating: 5, text: "An elegant, confident fragrance — perfect for any occasion." },
  { name: "Sana Adnan", date: "January 18, 2026", rating: 5, text: "Natural, refreshing and impressively long lasting. Highly recommended." },
  { name: "Sami Ali", date: "June 13, 2026", rating: 5, text: "A beautifully balanced scent that stays noticeable without becoming overpowering." },
];

// ── HTML → plain text ─────────────────────────────────────────────────────────

function stripHtml(html: string | null | undefined): string {
  if (!html) return "";
  return html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

// ── Map WooCommerce product → our Product shape ───────────────────────────────

function mapProduct(wc: WCProduct): Product {
  const price = parseFloat(wc.price || wc.sale_price || wc.regular_price) || 0;
  const originalPrice = parseFloat(wc.regular_price) || price;
  const discountPct =
    originalPrice > price && originalPrice > 0
      ? `-${Math.round((1 - price / originalPrice) * 100)}%`
      : "";

  const images = wc.images.map((img) => img.src).filter(Boolean);
  const image = images[0] || "/labaib-images/product-musky-forest-main.jpg";
  const filledImages =
    images.length >= 4 ? images : [...images, ...Array(4 - images.length).fill(image)];

  const category = wc.categories[0]?.name || "Perfume";
  const rating = parseFloat(wc.average_rating) || 4.5;
  const reviewCount = wc.rating_count || 0;

  const getMeta = (key: string): string =>
    String(wc.meta_data.find((m) => m.key === key)?.value || "");

  const description =
    stripHtml(wc.description || wc.short_description) ||
    `${wc.name} — a premium fragrance crafted for effortless everyday wear.`;

  const CATEGORY_SCENT: Partial<Record<string, ScentFamily>> = {
    Attar: "Oriental",
    Men: "Fresh",
    Women: "Floral",
    Exclusives: "Floral",
    Unisex: "Woody",
    Perfume: "Woody",
    Testers: "Fresh",
    Musk: "Woody",
    Rose: "Floral",
    Oud: "Oriental",
    Mabthooth: "Oriental",
    "Body Oils": "Fresh",
    "Hair Mist": "Fresh",
  };
  const scentFamily: ScentFamily =
    (getMeta("scent_family") as ScentFamily) ||
    CATEGORY_SCENT[category] ||
    "Woody";

  return {
    id: wc.id,
    slug: wc.slug,
    name: wc.name,
    price,
    originalPrice,
    discount: discountPct,
    rating,
    reviewCount,
    image,
    images: filledImages,
    category,
    overlayText: getMeta("overlay_text") || undefined,
    scentFamily,
    fragranceNotes: {
      top: getMeta("fragrance_top") || "Fresh bergamot, crisp citrus",
      middle: getMeta("fragrance_middle") || "Lavender, jasmine, aromatic woods",
      base: getMeta("fragrance_base") || "Amber, musk, sandalwood",
    },
    description,
    sizes: [
      { label: "50ml", price },
      { label: "100ml", price: Math.round((price * 1.65) / 50) * 50 },
    ],
    story: {
      quote:
        getMeta("story_quote") ||
        `${wc.name} — a personal ritual, made to turn everyday moments into lasting memories.`,
      points: DEFAULT_POINTS,
    },
    reviews: DEFAULT_REVIEWS,
  };
}

// ── Public API ────────────────────────────────────────────────────────────────

const LIST_FIELDS = [
  "id", "slug", "name", "price", "regular_price", "sale_price",
  "images", "categories", "rating_count", "average_rating", "meta_data",
  "description", "short_description",
].join(",");

export interface GetProductsOptions {
  categoryId?: number;
  page?: number;
  perPage?: number;
}

const CACHE_TTL = 60; // seconds

/** Paginated products — cached 60 s. */
export const getProducts = unstable_cache(
  async (options: GetProductsOptions = {}): Promise<{ products: Product[]; total: number }> => {
    const params: Record<string, string | number> = {
      per_page: options.perPage ?? 12,
      page: options.page ?? 1,
      status: "publish",
      _fields: LIST_FIELDS,
    };
    if (options.categoryId) params.category = options.categoryId;
    const { data, total } = await wcFetch<WCProduct[]>("products", params);
    return { products: data.map(mapProduct), total };
  },
  ["wc-products"],
  { revalidate: CACHE_TTL }
);

/** All categories — cached 60 s. */
export const getAllCategories = unstable_cache(
  async (): Promise<WCCategory[]> => {
    try {
      const { data } = await wcFetch<WCCategory[]>("products/categories", {
        per_page: 100,
        hide_empty: 1,
      });
      return (data as WCCategory[]).filter(
        (cat) => cat.slug !== "uncategorized" && cat.count > 0
      );
    } catch {
      const names = [...new Set(PERFUME_PRODUCTS.map((p) => p.category))];
      return names.map((name, i) => ({
        id: i + 1,
        name,
        slug: name.toLowerCase().replace(/\s+/g, "-"),
        count: PERFUME_PRODUCTS.filter((p) => p.category === name).length,
      }));
    }
  },
  ["wc-categories"],
  { revalidate: CACHE_TTL }
);

/** Single category by slug — cached 60 s. */
export const getCategoryBySlug = unstable_cache(
  async (slug: string): Promise<WCCategory | undefined> => {
    try {
      const { data } = await wcFetch<WCCategory[]>("products/categories", { slug });
      return (data as WCCategory[])[0];
    } catch {
      return undefined;
    }
  },
  ["wc-category-slug"],
  { revalidate: CACHE_TTL }
);

/** Single product by slug — cached 60 s. */
export const getProductBySlug = unstable_cache(
  async (slug: string): Promise<Product | undefined> => {
    try {
      const { data } = await wcFetch<WCProduct[]>("products", { slug, status: "publish" });
      return data[0] ? mapProduct(data[0]) : undefined;
    } catch {
      return PERFUME_PRODUCTS.find((p) => p.slug === slug);
    }
  },
  ["wc-product-slug"],
  { revalidate: CACHE_TTL }
);

/** All products — cached 60 s. Falls back to static data if WC unavailable. */
export const getAllProducts = unstable_cache(
  async (): Promise<Product[]> => {
    try {
      const { products } = await getProducts({ perPage: 100, page: 1 });
      return products;
    } catch {
      return PERFUME_PRODUCTS;
    }
  },
  ["wc-all-products"],
  { revalidate: CACHE_TTL }
);

/** Products by category slug — cached 60 s. */
export const getProductsByCategory = unstable_cache(
  async (
    slug: string,
    page = 1,
    perPage = 12
  ): Promise<{ products: Product[]; total: number; category: WCCategory | undefined }> => {
    const category = await getCategoryBySlug(slug);
    if (!category) return { products: [], total: 0, category: undefined };
    const { products, total } = await getProducts({ categoryId: category.id, page, perPage });
    return { products, total, category };
  },
  ["wc-products-by-category"],
  { revalidate: CACHE_TTL }
);

/** 3 related products for product detail — cached 60 s. */
export const getRelatedProducts = unstable_cache(
  async (currentSlug: string, categoryName: string): Promise<Product[]> => {
    try {
      const allCats = await getAllCategories();
      const cat = allCats.find((c) => c.name === categoryName);

      const { products: sameCat } = await getProducts({
        categoryId: cat?.id,
        perPage: 5,
      });
      const filtered = sameCat.filter((p) => p.slug !== currentSlug);
      if (filtered.length >= 3) return filtered.slice(0, 3);

      const { products: general } = await getProducts({ perPage: 6, page: 2 });
      const extra = general.filter(
        (p) => p.slug !== currentSlug && !filtered.some((f) => f.id === p.id)
      );
      return [...filtered, ...extra].slice(0, 3);
    } catch {
      return [];
    }
  },
  ["wc-related-products"],
  { revalidate: CACHE_TTL }
);
