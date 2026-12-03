import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductActions } from "@/components/ProductActions";
import { ProductCard } from "@/components/ProductCard";
import { formatINR, getCategory, getDesigner, getProduct, products, productsIn } from "@/lib/catalog";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/product/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  return p ? { title: p.name, description: p.description } : {};
}

export default function ProductPage({ params }: PageProps<"/product/[slug]">) {
  return (
    <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
      <Suspense fallback={<ProductSkeleton />}>
        <ProductDetails params={params} />
      </Suspense>
    </div>
  );
}

function ProductSkeleton() {
  return (
    <div aria-busy="true">
      <div className="mb-8 h-4 w-40 bg-sand" />
      <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr]">
        <div className="jaali aspect-[3/4]" />
        <div className="space-y-4">
          <div className="h-3 w-24 bg-sand" />
          <div className="h-12 w-3/4 bg-sand" />
          <div className="h-6 w-32 bg-sand" />
          <div className="h-24 w-full bg-sand" />
        </div>
      </div>
    </div>
  );
}

async function ProductDetails({ params }: { params: PageProps<"/product/[slug]">["params"] }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const designer = getDesigner(product.designer);
  const category = getCategory(product.category);
  const related = productsIn(product.category).filter((p) => p.slug !== product.slug).slice(0, 4);
  const details = [
    { title: "Details & fabric", body: `${product.fabric}. ${product.description}` },
    { title: "Fit & alterations", body: "Complimentary alterations and fittings are available at our Ajmer Road store. Made-to-measure pieces are tailored to your measurements." },
    { title: "Personal styling", body: "Book a private appointment and our stylists will put together complete looks — jewellery and bags included." },
    { title: "Availability", body: "Stock moves quickly. Send us a WhatsApp enquiry and we'll confirm availability, colours and sizes within the day." },
  ];

  return (
    <div data-hide-cta className="pb-20 lg:pb-0">
      <nav aria-label="Breadcrumb" className="mb-8 text-xs tracking-[0.2em] text-muted uppercase">
        <Link href="/shop" className="hover:text-brand">Shop</Link>
        {category && <> / <Link href={`/shop/${category.slug}`} className="hover:text-brand">{category.name}</Link></>}
      </nav>

      <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr]">
        <ProductGallery images={product.images} name={product.name} />

        <div className="lg:sticky lg:top-32 lg:self-start">
          <p className="eyebrow">{designer?.name ?? category?.name}</p>
          <h1 className="mt-3 font-serif text-4xl leading-tight md:text-5xl">{product.name}</h1>
          <p className="mt-4 text-xl">{formatINR(product.price)}</p>
          <p className="mt-1 text-xs text-muted">Inclusive of all taxes</p>
          <p className="mt-6 leading-relaxed text-muted">{product.description}</p>

          <div className="my-8 h-px bg-gold/30" />
          <ProductActions name={product.name} price={formatINR(product.price)} colours={product.colours} sizes={product.sizes} swatchImages={product.images} />

          <div className="mt-10 space-y-2">
            {details.map((d, i) => (
              <details key={d.title} open={i === 0} className="group rounded-md bg-sand/70 px-5 py-4 open:bg-sand">
                <summary className="flex cursor-pointer list-none items-center justify-between text-xs tracking-[0.2em] uppercase">
                  {d.title}
                  <span className="text-lg text-brand transition-transform duration-300 group-open:rotate-45" aria-hidden>+</span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted">{d.body}</p>
              </details>
            ))}
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-28">
          <h2 className="mb-10 text-center font-serif text-4xl">You may also love</h2>
          <div className="grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-4">
            {related.map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>
        </section>
      )}
    </div>
  );
}
