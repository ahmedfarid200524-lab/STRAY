// Uploads public/products/*.webp to the Neon storage bucket using presigned PUT URLs.
// Provide one env var per image: STRAY_UPLOAD_<name> = <presigned PUT URL> (e.g. STRAY_UPLOAD_tee1).
// With none set the script does nothing, so normal builds are unaffected.
import { readFile } from "node:fs/promises";

const entries = Object.entries(process.env).filter(([k]) => k.startsWith("STRAY_UPLOAD_"));
if (entries.length === 0) {
  console.log("[upload-images] no STRAY_UPLOAD_* variables set, skipping");
  process.exit(0);
}

let failed = 0;
for (const [key, url] of entries) {
  const name = key.slice("STRAY_UPLOAD_".length);
  try {
    const body = await readFile(new URL(`../public/products/${name}.webp`, import.meta.url));
    const res = await fetch(url, { method: "PUT", headers: { "Content-Type": "image/webp" }, body });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    console.log(`[upload-images] uploaded ${name}.webp (${body.length} bytes)`);
  } catch (e) {
    failed++;
    console.error(`[upload-images] ${name}: ${e.message}`);
  }
}
process.exit(failed ? 1 : 0);
