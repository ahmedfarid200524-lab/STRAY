import { FaFacebookF, FaInstagram, FaTiktok, FaXTwitter } from "react-icons/fa6";

export function Footer() {
  return (
    <footer className="flex w-full items-center justify-between bg-black p-6 lg:p-12">
      <div className="text-xl">STRAY</div>
      <div className="hidden text-center text-sm lg:block">©2025 STRAY. ALL RIGHTS RESERVED</div>
      <div className="text-center text-xs lg:hidden">©2025 STRAY. ALL RIGHTS RESERVED</div>
      <ul className="flex items-center gap-3">
        {[FaInstagram, FaFacebookF, FaXTwitter, FaTiktok].map((I, i) => (
          <li key={i} className="cursor-pointer transition-transform duration-300 hover:-translate-y-2"><I aria-hidden /></li>
        ))}
      </ul>
    </footer>
  );
}
