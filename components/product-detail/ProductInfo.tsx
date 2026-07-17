"use client";

import { Heart, Minus, Plus, ShoppingBag, Gift, Sparkles, ChevronDown, Eye } from "lucide-react";
import { useMemo, useState } from "react";
import Link from "next/link";
import type { Product } from "@/lib/products";
import { useCartStore } from "@/lib/cartStore";

function Stars({ rating }: { rating: number }) {
  return <span className="tracking-[2px] text-[#D9A93F]" aria-label={`${rating} out of 5 stars`}>{[1,2,3,4,5].map(n => n <= Math.round(rating) ? "★" : "☆")}</span>;
}

export default function ProductInfo({ product }: { product: Product }) {
  const [sizeIndex, setSizeIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [gift, setGift] = useState(false);
  const [wishlist, setWishlist] = useState(false);
  const [descOpen, setDescOpen] = useState(false);
  const unitPrice = product.sizes[sizeIndex]?.price ?? product.price;
  const total = useMemo(() => unitPrice * quantity, [unitPrice, quantity]);
  const installment = Math.ceil(total / 3);
  const addItem = useCartStore((state) => state.addItem);
  const isInCart = useCartStore((state) =>
    state.items.some((item) => item.id === product.id)
  );

  function handleAddToCart() {
    addItem({
      id: product.id,
      name: product.name,
      price: unitPrice,
      image: product.image,
      qty: quantity,
    });
  }

  return (
    <div className="pt-2 text-[#151515] lg:pl-4">
      <p className="text-[11px] font-bold uppercase tracking-[.18em] text-[#D1A13B]">{product.category}</p>
      <h1 className="mt-1 text-3xl font-black uppercase leading-tight text-[#151515] sm:text-[38px]">{product.name} {product.sizes[0]?.label}</h1>
      <div className="mt-2 flex items-center gap-2 text-xs"><Stars rating={product.rating} /><span className="text-[#777]">({product.reviewCount.toLocaleString()} reviews)</span></div>
      <div className="mt-5 flex items-baseline gap-3"><span className="text-2xl font-extrabold">PKR {unitPrice.toLocaleString()}</span><span className="text-sm text-[#A7A7A7] line-through">PKR {product.originalPrice.toLocaleString()}</span></div>

      <div className="mt-6 rounded-xl bg-[#FBF7ED] p-5">
        <h2 className="mb-3 text-[11px] font-black uppercase tracking-[.12em]">Fragrance Notes</h2>
        {Object.entries(product.fragranceNotes).map(([label, value]) => <div key={label} className="grid grid-cols-[65px_1fr] border-t border-[#EDE3CA] py-2 text-xs"><span className="font-bold uppercase text-[#C49A3C]">{label}</span><span className="text-[#686868]">{value}</span></div>)}
      </div>

      <div className="mt-5"><p className="mb-2 text-[10px] font-black uppercase tracking-[.1em]">Size</p><div className="flex gap-2">{product.sizes.map((size, index) => <button key={size.label} onClick={() => setSizeIndex(index)} className={`rounded-full border px-4 py-2 text-xs font-bold ${sizeIndex === index ? "border-[#D9A93F] bg-[#D9A93F] text-black" : "border-[#CFCFCF] bg-white"}`}>{size.label}</button>)}</div></div>

      <div className="mt-5 flex items-center gap-4"><p className="text-[10px] font-black uppercase tracking-[.1em]">Quantity</p><div className="flex items-center rounded-full border border-[#DDD] bg-white"><button aria-label="Decrease quantity" onClick={() => setQuantity(q => Math.max(1, q - 1))} className="p-2.5"><Minus size={13}/></button><span className="w-7 text-center text-xs font-bold">{quantity}</span><button aria-label="Increase quantity" onClick={() => setQuantity(q => q + 1)} className="p-2.5"><Plus size={13}/></button></div></div>

      <button onClick={() => setGift(v => !v)} aria-pressed={gift} className="mt-5 flex w-full items-center gap-3 rounded-xl bg-[#FBF7ED] p-4 text-left"><span className="rounded-full bg-[#DFAF40] p-2"><Gift size={16}/></span><span className="flex-1"><b className="block text-xs">Order as a Gift</b><small className="text-[#888]">Add gift wrapping and a personal message</small></span><span className={`relative h-6 w-11 rounded-full transition ${gift ? "bg-[#D9A93F]" : "bg-[#DDD]"}`}><span className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${gift ? "left-6" : "left-1"}`}/></span></button>

      <div className="mt-4 flex items-center gap-3 rounded-xl bg-[#FBF7ED] p-4 text-xs"><span className="rounded bg-[#7A2CE1] px-2 py-1 font-bold text-white">baadmay</span><b>Pay in 3 installments of Rs. {installment.toLocaleString()}</b></div>
      <div className="mt-4 flex gap-2">
        {isInCart ? (
          <Link
            href="/cart"
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#111] px-5 py-4 text-[11px] font-black uppercase tracking-wide text-white transition hover:bg-[#2a2a2a]"
          >
            <Eye size={15} /> View Cart
          </Link>
        ) : (
          <button
            onClick={handleAddToCart}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#E0B252] px-5 py-4 text-[11px] font-black uppercase tracking-wide text-black transition hover:bg-[#D4A33E]"
          >
            <ShoppingBag size={15} /> Add to Cart — PKR {total.toLocaleString()}
          </button>
        )}
        <button onClick={() => setWishlist(v => !v)} aria-label="Toggle wishlist" aria-pressed={wishlist} className="rounded-xl border border-[#E5D7B7] px-4 text-[#D4A33E]"><Heart size={21} fill={wishlist ? "currentColor" : "none"}/></button>
      </div>

      {/* ── Description Accordion ── */}
      <div className="mt-4 overflow-hidden rounded-xl border border-[#E8E0CC]">
        <button
          onClick={() => setDescOpen((v) => !v)}
          aria-expanded={descOpen}
          className="flex w-full items-center justify-between bg-[#FBF7ED] px-5 py-4 text-left transition hover:bg-[#F5EDD8]"
        >
          <span className="text-[11px] font-black uppercase tracking-[.12em] text-[#151515]">
            Description
          </span>
          <ChevronDown
            size={16}
            className={`shrink-0 text-[#C49A3C] transition-transform duration-300 ${descOpen ? "rotate-180" : ""}`}
          />
        </button>

        <div
          className={`grid transition-all duration-300 ease-in-out ${descOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
        >
          <div className="overflow-hidden">
            <p className="px-5 py-4 text-[13px] leading-7 text-[#6D6D6D]">
              {product.description}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-4 flex gap-3 rounded-xl bg-[#FBF7ED] p-4"><Sparkles size={17} className="mt-0.5 shrink-0 text-[#D4A33E]"/><div><b className="text-[10px] uppercase tracking-wider text-[#C99B34]">How to use</b><p className="mt-1 text-[11px] leading-5 text-[#888]">Gently mist onto pulse points: wrists, neck and behind the ears. Avoid rubbing to preserve the scent layers.</p></div></div>
    </div>
  );
}
