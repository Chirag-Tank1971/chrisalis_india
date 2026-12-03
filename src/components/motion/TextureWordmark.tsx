"use client";

import { useRef } from "react";
import { Wordmark } from "@/components/Logo";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

/** Giant logo wordmark filled with campaign photography (background-clip: text); the image drifts on scroll. */
export function TextureWordmark({ image }: { image: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          ".wordmark",
          { backgroundPosition: "50% 0%" },
          { backgroundPosition: "50% 100%", ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } },
        );
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="flex justify-center select-none">
      <Wordmark
        tone="texture"
        className="bg-clip-text text-[18vw]"
        style={{ backgroundImage: `url(${image})`, backgroundSize: "cover", backgroundPosition: "50% 0%" }}
      />
    </div>
  );
}
