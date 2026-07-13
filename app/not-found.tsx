import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 py-20 text-center">
      <h1 className="font-display text-4xl text-ink">This page isn&apos;t on our shelves</h1>
      <p className="mt-4 text-ink-soft">
        The saree or page you&apos;re looking for doesn&apos;t exist — it may have sold out.
      </p>
      <Link
        href="/sarees"
        className="inline-block mt-8 px-6 py-3 bg-rani text-white hover:bg-rani-deep transition-colors"
      >
        Browse all sarees
      </Link>
    </div>
  );
}
