import Image from "next/image";
import Link from "next/link";

export default function StorySection() {
  return (
    <section className="story">
      <div className="story__bg">
        <Image
          src="/images/perfume-that-speaks.png"
          alt="Perfume that speaks your story"
          fill
          sizes="100vw"
          style={{ objectFit: "cover", objectPosition: "center center" }}
          quality={90}
        />
      </div>
      <div className="story__overlay" />
      <div className="story__inner">
        <div className="story__content">
          <h2 className="story__heading">
            <span className="story__heading-word">Perfume</span>{" "}<span className="story__heading-word">that</span>{" "}<span className="story__heading-word">speaks</span>
            <br />
            <span className="story__heading-word">your</span>{" "}<span className="story__heading-word">story</span>
          </h2>
          <h3 className="story__subheading">
            CRAFTED FOR
            <br />
            UNFORGETTABLE MOMENTS
          </h3>
          <p className="story__text">
            From the rose gardens of Damascus to the oud forests of Assam —
            <br />
            our ingredients travel the world to find you.
          </p>
          <Link href="/about/" className="btn btn--outline story__btn">
            DISCOVER OUR STORY
          </Link>
        </div>
      </div>
    </section>
  );
}
