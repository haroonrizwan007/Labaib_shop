"use client";

import { useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useToastStore } from "@/lib/toastStore";

export default function CartToast() {
  const { visible, productName, hideToast } = useToastStore();

  useEffect(() => {
    if (!visible) return;
    const t = setTimeout(hideToast, 2500);
    return () => clearTimeout(t);
  }, [visible, hideToast]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: -70 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -70 }}
          transition={{ duration: 0.28, ease: "easeOut" }}
          className="fixed top-4 left-1/2 z-[9999] flex items-center gap-3 -translate-x-1/2 bg-[#111] text-white text-[13px] font-medium px-4 py-3 rounded-xl shadow-2xl whitespace-nowrap"
        >
          {/* checkmark */}
          <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#E0B252]">
            <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5">
              <path d="M3 8l3.5 3.5L13 4.5" stroke="#111" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>

          <span className="max-w-[180px] truncate">
            <span className="font-bold">{productName}</span> added to cart
          </span>

          <Link
            href="/cart"
            onClick={hideToast}
            className="ml-1 text-[#E0B252] text-[11px] font-black uppercase tracking-[1px] hover:underline underline-offset-2"
          >
            View Cart →
          </Link>

          <button
            onClick={hideToast}
            aria-label="Dismiss"
            className="ml-1 flex-shrink-0 text-white/40 hover:text-white transition-colors text-[18px] leading-none"
          >
            ×
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
