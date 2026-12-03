"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import type { Review } from "@/lib/reviews";

// Scatter layout: [left %, top %, rotation deg, parallax speed]
const spots: [number, number, number, number][] = [
  [4, 4, -4, 0.6],
  [62, 14, 3, 1.1],
  [28, 34, -2, 0.8],
  [68, 48, -5, 1.3],
  [6, 62, 4, 1],
  [40, 76, -3, 0.7],
];

/** Reviews on tilted paper cards drifting at different speeds over a giant italic word. */
export function ReviewsLove({ reviews }: { reviews: Review[] }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`(min-width: 768px) and ${MOTION_OK}`, () => {
        gsap.utils.toArray<HTMLElement>(".review-card").forEach((card) => {
          const speed = Number(card.dataset.speed ?? 1);
          gsap.fromTo(card, { y: 140 * speed }, { y: -140 * speed, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
        });
        gsap.fromTo(".love-word", { yPercent: 20 }, { yPercent: -20, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative overflow-hidden py-24">
      {/* column guides */}
      <div className="pointer-events-none absolute inset-0 mx-auto hidden max-w-7xl grid-cols-4 md:grid" aria-hidden>
        {[0, 1, 2, 3].map((i) => <div key={i} className="border-l border-brand/10 last:border-r" />)}
      </div>

      <div className="relative mx-auto max-w-7xl px-5 md:flex md:min-h-[150vh] md:flex-col md:justify-center lg:px-8">
        <p className="eyebrow text-center">Kind words</p>
        <div className="love-word pointer-events-none mt-6 text-center font-serif leading-[0.82] text-brand/90 italic" aria-hidden>
          <span className="block text-[22vw]">Loved</span>
          <span className="block text-[14vw] text-gold">in Jaipur</span>
        </div>

        {/* Desktop: scattered cards over the word. Mobile: simple stack. */}
        <div className="relative mt-10 grid gap-6 md:absolute md:inset-0 md:mt-0 md:block">
          {reviews.map((r, i) => {
            const [left, top, rot, speed] = spots[i % spots.length];
            return (
              <figure
                key={i}
                data-speed={speed}
                className="review-card rounded-md bg-[#dfe5df] p-2 shadow-[0_24px_50px_-20px_rgba(18,54,64,0.45)] md:absolute md:w-[30%] lg:w-[26%]"
                style={{ left: `${left}%`, top: `${top}%`, rotate: `${rot}deg` }}
              >
                <div className="rounded-[3px] border border-brand/30 p-5">
                  <div className="flex items-start justify-between">
                    <span className="font-serif text-4xl leading-none text-[#b4566a]">“</span>
                    <span className="font-serif text-sm text-brand/60 italic">Nº {String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <blockquote className={`mt-2 font-serif text-lg leading-snug ${r.placeholder ? "text-ink/45 italic" : "text-ink"}`}>{r.text}</blockquote>
                  <figcaption className="mt-5 flex items-center justify-between border-t border-brand/25 pt-3">
                    <span className="font-serif text-xl">{r.name}</span>
                    <span className="text-xs text-brand/70">{r.placeholder ? "Placeholder" : r.source}</span>
                  </figcaption>
                </div>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
