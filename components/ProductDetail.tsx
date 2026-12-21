"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FaHeart, FaRegHeart, FaStar } from "react-icons/fa6";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import type { Product } from "@/lib/products";
import { SIZES, useCart, type Size } from "@/lib/cart";
import { money } from "@/lib/format";
import { Modal } from "./Modal";

type Info = "details" | "size" | "wash" | null;

export function ProductDetail({ p }: { p: Product }) {
  const router = useRouter();
  const { add, notify, wishlist, toggleWish } = useCart();
  const [size, setSize] = useState<Size>("M");
  const [info, setInfo] = useState<Info>(null);
  const liked = wishlist.includes(p.id);
  const line = { id: p.id, size, name: p.name, brand: p.brand, price: p.price, image: p.image };

  return (
    <div className="px-5 pb-16 pt-[100px] lg:flex lg:gap-[100px] lg:px-[100px]">
      <div className="lg:w-1/3">
        <Link href="/shop" className="mb-5 mt-5 flex items-center gap-2.5"><FiChevronLeft /> back</Link>
        <div className="overflow-hidden rounded-[20px] border border-white">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.image} alt={p.name} className="block w-full object-cover" />
        </div>
      </div>

      <div className="mt-8 lg:mt-[60px] lg:flex-1">
        <p className="text-xs text-mute">{p.brand}</p>
        <h1 className="text-2xl">{p.name}</h1>
        <h2 className="mb-3 text-2xl">{money(p.price)}</h2>
        <div className="mb-3 flex items-center gap-1 text-xs">
          {[0, 1, 2, 3, 4].map((i) => <FaStar key={i} />)}
          <span className="ml-2 text-sm text-mute">5.0 ( 122 REVIEWS)</span>
        </div>

        <div className="mb-3 flex items-center gap-3">
          <p>SIZE:</p>
          <ul className="flex gap-2 lg:gap-5">
            {SIZES.map((s) => (
              <li key={s}>
                <button aria-pressed={size === s} onClick={() => setSize(s)}
                  className={`w-[50px] rounded-full border border-white py-0.5 text-center transition-all duration-300 hover:bg-ash hover:text-black ${size === s ? "bg-white text-black" : ""}`}>{s}</button>
              </li>
            ))}
          </ul>
        </div>

        <div className="max-w-[500px] space-y-2.5 lg:flex lg:space-y-0 lg:gap-2.5">
          <button onClick={() => { add(line); notify("Added to cart"); }}
            className="w-full rounded-[20px] border border-[#f1f0f0] bg-black py-2.5 font-bold transition-colors hover:bg-ash hover:text-black">ADD TO CART</button>
          <button onClick={() => { add(line); router.push("/cart"); }}
            className="w-full rounded-[20px] border border-[#f1f0f0] bg-white py-2.5 font-bold text-black transition-colors hover:bg-ash">BUY NOW</button>
        </div>

        <button onClick={() => { toggleWish(p.id); notify(liked ? "Removed from wishlist" : "Saved to wishlist"); }}
          className="mt-4 flex items-center gap-2 text-mute transition-colors hover:text-red-500">
          {liked ? <FaHeart className="text-red-500" /> : <FaRegHeart />} ADD TO WISHLIST
        </button>

        <div className="mt-6 max-w-[700px] divide-y divide-[#222] border-y border-[#222]">
          {([["details", "PRODUCT DETAILS"], ["size", "SIZE CHART"], ["wash", "WASHING INSTRUCTIONS"]] as const).map(([k, l]) => (
            <button key={k} onClick={() => setInfo(k)} className="flex w-full items-center justify-between py-4 text-left">{l}<FiChevronRight /></button>
          ))}
        </div>
      </div>

      <Modal open={info === "details"} title="Product details" onClose={() => setInfo(null)}>
        <p>Built with a structured boxy silhouette, delivering a relaxed fit with a clean, oversized profile. Heavyweight construction gives it a premium feel while maintaining shape throughout wear.</p>
        <ul className="my-3 list-disc pl-6">
          {["Heavyweight construction", "Boxy, oversized fit", "Dropped shoulders", "Minimal branding", "Designed for everyday wear", "Unisex fit"].map((x) => <li key={x}>{x}</li>)}
        </ul>
        <p>Fit: Boxy / Oversized</p>
      </Modal>
      <Modal open={info === "size"} title="Size chart" onClose={() => setInfo(null)}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/img/size-chart.webp" alt="Size chart" className="w-full" />
      </Modal>
      <Modal open={info === "wash"} title="Wash & care" onClose={() => setInfo(null)}>
        <div className="space-y-3">
          {[
            ["01 — Wash cold", "Machine wash cold at 30°C / 86°F. Turn garment inside out before washing."],
            ["02 — Gentle cycle", "Use a gentle cycle with similar colors. Avoid aggressive washing."],
            ["03 — Do not bleach", "Do not use bleach or harsh chemical detergents."],
            ["04 — No high heat", "Tumble dry low or air dry. Avoid high temperatures to protect the fabric and graphics."],
            ["05 — Do not iron prints", "If ironing is necessary, turn the garment inside out and avoid direct heat on printed or embroidered areas."],
            ["06 — Hang or lay flat", "Air dry whenever possible. Hang or lay flat to preserve the garment's shape."],
          ].map(([h, t]) => <p key={h}><strong>{h}</strong><br />{t}</p>)}
          <p className="italic">Stray care: treat it well. Wear it hard. Keep it longer.</p>
        </div>
      </Modal>
    </div>
  );
}
