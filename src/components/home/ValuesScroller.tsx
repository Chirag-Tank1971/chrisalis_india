"use client";

import { useRef, useState } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { JaaliMotif, LotusMotif, MandalaMotif, PaisleyMotif } from "./Motifs";

const words = ["Curated", "Crafted", "Couture", "Celebration", "Jaipur"];

/** Pinned list of values; the active word darkens as you scroll while gold motifs draw themselves. */
export function ValuesScroller() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          ".motif-line",
          { drawSVG: "0%" },
          {
            drawSVG: "100%",
            ease: "none",
            stagger: 0.03,
            scrollTrigger: {
              trigger: root.current,
              start: "top top",
              end: "bottom bottom",
              scrub: true,
              onUpdate: (self) => setActive(Math.min(words.length - 1, Math.floor(self.progress * words.length))),
            },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative h-[320vh]">
      <div className="sticky top-0 flex h-svh items-center overflow-hidden">
        <LotusMotif className="absolute top-[14%] left-[6%] w-28 md:w-44" />
        <JaaliMotif className="absolute top-[12%] right-[7%] w-24 md:w-36" />
        <PaisleyMotif className="absolute bottom-[10%] left-[9%] w-24 md:w-32" />
        <MandalaMotif className="absolute right-[6%] bottom-[10%] w-28 md:w-40" />

        <p className="absolute top-1/2 left-[6%] hidden max-w-[12rem] -translate-y-1/2 text-xs tracking-[0.25em] text-brand uppercase lg:block">
          What we&apos;re built on
        </p>
        <p className="absolute top-1/2 right-[6%] hidden max-w-[13rem] -translate-y-1/2 text-right text-xs tracking-[0.25em] text-brand uppercase lg:block">
          Nearly two decades in the Pink City
        </p>

        <ul className="mx-auto text-center font-serif leading-[1.05]">
          {words.map((w, i) => (
            <li
              key={w}
              className={`text-[13vw] transition-all duration-500 md:text-[7.5vw] ${i === active ? "text-ink" : "text-ink/12"} ${i === active ? "italic" : ""}`}
            >
              {w}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
