import type { Metadata } from "next";
import { getProducts } from "@/lib/products";
import { ShopGrid } from "@/components/ShopGrid";

export const metadata: Metadata = { title: "Shop" };
export const revalidate = 60;

export default async function Shop({ searchParams }: { searchParams: Promise<{ cat?: string }> }) {
  const { cat } = await searchParams;
  const up = (cat ?? "").toUpperCase();
  const initial = (["TEES", "JACKETS", "PANTS"] as const).find((c) => c === up) ?? "ALL";
  return <main><ShopGrid products={await getProducts()} initialCat={initial} /></main>;
}
