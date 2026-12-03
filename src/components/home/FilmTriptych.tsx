"use client";

import { useRef } from "react";
import { LazyVideo } from "@/components/motion/LazyVideo";
import { gsap, useGSAP } from "@/lib/gsap";

const clips = [
  { name: "mood-lounge", label: "Model lounging in sage satin against rust drapes" },
  { name: "mood-gold-full", label: "Model in gold lamé and an embroidered skirt" },
  { name: "mood-gold-seated", label: "Model seated beside pampas grass in gold" },
];

/**
 * Pinned film: a small framed clip opens up (clip-path) into a full-screen triptych of
 * three vertical films, then the title rises in.
 */
export function FilmTriptych() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        {
          desktop: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
          mobile: "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
        },
        (ctx) => {
          const { desktop } = ctx.conditions as { desktop: boolean };
          const start = desktop ? "inset(24% 37% 24% 37% round 20px)" : "inset(18% 14% 18% 14% round 20px)";
          gsap
            .timeline({ scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.8 } })
            .fromTo(".film-frame", { clipPath: start }, { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "power2.inOut", duration: 1 })
            .from(".film-vid", { scale: 1.3, ease: "power2.out", duration: 1 }, 0)
            .from(".film-copy > *", { autoAlpha: 0, y: 40, stagger: 0.08, duration: 0.4 }, 0.75)
            .to(".film-intro", { autoAlpha: 0, duration: 0.2 }, 0);
        },
      );
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative h-[260vh] bg-ivory">
      <div className="sticky top-0 h-svh overflow-hidden">
        <p className="film-intro absolute inset-x-0 top-[12%] z-10 text-center font-serif text-2xl text-brand italic md:text-3xl">
          Scroll to open the mood film
        </p>
        <div className="film-frame absolute inset-0 grid grid-cols-1 gap-2 bg-brand-deep md:grid-cols-3">
          {clips.map((c, i) => (
            <div key={c.name} className={`relative overflow-hidden ${i === 1 ? "" : "hidden md:block"}`}>
              <LazyVideo src={`/video/${c.name}.mp4`} poster={`/video/${c.name}.jpg`} label={c.label} className="film-vid absolute inset-0 h-full w-full object-cover" />
            </div>
          ))}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-deep/85 via-transparent to-brand-deep/30" />
          <div className="film-copy absolute inset-x-0 bottom-[10%] px-6 text-center text-ivory">
            <p className="eyebrow">The mood of the season</p>
            <h2 className="mt-4 font-serif text-5xl leading-tight md:text-7xl">
              Molten gold, <em className="text-gold">rust &amp; zari</em>
            </h2>
            <p className="mx-auto mt-4 max-w-md text-sm text-ivory/75">
              Metallics, satin and hand embroidery — the textures we&apos;re loving this season.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
