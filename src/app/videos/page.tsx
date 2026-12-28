import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";

export const metadata: Metadata = {
  title: "Vidéos",
  description: "Vidéos de chantier et conseils — emplacements de démonstration, en attente des tournages réels.",
};

const VIDEOS = [
  { titre: "Visite du terrain", lieu: "Bingerville" },
  { titre: "Coulage des fondations", lieu: "Yamoussoukro" },
  { titre: "Montée des murs", lieu: "Bouaké" },
  { titre: "Charpente et couverture", lieu: "Grand-Bassam" },
  { titre: "Conseil : lire un devis", lieu: "Studio" },
  { titre: "Conseil : vérifier un terrain", lieu: "Studio" },
  { titre: "Visite guidée, maison livrée", lieu: "Anyama" },
  { titre: "Entretien avec Florent", lieu: "Abidjan" },
];

function IconePlay() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <circle cx="11" cy="11" r="10" stroke="currentColor" strokeWidth="1.2" />
      <path d="M9 7.5 L15 11 L9 14.5 Z" fill="currentColor" />
    </svg>
  );
}

export default function VideosPage() {
  return (
    <>
      <PageHero
        kicker="Vidéos"
        titre="Chantiers et conseils en images"
        description="Emplacements de démonstration : les tournages réels (drone, portraits, chantier, entretien) restent à planifier avec Florent."
      />
      <section className="mx-auto max-w-6xl px-6 py-16 sm:px-12">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {VIDEOS.map((v) => (
            <div
              key={v.titre}
              className="group flex aspect-video flex-col justify-between rounded-xl border border-bleu-plan/30 bg-bleu-plan/5 p-5"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-plan text-[11px] uppercase tracking-wider text-bleu-plan">
                  Démonstration
                </span>
                <span className="text-bleu-plan">
                  <IconePlay />
                </span>
              </div>
              <div>
                <h2 className="font-display text-lg">{v.titre}</h2>
                <p className="font-mono-plan text-xs text-beton">{v.lieu}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-10 max-w-xl font-mono-plan text-xs text-beton">
          Aucune vidéo réelle n&apos;est intégrée dans cette démonstration.
        </p>
      </section>
    </>
  );
}
