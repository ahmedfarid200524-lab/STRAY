import { getProducts } from "@/lib/products";
import { Hero } from "@/components/Hero";
import { Aurora } from "@/components/Aurora";
import { Collection } from "@/components/Collection";
import { Lookbook } from "@/components/Lookbook";
import { Testimonials } from "@/components/Testimonials";
import { Movement } from "@/components/Movement";

export const revalidate = 60;

export default async function Home() {
  const products = await getProducts();
  return (
    <main>
      <Hero />
      <Aurora />
      <Collection products={products} />
      <Lookbook />
      <Testimonials />
      <Movement />
    </main>
  );
}
