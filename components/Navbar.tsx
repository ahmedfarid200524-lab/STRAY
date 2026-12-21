"use client";

import Link from "next/link";
import { useState } from "react";
import { FiMenu, FiSearch, FiShoppingBag, FiUser } from "react-icons/fi";
import { useCart } from "@/lib/cart";
import { ContactModal } from "./ContactModal";

const links = [
  { label: "COLLECTION", href: "/#collection" },
  { label: "SHOP", href: "/shop" },
  { label: "ABOUT", href: "/#testimonials" },
  { label: "LOOKBOOK", href: "/#lookbook" },
];

export function Navbar() {
  const { count, ready } = useCart();
  const [open, setOpen] = useState(false);
  const [contact, setContact] = useState(false);
  const item = "text-white transition-transform duration-300 hover:-translate-y-1";

  return (
    <nav>
      <div className="fixed z-50 flex w-full items-center justify-between px-5 pb-1 pt-3 backdrop-blur-[10px] lg:px-12">
        <Link href="/" className="block h-[70px] w-[100px]" aria-label="STRAY home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/logo.webp" alt="STRAY" className="w-full transition-transform duration-1000 hover:rotate-[360deg]" />
        </Link>
        <ul className="hidden items-center gap-12 lg:flex">
          {links.map((l) => (
            <li key={l.label} className={item}><Link href={l.href}>{l.label} Ⓞ</Link></li>
          ))}
          <li className={item}><button onClick={() => setContact(true)}>CONTACT Ⓞ</button></li>
        </ul>
        <ul className="flex items-center gap-5">
          <li className={item}><Link href="/shop" aria-label="Search"><FiSearch size={18} /></Link></li>
          <li className={`${item} relative`}>
            <Link href="/cart" aria-label="Cart"><FiShoppingBag size={18} /></Link>
            {ready && count > 0 && (
              <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-white px-1 text-[10px] font-bold text-black">{count}</span>
            )}
          </li>
          <li className={`${item} hidden lg:block`}><Link href="/cart" aria-label="Account"><FiUser size={18} /></Link></li>
          <li className="lg:hidden"><button aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}><FiMenu size={22} /></button></li>
        </ul>
      </div>
      {open && (
        <ul className="fixed right-0 top-[90px] z-[100] flex w-[250px] flex-col gap-3 rounded-[20px] bg-black p-4 lg:hidden">
          {links.map((l) => (
            <li key={l.label}><Link href={l.href} onClick={() => setOpen(false)}>{l.label} Ⓞ</Link></li>
          ))}
          <li><button onClick={() => { setOpen(false); setContact(true); }}>CONTACT Ⓞ</button></li>
        </ul>
      )}
      <ContactModal open={contact} onClose={() => setContact(false)} />
    </nav>
  );
}
