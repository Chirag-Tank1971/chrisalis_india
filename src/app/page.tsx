import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { CategoryRows } from "@/components/home/CategoryRows";
import { DesignerStack } from "@/components/home/DesignerStack";
import { FilmTriptych } from "@/components/home/FilmTriptych";
import { HeroIntro } from "@/components/home/HeroIntro";
import { LookbookColumns, type Look } from "@/components/home/LookbookColumns";
import { ReelsCarousel } from "@/components/home/ReelsCarousel";
import { RevealParagraph } from "@/components/home/RevealParagraph";
import { ReviewsLove } from "@/components/home/ReviewsLove";
import { ValuesScroller } from "@/components/home/ValuesScroller";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { designers, edits, products } from "@/lib/catalog";
import { reviews } from "@/lib/reviews";
import { site } from "@/lib/site";

const looks: Look[] = [
  { title: "Crimson cape", image: "/products/crimson-kaftan.jpg", href: "/product/crimson-cape-kaftan-set" },
  { title: "Festive edit", image: "/edits/festive-edit.jpg", href: "/shop/suits" },
  { title: "Emerald cape", image: "/products/emerald-kaftan.jpg", href: "/product/emerald-cape-kaftan-set" },
  { title: "Modern drapes", image: "/edits/modern-drapes.jpg", href: "/product/bronze-metallic-drape-saree" },
  { title: "The pair", image: "/products/kaftan-duo.jpg", href: "/shop/indo-western" },
  { title: "Heritage grace", image: "/edits/heritage-modern-grace.jpg", href: "/product/embroidered-vest-drape-set" },
  { title: "Sapphire & emerald", image: "/products/sapphire-emerald-drape.jpg", href: "/product/embroidered-vest-drape-set" },
];

export default function Home() {
  const newArrivals = products.filter((p) => p.isNew && p.images.length).slice(0, 4);

  return (
    <>
      {/* 1. Wordmark intro that flies into the header */}
      <HeroIntro />

      {/* 2. Feature hero — pulled up so it slides over the intro while the logo flies into the header
            (no empty gap). It sits under the intro's transparent overlay layer, above its background. */}
      <section className="jaali-dark relative z-10 -mt-[100svh] grid rounded-t-3xl shadow-[0_-30px_60px_-30px_rgba(16,44,48,0.5)] md:min-h-[calc(100svh-6rem)] md:grid-cols-2">
        <div className="flex flex-col justify-center px-6 py-16 md:px-12 lg:px-20">
          <p className="eyebrow">New Season · {site.city}</p>
          <SplitReveal as="h2" className="mt-5 font-serif text-5xl leading-[1.05] text-ivory lg:text-7xl">
            Heritage, in <em className="text-gold">modern grace.</em>
          </SplitReveal>
          <p className="mt-6 max-w-md leading-relaxed text-ivory/75">{site.description}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/shop" className="bg-gold px-8 py-4 text-xs tracking-[0.3em] text-brand-deep uppercase transition hover:bg-ivory">
              Explore the collection
            </Link>
            <Link href="/visit" className="border border-ivory/60 px-8 py-4 text-xs tracking-[0.3em] text-ivory uppercase transition hover:bg-ivory hover:text-brand">
              Visit the store
            </Link>
          </div>
        </div>
        <div className="relative min-h-[70vh] md:min-h-0">
          <Image src="/products/crimson-kaftan.jpg" alt="Crimson cape kaftan set with gold cutwork yoke" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover object-top" />
        </div>
      </section>

      {/* 3. Designer marquee */}
      <section aria-label="Designers showcased at Chrisalis" className="overflow-hidden border-b border-gold/25 py-6">
        <div className="animate-marquee flex w-max gap-16 whitespace-nowrap font-serif text-2xl text-brand/80 italic">
          {[...designers, ...designers, ...designers, ...designers].map((d, i) => (
            <span key={i} className="flex items-center gap-16">{d.name}<span className="text-gold not-italic">✦</span></span>
          ))}
        </div>
      </section>

      {/* 4. Story told word by word */}
      <section className="mx-auto max-w-5xl px-5 py-32 text-center lg:px-8">
        <p className="eyebrow mb-8">Since {site.since}</p>
        <RevealParagraph
          className="font-serif text-3xl leading-[1.3] md:text-5xl"
          segments={[
            "Chrisalis began in Jaipur as one of the city's first",
            { img: "/home/store-interior.webp", alt: "the Chrisalis store" },
            "multi-designer stores. Today our rails bring together",
            { img: "/products/crimson-kaftan.jpg", alt: "a crimson kaftan" },
            "India's most loved labels — festive and trousseau wear, modern drapes",
            { img: "/edits/modern-drapes.jpg", alt: "a metallic drape saree" },
            "and everyday pieces, chosen by hand and styled with care.",
          ]}
        />
        <Link href="/about" className="mt-12 inline-block border-b border-brand pb-1 text-xs tracking-[0.25em] text-brand uppercase">
          Read our story
        </Link>
      </section>

      {/* 5. The Edits */}
      <section className="mx-auto max-w-7xl px-5 pb-24 lg:px-8">
        <div className="mb-12 text-center">
          <p className="eyebrow">The Edits</p>
          <SplitReveal className="mt-3 font-serif text-4xl md:text-6xl">Stories of the season</SplitReveal>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {edits.map((e) => (
            <Link key={e.slug} href={e.href} className="group block">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image src={e.image} alt={e.title} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
              </div>
              <h3 className="mt-5 font-serif text-3xl group-hover:text-brand">{e.title}</h3>
              <p className="mt-1 text-sm text-muted">{e.subtitle}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* 6. Expanding mood film */}
      <FilmTriptych />

      {/* 7. New arrivals */}
      <section className="bg-sand/70 py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Just Arrived</p>
              <SplitReveal className="mt-3 font-serif text-4xl md:text-5xl">New this season</SplitReveal>
            </div>
            <Link href="/shop" className="border-b border-brand pb-1 text-xs tracking-[0.25em] text-brand uppercase">View all</Link>
          </div>
          <div className="grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-4">
            {newArrivals.map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>
        </div>
      </section>

      {/* 8. Categories as hover rows */}
      <section className="py-24">
        <div className="mb-12 px-5 text-center">
          <p className="eyebrow">Shop by Category</p>
          <SplitReveal className="mt-3 font-serif text-4xl md:text-6xl">Every occasion, beautifully dressed</SplitReveal>
        </div>
        <CategoryRows />
      </section>

      {/* 9. Values */}
      <ValuesScroller />

      {/* 10. Designer showcases, stacked */}
      <section className="py-24">
        <div className="mx-auto mb-12 flex max-w-7xl flex-wrap items-end justify-between gap-4 px-5 lg:px-8">
          <div>
            <p className="eyebrow">In-store Showcases</p>
            <SplitReveal className="mt-3 font-serif text-4xl md:text-6xl">India&apos;s finest, in Jaipur</SplitReveal>
          </div>
          <Link href="/designers" className="border-b border-brand pb-1 text-xs tracking-[0.25em] text-brand uppercase">All designers</Link>
        </div>
        <DesignerStack designers={designers} />
      </section>

      {/* 11. Mood reels */}
      <section className="py-24">
        <ReelsCarousel />
      </section>

      {/* 12. The store */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 md:grid-cols-[1.2fr_1fr] lg:px-8">
        <div className="relative aspect-[3/2] overflow-hidden rounded-lg">
          <Image src="/home/store-interior.webp" alt="Inside the Chrisalis store on Ajmer Road, Jaipur" fill sizes="(min-width: 768px) 55vw, 100vw" className="object-cover" />
        </div>
        <div>
          <p className="eyebrow">Visit us</p>
          <SplitReveal className="mt-3 font-serif text-4xl leading-tight md:text-5xl">Come for the clothes, stay for the styling</SplitReveal>
          <p className="mt-6 leading-relaxed text-muted">
            Walk in on Ajmer Road, or book a private appointment for bridal and trousseau shopping with our stylists.
          </p>
          <Link href="/visit" className="mt-8 inline-block border-b border-brand pb-1 text-xs tracking-[0.25em] text-brand uppercase">
            Plan your visit
          </Link>
        </div>
      </section>

      {/* 13. Reviews */}
      <ReviewsLove reviews={reviews} />

      {/* 14. Lookbook */}
      <section className="mx-auto max-w-7xl px-5 pt-24 lg:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Selected looks</p>
            <SplitReveal className="mt-3 max-w-3xl font-serif text-4xl leading-tight md:text-5xl">
              Dressing Jaipur for every celebration — <em className="text-brand">one look at a time.</em>
            </SplitReveal>
          </div>
          <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" className="border-b border-brand pb-1 text-xs tracking-[0.25em] text-brand uppercase">
            @chrisalis_india
          </a>
        </div>
        <LookbookColumns looks={looks} />
      </section>
    </>
  );
}
