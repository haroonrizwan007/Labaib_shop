"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const categories = [
  { name: "Tasbeeh", image: "/images/cat-tasbeeh.png", href: "/collections/shop/tasbeeh/" },
  { name: "Janamaaz", image: "/images/cat-janamaaz.png", href: "/collections/shop/janamaz/" },
  { name: "Men", image: "/images/cat-men.png", href: "/collections/shop/perfume-for-men/" },
  { name: "Women", image: "/images/cat-women.png", href: "/collections/shop/perfume-for-women/" },
  { name: "Abaya", image: "/images/cat-abaya.png", href: "/collections/shop/abaya/" },
  { name: "Attar", image: "/images/cat-attar.png", href: "/collections/shop/attar/" },
];

export default function CategorySection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tl = gsap.timeline({ scrollTrigger: { trigger: sectionRef.current, start: "top 80%", once: true } });
    tl.from(".categories__label, .categories__heading", { opacity: 0, y: 36, duration: 0.6, stagger: 0.08, ease: "power3.out" })
      .from(".categories__circle", { opacity: 0, scale: 0.8, y: 50, duration: 0.7, stagger: 0.15, ease: "back.out(1.7)" }, "-=0.25")
      .from(".categories__name", { opacity: 0, y: 20, duration: 0.45, stagger: 0.1 }, "-=0.4");

    gsap.utils.toArray<HTMLElement>("[data-speed]").forEach((edge) => {
      gsap.to(edge, { yPercent: Number(edge.dataset.speed) * -30, ease: "none", scrollTrigger: { trigger: sectionRef.current, scrub: 1 } });
    });
  }, { scope: sectionRef });

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    const amount = 180;
    scrollRef.current.scrollBy({
      left: dir === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  return (
    <section className="categories" ref={sectionRef}>
      <div className="categories__border-top" data-speed="0.3">
        <Image
          src="/images/category-top.png"
          alt=""
          width={1920}
          height={80}
          sizes="100vw"
          style={{ width: "100%", height: "auto", display: "block" }}
        />
      </div>

      <div className="categories__inner">
        <p className="categories__label">Curated Collections</p>
        <h2 className="categories__heading">
          Shop by <span>Category</span>
        </h2>

        <div className="categories__carousel-wrapper">
          <button
            className="categories__arrow categories__arrow--left"
            onClick={() => scroll("left")}
            aria-label="Scroll left"
          >
            &#8249;
          </button>

          <div className="categories__grid" ref={scrollRef}>
            {categories.map((cat) => (
              <Link href={cat.href} key={cat.name} className="categories__item">
                <div className="categories__circle">
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    sizes="140px"
                    style={{ objectFit: "cover", objectPosition: "center center" }}
                  />
                </div>
                <span className="categories__name">{cat.name}</span>
              </Link>
            ))}
          </div>

          <button
            className="categories__arrow categories__arrow--right"
            onClick={() => scroll("right")}
            aria-label="Scroll right"
          >
            &#8250;
          </button>
        </div>
      </div>

      <div className="categories__border-bottom">
        <Image
          src="/images/category-bottom.png"
          alt=""
          width={1920}
          height={80}
          sizes="100vw"
          style={{ width: "100%", height: "auto", display: "block" }}
        />
      </div>
    </section>
  );
}
