import Image from "next/image";
import Link from "next/link";
import { categories, productsIn } from "@/lib/catalog";

function FlyImage({ src, side, label }: { src?: string; side: "left" | "right"; label: string }) {
  const pos =
    side === "left"
      ? "left-[12%] group-hover:-rotate-8 group-hover:-translate-x-4"
      : "right-[12%] group-hover:rotate-6 group-hover:translate-x-4";
  return (
    <span
      className={`pointer-events-none absolute top-1/2 z-10 hidden aspect-[3/4] w-36 -translate-y-1/2 scale-50 overflow-hidden rounded-md opacity-0 shadow-2xl transition duration-500 ease-[cubic-bezier(.7,0,.2,1)] group-hover:scale-100 group-hover:opacity-100 md:block xl:w-44 ${pos}`}
    >
      {src ? (
        <Image src={src} alt="" fill sizes="176px" className="object-cover object-top" />
      ) : (
        <span className="jaali absolute inset-0 flex items-center justify-center p-3 text-center font-serif text-sm text-brand italic">{label}</span>
      )}
    </span>
  );
}

/** Category list: hovering a row floods it with teal and flings out two tilted images. */
export function CategoryRows() {
  return (
    <ul className="border-t border-gold/30">
      {categories.map((c) => {
        const items = productsIn(c.slug);
        const imgs = [...new Set([c.image, ...items.flatMap((p) => p.images)].filter((x): x is string => !!x))];
        return (
          <li key={c.slug} className="group relative border-b border-gold/30">
            <Link
              href={`/shop/${c.slug}`}
              className="relative grid items-center gap-3 px-5 py-8 outline-none md:grid-cols-[1fr_auto_1fr] md:py-10 lg:px-10"
            >
              <span className="absolute inset-0 origin-bottom scale-y-0 bg-brand transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)] group-hover:scale-y-100 group-focus-visible:scale-y-100" />

              <span className="relative hidden flex-wrap gap-2 md:flex">
                {c.tags.map((t) => (
                  <span key={t} className="rounded-full bg-ink/6 px-3 py-1.5 text-[0.62rem] tracking-[0.18em] uppercase transition-colors duration-500 group-hover:bg-ivory/15 group-hover:text-ivory">
                    {t}
                  </span>
                ))}
              </span>

              <span className="relative text-center">
                <span className="block font-serif text-[11vw] leading-none uppercase transition-colors duration-500 group-hover:text-ivory group-hover:italic md:text-6xl xl:text-7xl">
                  {c.name}
                </span>
                <span className="mt-2 block text-[0.65rem] tracking-[0.3em] text-ivory uppercase opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  View category →
                </span>
              </span>

              <span className="relative hidden text-right text-xs tracking-[0.2em] text-muted uppercase transition-colors duration-500 group-hover:text-gold md:block">
                {items.length} {items.length === 1 ? "piece" : "pieces"}
              </span>

              <FlyImage src={imgs[0]} side="left" label={c.name} />
              <FlyImage src={imgs[1]} side="right" label={c.name} />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
