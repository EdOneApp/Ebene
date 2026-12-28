import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";

export const metadata: Metadata = {
  title: "Conditions de vente et de prestation",
  description: "Consultation, devis, paiement, annulation, avenants, délais, litiges.",
};

export default function CgvPage() {
  return (
    <>
      <PageHero kicker="Pages légales" titre="Conditions de vente et de prestation">
        <div className="mt-6 rounded-xl border border-laterite/40 bg-laterite/10 px-5 py-4 font-mono-plan text-xs uppercase tracking-wider text-laterite">
          Texte de démonstration — projet de rédaction, à faire relire par un juriste avant toute mise en ligne publique.
        </div>
      </PageHero>

      <section className="mx-auto max-w-3xl space-y-10 px-6 py-16 sm:px-12">
        <div>
          <h2 className="font-display text-2xl">1. Consultation</h2>
          <p className="mt-3 text-beton">
            La consultation est proposée sur rendez-vous, au tarif indiqué sur la page « Consultation ». Sa durée
            exacte, son contenu précis et la part éventuellement déduite d&apos;une prestation ultérieure restent à
            confirmer avec Florent (section 16 du cahier des charges).
          </p>
        </div>

        <div>
          <h2 className="font-display text-2xl">2. Devis</h2>
          <p className="mt-3 text-beton">
            Toute demande de devis donne lieu à un numéro de dossier et à une estimation indicative, non
            contractuelle. Le devis définitif, détaillé poste par poste, est transmis après étude et accepté
            explicitement par le client avant tout engagement de travaux.
          </p>
        </div>

        <div>
          <h2 className="font-display text-2xl">3. Paiement</h2>
          <p className="mt-3 text-beton">
            Les moyens de paiement acceptés restent à définir avec Florent. Dans cette démonstration, le paiement
            est simulé et aucune transaction réelle n&apos;est effectuée.
          </p>
        </div>

        <div>
          <h2 className="font-display text-2xl">4. Annulation</h2>
          <p className="mt-3 text-beton">
            Les conditions d&apos;annulation d&apos;une consultation, d&apos;un devis accepté ou d&apos;un chantier
            en cours — délais de préavis, retenues éventuelles — seront précisées avant la mise en ligne publique.
          </p>
        </div>

        <div>
          <h2 className="font-display text-2xl">5. Avenants</h2>
          <p className="mt-3 text-beton">
            Toute demande de changement en cours de chantier fait l&apos;objet d&apos;un avenant, avec son effet sur
            le prix et le délai, soumis à la validation explicite du client avant exécution.
          </p>
        </div>

        <div>
          <h2 className="font-display text-2xl">6. Délais</h2>
          <p className="mt-3 text-beton">
            Les délais annoncés (dates clés, calendrier de chantier) sont prévisionnels. Tout retard au-delà du
            seuil fixé dans les paramètres du dashboard est signalé au client avec une explication.
          </p>
        </div>

        <div>
          <h2 className="font-display text-2xl">7. Litiges</h2>
          <p className="mt-3 text-beton">
            [À confirmer avec un juriste — juridiction compétente, mode de résolution amiable préalable, droit
            applicable pour les clients résidant hors de Côte d&apos;Ivoire].
          </p>
        </div>
      </section>
    </>
  );
}
