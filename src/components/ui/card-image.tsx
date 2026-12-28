import { img } from "@/lib/images";
import { cn } from "@/lib/utils";

/** Visuel photographique en tête de carte (modèle, réalisation, terrain, article). */
export function CardImage({
  src,
  alt = "",
  className,
  ratio = "aspect-[4/3]",
}: {
  src: string;
  alt?: string;
  className?: string;
  ratio?: string;
}) {
  return (
    <div className={cn(ratio, "relative overflow-hidden rounded-xl bg-ebene", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={img(src, 760)}
        alt={alt}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
      />
    </div>
  );
}
