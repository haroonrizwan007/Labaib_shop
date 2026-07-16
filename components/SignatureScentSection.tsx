"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import { CalendarDays, Heart, Smile } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const quizSteps = [
  { title: "Mood", description: "How do you want to feel?", icon: Smile },
  { title: "Occasion", description: "Where will you wear it?", icon: CalendarDays },
  { title: "Preference", description: "Sweet, woody, or fresh?", icon: Heart },
];

export default function SignatureScentSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const targets = [
      ".scent-quiz__label", ".scent-quiz__heading-word", ".scent-quiz__subtitle",
      ".scent-quiz__step", ".scent-quiz__icon", ".scent-quiz__button",
    ];
    const timeline = gsap.timeline({
      scrollTrigger: { trigger: sectionRef.current, start: "top 82%", once: true },
      defaults: { ease: "power3.out" },
      onComplete: () => gsap.set(targets, { clearProps: "opacity,visibility,transform" }),
    });

    timeline
      .fromTo(".scent-quiz__label", { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.5 })
      .fromTo(".scent-quiz__heading-word", { autoAlpha: 0, y: 32 }, { autoAlpha: 1, y: 0, duration: 0.65, stagger: 0.09 }, "-=0.2")
      .fromTo(".scent-quiz__subtitle", { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.5 }, "-=0.25")
      .fromTo(".scent-quiz__step", { autoAlpha: 0, y: 42 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.17 }, "-=0.05")
      .fromTo(".scent-quiz__icon", { scale: 0.55, rotate: -8 }, { scale: 1, rotate: 0, duration: 0.55, stagger: 0.17, ease: "back.out(1.8)" }, "-=0.8")
      .fromTo(".scent-quiz__button", { autoAlpha: 0, y: 24, scale: 0.96 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.6 }, "-=0.15");
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="bg-white px-4 py-20 text-[#080808] sm:px-6 sm:py-24 lg:px-10 lg:py-[92px]">
      <div className="mx-auto max-w-[1100px] text-center">
        <header className="mb-14 sm:mb-[58px]">
          <p className="scent-quiz__label mb-2 text-[20px] font-medium text-[#E7A82F] sm:text-[23px]">
            Personalized For You
          </p>
          <h2 className="mb-4 text-[32px] font-bold leading-tight sm:text-[38px] lg:text-[40px]">
            <span className="scent-quiz__heading-word inline-block">Find</span>{" "}
            <span className="scent-quiz__heading-word inline-block">Your</span>{" "}
            <span className="scent-quiz__heading-word inline-block text-[#C19738]">Signature</span>{" "}
            <span className="scent-quiz__heading-word inline-block text-[#C19738]">Scent</span>
          </h2>
          <p className="scent-quiz__subtitle mx-auto max-w-[500px] text-[14px] leading-[1.65] text-[#7D7D7D] sm:text-[15px]">
            Answer three simple questions and we will match you with your perfect fragrance.
          </p>
        </header>

        <div className="grid grid-cols-2 gap-8 justify-items-center sm:grid-cols-3 sm:gap-6 lg:gap-12">
          {quizSteps.map((step) => {
            const Icon = step.icon;
            const isLast = step.title === "Preference";
            return (
              <article
                className={`scent-quiz__step flex w-full max-w-[164px] flex-col items-center text-center ${isLast ? "col-span-2 w-[calc(50%-0.5rem)] sm:col-span-1 sm:w-full" : ""}`}
                key={step.title}
              >
                <div className="scent-quiz__icon mb-4 flex h-[80px] w-[80px] items-center justify-center rounded-[24px] border-[3px] border-[#E4AA35] text-[#E4AA35] transition duration-200 ease-out hover:-translate-y-1 hover:bg-[#E4AA35] hover:text-white hover:shadow-[0_12px_28px_rgba(228,170,53,0.22)]">
                  <Icon size={29} strokeWidth={1.8} />
                </div>
                <h3 className="mb-3 text-[18px] font-bold">{step.title}</h3>
                <p className="text-[13px] leading-[1.6] text-[#7D7D7D] sm:text-[14px]">{step.description}</p>
              </article>
            );
          })}
        </div>

        <Link
          href="/shop/"
          className="scent-quiz__button mt-14 inline-flex min-w-[208px] items-center justify-center rounded-[24px] bg-[#E4AE3E] px-9 py-4 text-[14px] font-bold tracking-[1.4px] text-black shadow-[0_10px_24px_rgba(228,174,62,0.2)] transition duration-200 ease-out hover:scale-105 hover:bg-[#D8A12F] hover:shadow-[0_14px_30px_rgba(228,174,62,0.32)]"
        >
          START THE QUIZ
        </Link>
      </div>

    </section>
  );
}
