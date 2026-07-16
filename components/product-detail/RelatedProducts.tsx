import Link from "next/link";
import ProductCard from "@/components/shop/ProductCard";
import { getAllProducts } from "@/lib/products";

export default async function RelatedProducts({ currentSlug, category }: { currentSlug: string; category: string }) {
  const products = (await getAllProducts()).filter((product) => product.slug !== currentSlug);
  const sameCategory = products.filter((product) => product.category === category);
  const fallback = products.filter((product) => product.category !== category);
  const related = [...sameCategory, ...fallback].slice(0, 3);
  return (
    <section className="bg-white px-5 py-16 text-[#151515] sm:px-8 sm:py-20">
      <div className="mx-auto max-w-[1350px]">
        <h2 className="mb-8 text-sm font-black uppercase tracking-wide">You May Also Like</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{related.map((product, index) => <ProductCard key={product.id} {...product} index={index} />)}</div>
        <div className="mt-10 text-center"><Link href="/shop" className="inline-block min-w-[330px] rounded-xl bg-[#E0B252] px-8 py-3 text-[10px] font-black uppercase tracking-wider hover:bg-[#D2A33E]">Explore More</Link></div>
      </div>
    </section>
  );
}
