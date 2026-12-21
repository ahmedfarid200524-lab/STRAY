"use client";
import { useCart } from "@/lib/cart";

export function Toast() {
  const { toast } = useCart();
  return (
    <div aria-live="polite" className={`pointer-events-none fixed bottom-6 left-1/2 z-[300] -translate-x-1/2 rounded-full border border-white bg-black px-5 py-2 text-sm transition-all duration-300 ${toast ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}>
      {toast}
    </div>
  );
}
