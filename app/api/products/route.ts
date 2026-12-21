import { NextResponse } from "next/server";
import { getProducts } from "@/lib/products";

export const revalidate = 60;

export async function GET() {
  try {
    return NextResponse.json(await getProducts());
  } catch {
    return NextResponse.json({ error: "Could not load products" }, { status: 500 });
  }
}
