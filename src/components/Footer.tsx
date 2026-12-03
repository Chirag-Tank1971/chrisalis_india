import Link from "next/link";
import { OpenStatus } from "./OpenStatus";
import { TextureWordmark } from "./motion/TextureWordmark";
import { categories } from "@/lib/catalog";
import { site } from "@/lib/site";

const pages = [
  { href: "/shop", label: "Shop" },
  { href: "/designers", label: "Designers" },
  { href: "/about", label: "Our Story" },
  { href: "/visit", label: "Visit Us" },
];

export function Footer() {
  return (
    <footer id="site-footer" className="mt-24 overflow-hidden bg-brand-deep text-ivory/80">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 pt-20 pb-10 md:grid-cols-3 lg:px-8">
        <div>
          <p className="eyebrow mb-6">( Pages )</p>
          <ul>
            {pages.map((p) => (
              <li key={p.href}>
                <Link href={p.href} className="block font-serif text-5xl leading-[1.15] text-ivory transition hover:translate-x-2 hover:text-gold lg:text-6xl">
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow mb-6">( Shop )</p>
          <ul className="space-y-2 text-sm tracking-[0.12em] uppercase">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/shop/${c.slug}`} className="group">
                  <span className="text-ivory group-hover:text-gold">{c.name}</span> <span className="text-ivory/40">at Chrisalis</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow mb-6">( Visit )</p>
          <OpenStatus showClock className="text-xs tracking-[0.15em] text-ivory uppercase" />
          <address className="mt-6 text-lg leading-relaxed text-ivory not-italic">
            {site.address.map((l) => <div key={l}>{l}</div>)}
          </address>
          <p className="mt-2 text-sm">{site.hours}</p>
          <div className="mt-6 space-y-1 text-sm">
            <p><a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:text-gold">{site.phone}</a></p>
            <p><a href={`mailto:${site.email}`} className="hover:text-gold">{site.email}</a></p>
          </div>
          <div className="mt-6 flex gap-5 text-sm">
            <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-gold">Instagram</a>
            <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-gold">Facebook</a>
          </div>
        </div>
      </div>

      <TextureWordmark image="/products/kaftan-duo.jpg" />
      <p className="mt-2 text-center font-serif text-2xl text-gold italic md:text-4xl">Jaipur · Since {site.since}</p>

      <div className="mx-auto mt-12 flex max-w-7xl flex-wrap justify-between gap-4 border-t border-gold/20 px-5 py-6 text-xs tracking-[0.2em] text-ivory/50 uppercase lg:px-8">
        <span>© {site.fullName}</span>
        <span>Mood films: Mixkit</span>
      </div>
    </footer>
  );
}
