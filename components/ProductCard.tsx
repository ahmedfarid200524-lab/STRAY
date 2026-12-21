"use client";

import Link from "next/link";
import { FaHeart, FaRegHeart } from "react-icons/fa6";
import type { Product } from "@/lib/products";
import { money } from "@/lib/format";
import { useCart } from "@/lib/cart";
import { Swatch } from "./Swatch";

export function ProductCard({ p }: { p: Product }) {
  const { wishlist, toggleWish, notify } = useCart();
  const liked = wishlist.includes(p.id);
  return (
    <div className="relative w-1/2 cursor-pointer p-2.5 lg:w-1/5">
      <button
        aria-label={liked ? "Remove from wishlist" : "Add to wishlist"}
        aria-pressed={liked}
        onClick={() => { toggleWish(p.id); notify(liked ? "Removed from wishlist" : "Saved to wishlist"); }}
        className={`absolute right-[40px] top-5 z-10 transition-colors duration-300 hover:text-red-500 ${liked ? "text-red-500" : "text-white"}`}
      >
        {liked ? <FaHeart /> : <FaRegHeart />}
      </button>
      <Link href={`/product/${p.id}`} className="block">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={p.image} alt={p.name} loading="lazy" className="w-[90%] rounded-[10px]" />
        <div className="mt-3">
          <p className="text-xs">{p.brand}</p>
          <p className="font-medium">{p.name}</p>
          <p className="font-semibold">{money(p.price)}</p>
          <Swatch colorClass={p.colorClass} label={p.color} />
        </div>
      </Link>
    </div>
  );
}
