import Image from "next/image";
import type { Saree } from "@/lib/products";

/**
 * The saree's visual. Shows the real photo when one is set on the
 * product; otherwise renders a draped-silk swatch from the saree's
 * body and pallu colours so the catalog works before photos exist.
 */
export default function SareeSwatch({
  saree,
  className = "",
}: {
  saree: Saree;
  className?: string;
}) {
  if (saree.photo) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <Image src={saree.photo} alt={saree.name} fill className="object-cover" />
      </div>
    );
  }
  return (
    <div
      className={`silk ${className}`}
      style={{ "--silk-body": saree.body, "--silk-pallu": saree.pallu } as React.CSSProperties}
      role="img"
      aria-label={`${saree.name} — ${saree.fabric} saree`}
    />
  );
}
