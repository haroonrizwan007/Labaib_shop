"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const posts = [
  { image: "/labaib-images/insta img 1.png", alt: "Labaib fragrance creator" },
  { image: "/labaib-images/insta img 2.png", alt: "Rare Pearl perfume by Labaib" },
  { image: "/labaib-images/insta img 3.png", alt: "Labaib community fragrance showcase" },
];

function InstagramCard({ post }: { post: (typeof posts)[number] }) {
  return (
    <Link
      href="https://www.instagram.com/labaib.pk/"
      target="_blank"
      rel="noreferrer"
      aria-label="View @labaib.pk on Instagram"
      className="instagram__card relative block aspect-[348/631] overflow-hidden rounded-[20px] bg-[#151515] shadow-[0_16px_40px_rgba(0,0,0,0.34)] transition duration-300 ease-out hover:-translate-y-2 hover:shadow-[0_24px_55px_rgba(212,175,55,0.13)]"
    >
      <Image
        src={post.image}
        alt={post.alt}
        fill
        sizes="(max-width: 767px) 88vw, (max-width: 1024px) 46vw, 348px"
        className="object-cover"
      />
    </Link>
  );
}

export default function InstagramSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const targets = [".instagram__label", ".instagram__heading-word", ".instagram__display", ".instagram__card"];
    const timeline = gsap.timeline({
      scrollTrigger: { trigger: sectionRef.current, start: "top 82%", once: true },
      defaults: { ease: "power3.out" },
      onComplete: () => gsap.set(targets, { clearProps: "opacity,visibility,transform" }),
    });

    timeline
      .fromTo(".instagram__label", { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.5 })
      .fromTo(".instagram__heading-word", { autoAlpha: 0, y: 35 }, { autoAlpha: 1, y: 0, duration: 0.65, stagger: 0.1 }, "-=0.2")
      .fromTo(".instagram__display", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.25 }, "-=0.15")
      .fromTo(
        ".instagram__card",
        { autoAlpha: 0, y: 55, scale: 0.96 },
        { autoAlpha: 1, y: 0, scale: 1, duration: 0.75, stagger: 0.16 },
        "-=0.1",
      );
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="overflow-hidden bg-[#070707] px-4 py-20 text-white sm:px-6 sm:py-24 lg:px-10 lg:py-[100px]">
      <div className="mx-auto max-w-[1072px]">
        <header className="mb-14 text-center sm:mb-16">
          <p className="instagram__label mb-2 text-[20px] font-medium text-[#D4AF37] sm:text-[24px]">Community</p>
          <h2 className="text-[32px] font-bold leading-tight sm:text-[38px] lg:text-[42px]">
            <span className="instagram__heading-word inline-block">As</span>{" "}
            <span className="instagram__heading-word inline-block">Seen</span>{" "}
            <span className="instagram__heading-word inline-block">On</span>{" "}
            <span className="instagram__heading-word inline-block text-[#D4AF37]">Instagram</span>
          </h2>
        </header>

        <div className="instagram__display hidden grid-cols-3 gap-4 min-[1025px]:grid">
          {posts.map((post) => <InstagramCard post={post} key={post.image} />)}
        </div>

        <div className="instagram__display relative min-[1025px]:hidden">
          <Swiper
            modules={[Navigation]}
            loop
            navigation={{ prevEl: ".instagram__prev", nextEl: ".instagram__next" }}
            spaceBetween={18}
            slidesPerView={1}
            breakpoints={{ 768: { slidesPerView: 2, spaceBetween: 20 } }}
            className="!overflow-visible"
          >
            {posts.map((post) => (
              <SwiperSlide key={post.image}>
                <InstagramCard post={post} />
              </SwiperSlide>
            ))}
          </Swiper>

          <button
            type="button"
            className="instagram__prev absolute left-1 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#D4AF37] bg-[#080808]/90 text-[#D4AF37] shadow-[0_8px_22px_rgba(0,0,0,0.4)] transition hover:scale-105 hover:bg-[#D4AF37] hover:text-black sm:-left-3"
            aria-label="Previous Instagram post"
          >
            <ChevronLeft size={22} />
          </button>
          <button
            type="button"
            className="instagram__next absolute right-1 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#D4AF37] bg-[#080808]/90 text-[#D4AF37] shadow-[0_8px_22px_rgba(0,0,0,0.4)] transition hover:scale-105 hover:bg-[#D4AF37] hover:text-black sm:-right-3"
            aria-label="Next Instagram post"
          >
            <ChevronRight size={22} />
          </button>
        </div>
      </div>
    </section>
  );
}
