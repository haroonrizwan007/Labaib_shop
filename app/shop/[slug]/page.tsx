import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import TopBar from "@/components/TopBar";
import Header from "@/components/Header";
import NewsletterSection from "@/components/NewsletterSection";
import FooterSection from "@/components/FooterSection";
import Breadcrumb from "@/components/product-detail/Breadcrumb";
import ProductGallery from "@/components/product-detail/ProductGallery";
import ProductInfo from "@/components/product-detail/ProductInfo";
import StorySection from "@/components/product-detail/StorySection";
import ReviewsSection from "@/components/product-detail/ReviewsSection";
import RelatedProducts from "@/components/product-detail/RelatedProducts";
import { getAllProducts, getProductBySlug } from "@/lib/products";

export const revalidate = 60;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getAllProducts()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await getProductBySlug((await params).slug);
  if (!product) return { title: "Product Not Found | Labaib" };
  return { title: `${product.name} | Labaib`, description: product.description };
}

export default async function ProductDetailPage({ params }: Props) {
  const product = await getProductBySlug((await params).slug);
  if (!product) notFound();
  return (
    <div className="site-wrapper bg-white">
      <TopBar />
      <Header />
      <div className="relative h-[84px] overflow-hidden bg-black sm:h-[112px]">
        <Image src="/labaib-images/perfumes-torn-edge-top.png" alt="" fill priority className="object-fill" sizes="100vw" />
      </div>
      <Breadcrumb category={product.category} name={product.name} />
      <main>
        <section className="mx-auto grid max-w-[1350px] gap-10 px-5 pb-20 sm:px-8 md:grid-cols-2 lg:gap-16">
          <ProductGallery images={product.images} name={product.name} discount={product.discount} />
          <ProductInfo product={product} />
        </section>
        <StorySection product={product} />
        <ReviewsSection product={product} />
        <RelatedProducts currentSlug={product.slug} category={product.category} />
      </main>
      <NewsletterSection />
      <FooterSection />
    </div>
  );
}
