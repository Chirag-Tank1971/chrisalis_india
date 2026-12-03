import Link from "next/link";

export default function NotFound() {
  return (
    <section className="jaali py-32 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 font-serif text-5xl">This piece has found a new home</h1>
      <p className="mt-4 text-muted">The page you were looking for isn&apos;t here.</p>
      <Link href="/shop" className="mt-10 inline-block bg-brand px-8 py-4 text-xs tracking-[0.3em] text-ivory uppercase">
        Continue shopping
      </Link>
    </section>
  );
}
