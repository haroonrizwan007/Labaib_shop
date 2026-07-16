"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import FilterSidebar from "./FilterSidebar";
import ProductCard from "./ProductCard";
import type { Product } from "@/data/perfumes";

const ITEMS_PER_PAGE = 12;

export default function ProductGrid({ products }: { products: Product[] }) {
  const [activeCategory, setActiveCategory] = useState("All Products");
  const [currentPage, setCurrentPage] = useState(1);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const filtered =
    activeCategory === "All Products"
      ? products
      : products.filter((p) => p.category === activeCategory);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const paged = filtered.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  function handleCategoryChange(cat: string) {
    setActiveCategory(cat);
    setCurrentPage(1);
  }

  return (
    <section className="bg-white">
      <div className="max-w-[1350px] mx-auto px-5 sm:px-10 py-10 sm:py-12">
        {/* Mobile top bar */}
        <div className="flex items-center justify-between mb-6 lg:hidden">
          <button
            onClick={() => setSidebarOpen(true)}
            className="flex items-center gap-2 border border-[#CCCCCC] text-[#333] text-[12px] font-bold uppercase tracking-[1px] px-4 py-2.5 rounded-[6px] hover:border-[#E0B252] hover:text-[#E0B252] transition-colors"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="w-4 h-4"
            >
              <line x1="4" y1="6" x2="20" y2="6" />
              <line x1="4" y1="12" x2="16" y2="12" />
              <line x1="4" y1="18" x2="12" y2="18" />
            </svg>
            Filters
          </button>
          <p className="text-[13px] text-[#666]">
            Showing{" "}
            <span className="font-semibold text-[#111]">{filtered.length}</span>{" "}
            products
          </p>
        </div>

        <div className="flex gap-8 lg:gap-10">
          {/* Sidebar */}
          <FilterSidebar
            activeCategory={activeCategory}
            onCategoryChange={handleCategoryChange}
            isOpen={sidebarOpen}
            onClose={() => setSidebarOpen(false)}
          />

          {/* Main */}
          <div className="flex-1 min-w-0">
            {/* Desktop count */}
            <p className="hidden lg:block text-[13px] text-[#666] mb-6">
              Showing{" "}
              <span className="font-semibold text-[#111]">{filtered.length}</span>{" "}
              products
            </p>

            {/* Grid */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory + currentPage}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
              >
                {paged.length > 0 ? (
                  paged.map((product, i) => (
                    <ProductCard key={product.id} {...product} index={i} />
                  ))
                ) : (
                  <p className="col-span-3 text-center text-[14px] text-[#888] py-16">
                    No products found in this category.
                  </p>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Pagination — dynamic: auto-generates pages from product count */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-3 mt-10">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <motion.button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                    className={`w-10 h-10 flex items-center justify-center rounded-full text-[13px] font-bold border transition-all duration-200 ${
                      currentPage === page
                        ? "border-[#E0B252] bg-transparent text-[#E0B252]"
                        : "border-[#CCCCCC] text-[#666] hover:border-[#E0B252] hover:text-[#E0B252]"
                    }`}
                  >
                    {String(page).padStart(2, "0")}
                  </motion.button>
                ))}
                <motion.button
                  onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
                  whileHover={{ x: 3, scale: 1.06 }}
                  whileTap={{ scale: 0.94 }}
                  disabled={currentPage === totalPages}
                  className="w-10 h-10 flex items-center justify-center rounded-full border border-[#CCCCCC] text-[#666] hover:border-[#E0B252] hover:text-[#E0B252] transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                    <path
                      fillRule="evenodd"
                      d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </motion.button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
