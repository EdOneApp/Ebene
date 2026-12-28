import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";

export const metadata: Metadata = {
  title: "Conditions générales d'utilisation",
  description: "Accès au site, comptes, usage de l'espace client, responsabilités.",
};

export default function CguPage() {
  return (
    <>
      <PageHero kicker="Pages légales" titre="Conditions générales d'utilisation">
        <div className="mt-6 rounded-xl border border-laterite/40 bg-laterite/10 px-5 py-4 font-mono-plan text-xs uppercase tracking-wider text-laterite">
          Texte de démonstration — projet de rédaction, à faire relire par un juriste avant toute mise en ligne publique.
        </div>
      </PageHero>

      <section className="mx-auto max-w-3xl space-y-10 px-6 py-16 sm:px-12">
        <div>
          <h2 className="font-display text-2xl">1. Objet</h2>
          <p className="mt-3 text-beton">
            Les présentes conditions encadrent l&apos;accès au site Ébène, à ses contenus publics et à ses espaces
            privés (espace client, dashboard administrateur). L&apos;utilisation du site vaut acceptation de ces
            conditions.
          </p>
        </div>

        <div>
          <h2 className="font-display text-2xl">2. Accès au site</h2>
          <p className="mt-3 text-beton">
            Les pages publiques sont accessibles librement. Les espaces privés nécessitent un compte créé sur
            invitation. Dans cette démonstration, un sélecteur de profil remplace l&apos;authentification réelle et
            n&apos;exige aucun mot de passe.
          </p>
        </div>

        <div>
          <h2 className="font-display text-2xl">3. Comptes et invitations</h2>
          <p className="mt-3 text-beton">
            En production, la création d&apos;un compte client se fait sur invitation de l&apos;équipe Ébène,
            après ouverture d&apos;un projet. L&apos;utilisateur est responsable de la confidentialité de ses
            identifiants.
          </p>
        </div>

        <div>
          <h2 className="font-display text-2xl">4. Usage de l&apos;espace client</h2>
          <p className="mt-3 text-beton">
            L&apos;espace client donne accès à l&apos;avancement du projet, aux devis, factures, documents et
            messages liés au chantier du client. Toute action ayant un effet contractuel (acceptation d&apos;un
            devis, validation d&apos;un avenant) demande une confirmation explicite et conserve la date, la version
            et l&apos;auteur de l&apos;action.
          </p>
        </div>

        <div>
          <h2 className="font-display text-2xl">5. Responsabilités</h2>
          <p className="mt-3 text-beton">
            Les informations, estimations et visuels 3D du site ont une valeur indicative (voir la page
            « Estimations et visuels »). Ébène s&apos;efforce d&apos;assurer la disponibilité du site mais ne peut
            garantir une continuité absolue de service.
          </p>
        </div>

        <div>
          <h2 className="font-display text-2xl">6. Droit applicable</h2>
          <p className="mt-3 text-beton">
            [À confirmer avec un juriste — droit ivoirien applicable, et vérification de l&apos;applicabilité
            d&apos;autres droits pour les clients résidant à l&apos;étranger].
          </p>
        </div>
      </section>
    </>
  );
}
