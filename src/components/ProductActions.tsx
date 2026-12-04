"use client";

import { useState } from "react";
import { whatsappLink } from "@/lib/site";

type Props = { name: string; price: string; colours: string[]; sizes: string[]; swatchImages?: string[]; url: string };

export function ProductActions({ name, price, colours, sizes, swatchImages = [], url }: Props) {
  const [colour, setColour] = useState(colours[0]);
  const [size, setSize] = useState(sizes[0]);

  // The product link makes WhatsApp show a preview card with the product photo, name and price.
  const message = `Hello Chrisalis, I'm interested in the ${name} (${price}).\nColour: ${colour} · Size: ${size}\nIs it available?\n\n${url}`;
  const enquire = whatsappLink(message);

  return (
    <div className="space-y-8">
      <fieldset>
        <legend className="eyebrow mb-3">
          Colour · <span className="tracking-normal text-ink normal-case">{colour}</span>
        </legend>
        <div className="flex flex-wrap gap-3">
          {colours.map((c, i) => (
            <button
              key={c}
              type="button"
              aria-pressed={c === colour}
              onClick={() => setColour(c)}
              className={`flex flex-col items-center gap-2 rounded-md border p-2 text-xs transition ${c === colour ? "border-brand bg-brand/5" : "border-gold/30 hover:border-brand/60"}`}
            >
              <span
                className="block h-14 w-12 rounded-sm bg-sand bg-cover bg-top"
                style={swatchImages[i] ? { backgroundImage: `url(${swatchImages[i]})` } : undefined}
                aria-hidden
              />
              {c}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="eyebrow mb-3">Size</legend>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
          {sizes.map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={s === size}
              onClick={() => setSize(s)}
              className={`rounded-md px-3 py-3 text-sm transition ${s === size ? "bg-brand text-ivory" : "bg-sand hover:bg-gold/30"} ${sizes.length === 1 ? "col-span-full" : ""}`}
            >
              {s}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="flex flex-col gap-3">
        <a
          href={enquire}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between rounded-md bg-brand px-6 py-4 text-xs tracking-[0.25em] text-ivory uppercase transition hover:bg-brand-deep"
        >
          <span>Enquire on WhatsApp</span>
          <span>{price}</span>
        </a>
        <a
          href={whatsappLink(`Hello Chrisalis, I'd like to book a store appointment to see the ${name}.\n\n${url}`)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between rounded-md border border-brand px-6 py-4 text-xs tracking-[0.25em] text-brand uppercase transition hover:bg-brand hover:text-ivory"
        >
          <span>Book a store visit</span>
          <span>Personal styling</span>
        </a>
      </div>

      {/* Mobile sticky bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-gold/30 bg-ivory/95 p-3 backdrop-blur lg:hidden">
        <a href={enquire} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between rounded-md bg-brand px-5 py-4 text-xs tracking-[0.25em] text-ivory uppercase">
          <span>Enquire · {size}</span>
          <span>{price}</span>
        </a>
      </div>
    </div>
  );
}
