import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PageHeader } from "@/components/PageHeader";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Our Story" };

// TODO(client): confirm founder story and milestones.
const milestones = [
  { year: "2005", text: "Chrisalis opens in Jaipur as one of the city's first multi-designer stores." },
  { year: "Showcases", text: "Hosting labels like Shivan & Narresh, Shantanu & Nikhil and House of Ksara in Jaipur." },
  { year: "Today", text: "Our Ajmer Road store — festive, trousseau, everyday wear and accessories under one roof." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow={`Since ${site.since}`} title="Our Story" intro="A chrysalis is where something beautiful takes shape. That idea has guided our store from the very first day." />

      <section className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 md:grid-cols-2 lg:px-8">
        <div className="relative aspect-[3/2]">
          <Image src="/home/store-interior.webp" alt="Inside the Chrisalis store, Jaipur" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        </div>
        <div className="space-y-5 leading-relaxed text-muted">
          <h2 className="font-serif text-4xl text-ink">Curated with care, in the Pink City</h2>
          <p>
            Chrisalis began in {site.since} with a simple belief — that the best of Indian design deserves a home where it can be seen,
            touched and tried on. Today we are one of Jaipur&apos;s most loved multi-designer stores.
          </p>
          <p>
            Our buyers travel across the country to find labels that respect craft: zardozi and gota patti, Banarasi and Chanderi weaves,
            chikankari, block prints and fine kundan. Each piece earns its place on our rails.
          </p>
          <p>
            Whether it&apos;s a bridal trousseau or a single kurta, our stylists will help you find something that feels like you.
          </p>
        </div>
      </section>

      <section className="jaali-dark py-20 text-ivory">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-3 lg:px-8">
          {milestones.map((m) => (
            <div key={m.year} className="border-t border-gold/40 pt-6">
              <p className="font-serif text-5xl text-gold">{m.year}</p>
              <p className="mt-3 text-ivory/80">{m.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-24 text-center">
        <h2 className="font-serif text-4xl">Come and see us in Jaipur</h2>
        <Link href="/visit" className="mt-8 inline-block bg-brand px-8 py-4 text-xs tracking-[0.3em] text-ivory uppercase hover:bg-brand-deep">
          Plan your visit
        </Link>
      </section>
    </>
  );
}
