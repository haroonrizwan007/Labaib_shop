"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

// Note: banner-oud-collection.jpg and banner-gift-sets.jpg are not yet in
// public/labaib-images/ — gradient backgrounds are used as placeholders.
const banners = [
  {
    title: "ATTAR COLLECTION",
    subtitle: "Pure, traditional, like nothing else",
    href: "/collections/shop/attar/",
    image: "/labaib-images/banner-attar-collection.jpg",
    hasImage: true,
  },
  {
    title: "OUD COLLECTION",
    subtitle: "The finest aged ouds from around the world",
    href: "/collections/shop/oud/",
    image: "/labaib-images/banner-attar-collection.jpg",
    hasImage: false,
    gradient: "linear-gradient(135deg, #0d0800 0%, #1c1200 40%, #2d1d05 70%, #0d0800 100%)",
  },
  {
    title: "GIFT SETS",
    subtitle: "Curated boxes for every occasion",
    href: "/labaib-premium-box/",
    image: "/labaib-images/banner-attar-collection.jpg",
    hasImage: false,
    gradient: "linear-gradient(135deg, #080808 0%, #131300 40%, #1e1a05 70%, #0a0a00 100%)",
  },
];

export default function CollectionBanners() {
  return (
    <section className="bg-[#0A0A0A] py-12 sm:py-16">
      <div className="max-w-[1350px] mx-auto px-5 sm:px-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
          {banners.map((banner, i) => (
            <motion.div
              key={banner.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.52, delay: i * 0.1, ease: "easeOut" }}
              whileHover={{ scale: 1.022 }}
              className="relative rounded-[12px] overflow-hidden cursor-pointer group"
              style={{ aspectRatio: "4/3" }}
            >
              {/* Background */}
              {banner.hasImage ? (
                <>
                  <Image
                    src={banner.image}
                    alt={banner.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.05]"
                  />
                  {/* Very dark overlay — hides baked-in image text, only shows our h3 */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.65) 45%, rgba(0,0,0,0.50) 100%)",
                    }}
                  />
                </>
              ) : (
                <>
                  <div
                    className="absolute inset-0"
                    style={{ background: banner.gradient }}
                  />
                  {/* Subtle gold shimmer for gradient cards */}
                  <div
                    className="absolute inset-0 opacity-20"
                    style={{
                      background:
                        "radial-gradient(ellipse at 60% 40%, rgba(224,178,82,0.35) 0%, transparent 70%)",
                    }}
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(0,0,0,0.80) 0%, rgba(0,0,0,0.30) 50%, transparent 100%)",
                    }}
                  />
                </>
              )}

              {/* Gold accent top border */}
              <div
                className="absolute top-0 left-0 right-0 h-[2px] z-10"
                style={{
                  background:
                    "linear-gradient(to right, transparent, rgba(224,178,82,0.7), transparent)",
                }}
              />

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 z-10">
                <h3 className="text-[16px] sm:text-[18px] font-black uppercase tracking-[1.5px] text-white mb-1.5 leading-tight">
                  {banner.title}
                </h3>
                <p className="text-[12px] text-[#BDBDBD] leading-snug mb-4">
                  {banner.subtitle}
                </p>
                <Link
                  href={banner.href}
                  className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[1.5px] text-[#E0B252] hover:text-white transition-colors duration-200"
                >
                  SHOP NOW
                  <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
