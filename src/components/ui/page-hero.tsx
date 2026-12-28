import type { ReactNode } from "react";

export function PageHero({
  kicker,
  titre,
  description,
  enfants,
  children,
}: {
  kicker: string;
  titre: string;
  description?: string;
  enfants?: ReactNode;
  children?: ReactNode;
}) {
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
