import { notFound } from "next/navigation";
import Link from "next/link";
import SareeSwatch from "@/components/SareeSwatch";
import ProductCard from "@/components/ProductCard";
import AddToCartButton from "@/components/AddToCartButton";
import { getSaree, sarees, formatINR } from "@/lib/products";
import { shop } from "@/lib/shop";

export function generateStaticParams() {
  return sarees.map((s) => ({ id: s.id }));
}

export default async function SareePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const saree = getSaree(id);
  if (!saree) notFound();

  const related = sarees.filter((s) => s.id !== saree.id && s.occasion === saree.occasion).slice(0, 4);
  const discount = Math.round(((saree.mrp - saree.price) / saree.mrp) * 100);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10">
      <nav className="text-sm text-ink-soft" aria-label="Breadcrumb">
        <Link href="/sarees" className="hover:text-rani underline underline-offset-4">
          All sarees
        </Link>{" "}
        / {saree.name}
      </nav>

      <div className="mt-6 grid gap-10 md:grid-cols-2">
        <SareeSwatch saree={saree} className="aspect-[3/4] w-full max-w-md shadow-lg" />

        <div>
          <p className="text-xs uppercase tracking-widest text-ink-soft">
            {saree.fabric} · {saree.occasion}
          </p>
          <h1 className="font-display text-4xl mt-2 text-ink">{saree.name}</h1>

          <p className="mt-4 text-2xl">
            <span className="font-semibold text-ink">{formatINR(saree.price)}</span>{" "}
            <span className="text-base text-ink-soft line-through">{formatINR(saree.mrp)}</span>{" "}
            <span className="text-base text-rani">{discount}% off</span>
          </p>

          <p className="mt-5 text-ink-soft leading-relaxed max-w-prose">{saree.description}</p>

          <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 text-sm max-w-md">
            <dt className="text-ink-soft">Fabric</dt>
            <dd>{saree.fabric}</dd>
            <dt className="text-ink-soft">Length</dt>
            <dd>{saree.length}</dd>
            <dt className="text-ink-soft">Blouse piece</dt>
            <dd>{saree.blousePiece ? "Included" : "Not included"}</dd>
            <dt className="text-ink-soft">Delivery</dt>
            <dd>{shop.deliveryNote}</dd>
          </dl>

          <div className="mt-8">
            <AddToCartButton id={saree.id} />
          </div>

          <p className="mt-6 text-sm text-ink-soft">
            Want to see it on a video call before you buy?{" "}
            <a
              className="text-rani underline underline-offset-4"
              href={`https://wa.me/${shop.whatsapp}?text=${encodeURIComponent(
                `Namaste! I would like to see the "${saree.name}" saree on a video call.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Message us on WhatsApp
            </a>{" "}
            and we&apos;ll show you the drape from the shop.
          </p>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16">
          <div className="zari-border zari-border--thin mb-8" aria-hidden="true" />
          <h2 className="font-display text-2xl text-ink">More for {saree.occasion.toLowerCase()}</h2>
          <div className="mt-5 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {related.map((s) => (
              <ProductCard key={s.id} saree={s} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
