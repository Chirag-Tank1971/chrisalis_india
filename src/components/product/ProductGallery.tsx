"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/** Swipeable gallery with a dot pager and a fullscreen viewer. */
export function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const track = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => setIndex(Math.round(el.scrollLeft / el.clientWidth));
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  const go = (i: number) => track.current?.scrollTo({ left: i * track.current.clientWidth, behavior: "smooth" });

  if (!images.length) {
    return (
      <div className="jaali relative flex aspect-[3/4] items-center justify-center">
        <span className="font-serif text-2xl text-brand/60 italic">{name}</span>
      </div>
    );
  }

  return (
    <div className="relative bg-sand">
      <div ref={track} className="no-scrollbar flex aspect-[3/4] snap-x snap-mandatory overflow-x-auto" data-lenis-prevent>
        {images.map((src, i) => (
          <div key={src} className="relative h-full w-full flex-none snap-center">
            <Image src={src} alt={`${name}, view ${i + 1}`} fill preload={i === 0} sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover object-top" />
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        aria-label="View fullscreen"
        className="absolute top-4 right-4 flex h-12 w-12 items-center justify-center rounded-full bg-ivory/90 text-brand shadow transition hover:bg-ivory"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
        </svg>
      </button>

      {images.length > 1 && (
        <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2 rounded-full bg-ivory/90 px-3 py-2">
          {images.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => go(i)}
              aria-label={`Show image ${i + 1}`}
              aria-current={i === index}
              className={`h-1.5 rounded-full transition-all duration-500 ${i === index ? "w-6 bg-brand" : "w-1.5 bg-brand/30"}`}
            />
          ))}
        </div>
      )}

      <dialog
        ref={dialog}
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        className="m-auto h-[92vh] w-[min(92vw,70vh)] max-w-none bg-transparent p-0 backdrop:bg-brand-deep/90"
      >
        <div className="relative h-full w-full">
          <Image src={images[index] ?? images[0]} alt={`${name}, enlarged`} fill sizes="92vw" className="object-contain" />
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className="absolute top-3 right-3 rounded-full bg-ivory px-4 py-2 text-xs tracking-[0.2em] text-brand uppercase"
          >
            Close
          </button>
        </div>
      </dialog>
    </div>
  );
}
