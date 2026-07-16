"use client";

import { motion } from "framer-motion";

export default function WhyChooseSection() {
  return (
    <section className="bg-[#F5F5F5] py-16 sm:py-20">
      <div className="max-w-[1350px] mx-auto px-5 sm:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
          {/* Left column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <h2 className="text-[22px] sm:text-[26px] font-black uppercase leading-snug mb-5 text-[#0A0A0A]">
              WHY CHOOSE{" "}
              <span
                style={{
                  background:
                    "linear-gradient(100deg, #9d6b13 5%, #e0b252 40%, #fff1b5 50%, #e0b252 65%, #9d6b13 95%)",
                  backgroundSize: "220% auto",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                LABAIB
              </span>{" "}
              FRAGRANCES?
            </h2>

            <p className="text-[14px] leading-[1.8] text-[#555] mb-4">
              Every Labaib fragrance is crafted using traditional Middle Eastern techniques combined with
              modern perfumery expertise. Our attars are distilled using copper stills, our ouds are sourced
              from sustainable forests, and our perfumes are blended in small batches to ensure quality.
            </p>

            <p className="text-[14px] leading-[1.8] text-[#555]">
              From pure musk and rose attars to luxury oud perfumes, we offer a complete range of
              fragrances for men and women. Our body oils and hair mists are enriched with natural
              ingredients that nourish while they scent.
            </p>
          </motion.div>

          {/* Right column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
          >
            <h2 className="text-[22px] sm:text-[26px] font-black uppercase leading-snug mb-5 text-[#0A0A0A]">
              HOW TO{" "}
              <span
                style={{
                  background:
                    "linear-gradient(100deg, #9d6b13 5%, #e0b252 40%, #fff1b5 50%, #e0b252 65%, #9d6b13 95%)",
                  backgroundSize: "220% auto",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                APPLY
              </span>{" "}
              YOUR FRAGRANCE
            </h2>

            <p className="text-[14px] leading-[1.8] text-[#555] mb-4">
              For perfumes and EDPs, spray on pulse points: wrists, neck, behind the ears, and inner elbows.
              The warmth of these areas helps the fragrance bloom and project. Do not rub your wrists
              together — this breaks the fragrance molecules.
            </p>

            <p className="text-[14px] leading-[1.8] text-[#555]">
              For attars, dab a small amount on pulse points and let it develop naturally. Attars are oil-based
              and last 8–12 hours on skin. For mabthooth, place a small piece on hot charcoal in a well-ventilated
              area.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
