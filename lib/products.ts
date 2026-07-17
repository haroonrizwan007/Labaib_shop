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

function stripHtml(html: string): string {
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

  const scentFamily = (getMeta("scent_family") as ScentFamily) || "Woody";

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

export interface GetProductsOptions {
  categoryId?: number;
  page?: number;
  perPage?: number;
}

/** Paginated products with WooCommerce total count for real pagination. */
export async function getProducts(
  options: GetProductsOptions = {}
): Promise<{ products: Product[]; total: number }> {
  const params: Record<string, string | number> = {
    per_page: options.perPage ?? 12,
    page: options.page ?? 1,
    status: "publish",
  };
  if (options.categoryId) params.category = options.categoryId;

  const { data, total } = await wcFetch<WCProduct[]>("products", params);
  return { products: data.map(mapProduct), total };
}

/** All products (for generateStaticParams, related products, etc.).
 *  Falls back to static data if WooCommerce is unavailable. */
export async function getAllProducts(): Promise<Product[]> {
  try {
    const { products } = await getProducts({ perPage: 100, page: 1 });
    return products;
  } catch {
    return PERFUME_PRODUCTS;
  }
}

/** Single product by slug. Returns undefined if not found or on error. */
export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  try {
    const { data } = await wcFetch<WCProduct[]>("products", { slug, status: "publish" });
    return data[0] ? mapProduct(data[0]) : undefined;
  } catch {
    // Fallback: check static data
    return PERFUME_PRODUCTS.find((p) => p.slug === slug);
  }
}

/** All WooCommerce product categories (excluding Uncategorized). */
export async function getAllCategories(): Promise<WCCategory[]> {
  try {
    const { data } = await wcFetch<WCCategory[]>("products/categories", {
      per_page: 100,
      hide_empty: 1,
    });
    return (data as WCCategory[]).filter(
      (cat) => cat.slug !== "uncategorized" && cat.count > 0
    );
  } catch {
    // Fallback: derive categories from static data
    const names = [...new Set(PERFUME_PRODUCTS.map((p) => p.category))];
    return names.map((name, i) => ({
      id: i + 1,
      name,
      slug: name.toLowerCase().replace(/\s+/g, "-"),
      count: PERFUME_PRODUCTS.filter((p) => p.category === name).length,
    }));
  }
}
