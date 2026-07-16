"use client";

import { motion } from "framer-motion";
import type { Product } from "@/data/perfumes";

export default function StorySection({ product }: { product: Product }) {
  return (
    <section className="bg-[#F7F7F7] px-5 py-16 text-[#151515] sm:px-8 sm:py-20">
      <div className="mx-auto max-w-[1350px]">
        <p className="text-center text-[10px] uppercase tracking-[.3em] text-[#D0A13A]">The Story</p>
        <h2 className="mt-2 text-center text-3xl font-black sm:text-4xl">{product.name} <span className="text-[#D1A13B]">for Men in Pakistan</span></h2>
        <blockquote className="mt-9 border-l-2 border-[#D7AA44] pl-5 text-[15px] leading-7 text-[#777]">{product.story.quote}</blockquote>
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} variants={{ hidden: {}, show: { transition: { staggerChildren: .12 } } }} className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-2">
          {product.story.points.map((point) => <motion.article key={point.title} variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}><h3 className="text-sm font-extrabold"><span className="mr-2 text-[#D3A443]">✦</span>{point.title}</h3><p className="mt-2 text-xs leading-6 text-[#7D7D7D]">{point.text}</p></motion.article>)}
        </motion.div>
      </div>
    </section>
  );
}
