export interface FragranceNotes { top: string; middle: string; base: string }
export interface ProductSize { label: string; price: number }
export interface StoryPoint { title: string; text: string }
export interface ProductReview { name: string; date: string; rating: number; text: string }

export interface Product {
  id: number; slug: string; image: string; images: string[]; name: string;
  price: number; originalPrice: number; discount: string; rating: number;
  reviewCount: number; overlayText?: string; category: string;
  fragranceNotes: FragranceNotes; description: string; sizes: ProductSize[];
  story: { quote: string; points: StoryPoint[] }; reviews: ProductReview[];
}

const DEFAULT_POINTS: StoryPoint[] = [
  { title: "A Fragrance for Every Occasion", text: "A balanced composition that moves effortlessly from daytime confidence to evening elegance." },
  { title: "Long-Lasting Freshness", text: "Carefully layered notes leave a refined trail that stays with you throughout the day." },
  { title: "A Story in Every Bottle", text: "Inspired by modern Pakistan, each spray blends familiar warmth with a distinctive character." },
  { title: "Ingredients That Define Quality", text: "Selected fragrance oils and considered accords create a smooth, memorable finish." },
  { title: "A Commitment to Sustainability", text: "Thoughtful packaging and responsible choices help make every ritual feel more considered." },
];

const DEFAULT_REVIEWS: ProductReview[] = [
  { name: "Ahmad Raza", date: "January 16, 2026", rating: 5, text: "An elegant, confident fragrance — perfect for any occasion." },
  { name: "Sana Adnan", date: "January 18, 2026", rating: 5, text: "Natural, refreshing and impressively long lasting. Highly recommended." },
  { name: "Sami Ali", date: "June 13, 2026", rating: 5, text: "A beautifully balanced scent that stays noticeable without becoming overpowering." },
];

function details(name: string, price: number, category: string) {
  return {
    images: [] as string[],
    fragranceNotes: { top: "Fresh bergamot, crisp citrus", middle: category === "Attar" ? "Rose, saffron, warm spices" : "Lavender, jasmine, aromatic woods", base: "Amber, musk, sandalwood" },
    description: `${name} is a carefully composed ${category.toLowerCase()} created for effortless everyday wear. Bright opening notes settle into a warm, confident signature that feels polished from morning to night.`,
    sizes: [{ label: "50ml", price }, { label: "100ml", price: Math.round(price * 1.65 / 50) * 50 }],
    story: { quote: `${name} is more than a scent — it is a personal ritual, made to turn everyday moments into lasting memories.`, points: DEFAULT_POINTS },
    reviews: DEFAULT_REVIEWS,
  };
}

export const PERFUME_PRODUCTS: Product[] = [
  { id: 1, slug: "attar-combo", image: "/labaib-images/product-attar-combo.jpg", name: "Attar Combo", price: 4000, originalPrice: 5500, discount: "-27%", rating: 4.5, reviewCount: 342, category: "Attar", ...details("Attar Combo", 4000, "Attar") },
  { id: 2, slug: "body-mist-50ml", image: "/labaib-images/product-body-mist-50ml.jpg", name: "Body Mist 50ml", price: 1200, originalPrice: 1500, discount: "-20%", rating: 4.5, reviewCount: 527, category: "Body Oils", ...details("Body Mist 50ml", 1200, "Body Oils") },
  { id: 3, slug: "citrus-ace-perfume", image: "/labaib-images/product-citrus-ace-perfume.jpg", name: "Citrus Ace Perfume", price: 2900, originalPrice: 3500, discount: "-17%", rating: 4.3, reviewCount: 187, overlayText: "Recreate Our Legacy", category: "Perfume", ...details("Citrus Ace Perfume", 2900, "Perfume") },
  { id: 4, slug: "diamond-ace", image: "/labaib-images/product-diamond-ace.jpg", name: "Diamond Ace", price: 1999, originalPrice: 2400, discount: "-17%", rating: 4.4, reviewCount: 423, category: "Perfume", ...details("Diamond Ace", 1999, "Perfume") },
  { id: 5, slug: "freshy-fire", image: "/labaib-images/product-freshy-fire.jpg", name: "Freshy Fire", price: 1799, originalPrice: 2200, discount: "-18%", rating: 4.2, reviewCount: 276, overlayText: "Best Perfume", category: "Perfume", ...details("Freshy Fire", 1799, "Perfume") },
  { id: 6, slug: "galaxy-edge", image: "/labaib-images/product-galaxy-edge.jpg", name: "Galaxy Edge", price: 1950, originalPrice: 2700, discount: "-28%", rating: 4.6, reviewCount: 312, category: "Perfume", ...details("Galaxy Edge", 1950, "Perfume") },
  { id: 7, slug: "ideal-man-perfume", image: "/labaib-images/product-ideal-man-perfume.jpg", name: "Ideal Man Perfume", price: 3000, originalPrice: 3700, discount: "-19%", rating: 4.7, reviewCount: 748, overlayText: "IDEAL MAN", category: "Perfume", ...details("Ideal Man Perfume", 3000, "Perfume") },
  { id: 8, slug: "labaib-pack-of-4", image: "/labaib-images/product-labaib-pack-of-4.jpg", name: "Labaib Pack of 4", price: 1200, originalPrice: 2000, discount: "-40%", rating: 4.3, reviewCount: 456, category: "Attar", ...details("Labaib Pack of 4", 1200, "Attar") },
  { id: 9, slug: "labaib-premium", image: "/labaib-images/product-labaib-premium.jpg", name: "Labaib Premium", price: 5999, originalPrice: 9999, discount: "-40%", rating: 4.8, reviewCount: 124, category: "Perfume", ...details("Labaib Premium", 5999, "Perfume") },
  { id: 10, slug: "midnight-echo", image: "/labaib-images/product-midnight-echo.jpg", name: "Midnight Echo", price: 1599, originalPrice: 2000, discount: "-20%", rating: 4.4, reviewCount: 284, overlayText: "Be Confident In Every Sill", category: "Perfume", ...details("Midnight Echo", 1599, "Perfume") },
  { id: 11, slug: "mirage-perfume", image: "/labaib-images/product-mirage-perfume.jpg", name: "Mirage Perfume", price: 2100, originalPrice: 2500, discount: "-16%", rating: 4.3, reviewCount: 189, overlayText: "Be Confident In Every Sill", category: "Perfume", ...details("Mirage Perfume", 2100, "Perfume") },
  { id: 12, slug: "mist-combo", image: "/labaib-images/product-mist-combo.jpg", name: "Mist Combo", price: 8000, originalPrice: 10000, discount: "-20%", rating: 4.6, reviewCount: 180, overlayText: "Lasts Long", category: "Body Oils", ...details("Mist Combo", 8000, "Body Oils") },
  {
    id: 13, slug: "musky-forest", image: "/labaib-images/product-musky-forest-main.jpg",
    images: ["/labaib-images/product-musky-forest-main.jpg", "/labaib-images/product-musky-forest-thumb-1.jpg", "/labaib-images/product-musky-forest-thumb-2.jpg", "/labaib-images/product-musky-forest-thumb-3.jpg"],
    name: "Musky Forest", price: 3000, originalPrice: 3600, discount: "-17%", rating: 5, reviewCount: 1842, overlayText: "Musky Forest", category: "Perfume",
    fragranceNotes: { top: "Fresh bergamot, pine needles, wild sage", middle: "Lavender, cedarwood, white musk, soft violet", base: "Oakmoss, vetiver, sandalwood" },
    description: "Musky Forest is a captivating olfactory journey into a serene, ancient woodland. The scent opens with a refreshing burst of citrus, pine and sage, evolving into a heart of moss, lavender and soft woods before settling into an earthy, grounding trail.",
    sizes: [{ label: "50ml", price: 3000 }, { label: "100ml", price: 4999 }],
    story: {
      quote: "Sometimes all you need is a breath of quiet — a fragrance that carries you into an unspoiled forest when the world feels rushed. More than a scent, Musky Forest is a voyage into the heart of nature, crafted with the modern Pakistani man in mind.",
      points: [
        { title: "A Fragrance for Every Occasion", text: "From the boardroom to the weekend escape, its balanced richness suits every setting without asking for attention." },
        { title: "Long-Lasting Freshness", text: "Built for longevity, a few sprays carry the fresh, earthy musk with you all day." },
        { title: "A Forest in a Bottle", text: "Pine, violet and woods unfold like a quiet walk beneath an ancient canopy." },
        { title: "Ingredients That Define Quality", text: "Premium musk, cedarwood and green woodland notes form a natural, confident signature." },
        { title: "A Commitment to Sustainability", text: "Responsible packaging and carefully considered materials reflect our respect for the world around us." },
      ],
    },
    reviews: [
      { name: "Ahmad Raza", date: "January 16, 2026", rating: 5, text: "Musky Forest is an elegant, refined choice — perfect for any occasion." },
      { name: "Sana Adnan", date: "January 18, 2026", rating: 5, text: "This perfume offers a rich, natural aroma that is long-lasting and refreshing. I highly recommend it." },
      { name: "Sami Ali", date: "June 13, 2026", rating: 5, text: "A refreshing and grounding scent with a perfect mix of woody, musky notes that feel clean, deep and sophisticated." },
    ],
  },
].map((product) => ({ ...product, images: product.images.length ? product.images : [product.image, product.image, product.image, product.image] }));
