import Image from "next/image";
import { preload as preloadResource } from "react-dom";

type Props = {
  src: string;
  small?: string; // smaller file for screens up to 900px wide
  alt: string;
  preload?: boolean;
  className?: string;
};

const SMALL = "(max-width: 900px)";

// Pre-sized WebP files (see scripts/optimize-images.mjs) served as-is.
// A <picture> source swaps in the small file on phones and tablets.
// With `preload`, each screen size preloads only the file it will show.
export default function Pic({ src, small, alt, preload, className }: Props) {
  if (preload) {
    if (small) {
      preloadResource(small, { as: "image", media: SMALL, fetchPriority: "high" });
      preloadResource(src, { as: "image", media: "(min-width: 901px)", fetchPriority: "high" });
    } else {
      preloadResource(src, { as: "image", fetchPriority: "high" });
    }
  }
  const img = (
    <Image
      src={src}
      alt={alt}
      fill
      sizes="100vw"
      fetchPriority={preload ? "high" : undefined}
      loading={preload ? "eager" : "lazy"}
      className={className}
    />
  );
  if (!small) return img;
  return (
    <picture>
      <source media={SMALL} srcSet={small} />
      {img}
    </picture>
  );
}
