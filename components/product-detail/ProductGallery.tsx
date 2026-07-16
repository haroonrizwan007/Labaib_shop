"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function ProductGallery({ images, name, discount }: { images: string[]; name: string; discount?: string }) {
  const [selected, setSelected] = useState(0);
  return (
    <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55 }}>
      <div className="relative aspect-[4/5] overflow-hidden rounded-[18px] bg-[#F3F3F3] shadow-[0_8px_28px_rgba(0,0,0,.14)]">
        <AnimatePresence mode="wait">
          <motion.div key={images[selected]} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .25 }} className="absolute inset-0">
            <Image src={images[selected]} alt={`${name} view ${selected + 1}`} fill priority className="object-cover" sizes="(max-width: 768px) 100vw, 45vw" />
          </motion.div>
        </AnimatePresence>
        {discount && <span className="absolute left-4 top-4 z-10 rounded bg-black px-2.5 py-1 text-[9px] font-bold tracking-[.12em] text-white">SALE</span>}
      </div>
      <div className="mt-4 flex gap-3" role="list" aria-label="Product images">
        {images.slice(0, 4).map((image, index) => (
          <button key={`${image}-${index}`} onClick={() => setSelected(index)} aria-label={`Show image ${index + 1}`} className={`relative h-[66px] w-[52px] overflow-hidden rounded-md border-2 transition ${selected === index ? "border-[#DCAF48]" : "border-transparent opacity-75 hover:opacity-100"}`}>
            <Image src={image} alt="" fill className="object-cover" sizes="52px" />
          </button>
        ))}
      </div>
    </motion.div>
  );
}
