import Image from "next/image";

export default function TrustBadges() {
  return (
    <section className="trust-badges">
      <div className="trust-badges__border-top">
        <Image
          src="/images/category-top.png"
          alt=""
          width={1920}
          height={80}
          sizes="100vw"
          style={{ width: "100%", height: "auto", display: "block" }}
        />
      </div>
      <div className="trust-badges__inner">
        <div className="trust-badges__item">
          <div className="trust-badges__icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <path d="M9 12l2 2 4-4" />
            </svg>
          </div>
          <h4 className="trust-badges__title">Premium Quality</h4>
          <p className="trust-badges__text">Handcrafted with care</p>
        </div>

        <div className="trust-badges__item">
          <div className="trust-badges__icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 3h12l4 6-10 13L2 9z" />
              <path d="M2 9h20" />
              <path d="M12 22L6 9" />
              <path d="M12 22l6-13" />
              <path d="M6 3l6 6 6-6" />
            </svg>
          </div>
          <h4 className="trust-badges__title">Authentic Ingredients</h4>
          <p className="trust-badges__text">Pure oud &amp; attar oils</p>
        </div>

        <div className="trust-badges__item">
          <div className="trust-badges__icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="1" y="3" width="15" height="13" rx="2" />
              <polyline points="16 8 20 8 23 11 23 16 16 16 16 8" />
              <circle cx="5.5" cy="18.5" r="2.5" />
              <circle cx="18.5" cy="18.5" r="2.5" />
            </svg>
          </div>
          <h4 className="trust-badges__title">Fast Delivery</h4>
          <p className="trust-badges__text">2-4 days nationwide</p>
        </div>

        <div className="trust-badges__item">
          <div className="trust-badges__icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
          </div>
          <h4 className="trust-badges__title">Secure Payment</h4>
          <p className="trust-badges__text">Encrypted checkout</p>
        </div>
      </div>
    </section>
  );
}
