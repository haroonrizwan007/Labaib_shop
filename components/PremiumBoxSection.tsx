"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const COUNTDOWN_SECONDS = 3 * 24 * 60 * 60;

function pad(value: number) {
  return String(value).padStart(2, "0");
}

export default function PremiumBoxSection() {
  const [remaining, setRemaining] = useState(COUNTDOWN_SECONDS);

  useEffect(() => {
    const deadline = Date.now() + COUNTDOWN_SECONDS * 1000;

    const updateCountdown = () => {
      setRemaining(Math.max(0, Math.ceil((deadline - Date.now()) / 1000)));
    };

    updateCountdown();
    const timer = window.setInterval(updateCountdown, 1000);

    return () => window.clearInterval(timer);
  }, []);

  const time = [
    { value: Math.floor(remaining / 86400), label: "DAYS" },
    { value: Math.floor((remaining % 86400) / 3600), label: "HOURS" },
    { value: Math.floor((remaining % 3600) / 60), label: "MINS" },
    { value: remaining % 60, label: "SECS" },
  ];

  return (
    <section className="bg-[#0A0A0A] px-4 py-20 text-white sm:px-6 lg:px-10">
      <div className="mx-auto grid max-w-[1200px] items-center gap-12 lg:grid-cols-[minmax(0,600px)_minmax(0,1fr)] lg:gap-16">
        <div className="mx-auto w-full max-w-[600px] overflow-hidden rounded-[12px] border-2 border-[#D4AF37] shadow-[0_20px_55px_rgba(212,175,55,0.12)]">
          <Image
            src="/labaib-images/LABAIB PREMIUM BOX.png"
            alt="Labaib Premium Box gift bundle"
            width={768}
            height={768}
            sizes="(max-width: 1023px) 100vw, 600px"
            className="block aspect-[6/7] h-auto w-full object-cover"
          />
        </div>

        <div>
          <p className="text-[12px] font-medium uppercase tracking-[2px] text-[#D4AF37]">
            PREMIUM GIFT BUNDLE
          </p>

          <h2 className="my-4 text-[32px] font-bold leading-[1.08] text-white lg:text-[48px]">
            LABAIB PREMIUM BOX
          </h2>

          <p className="mb-6 text-[16px] leading-[1.6] text-[#CCCCCC]">
            A refined gift of timeless elegance. This beautifully curated box features our signature perfume,
            a rich alcohol-free attar, refreshing body mist, a sleek leather card holder, and a premium pen.
          </p>

          <div className="mb-8 flex flex-wrap items-baseline gap-x-4 gap-y-2">
            <span className="text-[32px] font-bold text-[#D4AF37]">PKR 5,999</span>
            <span className="text-[20px] font-semibold text-[#999999] line-through">PKR 9,999</span>
          </div>

          {remaining > 0 ? (
            <div className="mb-8 flex items-center justify-between gap-1 sm:justify-start sm:gap-3">
              {time.map((item, index) => (
                <div className="contents" key={item.label}>
                  <div className="min-w-0 flex-1 rounded-lg border-2 border-[#D4AF37] px-2 py-3 text-center sm:max-w-[92px] sm:px-5 sm:py-5">
                    <strong className="block text-[24px] font-bold leading-none text-[#D4AF37] sm:text-[32px]">
                      {pad(item.value)}
                    </strong>
                    <span className="mt-2 block text-[9px] font-semibold tracking-[1.5px] text-white sm:text-[12px]">
                      {item.label}
                    </span>
                  </div>
                  {index < time.length - 1 && (
                    <span className="text-[20px] font-bold text-[#D4AF37] sm:text-[24px]" aria-hidden="true">
                      :
                    </span>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="mb-8 text-[28px] font-bold tracking-[2px] text-[#D4AF37]">EXPIRED</p>
          )}

          <Link
            href="/shop/"
            className="mb-4 inline-block rounded-lg bg-[#D4AF37] px-8 py-4 text-[16px] font-semibold tracking-[0.5px] text-black shadow-[0_8px_20px_rgba(212,175,55,0.16)] transition duration-200 ease-out hover:scale-105 hover:shadow-[0_12px_28px_rgba(212,175,55,0.32)]"
          >
            SECURE YOUR BOX
          </Link>

          <p className="text-[14px] leading-relaxed text-[#999999]">
            Rated 4.8/5 by our customers. Free shipping on orders over PKR 1,500.
          </p>
        </div>
      </div>
    </section>
  );
}
