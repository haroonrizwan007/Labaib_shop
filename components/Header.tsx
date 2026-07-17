"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCartStore } from "@/lib/cartStore";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Attars", href: "/collections/shop/attar/" },
  { label: "Perfumes", href: "/collections/shop/perfume-for-men/" },
  { label: "Abayas", href: "/collections/shop/abaya/" },
  { label: "Tasbeeh & Janamaaz", href: "/collections/shop/tasbeeh/" },
  { label: "Gift Boxes", href: "/labaib-premium-box/" },
  { label: "Reward", href: "/promotions/" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const cartCount = useCartStore((state) =>
    state.items.reduce((sum, item) => sum + item.qty, 0)
  );
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <div className="header-wrap">
        <header className="header">
          <button
            className="header__burger"
            aria-label="Open menu"
            onClick={() => setMenuOpen(true)}
          >
            <span />
            <span />
            <span />
          </button>

          <div className="header__search">
            <input type="text" placeholder="Hinted search text" />
            <svg
              className="header__search-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </div>

          <Link href="/" className="header__logo">
            <Image
              src="/images/logo.png"
              alt="Labaib"
              width={120}
              height={50}
              priority
            />
          </Link>

          <div className="header__actions">
            <button className="header__action">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              Account
            </button>

            <Link href="/cart" className="header__action header__action--cart">
              <span className="header__cart-badge">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <path d="M16 10a4 4 0 0 1-8 0" />
                </svg>
                {mounted && cartCount > 0 && (
                  <span className="header__cart-count">{cartCount}</span>
                )}
              </span>
              Cart
            </Link>
          </div>
        </header>
      </div>

      <div className="nav-wrap">
        <nav className="nav">
          <ul className="nav__list">
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="nav__link">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Mobile slide-in menu */}
      <div
        className={`mobile-menu-overlay ${menuOpen ? "mobile-menu-overlay--active" : ""}`}
        onClick={() => setMenuOpen(false)}
      />
      <div className={`mobile-menu ${menuOpen ? "mobile-menu--open" : ""}`}>
        <div className="mobile-menu__header">
          <Link href="/" className="mobile-menu__logo" onClick={() => setMenuOpen(false)}>
            <Image
              src="/images/logo.png"
              alt="Labaib"
              width={100}
              height={40}
            />
          </Link>
          <button
            className="mobile-menu__close"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <ul className="mobile-menu__list">
          {navLinks.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                className="mobile-menu__link"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="mobile-menu__footer">
          <Link href="/account/" className="mobile-menu__footer-link" onClick={() => setMenuOpen(false)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            My Account
          </Link>
        </div>
      </div>
    </>
  );
}
