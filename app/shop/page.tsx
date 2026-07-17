import TopBar from "@/components/TopBar";
import Header from "@/components/Header";
import PerfumesHero from "@/components/shop/PerfumesHero";
import ProductGrid from "@/components/shop/ProductGrid";
import WhyChooseSection from "@/components/shop/WhyChooseSection";
import NewsletterSection from "@/components/NewsletterSection";
import FooterSection from "@/components/FooterSection";
import type { Metadata } from "next";
import { getProducts, getAllCategories, type Product, type WCCategory } from "@/lib/products";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Perfumes | Labaib - Premium Fragrances",
  description:
    "Browse our curated collection of attars, ouds, perfumes, body oils and more. Crafted for those who appreciate the art of fragrance.",
};

export default async function PerfumesPage() {
  let initialProducts: Product[] = [];
  let initialTotal = 0;
  let categories: WCCategory[] = [];

  try {
    const [productsResult, catsResult] = await Promise.all([
      getProducts({ perPage: 12, page: 1 }),
      getAllCategories(),
    ]);
    initialProducts = productsResult.products;
    initialTotal = productsResult.total;
    categories = catsResult;
  } catch (err) {
    console.error("[Shop] WooCommerce fetch failed:", err);
  }

  return (
    <div className="site-wrapper">
      <TopBar />
      <Header />
      <PerfumesHero />
      <ProductGrid
        initialProducts={initialProducts}
        initialTotal={initialTotal}
        categories={categories}
      />
      <WhyChooseSection />
      <NewsletterSection />
      <FooterSection />
    </div>
  );
}
