import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CategoryTabs } from "@/components/CategoryTabs";
import { PageHeader } from "@/components/PageHeader";
import { ProductGrid } from "@/components/ProductGrid";
import { categories, designers, getCategory, productsIn } from "@/lib/catalog";

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/shop/[category]">): Promise<Metadata> {
  const { category } = await params;
  return { title: getCategory(category)?.name ?? "Shop" };
}

export default function CategoryPage({ params }: PageProps<"/shop/[category]">) {
  return (
    <Suspense fallback={<CategorySkeleton />}>
      <CategoryContent params={params} />
    </Suspense>
  );
}

function CategorySkeleton() {
  return (
    <div aria-busy="true">
      <PageHeader eyebrow="Shop" title="…" />
      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <CategoryTabs />
        <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 4 }, (_, i) => <div key={i} className="jaali aspect-[3/4]" />)}
        </div>
      </div>
    </div>
  );
}

async function CategoryContent({ params }: { params: PageProps<"/shop/[category]">["params"] }) {
  const { category } = await params;
  const cat = getCategory(category);
  if (!cat) notFound();

  return (
    <>
      <PageHeader eyebrow="Shop" title={cat.name} intro={cat.blurb} />
      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <CategoryTabs active={cat.slug} />
        <ProductGrid products={productsIn(cat.slug)} designers={designers} />
      </div>
    </>
  );
}
