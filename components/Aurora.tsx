"use client";

import { useEffect, useRef } from "react";

export function Aurora() {
  const el = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let ticking = false;
    const update = () => {
      const n = el.current;
      if (!n) return;
      n.style.backgroundPosition = `center calc(50% + ${n.getBoundingClientRect().top * 0.4}px)`;
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => { update(); ticking = false; });
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <>
      <div className="hidden h-screen w-full bg-[url('/img/aurora.webp')] bg-cover bg-fixed bg-center bg-no-repeat lg:block" />
      <div ref={el} className="relative h-[300px] w-full overflow-hidden bg-[url('/img/aurora-mob.webp')] bg-cover bg-center bg-no-repeat lg:hidden" />
    </>
  );
}
