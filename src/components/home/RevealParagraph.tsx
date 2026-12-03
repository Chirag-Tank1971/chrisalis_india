"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

export type Segment = string | { img: string; alt: string };

/** Large paragraph whose words light up from faint to ink as you scroll, with inline image "pills". */
export function RevealParagraph({ segments, className = "" }: { segments: Segment[]; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          ".rp-word",
          { opacity: 0.14 },
          { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: ref.current, start: "top 78%", end: "bottom 50%", scrub: true } },
        );
        gsap.from(".rp-pill", {
          scale: 0,
          stagger: 0.2,
          ease: "back.out(2)",
          scrollTrigger: { trigger: ref.current, start: "top 70%", end: "bottom 55%", scrub: true },
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <p ref={ref} className={className}>
      {segments.map((s, i) =>
        typeof s === "string" ? (
          s.split(" ").filter(Boolean).map((w, j) => (
            <span key={`${i}-${j}`} className="rp-word">{w} </span>
          ))
        ) : (
          <span key={i} className="rp-word inline-block">
            <span
              role="img"
              aria-label={s.alt}
              className="rp-pill mx-1 inline-block h-[0.82em] w-[1.7em] rounded-full bg-cover bg-center align-[-0.08em]"
              style={{ backgroundImage: `url(${s.img})` }}
            />{" "}
          </span>
        ),
      )}
    </p>
  );
}
