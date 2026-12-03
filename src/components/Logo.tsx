import Link from "next/link";
import type { CSSProperties } from "react";
import { site } from "@/lib/site";

const letters = ["C", "H", "R", "I", "S", "A", "L", "I", "S"];

/**
 * Vector rebuild of the official Chrisalis logo:
 * teal serif capitals, gold "R" whose leg flows into a tapered gold swash,
 * and gold dots floating above both I's.
 * TODO(client): replace with the official SVG if the brand can supply it.
 */
export function Wordmark({
  tone = "brand",
  className = "",
  style,
}: {
  tone?: "brand" | "light" | "texture";
  className?: string;
  style?: CSSProperties;
}) {
  const ink = tone === "light" ? "text-ivory" : tone === "texture" ? "text-transparent" : "text-brand";
  return (
    <span
      aria-hidden
      className={`wordmark relative inline-block font-serif leading-none font-semibold tracking-[0.012em] whitespace-nowrap ${ink} ${className}`}
      style={{ paddingTop: "0.12em", paddingBottom: "0.55em", ...style }}
    >
      {letters.map((l, i) => (
        <span key={i} className="relative inline-block">
          <span className={`wm-letter inline-block ${i === 2 ? "text-gold" : ""}`}>{l}</span>
          {l === "I" && (
            <span
              className="wm-dot absolute rounded-full bg-gold"
              style={{ left: "calc(50% - 0.101em)", top: "-0.13em", width: "0.19em", height: "0.19em" }}
            />
          )}
        </span>
      ))}
      <svg
        className="wm-swash absolute"
        style={{ left: "40.5%", width: "59%", top: "0.92em", height: "0.72em" }}
        viewBox="0 0 300 80"
        preserveAspectRatio="none"
      >
        <path
          fill="var(--gold)"
          d="M0 0 C 40 38, 110 70, 175 72 C 230 73, 272 52, 300 22 C 270 60, 230 80, 175 79 C 100 78, 30 44, 0 0 Z"
        />
      </svg>
    </span>
  );
}

export function Logo({ light = false, className = "" }: { light?: boolean; className?: string }) {
  return (
    <Link href="/" aria-label={`${site.fullName} home`} className={`inline-flex ${className}`}>
      <Wordmark tone={light ? "light" : "brand"} className="text-[1.75rem] md:text-[2.2rem]" />
    </Link>
  );
}
