import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import SareeSwatch from "@/components/SareeSwatch";
import { sarees, occasions } from "@/lib/products";
import { shop } from "@/lib/shop";

export default function HomePage() {
  const featured = sarees.slice(0, 4);
  const hero = sarees[0];

  return (
    <>
      {/* Hero */}
      <section className="bg-rose-ash/60">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-20 grid gap-10 md:grid-cols-[1.2fr_1fr] items-center">
          <div>
            <p className="font-gujarati text-rani text-xl sm:text-2xl">{shop.tagline}</p>
            <h1 className="font-display text-4xl sm:text-6xl leading-tight mt-3 text-ink">
              Sarees from the heart of Surat&apos;s textile market
            </h1>
            <p className="mt-5 text-lg text-ink-soft max-w-prose">
              For {new Date().getFullYear() - shop.established} years our family has sold
              silk, bandhani and georgette from one shop on Ring Road. Now the same
              sarees, picked the same way, come to your door.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/sarees"
                className="px-6 py-3 bg-rani text-white hover:bg-rani-deep transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rani"
              >
                Browse all sarees
              </Link>
              <a
                href={`https://wa.me/${shop.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 border border-ink text-ink hover:bg-ink hover:text-mulmul transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rani"
              >
                Ask on WhatsApp
              </a>
            </div>
          </div>
          <Link href={`/sarees/${hero.id}`} className="group block max-w-sm w-full justify-self-center md:justify-self-end">
            <SareeSwatch saree={hero} className="aspect-[3/4] shadow-xl" />
            <p className="mt-3 text-sm text-ink-soft text-center">
              This week&apos;s pick — <span className="text-rani">{hero.name}</span>
            </p>
          </Link>
        </div>
      </section>

      <div className="zari-border" aria-hidden="true" />

      {/* Shop by occasion */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-14">
        <h2 className="font-display text-3xl text-ink">Shop by occasion</h2>
        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          {occasions.map((o) => {
            const sample = sarees.find((s) => s.occasion === o)!;
            return (
              <Link
                key={o}
                href={`/sarees?occasion=${encodeURIComponent(o)}`}
                className="group block border border-zari-pale/70 hover:border-zari transition-colors bg-white focus-visible:outline-2 focus-visible:outline-rani"
              >
                <SareeSwatch saree={sample} className="aspect-square" />
                <p className="p-3 text-center font-display text-lg group-hover:text-rani transition-colors">
                  {o}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured */}
      <section className="bg-white border-y border-zari-pale/60">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-display text-3xl text-ink">New in the shop</h2>
            <Link href="/sarees" className="text-rani hover:text-rani-deep underline underline-offset-4">
              See all {sarees.length} sarees
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {featured.map((s) => (
              <ProductCard key={s.id} saree={s} />
            ))}
          </div>
        </div>
      </section>

      {/* How ordering works */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-14">
        <h2 className="font-display text-3xl text-ink">How ordering works</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-3">
          {[
            {
              title: "Choose your saree",
              body: "Browse the catalog and add sarees to your cart, just like the shop counter — take your time.",
            },
            {
              title: "Send the order on WhatsApp",
              body: "At checkout your order goes to us on WhatsApp with your address. We confirm price and delivery right away.",
            },
            {
              title: "Pay on delivery",
              body: shop.deliveryNote,
            },
          ].map((step) => (
            <div key={step.title} className="bg-white border border-zari-pale/70 p-6">
              <h3 className="font-display text-xl text-rani">{step.title}</h3>
              <p className="mt-2 text-ink-soft">{step.body}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
