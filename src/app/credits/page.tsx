import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";

export const metadata: Metadata = {
  title: "Crédits",
  description: "Auteurs des photos, vidéos, polices et modèles 3D.",
};

const REGISTRE = [
  { besoin: "Portraits de Florent", source: "En attente — ses propres photos ou une séance dédiée", condition: "Accord écrit requis" },
  { besoin: "Vidéos de chantier et conseils", source: "En attente — lecteur officiel YouTube, Facebook ou Instagram", condition: "Intégration seulement, sans copie du fichier" },
  { besoin: "Chantiers et maisons livrées", source: "En attente — archives de Florent, puis tournage sur site", condition: "Accord du propriétaire requis" },
  { besoin: "Ambiances, matières, terrains, maisons", source: "Unsplash (licence Unsplash, usage commercial autorisé, filtre « gratuit »)", condition: "Jamais présentées comme un chantier réalisé par Ébène" },
  { besoin: "Vidéos d'ambiance (grue, villa, maçons)", source: "Pexels (licence Pexels, usage commercial autorisé)", condition: "Jamais présentées comme un chantier réalisé par Ébène" },
  { besoin: "Bande-son du site", source: "Piste partagée avec un autre site du même studio", condition: "Réutilisation autorisée par le développeur, bouton « couper le son » toujours visible" },
  { besoin: "Maisons, plans, coupes, maquette 3D", source: "Modèle 3D créé pour Ébène (React Three Fiber / Three.js)", condition: "Propriété cédée au client en production" },
  { besoin: "Typographies", source: "Oswald et Montserrat (Google Fonts), Martian Mono (Google Fonts)", condition: "Licences libres (SIL Open Font License)" },
  { besoin: "Données géographiques (carte de Côte d'Ivoire)", source: "Natural Earth (domaine public), via le pack world-atlas", condition: "Aucune restriction" },
  { besoin: "Articles de presse cités", source: "Titre et lien uniquement (ex. Trends, Wikipédia)", condition: "Pas de reprise de photo ni d'article" },
];

export default function CreditsPage() {
  return (
    <>
      <PageHero kicker="Pages légales" titre="Crédits">
        <div className="mt-6 rounded-xl border border-laterite/40 bg-laterite/10 px-5 py-4 font-mono-plan text-xs uppercase tracking-wider text-laterite">
          Registre de démonstration — à compléter au fil des tournages et des séances photo réels.
        </div>
      </PageHero>

      <section className="mx-auto max-w-4xl px-6 py-16 sm:px-12">
        <p className="text-beton">
          Trouver une image en ligne ne donne pas le droit de l&apos;utiliser. Chaque média du site doit figurer
          dans ce registre, avec sa source et sa licence, avant toute mise en ligne publique.
        </p>

        <div className="mt-10 overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="border-b border-ebene/10 font-mono-plan text-xs uppercase tracking-wider text-beton">
                <th className="py-3 pr-4">Besoin</th>
                <th className="py-3 pr-4">Source</th>
                <th className="py-3">Condition</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ebene/10">
              {REGISTRE.map((r) => (
                <tr key={r.besoin}>
                  <td className="py-4 pr-4 font-display text-base">{r.besoin}</td>
                  <td className="py-4 pr-4 text-beton">{r.source}</td>
                  <td className="py-4 text-beton">{r.condition}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
