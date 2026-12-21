"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/lib/cart";
import { money } from "@/lib/format";
import { Summary } from "@/components/Summary";

type F = { email: string; phone: string; name: string; address: string; city: string; card: string; exp: string; cvc: string };
const empty: F = { email: "", phone: "", name: "", address: "", city: "", card: "", exp: "", cvc: "" };

function validate(f: F, pay: "card" | "cod") {
  const e: Partial<Record<keyof F, string>> = {};
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = "Enter a valid email";
  if (!/^\+?[\d\s-]{8,15}$/.test(f.phone.trim())) e.phone = "Enter a valid phone number";
  if (f.name.trim().length < 2) e.name = "Enter your full name";
  if (f.address.trim().length < 5) e.address = "Enter your address";
  if (f.city.trim().length < 2) e.city = "Enter your city";
  if (pay === "card") {
    if (f.card.replace(/\s/g, "").length !== 16) e.card = "Card number must be 16 digits";
    const m = /^(\d{2})\/(\d{2})$/.exec(f.exp);
    if (!m || +m[1] < 1 || +m[1] > 12) e.exp = "Use MM/YY";
    if (!/^\d{3,4}$/.test(f.cvc)) e.cvc = "3–4 digits";
  }
  return e;
}

export default function CheckoutPage() {
  const { ready, lines, totals, clear } = useCart();
  const [f, setF] = useState<F>(empty);
  const [pay, setPay] = useState<"card" | "cod">("card");
  const [err, setErr] = useState<Partial<Record<keyof F, string>>>({});
  const [done, setDone] = useState<{ id: string; total: number; email: string } | null>(null);

  const set = (k: keyof F, v: string) => setF((p) => ({ ...p, [k]: v }));

  function submit(ev: React.FormEvent) {
    ev.preventDefault();
    const e = validate(f, pay);
    setErr(e);
    if (Object.keys(e).length) return;
    const id = `STR-${Math.random().toString(36).slice(2, 7).toUpperCase()}${Math.floor(10 + Math.random() * 90)}`;
    setDone({ id, total: totals.total, email: f.email.trim() });
    clear(); // card details are never stored or sent anywhere
    setF(empty);
  }

  const inp = (k: keyof F, label: string, extra: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <label className="block text-sm">
      {label}
      <input value={f[k]} onChange={(e) => set(k, e.target.value)} aria-invalid={!!err[k]}
        className={`mt-1 w-full rounded-lg border bg-[#111] px-3 py-2 ${err[k] ? "border-red-500" : "border-line"}`} {...extra} />
      {err[k] && <span role="alert" className="text-xs text-red-400">{err[k]}</span>}
    </label>
  );

  if (done) {
    return (
      <main className="mx-auto max-w-lg px-5 pb-16 pt-[130px] text-center">
        <h1 className="mb-2 text-3xl font-bold">ORDER CONFIRMED</h1>
        <p className="text-mute">Thanks for choosing STRAY. A confirmation will be sent to {done.email}.</p>
        <p className="mt-6 rounded-xl border border-line p-5">ORDER <strong>{done.id}</strong><br />TOTAL {money(done.total)}</p>
        <Link href="/shop" className="mt-6 inline-block rounded-[10px] border border-white px-5 py-2.5">KEEP SHOPPING</Link>
      </main>
    );
  }

  if (ready && lines.length === 0) {
    return (
      <main className="mx-auto max-w-lg px-5 pb-16 pt-[130px] text-center">
        <p className="mb-4 text-mute">YOUR CART IS EMPTY.</p>
        <Link href="/shop" className="inline-block rounded-[10px] border border-white px-5 py-2.5">GO TO SHOP</Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-[1100px] px-5 pb-16 pt-[110px] lg:px-12">
      <h1 className="mb-6 text-3xl font-bold">CHECKOUT</h1>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_340px] [&>*]:min-w-0">
        <form onSubmit={submit} noValidate className="space-y-4">
          <h2 className="font-bold">CONTACT</h2>
          <div className="grid gap-3 sm:grid-cols-2">{inp("email", "Email", { type: "email", autoComplete: "email" })}{inp("phone", "Phone", { type: "tel", autoComplete: "tel" })}</div>
          <h2 className="pt-2 font-bold">SHIPPING</h2>
          {inp("name", "Full name", { autoComplete: "name" })}
          {inp("address", "Address", { autoComplete: "street-address" })}
          {inp("city", "City", { autoComplete: "address-level2" })}
          <h2 className="pt-2 font-bold">PAYMENT</h2>
          <div className="flex gap-3">
            {(["card", "cod"] as const).map((p) => (
              <button key={p} type="button" aria-pressed={pay === p} onClick={() => setPay(p)}
                className={`rounded-full border px-5 py-2 text-sm ${pay === p ? "border-white bg-white/10" : "border-line"}`}>{p === "card" ? "CARD" : "CASH ON DELIVERY"}</button>
            ))}
          </div>
          {pay === "card" && (
            <div className="space-y-3">
              {inp("card", "Card number", {
                inputMode: "numeric", autoComplete: "cc-number", placeholder: "1234 5678 9012 3456",
                onChange: (e) => set("card", e.target.value.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim()),
              })}
              <div className="grid grid-cols-2 gap-3">
                {inp("exp", "Expiry", {
                  placeholder: "MM/YY", autoComplete: "cc-exp",
                  onChange: (e) => { const d = e.target.value.replace(/\D/g, "").slice(0, 4); set("exp", d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d); },
                })}
                {inp("cvc", "CVC", { inputMode: "numeric", autoComplete: "cc-csc", maxLength: 4 })}
              </div>
              <p className="text-xs text-mute">DEMO STORE — NO PAYMENT IS TAKEN AND CARD DETAILS ARE NEVER STORED.</p>
            </div>
          )}
          <button type="submit" className="w-full rounded-[20px] bg-white py-3 font-bold text-black hover:bg-ash">PLACE ORDER · {money(totals.total)}</button>
        </form>

        <aside className="h-fit rounded-xl border border-line p-5">
          <h2 className="mb-3 font-bold">YOUR ORDER</h2>
          <ul className="mb-4 space-y-2 text-sm">
            {lines.map((l) => (
              <li key={`${l.id}-${l.size}`} className="flex justify-between gap-3"><span>{l.qty}× {l.name} ({l.size})</span><span>{money(l.price * l.qty)}</span></li>
            ))}
          </ul>
          <Summary />
        </aside>
      </div>
    </main>
  );
}
