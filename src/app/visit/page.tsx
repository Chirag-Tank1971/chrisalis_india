import type { Metadata } from "next";
import { OpenStatus } from "@/components/OpenStatus";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { CopyAddress, StoreMap } from "@/components/visit/StoreLocator";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = { title: "Visit the Store" };

const getting = [
  { label: "By car", text: "We're on Ajmer Road. Tap “Get directions” to open Google Maps." },
  { label: "By cab / auto", text: "Search “Chrisalis Jaipur” or copy our address for your driver." },
  { label: "Appointments", text: "Bridal and trousseau shopping is best by appointment — we'll keep a stylist free for you." },
];

export default function VisitPage() {
  return (
    <section className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-2 lg:px-8">
      <StoreMap />

      <div className="flex flex-col justify-center">
        <SplitReveal as="h1" className="font-serif text-6xl leading-none uppercase md:text-7xl">Come find us</SplitReveal>
        <p className="mt-6 max-w-md leading-relaxed text-muted">
          Our store on Ajmer Road brings India&apos;s finest labels under one roof, with stylists on hand to help you put the look together.
        </p>

        <OpenStatus showClock className="mt-8 text-xs tracking-[0.18em] text-brand uppercase" />
        <address className="mt-4 font-serif text-3xl leading-snug not-italic">
          {site.address.slice(0, 2).map((l) => <div key={l}>{l}</div>)}
        </address>
        <p className="mt-2 text-sm text-muted">{site.hours}</p>

        <div className="mt-8 flex flex-wrap items-center gap-6">
          <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="rounded-md border border-brand px-6 py-3 text-xs tracking-[0.2em] text-brand uppercase transition hover:bg-brand hover:text-ivory">
            Get directions ↗
          </a>
          <CopyAddress />
        </div>

        <dl className="mt-12 border-t border-brand/20">
          {getting.map((g) => (
            <div key={g.label} className="grid gap-2 border-b border-brand/20 py-6 sm:grid-cols-[9rem_1fr]">
              <dt className="text-xs tracking-[0.2em] uppercase">{g.label}</dt>
              <dd className="text-muted">
                {g.label === "Appointments" ? (
                  <>
                    {g.text}{" "}
                    <a href={whatsappLink("Hello Chrisalis, I'd like to book a styling appointment.")} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex rounded-full border border-brand/40 px-4 py-2 text-xs tracking-[0.15em] text-brand uppercase hover:bg-brand hover:text-ivory">
                      ○ Book on WhatsApp
                    </a>
                  </>
                ) : (
                  g.text
                )}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-8 space-y-1 text-sm">
          <p><a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:text-brand">{site.phone}</a></p>
          <p><a href={`mailto:${site.email}`} className="hover:text-brand">{site.email}</a></p>
        </div>
      </div>
    </section>
  );
}
