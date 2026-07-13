import type { Metadata } from "next";
import Catalog from "@/components/Catalog";

export const metadata: Metadata = { title: "All sarees — Ambika Sarees, Surat" };

export default async function SareesPage({
  searchParams,
}: {
  searchParams: Promise<{ occasion?: string; fabric?: string }>;
}) {
  const params = await searchParams;
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10">
      <h1 className="font-display text-4xl text-ink">All sarees</h1>
      <p className="mt-2 text-ink-soft">
        Every piece is in the shop today — what you order is what we drape, fold and send.
      </p>
      <Catalog initialOccasion={params.occasion} initialFabric={params.fabric} />
    </div>
  );
}
