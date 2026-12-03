import Image from "next/image";

type Props = {
  src?: string;
  alt: string;
  label?: string;
  sizes?: string;
  preload?: boolean;
  dark?: boolean;
  className?: string;
};

/**
 * Fills its (relatively positioned) parent with an image, or with a
 * jaali-pattern placeholder when no image has been supplied yet.
 */
export function Artwork({ src, alt, label, sizes = "(min-width: 1024px) 25vw, 50vw", preload, dark, className = "" }: Props) {
  if (src) {
    return <Image src={src} alt={alt} fill sizes={sizes} preload={preload} className={`object-cover ${className}`} />;
  }
  return (
    <div role="img" aria-label={alt} className={`absolute inset-0 flex items-center justify-center ${dark ? "jaali-dark" : "jaali"} ${className}`}>
      {label && (
        <span className={`px-4 text-center font-serif text-xl italic ${dark ? "text-gold/80" : "text-brand/60"}`}>{label}</span>
      )}
    </div>
  );
}
