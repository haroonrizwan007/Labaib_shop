import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import TopBar from "@/components/TopBar";
import Header from "@/components/Header";
import ProductGrid from "@/components/shop/ProductGrid";
import NewsletterSection from "@/components/NewsletterSection";
import FooterSection from "@/components/FooterSection";
import { getProductsByCategory, getAllCategories } from "@/lib/products";

export const revalidate = 60;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { category } = await getProductsByCategory(slug, 1, 1);
  if (!category) return { title: "Category Not Found | Labaib" };
  return {
    title: `${category.name} | Labaib`,
    description: `Browse our ${category.name} collection — premium quality, crafted with care.`,
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;

  const [{ products, total, category }, allCategories] = await Promise.all([
    getProductsByCategory(slug, 1, 12),
    getAllCategories(),
  ]);

  if (!category) notFound();

  return (
    <div className="site-wrapper">
      <TopBar />
      <Header />

      {/* Page header */}
      <div className="bg-[#111] py-10 px-5 text-center">
        {/* Breadcrumb */}
        <nav className="mb-3 flex items-center justify-center gap-2 text-[11px] text-[#888]">
          <Link href="/" className="hover:text-[#E0B252] transition-colors">Home</Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-[#E0B252] transition-colors">Shop</Link>
          <span>/</span>
          <span className="text-[#E0B252]">{category.name}</span>
        </nav>

        <h1 className="text-3xl font-black uppercase tracking-wide text-white sm:text-4xl">
          {category.name}
        </h1>
        <p className="mt-2 text-[13px] text-[#888]">
          {total} product{total !== 1 ? "s" : ""}
        </p>
      </div>

      <ProductGrid
        initialProducts={products}
        initialTotal={total}
        categories={allCategories}
        initialCategory={{ id: category.id, name: category.name }}
      />

      <NewsletterSection />
      <FooterSection />
    </div>
  );
}
