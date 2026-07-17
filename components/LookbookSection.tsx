"use client";

import Image from "next/image";
import Link from "next/link";
import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import type { Product } from "@/lib/products";

function LookbookCard({ product }: { product: Product }) {
  return (
    <article className="lookbook__card">
      <Image
        src={product.image}
        alt={product.name}
        fill
        sizes="(max-width: 767px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="lookbook__image"
      />
      <div className="lookbook__overlay" />
      <div className="lookbook__card-content">
        <p className="lookbook__card-label">{product.category.toUpperCase()}</p>
        <h3 className="lookbook__card-title">{product.name}</h3>
        <Link href={`/shop/${product.slug}`} className="lookbook__card-link">
          SHOP THIS LOOK <span aria-hidden="true">&rarr;</span>
        </Link>
      </div>
    </article>
  );
}

export default function LookbookSection({ products }: { products: Product[] }) {
  if (!products.length) return null;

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
          {products.map((product) => (
            <LookbookCard product={product} key={product.id} />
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
            {products.map((product) => (
              <SwiperSlide key={product.id}>
                <LookbookCard product={product} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
