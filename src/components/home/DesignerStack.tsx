"use client";

import Image from "next/image";
import { useRef } from "react";
import type { Designer } from "@/lib/catalog";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

const palettes = [
  { bg: "bg-brand", name: "text-ivory", faint: "text-ivory/45", meta: "text-ivory/80" },
  { bg: "bg-[#8a3b2e]", name: "text-[#f6dcc9]", faint: "text-[#f6dcc9]/50", meta: "text-[#f6dcc9]/85" },
  { bg: "bg-sand", name: "text-brand", faint: "text-brand/40", meta: "text-brand/80" },
  { bg: "bg-brand-deep", name: "text-gold", faint: "text-gold/45", meta: "text-ivory/75" },
];

/** Full-width designer cards that pin and stack — each one slides over the last, which recedes. */
export function DesignerStack({ designers }: { designers: Designer[] }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const cards = gsap.utils.toArray<HTMLElement>(".stack-card");
        cards.forEach((card, i) => {
          const next = cards[i + 1];
          if (!next) return;
          gsap.to(card.querySelector(".stack-inner"), {
            scale: 0.9,
            filter: "brightness(0.65)",
            ease: "none",
            scrollTrigger: { trigger: next, start: "top bottom", end: "top 20%", scrub: true },
          });
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className="relative px-3 md:px-5">
      {designers.map((d, i) => {
        const p = palettes[i % palettes.length];
        const [first, ...rest] = d.name.split(" ");
        return (
          <article key={d.slug} className="stack-card sticky mb-6" style={{ top: `calc(5.5rem + ${i * 14}px)` }}>
            <div className={`stack-inner relative min-h-[82svh] origin-top overflow-hidden rounded-2xl ${p.bg}`}>
              <div className={`flex justify-between px-6 pt-6 text-[0.7rem] tracking-[0.22em] uppercase md:px-10 md:pt-8 ${p.meta}`}>
                <span>Designer showcase</span>
                <span>× Chrisalis</span>
              </div>
              <p className={`mt-8 px-6 text-center font-serif text-xl italic md:text-2xl ${p.meta}`}>{d.note}</p>

              <h3 className="relative z-0 mt-6 px-4 text-center font-serif text-[13vw] leading-[0.88] uppercase md:text-[9vw]">
                <span className={p.faint}>{first}</span> <span className={p.name}>{rest.join(" ")}</span>
              </h3>

              {d.image ? (
                <div className="relative z-10 mx-auto -mt-[4vw] aspect-[4/5] w-[62%] max-w-sm overflow-hidden rounded-xl shadow-2xl md:w-[26%]">
                  <Image src={d.image} alt={`${d.name} showcase at Chrisalis`} fill sizes="(min-width: 768px) 26vw, 62vw" className="object-cover" />
                </div>
              ) : (
                <div className="jaali relative z-10 mx-auto -mt-[4vw] flex aspect-[4/5] w-[62%] max-w-sm items-center justify-center rounded-xl md:w-[26%]">
                  <span className="font-serif text-2xl text-brand italic">{d.name}</span>
                </div>
              )}
              <div className="h-10" />
            </div>
          </article>
        );
      })}
    </div>
  );
}
