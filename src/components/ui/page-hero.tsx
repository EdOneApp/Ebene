import type { ReactNode } from "react";
import { img } from "@/lib/images";

type PageHeroProps = {
  kicker: string;
  titre: string;
  description?: string;
  enfants?: ReactNode;
  children?: ReactNode;
  /** URL issue de `@/lib/images` (IMAGES.xxx) pour un en-tête plein cadre. */
  image?: string;
  imageAlt?: string;
};

export function PageHero({ kicker, titre, description, enfants, children, image, imageAlt = "" }: PageHeroProps) {
  if (image) {
    return (
      <section className="relative flex min-h-[64vh] items-end overflow-hidden border-b border-ebene/10 sm:min-h-[72vh]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={img(image, 1800)}
          alt={imageAlt}
          className="absolute inset-0 h-full w-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ebene via-ebene/75 to-ebene/10" />
        <div className="relative w-full px-6 pb-14 pt-32 sm:px-12 sm:pb-20">
          <div className="mx-auto max-w-5xl">
            <p className="font-mono-plan text-xs uppercase tracking-widest text-sable">{kicker}</p>
            <h1 className="mt-4 font-display text-4xl leading-[1.05] text-aubier sm:text-6xl">{titre}</h1>
            {description && <p className="mt-5 max-w-2xl text-base text-aubier/85 sm:text-lg">{description}</p>}
            {enfants}
            {children}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="border-b border-ebene/10 bg-aubier px-6 pb-14 pt-32 sm:px-12">
      <div className="mx-auto max-w-5xl">
        <p className="font-mono-plan text-xs uppercase tracking-widest text-laterite">{kicker}</p>
        <h1 className="mt-4 font-display text-4xl leading-[1.05] sm:text-6xl">{titre}</h1>
        {description && <p className="mt-5 max-w-2xl text-base text-beton sm:text-lg">{description}</p>}
        {enfants}
        {children}
      </div>
    </section>
  );
}
