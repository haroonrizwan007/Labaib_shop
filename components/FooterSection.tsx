import Image from "next/image";
import Link from "next/link";

const shopLinks = ["All Attars", "Perfumes", "Abayas", "Tasbeeh", "Gift Boxes"];
const discoverLinks = ["Shipping policy", "Privacy policy", "Blog", "Orders & Payments", "Terms of service"];
const supportLinks = ["Contact Us", "About Us", "Returns", "FAQ", "Track Order"];

const socialLinks = [
  { type: "facebook" as const, label: "Facebook", href: "#" },
  { type: "instagram" as const, label: "Instagram", href: "#" },
  { type: "twitter" as const, label: "X", href: "#" },
  { type: "pinterest" as const, label: "Pinterest", href: "#" },
];

function SocialIcon({ type }: { type: "facebook" | "instagram" | "twitter" | "pinterest" }) {
  if (type === "facebook") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[18px] w-[18px] fill-current">
        <path d="M13.5 22v-8h2.7l.4-3.1h-3.1V8.7c0-.9.2-1.5 1.5-1.5h1.7V4.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.2v2.4H8v3.1h2.3v8h3.2z" />
      </svg>
    );
  }

  if (type === "instagram") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[18px] w-[18px] fill-none stroke-current" strokeWidth="1.8">
        <rect x="4" y="4" width="16" height="16" rx="5" />
        <circle cx="12" cy="12" r="3.2" />
        <circle cx="16.8" cy="7.2" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (type === "twitter") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[18px] w-[18px] fill-current">
        <path d="M20.8 7.1c-.6.3-1.2.5-1.8.6.7-.4 1.1-1 1.3-1.8-.6.4-1.3.7-2 .8a3.1 3.1 0 0 0-5.4 2.1c0 .2 0 .5.1.7-2.6-.1-4.9-1.4-6.4-3.4-.3.5-.4 1-.4 1.7 0 1.1.6 2 1.4 2.6-.5 0-1-.2-1.4-.4 0 1.6 1.1 3 2.7 3.3-.3.1-.7.1-1 .1-.2 0-.4 0-.6-.1.4 1.4 1.8 2.4 3.4 2.4A6.3 6.3 0 0 1 4 18.1a8.7 8.7 0 0 0 4.8 1.4c5.7 0 8.9-4.8 8.9-9v-.4c.6-.4 1.1-1 1.5-1.7Z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[18px] w-[18px] fill-none stroke-current" strokeWidth="1.8">
      <path d="M12 21s7-4.4 7-10.2A4.8 4.8 0 0 0 12 8a4.8 4.8 0 0 0-7 2.8C5 16.6 12 21 12 21Z" />
      <path d="M12.2 8.9c1.8 0 3 1 3 2.7 0 1.7-1 2.9-2.5 2.9-.5 0-1-.2-1.2-.5l-.7 2.7c-.2.8-.4 1.5-.8 2.2" />
      <path d="M11.8 17c-.2-.6-.2-1.3 0-1.9l1.1-4.2" />
    </svg>
  );
}

export default function FooterSection() {
  return (
    <footer className="bg-[#070707] px-4 py-16 text-[#D0D0D0] sm:px-6 sm:py-20 lg:px-10 lg:py-[84px]">
      <div className="mx-auto max-w-[1350px]">
        <div className="grid gap-12 lg:grid-cols-[1.25fr_0.75fr_0.75fr_0.75fr] lg:gap-8">
          <div className="max-w-[390px]">
            <Image
              src="/labaib-images/labaib logo.png"
              alt="Labaib"
              width={170}
              height={90}
              className="h-auto w-[130px] sm:w-[150px]"
            />

            <p className="mt-10 max-w-[360px] text-[15px] leading-[1.7] text-[#B7B7B7]">
              A Journey of Faith, Fragrance & Identity. Premium attars, ouds, and abayas crafted for the modern believer.
            </p>

            <div className="mt-8 flex items-center gap-4">
              {socialLinks.map(({ type, label, href }) => (
                <Link
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E0B252] text-[#E0B252] transition duration-200 ease-out hover:-translate-y-0.5 hover:bg-[#E0B252] hover:text-black"
                >
                  <SocialIcon type={type} />
                </Link>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 lg:contents">
            <nav aria-label="Shop">
              <h3 className="text-[16px] font-extrabold uppercase tracking-[0.08em] text-[#F5F5F5]">Shop</h3>
              <ul className="mt-8 space-y-6 text-[15px] text-[#BFBFBF]">
                {shopLinks.map((item) => (
                  <li key={item}>
                    <Link href="/" className="transition duration-200 ease-out hover:text-[#E0B252]">
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Discover">
              <h3 className="text-[16px] font-extrabold uppercase tracking-[0.08em] text-[#F5F5F5]">Discover</h3>
              <ul className="mt-8 space-y-6 text-[15px] text-[#BFBFBF]">
                {discoverLinks.map((item) => (
                  <li key={item}>
                    <Link href="/" className="transition duration-200 ease-out hover:text-[#E0B252]">
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <nav aria-label="Support">
            <h3 className="text-[16px] font-extrabold uppercase tracking-[0.08em] text-[#F5F5F5]">Support</h3>
            <ul className="mt-8 space-y-6 text-[15px] text-[#BFBFBF]">
              {supportLinks.map((item) => (
                <li key={item}>
                  <Link href="/" className="transition duration-200 ease-out hover:text-[#E0B252]">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-14 sm:mt-16">
          <div className="h-px w-full bg-[#D4AF37]" />
          <div className="pt-8 sm:pt-10">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <p className="text-[14px] text-[#B8B8B8]">© 2025 Labaib. All rights reserved.</p>

              <div className="flex items-center gap-4 sm:gap-5">
                <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-white">VISA</span>
                <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-white">MC</span>
                <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-white">CC</span>
                <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-white">W</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
