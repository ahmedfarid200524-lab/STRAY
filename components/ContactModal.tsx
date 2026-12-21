"use client";

import { useState } from "react";
import { Modal } from "./Modal";
import { useCart } from "@/lib/cart";

export function ContactModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { notify } = useCart();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [err, setErr] = useState("");

  function submit() {
    if (!name.trim() || !email.trim()) return setErr("Please fill in both name and email.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setErr("Please enter a valid email address.");
    setErr(""); setName(""); setEmail(""); onClose();
    notify("Thanks! We'll be in touch.");
  }

  const field = "w-full rounded border border-[#333] bg-[#111] px-3 py-2 text-white placeholder:text-[#aaa] focus:border-[#666] focus:outline-none";
  return (
    <Modal open={open} title="Contact us" onClose={onClose}>
      <div className="space-y-3">
        <label className="block text-sm">Name<input className={`${field} mt-1`} value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" /></label>
        <label className="block text-sm">Email<input className={`${field} mt-1`} type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" /></label>
        {err && <p role="alert" className="text-sm text-red-400">{err}</p>}
        <div className="flex justify-end gap-2 pt-2">
          <button onClick={onClose} className="rounded border border-[#444] px-4 py-2">Close</button>
          <button onClick={submit} className="rounded bg-white px-4 py-2 text-black">Send</button>
        </div>
      </div>
    </Modal>
  );
}
