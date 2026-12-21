-- Neon schema for the STRAY catalogue. Images live in the `stray-products` storage bucket;
-- image_url holds the public URL of each one.
CREATE TABLE IF NOT EXISTS products (
  id          text PRIMARY KEY,
  brand       text NOT NULL,
  name        text NOT NULL,
  price_cents integer NOT NULL CHECK (price_cents >= 0),
  image_url   text NOT NULL,
  category    text NOT NULL,
  color       text NOT NULL,
  color_class text NOT NULL DEFAULT 'black',
  sort_order  integer NOT NULL DEFAULT 0,
  created_at  timestamptz NOT NULL DEFAULT now()
);
