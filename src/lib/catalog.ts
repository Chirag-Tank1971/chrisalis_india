// Catalogue data.
// Pieces with `images` come from Chrisalis campaign photos; names and
// descriptions are written from the photos. PRICES ARE PLACEHOLDERS.
// Pieces without images are placeholders to keep every category populated.
// Images live in /public/products/ — set `images: ["/products/xyz.jpg"]`.

export type Category = {
  slug: string;
  name: string;
  blurb: string;
  tags: string[];
  image?: string;
};

export type Designer = {
  slug: string;
  name: string;
  note: string;
  image?: string;
};

export type Edit = {
  slug: string;
  title: string;
  subtitle: string;
  image: string;
  href: string;
};

export type Product = {
  slug: string;
  name: string;
  category: string; // Category slug
  designer?: string; // Designer slug, when known
  price: number; // INR — placeholder
  fabric: string;
  description: string;
  colours: string[];
  sizes: string[];
  images: string[];
  isNew?: boolean;
};

export const categories: Category[] = [
  { slug: "lehengas", name: "Lehengas", blurb: "Bridal and festive lehengas, hand-embellished.", tags: ["Bridal", "Heirloom", "Festive"], image: "/categories/lehengas.jpg" },
  { slug: "sarees", name: "Sarees & Drapes", blurb: "Handwoven classics and modern pre-draped sarees.", tags: ["Handwoven", "Pre-draped", "Modern"], image: "/edits/modern-drapes.jpg" },
  { slug: "suits", name: "Suits & Kurta Sets", blurb: "Festive kurta sets, shararas and anarkalis.", tags: ["Festive", "Trousseau", "Embroidered"], image: "/edits/festive-edit.jpg" },
  { slug: "kurtis", name: "Kurtis & Everyday", blurb: "Everyday elegance in block prints and chikankari.", tags: ["Everyday", "Block print", "Chikankari"], image: "/categories/kurtis.jpg" },
  { slug: "indo-western", name: "Kaftans & Indo-Western", blurb: "Cape kaftans, drape sets and contemporary silhouettes.", tags: ["Contemporary", "Fluid", "Statement"], image: "/products/crimson-kaftan.jpg" },
  { slug: "accessories", name: "Jewellery & Bags", blurb: "Statement jewellery, potlis and handbags.", tags: ["Kundan", "Potlis", "Handbags"], image: "/categories/accessories.jpg" },
];

// Seasonal campaigns from the Chrisalis Instagram.
export const edits: Edit[] = [
  { slug: "festive", title: "The Festive Edit", subtitle: "Outfits for celebrations & trousseau", image: "/edits/festive-edit.jpg", href: "/shop/suits" },
  { slug: "drapes", title: "Modern Drapes", subtitle: "The saree, reimagined", image: "/edits/modern-drapes.jpg", href: "/shop/sarees" },
  { slug: "heritage", title: "Heritage in Modern Grace", subtitle: "Hand embroidery meets the drape", image: "/edits/heritage-modern-grace.jpg", href: "/shop/indo-western" },
];

// Designers Chrisalis has hosted (pop-ups and collaborations seen on Instagram).
// TODO(client): add the full list of labels stocked in store.
export const designers: Designer[] = [
  { slug: "shivan-narresh", name: "Shivan & Narresh", note: "Shivan & Narresh × Chrisalis showcase", image: "/events/shivan-narresh.jpg" },
  { slug: "shantanu-nikhil", name: "Shantanu & Nikhil", note: "Shantanu & Nikhil × Chrisalis showcase", image: "/events/shantanu-nikhil.jpg" },
  { slug: "papa-dont-preach", name: "Papa Don't Preach by Shubhika", note: "Papa Don't Preach × Chrisalis, curated by Envelop", image: "/events/papa-dont-preach.jpg" },
  { slug: "house-of-ksara", name: "House of Ksara", note: "Kolkata's bestselling label — pop-up at Chrisalis", image: "/designers/house-of-ksara.jpg" },
];

const S = ["XS", "S", "M", "L", "XL", "XXL"];
const FREE = ["Free size"];
const MTO = ["Made to measure"];

export const products: Product[] = [
  // ——— Pieces from Chrisalis campaign photography ———
  {
    slug: "crimson-cape-kaftan-set", name: "Crimson Cape Kaftan Set", category: "indo-western", price: 42000,
    fabric: "Textured crinkle silk", colours: ["Crimson"], sizes: S, isNew: true,
    images: ["/products/crimson-kaftan.jpg", "/products/kaftan-duo.jpg"],
    description: "A fluid cape kaftan with a gold cutwork yoke, beaded tassel drops and a sequin-edged hem, worn over matching palazzos.",
  },
  {
    slug: "emerald-cape-kaftan-set", name: "Emerald Cape Kaftan Set", category: "indo-western", price: 42000,
    fabric: "Textured crinkle silk", colours: ["Emerald"], sizes: S, isNew: true,
    images: ["/products/emerald-kaftan.jpg", "/products/kaftan-duo.jpg"],
    description: "The cape kaftan in deep emerald — a hand-embroidered gold yoke, tasselled ties and wide palazzos.",
  },
  {
    slug: "embroidered-vest-drape-set", name: "Embroidered Vest & Drape Skirt", category: "indo-western", price: 56000,
    fabric: "Satin drape with hand-embroidered vest", colours: ["Sapphire", "Emerald"], sizes: S, isNew: true,
    images: ["/edits/heritage-modern-grace.jpg", "/products/sapphire-emerald-drape.jpg"],
    description: "A cropped vest worked in resham, sequins and pearl fringing over a fluid draped skirt — heritage craft in a modern silhouette.",
  },
  {
    slug: "bronze-metallic-drape-saree", name: "Bronze Metallic Drape Saree", category: "sarees", price: 64000,
    fabric: "Metallic tissue with beaded blouse", colours: ["Bronze"], sizes: S, isNew: true,
    images: ["/edits/modern-drapes.jpg"],
    description: "A pre-draped saree in liquid metallic tissue, paired with a sculptural hand-beaded blouse.",
  },
  {
    slug: "festive-embroidered-kurta-set", name: "Festive Embroidered Kurta Set", category: "suits", price: 28500,
    fabric: "Silk with organza dupatta", colours: ["Rani pink", "Mustard", "Midnight navy"], sizes: S, isNew: true,
    images: ["/edits/festive-edit.jpg"],
    description: "Short kurta with hand-embroidered yoke and scalloped hem, salwar and a sheer embroidered organza dupatta — in three festive shades.",
  },

  // ——— Placeholders: replace with real stock + photos ———
  // ——— Representative pieces: photos are free-licence stock from Pexels (commercial use OK, no
  //     attribution required). Replace with Chrisalis's own stock + photography before launch. ———
  { slug: "zardozi-bridal-lehenga", name: "Zardozi Bridal Lehenga", category: "lehengas", price: 245000, fabric: "Raw silk with net dupatta", colours: ["Ruby red"], sizes: MTO, images: ["/products/lehenga-bridal-1.jpg", "/products/lehenga-bridal-2.jpg"], description: "A heirloom bridal lehenga worked in zardozi and dabka, with a sheer embroidered dupatta." },
  { slug: "organza-gota-lehenga", name: "Organza Gota Lehenga", category: "lehengas", price: 86000, fabric: "Organza", colours: ["Rani pink"], sizes: S, images: ["/products/lehenga-organza-1.jpg", "/products/lehenga-organza-2.jpg"], description: "Featherlight organza with all-over gota and sequin florals — made for mehendi and sangeet." },
  { slug: "banarasi-katan-saree", name: "Banarasi Silk Saree", category: "sarees", price: 38500, fabric: "Pure silk with zari weave", colours: ["Coral gold"], sizes: FREE, images: ["/products/saree-banarasi-1.jpg", "/products/saree-banarasi-2.jpg"], description: "Handwoven Banarasi silk with a gold zari body and a rich woven pallu." },
  { slug: "wine-sharara-set", name: "Embroidered Sharara Set", category: "suits", price: 27500, fabric: "Georgette with sequin embroidery", colours: ["Mint", "Black"], sizes: S, images: ["/products/sharara-mint.jpg", "/products/sharara-black.jpg", "/products/sharara-mint-2.jpg"], description: "Straight kurta with sequin buttis, flared sharara and a matching embroidered dupatta." },
  { slug: "block-print-kurta", name: "Block Print Kurta Set", category: "kurtis", price: 4200, fabric: "Cotton", colours: ["Mustard"], sizes: S, images: ["/products/kurta-blockprint-1.jpg", "/products/kurta-blockprint-2.jpg"], description: "Hand block-printed cotton kurta with contrast pants — an easy everyday classic." },
  { slug: "chikankari-kurta-set", name: "Chikankari Kurta Set", category: "kurtis", price: 8900, fabric: "Cotton voile", colours: ["White"], sizes: S, images: ["/products/kurta-chikankari-1.jpg", "/products/kurta-chikankari-2.jpg"], description: "Lucknowi chikankari kurta with straight pants, hand-embroidered in white-on-white." },
  { slug: "kundan-choker-set", name: "Kundan Necklace Set", category: "accessories", price: 29000, fabric: "Gold-plated, kundan with bead drops", colours: ["Gold & teal"], sizes: FREE, images: ["/products/jewel-kundan-1.jpg", "/products/jewel-kundan-2.jpg"], description: "Kundan necklace with teal bead drops, matching earrings and maang tikka." },
  { slug: "embroidered-potli", name: "Embroidered Clutch", category: "accessories", price: 3800, fabric: "Hand-embroidered fabric", colours: ["Black & gold"], sizes: FREE, images: ["/products/bag-clutch.jpg"], description: "A hand-embroidered evening clutch in black and antique gold." },
];

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
export const getDesigner = (slug?: string) => (slug ? designers.find((d) => d.slug === slug) : undefined);
export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const productsIn = (category: string) => products.filter((p) => p.category === category);

export function formatINR(amount: number) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(amount);
}
