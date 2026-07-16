"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function NewsletterSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const targets = [".newsletter__title", ".newsletter__form", ".newsletter__note"];
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
        defaults: { ease: "power3.out" },
        onComplete: () => gsap.set(targets, { clearProps: "opacity,visibility,transform" }),
      });

      timeline
        .fromTo(".newsletter__title", { autoAlpha: 0, y: 22, letterSpacing: "0.18em" }, { autoAlpha: 1, y: 0, letterSpacing: "0.08em", duration: 0.7 })
        .fromTo(".newsletter__form", { autoAlpha: 0, y: 28, scale: 0.98 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.75 }, "-=0.18")
        .fromTo(".newsletter__note", { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.55 }, "-=0.15");
    },
    { scope: sectionRef },
  );

  return (
    <section ref={sectionRef} className="bg-[#0A0A0A] px-4 pb-20 text-white sm:px-6 sm:pb-24 lg:pb-[92px]">
      <div className="mx-auto flex max-w-[980px] flex-col items-center pt-20 text-center sm:pt-24 lg:pt-[92px]">
        <h2 className="newsletter__title text-[32px] font-extrabold uppercase tracking-[0.14em] text-[#F7F7F7] sm:text-[40px] lg:text-[44px]">
          SIGNUP FOR NEWSLETTER
        </h2>

        <form className="newsletter__form mt-10 flex w-full max-w-[640px] flex-col items-center gap-4 sm:flex-row sm:gap-3">
          <input
            type="email"
            aria-label="Your Email"
            placeholder="Your Email (required)"
            className="h-[48px] w-full rounded-full border border-[#D4AF37] bg-[#19130A] px-7 text-[15px] text-[#EDEDED] placeholder:text-[#C4C4C4] outline-none transition duration-200 ease-out focus:border-[#E4BE63] focus:ring-2 focus:ring-[#D4AF37]/20"
          />
          <button
            type="submit"
            className="inline-flex h-[48px] w-[148px] items-center justify-center rounded-full bg-[#E0B24D] px-6 text-[14px] font-bold uppercase tracking-[0.12em] text-white shadow-[0_10px_22px_rgba(224,178,77,0.18)] transition duration-200 ease-out hover:scale-[1.03] hover:bg-[#D7A63D] hover:shadow-[0_14px_28px_rgba(224,178,77,0.26)]"
          >
            SIGNUP
          </button>
        </form>

        <p className="newsletter__note mt-10 max-w-[680px] text-[13px] leading-[1.7] text-[#B8B8B8] sm:text-[14px]">
          Your personal data will be used to support your experience throughout this website described in our{" "}
          <a href="#" className="text-[#D4AF37] underline underline-offset-2 transition hover:text-[#E6C86D]">
            Privacy Policy
          </a>
          .
        </p>
      </div>
    </section>
  );
}
