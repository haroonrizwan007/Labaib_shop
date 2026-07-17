"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCartStore } from "@/lib/cartStore";
import { useToastStore } from "@/lib/toastStore";

interface ProductCardProps {
  id: number;
  slug: string;
  image: string;
  name: string;
  price: number;
  originalPrice: number;
  discount: string;
  rating: number;
  reviewCount: number;
  overlayText?: string;
  index?: number;
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-[2px]">
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = rating >= star;
        const half = !filled && rating >= star - 0.5;
        return (
          <svg key={star} viewBox="0 0 20 20" className="w-[12px] h-[12px]" aria-hidden="true">
            <path
              d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
              fill={filled || half ? "#E0B252" : "#D1D5DB"}
            />
          </svg>
        );
      })}
    </div>
  );
}

export default function ProductCard({
  id,
  slug,
  image,
  name,
  price,
  originalPrice,
  discount,
  rating,
  reviewCount,
  overlayText,
  index = 0,
}: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem);
  const showToast = useToastStore((s) => s.showToast);
  const [hovered, setHovered] = useState(false);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    setIsTouch(window.matchMedia("(hover: none)").matches);
  }, []);

  function handleAddToCart(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    addItem({ id, name, price, image, qty: 1 });
    showToast(name);
  }

  const showButton = isTouch || hovered;

  return (
    <Link href={`/shop/${slug}`} className="block h-full rounded-[10px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E0B252]" aria-label={`View ${name}`}>
      <motion.div
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.48, delay: (index % 3) * 0.08, ease: "easeOut" }}
        onHoverStart={() => setHovered(true)}
        onHoverEnd={() => setHovered(false)}
        className="group relative flex h-full flex-col rounded-[10px] overflow-hidden bg-white border border-[#E8E8E8] shadow-sm hover:shadow-[0_4px_20px_rgba(0,0,0,0.10)] transition-shadow duration-300"
      >
        {/* ── Image area ── */}
        <div className="relative overflow-hidden bg-[#F2F2F2]" style={{ aspectRatio: "3/3.3" }}>
          <Image
            src={image}
            alt={name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
          />

          {/* ── DISCOUNT BADGE — top-left only ── */}
          <span className="absolute top-2.5 left-2.5 z-10 bg-[#E0B252] text-black text-[10px] font-black px-[7px] py-[3px] rounded-[3px] tracking-wide leading-none">
            {discount}
          </span>

          {/* ── OVERLAY TEXT — top-right, italic, separated from badge ── */}
          {overlayText && (
            <div className="absolute top-2.5 right-2.5 z-10 max-w-[80px] text-right">
              <span className="text-white/90 text-[8px] sm:text-[9px] font-semibold leading-[1.3] italic drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)] block uppercase tracking-wide">
                {overlayText}
              </span>
            </div>
          )}

          {/* Subtle bottom gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent pointer-events-none" />

          {/* ── ADD TO CART button ── */}
          <AnimatePresence>
            {showButton && (
              <motion.button
                key="atc"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                onClick={handleAddToCart}
                className="absolute bottom-0 left-0 right-0 z-20 bg-[#111]/90 backdrop-blur-sm text-white text-[10px] font-black uppercase tracking-[1.8px] py-3 hover:bg-[#E0B252] hover:text-black transition-colors duration-200"
              >
                Add to Cart
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        {/* ── Info ── */}
        <div className="px-3 pt-2.5 pb-3.5 flex flex-col gap-1.5">
          {/* Rating */}
          <div className="flex items-center gap-1.5">
            <StarRating rating={rating} />
            <span className="text-[11px] text-[#999] leading-none">({reviewCount})</span>
          </div>

          {/* Name */}
          <p className="text-[13px] font-semibold text-[#111] leading-snug line-clamp-2">{name}</p>

          {/* Price */}
          <div className="flex items-center gap-2 mt-0.5">
            <span className="text-[13px] font-bold text-[#111]">
              PKR {price.toLocaleString()}
            </span>
            <span className="text-[11px] text-[#AAAAAA] line-through">
              PKR {originalPrice.toLocaleString()}
            </span>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
