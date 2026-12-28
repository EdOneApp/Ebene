import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";

export const metadata: Metadata = {
  title: "Cookies",
  description: "Liste, choix par catégorie, retrait du consentement.",
};

const COOKIES = [
  {
    nom: "ebene:profil",
    categorie: "Fonctionnel — démonstration",
    role: "Mémorise le profil de démonstration choisi (visiteur, client, chef de chantier, administrateur) pour afficher le bon espace.",
  },
  {
    nom: "ebene:reduire-animations",
    categorie: "Fonctionnel — confort",
    role: "Mémorise votre préférence « réduire les animations », notamment la version simple de l'accueil immersif.",
  },
  {
    nom: "ebene:loader-vu",
    categorie: "Fonctionnel — confort",
    role: "Évite de rejouer l'écran de chargement 3D à chaque page pendant votre visite.",
  },
  {
    nom: "ebene:demandes",
    categorie: "Fonctionnel — démonstration",
    role: "Conserve, uniquement dans votre navigateur, les demandes de devis envoyées pendant la démonstration.",
  },
];

export default function CookiesPage() {
  return (
    <>
      <PageHero kicker="Pages légales" titre="Cookies et stockage local">
        <div className="mt-6 rounded-xl border border-laterite/40 bg-laterite/10 px-5 py-4 font-mono-plan text-xs uppercase tracking-wider text-laterite">
          Texte de démonstration — projet de rédaction, à faire relire par un juriste avant toute mise en ligne publique.
        </div>
      </PageHero>

      <section className="mx-auto max-w-3xl px-6 py-16 sm:px-12">
        <p className="text-beton">
          Cette démonstration n&apos;utilise aucun cookie de mesure d&apos;audience ni de publicité tierce. Elle
          utilise uniquement le stockage local du navigateur (<code className="font-mono-plan text-sm">localStorage</code>)
          pour faire fonctionner le sélecteur de profil et la démonstration du parcours client, sans aucun envoi à un
          serveur.
        </p>

        <div className="mt-10 divide-y divide-ebene/10 border-y border-ebene/10">
          {COOKIES.map((c) => (
            <div key={c.nom} className="grid gap-2 py-5 sm:grid-cols-[1fr_1fr_2fr]">
              <p className="font-mono-plan text-sm text-bleu-plan">{c.nom}</p>
              <p className="font-mono-plan text-xs uppercase tracking-wider text-beton">{c.categorie}</p>
              <p className="text-beton">{c.role}</p>
            </div>
          ))}
        </div>

        <h2 className="mt-10 font-display text-2xl">Retrait du consentement</h2>
        <p className="mt-3 text-beton">
          Le bouton « Réinitialiser la démo », disponible dans la démonstration, efface l&apos;ensemble de ces
          entrées. Vous pouvez aussi les supprimer manuellement depuis les réglages de votre navigateur.
        </p>

        <h2 className="mt-10 font-display text-2xl">En production</h2>
        <p className="mt-3 text-beton">
          Un bandeau de consentement par catégorie sera mis en place avant toute mise en ligne publique, conforme au
          cadre légal applicable (voir la page Confidentialité).
        </p>
      </section>
    </>
  );
}
