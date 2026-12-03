import type { Metadata } from "next";
import Link from "next/link";
import { DesignerStack } from "@/components/home/DesignerStack";
import { PageHeader } from "@/components/PageHeader";
import { designers } from "@/lib/catalog";

export const metadata: Metadata = { title: "Designers & Showcases" };

export default function DesignersPage() {
  return (
    <>
      <PageHeader
        eyebrow="Under One Roof"
        title="Designers & Showcases"
        intro="Chrisalis brings India's most celebrated labels to Jaipur — through our curated rails and exclusive in-store showcases and pop-ups."
      />
      <div className="py-16">
        <DesignerStack designers={designers} />
      </div>
      <section className="jaali-dark py-16 text-center text-ivory">
        <p className="eyebrow">For designers</p>
        <h2 className="mt-3 font-serif text-4xl">Host a showcase at Chrisalis</h2>
        <p className="mx-auto mt-4 max-w-xl text-ivory/75">We partner with labels from across India for curated pop-ups in Jaipur.</p>
        <Link href="/visit" className="mt-8 inline-block border border-gold px-8 py-4 text-xs tracking-[0.3em] text-gold uppercase transition hover:bg-gold hover:text-brand-deep">
          Get in touch
        </Link>
      </section>
    </>
  );
}
