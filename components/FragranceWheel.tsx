"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const tabs = ["Woody", "Floral", "Oriental", "Fresh"] as const;

type Tab = (typeof tabs)[number];

interface Product {
  name: string;
  price: string;
  image: string;
  href: string;
}

const products: Record<Tab, Product[]> = {
  Woody: [
    { name: "Ameer al Oud", price: "PKR 1,500", image: "/images/ameer-al-oud.png", href: "/ameer-al-oud/" },
    { name: "Ideal Man Perfume", price: "PKR 3,000", image: "/images/ideal-man-perfume.png", href: "/ideal-man-perfume/" },
    { name: "Rare Pearls Perfume", price: "PKR 2,800", image: "/images/rare-pearls-perfume.png", href: "/rare-pearls-perfume/" },
    { name: "Midnight Echo Perfume", price: "PKR 1,599", image: "/images/midnight-echo-perfume.png", href: "/midnight-echo-perfume/" },
  ],
  Floral: [
    { name: "Rare Pearls Perfume", price: "PKR 2,800", image: "/images/rare-pearls-perfume.png", href: "/rare-pearls-perfume/" },
    { name: "Ameer al Oud", price: "PKR 1,500", image: "/images/ameer-al-oud.png", href: "/ameer-al-oud/" },
    { name: "Midnight Echo Perfume", price: "PKR 1,599", image: "/images/midnight-echo-perfume.png", href: "/midnight-echo-perfume/" },
    { name: "Ideal Man Perfume", price: "PKR 3,000", image: "/images/ideal-man-perfume.png", href: "/ideal-man-perfume/" },
  ],
  Oriental: [
    { name: "Midnight Echo Perfume", price: "PKR 1,599", image: "/images/midnight-echo-perfume.png", href: "/midnight-echo-perfume/" },
    { name: "Rare Pearls Perfume", price: "PKR 2,800", image: "/images/rare-pearls-perfume.png", href: "/rare-pearls-perfume/" },
    { name: "Ideal Man Perfume", price: "PKR 3,000", image: "/images/ideal-man-perfume.png", href: "/ideal-man-perfume/" },
    { name: "Ameer al Oud", price: "PKR 1,500", image: "/images/ameer-al-oud.png", href: "/ameer-al-oud/" },
  ],
  Fresh: [
    { name: "Ideal Man Perfume", price: "PKR 3,000", image: "/images/ideal-man-perfume.png", href: "/ideal-man-perfume/" },
    { name: "Midnight Echo Perfume", price: "PKR 1,599", image: "/images/midnight-echo-perfume.png", href: "/midnight-echo-perfume/" },
    { name: "Ameer al Oud", price: "PKR 1,500", image: "/images/ameer-al-oud.png", href: "/ameer-al-oud/" },
    { name: "Rare Pearls Perfume", price: "PKR 2,800", image: "/images/rare-pearls-perfume.png", href: "/rare-pearls-perfume/" },
  ],
};

export default function FragranceWheel() {
  const [activeTab, setActiveTab] = useState<Tab>("Fresh");

  return (
    <section className="fragrance">
      <div className="fragrance__inner">
        <p className="fragrance__label">Discover Your Scent</p>
        <h2 className="fragrance__heading">
          The Fragrance <span>Wheel</span>
        </h2>

        <div className="fragrance__tabs">
          {tabs.map((tab) => (
            <button
              key={tab}
              className={`fragrance__tab ${activeTab === tab ? "fragrance__tab--active" : ""}`}
              onClick={() => setActiveTab(tab)}
              aria-pressed={activeTab === tab}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="fragrance__grid" key={activeTab}>
          {products[activeTab].map((product) => (
            <Link href={product.href} key={product.name} className="fragrance__card">
              <div className="fragrance__card-image">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  style={{ objectFit: "cover", objectPosition: "center center" }}
                />
              </div>
              <div className="fragrance__card-info">
                <h4 className="fragrance__card-name">{product.name}</h4>
                <p className="fragrance__card-price">{product.price}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
