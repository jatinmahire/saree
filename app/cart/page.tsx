"use client";

import Link from "next/link";
import SareeSwatch from "@/components/SareeSwatch";
import { useCart } from "@/lib/cart";
import { formatINR } from "@/lib/products";

export default function CartPage() {
  const { items, setQty, remove, total } = useCart();

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-10">
      <h1 className="font-display text-4xl text-ink">Your cart</h1>

      {items.length === 0 ? (
        <div className="mt-8 border border-zari-pale bg-white p-10 text-center">
          <p className="font-display text-xl">Your cart is empty</p>
          <p className="mt-2 text-ink-soft">Add a saree to get started.</p>
          <Link
            href="/sarees"
            className="inline-block mt-5 px-6 py-3 bg-rani text-white hover:bg-rani-deep transition-colors"
          >
            Browse sarees
          </Link>
        </div>
      ) : (
        <>
          <ul className="mt-8 divide-y divide-zari-pale/70 border border-zari-pale/70 bg-white">
            {items.map(({ saree, qty }) => (
              <li key={saree.id} className="flex flex-wrap gap-4 p-4 items-center">
                <Link href={`/sarees/${saree.id}`} className="shrink-0">
                  <SareeSwatch saree={saree} className="w-20 aspect-[3/4]" />
                </Link>
                <div className="flex-1 min-w-36">
                  <Link
                    href={`/sarees/${saree.id}`}
                    className="font-display text-lg hover:text-rani transition-colors"
                  >
                    {saree.name}
                  </Link>
                  <p className="text-sm text-ink-soft">
                    {saree.fabric} · {formatINR(saree.price)} each
                  </p>
                  <button
                    onClick={() => remove(saree.id)}
                    className="mt-1 text-sm text-rani underline underline-offset-4"
                  >
                    Remove
                  </button>
                </div>
                <div className="flex items-center gap-4 ml-auto">
                  <div className="flex items-center border border-zari-pale">
                    <button
                      aria-label={`Reduce quantity of ${saree.name}`}
                      onClick={() => setQty(saree.id, qty - 1)}
                      className="px-3 py-2 hover:bg-rose-ash/60"
                    >
                      −
                    </button>
                    <span className="px-3 min-w-10 text-center" aria-live="polite">
                      {qty}
                    </span>
                    <button
                      aria-label={`Increase quantity of ${saree.name}`}
                      onClick={() => setQty(saree.id, qty + 1)}
                      className="px-3 py-2 hover:bg-rose-ash/60"
                    >
                      +
                    </button>
                  </div>
                  <p className="min-w-20 text-right font-semibold">{formatINR(saree.price * qty)}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <p className="text-xl">
              Total: <span className="font-semibold">{formatINR(total)}</span>
            </p>
            <Link
              href="/checkout"
              className="px-8 py-3 bg-rani text-white text-center hover:bg-rani-deep transition-colors"
            >
              Place order
            </Link>
          </div>
          <p className="mt-3 text-sm text-ink-soft">
            No payment is taken online — you confirm the order on WhatsApp and pay on delivery.
          </p>
        </>
      )}
    </div>
  );
}
