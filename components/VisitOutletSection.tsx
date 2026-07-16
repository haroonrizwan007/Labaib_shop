"use client";

import Image from "next/image";
import { useRef } from "react";
import { Clock, Headphones, MapPin, Navigation, Phone } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const stores = [
  {
    name: "HB SUPERMARKET",
    image: "/labaib-images/HB Supermarket.jpg",
    address: "Mehmood Colony Rd, Jaranwala",
    hours: "Mon – Sat: 11:00 AM – 10:00 PM",
  },
  {
    name: "MIAN SUPERSTORE",
    image: "/labaib-images/Mian Superstore.jpg",
    address: "Madina Chowk, Alipur Chattha, Gujranwala, Pakistan",
    hours: "Daily: 10:00 AM – 11:00 PM",
  },
  {
    name: "LABAIB LAHORE",
    image: "/labaib-images/Labaib Lahore.jpg",
    address: "Plaza 14, Jinnah Super Market, F-7 Markaz",
    hours: "Mon – Sun: 11:00 AM – 9:00 PM",
  },
];

export default function VisitOutletSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const animatedElements = [
        ".outlet__decor",
        ".outlet__heading-word",
        ".outlet__subtitle",
        ".outlet__store-card",
        ".outlet__consultation",
        ".outlet__consultation-icon",
        ".outlet__map",
        ".outlet__info-item",
        ".outlet__directions",
      ];

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
        defaults: { ease: "power3.out" },
        onComplete: () => {
          gsap.set(animatedElements, { clearProps: "opacity,visibility,transform" });
        },
      });

      timeline
        .fromTo(
          ".outlet__decor",
          { autoAlpha: 0, scale: 0 },
          { autoAlpha: 1, scale: 1, duration: 0.45 },
        )
        .fromTo(
          ".outlet__heading-word",
          { autoAlpha: 0, y: 35 },
          { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.1 },
          "-=0.15",
        )
        .fromTo(
          ".outlet__subtitle",
          { autoAlpha: 0, y: 24 },
          { autoAlpha: 1, y: 0, duration: 0.55 },
          "-=0.25",
        )
        .addLabel("content", "-=0.1")
        .fromTo(
          ".outlet__store-card",
          { autoAlpha: 0, x: -50 },
          { autoAlpha: 1, x: 0, duration: 0.7, stagger: 0.18 },
          "content",
        )
        .fromTo(
          ".outlet__map",
          { autoAlpha: 0, scale: 0.95 },
          { autoAlpha: 1, scale: 1, duration: 0.8 },
          "content",
        )
        .fromTo(
          ".outlet__consultation",
          { autoAlpha: 0, y: 35 },
          { autoAlpha: 1, y: 0, duration: 0.65 },
          "content+=0.5",
        )
        .fromTo(
          ".outlet__consultation-icon",
          { autoAlpha: 0, scale: 0 },
          { autoAlpha: 1, scale: 1, duration: 0.55, ease: "back.out(1.8)" },
          "content+=0.65",
        )
        .fromTo(
          ".outlet__info-item",
          { autoAlpha: 0, y: 22 },
          { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.1 },
          "content+=0.45",
        )
        .fromTo(
          ".outlet__directions",
          { autoAlpha: 0, y: 20 },
          { autoAlpha: 1, y: 0, duration: 0.5 },
          "content+=0.75",
        );
    },
    { scope: sectionRef },
  );

  return (
    <section ref={sectionRef} className="bg-[#0A0A0A] px-4 py-20 text-white sm:px-6 lg:px-10">
      <div className="mx-auto max-w-[1200px]">
        <header className="mb-[60px] text-center">
          <div className="outlet__decor mb-4 flex items-center justify-center gap-3 text-[#D4AF37]">
            <span className="h-px w-10 bg-[#D4AF37]/60" />
            <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#D4AF37]/60">
              <MapPin size={12} strokeWidth={1.8} />
            </span>
            <span className="h-px w-10 bg-[#D4AF37]/60" />
          </div>

          <h2 className="mb-4 text-[32px] font-bold leading-tight md:text-[40px] lg:text-[48px]">
            <span className="outlet__heading-word inline-block">VISIT</span>{" "}
            <span className="outlet__heading-word inline-block">OUR</span>{" "}
            <span className="outlet__heading-word inline-block text-[#D4AF37]">OUTLET</span>
          </h2>

          <p className="outlet__subtitle mx-auto max-w-[600px] text-[16px] leading-[1.6] text-[#CCCCCC]">
            Step inside and experience our fragrances in person. Test, layer, and find your signature scent.
          </p>
        </header>

        <div className="grid gap-8 md:grid-cols-[0.9fr_1.1fr] lg:grid-cols-[0.82fr_1.18fr] lg:gap-10">
          <div className="flex flex-col gap-4">
            {stores.map((store) => (
              <article
                className="outlet__store-card flex gap-4 rounded-xl border border-[#D4AF37]/30 bg-[#0D0D0D] p-4 transition duration-200 ease-out hover:-translate-y-1 hover:border-[#D4AF37] hover:shadow-[0_12px_30px_rgba(212,175,55,0.12)] md:gap-3 md:p-3 lg:gap-4 lg:p-4"
                key={store.name}
              >
                <div className="relative h-[100px] w-[100px] flex-none overflow-hidden rounded-lg md:h-[82px] md:w-[82px] lg:h-[100px] lg:w-[100px]">
                  <Image
                    src={store.image}
                    alt={store.name}
                    fill
                    sizes="100px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0 self-center">
                  <h3 className="mb-2 text-[18px] font-bold leading-tight text-white md:text-[15px] lg:text-[18px]">
                    {store.name}
                  </h3>
                  <p className="mb-1 text-[14px] leading-[1.45] text-[#CCCCCC] md:text-[12px] lg:text-[14px]">
                    {store.address}
                  </p>
                  <p className="text-[14px] leading-[1.45] text-[#999999] md:text-[12px] lg:text-[14px]">
                    {store.hours}
                  </p>
                </div>
              </article>
            ))}

            <article className="outlet__consultation mt-1 flex gap-4 rounded-xl border border-[#D4AF37] bg-[#0D0D0D] p-6 transition duration-200 ease-out hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(212,175,55,0.12)] md:p-4 lg:p-6">
              <div className="outlet__consultation-icon flex h-12 w-12 flex-none items-center justify-center rounded-full bg-[#D4AF37] text-black">
                <Headphones size={21} strokeWidth={2} />
              </div>
              <div>
                <h3 className="mb-2 text-[15px] font-bold text-white">BOOK A PRIVATE CONSULTATION</h3>
                <p className="mb-4 text-[13px] leading-[1.55] text-[#CCCCCC]">
                  Our fragrance experts will guide you through a personalized scent journey.
                </p>
                <a
                  href="tel:+92414317272"
                  className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-[1.2px] text-[#D4AF37]"
                >
                  <Phone size={14} /> CALL TO BOOK
                </a>
              </div>
            </article>
          </div>

          <div className="outlet__map overflow-hidden rounded-xl border border-[#D4AF37] bg-[#0D0D0D]">
            <iframe
              src="https://www.google.com/maps?q=Mehmood%20Colony%20Road%2C%20Jaranwala%2C%20Pakistan&output=embed"
              title="Map showing HB Supermarket in Jaranwala"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[320px] w-full border-0 md:h-[300px] lg:h-[370px]"
              allowFullScreen
            />

            <div className="grid gap-5 border-t border-[#D4AF37]/25 px-5 py-6 sm:grid-cols-3 md:grid-cols-1 lg:grid-cols-3">
              <div className="outlet__info-item flex gap-3">
                <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-[#D4AF37]/10 text-[#D4AF37]">
                  <MapPin size={15} />
                </span>
                <div>
                  <p className="mb-1 text-[10px] font-semibold tracking-[1.3px] text-white">ADDRESS</p>
                  <p className="text-[12px] leading-[1.5] text-[#CCCCCC]">Mehmood Colony Rd, Jaranwala</p>
                </div>
              </div>

              <div className="outlet__info-item flex gap-3">
                <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-[#D4AF37]/10 text-[#D4AF37]">
                  <Clock size={15} />
                </span>
                <div>
                  <p className="mb-1 text-[10px] font-semibold tracking-[1.3px] text-white">HOURS</p>
                  <p className="text-[12px] leading-[1.5] text-[#CCCCCC]">Mon – Sat: 11:00 AM – 10:00 PM</p>
                </div>
              </div>

              <div className="outlet__info-item flex gap-3">
                <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-[#D4AF37]/10 text-[#D4AF37]">
                  <Phone size={15} />
                </span>
                <div>
                  <p className="mb-1 text-[10px] font-semibold tracking-[1.3px] text-white">CONTACT</p>
                  <p className="text-[12px] leading-[1.5] text-[#CCCCCC]">(041) 4317272</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-start justify-between gap-4 border-t border-[#D4AF37]/40 px-5 py-5 sm:flex-row sm:items-center">
              <p className="text-[12px] text-[#999999]">Free fragrance testing available in-store</p>
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=Mehmood+Colony+Road%2C+Jaranwala%2C+Pakistan"
                target="_blank"
                rel="noreferrer"
                className="outlet__directions inline-flex items-center gap-2 rounded-lg bg-[#D4AF37] px-7 py-[14px] text-[13px] font-semibold tracking-[0.5px] text-black shadow-[0_8px_18px_rgba(212,175,55,0.14)] transition duration-200 ease-out hover:scale-105 hover:shadow-[0_12px_28px_rgba(212,175,55,0.3)]"
              >
                <Navigation size={15} fill="currentColor" /> GET DIRECTIONS
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
