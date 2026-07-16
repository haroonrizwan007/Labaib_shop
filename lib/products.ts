import { PERFUME_PRODUCTS, type Product } from "@/data/perfumes";

export type { Product } from "@/data/perfumes";

// This boundary is the only place that needs changing for a future WooCommerce API.
export async function getAllProducts(): Promise<Product[]> { return PERFUME_PRODUCTS; }
export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  return (await getAllProducts()).find((product) => product.slug === slug);
}
