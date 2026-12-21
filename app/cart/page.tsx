"use client";

import Link from "next/link";
import { useState } from "react";
import { FiMinus, FiPlus, FiTrash2 } from "react-icons/fi";
import { MAX_QTY, useCart } from "@/lib/cart";
import { money } from "@/lib/format";
import { Summary } from "@/components/Summary";

export default function CartPage() {
  const { ready, lines, setQty, remove, promo, applyPromo, clearPromo, notify } = useCart();
  const [code, setCode] = useState("");
  const [msg, setMsg] = useState("");

  function apply() {
    if (applyPromo(code)) { setMsg("STRAY10 APPLIED — 10% OFF"); setCode(""); notify("Promo applied"); }
    else setMsg("THAT CODE ISN'T VALID");
  }

  return (
    <main className="mx-auto max-w-[1100px] px-5 pb-16 pt-[110px] lg:px-12">
      <h1 className="mb-6 text-3xl font-bold">YOUR CART</h1>
      {!ready ? null : lines.length === 0 ? (
        <div className="rounded-xl border border-line p-10 text-center">
          <p className="mb-4 text-mute">YOUR CART IS EMPTY.</p>
          <Link href="/shop" className="inline-block rounded-[10px] border border-white px-5 py-2.5">CONTINUE SHOPPING</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_340px] [&>*]:min-w-0">
          <ul className="space-y-4">
            {lines.map((l) => (
              <li key={`${l.id}-${l.size}`} className="flex gap-4 rounded-xl border border-line p-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={l.image} alt={l.name} className="h-28 w-24 rounded-lg object-cover" />
                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <p className="text-xs text-mute">{l.brand}</p>
                    <Link href={`/product/${l.id}`} className="font-medium">{l.name}</Link>
                    <p className="text-sm text-mute">SIZE {l.size}</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 rounded-full border border-line px-2 py-1">
                      <button aria-label="Decrease quantity" disabled={l.qty <= 1} onClick={() => setQty(l.id, l.size, l.qty - 1)} className="p-1 disabled:opacity-30"><FiMinus /></button>
                      <span aria-live="polite" className="w-5 text-center">{l.qty}</span>
                      <button aria-label="Increase quantity" disabled={l.qty >= MAX_QTY} onClick={() => setQty(l.id, l.size, l.qty + 1)} className="p-1 disabled:opacity-30"><FiPlus /></button>
                    </div>
                    <span className="font-semibold">{money(l.price * l.qty)}</span>
                  </div>
                </div>
                <button aria-label={`Remove ${l.name}`} onClick={() => remove(l.id, l.size)} className="self-start p-1 text-mute hover:text-white"><FiTrash2 /></button>
              </li>
            ))}
          </ul>

          <aside className="h-fit rounded-xl border border-line p-5">
            <h2 className="mb-3 font-bold">ORDER SUMMARY</h2>
            <div className="mb-4 flex gap-2">
              <input value={code} onChange={(e) => setCode(e.target.value)} onKeyDown={(e) => e.key === "Enter" && apply()} placeholder="PROMO CODE"
                className="min-w-0 flex-1 rounded-lg border border-line bg-[#111] px-3 py-2 uppercase placeholder:text-[#aaa]" />
              <button onClick={apply} className="rounded-lg border border-white px-4">APPLY</button>
            </div>
            <p className="-mt-2 mb-4 text-xs text-mute">{msg || "TRY THE CODE STRAY10"}</p>
            {promo && <button onClick={() => { clearPromo(); setMsg(""); }} className="mb-3 text-xs text-mute underline">Remove promo</button>}
            <Summary />
            <Link href="/checkout" className="mt-5 block rounded-[20px] bg-white py-3 text-center font-bold text-black hover:bg-ash">CHECKOUT</Link>
          </aside>
        </div>
      )}
    </main>
  );
}
