"use client";

import { useState } from "react";
import { FaStar } from "react-icons/fa6";
import { FiExternalLink } from "react-icons/fi";

type T = { name: string; av: string; state: string; product: string; productName: string; text: string[] };

const DATA: T[] = [
  { name: "AIDEN F.", av: "/img/av-man.webp", state: "TORONTO. CA", product: "/img/test1.webp", productName: "STEALTH PARACHUTE PANTS", text: ["The quality is insane.", "You can feel the difference", "as soon as you put it on.", "STRAY nailed the details"] },
  { name: "JAMES C.", av: "/img/av-man.webp", state: "California", product: "/img/boxytee.webp", productName: "Essential Boxy Tee", text: ["The quality is insane.", "The fit is perfect", "and I've already ordered another one."] },
  { name: "SOPHIA M.", av: "/img/av-girl.webp", state: "Texas", product: "/img/test1.webp", productName: "Wide Leg Cargo Pants", text: ["Super comfortable and premium.", "It feels even better than", "it looks in the photos."] },
  { name: "ETHAN B.", av: "/img/av-man.webp", state: "New York", product: "/img/zip-j.webp", productName: "Boxy Zip Jacket", text: ["The zipper is easily my favorite detail on this jacket.", "Premium look that makes the whole piece stand out.", "People notice it and ask where I got the jacket."] },
  { name: "OLIVIA W.", av: "/img/av-girl.webp", state: "Florida", product: "/img/boxy-j.webp", productName: "Boxy Zip Jacket", text: ["The attention to detail is incredible.", "I've gotten compliments", "every time I wear it."] },
  { name: "NOAH A.", av: "/img/av-man.webp", state: "Illinois", product: "/img/test1.webp", productName: "Wide Leg Cargo Pants", text: ["Exactly what I was looking for.", "Premium quality, fast shipping,", "and worth every penny."] },
];

function Card({ t, className = "" }: { t: T; className?: string }) {
  return (
    <div className={`mx-auto mt-[50px] w-[90%] rounded-[10px] border border-line bg-black p-5 lg:h-[480px] ${className}`}>
      <div className="flex justify-between">
        <div className="flex gap-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={t.av} alt="" className="h-[50px] w-[50px] rounded-full" />
          <div><p>{t.name}</p><p className="text-mute">{t.state}</p></div>
        </div>
        <div className="mr-3 flex items-center text-xs">{[0, 1, 2, 3, 4].map((i) => <FaStar key={i} />)}</div>
      </div>
      <p className="mt-3">{t.text.map((l, i) => <span key={i}>{l}<br /></span>)}</p>
      <div className="flex h-[210px] w-full justify-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={t.product} alt={t.productName} className="w-[70%] object-contain" />
      </div>
      <div className="mt-3 flex items-center justify-between text-mute"><p>{t.productName}</p><FiExternalLink /></div>
    </div>
  );
}

export function Testimonials() {
  const [start, setStart] = useState(0);
  const three = [0, 1, 2].map((k) => DATA[(start + k) % DATA.length]);
  return (
    <section id="testimonials" className="w-full bg-black p-5 pt-5 lg:min-h-screen lg:p-12">
      <div className="flex justify-center lg:justify-between">
        <h2 className="text-4xl font-bold">TESTIMONIALS</h2>
        <div className="hidden text-xs text-mute lg:block">
          <p>REAL PEOPLE. REAL REVIEWS.</p>
          <p>STRAY ISN&apos;T JUST CLOTHING.</p>
          <p className="ml-12">IT&apos;S A MOVEMENT</p>
        </div>
      </div>
      <div className="lg:flex lg:justify-evenly lg:gap-[30px]">
        <Card t={three[0]} />
        <Card t={three[1]} className="hidden lg:block" />
        <Card t={three[2]} className="hidden lg:block" />
      </div>
      <div className="flex justify-center">
        <button onClick={() => setStart((s) => (s + 3) % DATA.length)}
          className="mt-[50px] rounded-full border border-line px-6 py-2.5 text-sm font-medium tracking-wider backdrop-blur-[10px] transition-colors duration-300 hover:bg-[rgb(41,41,41)]">MORE</button>
      </div>
    </section>
  );
}
