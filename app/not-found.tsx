import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center gap-4 pt-24">
      <h1 className="text-3xl font-bold">LOST?</h1>
      <p className="text-mute">That page doesn&apos;t exist.</p>
      <Link href="/shop" className="rounded-[10px] border border-white px-5 py-2.5">BACK TO SHOP</Link>
    </main>
  );
}
