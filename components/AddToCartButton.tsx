"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/lib/cart";

export default function AddToCartButton({ id }: { id: string }) {
  const { add } = useCart();
  const router = useRouter();
  const [added, setAdded] = useState(false);

  return (
    <div className="flex flex-wrap gap-3">
      <button
        onClick={() => {
          add(id);
          setAdded(true);
          setTimeout(() => setAdded(false), 2000);
        }}
        className="px-6 py-3 bg-rani text-white hover:bg-rani-deep transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rani"
      >
        {added ? "Added to cart ✓" : "Add to cart"}
      </button>
      <button
        onClick={() => {
          add(id);
          router.push("/checkout");
        }}
        className="px-6 py-3 border border-ink text-ink hover:bg-ink hover:text-mulmul transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rani"
      >
        Buy now
      </button>
    </div>
  );
}
