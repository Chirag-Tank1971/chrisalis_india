import { SplitReveal } from "./motion/SplitReveal";

export function PageHeader({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <section className="jaali border-b border-gold/25 py-20 text-center">
      <div className="mx-auto max-w-3xl px-5">
        <p className="eyebrow">{eyebrow}</p>
        <SplitReveal as="h1" className="mt-4 font-serif text-5xl md:text-7xl">{title}</SplitReveal>
        {intro && <p className="mt-5 leading-relaxed text-muted">{intro}</p>}
      </div>
    </section>
  );
}
