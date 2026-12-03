"use client";

import { useEffect, useState } from "react";
import { whatsappLink } from "@/lib/site";

/** Sticky "Book a styling appointment" pill — appears after the first screen, hides over the footer. */
export function FloatingCTA() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    let footerVisible = false;
    const footer = document.getElementById("site-footer");
    const io = footer
      ? new IntersectionObserver(([e]) => {
          footerVisible = e.isIntersecting;
          update();
        })
      : null;
    if (footer && io) io.observe(footer);

    function update() {
      const pageOptsOut = !!document.querySelector("[data-hide-cta]");
      setShow(window.scrollY > window.innerHeight * 0.7 && !footerVisible && !pageOptsOut);
    }
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      io?.disconnect();
    };
  }, []);

  return (
    <a
      href={whatsappLink("Hello Chrisalis, I'd like to book a styling appointment.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-hidden={!show}
      tabIndex={show ? 0 : -1}
      className={`fixed bottom-5 left-1/2 z-30 -translate-x-1/2 rounded-md bg-brand p-1 shadow-[0_12px_40px_-12px_rgba(18,54,64,0.6)] transition-all duration-500 ease-[cubic-bezier(.7,0,.2,1)] ${show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-24 opacity-0"}`}
    >
      <span className="flex items-center gap-4 rounded-[4px] border border-gold/50 px-6 py-3 font-serif text-lg whitespace-nowrap text-ivory md:text-xl">
        <span className="h-2 w-2 rounded-full border border-gold" aria-hidden />
        Book a styling appointment
        <span className="h-2 w-2 rounded-full border border-gold" aria-hidden />
      </span>
    </a>
  );
}
