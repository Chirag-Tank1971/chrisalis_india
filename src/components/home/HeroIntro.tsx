"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { site } from "@/lib/site";
import { Wordmark } from "@/components/Logo";


/**
 * Full-screen CHRiSALiS wordmark. Letters rise in and the gold swash draws itself;
 * scrolling shrinks the wordmark into the header logo position.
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

        gsap
          .timeline({ defaults: { ease: "power4.out" } })
          .from(".hero-mark .wm-letter", { yPercent: 45, autoAlpha: 0, duration: 1.3, stagger: 0.07 })
          .fromTo(
            ".hero-mark .wm-swash",
            { clipPath: "inset(0% 100% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "power2.inOut" },
            "-=0.9",
          )
          .from(".hero-mark .wm-dot", { scale: 0, y: -30, duration: 0.8, stagger: 0.15, ease: "back.out(3)" }, "-=0.6")
          .from(".hero-fade", { autoAlpha: 0, y: 18, duration: 1, stagger: 0.12 }, "-=1");

        gsap
          .timeline({
            scrollTrigger: {
              trigger: root.current,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.25,
              invalidateOnRefresh: true,
              // keep the header pinned in place for the whole intro so the logo has somewhere to land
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
          })
          .to(".hero-fade", { autoAlpha: 0, y: -30, duration: 0.25 }, 0)
          .to(
            mark,
            {
              scale: () => logo().width / mark.offsetWidth,
              // sticky stage sits at top:0 while pinned, so offsetTop is the mark's viewport position
              y: () => logo().top + logo().height / 2 - (mark.offsetTop + mark.offsetHeight / 2),
              ease: "power2.inOut",
              duration: 0.72,
            },
            0,
          )
          // land, crossfade with the header logo, and be gone well before the stage unpins
          .to(mark, { autoAlpha: 0, duration: 0.1, ease: "none" }, 0.73)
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
    <section ref={root} className="jaali relative h-[190vh]" aria-label="Chrisalis">
      <div className="pointer-events-none sticky top-0 z-50 flex h-svh flex-col items-center justify-center overflow-hidden">
        <p className="hero-fade eyebrow mb-6">Multi-designer store · {site.city}</p>

        <Wordmark className="hero-mark text-[15vw] will-change-transform" />

        <p className="hero-fade mt-2 max-w-md px-6 text-center font-serif text-xl text-muted italic md:text-2xl">
          {site.tagline}
        </p>
        <div className="hero-fade absolute bottom-8 flex flex-col items-center gap-2 text-[0.65rem] tracking-[0.3em] text-muted uppercase">
          Scroll
          <span className="h-10 w-px animate-pulse bg-gold" />
        </div>
      </div>
    </section>
  );
}
