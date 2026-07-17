"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import ProductCard from "@/components/shop/ProductCard";
import type { Product } from "@/lib/products";

const tabs = ["Woody", "Floral", "Oriental", "Fresh"] as const;

// Only fragrance products appear in the wheel (exclude clothing/accessories)
const FRAGRANCE_CATEGORIES = new Set([
  "Attar", "Perfume", "Men", "Women", "Exclusives",
  "Unisex", "Testers", "Musk", "Rose", "Oud",
  "Mabthooth", "Body Oils", "Hair Mist",
]);
type Tab = (typeof tabs)[number];

type Props = {
  products: Product[];
};

export default function FragranceWheel({ products }: Props) {
  const [activeTab, setActiveTab] = useState<Tab>("Woody");
  const [isMobile, setIsMobile] = useState(false);
  const mobileTabsRef = useRef<HTMLDivElement>(null);
  const loopLockRef = useRef(false);
  const scrollingRef = useRef(false);
  const scrollTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 768px)");
    const update = () => setIsMobile(media.matches);

    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!isMobile || !mobileTabsRef.current) return;

    const track = mobileTabsRef.current;
    const settleToMiddle = () => {
      const segmentWidth = track.scrollWidth / 3;
      track.scrollLeft = segmentWidth;
    };

    requestAnimationFrame(settleToMiddle);

    const handleScroll = () => {
      if (loopLockRef.current || scrollingRef.current) return;

      const segmentWidth = track.scrollWidth / 3;
      if (track.scrollLeft <= segmentWidth * 0.5) {
        loopLockRef.current = true;
        track.scrollLeft += segmentWidth;
        requestAnimationFrame(() => {
          loopLockRef.current = false;
        });
      } else if (track.scrollLeft >= segmentWidth * 1.5) {
        loopLockRef.current = true;
        track.scrollLeft -= segmentWidth;
        requestAnimationFrame(() => {
          loopLockRef.current = false;
        });
      }
    };

    track.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      track.removeEventListener("scroll", handleScroll);
    };
  }, [isMobile]);

  useEffect(() => {
    if (!isMobile || !mobileTabsRef.current) return;

    // Lock the loop handler for the duration of the smooth scroll so it
    // doesn't teleport the track mid-animation (especially for Fresh — the
    // last tab — whose centered position exceeds the 1.5× loop threshold).
    scrollingRef.current = true;
    if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);
    scrollTimerRef.current = setTimeout(() => {
      scrollingRef.current = false;
    }, 700);

    const selected = mobileTabsRef.current.querySelector<HTMLElement>(
      `[data-tab="${activeTab}"][data-copy="1"]`,
    );
    selected?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }, [activeTab, isMobile]);

  useEffect(() => {
    return () => {
      if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);
    };
  }, []);

  const visibleProducts = useMemo(
    () =>
      products
        .filter(
          (product) =>
            FRAGRANCE_CATEGORIES.has(product.category) &&
            product.scentFamily === activeTab,
        )
        .slice(0, 8),
    [activeTab, products],
  );

  const desktopTabs = (
    <div className="fragrance__tabs fragrance__tabs--desktop" role="tablist" aria-label="Fragrance families">
      {tabs.map((tab) => (
        <button
          key={tab}
          type="button"
          className={`fragrance__tab ${activeTab === tab ? "fragrance__tab--active" : ""}`}
          onClick={() => setActiveTab(tab)}
          aria-pressed={activeTab === tab}
        >
          {tab}
        </button>
      ))}
    </div>
  );

  const mobileTabs = (
    <div className="fragrance__tabs-viewport fragrance__tabs-viewport--mobile" aria-hidden={!isMobile}>
      <div className="fragrance__tabs-track" ref={mobileTabsRef} role="tablist" aria-label="Fragrance families">
        {[...tabs, ...tabs, ...tabs].map((tab, index) => (
          <button
            key={`${tab}-${index}`}
            type="button"
            data-tab={tab}
            data-copy={Math.floor(index / tabs.length)}
            className={`fragrance__tab fragrance__tab--rail ${activeTab === tab ? "fragrance__tab--active" : ""}`}
            onClick={() => setActiveTab(tab)}
            aria-pressed={activeTab === tab}
          >
            {tab}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <section className="fragrance">
      <div className="fragrance__inner">
        <p className="fragrance__label">Discover Your Scent</p>
        <h2 className="fragrance__heading">
          The Fragrance <span>Wheel</span>
        </h2>

        {desktopTabs}
        {mobileTabs}

        <div className="fragrance__grid">
          {visibleProducts.map((product, index) => (
            <ProductCard key={product.slug} index={index} {...product} />
          ))}
        </div>
      </div>
    </section>
  );
}
