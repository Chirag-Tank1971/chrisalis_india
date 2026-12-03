"use client";

import { useRef, type PointerEvent } from "react";
import { LazyVideo } from "@/components/motion/LazyVideo";

const reels = [
  { name: "mood-gold-portrait", title: "Molten metallics", bubble: "Gold lamé, layered with oxidised silver" },
  { name: "mood-sage-satin", title: "Sage satin", bubble: "Soft satin and stacked brass bangles" },
  { name: "mood-gold-high", title: "Rust & zari", bubble: "Hand-embroidered rust with a gold shirt" },
  { name: "mood-sage-recline", title: "Easy elegance", bubble: "Statement collar necklace, relaxed silhouette" },
  { name: "mood-gold-full", title: "Indo-western ease", bubble: "Metallic shirt over an embroidered skirt" },
];

/** Horizontal, draggable carousel of vertical mood films with glass caption bubbles. */
export function ReelsCarousel() {
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !track.current) return;
    drag.current = { x: e.clientX, left: track.current.scrollLeft, moved: false };
    track.current.style.scrollSnapType = "none";
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!drag.current || !track.current) return;
    const dx = e.clientX - drag.current.x;
    if (Math.abs(dx) > 4) drag.current.moved = true;
    track.current.scrollLeft = drag.current.left - dx;
  };
  const onUp = () => {
    if (track.current) track.current.style.scrollSnapType = "";
    drag.current = null;
  };
  const step = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("figure");
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 300) + 20), behavior: "smooth" });
  };

  return (
    <div>
      <div className="mx-auto mb-10 flex max-w-7xl flex-wrap items-end justify-between gap-6 px-5 lg:px-8">
        <div>
          <p className="eyebrow">Mood films</p>
          <h2 className="mt-3 font-serif text-4xl md:text-5xl">Textures of the season</h2>
        </div>
        <div className="flex gap-2">
          {([-1, 1] as const).map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => step(d)}
              aria-label={d === -1 ? "Previous film" : "Next film"}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-brand/40 text-brand transition hover:bg-brand hover:text-ivory"
            >
              {d === -1 ? "←" : "→"}
            </button>
          ))}
        </div>
      </div>

      <div
        ref={track}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerLeave={onUp}
        className="no-scrollbar flex cursor-grab snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 select-none active:cursor-grabbing lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))]"
      >
        {reels.map((r) => (
          <figure key={r.name} className="w-[72vw] flex-none snap-start sm:w-[300px]">
            <div className="relative aspect-[9/16] overflow-hidden rounded-xl bg-brand-deep">
              <LazyVideo src={`/video/${r.name}.mp4`} poster={`/video/${r.name}.jpg`} label={r.bubble} className="pointer-events-none absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-x-3 bottom-3 flex items-center gap-3 rounded-full border border-white/25 bg-white/15 px-4 py-2.5 text-xs leading-snug text-white backdrop-blur-md">
                <span className="flex h-6 w-6 flex-none items-center justify-center rounded-full bg-white/25 text-[0.6rem]" aria-hidden>▶</span>
                {r.bubble}
              </div>
            </div>
            <figcaption className="mt-4 text-[0.7rem] tracking-[0.25em] uppercase">{r.title}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
