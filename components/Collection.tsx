"use client";

import { useState } from "react";
import type { Product } from "@/lib/products";
import { ProductCard } from "./ProductCard";

const TABS = ["ALL", "TEES", "JACKETS", "PANTS"] as const;

export function Collection({ products }: { products: Product[] }) {
  const [tab, setTab] = useState<(typeof TABS)[number]>("ALL");
  const shown = tab === "ALL" ? products : products.filter((p) => p.category === tab);
  return (
    <section id="collection" className="w-full bg-black p-5 lg:p-10">
      <h2 className="text-2xl font-bold lg:ml-[50px]">NEW COLLECTION</h2>
      <div role="tablist" className="my-4 flex items-center justify-center gap-1 lg:gap-3">
        {TABS.map((t) => (
          <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)}
            className={`rounded-full border px-4 py-2.5 text-sm font-medium tracking-wider backdrop-blur lg:px-6-[10px] transition-all duration-300 ${tab === t ? "border-white bg-white/5" : "border-transparent hover:border-white/40"}`}>
            {t}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap justify-around">
        {shown.map((p) => <ProductCard key={p.id} p={p} />)}
      </div>
      {shown.length === 0 && <p className="py-10 text-center text-mute">No products yet.</p>}
    </section>
  );
}
