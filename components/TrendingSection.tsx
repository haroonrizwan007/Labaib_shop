"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const banners = [
  {
    label: "EXQUISITE LABAIB PERFUMES WITH FREE DELIVERY!",
    heading: "DISCOVER THE ART OF FRAGRANCE - LABAIB PERFUMES",
    image: "/images/art-of-fragrance.png",
    href: "/shop/",
    btn: "SHOP NOW",
  },
  {
    label: "LUXURY IN EVERY SCENT",
    heading: "IDEAL MAN",
    image: "/images/ideal-man-banner.png",
    href: "/ideal-man-perfume/",
    btn: "SHOP NOW",
    mobileHidden: true,
  },
  {
    label: "EXPLORE OUR TIMELESS ATTAR COLLECTION",
    heading: "FROM ANCIENT CARAVANS TO MODERN HANDS",
    image: "/images/ancient-caravans.png",
    href: "/collections/shop/attar/",
    btn: "SHOP NOW",
  },
  {
    label: "MAKE YOURSELF REMARKABLE",
    heading: "EXCLUSIVE FRAGRANCE",
    image: "/images/exclusive-fragrance.png",
    href: "/collections/shop/exclusives/",
    btn: "SHOP NOW",
    discount: "DISCOUNT UPTO 15%",
    mobileHidden: true,
  },
];

export default function TrendingSection() {
  const section = useRef<HTMLElement>(null);
  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tl = gsap.timeline({ scrollTrigger: { trigger: section.current, start: "top 78%", once: true } });
    tl.from(".trending__label", { opacity: 0, y: 25, duration: 0.5 })
      .from(".trending__heading", { opacity: 0, y: 35, duration: 0.65, ease: "power3.out" }, "-=0.25")
      .from(".trending__card", { opacity: 0, y: 80, duration: 0.8, stagger: 0.2, ease: "power3.out" }, "-=0.25")
      .from(".trending__view-all", { opacity: 0, y: 15, duration: 0.5 }, "-=0.6");
  }, { scope: section });
  return (
    <section className="trending" ref={section}>
      <div className="trending__inner">
        <div className="trending__header">
          <div>
            <p className="trending__label">Handpicked For You</p>
            <h2 className="trending__heading">
              TRENDING <span>NOW</span>
            </h2>
          </div>
          <Link href="/shop/" className="trending__view-all">
            VIEW ALL <span>&rarr;</span>
          </Link>
        </div>

        <div className="trending__grid">
          {banners.map((b, i) => (
            <div className={`trending__card${b.mobileHidden ? " trending__card--mobile-hidden" : ""}`} key={i}>
              <div className="trending__card-bg">
                <Image
                  src={b.image}
                  alt={b.heading}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  style={{ objectFit: "cover", objectPosition: "center center" }}
                />
              </div>
              <div className="trending__card-overlay" />
              <div className="trending__card-content">
                <p className="trending__card-label">{b.label}</p>
                <h3 className="trending__card-heading">{b.heading}</h3>
                {b.discount && (
                  <span className="trending__card-discount">{b.discount}</span>
                )}
                <Link href={b.href} className="btn btn--primary trending__card-btn">
                  {b.btn}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
