import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { Badge } from "@/components/ui/badge";
import { CardImage } from "@/components/ui/card-image";
import { REALISATIONS } from "@/lib/demo-data";
import { IMAGES } from "@/lib/images";

export const metadata: Metadata = {
  title: "Réalisations",
  description: "Chantiers livrés et en cours — contexte, durée et avant/après de chaque projet Ébène.",
};

const IMAGE_PAR_SLUG: Record<string, string> = {
  "maison-florent-bouake": IMAGES.maisonBlancBrun,
  "villa-adjame": IMAGES.maisonDeuxEtages,
  "duplex-locatif-anyama": IMAGES.maisonBlancheModerne,
  "residence-yamoussoukro": IMAGES.chantier7,
  "maison-bingerville": IMAGES.chantier2,
  "maison-grand-bassam": IMAGES.maisonPiscineJardin,
};

export default function RealisationsPage() {
  return (
    <>
      <PageHero
        kicker="Réalisations"
        titre="Des chantiers livrés, des chantiers en cours"
        description="Chaque projet a son étude de cas : contexte, frise de chantier, avant/après et durée réelle. Données fictives, à titre de démonstration."
        image={IMAGES.maisonDusk2}
        imageAlt=""
      />
      <section className="mx-auto max-w-6xl px-6 py-16 sm:px-12">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {REALISATIONS.map((r) => (
            <Link
              key={r.slug}
              href={`/realisations/${r.slug}`}
              className="group flex flex-col gap-4 overflow-hidden rounded-2xl p-2 card-elevated"
            >
              <div className="relative">
                <CardImage src={IMAGE_PAR_SLUG[r.slug] ?? IMAGES.chantier1} ratio="aspect-[16/10]" className="rounded-lg" />
                <span className="absolute left-3 top-3 rounded-full bg-ebene/70 px-3 py-1 font-mono-plan text-[11px] uppercase tracking-widest text-aubier backdrop-blur-sm">
                  {r.ville}
                </span>
              </div>
              <div className="flex flex-col gap-3 px-2 pb-4">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="font-display text-xl group-hover:text-laterite">{r.titre}</h2>
                  <Badge tone={r.statut === "en-cours" ? "laterite" : "bleu"}>
                    {r.statut === "en-cours" ? "En cours" : "Livrée"}
                  </Badge>
                </div>
                <p className="text-sm text-beton">{r.resume}</p>
                <p className="font-mono-plan text-xs text-beton">
                  Durée {r.statut === "en-cours" ? "prévue" : "réelle"} ·{" "}
                  {r.statut === "en-cours" ? r.dureeMoisPrevue : r.dureeMoisReelle ?? r.dureeMoisPrevue} mois
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
