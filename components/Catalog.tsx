"use client";

import { useMemo, useState } from "react";
import ProductCard from "./ProductCard";
import { sarees, fabrics, occasions, type Fabric, type Occasion } from "@/lib/products";

type Sort = "featured" | "price-asc" | "price-desc";

const selectClass =
  "border border-zari-pale bg-white px-3 py-2 text-sm text-ink focus-visible:outline-2 focus-visible:outline-rani";

export default function Catalog({
  initialOccasion,
  initialFabric,
}: {
  initialOccasion?: string;
  initialFabric?: string;
}) {
  const [occasion, setOccasion] = useState<Occasion | "all">(
    occasions.includes(initialOccasion as Occasion) ? (initialOccasion as Occasion) : "all"
  );
  const [fabric, setFabric] = useState<Fabric | "all">(
    fabrics.includes(initialFabric as Fabric) ? (initialFabric as Fabric) : "all"
  );
  const [sort, setSort] = useState<Sort>("featured");

  const shown = useMemo(() => {
    let list = sarees.filter(
      (s) =>
        (occasion === "all" || s.occasion === occasion) &&
        (fabric === "all" || s.fabric === fabric)
    );
    if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [occasion, fabric, sort]);

  return (
    <>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <label className="flex items-center gap-2 text-sm text-ink-soft">
          Occasion
          <select
            className={selectClass}
            value={occasion}
            onChange={(e) => setOccasion(e.target.value as Occasion | "all")}
          >
            <option value="all">All</option>
            {occasions.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </label>
        <label className="flex items-center gap-2 text-sm text-ink-soft">
          Fabric
          <select
            className={selectClass}
            value={fabric}
            onChange={(e) => setFabric(e.target.value as Fabric | "all")}
          >
            <option value="all">All</option>
            {fabrics.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>
        </label>
        <label className="flex items-center gap-2 text-sm text-ink-soft sm:ml-auto">
          Sort
          <select className={selectClass} value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
            <option value="featured">Featured</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
          </select>
        </label>
      </div>

      {shown.length === 0 ? (
        <div className="mt-10 border border-zari-pale bg-white p-10 text-center">
          <p className="font-display text-xl">No sarees match these filters</p>
          <p className="mt-2 text-ink-soft">
            Try a different fabric or occasion — or{" "}
            <button
              className="text-rani underline underline-offset-4"
              onClick={() => {
                setOccasion("all");
                setFabric("all");
              }}
            >
              show everything
            </button>
            .
          </p>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {shown.map((s) => (
            <ProductCard key={s.id} saree={s} />
          ))}
        </div>
      )}
    </>
  );
}
