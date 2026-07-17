"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import TopBar from "@/components/TopBar";
import Header from "@/components/Header";
import FooterSection from "@/components/FooterSection";
import { useCartStore } from "@/lib/cartStore";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";

export default function CartPage() {
  const { items, removeItem, updateQty, clearCart } = useCartStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const count = items.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="site-wrapper">
      <TopBar />
      <Header />

      <main className="min-h-[60vh] bg-[#FAFAFA] py-10">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <h1 className="mb-2 text-2xl font-black uppercase tracking-wide text-[#151515]">
            Your Cart
          </h1>
          <p className="mb-8 text-[13px] text-[#888]">
            {mounted ? `${count} item${count !== 1 ? "s" : ""}` : ""}
          </p>

          {!mounted ? (
            <div className="py-20 text-center text-[14px] text-[#888]">Loading cart…</div>
          ) : items.length === 0 ? (
            <div className="flex flex-col items-center gap-6 py-24 text-center">
              <ShoppingBag size={56} className="text-[#DDD]" />
              <p className="text-[15px] font-semibold text-[#555]">Your cart is empty</p>
              <Link
                href="/shop"
                className="inline-block rounded-xl bg-[#E0B252] px-8 py-3 text-[11px] font-black uppercase tracking-wider text-black hover:bg-[#D4A33E] transition-colors"
              >
                Browse Products
              </Link>
            </div>
          ) : (
            <div className="flex flex-col gap-6 lg:flex-row lg:gap-10">
              {/* Items list */}
              <div className="flex-1 space-y-4">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-4 rounded-[12px] border border-[#E8E8E8] bg-white p-4 shadow-sm"
                  >
                    <div className="relative h-[90px] w-[72px] flex-shrink-0 overflow-hidden rounded-[8px] bg-[#F2F2F2]">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                        sizes="72px"
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-between gap-2">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-[13px] font-bold text-[#111] leading-snug">{item.name}</p>
                        <button
                          onClick={() => removeItem(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="shrink-0 text-[#CCC] hover:text-red-500 transition-colors"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>

                      <div className="flex items-center justify-between gap-3">
                        <span className="text-[13px] font-bold text-[#111]">
                          PKR {(item.price * item.qty).toLocaleString()}
                        </span>

                        <div className="flex items-center rounded-full border border-[#DDD] bg-white">
                          <button
                            aria-label="Decrease quantity"
                            onClick={() => updateQty(item.id, item.qty - 1)}
                            className="p-2 text-[#555] hover:text-[#111] transition-colors"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="w-7 text-center text-[13px] font-bold text-[#111]">
                            {item.qty}
                          </span>
                          <button
                            aria-label="Increase quantity"
                            onClick={() => updateQty(item.id, item.qty + 1)}
                            className="p-2 text-[#555] hover:text-[#111] transition-colors"
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                <button
                  onClick={clearCart}
                  className="text-[12px] text-[#AAA] underline hover:text-red-500 transition-colors"
                >
                  Clear cart
                </button>
              </div>

              {/* Order summary */}
              <div className="lg:w-[280px]">
                <div className="sticky top-6 rounded-[12px] border border-[#E8E8E8] bg-white p-6 shadow-sm">
                  <p className="mb-4 text-[11px] font-black uppercase tracking-[2px] text-[#111]">
                    Order Summary
                  </p>

                  <div className="mb-3 flex justify-between text-[13px] text-[#555]">
                    <span>Subtotal ({count} items)</span>
                    <span className="font-semibold text-[#111]">
                      PKR {total.toLocaleString()}
                    </span>
                  </div>
                  <div className="mb-5 flex justify-between text-[13px] text-[#555]">
                    <span>Shipping</span>
                    <span className="font-semibold text-[#111]">Free</span>
                  </div>

                  <div className="mb-6 flex justify-between border-t border-[#EEE] pt-4 text-[14px] font-black text-[#111]">
                    <span>Total</span>
                    <span>PKR {total.toLocaleString()}</span>
                  </div>

                  <button className="w-full rounded-xl bg-[#E0B252] py-3.5 text-[11px] font-black uppercase tracking-wider text-black hover:bg-[#D4A33E] transition-colors">
                    Proceed to Checkout
                  </button>

                  <Link
                    href="/shop"
                    className="mt-3 block text-center text-[12px] text-[#888] underline hover:text-[#111] transition-colors"
                  >
                    Continue Shopping
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      <FooterSection />
    </div>
  );
}
