"use client";

import { useState } from "react";
import { ProductCard } from "./ProductCard";
import type { Designer, Product } from "@/lib/catalog";

type Sort = "featured" | "new" | "price-asc" | "price-desc";

export function ProductGrid({ products, designers }: { products: Product[]; designers: Designer[] }) {
  const [sort, setSort] = useState<Sort>("featured");
  const [designer, setDesigner] = useState("all");

  const available = designers.filter((d) => products.some((p) => p.designer === d.slug));
  let list = designer === "all" ? products : products.filter((p) => p.designer === designer);
  // "Featured" puts photographed pieces first
  if (sort === "featured") list = [...list].sort((a, b) => Number(b.images.length > 0) - Number(a.images.length > 0));
  if (sort === "new") list = [...list].sort((a, b) => Number(!!b.isNew) - Number(!!a.isNew));
  if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
  if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);

  const select = "border border-gold/40 bg-ivory px-3 py-2 text-sm focus:border-brand focus:outline-none";

  return (
    <div>
      <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-y border-gold/25 py-4">
        <p className="text-sm text-muted">{list.length} {list.length === 1 ? "piece" : "pieces"}</p>
        <div className="flex flex-wrap gap-3">
          {available.length > 0 && (
            <label className="flex items-center gap-2 text-xs tracking-[0.2em] uppercase">
              Designer
              <select className={select} value={designer} onChange={(e) => setDesigner(e.target.value)}>
                <option value="all">All</option>
                {available.map((d) => <option key={d.slug} value={d.slug}>{d.name}</option>)}
              </select>
            </label>
          )}
          <label className="flex items-center gap-2 text-xs tracking-[0.2em] uppercase">
            Sort
            <select className={select} value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
              <option value="featured">Featured</option>
              <option value="new">New arrivals</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
            </select>
          </label>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-3 lg:grid-cols-4">
        {list.map((p) => <ProductCard key={p.slug} product={p} />)}
      </div>
    </div>
  );
}
