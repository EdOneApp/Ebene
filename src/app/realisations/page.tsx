import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { Badge } from "@/components/ui/badge";
import { REALISATIONS } from "@/lib/demo-data";

export const metadata: Metadata = {
  title: "Réalisations",
  description: "Chantiers livrés et en cours — contexte, durée et avant/après de chaque projet Ébène.",
};

export default function RealisationsPage() {
  return (
    <>
      <PageHero
        kicker="Réalisations"
        titre="Des chantiers livrés, des chantiers en cours"
        description="Chaque projet a son étude de cas : contexte, frise de chantier, avant/après et durée réelle. Données fictives, à titre de démonstration."
      />
      <section className="mx-auto max-w-6xl px-6 py-16 sm:px-12">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {REALISATIONS.map((r) => (
            <Link
              key={r.slug}
              href={`/realisations/${r.slug}`}
              className="group flex flex-col gap-4 overflow-hidden rounded-2xl border border-ebene/10 transition-colors hover:border-laterite/50"
            >
              <div className="flex aspect-[16/10] flex-col items-center justify-center gap-2 bg-gradient-to-br from-ebene via-ebene to-bleu-plan/40 text-aubier">
                <span className="font-mono-plan text-[11px] uppercase tracking-widest text-sable/80">{r.ville}</span>
                <span className="font-display text-xl">{r.titre}</span>
              </div>
              <div className="flex flex-col gap-3 px-1 pb-5">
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
