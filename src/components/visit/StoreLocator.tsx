"use client";

import Image from "next/image";
import { useState } from "react";
import { site } from "@/lib/site";

/** Illustrative brand-styled map (not to scale) with a Map / Storefront toggle. */
export function StoreMap() {
  const [view, setView] = useState<"map" | "store">("map");

  return (
    <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-sand md:aspect-auto md:h-full md:min-h-[560px]">
      {view === "map" ? (
        <svg viewBox="0 0 400 500" className="absolute inset-0 h-full w-full" role="img" aria-label="Illustrative map showing Chrisalis on Ajmer Road, Jaipur">
          <defs>
            <pattern id="dots" width="10" height="10" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.2" fill="var(--brand)" opacity="0.25" />
            </pattern>
            <pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="8" stroke="var(--brand)" strokeWidth="1" opacity="0.18" />
            </pattern>
          </defs>
          <rect width="400" height="500" fill="var(--sand)" />
          <path d="M20 40 L120 30 L140 120 L40 140 Z" fill="url(#dots)" />
          <path d="M260 360 L380 340 L390 470 L250 480 Z" fill="url(#hatch)" />
          <path d="M290 40 L380 60 L370 150 L300 130 Z" fill="url(#dots)" />
          {/* minor streets */}
          <g stroke="var(--brand)" strokeOpacity="0.25" strokeWidth="1.2" fill="none">
            <path d="M0 210 C 120 200, 200 230, 400 215" />
            <path d="M80 0 C 95 150, 70 330, 110 500" />
            <path d="M310 0 C 300 160, 330 330, 300 500" />
            <path d="M0 380 C 140 360, 260 400, 400 390" />
            <path d="M160 0 L 190 180" />
            <path d="M220 330 L 260 500" />
          </g>
          {/* Ajmer Road */}
          <path id="ajmer" d="M-10 470 C 120 380, 220 300, 410 150" stroke="var(--brand)" strokeWidth="5" fill="none" strokeLinecap="round" />
          <text fontSize="11" letterSpacing="4" fill="var(--brand)" fontFamily="var(--font-jost)">
            <textPath href="#ajmer" startOffset="8%">AJMER ROAD</textPath>
          </text>
          {/* pin */}
          <g transform="translate(222 292)">
            <circle r="22" fill="var(--gold)" opacity="0.25">
              <animate attributeName="r" values="12;26;12" dur="2.4s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.45;0;0.45" dur="2.4s" repeatCount="indefinite" />
            </circle>
            <circle r="10" fill="var(--brand)" stroke="var(--ivory)" strokeWidth="3" />
            <text x="18" y="5" fontSize="18" fill="var(--brand)" fontFamily="var(--font-cormorant)" fontStyle="italic">Chrisalis</text>
          </g>
          <text x="16" y="488" fontSize="9" fill="var(--brand)" opacity="0.6" fontFamily="var(--font-jost)">Illustrative map — not to scale</text>
        </svg>
      ) : (
        <Image src="/home/store-interior.webp" alt="Inside the Chrisalis store" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
      )}

      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 rounded-full border border-brand/20 bg-ivory p-1 text-xs tracking-[0.18em] uppercase">
        {(["map", "store"] as const).map((v) => (
          <button
            key={v}
            type="button"
            aria-pressed={view === v}
            onClick={() => setView(v)}
            className={`rounded-full px-4 py-2 transition ${view === v ? "bg-brand text-ivory" : "text-brand"}`}
          >
            {v === "map" ? "Map" : "Storefront"}
          </button>
        ))}
      </div>
    </div>
  );
}

export function CopyAddress() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`Chrisalis, ${site.address.join(", ")}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable — ignore */
    }
  };
  return (
    <button type="button" onClick={copy} className="border-b border-brand pb-1 text-xs tracking-[0.2em] text-brand uppercase">
      {copied ? "Copied ✓" : "Copy address →"}
    </button>
  );
}
