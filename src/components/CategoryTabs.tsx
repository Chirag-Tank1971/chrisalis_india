import Link from "next/link";
import { categories } from "@/lib/catalog";

export function CategoryTabs({ active }: { active?: string }) {
  const tab = (on: boolean) =>
    `whitespace-nowrap border-b-2 pb-2 text-xs tracking-[0.22em] uppercase transition ${on ? "border-brand text-brand" : "border-transparent text-muted hover:text-ink"}`;
  return (
    <nav aria-label="Categories" className="mb-8 flex gap-8 overflow-x-auto">
      <Link href="/shop" className={tab(!active)}>All</Link>
      {categories.map((c) => (
        <Link key={c.slug} href={`/shop/${c.slug}`} className={tab(active === c.slug)}>{c.name}</Link>
      ))}
    </nav>
  );
}
