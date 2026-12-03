"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export type Look = { title: string; image: string; href: string };

/** Row of narrow numbered columns; the hovered/focused one widens to reveal the look. */
export function LookbookColumns({ looks }: { looks: Look[] }) {
  const [active, setActive] = useState(0);

  return (
    <div className="no-scrollbar -mx-5 flex gap-3 overflow-x-auto px-5 md:mx-0 md:h-[72vh] md:overflow-visible md:px-0">
      {looks.map((l, i) => {
        const on = i === active;
        return (
          <Link
            key={l.image}
            href={l.href}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            className={`group relative h-[60vh] w-[70vw] flex-none overflow-hidden rounded-lg transition-[flex-grow] duration-700 ease-[cubic-bezier(.7,0,.2,1)] md:h-auto md:w-auto md:min-w-0 md:flex-1 ${on ? "md:grow-[6]" : "md:grow"}`}
          >
            <Image src={l.image} alt={l.title} fill sizes="(min-width: 768px) 45vw, 70vw" className="object-cover object-top" />
            <div className={`absolute inset-0 bg-brand-deep transition-opacity duration-700 ${on ? "opacity-0" : "md:opacity-55"} opacity-0`} />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
            <span className={`absolute bottom-5 left-5 font-serif uppercase transition-all duration-700 text-ivory ${on ? "text-3xl md:text-4xl" : "text-3xl md:text-sm md:tracking-[0.2em]"}`}>
              <span className={on ? "" : "md:hidden"}>{l.title}</span>
              <span className={on ? "hidden" : "hidden md:inline"}>{String(i + 1).padStart(3, "0")}</span>
            </span>
          </Link>
        );
      })}
    </div>
  );
}
