"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

function SocialIcon({ type }: { type: "facebook" | "instagram" | "twitter" | "pinterest" }) {
  if (type === "facebook") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[16px] w-[16px] fill-current">
        <path d="M13.5 22v-8h2.7l.4-3.1h-3.1V8.7c0-.9.2-1.5 1.5-1.5h1.7V4.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.2v2.4H8v3.1h2.3v8h3.2z" />
      </svg>
    );
  }
  if (type === "instagram") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[16px] w-[16px] fill-none stroke-current" strokeWidth="1.8">
        <rect x="4" y="4" width="16" height="16" rx="5" />
        <circle cx="12" cy="12" r="3.2" />
        <circle cx="16.8" cy="7.2" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (type === "twitter") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[16px] w-[16px] fill-current">
        <path d="M20.8 7.1c-.6.3-1.2.5-1.8.6.7-.4 1.1-1 1.3-1.8-.6.4-1.3.7-2 .8a3.1 3.1 0 0 0-5.4 2.1c0 .2 0 .5.1.7-2.6-.1-4.9-1.4-6.4-3.4-.3.5-.4 1-.4 1.7 0 1.1.6 2 1.4 2.6-.5 0-1-.2-1.4-.4 0 1.6 1.1 3 2.7 3.3-.3.1-.7.1-1 .1-.2 0-.4 0-.6-.1.4 1.4 1.8 2.4 3.4 2.4A6.3 6.3 0 0 1 4 18.1a8.7 8.7 0 0 0 4.8 1.4c5.7 0 8.9-4.8 8.9-9v-.4c.6-.4 1.1-1 1.5-1.7Z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[16px] w-[16px] fill-none stroke-current" strokeWidth="1.8">
      <path d="M12 21s7-4.4 7-10.2A4.8 4.8 0 0 0 12 8a4.8 4.8 0 0 0-7 2.8C5 16.6 12 21 12 21Z" />
      <path d="M12.2 8.9c1.8 0 3 1 3 2.7 0 1.7-1 2.9-2.5 2.9-.5 0-1-.2-1.2-.5l-.7 2.7c-.2.8-.4 1.5-.8 2.2" />
      <path d="M11.8 17c-.2-.6-.2-1.3 0-1.9l1.1-4.2" />
    </svg>
  );
}

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 26 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.65, delay, ease: "easeOut" as const },
});

export default function PerfumesHero() {
  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ minHeight: "100vh" }}
    >
      {/* ─── FULL-WIDTH BACKGROUND IMAGE ─── */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/labaib-images/perfumes-hero-banner.jpg"
          alt="Premium Perfumes"
          fill
          sizes="100vw"
          style={{ objectFit: "cover", objectPosition: "center top" }}
          priority
          quality={90}
        />
      </div>

      {/* ─── DARK OVERLAY — heavier on left, lighter on right ─── */}
      <div
        className="absolute inset-0 z-10"
        style={{
          background:
            "linear-gradient(to right, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.70) 35%, rgba(0,0,0,0.35) 65%, rgba(0,0,0,0.10) 100%)",
        }}
      />
      {/* Bottom fade to match listing section */}
      <div
        className="absolute bottom-0 left-0 right-0 z-10 h-32 pointer-events-none"
        style={{ background: "linear-gradient(to top, rgba(0,0,0,0.55), transparent)" }}
      />

      {/* ─── CONTENT ─── */}
      <div
        className="relative z-20 max-w-[1350px] mx-auto px-5 sm:px-10 flex flex-col justify-center"
        style={{ minHeight: "100vh", paddingTop: "80px", paddingBottom: "100px" }}
      >
        <div className="max-w-[480px]">
          {/* Eyebrow */}
          <motion.p
            {...fadeUp(0.1)}
            className="text-[#E0B252] text-[11px] sm:text-[12px] font-semibold tracking-[3.5px] uppercase mb-4"
          >
            PREMIUM COLLECTION 2026
          </motion.p>

          {/* Heading */}
          <motion.h1
            {...fadeUp(0.22)}
            className="font-black uppercase leading-[1.0] mb-5"
            style={{ fontSize: "clamp(38px, 5.5vw, 70px)" }}
          >
            <span className="text-white block">UNVEIL YOUR</span>
            <span
              className="block"
              style={{
                background:
                  "linear-gradient(100deg, #9d6b13 5%, #e0b252 35%, #fff1b5 50%, #e0b252 65%, #9d6b13 95%)",
                backgroundSize: "220% auto",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              HIDDEN LUXURY
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            {...fadeUp(0.36)}
            className="text-[#C8C8C8] text-[13px] sm:text-[14px] leading-[1.8] mb-8 max-w-[390px]"
          >
            Discover our curated collection of attars, ouds, perfumes, and body
            oils — crafted for those who appreciate the art of fragrance.
          </motion.p>

          {/* Stats row */}
          <motion.div
            {...fadeUp(0.48)}
            className="flex items-start gap-8 sm:gap-10 mb-10"
          >
            {[
              { value: "47", label: "VARIANTS" },
              { value: "15K+", label: "CUSTOMERS" },
              { value: "4.9", label: "RATING" },
            ].map((stat) => (
              <div key={stat.label}>
                <span className="block text-[26px] sm:text-[30px] font-black text-white leading-none">
                  {stat.value}
                </span>
                <span className="block text-[9px] sm:text-[10px] font-semibold tracking-[2px] text-[#888] uppercase mt-1.5">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>

          {/* Social icons */}
          <motion.div {...fadeUp(0.6)} className="flex items-center gap-2.5">
            {(["facebook", "instagram", "twitter", "pinterest"] as const).map(
              (type) => (
                <Link
                  key={type}
                  href="#"
                  aria-label={type}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E0B252]/60 text-[#E0B252] transition duration-200 hover:-translate-y-0.5 hover:bg-[#E0B252] hover:text-black hover:border-[#E0B252]"
                >
                  <SocialIcon type={type} />
                </Link>
              )
            )}
          </motion.div>
        </div>
      </div>

      {/* ─── TORN EDGE — bottom (PNG image, gold foil strip) ─── */}
      <div className="absolute bottom-0 left-0 w-full z-30 leading-none pointer-events-none">
        <Image
          src="/labaib-images/perfumes-torn-edge-top.png"
          alt=""
          width={1920}
          height={100}
          className="w-full block"
          style={{ height: "auto", display: "block" }}
          aria-hidden="true"
        />
      </div>
    </section>
  );
}
