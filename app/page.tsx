import TopBar from "@/components/TopBar";
import Header from "@/components/Header";
import HeroBanner from "@/components/HeroBanner";
import CategorySection from "@/components/CategorySection";
import TrendingSection from "@/components/TrendingSection";
import TrustBadges from "@/components/TrustBadges";
import StorySection from "@/components/StorySection";
import FragranceWheel from "@/components/FragranceWheel";
import RitualSection from "@/components/RitualSection";
import IngredientsSection from "@/components/IngredientsSection";
import LookbookSection from "@/components/LookbookSection";
import PremiumBoxSection from "@/components/PremiumBoxSection";
import VisitOutletSection from "@/components/VisitOutletSection";
import GiftBoxSection from "@/components/GiftBoxSection";
import InstagramSection from "@/components/InstagramSection";
import SignatureScentSection from "@/components/SignatureScentSection";
import NewsletterSection from "@/components/NewsletterSection";
import FooterSection from "@/components/FooterSection";
import { getAllProducts, getProductsByCategory } from "@/lib/products";

export const revalidate = 3600;

export default async function Home() {
  const [products, { products: lookbookProducts }] = await Promise.all([
    getAllProducts(),
    getProductsByCategory("abaya", 1, 3).catch(() => ({ products: [], total: 0, category: undefined })),
  ]);

  return (
    <div className="site-wrapper">
      <div className="above-fold">
        <TopBar />
        <Header />
        <HeroBanner />
      </div>
      <CategorySection />
      <TrendingSection />
      <TrustBadges />
      <StorySection />
      <FragranceWheel products={products} />
      <RitualSection />
      <IngredientsSection />
      <LookbookSection products={lookbookProducts} />
      <PremiumBoxSection />
      <VisitOutletSection />
      <GiftBoxSection />
      <InstagramSection />
      <SignatureScentSection />
      <NewsletterSection />
      <FooterSection />
    </div>
  );
}
