# STRAY

Streetwear storefront built with **Next.js (App Router, TypeScript)** and **Tailwind CSS**. Product names, prices and image URLs live in a **Neon Postgres** database, and the product photos are stored in a **Neon storage bucket**.

## Pages

| Route | What it does |
| --- | --- |
| `/` | Landing page: hero, collection tabs, lookbook, testimonials |
| `/shop` | Full catalogue with category filters and sorting (`/shop?cat=jackets`) |
| `/product/[id]` | Product page with size picker, wishlist, size chart and care info |
| `/cart` | Quantities, `STRAY10` promo code (10% off), free shipping over 250$ |
| `/checkout` | Validated checkout form and order confirmation (front-end demo only) |
| `/api/products` | JSON list of products from Neon |

The cart, promo code and wishlist are kept in the browser's `localStorage`. Checkout is a demo: no payment is taken and card details are never stored or sent anywhere.

## Backend (Neon)

- **Table** `products` (see `scripts/schema.sql`): `id, brand, name, price_cents, image_url, category, color, color_class, sort_order`.
- **Storage bucket** `stray-products` (public read) holds the product images; `image_url` stores each image's public URL.
- Pages read products with `@neondatabase/serverless` (`lib/products.ts`) and revalidate every 60 seconds, so edits to the table show up on the site without a redeploy.

To change a price: `UPDATE products SET price_cents = 10900 WHERE id = 'p1';`

## Run locally

```bash
npm install
cp .env.example .env.local   # then set DATABASE_URL to your Neon connection string
npm run dev
```

No database handy? `STRAY_FIXTURES=1 npm run dev` serves the bundled catalogue from `lib/fixtures.json`.

## Deploy

Deploys on Vercel. Set the `DATABASE_URL` environment variable (Neon connection string) in the project settings.

`npm run build` runs `scripts/upload-images.mjs` first. It uploads `public/products/*.webp` to the Neon bucket only when `STRAY_UPLOAD_<name>` variables holding presigned PUT URLs are set, and otherwise does nothing.

## Stack

Next.js · React · TypeScript · Tailwind CSS v4 · Neon Postgres + storage · Vercel
