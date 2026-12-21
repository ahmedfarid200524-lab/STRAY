import Link from "next/link";

export function Lookbook() {
  return (
    <section id="lookbook" className="relative h-[400px] w-full bg-[url('/img/lookbook.webp')] bg-cover bg-center bg-no-repeat p-5 pt-[100px] lg:h-screen lg:p-[50px]">
      <div className="lg:absolute lg:bottom-[100px] lg:left-[50px] lg:z-[2]">
        <p className="text-mute">[ BUILT DIFFERENT ]</p>
        <p className="text-3xl font-bold">BUILT FOR COLD</p>
        <p className="text-3xl font-bold">MADE FOR HEIGHT</p>
        <p className="mb-4 text-3xl font-bold">FORGED TO LAST</p>
        <Link href="/shop" className="inline-block rounded-[10px] border border-white px-5 py-2.5 transition-colors hover:bg-white hover:text-black">EXPLORE MORE</Link>
      </div>
      <div className="absolute left-[50px] top-[50px] hidden lg:block">
        <p>[ WE DON&apos;T FOLLOW <br /> THE PATH. WE LEAVE OUR OWN. ]</p>
        <p className="mt-3">STRAY 01™</p>
        <p>OUTERWEAR SYSTEMS</p>
      </div>
      <div className="absolute right-[50px] top-[50px] hidden lg:block">
        <p>FOR THOSE WHO <br /> MOVE DIFFERENT.</p>
      </div>
    </section>
  );
}
