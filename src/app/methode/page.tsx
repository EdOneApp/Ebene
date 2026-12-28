import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { CONSTRUCTION_STAGES } from "@/lib/types";
import { IMAGES } from "@/lib/images";

export const metadata: Metadata = {
  title: "Méthode",
  description: "Les onze étapes d'un chantier Ébène, et qui fait quoi à chaque étape.",
};

const QUI_FAIT_QUOI: Record<string, string> = {
  terrain: "Équipe foncière Ébène, en lien avec un notaire.",
  etudes: "Architecte partenaire, avec le client pour les arbitrages.",
  preparation: "Chef de chantier et équipe de terrassement.",
  "gros-oeuvre": "Chef de chantier et maçons.",
  toiture: "Charpentier et couvreur.",
  menuiseries: "Menuisier et métallier.",
  reseaux: "Électricien et plombier.",
  revetements: "Carreleur et peintre, choix validés par le client.",
  equipements: "Équipe équipements : cuisine, sanitaires, luminaires.",
  exterieurs: "Paysagiste et équipe extérieurs.",
  reception: "Client et chef de chantier, ensemble.",
};

export default function MethodePage() {
  return (
    <>
      <PageHero
        kicker="Méthode"
        titre="Onze étapes, un seul fil"
        description="Le même découpage sert au devis, au budget, au planning et au journal de chantier. Voici les étapes, et qui s'en occupe."
        image={IMAGES.chantier1}
      />

      <section className="mx-auto max-w-5xl px-6 py-16 sm:px-12">
        <ol className="flex flex-col gap-4">
          {CONSTRUCTION_STAGES.map((stage, i) => (
            <li key={stage.id} className="flex flex-col gap-3 rounded-2xl p-6 card-elevated sm:flex-row sm:items-start sm:gap-8">
              <span className="font-mono-plan text-sm text-laterite sm:w-10 sm:shrink-0">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="flex-1">
                <h2 className="font-display text-2xl">{stage.label}</h2>
                <p className="mt-2 font-mono-plan text-xs uppercase tracking-wider text-bleu-plan">
                  {QUI_FAIT_QUOI[stage.id]}
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {stage.postes.map((poste) => (
                    <li
                      key={poste}
                      className="rounded-full border border-beton/30 px-3 py-1 font-mono-plan text-[11px] text-beton"
                    >
                      {poste}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-16 flex flex-wrap items-center gap-4 border-t border-ebene/10 pt-10">
          <p className="max-w-md text-beton">
            Chaque étape a son détail dans nos services : livrables, questions fréquentes, ce qui est inclus.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/devis"
              className="rounded-full bg-laterite px-6 py-3 font-mono-plan text-xs uppercase tracking-wider text-aubier"
            >
              Démarrer ma demande de devis
            </Link>
            <Link
              href="/services"
              className="rounded-full border border-ebene/20 px-6 py-3 font-mono-plan text-xs uppercase tracking-wider"
            >
              Voir les services
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
