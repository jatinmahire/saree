"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/lib/cart";
import { shop } from "@/lib/shop";

const links = [
  { href: "/", label: "Home" },
  { href: "/sarees", label: "Sarees" },
  { href: "/about", label: "Our shop" },
];

export default function Header() {
  const { count } = useCart();
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 bg-mulmul/95 backdrop-blur border-b border-zari-pale">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex items-center justify-between py-3 gap-4">
          <Link href="/" className="flex items-baseline gap-3 min-w-0">
            <span className="font-display text-2xl sm:text-3xl tracking-wide text-ink whitespace-nowrap">
              {shop.name}
            </span>
            <span className="font-gujarati text-rani text-sm sm:text-base hidden sm:inline whitespace-nowrap">
              {shop.tagline}
            </span>
          </Link>

          <nav className="flex items-center gap-1 sm:gap-2" aria-label="Main">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`px-2 sm:px-3 py-2 text-sm sm:text-base rounded transition-colors hover:text-rani focus-visible:outline-2 focus-visible:outline-rani ${
                  pathname === l.href ? "text-rani" : "text-ink-soft"
                }`}
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/cart"
              className="relative ml-1 sm:ml-2 px-3 py-2 text-sm sm:text-base rounded border border-zari text-ink hover:bg-zari-pale/40 transition-colors focus-visible:outline-2 focus-visible:outline-rani"
            >
              Cart
              {count > 0 && (
                <span
                  className="absolute -top-2 -right-2 min-w-5 h-5 px-1 rounded-full bg-rani text-white text-xs flex items-center justify-center"
                  aria-label={`${count} items in cart`}
                >
                  {count}
                </span>
              )}
            </Link>
          </nav>
        </div>
      </div>
      <div className="zari-border zari-border--thin" aria-hidden="true" />
    </header>
  );
}
