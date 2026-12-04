"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { Wordmark } from "@/components/Logo";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { site, whatsappLink } from "@/lib/site";

// Campaign photos floating around the wordmark. dir = which way they drift out on scroll.
const floats = [
  { src: "/products/crimson-kaftan.jpg", alt: "Crimson cape kaftan set", pos: "left-[4vw] top-[3%] w-[22vw] md:top-[8%] md:w-[min(15vw,24vh)]", rot: "-rotate-6", dir: -1 },
  { src: "/edits/festive-edit.jpg", alt: "The Festive Edit — embroidered kurta sets", pos: "left-[9vw] bottom-[17%] hidden md:block md:w-[min(12vw,19vh)]", rot: "rotate-3", dir: -1 },
  { src: "/products/emerald-kaftan.jpg", alt: "Emerald cape kaftan set", pos: "right-[4vw] top-[3%] w-[22vw] md:top-[8%] md:w-[min(15vw,24vh)]", rot: "rotate-6", dir: 1 },
  { src: "/edits/modern-drapes.jpg", alt: "Modern Drapes — metallic pre-draped saree", pos: "right-[9vw] bottom-[17%] hidden md:block md:w-[min(12vw,19vh)]", rot: "-rotate-3", dir: 1 },
];

const categoriesLine = ["Lehengas", "Sarees", "Kaftans", "Festive sets", "Jewellery"];

/**
 * Homepage opening: the logo wordmark framed by campaign photography, with a clear line about
 * what Chrisalis is and two calls to action. On scroll the photos drift away, the copy fades and
 * the wordmark shrinks into the header logo position.
 */
export function HeroIntro() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const html = document.documentElement;
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        const mark = root.current!.querySelector<HTMLElement>(".hero-mark")!;
        const logo = () => document.querySelector(".header-logo")!.getBoundingClientRect();
        html.dataset.intro = "1";

        // Entrance animates INNER elements (.hero-float-in, .hero-in, wordmark letters); the scroll
        // timeline below animates OUTER wrappers (.hero-float, .hero-out, .hero-mark). Keeping them on
        // separate layers means scrolling back to the top always restores everything fully.
        gsap
          .timeline({ defaults: { ease: "power4.out" } })
          .from(".hero-float-in", { autoAlpha: 0, y: 60, scale: 0.85, duration: 1.4, stagger: 0.12 })
          .from(".hero-mark .wm-letter", { yPercent: 45, autoAlpha: 0, duration: 1.3, stagger: 0.06 }, 0.2)
          .fromTo(
            ".hero-mark .wm-swash",
            { clipPath: "inset(0% 100% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "power2.inOut" },
            "-=0.9",
          )
          .from(".hero-mark .wm-dot", { scale: 0, y: -30, duration: 0.8, stagger: 0.15, ease: "back.out(3)" }, "-=0.6")
          .from(".hero-in", { autoAlpha: 0, y: 18, duration: 1, stagger: 0.1 }, "-=1.1");

        // scroll: photos drift out, copy fades, wordmark flies into the header
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.25,
            invalidateOnRefresh: true,
            // keep the header in place for the whole intro so the logo has somewhere to land
            onToggle: (self) => {
              html.dataset.introZone = self.isActive ? "1" : "0";
            },
            onRefresh: (self) => {
              html.dataset.introEnd = String(Math.round(self.end));
            },
            onUpdate: (self) => {
              // hand over to the real header logo the moment the mark has landed on it
              html.dataset.intro = self.progress >= 0.72 ? "0" : "1";
            },
          },
        });

        // Explicit start values (fromTo) so a refresh mid-scroll can never record a faded state as "start".
        tl.fromTo(".hero-out", { autoAlpha: 1, y: 0 }, { autoAlpha: 0, y: -30, duration: 0.22, immediateRender: false }, 0);
        gsap.utils.toArray<HTMLElement>(".hero-float").forEach((el) => {
          const dir = Number(el.dataset.dir);
          tl.fromTo(
            el,
            { xPercent: 0, yPercent: 0, autoAlpha: 1 },
            { xPercent: dir * 70, yPercent: -25, autoAlpha: 0, ease: "power1.in", duration: 0.45, immediateRender: false },
            0,
          );
        });
        tl.fromTo(
          mark,
          { scale: 1, y: 0 },
          {
            scale: () => logo().width / mark.offsetWidth,
            // sticky stage sits at top:0 while pinned, so offsetTop is the mark's viewport position
            y: () => logo().top + logo().height / 2 - (mark.offsetTop + mark.offsetHeight / 2),
            ease: "power2.inOut",
            duration: 0.72,
            immediateRender: false,
          },
          0,
        )
          // land, crossfade with the header logo, and be gone well before the stage unpins
          .fromTo(mark, { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.1, ease: "none", immediateRender: false }, 0.73)
          .set({}, {}, 1);

        return () => {
          delete html.dataset.intro;
          delete html.dataset.introZone;
          delete html.dataset.introEnd;
        };
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    // The jaali background lives on the section; the sticky stage is transparent and sits ABOVE the
    // sticky header (z-50 > header z-40) so the wordmark visibly flies into the header logo slot.
    // The stage ignores pointer events (so the header stays clickable); only the buttons opt back in.
    <section ref={root} className="jaali relative h-[190vh]" aria-labelledby="hero-heading">
      <div className="pointer-events-none sticky top-0 z-50 flex h-svh flex-col items-center justify-center overflow-hidden px-5 pt-40 pb-28 md:pt-0">
        {floats.map((f) => (
          <div key={f.src} data-dir={f.dir} className={`hero-float absolute ${f.pos}`}>
            <div className={`hero-float-in relative aspect-[3/4] overflow-hidden rounded-lg shadow-[0_30px_60px_-25px_rgba(16,44,48,0.55)] ring-4 ring-ivory ${f.rot}`}>
              <Image src={f.src} alt={f.alt} fill preload sizes="(min-width: 768px) 15vw, 26vw" className="object-cover object-top" />
            </div>
          </div>
        ))}

        <div className="hero-out">
          <p className="hero-in eyebrow mb-4 text-center">Multi-designer store · {site.city} · Since {site.since}</p>
        </div>

        <Wordmark className="hero-mark text-[16vw] will-change-transform md:text-[min(9.5vw,15vh)]" />

        <div className="hero-out flex flex-col items-center">
        <h1 id="hero-heading" className="hero-in mt-1 max-w-2xl text-center font-serif text-2xl leading-snug text-ink md:text-4xl">
          India&apos;s finest designer wear, <em className="text-brand">curated under one roof in Jaipur.</em>
        </h1>

        <p className="hero-in mt-4 flex flex-wrap justify-center gap-x-3 gap-y-1 text-[0.68rem] tracking-[0.25em] text-muted uppercase">
          {categoriesLine.map((c, i) => (
            <span key={c} className="flex items-center gap-3">
              {i > 0 && <span className="text-gold" aria-hidden>✦</span>}
              {c}
            </span>
          ))}
        </p>

        <div className="hero-in pointer-events-auto mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/shop" className="rounded-md bg-brand px-7 py-4 text-xs tracking-[0.25em] text-ivory uppercase transition hover:bg-brand-deep">
            Explore the collection
          </Link>
          <a
            href={whatsappLink("Hello Chrisalis, I'd like to book a styling appointment.")}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md border border-brand bg-ivory/70 px-7 py-4 text-xs tracking-[0.25em] text-brand uppercase backdrop-blur transition hover:bg-brand hover:text-ivory"
          >
            Book an appointment
          </a>
        </div>
        </div>

        <div className="hero-out absolute bottom-[calc(7rem+0.5rem)] hidden md:block">
          <div className="hero-in flex flex-col items-center gap-2 text-[0.6rem] tracking-[0.3em] text-muted uppercase">
            Scroll
            <span className="h-8 w-px animate-pulse bg-gold" />
          </div>
        </div>
      </div>
    </section>
  );
}
