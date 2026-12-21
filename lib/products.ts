import { sql } from "./db";
import fixtures from "./fixtures.json";

// Offline development only: STRAY_FIXTURES=1 serves the bundled catalogue instead of Neon.
const useFixtures = () => process.env.STRAY_FIXTURES === "1";

export type Category = "TEES" | "JACKETS" | "PANTS";

export type Product = {
  id: string;
  brand: string;
  name: string;
  price: number; // whole currency units (dollars)
  image: string;
  category: Category;
  color: string;
  colorClass: string;
};

type Row = {
  id: string;
  brand: string;
  name: string;
  price_cents: number;
  image_url: string;
  category: Category;
  color: string;
  color_class: string;
};

const map = (r: Row): Product => ({
  id: r.id,
  brand: r.brand,
  name: r.name,
  price: r.price_cents / 100,
  image: r.image_url,
  category: r.category,
  color: r.color,
  colorClass: r.color_class,
});

export async function getProducts(): Promise<Product[]> {
  if (useFixtures()) return fixtures as Product[];
  const rows = (await sql()`SELECT id, brand, name, price_cents, image_url, category, color, color_class FROM products ORDER BY sort_order, id`) as Row[];
  return rows.map(map);
}

export async function getProduct(id: string): Promise<Product | null> {
  if (useFixtures()) return (fixtures as Product[]).find((p) => p.id === id) ?? null;
  const rows = (await sql()`SELECT id, brand, name, price_cents, image_url, category, color, color_class FROM products WHERE id = ${id} LIMIT 1`) as Row[];
  return rows[0] ? map(rows[0]) : null;
}
