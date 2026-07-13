import type { Metadata } from "next";
import Link from "next/link";
import { shop } from "@/lib/shop";

export const metadata: Metadata = { title: `Our shop — ${shop.name}, Surat` };

export default function AboutPage() {
  const years = new Date().getFullYear() - shop.established;
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-12">
      <p className="font-gujarati text-rani text-xl">{shop.tagline}</p>
      <h1 className="font-display text-4xl sm:text-5xl mt-2 text-ink">
        One shop in Surat, {years} years of sarees
      </h1>

      <div className="zari-border zari-border--thin my-8" aria-hidden="true" />

      <div className="space-y-5 text-lg text-ink-soft leading-relaxed">
        <p>
          {shop.name} opened in {shop.established} with a single counter in the Radha
          Krishna Textile Market on Ring Road. Surat weaves more fabric than any other
          city in India, and we have spent {years} years learning which looms, which
          dyers and which finishers do it best.
        </p>
        <p>
          Everything in this catalog is stock we physically hold in the shop — no
          drop-shipping, no warehouse photos. When you order, the same hands that would
          drape a saree for you across the counter fold and pack it for delivery.
        </p>
        <p>
          Not sure about a colour or fall? Message us on WhatsApp and we&apos;ll show you
          the saree on a video call, exactly as we would in the shop.
        </p>
      </div>

      <div className="mt-10 border border-zari-pale/70 bg-white p-6">
        <h2 className="font-display text-2xl text-ink">Visit or reach us</h2>
        <div className="mt-3 text-ink-soft space-y-1">
          {shop.addressLines.map((line) => (
            <p key={line}>{line}</p>
          ))}
          <p>{shop.hours}</p>
          <p>
            Phone:{" "}
            <a className="text-rani underline underline-offset-4" href={`tel:${shop.phone.replace(/\s/g, "")}`}>
              {shop.phone}
            </a>{" "}
            · WhatsApp:{" "}
            <a
              className="text-rani underline underline-offset-4"
              href={`https://wa.me/${shop.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              message us
            </a>
          </p>
        </div>
      </div>

      <div className="mt-10">
        <Link
          href="/sarees"
          className="inline-block px-6 py-3 bg-rani text-white hover:bg-rani-deep transition-colors"
        >
          Browse the catalog
        </Link>
      </div>

      <div className="zari-border zari-border--thin my-10" aria-hidden="true" />

      {/* Developer Credit */}
      <div className="mt-2 border border-zari-pale/70 bg-white p-6">
        <h2 className="font-display text-2xl text-ink">Built with care</h2>
        <p className="mt-3 text-ink-soft leading-relaxed">
          This online shop was designed and built by{" "}
          <span className="text-rani font-semibold">Nikhil Kumawat</span> — a
          developer who believes that every small business deserves a beautiful
          home on the internet. From the hand-crafted silk swatches to the
          WhatsApp checkout flow, every detail was thought through to make your
          shopping experience feel as warm and personal as walking into{" "}
          {shop.name} on Ring Road.
        </p>
        <p className="mt-3 text-ink-soft leading-relaxed">
          Have a business idea or want a similar store for your shop?{" "}
          <span className="text-rani">Reach out to Nikhil Kumawat</span> — he
          would love to help bring it to life.
        </p>
      </div>
    </div>
  );
}
