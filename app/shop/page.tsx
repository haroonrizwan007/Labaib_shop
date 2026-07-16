import TopBar from "@/components/TopBar";
import Header from "@/components/Header";
import PerfumesHero from "@/components/shop/PerfumesHero";
import ProductGrid from "@/components/shop/ProductGrid";
import WhyChooseSection from "@/components/shop/WhyChooseSection";
import CollectionBanners from "@/components/shop/CollectionBanners";
import NewsletterSection from "@/components/NewsletterSection";
import FooterSection from "@/components/FooterSection";
import type { Metadata } from "next";
import { getAllProducts } from "@/lib/products";

export const metadata: Metadata = {
  title: "Perfumes | Labaib - Premium Fragrances",
  description:
    "Browse our curated collection of attars, ouds, perfumes, body oils and more. Crafted for those who appreciate the art of fragrance.",
};

export default async function PerfumesPage() {
  const products = await getAllProducts();
  return (
    <div className="site-wrapper">
      <TopBar />
      <Header />
      <PerfumesHero />
      <ProductGrid products={products} />
      <WhyChooseSection />
      <CollectionBanners />
      <NewsletterSection />
      <FooterSection />
    </div>
  );
}
