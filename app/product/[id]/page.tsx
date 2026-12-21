import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProduct } from "@/lib/products";
import { ProductDetail } from "@/components/ProductDetail";

export const revalidate = 60;

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getProduct((await params).id);
  return { title: p ? p.name : "Product" };
}

export default async function ProductPage({ params }: Props) {
  const p = await getProduct((await params).id);
  if (!p) notFound();
  return <main><ProductDetail p={p} /></main>;
}
