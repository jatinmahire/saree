"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/lib/cart";
import { formatINR } from "@/lib/products";
import { shop } from "@/lib/shop";

const inputClass =
  "w-full border border-zari-pale bg-white px-3 py-2.5 text-ink placeholder:text-ink-soft/50 focus-visible:outline-2 focus-visible:outline-rani";

export default function CheckoutPage() {
  const { items, total, clear } = useCart();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [note, setNote] = useState("");
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="mx-auto max-w-2xl px-4 sm:px-6 py-16 text-center">
        <h1 className="font-display text-4xl text-ink">Order sent 🙏</h1>
        <p className="mt-4 text-ink-soft">
          Your order has opened in WhatsApp — press send there and we&apos;ll confirm it
          within shop hours ({shop.hours.toLowerCase()}). Payment is on delivery.
        </p>
        <Link
          href="/sarees"
          className="inline-block mt-8 px-6 py-3 bg-rani text-white hover:bg-rani-deep transition-colors"
        >
          Keep browsing
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 sm:px-6 py-16 text-center">
        <h1 className="font-display text-4xl text-ink">Nothing to check out</h1>
        <p className="mt-4 text-ink-soft">Your cart is empty — add a saree first.</p>
        <Link
          href="/sarees"
          className="inline-block mt-8 px-6 py-3 bg-rani text-white hover:bg-rani-deep transition-colors"
        >
          Browse sarees
        </Link>
      </div>
    );
  }

  const valid = name.trim() && phone.trim().replace(/\D/g, "").length >= 10 && address.trim();

  function sendOrder(e: React.FormEvent) {
    e.preventDefault();
    if (!valid) return;
    const lines = [
      `Namaste ${shop.name}! I would like to place an order:`,
      "",
      ...items.map(
        ({ saree, qty }) => `• ${saree.name} × ${qty} — ${formatINR(saree.price * qty)}`
      ),
      "",
      `Total: ${formatINR(total)}`,
      "",
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Delivery address: ${address.trim()}`,
      ...(note.trim() ? [`Note: ${note.trim()}`] : []),
      "",
      "Payment: cash on delivery",
    ];
    const url = `https://wa.me/${shop.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
    clear();
    setSent(true);
  }

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-10">
      <h1 className="font-display text-4xl text-ink">Checkout</h1>
      <p className="mt-2 text-ink-soft">
        Fill in your details — your order is sent to us on WhatsApp and you pay on delivery.
      </p>

      <div className="mt-8 grid gap-10 md:grid-cols-[1fr_320px]">
        <form onSubmit={sendOrder} className="space-y-5">
          <div>
            <label htmlFor="name" className="block text-sm text-ink-soft mb-1">
              Full name
            </label>
            <input
              id="name"
              className={inputClass}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Meena Patel"
              required
            />
          </div>
          <div>
            <label htmlFor="phone" className="block text-sm text-ink-soft mb-1">
              Phone number
            </label>
            <input
              id="phone"
              type="tel"
              className={inputClass}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="10-digit mobile number"
              required
            />
          </div>
          <div>
            <label htmlFor="address" className="block text-sm text-ink-soft mb-1">
              Delivery address
            </label>
            <textarea
              id="address"
              className={inputClass}
              rows={3}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="House / flat, street, area, city, PIN code"
              required
            />
          </div>
          <div>
            <label htmlFor="note" className="block text-sm text-ink-soft mb-1">
              Anything else? <span className="text-ink-soft/60">(optional)</span>
            </label>
            <input
              id="note"
              className={inputClass}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="e.g. need it before Saturday, add fall & pico"
            />
          </div>
          <button
            type="submit"
            disabled={!valid}
            className="w-full sm:w-auto px-8 py-3 bg-rani text-white hover:bg-rani-deep transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Send order on WhatsApp
          </button>
          <p className="text-sm text-ink-soft">{shop.deliveryNote}</p>
        </form>

        <aside className="border border-zari-pale/70 bg-white p-5 h-fit">
          <h2 className="font-display text-xl">Order summary</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {items.map(({ saree, qty }) => (
              <li key={saree.id} className="flex justify-between gap-3">
                <span>
                  {saree.name} × {qty}
                </span>
                <span className="font-medium whitespace-nowrap">
                  {formatINR(saree.price * qty)}
                </span>
              </li>
            ))}
          </ul>
          <div className="zari-border zari-border--thin my-4" aria-hidden="true" />
          <p className="flex justify-between text-lg">
            <span>Total</span>
            <span className="font-semibold">{formatINR(total)}</span>
          </p>
          <p className="mt-2 text-xs text-ink-soft">Cash on delivery · prices include GST</p>
        </aside>
      </div>
    </div>
  );
}
