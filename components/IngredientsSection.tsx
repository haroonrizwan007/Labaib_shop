import Image from "next/image";

const ingredients = [
  {
    name: "Oud",
    origin: "ARABIAN PENINSULA",
    description: "The rich, woody foundation of our traditional attars.",
    image: "/images/oud.jpg",
  },
  {
    name: "Rose",
    origin: "TAIF, SAUDI ARABIA",
    description: "The velvety, romantic heart of our women\u2019s collection.",
    image: "/images/rose.png",
  },
  {
    name: "Musk",
    origin: "ETHICALLY SOURCED",
    description: "A deep, earthy, and 100% alcohol-free essence.",
    image: "/images/musk.png",
  },
  {
    name: "Amber",
    origin: "EASTERN RESINS",
    description: "Fossilized warmth for unmatched depth and longevity.",
    image: "/images/amber.png",
  },
  {
    name: "Sandalwood",
    origin: "SOUTH ASIAN WOODS",
    description: "Creamy, calming wood notes for our sacred blends.",
    image: "/images/sandalwood.jpg",
  },
];

export default function IngredientsSection() {
  return (
    <section className="ingredients">
      <div className="ingredients__inner">
        <p className="ingredients__label">Nature&rsquo;s Finest</p>
        <h2 className="ingredients__heading">
          The <span>Ingredients</span> We Source
        </h2>

        <div className="ingredients__grid">
          {ingredients.map((item) => (
            <div className={`ingredients__card${item.name === "Sandalwood" ? " ingredients__card--sandalwood" : ""}`} key={item.name}>
              <div className="ingredients__card-image">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-width: 768px) 50vw, 20vw"
                  style={{ objectFit: "cover", objectPosition: "center center" }}
                />
                <div className="ingredients__card-overlay" />
                <h3 className="ingredients__card-name">{item.name}</h3>
              </div>
              <div className="ingredients__card-info">
                <p className="ingredients__card-origin">{item.origin}</p>
                <p className="ingredients__card-desc">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="ingredients__arabic">
          <div className="ingredients__arabic-swirl ingredients__arabic-swirl--left" />
          <p className="ingredients__arabic-text" lang="ar">عطر يحكي قصتك</p>
          <div className="ingredients__arabic-swirl ingredients__arabic-swirl--right" />
        </div>
        <p className="ingredients__tagline">A FRAGRANCE THAT TELLS YOUR STORY</p>
      </div>
    </section>
  );
}
