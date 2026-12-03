import Image from "next/image";
import Link from "next/link";
import { Artwork } from "./Artwork";
import { formatINR, getCategory, getDesigner, type Product } from "@/lib/catalog";

export function ProductCard({ product }: { product: Product }) {
  const kicker = getDesigner(product.designer)?.name ?? getCategory(product.category)?.name;
  return (
    <Link href={`/product/${product.slug}`} className="group block">
      <div className="relative aspect-[3/4] overflow-hidden bg-sand">
        <Artwork
          src={product.images[0]}
          alt={product.name}
          label={product.name}
          className="object-top transition duration-700 group-hover:scale-105"
        />
        {product.images[1] && (
          <Image
            src={product.images[1]}
            alt=""
            fill
            sizes="(min-width: 1024px) 25vw, 50vw"
            className="object-cover object-top opacity-0 transition duration-700 group-hover:scale-105 group-hover:opacity-100"
          />
        )}
        {product.isNew && (
          <span className="absolute top-3 left-3 bg-ivory px-2 py-1 text-[0.62rem] tracking-[0.25em] text-brand uppercase">New</span>
        )}
      </div>
      <div className="mt-4 space-y-1">
        <p className="text-[0.68rem] tracking-[0.25em] text-gold uppercase">{kicker}</p>
        <h3 className="font-serif text-xl leading-snug group-hover:text-brand">{product.name}</h3>
        <p className="text-sm text-muted">{formatINR(product.price)}</p>
      </div>
    </Link>
  );
}
