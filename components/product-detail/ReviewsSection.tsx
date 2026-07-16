"use client";

import { motion } from "framer-motion";
import type { Product } from "@/data/perfumes";

export default function ReviewsSection({ product }: { product: Product }) {
  const distribution = [5, 4, 3, 2, 1].map((stars) => ({ stars, percent: stars === 5 ? Math.min(100, Math.round(product.rating / 5 * 100)) : stars === 4 ? 8 : 2 }));
  return (
    <section className="bg-[#F7F7F7] px-5 pb-20 text-[#151515] sm:px-8">
      <div className="mx-auto max-w-[1350px]">
        <p className="text-[10px] uppercase tracking-[.3em] text-[#D0A13A]">Voices</p>
        <h2 className="mt-2 text-3xl font-light sm:text-4xl">Customer <span className="text-[#D1A13B]">Reviews</span></h2>
        <div className="mt-8 grid items-center gap-8 md:grid-cols-[230px_1fr]">
          <div className="rounded-2xl bg-white p-8 text-center shadow-sm"><p className="text-5xl font-light text-[#D1A13B]">{product.rating.toFixed(1)}</p><p className="mt-2 tracking-[4px] text-[#D1A13B]">★★★★★</p><p className="mt-2 text-[9px] uppercase tracking-[.2em] text-[#999]">{product.reviewCount.toLocaleString()} reviews</p></div>
          <div className="space-y-3">{distribution.map(row => <div key={row.stars} className="flex items-center gap-3 text-[10px] text-[#999]"><span>{row.stars}</span><span className="h-px flex-1 bg-[#DFDFDF]"><span className="block h-px bg-[#D7A536]" style={{ width: `${row.percent}%` }}/></span><span>{row.percent}%</span></div>)}</div>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {product.reviews.map((review, index) => <motion.article key={`${review.name}-${index}`} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .45, delay: index * .1 }} className="rounded-2xl border border-[#E4C66F] bg-white p-5"><div className="flex items-start justify-between gap-3"><div><h3 className="text-xs font-black">{review.name}</h3><p className="mt-1 text-[11px] tracking-[2px] text-[#D4A43D]">{"★".repeat(review.rating)}</p></div><time className="text-[9px] text-[#AAA]">{review.date}</time></div><p className="mt-4 text-[11px] leading-6 text-[#777]">{review.text}</p></motion.article>)}
        </div>
      </div>
    </section>
  );
}
