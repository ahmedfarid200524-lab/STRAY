"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

export function Hero() {
  const vid = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = vid.current;
    if (!v) return;
    v.muted = true;
    const play = () => v.play().catch(() => {
      const resume = () => { v.play().catch(() => {}); document.removeEventListener("click", resume); document.removeEventListener("touchstart", resume); };
      document.addEventListener("click", resume);
      document.addEventListener("touchstart", resume);
    });
    play();
    const vis = () => { if (!document.hidden && v.paused) play(); };
    document.addEventListener("visibilitychange", vis);
    return () => document.removeEventListener("visibilitychange", vis);
  }, []);

  return (
    <section className="relative h-screen">
      <video ref={vid} className="absolute z-[1] h-screen w-full object-fill" autoPlay loop muted playsInline preload="auto" disablePictureInPicture>
        <source src="https://res.cloudinary.com/j8cunlm9/video/upload/v1789047087/hero-vid.mp4" type="video/mp4" />
      </video>

      <div className="absolute bottom-[50px] left-0 z-[2] p-4 lg:w-1/2">
        <p className="text-xs text-mute lg:mb-[30px]">[ OUTERWEAR SYSTEMS 01 ]</p>
        <h1 className="mb-0 text-[34px] font-extrabold lg:text-[80px]">COLLECTION</h1>
        <p className="text-[34px] font-extrabold lg:mb-[30px] lg:text-[80px]">STRAY 01™</p>
        <p className="text-xs text-mute">BUILT FOR THE STRAY.</p>
        <p className="text-xs text-mute">DESIGNED TO STAND OUT.</p>
        <p className="text-xs text-mute lg:mb-[30px]">MADE TO OUTLAST.</p>
        <Link href="/shop" className="inline-block rounded-[10px] border border-white px-5 py-2.5 transition-colors hover:bg-white hover:text-black">SHOP THE COLLECTION</Link>
      </div>

      <div className="absolute bottom-0 left-0 z-[2] flex w-full items-center justify-between gap-2.5 px-6 lg:hidden">
        <p>01</p>
        <div className="mb-[15px] h-[5px] w-4/5 rounded-full bg-[rgb(97,96,96)]"><div className="h-[5px] w-1/2 rounded-full bg-white" /></div>
        <p>05</p>
      </div>

      <div className="absolute bottom-[200px] right-0 z-[2] hidden h-[300px] w-[500px] lg:block">
        <div className="flex justify-center gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/hero-front.webp" alt="STRAY outerwear front" className="h-[180px] w-[40%] object-cover" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/hero-back.webp" alt="STRAY outerwear back" className="h-[180px] w-[40%] object-cover" />
        </div>
        <div className="m-auto mt-4 flex w-3/4 items-center justify-center gap-3 px-6">
          <p>01</p>
          <div className="mb-[15px] h-[5px] w-4/5 rounded-full bg-[rgb(97,96,96)]"><div className="h-[5px] w-1/2 rounded-full bg-white" /></div>
          <p>05</p>
        </div>
      </div>
    </section>
  );
}
