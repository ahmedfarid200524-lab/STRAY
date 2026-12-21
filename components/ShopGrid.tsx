"use client";

import { useMemo, useState } from "react";
import type { Product } from "@/lib/products";
import { ProductCard } from "./ProductCard";

const CATS = ["ALL", "TEES", "JACKETS", "PANTS"] as const;
type Cat = (typeof CATS)[number];
const SORTS = [
  { v: "featured", l: "Featured" },
  { v: "low", l: "Price: low to high" },
  { v: "high", l: "Price: high to low" },
  { v: "name", l: "Name A–Z" },
] as const;

export function ShopGrid({ products, initialCat }: { products: Product[]; initialCat: Cat }) {
  const [cat, setCat] = useState<Cat>(initialCat);
  const [sort, setSort] = useState<(typeof SORTS)[number]["v"]>("featured");

  const list = useMemo(() => {
    const l = cat === "ALL" ? [...products] : products.filter((p) => p.category === cat);
    if (sort === "low") l.sort((a, b) => a.price - b.price);
    if (sort === "high") l.sort((a, b) => b.price - a.price);
    if (sort === "name") l.sort((a, b) => a.name.localeCompare(b.name));
    return l;
  }, [products, cat, sort]);

  return (
    <div className="mx-auto max-w-[1400px] px-5 pb-16 pt-[110px] lg:px-12">
      <h1 className="text-3xl font-bold">SHOP</h1>
      <p className="mb-6 text-sm text-mute">{list.length} {list.length === 1 ? "PIECE" : "PIECES"}</p>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {CATS.map((c) => (
            <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c}
              className={`rounded-full border px-5 py-2 text-sm tracking-wider transition-colors ${cat === c ? "border-white bg-white/10" : "border-transparent hover:border-white/40"}`}>{c}</button>
          ))}
        </div>
        <label className="text-sm text-mute">Sort{" "}
          <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} className="ml-1 rounded border border-line bg-black px-3 py-2 text-white">
            {SORTS.map((s) => <option key={s.v} value={s.v}>{s.l}</option>)}
          </select>
        </label>
      </div>
      <div className="flex flex-wrap">
        {list.map((p) => <ProductCard key={p.id} p={p} />)}
      </div>
      {list.length === 0 && <p className="py-16 text-center text-mute">Nothing here yet.</p>}
    </div>
  );
}
