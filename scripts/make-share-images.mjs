// Generates a WhatsApp / social preview card for every product:
//   public/share/<slug>.jpg  (1200x630 JPEG, ~100 KB — small enough for WhatsApp to show reliably)
// Run after adding or changing products:  npm run share-images
// (Node 22.6+ is needed to import the TypeScript catalogue directly.)

import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { formatINR, getCategory, products } from "../src/lib/catalog.ts";

const root = path.resolve(import.meta.dirname, "..");
const outDir = path.join(root, "public", "share");
await mkdir(outDir, { recursive: true });

const W = 1200;
const H = 630;
const PHOTO_W = 470;
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function wrap(text, max) {
  const lines = [];
  let line = "";
  for (const word of text.split(" ")) {
    if ((line + " " + word).trim().length > max) {
      lines.push(line.trim());
      line = word;
    } else line += " " + word;
  }
  lines.push(line.trim());
  return lines;
}

let made = 0;
for (const p of products) {
  if (!p.images.length) continue;
  const photo = await sharp(path.join(root, "public", p.images[0]))
    .resize(PHOTO_W, H, { fit: "cover", position: "top" })
    .toBuffer();

  const nameLines = wrap(p.name, 22).slice(0, 3);
  const category = getCategory(p.category)?.name ?? "";
  const textX = PHOTO_W + 70;
  const svg = `
  <svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <rect width="${W}" height="${H}" fill="#faf6f0"/>
    <rect x="${PHOTO_W}" y="0" width="8" height="${H}" fill="#b0844a"/>
    <text x="${textX}" y="110" font-family="Georgia, 'Times New Roman', serif" font-size="40" letter-spacing="6" fill="#1c4549">CHR<tspan fill="#b0844a">I</tspan>SALIS</text>
    <text x="${textX}" y="150" font-family="Arial, sans-serif" font-size="18" letter-spacing="5" fill="#b0844a">${esc(category.toUpperCase())}</text>
    ${nameLines
      .map((l, i) => `<text x="${textX}" y="${250 + i * 66}" font-family="Georgia, 'Times New Roman', serif" font-size="58" fill="#1b2326">${esc(l)}</text>`)
      .join("")}
    <text x="${textX}" y="${250 + nameLines.length * 66 + 30}" font-family="Georgia, serif" font-size="40" fill="#1c4549">${esc(formatINR(p.price))}</text>
    <text x="${textX}" y="${H - 60}" font-family="Arial, sans-serif" font-size="20" letter-spacing="4" fill="#66625c">MULTI-DESIGNER STORE · JAIPUR · SINCE 2005</text>
  </svg>`;

  await sharp(Buffer.from(svg))
    .composite([{ input: photo, left: 0, top: 0 }])
    .jpeg({ quality: 78, mozjpeg: true })
    .toFile(path.join(outDir, `${p.slug}.jpg`));
  made++;
}

// Site-wide card (homepage and other pages)
{
  const photo = await sharp(path.join(root, "public", "products", "kaftan-duo.jpg"))
    .resize(PHOTO_W, H, { fit: "cover", position: "top" })
    .toBuffer();
  const textX = PHOTO_W + 70;
  const svg = `
  <svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <rect width="${W}" height="${H}" fill="#102c30"/>
    <rect x="${PHOTO_W}" y="0" width="8" height="${H}" fill="#b0844a"/>
    <text x="${textX}" y="170" font-family="Georgia, serif" font-size="78" letter-spacing="8" fill="#faf6f0">CHR<tspan fill="#b0844a">I</tspan>SALIS</text>
    <text x="${textX}" y="260" font-family="Georgia, serif" font-size="44" fill="#faf6f0">India's finest designer wear,</text>
    <text x="${textX}" y="318" font-family="Georgia, serif" font-style="italic" font-size="44" fill="#b0844a">curated in Jaipur.</text>
    <text x="${textX}" y="420" font-family="Arial, sans-serif" font-size="21" letter-spacing="4" fill="#faf6f0" opacity="0.8">LEHENGAS · SAREES · KAFTANS · JEWELLERY</text>
    <text x="${textX}" y="${H - 60}" font-family="Arial, sans-serif" font-size="20" letter-spacing="4" fill="#faf6f0" opacity="0.6">AJMER ROAD · JAIPUR · SINCE 2005</text>
  </svg>`;
  await sharp(Buffer.from(svg))
    .composite([{ input: photo, left: 0, top: 0 }])
    .jpeg({ quality: 78, mozjpeg: true })
    .toFile(path.join(outDir, "site.jpg"));
}

console.log(`Share images: ${made} products + site card written to public/share/`);
