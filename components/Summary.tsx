"use client";
import { useCart } from "@/lib/cart";
import { money } from "@/lib/format";

export function Summary() {
  const { totals: t, promo } = useCart();
  const row = "flex justify-between py-1";
  return (
    <div className="text-sm">
      <div className={row}><span>Subtotal</span><span>{money(t.subtotal)}</span></div>
      {promo && <div className={`${row} text-green-400`}><span>Promo {promo} (−10%)</span><span>−{money(t.discount)}</span></div>}
      <div className={row}><span>Shipping</span><span>{t.shipping === 0 ? "FREE" : money(t.shipping)}</span></div>
      <div className={`${row} mt-2 border-t border-line pt-3 text-lg font-bold`}><span>Total</span><span>{money(t.total)}</span></div>
      <p className="mt-2 text-xs text-mute">FREE SHIPPING ON ORDERS OVER 250$</p>
    </div>
  );
}
