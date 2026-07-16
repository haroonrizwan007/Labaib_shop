import Image from "next/image";
import Link from "next/link";

export default function HeroBanner() {
  return (
    <section className="hero-wrap">
      <div className="hero__bg">
        <Image
          src="/images/banner-bg.png"
          alt="Labaib Premium Fragrances"
          fill
          sizes="100vw"
          style={{ objectFit: "cover", objectPosition: "center center" }}
          priority
          quality={90}
        />
      </div>
      <div className="hero__overlay" />

      <div className="hero">
        <div className="hero__content">
          <div className="hero__subtitle">
            <span className="hero__subtitle-bar" />
            <span className="hero__subtitle-text">
              Premium Fragrances &amp; Abayas
            </span>
          </div>

          <h1 className="hero__heading">
            <span className="hero__word hero__word--white">WHERE</span>{" "}
            <span className="hero__word">SCENT</span>
            <br />
            <span className="hero__word hero__word--white">MEETS</span>{" "}
            <span className="hero__word">SOUL</span>
          </h1>

          <div className="hero__tagline">
            <span className="hero__tagline-line" />
            <span className="hero__tagline-text">
              A Journey of Faith, Fragrance &amp; Identity
            </span>
          </div>

          <p className="hero__description">
            Discover our curated collection of pure attars, rare ouds, and abayas
            crafted for the modern believer. Every drop tells a story.
          </p>

          <div className="hero__buttons">
            <Link href="/shop/" className="btn btn--primary hero__button--left">
              Explore Collection
            </Link>
            <Link href="/collections/shop/perfume-for-men/" className="btn btn--outline hero__button--right">
              Find Your Scent
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
