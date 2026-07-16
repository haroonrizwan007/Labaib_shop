"use client";

import Link from "next/link";
import { useRef } from "react";
import { ArrowRight, Gift, Heart, Paintbrush } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const steps = [
  { title: "Choose Products", description: "Pick 3-6 fragrances, attars, or accessories", icon: Gift },
  { title: "Design Your Box", description: "Select wrapping and add a handwritten note", icon: Paintbrush },
  { title: "Send With Love", description: "We deliver with care, anywhere in Pakistan", icon: Heart },
];

export default function GiftBoxSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const targets = [
      ".gift-box__label", ".gift-box__heading", ".gift-box__subtitle",
      ".gift-box__step", ".gift-box__icon", ".gift-box__connector", ".gift-box__button",
    ];
    const timeline = gsap.timeline({
      scrollTrigger: { trigger: sectionRef.current, start: "top 82%", once: true },
      defaults: { ease: "power3.out" },
      onComplete: () => gsap.set(targets, { clearProps: "opacity,visibility,transform" }),
    });

    timeline
      .fromTo(".gift-box__label", { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.5 })
      .fromTo(".gift-box__heading", { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, duration: 0.65 }, "-=0.25")
      .fromTo(".gift-box__subtitle", { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.5 }, "-=0.3")
      .fromTo(".gift-box__connector", { autoAlpha: 0, scaleX: 0 }, { autoAlpha: 1, scaleX: 1, duration: 0.8, stagger: 0.16, transformOrigin: "left center" }, "-=0.1")
      .fromTo(".gift-box__step", { autoAlpha: 0, y: 36 }, { autoAlpha: 1, y: 0, duration: 0.65, stagger: 0.16 }, "-=0.65")
      .fromTo(".gift-box__icon", { scale: 0.55, rotate: -10 }, { scale: 1, rotate: 0, duration: 0.5, stagger: 0.16, ease: "back.out(1.8)" }, "-=0.72")
      .fromTo(".gift-box__button", { autoAlpha: 0, y: 24, scale: 0.96 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.6 }, "-=0.15");
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="bg-[#F7F7F7] px-4 py-20 text-[#0A0A0A] sm:px-6 lg:px-10">
      <div className="mx-auto max-w-[1200px] text-center">
        <header className="mb-14">
          <p className="gift-box__label mb-2 text-[16px] font-medium text-[#E8AD32] sm:text-[18px]">For Someone Special</p>
          <h2 className="gift-box__heading mb-4 text-[32px] font-bold leading-tight sm:text-[38px] lg:text-[44px]">
            Build Your <span className="text-[#C99A35]">Gift Box</span>
          </h2>
          <p className="gift-box__subtitle mx-auto max-w-[600px] text-[14px] leading-[1.6] text-[#7D7D7D] sm:text-[15px]">
            Choose fragrances, add a handwritten note, and let us wrap it with love.
          </p>
        </header>

        <div className="relative mx-auto grid max-w-[900px] gap-10 md:grid-cols-3 md:gap-8">
          <span className="gift-box__connector absolute left-[20%] top-[44px] hidden h-[2px] w-[27%] bg-gradient-to-r from-[#E8AD32]/25 via-[#E8AD32] to-[#E8AD32]/25 md:block" />
          <span className="gift-box__connector absolute right-[20%] top-[44px] hidden h-[2px] w-[27%] bg-gradient-to-r from-[#E8AD32]/25 via-[#E8AD32] to-[#E8AD32]/25 md:block" />

          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <article className="gift-box__step relative z-[1] flex flex-col items-center" key={step.title}>
                <div className="gift-box__icon mb-6 flex h-[88px] w-[88px] items-center justify-center rounded-[20px] border border-[#E8AD32]/15 bg-white text-[#E8AD32] shadow-[0_8px_28px_rgba(196,144,42,0.08)] transition duration-200 ease-out hover:-translate-y-1 hover:border-[#E8AD32]/50 hover:shadow-[0_14px_32px_rgba(196,144,42,0.14)]">
                  <Icon size={32} strokeWidth={1.8} />
                </div>
                <h3 className="mb-4 text-[18px] font-bold">{step.title}</h3>
                <p className="max-w-[220px] text-[14px] leading-[1.6] text-[#808080]">{step.description}</p>
              </article>
            );
          })}
        </div>

        <Link href="/shop/" className="gift-box__button mt-12 inline-flex items-center justify-center gap-4 rounded-full bg-[#E8AD32] px-10 py-4 text-[13px] font-bold tracking-[1px] text-[#0A0A0A] shadow-[0_10px_24px_rgba(232,173,50,0.2)] transition duration-200 ease-out hover:scale-105 hover:bg-[#D9A02D] hover:shadow-[0_14px_30px_rgba(232,173,50,0.32)]">
          BUILD YOUR GIFT BOX <ArrowRight size={16} strokeWidth={2.5} />
        </Link>
      </div>
    </section>
  );
}
