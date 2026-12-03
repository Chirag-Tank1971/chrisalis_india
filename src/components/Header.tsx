"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { OpenStatus } from "./OpenStatus";
import { site, whatsappLink } from "@/lib/site";

const links = [
  { href: "/shop", label: "Shop all" },
  { href: "/shop/suits", label: "Festive" },
  { href: "/designers", label: "Designers" },
  { href: "/about", label: "Our Story" },
  { href: "/visit", label: "Visit Us" },
];

const tiles = [
  { href: "/shop/indo-western", label: "Kaftans & Indo-Western", image: "/products/crimson-kaftan.jpg" },
  { href: "/shop/sarees", label: "Sarees & Drapes", image: "/edits/modern-drapes.jpg" },
  { href: "/shop/suits", label: "Suits & Kurta Sets", image: "/edits/festive-edit.jpg" },
  { href: "/designers", label: "Designer Showcases", image: "/events/shivan-narresh.jpg" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Collapse on scroll down, return on scroll up (paused while the home intro plays).
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const { intro, introZone, introEnd } = document.documentElement.dataset;
      const introPlaying = intro === "1" || introZone === "1";
      // after the homepage intro, keep the freshly-landed logo in view for a while
      const threshold = (introEnd ? Number(introEnd) : 0) + 260;
      setScrolled(y > 8);
      setHidden(!introPlaying && y > last && y > threshold);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`sticky top-0 z-40 transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)] ${hidden && !open ? "-translate-y-full" : ""}`}>
      <div className="bg-brand-deep px-4 py-2 text-center text-[0.6rem] tracking-[0.2em] text-ivory/90 uppercase md:text-[0.7rem] md:tracking-[0.25em]">
        Curating India&apos;s finest designers in {site.city} since {site.since}
      </div>

      <div className={`border-b border-gold/25 transition-colors duration-300 ${open ? "bg-ivory shadow-[0_30px_60px_-30px_rgba(18,54,64,0.35)]" : scrolled ? "bg-ivory/85 backdrop-blur-md" : "bg-ivory"}`}>
        <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-4 py-3 lg:px-8">
          <div className="flex items-center gap-5">
            <button
              type="button"
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => setOpen((o) => !o)}
              className={`flex items-center gap-3 rounded-full px-4 py-2 text-[0.7rem] tracking-[0.22em] uppercase transition-colors ${open ? "bg-brand text-ivory" : "bg-brand/10 text-brand hover:bg-brand hover:text-ivory"}`}
            >
              {/* text roll: Menu ↕ Close */}
              <span className="grid h-[1.2em] overflow-hidden leading-[1.2em]">
                <span className={`[grid-area:1/1] transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)] ${open ? "-translate-y-full" : ""}`}>Menu</span>
                <span className={`[grid-area:1/1] transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)] ${open ? "" : "translate-y-full"}`} aria-hidden>Close</span>
              </span>
              <span className={`grid grid-cols-2 gap-[3px] transition-transform duration-500 ${open ? "rotate-45" : ""}`} aria-hidden>
                {[0, 1, 2, 3].map((i) => <span key={i} className="h-[3px] w-[3px] rounded-full bg-current" />)}
              </span>
            </button>
            <Link href="/shop" className="hidden text-[0.72rem] tracking-[0.22em] uppercase hover:text-brand md:inline">Shop</Link>
          </div>

          <Logo className="header-logo" />

          <div className="flex items-center justify-end gap-6 text-[0.72rem] tracking-[0.22em] uppercase">
            <Link href="/about" className="hidden hover:text-brand lg:inline">Our Story</Link>
            <Link href="/visit" className="hidden hover:text-brand lg:inline">Visit Us</Link>
            <a
              href={whatsappLink("Hello Chrisalis, I'd like to know more about your collection.")}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-brand px-2 py-1.5 text-[0.65rem] text-brand transition hover:bg-brand hover:text-ivory md:px-3 md:py-2 md:text-[0.72rem]"
            >
              Enquire
            </a>
          </div>
        </div>

        {/* Mega menu */}
        <div
          id="site-menu"
          inert={!open}
          className={`grid transition-[grid-template-rows] duration-700 ease-[cubic-bezier(.7,0,.2,1)] ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
        >
          <div className="overflow-hidden">
            <div className="mx-auto grid max-w-7xl gap-10 px-4 pt-6 pb-10 lg:grid-cols-[1fr_280px] lg:px-8">
              <div>
                <p className="eyebrow mb-4">Shop the collection</p>
                <div className="no-scrollbar -mx-4 flex gap-3 overflow-x-auto px-4 lg:mx-0 lg:grid lg:grid-cols-4 lg:px-0">
                  {tiles.map((t, i) => (
                    <Link
                      key={t.href + t.label}
                      href={t.href}
                      onClick={close}
                      className={`group w-56 flex-none transition-all duration-700 lg:w-auto ${open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}
                      style={{ transitionDelay: open ? `${150 + i * 70}ms` : "0ms" }}
                    >
                      <div className="relative aspect-[4/3] overflow-hidden">
                        <Image src={t.image} alt="" fill sizes="(min-width: 1024px) 20vw, 60vw" className="object-cover object-top transition duration-700 group-hover:scale-105" />
                      </div>
                      <p className="mt-3 text-[0.72rem] tracking-[0.2em] uppercase group-hover:text-brand">{t.label}</p>
                    </Link>
                  ))}
                </div>
              </div>
              <div className="flex flex-col justify-between gap-8">
                <nav aria-label="Primary">
                  <ul className="space-y-1">
                    {links.map((l, i) => (
                      <li key={l.href + l.label}>
                        <Link
                          href={l.href}
                          onClick={close}
                          className={`block font-serif text-3xl transition-all duration-700 hover:translate-x-2 hover:text-brand ${open ? "opacity-100" : "opacity-0"}`}
                          style={{ transitionDelay: open ? `${250 + i * 60}ms` : "0ms" }}
                        >
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
                <div className="space-y-1 text-xs tracking-[0.15em] text-muted uppercase">
                  <OpenStatus />
                  <p>{site.address[0]}, {site.city}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
