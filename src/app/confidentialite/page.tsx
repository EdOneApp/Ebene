import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";

export const metadata: Metadata = {
  title: "Confidentialité",
  description: "Données collectées, usages, durées, droits, destinataires.",
};

export default function ConfidentialitePage() {
  return (
    <>
      <PageHero kicker="Pages légales" titre="Confidentialité">
        <div className="mt-6 rounded-xl border border-laterite/40 bg-laterite/10 px-5 py-4 font-mono-plan text-xs uppercase tracking-wider text-laterite">
          Texte de démonstration — projet de rédaction, à faire relire par un juriste avant toute mise en ligne publique.
        </div>
      </PageHero>

      <section className="mx-auto max-w-3xl space-y-10 px-6 py-16 sm:px-12">
        <div>
          <h2 className="font-display text-2xl">Données collectées</h2>
          <p className="mt-3 text-beton">
            En production : identité, coordonnées, pays de résidence, documents liés au terrain ou au projet,
            échanges avec l&apos;équipe, et données de suivi de chantier. Dans cette démonstration, aucune donnée
            réelle n&apos;est collectée : les informations saisies restent dans le navigateur (localStorage) et ne
            sont transmises à aucun serveur.
          </p>
        </div>

        <div>
          <h2 className="font-display text-2xl">Usages</h2>
          <p className="mt-3 text-beton">
            Traiter les demandes de devis et de consultation, assurer le suivi de chantier, émettre les devis et
            factures, et communiquer avec le client. Aucune donnée n&apos;est utilisée à des fins publicitaires
            tierces.
          </p>
        </div>

        <div>
          <h2 className="font-display text-2xl">Durées de conservation</h2>
          <p className="mt-3 text-beton">
            [À définir avec un juriste — durées usuelles pour les données contractuelles et précontractuelles en
            Côte d&apos;Ivoire et, le cas échéant, pour les clients résidant en France].
          </p>
        </div>

        <div>
          <h2 className="font-display text-2xl">Droits des personnes</h2>
          <p className="mt-3 text-beton">
            Accès, rectification, suppression et export des données seront proposés depuis le profil de l&apos;espace
            client en production. Dans la démonstration, le bouton « Réinitialiser la démo » efface les données
            locales du navigateur.
          </p>
        </div>

        <div>
          <h2 className="font-display text-2xl">Destinataires</h2>
          <p className="mt-3 text-beton">
            L&apos;équipe Ébène et, pour les besoins précis du projet, les intervenants autorisés (architecte,
            artisans, fournisseurs) sur les seules informations nécessaires à leur mission.
          </p>
        </div>

        <div>
          <h2 className="font-display text-2xl">Déclaration et cadre légal</h2>
          <p className="mt-3 text-beton">
            En Côte d&apos;Ivoire, la loi n° 2013-450 impose de déclarer le traitement de données personnelles à
            l&apos;ARTCI. L&apos;offre d&apos;Ébène vise aussi des clients résidant en France : l&apos;application du
            RGPD à cette activité reste à vérifier avec un juriste avant toute mise en ligne publique.
          </p>
        </div>
      </section>
    </>
  );
}
