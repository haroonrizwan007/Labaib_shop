import TopBar from "@/components/TopBar";
import Header from "@/components/Header";
import PerfumesHero from "@/components/shop/PerfumesHero";
import ProductGrid from "@/components/shop/ProductGrid";
import WhyChooseSection from "@/components/shop/WhyChooseSection";
import NewsletterSection from "@/components/NewsletterSection";
import FooterSection from "@/components/FooterSection";
import type { Metadata } from "next";
import { getProducts, getAllCategories } from "@/lib/products";
import { PERFUME_PRODUCTS } from "@/data/perfumes";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Perfumes | Labaib - Premium Fragrances",
  description:
    "Browse our curated collection of attars, ouds, perfumes, body oils and more. Crafted for those who appreciate the art of fragrance.",
};

export default async function PerfumesPage() {
  let initialProducts = PERFUME_PRODUCTS.slice(0, 12);
  let initialTotal = PERFUME_PRODUCTS.length;
  let categories = [] as Awaited<ReturnType<typeof getAllCategories>>;

  try {
    const [productsResult, catsResult] = await Promise.all([
      getProducts({ perPage: 12, page: 1 }),
      getAllCategories(),
    ]);
    initialProducts = productsResult.products;
    initialTotal = productsResult.total;
    categories = catsResult;
  } catch {
    // Graceful fallback: static data already assigned above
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
