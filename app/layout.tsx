import type { Metadata } from "next";
import "./globals.css";
import CartToast from "@/components/CartToast";

export const metadata: Metadata = {
  title: "Labaib - Premium Fragrances & Abayas",
  description:
    "Discover our curated collection of pure attars, rare ouds, and abayas crafted for the modern believer.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,300;0,400;0,500;0,700;0,900;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <CartToast />
        {children}
      </body>
    </html>
  );
}
