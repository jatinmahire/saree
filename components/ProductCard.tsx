import Link from "next/link";
import SareeSwatch from "./SareeSwatch";
import { formatINR, type Saree } from "@/lib/products";

export default function ProductCard({ saree }: { saree: Saree }) {
  return (
    <Link
      href={`/sarees/${saree.id}`}
      className="group block bg-white border border-zari-pale/70 hover:border-zari transition-colors focus-visible:outline-2 focus-visible:outline-rani"
    >
      <SareeSwatch saree={saree} className="aspect-[3/4]" />
      <div className="p-4">
        <p className="text-xs uppercase tracking-widest text-ink-soft">
          {saree.fabric} · {saree.occasion}
        </p>
        <h3 className="font-display text-lg mt-1 group-hover:text-rani transition-colors">
          {saree.name}
        </h3>
        <p className="mt-2 text-ink">
          <span className="font-semibold">{formatINR(saree.price)}</span>{" "}
          <span className="text-sm text-ink-soft line-through">{formatINR(saree.mrp)}</span>
        </p>
      </div>
    </Link>
  );
}
