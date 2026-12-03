import type { Metadata } from "next";
import { CategoryTabs } from "@/components/CategoryTabs";
import { PageHeader } from "@/components/PageHeader";
import { ProductGrid } from "@/components/ProductGrid";
import { designers, products } from "@/lib/catalog";

export const metadata: Metadata = { title: "Shop the Collection" };

export default function ShopPage() {
  return (
    <>
      <PageHeader eyebrow="The Collection" title="Shop Chrisalis" intro="Lehengas, sarees, suits, kurtis, gowns and accessories from the labels we love." />
      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <CategoryTabs />
        <ProductGrid products={products} designers={designers} />
      </div>
    </>
  );
}
