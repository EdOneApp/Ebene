import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";

export const metadata: Metadata = {
  title: "Estimations et visuels",
  description: "Valeur indicative des prix et des images 3D.",
};

export default function EstimationsEtVisuelsPage() {
  return (
    <>
      <PageHero kicker="Pages légales" titre="Estimations et visuels">
        <div className="mt-6 rounded-xl border border-laterite/40 bg-laterite/10 px-5 py-4 font-mono-plan text-xs uppercase tracking-wider text-laterite">
          Texte de démonstration — projet de rédaction, à faire relire par un juriste avant toute mise en ligne publique.
        </div>
      </PageHero>

      <section className="mx-auto max-w-3xl space-y-10 px-6 py-16 sm:px-12">
        <div>
          <h2 className="font-display text-2xl">Estimations</h2>
          <p className="mt-3 text-beton">
            Toute fourchette de budget affichée sur le site — dans le configurateur, sur une fiche modèle ou dans le
            parcours de devis — est calculée à partir d&apos;un barème indicatif, modifiable par l&apos;équipe
            Ébène. Elle porte toujours la mention « estimation non contractuelle » et ne constitue pas un devis
            ferme. Seul le devis détaillé, poste par poste, transmis après étude du dossier, engage Ébène.
          </p>
        </div>

        <div>
          <h2 className="font-display text-2xl">Visuels et maquettes 3D</h2>
          <p className="mt-3 text-beton">
            Les maquettes 3D, plans et rendus présentés illustrent un principe architectural ou une étape de
            construction type. Les proportions, matériaux et couleurs affichés peuvent différer du rendu final sur
            le terrain, qui dépend du relief, de l&apos;orientation et des choix définitifs du client.
          </p>
        </div>

        <div>
          <h2 className="font-display text-2xl">Réalisations</h2>
          <p className="mt-3 text-beton">
            Une image d&apos;ambiance n&apos;est jamais présentée comme un chantier réellement réalisé par Ébène.
            Les études de cas de la page Réalisations indiquent explicitement leur statut (livrée ou en cours) et
            leurs durées prévue et réelle.
          </p>
        </div>

        <div>
          <h2 className="font-display text-2xl">Données de démonstration</h2>
          <p className="mt-3 text-beton">
            L&apos;ensemble des projets, demandes, modèles, terrains et réalisations affichés dans cette
            démonstration sont fictifs, à l&apos;exception des faits sourcés sur Observateur Ébène et de sa maison
            de deux pièces, cités avec leur source d&apos;origine.
          </p>
        </div>
      </section>
    </>
  );
}
