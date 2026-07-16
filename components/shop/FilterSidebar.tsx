"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const categories = [
  "All Products",
  "Attar",
  "Perfume",
  "Oud",
  "Musk",
  "Rose",
  "Body Oils",
  "Mabthooth",
  "Hair Mist",
];

interface FilterSidebarProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

function SidebarContent({
  activeCategory,
  onCategoryChange,
  onClose,
}: {
  activeCategory: string;
  onCategoryChange: (cat: string) => void;
  onClose: () => void;
}) {
  const [sortOpen, setSortOpen] = useState(false);

  return (
    <div className="flex flex-col">
      {/* CATEGORIES heading */}
      <p className="text-[11px] font-black uppercase tracking-[2px] text-[#111] mb-4">
        CATEGORIES
      </p>

      {/* Category list */}
      <div className="rounded-[8px] overflow-hidden">
        <ul className="flex flex-col">
          {categories.map((cat, i) => {
            const isActive = activeCategory === cat;
            return (
              <li key={cat}>
                <button
                  onClick={() => {
                    onCategoryChange(cat);
                    onClose();
                  }}
                  className={`w-full text-left px-3 py-[9px] text-[13px] font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-[#E0B252] text-black font-bold"
                      : "text-[#444] hover:text-[#E0B252] hover:bg-[#FDF8EE]"
                  }`}
                  style={{ animationDelay: `${i * 40}ms` }}
                >
                  {cat}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* SORT BY — outlined style */}
      <div className="mt-7">
        <p className="text-[11px] font-black uppercase tracking-[2px] text-[#111] mb-3">
          SORT BY
        </p>
        <div className="relative">
          <button
            onClick={() => setSortOpen((v) => !v)}
            className="w-full flex items-center justify-between bg-white text-[#222] text-[13px] font-medium px-4 py-2.5 rounded-[6px] border border-[#CCCCCC] hover:border-[#E0B252] transition-colors"
          >
            <span>Featured</span>
            <svg
              viewBox="0 0 20 20"
              fill="currentColor"
              className={`w-4 h-4 text-[#666] transition-transform duration-200 ${sortOpen ? "rotate-180" : ""}`}
            >
              <path
                fillRule="evenodd"
                d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </button>

          <AnimatePresence>
            {sortOpen && (
              <motion.ul
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.16 }}
                className="absolute z-20 top-[calc(100%+4px)] left-0 right-0 bg-white border border-[#E5E5E5] rounded-[6px] shadow-lg overflow-hidden"
              >
                {[
                  "Featured",
                  "Price: Low to High",
                  "Price: High to Low",
                  "Newest",
                  "Best Rating",
                ].map((opt) => (
                  <li key={opt}>
                    <button
                      className="w-full text-left px-4 py-2.5 text-[13px] text-[#333] hover:bg-[#FDF8EE] hover:text-[#E0B252] transition-colors"
                      onClick={() => setSortOpen(false)}
                    >
                      {opt}
                    </button>
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

export default function FilterSidebar({
  activeCategory,
  onCategoryChange,
  isOpen,
  onClose,
}: FilterSidebarProps) {
  return (
    <>
      {/* Desktop sidebar — always visible on lg+ */}
      <aside className="hidden lg:block w-[200px] flex-shrink-0 pt-1">
        <SidebarContent
          activeCategory={activeCategory}
          onCategoryChange={onCategoryChange}
          onClose={onClose}
        />
      </aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              key="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="fixed inset-0 bg-black/50 z-40 lg:hidden"
              onClick={onClose}
            />
            <motion.aside
              key="drawer"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.32, ease: "easeOut" as const }}
              className="fixed top-0 left-0 h-full w-[280px] bg-white z-50 lg:hidden p-6 overflow-y-auto shadow-2xl"
            >
              <div className="flex items-center justify-between mb-6">
                <span className="text-[13px] font-black uppercase tracking-[2px] text-[#111]">
                  Filters
                </span>
                <button
                  onClick={onClose}
                  className="text-[#666] hover:text-[#111] transition-colors"
                  aria-label="Close filters"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-5 h-5"
                  >
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>
              <SidebarContent
                activeCategory={activeCategory}
                onCategoryChange={onCategoryChange}
                onClose={onClose}
              />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
