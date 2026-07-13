import { shop } from "@/lib/shop";

export default function Footer() {
  return (
    <footer className="mt-16">
      <div className="zari-border" aria-hidden="true" />
      <div className="bg-ink text-mulmul">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 grid gap-8 sm:grid-cols-3">
          <div>
            <p className="font-display text-xl">{shop.name}</p>
            <p className="font-gujarati text-zari-pale mt-1">{shop.tagline}</p>
            <p className="text-sm text-mulmul/70 mt-3">
              One shop, one family, since {shop.established}. Every saree here is
              picked by hand from Surat&apos;s looms and markets.
            </p>
          </div>
          <div className="text-sm">
            <p className="uppercase tracking-widest text-zari-pale text-xs mb-3">Visit us</p>
            {shop.addressLines.map((line) => (
              <p key={line} className="text-mulmul/85">
                {line}
              </p>
            ))}
            <p className="mt-2 text-mulmul/85">{shop.hours}</p>
          </div>
          <div className="text-sm">
            <p className="uppercase tracking-widest text-zari-pale text-xs mb-3">Order &amp; contact</p>
            <p>
              <a className="hover:text-zari-pale underline underline-offset-4" href={`tel:${shop.phone.replace(/\s/g, "")}`}>
                {shop.phone}
              </a>
            </p>
            <p className="mt-1">
              <a
                className="hover:text-zari-pale underline underline-offset-4"
                href={`https://wa.me/${shop.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp us
              </a>
            </p>
            <p className="mt-1">
              <a className="hover:text-zari-pale underline underline-offset-4" href={`mailto:${shop.email}`}>
                {shop.email}
              </a>
            </p>
            <p className="mt-3 text-mulmul/60">{shop.deliveryNote}</p>
          </div>
        </div>
        <div className="border-t border-mulmul/10">
          <p className="mx-auto max-w-6xl px-4 sm:px-6 py-4 text-xs text-mulmul/50">
            © {new Date().getFullYear()} {shop.name}, Surat. All prices include GST.
          </p>
        </div>
      </div>
    </footer>
  );
}
