"use client";

import Image from "next/image";
import Link from "next/link";
import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";

const looks = [
  {
    name: "Kimono",
    image: "/labaib-images/kimono.png",
  },
  {
    name: "Sage Green Chiffon Abaya",
    image: "/labaib-images/Sage Green Chiffon Abaya.png",
  },
  {
    name: "Dusty Pink Flow Chiffon Abaya",
    image: "/labaib-images/Dusty Pink Flow Chiffon Abaya.png",
  },
];

function LookbookCard({ look }: { look: (typeof looks)[number] }) {
  return (
    <article className="lookbook__card">
      <Image
        src={look.image}
        alt={look.name}
        fill
        sizes="(max-width: 767px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="lookbook__image"
      />
      <div className="lookbook__overlay" />
      <div className="lookbook__card-content">
        <p className="lookbook__card-label">ABAYA</p>
        <h3 className="lookbook__card-title">{look.name}</h3>
        <Link href="/collections/shop/abaya/" className="lookbook__card-link">
          SHOP THIS LOOK <span aria-hidden="true">&rarr;</span>
        </Link>
      </div>
    </article>
  );
}

export default function LookbookSection() {
  return (
    <section className="lookbook">
      <div className="lookbook__inner">
        <header className="lookbook__header">
          <p className="lookbook__label">Style &amp; Soul</p>
          <h2 className="lookbook__heading">
            The <span>Lookbook</span>
          </h2>
        </header>

        <div className="lookbook__grid">
          {looks.map((look) => (
            <LookbookCard look={look} key={look.name} />
          ))}
        </div>

        <div className="lookbook__carousel">
          <Swiper
            modules={[Navigation]}
            loop
            navigation
            spaceBetween={20}
            slidesPerView={1}
            breakpoints={{
              768: { slidesPerView: 2 },
            }}
          >
            {looks.map((look) => (
              <SwiperSlide key={look.name}>
                <LookbookCard look={look} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
