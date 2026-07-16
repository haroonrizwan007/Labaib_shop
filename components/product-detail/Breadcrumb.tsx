import Link from "next/link";

export default function Breadcrumb({ category, name }: { category: string; name: string }) {
  return (
    <nav aria-label="Breadcrumb" className="mx-auto max-w-[1350px] px-5 pb-5 pt-12 text-[11px] text-[#8D8D8D] sm:px-8">
      <Link href="/" className="hover:text-[#D5A73F]">Home</Link><span className="px-2">›</span>
      <Link href="/shop" className="hover:text-[#D5A73F]">{category}</Link><span className="px-2">›</span>
      <span className="text-[#D5A73F]">{name}</span>
    </nav>
  );
}
